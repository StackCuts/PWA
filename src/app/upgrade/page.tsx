"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, LockOpen, RefreshCw, Tag } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-context";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { PRICING_CONFIG } from "@/lib/site-config";

interface RazorpayHandlerResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayCheckoutInstance {
  open: () => void;
  on: (event: string, cb: (payload: { error?: { description?: string } }) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayCheckoutInstance;
  }
}

let razorpayScriptPromise: Promise<boolean> | null = null;

function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => {
      razorpayScriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });
  return razorpayScriptPromise;
}

export default function UpgradePage() {
  const { t } = useLanguage();
  const { stage, profile } = useDemoState();
  const { user, getIdToken, refreshUserState } = useAuth();

  const [couponInput, setCouponInput] = useState<string | null>(null);
  const [appliedCode, setAppliedCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [couponError, setCouponError] = useState("");
  const [checkingCoupon, setCheckingCoupon] = useState(false);

  const [payBusy, setPayBusy] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [paidPreview, setPaidPreview] = useState(false);
  const [syncingAccount, setSyncingAccount] = useState(false);

  const coupon = couponInput ?? profile.referral ?? "";
  const regularPrice = PRICING_CONFIG.annualRegularPrice;
  const basePrice = PRICING_CONFIG.boardRevisionPrice;
  const finalPrice = Math.max(1, basePrice - appliedDiscount);
  const isProUnlocked = stage === "paid_pro" || paidPreview;

  const handleApplyCoupon = async (overrideCode?: string) => {
    const code = (overrideCode ?? coupon).trim().toUpperCase();
    if (!code) return;
    if (overrideCode !== undefined) {
      setCouponInput(code);
    }
    setCheckingCoupon(true);
    setCouponMsg("");
    setCouponError("");
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const json = (await res.json()) as {
        valid?: boolean;
        code?: string;
        discountRupees?: number;
        finalPriceRupees?: number;
        reason?: string;
        error?: string;
      };
      if (!res.ok || !json.valid) {
        setAppliedCode("");
        setAppliedDiscount(0);
        setCouponError(json.reason ?? json.error ?? "Invalid coupon code.");
        return;
      }
      const discount = Number(json.discountRupees ?? PRICING_CONFIG.couponDiscount);
      const netPrice = Number(json.finalPriceRupees ?? Math.max(1, basePrice - discount));
      setAppliedCode(json.code ?? code);
      setAppliedDiscount(discount);
      setCouponMsg(
        t({
          mr: `कूपन '${json.code ?? code}' लागू झाले! ₹${discount} सूट — फक्त ₹${netPrice} भरा.`,
          semi: `Code '${json.code ?? code}' applied! ₹${discount} Student Discount मिळाले (अंतिम किंमत ₹${netPrice}).`,
          en: `Code '${json.code ?? code}' applied! ₹${discount} instant discount unlocked (Pay ₹${netPrice}).`,
        }),
      );
    } catch {
      setCouponError("Unable to verify coupon right now. Check your internet connection.");
    } finally {
      setCheckingCoupon(false);
    }
  };

  const handleRazorpayPay = async () => {
    setPayError(null);
    setPayBusy(true);
    try {
      const token = await getIdToken();
      if (!token || !user) {
        setPayError("Please sign in with Google before purchasing.");
        setPayBusy(false);
        return;
      }

      const [loaded, orderRes] = await Promise.all([
        loadRazorpayCheckoutScript(),
        fetch("/api/razorpay/order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ couponCode: appliedCode }),
        }),
      ]);

      const orderJson = (await orderRes.json()) as {
        orderId?: string;
        amount?: number;
        currency?: string;
        keyId?: string;
        error?: string;
      };

      if (!orderRes.ok || !orderJson.orderId || !orderJson.keyId) {
        throw new Error(orderJson.error ?? "Failed to initiate Razorpay order.");
      }

      if (!loaded || !window.Razorpay) {
        throw new Error(
          "Could not load Razorpay Checkout. Check your internet connection and try again.",
        );
      }

      const rzp = new window.Razorpay({
        key: orderJson.keyId,
        amount: orderJson.amount,
        currency: orderJson.currency ?? "INR",
        name: "Abhyas3D",
        description: "Class 10th SSC 2027 Board Exam Pass",
        order_id: orderJson.orderId,
        prefill: {
          name: profile.name || user.displayName || "Student",
          email: user.email ?? "",
          ...(profile.phone ? { contact: profile.phone } : {}),
        },
        notes: {
          couponCode: appliedCode,
        },
        theme: { color: "#1d4ed8" },
        modal: {
          ondismiss: () => setPayBusy(false),
        },
        handler: async (response: RazorpayHandlerResponse) => {
          try {
            const freshToken = (await getIdToken()) ?? token;
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${freshToken}`,
              },
              body: JSON.stringify(response),
            });
            const verifyJson = (await verifyRes.json()) as { ok?: boolean; error?: string };
            if (!verifyRes.ok || !verifyJson.ok) {
              throw new Error(
                verifyJson.error ??
                  "Payment captured — verification pending. Please reopen Profile in 10 seconds.",
              );
            }
            await refreshUserState();
            setPaidPreview(true);
          } catch (err) {
            setPayError(
              err instanceof Error
                ? err.message
                : "Payment confirmation delayed. Check Profile in a moment.",
            );
          } finally {
            setPayBusy(false);
          }
        },
      });

      rzp.on("payment.failed", (evt) => {
        setPayBusy(false);
        setPayError(
          evt.error?.description ?? "Payment was not completed. No charges were confirmed.",
        );
      });

      rzp.open();
    } catch (err) {
      setPayBusy(false);
      setPayError(err instanceof Error ? err.message : "Could not start checkout.");
    }
  };

  return (
    <AppShell
      backHref="/home"
      title={t({
        mr: "बोर्ड पास",
        semi: "Board Pass",
        en: "Board Pass",
      })}
    >
      <div className="space-y-4 p-4">
        <Card className="border-blue-200 bg-white">
          <CardContent className="p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="default">SSC 2027 Board Exam Pass</Badge>
              <span className="text-xs font-semibold text-slate-500">
                {PRICING_CONFIG.boardPassValidity}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold text-slate-400 line-through">
                ₹{regularPrice}
              </span>
              {appliedDiscount > 0 && (
                <span className="text-sm font-semibold text-slate-400 line-through">
                  ₹{basePrice}
                </span>
              )}
              <span className="text-3xl font-extrabold text-slate-900">
                ₹{finalPrice}
              </span>
              <span className="text-xs text-slate-500">/ Board Exam Pass</span>
            </div>

            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {t({
                  mr: "सर्व १३ प्रकरणे (५२ 3D लॅब) + परस्परसंवादी सराव व गेम्स",
                  semi: "All 13 SSC 3D Chapters (52 Labs) + Interactive Practice & Games",
                  en: "All 13 Class 10th SSC 3D Chapters (52 Labs) + Chapter Games",
                })}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {t({
                  mr: "१३ फुल-पेज कॉमिक लेक्चर्स (सोडवलेली उदाहरणे व Exam Traps)",
                  semi: "13 Full-Page Comic Lectures (Worked Sums, Exam Traps & Quick Checks)",
                  en: "13 Full-Page Interactive Comic Lectures (Worked Sums & Exam Traps)",
                })}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {t({
                  mr: "१३ प्रकरणांचे हाय-प्रोबॅबिलिटी बोर्ड परीक्षा नोट्स (सूत्रे, प्रमेये व चुका)",
                  semi: "13 High-Probability Board Exam Notes (Theorems, Shortcuts & Mistakes)",
                  en: "13 High-Probability Board Exam Notes (Theorems, Shortcuts & Mistakes)",
                })}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {t({
                  mr: "२०२२–२०२६ चे १० बोर्ड PYQ पेपर्स + मराठी/Semi/EN ऑडिओ व MCQs",
                  semi: "5-Year SSC Board PYQs (2022–2026) + Marathi/Semi/EN Audio & MCQs",
                  en: "5-Year SSC Board PYQ Vault (2022–2026) + Audio Guides & MCQs",
                })}
              </li>
            </ul>

            {/* Ambassador Coupon Code */}
            <div className="pt-2">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <Tag className="h-3.5 w-3.5 text-orange-500" />
                {t({
                  mr: `अँबेसेडर कूपन कोड टाका (₹${PRICING_CONFIG.couponDiscount} सूट — उदा. SSC50)`,
                  semi: `Student Ambassador Coupon Code (₹${PRICING_CONFIG.couponDiscount} Off — Try: SSC50)`,
                  en: `Student Ambassador Coupon Code (₹${PRICING_CONFIG.couponDiscount} Off — Try: SSC50)`,
                })}
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => {
                    const next = e.target.value.toUpperCase();
                    setCouponInput(next);
                    if (appliedCode && next.trim() !== appliedCode) {
                      setAppliedCode("");
                      setAppliedDiscount(0);
                      setCouponMsg("");
                    }
                    setCouponError("");
                  }}
                  placeholder="e.g. SSC50"
                  className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm uppercase focus:border-blue-600 focus:outline-none"
                />
                <Button
                  type="button"
                  variant="secondary"
                  disabled={checkingCoupon || !coupon.trim()}
                  onClick={() => void handleApplyCoupon()}
                >
                  {checkingCoupon ? "..." : "Apply"}
                </Button>
              </div>
              {!appliedCode && coupon.trim().toUpperCase() !== "SSC50" && (
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    disabled={checkingCoupon}
                    onClick={() => void handleApplyCoupon("SSC50")}
                    className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-orange-800 hover:bg-orange-100 cursor-pointer disabled:opacity-60"
                  >
                    <Tag className="h-3 w-3" />
                    {t({
                      mr: `१-टॅप: SSC50 वापरा (₹${PRICING_CONFIG.couponDiscount} सूट)`,
                      semi: `1-Tap: Apply SSC50 (₹${PRICING_CONFIG.couponDiscount} Off)`,
                      en: `1-Tap: Apply SSC50 (₹${PRICING_CONFIG.couponDiscount} Off)`,
                    })}
                  </button>
                </div>
              )}
              {couponMsg && (
                <p className="mt-1.5 text-xs font-semibold text-emerald-700">
                  {couponMsg}
                </p>
              )}
              {couponError && (
                <p className="mt-1.5 text-xs font-semibold text-red-600">
                  {couponError}
                </p>
              )}
            </div>

            {!user ? (
              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-medium text-slate-600">
                  {t({
                    mr: "पेमेंट आणि तुमचा पास तुमच्या खात्यावर सुरक्षित सेव्ह ठेवण्यासाठी आधी लॉगिन करा.",
                    semi: "तुमचा Board Pass खात्यावर सेव्ह राहण्यासाठी आधी Google Login करा.",
                    en: "Sign in first so your Board Pass is safely saved to your account.",
                  })}
                </p>
                <Link
                  href="/login?next=/upgrade"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.sessionStorage.setItem("abhyas3d_post_login_next", "/upgrade");
                    }
                  }}
                  className="block"
                >
                  <Button size="lg" variant="accent" className="w-full">
                    <LockOpen className="h-4 w-4" />
                    {t({
                      mr: "लॉगिन करा व ₹" + finalPrice + " भरा",
                      semi: "Login to Pay ₹" + finalPrice,
                      en: "Login to Pay ₹" + finalPrice,
                    })}
                  </Button>
                </Link>
              </div>
            ) : isProUnlocked ? (
              <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
                <p className="text-xs font-bold text-emerald-900">
                  Pro Unlocked!
                </p>
                <p className="text-xs text-emerald-800">
                  तुमचा Board Pass सक्रिय झाला आहे. सर्व १३ प्रकरणे आणि PYQ पेपर्स अनलॉक आहेत!
                </p>
                <Link href="/home" className="block">
                  <Button size="default" variant="default" className="w-full">
                    Go to Pro Home Screen →
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-2.5">
                {stage === "guest" && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                    <span className="font-medium">
                      {t({
                        mr: "अकाउंट स्टेटस सिंक प्रलंबित आहे.",
                        semi: "Account sync pending — धीमे इंटरनेटमुळे असू शकते.",
                        en: "Account sync pending due to network.",
                      })}
                    </span>
                    <button
                      type="button"
                      disabled={syncingAccount}
                      onClick={() => {
                        setSyncingAccount(true);
                        void refreshUserState().finally(() => setSyncingAccount(false));
                      }}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-amber-300 bg-white px-2 py-1 font-bold text-amber-900 hover:bg-amber-100 cursor-pointer disabled:opacity-60"
                    >
                      <RefreshCw className={`h-3 w-3 ${syncingAccount ? "animate-spin" : ""}`} />
                      Retry
                    </button>
                  </div>
                )}
                <Button
                  size="lg"
                  variant="accent"
                  className="w-full"
                  disabled={payBusy}
                  onClick={() => void handleRazorpayPay()}
                >
                  {payBusy ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <LockOpen className="h-4 w-4" />
                  )}
                  {payBusy
                    ? "Opening Razorpay…"
                    : `Pay ₹${finalPrice} via UPI / Card`}
                </Button>
              </div>
            )}

            {payError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {payError}
              </p>
            )}

            <p className="text-center text-[11px] text-slate-500">
              1-Time Payment • Zero Auto-Renewal • Instant Digital Activation
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
