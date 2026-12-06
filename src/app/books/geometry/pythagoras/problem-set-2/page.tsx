"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  HelpCircle,
  ListChecks,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { PythagorasModulePills } from "@/components/chapters/PythagorasModulePills";
import { PythagorasSet2StageLoader } from "@/components/three/pythagoras/PythagorasSet2StageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  PYTHAGORAS_M4_CONCEPTS,
  PYTHAGORAS_M4_PROBLEMS,
  PYTHAGORAS_M4_QUIZ,
  type PythagorasM4Mode,
} from "@/data/chapters/pythagoras-ps2";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "q2_6" | "q7_13" | "q14_18";

export default function PythagorasProblemSet2Page() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<PythagorasM4Mode>("equilateral-13");
  const [step, setStep] = useState(0);

  // Problem Set 2 state
  const [category, setCategory] = useState<FilterCat>("q2_6");
  const [selectedProblemId, setSelectedProblemId] = useState("ps2-q2-1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state (All 8 Official MCQs)
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = PYTHAGORAS_M4_CONCEPTS[step];
  const currentQ = PYTHAGORAS_M4_QUIZ[quizIdx];

  const filteredProblems = PYTHAGORAS_M4_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = PYTHAGORAS_M4_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = PYTHAGORAS_M4_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = PYTHAGORAS_M4_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/pythagoras"
      title={t({
        mr: "४. संपूर्ण संकीर्ण प्रश्नसंग्रह २",
        semi: "Module 4: Complete Problem Set 2",
        en: "Module 4: Complete Problem Set 2 (Q1–Q18★)",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <PythagorasModulePills current={4} />

        {/* Top Interactive 3D Problem Set 2 Pattern Explorer */}
        <PythagorasSet2StageLoader mode={mode} splitPct={50} />

        {/* Pattern Mode Switcher */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "equilateral-13",
                  label: t({ mr: "समभुज 1/3 (Q7,16★)", semi: "1/3 Base (Q7,16★)", en: "1/3 Base (Q7,16★)" }),
                },
                {
                  id: "trapezium-15",
                  label: t({ mr: "समलंब (Q15)", semi: "Trapezium (Q15)", en: "Trapezium (Q15)" }),
                },
                {
                  id: "centroid-21",
                  label: t({ mr: "मध्यगा 2:1 (Q14★)", semi: "Centroid (Q14★)", en: "Centroid (Q14★)" }),
                },
                {
                  id: "median-rights",
                  label: t({ mr: "काटकोन मध्यगा (Q11★)", semi: "Medians (Q11★)", en: "Medians (Q11★)" }),
                },
              ] as { id: PythagorasM4Mode; label: string }[]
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
        </div>

        {/* Real Offline Marathi + Semi-English Audio Guide */}
        <AudioGuideCard
          src="/audio/pythagoras/m4-problem-set-2.mp3"
          fallbackDuration="1:03"
          ariaLabel="Play Pythagoras Module 4 audio guide"
          title={t({
            mr: "ऑडिओ: संकीर्ण प्रश्नसंग्रह २ हाय-स्कोर ट्रिक्स",
            semi: "Audio Guide: Problem Set 2 HOTS & Tricks",
            en: "Audio Guide: Problem Set 2 Board Revision",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“समभुज 1/3 ⇒ QR/6 अंतर, समलंब ⇒ क्षेत्रफळ 192, व सेंट्रॉईड 2:1...”",
            semi: "“Equilateral QR/6 trick, Trapezium 192, Centroid 2:1 & 8 MCQs...”",
            en: "“Equilateral QR/6 trick, Trapezium area 192, Centroid 2:1 & Q1–Q18★...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="pyth-m4"
          href="/books/geometry/pythagoras/problem-set-2/"
          title={{
            mr: "पायथागोरस M4: संकीर्ण प्रश्नसंग्रह २",
            semi: "Pythagoras M4: Problem Set 2",
            en: "Pythagoras M4: Problem Set 2",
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
                label: t({ mr: "प्रमेय ट्रिक्स", semi: "HOTS Patterns", en: "HOTS Tricks" }),
              },
              {
                id: "sets" as DrawerTab,
                icon: ListChecks,
                label: t({
                  mr: "संकीर्ण 2 (Q2–18)",
                  semi: "PS 2 (Q2–18★)",
                  en: "PS 2 (Q2–18★)",
                }),
              },
              {
                id: "quiz" as DrawerTab,
                icon: HelpCircle,
                label: t({ mr: "8 MCQs (Q1)", semi: "8 MCQs (Q1)", en: "8 MCQs (Q1)" }),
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
            {/* TAB 1: HOTS PATTERNS */}
            {tab === "concepts" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    {PYTHAGORAS_M4_CONCEPTS.map((c, idx) => (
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
                    Pages 44–46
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
                  {step < PYTHAGORAS_M4_CONCEPTS.length - 1 ? (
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
                        mr: "सर्व प्रश्न सोडवा →",
                        semi: "Solve Q2–Q18★ →",
                        en: "Solve Q2–Q18★ →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: COMPLETE PROBLEM SET 2 (Q2–Q18★) */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      {
                        id: "q2_6",
                        label: t({ mr: "Q2(1–6)–Q6", semi: "Q2–Q6", en: "Q2–Q6" }),
                      },
                      {
                        id: "q7_13",
                        label: t({ mr: "Q7★–Q13", semi: "Q7★–Q13", en: "Q7★–Q13" }),
                      },
                      {
                        id: "q14_18",
                        label: t({ mr: "Q14★–Q18", semi: "Q14★–Q18", en: "Q14★–Q18" }),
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
                          mr: "8 बोर्ड MCQs →",
                          semi: "Try 8 MCQs →",
                          en: "Try 8 MCQs →",
                        })}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: ALL 8 PROBLEM SET 2 MCQs */}
            {tab === "quiz" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-700">
                    Question {quizIdx + 1} / {PYTHAGORAS_M4_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Problem Set 2 Q1({quizIdx + 1})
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
                          (i - 1 + PYTHAGORAS_M4_QUIZ.length) %
                          PYTHAGORAS_M4_QUIZ.length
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
                      setQuizIdx((i) => (i + 1) % PYTHAGORAS_M4_QUIZ.length);
                    }}
                  >
                    {quizIdx < PYTHAGORAS_M4_QUIZ.length - 1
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
          <Link href="/books/geometry/pythagoras/apollonius/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "मॉड्यूल ३", semi: "Module 3", en: "Module 3" })}
            </Button>
          </Link>
          <Link href="/books/geometry/pythagoras/#challenge">
            <Button className="w-full bg-teal-700 hover:bg-teal-800 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {t({
                mr: "प्रकरण २ गेम चॅलेंज",
                semi: "Ch. 2 Game Challenge",
                en: "Ch. 2 Game Challenge",
              })}
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
