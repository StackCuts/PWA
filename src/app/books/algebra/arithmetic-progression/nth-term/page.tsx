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
import { AlgebraCh3Pills } from "@/components/chapters/AlgebraCh3Pills";
import { ApNthTermStageLoader } from "@/components/three/algebra/ApNthTermStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  ALG3_M2_CONCEPTS,
  ALG3_M2_PROBLEMS,
  ALG3_M2_QUIZ,
  type Alg3M2Mode,
} from "@/data/chapters/arithmetic-m2";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set32" | "examples";

export default function ApNthTermPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<Alg3M2Mode>("formula-blocks");

  // Always-visible slider states
  const [baseA, setBaseA] = useState(5);
  const [stepD, setStepD] = useState(3);
  const [targetN, setTargetN] = useState(5);
  const [jumpPreset, setJumpPreset] = useState(0);
  const [jumpN, setJumpN] = useState(10);
  const [divMode, setDivMode] = useState(1);
  const [divPct, setDivPct] = useState(100);
  const [bridgePct, setBridgePct] = useState(65);
  const [bridgePreset, setBridgePreset] = useState(0);
  const [step, setStep] = useState(0);

  // Set 3.2 + Examples
  const [category, setCategory] = useState<FilterCat>("set32");
  const [selectedProblemId, setSelectedProblemId] = useState("ps32-q1-all");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = ALG3_M2_CONCEPTS[step];
  const currentQ = ALG3_M2_QUIZ[quizIdx];

  const filteredProblems = ALG3_M2_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = ALG3_M2_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = ALG3_M2_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = ALG3_M2_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  return (
    <AppShell
      backHref="/books/algebra/arithmetic-progression/"
      title={t({
        mr: "मॉड्यूल २: अंकगणिती श्रेढीचे n वे पद (3.2)",
        semi: "Module 2: nth Term Formula tn (3.2)",
        en: "Module 2: nth Term & Set 3.2",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh3Pills current={2} />

        {/* Interactive 3D nth Term Stage */}
        <ApNthTermStageLoader
          mode={mode}
          baseA={baseA}
          stepD={stepD}
          targetN={targetN}
          jumpPreset={jumpPreset}
          jumpN={jumpN}
          divMode={divMode}
          divPct={divPct}
          bridgePct={bridgePct}
          bridgePreset={bridgePreset}
        />

        {/* Mode Switcher + Always-Visible Interactive Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "formula-blocks",
                  label: t({ mr: "a + (n−1)d ब्लॉक्स", semi: "a+(n−1)d Bricks", en: "Formula Bricks" }),
                },
                {
                  id: "jump-arcs",
                  label: t({ mr: "पडताळा व कबीर", semi: "Jumps & Kabir", en: "Jump & Check" }),
                },
                {
                  id: "divisibility-grid",
                  label: t({ mr: "विभाज्यता मोजणी", semi: "Divisibility Count", en: "Divisible Count" }),
                },
                {
                  id: "simultaneous-ap",
                  label: t({ mr: "t10, t18 सेतू (Ex.5)", semi: "2-Term Bridge", en: "2-Term Bridge" }),
                },
              ] as { id: Alg3M2Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
                  mode === m.id
                    ? "bg-sky-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 rounded-xl border border-sky-100 bg-sky-50/45 p-2.5 text-[11px] font-bold text-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-extrabold text-sky-800 border border-sky-100">
                <SlidersHorizontal className="h-3 w-3 shrink-0 text-sky-600" />
                {mode === "formula-blocks"
                  ? `t${targetN} = ${baseA} + (${targetN}−1)×${stepD} = ${
                      baseA + (targetN - 1) * stepD
                    }`
                  : mode === "jump-arcs"
                    ? jumpPreset === 2
                      ? "Check 61 ⇒ n = 59/3 ∉ N (Between t₁₉=59 & t₂₀=62)"
                      : jumpPreset === 1
                        ? `Kabir Age ${jumpN} ⇒ ${70 + (jumpN - 1) * 10} cm`
                        : `t(${jumpN}) = 5 + (${jumpN}−1)×3 = ${5 + (jumpN - 1) * 3}${
                            jumpN === 30 ? " (92 ✓)" : ""
                          }`
                    : mode === "divisibility-grid"
                      ? `Range Scan: ${divPct}%`
                      : bridgePreset === 1
                        ? `3.2 Q7 Bridge (t₁₁=16, t₂₁=29): ${bridgePct}%`
                        : `Ex.(5) Bridge (t₁₀=25, t₁₈=41): ${bridgePct}%`}
              </span>

              {mode === "jump-arcs" && (
                <div className="flex items-center gap-1 flex-wrap">
                  {[
                    { idx: 0, label: "n=30 (92✓)", nVal: 30 },
                    { idx: 1, label: "Kabir 15y", nVal: 15 },
                    { idx: 2, label: "61 Test ✗", nVal: 20 },
                  ].map((p) => (
                    <button
                      key={p.idx}
                      type="button"
                      onClick={() => {
                        setJumpPreset(p.idx);
                        setJumpN(p.nVal);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        jumpPreset === p.idx
                          ? "bg-sky-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "simultaneous-ap" && (
                <div className="flex items-center gap-1">
                  {[
                    { idx: 0, label: "Ex.5 (t₃₈=81)" },
                    { idx: 1, label: "3.2 Q7 (t₄₁=55)" },
                  ].map((b) => (
                    <button
                      key={b.idx}
                      type="button"
                      onClick={() => setBridgePreset(b.idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        bridgePreset === b.idx
                          ? "bg-sky-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "divisibility-grid" && (
                <div className="flex items-center gap-1">
                  {[
                    { idx: 0, label: "2d ÷4 (22)" },
                    { idx: 1, label: "3d ÷5 (180)" },
                    { idx: 2, label: "10..250 ÷4 (60)" },
                  ].map((p) => (
                    <button
                      key={p.idx}
                      type="button"
                      onClick={() => setDivMode(p.idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        divMode === p.idx
                          ? "bg-sky-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {mode === "formula-blocks" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="flex items-center gap-2">
                  <label htmlFor="m2-base-a" className="shrink-0 text-slate-600">
                    a ({baseA})
                  </label>
                  <input
                    id="m2-base-a"
                    type="range"
                    min={-4}
                    max={8}
                    step={1}
                    value={baseA}
                    onChange={(e) => setBaseA(Number(e.target.value))}
                    className="flex-1 accent-sky-700"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="m2-step-d" className="shrink-0 text-slate-600">
                    d ({stepD})
                  </label>
                  <input
                    id="m2-step-d"
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={stepD}
                    onChange={(e) => setStepD(Number(e.target.value))}
                    className="flex-1 accent-sky-700"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="m2-target-n" className="shrink-0 text-slate-600">
                    n ({targetN})
                  </label>
                  <input
                    id="m2-target-n"
                    type="range"
                    min={1}
                    max={7}
                    step={1}
                    value={targetN}
                    onChange={(e) => setTargetN(Number(e.target.value))}
                    className="flex-1 accent-sky-700"
                  />
                </div>
              </div>
            )}

            {mode === "jump-arcs" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m2-jump-n" className="shrink-0 text-slate-600">
                  {t({ mr: "पद क्रमांक (n)", semi: "Jump Term Index n", en: "Term Index n" })}
                </label>
                <input
                  id="m2-jump-n"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={jumpN}
                  onChange={(e) => setJumpN(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-10 text-right tabular-nums">n={jumpN}</span>
              </div>
            )}

            {mode === "divisibility-grid" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m2-div-pct" className="shrink-0 text-slate-600">
                  {t({ mr: "मोजणी प्रगती (%)", semi: "Count Scan %", en: "Scan Progress %" })}
                </label>
                <input
                  id="m2-div-pct"
                  type="range"
                  min={10}
                  max={100}
                  step={10}
                  value={divPct}
                  onChange={(e) => setDivPct(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-10 text-right tabular-nums">{divPct}%</span>
              </div>
            )}

            {mode === "simultaneous-ap" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m2-bridge-pct" className="shrink-0 text-slate-600">
                  {t({ mr: "सेतू पायरी (%)", semi: "Bridge Step %", en: "Solve Progress %" })}
                </label>
                <input
                  id="m2-bridge-pct"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={bridgePct}
                  onChange={(e) => setBridgePct(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-10 text-right tabular-nums">{bridgePct}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Audio Explanation */}
        <AudioGuideCard
          src="/audio/algebra/ch3-m2-nth-term.mp3"
          fallbackDuration="1:07"
          title={t({
            mr: "अंकगणिती श्रेढीचे n वे पद (मराठी ऑडिओ गाईड)",
            semi: "nth Term Formula tn (Marathi Audio Guide)",
            en: "nth Term Formula & Set 3.2 (Marathi Voice Guide)",
          })}
          idleSubtitle={t({
            mr: "tₙ = a + (n−1)d, विभाज्यता व सरावसंच 3.2 ऐका",
            semi: "Tap to hear tn = a+(n−1)d & divisibility tricks",
            en: "Tap to play Marathi voice guide for Module 2",
          })}
          playingSubtitle={t({
            mr: "ऑडिओ सुरू आहे — (n−1) विटा स्लायडरने पहा",
            semi: "Playing audio — adjust a, d, n bricks above",
            en: "Playing guide — drag brick sliders above",
          })}
        />

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg3-m2"
          href="/books/algebra/arithmetic-progression/nth-term/"
          title={{
            mr: "M2: n वे पद व सरावसंच 3.2",
            semi: "M2: nth Term tn & Set 3.2",
            en: "M2: nth Term tn & Set 3.2",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg3-m2:${activeProblem.id}`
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

        {/* Bottom Drawer */}
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
          {(
            [
              { id: "concepts", icon: BookOpen, label: t({ mr: "संकल्पना", semi: "Concepts", en: "Concepts" }) },
              { id: "sets", icon: ListChecks, label: t({ mr: "सरावसंच 3.2", semi: "Set 3.2 & Ex", en: "Set 3.2 & Ex" }) },
              { id: "quiz", icon: HelpCircle, label: t({ mr: "सराव चाचणी", semi: "Quiz (4)", en: "Quiz (4)" }) },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-xs font-bold transition cursor-pointer",
                  tab === item.id
                    ? "bg-white text-sky-800 shadow-xs"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: CONCEPTS */}
        {tab === "concepts" && currentConcept && (
          <Card className="border-sky-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wide text-sky-700">
                  {step + 1} / {ALG3_M2_CONCEPTS.length}
                </span>
                <div className="flex gap-1">
                  {ALG3_M2_CONCEPTS.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectConcept(idx)}
                      className={cn(
                        "h-6 w-6 rounded-full text-[11px] font-bold transition cursor-pointer",
                        idx === step
                          ? "bg-sky-700 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      )}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
              <h2 className="text-sm font-extrabold text-slate-900">
                {t(currentConcept.title)}
              </h2>
              <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-2.5 text-slate-950">
                <MathFormula latex={currentConcept.formula} display />
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                {t(currentConcept.explanation)}
              </p>
              <div className="flex justify-between pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={step === 0}
                  onClick={() => handleSelectConcept(step - 1)}
                >
                  {t({ mr: "मागे", semi: "Prev", en: "Previous" })}
                </Button>
                {step < ALG3_M2_CONCEPTS.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-sky-700 hover:bg-sky-800"
                    onClick={() => handleSelectConcept(step + 1)}
                  >
                    {t({ mr: "पुढे", semi: "Next", en: "Next Step" })}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => setTab("sets")}
                  >
                    {t({ mr: "सरावसंच 3.2 सोडवा", semi: "Open Set 3.2", en: "Practice Set 3.2" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 3.2 + EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  { id: "set32", label: t({ mr: "सरावसंच 3.2 (Q1–10)", semi: "Set 3.2 (Q1–Q10)", en: "Set 3.2 (Q1–Q10)" }) },
                  { id: "examples", label: t({ mr: "विचार व उदा. (1–5)", semi: "Think & Ex (1–5)", en: "Examples & Think" }) },
                ] as { id: FilterCat; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "rounded-xl py-1.5 px-2 text-xs font-bold transition cursor-pointer",
                    category === cat.id
                      ? "bg-sky-700 text-white shadow-xs"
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
                      ? "bg-sky-700 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {prob.code}
                </button>
              ))}
            </div>

            <Card className="border-sky-200/80 bg-white">
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-sky-700">
                    {activeProblem.code}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    {activeProblem.marks} Marks • Board Format
                  </Badge>
                </div>
                <p className="text-xs font-semibold leading-relaxed text-slate-800">
                  {t(activeProblem.prompt)}
                </p>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-950">
                  <MathFormula latex={activeProblem.statementLatex} display />
                </div>

                <div className="space-y-2">
                  {activeProblem.steps.slice(0, revealedCount).map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-sky-100 bg-sky-50/40 p-2.5 space-y-1.5"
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
                      Final Answer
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
                    Reset
                  </Button>
                  {revealedCount < activeProblem.steps.length ? (
                    <Button
                      size="sm"
                      className="bg-sky-700 hover:bg-sky-800"
                      onClick={() => setRevealedCount((c) => c + 1)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {t({
                        mr: `पुढील पायरी (${revealedCount}/${activeProblem.steps.length})`,
                        semi: `Reveal Next Step (${revealedCount}/${activeProblem.steps.length})`,
                        en: `Next Step (${revealedCount}/${activeProblem.steps.length})`,
                      })}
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
          <Card className="border-sky-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-sky-700">
                  Question {quizIdx + 1} / {ALG3_M2_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  Ch. 3 M2 Checkpoint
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
                          "border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/40",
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
                <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3 text-xs leading-relaxed text-slate-700">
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
                  Prev
                </Button>
                {quizIdx < ALG3_M2_QUIZ.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-sky-700 hover:bg-sky-800"
                    onClick={() => {
                      setQuizIdx((q) => q + 1);
                      setSelectedOption(null);
                    }}
                  >
                    Next Question
                  </Button>
                ) : (
                  <Link href="/books/algebra/arithmetic-progression/sum-of-terms/">
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      {t({
                        mr: "M3: गाऊस बेरीज Sn →",
                        semi: "Next: M3 Gauss Sum Sn →",
                        en: "Next: Module 3 (Gauss Sum Sn) →",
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
