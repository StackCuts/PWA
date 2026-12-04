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

export default function UpgradePage() {
  const { t } = useLanguage();
  const { stage, setStage } = useDemoState();
  const [coupon, setCoupon] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [paidPreview, setPaidPreview] = useState(stage === "paid_pro");

  const basePrice = 900;
  const finalPrice = Math.max(0, basePrice - appliedDiscount);

  const handleApplyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (!code) return;
    setAppliedDiscount(100);
    setCouponMsg(
      t({
        mr: `कूपन '${code}' लागू झाले! ₹१०० सूट मिळाली (₹१०० अँबेसेडर कमिशन ट्रॅक झाले).`,
        semi: `Code '${code}' applied! ₹100 Student Discount मिळाले (अंतिम किंमत ₹800).`,
        en: `Code '${code}' applied! ₹100 instant discount unlocked (Pay ₹800).`,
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
        mr: "कोर्स अनलॉक करा",
        semi: "Upgrade to Pro",
        en: "Upgrade to Pro",
      })}
    >
      <div className="space-y-4 p-4">
        <Card className="border-blue-200 bg-white">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="default">Annual SSC Pass</Badge>
              <span className="text-xs font-semibold text-slate-500">
                Valid till March 2028 Board Exam
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900">
                ₹{finalPrice}
              </span>
              {appliedDiscount > 0 && (
                <span className="text-sm font-semibold text-slate-400 line-through">
                  ₹{basePrice}
                </span>
              )}
              <span className="text-xs text-slate-500">/ complete year</span>
            </div>

            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                All Class 10th SSC 3D Chapters (Part I &amp; II) + Offline Access
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Marathi, Semi-English &amp; English Audio Explanations
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Board-Pattern MCQs &amp; Step-by-Step Visual Solutions
              </li>
            </ul>

            {/* Ambassador Coupon Code */}
            <div className="pt-2">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <Tag className="h-3.5 w-3.5 text-orange-500" />
                {t({
                  mr: "अँबेसेडर कूपन कोड टाका (₹१०० सूट — उदा. DEMO100)",
                  semi: "Student Ambassador Coupon Code (₹100 Off — Try: DEMO100)",
                  en: "Student Ambassador Coupon Code (₹100 Off — Try: DEMO100)",
                })}
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                  placeholder="DEMO100"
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
                    mr: "पेमेंट आणि तुमचा वार्षिक पास तुमच्या खात्यावर सुरक्षित सेव्ह ठेवण्यासाठी आधी लॉगिन करा.",
                    semi: "तुमचा Annual Pass खात्यावर सेव्ह राहण्यासाठी आधी Google Login करा.",
                    en: "Sign in first so your annual pass is safely saved to your account.",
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
            ) : paidPreview ? (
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
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
