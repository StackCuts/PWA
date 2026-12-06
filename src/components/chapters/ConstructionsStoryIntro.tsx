"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CONSTRUCTIONS_STORY_SLIDES } from "@/data/chapters/constructions";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ConstructionsStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = CONSTRUCTIONS_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-amber-200/80 bg-white shadow-sm">
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-amber-950/60 to-slate-900 select-none">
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
            <rect x="0" y="160" width="400" height="40" fill="#0f172a" opacity="0.85" />
            <line x1="0" y1="160" x2="400" y2="160" stroke="#f59e0b" strokeWidth="1.5" opacity="0.45" />

            {idx === 0 && (
              <g>
                {/* Similar triangles 5:3 inside */}
                <polygon points="75,148 275,148 145,48" fill="#f59e0b" fillOpacity="0.18" stroke="#fcd34d" strokeWidth="2.4" />
                <polygon points="75,148 195,148 117,88" fill="#10b981" fillOpacity="0.28" stroke="#34d399" strokeWidth="2.6" />
                <line x1="75" y1="148" x2="290" y2="180" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="64" y="152" fill="#ffffff" fontSize="11" fontWeight="bold">B</text>
                <text x="145" y="42" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="bold">A</text>
                <text x="282" y="152" fill="#fde68a" fontSize="11" fontWeight="bold">C</text>
                <text x="108" y="84" fill="#6ee7b7" fontSize="10.5" fontWeight="bold">A&apos;</text>
                <text x="195" y="142" fill="#6ee7b7" fontSize="10.5" fontWeight="bold">C&apos;</text>
                <text x="330" y="96" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="bold">BA : BA&apos; = 5 : 3</text>
                <text x="330" y="114" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="bold">C&apos;A&apos; ∥ CA</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Left: Using Centre vs Right: Without Centre */}
                <circle cx="105" cy="94" r="40" fill="#f59e0b" fillOpacity="0.18" stroke="#fcd34d" strokeWidth="2.2" />
                <circle cx="105" cy="94" r="3" fill="#ffffff" />
                <line x1="105" y1="94" x2="170" y2="94" stroke="#94a3b8" strokeWidth="1.8" />
                <line x1="145" y1="36" x2="145" y2="152" stroke="#34d399" strokeWidth="2.8" />
                <text x="105" y="150" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="bold">With Centre (⊥)</text>

                <circle cx="290" cy="94" r="40" fill="#0284c7" fillOpacity="0.2" stroke="#7dd3fc" strokeWidth="2.2" />
                <polygon points="262,64 328,84 290,134" fill="none" stroke="#94a3b8" strokeWidth="1.8" />
                <line x1="244" y1="126" x2="344" y2="144" stroke="#f59e0b" strokeWidth="2.8" />
                <text x="290" y="152" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="bold">No Centre: ∠BCD≅∠A</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Exterior point P with auxiliary circle M kept well inside frame */}
                <circle cx="136" cy="96" r="36" fill="#f59e0b" fillOpacity="0.2" stroke="#fcd34d" strokeWidth="2.2" />
                <circle cx="196" cy="96" r="60" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 4" />
                <line x1="136" y1="96" x2="256" y2="96" stroke="#94a3b8" strokeWidth="1.8" />
                <line x1="196" y1="36" x2="196" y2="154" stroke="#64748b" strokeWidth="1.4" strokeDasharray="3 3" />
                <line x1="158" y1="67" x2="256" y2="96" stroke="#34d399" strokeWidth="2.6" />
                <line x1="158" y1="125" x2="256" y2="96" stroke="#34d399" strokeWidth="2.6" />
                <circle cx="136" cy="96" r="3" fill="#ffffff" />
                <circle cx="196" cy="96" r="3" fill="#38bdf8" />
                <circle cx="256" cy="96" r="3.5" fill="#fb7185" />
                <text x="126" y="100" fill="#ffffff" fontSize="10" fontWeight="bold">O</text>
                <text x="201" y="90" fill="#7dd3fc" fontSize="10" fontWeight="bold">M</text>
                <text x="264" y="100" fill="#fda4af" fontSize="11" fontWeight="bold">P</text>
                <text x="152" y="56" fill="#6ee7b7" fontSize="10" fontWeight="bold">A (90°)</text>
                <text x="152" y="143" fill="#6ee7b7" fontSize="10" fontWeight="bold">B (90°)</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-300 backdrop-blur-xs">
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
            {CONSTRUCTIONS_STORY_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Story slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  idx === i ? "w-5 bg-amber-600" : "w-2 bg-slate-200"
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
                    (i - 1 + CONSTRUCTIONS_STORY_SLIDES.length) %
                    CONSTRUCTIONS_STORY_SLIDES.length
                )
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {idx < CONSTRUCTIONS_STORY_SLIDES.length - 1 ? (
              <Button
                size="sm"
                onClick={() => setIdx((i) => i + 1)}
                className="bg-amber-700 hover:bg-amber-800"
              >
                {t({ mr: "पुढे", semi: "Next", en: "Next" })}
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            ) : (
              <Link href="/books/geometry/constructions/similar-triangles/">
                <Button size="sm" className="bg-amber-700 hover:bg-amber-800">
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
