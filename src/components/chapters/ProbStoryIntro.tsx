"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ALGEBRA_CH5_STORY_SLIDES } from "@/data/chapters/probability";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ProbStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);

  const slide = ALGEBRA_CH5_STORY_SLIDES[idx];

  return (
    <Card className="overflow-hidden border-violet-200/80 bg-white shadow-sm">
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-violet-950/85 to-slate-900 select-none">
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
                {/* Classroom Chits Box + Coin Toss + Fair Die */}
                <rect x="24" y="48" width="154" height="96" rx="10" fill="#1e1b4b" fillOpacity="0.88" stroke="#a78bfa" strokeWidth="2" />
                <text x="101" y="72" fill="#fde047" fontSize="10.5" fontWeight="bold" textAnchor="middle">40 Plant Chits Box</text>
                <text x="101" y="92" fill="#e9d5ff" fontSize="9.5" fontWeight="bold" textAnchor="middle">1st: Aruna = 1/40</text>
                <text x="101" y="110" fill="#e9d5ff" fontSize="9.5" fontWeight="bold" textAnchor="middle">Last: Zarina = 1/40</text>
                <text x="101" y="130" fill="#6ee7b7" fontSize="9.5" fontWeight="bold" textAnchor="middle">Equal Fairness! (तुळस)</text>

                <rect x="196" y="48" width="180" height="96" rx="10" fill="#0f172a" fillOpacity="0.88" stroke="#c4b5fd" strokeWidth="2" />
                <text x="286" y="72" fill="#a78bfa" fontSize="10.5" fontWeight="bold" textAnchor="middle">Random Experiments</text>
                <text x="286" y="93" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle">Coin: H / T  •  Die: 1–6</text>
                <text x="286" y="113" fill="#fda4af" fontSize="9.5" fontWeight="bold" textAnchor="middle">52 Cards = 26R + 26B</text>
                <text x="286" y="132" fill="#fde047" fontSize="9.5" fontWeight="bold" textAnchor="middle">12 Face Cards (K, Q, J)</text>
              </g>
            )}

            {idx === 1 && (
              <g>
                {/* Sample Space S / Omega */}
                <rect x="24" y="46" width="170" height="100" rx="10" fill="#0f172a" fillOpacity="0.88" stroke="#a78bfa" strokeWidth="2" />
                <text x="109" y="70" fill="#fde047" fontSize="11" fontWeight="bold" textAnchor="middle">Sample Space S or Ω</text>
                <text x="109" y="92" fill="#c4b5fd" fontSize="9.5" fontWeight="bold" textAnchor="middle">1 Coin: n = 2 | 2 Coins: n = 4</text>
                <text x="109" y="111" fill="#c4b5fd" fontSize="9.5" fontWeight="bold" textAnchor="middle">3 Coins: n = 8 | 1 Die: n = 6</text>
                <text x="109" y="130" fill="#6ee7b7" fontSize="9.5" fontWeight="bold" textAnchor="middle">2 Dice: n(S) = 36</text>

                <rect x="208" y="46" width="168" height="100" rx="10" fill="#312e81" fillOpacity="0.85" stroke="#38bdf8" strokeWidth="2" />
                <text x="292" y="72" fill="#7dd3fc" fontSize="10.5" fontWeight="bold" textAnchor="middle">Set 5.2 Labs</text>
                <text x="292" y="94" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle">Coin + Die: n(S) = 12</text>
                <text x="292" y="114" fill="#fde047" fontSize="9.5" fontWeight="bold" textAnchor="middle">6-Colour Disc: n = 6</text>
                <text x="292" y="134" fill="#a7f3d0" fontSize="9" fontWeight="bold" textAnchor="middle">Mar 2019 &amp; Committee (6)</text>
              </g>
            )}

            {idx === 2 && (
              <g>
                {/* Event Subset A inside S */}
                <rect x="28" y="46" width="166" height="100" rx="10" fill="#0f172a" fillOpacity="0.88" stroke="#c084fc" strokeWidth="2" />
                <text x="111" y="70" fill="#fde047" fontSize="10.5" fontWeight="bold" textAnchor="middle">Event A ⊆ S</text>
                <circle cx="111" cy="110" r="28" fill="#4c1d95" stroke="#a78bfa" strokeWidth="1.5" />
                <circle cx="111" cy="110" r="15" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
                <text x="111" y="114" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle">n(A)</text>

                <rect x="208" y="46" width="166" height="100" rx="10" fill="#1e1b4b" fillOpacity="0.88" stroke="#34d399" strokeWidth="2" />
                <text x="291" y="72" fill="#6ee7b7" fontSize="10.5" fontWeight="bold" textAnchor="middle">6 Event Types</text>
                <text x="291" y="94" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">Sure (S) • Impossible (∅)</text>
                <text x="291" y="113" fill="#e9d5ff" fontSize="9" fontWeight="bold" textAnchor="middle">Simple • Complement A&apos;</text>
                <text x="291" y="132" fill="#fde047" fontSize="9" fontWeight="bold" textAnchor="middle">Mutually Excl. • Exhaustive</text>
              </g>
            )}

            {idx === 3 && (
              <g>
                {/* P(A) = n(A)/n(S) & Garden Lake */}
                <rect x="26" y="46" width="174" height="100" rx="10" fill="#0f172a" fillOpacity="0.9" stroke="#fde047" strokeWidth="2" />
                <text x="113" y="74" fill="#fde047" fontSize="12" fontWeight="bold" textAnchor="middle">P(A) = n(A) / n(S)</text>
                <text x="113" y="98" fill="#6ee7b7" fontSize="10.5" fontWeight="bold" textAnchor="middle">0 ≤ P(E) ≤ 1</text>
                <text x="113" y="118" fill="#c4b5fd" fontSize="10" fontWeight="bold" textAnchor="middle">0% ≤ P(E) ≤ 100%</text>
                <text x="113" y="136" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle">1/4 = 25% | 4/5 = 80%</text>

                <rect x="212" y="46" width="162" height="100" rx="10" fill="#064e3b" fillOpacity="0.88" stroke="#34d399" strokeWidth="2" />
                <text x="293" y="70" fill="#fde047" fontSize="10" fontWeight="bold" textAnchor="middle">Garden &amp; Lake (Q9)</text>
                <circle cx="293" cy="103" r="19" fill="#0284c7" stroke="#7dd3fc" strokeWidth="2" />
                <text x="293" y="106" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle">154m²</text>
                <text x="293" y="136" fill="#a7f3d0" fontSize="9.5" fontWeight="bold" textAnchor="middle">154/3850 = 1/25 (4%)</text>
              </g>
            )}
          </svg>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-violet-950/85 px-2.5 py-1 text-[10px] font-bold text-violet-200 border border-violet-400/30">
          {t(slide.tag)}
        </span>

        <div className="absolute bottom-2.5 right-3 flex items-center gap-1">
          {ALGEBRA_CH5_STORY_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Story slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all cursor-pointer",
                i === idx ? "w-5 bg-violet-400" : "w-1.5 bg-white/40 hover:bg-white/70"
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
              disabled={idx === ALGEBRA_CH5_STORY_SLIDES.length - 1}
              onClick={() =>
                setIdx((v) =>
                  Math.min(ALGEBRA_CH5_STORY_SLIDES.length - 1, v + 1)
                )
              }
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Link href={slide.ctaHref}>
            <Button size="sm" className="bg-violet-700 hover:bg-violet-800 text-xs">
              {t(slide.ctaLabel)}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
