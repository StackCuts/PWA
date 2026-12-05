"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Eye,
  HelpCircle,
  ListChecks,
  Plane,
  RotateCcw,
  Trees,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { TrigApplicationsStageLoader } from "@/components/three/trig/TrigApplicationsStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  MODULE4_CONCEPTS,
  MODULE4_PROBLEMS,
  MODULE4_QUIZ,
  type AppSceneId,
  type Module4Category,
} from "@/data/chapters/trigonometry-applications";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";

export default function TrigonometryApplicationsPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [scene, setScene] = useState<AppSceneId>("broken-tree");
  const [angleDeg, setAngleDeg] = useState(45);
  const [step, setStep] = useState(0);

  // Practice 6.2 & Problem Set 6 state
  const [category, setCategory] = useState<Module4Category>("ps62");
  const [selectedProblemId, setSelectedProblemId] = useState("ps62-q1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = MODULE4_CONCEPTS[step];
  const currentQ = MODULE4_QUIZ[quizIdx];

  const filteredProblems = MODULE4_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const linked = MODULE4_CONCEPTS[idx]?.linkedScene;
    if (linked) setScene(linked);
  };

  const handleSelectCategory = (nextCat: Module4Category) => {
    setCategory(nextCat);
    const first = MODULE4_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setScene(first.scene);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = MODULE4_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setScene(found.scene);
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/trigonometry"
      title={t({
        mr: "४. उंची व अंतरे (6.2 व संकीर्ण)",
        semi: "Module 4: Sets 6.2 & 6",
        en: "Module 4: Applications & Set 6",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Top Multi-Scene 3D Word Problems Stage */}
        <TrigApplicationsStageLoader scene={scene} angleDeg={angleDeg} />

        {/* Compact 3-Scene Selector + Angle Slider */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs space-y-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {[
              {
                id: "broken-tree" as AppSceneId,
                icon: Trees,
                label: t({ mr: "मोडलेले झाड", semi: "Broken Tree", en: "Broken Tree" }),
              },
              {
                id: "two-buildings" as AppSceneId,
                icon: Building2,
                label: t({ mr: "दोन इमारती", semi: "2 Buildings", en: "2 Buildings" }),
              },
              {
                id: "kite-flight" as AppSceneId,
                icon: Plane,
                label: t({ mr: "पतंग / विमान", semi: "Kite / Plane", en: "Kite / Plane" }),
              },
            ].map((item) => {
              const Icon = item.icon;
              const active = scene === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScene(item.id)}
                  className={cn(
                    "flex items-center justify-center gap-1 rounded-xl border py-2 px-1.5 text-[11px] font-bold transition cursor-pointer",
                    active
                      ? "border-blue-600 bg-blue-50 text-blue-950 shadow-xs"
                      : "border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="shrink-0 text-[11px] font-bold text-slate-700">
              θ = {angleDeg}°
            </span>
            <input
              type="range"
              min={25}
              max={65}
              step={1}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              aria-label="Applications scenario angle slider"
              className="h-2 flex-1 accent-amber-500 cursor-pointer"
            />
            <div className="flex items-center gap-1 shrink-0">
              {[30, 45, 60].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAngleDeg(preset)}
                  className={cn(
                    "rounded-lg px-2 py-0.5 text-[10px] font-bold cursor-pointer transition",
                    angleDeg === preset
                      ? "bg-amber-500 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  )}
                >
                  {preset}°
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Real Offline Marathi + Semi-English Audio Guide */}
        <AudioGuideCard
          src="/audio/trigonometry/m4-applications.mp3"
          fallbackDuration="1:02"
          ariaLabel="Play Module 4 audio guide"
          title={t({
            mr: "ऑडिओ: शब्द-प्रश्न व बोर्ड ट्रिक्स",
            semi: "Audio Guide: 6.2 & Set 6 Tips",
            en: "Audio Guide: Word Problems 6.2",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“मोडलेल्या झाडासाठी एकूण उंची = x + y आणि कर्ण असल्यास sin θ वापरा...”",
            semi: "“Broken tree साठी x + y आणि Kite/Ladder साठी sin θ वापरा...”",
            en: "“Use x + y for broken trees, and sin θ for slanted strings & paths...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="trig-m4"
          href="/books/geometry/trigonometry/applications/"
          title={{
            mr: "त्रिकोणमिती M4: 6.2 व संकीर्ण 6",
            semi: "Trig M4: 6.2 & Problem Set 6",
            en: "Trig M4: 6.2 & Problem Set 6",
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
                label: t({ mr: "संकल्पना", semi: "Scenarios", en: "Scenarios" }),
              },
              {
                id: "sets" as DrawerTab,
                icon: ListChecks,
                label: t({
                  mr: "6.2 व संकीर्ण 6",
                  semi: "Sets 6.2 & 6",
                  en: "Sets 6.2 & 6",
                }),
              },
              {
                id: "quiz" as DrawerTab,
                icon: HelpCircle,
                label: t({ mr: "बोर्ड क्विझ", semi: "Quiz", en: "Quiz" }),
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
                    "flex items-center justify-center gap-1 rounded-xl py-2.5 text-[11px] sm:text-xs font-bold transition cursor-pointer",
                    active
                      ? "bg-white text-blue-700 shadow-xs"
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
            {/* TAB 1: SCENARIOS & PATTERNS */}
            {tab === "concepts" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {MODULE4_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={`Concept step ${idx + 1}`}
                        onClick={() => handleSelectConcept(idx)}
                        className={cn(
                          "h-2 rounded-full transition-all cursor-pointer",
                          step === idx ? "w-6 bg-blue-700" : "w-2 bg-slate-300"
                        )}
                      />
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={step === 0}
                      onClick={() => handleSelectConcept(Math.max(0, step - 1))}
                    >
                      Prev
                    </Button>
                    <Button
                      size="sm"
                      variant="default"
                      disabled={step === MODULE4_CONCEPTS.length - 1}
                      onClick={() =>
                        handleSelectConcept(
                          Math.min(MODULE4_CONCEPTS.length - 1, step + 1)
                        )
                      }
                    >
                      Next
                    </Button>
                  </div>
                </div>

                <h2 className="text-sm font-extrabold text-slate-900">
                  {t(currentConcept.title)}
                </h2>
                <p className="text-xs leading-relaxed text-slate-600">
                  {t(currentConcept.body)}
                </p>

                <div className="space-y-2 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
                  {currentConcept.formulas.map((f, i) => (
                    <div key={i} className="text-xs sm:text-sm text-blue-950">
                      <MathFormula latex={f.latex} display />
                    </div>
                  ))}
                </div>

                {currentConcept.note && (
                  <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-900">
                    {t(currentConcept.note)}
                  </p>
                )}

                {step === MODULE4_CONCEPTS.length - 1 && (
                  <Button
                    variant="default"
                    className="w-full"
                    onClick={() => setTab("sets")}
                  >
                    {t({
                      mr: "सरावसंच 6.2 व संकीर्ण 6 सोडवा →",
                      semi: "Open Practice 6.2 & Problem Set 6 →",
                      en: "Open Practice 6.2 & Problem Set 6 →",
                    })}
                  </Button>
                )}
              </div>
            )}

            {/* TAB 2: COMPLETE PRACTICE SET 6.2 + PROBLEM SET 6 */}
            {tab === "sets" && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    {
                      id: "ps62" as Module4Category,
                      label: t({
                        mr: "सराव 6.2 (6)",
                        semi: "Set 6.2 (6)",
                        en: "Set 6.2 (6)",
                      }),
                    },
                    {
                      id: "prob6-sums" as Module4Category,
                      label: t({
                        mr: "संकीर्ण Sums",
                        semi: "Set 6 Sums",
                        en: "Set 6 Sums",
                      }),
                    },
                    {
                      id: "prob6-proofs" as Module4Category,
                      label: t({
                        mr: "संकीर्ण सिद्धता",
                        semi: "Set 6 Proofs",
                        en: "Set 6 Proofs",
                      }),
                    },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategory(cat.id)}
                      className={cn(
                        "rounded-xl border py-2 px-1 text-[11px] font-bold transition cursor-pointer truncate",
                        category === cat.id
                          ? "border-blue-600 bg-blue-50 text-blue-800"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Problem Picker Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {filteredProblems.map((item) => {
                    const selected = item.id === activeProblem.id;
                    const shortCode = item.code
                      .replace("6.2 • ", "")
                      .replace("Set 6 • ", "");
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectProblem(item.id)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                          selected
                            ? "border-blue-700 bg-blue-700 text-white shadow-xs"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                        )}
                      >
                        {shortCode}
                      </button>
                    );
                  })}
                </div>

                {/* Problem Statement Box */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-blue-700">
                      {activeProblem.code}
                    </span>
                    <Badge variant="outline" className="text-[10px] px-2 py-0">
                      {activeProblem.marks} Marks SSC
                    </Badge>
                  </div>
                  <p className="text-xs font-bold leading-relaxed text-slate-900">
                    {t(activeProblem.prompt)}
                  </p>
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-center text-slate-950">
                    <MathFormula latex={activeProblem.statementLatex} display />
                  </div>
                </div>

                {/* Step-by-Step Solver */}
                <div className="space-y-2">
                  {activeProblem.steps.slice(0, revealedCount).map((st, idx) => (
                    <div
                      key={`${activeProblem.id}-step-${idx}`}
                      className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 space-y-1.5"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-800">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-700 text-[10px] text-white">
                          {idx + 1}
                        </span>
                        <span>{t(st.hint)}</span>
                      </div>
                      <div className="text-xs sm:text-sm text-slate-950">
                        <MathFormula latex={st.latex} display />
                      </div>
                    </div>
                  ))}

                  {revealedCount >= activeProblem.steps.length && (
                    <div className="rounded-xl border-2 border-emerald-500/40 bg-emerald-50 px-3 py-2 text-center text-emerald-950">
                      <MathFormula latex={activeProblem.answerLatex} display />
                    </div>
                  )}
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  {revealedCount < activeProblem.steps.length ? (
                    <Button
                      size="sm"
                      variant="default"
                      className="flex-1"
                      onClick={() =>
                        setRevealedCount((c) =>
                          Math.min(activeProblem.steps.length, c + 1)
                        )
                      }
                    >
                      <span>
                        {t({
                          mr: `पुढची पायरी (${revealedCount}/${activeProblem.steps.length})`,
                          semi: `Next Step (${revealedCount}/${activeProblem.steps.length})`,
                          en: `Reveal Step ${revealedCount + 1} of ${activeProblem.steps.length}`,
                        })}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => setRevealedCount(1)}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset Steps</span>
                    </Button>
                  )}

                  {revealedCount < activeProblem.steps.length && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setRevealedCount(activeProblem.steps.length)
                      }
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Show All</span>
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: BOARD EXAM QUIZ */}
            {tab === "quiz" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-700">
                    {t({
                      mr: `प्रश्न ${quizIdx + 1} / ${MODULE4_QUIZ.length}`,
                      semi: `Question ${quizIdx + 1} of ${MODULE4_QUIZ.length}`,
                      en: `Question ${quizIdx + 1} of ${MODULE4_QUIZ.length}`,
                    })}
                  </span>
                  <div className="flex gap-1">
                    {MODULE4_QUIZ.map((q, idx) => (
                      <button
                        key={q.id}
                        type="button"
                        aria-label={`Quiz question ${idx + 1}`}
                        onClick={() => {
                          setQuizIdx(idx);
                          setSelectedOption(null);
                        }}
                        className={cn(
                          "h-2.5 w-5 rounded-full transition cursor-pointer",
                          quizIdx === idx ? "bg-purple-700" : "bg-slate-200"
                        )}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                  {t(currentQ.question)}
                </h3>

                <div className="grid grid-cols-2 gap-2">
                  {currentQ.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const answered = selectedOption !== null;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedOption(idx)}
                        className={cn(
                          "flex items-center justify-center gap-1.5 rounded-xl border p-3 text-sm font-bold transition cursor-pointer",
                          !answered &&
                            "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40",
                          answered &&
                            opt.correct &&
                            "border-emerald-500 bg-emerald-50 text-emerald-900",
                          answered &&
                            picked &&
                            !opt.correct &&
                            "border-rose-500 bg-rose-50 text-rose-900",
                          answered &&
                            !picked &&
                            !opt.correct &&
                            "border-slate-200 bg-slate-50 text-slate-400"
                        )}
                      >
                        {answered && opt.correct && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        )}
                        {answered && picked && !opt.correct && (
                          <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
                        )}
                        {opt.latex ? (
                          <MathFormula latex={opt.latex} />
                        ) : (
                          <span>{opt.label}</span>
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
                          setQuizIdx((i) => (i + 1) % MODULE4_QUIZ.length);
                          setSelectedOption(null);
                        }}
                      >
                        {quizIdx < MODULE4_QUIZ.length - 1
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
              </div>
            )}
          </CardContent>
        </Card>

        <Link href="/books/geometry/trigonometry">
          <Button variant="outline" className="w-full">
            {t({
              mr: "प्रकरण ६ मुख्य पानावर परत जा",
              semi: "Back to Chapter 6 Modules",
              en: "Back to Chapter 6 Hub",
            })}
          </Button>
        </Link>
      </div>
    </AppShell>
  );
}
