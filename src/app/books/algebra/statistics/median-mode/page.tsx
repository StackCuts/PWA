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
import { StatsMedianModeStageLoader } from "@/components/three/algebra/StatsMedianModeStageLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  STATS_M2_CONCEPTS,
  STATS_M2_PROBLEMS,
  STATS_M2_QUIZ,
  type StatsM2Mode,
} from "@/data/chapters/statistics-m2";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set62" | "set63" | "examples";

export default function StatsMedianModePage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<StatsM2Mode>("hotel_skew");

  const [withLuxuryOutlier, setWithLuxuryOutlier] = useState(true);
  const [continuousMode, setContinuousMode] = useState(false);
  const [sampleIdx, setSampleIdx] = useState(0);

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set62");
  const [selectedProblemId, setSelectedProblemId] = useState("ps62-q1");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = STATS_M2_CONCEPTS[step];
  const currentQ = STATS_M2_QUIZ[quizIdx];

  const filteredProblems = STATS_M2_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = STATS_M2_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
    if (idx === 0) setWithLuxuryOutlier(true);
    else if (idx === 1) setContinuousMode(true);
    else if (idx === 2) setSampleIdx(0);
    else if (idx === 3) setSampleIdx(0);
  };

  const handleSelectTab = (nextTab: DrawerTab) => {
    setTab(nextTab);
    if (nextTab === "sets" && activeProblem) {
      handleSelectProblem(activeProblem.id);
    }
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = STATS_M2_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      handleSelectProblem(first.id);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = STATS_M2_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      setSampleIdx(found.presetSample);
      if (found.presetMode === "continuous_gap") {
        setContinuousMode(true);
      }
    }
  };

  const liveSummary = (() => {
    if (mode === "hotel_skew") {
      return withLuxuryOutlier
        ? "With ₹500 outlier: Mean = ₹113 vs Median = ₹75 ✓"
        : "No outlier: Mean = ₹70 & Median = ₹70 match!";
    }
    if (mode === "continuous_gap") {
      return continuousMode
        ? "Continuous (±0.5): Adjacent bars lock flush — Zero Gaps!"
        : "Inclusive Classes: Empty 1.0 gaps drop decimals like 10.4";
    }
    if (mode === "median_staircase") {
      return [
        "Practice Exam: N=100, N/2=50 in 40–60 ⇒ Median = 57.33",
        "Bus Distance: N=60, N/2=30 in 219.5–229.5 ⇒ 224.12 Km",
        "Museum Ages (<60): N=71, N/2=35.5 in 30–40 ⇒ 37.5 yrs",
      ][sampleIdx];
    }
    return [
      "Children Ages: f₀=58, f₁=70, f₂=42 ⇒ Mode = 10.6 yrs",
      "Milk Fat (6.3 Q1): f₀=70, f₁=80, f₂=60 ⇒ Mode = 4.33%",
      "Electricity (6.3 Q2): f₀=70, f₁=100, f₂=80 ⇒ Mode = 72 units",
    ][sampleIdx];
  })();

  return (
    <AppShell
      backHref="/books/algebra/statistics/"
      title={t({
        mr: "M2: मध्यक व बहुलक (6.2–6.3)",
        semi: "M2: Median & Mode (6.2–6.3)",
        en: "M2: Median & Mode (6.2–6.3)",
      })}
    >
      <div className="space-y-4 p-4">
        <AlgebraCh6Pills current={2} />

        {/* Interactive 3D Median & Mode Stage */}
        <StatsMedianModeStageLoader
          mode={mode}
          withLuxuryOutlier={withLuxuryOutlier}
          continuousMode={continuousMode}
          sampleIdx={sampleIdx}
        />

        {/* Control Bar */}
        <div className="rounded-2xl border border-teal-200/80 bg-white p-3 space-y-2.5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-teal-800">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {t({
                mr: "मध्यक व बहुलक प्रयोगशाळा",
                semi: "Median & Mode Controls",
                en: "Median & Mode Controls",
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
                  id: "hotel_skew",
                  label: t({ mr: "हॉटेल अपवाद", semi: "Hotel Skew", en: "Skew" }),
                },
                {
                  id: "continuous_gap",
                  label: t({ mr: "सलग ±0.5", semi: "Gap ±0.5", en: "Gap ±0.5" }),
                },
                {
                  id: "median_staircase",
                  label: t({ mr: "cf पायरी N/2", semi: "Median cf", en: "Median cf" }),
                },
                {
                  id: "mode_peak",
                  label: t({ mr: "बहुलक f₁", semi: "Mode Peak", en: "Mode f₁" }),
                },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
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

          <div className="rounded-xl bg-slate-50 p-2.5 text-[11px] font-bold space-y-2">
            {mode === "hotel_skew" && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-600">
                  {t({
                    mr: "₹500 चे महाग हॉटेल (p.139):",
                    semi: "VIP ₹500 Hotel (p.139):",
                    en: "₹500 Outlier Hotel:",
                  })}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setWithLuxuryOutlier(false)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                      !withLuxuryOutlier
                        ? "bg-emerald-600 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    )}
                  >
                    Without ₹500 (Aligned)
                  </button>
                  <button
                    type="button"
                    onClick={() => setWithLuxuryOutlier(true)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                      withLuxuryOutlier
                        ? "bg-rose-600 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    )}
                  >
                    Add ₹500 VIP!
                  </button>
                </div>
              </div>
            )}

            {mode === "continuous_gap" && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-600">
                  {t({
                    mr: "खंडित वर्ग अंतर (209 → 210):",
                    semi: "Class Continuity (±0.5):",
                    en: "Boundary Continuity:",
                  })}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setContinuousMode(false)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                      !continuousMode
                        ? "bg-amber-600 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    )}
                  >
                    Inclusive Gaps
                  </button>
                  <button
                    type="button"
                    onClick={() => setContinuousMode(true)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                      continuousMode
                        ? "bg-teal-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    )}
                  >
                    Continuous (±0.5) ✓
                  </button>
                </div>
              </div>
            )}

            {(mode === "median_staircase" || mode === "mode_peak") && (
              <div className="flex flex-wrap gap-1.5">
                {(mode === "median_staircase"
                  ? [
                      { idx: 0, lbl: "Exam Marks (57.33)" },
                      { idx: 1, lbl: "Bus Km (224.12)" },
                      { idx: 2, lbl: "Museum <60 (37.5)" },
                    ]
                  : [
                      { idx: 0, lbl: "Children (10.6)" },
                      { idx: 1, lbl: "PS 6.3 Q1 Fat (4.33%)" },
                      { idx: 2, lbl: "PS 6.3 Q2 Units (72)" },
                    ]
                ).map((d) => (
                  <button
                    key={d.idx}
                    type="button"
                    onClick={() => setSampleIdx(d.idx)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                      sampleIdx === d.idx
                        ? "bg-teal-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    )}
                  >
                    {d.lbl}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg6-m2"
          href="/books/algebra/statistics/median-mode/"
          title={{
            mr: "M2: मध्यक व बहुलक (6.2–6.3)",
            semi: "M2: Median & Mode (6.2–6.3)",
            en: "M2: Median & Mode (PS 6.2–6.3)",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg6-m2:${activeProblem.id}`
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
                label: t({ mr: "6.2, 6.3 व उदा.", semi: "Sets 6.2–6.3", en: "Sets 6.2–6.3" }),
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
              {STATS_M2_CONCEPTS.map((c, i) => (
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
                  {i === 0 ? "Median" : i === 1 ? "Gap ±0.5" : i === 2 ? "Mode" : "Tree"}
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
                      pp. 139–151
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

            {/* Data Presentation Tree + Florence Nightingale (pp. 150–151) */}
            <Card className="border-emerald-200/80 bg-emerald-50/40">
              <CardContent className="p-3.5 space-y-2.5">
                <div className="flex items-center gap-1.5 text-emerald-900">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span className="text-xs font-extrabold">
                    {t({
                      mr: "सांख्यिकीय माहितीचे सादरीकरण व फ्लॉरेन्स नाइटिंगेल (पान १५०–१५१)",
                      semi: "Data Presentation Tree & Florence Nightingale (1820–1910)",
                      en: "Data Presentation Hierarchy & Florence Nightingale (pp. 150–151)",
                    })}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-[10px] font-bold">
                  <div className="rounded-lg bg-white border border-emerald-200 p-2">
                    <p className="text-teal-800 uppercase">Tabulation</p>
                    <p className="text-slate-600 mt-0.5">Ungrouped, Grouped</p>
                  </div>
                  <div className="rounded-lg bg-white border border-emerald-200 p-2">
                    <p className="text-teal-800 uppercase">Pictorial</p>
                    <p className="text-slate-600 mt-0.5">Bar (Simple/Joint/Divided/%) &amp; Pie</p>
                  </div>
                  <div className="rounded-lg bg-white border border-emerald-200 p-2">
                    <p className="text-teal-800 uppercase">Graphical</p>
                    <p className="text-slate-600 mt-0.5">Line, Histogram &amp; Freq. Polygon</p>
                  </div>
                </div>

                <p className="text-[11px] leading-relaxed text-slate-700">
                  {t({
                    mr: "फ्लॉरेन्स नाइटिंगेल यांनी क्रिमियन युद्धात जखमी सैनिकांच्या आजारांची (कॉलरा, विषमज्वर) कारणे अस्वच्छता असल्याचे आलेख व वृत्तालेखांमधून सिद्ध करून नगरपालिकांना स्वच्छता व पिण्याचे शुद्ध पाणी देण्यास प्रवृत्त केले.",
                    semi: "Florence Nightingale recorded systematic patient data in the Crimean War and presented persuasive graphs & pie charts proving hygiene and clean water drastically cut death rates.",
                    en: "Nightingale's visual graphs & pie charts convinced municipalities that clean sanitation & water lower mortality.",
                  })}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 2: PRACTICE SETS 6.2, 6.3 & SOLVED EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  {
                    id: "set62",
                    label: t({ mr: "सरावसंच 6.2 (4)", semi: "Set 6.2 (4)", en: "Set 6.2 (4)" }),
                  },
                  {
                    id: "set63",
                    label: t({ mr: "सरावसंच 6.3 (4)", semi: "Set 6.3 (4)", en: "Set 6.3 (4)" }),
                  },
                  {
                    id: "examples",
                    label: t({ mr: "सोडवलेली उदा. (5)", semi: "Examples (5)", en: "Examples (5)" }),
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
                  {t({ mr: "प्रश्न", semi: "Question", en: "Question" })} {quizIdx + 1} / {STATS_M2_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  {t({ mr: "प्रकरण ६ M2 चाचणी", semi: "Ch. 6 M2 Checkpoint", en: "Ch. 6 M2 Checkpoint" })}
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
                {quizIdx < STATS_M2_QUIZ.length - 1 ? (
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
                  <Link href="/books/algebra/statistics/histogram-polygon/">
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      {t({
                        mr: "M3: आयतालेख व बहुभुज (6.4–6.5) →",
                        semi: "Next: M3 Histogram & Polygon →",
                        en: "Next: M3 Histogram & Polygon →",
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
