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
import { CircleModulePills } from "@/components/chapters/CircleModulePills";
import { CircleTangentStageLoader } from "@/components/three/circle/CircleTangentStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  CIRCLE_M1_CONCEPTS,
  CIRCLE_M1_PROBLEMS,
  CIRCLE_M1_QUIZ,
  type CircleM1Mode,
} from "@/data/chapters/circle";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "ps31" | "ps32" | "examples";

export default function CircleTangentsTouchingPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<CircleM1Mode>("tangent-90");
  const [r1, setR1] = useState(6);
  const [r2, setR2] = useState(4);
  const [dist, setDist] = useState(6);
  const [showAdjust, setShowAdjust] = useState(false);
  const [step, setStep] = useState(0);

  // Practice Sets 3.1 & 3.2 + Examples
  const [category, setCategory] = useState<FilterCat>("ps31");
  const [selectedProblemId, setSelectedProblemId] = useState("ps31-q1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = CIRCLE_M1_CONCEPTS[step];
  const currentQ = CIRCLE_M1_QUIZ[quizIdx];

  const filteredProblems = CIRCLE_M1_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = CIRCLE_M1_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = CIRCLE_M1_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
      setR1(first.presetR1);
      setR2(first.presetR2);
      setDist(first.presetDist);
    }
  };

  const handleModeChange = (nextMode: CircleM1Mode) => {
    setMode(nextMode);
    if (nextMode === "external-touch" || nextMode === "internal-touch") {
      setR1((prev) => Math.max(2, Math.min(9, prev)));
      setR2((prev) => Math.max(1, Math.min(7, prev)));
    } else if (nextMode === "tangent-segments") {
      const clampedR = Math.max(2, Math.min(10, r1));
      setR1(clampedR);
      setDist((prev) => Math.max(clampedR + 1, Math.min(16, prev)));
    } else {
      setR1((prev) => Math.max(2, Math.min(10, prev)));
      setDist((prev) => Math.max(2, Math.min(16, prev)));
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = CIRCLE_M1_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      setR1(found.presetR1);
      setR2(found.presetR2);
      setDist(found.presetDist);
    }
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/circle/"
      title={t({
        mr: "१. स्पर्शिका व स्पर्शवर्तुळे (3.1–3.2)",
        semi: "Module 1: Tangents & Touching Circles",
        en: "Module 1: Tangents & Touching Circles",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <CircleModulePills current={1} />

        {/* Top Interactive 3D Circle Stage */}
        <CircleTangentStageLoader
          mode={mode}
          r1={r1}
          r2={r2}
          dist={dist}
          highlightDirectTangent={tab === "sets" && activeProblem?.id === "ps32-q5"}
        />

        {/* Compact Mode Switcher + Collapsible Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "tangent-90",
                  label: t({ mr: "स्पर्शिका 90°", semi: "Tangent 90°", en: "Tangent 90°" }),
                },
                {
                  id: "tangent-segments",
                  label: t({ mr: "DP = DQ", semi: "DP = DQ", en: "DP = DQ" }),
                },
                {
                  id: "external-touch",
                  label: t({ mr: "बाह्यस्पर्शी (R+r)", semi: "External (R+r)", en: "External (R+r)" }),
                },
                {
                  id: "internal-touch",
                  label: t({ mr: "अंतर्स्पर्शी (R−r)", semi: "Internal |R−r|", en: "Internal |R−r|" }),
                },
              ] as { id: CircleM1Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModeChange(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
                  mode === m.id
                    ? "bg-sky-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-extrabold text-sky-800">
              {mode === "tangent-90"
                ? `r=${Math.max(2, Math.min(10, r1))}, AB=${Math.max(2, Math.min(16, dist))}`
                : mode === "tangent-segments"
                  ? `r=${Math.max(2, Math.min(10, r1))}, OD=${Math.max(Math.max(2, Math.min(10, r1)) + 1, Math.min(16, dist))}`
                  : mode === "external-touch"
                    ? `R=${Math.max(2, Math.min(9, r1))}, r=${Math.max(1, Math.min(7, r2))} ⇒ d=${(Math.max(2, Math.min(9, r1)) + Math.max(1, Math.min(7, r2))).toFixed(1)}`
                    : `R=${Math.max(2, Math.min(9, r1))}, r=${Math.max(1, Math.min(7, r2))} ⇒ d=${Math.abs(Math.max(2, Math.min(9, r1)) - Math.max(1, Math.min(7, r2))).toFixed(1)}`}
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
            <div className="space-y-2 border-t border-slate-100 pt-2 text-[11px] font-bold text-slate-700">
              {(mode === "tangent-90" || mode === "tangent-segments") ? (
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <div className="flex justify-between">
                      <span>Radius r = {Math.max(2, Math.min(10, r1))}</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={10}
                      step={0.5}
                      value={Math.max(2, Math.min(10, r1))}
                      onChange={(e) => {
                        const nextR = Number(e.target.value);
                        setR1(nextR);
                        if (mode === "tangent-segments" && dist < nextR + 1) {
                          setDist(nextR + 1);
                        }
                      }}
                      aria-label="Circle radius r slider"
                      className="h-2 w-full accent-sky-600 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <span>
                        {mode === "tangent-90"
                          ? `AB = ${Math.max(2, Math.min(16, dist))}`
                          : `OD = ${Math.max(Math.max(2, Math.min(10, r1)) + 1, Math.min(16, dist))}`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={mode === "tangent-90" ? 2 : Math.max(2, Math.min(10, r1)) + 1}
                      max={16}
                      step={0.5}
                      value={Math.max(mode === "tangent-90" ? 2 : Math.max(2, Math.min(10, r1)) + 1, Math.min(16, dist))}
                      onChange={(e) => setDist(Number(e.target.value))}
                      aria-label="Distance slider"
                      className="h-2 w-full accent-teal-600 cursor-pointer"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <div className="flex justify-between">
                      <span>Radius R = {Math.max(2, Math.min(9, r1))}</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={9}
                      step={0.1}
                      value={Math.max(2, Math.min(9, r1))}
                      onChange={(e) => setR1(Number(e.target.value))}
                      aria-label="First circle radius R slider"
                      className="h-2 w-full accent-sky-600 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <span>Radius r = {Math.max(1, Math.min(7, r2))}</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={7}
                      step={0.1}
                      value={Math.max(1, Math.min(7, r2))}
                      onChange={(e) => setR2(Number(e.target.value))}
                      aria-label="Second circle radius r slider"
                      className="h-2 w-full accent-amber-600 cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Real Offline Marathi + Semi-English Audio Guide */}
        <AudioGuideCard
          src="/audio/circle/m1-tangents-touching.mp3"
          fallbackDuration="1:14"
          ariaLabel="Play Circle Module 1 audio guide"
          title={t({
            mr: "ऑडिओ: स्पर्शिका प्रमेय, DP=DQ व स्पर्शवर्तुळे",
            semi: "Audio Guide: Tangents & Touching Circles",
            en: "Audio Guide: Tangents & Touching Circles",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“स्पर्शिका त्रिज्येला 90° लंब असते, DP=DQ, बाह्यस्पर्शी R+r...”",
            semi: "“Tangent ⊥ Radius (90°), DP = DQ, External R+r, Internal |R−r|...”",
            en: "“Tangent ⊥ radius (90°), DP = DQ, and touching circles R±r...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="circle-m1"
          href="/books/geometry/circle/tangents-touching/"
          title={{
            mr: "वर्तुळ M1: स्पर्शिका व स्पर्शवर्तुळे",
            semi: "Circle M1: Tangents & Touching Circles",
            en: "Circle M1: Tangents & Touching Circles",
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
                label: t({ mr: "प्रमेये (5)", semi: "Theorems", en: "Theorems" }),
              },
              {
                id: "sets" as DrawerTab,
                icon: ListChecks,
                label: t({
                  mr: "सराव 3.1 & 3.2",
                  semi: "Sets 3.1 & 3.2",
                  en: "Sets 3.1 & 3.2",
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
                      ? "bg-white text-sky-700 shadow-xs"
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
                    {CIRCLE_M1_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectConcept(idx)}
                        className={cn(
                          "h-7 rounded-full px-2.5 text-xs font-bold transition cursor-pointer",
                          idx === step
                            ? "bg-sky-700 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        )}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    Pages 47–58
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
                  {step < CIRCLE_M1_CONCEPTS.length - 1 ? (
                    <Button
                      size="sm"
                      className="bg-sky-700 hover:bg-sky-800"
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
                      className="bg-sky-700 hover:bg-sky-800"
                      onClick={() => setTab("sets")}
                    >
                      {t({
                        mr: "सरावसंच 3.1 व 3.2 →",
                        semi: "Solve 3.1 & 3.2 →",
                        en: "Solve 3.1 & 3.2 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SETS 3.1 & 3.2 + EXAMPLES */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      {
                        id: "ps31",
                        label: t({ mr: "सराव 3.1 (4)", semi: "Set 3.1 (4 Qs)", en: "Set 3.1 (4)" }),
                      },
                      {
                        id: "ps32",
                        label: t({ mr: "सराव 3.2 (5)", semi: "Set 3.2 (5 Qs)", en: "Set 3.2 (5)" }),
                      },
                      {
                        id: "examples",
                        label: t({ mr: "सोडवलेली & कृती", semi: "Solved & Act.", en: "Solved & Act." }),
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
                          ? "bg-sky-700 text-white"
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
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-sky-700">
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
                        className="rounded-xl border border-sky-200/80 bg-sky-50/50 p-2.5 space-y-1"
                      >
                        <p className="text-[11px] font-bold text-sky-900">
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
                        className="bg-sky-700 hover:bg-sky-800"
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
                        className="bg-sky-700 hover:bg-sky-800"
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
                    Question {quizIdx + 1} / {CIRCLE_M1_QUIZ.length}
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
                          !showResult && "cursor-pointer",
                          showResult && "cursor-default",
                          !showResult &&
                            "border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40",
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
                  <div className="rounded-2xl border border-sky-200 bg-sky-50/80 p-3 space-y-1.5">
                    <p className="text-xs font-bold text-sky-900">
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
                          (i - 1 + CIRCLE_M1_QUIZ.length) %
                          CIRCLE_M1_QUIZ.length
                      );
                    }}
                  >
                    {t({ mr: "मागील", semi: "Prev", en: "Prev" })}
                  </Button>
                  <Button
                    size="sm"
                    className="bg-sky-700 hover:bg-sky-800"
                    onClick={() => {
                      setSelectedOption(null);
                      setQuizIdx((i) => (i + 1) % CIRCLE_M1_QUIZ.length);
                    }}
                  >
                    {quizIdx < CIRCLE_M1_QUIZ.length - 1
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
          <Link href="/books/geometry/circle/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "प्रकरण ३ हब", semi: "Circle Hub", en: "Circle Hub" })}
            </Button>
          </Link>
          <Link href="/books/geometry/circle/arcs-inscribed/">
            <Button className="w-full bg-sky-700 hover:bg-sky-800 text-xs">
              {t({ mr: "पुढे: मॉड्यूल २ →", semi: "Next: Module 2 →", en: "Next: Module 2 →" })}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
