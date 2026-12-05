"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MENSURATION_STORY_SLIDES } from "@/data/chapters/mensuration";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function MensurationStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = MENSURATION_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-orange-200/80 bg-white shadow-sm">
      {/* Compact Animated SVG Visual Stage */}
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 select-none">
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
            {/* Floor Grid */}
            <rect x="0" y="155" width="400" height="45" fill="#1e293b" opacity="0.8" />
            <line x1="0" y1="155" x2="400" y2="155" stroke="#38bdf8" strokeWidth="1.5" opacity="0.4" />

            {idx === 0 && (
              <g>
                {/* Water Cylinder Tank on Left */}
                <rect x="65" y="72" width="76" height="83" rx="6" fill="#0284c7" opacity="0.45" stroke="#38bdf8" strokeWidth="2.5" />
                <ellipse cx="103" cy="72" rx="38" ry="11" fill="#0369a1" stroke="#38bdf8" strokeWidth="2.5" />
                <ellipse cx="103" cy="155" rx="38" ry="11" fill="#0284c7" opacity="0.6" stroke="#38bdf8" strokeWidth="2" />
                <text x="103" y="122" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="bold">
                  πr²h
                </text>

                {/* Circus Tent (Cylinder + Cone) on Right */}
                <rect x="242" y="102" width="84" height="53" fill="#f97316" opacity="0.55" stroke="#fdba74" strokeWidth="2" />
                <polygon points="242,102 326,102 284,42" fill="#eab308" opacity="0.72" stroke="#fde047" strokeWidth="2.5" />
                <text x="284" y="92" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="bold">
                  πrl
                </text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Big Sphere melting */}
                <circle cx="95" cy="105" r="44" fill="#8b5cf6" opacity="0.65" stroke="#c4b5fd" strokeWidth="2.5" />
                <ellipse cx="95" cy="105" rx="44" ry="12" fill="none" stroke="#ddd6fe" strokeWidth="1.5" strokeDasharray="4 4" />
                <text x="95" y="110" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
                  4/3 πr³
                </text>

                {/* Arrow */}
                <path d="M 162 105 L 208 105 M 198 96 L 210 105 L 198 114" fill="none" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

                {/* Multiple Small Cylinders */}
                {[235, 282, 329].map((x) => (
                  <g key={x}>
                    <rect x={x} y="92" width="32" height="62" rx="4" fill="#10b981" opacity="0.6" stroke="#6ee7b7" strokeWidth="2" />
                    <ellipse cx={x + 16} cy="92" rx="16" ry="5" fill="#059669" stroke="#6ee7b7" strokeWidth="2" />
                  </g>
                ))}
                <text x="298" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="bold">
                  n × πR²H
                </text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Frustum on Left */}
                <polygon points="82,50 132,50 142,74 72,74" fill="#94a3b8" opacity="0.35" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 3" />
                <polygon points="72,88 142,88 162,155 52,155" fill="#f97316" opacity="0.65" stroke="#fdba74" strokeWidth="2.5" />
                <ellipse cx="107" cy="88" rx="35" ry="9" fill="#ea580c" stroke="#fdba74" strokeWidth="2" />
                <text x="107" y="132" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
                  Frustum
                </text>

                {/* Sector / Segment on Right */}
                <circle cx="290" cy="105" r="50" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                <path d="M 290 105 L 290 55 A 50 50 0 0 1 335 127 Z" fill="#3b82f6" opacity="0.78" stroke="#93c5fd" strokeWidth="2.5" />
                <text x="309" y="102" fill="#fef08a" fontSize="11" fontWeight="bold">
                  θ
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Bottom Progress Bars */}
        <div className="absolute bottom-2.5 inset-x-3 z-10 flex items-center gap-1.5">
          {MENSURATION_STORY_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Story slide ${i + 1}`}
              onClick={() => setIdx(i)}
              className="flex-1 py-1 cursor-pointer"
            >
              <div
                className={cn(
                  "h-1.5 w-full rounded-full transition-all",
                  i === idx ? "bg-amber-400" : i < idx ? "bg-white/80" : "bg-white/30"
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Caption & Manual Controls */}
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <h2 className="text-base font-extrabold text-slate-900 leading-snug">
            {t(slide.title)}
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t(slide.caption)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <Button
            size="sm"
            variant="outline"
            disabled={idx === 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </Button>

          {idx < MENSURATION_STORY_SLIDES.length - 1 ? (
            <Button
              size="sm"
              variant="default"
              onClick={() =>
                setIdx((i) => Math.min(MENSURATION_STORY_SLIDES.length - 1, i + 1))
              }
            >
              {t({ mr: "पुढे", semi: "Next", en: "Next" })}
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Link href="/books/geometry/mensuration/solids/">
              <Button size="sm" variant="accent">
                {t({
                  mr: "भाग १ सुरू करा",
                  semi: "Start Module 1",
                  en: "Start Module 1",
                })}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
