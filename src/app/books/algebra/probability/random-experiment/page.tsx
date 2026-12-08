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
import { AlgebraCh5Pills } from "@/components/chapters/AlgebraCh5Pills";
import { ProbExperimentStageLoader } from "@/components/three/algebra/ProbExperimentStageLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  PROB_M1_CONCEPTS,
  PROB_M1_PROBLEMS,
  PROB_M1_QUIZ,
  type ProbM1Mode,
} from "@/data/chapters/probability";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set51" | "examples";

export default function ProbRandomExperimentPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<ProbM1Mode>("chit-box");

  const [chitCount, setChitCount] = useState(40);
  const [pickPos, setPickPos] = useState(0);
  const [expType, setExpType] = useState(2); // default 1 Die so Fair/Biased toggle shines
  const [biasedMode, setBiasedMode] = useState(false);
  const [dieFace, setDieFace] = useState(1);
  const [cardFilter, setCardFilter] = useState(0);
  const [ps51Item, setPs51Item] = useState(0);

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set51");
  const [selectedProblemId, setSelectedProblemId] = useState("ps51-q1-1");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = PROB_M1_CONCEPTS[step];
  const currentQ = PROB_M1_QUIZ[quizIdx];

  const filteredProblems = PROB_M1_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = PROB_M1_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
    if (idx === 0) setPickPos(0);
    else if (idx === 1) {
      setExpType(2);
      setBiasedMode(false);
    } else if (idx === 2) setCardFilter(0);
    else if (idx === 3) setPs51Item(4);
  };

  const handleSelectTab = (nextTab: DrawerTab) => {
    setTab(nextTab);
    if (nextTab === "sets" && activeProblem) {
      handleSelectProblem(activeProblem.id);
    }
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = PROB_M1_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      handleSelectProblem(first.id);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = PROB_M1_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      if (id === "ps51-q1-1") setPs51Item(0);
      else if (id === "ps51-q1-2") setPs51Item(1);
      else if (id === "ps51-q1-3") setCardFilter(0);
      else if (id === "ps51-q1-4") setPs51Item(3);
      else if (id === "ex51-act1-2") setExpType(1);
      else if (id === "ex51-cards-tree") setCardFilter(3);
      else if (id === "ex51-think") setPs51Item(4);
    }
  };

  const liveSummary = (() => {
    if (mode === "chit-box") {
      const who = ["Aruna (1st)", `Mid #${Math.round(chitCount / 2)}`, "Zarina (Last)"][pickPos];
      return `${who}: 1/${chitCount} = ${((1 / chitCount) * 100).toFixed(1)}% Equal`;
    }
    if (mode === "coin-die") {
      if (expType === 0) return "1 Coin Toss: {H, T} ⇒ 2 Outcomes";
      if (expType === 1) return "Coin Twice: {HH, HT, TH, TT} ⇒ 4 Outcomes";
      return biasedMode
        ? "Biased Die (असमतोल): Outcomes NOT Equally Likely"
        : `Fair Die (समतोल): Face ${dieFace} ⇒ Equal 1/6 Chance`;
    }
    if (mode === "cards-52") {
      return [
        "All 52 = 26 Red + 26 Black",
        "26 Red = 13 Heart ♥ + 13 Diamond ♦",
        "26 Black = 13 Club ♣ + 13 Spade ♠",
        "12 Face Cards (4K + 4Q + 4J)",
        "4 Aces (1 per suit, NOT Face)",
      ][cardFilter];
    }
    return [
      "Vanita Sites = 8 Possibilities",
      "Days of a Week = 7 Possibilities",
      "Deck of Cards = 52 Possibilities",
      "10 to 20 Inclusive = 11 Possibilities",
      "Let's Think: Coin Head (1/2) > Die 1 (1/6)",
    ][ps51Item];
  })();

  return (
    <AppShell
      backHref="/books/algebra/probability/"
      title={t({
        mr: "मॉड्यूल १: यादृच्छिक प्रयोग व पत्ते (5.1)",
        semi: "Module 1: Random Experiment & 52 Cards (5.1)",
        en: "Module 1: Random Experiment & PS 5.1",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh5Pills current={1} />

        {/* Interactive 3D Probability Experiment Lab */}
        <ProbExperimentStageLoader
          mode={mode}
          chitCount={chitCount}
          pickPos={pickPos}
          expType={expType}
          biasedMode={biasedMode}
          dieFace={dieFace}
          cardFilter={cardFilter}
          ps51Item={ps51Item}
        />

        {/* Mode Switcher + Live Interactive Controls */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "chit-box",
                  label: t({ mr: "तुळस चिठ्ठी बॉक्स", semi: "Chit Box (p.113)", en: "Chit Box" }),
                },
                {
                  id: "coin-die",
                  label: t({ mr: "नाणे व फासा", semi: "Coin & Fair/Biased Die", en: "Coin & Die" }),
                },
                {
                  id: "cards-52",
                  label: t({ mr: "५२ पत्ते (12 Face)", semi: "52 Cards Tree", en: "52 Cards" }),
                },
                {
                  id: "ps51-compare",
                  label: t({ mr: "सरावसंच 5.1", semi: "PS 5.1 & Think", en: "PS 5.1 Lab" }),
                },
              ] as { id: ProbM1Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
                  mode === m.id
                    ? "bg-violet-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 rounded-xl border border-violet-100 bg-violet-50/45 p-2.5 text-[11px] font-bold text-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-extrabold text-violet-800 border border-violet-100">
                <SlidersHorizontal className="h-3 w-3 shrink-0 text-violet-600" />
                {liveSummary}
              </span>

              {mode === "chit-box" && (
                <div className="flex flex-wrap gap-1">
                  {[
                    { idx: 0, lbl: t({ mr: "१ ली अरुणा", semi: "1st Aruna", en: "1st Aruna" }) },
                    { idx: 1, lbl: t({ mr: "मधला विद्यार्थी", semi: "Middle", en: "Middle" }) },
                    { idx: 2, lbl: t({ mr: "शेवटची झरीना", semi: "Last Zarina", en: "Last Zarina" }) },
                  ].map((b) => (
                    <button
                      key={b.idx}
                      type="button"
                      onClick={() => setPickPos(b.idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        pickPos === b.idx
                          ? "bg-violet-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {b.lbl}
                    </button>
                  ))}
                </div>
              )}

              {mode === "coin-die" && (
                <div className="flex flex-wrap gap-1">
                  {[
                    { idx: 0, lbl: "1 Coin" },
                    { idx: 1, lbl: "2 Tosses" },
                    { idx: 2, lbl: "1 Die (1–6)" },
                  ].map((e) => (
                    <button
                      key={e.idx}
                      type="button"
                      onClick={() => setExpType(e.idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        expType === e.idx
                          ? "bg-violet-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {e.lbl}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {mode === "chit-box" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="prob-chits" className="shrink-0 text-slate-600">
                  {t({ mr: "वर्गातील चिठ्ठ्या (N)", semi: "Class Chits (N)", en: "Class Chits (N)" })}
                </label>
                <input
                  id="prob-chits"
                  type="range"
                  min={10}
                  max={40}
                  step={5}
                  value={chitCount}
                  onChange={(e) => setChitCount(Number(e.target.value))}
                  className="flex-1 accent-violet-700"
                />
                <span className="w-10 text-right tabular-nums">{chitCount}</span>
              </div>
            )}

            {mode === "coin-die" && expType === 2 && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <span className="text-slate-600">Face:</span>
                  {[1, 2, 3, 4, 5, 6].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setDieFace(f)}
                      className={cn(
                        "h-6 w-6 rounded-md text-[10px] font-extrabold cursor-pointer",
                        dieFace === f
                          ? "bg-violet-700 text-white"
                          : "bg-white border border-slate-200 text-slate-600"
                      )}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setBiasedMode((v) => !v)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                    biasedMode
                      ? "bg-rose-600 text-white"
                      : "bg-emerald-600 text-white"
                  )}
                >
                  {biasedMode
                    ? t({ mr: "असमतोल (Biased) ✓", semi: "Biased Die (असमतोल)", en: "Biased Die" })
                    : t({ mr: "समतोल (Fair) ✓", semi: "Fair Die (समतोल)", en: "Fair / Unbiased" })}
                </button>
              </div>
            )}

            {mode === "cards-52" && (
              <div className="flex flex-wrap gap-1">
                {[
                  { idx: 0, lbl: "All 52" },
                  { idx: 1, lbl: "26 Red (♥♦)" },
                  { idx: 2, lbl: "26 Black (♣♠)" },
                  { idx: 3, lbl: "12 Face (K,Q,J)" },
                  { idx: 4, lbl: "4 Aces (A)" },
                ].map((cf) => (
                  <button
                    key={cf.idx}
                    type="button"
                    onClick={() => setCardFilter(cf.idx)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      cardFilter === cf.idx
                        ? "bg-violet-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    {cf.lbl}
                  </button>
                ))}
              </div>
            )}

            {mode === "ps51-compare" && (
              <div className="flex flex-wrap gap-1">
                {[
                  { idx: 0, lbl: "Sites (8)" },
                  { idx: 1, lbl: "Week (7)" },
                  { idx: 2, lbl: "Cards (52)" },
                  { idx: 3, lbl: "10..20 (11)" },
                  { idx: 4, lbl: "Let's Think (1/2 vs 1/6)" },
                ].map((pi) => (
                  <button
                    key={pi.idx}
                    type="button"
                    onClick={() => setPs51Item(pi.idx)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      ps51Item === pi.idx
                        ? "bg-violet-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    {pi.lbl}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg5-m1"
          href="/books/algebra/probability/random-experiment/"
          title={{
            mr: "M1: यादृच्छिक प्रयोग व पत्ते (5.1)",
            semi: "M1: Random Experiment & 52 Cards (5.1)",
            en: "M1: Random Experiment & PS 5.1",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg5-m1:${activeProblem.id}`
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
              { id: "sets", icon: ListChecks, label: t({ mr: "सरावसंच 5.1", semi: "Set 5.1 & Act", en: "Set 5.1 & Act" }) },
              { id: "quiz", icon: HelpCircle, label: t({ mr: "सराव चाचणी", semi: "Quiz (5)", en: "Quiz (5)" }) },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-xs font-bold transition cursor-pointer",
                  tab === item.id
                    ? "bg-white text-violet-800 shadow-xs"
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
          <Card className="border-violet-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wide text-violet-700">
                  {step + 1} / {PROB_M1_CONCEPTS.length}
                </span>
                <div className="flex gap-1">
                  {PROB_M1_CONCEPTS.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectConcept(idx)}
                      className={cn(
                        "h-6 w-6 rounded-full text-[11px] font-bold transition cursor-pointer",
                        idx === step
                          ? "bg-violet-700 text-white"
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
              <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-2.5 text-slate-950">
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
                  {t({ mr: "मागे", semi: "Prev", en: "Prev" })}
                </Button>
                {step < PROB_M1_CONCEPTS.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-violet-700 hover:bg-violet-800"
                    onClick={() => handleSelectConcept(step + 1)}
                  >
                    {t({ mr: "पुढची पायरी", semi: "Next Step", en: "Next Step" })}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => handleSelectTab("sets")}
                  >
                    {t({ mr: "सरावसंच 5.1 सोडवा", semi: "Open Set 5.1", en: "Practice Set 5.1" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 5.1 & TEXTBOOK ACTIVITIES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  { id: "set51", label: t({ mr: "सरावसंच 5.1 Q1(1–4)", semi: "Set 5.1 Q1(1–4)", en: "Set 5.1 Q1(1–4)" }) },
                  { id: "examples", label: t({ mr: "कृती, पत्ते व विचार", semi: "Activities & Cards", en: "Activities & Think" }) },
                ] as { id: FilterCat; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "rounded-xl py-1.5 px-2 text-xs font-bold transition cursor-pointer",
                    category === cat.id
                      ? "bg-violet-700 text-white shadow-xs"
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
                      ? "bg-violet-700 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {prob.code}
                </button>
              ))}
            </div>

            <Card className="border-violet-200/80 bg-white">
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-violet-700">
                    {activeProblem.code}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    {t({
                      mr: `${activeProblem.marks} गुण • बोर्ड पॅटर्न`,
                      semi: `${activeProblem.marks} ${activeProblem.marks === 1 ? "Mark" : "Marks"} • SSC Format`,
                      en: `${activeProblem.marks} ${activeProblem.marks === 1 ? "Mark" : "Marks"} • SSC Format`,
                    })}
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
                      className="rounded-xl border border-violet-100 bg-violet-50/40 p-2.5 space-y-1.5"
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
                      className="bg-violet-700 hover:bg-violet-800"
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
          <Card className="border-violet-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-violet-700">
                  {t({ mr: "प्रश्न", semi: "Question", en: "Question" })} {quizIdx + 1} / {PROB_M1_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  {t({ mr: "प्रकरण ५ M1 चाचणी", semi: "Ch. 5 M1 Checkpoint", en: "Ch. 5 M1 Checkpoint" })}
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
                          "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/40",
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
                <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-3 text-xs leading-relaxed text-slate-700">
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
                {quizIdx < PROB_M1_QUIZ.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-violet-700 hover:bg-violet-800"
                    onClick={() => {
                      setQuizIdx((q) => q + 1);
                      setSelectedOption(null);
                    }}
                  >
                    {t({ mr: "पुढचा प्रश्न", semi: "Next Question", en: "Next Question" })}
                  </Button>
                ) : (
                  <Link href="/books/algebra/probability/sample-space/">
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      {t({
                        mr: "M2: नमुना अवकाश (5.2) →",
                        semi: "Next: M2 Sample Space →",
                        en: "Next: Module 2 (Sample Space) →",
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
