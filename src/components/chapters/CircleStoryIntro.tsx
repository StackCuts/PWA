"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CIRCLE_STORY_SLIDES } from "@/data/chapters/circle";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function CircleStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = CIRCLE_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-sky-200/80 bg-white shadow-sm">
      {/* Compact Animated SVG Visual Stage */}
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-sky-950 to-slate-900 select-none">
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
            <rect x="0" y="158" width="400" height="42" fill="#0f172a" opacity="0.85" />
            <line x1="0" y1="158" x2="400" y2="158" stroke="#38bdf8" strokeWidth="1.5" opacity="0.45" />

            {idx === 0 && (
              <g>
                {/* Circle + Tangent line & External Point D -> DP = DQ */}
                <circle cx="155" cy="94" r="52" fill="#0284c7" fillOpacity="0.22" stroke="#7dd3fc" strokeWidth="2.5" />
                <circle cx="155" cy="94" r="3.5" fill="#fde047" />
                <text x="142" y="98" fill="#fde047" fontSize="11" fontWeight="bold">O</text>
                {/* External point D */}
                <circle cx="290" cy="94" r="4" fill="#fbbf24" />
                <text x="298" y="98" fill="#fde68a" fontSize="12" fontWeight="bold">D</text>
                {/* Radii to P and Q */}
                <line x1="155" y1="94" x2="175" y2="46" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 3" />
                <line x1="155" y1="94" x2="175" y2="142" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 3" />
                {/* Tangents DP & DQ */}
                <line x1="175" y1="46" x2="290" y2="94" stroke="#38bdf8" strokeWidth="3" />
                <line x1="175" y1="142" x2="290" y2="94" stroke="#34d399" strokeWidth="3" />
                <circle cx="175" cy="46" r="3" fill="#ffffff" />
                <circle cx="175" cy="142" r="3" fill="#ffffff" />
                <text x="172" y="38" fill="#ffffff" fontSize="10" fontWeight="bold">P (90°)</text>
                <text x="172" y="152" fill="#ffffff" fontSize="10" fontWeight="bold">Q (90°)</text>
                <text x="242" y="59" fill="#7dd3fc" fontSize="11" fontWeight="bold">DP = DQ</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* External touch left vs Internal touch right */}
                <circle cx="102" cy="92" r="38" fill="#0284c7" fillOpacity="0.25" stroke="#7dd3fc" strokeWidth="2.2" />
                <circle cx="164" cy="92" r="24" fill="#0d9488" fillOpacity="0.25" stroke="#5eead4" strokeWidth="2.2" />
                <line x1="102" y1="92" x2="164" y2="92" stroke="#fde047" strokeWidth="2" />
                <circle cx="102" cy="92" r="3" fill="#ffffff" />
                <circle cx="140" cy="92" r="3" fill="#fb7185" />
                <circle cx="164" cy="92" r="3" fill="#ffffff" />
                <text x="133" y="144" textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontWeight="bold">External: d = R + r</text>

                {/* Right: Internal Touch */}
                <circle cx="298" cy="92" r="44" fill="#0284c7" fillOpacity="0.18" stroke="#7dd3fc" strokeWidth="2.2" />
                <circle cx="316" cy="92" r="26" fill="#f59e0b" fillOpacity="0.24" stroke="#fcd34d" strokeWidth="2.2" />
                <line x1="298" y1="92" x2="342" y2="92" stroke="#fde047" strokeWidth="2" />
                <circle cx="298" cy="92" r="3" fill="#ffffff" />
                <circle cx="316" cy="92" r="3" fill="#ffffff" />
                <circle cx="342" cy="92" r="3" fill="#fb7185" />
                <text x="302" y="149" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="bold">Internal: d = R − r</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Central angle 2x vs Inscribed x on left, Cyclic quad on right */}
                <circle cx="115" cy="90" r="48" fill="#0284c7" fillOpacity="0.22" stroke="#7dd3fc" strokeWidth="2.2" />
                <circle cx="115" cy="90" r="3" fill="#fde047" />
                <polyline points="82,124 115,90 148,124" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                <polyline points="82,124 115,42 148,124" fill="none" stroke="#34d399" strokeWidth="2.5" />
                <text x="115" y="106" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="bold">2θ</text>
                <text x="115" y="64" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="bold">θ</text>
                <text x="115" y="152" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="bold">Inscribed = ½ Arc</text>

                {/* Right: Intersecting chords */}
                <circle cx="285" cy="90" r="48" fill="#0d9488" fillOpacity="0.22" stroke="#5eead4" strokeWidth="2.2" />
                <line x1="244" y1="70" x2="328" y2="108" stroke="#fde047" strokeWidth="2.5" />
                <line x1="258" y1="128" x2="314" y2="50" stroke="#38bdf8" strokeWidth="2.5" />
                <circle cx="286" cy="89" r="3.5" fill="#fb7185" />
                <text x="285" y="152" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="bold">AE · EB = CE · ED</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-extrabold text-sky-300 backdrop-blur-xs">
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
            {CIRCLE_STORY_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Story slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  idx === i ? "w-5 bg-sky-600" : "w-2 bg-slate-200"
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
                setIdx((i) => (i - 1 + CIRCLE_STORY_SLIDES.length) % CIRCLE_STORY_SLIDES.length)
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {idx < CIRCLE_STORY_SLIDES.length - 1 ? (
              <Button
                size="sm"
                onClick={() => setIdx((i) => i + 1)}
                className="bg-sky-700 hover:bg-sky-800"
              >
                {t({ mr: "पुढे", semi: "Next", en: "Next" })}
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            ) : (
              <Link href="/books/geometry/circle/tangents-touching/">
                <Button size="sm" className="bg-sky-700 hover:bg-sky-800">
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
