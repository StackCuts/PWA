import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PRICING_CONFIG } from "@/lib/site-config";

export default function PricingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Simple &amp; Transparent Pricing
          </h1>
          <p className="text-sm text-slate-600">
            Explore Chapter 1 of Algebra &amp; Geometry plus March 2022 Board Papers free with no
            time limit. Unlock the full SSC 2027 course with one pass.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-xs font-bold uppercase text-slate-500">
                Free Starter Access
              </p>
              <p className="text-3xl font-extrabold text-slate-900">
                ₹0{" "}
                <span className="text-xs font-medium text-slate-500">
                  / forever free
                </span>
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Algebra Ch. 1 &amp; Geometry Ch. 1 (3D Labs + Comic Lectures + Exam Notes)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  March 2022 SSC Board Papers (Algebra &amp; Geometry) with Solutions
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Marathi, Semi-English &amp; English modes — no card required
                </li>
              </ul>
              <Link href="/home" className="block pt-2">
                <Button variant="outline" className="w-full">
                  Start Learning Free
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-600">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase text-blue-700">
                  SSC 2027 Board Exam Pass
                </p>
                <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-orange-800">
                  Board Special
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-slate-400 line-through">
                  ₹{PRICING_CONFIG.annualRegularPrice}
                </span>
                <span className="text-3xl font-extrabold text-slate-900">
                  ₹{PRICING_CONFIG.boardRevisionPrice}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  / till April 30, 2027
                </span>
              </div>
              <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-800">
                Pay just ₹{PRICING_CONFIG.boardDiscountedPrice} with ₹
                {PRICING_CONFIG.couponDiscount} Ambassador Coupon Discount!
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  All 13 Interactive 3D Chapters (52 Modules across Algebra &amp; Geometry)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  13 Full-Page Interactive Comic Lectures (Worked Sums &amp; Exam Traps)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  13 High-Probability Board Exam Notes (Theorems, Shortcuts &amp; Mistakes)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Complete 5-Year SSC Board PYQ Vault (2022–2026, 10 Papers) with Solutions
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Marathi, Semi-English &amp; English Audio Guides, Sprint Games &amp; MCQs
                </li>
              </ul>
              <Link href="/upgrade" className="block pt-2">
                <Button variant="accent" className="w-full">
                  Unlock Board Pass (₹{PRICING_CONFIG.boardRevisionPrice})
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center space-y-1 text-xs text-slate-600">
          <p className="font-semibold text-slate-800">
            Upcoming {PRICING_CONFIG.fullYearValidity} Full-Year Pass: ₹
            {PRICING_CONFIG.annualRegularPrice}/year
          </p>
          <p className="text-slate-500">
            All prices are in Indian Rupees (INR), inclusive of applicable taxes, with zero hidden
            fees, no auto-renewal, and instant digital delivery.
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
