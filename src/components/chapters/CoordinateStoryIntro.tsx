"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { COORDINATE_STORY_SLIDES } from "@/data/chapters/coordinate";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function CoordinateStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = COORDINATE_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-indigo-200/80 bg-white shadow-sm">
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950/75 to-slate-900 select-none">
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
            {/* Subtle XY Grid lines */}
            <line x1="30" y1="152" x2="370" y2="152" stroke="#818cf8" strokeWidth="1.5" opacity="0.5" />
            <line x1="90" y1="22" x2="90" y2="180" stroke="#818cf8" strokeWidth="1.5" opacity="0.5" />

            {idx === 0 && (
              <g>
                {/* Right triangle distance formula Fig 5.7 */}
                <polygon points="130,132 290,132 290,46" fill="#6366f1" fillOpacity="0.22" stroke="#34d399" strokeWidth="2.4" />
                <line x1="130" y1="132" x2="290" y2="46" stroke="#fde047" strokeWidth="3.2" />
                <rect x="278" y="120" width="12" height="12" fill="none" stroke="#fde047" strokeWidth="1.8" />
                <circle cx="130" cy="132" r="5" fill="#60a5fa" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="290" cy="46" r="5" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
                <text x="116" y="148" fill="#cbd5e1" fontSize="11" fontWeight="bold">A(x₁, y₁)</text>
                <text x="296" y="48" fill="#6ee7b7" fontSize="11" fontWeight="bold">B(x₂, y₂)</text>
                <text x="192" y="147" fill="#a5b4fc" fontSize="10" fontWeight="bold">x₂ − x₁</text>
                <text x="296" y="95" fill="#a5b4fc" fontSize="10" fontWeight="bold">y₂ − y₁</text>
                <text x="176" y="78" fill="#fde047" fontSize="11" fontWeight="bold">√(Δx² + Δy²)</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Section ratio & Centroid triangle */}
                <polygon points="75,146 215,146 155,44" fill="#6366f1" fillOpacity="0.22" stroke="#a5b4fc" strokeWidth="2.2" />
                <line x1="155" y1="44" x2="145" y2="146" stroke="#fde047" strokeWidth="2" strokeDasharray="4 3" />
                <circle cx="148" cy="112" r="5.5" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.8" />
                <text x="157" y="114" fill="#fda4af" fontSize="11" fontWeight="bold">G (2:1)</text>
                {/* Ratio bar */}
                <line x1="250" y1="110" x2="365" y2="56" stroke="#34d399" strokeWidth="2.8" />
                <circle cx="296" cy="88" r="5" fill="#fde047" stroke="#ffffff" strokeWidth="1.5" />
                <text x="262" y="84" fill="#cbd5e1" fontSize="10" fontWeight="bold">m</text>
                <text x="330" y="64" fill="#cbd5e1" fontSize="10" fontWeight="bold">n</text>
                <text x="255" y="138" fill="#a5b4fc" fontSize="10" fontWeight="bold">(mx₂+nx₁)/(m+n)</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Hill Slope tan theta */}
                <polygon points="105,152 325,152 325,52" fill="#4f46e5" fillOpacity="0.26" stroke="#818cf8" strokeWidth="1.6" />
                <line x1="70" y1="168" x2="345" y2="43" stroke="#34d399" strokeWidth="3.2" />
                <path d="M 145 152 A 40 40 0 0 0 137 134" fill="none" stroke="#fde047" strokeWidth="2.2" />
                <text x="152" y="143" fill="#fde047" fontSize="11" fontWeight="bold">θ</text>
                <text x="180" y="95" fill="#6ee7b7" fontSize="12" fontWeight="bold">m = tan θ = (y₂−y₁)/(x₂−x₁)</text>
                <line x1="125" y1="115" x2="295" y2="38" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" />
                <text x="195" y="45" fill="#7dd3fc" fontSize="10" fontWeight="bold">Parallel ⇒ Same m!</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-indigo-950/85 px-2.5 py-1 text-[10px] font-bold text-indigo-200 border border-indigo-400/30">
          {t(slide.badge)}
        </span>
      </div>

      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900">
            {t(slide.title)}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {t(slide.body)}
          </p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex gap-1.5">
            {COORDINATE_STORY_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Story slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  idx === i ? "w-5 bg-indigo-700" : "w-2 bg-slate-200"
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
                setIdx(
                  (i) =>
                    (i - 1 + COORDINATE_STORY_SLIDES.length) %
                    COORDINATE_STORY_SLIDES.length
                )
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {idx < COORDINATE_STORY_SLIDES.length - 1 ? (
              <Button
                size="sm"
                onClick={() => setIdx((i) => i + 1)}
                className="bg-indigo-700 hover:bg-indigo-800"
              >
                {t({ mr: "पुढे", semi: "Next", en: "Next" })}
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            ) : (
              <Link href="/books/geometry/coordinate-geometry/distance-formula/">
                <Button size="sm" className="bg-indigo-700 hover:bg-indigo-800">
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
