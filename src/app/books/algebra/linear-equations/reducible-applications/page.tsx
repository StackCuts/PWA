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
  Trophy,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { AlgebraCh1Pills } from "@/components/chapters/AlgebraCh1Pills";
import { AlgApplicationsStageLoader } from "@/components/three/algebra/AlgApplicationsStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  ALG1_M4_CONCEPTS,
  ALG1_M4_PROBLEMS,
  ALG1_M4_QUIZ,
  type Alg1M4Mode,
} from "@/data/chapters/linear-applications";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set14" | "set15" | "ps1" | "examples";

export default function AlgebraReducibleApplicationsPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<Alg1M4Mode>("river-boat");
  const [streamY, setStreamY] = useState(4);
  const [showAdjust, setShowAdjust] = useState(false);
  const [step, setStep] = useState(0);

  // Sets 1.4, 1.5, Problem Set 1 (Q2–Q7★) & Solved Examples (pp. 16–29)
  const [category, setCategory] = useState<FilterCat>("set14");
  const [selectedProblemId, setSelectedProblemId] = useState("ps14-act-p16");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = ALG1_M4_CONCEPTS[step];
  const currentQ = ALG1_M4_QUIZ[quizIdx];

  const filteredProblems = ALG1_M4_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = ALG1_M4_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = ALG1_M4_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = ALG1_M4_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/algebra/linear-equations/"
      title={t({
        mr: "४. रूपांतरण (1.4), उपयोजन (1.5) व संकीर्ण १",
        semi: "Module 4: Reducible, 1.5 & Problem Set 1",
        en: "Module 4: Reducible, Applications & PS 1",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <AlgebraCh1Pills current={4} />

        {/* Top Interactive 3D Applications & River Boat Lab */}
        <AlgApplicationsStageLoader mode={mode} streamY={streamY} />

        {/* Mode Switcher + River Current Speed Slider */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "swap-1x",
                  label: t({ mr: "रूपांतर 1/x → m", semi: "1/x → m Gate", en: "1/x → m Gate" }),
                },
                {
                  id: "river-boat",
                  label: t({ mr: "नाव व प्रवाह (x±y)", semi: "River Boat ±y", en: "River Boat ±y" }),
                },
                {
                  id: "rect-sides",
                  label: t({ mr: "आयत बाजू (1.5 Q2)", semi: "Rect Sides Q2", en: "Rect Sides Q2" }),
                },
                {
                  id: "road-meet",
                  label: t({ mr: "३० किमी महामार्ग ★", semi: "30km Highway ★", en: "30km Highway ★" }),
                },
              ] as { id: Alg1M4Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
                  mode === m.id
                    ? "bg-indigo-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-extrabold text-indigo-800 truncate">
              {mode === "river-boat"
                ? `Stream y = ${streamY} ⇒ Down ${8 + streamY} km/h, Up ${Math.max(
                    1,
                    8 - streamY
                  )} km/h`
                : mode === "rect-sides"
                  ? "L: 2x+y+8 = 4x−y = 40  |  B: 2y = x+4 = 16"
                  : mode === "road-meet"
                    ? "Toward 20m: x+y = 90  |  Chase 3h: x−y = 10 ⇒ (50, 40)"
                    : "4/x + 5/y = 7 ⇒ 4m + 5n = 7 ⇒ m=3, n=-1"}
            </span>
            <button
              type="button"
              onClick={() => setShowAdjust((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="h-3 w-3" />
              {t({ mr: "प्रवाह y बदला", semi: "Stream y", en: "Stream y" })}
              <ChevronDown
                className={cn(
                  "h-3 w-3 transition-transform",
                  showAdjust && "rotate-180"
                )}
              />
            </button>
          </div>

          {showAdjust && (
            <div className="space-y-1.5 border-t border-slate-100 pt-2 text-[11px] font-bold text-slate-700">
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `पाण्याचा प्रवाह y = ${streamY} किमी/तास (पृ. २३ उदा. ३ साठी y = 4 निवडा)`,
                    semi: `River current speed y = ${streamY} km/hr (p.23 Ex.3 at y = 4):`,
                    en: `Water stream speed y = ${streamY} km/hr (Still boat x = 8 km/hr):`,
                  })}
                </span>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={streamY}
                  onChange={(e) => {
                    setMode("river-boat");
                    setStreamY(Number(e.target.value));
                  }}
                  aria-label="River stream current speed y slider"
                  className="h-2 accent-indigo-600 cursor-pointer"
                />
              </label>
            </div>
          )}
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/m4-applications-ps1.mp3"
          fallbackDuration="1:24"
          ariaLabel="Play Algebra Chapter 1 Module 4 audio guide"
          title={t({
            mr: "ऑडिओ: रूपांतरण (1.4), उपयोजन (1.5) व संकीर्ण १",
            semi: "Audio Guide: 1/x → m, Word Models & Problem Set 1",
            en: "Audio Guide: Reducible Equations & Applications",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“1/x = m माना, प्रवाहाचा वेग x ± y, आयत बाजू व 1 टन = 1000 किग्रॅ...”",
            semi: "“Substitute m=1/x; downstream x+y vs upstream x−y; unit conversion & checks...”",
            en: "“Substitution 1/x=m, boat downstream x+y vs upstream x−y, word problems...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="alg1-m4"
          href="/books/algebra/linear-equations/reducible-applications/"
          title={{
            mr: "बीजगणित M4: रूपांतरण, 1.5 व संकीर्ण 1",
            semi: "Algebra M4: Sets 1.4, 1.5 & PS 1",
            en: "Algebra M4: Reducible & Applications",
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
                  mr: "1.4, 1.5 व संकीर्ण",
                  semi: "1.4, 1.5 & PS1",
                  en: "Sets & PS1",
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
                    "flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition cursor-pointer truncate px-1",
                    active
                      ? "bg-white text-indigo-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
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
                    {ALG1_M4_CONCEPTS.map((c, idx) => (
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
                    Pages 16–29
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
                  {step < ALG1_M4_CONCEPTS.length - 1 ? (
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
                        mr: "सराव 1.4–PS1 सोडवा →",
                        semi: "Solve Sets 1.4–PS1 →",
                        en: "Solve Sets & PS1 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: SETS 1.4, 1.5, EXAMPLES & COMPLETE PROBLEM SET 1 */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      {
                        id: "set14",
                        label: t({ mr: "सराव 1.4 (सर्व 5)", semi: "Set 1.4 (5 Qs)", en: "Set 1.4 (5 Qs)" }),
                      },
                      {
                        id: "set15",
                        label: t({ mr: "सराव 1.5 (सर्व 6)", semi: "Set 1.5 (6 Qs)", en: "Set 1.5 (6 Qs)" }),
                      },
                      {
                        id: "ps1",
                        label: t({ mr: "संकीर्ण १ (Q2–Q7★)", semi: "Problem Set 1", en: "Problem Set 1" }),
                      },
                      {
                        id: "examples",
                        label: t({ mr: "उदा. व कृती (pp.17–25)", semi: "Examples (pp.17–25)", en: "Examples (pp.17–25)" }),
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
                    Question {quizIdx + 1} / {ALG1_M4_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Sets 1.4, 1.5 &amp; PS 1 MCQs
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
                          (i - 1 + ALG1_M4_QUIZ.length) % ALG1_M4_QUIZ.length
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
                      setQuizIdx((i) => (i + 1) % ALG1_M4_QUIZ.length);
                    }}
                  >
                    {quizIdx < ALG1_M4_QUIZ.length - 1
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
          <Link href="/books/algebra/linear-equations/cramer-determinants/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "मागे: M3 क्रेमर", semi: "Prev: M3", en: "Prev: M3" })}
            </Button>
          </Link>
          <Link href="/books/algebra/linear-equations/#challenge">
            <Button className="w-full text-xs bg-emerald-700 hover:bg-emerald-800 text-white">
              <Trophy className="h-3.5 w-3.5" />
              {t({ mr: "Ch.1 गेम खेळा ✓", semi: "Ch.1 Complete ✓", en: "Ch.1 Sprint ✓" })}
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
