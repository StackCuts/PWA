"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ALGEBRA_CH6_STORY_SLIDES } from "@/data/chapters/statistics";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function StatsStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = ALGEBRA_CH6_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-teal-200/80 bg-white shadow-sm">
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-teal-950/85 to-slate-900 select-none">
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
                {/* Weighted Seesaw Balance Beam for Mean */}
                <rect x="24" y="48" width="184" height="96" rx="10" fill="#042f2e" fillOpacity="0.88" stroke="#2dd4bf" strokeWidth="2" />
                <text x="116" y="68" fill="#5eead4" fontSize="10" fontWeight="bold" textAnchor="middle">Mean Balance Fulcrum</text>
                {/* Beam + Fulcrum */}
                <line x1="42" y1="114" x2="190" y2="114" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
                <polygon points="116,115 106,133 126,133" fill="#14b8a6" />
                <rect x="52" y="96" width="14" height="18" rx="2" fill="#38bdf8" />
                <rect x="80" y="84" width="14" height="30" rx="2" fill="#2dd4bf" />
                <rect x="112" y="88" width="14" height="26" rx="2" fill="#fde047" />
                <rect x="148" y="92" width="14" height="22" rx="2" fill="#34d399" />
                <text x="116" y="141" fill="#fde047" fontSize="8.5" fontWeight="bold" textAnchor="middle">X̄ stays locked at center!</text>

                <rect x="220" y="48" width="156" height="96" rx="10" fill="#0f172a" fillOpacity="0.9" stroke="#34d399" strokeWidth="2" />
                <text x="298" y="70" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">3 Mean Methods</text>
                <text x="298" y="89" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">Direct: ∑xᵢfᵢ / N</text>
                <text x="298" y="107" fill="#5eead4" fontSize="9" fontWeight="bold" textAnchor="middle">Assumed: A + d̄</text>
                <text x="298" y="125" fill="#6ee7b7" fontSize="9" fontWeight="bold" textAnchor="middle">Step Dev: A + ū·g</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Hotel Skew: Mean ₹113 vs Median ₹70-80 */}
                <rect x="24" y="46" width="174" height="100" rx="10" fill="#0f172a" fillOpacity="0.9" stroke="#f59e0b" strokeWidth="2" />
                <text x="111" y="68" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">Hotel Meal Skew (p.139)</text>
                <text x="111" y="88" fill="#cbd5e1" fontSize="8.5" fontWeight="bold" textAnchor="middle">40, 45, 60..100 &amp; ₹500 VIP!</text>
                <text x="111" y="108" fill="#fda4af" fontSize="9.5" fontWeight="bold" textAnchor="middle">Mean = ₹113 (Skewed!)</text>
                <text x="111" y="128" fill="#6ee7b7" fontSize="9.5" fontWeight="bold" textAnchor="middle">Median = ₹70–80 ✓</text>

                <rect x="210" y="46" width="166" height="100" rx="10" fill="#042f2e" fillOpacity="0.9" stroke="#2dd4bf" strokeWidth="2" />
                <text x="293" y="68" fill="#5eead4" fontSize="10" fontWeight="bold" textAnchor="middle">Median &amp; Mode</text>
                <text x="293" y="89" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">Continuous Classes (±0.5)</text>
                <text x="293" y="109" fill="#fde047" fontSize="9" fontWeight="bold" textAnchor="middle">cf Slice at N/2</text>
                <text x="293" y="129" fill="#a7f3d0" fontSize="9" fontWeight="bold" textAnchor="middle">Peak Modal Bracket f₀,f₁,f₂</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Histogram + Krink Mark + Frequency Polygon */}
                <rect x="24" y="46" width="176" height="100" rx="10" fill="#0f172a" fillOpacity="0.9" stroke="#38bdf8" strokeWidth="2" />
                <text x="112" y="66" fill="#7dd3fc" fontSize="10" fontWeight="bold" textAnchor="middle">Histogram &amp; Polygon</text>
                <line x1="42" y1="128" x2="184" y2="128" stroke="#94a3b8" strokeWidth="2" />
                {/* Krink zig-zag */}
                <polyline points="46,128 52,122 58,134 64,128" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <rect x="70" y="104" width="22" height="24" fill="#0d9488" stroke="#5eead4" />
                <rect x="92" y="82" width="22" height="46" fill="#0284c7" stroke="#7dd3fc" />
                <rect x="114" y="92" width="22" height="36" fill="#0d9488" stroke="#5eead4" />
                <rect x="136" y="110" width="22" height="18" fill="#0284c7" stroke="#7dd3fc" />
                <polyline points="60,128 81,104 103,82 125,92 147,110 168,128" fill="none" stroke="#fde047" strokeWidth="2.2" />

                <rect x="212" y="46" width="164" height="100" rx="10" fill="#042f2e" fillOpacity="0.9" stroke="#2dd4bf" strokeWidth="2" />
                <text x="294" y="70" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">PS 6.4 &amp; 6.5 Rules</text>
                <text x="294" y="92" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">Krink (~) for non-0 start</text>
                <text x="294" y="111" fill="#5eead4" fontSize="9" fontWeight="bold" textAnchor="middle">Plot (class mark xᵢ, fᵢ)</text>
                <text x="294" y="130" fill="#a7f3d0" fontSize="9" fontWeight="bold" textAnchor="middle">Zero flanks close figure</text>
              </g>
            )}

            {idx === 3 && (
              <g>
                {/* 360 deg Pie Chart Protractor */}
                <rect x="26" y="46" width="162" height="100" rx="10" fill="#0f172a" fillOpacity="0.9" stroke="#fde047" strokeWidth="2" />
                <text x="107" y="68" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">Pie Protractor 360°</text>
                <circle cx="107" cy="108" r="28" fill="#0f766e" stroke="#f8fafc" strokeWidth="1.5" />
                <path d="M107,108 L107,80 A28,28 0 0,1 135,108 Z" fill="#38bdf8" stroke="#f8fafc" strokeWidth="1.2" />
                <path d="M107,108 L135,108 A28,28 0 0,1 89,129 Z" fill="#f59e0b" stroke="#f8fafc" strokeWidth="1.2" />

                <rect x="200" y="46" width="176" height="100" rx="10" fill="#042f2e" fillOpacity="0.9" stroke="#34d399" strokeWidth="2" />
                <text x="288" y="69" fill="#6ee7b7" fontSize="10" fontWeight="bold" textAnchor="middle">Central Angle &amp; PS 6</text>
                <text x="288" y="91" fill="#fde047" fontSize="9" fontWeight="bold" textAnchor="middle">θ = (Score / Total) × 360°</text>
                <text x="288" y="111" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">Sum of angles = 360°</text>
                <text x="288" y="131" fill="#a7f3d0" fontSize="9" fontWeight="bold" textAnchor="middle">PS 6.6 + Misc-6 Q1–Q18</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-teal-950/85 px-2.5 py-1 text-[10px] font-bold text-teal-200 border border-teal-400/30">
          {t(slide.tag)}
        </span>

        <div className="absolute bottom-2.5 right-3 flex items-center gap-1">
          {ALGEBRA_CH6_STORY_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Story slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all cursor-pointer",
                i === idx ? "w-5 bg-teal-400" : "w-1.5 bg-white/40 hover:bg-white/70"
              )}
            />
          ))}
        </div>
      </div>

      <CardContent className="p-3.5 space-y-2.5">
        <div className="space-y-1">
          <h2 className="text-sm font-extrabold text-slate-900 leading-snug">
            {t(slide.title)}
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">{t(slide.line)}</p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-1">
            <Button
              type="button"
              size="icon"
              variant="outline"
              className="h-8 w-8"
              disabled={idx === 0}
              onClick={() => setIdx((v) => Math.max(0, v - 1))}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="outline"
              className="h-8 w-8"
              disabled={idx === ALGEBRA_CH6_STORY_SLIDES.length - 1}
              onClick={() =>
                setIdx((v) => Math.min(ALGEBRA_CH6_STORY_SLIDES.length - 1, v + 1))
              }
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Link href={slide.ctaHref}>
            <Button size="sm" className="bg-teal-700 hover:bg-teal-800 text-xs">
              {t(slide.ctaLabel)}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
