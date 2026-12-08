"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { StatsStoryIntro } from "@/components/chapters/StatsStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { ALGEBRA_CH6_MODULES } from "@/data/chapters/statistics";
import { ALG_CH6_GAME_DECK } from "@/data/chapters/statistics-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const getHashSnapshot = () => window.location.hash === "#formulas";
const getServerHashSnapshot = () => false;

const ALG6_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "grouped-mean": "alg6-m1",
  "median-mode": "alg6-m2",
  "histogram-polygon": "alg6-m3",
  "pie-misc-6": "alg6-m4",
};

export default function StatisticsHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const isFormulasHash = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getServerHashSnapshot
  );
  const [cheatSheetOverride, setCheatSheetOverride] = useState<boolean | null>(
    null
  );
  const showCheatSheet = cheatSheetOverride ?? isFormulasHash;
  const sum = getChapterSummary("statistics");

  return (
    <AppShell
      backHref="/books/algebra/"
      title={t({
        mr: "६. सांख्यिकी (Statistics)",
        semi: "6. Statistics (Algebra)",
        en: "6. Statistics",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Visual Statistics Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "दृश्य सांख्यिकी परिचय • १ मिनिट",
              semi: "Visual Statistics Guide • 1 Min",
              en: "Visual Statistics Story • 1 Min",
            })}
          </h1>
          <StatsStoryIntro />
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
                Pages 129–168
              </Badge>
            </div>
          </div>

          <div className="space-y-2.5">
            {ALGEBRA_CH6_MODULES.map((mod) => {
              const liveId = ALG6_PROGRESS_MAP[mod.id];
              const isDone = liveId ? Boolean(completedModules[liveId]) : false;
              const isVisited = liveId ? Boolean(visitedModules[liveId]) : false;
              return (
                <Card
                  key={mod.id}
                  className={
                    mod.isReady
                      ? isDone
                        ? "border-emerald-300 bg-emerald-50/40 shadow-xs"
                        : "border-teal-200 bg-white shadow-xs"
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
                              ? "bg-teal-100 text-teal-800"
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
                              3D + Guide
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="px-2 py-0 text-[10px] shrink-0"
                            >
                              <Clock className="h-2.5 w-2.5" />
                              Next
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
                          className="bg-teal-700 hover:bg-teal-800"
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

        {/* Interactive Challenge Arena */}
        <section id="challenge" className="scroll-mt-20">
          <ChapterGameArena deck={ALG_CH6_GAME_DECK} accent="teal" />
        </section>

        {/* One-Page Statistics Formula Sheet */}
        <section id="formulas" className="scroll-mt-20">
          <Card className="border-teal-200/80 bg-teal-50/40">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={() =>
                  setCheatSheetOverride(!(cheatSheetOverride ?? isFormulasHash))
                }
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">
                      {t({
                        mr: "एक-पान सांख्यिकी सूत्र तक्ता (Ch. 6 Reference)",
                        semi: "One-Page Statistics Formula Sheet",
                        en: "One-Page Statistics Formula Sheet",
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {t({
                        mr: "मध्य (३ पद्धती), मध्यक, बहुलक, वर्गमध्य व वृत्तालेख कोन θ",
                        semi: "3 Mean Formulas, Median, Mode, Polygons & Pie Angle θ",
                        en: "Mean, Median, Mode, Krink Mark & Central Angle Formula",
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
                <div className="mt-3 space-y-2 border-t border-teal-200/60 pt-3 text-slate-950">
                  <div className="rounded-xl bg-white p-2.5 border border-teal-100">
                    <p className="text-[10px] font-bold uppercase text-teal-700 mb-1">
                      Three Grouped Mean Methods (PS 6.1)
                    </p>
                    <MathFormula
                      latex="\begin{gathered} \text{Direct: } \bar{X} = \frac{\sum x_i f_i}{\sum f_i} \\ \text{Assumed: } \bar{X} = A + \bar{d} \\ \text{Step Dev: } \bar{X} = A + \bar{u}\,g \end{gathered}"
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-teal-100">
                    <p className="text-[10px] font-bold uppercase text-emerald-700 mb-1">
                      Median &amp; Mode (PS 6.2 &amp; 6.3)
                    </p>
                    <MathFormula
                      latex="\begin{gathered} \text{Median} = L + \left[\frac{N/2 - cf}{f}\right]h \\ \text{Mode} = L + \left[\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\right]h \end{gathered}"
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-teal-100">
                    <p className="text-[10px] font-bold uppercase text-sky-700 mb-1">
                      Frequency Polygon &amp; Pie Angle (PS 6.4–6.6)
                    </p>
                    <MathFormula
                      latex="\begin{gathered} \text{Polygon Pt: } (x_i, f_i) \\ \theta = \frac{\text{Score}}{\text{Total}} \times 360^\circ \\ \sum \theta_i = 360^\circ \end{gathered}"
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
