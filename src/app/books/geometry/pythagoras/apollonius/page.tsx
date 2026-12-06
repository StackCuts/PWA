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
import { PythagorasApolloniusStageLoader } from "@/components/three/pythagoras/PythagorasApolloniusStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  PYTHAGORAS_M3_CONCEPTS,
  PYTHAGORAS_M3_PROBLEMS,
  PYTHAGORAS_M3_QUIZ,
  type PythagorasM3Mode,
} from "@/data/chapters/pythagoras-apollonius";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "ps22" | "examples";

export default function PythagorasApolloniusPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<PythagorasM3Mode>("apollonius");
  const [shift, setShift] = useState(0.45);
  const [showAdjust, setShowAdjust] = useState(false);
  const [step, setStep] = useState(0);

  // Practice Set 2.2 + Examples state
  const [category, setCategory] = useState<FilterCat>("ps22");
  const [selectedProblemId, setSelectedProblemId] = useState("ps22-q1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = PYTHAGORAS_M3_CONCEPTS[step];
  const currentQ = PYTHAGORAS_M3_QUIZ[quizIdx];

  const filteredProblems = PYTHAGORAS_M3_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = PYTHAGORAS_M3_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = PYTHAGORAS_M3_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
      setShift(first.presetShift);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = PYTHAGORAS_M3_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      setShift(found.presetShift);
    }
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/pythagoras"
      title={t({
        mr: "३. अपोलोनियस व सरावसंच 2.2",
        semi: "Module 3: Apollonius & Set 2.2",
        en: "Module 3: Applications, Apollonius & Set 2.2",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <PythagorasModulePills current={3} />

        {/* Top Interactive 3D Stage */}
        <PythagorasApolloniusStageLoader mode={mode} shift={shift} />

        {/* Compact Mode Switcher + Collapsible Slider */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "acute",
                  label: t({ mr: "लघुकोन (−)", semi: "Acute (−)", en: "Acute (−)" }),
                },
                {
                  id: "obtuse",
                  label: t({ mr: "विशालकोन (+)", semi: "Obtuse (+)", en: "Obtuse (+)" }),
                },
                {
                  id: "apollonius",
                  label: t({ mr: "अपोलोनियस", semi: "Apollonius", en: "Apollonius" }),
                },
                {
                  id: "rect-interior",
                  label: t({ mr: "आयत T (Q5★)", semi: "Rect T (Q5★)", en: "Rect T (Q5★)" }),
                },
              ] as { id: PythagorasM3Mode; label: string }[]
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
              {mode === "rect-interior"
                ? `Point T Shift = ${shift.toFixed(2)}`
                : mode === "apollonius"
                  ? "AB² + AC² = 2AM² + 2BM²"
                  : mode === "acute"
                    ? "− 2BC·DC (Acute)"
                    : "+ 2BC·CD (Obtuse)"}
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
            <div className="flex items-center gap-2.5 border-t border-slate-100 pt-2 text-[11px] font-bold text-slate-700">
              <span className="shrink-0">
                {mode === "rect-interior"
                  ? `T Position = ${shift.toFixed(1)}`
                  : `Apex Skew = ${shift.toFixed(1)}`}
              </span>
              <input
                type="range"
                min={-1.0}
                max={1.0}
                step={0.05}
                value={shift}
                onChange={(e) => setShift(Number(e.target.value))}
                aria-label="Triangle apex or T position slider"
                className="h-2 flex-1 accent-teal-600 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Real Offline Marathi + Semi-English Audio Guide */}
        <AudioGuideCard
          src="/audio/pythagoras/m3-apollonius.mp3"
          fallbackDuration="1:08"
          ariaLabel="Play Pythagoras Module 3 audio guide"
          title={t({
            mr: "ऑडिओ: उपयोजन, अपोलोनियस व 2.2",
            semi: "Audio Guide: Applications & Apollonius Theorem",
            en: "Audio Guide: Apollonius Theorem & Set 2.2",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“AB² + AC² = 2AM² + 2BM² — लघुकोनास (−) व विशालकोनास (+)...”",
            semi: "“Acute ला (−2BC·DC), Obtuse ला (+2BC·CD), व Median ला Apollonius...”",
            en: "“Use minus for acute, plus for obtuse, and AB²+AC² = 2AM²+2BM²...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="pyth-m3"
          href="/books/geometry/pythagoras/apollonius/"
          title={{
            mr: "पायथागोरस M3: अपोलोनियस व 2.2",
            semi: "Pythagoras M3: Apollonius & Set 2.2",
            en: "Pythagoras M3: Apollonius & Set 2.2",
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
                  mr: "सरावसंच 2.2",
                  semi: "Set 2.2 & Ex.",
                  en: "Set 2.2 & Ex.",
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
                    {PYTHAGORAS_M3_CONCEPTS.map((c, idx) => (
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
                    Pages 40–42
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
                  {step < PYTHAGORAS_M3_CONCEPTS.length - 1 ? (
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
                        mr: "सरावसंच 2.2 सोडवा →",
                        semi: "Solve Set 2.2 →",
                        en: "Solve Set 2.2 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SET 2.2 (Q1–Q5★) + SOLVED EXAMPLES */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      {
                        id: "ps22",
                        label: t({
                          mr: "सरावसंच 2.2 (सर्व ५)",
                          semi: "Practice 2.2 (Q1–5★)",
                          en: "Practice Set 2.2 (Q1–5★)",
                        }),
                      },
                      {
                        id: "examples",
                        label: t({
                          mr: "उदाहरणे (पान 40–42)",
                          semi: "Solved Proofs & Ex.",
                          en: "Solved Proofs & Ex.",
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
                    Question {quizIdx + 1} / {PYTHAGORAS_M3_QUIZ.length}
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
                          (i - 1 + PYTHAGORAS_M3_QUIZ.length) %
                          PYTHAGORAS_M3_QUIZ.length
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
                      setQuizIdx((i) => (i + 1) % PYTHAGORAS_M3_QUIZ.length);
                    }}
                  >
                    {quizIdx < PYTHAGORAS_M3_QUIZ.length - 1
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
          <Link href="/books/geometry/pythagoras/geometric-mean/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "मॉड्यूल २", semi: "Module 2", en: "Module 2" })}
            </Button>
          </Link>
          <Link href="/books/geometry/pythagoras/problem-set-2/">
            <Button className="w-full bg-teal-700 hover:bg-teal-800 text-xs">
              {t({
                mr: "पुढे: मॉड्यूल ४ →",
                semi: "Next: Module 4 →",
                en: "Next: Module 4 →",
              })}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
