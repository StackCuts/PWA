"use client";

import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ApStoryIntro } from "@/components/chapters/ApStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { ALGEBRA_CH3_MODULES } from "@/data/chapters/arithmetic-progression";
import { ALG_CH3_GAME_DECK } from "@/data/chapters/arithmetic-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";
import { useFormulasSheet } from "@/lib/use-formulas-sheet";

const ALG3_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "sequence-basics": "alg3-m1",
  "nth-term": "alg3-m2",
  "sum-of-terms": "alg3-m3",
  "applications-ps3": "alg3-m4",
};

export default function ArithmeticProgressionHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const { showCheatSheet, toggleCheatSheet } = useFormulasSheet();
  const sum = getChapterSummary("arithmetic-progression");

  return (
    <AppShell
      backHref="/books/algebra/"
      title={t({
        mr: "३. अंकगणिती श्रेढी (Arithmetic Progression)",
        semi: "3. Arithmetic Progression (Algebra)",
        en: "3. Arithmetic Progression",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Visual Algebra Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "दृश्य बीजगणित परिचय • १ मिनिट",
              semi: "Visual A.P. Guide • 1 Min",
              en: "Visual A.P. Intro • 1 Min",
            })}
          </h1>
          <ApStoryIntro />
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
                Pages 55–80
              </Badge>
            </div>
          </div>

          <div className="space-y-2.5">
            {ALGEBRA_CH3_MODULES.map((mod) => {
              const liveId = ALG3_PROGRESS_MAP[mod.id];
              const isDone = liveId ? Boolean(completedModules[liveId]) : false;
              const isVisited = liveId ? Boolean(visitedModules[liveId]) : false;
              return (
                <Card
                  key={mod.id}
                  className={
                    mod.isReady
                      ? isDone
                        ? "border-emerald-300 bg-emerald-50/40 shadow-xs"
                        : "border-sky-200 bg-white shadow-xs"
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
                              ? "bg-sky-100 text-sky-800"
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
                          className="bg-sky-700 hover:bg-sky-800"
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
        <ChapterGameArena deck={ALG_CH3_GAME_DECK} accent="sky" />

        {/* One-Page A.P. Formula Cheat Sheet */}
        <section id="formulas" className="scroll-mt-20">
          <Card className="border-sky-200/80 bg-sky-50/40">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={toggleCheatSheet}
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">
                      {t({
                        mr: "एक-पान अंकगणिती श्रेढी सूत्र तक्ता (Ch. 3 Reference)",
                        semi: "One-Page A.P. Formula & Identity Sheet",
                        en: "One-Page Arithmetic Progression Formula Sheet",
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {t({
                        mr: "सामान्य फरक d, n वे पद tₙ, बेरीज Sₙ, विषम-सम बेरीज व क्रमागत पदे",
                        semi: "Common Diff d, nth Term tₙ, Gauss Sₙ, Odd/Even Sums & Choices",
                        en: "Common Diff d, nth Term, Sₙ Formulae & Special Series Sums",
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
                <div className="mt-3 space-y-2 border-t border-sky-200/60 pt-3 text-slate-950">
                  <div className="rounded-xl bg-white p-2.5 border border-sky-100">
                    <p className="text-[10px] font-bold uppercase text-sky-700 mb-1">
                      Definition &amp; nth Term
                    </p>
                    <MathFormula
                      latex="\begin{gathered} d = t_{n+1} - t_n \\ t_n = a + (n - 1)d \end{gathered}"
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-sky-100">
                    <p className="text-[10px] font-bold uppercase text-emerald-700 mb-1">
                      Sum of First n Terms (Gauss Formulae)
                    </p>
                    <div className="space-y-1">
                      <MathFormula
                        latex="S_n = \frac{n}{2}\left[2a + (n-1)d\right]"
                        display
                      />
                      <MathFormula
                        latex="S_n = \frac{n}{2}\left[t_1 + t_n\right]"
                        display
                      />
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-sky-100">
                    <p className="text-[10px] font-bold uppercase text-indigo-700 mb-1">
                      Special Natural Sums &amp; Symmetric Term Choices
                    </p>
                    <div className="space-y-1">
                      <MathFormula
                        latex="\begin{gathered} 1+2+\dots+n = \frac{n(n+1)}{2} \\ 2+4+\dots+2n = n(n+1) \end{gathered}"
                        display
                      />
                      <MathFormula
                        latex="1+3+5+\dots+(2n-1) = n^2"
                        display
                      />
                      <MathFormula
                        latex="\begin{gathered} \text{3 terms: } a-d,\ a,\ a+d \\ \text{4 terms: } a-d,\ a,\ a+d,\ a+2d \end{gathered}"
                        display
                      />
                    </div>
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
