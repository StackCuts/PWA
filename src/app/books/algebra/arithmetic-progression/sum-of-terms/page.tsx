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
import { ApSumGaussStageLoader } from "@/components/three/algebra/ApSumGaussStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  ALG3_M3_CONCEPTS,
  ALG3_M3_PROBLEMS,
  ALG3_M3_QUIZ,
  type Alg3M3Mode,
} from "@/data/chapters/arithmetic-m3";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set33" | "examples";

function toSub(val: number): string {
  const map = "₀₁₂₃₄₅₆₇₈₉";
  return String(val)
    .split("")
    .map((ch) => (ch >= "0" && ch <= "9" ? map[Number(ch)] : ch))
    .join("");
}

export default function ApSumOfTermsPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<Alg3M3Mode>("gauss-pairing");

  const [gaussN, setGaussN] = useState(6);
  const [mergePct, setMergePct] = useState(75);
  const [tileN, setTileN] = useState(4);
  const [tileKind, setTileKind] = useState<"odd" | "even">("odd");
  const [actStep, setActStep] = useState(17);
  const [symD, setSymD] = useState(5);
  const [symPreset, setSymPreset] = useState<"q7" | "q6">("q7");
  const [step, setStep] = useState(0);

  const [category, setCategory] = useState<FilterCat>("set33");
  const [selectedProblemId, setSelectedProblemId] = useState("ps33-q1-q2");
  const [revealedCount, setRevealedCount] = useState(1);

  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = ALG3_M3_CONCEPTS[step];
  const currentQ = ALG3_M3_QUIZ[quizIdx];

  const filteredProblems = ALG3_M3_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = ALG3_M3_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = ALG3_M3_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = ALG3_M3_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  return (
    <AppShell
      backHref="/books/algebra/arithmetic-progression/"
      title={t({
        mr: "मॉड्यूल ३: गाऊस बेरीज Sₙ व सरावसंच 3.3",
        semi: "Module 3: Sum of Terms Sₙ & Set 3.3",
        en: "Module 3: Gauss Sum Sₙ & Set 3.3",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh3Pills current={3} />

        {/* Interactive 3D Gauss Doubling & Tile Lab */}
        <ApSumGaussStageLoader
          mode={mode}
          gaussN={gaussN}
          mergePct={mergePct}
          tileN={tileN}
          tileKind={tileKind}
          actStep={actStep}
          symD={symD}
          symPreset={symPreset}
        />

        {/* Mode Switcher + Always-Visible Interactive Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "gauss-pairing",
                  label: t({ mr: "गाऊस लॉक 2Sn", semi: "Gauss Lock 2Sn", en: "Gauss 2Sn Lock" }),
                },
                {
                  id: "odd-even-tiles",
                  label: t({ mr: "विषम n² व सम टाइल्स", semi: "Odd n² / Even", en: "Odd n² / Even" }),
                },
                {
                  id: "activity-flow",
                  label: t({ mr: "1..140 ÷ 4 जोडी", semi: "1..140 ÷4 Pairs", en: "Divisible Pairs" }),
                },
                {
                  id: "consecutive-sym",
                  label: t({ mr: "सममित तराजू Q7★", semi: "Symmetry Q7★", en: "Symmetry Balance" }),
                },
              ] as { id: Alg3M3Mode; label: string }[]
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
                {mode === "gauss-pairing"
                  ? `2·S${toSub(gaussN)} = ${gaussN}×${gaussN + 1} ⇒ S${toSub(gaussN)} = ${(gaussN * (gaussN + 1)) / 2}`
                  : mode === "odd-even-tiles"
                    ? tileKind === "odd"
                      ? `Odd Square ${tileN}×${tileN} = ${tileN * tileN}`
                      : `Even Rect ${tileN}×${tileN + 1} = ${tileN * (tileN + 1)}`
                    : mode === "activity-flow"
                      ? `Pairs ${actStep}/17 (n=${actStep * 2}) ⇒ Sum = ${actStep * 140}`
                      : symPreset === "q7"
                        ? `a = 9, d = ${symD} ⇒ (${9 - symD}, 9, ${9 + symD}) = 27`
                        : "Q6★: S₅₅ = 55×60 = 3300 ⇒ t₂₈ = 60"}
              </span>

              {mode === "odd-even-tiles" && (
                <div className="flex items-center gap-1">
                  {(["odd", "even"] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setTileKind(k)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        tileKind === k
                          ? "bg-sky-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {k === "odd" ? "Odd n²" : "Even n(n+1)"}
                    </button>
                  ))}
                </div>
              )}

              {mode === "consecutive-sym" && (
                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: "q7", label: "Q7★ (a−d,a,a+d)" },
                      { id: "q6", label: "Q6★ (S₅₅=3300)" },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSymPreset(p.id)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        symPreset === p.id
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

            {mode === "gauss-pairing" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <label htmlFor="m3-gauss-n" className="shrink-0 text-slate-600">
                    Terms n ({gaussN})
                  </label>
                  <input
                    id="m3-gauss-n"
                    type="range"
                    min={4}
                    max={8}
                    step={1}
                    value={gaussN}
                    onChange={(e) => setGaussN(Number(e.target.value))}
                    className="flex-1 accent-sky-700"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="m3-merge-pct" className="shrink-0 text-slate-600">
                    Fold &amp; Lock ({mergePct}%)
                  </label>
                  <input
                    id="m3-merge-pct"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={mergePct}
                    onChange={(e) => setMergePct(Number(e.target.value))}
                    className="flex-1 accent-sky-700"
                  />
                </div>
              </div>
            )}

            {mode === "odd-even-tiles" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m3-tile-n" className="shrink-0 text-slate-600">
                  Grid Size n ({tileN})
                </label>
                <input
                  id="m3-tile-n"
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={tileN}
                  onChange={(e) => setTileN(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
              </div>
            )}

            {mode === "activity-flow" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m3-act-step" className="shrink-0 text-slate-600">
                  {t({ mr: "जोड्या (1..17)", semi: "Pairs (1..17)", en: "140-Pairs (1..17)" })}
                </label>
                <input
                  id="m3-act-step"
                  type="range"
                  min={1}
                  max={17}
                  step={1}
                  value={actStep}
                  onChange={(e) => setActStep(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-16 text-right tabular-nums">{actStep}×140</span>
              </div>
            )}

            {mode === "consecutive-sym" && symPreset === "q7" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m3-sym-d" className="shrink-0 text-slate-600">
                  Spread d (1..5)
                </label>
                <input
                  id="m3-sym-d"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={symD}
                  onChange={(e) => setSymD(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-12 text-right tabular-nums">
                  d={symD}
                  {symD === 5 ? "★" : ""}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch3-m3-sum-gauss.mp3"
          fallbackDuration="1:07"
          title={t({
            mr: "गाऊस बेरीज Sₙ व सरावसंच 3.3 (मराठी ऑडिओ गाईड)",
            semi: "Gauss Sum Sₙ & Set 3.3 (Marathi Audio Guide)",
            en: "Gauss Formula Sₙ & Set 3.3 (Marathi Voice Guide)",
          })}
          idleSubtitle={t({
            mr: "गाऊस युक्ती, विषम-सम सूत्रे व स्टार प्रश्नांचे स्पष्टीकरण ऐका",
            semi: "Tap to hear Gauss pairing, n² odd sum & Q6★–Q9★",
            en: "Tap to play Marathi voice guide for Module 3",
          })}
          playingSubtitle={t({
            mr: "ऑडिओ सुरू आहे — Fold स्लायडर 100% वर आणून लॉक पहा",
            semi: "Playing audio — slide Fold % to 100% above",
            en: "Playing guide — drag Fold slider to lock 2·Sn",
          })}
        />

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg3-m3"
          href="/books/algebra/arithmetic-progression/sum-of-terms/"
          title={{
            mr: "M3: गाऊस बेरीज व सरावसंच 3.3",
            semi: "M3: Gauss Sum Sn & Set 3.3",
            en: "M3: Gauss Sum Sn & Set 3.3",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg3-m3:${activeProblem.id}`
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
              { id: "sets", icon: ListChecks, label: t({ mr: "सरावसंच 3.3", semi: "Set 3.3 & Ex", en: "Set 3.3 & Ex" }) },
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
                  {step + 1} / {ALG3_M3_CONCEPTS.length}
                </span>
                <div className="flex gap-1">
                  {ALG3_M3_CONCEPTS.map((c, idx) => (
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
                  {t({ mr: "मागे", semi: "Prev", en: "Prev" })}
                </Button>
                {step < ALG3_M3_CONCEPTS.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-sky-700 hover:bg-sky-800"
                    onClick={() => handleSelectConcept(step + 1)}
                  >
                    {t({ mr: "पुढची पायरी", semi: "Next Step", en: "Next Step" })}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => setTab("sets")}
                  >
                    {t({ mr: "सरावसंच 3.3 सोडवा", semi: "Open Set 3.3", en: "Practice Set 3.3" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 3.3 + EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  { id: "set33", label: t({ mr: "सरावसंच 3.3 (Q1–9★)", semi: "Set 3.3 (Q1–Q9★)", en: "Set 3.3 (Q1–Q9★)" }) },
                  { id: "examples", label: t({ mr: "गाऊस व उदा. (1–4)", semi: "Gauss & Ex (1–4)", en: "Examples & Gauss" }) },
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
                      className="bg-sky-700 hover:bg-sky-800"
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
          <Card className="border-sky-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-sky-700">
                  Question {quizIdx + 1} / {ALG3_M3_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  Ch. 3 M3 Checkpoint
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
                  {t({ mr: "मागे", semi: "Prev", en: "Prev" })}
                </Button>
                {quizIdx < ALG3_M3_QUIZ.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-sky-700 hover:bg-sky-800"
                    onClick={() => {
                      setQuizIdx((q) => q + 1);
                      setSelectedOption(null);
                    }}
                  >
                    {t({ mr: "पुढचा प्रश्न", semi: "Next Question", en: "Next Question" })}
                  </Button>
                ) : (
                  <Link href="/books/algebra/arithmetic-progression/applications-ps3/">
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      {t({
                        mr: "M4: उपयोजन व संकीर्ण ३ →",
                        semi: "Next: M4 Apps & PS 3 →",
                        en: "Next: Module 4 (Apps & PS 3) →",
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
