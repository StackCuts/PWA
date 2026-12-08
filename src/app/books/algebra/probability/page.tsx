"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ProbStoryIntro } from "@/components/chapters/ProbStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { ALGEBRA_CH5_MODULES } from "@/data/chapters/probability";
import { ALG_CH5_GAME_DECK } from "@/data/chapters/probability-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const getHashSnapshot = () => window.location.hash === "#formulas";
const getServerHashSnapshot = () => false;

const ALG5_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "random-experiment": "alg5-m1",
  "sample-space": "alg5-m2",
  "events-sets": "alg5-m3",
  "probability-ps5": "alg5-m4",
};

export default function ProbabilityHubPage() {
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
  const sum = getChapterSummary("probability");

  return (
    <AppShell
      backHref="/books/algebra/"
      title={t({
        mr: "५. संभाव्यता (Probability)",
        semi: "5. Probability (Algebra)",
        en: "5. Probability",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Visual Probability Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "दृश्य संभाव्यता परिचय • १ मिनिट",
              semi: "Visual Probability Guide • 1 Min",
              en: "Visual Probability Story • 1 Min",
            })}
          </h1>
          <ProbStoryIntro />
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
                Pages 113–128
              </Badge>
            </div>
          </div>

          <div className="space-y-2.5">
            {ALGEBRA_CH5_MODULES.map((mod) => {
              const liveId = ALG5_PROGRESS_MAP[mod.id];
              const isDone = liveId ? Boolean(completedModules[liveId]) : false;
              const isVisited = liveId ? Boolean(visitedModules[liveId]) : false;
              return (
                <Card
                  key={mod.id}
                  className={
                    mod.isReady
                      ? isDone
                        ? "border-emerald-300 bg-emerald-50/40 shadow-xs"
                        : "border-violet-200 bg-white shadow-xs"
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
                              ? "bg-violet-100 text-violet-800"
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
                          className="bg-violet-700 hover:bg-violet-800"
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
          <ChapterGameArena deck={ALG_CH5_GAME_DECK} accent="purple" />
        </section>

        {/* One-Page Probability Formula Sheet */}
        <section id="formulas" className="scroll-mt-20">
          <Card className="border-violet-200/80 bg-violet-50/40">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={() =>
                  setCheatSheetOverride(!(cheatSheetOverride ?? isFormulasHash))
                }
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-800">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">
                      {t({
                        mr: "एक-पान संभाव्यता सूत्र तक्ता (Ch. 5 Reference)",
                        semi: "One-Page Probability Formula Sheet",
                        en: "One-Page Probability Formula Sheet",
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {t({
                        mr: "52 पत्ते वर्गीकरण, नमुना अवकाश n(S) व P(A) = n(A)/n(S)",
                        semi: "52 Cards Tree, Standard n(S), Events & P(A) Bounds",
                        en: "52 Playing Cards, Standard Sample Spaces & P(A) Formula",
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
                <div className="mt-3 space-y-2 border-t border-violet-200/60 pt-3 text-slate-950">
                  <div className="rounded-xl bg-white p-2.5 border border-violet-100">
                    <p className="text-[10px] font-bold uppercase text-violet-700 mb-1">
                      52 Playing Cards Breakdown
                    </p>
                    <MathFormula
                      latex="\begin{gathered} 52 = 26\text{ Red} + 26\text{ Black} \\ \text{Suits: } 13\heartsuit + 13\diamondsuit + 13\clubsuit + 13\spadesuit \\ \text{Face Cards (K, Q, J)} = 12 \end{gathered}"
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-violet-100">
                    <p className="text-[10px] font-bold uppercase text-indigo-700 mb-1">
                      Standard Sample Spaces n(S)
                    </p>
                    <MathFormula
                      latex="\begin{gathered} \text{Coins: } 1\Rightarrow 2,\; 2\Rightarrow 4,\; 3\Rightarrow 8 \\ \text{Dice: } 1\Rightarrow 6,\; 2\Rightarrow 36 \\ \text{1 Coin + 1 Die: } 2 \times 6 = 12 \end{gathered}"
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-violet-100">
                    <p className="text-[10px] font-bold uppercase text-emerald-700 mb-1">
                      Probability Formula &amp; Bounds
                    </p>
                    <MathFormula
                      latex="\begin{gathered} P(A) = \frac{n(A)}{n(S)} \\ 0 \le P(E) \le 1 \\ 0\% \le P(E) \le 100\% \end{gathered}"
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
