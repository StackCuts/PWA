"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Eye,
  HelpCircle,
  ListChecks,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { AlgebraCh6Pills } from "@/components/chapters/AlgebraCh6Pills";
import { StatsMeanStageLoader } from "@/components/three/algebra/StatsMeanStageLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  STATS_M1_CONCEPTS,
  STATS_M1_PROBLEMS,
  STATS_M1_QUIZ,
  type StatsM1Mode,
} from "@/data/chapters/statistics";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set61" | "examples";

export default function StatsGroupedMeanPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<StatsM1Mode>("direct");

  const [assumedIdx, setAssumedIdx] = useState(2);
  const [clubPct, setClubPct] = useState(100);
  const [datasetIdx, setDatasetIdx] = useState(0);
  const [testPivot, setTestPivot] = useState<number>(4.36);

  const directMean = datasetIdx === 1 ? 25.3 : 4.36;
  const directMin = datasetIdx === 1 ? 17 : 1;
  const directMax = datasetIdx === 1 ? 37 : 9;
  const clubbed = clubPct >= 75;

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set61");
  const [selectedProblemId, setSelectedProblemId] = useState("ps61-q1");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = STATS_M1_CONCEPTS[step];
  const currentQ = STATS_M1_QUIZ[quizIdx];

  const filteredProblems = STATS_M1_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = STATS_M1_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
    if (idx === 0) {
      setDatasetIdx(0);
      setTestPivot(4.36);
    } else if (idx === 1) {
      setDatasetIdx(0);
      setAssumedIdx(2);
    } else if (idx === 2) {
      setDatasetIdx(0);
      setAssumedIdx(2);
    } else if (idx === 3) {
      setClubPct(100);
    }
  };

  const handleSelectTab = (nextTab: DrawerTab) => {
    setTab(nextTab);
    if (nextTab === "sets" && activeProblem) {
      handleSelectProblem(activeProblem.id);
    }
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = STATS_M1_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      handleSelectProblem(first.id);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = STATS_M1_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      const nextDs = found.presetDataset;
      setDatasetIdx(nextDs);
      if (found.presetMode === "direct") {
        setTestPivot(nextDs === 1 ? 25.3 : 4.36);
      }
      if (id === "ex61-flood-club") setClubPct(100);
      if (found.presetMode === "assumed" || found.presetMode === "step") {
        setAssumedIdx(found.id === "ex61-insurance" ? 3 : 2);
      }
    }
  };

  const assumedMarks =
    datasetIdx === 2
      ? [1250, 1750, 2250, 2750]
      : datasetIdx === 1
        ? [220, 260, 300, 340, 380]
        : [350, 450, 550, 650, 750];
  const stepMarks =
    datasetIdx === 2
      ? [1000, 1400, 1800, 2200, 2600, 3000]
      : datasetIdx === 1
        ? [1500, 2500, 3500, 4500]
        : [250, 750, 1250, 1750, 2250];
  const activeFlagMarks = mode === "step" ? stepMarks : assumedMarks;
  const clampedFlagIdx = Math.min(activeFlagMarks.length - 1, Math.max(0, assumedIdx));

  const liveSummary = (() => {
    if (mode === "direct") {
      const diff = testPivot - directMean;
      const bal = Math.abs(diff) <= (directMax - directMin) * 0.015;
      if (!bal) {
        return `Fulcrum ${testPivot.toFixed(1)} vs True X̄=${directMean} (${diff < 0 ? "Right Heavy ↘" : "↙ Left Heavy"})`;
      }
      return datasetIdx === 1
        ? "Ex (p.130): 1265 / 50 = 25.3 hrs balanced on fulcrum"
        : "PS 6.1 Q1: 218 / 50 = 4.36 hrs balanced on fulcrum";
    }
    if (mode === "assumed") {
      const A = assumedMarks[clampedFlagIdx];
      return datasetIdx === 2
        ? `Vendors Flag A = ${A} ⇒ X̄ stays ₹2150!`
        : datasetIdx === 1
          ? `Wages Flag A = ${A} ⇒ X̄ stays ₹306.40!`
          : `Toll Flag A = ${A} ⇒ X̄ stays ₹521.43!`;
    }
    if (mode === "step") {
      const g = datasetIdx === 2 ? 400 : datasetIdx === 1 ? 1000 : 500;
      const A = stepMarks[clampedFlagIdx];
      return `Flag A = ${A}, GCD g = ${g} ⇒ tiny integer uᵢ steps!`;
    }
    return clubbed
      ? "Clubbed (100%): 0–1000(6) & 2000–3000(2) ⇒ X̄ = ₹1390"
      : `Raw Merge (${clubPct}%): Outer f = 2, 4 & 1, 1 need clubbing`;
  })();

  return (
    <AppShell
      backHref="/books/algebra/statistics/"
      title={t({
        mr: "M1: वर्गीकृत मध्य (PS 6.1)",
        semi: "M1: Grouped Mean (6.1)",
        en: "M1: Grouped Mean (PS 6.1)",
      })}
    >
      <div className="space-y-4 p-4">
        <AlgebraCh6Pills current={1} />

        {/* Interactive 3D Mean Seesaw Stage */}
        <StatsMeanStageLoader
          mode={mode}
          assumedIdx={clampedFlagIdx}
          clubbed={clubbed}
          clubPct={clubPct}
          datasetIdx={datasetIdx}
          testPivot={testPivot}
        />

        {/* Compact Control Bar */}
        <div className="rounded-2xl border border-teal-200/80 bg-white p-3 space-y-2.5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-teal-800">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {t({
                mr: "मध्य प्रयोगशाळा नियंत्रण",
                semi: "Mean Seesaw Controls",
                en: "Mean Balance Controls",
              })}
            </span>
            <Badge
              variant="outline"
              className="text-[10px] font-mono border-teal-200 bg-teal-50 text-teal-800 whitespace-normal text-left leading-snug"
            >
              {liveSummary}
            </Badge>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "direct",
                  label: t({ mr: "सरळ", semi: "Direct", en: "Direct" }),
                },
                {
                  id: "assumed",
                  label: t({ mr: "गृहीत A", semi: "Assumed A", en: "Assumed A" }),
                },
                {
                  id: "step",
                  label: t({ mr: "विचलन g", semi: "Step Dev g", en: "Step Dev" }),
                },
                {
                  id: "clubbing",
                  label: t({ mr: "एकत्रीकरण", semi: "Clubbing", en: "Clubbing" }),
                },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id);
                  if (m.id === "direct") {
                    const nextDs = datasetIdx > 1 ? 0 : datasetIdx;
                    setDatasetIdx(nextDs);
                    setTestPivot(nextDs === 1 ? 25.3 : 4.36);
                  } else if (m.id === "assumed") {
                    setAssumedIdx(2);
                  } else if (m.id === "step") {
                    setAssumedIdx(datasetIdx === 2 ? 3 : 2);
                  }
                }}
                className={cn(
                  "rounded-xl py-1.5 px-1 text-[11px] font-bold transition cursor-pointer",
                  mode === m.id
                    ? "bg-teal-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Sub-controls with Interactive Range Sliders */}
          <div className="rounded-xl bg-slate-50 p-2.5 text-[11px] font-bold space-y-2.5">
            {mode === "direct" && (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { idx: 0, lbl: "PS 6.1 Q1: Study Time (4.36)", mean: 4.36 },
                      { idx: 1, lbl: "p.130 Work Hrs (25.3)", mean: 25.3 },
                    ].map((d) => (
                      <button
                        key={d.idx}
                        type="button"
                        onClick={() => {
                          setDatasetIdx(d.idx);
                          setTestPivot(d.mean);
                        }}
                        className={cn(
                          "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                          datasetIdx === d.idx
                            ? "bg-teal-700 text-white"
                            : "bg-white text-slate-600 border border-slate-200"
                        )}
                      >
                        {d.lbl}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setTestPivot(directMean)}
                    className="rounded-lg bg-emerald-600 px-2 py-1 text-[10px] font-extrabold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    ⚖️ Snap X̄ = {directMean}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="m1-fulcrum-slider" className="shrink-0 text-slate-600">
                    {t({ mr: "टेकू / मध्य सरकवा:", semi: "Test Fulcrum:", en: "Slide Fulcrum:" })}
                  </label>
                  <input
                    id="m1-fulcrum-slider"
                    aria-label="Test Fulcrum Position Slider"
                    type="range"
                    min={directMin}
                    max={directMax}
                    step={0.1}
                    value={Math.min(directMax, Math.max(directMin, testPivot))}
                    onChange={(e) => setTestPivot(Number(e.target.value))}
                    className="flex-1 accent-teal-700 cursor-pointer"
                  />
                  <span className="w-14 text-right tabular-nums text-teal-800">
                    {testPivot.toFixed(1)}
                  </span>
                </div>
              </div>
            )}

            {(mode === "assumed" || mode === "step") && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="m1-flag-slider" className="shrink-0 text-slate-600">
                    {t({ mr: "गृहीतमध्य ध्वज A:", semi: "Move Flag A:", en: "Slide Flag A:" })}
                  </label>
                  <input
                    id="m1-flag-slider"
                    aria-label="Assumed Mean Flag A Slider"
                    type="range"
                    min={0}
                    max={activeFlagMarks.length - 1}
                    step={1}
                    value={clampedFlagIdx}
                    onChange={(e) => setAssumedIdx(Number(e.target.value))}
                    className="flex-1 accent-amber-600 cursor-pointer"
                  />
                  <span className="w-16 text-right tabular-nums text-amber-700">
                    A = {activeFlagMarks[clampedFlagIdx]}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {activeFlagMarks.map((val, idx) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAssumedIdx(idx)}
                        className={cn(
                          "rounded-md px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                          clampedFlagIdx === idx
                            ? "bg-amber-600 text-white"
                            : "bg-white border border-slate-200 text-slate-600"
                        )}
                      >
                        Bin {idx + 1}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      {
                        idx: 0,
                        lbl: mode === "assumed" ? "6.1 Q2 Toll" : "6.1 Q5 Drought (g=500)",
                      },
                      {
                        idx: 1,
                        lbl: mode === "assumed" ? "p.134 Wages" : "6.1 Q6 Wages (g=1000)",
                      },
                      {
                        idx: 2,
                        lbl: mode === "assumed" ? "p.133 Vendors" : "p.135 Insurance (g=400)",
                      },
                    ].map((d) => (
                      <button
                        key={d.idx}
                        type="button"
                        onClick={() => {
                          setDatasetIdx(d.idx);
                          const nextMax =
                            mode === "step"
                              ? d.idx === 2
                                ? 5
                                : d.idx === 1
                                  ? 3
                                  : 4
                              : d.idx === 2
                                ? 3
                                : 4;
                          if (assumedIdx > nextMax) setAssumedIdx(Math.min(2, nextMax));
                        }}
                        className={cn(
                          "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                          datasetIdx === d.idx
                            ? "bg-teal-700 text-white"
                            : "bg-white text-slate-600 border border-slate-200"
                        )}
                      >
                        {d.lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {mode === "clubbing" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="m1-club-slider" className="shrink-0 text-slate-600">
                    {t({
                      mr: "वर्ग एकत्रीकरण (पान १३७):",
                      semi: "Club Outer Bins:",
                      en: "Merge Sparse Bins:",
                    })}
                  </label>
                  <input
                    id="m1-club-slider"
                    aria-label="Low Frequency Class Clubbing Slider"
                    type="range"
                    min={0}
                    max={100}
                    step={25}
                    value={clubPct}
                    onChange={(e) => setClubPct(Number(e.target.value))}
                    className="flex-1 accent-emerald-600 cursor-pointer"
                  />
                  <span className="w-12 text-right tabular-nums text-emerald-700">
                    {clubPct}%
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-500">
                    {t({
                      mr: "(0–500 + 500–1000) व (2000–2500 + 2500–3000)",
                      semi: "(0–0.5k + 0.5–1k) & (2–2.5k + 2.5–3k)",
                      en: "Combine outer sparse intervals smoothly",
                    })}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setClubPct(0)}
                      className={cn(
                        "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                        !clubbed
                          ? "bg-rose-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      )}
                    >
                      Raw (6 Bins)
                    </button>
                    <button
                      type="button"
                      onClick={() => setClubPct(100)}
                      className={cn(
                        "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                        clubbed
                          ? "bg-emerald-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      )}
                    >
                      Clubbed (4 Bins) ✓
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg6-m1"
          href="/books/algebra/statistics/grouped-mean/"
          title={{
            mr: "M1: वर्गीकृत मध्य (PS 6.1)",
            semi: "M1: Grouped Mean (6.1)",
            en: "M1: Grouped Mean & PS 6.1",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg6-m1:${activeProblem.id}`
              : null
          }
          quizAttempt={
            selectedOption !== null && currentQ
              ? {
                  id: currentQ.id,
                  correct: selectedOption === currentQ.correctIndex,
                }
              : null
          }
        />

        {/* 3 Drawer Tabs */}
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
          {(
            [
              {
                id: "concepts",
                icon: BookOpen,
                label: t({ mr: "संकल्पना (४)", semi: "Concepts (4)", en: "Concepts (4)" }),
              },
              {
                id: "sets",
                icon: ListChecks,
                label: t({ mr: "उदा. व PS 6.1", semi: "Solved & 6.1", en: "Solved & 6.1" }),
              },
              {
                id: "quiz",
                icon: HelpCircle,
                label: t({ mr: "चाचणी (५)", semi: "Quiz (5)", en: "Quiz (5)" }),
              },
            ] as const
          ).map((tItem) => {
            const Icon = tItem.icon;
            return (
              <button
                key={tItem.id}
                type="button"
                onClick={() => handleSelectTab(tItem.id)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition cursor-pointer",
                  tab === tItem.id
                    ? "bg-white text-teal-700 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {tItem.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: CONCEPTS */}
        {tab === "concepts" && (
          <div className="space-y-3">
            <div className="grid grid-cols-4 gap-1.5">
              {STATS_M1_CONCEPTS.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectConcept(i)}
                  className={cn(
                    "rounded-xl py-2 text-xs font-extrabold transition cursor-pointer",
                    step === i
                      ? "bg-teal-700 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {i === 0 ? "Direct" : i === 1 ? "Assumed A" : i === 2 ? "Step g" : "Clubbing"}
                </button>
              ))}
            </div>

            {currentConcept && (
              <Card className="border-teal-200/80 bg-white">
                <CardContent className="space-y-3 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-extrabold text-slate-900">
                      {t(currentConcept.title)}
                    </h2>
                    <Badge variant="outline" className="text-[10px]">
                      pp. 129–137
                    </Badge>
                  </div>
                  <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 text-slate-950">
                    <MathFormula latex={currentConcept.formula} display />
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700">
                    {t(currentConcept.explanation)}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Galton Pioneer Box (p. 129) */}
            <Card className="border-amber-200/80 bg-amber-50/50">
              <CardContent className="p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-amber-900">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span className="text-xs font-extrabold">
                    {t({
                      mr: "सर फ्रान्सिस गाल्टन (1822–1911) — पान १२९",
                      semi: "Francis Galton (1822–1911) — Fingerprint Statistics (p. 129)",
                      en: "Francis Galton (1822–1911) — Textbook Bio (p. 129)",
                    })}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-amber-950/90">
                  {t({
                    mr: "मोठ्या प्रश्नावल्यांद्वारे माहिती गोळा करून गाल्टन यांनी सांख्यिकीच्या साहाय्याने दाखवून दिले की दोन भिन्न व्यक्तींचे बोटांचे ठसे एकसारखे असण्याची शक्यता जवळपास शून्य असते!",
                    semi: "Galton collected questionnaires & classified thousands of fingerprints, using statistics to prove the probability of two different people having identical fingerprints is nearly zero — accepted in courts worldwide.",
                    en: "Using large-scale surveys and statistics, Galton showed two different people virtually never share identical fingerprints, founding forensic fingerprint identification.",
                  })}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 2: SOLVED EXAMPLES & PS 6.1 */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  {
                    id: "set61",
                    label: t({ mr: "सरावसंच 6.1 (Q1–Q6)", semi: "Practice Set 6.1 (6)", en: "Practice Set 6.1 (6)" }),
                  },
                  {
                    id: "examples",
                    label: t({ mr: "सोडवलेली उदा. (7)", semi: "Solved Examples (7)", en: "Solved Examples (7)" }),
                  },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "rounded-xl py-1.5 px-2 text-xs font-bold transition cursor-pointer",
                    category === cat.id
                      ? "bg-teal-700 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {filteredProblems.map((prob) => (
                <button
                  key={prob.id}
                  type="button"
                  onClick={() => handleSelectProblem(prob.id)}
                  className={cn(
                    "rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer",
                    activeProblem.id === prob.id
                      ? "bg-teal-700 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {prob.code}
                </button>
              ))}
            </div>

            <Card className="border-teal-200/80 bg-white">
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-teal-700">
                    {activeProblem.code}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    {t({
                      mr: `${activeProblem.marks} गुण • बोर्ड पॅटर्न`,
                      semi: `${activeProblem.marks} Marks • SSC Format`,
                      en: `${activeProblem.marks} Marks • SSC Format`,
                    })}
                  </Badge>
                </div>
                <p className="text-xs font-semibold leading-relaxed text-slate-800">
                  {t(activeProblem.prompt)}
                </p>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-950">
                  <MathFormula latex={activeProblem.statementLatex} display />
                </div>

                {/* Responsive Frequency Table */}
                {activeProblem.tableData && (
                  <div className="overflow-x-auto rounded-xl border border-teal-200/70">
                    <table className="w-full text-[11px] text-left border-collapse tabular-nums">
                      <thead className="bg-teal-900 text-white">
                        <tr>
                          {activeProblem.tableData.headers.map((h) => (
                            <th key={h} className="px-2 py-1.5 font-bold whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {activeProblem.tableData.rows.map((r, rIdx) => (
                          <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-teal-50/35" : ""}>
                            {r.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={cn(
                                  "px-2 py-1 whitespace-nowrap",
                                  cIdx === 0 ? "font-bold text-slate-800" : "text-slate-700"
                                )}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-teal-50 font-extrabold text-teal-950 border-t border-teal-200">
                        <tr>
                          {activeProblem.tableData.totals.map((tot, tIdx) => (
                            <td key={tIdx} className="px-2 py-1.5 whitespace-nowrap">
                              {tot}
                            </td>
                          ))}
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                )}

                <div className="space-y-2">
                  {activeProblem.steps.slice(0, revealedCount).map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-teal-100 bg-teal-50/40 p-2.5 space-y-1.5"
                    >
                      <p className="text-xs font-semibold text-slate-700">
                        {t(st.hint)}
                      </p>
                      <div className="text-slate-950">
                        <MathFormula latex={st.latex} display />
                      </div>
                    </div>
                  ))}
                </div>

                {revealedCount >= activeProblem.steps.length && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-center text-slate-950">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-700 mb-1">
                      {t({ mr: "अंतिम उत्तर", semi: "Final Answer", en: "Final Answer" })}
                    </p>
                    <MathFormula latex={activeProblem.answerLatex} display />
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setRevealedCount(1)}
                    disabled={revealedCount <= 1}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t({ mr: "पुन्हा", semi: "Reset", en: "Reset" })}
                  </Button>
                  {revealedCount < activeProblem.steps.length ? (
                    <Button
                      size="sm"
                      className="bg-teal-700 hover:bg-teal-800"
                      onClick={() => setRevealedCount((c) => c + 1)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {t({ mr: "पुढची पायरी", semi: "Reveal Step", en: "Reveal Step" })} ({revealedCount}/{activeProblem.steps.length})
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-emerald-600 hover:bg-emerald-700"
                      onClick={() => {
                        const idx = filteredProblems.findIndex(
                          (p) => p.id === activeProblem.id
                        );
                        if (idx >= 0 && idx < filteredProblems.length - 1) {
                          handleSelectProblem(filteredProblems[idx + 1].id);
                        } else {
                          setTab("quiz");
                        }
                      }}
                    >
                      {t({ mr: "पुढचा प्रश्न →", semi: "Next Problem →", en: "Next Problem →" })}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 3: QUIZ */}
        {tab === "quiz" && currentQ && (
          <Card className="border-teal-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-teal-700">
                  {t({ mr: "प्रश्न", semi: "Question", en: "Question" })} {quizIdx + 1} / {STATS_M1_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  {t({ mr: "प्रकरण ६ M1 चाचणी", semi: "Ch. 6 M1 Checkpoint", en: "Ch. 6 M1 Checkpoint" })}
                </Badge>
              </div>
              <p className="text-sm font-bold text-slate-900">
                {t(currentQ.question)}
              </p>

              <div className="space-y-2">
                {currentQ.options.map((opt, idx) => {
                  const chosen = selectedOption !== null;
                  const isCorrect = idx === currentQ.correctIndex;
                  const isSelected = idx === selectedOption;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={chosen}
                      onClick={() => setSelectedOption(idx)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs font-bold transition cursor-pointer",
                        !chosen &&
                          "border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50/40",
                        chosen &&
                          isCorrect &&
                          "border-emerald-400 bg-emerald-50 text-emerald-900",
                        chosen &&
                          isSelected &&
                          !isCorrect &&
                          "border-rose-400 bg-rose-50 text-rose-900",
                        chosen &&
                          !isSelected &&
                          !isCorrect &&
                          "border-slate-200 bg-slate-50 opacity-60"
                      )}
                    >
                      <span>{t(opt)}</span>
                      {chosen && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      )}
                      {chosen && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-3 text-xs leading-relaxed text-slate-700">
                  {t(currentQ.explanation)}
                </div>
              )}

              <div className="flex justify-between pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={quizIdx === 0}
                  onClick={() => {
                    setQuizIdx((q) => Math.max(0, q - 1));
                    setSelectedOption(null);
                  }}
                >
                  {t({ mr: "मागे", semi: "Prev", en: "Prev" })}
                </Button>
                {quizIdx < STATS_M1_QUIZ.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-teal-700 hover:bg-teal-800"
                    onClick={() => {
                      setQuizIdx((q) => q + 1);
                      setSelectedOption(null);
                    }}
                  >
                    {t({ mr: "पुढचा प्रश्न", semi: "Next Question", en: "Next Question" })}
                  </Button>
                ) : (
                  <Link href="/books/algebra/statistics/median-mode/">
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      {t({
                        mr: "M2: मध्यक व बहुलक (6.2–6.3) →",
                        semi: "Next: M2 Median & Mode →",
                        en: "Next: M2 Median & Mode →",
                      })}
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
