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
import { CircleChordsStageLoader } from "@/components/three/circle/CircleChordsStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  CIRCLE_M3_CONCEPTS,
  CIRCLE_M3_PROBLEMS,
  CIRCLE_M3_QUIZ,
  type CircleM3Mode,
} from "@/data/chapters/circle-chords";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "ps35" | "examples";

export default function CircleTangentSecantChordsPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<CircleM3Mode>("tangent-secant-angle");
  const [param, setParam] = useState(60);
  const [showAdjust, setShowAdjust] = useState(false);
  const [step, setStep] = useState(0);

  // Practice Set 3.5 + Solved Examples 1–4
  const [category, setCategory] = useState<FilterCat>("ps35");
  const [selectedProblemId, setSelectedProblemId] = useState("ps35-q1");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = CIRCLE_M3_CONCEPTS[step];
  const currentQ = CIRCLE_M3_QUIZ[quizIdx];

  const filteredProblems = CIRCLE_M3_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleModeChange = (nextMode: CircleM3Mode) => {
    setMode(nextMode);
    if (nextMode === "tangent-secant-angle") {
      setParam((v) => Math.max(35, Math.min(115, v < 35 ? 60 : v)));
    } else {
      setParam((v) => Math.max(3, Math.min(9, v > 9 ? 6 : v)));
    }
  };

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = CIRCLE_M3_CONCEPTS[idx]?.linkedMode;
    if (lm) handleModeChange(lm);
  };

  const applyProblemPreset = (prob: (typeof CIRCLE_M3_PROBLEMS)[number]) => {
    handleModeChange(prob.presetMode);
    setParam(prob.presetParam);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = CIRCLE_M3_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      applyProblemPreset(first);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = CIRCLE_M3_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) applyProblemPreset(found);
  };

  const clampedDeg = Math.max(35, Math.min(115, param));
  const clampedSeg = Number(Math.max(3, Math.min(9, param)).toFixed(1));
  const fmtSeg = clampedSeg.toFixed(1).replace(/\.0$/, "");

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/circle/"
      title={t({
        mr: "३. स्पर्शिका-छेदिका व जीवांचे प्रमेय",
        semi: "Module 3: Tangent-Secant & Chords",
        en: "Module 3: Tangent-Secant & Chords",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <CircleModulePills current={3} />

        {/* Top Interactive 3D Stage */}
        <CircleChordsStageLoader mode={mode} param={param} />

        {/* Mode Switcher + Slider */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "tangent-secant-angle",
                  label: t({ mr: "स्पर्श-छेद कोन", semi: "Tan-Sec ∠", en: "Tan-Sec ∠" }),
                },
                {
                  id: "internal-chords",
                  label: t({ mr: "अंतर्छेदन", semi: "Inside AE·EB", en: "Inside Chords" }),
                },
                {
                  id: "external-chords",
                  label: t({ mr: "बाह्यछेदन", semi: "Outside AE·EB", en: "Outside Chords" }),
                },
                {
                  id: "tangent-secant-segment",
                  label: t({ mr: "EA·EB = ET²", semi: "EA·EB = ET²", en: "EA·EB = ET²" }),
                },
              ] as { id: CircleM3Mode; label: string }[]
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
              {mode === "tangent-secant-angle"
                ? `∠ABC = ∠ATB = ${clampedDeg.toFixed(0)}° (arc ${(2 * clampedDeg).toFixed(0)}°)`
                : mode === "internal-chords"
                  ? `AE=${fmtSeg}, EB=6, CE=4 ⇒ ED=${((clampedSeg * 6) / 4).toFixed(1).replace(/\.0$/, "")}`
                  : mode === "external-chords"
                    ? `PQ=${fmtSeg}, PR=${(clampedSeg + 10).toFixed(1).replace(/\.0$/, "")} ⇒ PT=${((clampedSeg * (clampedSeg + 10)) / 8).toFixed(1).replace(/\.0$/, "")}`
                    : `EA=${fmtSeg}, EB=${(clampedSeg + 10).toFixed(1).replace(/\.0$/, "")} ⇒ ET≈${Math.sqrt(clampedSeg * (clampedSeg + 10)).toFixed(1)}`}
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
            <div className="flex items-center gap-2.5 border-t border-slate-100 pt-2 text-[11px] font-bold text-slate-700">
              <span className="shrink-0">
                {mode === "tangent-secant-angle"
                  ? `∠ABC = ${clampedDeg.toFixed(0)}°`
                  : mode === "internal-chords"
                    ? `AE = ${fmtSeg}`
                    : mode === "external-chords"
                      ? `PQ = ${fmtSeg}`
                      : `EA = ${fmtSeg}`}
              </span>
              <input
                type="range"
                min={mode === "tangent-secant-angle" ? 35 : 3}
                max={mode === "tangent-secant-angle" ? 115 : 9}
                step={mode === "tangent-secant-angle" ? 1 : 0.1}
                value={mode === "tangent-secant-angle" ? clampedDeg : clampedSeg}
                onChange={(e) => setParam(Number(e.target.value))}
                aria-label="Circle theorem parameter slider"
                className="h-2 flex-1 accent-sky-600 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/circle/m3-tangent-secant-chords.mp3"
          fallbackDuration="1:25"
          ariaLabel="Play Circle Module 3 audio guide"
          title={t({
            mr: "ऑडिओ: स्पर्शिका-छेदिका कोन व जीवांचे प्रमेय",
            semi: "Audio Guide: Tangent-Secant & Chords Theorems",
            en: "Audio Guide: Tangent-Secant & Chords",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“∠ABC = ½ कंस, AE×EB = CE×ED, व EA×EB = ET²...”",
            semi: "“Tangent-Secant ∠ = ½ Arc, AE×EB = CE×ED & ET²...”",
            en: "“Tangent-Secant ∠ = ½ arc, AE×EB = CE×ED, and EA×EB = ET²...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="circle-m3"
          href="/books/geometry/circle/tangent-secant-chords/"
          title={{
            mr: "वर्तुळ M3: जीवा व स्पर्शिका-छेदिका",
            semi: "Circle M3: Chords & Tangent-Secant",
            en: "Circle M3: Chords & Tangent-Secant",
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
                label: t({ mr: "प्रमेये (4)", semi: "Theorems", en: "Theorems" }),
              },
              {
                id: "sets" as DrawerTab,
                icon: ListChecks,
                label: t({
                  mr: "सराव 3.5",
                  semi: "Set 3.5 & Ex",
                  en: "Set 3.5 & Ex",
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
                    {CIRCLE_M3_CONCEPTS.map((c, idx) => (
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
                    Pages 74–82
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
                  {step < CIRCLE_M3_CONCEPTS.length - 1 ? (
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
                        mr: "सरावसंच 3.5 सोडवा →",
                        semi: "Solve Set 3.5 →",
                        en: "Solve Set 3.5 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SET 3.5 + SOLVED EXAMPLES */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      {
                        id: "ps35",
                        label: t({ mr: "सरावसंच 3.5 (5)", semi: "Set 3.5 (5 Qs)", en: "Set 3.5 (5 Qs)" }),
                      },
                      {
                        id: "examples",
                        label: t({ mr: "सोडवलेली (4)", semi: "Solved Ex (4)", en: "Solved Ex (4)" }),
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
                    Question {quizIdx + 1} / {CIRCLE_M3_QUIZ.length}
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
                          !showResult &&
                            "cursor-pointer border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40",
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
                          (i - 1 + CIRCLE_M3_QUIZ.length) %
                          CIRCLE_M3_QUIZ.length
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
                      setQuizIdx((i) => (i + 1) % CIRCLE_M3_QUIZ.length);
                    }}
                  >
                    {quizIdx < CIRCLE_M3_QUIZ.length - 1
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
          <Link href="/books/geometry/circle/arcs-inscribed/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t({ mr: "मॉड्यूल २", semi: "Module 2", en: "Module 2" })}
            </Button>
          </Link>
          <Link href="/books/geometry/circle/problem-set-3/">
            <Button className="w-full bg-sky-700 hover:bg-sky-800 text-xs">
              {t({ mr: "पुढे: मॉड्यूल ४ →", semi: "Next: Module 4 →", en: "Next: Module 4 →" })}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
