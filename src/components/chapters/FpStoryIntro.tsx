"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ALGEBRA_CH4_STORY_SLIDES } from "@/data/chapters/financial-planning";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function FpStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = ALGEBRA_CH4_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-cyan-200/80 bg-white shadow-sm">
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-cyan-950/85 to-slate-900 select-none">
        <div
          className={cn(
            "h-full w-full transition-transform duration-500 ease-out",
            idx === 0 && "scale-100",
            idx >= 1 && "scale-105"
          )}
        >
          <svg
            viewBox="0 0 400 200"
            className="h-full w-full"
            aria-hidden="true"
          >
            {idx === 0 && (
              <g>
                {/* 10+ Taxes Funnel -> Unified GST + 15-Char GSTIN */}
                <rect x="26" y="42" width="160" height="44" rx="8" fill="#0f172a" fillOpacity="0.85" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="106" y="61" fill="#7dd3fc" fontSize="9.5" fontWeight="bold" textAnchor="middle">Excise • VAT • Service • CST</text>
                <text x="106" y="76" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle">Octroi • Luxury • CVD • SAD</text>
                <polygon points="78,92 134,92 114,126 98,126" fill="#0e7490" stroke="#22d3ee" strokeWidth="1.5" />
                <rect x="64" y="132" width="84" height="34" rx="8" fill="#065f46" stroke="#34d399" strokeWidth="2" />
                <text x="106" y="153" fill="#fde047" fontSize="11.5" fontWeight="bold" textAnchor="middle">1 GST (1 Jul 17)</text>

                <rect x="206" y="54" width="170" height="98" rx="10" fill="#0f172a" fillOpacity="0.88" stroke="#22d3ee" strokeWidth="2" />
                <text x="291" y="78" fill="#fde047" fontSize="11" fontWeight="bold" textAnchor="middle">27 ABCDE1234H 1Z5</text>
                <text x="291" y="99" fill="#6ee7b7" fontSize="9.5" fontWeight="bold" textAnchor="middle">State(27) + PAN(10) + Check</text>
                <text x="291" y="120" fill="#bae6fd" fontSize="10" fontWeight="bold" textAnchor="middle">CGST = SGST = ½ GST</text>
                <text x="291" y="139" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle">Goods: HSN | Service: SAC</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* B2B/B2C Watch Chain -> Output - ITC */}
                <rect x="24" y="56" width="76" height="44" rx="7" fill="#0369a1" stroke="#7dd3fc" strokeWidth="1.5" />
                <text x="62" y="76" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle">Mfg ₹200</text>
                <text x="62" y="91" fill="#fde047" fontSize="9" fontWeight="bold" textAnchor="middle">Tax ₹24</text>
                <line x1="102" y1="78" x2="122" y2="78" stroke="#34d399" strokeWidth="2" />
                <rect x="124" y="56" width="78" height="44" rx="7" fill="#0e7490" stroke="#67e8f9" strokeWidth="1.5" />
                <text x="163" y="76" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle">Whol ₹300</text>
                <text x="163" y="91" fill="#fde047" fontSize="9" fontWeight="bold" textAnchor="middle">Net ₹12</text>
                <line x1="204" y1="78" x2="224" y2="78" stroke="#34d399" strokeWidth="2" />
                <rect x="226" y="56" width="76" height="44" rx="7" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
                <text x="264" y="76" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle">Ret ₹400</text>
                <text x="264" y="91" fill="#fde047" fontSize="9" fontWeight="bold" textAnchor="middle">Net ₹12</text>
                <line x1="304" y1="78" x2="322" y2="78" stroke="#34d399" strokeWidth="2" />
                <rect x="324" y="56" width="54" height="44" rx="7" fill="#92400e" stroke="#fde047" strokeWidth="1.5" />
                <text x="351" y="76" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">User</text>
                <text x="351" y="91" fill="#fde047" fontSize="9" fontWeight="bold" textAnchor="middle">₹448</text>
                <rect x="74" y="122" width="252" height="40" rx="9" fill="#0f172a" fillOpacity="0.88" stroke="#34d399" strokeWidth="1.5" />
                <text x="200" y="146" fill="#6ee7b7" fontSize="11" fontWeight="bold" textAnchor="middle">GST Payable = Output Tax − Input Tax (ITC)</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Shares FV vs MV & Dividend-on-FV */}
                <rect x="32" y="52" width="154" height="96" rx="10" fill="#0f172a" fillOpacity="0.85" stroke="#fde047" strokeWidth="2" />
                <text x="109" y="78" fill="#fde047" fontSize="11" fontWeight="bold" textAnchor="middle">FV = Printed Value</text>
                <text x="109" y="100" fill="#34d399" fontSize="10" fontWeight="bold" textAnchor="middle">MV &gt; FV ⇒ Premium ▲</text>
                <text x="109" y="118" fill="#fb7185" fontSize="10" fontWeight="bold" textAnchor="middle">MV &lt; FV ⇒ Discount ▼</text>
                <text x="109" y="136" fill="#7dd3fc" fontSize="9.5" fontWeight="bold" textAnchor="middle">MV = FV ⇒ At Par</text>

                <rect x="204" y="52" width="166" height="96" rx="10" fill="#064e3b" fillOpacity="0.75" stroke="#34d399" strokeWidth="2" />
                <text x="287" y="78" fill="#ffffff" fontSize="10.5" fontWeight="bold" textAnchor="middle">Invested = n × MV</text>
                <text x="287" y="102" fill="#fde047" fontSize="10.5" fontWeight="bold" textAnchor="middle">Dividend ALWAYS on FV!</text>
                <text x="287" y="128" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">RoR = (Div ÷ Inv) × 100</text>
              </g>
            )}

            {idx === 3 && (
              <g>
                {/* Brokerage & SIP Volatility Wave */}
                <rect x="28" y="48" width="166" height="96" rx="10" fill="#0f172a" fillOpacity="0.85" stroke="#38bdf8" strokeWidth="2" />
                <text x="111" y="74" fill="#7dd3fc" fontSize="10.5" fontWeight="bold" textAnchor="middle">Brokerage on MV</text>
                <text x="111" y="96" fill="#6ee7b7" fontSize="9.5" fontWeight="bold" textAnchor="middle">Buy: MV + B + 18% GST</text>
                <text x="111" y="116" fill="#fda4af" fontSize="9.5" fontWeight="bold" textAnchor="middle">Sell: MV − B − 18% GST</text>
                <text x="111" y="134" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle">Demat • NSDL/CDSL</text>

                <rect x="208" y="48" width="164" height="96" rx="10" fill="#1e1b4b" fillOpacity="0.85" stroke="#a5b4fc" strokeWidth="2" />
                <text x="290" y="74" fill="#fde047" fontSize="10.5" fontWeight="bold" textAnchor="middle">Mutual Fund &amp; SIP</text>
                <text x="290" y="98" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">Units = Invested ÷ NAV</text>
                <text x="290" y="122" fill="#e0e7ff" fontSize="9.5" fontWeight="bold" textAnchor="middle">SIP ₹500+/mo • 3–15 yrs</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-cyan-950/85 px-2.5 py-1 text-[10px] font-bold text-cyan-200 border border-cyan-400/30">
          {t(slide.tag)}
        </span>

        <div className="absolute right-3 top-3 flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() =>
              setIdx(
                (i) =>
                  (i - 1 + ALGEBRA_CH4_STORY_SLIDES.length) %
                  ALGEBRA_CH4_STORY_SLIDES.length
              )
            }
            className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-800 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() =>
              setIdx((i) => (i + 1) % ALGEBRA_CH4_STORY_SLIDES.length)
            }
            className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-800 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <h2 className="text-base font-extrabold text-slate-900 leading-snug">
            {t(slide.title)}
          </h2>
          <p className="text-xs leading-relaxed text-slate-600">{t(slide.line)}</p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5">
            {ALGEBRA_CH4_STORY_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  i === idx
                    ? "w-6 bg-cyan-600"
                    : "w-2 bg-slate-200 hover:bg-slate-300"
                )}
              />
            ))}
          </div>

          <Link href={slide.ctaHref}>
            <Button size="sm" variant="secondary" className="h-8 text-xs">
              {t(slide.ctaLabel)}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
