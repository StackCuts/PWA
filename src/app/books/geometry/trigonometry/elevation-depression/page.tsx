"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Eye,
  HelpCircle,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { TrigElevationStageLoader } from "@/components/three/trig/TrigElevationStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  MODULE3_CONCEPTS,
  MODULE3_QUIZ,
  MODULE3_SOLVED_EXAMPLES,
  type ElevationMode,
} from "@/data/chapters/trigonometry-elevation";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "lab" | "quiz";

export default function TrigonometryElevationPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<ElevationMode>("elevation");
  const [angleDeg, setAngleDeg] = useState(60);
  const [knownMeters, setKnownMeters] = useState(10);
  const [step, setStep] = useState(0);

  // Solved examples state in Lab tab
  const [selectedExId, setSelectedExId] = useState(MODULE3_SOLVED_EXAMPLES[0].id);
  const [revealedCount, setRevealedCount] = useState(1);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = MODULE3_CONCEPTS[step];
  const currentQ = MODULE3_QUIZ[quizIdx];
  const activeEx =
    MODULE3_SOLVED_EXAMPLES.find((e) => e.id === selectedExId) ??
    MODULE3_SOLVED_EXAMPLES[0];

  const rad = (angleDeg * Math.PI) / 180;
  const tanV = Math.tan(rad);
  const unknownMeters =
    mode === "elevation" ? knownMeters * tanV : knownMeters / tanV;

  const liveFormulaLatex =
    mode === "elevation"
      ? `AB = BC \\times \\tan ${angleDeg}^\\circ = ${knownMeters} \\times ${tanV.toFixed(2)} = ${unknownMeters.toFixed(1)}\\text{ m}`
      : `BC = \\frac{AB}{\\tan ${angleDeg}^\\circ} = \\frac{${knownMeters}}{${tanV.toFixed(2)}} = ${unknownMeters.toFixed(1)}\\text{ m}`;

  const handleSelectConceptStep = (idx: number) => {
    setStep(idx);
    const linked = MODULE3_CONCEPTS[idx]?.linkedMode;
    if (linked) {
      setMode(linked);
      if (linked === "elevation") {
        setAngleDeg(60);
        setKnownMeters(10);
      } else {
        setAngleDeg(30);
        setKnownMeters(40);
      }
    }
  };

  const handleSwitchMode = (nextMode: ElevationMode) => {
    setMode(nextMode);
    if (nextMode === "elevation") {
      setAngleDeg(60);
      setKnownMeters(10);
    } else {
      setAngleDeg(30);
      setKnownMeters(40);
    }
  };

  const handleLoadExample = (exId: string) => {
    const found = MODULE3_SOLVED_EXAMPLES.find((e) => e.id === exId);
    setSelectedExId(exId);
    setRevealedCount(1);
    if (found) {
      setMode(found.mode);
      setAngleDeg(found.presetAngleDeg);
      setKnownMeters(found.presetBaseOrHeight);
    }
  };

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/trigonometry"
      title={t({
        mr: "३. उन्नत कोन व अवनत कोन",
        semi: "Module 3: Elevation & Depression",
        en: "Module 3: Elevation & Depression",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Top Interactive 3D Elevation & Depression Stage */}
        <TrigElevationStageLoader
          mode={mode}
          angleDeg={angleDeg}
          knownMeters={knownMeters}
        />

        {/* Compact 3D Sandbox Strip: Elevation vs Depression + Angle Slider */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleSwitchMode("elevation")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-xl border py-2 px-2 text-xs font-extrabold transition cursor-pointer",
                mode === "elevation"
                  ? "border-emerald-600 bg-emerald-50 text-emerald-900 shadow-xs"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
              )}
            >
              <ArrowUpRight className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>
                {t({
                  mr: "उन्नत कोन (वर)",
                  semi: "Elevation (वर पहा)",
                  en: "Elevation (Up)",
                })}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode("depression")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-xl border py-2 px-2 text-xs font-extrabold transition cursor-pointer",
                mode === "depression"
                  ? "border-orange-600 bg-orange-50 text-orange-950 shadow-xs"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
              )}
            >
              <ArrowDownRight className="h-4 w-4 text-orange-600 shrink-0" />
              <span>
                {t({
                  mr: "अवनत कोन (खाली)",
                  semi: "Depression (खाली पहा)",
                  en: "Depression (Down)",
                })}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="shrink-0 text-[11px] font-bold text-slate-700">
              θ = {angleDeg}°
            </span>
            <input
              type="range"
              min={20}
              max={70}
              step={1}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              aria-label="Elevation or depression angle slider"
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

          {/* Live Live-Tan Calculation Pill */}
          <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-3 py-1.5 text-center text-xs font-bold text-blue-950">
            <MathFormula latex={liveFormulaLatex} />
          </div>
        </div>

        {/* Audio Explanation Card */}
        <AudioGuideCard
          src="/audio/trigonometry/m3-elevation-depression.mp3"
          fallbackDuration="1:17"
          ariaLabel="Play Module 3 audio guide"
          title={t({
            mr: "ऑडिओ: उन्नत व अवनत कोन",
            semi: "Audio Guide: Elevation & Depression",
            en: "Audio Guide: Elevation & Depression",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“क्षितिज रेषा AM ∥ BC असल्याने व्युत्क्रम कोन ∠ACB = θ होतो...”",
            semi: "“AM ∥ BC असल्याने Alternate Angle ने ∠ACB = ∠MAC = θ मिळतो...”",
            en: "“Since AM ∥ BC, alternate interior angles make ∠ACB = ∠MAC = θ...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="trig-m3"
          href="/books/geometry/trigonometry/elevation-depression/"
          title={{
            mr: "त्रिकोणमिती M3: उन्नत व अवनत कोन",
            semi: "Trig M3: Elevation & Depression",
            en: "Trig M3: Elevation & Depression",
          }}
          solvedProblemId={
            tab === "lab" &&
            activeEx &&
            revealedCount >= activeEx.steps.length
              ? activeEx.id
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
                id: "lab" as DrawerTab,
                icon: Compass,
                label: t({
                  mr: "प्रयोग व उदा.",
                  semi: "3D Lab & Ex.",
                  en: "3D Lab & Ex.",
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
                    {MODULE3_CONCEPTS.map((c, idx) => (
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
                      disabled={step === MODULE3_CONCEPTS.length - 1}
                      onClick={() =>
                        handleSelectConceptStep(
                          Math.min(MODULE3_CONCEPTS.length - 1, step + 1)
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

                {step === MODULE3_CONCEPTS.length - 1 && (
                  <Button
                    variant="default"
                    className="w-full"
                    onClick={() => setTab("lab")}
                  >
                    {t({
                      mr: "३D प्रयोग व सोडवलेली उदाहरणे पहा →",
                      semi: "Open 3D Lab & Solved Examples →",
                      en: "Open 3D Lab & Solved Examples →",
                    })}
                  </Button>
                )}
              </div>
            )}

            {/* TAB 2: 3D LAB + SOLVED EXAMPLES 1-3 */}
            {tab === "lab" && (
              <div className="space-y-4">
                {/* Distance / Height Adjuster */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>
                      {mode === "elevation"
                        ? t({
                            mr: "झाडापासून अंतर (BC):",
                            semi: "Ground Distance (BC):",
                            en: "Ground Distance (BC):",
                          })
                        : t({
                            mr: "इमारतीची उंची (AB):",
                            semi: "Building Height (AB):",
                            en: "Building Height (AB):",
                          })}
                    </span>
                    <span className="text-blue-700 font-extrabold">
                      {knownMeters} m
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={60}
                    step={5}
                    value={knownMeters}
                    onChange={(e) => setKnownMeters(Number(e.target.value))}
                    aria-label="Distance or height slider"
                    className="h-2 w-full accent-blue-700 cursor-pointer"
                  />
                </div>

                {/* Textbook Solved Examples Selector */}
                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                    {t({
                      mr: "पाठ्यपुस्तकातील सोडवलेली उदाहरणे (Pages 133–136):",
                      semi: "Textbook Solved Examples (Ex. 1–4):",
                      en: "Textbook Solved Examples (Ex. 1–4):",
                    })}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {MODULE3_SOLVED_EXAMPLES.map((ex, i) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => handleLoadExample(ex.id)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                          activeEx.id === ex.id
                            ? "border-blue-700 bg-blue-700 text-white shadow-xs"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                        )}
                      >
                        Ex. {i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Example Box */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-blue-700">
                      {activeEx.code}
                    </span>
                    <Badge variant="outline" className="text-[10px] px-2 py-0">
                      {activeEx.mode === "elevation" ? "Elevation" : "Depression"}
                    </Badge>
                  </div>
                  <h3 className="text-xs font-extrabold text-slate-900">
                    {t(activeEx.title)}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {t(activeEx.statement)}
                  </p>
                </div>

                {/* Progressive Step Solver */}
                <div className="space-y-2">
                  {activeEx.steps.slice(0, revealedCount).map((st, idx) => (
                    <div
                      key={`${activeEx.id}-step-${idx}`}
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

                  {revealedCount >= activeEx.steps.length && (
                    <div className="rounded-xl border-2 border-emerald-500/40 bg-emerald-50 px-3 py-2 text-center">
                      <MathFormula latex={activeEx.answerLatex} display />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {revealedCount < activeEx.steps.length ? (
                    <Button
                      size="sm"
                      variant="default"
                      className="flex-1"
                      onClick={() =>
                        setRevealedCount((c) =>
                          Math.min(activeEx.steps.length, c + 1)
                        )
                      }
                    >
                      <span>
                        {t({
                          mr: `पुढची पायरी (${revealedCount}/${activeEx.steps.length})`,
                          semi: `Next Step (${revealedCount}/${activeEx.steps.length})`,
                          en: `Reveal Step ${revealedCount + 1} of ${activeEx.steps.length}`,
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

                  {revealedCount < activeEx.steps.length && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setRevealedCount(activeEx.steps.length)}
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
                      mr: `प्रश्न ${quizIdx + 1} / ${MODULE3_QUIZ.length}`,
                      semi: `Question ${quizIdx + 1} of ${MODULE3_QUIZ.length}`,
                      en: `Question ${quizIdx + 1} of ${MODULE3_QUIZ.length}`,
                    })}
                  </span>
                  <div className="flex gap-1">
                    {MODULE3_QUIZ.map((q, idx) => (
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
                          "flex items-center justify-center gap-1.5 rounded-xl border p-3 text-xs sm:text-sm font-bold transition cursor-pointer text-center",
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
                          setQuizIdx((i) => (i + 1) % MODULE3_QUIZ.length);
                          setSelectedOption(null);
                        }}
                      >
                        {quizIdx < MODULE3_QUIZ.length - 1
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
          <Link href="/books/geometry/trigonometry" className="shrink-0">
            <Button variant="outline">
              {t({ mr: "मुख्य पान", semi: "Hub", en: "Hub" })}
            </Button>
          </Link>
          <Link
            href="/books/geometry/trigonometry/applications"
            className="flex-1"
          >
            <Button variant="default" className="w-full">
              <span>
                {t({
                  mr: "पुढे: सराव 6.2 व संकीर्ण (M4) →",
                  semi: "Next: Module 4 (Sets 6.2 & 6) →",
                  en: "Next: Module 4 (Sets 6.2 & 6) →",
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
