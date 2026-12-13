"use client";

import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { SimilarityStoryIntro } from "@/components/chapters/SimilarityStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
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
      <div className="space-y-5 p-4">
        {/* Compact Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "समरूपता परिचय",
              semi: "Similarity Intro",
              en: "Similarity Intro",
            })}
          </h1>
          <SimilarityStoryIntro />
        </section>

        {/* 4 Bite-Sized Modules List */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
              {t({
                mr: "या प्रकरणातील ४ भाग (Modules)",
                semi: "Chapter Modules (4 Parts)",
                en: "Chapter Modules (4 Parts)",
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

        {/* Chapter 1 Gamification Arena (Built-in from Day 1!) */}
        <ChapterGameArena deck={CH1_GAME_DECK} accent="emerald" />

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
