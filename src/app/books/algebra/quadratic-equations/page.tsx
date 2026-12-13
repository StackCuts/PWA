"use client";

import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { QuadraticStoryIntro } from "@/components/chapters/QuadraticStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { ALGEBRA_CH2_MODULES } from "@/data/chapters/quadratic-equations";
import { ALG_CH2_GAME_DECK } from "@/data/chapters/quadratic-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";
import { useFormulasSheet } from "@/lib/use-formulas-sheet";

const ALG2_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "standard-roots": "alg2-m1",
  "factorisation-square": "alg2-m2",
  "formula-discriminant": "alg2-m3",
  "applications-ps2": "alg2-m4",
};

export default function QuadraticEquationsHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const { showCheatSheet, toggleCheatSheet } = useFormulasSheet();
  const sum = getChapterSummary("quadratic-equations");

  return (
    <AppShell
      backHref="/books/algebra/"
      title={t({
        mr: "२. वर्गसमीकरणे (Quadratic Equations)",
        semi: "2. Quadratic Equations (Algebra)",
        en: "2. Quadratic Equations",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Visual Algebra Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "दृश्य बीजगणित परिचय • १ मिनिट",
              semi: "Visual Quadratic Guide • 1 Min",
              en: "Visual Quadratic Intro • 1 Min",
            })}
          </h1>
          <QuadraticStoryIntro />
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
                Pages 30–54
              </Badge>
            </div>
          </div>

          <div className="space-y-2.5">
            {ALGEBRA_CH2_MODULES.map((mod) => {
              const liveId = ALG2_PROGRESS_MAP[mod.id];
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

        {/* Interactive Challenge Arena */}
        <ChapterGameArena deck={ALG_CH2_GAME_DECK} accent="indigo" />

        {/* One-Page Quadratic Formula Cheat Sheet */}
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
                        mr: "एक-पान वर्गसमीकरण सूत्र तक्ता (Ch. 2 Reference)",
                        semi: "One-Page Quadratic Formula & Method Sheet",
                        en: "One-Page Quadratic Equations Formula Sheet",
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {t({
                        mr: "सामान्यरूप, अवयव, पूर्ण वर्ग, सूत्र, विवेचक Δ व α+β, αβ",
                        semi: "Standard Form, Formula (-b±√Δ)/2a, Discriminant & Vieta",
                        en: "Standard Form, Quadratic Formula, Discriminant & Vieta Rules",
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
                <div className="mt-3 space-y-2 border-t border-indigo-200/60 pt-3 text-slate-950">
                  <div className="rounded-xl bg-white p-2.5 border border-indigo-100">
                    <p className="text-[10px] font-bold uppercase text-indigo-700 mb-1">
                      Standard Form &amp; Quadratic Formula
                    </p>
                    <MathFormula
                      latex="ax^2 + bx + c = 0\;(a \neq 0)"
                      display
                    />
                    <MathFormula
                      latex="x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}"
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-indigo-100">
                    <p className="text-[10px] font-bold uppercase text-emerald-700 mb-1">
                      Discriminant Δ = b² − 4ac (Nature of Roots)
                    </p>
                    <div className="space-y-1">
                      <MathFormula latex="\Delta = 0 \implies \text{Real \& Equal Roots}" display />
                      <MathFormula latex="\Delta > 0 \implies \text{Real \& Unequal Roots}" display />
                      <MathFormula latex="\Delta < 0 \implies \text{Not Real Roots}" display />
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-indigo-100">
                    <p className="text-[10px] font-bold uppercase text-blue-700 mb-1">
                      Vieta Relations &amp; Framing Equation
                    </p>
                    <MathFormula
                      latex="\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}"
                      display
                    />
                    <MathFormula
                      latex="x^2 - (\alpha+\beta)x + \alpha\beta = 0"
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
