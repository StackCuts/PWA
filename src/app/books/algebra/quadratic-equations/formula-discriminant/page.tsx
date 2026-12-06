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
import { AlgebraCh2Pills } from "@/components/chapters/AlgebraCh2Pills";
import { QuadFormulaStageLoader } from "@/components/three/algebra/QuadFormulaStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  ALG2_M3_CONCEPTS,
  ALG2_M3_PROBLEMS,
  ALG2_M3_QUIZ,
  type Alg2M3Mode,
} from "@/data/chapters/quadratic-m3";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set24" | "set25a" | "set25b";

export default function QuadraticFormulaDiscriminantPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<Alg2M3Mode>("formula-machine");

  // Always-open interactive 3D slider states for ALL 4 modes
  const [fmA, setFmA] = useState(1);   // 1..2
  const [fmB, setFmB] = useState(-2);  // -6..6
  const [fmC, setFmC] = useState(-3);  // -4..4
  const [lineK, setLineK] = useState(3); // -2..4 (p.42: y = 2x + 3)
  const [discC, setDiscC] = useState(1); // 0..7 (y = x² - 4x + c => Δ = 16 - 4c)
  const [alpha, setAlpha] = useState(3); // -5..5
  const [beta, setBeta] = useState(5);   // -5..5

  const [step, setStep] = useState(0);

  // Practice Sets 2.4 & 2.5 state
  const [category, setCategory] = useState<FilterCat>("set24");
  const [selectedProblemId, setSelectedProblemId] = useState("ps24-q1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = ALG2_M3_CONCEPTS[step];
  const currentQ = ALG2_M3_QUIZ[quizIdx];

  const filteredProblems = ALG2_M3_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = ALG2_M3_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = ALG2_M3_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = ALG2_M3_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  const fmDelta = fmB * fmB - 4 * fmA * fmC;
  const discDelta = 16 - 4 * discC;
  const rootSum = alpha + beta;
  const rootProd = alpha * beta;

  return (
    <AppShell
      hideBottomNav
      backHref="/books/algebra/quadratic-equations/"
      title={t({
        mr: "३. वर्गसूत्र (2.4), विवेचक Δ व α,β (2.5)",
        semi: "Module 3: Formula, Δ & Vieta (2.4–2.5)",
        en: "Module 3: Quadratic Formula & Discriminant",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <AlgebraCh2Pills current={3} />

        {/* Interactive 3D Formula & Discriminant Lab */}
        <QuadFormulaStageLoader
          mode={mode}
          fmA={fmA}
          fmB={fmB}
          fmC={fmC}
          lineK={lineK}
          discC={discC}
          alpha={alpha}
          beta={beta}
        />

        {/* Mode Switcher + Always-Visible Interactive 3D Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "formula-machine",
                  label: t({ mr: "वर्गसूत्र (−b±√Δ)/2a", semi: "Formula Steps", en: "Formula Steps" }),
                },
                {
                  id: "parabola-line",
                  label: t({ mr: "पान ४२ छेदन आलेख", semi: "p.42 y=x² & Line", en: "p.42 y=x² & Line" }),
                },
                {
                  id: "discriminant-wave",
                  label: t({ mr: "विवेचक Δ तपासा", semi: "Discriminant Δ", en: "Discriminant Δ" }),
                },
                {
                  id: "vieta-frame",
                  label: t({ mr: "α+β व समीकरण तयार", semi: "Vieta & Framing", en: "Vieta & Framing" }),
                },
              ] as { id: Alg2M3Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold cursor-pointer truncate",
                  mode === m.id
                    ? "bg-indigo-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Live Contextual Slider Lab for ALL 4 Modes */}
          <div className="space-y-2 rounded-xl border border-indigo-100 bg-indigo-50/45 p-2.5 text-[11px] font-bold text-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-extrabold text-indigo-800 border border-indigo-100">
                <SlidersHorizontal className="h-3 w-3 shrink-0 text-indigo-600" />
                {mode === "parabola-line"
                  ? `y = x² vs y = 2x${lineK >= 0 ? `+${lineK}` : lineK} (${
                      1 + lineK > 0
                        ? "2 Cuts ✓"
                        : 1 + lineK === 0
                          ? "Tangent (1,1) ✓"
                          : "Misses ✗"
                    })`
                  : mode === "discriminant-wave"
                    ? `c=${discC} ⇒ Δ=${discDelta} (${
                        discDelta > 0
                          ? "Real & Unequal ✓"
                          : discDelta === 0
                            ? "Real & Equal ✓"
                            : "Not Real ✗"
                      })`
                    : mode === "vieta-frame"
                      ? `α=${alpha}, β=${beta} ⇒ Sum=${rootSum}, Prod=${rootProd}`
                      : `Axis -b/2a = ${(-fmB / (2 * fmA)).toFixed(1)}, Δ = ${fmDelta}`}
              </span>

              {mode === "formula-machine" && (
                <div className="flex items-center gap-1">
                  {[
                    { label: "Δ>0 ✓", a: 1, b: -2, c: -3 },
                    { label: "Δ=0", a: 1, b: -4, c: 4 },
                    { label: "Δ<0 ✗", a: 1, b: 1, c: 3 },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setFmA(p.a);
                        setFmB(p.b);
                        setFmC(p.c);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        fmA === p.a && fmB === p.b && fmC === p.c
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "parabola-line" && (
                <div className="flex items-center gap-1">
                  {[
                    { k: -2, label: "k=-2 ✗" },
                    { k: -1, label: "k=-1 Tan" },
                    { k: 3, label: "k=3 (p.42✓)" },
                  ].map((p) => (
                    <button
                      key={p.k}
                      type="button"
                      onClick={() => setLineK(p.k)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        lineK === p.k
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "discriminant-wave" && (
                <div className="flex items-center gap-1">
                  {[
                    { c: 1, label: "c=1 (Δ>0)" },
                    { c: 4, label: "c=4 (Δ=0)" },
                    { c: 6, label: "c=6 (Δ<0)" },
                  ].map((p) => (
                    <button
                      key={p.c}
                      type="button"
                      onClick={() => setDiscC(p.c)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        discC === p.c
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "vieta-frame" && (
                <div className="flex items-center gap-1">
                  {[
                    { a: 3, b: 5, label: "(3, 5)" },
                    { a: 0, b: 4, label: "(0, 4)" },
                    { a: -2, b: 5, label: "(-2, 5)" },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setAlpha(p.a);
                        setBeta(p.b);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        alpha === p.a && beta === p.b
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {mode === "formula-machine" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="flex flex-col gap-1">
                  <span>
                    {t({
                      mr: `सहगुणक b = ${fmB} (मध्य अक्ष -b/2a बदलतो!)`,
                      semi: `Coeff b = ${fmB} (Shifts symmetry axis -b/2a!)`,
                      en: `Coeff b = ${fmB} (Moves symmetry axis -b/2a)`,
                    })}
                  </span>
                  <input
                    type="range"
                    min={-6}
                    max={6}
                    step={1}
                    value={fmB}
                    onChange={(e) => setFmB(Number(e.target.value))}
                    aria-label="Formula coefficient b slider"
                    className="h-2 w-full accent-indigo-600 cursor-pointer"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span>
                    {t({
                      mr: `अचर पद c = ${fmC} (विवेचक Δ व अंतर ±√Δ/2a बदलते)`,
                      semi: `Const c = ${fmC} (Changes Δ & root spread ±√Δ/2a)`,
                      en: `Const c = ${fmC} (Adjusts Δ and root spread)`,
                    })}
                  </span>
                  <input
                    type="range"
                    min={-4}
                    max={4}
                    step={1}
                    value={fmC}
                    onChange={(e) => setFmC(Number(e.target.value))}
                    aria-label="Formula constant c slider"
                    className="h-2 w-full accent-indigo-600 cursor-pointer"
                  />
                </label>
              </div>
            )}

            {mode === "parabola-line" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `रेषा y = 2x + (${lineK}) चा छेद k बदला (पान ४२ साठी k = 3 पहा):`,
                    semi: `Slide Line y = 2x + (${lineK}) (Exact p.42 intersection at k = 3):`,
                    en: `Slide y-intercept k = ${lineK} on y = 2x + k vs y = x²:`,
                  })}
                </span>
                <input
                  type="range"
                  min={-2}
                  max={4}
                  step={1}
                  value={lineK}
                  onChange={(e) => setLineK(Number(e.target.value))}
                  aria-label="Intersecting line y-intercept k slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}

            {mode === "discriminant-wave" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `अचर c = ${discC} बदला — Δ = 0 वर परवलय X-अक्षाला स्पर्श करतो, Δ < 0 वर तरंगतो:`,
                    semi: `Slide c = ${discC} in x² − 4x + c = 0 (Watch Δ cross 0 at c = 4!):`,
                    en: `Slide c = ${discC} to raise/lower parabola through Δ > 0, = 0, < 0:`,
                  })}
                </span>
                <input
                  type="range"
                  min={0}
                  max={7}
                  step={1}
                  value={discC}
                  onChange={(e) => setDiscC(Number(e.target.value))}
                  aria-label="Discriminant shift c slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}

            {mode === "vieta-frame" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="flex flex-col gap-1">
                  <span>
                    {t({
                      mr: `पहिले मूळ α = ${alpha} (X-अक्षावर सरकवा)`,
                      semi: `First Root α = ${alpha} (Pin on X-axis)`,
                      en: `Root α = ${alpha}`,
                    })}
                  </span>
                  <input
                    type="range"
                    min={-5}
                    max={5}
                    step={1}
                    value={alpha}
                    onChange={(e) => setAlpha(Number(e.target.value))}
                    aria-label="First root alpha slider"
                    className="h-2 w-full accent-indigo-600 cursor-pointer"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span>
                    {t({
                      mr: `दुसरे मूळ β = ${beta} (समीकरण आपोआप बदलेले पहा!)`,
                      semi: `Second Root β = ${beta} (Auto-frames equation!)`,
                      en: `Root β = ${beta}`,
                    })}
                  </span>
                  <input
                    type="range"
                    min={-5}
                    max={5}
                    step={1}
                    value={beta}
                    onChange={(e) => setBeta(Number(e.target.value))}
                    aria-label="Second root beta slider"
                    className="h-2 w-full accent-indigo-600 cursor-pointer"
                  />
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch2-m3-formula-vieta.mp3"
          fallbackDuration="1:12"
          ariaLabel="Play Algebra Chapter 2 Module 3 audio guide"
          title={t({
            mr: "ऑडिओ: वर्गसूत्र (2.4), विवेचक Δ व α+β, αβ (2.5)",
            semi: "Audio Guide: Quadratic Formula (2.4), Δ & Vieta (2.5)",
            en: "Audio Guide: Formula, Discriminant & Vieta Relations",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“(-b±√Δ)/2a सूत्र, पान ४२ आलेख, Δ ची तीन रूपे आणि x²−(α+β)x+αβ=0...”",
            semi: "“Quadratic formula, p.42 y=x² vs 2x+3 graph, Δ cases & Vieta...”",
            en: "“Deriving the formula, discriminant nature & root relations...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="alg2-m3"
          href="/books/algebra/quadratic-equations/formula-discriminant/"
          title={{
            mr: "बीजगणित Ch.2 M3: वर्गसूत्र व विवेचक",
            semi: "Algebra Ch.2 M3: Formula & Δ",
            en: "Algebra Ch.2 M3: Formula & Discriminant",
          }}
          solvedProblemId={
            tab === "sets" &&
            activeProblem &&
            revealedCount >= activeProblem.steps.length
              ? activeProblem.id
              : null
          }
          quizAttempt={
            selectedOption !== null
              ? {
                  id: currentQ.id,
                  correct: Boolean(currentQ.options[selectedOption]?.correct),
                }
              : null
          }
        />

        {/* 3-Tab Control Drawer */}
        <Card className="overflow-hidden border-slate-200/90 shadow-xs">
          <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-100/80 p-1 gap-1">
            {[
              {
                id: "concepts" as DrawerTab,
                icon: BookOpen,
                label: t({ mr: "सूत्रे (4)", semi: "Concepts", en: "Concepts" }),
              },
              {
                id: "sets" as DrawerTab,
                icon: ListChecks,
                label: t({
                  mr: "सराव 2.4 व 2.5",
                  semi: "Sets 2.4 & 2.5",
                  en: "Sets 2.4 & 2.5",
                }),
              },
              {
                id: "quiz" as DrawerTab,
                icon: HelpCircle,
                label: t({ mr: "बोर्ड प्रश्न", semi: "Board Quiz", en: "Board Quiz" }),
              },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition cursor-pointer",
                    active
                      ? "bg-white text-indigo-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <CardContent className="p-4">
            {/* TAB 1: CONCEPTS */}
            {tab === "concepts" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    {ALG2_M3_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectConcept(idx)}
                        className={cn(
                          "h-7 rounded-full px-2.5 text-xs font-bold transition cursor-pointer",
                          idx === step
                            ? "bg-indigo-700 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        )}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    Pages 39–50
                  </Badge>
                </div>

                <div>
                  <h2 className="font-display text-base font-extrabold text-slate-900">
                    {t(currentConcept.title)}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {t(currentConcept.body)}
                  </p>
                </div>

                <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                  {currentConcept.formulas.map((f, i) => (
                    <div key={i} className="text-xs sm:text-sm text-slate-950">
                      <MathFormula latex={f.latex} display />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={step === 0}
                    onClick={() => handleSelectConcept(Math.max(0, step - 1))}
                  >
                    {t({ mr: "मागे", semi: "Prev", en: "Prev" })}
                  </Button>
                  {step < ALG2_M3_CONCEPTS.length - 1 ? (
                    <Button
                      size="sm"
                      className="bg-indigo-700 hover:bg-indigo-800"
                      onClick={() => handleSelectConcept(step + 1)}
                    >
                      {t({
                        mr: "पुढची पायरी →",
                        semi: "Next Step →",
                        en: "Next Step →",
                      })}
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-indigo-700 hover:bg-indigo-800"
                      onClick={() => setTab("sets")}
                    >
                      {t({
                        mr: "सराव 2.4 व 2.5 सोडवा →",
                        semi: "Solve Sets 2.4 & 2.5 →",
                        en: "Solve Sets 2.4 & 2.5 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SETS 2.4 & 2.5 */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      {
                        id: "set24",
                        label: t({ mr: "2.4 (Q1–Q3)", semi: "2.4 (Q1–Q3)", en: "2.4 (Q1–Q3)" }),
                      },
                      {
                        id: "set25a",
                        label: t({ mr: "2.5 (Q1–Q4)", semi: "2.5 (Q1–Q4)", en: "2.5 (Q1–Q4)" }),
                      },
                      {
                        id: "set25b",
                        label: t({ mr: "2.5 (Q5–7★)", semi: "2.5 (Q5–7★)", en: "2.5 (Q5–7★)" }),
                      },
                    ] as { id: FilterCat; label: string }[]
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategory(cat.id)}
                      className={cn(
                        "rounded-xl py-2 px-1.5 text-[11px] font-bold transition cursor-pointer truncate",
                        category === cat.id
                          ? "bg-indigo-700 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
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
                          ? "bg-slate-900 text-white shadow-xs"
                          : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      )}
                    >
                      {prob.code}
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-indigo-700">
                      {activeProblem.code}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      {activeProblem.marks} Marks • Board Format
                    </Badge>
                  </div>
                  <p className="text-xs font-semibold leading-relaxed text-slate-800">
                    {t(activeProblem.prompt)}
                  </p>
                  <div className="pt-1 text-xs sm:text-sm text-slate-950">
                    <MathFormula latex={activeProblem.statementLatex} display />
                  </div>
                </div>

                <div className="space-y-2">
                  {activeProblem.steps
                    .slice(0, revealedCount)
                    .map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-2.5 space-y-1"
                      >
                        <p className="text-[11px] font-bold text-indigo-950">
                          {t(st.hint)}
                        </p>
                        <div className="text-xs text-slate-900">
                          <MathFormula latex={st.latex} display />
                        </div>
                      </div>
                    ))}
                </div>

                {revealedCount >= activeProblem.steps.length && (
                  <div className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-center">
                    <div className="text-[10px] font-extrabold uppercase tracking-wide text-teal-700 mb-1">
                      Final Answer
                    </div>
                    <div className="text-xs sm:text-sm text-teal-950">
                      <MathFormula latex={activeProblem.answerLatex} display />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setRevealedCount(1)}
                    disabled={revealedCount <= 1}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </Button>
                  <div className="flex gap-2">
                    {revealedCount < activeProblem.steps.length ? (
                      <Button
                        size="sm"
                        className="bg-indigo-700 hover:bg-indigo-800"
                        onClick={() =>
                          setRevealedCount((c) =>
                            Math.min(activeProblem.steps.length, c + 1)
                          )
                        }
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {t({
                          mr: "पुढची पायरी पहा",
                          semi: "Reveal Next Step",
                          en: "Reveal Next Step",
                        })}
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="bg-indigo-700 hover:bg-indigo-800"
                        onClick={() => setTab("quiz")}
                      >
                        {t({
                          mr: "बोर्ड प्रश्न सोडवा →",
                          semi: "Try Quiz →",
                          en: "Try Quiz →",
                        })}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: QUIZ */}
            {tab === "quiz" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-700">
                    Question {quizIdx + 1} / {ALG2_M3_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Sets 2.4–2.5 &amp; PS 2 MCQs
                  </Badge>
                </div>

                <p className="text-sm font-bold leading-snug text-slate-900">
                  {t(currentQ.question)}
                </p>

                <div className="grid grid-cols-1 gap-2">
                  {currentQ.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const showResult = selectedOption !== null;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={showResult}
                        onClick={() => setSelectedOption(idx)}
                        className={cn(
                          "flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition",
                          !showResult &&
                            "cursor-pointer border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40",
                          showResult && "cursor-default",
                          showResult &&
                            opt.correct &&
                            "border-emerald-500 bg-emerald-50 text-emerald-900",
                          showResult &&
                            isPicked &&
                            !opt.correct &&
                            "border-rose-400 bg-rose-50 text-rose-900",
                          showResult &&
                            !isPicked &&
                            !opt.correct &&
                            "border-slate-200 bg-slate-50 text-slate-400"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current/30 text-[10px]">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          {opt.latex ? (
                            <MathFormula latex={opt.latex} />
                          ) : (
                            <span>{opt.label}</span>
                          )}
                        </div>
                        {showResult && opt.correct && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        )}
                        {showResult && isPicked && !opt.correct && (
                          <XCircle className="h-4 w-4 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-3 space-y-1.5">
                    <p className="text-xs font-bold text-indigo-950">
                      {t(currentQ.explanation)}
                    </p>
                    {currentQ.explanationLatex && (
                      <div className="text-xs text-slate-900">
                        <MathFormula latex={currentQ.explanationLatex} display />
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedOption(null);
                      setQuizIdx(
                        (i) =>
                          (i - 1 + ALG2_M3_QUIZ.length) % ALG2_M3_QUIZ.length
                      );
                    }}
                  >
                    {t({ mr: "मागील", semi: "Prev", en: "Prev" })}
                  </Button>
                  <Button
                    size="sm"
                    className="bg-indigo-700 hover:bg-indigo-800"
                    onClick={() => {
                      setSelectedOption(null);
                      setQuizIdx((i) => (i + 1) % ALG2_M3_QUIZ.length);
                    }}
                  >
                    {quizIdx < ALG2_M3_QUIZ.length - 1
                      ? t({
                          mr: "पुढचा प्रश्न →",
                          semi: "Next Question →",
                          en: "Next Question →",
                        })
                      : t({
                          mr: "पुन्हा सुरू करा",
                          semi: "Restart Quiz",
                          en: "Restart Quiz",
                        })}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-2">
          <Link href="/books/algebra/quadratic-equations/factorisation-square/">
            <Button variant="outline" className="w-full text-xs">
              {t({ mr: "← मॉड्यूल २", semi: "← Module 2", en: "← Module 2" })}
            </Button>
          </Link>
          <Link href="/books/algebra/quadratic-equations/applications-ps2/">
            <Button className="w-full bg-indigo-700 hover:bg-indigo-800 text-xs">
              {t({ mr: "पुढे: मॉड्यूल ४ →", semi: "Next: Module 4 →", en: "Next: Module 4 →" })}
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
