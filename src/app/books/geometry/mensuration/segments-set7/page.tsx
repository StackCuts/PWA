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
import { MensurationSegmentStageLoader } from "@/components/three/mensuration/MensurationSegmentStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  MENSURATION_M4_CONCEPTS,
  MENSURATION_M4_QUIZ,
  MENSURATION_P74_AND_SET7_PROBLEMS,
  type SegmentMode,
} from "@/data/chapters/mensuration-segments";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "ps74" | "set7" | "examples";

export default function MensurationSegmentsPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<SegmentMode>("minor");
  const [thetaDeg, setThetaDeg] = useState(60);
  const [radius, setRadius] = useState(14);
  const [step, setStep] = useState(0);

  // Practice 7.4 + Problem Set 7 + Examples state
  const [category, setCategory] = useState<FilterCat>("ps74");
  const [selectedProblemId, setSelectedProblemId] = useState("ps74-q1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state (Problem Set 7 Q1(1)-(8))
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = MENSURATION_M4_CONCEPTS[step];
  const currentQ = MENSURATION_M4_QUIZ[quizIdx];

  const filteredProblems = MENSURATION_P74_AND_SET7_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const item = MENSURATION_M4_CONCEPTS[idx];
    if (item?.presetMode) setMode(item.presetMode);
    if (item?.presetTheta) setThetaDeg(item.presetTheta);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = MENSURATION_P74_AND_SET7_PROBLEMS.find(
      (p) => p.category === nextCat
    );
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
      setThetaDeg(first.presetTheta);
      setRadius(first.presetRadius);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = MENSURATION_P74_AND_SET7_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      setThetaDeg(found.presetTheta);
      setRadius(found.presetRadius);
    }
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/mensuration"
      title={t({
        mr: "४. वर्तुळखंड (7.4) व संकीर्ण 7",
        semi: "Module 4: Segments & Problem Set 7",
        en: "Module 4: Circle Segments & Set 7",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Top Interactive 3D Segment Slicer Stage */}
        <MensurationSegmentStageLoader
          mode={mode}
          thetaDeg={thetaDeg}
          radius={radius}
        />

        {/* Mode Switcher + Angle & Radius Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs space-y-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                {
                  id: "minor",
                  label: t({
                    mr: "लघु वर्तुळखंड",
                    semi: "Minor Segment",
                    en: "Minor Segment",
                  }),
                },
                {
                  id: "major",
                  label: t({
                    mr: "विशाल वर्तुळखंड",
                    semi: "Major Segment",
                    en: "Major Segment",
                  }),
                },
                {
                  id: "hexagon",
                  label: t({
                    mr: "षट्कोन (Ex.3)",
                    semi: "Hexagon (Ex.3)",
                    en: "Hexagon (Ex.3)",
                  }),
                },
              ] as { id: SegmentMode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
                  mode === m.id
                    ? "bg-orange-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          {mode !== "hexagon" && (
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-700 shrink-0">
                θ = {thetaDeg}°
              </span>
              <input
                type="range"
                min={20}
                max={150}
                step={5}
                value={thetaDeg}
                onChange={(e) => setThetaDeg(Number(e.target.value))}
                aria-label="Segment central angle slider"
                className="h-2 flex-1 accent-orange-600 cursor-pointer"
              />
              <div className="flex items-center gap-1 shrink-0">
                {[30, 60, 90].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setThetaDeg(preset)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-bold cursor-pointer transition",
                      thetaDeg === preset
                        ? "bg-orange-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    )}
                  >
                    {preset}°
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-bold text-slate-700 shrink-0">
              r = {radius} cm
            </span>
            <input
              type="range"
              min={6}
              max={25}
              step={1}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              aria-label="Segment circle radius slider"
              className="h-2 flex-1 accent-teal-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Real Offline Marathi + Semi-English Audio Guide */}
        <AudioGuideCard
          src="/audio/mensuration/m4-segments.mp3"
          fallbackDuration="1:46"
          ariaLabel="Play Mensuration Module 4 audio guide"
          title={t({
            mr: "ऑडिओ: वर्तुळखंड (7.4) व संकीर्ण 7",
            semi: "Audio Guide: Circle Segments & Set 7",
            en: "Audio Guide: Segments & Problem Set 7",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“A(Segment) = पाकळी − त्रिकोण = r²[πθ/360 − sin θ / 2] (θ ≤ 90°)...”",
            semi: "“Segment = Sector − Triangle = r²[πθ/360 − sin θ / 2], आणि Major = Circle − Minor...”",
            en: "“Segment = Sector − Triangle = r²[πθ/360 − sin θ / 2] for θ ≤ 90°...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="mens-m4"
          href="/books/geometry/mensuration/segments-set7/"
          title={{
            mr: "महत्त्वमापन M4: वर्तुळखंड व संकीर्ण 7",
            semi: "Mensuration M4: Segments & Set 7",
            en: "Mensuration M4: Segments & Set 7",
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
                  mr: "7.4 व संकीर्ण 7",
                  semi: "7.4 & Set 7",
                  en: "7.4 & Set 7",
                }),
              },
              {
                id: "quiz" as DrawerTab,
                icon: HelpCircle,
                label: t({
                  mr: "MCQ (संकीर्ण)",
                  semi: "Set 7 MCQs",
                  en: "Set 7 MCQs",
                }),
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
                      ? "bg-white text-blue-700 shadow-xs"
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
                    {MENSURATION_M4_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectConcept(idx)}
                        className={cn(
                          "h-7 w-7 rounded-full text-xs font-bold transition cursor-pointer",
                          step === idx
                            ? "bg-blue-700 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        )}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    Pages 156–163
                  </Badge>
                </div>

                <div className="space-y-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    {t(currentConcept.title)}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {t(currentConcept.body)}
                  </p>
                </div>

                {currentConcept.formulas && (
                  <div className="space-y-2 rounded-2xl border border-orange-200/80 bg-orange-50/70 p-3">
                    {currentConcept.formulas.map((f, idx) => (
                      <div key={idx} className="text-sm text-orange-950">
                        {f.label && (
                          <div className="mb-1 text-[11px] font-bold uppercase tracking-wide text-orange-700">
                            {t(f.label)}
                          </div>
                        )}
                        <MathFormula latex={f.latex} display />
                      </div>
                    ))}
                  </div>
                )}

                {currentConcept.note && (
                  <p className="rounded-xl bg-amber-50/80 px-3 py-2 text-xs font-medium text-amber-900 border border-amber-200/70">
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
                    {t({ mr: "मागे", semi: "Prev Step", en: "Prev Step" })}
                  </Button>
                  {step < MENSURATION_M4_CONCEPTS.length - 1 ? (
                    <Button
                      size="sm"
                      onClick={() => handleSelectConcept(step + 1)}
                    >
                      {t({
                        mr: "पुढची पायरी →",
                        semi: "Next Step →",
                        en: "Next Step →",
                      })}
                    </Button>
                  ) : (
                    <Button size="sm" onClick={() => setTab("sets")}>
                      {t({
                        mr: "7.4 व संकीर्ण सोडवा →",
                        semi: "Solve 7.4 & Set 7 →",
                        en: "Solve 7.4 & Set 7 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE 7.4, EXAMPLES & COMPLETE PROBLEM SET 7 */}
            {tab === "sets" && activeProblem && (
              <div className="space-y-3">
                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      {
                        id: "ps74" as FilterCat,
                        label: t({
                          mr: "सरावसंच 7.4 (5)",
                          semi: "Set 7.4 (5)",
                          en: "Set 7.4 (5)",
                        }),
                      },
                      {
                        id: "set7" as FilterCat,
                        label: t({
                          mr: "संकीर्ण 7 (Q2–Q12)",
                          semi: "Problem Set 7 (11)",
                          en: "Problem Set 7 (Q2–Q12)",
                        }),
                      },
                      {
                        id: "examples" as FilterCat,
                        label: t({
                          mr: "सोडवलेली उदा. (3)",
                          semi: "Solved Ex. (3)",
                          en: "Solved Ex. (3)",
                        }),
                      },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategory(cat.id)}
                      className={cn(
                        "rounded-full px-3 py-1 text-[11px] font-bold transition cursor-pointer",
                        category === cat.id
                          ? "bg-orange-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Problem Selector Pills */}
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

                {/* Problem Statement */}
                <div className="space-y-1.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-orange-700">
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

                {/* Step-by-Step Guided Reveal */}
                <div className="space-y-2">
                  {activeProblem.steps
                    .slice(0, revealedCount)
                    .map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-orange-200/80 bg-orange-50/50 p-2.5 space-y-1"
                      >
                        <p className="text-[11px] font-bold text-orange-900">
                          {t(st.hint)}
                        </p>
                        <div className="text-xs text-slate-900">
                          <MathFormula latex={st.latex} display />
                        </div>
                      </div>
                    ))}
                </div>

                {revealedCount >= activeProblem.steps.length && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center">
                    <div className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-700 mb-1">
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

                  {revealedCount < activeProblem.steps.length ? (
                    <Button
                      size="sm"
                      onClick={() => setRevealedCount((c) => c + 1)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {t({
                        mr: `पायरी ${revealedCount + 1} पहा`,
                        semi: `Reveal Step ${revealedCount + 1}`,
                        en: `Reveal Step ${revealedCount + 1}`,
                      })}
                    </Button>
                  ) : (
                    <Button size="sm" onClick={() => setTab("quiz")}>
                      {t({
                        mr: "संकीर्ण 7 MCQ सोडवा →",
                        semi: "Practice Set 7 MCQs →",
                        en: "Try Set 7 MCQs →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: COMPLETE PROBLEM SET 7 Q1(1)-(8) MCQs */}
            {tab === "quiz" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">
                    Problem Set 7 Q1: {quizIdx + 1} / {MENSURATION_M4_QUIZ.length}
                  </Badge>
                  <span className="text-[11px] font-bold text-orange-700">
                    All 8 Official SSC MCQs
                  </span>
                </div>

                <p className="text-sm font-bold leading-snug text-slate-900">
                  {t(currentQ.question)}
                </p>

                <div className="grid grid-cols-1 gap-2">
                  {currentQ.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isRight = opt.correct;
                    const showResult = selectedOption !== null;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={showResult}
                        onClick={() => setSelectedOption(idx)}
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition cursor-pointer",
                          !showResult &&
                            "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/50",
                          showResult &&
                            isRight &&
                            "border-emerald-500 bg-emerald-50 text-emerald-900",
                          showResult &&
                            isPicked &&
                            !isRight &&
                            "border-rose-400 bg-rose-50 text-rose-900",
                          showResult &&
                            !isPicked &&
                            !isRight &&
                            "border-slate-200 bg-slate-50 opacity-60"
                        )}
                      >
                        <div className="text-sm font-semibold">
                          {opt.latex ? (
                            <MathFormula latex={opt.latex} />
                          ) : (
                            opt.label
                          )}
                        </div>
                        {showResult && isRight && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {showResult && isPicked && !isRight && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-slate-800">
                      {t(currentQ.explanation)}
                    </p>
                    <div className="text-xs text-blue-900">
                      <MathFormula latex={currentQ.explanationLatex} display />
                    </div>
                    <div className="flex justify-end">
                      <Button
                        size="sm"
                        onClick={() => {
                          setQuizIdx((i) => (i + 1) % MENSURATION_M4_QUIZ.length);
                          setSelectedOption(null);
                        }}
                      >
                        {quizIdx < MENSURATION_M4_QUIZ.length - 1
                          ? t({
                              mr: "पुढचा MCQ →",
                              semi: "Next MCQ →",
                              en: "Next MCQ →",
                            })
                          : t({
                              mr: "पुन्हा सुरू करा",
                              semi: "Restart MCQs",
                              en: "Restart MCQs",
                            })}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-2">
          <Link href="/books/geometry/mensuration/sector-arc">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({
                mr: "मॉड्यूल ३",
                semi: "Module 3",
                en: "Module 3",
              })}
            </Button>
          </Link>
          <Link href="/books/geometry/mensuration#formulas">
            <Button className="w-full text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {t({
                mr: "प्रकरण ७ सूत्र पान ✓",
                semi: "Ch. 7 Formulas ✓",
                en: "Ch. 7 Formulas ✓",
              })}
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
