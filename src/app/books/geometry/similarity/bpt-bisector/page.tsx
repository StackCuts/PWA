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
import { SimilarityModulePills } from "@/components/chapters/SimilarityModulePills";
import { SimilarityBptStageLoader } from "@/components/three/similarity/SimilarityBptStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  SIMILARITY_M2_CONCEPTS,
  SIMILARITY_M2_QUIZ,
  SIMILARITY_P12_PROBLEMS,
  type SimilarityBptMode,
} from "@/data/chapters/similarity-bpt";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "ps12" | "examples";

export default function SimilarityBptPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<SimilarityBptMode>("bpt");
  const [splitPct, setSplitPct] = useState(50);
  const [showAdjust, setShowAdjust] = useState(false);
  const [step, setStep] = useState(0);

  // Practice 1.2 + Examples state
  const [category, setCategory] = useState<FilterCat>("ps12");
  const [selectedProblemId, setSelectedProblemId] = useState("ps12-q1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = SIMILARITY_M2_CONCEPTS[step];
  const currentQ = SIMILARITY_M2_QUIZ[quizIdx];

  const filteredProblems = SIMILARITY_P12_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = SIMILARITY_M2_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = SIMILARITY_P12_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
      setSplitPct(first.presetSplit);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = SIMILARITY_P12_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      setSplitPct(found.presetSplit);
    }
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/similarity"
      title={t({
        mr: "२. BPT, कोनदुभाजक व 1.2",
        semi: "Module 2: BPT & Bisector (1.2)",
        en: "Module 2: BPT, Bisector & Set 1.2",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <SimilarityModulePills current={2} />

        {/* Top Interactive 3D Stage */}
        <SimilarityBptStageLoader mode={mode} splitPct={splitPct} />

        {/* Mode Switcher + Collapsible Ratio Split Slider */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2">
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                {
                  id: "bpt",
                  label: t({ mr: "BPT प्रमेय", semi: "BPT (PQ || BC)", en: "BPT (PQ || BC)" }),
                },
                {
                  id: "bisector",
                  label: t({ mr: "कोनदुभाजक", semi: "Angle Bisector", en: "Angle Bisector" }),
                },
                {
                  id: "parallels",
                  label: t({ mr: "३ समांतर रेषा", semi: "3 Parallels", en: "3 Parallels" }),
                },
              ] as { id: SimilarityBptMode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
                  mode === m.id
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700">
              {mode === "bisector"
                ? `CA Shift = ${splitPct}%`
                : `Split = ${splitPct}%`}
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
            <div className="flex items-center gap-2.5 border-t border-slate-100 pt-2">
              <span className="text-[11px] font-bold text-slate-700 shrink-0">
                {mode === "bisector"
                  ? `CA Shift = ${splitPct}%`
                  : `Split = ${splitPct}%`}
              </span>
              <input
                type="range"
                min={25}
                max={75}
                step={1}
                value={splitPct}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                aria-label="Theorem ratio slider"
                className="h-2 flex-1 accent-emerald-600 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Real Offline Marathi + Semi-English Audio Guide */}
        <AudioGuideCard
          src="/audio/similarity/m2-bpt-bisector.mp3"
          fallbackDuration="1:28"
          ariaLabel="Play Similarity Module 2 audio guide"
          title={t({
            mr: "ऑडिओ: BPT, कोनदुभाजक व ३ समांतर रेषा",
            semi: "Audio Guide: BPT, Bisector & 3 Parallels",
            en: "Audio Guide: BPT, Bisector & Set 1.2",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“PQ || BC ⇒ AP/PB = AQ/QC, आणि कोनदुभाजकात CA/CB = AE/EB...”",
            semi: "“BPT मध्ये AP/PB = AQ/QC आणि Bisector मध्ये CA/CB = AE/EB लक्षात ठेवा...”",
            en: "“Use BPT AP/PB = AQ/QC, Angle Bisector CA/CB = AE/EB, and 3 Parallels...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="sim-m2"
          href="/books/geometry/similarity/bpt-bisector/"
          title={{
            mr: "समरूपता M2: BPT व कोनदुभाजक",
            semi: "Similarity M2: BPT & Set 1.2",
            en: "Similarity M2: BPT & Set 1.2",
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
                  mr: "सरावसंच 1.2",
                  semi: "Set 1.2 & Ex.",
                  en: "Set 1.2 & Ex.",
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
                      ? "bg-white text-emerald-700 shadow-xs"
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
                    {SIMILARITY_M2_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectConcept(idx)}
                        className={cn(
                          "h-7 w-7 rounded-full text-xs font-bold transition cursor-pointer",
                          step === idx
                            ? "bg-emerald-700 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        )}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    Pages 7–15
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
                  <div className="space-y-2 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-3">
                    {currentConcept.formulas.map((f, idx) => (
                      <div key={idx} className="text-sm text-emerald-950">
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
                  {step < SIMILARITY_M2_CONCEPTS.length - 1 ? (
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
                        mr: "सरावसंच 1.2 पहा →",
                        semi: "Open Set 1.2 →",
                        en: "Open Set 1.2 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SET 1.2 (ALL 11 QUESTIONS + SOLVED EX.) */}
            {tab === "sets" && activeProblem && (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      {
                        id: "ps12" as FilterCat,
                        label: t({
                          mr: "सरावसंच 1.2 (11)",
                          semi: "Practice Set 1.2 (11)",
                          en: "Practice Set 1.2 (11)",
                        }),
                      },
                      {
                        id: "examples" as FilterCat,
                        label: t({
                          mr: "उदा. व कृती (4)",
                          semi: "Solved Ex. & Act. (4)",
                          en: "Solved Ex. & Act. (4)",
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
                          ? "bg-emerald-700 text-white"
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
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-emerald-700">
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
                        className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-2.5 space-y-1"
                      >
                        <p className="text-[11px] font-bold text-emerald-900">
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
                        mr: "क्विझ सोडवा →",
                        semi: "Try Quiz →",
                        en: "Try Quiz →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: QUIZ */}
            {tab === "quiz" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">
                    Question {quizIdx + 1} / {SIMILARITY_M2_QUIZ.length}
                  </Badge>
                  <span className="text-[11px] font-bold text-emerald-700">
                    BPT &amp; Bisector Check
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
                            "border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/50",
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
                          {opt.latex ? <MathFormula latex={opt.latex} /> : opt.label}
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
                          setQuizIdx((i) => (i + 1) % SIMILARITY_M2_QUIZ.length);
                          setSelectedOption(null);
                        }}
                      >
                        {quizIdx < SIMILARITY_M2_QUIZ.length - 1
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

        <div className="grid grid-cols-2 gap-2">
          <Link href="/books/geometry/similarity/areas-ratio/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "मॉड्यूल १", semi: "Module 1", en: "Module 1" })}
            </Button>
          </Link>
          <Link href="/books/geometry/similarity/tests/">
            <Button className="w-full text-xs">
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
