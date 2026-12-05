"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PYTHAGORAS_STORY_SLIDES } from "@/data/chapters/pythagoras";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function PythagorasStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = PYTHAGORAS_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-teal-200/80 bg-white shadow-sm">
      {/* Compact Animated SVG Visual Stage */}
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-teal-950 to-slate-900 select-none">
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
            <rect x="0" y="155" width="400" height="45" fill="#1e293b" opacity="0.85" />
            <line x1="0" y1="155" x2="400" y2="155" stroke="#2dd4bf" strokeWidth="1.5" opacity="0.45" />

            {idx === 0 && (
              <g>
                {/* 3-4-5 right triangle with 3 geometric squares */}
                <polygon points="150,120 206,120 150,78" fill="#14b8a6" opacity="0.7" stroke="#99f6e4" strokeWidth="2" />
                {/* Bottom square (4x4 -> 56x56) */}
                <rect x="150" y="120" width="56" height="56" fill="#0284c7" opacity="0.45" stroke="#7dd3fc" strokeWidth="1.5" />
                <text x="178" y="152" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="bold">4² = 16</text>
                {/* Left square (3x3 -> 42x42) */}
                <rect x="108" y="78" width="42" height="42" fill="#10b981" opacity="0.45" stroke="#6ee7b7" strokeWidth="1.5" />
                <text x="129" y="103" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="bold">3²=9</text>
                {/* Tilted square on hypotenuse (5x5) */}
                <polygon points="150,78 206,120 248,64 192,22" fill="#f59e0b" opacity="0.45" stroke="#fde68a" strokeWidth="1.5" />
                <text x="200" y="75" textAnchor="middle" fill="#fef3c7" fontSize="11" fontWeight="bold">5² = 25!</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Two parallel walls + 5.8m pivoting ladder */}
                <rect x="52" y="35" width="18" height="120" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
                <rect x="330" y="30" width="18" height="125" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
                {/* Street center mark */}
                <circle cx="195" cy="155" r="5" fill="#fbbf24" />
                {/* Ladder positions */}
                <line x1="195" y1="155" x2="70" y2="62" stroke="#2dd4bf" strokeWidth="4" strokeLinecap="round" />
                <line x1="195" y1="155" x2="330" y2="56" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                <text x="125" y="96" fill="#99f6e4" fontSize="11" fontWeight="bold">5.8m</text>
                <text x="268" y="95" fill="#fde68a" fontSize="11" fontWeight="bold">5.8m</text>
                <text x="82" y="114" fill="#cbd5e1" fontSize="10" fontWeight="bold">4m</text>
                <text x="308" y="110" fill="#cbd5e1" fontSize="10" fontWeight="bold">4.2m</text>
                <text x="132" y="172" textAnchor="middle" fill="#5eead4" fontSize="11" fontWeight="bold">4.2m</text>
                <text x="265" y="172" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="bold">4.0m</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* 30-60-90 triangle left */}
                <polygon points="65,150 155,150 65,45" fill="#14b8a6" opacity="0.45" stroke="#99f6e4" strokeWidth="2" />
                <text x="73" y="72" fill="#fde047" fontSize="10" fontWeight="bold">30°</text>
                <text x="124" y="143" fill="#fde047" fontSize="10" fontWeight="bold">60°</text>
                <text x="115" y="92" fill="#ffffff" fontSize="10" fontWeight="bold">Hyp</text>
                <text x="110" y="168" textAnchor="middle" fill="#5eead4" fontSize="10" fontWeight="bold">½ Hyp</text>
                {/* 45-45-90 triangle right */}
                <polygon points="240,150 325,150 240,65" fill="#0284c7" opacity="0.45" stroke="#7dd3fc" strokeWidth="2" />
                <text x="247" y="90" fill="#fde047" fontSize="10" fontWeight="bold">45°</text>
                <text x="298" y="143" fill="#fde047" fontSize="10" fontWeight="bold">45°</text>
                <text x="282" y="168" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="bold">1/√2 Hyp</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-extrabold text-teal-300 backdrop-blur-xs">
          {t(slide.badge)}
        </span>
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <h2 className="text-sm font-extrabold text-slate-900 leading-snug">
            {t(slide.title)}
          </h2>
          <p className="text-xs leading-relaxed text-slate-600">
            {t(slide.body)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5">
            {PYTHAGORAS_STORY_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Story slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  idx === i ? "w-5 bg-teal-600" : "w-2 bg-slate-200"
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              aria-label="Previous slide"
              onClick={() =>
                setIdx((i) => (i - 1 + PYTHAGORAS_STORY_SLIDES.length) % PYTHAGORAS_STORY_SLIDES.length)
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {idx < PYTHAGORAS_STORY_SLIDES.length - 1 ? (
              <Button
                size="sm"
                onClick={() => setIdx((i) => i + 1)}
                className="bg-teal-700 hover:bg-teal-800"
              >
                {t({ mr: "पुढे", semi: "Next", en: "Next" })}
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            ) : (
              <Link href="/books/geometry/pythagoras/triplets-special/">
                <Button size="sm" className="bg-teal-700 hover:bg-teal-800">
                  {t({ mr: "मॉड्यूल १ सुरू", semi: "Start M1", en: "Start M1" })}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
