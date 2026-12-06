"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ALGEBRA_CH1_STORY_SLIDES } from "@/data/chapters/linear-equations";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LinearEqStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = ALGEBRA_CH1_STORY_SLIDES[idx];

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
                id="arrow"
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
                {/* Equation Balance Scale Beam */}
                <line x1="200" y1="54" x2="200" y2="152" stroke="#93c5fd" strokeWidth="4" />
                <polygon points="182,152 218,152 200,136" fill="#60a5fa" opacity="0.65" />
                <line x1="88" y1="68" x2="312" y2="68" stroke="#e2e8f0" strokeWidth="3.5" />
                {/* Left Pan: 5x - 3y + 3y */}
                <rect x="64" y="84" width="112" height="38" rx="8" fill="#1d4ed8" fillOpacity="0.45" stroke="#60a5fa" strokeWidth="2" />
                <text x="120" y="107" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">14x (−3y + 3y = 0)</text>
                {/* Right Pan: 14 */}
                <rect x="242" y="84" width="96" height="38" rx="8" fill="#047857" fillOpacity="0.45" stroke="#34d399" strokeWidth="2" />
                <text x="290" y="107" fill="#6ee7b7" fontSize="13" fontWeight="bold" textAnchor="middle">= 14 ⇒ x = 1</text>
                <text x="200" y="176" fill="#fde047" fontSize="11" fontWeight="bold" textAnchor="middle">Elimination Zero-Pair Balance Beam!</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Intersecting Lines & Determinant Columns */}
                <line x1="40" y1="150" x2="220" y2="150" stroke="#818cf8" strokeWidth="1.5" opacity="0.55" />
                <line x1="85" y1="30" x2="85" y2="175" stroke="#818cf8" strokeWidth="1.5" opacity="0.55" />
                <line x1="55" y1="164" x2="200" y2="42" stroke="#34d399" strokeWidth="3" />
                <line x1="60" y1="54" x2="210" y2="162" stroke="#38bdf8" strokeWidth="3" />
                <circle cx="130" cy="102" r="6" fill="#fde047" stroke="#ffffff" strokeWidth="1.8" />
                <text x="142" y="98" fill="#fde047" fontSize="11" fontWeight="bold">(x, y) Meet!</text>
                {/* Right Determinant Box */}
                <rect x="245" y="48" width="125" height="96" rx="10" fill="#1e1b4b" fillOpacity="0.7" stroke="#a5b4fc" strokeWidth="2" />
                <text x="307" y="78" fill="#c7d2fe" fontSize="13" fontWeight="bold" textAnchor="middle">| a  b | = ad − bc</text>
                <text x="307" y="100" fill="#c7d2fe" fontSize="13" fontWeight="bold" textAnchor="middle">| c  d |</text>
                <text x="307" y="128" fill="#fde047" fontSize="11" fontWeight="bold" textAnchor="middle">x = Dx/D, y = Dy/D</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Substitution Gate & Downstream/Upstream Boat */}
                <rect x="44" y="46" width="124" height="58" rx="10" fill="#0f172a" fillOpacity="0.7" stroke="#fb7185" strokeWidth="2" />
                <text x="106" y="72" fill="#fda4af" fontSize="12" fontWeight="bold" textAnchor="middle">4/x + 5/y = 7</text>
                <text x="106" y="92" fill="#cbd5e1" fontSize="10" fontWeight="bold" textAnchor="middle">1/x = m, 1/y = n</text>
                <path d="M 176 75 L 222 75" stroke="#fde047" strokeWidth="3" markerEnd="url(#arrow)" />
                <rect x="228" y="46" width="128" height="58" rx="10" fill="#064e3b" fillOpacity="0.7" stroke="#34d399" strokeWidth="2" />
                <text x="292" y="72" fill="#6ee7b7" fontSize="12" fontWeight="bold" textAnchor="middle">4m + 5n = 7</text>
                <text x="292" y="92" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">Linear System!</text>
                <text x="200" y="148" fill="#7dd3fc" fontSize="12" fontWeight="bold" textAnchor="middle">Downstream (x + y)  •  Upstream (x − y)</text>
                <text x="200" y="170" fill="#cbd5e1" fontSize="10" fontWeight="bold" textAnchor="middle">Sets 1.4, 1.5 & Problem Set 1 Mastery</text>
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
                  (i - 1 + ALGEBRA_CH1_STORY_SLIDES.length) %
                  ALGEBRA_CH1_STORY_SLIDES.length
              )
            }
            aria-label="Previous story slide"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-xs hover:bg-white cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setIdx((i) => (i + 1) % ALGEBRA_CH1_STORY_SLIDES.length)
            }
            aria-label="Next story slide"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-xs hover:bg-white cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <CardContent className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-extrabold text-slate-900">
            {t(slide.title)}
          </h2>
          <div className="flex gap-1 shrink-0">
            {ALGEBRA_CH1_STORY_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Story slide ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all cursor-pointer",
                  i === idx ? "w-5 bg-indigo-700" : "w-1.5 bg-slate-300"
                )}
              />
            ))}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-slate-600">{t(slide.line)}</p>

        <div className="flex items-center justify-end">
          <Link href={slide.ctaHref}>
            <Button size="sm" className="bg-indigo-700 hover:bg-indigo-800 text-xs">
              {t(slide.ctaLabel)}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
