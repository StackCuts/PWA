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
import { ProbEventsStageLoader } from "@/components/three/algebra/ProbEventsStageLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  PROB_M3_CONCEPTS,
  PROB_M3_PROBLEMS,
  PROB_M3_QUIZ,
  type ProbM3Mode,
} from "@/data/chapters/probability-m3";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set53" | "examples";

export default function ProbEventsSetsPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<ProbM3Mode>("subset-tray");

  const [subsetPreset, setSubsetPreset] = useState(0);
  const [diceEventPreset, setDiceEventPreset] = useState(0);
  const [commEventPreset, setCommEventPreset] = useState(0);
  const [eventTypePreset, setEventTypePreset] = useState(3);

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set53");
  const [selectedProblemId, setSelectedProblemId] = useState("ps53-q1-1");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = PROB_M3_CONCEPTS[step];
  const currentQ = PROB_M3_QUIZ[quizIdx];

  const filteredProblems = PROB_M3_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = PROB_M3_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
    if (idx === 0) setSubsetPreset(0);
    else if (idx === 1) setEventTypePreset(3);
    else if (idx === 2) setDiceEventPreset(0);
    else if (idx === 3) setCommEventPreset(0);
  };

  const handleSelectTab = (nextTab: DrawerTab) => {
    setTab(nextTab);
    if (nextTab === "sets" && activeProblem) {
      handleSelectProblem(activeProblem.id);
    }
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = PROB_M3_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      handleSelectProblem(first.id);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = PROB_M3_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      if (id === "ps53-q1-1") setEventTypePreset(3);
      else if (id === "ps53-q1-2") setDiceEventPreset(4);
      else if (id === "ps53-q1-3") setSubsetPreset(0);
      else if (id === "ps53-q1-4") setSubsetPreset(5);
      else if (id === "ps53-q1-5") setCommEventPreset(0);
      else if (id === "ps53-q1-6") setSubsetPreset(3);
      else if (id === "ex53-1-2") setSubsetPreset(0);
      else if (id === "ex53-3-4") setDiceEventPreset(0);
    }
  };

  const liveSummary = (() => {
    if (mode === "subset-tray") {
      return [
        "3 Coins ≥ 2 Heads ⇒ n(A) = 4",
        "3 Coins No Head {TTT} ⇒ n(B) = 1",
        "3 Coins 2nd Head ⇒ n(C) = 4",
        "Coin+Die H & Odd ⇒ n(A) = 3",
        "Coin+Die H/T & Even ⇒ n(B) = 6",
        "Digits {0..5} >50 ⇒ {51,52,53,54} (4/25)",
      ][subsetPreset];
    }
    if (mode === "dice-events") {
      return [
        "Ex.4(i) Sum Prime ⇒ n(E) = 15",
        "Ex.4(ii) Sum ÷5 ⇒ n(F) = 7",
        "Ex.4(iii) Sum=25 ⇒ ∅, n(G) = 0!",
        "Ex.4(iv) d1 < d2 ⇒ n(H) = 15",
        "5.3 Q1(2)A Sum ÷6 ⇒ n(A) = 6",
        "5.3 Q1(2)B Sum ≥ 10 ⇒ n(B) = 6",
        "5.3 Q1(2)C Doublets ⇒ n(C) = 6",
      ][diceEventPreset];
    }
    if (mode === "committee-network") {
      return [
        "≥ 1 Woman/Girl ⇒ 7 of 10",
        "1 Man + 1 Woman ⇒ 6 of 10",
        "Men/Boys Only ⇒ 3 of 10",
        "At Most 1 Girl ⇒ 9 of 10",
      ][commEventPreset];
    }
    return [
      "(i) Certain Event: A = S",
      "(ii) Impossible Event: A = ∅",
      "(iii) Simple Event: n(A) = 1",
      "(iv) Complement: Even vs Odd",
      "(v) Mutually Exclusive: A ∩ B = ∅",
      "(vi) Exhaustive: A ∪ B = S",
    ][eventTypePreset];
  })();

  return (
    <AppShell
      backHref="/books/algebra/probability/"
      title={t({
        mr: "मॉड्यूल ३: घटना A ⊆ S व सरावसंच 5.3",
        semi: "Module 3: Events & Subsets (Set 5.3)",
        en: "Module 3: Events & Practice Set 5.3",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh5Pills current={3} />

        {/* Interactive 3D Events & Subsets Lab */}
        <ProbEventsStageLoader
          mode={mode}
          subsetPreset={subsetPreset}
          diceEventPreset={diceEventPreset}
          commEventPreset={commEventPreset}
          eventTypePreset={eventTypePreset}
        />

        {/* Mode Switcher + Controls */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "subset-tray",
                  label: t({ mr: "घटना उपसंच A⊆S", semi: "Subset A ⊆ S", en: "Subset A ⊆ S" }),
                },
                {
                  id: "dice-events",
                  label: t({ mr: "२ फासे घटना (36)", semi: "2-Dice Events", en: "Dice Events" }),
                },
                {
                  id: "committee-network",
                  label: t({ mr: "3M+2W समिती (10)", semi: "3M+2W Pairs", en: "Committee" }),
                },
                {
                  id: "event-types",
                  label: t({ mr: "घटनेचे ६ प्रकार", semi: "6 Event Types", en: "6 Types" }),
                },
              ] as { id: ProbM3Mode; label: string }[]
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

            {mode === "subset-tray" && (
              <div className="flex flex-wrap gap-1">
                {[
                  { idx: 0, lbl: "3C ≥2H (4)" },
                  { idx: 1, lbl: "3C No H (1)" },
                  { idx: 2, lbl: "3C 2nd H (4)" },
                  { idx: 3, lbl: "C+D H&Odd (3)" },
                  { idx: 4, lbl: "C+D Even (6)" },
                  { idx: 5, lbl: "{0..5} >50 (4/25)" },
                ].map((opt) => (
                  <button
                    key={opt.idx}
                    type="button"
                    onClick={() => setSubsetPreset(opt.idx)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      subsetPreset === opt.idx
                        ? "bg-violet-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    {opt.lbl}
                  </button>
                ))}
              </div>
            )}

            {mode === "dice-events" && (
              <div className="flex flex-wrap gap-1">
                {[
                  { idx: 0, lbl: "Prime Sum (15)" },
                  { idx: 1, lbl: "Mult of 5 (7)" },
                  { idx: 2, lbl: "Sum=25 (0 ∅)" },
                  { idx: 3, lbl: "d1 < d2 (15)" },
                  { idx: 4, lbl: "Mult of 6 (6)" },
                  { idx: 5, lbl: "Sum ≥10 (6)" },
                  { idx: 6, lbl: "Same (6)" },
                ].map((opt) => (
                  <button
                    key={opt.idx}
                    type="button"
                    onClick={() => setDiceEventPreset(opt.idx)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      diceEventPreset === opt.idx
                        ? "bg-violet-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    {opt.lbl}
                  </button>
                ))}
              </div>
            )}

            {mode === "committee-network" && (
              <div className="flex flex-wrap gap-1">
                {[
                  { idx: 0, lbl: "A: ≥1W/G (7)" },
                  { idx: 1, lbl: "B: 1M+1W (6)" },
                  { idx: 2, lbl: "C: Men Only (3)" },
                  { idx: 3, lbl: "D: ≤1G (9)" },
                ].map((opt) => (
                  <button
                    key={opt.idx}
                    type="button"
                    onClick={() => setCommEventPreset(opt.idx)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      commEventPreset === opt.idx
                        ? "bg-violet-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    {opt.lbl}
                  </button>
                ))}
              </div>
            )}

            {mode === "event-types" && (
              <div className="flex flex-wrap gap-1">
                {[
                  { idx: 0, lbl: "Certain (S)" },
                  { idx: 1, lbl: "Impossible (∅)" },
                  { idx: 2, lbl: "Simple (1)" },
                  { idx: 3, lbl: "Complement A'" },
                  { idx: 4, lbl: "Mutually Excl." },
                  { idx: 5, lbl: "Exhaustive" },
                ].map((opt) => (
                  <button
                    key={opt.idx}
                    type="button"
                    onClick={() => setEventTypePreset(opt.idx)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      eventTypePreset === opt.idx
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
          moduleId="alg5-m3"
          href="/books/algebra/probability/events-sets/"
          title={{
            mr: "M3: घटना व संच (5.3)",
            semi: "M3: Events & Sets (5.3)",
            en: "M3: Events & Practice Set 5.3",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg5-m3:${activeProblem.id}`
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
              { id: "sets", icon: ListChecks, label: t({ mr: "सरावसंच 5.3", semi: "Set 5.3 & Ex", en: "Set 5.3 & Ex" }) },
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
                  {step + 1} / {PROB_M3_CONCEPTS.length}
                </span>
                <div className="flex gap-1">
                  {PROB_M3_CONCEPTS.map((c, idx) => (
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
                {step < PROB_M3_CONCEPTS.length - 1 ? (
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
                    {t({ mr: "सरावसंच 5.3 सोडवा", semi: "Open Set 5.3", en: "Practice Set 5.3" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 5.3 & SOLVED EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  { id: "set53", label: t({ mr: "सरावसंच 5.3 Q1(1–6)", semi: "Set 5.3 Q1(1–6)", en: "Set 5.3 Q1(1–6)" }) },
                  { id: "examples", label: t({ mr: "सोडवलेली उदा. (1–4)", semi: "Solved Ex. (1–4)", en: "Solved Ex. (1–4)" }) },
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
                  {t({ mr: "प्रश्न", semi: "Question", en: "Question" })} {quizIdx + 1} / {PROB_M3_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  {t({ mr: "प्रकरण ५ M3 चाचणी", semi: "Ch. 5 M3 Checkpoint", en: "Ch. 5 M3 Checkpoint" })}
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
                {quizIdx < PROB_M3_QUIZ.length - 1 ? (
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
                  <Link href="/books/algebra/probability/probability-ps5/">
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      {t({
                        mr: "M4: संभाव्यता व संकीर्ण ५ →",
                        semi: "Next: M4 P(A) & PS 5 →",
                        en: "Next: Module 4 (P(A) & PS 5) →",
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
