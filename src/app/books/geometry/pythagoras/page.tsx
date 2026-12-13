"use client";

import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { PythagorasStoryIntro } from "@/components/chapters/PythagorasStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { PYTHAGORAS_MODULES } from "@/data/chapters/pythagoras";
import { CH2_GAME_DECK } from "@/data/chapters/pythagoras-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";
import { useFormulasSheet } from "@/lib/use-formulas-sheet";

const PYTH_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "triplets-special": "pyth-m1",
  "geometric-mean": "pyth-m2",
  apollonius: "pyth-m3",
  "problem-set-2": "pyth-m4",
};

export default function PythagorasHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const { showCheatSheet, toggleCheatSheet } = useFormulasSheet();
  const sum = getChapterSummary("pythagoras");

  return (
    <AppShell
      backHref="/books/geometry"
      title={t({
        mr: "२. पायथागोरसचे प्रमेय",
        semi: "2. Pythagoras Theorem",
        en: "2. Pythagoras Theorem",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Compact Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "पायथागोरस परिचय",
              semi: "Pythagoras Intro",
              en: "Pythagoras Intro",
            })}
          </h1>
          <PythagorasStoryIntro />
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
            <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-800">
              {sum.completedCount}/4 {t({ mr: "पूर्ण", semi: "Done", en: "Done" })}
            </span>
          </div>

          <div className="space-y-2.5">
            {PYTHAGORAS_MODULES.map((mod) => {
              const pId = PYTH_PROGRESS_MAP[mod.id];
              const isDone = pId ? Boolean(completedModules[pId]) : false;
              const isVisited = pId ? Boolean(visitedModules[pId]) : false;
              return (
                <Card
                  key={mod.id}
                  className={
                    mod.isReady
                      ? "border-2 border-teal-600/35 bg-white shadow-sm"
                      : "border-slate-200/80 bg-white/85"
                  }
                >
                  <CardContent className="flex items-center justify-between gap-3 p-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                          mod.isReady
                            ? "bg-teal-100 text-teal-800"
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
                          aria-label={`Start Pythagoras Module ${mod.number}`}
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

        {/* Chapter 2 Gamification Arena */}
        <ChapterGameArena deck={CH2_GAME_DECK} accent="teal" />

        {/* One-Page Board Revision Formula Cheat Sheet */}
        <section id="formulas" className="space-y-2">
          <Card className="border-teal-200/80 bg-gradient-to-br from-teal-50/60 to-white">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={toggleCheatSheet}
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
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
                        mr: "त्रिकुटे, 30-60-90, भूमितीमध्य व अपोलोनियस",
                        semi: "Triplets, 30°-60°-90°, Geometric Mean & Apollonius",
                        en: "All Chapter 2 Theorems & Exam Formulas",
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
                <div className="mt-3 space-y-2.5 border-t border-teal-100 pt-3 text-xs text-slate-800">
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-teal-700">
                      1. Pythagoras &amp; Triplet Generator
                    </p>
                    <MathFormula
                      latex={"PR^2 = PQ^2 + QR^2 \\;\\mid\\; a>b \\Rightarrow [(a^2+b^2),\\;(a^2-b^2),\\;2ab]"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-teal-700">
                      2. Special Right Triangles &amp; Geometric Mean
                    </p>
                    <MathFormula
                      latex={"30^\\circ:\\tfrac{1}{2}\\text{Hyp},\\; 60^\\circ:\\tfrac{\\sqrt{3}}{2}\\text{Hyp},\\; 45^\\circ:\\tfrac{1}{\\sqrt{2}}\\text{Hyp} \\;\\mid\\; QS^2 = PS \\cdot SR"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-teal-700">
                      3. Applications &amp; Apollonius Theorem
                    </p>
                    <MathFormula
                      latex={"AB^2 + AC^2 = 2AM^2 + 2BM^2 \\;\\mid\\; AB^2 = BC^2 + AC^2 \\mp 2BC \\cdot CD"}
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
