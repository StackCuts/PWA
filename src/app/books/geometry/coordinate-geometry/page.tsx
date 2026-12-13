"use client";

import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { CoordinateStoryIntro } from "@/components/chapters/CoordinateStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { COORDINATE_MODULES } from "@/data/chapters/coordinate";
import { CH5_GAME_DECK } from "@/data/chapters/coordinate-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";
import { useFormulasSheet } from "@/lib/use-formulas-sheet";

const COORD_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "distance-formula": "coord-m1",
  "section-centroid": "coord-m2",
  "slope-of-line": "coord-m3",
  "problem-set-5": "coord-m4",
};

export default function CoordinateHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const { showCheatSheet, toggleCheatSheet } = useFormulasSheet();
  const sum = getChapterSummary("coordinate");

  return (
    <AppShell
      backHref="/books/geometry/"
      title={t({
        mr: "५. निर्देशक भूमिती (Co-ordinate)",
        semi: "5. Co-ordinate Geometry (निर्देशक भूमिती)",
        en: "5. Co-ordinate Geometry",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "दृश्य कथा परिचय • १ मिनिट",
              semi: "Visual Co-ordinate Intro • 1 Min",
              en: "Visual Intro • 1 Min",
            })}
          </h1>
          <CoordinateStoryIntro />
        </section>

        {/* Interactive Challenge Arena */}
        <section id="challenge" className="scroll-mt-20 space-y-2">
          <ChapterGameArena deck={CH5_GAME_DECK} accent="indigo" />
        </section>

        {/* Chapter Modules */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
              {t({
                mr: "प्रकरण मॉड्यूल्स (४ भाग)",
                semi: "Chapter Modules (4 Parts)",
                en: "Chapter Modules (4 Parts)",
              })}
            </h2>
            <div className="flex items-center gap-1.5">
              {sum.completedCount > 0 && (
                <Badge variant="success" className="text-[10px]">
                  {sum.completedCount}/4 Done ({sum.percent}%)
                </Badge>
              )}
              <Badge variant="outline" className="text-[10px]">
                Pages 100–123
              </Badge>
            </div>
          </div>

          <div className="space-y-2.5">
            {COORDINATE_MODULES.map((mod) => {
              const liveId = COORD_PROGRESS_MAP[mod.id];
              const isDone = liveId ? Boolean(completedModules[liveId]) : false;
              const isVisited = liveId ? Boolean(visitedModules[liveId]) : false;
              return (
                <Card
                  key={mod.id}
                  className={
                    mod.isReady
                      ? isDone
                        ? "border-emerald-300 bg-emerald-50/40 shadow-xs"
                        : "border-indigo-200 bg-white shadow-xs"
                      : "border-slate-200 bg-slate-50/70 opacity-80"
                  }
                >
                  <CardContent className="flex items-center justify-between gap-3 p-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                          isDone
                            ? "bg-emerald-100 text-emerald-800"
                            : mod.isReady
                              ? "bg-indigo-100 text-indigo-800"
                              : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        M{mod.number}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-sm font-extrabold text-slate-900">
                            {t(mod.title)}
                          </h3>
                          {isDone ? (
                            <Badge
                              variant="success"
                              className="px-2 py-0 text-[10px] shrink-0"
                            >
                              Completed ✓
                            </Badge>
                          ) : mod.isReady && isVisited ? (
                            <Badge
                              variant="warning"
                              className="px-2 py-0 text-[10px] shrink-0"
                            >
                              In Progress
                            </Badge>
                          ) : mod.isReady ? (
                            <Badge
                              variant="success"
                              className="px-2 py-0 text-[10px] shrink-0"
                            >
                              <Sparkles className="h-2.5 w-2.5" />
                              3D + Audio
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="px-2 py-0 text-[10px] shrink-0"
                            >
                              <Clock className="h-2.5 w-2.5" />
                              Soon
                            </Badge>
                          )}
                        </div>
                        <p className="truncate text-xs text-slate-500">
                          {t(mod.subtitle)}
                        </p>
                        <span className="inline-block text-[10px] font-semibold text-slate-400">
                          {mod.pagesRef}
                        </span>
                      </div>
                    </div>

                    {mod.isReady ? (
                      <Link href={mod.href} className="shrink-0">
                        <Button
                          size="icon"
                          className="bg-indigo-700 hover:bg-indigo-800"
                          aria-label={`Start ${mod.title.en}`}
                        >
                          <Play className="h-4 w-4 fill-current" />
                        </Button>
                      </Link>
                    ) : (
                      <Button size="icon" variant="outline" disabled>
                        <Clock className="h-4 w-4" />
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* One-Page Coordinate Geometry Cheat Sheet */}
        <section id="formulas" className="scroll-mt-20">
          <Card className="border-indigo-200/80 bg-indigo-50/40">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={toggleCheatSheet}
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-800">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">
                      {t({
                        mr: "एक-पान निर्देशक सूत्र कार्ड (One-Page Blueprint)",
                        semi: "One-Page Co-ordinate Formula Sheet",
                        en: "One-Page Co-ordinate Formula Cheat Sheet",
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {t({
                        mr: "अंतर, विभाजन m:n, मध्यबिंदू, मध्यगासंपात G व चढ (tan θ)",
                        semi: "Distance, Section m:n, Midpoint, Centroid & Slope tan θ",
                        en: "All 5 Essential Formulas from Chapter 5 (pp. 100–123)",
                      })}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-slate-500 transition-transform ${
                    showCheatSheet ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showCheatSheet && (
                <div className="mt-3 space-y-2 border-t border-indigo-200/60 pt-3">
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-indigo-800">
                      1. Distance & Origin Formulas (Set 5.1)
                    </p>
                    <MathFormula
                      latex={"d(A, B) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2},\\qquad d(O, P) = \\sqrt{x^2 + y^2}"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-indigo-800">
                      2. Section, Midpoint & Centroid Formulas (Set 5.2)
                    </p>
                    <MathFormula
                      latex={"P = \\left(\\frac{mx_2+nx_1}{m+n},\\;\\frac{my_2+ny_1}{m+n}\\right),\\qquad M = \\left(\\frac{x_1+x_2}{2},\\;\\frac{y_1+y_2}{2}\\right)"}
                      display
                    />
                    <MathFormula
                      latex={"G\\;(\\text{Centroid}) = \\left(\\frac{x_1+x_2+x_3}{3},\\;\\frac{y_1+y_2+y_3}{3}\\right)"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-indigo-800">
                      3. Slope of a Line & Parallel Lines (Set 5.3)
                    </p>
                    <MathFormula
                      latex={"m = \\frac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta,\\qquad l \\parallel t \\iff m_l = m_t"}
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
