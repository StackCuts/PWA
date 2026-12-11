import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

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
            Start with a 7-Day Free Trial. Upgrade once for the entire Class
            10th SSC academic year.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-xs font-bold uppercase text-slate-500">
                7-Day Free Trial
              </p>
              <p className="text-3xl font-extrabold text-slate-900">₹0</p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Access starter 3D interactive visuals
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Marathi, Semi-English &amp; English modes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  No card or UPI mandate required
                </li>
              </ul>
              <Link href="/login" className="block pt-2">
                <Button variant="outline" className="w-full">
                  Start Free Trial
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-600">
            <CardContent className="p-6 space-y-4">
              <p className="text-xs font-bold uppercase text-blue-700">
                Annual SSC Pass
              </p>
              <p className="text-3xl font-extrabold text-slate-900">
                ₹900{" "}
                <span className="text-xs font-medium text-slate-500">
                  / academic year
                </span>
              </p>
              <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-800">
                Pay just ₹800 with ₹100 Ambassador Coupon Discount!
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Full Class 10th SSC 3D Chapters &amp; Audio
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  5-Year SSC Board PYQ Vault (2022–2026) with Solutions
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Offline chapter downloads for low-network areas
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Board-pattern MCQs &amp; Ambassador coupon discounts
                </li>
              </ul>
              <Link href="/upgrade" className="block pt-2">
                <Button variant="accent" className="w-full">
                  Get Annual Pass
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <p className="text-center text-xs text-slate-500">
          All prices are in Indian Rupees (INR), inclusive of applicable taxes, with zero hidden
          fees, no auto-renewal, and instant digital delivery.
        </p>
      </main>
      <PublicFooter />
    </div>
  );
}
