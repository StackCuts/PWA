"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, BookOpenText, ChevronDown, Clock, FileCheck2, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterComicCoverCard } from "@/components/chapters/ChapterComicReader";
import { TrigStoryIntro } from "@/components/chapters/TrigStoryIntro";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { GEOM6_COMIC_DECK } from "@/data/chapters/trigonometry-comic";
import { CH6_GAME_DECK } from "@/data/chapters/trigonometry-game";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { TRIG_MODULES } from "@/data/chapters/trigonometry";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";
import { useFormulasSheet } from "@/lib/use-formulas-sheet";

const TRIG_PROGRESS_MAP: Record<string, LiveModuleId> = {
  ratios: "trig-m1",
  identities: "trig-m2",
  "elevation-depression": "trig-m3",
  applications: "trig-m4",
};

export default function TrigonometryHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const { showCheatSheet, toggleCheatSheet } = useFormulasSheet();
  const [introMode, setIntroMode] = useState<"comic" | "visual">("comic");
  const sum = getChapterSummary("trigonometry");

  return (
    <AppShell
      backHref="/books/geometry/"
      title={t({
        mr: "६. त्रिकोणमिती (Trigonometry)",
        semi: "6. Trigonometry (त्रिकोणमिती)",
        en: "6. Trigonometry",
      })}
    >
      <div className="space-y-4 p-4">
        {/* Clear 3-Step Student Learning Path */}
        <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 text-center shadow-2xs">
          <div className="rounded-lg bg-amber-50 px-1.5 py-1">
            <p className="text-[10px] font-black text-amber-900">1. Comic Story</p>
            <p className="text-[9px] font-semibold text-amber-700 truncate">
              {t({ mr: "मयूर व सिया", semi: "Mayur & Sia", en: "Mayur & Sia" })}
            </p>
          </div>
          <div className="rounded-lg bg-purple-50 px-1.5 py-1">
            <p className="text-[10px] font-black text-purple-900">2. 3D Labs</p>
            <p className="text-[9px] font-semibold text-purple-700 truncate">
              {t({ mr: "M1 ते M4 धडे", semi: "M1–M4 Modules", en: "M1–M4 Modules" })}
            </p>
          </div>
          <div className="rounded-lg bg-emerald-50 px-1.5 py-1">
            <p className="text-[10px] font-black text-emerald-900">3. Game &amp; Notes</p>
            <p className="text-[9px] font-semibold text-emerald-700 truncate">
              {t({ mr: "सराव व सूत्रे", semi: "Practice & Notes", en: "Practice & Notes" })}
            </p>
          </div>
        </div>

        {/* Step 1: Comic Story Cover OR 1-Min Visual Intro */}
        <section className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
              {t({
                mr: "पायरी १ • कॉमिक स्टोरी व परिचय",
                semi: "Step 1 • Story & Visual Guide",
                en: "Step 1 • Story & Intro",
              })}
            </h1>
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setIntroMode("comic")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  introMode === "comic"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <BookOpenText className="h-3 w-3" />
                {t({ mr: "कॉमिक मिशन", semi: "Comic Story", en: "Comic Story" })}
              </button>
              <button
                type="button"
                onClick={() => setIntroMode("visual")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  introMode === "visual"
                    ? "bg-purple-700 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Sparkles className="h-3 w-3" />
                {t({ mr: "१-मिनिट नकाशा", semi: "1-Min Intro", en: "1-Min Intro" })}
              </button>
            </div>
          </div>

          {introMode === "comic" ? (
            <ChapterComicCoverCard
              deck={GEOM6_COMIC_DECK}
              comicHref="/books/geometry/trigonometry/comic/"
            />
          ) : (
            <TrigStoryIntro />
          )}
        </section>

        {/* Step 2: 4 Bite-Sized Modules List */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
              {t({
                mr: "पायरी २ • प्रकरण मॉड्यूल्स (४ भाग)",
                semi: "Step 2 • Chapter Modules (4 Parts)",
                en: "Step 2 • Chapter Modules (4 Parts)",
              })}
            </h2>
            <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-purple-800">
              {sum.completedCount}/4 {t({ mr: "पूर्ण", semi: "Done", en: "Done" })}
            </span>
          </div>

          <div className="space-y-2.5">
            {TRIG_MODULES.map((mod) => {
              const pId = TRIG_PROGRESS_MAP[mod.id];
              const isDone = pId ? Boolean(completedModules[pId]) : false;
              const isVisited = pId ? Boolean(visitedModules[pId]) : false;
              return (
              <Card
                key={mod.id}
                className={
                  mod.isReady
                    ? "border-2 border-blue-600/35 bg-white shadow-sm"
                    : "border-slate-200/80 bg-white/85"
                }
              >
                <CardContent className="flex items-center justify-between gap-3 p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                        mod.isReady
                          ? "bg-purple-100 text-purple-800"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      M{mod.number}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-extrabold text-slate-900">
                        {t(mod.title)}
                      </h3>
                      <p className="truncate text-xs text-slate-500">
                        {t(mod.subtitle)}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        {isDone ? (
                          <Badge variant="success" className="px-2 py-0 text-[10px]">
                            Done ✓
                          </Badge>
                        ) : mod.isReady ? (
                          <Badge variant="success" className="px-2 py-0 text-[10px]">
                            <Sparkles className="h-2.5 w-2.5" />
                            {isVisited ? "In Progress" : "Interactive Live"}
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="px-2 py-0 text-[10px]">
                            {t({
                              mr: "लवकरच",
                              semi: "Coming Soon",
                              en: "Coming Soon",
                            })}
                          </Badge>
                        )}
                        <span className="text-[10px] text-slate-400">
                          {mod.pagesRef}
                        </span>
                      </div>
                    </div>
                  </div>

                  {mod.isReady ? (
                    <Link href={mod.href} className="shrink-0">
                      <Button
                        size="icon"
                        variant="default"
                        aria-label={`Start Module ${mod.number}`}
                      >
                        <Play className="h-4 w-4 fill-current" />
                      </Button>
                    </Link>
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                      <Clock className="h-4 w-4" />
                    </div>
                  )}
                </CardContent>
              </Card>
              );
            })}
          </div>
        </section>

        {/* Step 3: Challenge, Notes & Formula Blueprint */}
        <div className="space-y-2.5">
          <section id="challenge" className="scroll-mt-20 space-y-2">
            <ChapterGameArena deck={CH6_GAME_DECK} accent="purple" />
          </section>
          <Link
            href="/books/notes/geometry/trigonometry/"
            className="flex items-center justify-between gap-2 rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-xs font-extrabold text-purple-900 shadow-2xs hover:bg-purple-50 transition"
          >
            <span className="inline-flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-purple-700 shrink-0" />
              {t({
                mr: "प्रकरण ६ परीक्षा नोट्स (सूत्रे व नित्यसमानता)",
                semi: "Ch. 6 Board Exam Notes (Ratios & Identities)",
                en: "Ch. 6 Board Exam Notes (Formulas & Heights)",
              })}
            </span>
            <span className="text-purple-700">→</span>
          </Link>
        </div>

        {/* One-Page Board Revision Formula Cheat Sheet */}
        <section id="formulas" className="space-y-2">
          <Card className="border-indigo-200/80 bg-gradient-to-br from-indigo-50/60 to-white">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={toggleCheatSheet}
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-extrabold text-slate-900">
                      {t({
                        mr: "सर्व सूत्रे — १-पान रिविझन (Formula Sheet)",
                        semi: "One-Page Formula Cheat Sheet (सर्व सूत्रे)",
                        en: "One-Page Formula Cheat Sheet",
                      })}
                    </h2>
                    <p className="truncate text-[11px] text-slate-500">
                      {t({
                        mr: "६ गुणोत्तरे, ३ नित्यसमानता व उन्नत/अवनत नियम",
                        semi: "6 Ratios, 3 Identities & Exam Quick Check",
                        en: "All Ratios, 3 Identities & Word Problem Rules",
                      })}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                    showCheatSheet ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showCheatSheet && (
                <div className="mt-3 space-y-2.5 border-t border-indigo-100 pt-3 text-xs text-slate-800">
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-indigo-700">
                      1. Reciprocals &amp; Ratios
                    </p>
                    <MathFormula
                      latex={"\\sin\\theta\\cdot\\operatorname{cosec}\\theta = 1 \\;\\mid\\; \\cos\\theta\\cdot\\sec\\theta = 1 \\;\\mid\\; \\tan\\theta\\cdot\\cot\\theta = 1"}
                      display
                    />
                    <MathFormula
                      latex={"\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} \\;,\\quad \\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-indigo-700">
                      2. Three Fundamental Identities
                    </p>
                    <MathFormula
                      latex={"\\sin^2\\theta + \\cos^2\\theta = 1 \\;\\mid\\; 1 + \\tan^2\\theta = \\sec^2\\theta \\;\\mid\\; 1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-indigo-700">
                      3. Heights &amp; Distances Quick Constants
                    </p>
                    <MathFormula
                      latex={"\\tan 30^\\circ = \\frac{1}{\\sqrt{3}},\\; \\tan 45^\\circ = 1,\\; \\tan 60^\\circ = \\sqrt{3} \\;\\mid\\; \\sqrt{3} \\approx 1.73"}
                      display
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </AppShell>
  );
}
