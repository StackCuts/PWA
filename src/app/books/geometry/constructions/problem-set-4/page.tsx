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
  Sparkles,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { ConstructionsModulePills } from "@/components/chapters/ConstructionsModulePills";
import { ConstructionPS4StageLoader } from "@/components/three/constructions/ConstructionPS4StageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  CONST_M4_CONCEPTS,
  CONST_M4_PROBLEMS,
  CONST_M4_QUIZ,
  type ConstM4Mode,
} from "@/data/chapters/constructions-ps4";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "circles" | "triangles";

export default function ConstructionProblemSet4Page() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<ConstM4Mode>("ps4-q4-diameter");
  const [buildStep, setBuildStep] = useState(4);
  const [showAdjust, setShowAdjust] = useState(false);
  const [step, setStep] = useState(0);

  // Problem Set 4 Q2–Q8
  const [category, setCategory] = useState<FilterCat>("circles");
  const [selectedProblemId, setSelectedProblemId] = useState("ps4-q4");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state (PS 4 Q1(1-3) + Checks)
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = CONST_M4_CONCEPTS[step];
  const currentQ = CONST_M4_QUIZ[quizIdx];

  const filteredProblems = CONST_M4_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = CONST_M4_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const applyProblemPreset = (prob: (typeof CONST_M4_PROBLEMS)[number]) => {
    setMode(prob.presetMode);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = CONST_M4_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      applyProblemPreset(first);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = CONST_M4_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) applyProblemPreset(found);
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/constructions/"
      title={t({
        mr: "४. संपूर्ण संकीर्ण प्रश्नसंग्रह ४ (Q1–Q8)",
        semi: "Module 4: Problem Set 4 (Q1–Q8)",
        en: "Module 4: Complete Problem Set 4",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <ConstructionsModulePills current={4} />

        {/* Top Interactive 3D Stage */}
        <ConstructionPS4StageLoader mode={mode} buildStep={buildStep} />

        {/* Mode Switcher + Step Slider */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "ps4-q4-diameter",
                  label: t({ mr: "Q4 (M वर)", semi: "Q4 Dia=6.4", en: "Q4 Dia=6.4" }),
                },
                {
                  id: "ps4-q5-arc100",
                  label: t({ mr: "Q5 (100° कंस)", semi: "Q5 Arc 100°", en: "Q5 Arc 100°" }),
                },
                {
                  id: "ps4-q6-collinear",
                  label: t({ mr: "Q6 (E-F-A)", semi: "Q6 E-F-A", en: "Q6 E-F-A" }),
                },
                {
                  id: "ps4-q7-q8-similar",
                  label: t({ mr: "Q7–Q8 △", semi: "Q7–Q8 (△)", en: "Q7–Q8 (△)" }),
                },
              ] as { id: ConstM4Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
                  mode === m.id
                    ? "bg-amber-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-800">
              {`Construction Phase: Step ${buildStep} / 4`}
            </span>
            <button
              type="button"
              onClick={() => setShowAdjust((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="h-3 w-3" />
              {t({ mr: "पायरी स्लायडर", semi: "Step Slider", en: "Step Slider" })}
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
              <span className="shrink-0">Step {buildStep}</span>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={buildStep}
                onChange={(e) => setBuildStep(Number(e.target.value))}
                aria-label="Construction animation step slider"
                className="h-2 flex-1 accent-amber-600 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/constructions/m4-problem-set-4.mp3"
          fallbackDuration="1:30"
          ariaLabel="Play Constructions Module 4 audio guide"
          title={t({
            mr: "ऑडिओ: संकीर्ण प्रश्नसंग्रह ४ (Q1–Q8 ट्रिक्स)",
            semi: "Audio Guide: Problem Set 4 Board Traps",
            en: "Audio Guide: Problem Set 4 Complete Walkthrough",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“व्यास 6.4 ⇒ r = 3.2, E-F-A ⇒ EA = 7.5, 100° कंस ⇒ 80° कोन...”",
            semi: "“Q4 Dia 6.4 ⇒ M on rim, Q5 Arc 100°, Q6 E-F-A = 7.5 cm, Q7–Q8...”",
            en: "“Q4 diameter trick, Q5 100° minor arc, Q6 collinear 7.5 cm, Q7–Q8...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="const-m4"
          href="/books/geometry/constructions/problem-set-4/"
          title={{
            mr: "रचना M4: संकीर्ण प्रश्नसंग्रह ४",
            semi: "Constructions M4: Problem Set 4",
            en: "Constructions M4: Problem Set 4",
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
                label: t({ mr: "बोर्ड ट्रिक्स (4)", semi: "Board Tips", en: "Board Tips" }),
              },
              {
                id: "sets" as DrawerTab,
                icon: ListChecks,
                label: t({
                  mr: "संकीर्ण Q2–Q8",
                  semi: "PS 4 Q2–Q8",
                  en: "PS 4 Q2–Q8",
                }),
              },
              {
                id: "quiz" as DrawerTab,
                icon: HelpCircle,
                label: t({ mr: "Q1 (1–3) क्विझ", semi: "Q1 & Quiz", en: "Q1 & Quiz" }),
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
                      ? "bg-white text-amber-700 shadow-xs"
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
            {/* TAB 1: CONCEPTS / BOARD TRAPS */}
            {tab === "concepts" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    {CONST_M4_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectConcept(idx)}
                        className={cn(
                          "h-7 rounded-full px-2.5 text-xs font-bold transition cursor-pointer",
                          idx === step
                            ? "bg-amber-700 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        )}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    Page 99 • Problem Set 4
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
                  {step < CONST_M4_CONCEPTS.length - 1 ? (
                    <Button
                      size="sm"
                      className="bg-amber-700 hover:bg-amber-800"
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
                      className="bg-amber-700 hover:bg-amber-800"
                      onClick={() => setTab("sets")}
                    >
                      {t({
                        mr: "संकीर्ण 4 Q2–Q8 सोडवा →",
                        semi: "Solve Q2–Q8 →",
                        en: "Solve Q2–Q8 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PROBLEM SET 4 (Q2–Q8) */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      {
                        id: "circles",
                        label: t({ mr: "वर्तुळ व स्पर्शिका (Q2–Q6)", semi: "Tangents (Q2–Q6)", en: "Tangents (Q2–Q6)" }),
                      },
                      {
                        id: "triangles",
                        label: t({ mr: "समरूप त्रिकोण (Q7–Q8)", semi: "Triangles (Q7–Q8)", en: "Triangles (Q7–Q8)" }),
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
                          ? "bg-amber-700 text-white"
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
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-amber-700">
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
                        className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-2.5 space-y-1"
                      >
                        <p className="text-[11px] font-bold text-amber-950">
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
                        className="bg-amber-700 hover:bg-amber-800"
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
                        className="bg-amber-700 hover:bg-amber-800"
                        onClick={() => setTab("quiz")}
                      >
                        {t({
                          mr: "संकीर्ण Q1 क्विझ सोडवा →",
                          semi: "Try Q1 Quiz →",
                          en: "Try Q1 Quiz →",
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
                    Question {quizIdx + 1} / {CONST_M4_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Official PS 4 MCQs + Checks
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
                            "cursor-pointer border-slate-200 bg-white text-slate-800 hover:border-amber-300 hover:bg-amber-50/40",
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
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3 space-y-1.5">
                    <p className="text-xs font-bold text-amber-950">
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
                          (i - 1 + CONST_M4_QUIZ.length) %
                          CONST_M4_QUIZ.length
                      );
                    }}
                  >
                    {t({ mr: "मागील", semi: "Prev", en: "Prev" })}
                  </Button>
                  <Button
                    size="sm"
                    className="bg-amber-700 hover:bg-amber-800"
                    onClick={() => {
                      setSelectedOption(null);
                      setQuizIdx((i) => (i + 1) % CONST_M4_QUIZ.length);
                    }}
                  >
                    {quizIdx < CONST_M4_QUIZ.length - 1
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
          <Link href="/books/geometry/constructions/tangent-from-outside/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "मॉड्यूल ३", semi: "Module 3", en: "Module 3" })}
            </Button>
          </Link>
          <Link href="/books/geometry/constructions/#challenge">
            <Button variant="default" className="w-full text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {t({ mr: "६०s चॅलेंज गेम", semi: "60s Arena", en: "60s Arena" })}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
