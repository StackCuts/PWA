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
  Shuffle,
  SlidersHorizontal,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { AlgebraCh5Pills } from "@/components/chapters/AlgebraCh5Pills";
import { ProbFormulaStageLoader } from "@/components/three/algebra/ProbFormulaStageLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  PROB_M4_CONCEPTS,
  PROB_M4_PROBLEMS,
  PROB_M4_QUIZ,
  type ProbM4Mode,
} from "@/data/chapters/probability-m4";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set54" | "examples" | "ps5" | "ps5-star";

export default function ProbFormulaPs5Page() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<ProbM4Mode>("jar-balls");

  const [jarPreset, setJarPreset] = useState(0);
  const [towelInLake, setTowelInLake] = useState(true);
  const [specialSubMode, setSpecialSubMode] = useState(0);
  const [spinNumIdx, setSpinNumIdx] = useState(7); // 8 by default (PS 5 Q10(1))
  const [scalePreset, setScalePreset] = useState(0);

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set54");
  const [selectedProblemId, setSelectedProblemId] = useState("ps54-q1");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = PROB_M4_CONCEPTS[step];
  const currentQ = PROB_M4_QUIZ[quizIdx];

  const filteredProblems = PROB_M4_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = PROB_M4_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
    if (idx === 0) setJarPreset(0);
    else if (idx === 1) setScalePreset(0);
    else if (idx === 2) setTowelInLake(true);
    else if (idx === 3) setSpecialSubMode(2);
  };

  const handleSelectTab = (nextTab: DrawerTab) => {
    setTab(nextTab);
    if (nextTab === "sets" && activeProblem) {
      handleSelectProblem(activeProblem.id);
    }
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = PROB_M4_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      handleSelectProblem(first.id);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = PROB_M4_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      if (id === "ex54-3-4") setJarPreset(1);
      else if (id === "ps5-q5-8") setJarPreset(2);
      else if (id === "ps5-q9") setTowelInLake(true);
      else if (id === "ps5-q10-12") setSpecialSubMode(0);
      else if (id === "ps5-q16-star") setSpecialSubMode(2);
      else if (id === "ps5-q2-4") setScalePreset(1);
      else if (id === "ps5-q13-14") setScalePreset(2);
      else if (found.presetMode === "prob-scale") setScalePreset(0);
      else if (found.presetMode === "jar-balls") setJarPreset(0);
      else if (found.presetMode === "spinner-special") setSpecialSubMode(2);
    }
  };

  const liveSummary = (() => {
    if (mode === "jar-balls") {
      return [
        "4 Balls (3W+1B): P(W)=3/4, P(B)=1/4",
        "Chocolates (13): Coffee=6/13, Mint=2/13",
        "Balloons (9): R=2/9, B=1/3, G=4/9",
        "9 Balls (3R+3W+3G): R=1/3, NotR=2/3",
      ][jarPreset];
    }
    if (mode === "garden-lake") {
      return towelInLake
        ? "Towel in 154m² Lake ÷ 3850m² = 1/25 (4%) ✓"
        : "Towel on Lawn (3696/3850 = 24/25)";
    }
    if (mode === "spinner-special") {
      if (specialSubMode === 0)
        return `1–8 Wheel: Pointer on #${spinNumIdx + 1} (P = 1/8)`;
      if (specialSubMode === 1)
        return "Letter Die {A,B,C,D,E,A}: P(A)=1/3, P(D)=1/6";
      return "{0..5}²: Product=0 has 11/36 Pairs";
    }
    return [
      "0 ≤ P(E) ≤ 1 | Chit Chance = 1/40 Equal",
      "Basketball Q2: Vasim 0.83 > John 0.80 > Akash 0.58",
      "Kabaddi Q14: 135/200 + 65/200 = 1",
    ][scalePreset];
  })();

  return (
    <AppShell
      backHref="/books/algebra/probability/"
      title={t({
        mr: "मॉड्यूल ४: संभाव्यता P(A), 5.4 व संकीर्ण ५",
        semi: "Module 4: P(A), Set 5.4 & Problem Set 5",
        en: "Module 4: P(A), PS 5.4 & Problem Set 5",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh5Pills current={4} />

        {/* Interactive 3D Probability Formula & PS 5 Lab */}
        <ProbFormulaStageLoader
          mode={mode}
          jarPreset={jarPreset}
          towelInLake={towelInLake}
          specialSubMode={specialSubMode}
          spinNumIdx={spinNumIdx}
          scalePreset={scalePreset}
        />

        {/* Mode Switcher + Controls */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "jar-balls",
                  label: t({ mr: "चेंडू व चॉकलेट जार", semi: "Ball & Choco Jar", en: "Jar Lab" }),
                },
                {
                  id: "garden-lake",
                  label: t({ mr: "बाग व तळे (Q9)", semi: "Garden Lake (Q9)", en: "Garden & Lake" }),
                },
                {
                  id: "spinner-special",
                  label: t({ mr: "1–8, A–E व Q16★", semi: "Wheel & Q16★", en: "Wheel & Dice" }),
                },
                {
                  id: "prob-scale",
                  label: t({ mr: "0≤P(E)≤1 व Q2/Q14", semi: "0–1 Scale & Q2", en: "0–1 Scale" }),
                },
              ] as { id: ProbM4Mode; label: string }[]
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
            </div>

            {mode === "jar-balls" && (
              <div className="flex flex-wrap gap-1">
                {[
                  { idx: 0, lbl: "3W+1B (p.122)" },
                  { idx: 1, lbl: "Chocolates (Ex.4)" },
                  { idx: 2, lbl: "Balloons (Q5)" },
                  { idx: 3, lbl: "3R+3W+3G (Q12)" },
                ].map((opt) => (
                  <button
                    key={opt.idx}
                    type="button"
                    onClick={() => setJarPreset(opt.idx)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      jarPreset === opt.idx
                        ? "bg-violet-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    {opt.lbl}
                  </button>
                ))}
              </div>
            )}

            {mode === "garden-lake" && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTowelInLake(true)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                    towelInLake
                      ? "bg-emerald-600 text-white"
                      : "bg-white text-slate-600 border border-slate-200"
                  )}
                >
                  {t({ mr: "तळ्यात पडला (154/3850 = 1/25)", semi: "Drop in Lake (1/25 ✓)", en: "Drop in Lake" })}
                </button>
                <button
                  type="button"
                  onClick={() => setTowelInLake(false)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-[10px] font-extrabold cursor-pointer",
                    !towelInLake
                      ? "bg-rose-600 text-white"
                      : "bg-white text-slate-600 border border-slate-200"
                  )}
                >
                  {t({ mr: "बागेच्या गवतावर (24/25)", semi: "Drop on Lawn (24/25)", en: "Drop on Lawn" })}
                </button>
              </div>
            )}

            {mode === "spinner-special" && (
              <div className="space-y-1.5">
                <div className="flex flex-wrap gap-1">
                  {[
                    { idx: 0, lbl: "1–8 Wheel (Q10)" },
                    { idx: 1, lbl: "Die {A..E,A} (Q7)" },
                    { idx: 2, lbl: "{0..5}²=0 (Q16★)" },
                  ].map((opt) => (
                    <button
                      key={opt.idx}
                      type="button"
                      onClick={() => setSpecialSubMode(opt.idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        specialSubMode === opt.idx
                          ? "bg-violet-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {opt.lbl}
                    </button>
                  ))}
                </div>
                {specialSubMode === 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <div className="flex flex-wrap gap-1">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num, idx) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setSpinNumIdx(idx)}
                          className={cn(
                            "h-6 w-6 rounded-md text-[10px] font-extrabold cursor-pointer",
                            spinNumIdx === idx
                              ? "bg-violet-700 text-white"
                              : "bg-white border border-slate-200 text-slate-600"
                          )}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setSpinNumIdx((p) => (p + 1 + Math.floor(Math.random() * 7)) % 8)
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-[10px] font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
                    >
                      <Shuffle className="h-3 w-3" />
                      {t({ mr: "फिरवा", semi: "Spin", en: "Spin" })}
                    </button>
                  </div>
                )}
              </div>
            )}

            {mode === "prob-scale" && (
              <div className="flex flex-wrap gap-1">
                {[
                  { idx: 0, lbl: "0..1 & Chit (p.125)" },
                  { idx: 1, lbl: "Basketball (Q2)" },
                  { idx: 2, lbl: "Kabaddi (Q14)" },
                ].map((opt) => (
                  <button
                    key={opt.idx}
                    type="button"
                    onClick={() => setScalePreset(opt.idx)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      scalePreset === opt.idx
                        ? "bg-violet-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    {opt.lbl}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg5-m4"
          href="/books/algebra/probability/probability-ps5/"
          title={{
            mr: "M4: संभाव्यता P(A), 5.4 व संकीर्ण ५",
            semi: "M4: P(A), 5.4 & PS 5",
            en: "M4: P(A), PS 5.4 & Problem Set 5",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg5-m4:${activeProblem.id}`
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
              { id: "sets", icon: ListChecks, label: t({ mr: "5.4 व संकीर्ण ५", semi: "5.4 & PS 5", en: "5.4 & PS 5" }) },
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
                  {step + 1} / {PROB_M4_CONCEPTS.length}
                </span>
                <div className="flex gap-1">
                  {PROB_M4_CONCEPTS.map((c, idx) => (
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
                {step < PROB_M4_CONCEPTS.length - 1 ? (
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
                    {t({ mr: "5.4 व संकीर्ण ५ सोडवा", semi: "Open 5.4 & PS 5", en: "PS 5.4 & PS 5" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 5.4, SOLVED EXAMPLES & PROBLEM SET 5 */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  { id: "set54", label: t({ mr: "सरावसंच 5.4", semi: "Set 5.4 (Q1–5)", en: "Set 5.4 (Q1–5)" }) },
                  { id: "examples", label: t({ mr: "सोडवलेली उदा.", semi: "Solved Ex (1–4)", en: "Solved Ex (1–4)" }) },
                  { id: "ps5", label: t({ mr: "संकीर्ण ५ (1–14)", semi: "PS 5 (Q1–14)", en: "PS 5 (Q1–14)" }) },
                  { id: "ps5-star", label: t({ mr: "Q15★, Q16★, 17", semi: "PS 5★ (Q15–17)", en: "PS 5★ (Q15–17)" }) },
                ] as { id: FilterCat; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "rounded-xl py-1.5 px-2 text-xs font-bold transition cursor-pointer truncate",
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
                  {t({ mr: "प्रश्न", semi: "Question", en: "Question" })} {quizIdx + 1} / {PROB_M4_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  {t({ mr: "प्रकरण ५ अंतिम चाचणी", semi: "Ch. 5 Final Checkpoint", en: "Ch. 5 Final Checkpoint" })}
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
                {quizIdx < PROB_M4_QUIZ.length - 1 ? (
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
                  <Link href="/books/algebra/probability/#challenge">
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      {t({
                        mr: "Ch. 5 60s चॅलेंज खेळा →",
                        semi: "Play Ch. 5 60s Challenge →",
                        en: "Play Chapter 5 Challenge →",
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
