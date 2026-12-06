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
import { QuadSquareStageLoader } from "@/components/three/algebra/QuadSquareStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  ALG2_M2_CONCEPTS,
  ALG2_M2_PROBLEMS,
  ALG2_M2_QUIZ,
  type Alg2M2Mode,
} from "@/data/chapters/quadratic-m2";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set22a" | "set22b" | "set23";

const SPLIT_META = [
  { eq: "x²−15x+54=0", b: -15, c: 54, pDefault: -9, min: -14, max: -1 },
  { eq: "x²+x−20=0", b: 1, c: -20, pDefault: 5, min: -6, max: 8 },
  { eq: "x²+8x−48=0", b: 8, c: -48, pDefault: 12, min: -4, max: 14 },
];

export default function QuadraticFactorSquarePage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<Alg2M2Mode>("split-middle");

  // Always-open 3D interactive slider states across all 4 modes
  const [squareB, setSquareB] = useState(10); // even 2..10
  const [tilePct, setTilePct] = useState(100); // 0..100%
  const [splitEqIdx, setSplitEqIdx] = useState(0);
  const [guessP, setGuessP] = useState(-9);
  const [constK, setConstK] = useState(3); // -4..9
  const [divStage, setDivStage] = useState(2); // 0..3
  const [divEqIdx, setDivEqIdx] = useState(0); // 0 | 1

  const [step, setStep] = useState(0);

  // Sets 2.2 & 2.3 state
  const [category, setCategory] = useState<FilterCat>("set22a");
  const [selectedProblemId, setSelectedProblemId] = useState("ps22-q1-to-q3");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = ALG2_M2_CONCEPTS[step];
  const currentQ = ALG2_M2_QUIZ[quizIdx];

  const filteredProblems = ALG2_M2_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = ALG2_M2_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = ALG2_M2_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = ALG2_M2_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  const splitSpec = SPLIT_META[splitEqIdx] ?? SPLIT_META[0];
  const splitQ = splitSpec.b - guessP;
  const splitProd = guessP * splitQ;
  const halfB = squareB / 2;

  return (
    <AppShell
      hideBottomNav
      backHref="/books/algebra/quadratic-equations/"
      title={t({
        mr: "२. अवयव व पूर्ण वर्ग पद्धती (2.2–2.3)",
        semi: "Module 2: Factorisation & Square (2.2–2.3)",
        en: "Module 2: Factorisation & Completing the Square",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <AlgebraCh2Pills current={2} />

        {/* Top Interactive 3D Factor & Square Lab */}
        <QuadSquareStageLoader
          mode={mode}
          squareB={squareB}
          tilePct={tilePct}
          guessP={guessP}
          splitEqIdx={splitEqIdx}
          constK={constK}
          divStage={divStage}
          divEqIdx={divEqIdx}
        />

        {/* Mode Switcher + Always-Visible Interactive 3D Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "split-middle",
                  label: t({ mr: "अवयव (p×q = ac)", semi: "Factor Split p,q", en: "Factor Split p,q" }),
                },
                {
                  id: "special-factors",
                  label: t({ mr: "विशेष रूप x² = k", semi: "Special x² = k", en: "Special x² = k" }),
                },
                {
                  id: "square-tile",
                  label: t({ mr: "पूर्ण वर्ग टाइल", semi: "Complete Square", en: "Complete Square" }),
                },
                {
                  id: "divide-by-a",
                  label: t({ mr: "प्रथम a ने भागा", semi: "Lead a ≠ 1 Steps", en: "Lead a ≠ 1 Steps" }),
                },
              ] as { id: Alg2M2Mode; label: string }[]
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

          {/* Live Contextual Slider Controls for ALL 4 Modes */}
          <div className="space-y-2 rounded-xl border border-indigo-100 bg-indigo-50/45 p-2.5 text-[11px] font-bold text-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-extrabold text-indigo-800 border border-indigo-100">
                <SlidersHorizontal className="h-3 w-3 shrink-0 text-indigo-600" />
                {mode === "split-middle"
                  ? `p=${guessP}, q=${splitQ} ⇒ p×q=${splitProd}${
                      splitProd === splitSpec.c ? " ✓ MATCH!" : ` ≠ ${splitSpec.c}`
                    }`
                  : mode === "special-factors"
                    ? `x² = ${constK} ⇒ ${
                        constK > 0
                          ? `±√${constK} (2 Roots ✓)`
                          : constK === 0
                            ? "x = 0 (1 Root)"
                            : "No Real Roots ✗"
                      }`
                    : mode === "divide-by-a"
                      ? `Stage ${divStage}/3: ${
                          divStage === 0
                            ? "Original a≠1"
                            : divStage === 1
                              ? "Divided by a"
                              : divStage === 2
                                ? "Added (b/2a)²"
                                : "Took ±√ Roots ✓"
                        }`
                      : `x² + ${squareB}x + ${halfB * halfB} = (x + ${halfB})²`}
              </span>

              {mode === "split-middle" && (
                <div className="flex flex-wrap items-center gap-1">
                  {SPLIT_META.map((item, idx) => (
                    <button
                      key={item.eq}
                      type="button"
                      onClick={() => {
                        setSplitEqIdx(idx);
                        setGuessP(item.pDefault);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        splitEqIdx === idx
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {item.eq}
                    </button>
                  ))}
                </div>
              )}

              {mode === "special-factors" && (
                <div className="flex items-center gap-1">
                  {[-3, 0, 3, 9].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setConstK(val)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        constK === val
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      k={val}
                    </button>
                  ))}
                </div>
              )}

              {mode === "square-tile" && (
                <div className="flex items-center gap-1">
                  {[2, 4, 8, 10].map((bVal) => (
                    <button
                      key={bVal}
                      type="button"
                      onClick={() => setSquareB(bVal)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        squareB === bVal
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      b={bVal}
                    </button>
                  ))}
                </div>
              )}

              {mode === "divide-by-a" && (
                <div className="flex items-center gap-1">
                  {[
                    { idx: 0, label: "5x²−4x−3=0" },
                    { idx: 1, label: "9y²−12y+2=0" },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setDivEqIdx(p.idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        divEqIdx === p.idx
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

            {mode === "split-middle" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `फोड p = ${guessP} बदला (q = ${splitQ} आपोआप सेट होईल जेणेकरून p+q=${splitSpec.b}):`,
                    semi: `Slide Guess p = ${guessP} (auto q = ${splitQ}) until 3D scale balances at ac = ${splitSpec.c}:`,
                    en: `Slide p = ${guessP} (q = ${splitQ}) until p × q balances Target ac = ${splitSpec.c}:`,
                  })}
                </span>
                <input
                  type="range"
                  min={splitSpec.min}
                  max={splitSpec.max}
                  step={1}
                  value={guessP}
                  onChange={(e) => setGuessP(Number(e.target.value))}
                  aria-label="Factor pair guess p slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}

            {mode === "special-factors" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `x² = ${constK} साठी k बदला (k < 0 असल्यास वास्तव मुळे का मिळत नाहीत पहा!):`,
                    semi: `Slide k = ${constK} in x² = k (Watch horizontal line cross or miss y = x²!):`,
                    en: `Slide k = ${constK} for x² = k to test 2, 1, or 0 real roots:`,
                  })}
                </span>
                <input
                  type="range"
                  min={-4}
                  max={9}
                  step={1}
                  value={constK}
                  onChange={(e) => setConstK(Number(e.target.value))}
                  aria-label="Constant k slider for x squared equals k"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}

            {mode === "square-tile" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="flex flex-col gap-1">
                  <span>
                    {t({
                      mr: `सहगुणक b = ${squareB} (कोपरा k = (${halfB})² = ${halfB * halfB})`,
                      semi: `Middle Coeff b = ${squareB} (Corner = (${halfB})² = ${halfB * halfB})`,
                      en: `Coeff b = ${squareB} ⇒ Missing Tile = ${halfB * halfB}`,
                    })}
                  </span>
                  <input
                    type="range"
                    min={2}
                    max={10}
                    step={2}
                    value={squareB}
                    onChange={(e) => setSquareB(Number(e.target.value))}
                    aria-label="Middle coefficient b slider"
                    className="h-2 w-full accent-indigo-600 cursor-pointer"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span>
                    {t({
                      mr: `कोपरा टाइल बसवा (${tilePct}%) — पूर्ण चौरस बनवा:`,
                      semi: `Slide Corner Tile (${tilePct}%) into missing gap:`,
                      en: `Snap Missing Tile (${tilePct}%) to complete (x+${halfB})²:`,
                    })}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={10}
                    value={tilePct}
                    onChange={(e) => setTilePct(Number(e.target.value))}
                    aria-label="Corner tile snap slider"
                    className="h-2 w-full accent-indigo-600 cursor-pointer"
                  />
                </label>
              </div>
            )}

            {mode === "divide-by-a" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `पायरी बदला (${divStage}/3): 0:मूळ → 1:÷a → 2:+(b/2a)² → 3:±√ मुळे:`,
                    semi: `Slide Stage (${divStage}/3): 0:Raw → 1:Divide by a → 2:Add (b/2a)² → 3:Roots ✓`,
                    en: `Slide Step (${divStage}/3): Step through dividing by a & completing square:`,
                  })}
                </span>
                <input
                  type="range"
                  min={0}
                  max={3}
                  step={1}
                  value={divStage}
                  onChange={(e) => setDivStage(Number(e.target.value))}
                  aria-label="Divide by a step slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}
          </div>
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch2-m2-factor-square.mp3"
          fallbackDuration="1:23"
          ariaLabel="Play Algebra Chapter 2 Module 2 audio guide"
          title={t({
            mr: "ऑडिओ: अवयव पद्धत (2.2) व पूर्ण वर्ग पद्धत (2.3)",
            semi: "Audio Guide: Factorisation (2.2) & Completing Square (2.3)",
            en: "Audio Guide: Factorisation & Completing the Square",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“p×q = ac फोड, करणी अवयव, 3y²=15y सापळा आणि k=(b/2)² पूर्ण वर्ग पद्धत...”",
            semi: "“Splitting bx into p+q, surd roots √2/√3, divide-by-a rule & k=(b/2)²...”",
            en: "“Splitting the middle term, special roots & completing the square...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="alg2-m2"
          href="/books/algebra/quadratic-equations/factorisation-square/"
          title={{
            mr: "बीजगणित Ch.2 M2: अवयव व पूर्ण वर्ग",
            semi: "Algebra Ch.2 M2: Factor & Square",
            en: "Algebra Ch.2 M2: Factorisation & Square",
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
                  mr: "सराव 2.2 व 2.3",
                  semi: "Sets 2.2 & 2.3",
                  en: "Sets 2.2 & 2.3",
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
                    {ALG2_M2_CONCEPTS.map((c, idx) => (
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
                    Pages 34–39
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
                  {step < ALG2_M2_CONCEPTS.length - 1 ? (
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
                        mr: "सराव 2.2 व 2.3 सोडवा →",
                        semi: "Solve Sets 2.2 & 2.3 →",
                        en: "Solve Sets 2.2 & 2.3 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SETS 2.2 & 2.3 */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      {
                        id: "set22a",
                        label: t({ mr: "2.2 (Q1–6)", semi: "2.2 (Q1–6)", en: "2.2 (Q1–6)" }),
                      },
                      {
                        id: "set22b",
                        label: t({ mr: "2.2 (Q7–12)", semi: "2.2 (Q7–12)", en: "2.2 (Q7–12)" }),
                      },
                      {
                        id: "set23",
                        label: t({ mr: "2.3 व उदा.", semi: "2.3 & Exs", en: "2.3 & Exs" }),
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
                    Question {quizIdx + 1} / {ALG2_M2_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Sets 2.2 &amp; 2.3 Quiz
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
                          (i - 1 + ALG2_M2_QUIZ.length) % ALG2_M2_QUIZ.length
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
                      setQuizIdx((i) => (i + 1) % ALG2_M2_QUIZ.length);
                    }}
                  >
                    {quizIdx < ALG2_M2_QUIZ.length - 1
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
          <Link href="/books/algebra/quadratic-equations/standard-roots/">
            <Button variant="outline" className="w-full text-xs">
              {t({ mr: "← मॉड्यूल १", semi: "← Module 1", en: "← Module 1" })}
            </Button>
          </Link>
          <Link href="/books/algebra/quadratic-equations/formula-discriminant/">
            <Button className="w-full bg-indigo-700 hover:bg-indigo-800 text-xs">
              {t({ mr: "पुढे: मॉड्यूल ३ →", semi: "Next: Module 3 →", en: "Next: Module 3 →" })}
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
