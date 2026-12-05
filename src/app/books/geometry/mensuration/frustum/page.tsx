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
  RotateCcw,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { MensurationFrustumStageLoader } from "@/components/three/mensuration/MensurationFrustumStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  MENSURATION_M2_CONCEPTS,
  MENSURATION_M2_QUIZ,
  MENSURATION_P72_PROBLEMS,
} from "@/data/chapters/mensuration-frustum";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "ps72" | "examples";

export default function MensurationFrustumPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [r1, setR1] = useState(14);
  const [r2, setR2] = useState(8);
  const [h, setH] = useState(8);
  const [sliceCone, setSliceCone] = useState(true);
  const [step, setStep] = useState(0);

  // Practice 7.2 + Examples state
  const [category, setCategory] = useState<FilterCat>("ps72");
  const [selectedProblemId, setSelectedProblemId] = useState("ps72-q1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = MENSURATION_M2_CONCEPTS[step];
  const currentQ = MENSURATION_M2_QUIZ[quizIdx];

  const filteredProblems = MENSURATION_P72_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const sliceFlag = MENSURATION_M2_CONCEPTS[idx]?.sliceCone;
    if (typeof sliceFlag === "boolean") setSliceCone(sliceFlag);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = MENSURATION_P72_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setR1(first.r1);
      setR2(first.r2);
      setH(first.h);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = MENSURATION_P72_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setR1(found.r1);
      setR2(found.r2);
      setH(found.h);
      setSliceCone(false);
    }
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/mensuration"
      title={t({
        mr: "२. शंकूछेद (Frustum 7.2)",
        semi: "Module 2: Frustum & Set 7.2",
        en: "Module 2: Frustum of a Cone",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Top Interactive 3D Frustum Stage */}
        <MensurationFrustumStageLoader
          r1={r1}
          r2={r2}
          h={h}
          sliceCone={sliceCone}
          onToggleSlice={() => setSliceCone((s) => !s)}
        />

        {/* Compact Frustum Dimension Sliders (r₁ > r₂) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs space-y-2.5">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold text-slate-700">
                <span>r₁</span>
                <span className="text-orange-700">{r1} cm</span>
              </div>
              <input
                type="range"
                min={8}
                max={22}
                step={1}
                value={r1}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setR1(val);
                  if (r2 >= val) setR2(Math.max(4, val - 2));
                }}
                aria-label="Larger radius r1 slider"
                className="h-2 w-full accent-orange-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold text-slate-700">
                <span>r₂</span>
                <span className="text-blue-700">{r2} cm</span>
              </div>
              <input
                type="range"
                min={3}
                max={Math.max(4, r1 - 2)}
                step={1}
                value={r2}
                onChange={(e) => setR2(Number(e.target.value))}
                aria-label="Smaller radius r2 slider"
                className="h-2 w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold text-slate-700">
                <span>Height h</span>
                <span className="text-emerald-700">{h} cm</span>
              </div>
              <input
                type="range"
                min={6}
                max={30}
                step={2}
                value={h}
                onChange={(e) => setH(Number(e.target.value))}
                aria-label="Frustum height h slider"
                className="h-2 w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Real Offline Audio Guide */}
        <AudioGuideCard
          src="/audio/mensuration/m2-frustum.mp3"
          fallbackDuration="0:56"
          ariaLabel="Play Mensuration Module 2 audio guide"
          title={t({
            mr: "ऑडिओ: शंकूछेद (Frustum) सूत्रे",
            semi: "Audio Guide: Frustum & Set 7.2",
            en: "Audio Guide: Frustum of a Cone",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“शंकूछेद l = √[h² + (r₁ − r₂)²] आणि 1 लीटर = 1000 सेमी³...”",
            semi: "“Frustum l = √[h² + (r₁−r₂)²] आणि Volume ÷ 1000 ने Litres निघते...”",
            en: "“Use Pythagoras for l = √[h² + (r₁ − r₂)²], and divide cm³ by 1000 for litres...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="mens-m2"
          href="/books/geometry/mensuration/frustum/"
          title={{
            mr: "महत्त्वमापन M2: शंकूछेद व 7.2",
            semi: "Mensuration M2: Frustum & 7.2",
            en: "Mensuration M2: Frustum & 7.2",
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
                  mr: "सरावसंच 7.2",
                  semi: "Set 7.2 & Ex.",
                  en: "Set 7.2 & Ex.",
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
            {/* TAB 1: CONCEPTS */}
            {tab === "concepts" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {MENSURATION_M2_CONCEPTS.map((c, idx) => (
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
                      disabled={step === MENSURATION_M2_CONCEPTS.length - 1}
                      onClick={() =>
                        handleSelectConcept(
                          Math.min(MENSURATION_M2_CONCEPTS.length - 1, step + 1)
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

                {step === MENSURATION_M2_CONCEPTS.length - 1 && (
                  <Button
                    variant="default"
                    className="w-full"
                    onClick={() => setTab("sets")}
                  >
                    {t({
                      mr: "सरावसंच 7.2 व उदाहरणे सोडवा →",
                      semi: "Open Guided Practice Set 7.2 →",
                      en: "Open Guided Practice Set 7.2 →",
                    })}
                  </Button>
                )}
              </div>
            )}

            {/* TAB 2: PRACTICE SET 7.2 & SOLVED EXAMPLES 1-2 */}
            {tab === "sets" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory("ps72")}
                    className={cn(
                      "rounded-xl border py-2 text-xs font-bold transition cursor-pointer",
                      category === "ps72"
                        ? "border-blue-600 bg-blue-50 text-blue-800"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    )}
                  >
                    {t({
                      mr: "सरावसंच 7.2 (3)",
                      semi: "Practice Set 7.2 (3)",
                      en: "Practice Set 7.2 (3)",
                    })}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectCategory("examples")}
                    className={cn(
                      "rounded-xl border py-2 text-xs font-bold transition cursor-pointer",
                      category === "examples"
                        ? "border-purple-600 bg-purple-50 text-purple-800"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    )}
                  >
                    {t({
                      mr: "सोडवलेली उदा. (1–2)",
                      semi: "Solved Examples (1–2)",
                      en: "Solved Examples (1–2)",
                    })}
                  </button>
                </div>

                {/* Problem Picker Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {filteredProblems.map((item) => {
                    const selected = item.id === activeProblem.id;
                    const shortCode = item.code.replace("7.2 • ", "");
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

            {/* TAB 3: QUIZ */}
            {tab === "quiz" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-700">
                    {t({
                      mr: `प्रश्न ${quizIdx + 1} / ${MENSURATION_M2_QUIZ.length}`,
                      semi: `Question ${quizIdx + 1} of ${MENSURATION_M2_QUIZ.length}`,
                      en: `Question ${quizIdx + 1} of ${MENSURATION_M2_QUIZ.length}`,
                    })}
                  </span>
                  <div className="flex gap-1">
                    {MENSURATION_M2_QUIZ.map((q, idx) => (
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
                          setQuizIdx((i) => (i + 1) % MENSURATION_M2_QUIZ.length);
                          setSelectedOption(null);
                        }}
                      >
                        {quizIdx < MENSURATION_M2_QUIZ.length - 1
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

        <div className="flex gap-2">
          <Link href="/books/geometry/mensuration" className="shrink-0">
            <Button variant="outline">
              {t({ mr: "मुख्य पान", semi: "Hub", en: "Hub" })}
            </Button>
          </Link>
          <Link
            href="/books/geometry/mensuration/sector-arc"
            className="flex-1"
          >
            <Button variant="default" className="w-full">
              <span>
                {t({
                  mr: "पुढे: वर्तुळपाकळी व कंस (M3) →",
                  semi: "Next: Module 3 (Sector & Arc) →",
                  en: "Next: Module 3 (Sector & Arc) →",
                })}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
