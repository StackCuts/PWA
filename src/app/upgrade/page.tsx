"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, LockOpen, Tag } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { PRICING_CONFIG } from "@/lib/site-config";

export default function UpgradePage() {
  const { t } = useLanguage();
  const { stage, setStage } = useDemoState();
  const [coupon, setCoupon] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [paidPreview, setPaidPreview] = useState(stage === "paid_pro");

  const regularPrice = PRICING_CONFIG.annualRegularPrice;
  const basePrice = PRICING_CONFIG.boardRevisionPrice;
  const finalPrice = Math.max(0, basePrice - appliedDiscount);
  const isProUnlocked = stage === "paid_pro" || paidPreview;

  const handleApplyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (!code) return;
    const discount = PRICING_CONFIG.couponDiscount;
    const netPrice = Math.max(0, basePrice - discount);
    setAppliedDiscount(discount);
    setCouponMsg(
      t({
        mr: `कूपन '${code}' लागू झाले! ₹${discount} सूट मिळाली — फक्त ₹${netPrice} भरा (₹${PRICING_CONFIG.ambassadorCommission} अँबेसेडर कमिशन ट्रॅक झाले).`,
        semi: `Code '${code}' applied! ₹${discount} Student Discount मिळाले (अंतिम किंमत ₹${netPrice}).`,
        en: `Code '${code}' applied! ₹${discount} instant discount unlocked (Pay ₹${netPrice}).`,
      })
    );
  };

  const handleDemoPay = () => {
    setPaidPreview(true);
    setStage("paid_pro");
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
                All 13 Class 10th SSC 3D Chapters (Part I &amp; II) + Offline Access
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Complete 5-Year SSC Board PYQ Vault (2022–2026) with Solutions
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Marathi, Semi-English &amp; English Audio Explanations + MCQs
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
                  onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                  placeholder="e.g. SSC50"
                  className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm uppercase focus:border-blue-600 focus:outline-none"
                />
                <Button variant="secondary" onClick={handleApplyCoupon}>
                  Apply
                </Button>
              </div>
              {couponMsg && (
                <p className="mt-1.5 text-xs font-semibold text-emerald-700">
                  {couponMsg}
                </p>
              )}
            </div>

            {stage === "guest" ? (
              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-medium text-slate-600">
                  {t({
                    mr: "पेमेंट आणि तुमचा पास तुमच्या खात्यावर सुरक्षित सेव्ह ठेवण्यासाठी आधी लॉगिन करा.",
                    semi: "तुमचा Board Pass खात्यावर सेव्ह राहण्यासाठी आधी Google Login करा.",
                    en: "Sign in first so your Board Pass is safely saved to your account.",
                  })}
                </p>
                <Link href="/login" className="block">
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
                  पेमेंट होताच २ सेकंदात तुमचा अकाउंट Pro वर ऑटो-अनलॉक होईल.
                </p>
                <Link href="/home" className="block">
                  <Button size="default" variant="default" className="w-full">
                    Go to Pro Home Screen →
                  </Button>
                </Link>
              </div>
            ) : (
              <Button
                size="lg"
                variant="accent"
                className="w-full"
                onClick={handleDemoPay}
              >
                <LockOpen className="h-4 w-4" />
                Pay ₹{finalPrice} via UPI / Card
              </Button>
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
