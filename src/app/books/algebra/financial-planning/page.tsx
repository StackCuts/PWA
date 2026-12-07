"use client";

import { useState, useSyncExternalStore } from "react";

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const getHashSnapshot = () => window.location.hash === "#formulas";
const getServerHashSnapshot = () => false;
import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { FpStoryIntro } from "@/components/chapters/FpStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { ALGEBRA_CH4_MODULES } from "@/data/chapters/financial-planning";
import { ALG_CH4_GAME_DECK } from "@/data/chapters/financial-game";
import { useLanguage } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";

const ALG4_PROGRESS_MAP: Record<string, LiveModuleId> = {
  "gst-invoice": "alg4-m1",
  "trading-chain-itc": "alg4-m2",
  "shares-dividend": "alg4-m3",
  "brokerage-mf-ps4b": "alg4-m4",
};

export default function FinancialPlanningHubPage() {
  const { t } = useLanguage();
  const { completedModules, visitedModules, getChapterSummary } = useProgress();
  const isFormulasHash = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getServerHashSnapshot
  );
  const [cheatSheetOverride, setCheatSheetOverride] = useState<boolean | null>(null);
  const showCheatSheet = cheatSheetOverride ?? isFormulasHash;
  const sum = getChapterSummary("financial-planning");

  return (
    <AppShell
      backHref="/books/algebra/"
      title={t({
        mr: "४. अर्थनियोजन (Financial Planning)",
        semi: "4. Financial Planning (Algebra)",
        en: "4. Financial Planning",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Visual Financial Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "दृश्य अर्थनियोजन परिचय • १ मिनिट",
              semi: "Visual Finance Guide • 1 Min",
              en: "Visual Financial Planning • 1 Min",
            })}
          </h1>
          <FpStoryIntro />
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
                Pages 81–112
              </Badge>
            </div>
          </div>

          <div className="space-y-2.5">
            {ALGEBRA_CH4_MODULES.map((mod) => {
              const liveId = ALG4_PROGRESS_MAP[mod.id];
              const isDone = liveId ? Boolean(completedModules[liveId]) : false;
              const isVisited = liveId ? Boolean(visitedModules[liveId]) : false;
              return (
                <Card
                  key={mod.id}
                  className={
                    mod.isReady
                      ? isDone
                        ? "border-emerald-300 bg-emerald-50/40 shadow-xs"
                        : "border-cyan-200 bg-white shadow-xs"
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
                              ? "bg-cyan-100 text-cyan-800"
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
                          className="bg-cyan-700 hover:bg-cyan-800"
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
        <ChapterGameArena deck={ALG_CH4_GAME_DECK} accent="teal" />

        {/* One-Page Financial Planning Formula Sheet */}
        <section id="formulas" className="scroll-mt-20">
          <Card className="border-cyan-200/80 bg-cyan-50/40">
            <CardContent className="p-3.5">
              <button
                type="button"
                onClick={() => setCheatSheetOverride(!(cheatSheetOverride ?? isFormulasHash))}
                className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">
                      {t({
                        mr: "एक-पान अर्थनियोजन सूत्र तक्ता (Ch. 4 Reference)",
                        semi: "One-Page Financial Planning Formula Sheet",
                        en: "One-Page Financial Planning Formula Sheet",
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {t({
                        mr: "GST = CGST+SGST, उलट करपात्र, ITC वजावट, लाभांश व NAV",
                        semi: "CGST/SGST Split, Reverse Taxable, ITC Offset, RoR & NAV",
                        en: "GST Formulae, ITC Payable, Share Return (RoR) & Mutual Funds",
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
                <div className="mt-3 space-y-2 border-t border-cyan-200/60 pt-3 text-slate-950">
                  <div className="rounded-xl bg-white p-2.5 border border-cyan-100">
                    <p className="text-[10px] font-bold uppercase text-cyan-700 mb-1">
                      GST &amp; Tax Invoice
                    </p>
                    <MathFormula
                      latex="\begin{gathered} \text{CGST} = \text{SGST} = \frac{\text{GST}}{2} \\ \text{Total} = \text{Taxable} + \text{GST} \\ \frac{\text{Taxable}}{\text{Total}} = \frac{100}{100 + r} \end{gathered}"
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-cyan-100">
                    <p className="text-[10px] font-bold uppercase text-emerald-700 mb-1">
                      Trading Chain &amp; ITC
                    </p>
                    <MathFormula
                      latex="\begin{gathered} \text{Payable} = \text{Output Tax} - \text{ITC} \\ \text{CGST} = \text{SGST} = \frac{\text{Payable}}{2} \end{gathered}"
                      display
                    />
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-cyan-100">
                    <p className="text-[10px] font-bold uppercase text-indigo-700 mb-1">
                      Shares, Brokerage &amp; Mutual Funds
                    </p>
                    <MathFormula
                      latex="\begin{gathered} \text{Invested} = n \times \text{MV} \\ \text{Dividend} = \frac{D\%}{100}\times\text{FV} \\ \text{RoR} = \frac{\text{Dividend}}{\text{Invested}}\times 100 \\ \text{Units} = \frac{\text{Sum Invested}}{\text{NAV}} \end{gathered}"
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
