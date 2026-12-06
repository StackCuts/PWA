"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Eye,
  HelpCircle,
  ListChecks,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { CircleModulePills } from "@/components/chapters/CircleModulePills";
import { CircleSet3StageLoader } from "@/components/three/circle/CircleSet3StageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  CIRCLE_M4_CONCEPTS,
  CIRCLE_M4_PROBLEMS,
  CIRCLE_M4_QUIZ,
  type CircleM4Mode,
} from "@/data/chapters/circle-set3";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "q2-12" | "q13-19" | "q20-25";

export default function CircleProblemSet3Page() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<CircleM4Mode>("q6-touching-ms");
  const [param, setParam] = useState(2.5);
  const [showAdjust, setShowAdjust] = useState(false);
  const [step, setStep] = useState(0);

  // All 24 subjective Problem Set 3 questions (Q2–Q25★)
  const [category, setCategory] = useState<FilterCat>("q2-12");
  const [selectedProblemId, setSelectedProblemId] = useState("ps3-q6");
  const [revealedCount, setRevealedCount] = useState(1);

  // All 10 Official Problem Set 3 MCQs
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = CIRCLE_M4_CONCEPTS[step];
  const currentQ = CIRCLE_M4_QUIZ[quizIdx];

  const filteredProblems = CIRCLE_M4_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleModeChange = (nextMode: CircleM4Mode) => {
    setMode(nextMode);
    if (nextMode === "q6-touching-ms") {
      setParam((v) => Number(Math.max(2.0, Math.min(4.0, v)).toFixed(1)));
    }
  };

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = CIRCLE_M4_CONCEPTS[idx]?.linkedMode;
    if (lm) handleModeChange(lm);
  };

  const applyProblemPreset = (prob: (typeof CIRCLE_M4_PROBLEMS)[number]) => {
    handleModeChange(prob.presetMode);
    if (prob.presetMode === "q6-touching-ms") {
      setParam(Number(Math.max(2.0, Math.min(4.0, prob.presetParam)).toFixed(1)));
    }
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = CIRCLE_M4_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      applyProblemPreset(first);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = CIRCLE_M4_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) applyProblemPreset(found);
  };

  const rSmall = Number(Math.max(2.0, Math.min(4.0, param)).toFixed(1));
  const mnVal = Number((9 - rSmall).toFixed(1));
  const msVal = Math.sqrt(Math.max(0, mnVal * mnVal - rSmall * rSmall));

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/circle/"
      title={t({
        mr: "४. संपूर्ण संकीर्ण प्रश्नसंग्रह ३",
        semi: "Module 4: Complete Problem Set 3",
        en: "Module 4: Complete Problem Set 3",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <CircleModulePills current={4} />

        {/* Top Interactive 3D Stage */}
        <CircleSet3StageLoader mode={mode} param={param} />

        {/* Mode Switcher + Adjust Slider */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "q6-touching-ms",
                  label: t({ mr: "Q6 स्पर्शवर्तुळ", semi: "Q6 Touching", en: "Q6 Touching" }),
                },
                {
                  id: "q9-chord-radius",
                  label: t({ mr: "Q9 जीवा 4√3", semi: "Q9 Chord 4√3", en: "Q9 Chord 4√3" }),
                },
                {
                  id: "q22-common-tangent",
                  label: t({ mr: "Q22★ सामाईक स्पर्श", semi: "Q22★ Common Tan", en: "Q22★ Common Tan" }),
                },
                {
                  id: "q25-orthocentre",
                  label: t({ mr: "Q25★ अंतर्मध्य", semi: "Q25★ Incentre", en: "Q25★ Incentre" }),
                },
              ] as { id: CircleM4Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModeChange(m.id)}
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

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-extrabold text-sky-800">
              {mode === "q6-touching-ms"
                ? `R=9, r=${rSmall.toFixed(1)} ⇒ MN=${mnVal.toFixed(1)}, MS≈${msVal.toFixed(1)}`
                : mode === "q9-chord-radius"
                  ? "OQ = r/2, RQ = 6 ⇒ r = 4√3"
                  : mode === "q22-common-tangent"
                    ? "∠PRQ + ∠PSQ = 180°"
                    : "Orthocentre O = Incentre of △DEF"}
            </span>
            {mode === "q6-touching-ms" && (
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
            )}
          </div>

          {showAdjust && mode === "q6-touching-ms" && (
            <div className="flex items-center gap-2.5 border-t border-slate-100 pt-2 text-[11px] font-bold text-slate-700">
              <span className="shrink-0">r = {rSmall.toFixed(1)} cm</span>
              <input
                type="range"
                min={2.0}
                max={4.0}
                step={0.1}
                value={rSmall}
                onChange={(e) => setParam(Number(e.target.value))}
                aria-label="Q6 inner circle radius slider"
                className="h-2 flex-1 accent-sky-600 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/circle/m4-problem-set-3.mp3"
          fallbackDuration="1:21"
          ariaLabel="Play Circle Module 4 audio guide"
          title={t({
            mr: "ऑडिओ: संकीर्ण प्रश्नसंग्रह ३ व HOTS सिद्धता",
            semi: "Audio Guide: Problem Set 3 (Q1–Q25★ HOTS)",
            en: "Audio Guide: Problem Set 3 Complete",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“Q5 समभुज, Q6 2:1, Q22★ सामाईक जीवा व Q25★ अंतर्मध्य...”",
            semi: "“Rhombus Q5, 2:1 Q6, Common Chord Q22★ & Incentre Q25★...”",
            en: "“Rhombus Q5, 2:1 Q6, common chord HOTS & orthocentre Q25★...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="circle-m4"
          href="/books/geometry/circle/problem-set-3/"
          title={{
            mr: "वर्तुळ M4: संकीर्ण प्रश्नसंग्रह ३",
            semi: "Circle M4: Problem Set 3 (Q1–Q25★)",
            en: "Circle M4: Problem Set 3",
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
                label: t({ mr: "HOTS पॅटर्न", semi: "HOTS Guide", en: "HOTS Guide" }),
              },
              {
                id: "sets" as DrawerTab,
                icon: ListChecks,
                label: t({
                  mr: "Q2–Q25★ (24)",
                  semi: "Q2–Q25★ (24)",
                  en: "Q2–Q25★ (24)",
                }),
              },
              {
                id: "quiz" as DrawerTab,
                icon: HelpCircle,
                label: t({ mr: "Q1 (10 MCQ)", semi: "10 MCQs", en: "10 MCQs" }),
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
                      ? "bg-white text-sky-700 shadow-xs"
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
                    {CIRCLE_M4_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectConcept(idx)}
                        className={cn(
                          "h-7 rounded-full px-2.5 text-xs font-bold transition cursor-pointer",
                          idx === step
                            ? "bg-sky-700 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        )}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    Pages 83–90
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

                <div className="flex items-center justify-between pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={step === 0}
                    onClick={() => handleSelectConcept(Math.max(0, step - 1))}
                  >
                    {t({ mr: "मागे", semi: "Prev", en: "Prev" })}
                  </Button>
                  {step < CIRCLE_M4_CONCEPTS.length - 1 ? (
                    <Button
                      size="sm"
                      className="bg-sky-700 hover:bg-sky-800"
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
                      className="bg-sky-700 hover:bg-sky-800"
                      onClick={() => setTab("sets")}
                    >
                      {t({
                        mr: "Q2–Q25★ सोडवा →",
                        semi: "Solve Q2–Q25★ →",
                        en: "Solve Q2–Q25★ →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: ALL 24 SUBJECTIVE QUESTIONS (Q2–Q25★) */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      {
                        id: "q2-12",
                        label: t({ mr: "Q2–Q12★ (11)", semi: "Q2–Q12★ (11)", en: "Q2–Q12★ (11)" }),
                      },
                      {
                        id: "q13-19",
                        label: t({ mr: "Q13–Q19 (7)", semi: "Q13–Q19 (7)", en: "Q13–Q19 (7)" }),
                      },
                      {
                        id: "q20-25",
                        label: t({ mr: "Q20–Q25★ (6)", semi: "Q20–Q25★ HOTS", en: "Q20–Q25★ (6)" }),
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
                          ? "bg-sky-700 text-white"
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
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-sky-700">
                      Problem Set 3 • {activeProblem.code}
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
                        className="rounded-xl border border-sky-200/80 bg-sky-50/50 p-2.5 space-y-1"
                      >
                        <p className="text-[11px] font-bold text-sky-900">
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
                        className="bg-sky-700 hover:bg-sky-800"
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
                        className="bg-sky-700 hover:bg-sky-800"
                        onClick={() => setTab("quiz")}
                      >
                        {t({
                          mr: "10 बोर्ड MCQs सोडवा →",
                          semi: "Try 10 MCQs →",
                          en: "Try 10 MCQs →",
                        })}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: ALL 10 OFFICIAL PS 3 MCQs */}
            {tab === "quiz" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-700">
                    Question {quizIdx + 1} / {CIRCLE_M4_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Official PS 3 Q1(1–10)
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
                            "cursor-pointer border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40",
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
                  <div className="rounded-2xl border border-sky-200 bg-sky-50/80 p-3 space-y-1.5">
                    <p className="text-xs font-bold text-sky-900">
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
                          (i - 1 + CIRCLE_M4_QUIZ.length) %
                          CIRCLE_M4_QUIZ.length
                      );
                    }}
                  >
                    {t({ mr: "मागील", semi: "Prev", en: "Prev" })}
                  </Button>
                  <Button
                    size="sm"
                    className="bg-sky-700 hover:bg-sky-800"
                    onClick={() => {
                      setSelectedOption(null);
                      setQuizIdx((i) => (i + 1) % CIRCLE_M4_QUIZ.length);
                    }}
                  >
                    {quizIdx < CIRCLE_M4_QUIZ.length - 1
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
          <Link href="/books/geometry/circle/tangent-secant-chords/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "मॉड्यूल ३", semi: "Module 3", en: "Module 3" })}
            </Button>
          </Link>
          <Link href="/books/geometry/circle/#challenge">
            <Button className="w-full bg-amber-600 hover:bg-amber-700 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {t({ mr: "चॅलेंज एरीना →", semi: "Challenge Arena →", en: "Challenge Arena →" })}
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
