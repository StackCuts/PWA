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
import { QuadIntroStageLoader } from "@/components/three/algebra/QuadIntroStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  ALG2_M1_CONCEPTS,
  ALG2_M1_PROBLEMS,
  ALG2_M1_QUIZ,
  type Alg2M1Mode,
} from "@/data/chapters/quadratic-equations";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set21" | "examples";

export default function QuadraticStandardRootsPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<Alg2M1Mode>("plot-area");
  const [probeX, setProbeX] = useState(-6);
  const [plotX, setPlotX] = useState(8);
  const [degA, setDegA] = useState(1);
  const [degN, setDegN] = useState(2);
  const [swapPct, setSwapPct] = useState(100);
  const [alignEqIdx, setAlignEqIdx] = useState(0);
  const [step, setStep] = useState(0);

  // Practice Set 2.1 (Q1–Q6) + Textbook Examples & Activities (pp. 30–34)
  const [category, setCategory] = useState<FilterCat>("set21");
  const [selectedProblemId, setSelectedProblemId] = useState("ps21-q1-q2");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = ALG2_M1_CONCEPTS[step];
  const currentQ = ALG2_M1_QUIZ[quizIdx];

  const filteredProblems = ALG2_M1_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = ALG2_M1_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = ALG2_M1_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = ALG2_M1_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  const pVal = probeX * probeX + 5 * probeX - 6;
  const plotArea = plotX * (plotX + 10);
  const effDeg = degA === 0 ? 1 : degN;

  return (
    <AppShell
      hideBottomNav
      backHref="/books/algebra/quadratic-equations/"
      title={t({
        mr: "१. सामान्यरूप व मुळे तपासणी (2.1)",
        semi: "Module 1: Standard Form & Roots (2.1)",
        en: "Module 1: Quadratic Form & Set 2.1",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <AlgebraCh2Pills current={1} />

        {/* Top Interactive 3D Quadratic Stage */}
        <QuadIntroStageLoader
          mode={mode}
          probeX={probeX}
          plotX={plotX}
          degA={degA}
          degN={degN}
          swapPct={swapPct}
          alignEqIdx={alignEqIdx}
        />

        {/* Mode Switcher + Always-Visible Interactive 3D Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "plot-area",
                  label: t({ mr: "भूखंड (x²+10x−200)", semi: "Plot Area p.30", en: "Plot Area p.30" }),
                },
                {
                  id: "degree-check",
                  label: t({ mr: "कोटी २ कसोटी", semi: "Degree-2 Test", en: "Degree-2 Test" }),
                },
                {
                  id: "root-probe",
                  label: t({ mr: "मूळ तपासा p(x)=0", semi: "Root Probe p(x)", en: "Root Probe p(x)" }),
                },
                {
                  id: "coeff-align",
                  label: t({ mr: "ax²+bx+c मांडणी", semi: "Std Align (a,b,c)", en: "Std Align (a,b,c)" }),
                },
              ] as { id: Alg2M1Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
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
                {mode === "plot-area"
                  ? `x = ${plotX}m ⇒ Area = ${plotX}×${plotX + 10} = ${plotArea} m²${
                      plotArea === 200 ? " ✓" : ""
                    }`
                  : mode === "degree-check"
                    ? `a=${degA}, Deg=${effDeg} ⇒ ${
                        degA !== 0 && degN === 2 ? "Quadratic ✓" : "NOT Quadratic ✗"
                      }`
                    : mode === "coeff-align"
                      ? `RHS → LHS Transfer: ${swapPct}%`
                      : `p(${probeX}) = ${pVal}${pVal === 0 ? " ⇒ ROOT ✓!" : " (≠ 0)"}`}
              </span>

              {/* Quick Presets per Active Mode */}
              {mode === "plot-area" && (
                <div className="flex items-center gap-1">
                  {[6, 8, 10, 12].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setPlotX(val)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        plotX === val
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      x={val}
                      {val === 10 ? "✓" : ""}
                    </button>
                  ))}
                </div>
              )}

              {mode === "degree-check" && (
                <div className="flex items-center gap-1">
                  {[
                    { label: "Quad ✓", a: 1, n: 2 },
                    { label: "a=0 ✗", a: 0, n: 2 },
                    { label: "Deg 3 ✗", a: 1, n: 3 },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setDegA(p.a);
                        setDegN(p.n);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        degA === p.a && degN === p.n
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "root-probe" && (
                <div className="flex items-center gap-1">
                  {[-6, -2, 1, 2].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setProbeX(val)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        probeX === val
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {val}
                      {val === -6 || val === 1 ? "✓" : ""}
                    </button>
                  ))}
                </div>
              )}

              {mode === "coeff-align" && (
                <div className="flex items-center gap-1">
                  {[
                    { idx: 0, label: "2y=10−y²" },
                    { idx: 1, label: "x²=2x+7" },
                    { idx: 2, label: "m²=9" },
                  ].map((p) => (
                    <button
                      key={p.idx}
                      type="button"
                      onClick={() => setAlignEqIdx(p.idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        alignEqIdx === p.idx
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

            {mode === "plot-area" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `भूखंड रुंदी x = ${plotX} मी बदला (200 चौमी गाठण्यासाठी x = 10 पहा):`,
                    semi: `Slide Breadth x = ${plotX}m (Watch 3D plot & bar hit 200 m² at x = 10):`,
                    en: `Slide Breadth x = ${plotX}m (Target 200 m² at x = 10):`,
                  })}
                </span>
                <input
                  type="range"
                  min={4}
                  max={14}
                  step={1}
                  value={plotX}
                  onChange={(e) => setPlotX(Number(e.target.value))}
                  aria-label="Garden plot breadth x slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}

            {mode === "degree-check" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="flex flex-col gap-1">
                  <span>
                    {t({
                      mr: `सहगुणक a = ${degA} (0 वर पॅराबोला सरळ रेषा होतो!)`,
                      semi: `Coeff a = ${degA} (At a=0 parabola collapses!)`,
                      en: `Coeff a = ${degA} (Try a = 0!)`,
                    })}
                  </span>
                  <input
                    type="range"
                    min={-2}
                    max={2}
                    step={1}
                    value={degA}
                    onChange={(e) => setDegA(Number(e.target.value))}
                    aria-label="Leading coefficient a slider"
                    className="h-2 w-full accent-indigo-600 cursor-pointer"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span>
                    {t({
                      mr: `चल घातांक n = ${degN} (फक्त n=2 वर्गसमीकरण ✓)`,
                      semi: `Max Index n = ${degN} (1=Line, 2=Quad ✓, 3=Cubic)`,
                      en: `Exponent n = ${degN} (Only n=2 is Quadratic)`,
                    })}
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={degN}
                    onChange={(e) => setDegN(Number(e.target.value))}
                    aria-label="Maximum variable degree n slider"
                    className="h-2 w-full accent-indigo-600 cursor-pointer"
                  />
                </label>
              </div>
            )}

            {mode === "root-probe" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `x = ${probeX} वर x² + 5x − 6 तपासा (मुळे: -6 व 1): p(${probeX}) = ${pVal}`,
                    semi: `Slide x = ${probeX} along y = x² + 5x − 6 (Roots: -6, 1):`,
                    en: `Slide x = ${probeX} along y = x² + 5x − 6 (Roots: -6, 1):`,
                  })}
                </span>
                <input
                  type="range"
                  min={-7}
                  max={2}
                  step={1}
                  value={probeX}
                  onChange={(e) => setProbeX(Number(e.target.value))}
                  aria-label="Parabola root probe x slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}

            {mode === "coeff-align" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `पदे '=' पलीकडे आणा (${swapPct}%) — चिन्ह कसे बदलते पहा:`,
                    semi: `Slide RHS → LHS across '=' (${swapPct}%) to watch signs flip:`,
                    en: `Slide RHS → LHS (${swapPct}%) to watch blocks move & flip signs:`,
                  })}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={10}
                  value={swapPct}
                  onChange={(e) => setSwapPct(Number(e.target.value))}
                  aria-label="Transpose RHS to LHS slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}
          </div>
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch2-m1-standard-roots.mp3"
          fallbackDuration="1:06"
          ariaLabel="Play Algebra Chapter 2 Module 1 audio guide"
          title={t({
            mr: "ऑडिओ: वर्गसमीकरणाचे सामान्यरूप व सरावसंच २.१",
            semi: "Audio Guide: Quadratic Standard Form & Set 2.1",
            en: "Audio Guide: Quadratic Equations Intro & Set 2.1",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“कोटी २, a ≠ 0 नियम, अपूर्णांक सापळे आणि p(r)=0 मूळ तपासणी...”",
            semi: "“ax²+bx+c=0 (a≠0), degree-2 traps & probing parabola X-intercepts...”",
            en: "“Standard form ax²+bx+c=0, degree-2 tests & verifying roots...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="alg2-m1"
          href="/books/algebra/quadratic-equations/standard-roots/"
          title={{
            mr: "बीजगणित Ch.2 M1: सामान्यरूप (2.1)",
            semi: "Algebra Ch.2 M1: Standard Form & 2.1",
            en: "Algebra Ch.2 M1: Standard Form & Roots",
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
                  mr: "सराव 2.1 व उदा.",
                  semi: "Set 2.1 & Ex",
                  en: "Set 2.1 & Ex",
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
                    {ALG2_M1_CONCEPTS.map((c, idx) => (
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
                    Pages 30–34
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
                  {step < ALG2_M1_CONCEPTS.length - 1 ? (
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
                        mr: "सरावसंच 2.1 सोडवा →",
                        semi: "Solve Set 2.1 →",
                        en: "Solve Set 2.1 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SET 2.1 + TEXTBOOK EXAMPLES */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      {
                        id: "set21",
                        label: t({ mr: "सराव 2.1 (सर्व Q1–Q6)", semi: "Set 2.1 (Q1–Q6)", en: "Set 2.1 (Q1–Q6)" }),
                      },
                      {
                        id: "examples",
                        label: t({ mr: "उदा. व कृती (pp.30–34)", semi: "Ex & Act (pp.30–34)", en: "Ex & Act (pp.30–34)" }),
                      },
                    ] as { id: FilterCat; label: string }[]
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategory(cat.id)}
                      className={cn(
                        "rounded-xl py-2 px-2 text-xs font-bold transition cursor-pointer truncate",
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
                    Question {quizIdx + 1} / {ALG2_M1_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Set 2.1 &amp; PS 2 MCQs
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
                          (i - 1 + ALG2_M1_QUIZ.length) % ALG2_M1_QUIZ.length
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
                      setQuizIdx((i) => (i + 1) % ALG2_M1_QUIZ.length);
                    }}
                  >
                    {quizIdx < ALG2_M1_QUIZ.length - 1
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
          <Link href="/books/algebra/quadratic-equations/">
            <Button variant="outline" className="w-full text-xs">
              {t({ mr: "प्रकरण मुख्य पान", semi: "Chapter Hub", en: "Chapter Hub" })}
            </Button>
          </Link>
          <Link href="/books/algebra/quadratic-equations/factorisation-square/">
            <Button className="w-full bg-indigo-700 hover:bg-indigo-800 text-xs">
              {t({ mr: "पुढे: मॉड्यूल २ →", semi: "Next: Module 2 →", en: "Next: Module 2 →" })}
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
