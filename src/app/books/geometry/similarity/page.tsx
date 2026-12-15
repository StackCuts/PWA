"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, BookOpenText, ChevronDown, Clock, FileCheck2, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterComicCoverCard } from "@/components/chapters/ChapterComicReader";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { SimilarityStoryIntro } from "@/components/chapters/SimilarityStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { GEOM1_COMIC_DECK } from "@/data/chapters/similarity-comic";
import { SIMILARITY_MODULES } from "@/data/chapters/similarity";
import { CH1_GAME_DECK } from "@/data/chapters/similarity-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";
import { useFormulasSheet } from "@/lib/use-formulas-sheet";

const SIM_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "areas-ratio": "sim-m1",
  "bpt-bisector": "sim-m2",
  tests: "sim-m3",
  "similar-areas-set1": "sim-m4",
};

export default function SimilarityHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const { showCheatSheet, toggleCheatSheet } = useFormulasSheet();
  const [introMode, setIntroMode] = useState<"comic" | "visual">("comic");
  const sum = getChapterSummary("similarity");

  return (
    <AppShell
      backHref="/books/geometry"
      title={t({
        mr: "१. समरूपता",
        semi: "1. Similarity",
        en: "1. Similarity",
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
          <div className="rounded-lg bg-emerald-50 px-1.5 py-1">
            <p className="text-[10px] font-black text-emerald-900">2. 3D Labs</p>
            <p className="text-[9px] font-semibold text-emerald-700 truncate">
              {t({ mr: "M1 ते M4 धडे", semi: "M1–M4 Modules", en: "M1–M4 Modules" })}
            </p>
          </div>
          <div className="rounded-lg bg-sky-50 px-1.5 py-1">
            <p className="text-[10px] font-black text-sky-900">3. Game &amp; Notes</p>
            <p className="text-[9px] font-semibold text-sky-700 truncate">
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
                    ? "bg-emerald-700 text-white"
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
              deck={GEOM1_COMIC_DECK}
              comicHref="/books/geometry/similarity/comic/"
            />
          ) : (
            <SimilarityStoryIntro />
          )}
        </section>

        {/* Step 2: Chapter Modules List */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
              {t({
                mr: "पायरी २ • ४ इंटरॲक्टिव्ह भाग (Modules)",
                semi: "Step 2 • Chapter Modules (4 Parts)",
                en: "Step 2 • Chapter Modules (4 Parts)",
              })}
            </h2>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
              {sum.completedCount}/4 {t({ mr: "पूर्ण", semi: "Done", en: "Done" })}
            </span>
          </div>

          <div className="space-y-2.5">
            {SIMILARITY_MODULES.map((mod) => {
              const pId = SIM_PROGRESS_MAP[mod.id];
              const isDone = pId ? Boolean(completedModules[pId]) : false;
              const isVisited = pId ? Boolean(visitedModules[pId]) : false;
              return (
                <Card
                  key={mod.id}
                  className={
                    mod.isReady
                      ? "border-2 border-emerald-600/35 bg-white shadow-sm"
                      : "border-slate-200/80 bg-white/85"
                  }
                >
                  <CardContent className="flex items-center justify-between gap-3 p-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                          mod.isReady
                            ? "bg-emerald-100 text-emerald-800"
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
                          aria-label={`Start Similarity Module ${mod.number}`}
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

        {/* Step 3: Challenge, Notes & Formula Sheet */}
        <div className="space-y-2.5">
          <section id="challenge" className="scroll-mt-20">
            <ChapterGameArena deck={CH1_GAME_DECK} accent="emerald" />
          </section>
          <Link
            href="/books/notes/geometry/similarity/"
            className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-xs font-extrabold text-emerald-900 shadow-2xs hover:bg-emerald-50 transition"
          >
            <span className="inline-flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-emerald-700 shrink-0" />
              {t({
                mr: "प्रकरण १ परीक्षा नोट्स (सूत्रे व प्रमेये)",
                semi: "Ch. 1 Board Exam Notes (Formulas & Theorems)",
                en: "Ch. 1 Board Exam Notes (Formulas & Proofs)",
              })}
            </span>
            <span className="text-emerald-700">→</span>
          </Link>
        </div>

        {/* One-Page Board Revision Formula Cheat Sheet */}
        <section id="formulas" className="space-y-2">
          <Card className="border-emerald-200/80 bg-gradient-to-br from-emerald-50/60 to-white">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={toggleCheatSheet}
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-extrabold text-slate-900">
                      {t({
                        mr: "सर्व सूत्रे व प्रमेये — १-पान रिविझन",
                        semi: "One-Page Formula & Theorem Sheet",
                        en: "One-Page Formula & Theorem Sheet",
                      })}
                    </h2>
                    <p className="truncate text-[11px] text-slate-500">
                      {t({
                        mr: "क्षेत्रफळ गुणोत्तर, BPT, कोनदुभाजक व s₁²/s₂²",
                        semi: "Area Ratios, BPT, Bisector, Tests & s₁²/s₂²",
                        en: "All Chapter 1 Theorems & Exam Formulas",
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
                <div className="mt-3 space-y-2.5 border-t border-emerald-100 pt-3 text-xs text-slate-800">
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-700">
                      1. Ratio of Areas of Triangles
                    </p>
                    <MathFormula
                      latex={"\\frac{A_1}{A_2} = \\frac{b_1 h_1}{b_2 h_2} \\;\\mid\\; h_1=h_2 \\Rightarrow \\frac{b_1}{b_2} \\;\\mid\\; b_1=b_2 \\Rightarrow \\frac{h_1}{h_2}"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-700">
                      2. BPT, Angle Bisector &amp; 3 Parallel Lines
                    </p>
                    <MathFormula
                      latex={"\\text{BPT: } \\frac{AP}{PB} = \\frac{AQ}{QC} \\;\\mid\\; \\text{Bisector: } \\frac{AB}{AC} = \\frac{BD}{DC} \\;\\mid\\; 3\\parallel: \\frac{AB}{BC} = \\frac{PQ}{QR}"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-700">
                      3. Areas of Similar Triangles (1.4)
                    </p>
                    <MathFormula
                      latex={"\\triangle ABC \\sim \\triangle PQR \\implies \\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2} = \\frac{BC^2}{QR^2} = \\frac{AC^2}{PR^2}"}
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
