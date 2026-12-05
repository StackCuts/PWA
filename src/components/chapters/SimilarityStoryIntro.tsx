"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SIMILARITY_STORY_SLIDES } from "@/data/chapters/similarity";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SimilarityStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = SIMILARITY_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-emerald-200/80 bg-white shadow-sm">
      {/* Compact Animated SVG Visual Stage */}
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 select-none">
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
            <line x1="0" y1="155" x2="400" y2="155" stroke="#34d399" strokeWidth="1.5" opacity="0.45" />

            {idx === 0 && (
              <g>
                {/* Sun rays */}
                <circle cx="345" cy="34" r="16" fill="#fbbf24" opacity="0.9" />
                {/* Big Pole 8m & Shadow 12m */}
                <line x1="80" y1="55" x2="80" y2="155" stroke="#10b981" strokeWidth="5" />
                <line x1="80" y1="155" x2="175" y2="155" stroke="#fde047" strokeWidth="3.5" />
                <line x1="80" y1="55" x2="175" y2="155" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
                <text x="64" y="110" fill="#a7f3d0" fontSize="12" fontWeight="bold">8m</text>
                <text x="128" y="172" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="bold">x = 12m</text>

                {/* Small Pole 4m & Shadow 6m */}
                <line x1="230" y1="105" x2="230" y2="155" stroke="#38bdf8" strokeWidth="5" />
                <line x1="230" y1="155" x2="290" y2="155" stroke="#fde047" strokeWidth="3.5" />
                <line x1="230" y1="105" x2="290" y2="155" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
                <text x="215" y="133" fill="#bae6fd" fontSize="12" fontWeight="bold">4m</text>
                <text x="260" y="172" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="bold">6m</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Shared vertex triangles on collinear base */}
                <polygon points="75,155 215,155 185,48" fill="#10b981" opacity="0.65" stroke="#a7f3d0" strokeWidth="2" />
                <polygon points="215,155 325,155 185,48" fill="#f97316" opacity="0.65" stroke="#fed7aa" strokeWidth="2" />
                <line x1="185" y1="48" x2="185" y2="155" stroke="#fef08a" strokeWidth="2" strokeDasharray="4 4" />
                <text x="193" y="112" fill="#fef08a" fontSize="12" fontWeight="bold">h</text>
                <text x="145" y="172" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="bold">b₁</text>
                <text x="270" y="172" textAnchor="middle" fill="#fed7aa" fontSize="11" fontWeight="bold">b₂</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Scale 1 vs Scale 2 (4 subtriangles) */}
                <polygon points="70,150 130,150 100,98" fill="#38bdf8" opacity="0.7" stroke="#bae6fd" strokeWidth="2" />
                <text x="100" y="172" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="bold">Side = 1 (A = 1)</text>
                <text x="170" y="128" textAnchor="middle" fill="#fde047" fontSize="16" fontWeight="bold">→</text>
                <polygon points="210,150 330,150 270,46" fill="#10b981" opacity="0.45" stroke="#a7f3d0" strokeWidth="2" />
                <line x1="240" y1="98" x2="300" y2="98" stroke="#a7f3d0" strokeWidth="1.5" />
                <line x1="240" y1="98" x2="270" y2="150" stroke="#a7f3d0" strokeWidth="1.5" />
                <line x1="300" y1="98" x2="270" y2="150" stroke="#a7f3d0" strokeWidth="1.5" />
                <text x="270" y="172" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="bold">Side = 2 (Area = 4!)</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300 backdrop-blur-xs">
          {t(slide.badge)}
        </span>
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <h2 className="text-sm font-extrabold text-slate-900 leading-snug">
            {t(slide.title)}
          </h2>
          <p className="text-xs leading-relaxed text-slate-600">
            {t(slide.caption)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5">
            <Button
              size="icon"
              variant="outline"
              aria-label="Previous slide"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex gap-1 px-1">
              {SIMILARITY_STORY_SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Story slide ${i + 1}`}
                  onClick={() => setIdx(i)}
                  className={cn(
                    "h-2 rounded-full transition-all cursor-pointer",
                    i === idx ? "w-5 bg-emerald-600" : "w-2 bg-slate-300"
                  )}
                />
              ))}
            </div>
            <Button
              size="icon"
              variant="outline"
              aria-label="Next slide"
              disabled={idx === SIMILARITY_STORY_SLIDES.length - 1}
              onClick={() =>
                setIdx((i) => Math.min(SIMILARITY_STORY_SLIDES.length - 1, i + 1))
              }
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Link href="/books/geometry/similarity/areas-ratio/">
            <Button size="sm" variant="default">
              {t({
                mr: "पहिला भाग सुरू करा",
                semi: "Start Module 1",
                en: "Start Module 1",
              })}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
