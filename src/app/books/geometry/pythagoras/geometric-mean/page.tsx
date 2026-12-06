"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Eye,
  HelpCircle,
  ListChecks,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { PythagorasModulePills } from "@/components/chapters/PythagorasModulePills";
import { PythagorasMeanStageLoader } from "@/components/three/pythagoras/PythagorasMeanStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  PYTHAGORAS_M2_CONCEPTS,
  PYTHAGORAS_M2_PROBLEMS,
  PYTHAGORAS_M2_QUIZ,
  type PythagorasM2Mode,
} from "@/data/chapters/pythagoras-mean";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "ps21" | "examples";

export default function PythagorasGeometricMeanPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<PythagorasM2Mode>("right-sim");
  const [ps, setPs] = useState(9);
  const [sr, setSr] = useState(4);
  const [showAdjust, setShowAdjust] = useState(false);
  const [step, setStep] = useState(0);

  // Practice Set 2.1 + Examples state
  const [category, setCategory] = useState<FilterCat>("ps21");
  const [selectedProblemId, setSelectedProblemId] = useState("ps21-q2");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = PYTHAGORAS_M2_CONCEPTS[step];
  const currentQ = PYTHAGORAS_M2_QUIZ[quizIdx];

  const filteredProblems = PYTHAGORAS_M2_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = PYTHAGORAS_M2_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = PYTHAGORAS_M2_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
      setPs(first.presetLeft);
      setSr(first.presetRight);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = PYTHAGORAS_M2_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      setPs(found.presetLeft);
      setSr(found.presetRight);
    }
  };

  const qsVal = Math.sqrt(ps * sr);

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/pythagoras"
      title={t({
        mr: "२. भूमितीमध्य व प्रमेय सिद्धता",
        semi: "Module 2: Geometric Mean & Proofs",
        en: "Module 2: Geometric Mean & Pythagoras Proofs",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <PythagorasModulePills current={2} />

        {/* Top Interactive 3D Stage */}
        <PythagorasMeanStageLoader mode={mode} ps={ps} sr={sr} />

        {/* Compact Mode Switcher + Collapsible Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "right-sim",
                  label: t({ mr: "काटकोन समरूपता", semi: "Right ~ △s", en: "Right ~ △s" }),
                },
                {
                  id: "geom-mean",
                  label: t({ mr: "भूमितीमध्य", semi: "Geom. Mean", en: "Geom. Mean" }),
                },
                {
                  id: "pyth-proof",
                  label: t({ mr: "प्रमेय सिद्धता", semi: "Theorem Proof", en: "Theorem Proof" }),
                },
                {
                  id: "converse",
                  label: t({ mr: "व्यत्यास (SSS)", semi: "Converse SSS", en: "Converse SSS" }),
                },
              ] as { id: PythagorasM2Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
                  mode === m.id
                    ? "bg-teal-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-extrabold text-teal-800">
              PS={ps}, SR={sr} ⇒ QS={Number.isInteger(qsVal) ? qsVal : qsVal.toFixed(2)}
            </span>
            <button
              type="button"
              onClick={() => setShowAdjust((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="h-3 w-3" />
              {t({ mr: "स्लायडर", semi: "Adjust", en: "Adjust" })}
              <ChevronDown
                className={cn(
                  "h-3 w-3 transition-transform",
                  showAdjust && "rotate-180"
                )}
              />
            </button>
          </div>

          {showAdjust && (
            <div className="space-y-2 border-t border-slate-100 pt-2 text-[11px] font-bold text-slate-700">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "PS=9, SR=4 (QS=6)", l: 9, r: 4 },
                  { label: "PS=9, SR=16 (QS=12)", l: 9, r: 16 },
                  { label: "PS=10, SR=8 (4√5)", l: 10, r: 8 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setMode("geom-mean");
                      setPs(preset.l);
                      setSr(preset.r);
                    }}
                    className="rounded-lg border border-teal-200 bg-teal-50/70 px-2 py-0.5 text-[10px] font-bold text-teal-800 hover:bg-teal-100 cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <div className="flex justify-between">
                    <span>PS = {ps}</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={18}
                    step={1}
                    value={ps}
                    onChange={(e) => setPs(Number(e.target.value))}
                    aria-label="Hypotenuse segment PS slider"
                    className="h-2 w-full accent-teal-600 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <span>SR = {sr}</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={18}
                    step={0.5}
                    value={sr}
                    onChange={(e) => setSr(Number(e.target.value))}
                    aria-label="Hypotenuse segment SR slider"
                    className="h-2 w-full accent-sky-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Real Offline Marathi + Semi-English Audio Guide */}
        <AudioGuideCard
          src="/audio/pythagoras/m2-geometric-mean.mp3"
          fallbackDuration="1:06"
          ariaLabel="Play Pythagoras Module 2 audio guide"
          title={t({
            mr: "ऑडिओ: काटकोन समरूपता, भूमितीमध्य व सिद्धता",
            semi: "Audio Guide: Geometric Mean & Theorem Proofs",
            en: "Audio Guide: Right Similarity, Geometric Mean & Proofs",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“QS² = PS × SR — शिरोलंब नेहमी दोन्ही भागांचा भूमितीमध्य असतो...”",
            semi: "“△ADB ~ △BDC ~ △ABC ⇒ QS² = PS×SR व AB² + BC² = AC²...”",
            en: "“Use right-triangle similarity to prove QS² = PS·SR and Pythagoras...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="pyth-m2"
          href="/books/geometry/pythagoras/geometric-mean/"
          title={{
            mr: "पायथागोरस M2: भूमितीमध्य व सिद्धता",
            semi: "Pythagoras M2: Geometric Mean & Proofs",
            en: "Pythagoras M2: Geometric Mean & Proofs",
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
                label: t({ mr: "संकल्पना", semi: "Concepts", en: "Concepts" }),
              },
              {
                id: "sets" as DrawerTab,
                icon: ListChecks,
                label: t({
                  mr: "2.1 व उदाहरणे",
                  semi: "Set 2.1 & Ex.",
                  en: "Set 2.1 & Ex.",
                }),
              },
              {
                id: "quiz" as DrawerTab,
                icon: HelpCircle,
                label: t({ mr: "सराव", semi: "Quiz", en: "Quiz" }),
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
                      ? "bg-white text-teal-700 shadow-xs"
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
                    {PYTHAGORAS_M2_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectConcept(idx)}
                        className={cn(
                          "h-7 rounded-full px-2.5 text-xs font-bold transition cursor-pointer",
                          idx === step
                            ? "bg-teal-700 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        )}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    Pages 33–35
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
                    <div key={i} className="text-slate-950">
                      <MathFormula latex={f.latex} display />
                    </div>
                  ))}
                </div>

                {currentConcept.note && (
                  <p className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-[11px] font-semibold text-amber-900">
                    {t(currentConcept.note)}
                  </p>
                )}

                <div className="flex items-center justify-between pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={step === 0}
                    onClick={() => handleSelectConcept(Math.max(0, step - 1))}
                  >
                    {t({ mr: "मागे", semi: "Prev", en: "Prev" })}
                  </Button>
                  {step < PYTHAGORAS_M2_CONCEPTS.length - 1 ? (
                    <Button
                      size="sm"
                      className="bg-teal-700 hover:bg-teal-800"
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
                      className="bg-teal-700 hover:bg-teal-800"
                      onClick={() => setTab("sets")}
                    >
                      {t({
                        mr: "2.1 प्रश्न सोडवा →",
                        semi: "Solve Set 2.1 →",
                        en: "Solve Set 2.1 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SET 2.1 (Q2, Q3, Q7, Q9★) + SOLVED EX. 3, 4, 7 */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      {
                        id: "ps21",
                        label: t({
                          mr: "2.1 (Q2, Q3, Q7, Q9★)",
                          semi: "Set 2.1 (Q2,3,7,9★)",
                          en: "Set 2.1 (Q2,3,7,9★)",
                        }),
                      },
                      {
                        id: "examples",
                        label: t({
                          mr: "उदाहरणे (3, 4, 7)",
                          semi: "Solved Ex. (3, 4, 7)",
                          en: "Solved Ex. (3, 4, 7)",
                        }),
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
                          ? "bg-teal-700 text-white"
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
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-teal-700">
                      {activeProblem.code}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      {activeProblem.marks} Marks • Board Format
                    </Badge>
                  </div>
                  <p className="text-xs font-semibold leading-relaxed text-slate-800">
                    {t(activeProblem.prompt)}
                  </p>
                  <div className="pt-1 text-slate-950">
                    <MathFormula latex={activeProblem.statementLatex} display />
                  </div>
                </div>

                <div className="space-y-2">
                  {activeProblem.steps
                    .slice(0, revealedCount)
                    .map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-teal-200/80 bg-teal-50/50 p-2.5 space-y-1"
                      >
                        <p className="text-[11px] font-bold text-teal-900">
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
                    <MathFormula latex={activeProblem.answerLatex} display />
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
                        className="bg-teal-700 hover:bg-teal-800"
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
                        className="bg-teal-700 hover:bg-teal-800"
                        onClick={() => setTab("quiz")}
                      >
                        {t({
                          mr: "सराव क्विझ →",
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
                    Question {quizIdx + 1} / {PYTHAGORAS_M2_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    SSC Board MCQ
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
                            "cursor-pointer border-slate-200 bg-white text-slate-800 hover:border-teal-300 hover:bg-teal-50/40",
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
                  <div className="rounded-2xl border border-teal-200 bg-teal-50/80 p-3 space-y-1.5">
                    <p className="text-xs font-bold text-teal-900">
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
                          (i - 1 + PYTHAGORAS_M2_QUIZ.length) %
                          PYTHAGORAS_M2_QUIZ.length
                      );
                    }}
                  >
                    {t({ mr: "मागील", semi: "Prev", en: "Prev" })}
                  </Button>
                  <Button
                    size="sm"
                    className="bg-teal-700 hover:bg-teal-800"
                    onClick={() => {
                      setSelectedOption(null);
                      setQuizIdx((i) => (i + 1) % PYTHAGORAS_M2_QUIZ.length);
                    }}
                  >
                    {quizIdx < PYTHAGORAS_M2_QUIZ.length - 1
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
          <Link href="/books/geometry/pythagoras/triplets-special/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "मॉड्यूल १", semi: "Module 1", en: "Module 1" })}
            </Button>
          </Link>
          <Link href="/books/geometry/pythagoras/apollonius/">
            <Button className="w-full bg-teal-700 hover:bg-teal-800 text-xs">
              {t({
                mr: "पुढे: मॉड्यूल ३ →",
                semi: "Next: Module 3 →",
                en: "Next: Module 3 →",
              })}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
