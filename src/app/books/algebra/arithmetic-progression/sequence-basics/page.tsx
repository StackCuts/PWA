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
import { ApSequenceStageLoader } from "@/components/three/algebra/ApSequenceStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  ALG3_M1_CONCEPTS,
  ALG3_M1_PROBLEMS,
  ALG3_M1_QUIZ,
  type Alg3M1Mode,
} from "@/data/chapters/arithmetic-progression";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set31" | "examples";

export default function ApSequenceBasicsPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<Alg3M1Mode>("step-staircase");

  // Always-visible slider states for all 4 interactive 3D modes
  const [patternN, setPatternN] = useState(4);
  const [apA, setApA] = useState(-3);
  const [apD, setApD] = useState(4);
  const [compareIdx, setCompareIdx] = useState(0);
  const [compareTerms, setCompareTerms] = useState(5);
  const [ledgerMonth, setLedgerMonth] = useState(6);
  const [step, setStep] = useState(0);

  // Set 3.1 + Textbook Examples & Activities
  const [category, setCategory] = useState<FilterCat>("set31");
  const [selectedProblemId, setSelectedProblemId] = useState("ps31-q1-1to4");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = ALG3_M1_CONCEPTS[step];
  const currentQ = ALG3_M1_QUIZ[quizIdx];

  const filteredProblems = ALG3_M1_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = ALG3_M1_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = ALG3_M1_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = ALG3_M1_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  const seqPreview = Array.from({ length: 4 }, (_, i) => apA + i * apD).join(
    ", "
  );

  return (
    <AppShell
      backHref="/books/algebra/arithmetic-progression/"
      title={t({
        mr: "मॉड्यूल १: क्रमिका व सामान्य फरक (3.1)",
        semi: "Module 1: Sequence, A.P. & Set 3.1",
        en: "Module 1: Sequence, A.P. & Set 3.1",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh3Pills current={1} />

        {/* Interactive 3D A.P. Sequence & Staircase Stage */}
        <ApSequenceStageLoader
          mode={mode}
          patternN={patternN}
          apA={apA}
          apD={apD}
          compareIdx={compareIdx}
          compareTerms={compareTerms}
          ledgerMonth={ledgerMonth}
        />

        {/* Mode Switcher + Always-Visible Interactive Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "pattern-blocks",
                  label: t({ mr: "आकृतीबंध (p.55)", semi: "Patterns (p.55)", en: "Patterns (p.55)" }),
                },
                {
                  id: "step-staircase",
                  label: t({ mr: "पायऱ्या फरक d", semi: "Step Diff (a, d)", en: "Staircase (a, d)" }),
                },
                {
                  id: "ap-vs-gp",
                  label: t({ mr: "A.P. vs G.P. कसोटी", semi: "A.P. vs Non-A.P.", en: "A.P. vs G.P." }),
                },
                {
                  id: "arifa-pranav",
                  label: t({ mr: "अरिफा व प्रणव", semi: "Arifa & Pranav", en: "Arifa & Pranav" }),
                },
              ] as { id: Alg3M1Mode; label: string }[]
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
                {mode === "pattern-blocks"
                  ? `Columns n=${patternN} ⇒ Circles=${2 * patternN - 1}, Triangles=${3 * patternN + 2}`
                  : mode === "step-staircase"
                    ? `A.P.: ${seqPreview}, ... (d = ${apD >= 0 ? `+${apD}` : apD})`
                    : mode === "ap-vs-gp"
                      ? `Dataset ${compareIdx + 1}/4 (${compareTerms} terms visible)`
                      : `Month ${ledgerMonth}: Arifa ₹${ledgerMonth * 100} | Pranav ₹${Math.max(0, 10000 - (ledgerMonth - 1) * 1000)}`}
              </span>

              {mode === "step-staircase" && (
                <div className="flex items-center gap-1 flex-wrap">
                  {[
                    { label: "d>0", a: 2, d: 2 },
                    { label: "d<0", a: 8, d: -3 },
                    { label: "d=0", a: 4, d: 0 },
                    { label: "-7,-4,-1...", a: -7, d: 3 },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setApA(p.a);
                        setApD(p.d);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        apA === p.a && apD === p.d
                          ? "bg-sky-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "ap-vs-gp" && (
                <div className="flex items-center gap-1 flex-wrap">
                  {[
                    { idx: 0, label: "A.P. (+3)" },
                    { idx: 1, label: "1,1,2,2 ✗" },
                    { idx: 2, label: "Meera G.P. (×2)" },
                    { idx: 3, label: "Cubes n³" },
                  ].map((ds) => (
                    <button
                      key={ds.idx}
                      type="button"
                      onClick={() => setCompareIdx(ds.idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        compareIdx === ds.idx
                          ? "bg-sky-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {ds.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {mode === "pattern-blocks" && (
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="m1-pattern-n"
                  className="shrink-0 text-slate-600"
                >
                  {t({ mr: "स्तंभ संख्या (n)", semi: "Pattern Columns n", en: "Columns (n)" })}
                </label>
                <input
                  id="m1-pattern-n"
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={patternN}
                  onChange={(e) => setPatternN(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-10 text-right tabular-nums">{patternN}</span>
              </div>
            )}

            {mode === "step-staircase" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="m1-ap-a" className="shrink-0 text-slate-600">
                    a ({apA})
                  </label>
                  <input
                    id="m1-ap-a"
                    type="range"
                    min={-8}
                    max={8}
                    step={1}
                    value={apA}
                    onChange={(e) => setApA(Number(e.target.value))}
                    className="flex-1 accent-sky-700"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="m1-ap-d" className="shrink-0 text-slate-600">
                    d ({apD >= 0 ? `+${apD}` : apD})
                  </label>
                  <input
                    id="m1-ap-d"
                    type="range"
                    min={-4}
                    max={4}
                    step={1}
                    value={apD}
                    onChange={(e) => setApD(Number(e.target.value))}
                    className="flex-1 accent-sky-700"
                  />
                </div>
              </div>
            )}

            {mode === "ap-vs-gp" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m1-cmp-terms" className="shrink-0 text-slate-600">
                  {t({ mr: "पदांची संख्या", semi: "Visible Terms", en: "Visible Terms" })}
                </label>
                <input
                  id="m1-cmp-terms"
                  type="range"
                  min={3}
                  max={5}
                  step={1}
                  value={compareTerms}
                  onChange={(e) => setCompareTerms(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-10 text-right tabular-nums">{compareTerms}</span>
              </div>
            )}

            {mode === "arifa-pranav" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m1-ledger-m" className="shrink-0 text-slate-600">
                  {t({ mr: "महिना (१–१२)", semi: "Month (1–12)", en: "Month (1–12)" })}
                </label>
                <input
                  id="m1-ledger-m"
                  type="range"
                  min={1}
                  max={12}
                  step={1}
                  value={ledgerMonth}
                  onChange={(e) => setLedgerMonth(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-10 text-right tabular-nums">M{ledgerMonth}</span>
              </div>
            )}
          </div>
        </div>

        {/* Audio Explanation */}
        <AudioGuideCard
          src="/audio/algebra/ch3-m1-sequence-ap.mp3"
          fallbackDuration="1:12"
          title={t({
            mr: "क्रमिका व अंकगणिती श्रेढी (मराठी ऑडिओ गाईड)",
            semi: "Sequence & Common Diff d (Marathi Audio Guide)",
            en: "Sequence & A.P. Definition (Marathi Voice Guide)",
          })}
          idleSubtitle={t({
            mr: "आकृतीबंध, d ची चिन्हे व सरावसंच 3.1 समजावून ऐका",
            semi: "Tap to hear Sequence patterns & Set 3.1 guide",
            en: "Tap to play Marathi voice guide for Module 1",
          })}
          playingSubtitle={t({
            mr: "ऑडिओ सुरू आहे — स्लायडर्स हलवून तपासा",
            semi: "Playing audio — move 3D sliders above as you listen",
            en: "Playing guide — drag 3D sliders to follow along",
          })}
        />

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg3-m1"
          href="/books/algebra/arithmetic-progression/sequence-basics/"
          title={{
            mr: "M1: क्रमिका व सरावसंच 3.1",
            semi: "M1: Sequence, A.P. & Set 3.1",
            en: "M1: Sequence, A.P. & Set 3.1",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg3-m1:${activeProblem.id}`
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

        {/* Bottom Interactive Drawer */}
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
          {(
            [
              {
                id: "concepts",
                icon: BookOpen,
                label: t({ mr: "संकल्पना", semi: "Concepts", en: "Concepts" }),
              },
              {
                id: "sets",
                icon: ListChecks,
                label: t({ mr: "सरावसंच 3.1", semi: "Set 3.1 & Ex", en: "Set 3.1 & Ex" }),
              },
              {
                id: "quiz",
                icon: HelpCircle,
                label: t({ mr: "सराव चाचणी", semi: "Quiz (4)", en: "Quiz (4)" }),
              },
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
                  {step + 1} / {ALG3_M1_CONCEPTS.length}
                </span>
                <div className="flex gap-1">
                  {ALG3_M1_CONCEPTS.map((c, idx) => (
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
                {step < ALG3_M1_CONCEPTS.length - 1 ? (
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
                    {t({ mr: "सरावसंच 3.1 सोडवा", semi: "Open Set 3.1", en: "Practice Set 3.1" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: PRACTICE SET 3.1 + EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  { id: "set31", label: t({ mr: "सरावसंच 3.1 (Q1–3)", semi: "Set 3.1 (Q1–Q3)", en: "Set 3.1 (Q1–Q3)" }) },
                  { id: "examples", label: t({ mr: "कृती व उदा. (1–2)", semi: "Act & Ex (1–2)", en: "Examples & Act." }) },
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
                  Question {quizIdx + 1} / {ALG3_M1_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  Ch. 3 M1 Checkpoint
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
                {quizIdx < ALG3_M1_QUIZ.length - 1 ? (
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
                  <Link href="/books/algebra/arithmetic-progression/nth-term/">
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      {t({
                        mr: "M2: n वे पद tₙ →",
                        semi: "Next: M2 nth Term tn →",
                        en: "Next: Module 2 (nth Term) →",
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
