"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, BookOpenText, ChevronDown, Clock, FileCheck2, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterComicCoverCard } from "@/components/chapters/ChapterComicReader";
import { MensurationStoryIntro } from "@/components/chapters/MensurationStoryIntro";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { GEOM7_COMIC_DECK } from "@/data/chapters/mensuration-comic";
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
  const [introMode, setIntroMode] = useState<"comic" | "visual">("comic");
  const sum = getChapterSummary("mensuration");

  return (
    <AppShell
      backHref="/books/geometry/"
      title={t({
        mr: "७. महत्त्वमापन (Mensuration)",
        semi: "7. Mensuration (महत्त्वमापन)",
        en: "7. Mensuration",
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
                    ? "bg-orange-600 text-white"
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
              deck={GEOM7_COMIC_DECK}
              comicHref="/books/geometry/mensuration/comic/"
            />
          ) : (
            <MensurationStoryIntro />
          )}
        </section>

        {/* Step 2: 4 Bite-Sized Modules List */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
              {t({
                mr: "पायरी २ • प्रकरण मॉड्यूल्स (४ भाग)",
                semi: "Step 2 • Chapter Modules (4 Parts)",
                en: "Step 2 • Chapter Modules (4 Parts)",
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

        {/* Step 3: Challenge, Notes & Formula Blueprint */}
        <div className="space-y-2.5">
          <section id="challenge" className="scroll-mt-20 space-y-2">
            <ChapterGameArena deck={CH7_GAME_DECK} accent="orange" />
          </section>
          <Link
            href="/books/notes/geometry/mensuration/"
            className="flex items-center justify-between gap-2 rounded-xl border border-orange-200 bg-white px-3.5 py-2.5 text-xs font-extrabold text-orange-900 shadow-2xs hover:bg-orange-50 transition"
          >
            <span className="inline-flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-orange-700 shrink-0" />
              {t({
                mr: "प्रकरण ७ परीक्षा नोट्स (घनाकृती, शंकूछेद व पाकळी)",
                semi: "Ch. 7 Board Exam Notes (Solids, Frustum & Sectors)",
                en: "Ch. 7 Board Exam Notes (All Formulas & Traps)",
              })}
            </span>
            <span className="text-orange-700">→</span>
          </Link>
        </div>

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
