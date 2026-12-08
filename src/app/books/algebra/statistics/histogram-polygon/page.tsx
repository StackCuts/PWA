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
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { AlgebraCh6Pills } from "@/components/chapters/AlgebraCh6Pills";
import { StatsGraphStageLoader } from "@/components/three/algebra/StatsGraphStageLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  STATS_M3_CONCEPTS,
  STATS_M3_PROBLEMS,
  STATS_M3_QUIZ,
  type StatsM3Mode,
} from "@/data/chapters/statistics-m3";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set64" | "set65" | "examples";

export default function StatsHistogramPolygonPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<StatsM3Mode>("histogram_krink");

  const [krinkPct, setKrinkPct] = useState(100);
  const [barsOpacityPct, setBarsOpacityPct] = useState(50);
  const [polyStepCount, setPolyStepCount] = useState(7);
  const [datasetIdx, setDatasetIdx] = useState(0);
  const [focusVertex, setFocusVertex] = useState(4);
  const showKrink = krinkPct >= 10;

  const getDirectCount = (dIdx: number) => {
    const m = ((dIdx % 4) + 4) % 4;
    return m === 2 ? 9 : m === 3 ? 8 : 7;
  };

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set64");
  const [selectedProblemId, setSelectedProblemId] = useState("ps64-q1");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = STATS_M3_CONCEPTS[step];
  const currentQ = STATS_M3_QUIZ[quizIdx];

  const filteredProblems = STATS_M3_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = STATS_M3_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
    if (idx === 0) {
      setKrinkPct(100);
      setDatasetIdx(0);
    } else if (idx === 1) {
      setDatasetIdx(0);
      setBarsOpacityPct(50);
    } else if (idx === 2) {
      setDatasetIdx(0);
      setPolyStepCount(7);
    } else if (idx === 3) {
      setDatasetIdx(1);
      setFocusVertex(4);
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
    const first = STATS_M3_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      handleSelectProblem(first.id);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = STATS_M3_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      setDatasetIdx(found.presetIdx);
      if (found.presetMode === "polygon_direct") {
        setPolyStepCount(getDirectCount(found.presetIdx));
      }
      if (id === "ps65-q1" || id === "ex65-fig64") {
        setFocusVertex(4);
      }
      if (id === "ps65-q2") setKrinkPct(0);
      else setKrinkPct(100);
    }
  };

  const directTotalPts = getDirectCount(datasetIdx);
  const clampedPolyStep = Math.min(directTotalPts, Math.max(1, polyStepCount));
  const readerMaxIdx = datasetIdx % 2 === 1 ? 7 : 6;
  const clampedReaderIdx = Math.min(readerMaxIdx, Math.max(0, focusVertex));

  const liveSummary = (() => {
    if (mode === "histogram_krink") {
      const dsNames = [
        "Fig 6.1 NAV (7.5–17.5)",
        "PS 6.4 Q1 Heights (135–155)",
        "PS 6.4 Q2 Jowar (1.5–11.5)",
        "PS 6.4 Q3 Investments (10–35)",
        "PS 6.4 Q4 Study Time (60–160)",
      ];
      return `${dsNames[datasetIdx % 5]} • Krink (~) ${krinkPct}%`;
    }
    if (mode === "polygon_with_bars") {
      return `Bars Opacity ${barsOpacityPct}% + Midpoint Roofline (6.5,0)..(18.5,0)`;
    }
    if (mode === "polygon_direct") {
      const base = [
        "Fig 6.3 NAV Direct: (6.5,0)..(10.5,40)..(18.5,0)",
        "PS 6.5 Q2 Electricity: (-100,0)..(500,450)..(1100,0)",
        "PS 6.5 Q3 Result %: (25,0)..(65,65)..(105,0)",
        "Fig 6.5 Weights (p.156): (17.5,0)..(21.5,19)..(24.5,0)",
      ][((datasetIdx % 4) + 4) % 4];
      return clampedPolyStep < directTotalPts
        ? `Plotting ${clampedPolyStep}/${directTotalPts} pts • ${base}`
        : base;
    }
    return datasetIdx % 2 === 1
      ? `PS 6.5 Q1 (Fig 6.6): Point ${clampedReaderIdx + 1}/8 highlighted`
      : `Ex.1 (Fig 6.4): Point ${clampedReaderIdx + 1}/7 highlighted`;
  })();

  return (
    <AppShell
      backHref="/books/algebra/statistics/"
      title={t({
        mr: "M3: आयतालेख व बहुभुज (6.4–6.5)",
        semi: "M3: Histogram & Polygon (6.4–6.5)",
        en: "M3: Histogram & Polygon (6.4–6.5)",
      })}
    >
      <div className="space-y-4 p-4">
        <AlgebraCh6Pills current={3} />

        {/* Interactive 3D Histogram & Polygon Stage */}
        <StatsGraphStageLoader
          mode={mode}
          showKrink={showKrink}
          krinkPct={krinkPct}
          barsOpacityPct={barsOpacityPct}
          polyStepCount={clampedPolyStep}
          datasetIdx={datasetIdx}
          focusVertex={clampedReaderIdx}
        />

        {/* Control Bar */}
        <div className="rounded-2xl border border-teal-200/80 bg-white p-3 space-y-2.5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-teal-800">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {t({
                mr: "आलेख बोर्ड नियंत्रणे",
                semi: "Graph Board Controls",
                en: "Graph Board Controls",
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
                  id: "histogram_krink",
                  label: t({ mr: "आयतालेख ~", semi: "Histogram ~", en: "Histogram" }),
                },
                {
                  id: "polygon_with_bars",
                  label: t({ mr: "स्तंभ+बहुभुज", semi: "Poly+Bars", en: "Poly+Bars" }),
                },
                {
                  id: "polygon_direct",
                  label: t({ mr: "थेट बहुभुज", semi: "Direct (x,f)", en: "Direct (x,f)" }),
                },
                {
                  id: "polygon_reader",
                  label: t({ mr: "बहुभुज वाचन", semi: "Reader", en: "Reader" }),
                },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id);
                  if (m.id === "polygon_direct") {
                    setPolyStepCount(getDirectCount(datasetIdx));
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

          <div className="rounded-xl bg-slate-50 p-2.5 text-[11px] font-bold space-y-2.5">
            {mode === "histogram_krink" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="m3-krink-slider" className="shrink-0 text-slate-600">
                    {t({ mr: "अक्षसंकोच खूण (~):", semi: "Krink Fold (~):", en: "Krink Compression:" })}
                  </label>
                  <input
                    id="m3-krink-slider"
                    aria-label="Krink Mark Origin Compression Slider"
                    type="range"
                    min={0}
                    max={100}
                    step={25}
                    value={krinkPct}
                    onChange={(e) => setKrinkPct(Number(e.target.value))}
                    className="flex-1 accent-amber-600 cursor-pointer"
                  />
                  <span className="w-12 text-right tabular-nums text-amber-700">
                    {krinkPct}%
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { idx: 0, lbl: "p.152 NAV" },
                      { idx: 1, lbl: "6.4 Q1 Heights" },
                      { idx: 2, lbl: "6.4 Q2 Jowar (±0.5)" },
                      { idx: 3, lbl: "6.4 Q3 Invest" },
                      { idx: 4, lbl: "6.4 Q4 Study" },
                    ].map((d) => (
                      <button
                        key={d.idx}
                        type="button"
                        onClick={() => setDatasetIdx(d.idx)}
                        className={cn(
                          "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                          datasetIdx % 5 === d.idx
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
                    onClick={() => setKrinkPct((v) => (v >= 50 ? 0 : 100))}
                    className={cn(
                      "rounded-lg px-2.5 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      showKrink
                        ? "bg-amber-600 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    )}
                  >
                    {showKrink ? "Krink (~) ON ✓" : "Krink (~) OFF"}
                  </button>
                </div>
              </div>
            )}

            {mode === "polygon_with_bars" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="m3-bars-slider" className="shrink-0 text-slate-600">
                    {t({ mr: "स्तंभ पारदर्शकता:", semi: "Histogram Bars:", en: "Fade Bars:" })}
                  </label>
                  <input
                    id="m3-bars-slider"
                    aria-label="Histogram Bars Fade Slider"
                    type="range"
                    min={0}
                    max={100}
                    step={25}
                    value={barsOpacityPct}
                    onChange={(e) => setBarsOpacityPct(Number(e.target.value))}
                    className="flex-1 accent-teal-700 cursor-pointer"
                  />
                  <span className="w-12 text-right tabular-nums text-teal-800">
                    {barsOpacityPct}%
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setBarsOpacityPct(100)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        barsOpacityPct >= 75
                          ? "bg-teal-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      )}
                    >
                      Fig 6.2 Bars (100%)
                    </button>
                    <button
                      type="button"
                      onClick={() => setBarsOpacityPct(0)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        barsOpacityPct === 0
                          ? "bg-sky-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      )}
                    >
                      Polygon Only (0%)
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setKrinkPct((v) => (v >= 50 ? 0 : 100))}
                    className={cn(
                      "rounded-lg px-2.5 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      showKrink
                        ? "bg-amber-600 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    )}
                  >
                    Krink (~): {showKrink ? "ON" : "OFF"}
                  </button>
                </div>
              </div>
            )}

            {mode === "polygon_direct" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="m3-poly-step-slider" className="shrink-0 text-slate-600">
                    {t({ mr: "बिंदू जोडा:", semi: "Plot Points:", en: "Trace Polygon:" })}
                  </label>
                  <input
                    id="m3-poly-step-slider"
                    aria-label="Direct Frequency Polygon Point Step Slider"
                    type="range"
                    min={1}
                    max={directTotalPts}
                    step={1}
                    value={clampedPolyStep}
                    onChange={(e) => setPolyStepCount(Number(e.target.value))}
                    className="flex-1 accent-amber-500 cursor-pointer"
                  />
                  <span className="w-12 text-right tabular-nums text-amber-700">
                    {clampedPolyStep}/{directTotalPts}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { idx: 0, lbl: "Fig 6.3 NAV" },
                      { idx: 1, lbl: "PS 6.5 Q2 Bills" },
                      { idx: 2, lbl: "PS 6.5 Q3 Result %" },
                      { idx: 3, lbl: "Fig 6.5 Weights" },
                    ].map((d) => (
                      <button
                        key={d.idx}
                        type="button"
                        onClick={() => {
                          setDatasetIdx(d.idx);
                          setKrinkPct(d.idx === 1 ? 0 : 100);
                          setPolyStepCount(getDirectCount(d.idx));
                        }}
                        className={cn(
                          "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                          ((datasetIdx % 4) + 4) % 4 === d.idx
                            ? "bg-teal-700 text-white"
                            : "bg-white text-slate-600 border border-slate-200"
                        )}
                      >
                        {d.lbl}
                      </button>
                    ))}
                  </div>
                  {clampedPolyStep < directTotalPts && (
                    <button
                      type="button"
                      onClick={() => setPolyStepCount(directTotalPts)}
                      className="rounded-lg bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white cursor-pointer"
                    >
                      All {directTotalPts} Pts
                    </button>
                  )}
                </div>
              </div>
            )}

            {mode === "polygon_reader" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="m3-reader-slider" className="shrink-0 text-slate-600">
                    {t({ mr: "बिंदू वाचा:", semi: "Scan Vertex:", en: "Focus Vertex:" })}
                  </label>
                  <input
                    id="m3-reader-slider"
                    aria-label="Frequency Polygon Vertex Reader Slider"
                    type="range"
                    min={0}
                    max={readerMaxIdx}
                    step={1}
                    value={clampedReaderIdx}
                    onChange={(e) => setFocusVertex(Number(e.target.value))}
                    className="flex-1 accent-amber-600 cursor-pointer"
                  />
                  <span className="w-12 text-right tabular-nums text-amber-700">
                    Pt {clampedReaderIdx + 1}/{readerMaxIdx + 1}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { idx: 0, lbl: "Fig 6.4 Ex.1" },
                      { idx: 1, lbl: "PS 6.5 Q1 (Fig 6.6)" },
                    ].map((d) => (
                      <button
                        key={d.idx}
                        type="button"
                        onClick={() => {
                          setDatasetIdx(d.idx);
                          setFocusVertex(3);
                        }}
                        className={cn(
                          "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                          datasetIdx % 2 === d.idx
                            ? "bg-teal-700 text-white"
                            : "bg-white text-slate-600 border border-slate-200"
                        )}
                      >
                        {d.lbl}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    {(datasetIdx % 2 === 1 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5, 6]).map((vi) => (
                      <button
                        key={vi}
                        type="button"
                        onClick={() => setFocusVertex(vi)}
                        className={cn(
                          "rounded-md px-1.5 py-0.5 text-[10px] font-extrabold cursor-pointer",
                          clampedReaderIdx === vi
                            ? "bg-amber-600 text-white"
                            : "bg-white border border-slate-200 text-slate-600"
                        )}
                      >
                        Pt {vi + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg6-m3"
          href="/books/algebra/statistics/histogram-polygon/"
          title={{
            mr: "M3: आयतालेख व बहुभुज (6.4–6.5)",
            semi: "M3: Histogram & Polygon (6.4–6.5)",
            en: "M3: Histogram & Polygon (6.4–6.5)",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg6-m3:${activeProblem.id}`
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
                label: t({ mr: "6.4, 6.5 व उदा.", semi: "Sets 6.4–6.5", en: "Sets 6.4–6.5" }),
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
              {STATS_M3_CONCEPTS.map((c, i) => (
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
                  {i === 0 ? "Krink ~" : i === 1 ? "Poly+Bar" : i === 2 ? "Direct" : "Reader"}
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
                      pp. 152–157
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
          </div>
        )}

        {/* TAB 2: PRACTICE SETS 6.4, 6.5 & EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  {
                    id: "set64",
                    label: t({ mr: "सरावसंच 6.4 (4)", semi: "Set 6.4 (4)", en: "Set 6.4 (4)" }),
                  },
                  {
                    id: "set65",
                    label: t({ mr: "सरावसंच 6.5 (3)", semi: "Set 6.5 (3)", en: "Set 6.5 (3)" }),
                  },
                  {
                    id: "examples",
                    label: t({ mr: "सोडवलेली उदा. (3)", semi: "Examples (3)", en: "Examples (3)" }),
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
                  {t({ mr: "प्रश्न", semi: "Question", en: "Question" })} {quizIdx + 1} / {STATS_M3_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  {t({ mr: "प्रकरण ६ M3 चाचणी", semi: "Ch. 6 M3 Checkpoint", en: "Ch. 6 M3 Checkpoint" })}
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
                {quizIdx < STATS_M3_QUIZ.length - 1 ? (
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
                  <Link href="/books/algebra/statistics/pie-misc-6/">
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      {t({
                        mr: "M4: वृत्तालेख व संकीर्ण ६ →",
                        semi: "Next: M4 Pie & Misc-6 →",
                        en: "Next: M4 Pie & Misc-6 →",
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
