"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, BookOpenText, ChevronDown, Clock, FileCheck2, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterComicCoverCard } from "@/components/chapters/ChapterComicReader";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ConstructionsStoryIntro } from "@/components/chapters/ConstructionsStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { GEOM4_COMIC_DECK } from "@/data/chapters/constructions-comic";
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
  const [introMode, setIntroMode] = useState<"comic" | "visual">("comic");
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
      <div className="space-y-4 p-4">
        {/* Clear 3-Step Student Learning Path */}
        <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 text-center shadow-2xs">
          <div className="rounded-lg bg-amber-50 px-1.5 py-1">
            <p className="text-[10px] font-black text-amber-900">1. Comic Story</p>
            <p className="text-[9px] font-semibold text-amber-700 truncate">
              {t({ mr: "मयूर व सिया", semi: "Mayur & Sia", en: "Mayur & Sia" })}
            </p>
          </div>
          <div className="rounded-lg bg-orange-50 px-1.5 py-1">
            <p className="text-[10px] font-black text-orange-900">2. 3D Labs</p>
            <p className="text-[9px] font-semibold text-orange-700 truncate">
              {t({ mr: "M1 ते M4 धडे", semi: "M1–M4 Modules", en: "M1–M4 Modules" })}
            </p>
          </div>
          <div className="rounded-lg bg-emerald-50 px-1.5 py-1">
            <p className="text-[10px] font-black text-emerald-900">3. Game &amp; Notes</p>
            <p className="text-[9px] font-semibold text-emerald-700 truncate">
              {t({ mr: "सराव व सूत्रे", semi: "Practice & Notes", en: "Practice & Notes" })}
            </p>
          </div>
        </div>

        {/* Step 1: Comic Story Cover OR 1-Min Visual Intro */}
        <section className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
              {t({
                mr: "पायरी १ • कॉमिक स्टोरी व परिचय",
                semi: "Step 1 • Story & Visual Guide",
                en: "Step 1 • Story & Intro",
              })}
            </h1>
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setIntroMode("comic")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  introMode === "comic"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <BookOpenText className="h-3 w-3" />
                {t({ mr: "कॉमिक मिशन", semi: "Comic Story", en: "Comic Story" })}
              </button>
              <button
                type="button"
                onClick={() => setIntroMode("visual")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  introMode === "visual"
                    ? "bg-amber-700 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Sparkles className="h-3 w-3" />
                {t({ mr: "१-मिनिट नकाशा", semi: "1-Min Intro", en: "1-Min Intro" })}
              </button>
            </div>
          </div>

          {introMode === "comic" ? (
            <ChapterComicCoverCard
              deck={GEOM4_COMIC_DECK}
              comicHref="/books/geometry/constructions/comic/"
            />
          ) : (
            <ConstructionsStoryIntro />
          )}
        </section>

        {/* Step 2: Chapter Modules */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
              {t({
                mr: "पायरी २ • प्रकरण मॉड्यूल्स (४ भाग)",
                semi: "Step 2 • Chapter Modules (4 Parts)",
                en: "Step 2 • Chapter Modules (4 Parts)",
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

        {/* Step 3: Challenge, Notes & Blueprint Sheet */}
        <div className="space-y-2.5">
          <section id="challenge" className="scroll-mt-20 space-y-2">
            <ChapterGameArena deck={CH4_GAME_DECK} accent="orange" />
          </section>
          <Link
            href="/books/notes/geometry/constructions/"
            className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-xs font-extrabold text-amber-900 shadow-2xs hover:bg-amber-50 transition"
          >
            <span className="inline-flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-amber-700 shrink-0" />
              {t({
                mr: "प्रकरण ४ परीक्षा नोट्स (रचना नियम व प्रमेये)",
                semi: "Ch. 4 Board Exam Notes (Rules & Diagrams)",
                en: "Ch. 4 Board Exam Notes (Steps & Formulas)",
              })}
            </span>
            <span className="text-amber-700">→</span>
          </Link>
        </div>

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
