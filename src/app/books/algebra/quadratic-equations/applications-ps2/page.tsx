"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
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
import { AlgebraCh2Pills } from "@/components/chapters/AlgebraCh2Pills";
import { QuadAppsStageLoader } from "@/components/three/algebra/QuadAppsStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  ALG2_M4_CONCEPTS,
  ALG2_M4_PROBLEMS,
  ALG2_M4_QUIZ,
  type Alg2M4Mode,
} from "@/data/chapters/quadratic-m4";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set26a" | "set26b" | "ps2";

export default function QuadraticAppsPs2Page() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<Alg2M4Mode>("kandachal");

  // Always-open interactive 3D slider states for ALL 4 modes
  const [kandX, setKandX] = useState(5);    // 2..8 m
  const [trainV, setTrainV] = useState(45); // 25..60 km/h step 5
  const [trapX, setTrapX] = useState(7);    // 5..9 cm
  const [tapX, setTapX] = useState(3);      // 1..6 h

  const [step, setStep] = useState(0);

  // Set 2.6 + Problem Set 2 state
  const [category, setCategory] = useState<FilterCat>("set26a");
  const [selectedProblemId, setSelectedProblemId] = useState("ex-kandachal-train");
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = ALG2_M4_CONCEPTS[step];
  const currentQ = ALG2_M4_QUIZ[quizIdx];

  const filteredProblems = ALG2_M4_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = ALG2_M4_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = ALG2_M4_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = ALG2_M4_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  const kandLhs = kandX * kandX + (kandX + 7) * (kandX + 7);
  const kandRhs = (kandX + 8) * (kandX + 8);
  const trainSavedMin = Math.round((360 / trainV - 360 / (trainV + 5)) * 60);
  const trapArea = 0.5 * (trapX + (2 * trapX + 1)) * (trapX - 4);
  const tapPct = Math.round((2 / tapX + 2 / (tapX + 3)) * 100);

  return (
    <AppShell
      hideBottomNav
      backHref="/books/algebra/quadratic-equations/"
      title={t({
        mr: "४. शाब्दिक उपयोजन (2.6) व संकीर्ण २",
        semi: "Module 4: Word Apps (2.6) & PS 2",
        en: "Module 4: Applications & Problem Set 2",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Quick M1-M4 + Game Pill Switcher */}
        <AlgebraCh2Pills current={4} />

        {/* Interactive 3D Word Applications Stage */}
        <QuadAppsStageLoader
          mode={mode}
          kandX={kandX}
          trainV={trainV}
          trapX={trapX}
          tapX={tapX}
        />

        {/* Mode Switcher + Always-Visible Interactive 3D Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "kandachal",
                  label: t({ mr: "कांदाचाळ (5,12,13)", semi: "Kandachal p.50", en: "Kandachal p.50" }),
                },
                {
                  id: "train-speed",
                  label: t({ mr: "आगगाडी 360 km", semi: "Train 360 km", en: "Train 360 km" }),
                },
                {
                  id: "trapezium",
                  label: t({ mr: "समलंब 33 cm²", semi: "Trapezium 2.6", en: "Trapezium 2.6" }),
                },
                {
                  id: "dual-taps",
                  label: t({ mr: "दोन नळ (PS2 Q15★)", semi: "Dual Taps Q15★", en: "Dual Taps Q15★" }),
                },
              ] as { id: Alg2M4Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold cursor-pointer truncate",
                  mode === m.id
                    ? "bg-indigo-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Live Contextual Slider Lab for ALL 4 Modes */}
          <div className="space-y-2 rounded-xl border border-indigo-100 bg-indigo-50/45 p-2.5 text-[11px] font-bold text-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-extrabold text-indigo-800 border border-indigo-100">
                <SlidersHorizontal className="h-3 w-3 shrink-0 text-indigo-600" />
                {mode === "train-speed"
                  ? `v=${trainV} vs ${trainV + 5} km/h ⇒ Saves ${trainSavedMin} min${
                      trainSavedMin === 48 ? " ✓!" : " (Target 48m)"
                    }`
                  : mode === "trapezium"
                    ? `AB=${trapX}, CD=${2 * trapX + 1}, h=${trapX - 4} ⇒ Area=${trapArea} cm²${
                        trapArea === 33 ? " ✓!" : ""
                      }`
                    : mode === "dual-taps"
                      ? `Taps ${tapX}h & ${tapX + 3}h in 2h = ${tapPct}%${
                          tapPct === 100 ? " FULL ✓!" : ""
                        }`
                      : `${kandX}² + ${kandX + 7}² = ${kandLhs} vs ${kandX + 8}² = ${kandRhs}${
                          kandLhs === kandRhs ? " ✓!" : ""
                        }`}
              </span>

              {mode === "kandachal" && (
                <div className="flex items-center gap-1">
                  {[3, 5, 7].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setKandX(val)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        kandX === val
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      x={val}
                      {val === 5 ? "✓" : ""}
                    </button>
                  ))}
                </div>
              )}

              {mode === "train-speed" && (
                <div className="flex items-center gap-1">
                  {[30, 45, 60].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setTrainV(val)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        trainV === val
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {val}
                      {val === 45 ? "✓" : ""}
                    </button>
                  ))}
                </div>
              )}

              {mode === "trapezium" && (
                <div className="flex items-center gap-1">
                  {[5, 7, 8].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setTrapX(val)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        trapX === val
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      x={val}
                      {val === 7 ? "✓" : ""}
                    </button>
                  ))}
                </div>
              )}

              {mode === "dual-taps" && (
                <div className="flex items-center gap-1">
                  {[2, 3, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setTapX(val)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        tapX === val
                          ? "bg-indigo-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {val}h
                      {val === 3 ? "✓" : ""}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {mode === "kandachal" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `कांदाचाळ रुंदी x = ${kandX} मी बदला (पायथागोरस x=5 वर जुळतो!):`,
                    semi: `Slide Breadth x = ${kandX}m (Watch Pythagoras lock 5, 12, 13 at x=5!):`,
                    en: `Slide Breadth x = ${kandX}m (Matches hypotenuse² at x = 5m):`,
                  })}
                </span>
                <input
                  type="range"
                  min={2}
                  max={8}
                  step={1}
                  value={kandX}
                  onChange={(e) => setKandX(Number(e.target.value))}
                  aria-label="Kandachal breadth x slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}

            {mode === "train-speed" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `गाडीचा सुरुवातीचा वेग v = ${trainV} किमी/तास (48 मिनिटे वाचवण्यासाठी v=45 पहा):`,
                    semi: `Slide Speed v = ${trainV} km/h (+5 km/h saves 48 min at v = 45!):`,
                    en: `Slide Train Speed v = ${trainV} km/h (Target saved time = 48 min):`,
                  })}
                </span>
                <input
                  type="range"
                  min={25}
                  max={60}
                  step={5}
                  value={trainV}
                  onChange={(e) => setTrainV(Number(e.target.value))}
                  aria-label="Train speed v slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}

            {mode === "trapezium" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `समलंब बाजू AB = x = ${trapX} सेमी बदला (क्षेत्रफळ 33 साठी x=7 पहा):`,
                    semi: `Slide Side AB = x = ${trapX} cm (Watch 3D trapezium hit 33 cm² at x = 7!):`,
                    en: `Slide Top Base AB = x = ${trapX} cm (Target Area = 33 cm² at x = 7):`,
                  })}
                </span>
                <input
                  type="range"
                  min={5}
                  max={9}
                  step={1}
                  value={trapX}
                  onChange={(e) => setTrapX(Number(e.target.value))}
                  aria-label="Trapezium side x slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}

            {mode === "dual-taps" && (
              <label className="flex flex-col gap-1">
                <span>
                  {t({
                    mr: `मोठ्या नळाचा एकट्याचा वेळ x = ${tapX} तास (2 तासांत 100% साठी x = 3 पहा):`,
                    semi: `Slide Larger Tap x = ${tapX}h (Smaller = ${tapX + 3}h ⇒ 100% Full at x = 3!):`,
                    en: `Slide Larger Tap time x = ${tapX}h (Tank fills 100% in 2h at x = 3):`,
                  })}
                </span>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={tapX}
                  onChange={(e) => setTapX(Number(e.target.value))}
                  aria-label="Larger water tap hours slider"
                  className="h-2 w-full accent-indigo-600 cursor-pointer"
                />
              </label>
            )}
          </div>
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch2-m4-apps-ps2.mp3"
          fallbackDuration="1:17"
          ariaLabel="Play Algebra Chapter 2 Module 4 audio guide"
          title={t({
            mr: "ऑडिओ: शाब्दिक उदाहरणे (2.6) व संकीर्ण प्रश्नसंग्रह २",
            semi: "Audio Guide: Applications (2.6) & Problem Set 2",
            en: "Audio Guide: Word Problems & Problem Set 2",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“तिवसा कांदाचाळ, 360 किमी गाडी, समलंब चौकोन आणि दोन नळांवरील स्टार प्रश्न...”",
            semi: "“Kandachal Pythagoras, 360 km train 48 min rule, trapezium & PS 2 Q15★...”",
            en: "“Geometry, speed, shared work rates & rejecting invalid roots...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="alg2-m4"
          href="/books/algebra/quadratic-equations/applications-ps2/"
          title={{
            mr: "बीजगणित Ch.2 M4: 2.6 व संकीर्ण २",
            semi: "Algebra Ch.2 M4: Apps & PS 2",
            en: "Algebra Ch.2 M4: Applications & Problem Set 2",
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
                  mr: "2.6 व संकीर्ण २",
                  semi: "2.6 & PS 2",
                  en: "2.6 & PS 2",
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
                    {ALG2_M4_CONCEPTS.map((c, idx) => (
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
                    Pages 50–54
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
                    <div key={i} className="text-xs sm:text-sm text-slate-950">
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
                  {step < ALG2_M4_CONCEPTS.length - 1 ? (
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
                        mr: "2.6 व संकीर्ण २ सोडवा →",
                        semi: "Solve 2.6 & PS 2 →",
                        en: "Solve 2.6 & PS 2 →",
                      })}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE SET 2.6 & COMPLETE PROBLEM SET 2 */}
            {tab === "sets" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      {
                        id: "set26a",
                        label: t({ mr: "2.6 (Q1–5)", semi: "2.6 (Q1–5)", en: "2.6 (Q1–5)" }),
                      },
                      {
                        id: "set26b",
                        label: t({ mr: "2.6 (Q6–10★)", semi: "2.6 (Q6–10★)", en: "2.6 (Q6–10★)" }),
                      },
                      {
                        id: "ps2",
                        label: t({ mr: "संकीर्ण 2 (2–15★)", semi: "PS 2 (2–15★)", en: "PS 2 (2–15★)" }),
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
                  <div className="pt-1 text-xs sm:text-sm text-slate-950">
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
                    <div className="text-xs sm:text-sm text-teal-950">
                      <MathFormula latex={activeProblem.answerLatex} display />
                    </div>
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
                    Question {quizIdx + 1} / {ALG2_M4_QUIZ.length}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    Set 2.6 &amp; Problem Set 2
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
                          (i - 1 + ALG2_M4_QUIZ.length) % ALG2_M4_QUIZ.length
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
                      setQuizIdx((i) => (i + 1) % ALG2_M4_QUIZ.length);
                    }}
                  >
                    {quizIdx < ALG2_M4_QUIZ.length - 1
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
          <Link href="/books/algebra/quadratic-equations/formula-discriminant/">
            <Button variant="outline" className="w-full text-xs">
              {t({ mr: "← मॉड्यूल ३", semi: "← Module 3", en: "← Module 3" })}
            </Button>
          </Link>
          <Link href="/books/algebra/quadratic-equations/#challenge">
            <Button className="w-full bg-indigo-700 hover:bg-indigo-800 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {t({ mr: "60s गेम आव्हान →", semi: "60s Challenge →", en: "60s Challenge →" })}
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
