"use client";

import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { CircleStoryIntro } from "@/components/chapters/CircleStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { CIRCLE_MODULES } from "@/data/chapters/circle";
import { CH3_GAME_DECK } from "@/data/chapters/circle-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";
import { useFormulasSheet } from "@/lib/use-formulas-sheet";

const CIRCLE_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "tangents-touching": "circle-m1",
  "arcs-inscribed": "circle-m2",
  "tangent-secant-chords": "circle-m3",
  "problem-set-3": "circle-m4",
};

export default function CircleHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const { showCheatSheet, toggleCheatSheet } = useFormulasSheet();
  const sum = getChapterSummary("circle");

  return (
    <AppShell
      backHref="/books/geometry/"
      title={t({
        mr: "३. वर्तुळ (Circle)",
        semi: "3. Circle (वर्तुळ)",
        en: "3. Circle",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Compact Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "वर्तुळ कथा परिचय",
              semi: "Circle Visual Intro",
              en: "Circle Story Intro",
            })}
          </h1>
          <CircleStoryIntro />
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
            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
              {sum.completedCount}/4 {t({ mr: "पूर्ण", semi: "Done", en: "Done" })}
            </span>
          </div>

          <div className="space-y-2.5">
            {CIRCLE_MODULES.map((mod) => {
              const pId = CIRCLE_PROGRESS_MAP[mod.id];
              const isDone = pId ? Boolean(completedModules[pId]) : false;
              const isVisited = pId ? Boolean(visitedModules[pId]) : false;
              return (
                <Card
                  key={mod.id}
                  className={
                    mod.isReady
                      ? "border-2 border-sky-600/35 bg-white shadow-sm"
                      : "border-slate-200/80 bg-white/85"
                  }
                >
                  <CardContent className="flex items-center justify-between gap-3 p-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                          mod.isReady
                            ? "bg-sky-100 text-sky-800"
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
                          aria-label={`Start Circle Module ${mod.number}`}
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

        {/* Chapter 3 Gamification Arena */}
        <ChapterGameArena deck={CH3_GAME_DECK} accent="sky" />

        {/* One-Page Board Revision Formula Cheat Sheet */}
        <section id="formulas" className="space-y-2">
          <Card className="border-sky-200/80 bg-gradient-to-br from-sky-50/60 to-white">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={toggleCheatSheet}
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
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
                        mr: "स्पर्शिका, स्पर्शवर्तुळे, चक्रीय चौकोन व जीवा प्रमेये",
                        semi: "Tangents, Touching Circles, Cyclic Quad & Chords",
                        en: "All Chapter 3 Theorems & Exam Formulas",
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
                <div className="mt-3 space-y-2.5 border-t border-sky-100 pt-3 text-xs text-slate-800">
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-sky-700">
                      1. Tangents &amp; Touching Circles
                    </p>
                    <MathFormula
                      latex={"\\text{Tangent} \\perp \\text{Radius}\\;(90^\\circ),\\qquad DP = DQ"}
                      display
                    />
                    <MathFormula
                      latex={"d_{\\text{ext}} = R + r,\\qquad d_{\\text{int}} = |R - r|"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-sky-700">
                      2. Inscribed Angles &amp; Cyclic Quadrilateral
                    </p>
                    <MathFormula
                      latex={"\\angle_{\\text{inscribed}} = \\tfrac{1}{2}\\,m(\\text{arc}),\\qquad \\text{Semicircle} = 90^\\circ"}
                      display
                    />
                    <MathFormula
                      latex={"\\text{Cyclic } \\square ABCD:\\; \\angle A + \\angle C = 180^\\circ"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-sky-700">
                      3. Intersecting Chords &amp; Tangent-Secant
                    </p>
                    <MathFormula
                      latex={"AE \\times EB = CE \\times ED \\;\\mid\\; EA \\times EB = ET^2"}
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
