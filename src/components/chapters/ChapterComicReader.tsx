"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import type { ChapterComicDeck } from "@/data/chapters/linear-comic";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ChapterComicReader({ deck }: { deck: ChapterComicDeck }) {
  const { t } = useLanguage();
  const [pageIdx, setPageIdx] = useState(0);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev">("next");
  const [flipKey, setFlipKey] = useState(0);

  // Interactive Mission State per deck
  const [pickedOptionId, setPickedOptionId] = useState<string | null>(null);
  const [missionSolved, setMissionSolved] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const totalPages = deck.pages.length;
  const page = deck.pages[pageIdx];

  const goToPage = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalPages || nextIdx === pageIdx) return;
    setFlipDirection(nextIdx > pageIdx ? "next" : "prev");
    setFlipKey((k) => k + 1);
    setPageIdx(nextIdx);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    const endY = e.changedTouches[0]?.clientY ?? null;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (startX === null || startY === null || endX === null || endY === null) {
      return;
    }
    const dx = endX - startX;
    const dy = endY - startY;
    // Trigger page flip only on deliberate horizontal swipe
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goToPage(pageIdx + 1);
      } else {
        goToPage(pageIdx - 1);
      }
    }
  };

  const handleMissionPick = (optionId: string, correct: boolean) => {
    setPickedOptionId(optionId);
    if (correct) {
      setMissionSolved(true);
    }
  };

  const pickedOption = page.mission?.options.find(
    (opt) => opt.id === pickedOptionId,
  );

  return (
    <Card className="overflow-hidden border-2 border-slate-900 bg-[#FFFDF7] shadow-[4px_4px_0px_#0f172a]">
      {/* Comic Book Top Header Bar */}
      <div className="flex items-center justify-between gap-2 border-b-2 border-slate-900 bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-200 px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-slate-900 bg-white text-slate-900">
            <BookOpenText className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-black uppercase tracking-tight text-slate-950">
              {t(deck.title)}
            </p>
            <p className="truncate text-[10px] font-semibold text-slate-800">
              {t(deck.subtitle)}
            </p>
          </div>
        </div>
        <Badge
          variant="outline"
          className="shrink-0 border-2 border-slate-900 bg-white px-2 py-0.5 text-[10px] font-black text-slate-950 tabular-nums"
        >
          {pageIdx + 1} / {totalPages}
        </Badge>
      </div>

      {/* Swipeable Page Canvas with Subtle Page-Turn Transition */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative overflow-hidden select-none"
      >
        <div
          key={`${page.id}-${flipKey}`}
          className={cn(
            "transition-all duration-300 ease-out",
            flipDirection === "next"
              ? "animate-[comicFlipNext_280ms_ease-out]"
              : "animate-[comicFlipPrev_280ms_ease-out]",
          )}
        >
          {/* Visual Panel Area */}
          <div
            className={cn(
              "relative min-h-[240px] sm:min-h-[270px] border-b-2 border-slate-900 overflow-hidden",
              page.backdrop === "scene" && "bg-slate-900",
              page.backdrop === "chalkboard" &&
                "bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950",
              page.backdrop === "notebook" &&
                "bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:14px_14px] bg-amber-50",
            )}
          >
            {/* Page Tag Pill */}
            <span className="absolute left-3 top-3 z-20 rounded-md border-2 border-slate-900 bg-yellow-300 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-slate-950 shadow-[2px_2px_0px_#0f172a]">
              {t(page.tag)}
            </span>

            {/* Full Scene Illustration (Pages 1 & 5) */}
            {page.backdrop === "scene" && page.sceneImage && (
              <div className="relative h-56 sm:h-64 w-full">
                <img
                  src={page.sceneImage}
                  alt={page.sceneAlt ?? "Comic panel illustration"}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20" />
              </div>
            )}

            {/* BiRefNet Cutout Character + Code Backdrop (Pages 2, 3, 4) */}
            {page.backdrop !== "scene" && (
              <div className="relative flex min-h-[240px] sm:min-h-[265px] flex-col justify-between p-3 pt-11">
                {page.equationBannerLatex && (
                  <div
                    className={cn(
                      "z-10 mb-2 rounded-xl border-2 px-3 py-2 text-center shadow-xs overflow-x-auto",
                      page.backdrop === "chalkboard"
                        ? "border-indigo-400/50 bg-slate-950/85 text-white"
                        : "border-slate-900 bg-white text-slate-950 shadow-[2px_2px_0px_#0f172a]",
                    )}
                  >
                    <MathFormula latex={page.equationBannerLatex} display />
                  </div>
                )}

                <div
                  className={cn(
                    "relative z-10 flex items-end gap-2.5",
                    page.cutoutSide === "right" ? "flex-row-reverse" : "flex-row",
                  )}
                >
                  {page.cutoutImage && (
                    <img
                      src={page.cutoutImage}
                      alt={page.cutoutAlt ?? "Character"}
                      className="h-36 w-28 sm:h-44 sm:w-36 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(15,23,42,0.45)]"
                    />
                  )}

                  {/* Speech Bubbles */}
                  <div className="flex-1 space-y-2 pb-1 min-w-0">
                    {page.bubbles.map((b, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          "rounded-2xl border-2 border-slate-900 px-3 py-2 shadow-[2px_2px_0px_#0f172a]",
                          b.tone === "blue" && "bg-sky-50 text-slate-900",
                          b.tone === "emerald" && "bg-emerald-50 text-slate-900",
                          b.tone === "amber" && "bg-amber-100 text-slate-950",
                        )}
                      >
                        <p className="text-[10px] font-black uppercase tracking-wide text-blue-900">
                          {b.speaker}
                        </p>
                        <p className="mt-0.5 text-xs font-bold leading-snug">
                          {t(b.text)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Speech Bubbles Overlay for Full-Scene Pages (Pages 1 & 5) */}
            {page.backdrop === "scene" && (
              <div className="space-y-2 bg-[#FFFDF7] p-3 border-t-2 border-slate-900">
                {page.equationBannerLatex && (
                  <div className="rounded-xl border-2 border-emerald-700 bg-emerald-50 px-3 py-1.5 text-center overflow-x-auto">
                    <MathFormula latex={page.equationBannerLatex} display />
                  </div>
                )}
                <div className="grid gap-2 sm:grid-cols-2">
                  {page.bubbles.map((b, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "rounded-2xl border-2 border-slate-900 px-3 py-2 shadow-[2px_2px_0px_#0f172a]",
                        b.tone === "blue" && "bg-sky-50 text-slate-900",
                        b.tone === "emerald" && "bg-emerald-50 text-slate-900",
                        b.tone === "amber" && "bg-amber-100 text-slate-950",
                        page.bubbles.length === 1 && "sm:col-span-2",
                      )}
                    >
                      <p className="text-[10px] font-black uppercase tracking-wide text-blue-900">
                        {b.speaker}
                      </p>
                      <p className="mt-0.5 text-xs font-bold leading-snug">
                        {t(b.text)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Caption + Optional Interactive Mission Block */}
          <div className="space-y-3 p-3.5">
            <div className="rounded-xl border border-slate-300 bg-amber-50/80 px-3 py-2 text-xs font-semibold text-slate-800 leading-relaxed">
              {t(page.caption)}
            </div>

            {page.mission && (
              <div className="space-y-2.5 rounded-2xl border-2 border-indigo-700 bg-indigo-50/60 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-700 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                    <Target className="h-3 w-3" />
                    {t(page.mission.badge)}
                  </span>
                  {missionSolved && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700">
                      <Sparkles className="h-3.5 w-3.5" />
                      Solved!
                    </span>
                  )}
                </div>

                <p className="text-xs font-extrabold text-slate-900 leading-snug">
                  {t(page.mission.prompt)}
                </p>

                <div className="rounded-xl border border-indigo-200 bg-white px-2.5 py-1.5 overflow-x-auto">
                  <MathFormula latex={page.mission.equationLatex} display />
                </div>

                <div className="grid gap-1.5">
                  {page.mission.options.map((opt) => {
                    const isPicked = pickedOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleMissionPick(opt.id, opt.correct)}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-2 text-left text-xs font-bold transition cursor-pointer",
                          isPicked && opt.correct
                            ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                            : isPicked && !opt.correct
                              ? "border-rose-500 bg-rose-50 text-rose-900"
                              : "border-slate-300 bg-white text-slate-800 hover:border-indigo-500",
                        )}
                      >
                        <span>{opt.label}</span>
                        {isPicked && opt.correct && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {isPicked && !opt.correct && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {pickedOption && (
                  <div
                    className={cn(
                      "rounded-xl px-3 py-2 text-[11px] font-bold leading-relaxed",
                      pickedOption.correct
                        ? "bg-emerald-100 text-emerald-950"
                        : "bg-rose-100 text-rose-900",
                    )}
                  >
                    {t(pickedOption.feedback)}
                  </div>
                )}

                {missionSolved && pageIdx < totalPages - 1 && (
                  <Button
                    type="button"
                    size="sm"
                    variant="accent"
                    onClick={() => goToPage(pageIdx + 1)}
                    className="w-full"
                  >
                    {t({
                      mr: "शेवटच्या पानावर जा 🎉",
                      semi: "Flip to Final Page 🎉",
                      en: "Flip to Final Page 🎉",
                    })}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            )}

            {/* Final Page Bridge to 3D Modules */}
            {pageIdx === totalPages - 1 && deck.nextLinks.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {deck.nextLinks.map((lnk) => (
                  <Link key={lnk.href} href={lnk.href}>
                    <Button
                      size="sm"
                      variant={lnk.primary ? "accent" : "outline"}
                      className="w-full text-xs font-bold"
                    >
                      {t(lnk.label)}
                    </Button>
                  </Link>
                ))}
              </div>
            )}

            {/* Bottom Page-Turn & Swipe Controls */}
            <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={pageIdx === 0}
                onClick={() => goToPage(pageIdx - 1)}
                className="h-8 px-2.5 text-xs font-bold"
              >
                <ChevronLeft className="h-4 w-4" />
                {t({ mr: "मागील", semi: "Prev", en: "Prev" })}
              </Button>

              <div className="flex items-center gap-1.5" aria-label="Comic pages">
                {deck.pages.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Go to page ${idx + 1}`}
                    onClick={() => goToPage(idx)}
                    className={cn(
                      "h-2.5 rounded-full transition-all cursor-pointer",
                      idx === pageIdx
                        ? "w-6 bg-slate-900"
                        : "w-2.5 bg-slate-300 hover:bg-slate-400",
                    )}
                  />
                ))}
              </div>

              <Button
                type="button"
                size="sm"
                variant="default"
                disabled={pageIdx === totalPages - 1}
                onClick={() => goToPage(pageIdx + 1)}
                className="h-8 px-2.5 text-xs font-bold bg-slate-900 hover:bg-slate-800"
              >
                {t({ mr: "पुढील पान", semi: "Flip Page", en: "Next Page" })}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
