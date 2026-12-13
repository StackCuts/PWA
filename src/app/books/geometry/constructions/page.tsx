"use client";

import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ConstructionsStoryIntro } from "@/components/chapters/ConstructionsStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { CONSTRUCTIONS_MODULES } from "@/data/chapters/constructions";
import { CH4_GAME_DECK } from "@/data/chapters/constructions-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";
import { useFormulasSheet } from "@/lib/use-formulas-sheet";

const CONST_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "similar-triangles": "const-m1",
  "tangent-on-circle": "const-m2",
  "tangent-from-outside": "const-m3",
  "problem-set-4": "const-m4",
};

export default function ConstructionsHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const { showCheatSheet, toggleCheatSheet } = useFormulasSheet();
  const sum = getChapterSummary("constructions");

  return (
    <AppShell
      backHref="/books/geometry/"
      title={t({
        mr: "४. भौमितिक रचना (Constructions)",
        semi: "4. Geometric Constructions (रचना)",
        en: "4. Geometric Constructions",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "दृश्य कथा परिचय • १ मिनिट",
              semi: "Visual Construction Guide • 1 Min",
              en: "Visual Intro • 1 Min",
            })}
          </h1>
          <ConstructionsStoryIntro />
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
                Pages 91–99
              </Badge>
            </div>
          </div>

          <div className="space-y-2.5">
            {CONSTRUCTIONS_MODULES.map((mod) => {
              const liveId = CONST_PROGRESS_MAP[mod.id];
              const isDone = liveId ? Boolean(completedModules[liveId]) : false;
              const isVisited = liveId ? Boolean(visitedModules[liveId]) : false;
              return (
                <Card
                  key={mod.id}
                  className={
                    mod.isReady
                      ? isDone
                        ? "border-emerald-300 bg-emerald-50/40 shadow-xs"
                        : "border-amber-200 bg-white shadow-xs"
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
                              ? "bg-amber-100 text-amber-800"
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
                          className="bg-amber-700 hover:bg-amber-800"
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
        <section id="challenge" className="scroll-mt-20 space-y-2">
          <ChapterGameArena deck={CH4_GAME_DECK} accent="orange" />
        </section>

        {/* One-Page Constructions Blueprint Sheet */}
        <section id="formulas" className="scroll-mt-20">
          <Card className="border-amber-200/80 bg-amber-50/40">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={toggleCheatSheet}
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">
                      {t({
                        mr: "एक-पान रचना व नियम कार्ड (One-Page Blueprint)",
                        semi: "One-Page Construction & Ratio Cheat Sheet",
                        en: "One-Page Construction Rules Cheat Sheet",
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {t({
                        mr: "समरूप बाजू भाग, केंद्राशिवाय स्पर्शिका, अर्धवर्तुळ OP रीत",
                        semi: "Distinct vs Common Vertex, No-Centre SSS & Semicircle 90°",
                        en: "Ratios, Equal Compass Divisions & 3 Tangent Constructions",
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
                <div className="mt-3 space-y-2 border-t border-amber-200/60 pt-3">
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-amber-800">
                      1. Similar Triangle Constructions (Set 4.1)
                    </p>
                    <MathFormula
                      latex={"\\text{Distinct Vertices: } \\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} \\implies \\text{Draw both}\\;\\triangle\\text{s}"}
                      display
                    />
                    <MathFormula
                      latex={"\\text{Common Vertex: } \\frac{AB}{A'B} = \\frac{m}{n} \\implies m\\text{ parts on }BC,\\; C'\\text{ at }n"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-amber-800">
                      2. Tangent at Point on Circle (With vs Without Centre)
                    </p>
                    <MathFormula
                      latex={"\\text{With Centre: } CP \\perp l \\qquad\\mid\\qquad \\text{No Centre: } \\angle BCD \\cong \\angle BAC"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-amber-800">
                      3. Tangents from External Point (p. 98 & Set 4.2)
                    </p>
                    <MathFormula
                      latex={"\\text{Bisect } OP\\;(\\text{midpoint } M) \\implies \\odot(M, OM)\\text{ cuts at } A, B\\;(\\angle OAP=90^\\circ)"}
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
