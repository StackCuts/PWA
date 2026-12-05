"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  HelpCircle,
  ListChecks,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { TrigIdentityStageLoader } from "@/components/three/trig/TrigIdentityStageLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  IDENTITY_CARDS,
  MODULE2_CONCEPTS,
  MODULE2_QUIZ,
  PRACTICE_6_1_ITEMS,
  type IdentityId,
} from "@/data/chapters/trigonometry-identities";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "practice" | "quiz";
type PracticeFilter = "numerical" | "prove";

export default function TrigonometryIdentitiesPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [angleDeg, setAngleDeg] = useState(35);
  const [activeIdentity, setActiveIdentity] =
    useState<IdentityId>("pythagoras");
  const [step, setStep] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Practice Set 6.1 state
  const [practiceFilter, setPracticeFilter] =
    useState<PracticeFilter>("numerical");
  const [selectedProblemId, setSelectedProblemId] = useState("ps61-q1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = MODULE2_CONCEPTS[step];
  const currentQ = MODULE2_QUIZ[quizIdx];

  const filteredProblems = PRACTICE_6_1_ITEMS.filter(
    (item) => item.category === practiceFilter
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const rad = (angleDeg * Math.PI) / 180;
  const verifyResult = activeProblem.verifyAtRad?.(rad);

  const handleSelectConceptStep = (nextIdx: number) => {
    setStep(nextIdx);
    const linked = MODULE2_CONCEPTS[nextIdx]?.linkedIdentity;
    if (linked) setActiveIdentity(linked);
  };

  const handleSelectFilter = (nextFilter: PracticeFilter) => {
    setPracticeFilter(nextFilter);
    const first = PRACTICE_6_1_ITEMS.find((p) => p.category === nextFilter);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setActiveIdentity(first.identity);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = PRACTICE_6_1_ITEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setActiveIdentity(found.identity);
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/trigonometry"
      title={t({
        mr: "२. त्रिकोणमितीय नित्यसमानता",
        semi: "Module 2: Identities & 6.1",
        en: "Module 2: Identities & 6.1",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Top 3D Pythagoras Squares Stage */}
        <TrigIdentityStageLoader
          angleDeg={angleDeg}
          activeIdentity={activeIdentity}
        />

        {/* Compact Live Sandbox Strip: Switch Identity + Adjust θ */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs space-y-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {IDENTITY_CARDS.map((card) => {
              const active = activeIdentity === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveIdentity(card.id)}
                  className={cn(
                    "rounded-xl border px-1.5 py-1.5 text-center transition cursor-pointer overflow-hidden",
                    active
                      ? "border-blue-600 bg-blue-50 text-blue-950 shadow-xs"
                      : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100"
                  )}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                    Identity {card.badge}
                  </div>
                  <div className="mt-0.5 text-[10px] sm:text-xs font-extrabold">
                    <MathFormula latex={card.formulaLatex} />
                  </div>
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
              min={15}
              max={75}
              step={1}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              aria-label="Identity angle theta slider"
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

        {/* Audio Explanation Bar */}
        <div className="rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setIsPlayingAudio((v) => !v)}
                aria-label="Play module 2 audio"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white shadow-xs cursor-pointer transition active:scale-95"
              >
                {isPlayingAudio ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                )}
              </button>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900">
                  {t({
                    mr: "ऑडिओ स्पष्टीकरण: ३ नित्यसमानता • 1:05",
                    semi: "Audio Guide: 3 Identities & 6.1 • 1:05",
                    en: "Audio Guide: 3 Fundamental Identities • 1:05",
                  })}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {isPlayingAudio
                    ? t({
                        mr: "“पायथागोरस प्रमेयाला AC², cos²θ आणि sin²θ ने भागले की तीनही सूत्रे मिळतात...”",
                        semi: "“Pythagoras ला AC², cos²θ व sin²θ ने divide केल्यास तिन्ही Identities तयार होतात...”",
                        en: "“Dividing Pythagoras by AC², cos²θ, and sin²θ derives all three identities...”",
                      })
                    : t({
                        mr: "संकल्पना ऐकण्यासाठी Play दाबा",
                        semi: "Identities ची सोपी पद्धत ऐकण्यासाठी Play दाबा",
                        en: "Tap Play to hear audio explanation",
                      })}
                </p>
              </div>
            </div>
            <Volume2 className="h-4 w-4 shrink-0 text-slate-400" />
          </div>
          {isPlayingAudio && (
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-2/5 rounded-full bg-blue-600 transition-all" />
            </div>
          )}
        </div>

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
                id: "practice" as DrawerTab,
                icon: ListChecks,
                label: t({
                  mr: "सरावसंच 6.1",
                  semi: "Practice 6.1",
                  en: "Practice 6.1",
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
            {/* TAB 1: CONCEPTS (Derivation + Textbook Methods) */}
            {tab === "concepts" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {MODULE2_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={`Concept step ${idx + 1}`}
                        onClick={() => handleSelectConceptStep(idx)}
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
                      onClick={() => handleSelectConceptStep(Math.max(0, step - 1))}
                    >
                      Prev
                    </Button>
                    <Button
                      size="sm"
                      variant="default"
                      disabled={step === MODULE2_CONCEPTS.length - 1}
                      onClick={() =>
                        handleSelectConceptStep(
                          Math.min(MODULE2_CONCEPTS.length - 1, step + 1)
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

                {step === MODULE2_CONCEPTS.length - 1 && (
                  <Button
                    variant="default"
                    className="w-full"
                    onClick={() => setTab("practice")}
                  >
                    {t({
                      mr: "सरावसंच 6.1 सोडवायला सुरुवात करा →",
                      semi: "Open Guided Practice Set 6.1 →",
                      en: "Start Guided Practice Set 6.1 →",
                    })}
                  </Button>
                )}
              </div>
            )}

            {/* TAB 2: PRACTICE SET 6.1 STEP-BY-STEP SOLVER */}
            {tab === "practice" && (
              <div className="space-y-4">
                {/* Category Filter */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectFilter("numerical")}
                    className={cn(
                      "rounded-xl border py-2 text-xs font-bold transition cursor-pointer",
                      practiceFilter === "numerical"
                        ? "border-blue-600 bg-blue-50 text-blue-800"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    )}
                  >
                    {t({
                      mr: "किंमती काढा (Q1–Q5)",
                      semi: "Find Values (Q1–Q5)",
                      en: "Numerical (Q1–Q5)",
                    })}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectFilter("prove")}
                    className={cn(
                      "rounded-xl border py-2 text-xs font-bold transition cursor-pointer",
                      practiceFilter === "prove"
                        ? "border-purple-600 bg-purple-50 text-purple-800"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    )}
                  >
                    {t({
                      mr: "सिद्ध करा (Q6: 1–12)",
                      semi: "Prove That (Q6: 1–12)",
                      en: "Prove That (Q6: 1–12)",
                    })}
                  </button>
                </div>

                {/* Problem Picker Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {filteredProblems.map((item) => {
                    const selected = item.id === activeProblem.id;
                    const shortCode = item.code.replace("6.1 • ", "");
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

                {/* Active Problem Box */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-blue-700">
                      {activeProblem.code}
                    </span>
                    <Badge variant="outline" className="text-[10px] px-2 py-0">
                      {activeProblem.marks} Marks SSC
                    </Badge>
                  </div>
                  <p className="text-xs font-bold text-slate-900">
                    {t(activeProblem.prompt)}
                  </p>
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-center text-slate-950">
                    <MathFormula latex={activeProblem.statementLatex} display />
                  </div>

                  {/* Numeric Verification at 3D Angle θ */}
                  {verifyResult && (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3 py-1.5 text-[11px] font-semibold text-emerald-900">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="h-3 w-3 text-emerald-700" />
                        {t({
                          mr: `θ = ${angleDeg}° साठी तपासणी:`,
                          semi: `Check at θ = ${angleDeg}°:`,
                          en: `Live Check at θ = ${angleDeg}°:`,
                        })}
                      </span>
                      <span className="font-extrabold">
                        {verifyResult.lhsLabel} = {verifyResult.val.toFixed(3)} ={" "}
                        {verifyResult.rhsLabel}
                      </span>
                    </div>
                  )}
                </div>

                {/* Progressive Revealed Steps */}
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
                    <div className="rounded-xl border-2 border-emerald-500/40 bg-emerald-50 px-3 py-2.5 text-center">
                      <p className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-800">
                        {t({
                          mr: "अंतिम उत्तर / सिद्ध",
                          semi: "Final Answer / Proved",
                          en: "Final Answer / Proved",
                        })}
                      </p>
                      <div className="mt-1 text-sm font-bold text-emerald-950">
                        <MathFormula latex={activeProblem.answerLatex} display />
                      </div>
                    </div>
                  )}
                </div>

                {/* Step Action Controls */}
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
                          mr: `पुढची पायरी पहा (${revealedCount}/${activeProblem.steps.length})`,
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
                      <span>
                        {t({
                          mr: "पायऱ्या लपवून पुन्हा पहा",
                          semi: "Practice Again",
                          en: "Reset Steps",
                        })}
                      </span>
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
                      <span>
                        {t({
                          mr: "सर्व पहा",
                          semi: "Show All",
                          en: "Show All",
                        })}
                      </span>
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: BOARD EXAM CHECK QUIZ */}
            {tab === "quiz" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-700">
                    {t({
                      mr: `प्रश्न ${quizIdx + 1} / ${MODULE2_QUIZ.length}`,
                      semi: `Question ${quizIdx + 1} of ${MODULE2_QUIZ.length}`,
                      en: `Question ${quizIdx + 1} of ${MODULE2_QUIZ.length}`,
                    })}
                  </span>
                  <div className="flex gap-1">
                    {MODULE2_QUIZ.map((q, idx) => (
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
                          setQuizIdx((i) => (i + 1) % MODULE2_QUIZ.length);
                          setSelectedOption(null);
                        }}
                      >
                        {quizIdx < MODULE2_QUIZ.length - 1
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

        {/* Bottom Next Step Link back to Chapter Hub */}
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
