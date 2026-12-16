"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenText,
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import type { ChapterComicDeck } from "@/lib/comic-types";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const COMIC_PROGRESS_KEY = "abhyas3d_comic_missions_v1";

function readComicDone(chapterId: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(COMIC_PROGRESS_KEY);
    if (!raw) return false;
    const map = JSON.parse(raw) as Record<string, boolean>;
    return Boolean(map[chapterId]);
  } catch {
    return false;
  }
}

function markComicDone(chapterId: string): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(COMIC_PROGRESS_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    map[chapterId] = true;
    window.localStorage.setItem(COMIC_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Clean Cover Card shown inside Chapter Hub — navigates directly to full-page Comic Lecture route (no popup modal).
 */
export function ChapterComicCoverCard({
  deck,
  comicHref,
}: {
  deck: ChapterComicDeck;
  comicHref: string;
}) {
  const { t } = useLanguage();
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDone(readComicDone(deck.chapterId));
  }, [deck.chapterId]);

  const scenePreview = deck.pages.find((p) => p.sceneImage)?.sceneImage;
  const coverPreview = scenePreview ?? deck.pages[0]?.cutoutImage;

  return (
    <Link href={comicHref} className="block group">
      <Card className="overflow-hidden border-2 border-slate-900 bg-gradient-to-br from-amber-50 via-[#FFFDF7] to-yellow-50 shadow-[3px_3px_0px_#0f172a] transition-transform group-hover:-translate-y-0.5">
        <div className="flex items-stretch gap-3 p-3">
          {coverPreview && (
            <div
              className={`relative shrink-0 overflow-hidden rounded-xl border-2 border-slate-900 bg-slate-900 ${
                scenePreview ? "w-28 sm:w-36" : "w-24 sm:w-28"
              }`}
            >
              <img
                src={coverPreview}
                alt={t(deck.title)}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                  scenePreview ? "object-center" : "object-top"
                }`}
              />
              <span className="absolute bottom-1 left-1 right-1 rounded bg-slate-950/85 px-1 py-0.5 text-center text-[9px] font-extrabold text-amber-300">
                {deck.pages.length} Pages
              </span>
            </div>
          )}

          <div className="flex flex-1 flex-col justify-between gap-2 min-w-0">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-md border border-slate-900 bg-yellow-300 px-1.5 py-0.5 text-[10px] font-black uppercase text-slate-950">
                  <BookOpenText className="h-3 w-3" />
                  {deck.coverBadge ?? "Chapter Comic Lecture"}
                </span>
                {done && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-700 bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-900">
                    <CheckCircle2 className="h-3 w-3 text-emerald-700" />
                    {t({ mr: "वाचले ✓", semi: "Completed ✓", en: "Completed ✓" })}
                  </span>
                )}
              </div>

              <h2 className="text-sm font-black leading-tight text-slate-950 line-clamp-2">
                {t(deck.title)}
              </h2>
              <p className="text-[11px] font-medium text-slate-600 line-clamp-1">
                {t(deck.subtitle)}
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 self-start rounded-xl border-2 border-slate-900 bg-orange-500 px-3 py-1.5 text-xs font-extrabold text-white shadow-[2px_2px_0px_#0f172a] group-hover:bg-orange-600">
              <span>
                {done
                  ? t({ mr: "पुन्हा कॉमिक लेक्चर वाचा", semi: "Re-read Comic Lecture", en: "Re-read Comic Lecture" })
                  : t({ mr: "पूर्ण कॉमिक लेक्चर उघडा →", semi: "Open Full Comic Lecture →", en: "Open Full Comic Lecture →" })}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}

/**
 * Full-Page Dedicated Comic Book Lecture Reader (Zero Modal / Zero Popup).
 * Teaches the entire textbook syllabus sequentially with comic dialogue, worked blackboard steps, Exam Traps, Quick Checks, and direct 3D Lab links.
 */
export function FullPageComicBook({
  deck,
  backHref,
}: {
  deck: ChapterComicDeck;
  backHref: string;
}) {
  const { t } = useLanguage();
  const [pageIdx, setPageIdx] = useState(0);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev">("next");
  const [flipKey, setFlipKey] = useState(0);
  const [pickedByPage, setPickedByPage] = useState<Record<string, string>>({});
  const [solvedPages, setSolvedPages] = useState<Record<string, boolean>>({});
  const [lectureCompleted, setLectureCompleted] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    setLectureCompleted(readComicDone(deck.chapterId));
  }, [deck.chapterId]);

  const totalPages = deck.pages.length;
  const page = deck.pages[pageIdx];

  const goToPage = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalPages || nextIdx === pageIdx) return;
    setFlipDirection(nextIdx > pageIdx ? "next" : "prev");
    setFlipKey((k) => k + 1);
    setPageIdx(nextIdx);
    if (nextIdx === totalPages - 1) {
      setLectureCompleted(true);
      markComicDone(deck.chapterId);
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goToPage(pageIdx + 1);
      } else {
        goToPage(pageIdx - 1);
      }
    }
  };

  const handleMissionPick = (optionId: string, correct: boolean) => {
    setPickedByPage((prev) => ({ ...prev, [page.id]: optionId }));
    if (correct) {
      setSolvedPages((prev) => ({ ...prev, [page.id]: true }));
    }
  };

  const pickedId = pickedByPage[page.id];
  const pickedOption = page.mission?.options.find((opt) => opt.id === pickedId);
  const pageSolved = Boolean(solvedPages[page.id]);

  return (
    <AppShell hideBottomNav backHref={backHref} title={t(deck.title)}>
      <div className="flex flex-col gap-3 p-3 pb-24">
        {/* Top Textbook Syllabus Jump Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {deck.pages.map((p, idx) => {
            const active = idx === pageIdx;
            const checked = solvedPages[p.id];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => goToPage(idx)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer",
                  active
                    ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                    : checked
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100",
                )}
              >
                <span>{p.topicShort}</span>
                {checked && <CheckCircle2 className="h-3 w-3 text-emerald-600" />}
              </button>
            );
          })}
        </div>

        {/* Full-Page Comic Book Card */}
        <Card
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="overflow-hidden border-2 border-slate-900 bg-[#FFFDF7] shadow-[4px_4px_0px_#0f172a]"
        >
          {/* Comic Page Header Strip */}
          <div className="flex items-center justify-between gap-2 border-b-2 border-slate-900 bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-200 px-3.5 py-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="rounded-md border border-slate-900 bg-white px-1.5 py-0.5 text-[10px] font-black text-slate-950 shrink-0">
                {page.bookRef}
              </span>
              <p className="truncate text-xs font-black text-slate-950">
                {t(page.tag)}
              </p>
            </div>
            <Badge
              variant="outline"
              className="shrink-0 border-2 border-slate-900 bg-white px-2 py-0.5 text-[10px] font-black text-slate-950 tabular-nums"
            >
              {pageIdx + 1} / {totalPages}
            </Badge>
          </div>

          <div
            key={`${page.id}-${flipKey}`}
            className={cn(
              "transition-all duration-300 ease-out",
              flipDirection === "next"
                ? "animate-[comicFlipNext_280ms_ease-out]"
                : "animate-[comicFlipPrev_280ms_ease-out]",
            )}
          >
            {/* 1. Visual Scene / Character Dialogue Panel */}
            <div
              className={cn(
                "relative border-b-2 border-slate-900 overflow-hidden",
                page.backdrop === "scene" && "bg-slate-900",
                page.backdrop === "chalkboard" &&
                  "bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950",
                page.backdrop === "notebook" &&
                  "bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:14px_14px] bg-amber-50",
              )}
            >
              {pageIdx === 0 && (
                <span className="absolute right-2.5 top-2.5 z-20 rounded-full bg-slate-950/85 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                  {t({
                    mr: "← स्वाइप किंवा Next दाबा",
                    semi: "← Swipe / Tap Flip",
                    en: "← Swipe / Tap Flip",
                  })}
                </span>
              )}

              {page.backdrop === "scene" && page.sceneImage && (
                <>
                  <div className="relative h-52 sm:h-64 w-full">
                    <img
                      src={page.sceneImage}
                      alt={page.sceneAlt ?? "Comic panel"}
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-2 border-t-2 border-slate-900 bg-[#FFFDF7] p-3">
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
                </>
              )}

              {page.backdrop !== "scene" && page.cutoutSide === "duo" && (
                <div className="p-3 pt-4 space-y-2.5 sm:space-y-0 sm:flex sm:items-end sm:gap-2.5">
                  <div className="flex items-end justify-center gap-4 sm:contents">
                    {page.cutoutImage && (
                      <img
                        src={page.cutoutImage}
                        alt={page.cutoutAlt ?? "Character"}
                        decoding="async"
                        className="h-28 w-20 sm:h-40 sm:w-32 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(15,23,42,0.45)]"
                      />
                    )}
                    {page.secondaryCutoutImage && (
                      <img
                        src={page.secondaryCutoutImage}
                        alt={page.secondaryCutoutAlt ?? "Co-host character"}
                        loading="lazy"
                        decoding="async"
                        className="h-28 w-20 sm:order-3 sm:h-40 sm:w-32 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(15,23,42,0.45)]"
                      />
                    )}
                  </div>
                  <div className="flex-1 space-y-2 pb-1 min-w-0 sm:order-2">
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
              )}

              {page.backdrop !== "scene" && page.cutoutSide !== "duo" && (
                <div className="flex items-end gap-2.5 p-3 pt-4">
                  {page.cutoutSide !== "right" && page.cutoutImage && (
                    <img
                      src={page.cutoutImage}
                      alt={page.cutoutAlt ?? "Character"}
                      decoding="async"
                      className="h-32 w-24 sm:h-40 sm:w-32 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(15,23,42,0.45)]"
                    />
                  )}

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

                  {page.cutoutSide === "right" && page.cutoutImage && (
                    <img
                      src={page.cutoutImage}
                      alt={page.cutoutAlt ?? "Character"}
                      decoding="async"
                      className="h-32 w-24 sm:h-40 sm:w-32 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(15,23,42,0.45)]"
                    />
                  )}
                </div>
              )}
            </div>

            {/* 2. Teaching Body: Worked Blackboard Example + Exam Trap + Quick Check + 3D Bridge */}
            <div className="space-y-3 p-3.5">
              {page.workedExample && (
                <div className="space-y-2 rounded-2xl border-2 border-slate-800 bg-slate-900 p-3 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-300">
                    <GraduationCap className="h-4 w-4 shrink-0" />
                    <span>{t(page.workedExample.title)}</span>
                  </div>
                  <div className="space-y-2">
                    {page.workedExample.steps.map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-700 bg-slate-950/80 p-2.5 space-y-1.5"
                      >
                        <p className="text-[11px] font-semibold text-blue-200 leading-snug">
                          {t(st.hint)}
                        </p>
                        <div className="overflow-x-auto text-white">
                          <MathFormula latex={st.latex} display />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Summary Decision Table on Final Page */}
              {pageIdx === totalPages - 1 && deck.summaryDecisionRows && (
                <div className="space-y-1.5 rounded-2xl border-2 border-indigo-200 bg-indigo-50/50 p-3">
                  <p className="text-[11px] font-black uppercase tracking-wide text-indigo-900">
                    {t(
                      deck.summaryTitle ?? {
                        mr: "कोणत्या प्रश्नाला कोणती पद्धत व 3D लॅब वापरायची?",
                        semi: "Method Selector Cheat Map",
                        en: "Which Method & 3D Lab to Pick?",
                      },
                    )}
                  </p>
                  <div className="divide-y divide-indigo-100 rounded-xl border border-indigo-200 bg-white">
                    {deck.summaryDecisionRows.map((row, idx) => (
                      <Link
                        key={idx}
                        href={row.href}
                        className="flex items-center justify-between gap-2 px-3 py-2 text-xs hover:bg-indigo-50/70 transition"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">
                            {t(row.situation)}
                          </p>
                          <p className="text-[11px] font-semibold text-indigo-700 truncate">
                            {t(row.method)}
                          </p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {page.examTrap && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-950 leading-relaxed">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                  <span>{t(page.examTrap)}</span>
                </div>
              )}

              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 leading-relaxed">
                {t(page.caption)}
              </div>

              {page.mission && (
                <div className="space-y-2.5 rounded-2xl border-2 border-indigo-700 bg-indigo-50/60 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-indigo-700 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      <Target className="h-3 w-3" />
                      {t(page.mission.badge)}
                    </span>
                    {pageSolved && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700">
                        <Sparkles className="h-3.5 w-3.5" />
                        Solved ✓
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-extrabold text-slate-900 leading-snug">
                    {t(page.mission.prompt)}
                  </p>

                  {page.mission.equationLatex && (
                    <div className="rounded-xl border border-indigo-200 bg-white px-2.5 py-1.5 overflow-x-auto">
                      <MathFormula latex={page.mission.equationLatex} display />
                    </div>
                  )}

                  <div className="grid gap-1.5">
                    {page.mission.options.map((opt) => {
                      const isPicked = pickedId === opt.id;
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
                </div>
              )}

              {/* Direct 3D Visualizer Bridge for Current Concept */}
              {page.labLink && (
                <Link
                  href={page.labLink.href}
                  className="flex items-center justify-between gap-2 rounded-xl border-2 border-blue-700 bg-blue-50 px-3.5 py-2.5 text-xs font-extrabold text-blue-950 hover:bg-blue-100 transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <Box className="h-4 w-4 text-blue-700 shrink-0" />
                    {t(page.labLink.label)}
                  </span>
                </Link>
              )}

              {/* Final Page All-Modules Grid */}
              {pageIdx === totalPages - 1 && (
                <div className="space-y-2 pt-1">
                  {lectureCompleted && (
                    <div className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 py-1.5 text-xs font-extrabold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      {t(
                        deck.completedLabel ?? {
                          mr: "प्रकरण कॉमिक लेक्चर पूर्ण झाले!",
                          semi: "Comic Lecture Completed!",
                          en: "Comic Lecture Completed!",
                        },
                      )}
                    </div>
                  )}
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
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Fixed Distraction-Free Bottom Comic Page Bar */}
      <div className="pointer-events-none fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="pointer-events-auto mx-auto flex max-w-xl items-center justify-between gap-2 rounded-2xl border-2 border-slate-900 bg-white/95 px-3 py-2 backdrop-blur-md shadow-[0_8px_24px_rgba(15,23,42,0.16)]">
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

          {pageIdx < totalPages - 1 ? (
            <Button
              type="button"
              size="sm"
              variant="default"
              onClick={() => goToPage(pageIdx + 1)}
              className="h-8 px-3 text-xs font-bold bg-slate-900 hover:bg-slate-800"
            >
              {t({ mr: "पुढील पान", semi: "Next Page", en: "Next Page" })}
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Link href={backHref}>
              <Button
                type="button"
                size="sm"
                variant="accent"
                className="h-8 px-3 text-xs font-bold"
              >
                {t({ mr: "पूर्ण ✓", semi: "Done ✓", en: "Done ✓" })}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </AppShell>
  );
}
