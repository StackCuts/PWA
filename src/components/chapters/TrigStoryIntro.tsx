"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TRIG_STORY_SLIDES } from "@/data/chapters/trigonometry";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function TrigStoryIntro() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const slide = TRIG_STORY_SLIDES[idx];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => {
        if (prev >= TRIG_STORY_SLIDES.length - 1) {
          setAutoPlay(false);
          return prev;
        }
        return prev + 1;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  return (
    <Card className="overflow-hidden border-blue-200/80 bg-white shadow-sm">
      {/* Animated Ken Burns SVG Visual Stage */}
      <div className="relative h-52 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 select-none">
        {/* Top Controls */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold text-blue-100 backdrop-blur-xs">
            <Sparkles className="h-3 w-3 text-orange-300" />
            {t(slide.badge)}
          </span>

          <button
            type="button"
            onClick={() => {
              if (!autoPlay && idx === TRIG_STORY_SLIDES.length - 1) setIdx(0);
              setAutoPlay((v) => !v);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs hover:bg-white/25 cursor-pointer"
          >
            {autoPlay ? (
              <>
                <Pause className="h-3 w-3" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-current" /> Play Story
              </>
            )}
          </button>
        </div>

        {/* Animated Scene Canvas (Zoom-in / Pan by Slide) */}
        <div
          className={cn(
            "h-full w-full transition-transform duration-1000 ease-out",
            slide.scene === "lighthouse" && "scale-100 translate-x-0 translate-y-0",
            slide.scene === "triangle" && "scale-110 -translate-x-2 translate-y-1",
            slide.scene === "sliders" && "scale-115 translate-x-2 -translate-y-1"
          )}
        >
          <svg
            viewBox="0 0 400 210"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
              <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#fde047" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Stars */}
            <circle cx="150" cy="36" r="1.4" fill="#e2e8f0" opacity="0.7" />
            <circle cx="240" cy="28" r="1.8" fill="#fef08a" opacity="0.8" />
            <circle cx="330" cy="48" r="1.3" fill="#e2e8f0" opacity="0.6" />

            {/* Ocean */}
            <rect x="0" y="162" width="400" height="48" fill="url(#seaGrad)" />
            <path
              d="M0 164 Q 50 158 100 164 T 200 164 T 300 164 T 400 164"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.5"
              opacity="0.45"
            />

            {/* Rocky Cliff + Lighthouse */}
            <polygon points="35,164 115,164 100,148 50,148" fill="#334155" />
            <polygon points="68,148 92,148 87,64 73,64" fill="#f8fafc" />
            <polygon points="71,120 89,120 88,100 72,100" fill="#ef4444" />
            <rect x="70" y="52" width="20" height="12" rx="2" fill="#facc15" />
            <polygon points="67,52 93,52 80,40" fill="#1e293b" />

            {/* Lighthouse Light Beam */}
            <polygon points="90,58 318,150 318,162 90,62" fill="url(#beamGrad)" />

            {/* Ship */}
            <g transform="translate(295, 138)">
              <polygon points="0,18 46,18 38,26 8,26" fill="#f97316" />
              <line x1="22" y1="18" x2="22" y2="2" stroke="#f8fafc" strokeWidth="2" />
              <polygon points="23,3 37,15 23,15" fill="#e2e8f0" />
            </g>

            {/* Triangle Overlay (Revealed on Slide 2 & Slide 3) */}
            {(slide.scene === "triangle" || slide.scene === "sliders") && (
              <g>
                {/* Opposite Side (Height) */}
                <line
                  x1="80"
                  y1="58"
                  x2="80"
                  y2="162"
                  stroke="#10b981"
                  strokeWidth="3.5"
                />
                {/* Adjacent Side (Distance) */}
                <line
                  x1="80"
                  y1="162"
                  x2="314"
                  y2="162"
                  stroke="#f97316"
                  strokeWidth="3.5"
                />
                {/* Hypotenuse (Line of Vision) */}
                <line
                  x1="80"
                  y1="58"
                  x2="314"
                  y2="162"
                  stroke="#38bdf8"
                  strokeWidth="3.5"
                  strokeDasharray={slide.scene === "triangle" ? "6 4" : undefined}
                />
                {/* 90 deg marker */}
                <rect
                  x="80"
                  y="150"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                />
                {/* Angle theta arc */}
                <path
                  d="M 274 162 A 40 40 0 0 1 280 146"
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="2.5"
                />
                <text
                  x="258"
                  y="152"
                  fill="#fde047"
                  fontSize="13"
                  fontWeight="bold"
                >
                  θ
                </text>
                {slide.scene === "sliders" && (
                  <>
                    <rect x="28" y="102" width="46" height="18" rx="4" fill="#10b981" />
                    <text x="51" y="114" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
                      Opp
                    </text>
                    <rect x="172" y="168" width="46" height="18" rx="4" fill="#f97316" />
                    <text x="195" y="180" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
                      Adj
                    </text>
                    <rect x="178" y="88" width="48" height="18" rx="4" fill="#2563eb" />
                    <text x="202" y="100" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
                      Hyp
                    </text>
                  </>
                )}
              </g>
            )}
          </svg>
        </div>

        {/* Slide Progress Bars */}
        <div className="absolute inset-x-3 bottom-2.5 z-20 grid grid-cols-3 gap-1.5">
          {TRIG_STORY_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Story slide ${i + 1}`}
              onClick={() => {
                setAutoPlay(false);
                setIdx(i);
              }}
              className="h-1.5 rounded-full bg-white/25 overflow-hidden cursor-pointer"
            >
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300",
                  i <= idx ? "w-full bg-orange-400" : "w-0 bg-orange-400"
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Story Text & Navigation */}
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <h2 className="text-base font-extrabold text-slate-900 leading-snug">
            {t(slide.title)}
          </h2>
          <p className="text-xs leading-relaxed text-slate-600">
            {t(slide.caption)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              variant="outline"
              disabled={idx === 0}
              onClick={() => {
                setAutoPlay(false);
                setIdx((v) => Math.max(0, v - 1));
              }}
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </Button>
            <Button
              size="sm"
              variant="secondary"
              disabled={idx === TRIG_STORY_SLIDES.length - 1}
              onClick={() => {
                setAutoPlay(false);
                setIdx((v) =>
                  Math.min(TRIG_STORY_SLIDES.length - 1, v + 1)
                );
              }}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Link href="/books/geometry/trigonometry/ratios/">
            <Button size="sm" variant="accent">
              {t({
                mr: "धडा १ सुरू करा",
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
