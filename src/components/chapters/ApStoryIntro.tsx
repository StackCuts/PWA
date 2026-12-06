"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ALGEBRA_CH3_STORY_SLIDES } from "@/data/chapters/arithmetic-progression";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ApStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = ALGEBRA_CH3_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-sky-200/80 bg-white shadow-sm">
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-sky-950/85 to-slate-900 select-none">
        <div
          className={cn(
            "h-full w-full transition-transform duration-500 ease-out",
            idx === 0 && "scale-100",
            idx === 1 && "scale-105",
            idx === 2 && "scale-105"
          )}
        >
          <svg
            viewBox="0 0 400 200"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <marker
                id="ap-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="6"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 7 3.5, 0 7" fill="#fde047" />
              </marker>
            </defs>

            {idx === 0 && (
              <g>
                {/* Staircase bars a, a+d, a+2d, a+3d with +d connectors */}
                <rect x="34" y="128" width="42" height="32" rx="6" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
                <text x="55" y="148" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">a</text>
                <rect x="92" y="106" width="42" height="54" rx="6" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
                <text x="113" y="138" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">a+d</text>
                <rect x="150" y="84" width="42" height="76" rx="6" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
                <text x="171" y="128" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">a+2d</text>
                <rect x="208" y="62" width="42" height="98" rx="6" fill="#059669" stroke="#34d399" strokeWidth="2" />
                <text x="229" y="114" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">a+3d</text>
                <path d="M 55 122 Q 84 96 108 101" fill="none" stroke="#fde047" strokeWidth="2" markerEnd="url(#ap-arrow)" />
                <text x="80" y="96" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">+d</text>
                <path d="M 113 100 Q 142 74 166 79" fill="none" stroke="#fde047" strokeWidth="2" markerEnd="url(#ap-arrow)" />
                <text x="138" y="74" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">+d</text>
                <path d="M 171 78 Q 200 52 224 57" fill="none" stroke="#fde047" strokeWidth="2" markerEnd="url(#ap-arrow)" />
                <text x="196" y="52" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">+d</text>
                <rect x="266" y="66" width="114" height="78" rx="10" fill="#0f172a" fillOpacity="0.8" stroke="#7dd3fc" strokeWidth="2" />
                <text x="323" y="94" fill="#7dd3fc" fontSize="11" fontWeight="bold" textAnchor="middle">d = t(n+1) − t(n)</text>
                <text x="323" y="114" fill="#6ee7b7" fontSize="10" fontWeight="bold" textAnchor="middle">+ve / −ve / Zero</text>
                <text x="323" y="132" fill="#cbd5e1" fontSize="9.5" fontWeight="bold" textAnchor="middle">Set 3.1 • Sequence</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Gauss Pairing & tn Formula */}
                <rect x="28" y="50" width="166" height="96" rx="10" fill="#0f172a" fillOpacity="0.85" stroke="#38bdf8" strokeWidth="2" />
                <text x="111" y="76" fill="#7dd3fc" fontSize="11" fontWeight="bold" textAnchor="middle">1 + 2 + ... + 100</text>
                <text x="111" y="98" fill="#fbbf24" fontSize="11" fontWeight="bold" textAnchor="middle">100 + 99 + ... + 1</text>
                <line x1="42" y1="108" x2="180" y2="108" stroke="#475569" strokeWidth="1.5" />
                <text x="111" y="128" fill="#34d399" fontSize="11.5" fontWeight="bold" textAnchor="middle">2S = 100 × 101 ⇒ 5050</text>
                <rect x="208" y="50" width="166" height="96" rx="10" fill="#1e1b4b" fillOpacity="0.85" stroke="#818cf8" strokeWidth="2" />
                <text x="291" y="78" fill="#fde047" fontSize="11.5" fontWeight="bold" textAnchor="middle">t_n = a + (n − 1)d</text>
                <text x="291" y="103" fill="#e0e7ff" fontSize="10.5" fontWeight="bold" textAnchor="middle">S_n = (n/2)[2a + (n−1)d]</text>
                <text x="291" y="126" fill="#6ee7b7" fontSize="10.5" fontWeight="bold" textAnchor="middle">S_n = (n/2)[t_1 + t_n]</text>
                <text x="200" y="174" fill="#cbd5e1" fontSize="10" fontWeight="bold" textAnchor="middle">Sets 3.2 &amp; 3.3 • Direct Jump &amp; Gauss Doubling</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Semicircle Spiral + 27-Row Auditorium */}
                <line x1="36" y1="105" x2="184" y2="105" stroke="#94a3b8" strokeWidth="1.5" />
                <path d="M 102 105 A 10 10 0 0 1 122 105" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                <path d="M 122 105 A 20 20 0 0 1 82 105" fill="none" stroke="#34d399" strokeWidth="2.5" />
                <path d="M 82 105 A 30 30 0 0 1 142 105" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
                <path d="M 142 105 A 40 40 0 0 1 62 105" fill="none" stroke="#f472b6" strokeWidth="2.5" />
                <text x="110" y="164" fill="#7dd3fc" fontSize="10" fontWeight="bold" textAnchor="middle">13 Semicircles = 143 cm</text>
                <rect x="206" y="48" width="166" height="96" rx="10" fill="#064e3b" fillOpacity="0.7" stroke="#34d399" strokeWidth="2" />
                <text x="289" y="75" fill="#fde047" fontSize="11" fontWeight="bold" textAnchor="middle">27 Auditorium Rows</text>
                <text x="289" y="96" fill="#a7f3d0" fontSize="10.5" fontWeight="bold" textAnchor="middle">t₁₅ = 48 • S₂₇ = 1242</text>
                <text x="289" y="118" fill="#bae6fd" fontSize="10" fontWeight="bold" textAnchor="middle">Leap 2016: n = 366</text>
                <text x="289" y="134" fill="#cbd5e1" fontSize="9.5" fontWeight="bold" textAnchor="middle">Set 3.4 &amp; Complete PS 3</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-sky-950/85 px-2.5 py-1 text-[10px] font-bold text-sky-200 border border-sky-400/30">
          {t(slide.tag)}
        </span>

        <div className="absolute right-3 top-3 flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() =>
              setIdx(
                (i) =>
                  (i - 1 + ALGEBRA_CH3_STORY_SLIDES.length) %
                  ALGEBRA_CH3_STORY_SLIDES.length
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
              setIdx((i) => (i + 1) % ALGEBRA_CH3_STORY_SLIDES.length)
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
            {ALGEBRA_CH3_STORY_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  i === idx
                    ? "w-6 bg-sky-600"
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
