"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ALGEBRA_CH2_STORY_SLIDES } from "@/data/chapters/quadratic-equations";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function QuadraticStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = ALGEBRA_CH2_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-indigo-200/80 bg-white shadow-sm">
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950/80 to-slate-900 select-none">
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
                id="quad-arrow"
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
                {/* Rectangular Plot x(x+10) = 200 -> x² + 10x - 200 = 0 */}
                <rect x="48" y="54" width="146" height="74" rx="10" fill="#065f46" fillOpacity="0.45" stroke="#34d399" strokeWidth="2.5" />
                <text x="121" y="95" fill="#6ee7b7" fontSize="13" fontWeight="bold" textAnchor="middle">Area = 200 m²</text>
                <text x="121" y="145" fill="#bae6fd" fontSize="11" fontWeight="bold" textAnchor="middle">Length = (x + 10)</text>
                <text x="26" y="95" fill="#fde047" fontSize="11" fontWeight="bold" textAnchor="middle">x</text>
                <path d="M 204 91 L 244 91" stroke="#fde047" strokeWidth="3" markerEnd="url(#quad-arrow)" />
                <rect x="252" y="55" width="124" height="72" rx="10" fill="#1e1b4b" fillOpacity="0.7" stroke="#818cf8" strokeWidth="2" />
                <text x="314" y="85" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">x² + 10x − 200 = 0</text>
                <text x="314" y="107" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">ax² + bx + c = 0 (a≠0)</text>
                <text x="200" y="176" fill="#cbd5e1" fontSize="10" fontWeight="bold" textAnchor="middle">Quadratic Equation in One Variable (Degree 2)</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Parabola Crossing X-axis at 2 Roots */}
                <line x1="36" y1="128" x2="215" y2="128" stroke="#e2e8f0" strokeWidth="2" opacity="0.75" />
                <line x1="126" y1="30" x2="126" y2="165" stroke="#818cf8" strokeWidth="1.5" opacity="0.5" />
                <path d="M 55 44 Q 126 196 197 44" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
                <circle cx="80" cy="128" r="5" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="172" cy="128" r="5" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
                <text x="72" y="146" fill="#6ee7b7" fontSize="11" fontWeight="bold">α</text>
                <text x="172" y="146" fill="#6ee7b7" fontSize="11" fontWeight="bold">β</text>
                <rect x="232" y="48" width="142" height="100" rx="10" fill="#1e1b4b" fillOpacity="0.75" stroke="#a5b4fc" strokeWidth="2" />
                <text x="303" y="76" fill="#fde047" fontSize="12" fontWeight="bold" textAnchor="middle">Δ = b² − 4ac</text>
                <text x="303" y="98" fill="#6ee7b7" fontSize="10" fontWeight="bold" textAnchor="middle">Δ &gt; 0 ⇒ 2 Real Roots</text>
                <text x="303" y="116" fill="#7dd3fc" fontSize="10" fontWeight="bold" textAnchor="middle">Δ = 0 ⇒ Equal Roots</text>
                <text x="303" y="134" fill="#fda4af" fontSize="10" fontWeight="bold" textAnchor="middle">Δ &lt; 0 ⇒ Not Real</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Vieta + Kandachal / Speed */}
                <rect x="40" y="48" width="145" height="66" rx="10" fill="#0f172a" fillOpacity="0.7" stroke="#7dd3fc" strokeWidth="2" />
                <text x="112" y="74" fill="#7dd3fc" fontSize="12" fontWeight="bold" textAnchor="middle">α + β = -b / a</text>
                <text x="112" y="96" fill="#6ee7b7" fontSize="12" fontWeight="bold" textAnchor="middle">α × β = c / a</text>
                <rect x="206" y="48" width="154" height="66" rx="10" fill="#064e3b" fillOpacity="0.7" stroke="#34d399" strokeWidth="2" />
                <text x="283" y="74" fill="#fde047" fontSize="11" fontWeight="bold" textAnchor="middle">x² + (x+7)² = (x+8)²</text>
                <text x="283" y="96" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">Discard x &lt; 0 ✓</text>
                <text x="200" y="154" fill="#cbd5e1" fontSize="11" fontWeight="bold" textAnchor="middle">Sets 2.1–2.6 &amp; Complete Problem Set 2</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-indigo-950/85 px-2.5 py-1 text-[10px] font-bold text-indigo-200 border border-indigo-400/30">
          {t(slide.tag)}
        </span>

        <div className="absolute right-3 top-3 flex items-center gap-1">
          <button
            type="button"
            onClick={() =>
              setIdx(
                (i) =>
                  (i - 1 + ALGEBRA_CH2_STORY_SLIDES.length) %
                  ALGEBRA_CH2_STORY_SLIDES.length
              )
            }
            aria-label="Previous story scene"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setIdx((i) => (i + 1) % ALGEBRA_CH2_STORY_SLIDES.length)
            }
            aria-label="Next story scene"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5">
          {ALGEBRA_CH2_STORY_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all cursor-pointer",
                i === idx ? "w-5 bg-blue-400" : "w-1.5 bg-white/40"
              )}
            />
          ))}
        </div>
      </div>

      <CardContent className="p-3.5 space-y-2.5">
        <div>
          <h2 className="font-display text-sm font-extrabold text-slate-900">
            {t(slide.title)}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {t(slide.line)}
          </p>
        </div>

        <Link href={slide.ctaHref} className="inline-block">
          <Button size="sm" className="bg-indigo-700 hover:bg-indigo-800 text-xs">
            {t(slide.ctaLabel)}
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
