"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { MensurationStoryIntro } from "@/components/chapters/MensurationStoryIntro";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { CH7_GAME_DECK } from "@/data/chapters/mensuration-game";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { MENSURATION_MODULES } from "@/data/chapters/mensuration";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";

const MENS_PROGRESS_MAP: Record<string, LiveModuleId> = {
  solids: "mens-m1",
  frustum: "mens-m2",
  "sector-arc": "mens-m3",
  "segments-set7": "mens-m4",
};

export default function MensurationHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const [showCheatSheet, setShowCheatSheet] = useState(true);
  const sum = getChapterSummary("mensuration");

  return (
    <AppShell
      backHref="/books/geometry"
      title={t({
        mr: "७. महत्त्वमापन",
        semi: "7. Mensuration",
        en: "7. Mensuration",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Compact Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "महत्त्वमापन परिचय",
              semi: "Mensuration Intro",
              en: "Mensuration Intro",
            })}
          </h1>
          <MensurationStoryIntro />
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
            <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-orange-800">
              {sum.completedCount}/4 {t({ mr: "पूर्ण", semi: "Done", en: "Done" })}
            </span>
          </div>

          <div className="space-y-2.5">
            {MENSURATION_MODULES.map((mod) => {
              const pId = MENS_PROGRESS_MAP[mod.id];
              const isDone = pId ? Boolean(completedModules[pId]) : false;
              const isVisited = pId ? Boolean(visitedModules[pId]) : false;
              return (
              <Card
                key={mod.id}
                className={
                  mod.isReady
                    ? "border-2 border-orange-500/35 bg-white shadow-sm"
                    : "border-slate-200/80 bg-white/85"
                }
              >
                <CardContent className="flex items-center justify-between gap-3 p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                        mod.isReady
                          ? "bg-orange-100 text-orange-800"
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
                        aria-label={`Start Mensuration Module ${mod.number}`}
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

        {/* Chapter-Wise 60s Sprint & Formula Match Game Arena */}
        <ChapterGameArena deck={CH7_GAME_DECK} accent="orange" />

        {/* One-Page Board Revision Formula Cheat Sheet */}
        <section id="formulas" className="space-y-2">
          <Card className="border-orange-200/80 bg-gradient-to-br from-orange-50/60 to-white">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={() => setShowCheatSheet((v) => !v)}
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-extrabold text-slate-900">
                      {t({
                        mr: "सर्व सूत्रे — १-पान रिविझन (Formula Sheet)",
                        semi: "One-Page Formula Cheat Sheet (सर्व सूत्रे)",
                        en: "One-Page Formula Cheat Sheet",
                      })}
                    </h2>
                    <p className="truncate text-[11px] text-slate-500">
                      {t({
                        mr: "६ घनाकृती, शंकूछेद, वर्तुळपाकळी व वर्तुळखंड",
                        semi: "6 Solids, Frustum, Sector, Segment & Conversions",
                        en: "All 6 Solids, Frustum, Sector & Segment Formulas",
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
                <div className="mt-3 space-y-2.5 border-t border-orange-100 pt-3 text-xs text-slate-800">
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-orange-700">
                      1. Cylinder, Cone, Sphere &amp; Hemisphere
                    </p>
                    <MathFormula
                      latex={"\\text{Cylinder: } CSA = 2\\pi rh,\\; TSA = 2\\pi r(r+h),\\; V = \\pi r^2 h"}
                      display
                    />
                    <MathFormula
                      latex={"\\text{Cone: } l=\\sqrt{r^2+h^2},\\; CSA = \\pi rl,\\; TSA = \\pi r(r+l),\\; V = \\frac{1}{3}\\pi r^2 h"}
                      display
                    />
                    <MathFormula
                      latex={"\\text{Sphere: } SA = 4\\pi r^2,\\; V = \\frac{4}{3}\\pi r^3 \\;\\mid\\; \\text{Hemi: } TSA = 3\\pi r^2,\\; V = \\frac{2}{3}\\pi r^3"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-orange-700">
                      2. Frustum of Cone (शंकूछेद)
                    </p>
                    <MathFormula
                      latex={"l = \\sqrt{h^2 + (r_1 - r_2)^2} \\;,\\quad CSA = \\pi l(r_1 + r_2)"}
                      display
                    />
                    <MathFormula
                      latex={"TSA = \\pi l(r_1+r_2)+\\pi r_1^2+\\pi r_2^2 \\;,\\quad V = \\frac{1}{3}\\pi h(r_1^2 + r_2^2 + r_1 r_2)"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-orange-700">
                      3. Sector, Arc &amp; Segment (पाकळी, कंस व खंड)
                    </p>
                    <MathFormula
                      latex={"A(\\text{Sector}) = \\frac{\\theta}{360}\\pi r^2 = \\frac{l\\cdot r}{2} \\;\\mid\\; l = \\frac{\\theta}{360}2\\pi r \\;\\mid\\; P = l + 2r"}
                      display
                    />
                    <MathFormula
                      latex={"A(\\text{Minor Seg}) = r^2\\left[\\frac{\\pi\\theta}{360} - \\frac{\\sin\\theta}{2}\\right] \\;\\mid\\; A(\\text{Major}) = \\pi r^2 - A(\\text{Minor})"}
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200 space-y-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-orange-700">
                      4. Board Exam Units &amp; Hollow Solids
                    </p>
                    <MathFormula
                      latex={"1\\text{ m}^3 = 1000\\text{ L} \\;\\mid\\; 1\\text{ L} = 1000\\text{ cm}^3 \\;\\mid\\; V_{\\text{tube}} = \\pi(R^2-r^2)h"}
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
