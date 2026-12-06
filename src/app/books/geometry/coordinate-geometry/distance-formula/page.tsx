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
import { CoordinateModulePills } from "@/components/chapters/CoordinateModulePills";
import { CoordDistanceStageLoader } from "@/components/three/coordinate/CoordDistanceStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  COORD_M1_CONCEPTS,
  COORD_M1_PROBLEMS,
  COORD_M1_QUIZ,
  type CoordM1Mode,
} from "@/data/chapters/coordinate";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "ps51" | "examples";

export default function CoordinateDistanceFormulaPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<CoordM1Mode>("right-triangle");
  const [x1, setX1] = useState(-1);
  const [y1, setY1] = useState(1);
  const [x2, setX2] = useState(3);
  const [y2, setY2] = useState(4);
  const [showAdjust, setShowAdjust] = useState(false);
  const [step, setStep] = useState(0);

  // Practice Set 5.1 (Q1–Q8) + Solved Ex. 1–8
  const [category, setCategory] = useState<FilterCat>("ps51");
  const [selectedProblemId, setSelectedProblemId] = useState("ps51-q1a");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = COORD_M1_CONCEPTS[step];
  const currentQ = COORD_M1_QUIZ[quizIdx];

  const filteredProblems = COORD_M1_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = COORD_M1_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const applyProblemPreset = (prob: (typeof COORD_M1_PROBLEMS)[number]) => {
    setMode(prob.presetMode);
    if (prob.presetCoords) {
      setX1(prob.presetCoords.x1);
      setY1(prob.presetCoords.y1);
      setX2(prob.presetCoords.x2);
      setY2(prob.presetCoords.y2);
    }
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = COORD_M1_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      applyProblemPreset(first);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = COORD_M1_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) applyProblemPreset(found);
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/coordinate-geometry/"
      title={t({
        mr: "१. अंतराचे सूत्र व सरावसंच ५.१",
        semi: "Module 1: Distance Formula (5.1)",
        en: "Module 1: Distance Formula & Set 5.1",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <CoordinateModulePills current={1} />

        {/* Top Interactive 3D Stage */}
        <CoordDistanceStageLoader
          mode={mode}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
        />

        {/* Mode Switcher + Coordinate Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "right-triangle",
                  label: t({ mr: "पायथागोरस 3D", semi: "Distance XY", en: "Distance XY" }),
                },
                {
                  id: "collinear-test",
                  label: t({ mr: "एकरेषीय (Ex.2)", semi: "Collinear", en: "Collinear" }),
                },
                {
                  id: "square-check",
                  label: t({ mr: "चौरस (Ex.4)", semi: "Square Proof", en: "Square Proof" }),
                },
                {
                  id: "circumcentre",
                  label: t({ mr: "परिकेंद्र (Ex.6)", semi: "Circumcentre", en: "Circumcentre" }),
                },
              ] as { id: CoordM1Mode; label: string }[]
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
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-extrabold text-indigo-800">
              {`A(${x1}, ${y1}) • B(${x2}, ${y2}) ⇒ d = ${Math.hypot(x2 - x1, y2 - y1).toFixed(2)}`}
            </span>
            <button
              type="button"
              onClick={() => setShowAdjust((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="h-3 w-3" />
              {t({ mr: "बिंदू बदला", semi: "Adjust A, B", en: "Adjust A, B" })}
              <ChevronDown
                className={cn(
                  "h-3 w-3 transition-transform",
                  showAdjust && "rotate-180"
                )}
              />
            </button>
          </div>

          {showAdjust && (
            <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-2 text-[11px] font-bold text-slate-700">
              <label className="flex flex-col gap-1">
                <span>x₁ = {x1}</span>
                <input
                  type="range"
                  min={-8}
                  max={8}
                  step={1}
                  value={x1}
                  onChange={(e) => {
                    setMode("right-triangle");
                    setX1(Number(e.target.value));
                  }}
                  aria-label="x1 coordinate slider"
                  className="h-2 accent-indigo-600 cursor-pointer"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span>y₁ = {y1}</span>
                <input
                  type="range"
                  min={-8}
                  max={15}
                  step={1}
                  value={y1}
                  onChange={(e) => {
                    setMode("right-triangle");
                    setY1(Number(e.target.value));
                  }}
                  aria-label="y1 coordinate slider"
                  className="h-2 accent-indigo-600 cursor-pointer"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span>x₂ = {x2}</span>
                <input
                  type="range"
                  min={-8}
                  max={8}
                  step={1}
                  value={x2}
                  onChange={(e) => {
                    setMode("right-triangle");
                    setX2(Number(e.target.value));
                  }}
                  aria-label="x2 coordinate slider"
                  className="h-2 accent-indigo-600 cursor-pointer"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span>y₂ = {y2}</span>
                <input
                  type="range"
                  min={-8}
                  max={15}
                  step={1}
                  value={y2}
                  onChange={(e) => {
                    setMode("right-triangle");
                    setY2(Number(e.target.value));
                  }}
                  aria-label="y2 coordinate slider"
                  className="h-2 accent-indigo-600 cursor-pointer"
                />
              </label>
            </div>
          )}
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/coordinate/m1-distance-formula.mp3"
          fallbackDuration="1:18"
          ariaLabel="Play Coordinate Geometry Module 1 audio guide"
          title={t({
            mr: "ऑडिओ: अंतराचे सूत्र व सरावसंच ५.१",
            semi: "Audio Guide: Distance Formula (5.1)",
            en: "Audio Guide: Distance Formula & Collinearity",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“√((x₂−x₁)² + (y₂−y₁)²), आरंभबिंदू √(x²+y²), एकरेषीय कसोटी...”",
            semi: "“Distance = √(Δx²+Δy²), Origin √(x²+y²), Collinear Sum Rule...”",
            en: "“Distance Formula, Origin distance, Collinearity & Quadrilateral proofs...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="coord-m1"
          href="/books/geometry/coordinate-geometry/distance-formula/"
          title={{
            mr: "निर्देशक M1: अंतराचे सूत्र",
            semi: "Co-ordinate M1: Distance Formula",
            en: "Co-ordinate M1: Distance Formula",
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
                  mr: "सराव 5.1 (1–8)",
                  semi: "Set 5.1 & Ex",
                  en: "Set 5.1 & Ex",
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
                    "flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition cursor-pointer",
                    active
                      ? "bg-white text-indigo-700 shadow-xs"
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
                    {COORD_M1_CONCEPTS.map((c, idx) => (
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
                    Pages 100–108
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
                  {step < COORD_M1_CONCEPTS.length - 1 ? (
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
                        mr: "सरावसंच 5.1 सोडवा →",
                        semi: "Solve 5.1 Q1–Q8 →",
                        en: "Solve 5.1 Q1–Q8 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SET 5.1 + SOLVED EXAMPLES */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      {
                        id: "ps51",
                        label: t({ mr: "सराव 5.1 (Q1–Q8)", semi: "Set 5.1 (Q1–Q8)", en: "Set 5.1 (Q1–Q8)" }),
                      },
                      {
                        id: "examples",
                        label: t({ mr: "सोडवलेली उदा. (1–8)", semi: "Solved Ex. (pp.102–7)", en: "Solved Ex. (pp.102–7)" }),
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
                    Question {quizIdx + 1} / {COORD_M1_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Official PS 5 MCQs + Checks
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
                          (i - 1 + COORD_M1_QUIZ.length) %
                          COORD_M1_QUIZ.length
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
                      setQuizIdx((i) => (i + 1) % COORD_M1_QUIZ.length);
                    }}
                  >
                    {quizIdx < COORD_M1_QUIZ.length - 1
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
          <Link href="/books/geometry/coordinate-geometry/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "प्रकरण ५ हब", semi: "Ch. 5 Hub", en: "Ch. 5 Hub" })}
            </Button>
          </Link>
          <Link href="/books/geometry/coordinate-geometry/section-centroid/">
            <Button variant="default" className="w-full bg-indigo-700 hover:bg-indigo-800 text-xs">
              {t({ mr: "पुढे: मॉड्यूल २", semi: "Next: Module 2", en: "Next: Module 2" })}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
