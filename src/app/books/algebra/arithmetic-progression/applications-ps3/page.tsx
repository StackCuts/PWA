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
  Trophy,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { AlgebraCh3Pills } from "@/components/chapters/AlgebraCh3Pills";
import { ApAppsStageLoader } from "@/components/three/algebra/ApAppsStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  ALG3_M4_CONCEPTS,
  ALG3_M4_PROBLEMS,
  ALG3_M4_QUIZ,
  type Alg3M4Mode,
} from "@/data/chapters/arithmetic-m4";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set34" | "ps3" | "examples";

export default function ApApplicationsPs3Page() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<Alg3M4Mode>("spiral-semicircles");

  const [spiralK, setSpiralK] = useState(13);
  const [venueType, setVenueType] = useState<"auditorium" | "trees">(
    "auditorium"
  );
  const [venueRows, setVenueRows] = useState(27);
  const [loanView, setLoanView] = useState<"loan" | "kargil">("loan");
  const [loanStep, setLoanStep] = useState(20);
  const [crossN, setCrossN] = useState(16);
  const [step, setStep] = useState(0);

  const [category, setCategory] = useState<FilterCat>("set34");
  const [selectedProblemId, setSelectedProblemId] = useState("ps34-q1-q2");
  const [revealedCount, setRevealedCount] = useState(1);

  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = ALG3_M4_CONCEPTS[step];
  const currentQ = ALG3_M4_QUIZ[quizIdx];

  const filteredProblems = ALG3_M4_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = ALG3_M4_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = ALG3_M4_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = ALG3_M4_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) setMode(found.presetMode);
  };

  return (
    <AppShell
      backHref="/books/algebra/arithmetic-progression/"
      title={t({
        mr: "मॉड्यूल ४: उपयोजन व संकीर्ण प्रश्नसंग्रह ३",
        semi: "Module 4: Applications (3.4) & PS 3",
        en: "Module 4: A.P. Applications & PS 3",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh3Pills current={4} />

        {/* Interactive 3D Spiral, Auditorium, Loan & Crossing Lab */}
        <ApAppsStageLoader
          mode={mode}
          spiralK={spiralK}
          venueType={venueType}
          venueRows={venueRows}
          loanView={loanView}
          loanStep={loanStep}
          crossN={crossN}
        />

        {/* Mode Switcher + Always-Visible Interactive Sliders */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "spiral-semicircles",
                  label: t({ mr: "अर्धवर्तुळ वक्र (143)", semi: "Spiral 13 Arcs", en: "13-Arc Spiral" }),
                },
                {
                  id: "auditorium-trees",
                  label: t({ mr: "नाट्यगृह व वृक्षारोपण", semi: "Theatre & Trees", en: "Theatre & Trees" }),
                },
                {
                  id: "loan-kargil",
                  label: t({ mr: "हप्ते व कारगिल तापमान", semi: "Loan & Kargil", en: "Loan & Kargil" }),
                },
                {
                  id: "ps3-proofs",
                  label: t({ mr: "छेदन Q5 (n=16)", semi: "Crossing A.P.s", en: "PS3 Crossing" }),
                },
              ] as { id: Alg3M4Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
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

          <div className="space-y-2 rounded-xl border border-sky-100 bg-sky-50/45 p-2.5 text-[11px] font-bold text-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-extrabold text-sky-800 border border-sky-100">
                <SlidersHorizontal className="h-3 w-3 shrink-0 text-sky-600" />
                {mode === "spiral-semicircles"
                  ? `k = ${spiralK} ⇒ S(${spiralK}) = ${
                      Math.round((((spiralK * (spiralK + 1)) / 4) * 22 / 7) * 10) / 10
                    } cm${spiralK === 13 ? " ✓" : ""}`
                  : mode === "auditorium-trees"
                    ? venueType === "auditorium"
                      ? `27-Row Seats up to r=${venueRows}: S=${
                          (venueRows / 2) * (40 + (venueRows - 1) * 2)
                        }`
                      : `25-Row Trees up to r=${venueRows}: S=${
                          (venueRows * (venueRows + 1)) / 2
                        }`
                    : mode === "loan-kargil"
                      ? loanView === "kargil"
                        ? (() => {
                            const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
                            const d = Math.min(6, Math.max(1, loanStep));
                            return `Kargil ${days[d - 1]}: ${-20 - (d - 1) * 5}°C (−5°C/day)`;
                          })()
                        : `Ajay Month ${loanStep}/20 ⇒ ₹${(
                            (loanStep / 2) *
                            (61000 + (loanStep - 1) * -1500)
                          ).toLocaleString("en-IN")}`
                      : `n=${crossN}: 9+(n−1)(−2)=${9 - 2 * (crossN - 1)} vs 24+(n−1)(−3)=${24 - 3 * (crossN - 1)}`}
              </span>

              {mode === "auditorium-trees" && (
                <div className="flex items-center gap-1">
                  {[
                    { k: "auditorium" as const, label: "Theatre (27)", max: 27 },
                    { k: "trees" as const, label: "Trees (25)", max: 25 },
                  ].map((v) => (
                    <button
                      key={v.k}
                      type="button"
                      onClick={() => {
                        setVenueType(v.k);
                        setVenueRows(v.max);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        venueType === v.k
                          ? "bg-sky-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "loan-kargil" && (
                <div className="flex items-center gap-1">
                  {[
                    { k: "loan" as const, label: "Ajay Loan", step: 20 },
                    { k: "kargil" as const, label: "Kargil °C", step: 3 },
                  ].map((v) => (
                    <button
                      key={v.k}
                      type="button"
                      onClick={() => {
                        setLoanView(v.k);
                        setLoanStep(v.step);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        loanView === v.k
                          ? "bg-sky-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {mode === "spiral-semicircles" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m4-spiral-k" className="shrink-0 text-slate-600">
                  Semicircles (1–13)
                </label>
                <input
                  id="m4-spiral-k"
                  type="range"
                  min={1}
                  max={13}
                  step={1}
                  value={spiralK}
                  onChange={(e) => setSpiralK(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-12 text-right tabular-nums">k={spiralK}</span>
              </div>
            )}

            {mode === "auditorium-trees" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m4-venue-r" className="shrink-0 text-slate-600">
                  Rows Built (r)
                </label>
                <input
                  id="m4-venue-r"
                  type="range"
                  min={1}
                  max={venueType === "auditorium" ? 27 : 25}
                  step={1}
                  value={venueRows}
                  onChange={(e) => setVenueRows(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-12 text-right tabular-nums">r={venueRows}</span>
              </div>
            )}

            {mode === "loan-kargil" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m4-loan-step" className="shrink-0 text-slate-600">
                  {loanView === "kargil" ? "Day (1=Mon..6=Sat)" : "Month (1–20)"}
                </label>
                <input
                  id="m4-loan-step"
                  type="range"
                  min={1}
                  max={loanView === "kargil" ? 6 : 20}
                  step={1}
                  value={Math.min(loanView === "kargil" ? 6 : 20, loanStep)}
                  onChange={(e) => setLoanStep(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-10 text-right tabular-nums">{loanStep}</span>
              </div>
            )}

            {mode === "ps3-proofs" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m4-cross-n" className="shrink-0 text-slate-600">
                  Compare Index n (10–20)
                </label>
                <input
                  id="m4-cross-n"
                  type="range"
                  min={10}
                  max={20}
                  step={1}
                  value={crossN}
                  onChange={(e) => setCrossN(Number(e.target.value))}
                  className="flex-1 accent-sky-700"
                />
                <span className="w-12 text-right tabular-nums">
                  n={crossN}
                  {crossN === 16 ? "✓" : ""}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch3-m4-apps-ps3.mp3"
          fallbackDuration="1:06"
          title={t({
            mr: "उपयोजन (3.4) व संकीर्ण प्रश्नसंग्रह ३ (मराठी ऑडिओ गाईड)",
            semi: "Applications (3.4) & PS 3 (Marathi Audio Guide)",
            en: "Set 3.4 & Problem Set 3 (Marathi Voice Guide)",
          })}
          idleSubtitle={t({
            mr: "अर्धवर्तुळ वक्र, लीप वर्ष 366, नाट्यगृह व स्टार सिद्धता ऐका",
            semi: "Tap to hear Spiral 143 cm, 2016 leap trap & PS3 proofs",
            en: "Tap to play Marathi voice guide for Module 4",
          })}
          playingSubtitle={t({
            mr: "ऑडिओ सुरू आहे — वरच्या 3D स्लायडर्सनी तपासणी करा",
            semi: "Playing audio — test k=13 & n=16 sliders above",
            en: "Playing guide — drag 3D sliders above as you listen",
          })}
        />

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg3-m4"
          href="/books/algebra/arithmetic-progression/applications-ps3/"
          title={{
            mr: "M4: उपयोजन व संकीर्ण ३",
            semi: "M4: Apps (3.4) & PS 3",
            en: "M4: Apps (3.4) & PS 3",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg3-m4:${activeProblem.id}`
              : null
          }
          quizAttempt={
            selectedOption !== null && currentQ
              ? {
                  id: currentQ.id,
                  correct: selectedOption === currentQ.correctIndex,
                }
              : null
          }
        />

        {/* Bottom Drawer */}
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
          {(
            [
              { id: "concepts", icon: BookOpen, label: t({ mr: "संकल्पना", semi: "Concepts", en: "Concepts" }) },
              { id: "sets", icon: ListChecks, label: t({ mr: "3.4 व संकीर्ण ३", semi: "3.4 & PS 3", en: "3.4 & PS 3" }) },
              { id: "quiz", icon: HelpCircle, label: t({ mr: "सराव चाचणी", semi: "Quiz (4)", en: "Quiz (4)" }) },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-xs font-bold transition cursor-pointer",
                  tab === item.id
                    ? "bg-white text-sky-800 shadow-xs"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: CONCEPTS */}
        {tab === "concepts" && currentConcept && (
          <Card className="border-sky-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wide text-sky-700">
                  {step + 1} / {ALG3_M4_CONCEPTS.length}
                </span>
                <div className="flex gap-1">
                  {ALG3_M4_CONCEPTS.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectConcept(idx)}
                      className={cn(
                        "h-6 w-6 rounded-full text-[11px] font-bold transition cursor-pointer",
                        idx === step
                          ? "bg-sky-700 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      )}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
              <h2 className="text-sm font-extrabold text-slate-900">
                {t(currentConcept.title)}
              </h2>
              <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-2.5 text-slate-950">
                <MathFormula latex={currentConcept.formula} display />
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                {t(currentConcept.explanation)}
              </p>
              <div className="flex justify-between pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={step === 0}
                  onClick={() => handleSelectConcept(step - 1)}
                >
                  {t({ mr: "मागे", semi: "Prev", en: "Prev" })}
                </Button>
                {step < ALG3_M4_CONCEPTS.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-sky-700 hover:bg-sky-800"
                    onClick={() => handleSelectConcept(step + 1)}
                  >
                    {t({ mr: "पुढची पायरी", semi: "Next Step", en: "Next Step" })}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => setTab("sets")}
                  >
                    {t({ mr: "3.4 व संकीर्ण ३ सोडवा", semi: "Open 3.4 & PS3", en: "Practice 3.4 & PS3" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 3.4 + PS 3 + EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  { id: "set34", label: t({ mr: "सरावसंच 3.4", semi: "Set 3.4 (1–6)", en: "Set 3.4 (1–6)" }) },
                  { id: "ps3", label: t({ mr: "संकीर्ण ३ (1–14)", semi: "PS 3 (1–14★)", en: "PS 3 (1–14★)" }) },
                  { id: "examples", label: t({ mr: "उदा. (1–6)", semi: "Ex (1–6)", en: "Examples (1–6)" }) },
                ] as { id: FilterCat; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "rounded-xl py-1.5 px-2 text-xs font-bold transition cursor-pointer truncate",
                    category === cat.id
                      ? "bg-sky-700 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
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
                      ? "bg-sky-700 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {prob.code}
                </button>
              ))}
            </div>

            <Card className="border-sky-200/80 bg-white">
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-sky-700">
                    {activeProblem.code}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    {activeProblem.marks} Marks • Board Format
                  </Badge>
                </div>
                <p className="text-xs font-semibold leading-relaxed text-slate-800">
                  {t(activeProblem.prompt)}
                </p>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-950">
                  <MathFormula latex={activeProblem.statementLatex} display />
                </div>

                <div className="space-y-2">
                  {activeProblem.steps.slice(0, revealedCount).map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-sky-100 bg-sky-50/40 p-2.5 space-y-1.5"
                    >
                      <p className="text-xs font-semibold text-slate-700">
                        {t(st.hint)}
                      </p>
                      <div className="text-slate-950">
                        <MathFormula latex={st.latex} display />
                      </div>
                    </div>
                  ))}
                </div>

                {revealedCount >= activeProblem.steps.length && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-center text-slate-950">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-700 mb-1">
                      {t({ mr: "अंतिम उत्तर", semi: "Final Answer", en: "Final Answer" })}
                    </p>
                    <MathFormula latex={activeProblem.answerLatex} display />
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setRevealedCount(1)}
                    disabled={revealedCount <= 1}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t({ mr: "पुन्हा", semi: "Reset", en: "Reset" })}
                  </Button>
                  {revealedCount < activeProblem.steps.length ? (
                    <Button
                      size="sm"
                      className="bg-sky-700 hover:bg-sky-800"
                      onClick={() => setRevealedCount((c) => c + 1)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {t({ mr: "पुढची पायरी", semi: "Reveal Step", en: "Reveal Step" })} ({revealedCount}/{activeProblem.steps.length})
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-emerald-600 hover:bg-emerald-700"
                      onClick={() => {
                        const idx = filteredProblems.findIndex(
                          (p) => p.id === activeProblem.id
                        );
                        if (idx >= 0 && idx < filteredProblems.length - 1) {
                          handleSelectProblem(filteredProblems[idx + 1].id);
                        } else {
                          setTab("quiz");
                        }
                      }}
                    >
                      {t({ mr: "पुढचा प्रश्न →", semi: "Next Problem →", en: "Next Problem →" })}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 3: QUIZ */}
        {tab === "quiz" && currentQ && (
          <Card className="border-sky-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-sky-700">
                  Question {quizIdx + 1} / {ALG3_M4_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  Ch. 3 M4 Final Check
                </Badge>
              </div>
              <p className="text-sm font-bold text-slate-900">
                {t(currentQ.question)}
              </p>

              <div className="space-y-2">
                {currentQ.options.map((opt, idx) => {
                  const chosen = selectedOption !== null;
                  const isCorrect = idx === currentQ.correctIndex;
                  const isSelected = idx === selectedOption;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={chosen}
                      onClick={() => setSelectedOption(idx)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs font-bold transition cursor-pointer",
                        !chosen &&
                          "border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/40",
                        chosen &&
                          isCorrect &&
                          "border-emerald-400 bg-emerald-50 text-emerald-900",
                        chosen &&
                          isSelected &&
                          !isCorrect &&
                          "border-rose-400 bg-rose-50 text-rose-900",
                        chosen &&
                          !isSelected &&
                          !isCorrect &&
                          "border-slate-200 bg-slate-50 opacity-60"
                      )}
                    >
                      <span>{t(opt)}</span>
                      {chosen && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      )}
                      {chosen && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3 text-xs leading-relaxed text-slate-700">
                  {t(currentQ.explanation)}
                </div>
              )}

              <div className="flex justify-between pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={quizIdx === 0}
                  onClick={() => {
                    setQuizIdx((q) => Math.max(0, q - 1));
                    setSelectedOption(null);
                  }}
                >
                  {t({ mr: "मागे", semi: "Prev", en: "Prev" })}
                </Button>
                {quizIdx < ALG3_M4_QUIZ.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-sky-700 hover:bg-sky-800"
                    onClick={() => {
                      setQuizIdx((q) => q + 1);
                      setSelectedOption(null);
                    }}
                  >
                    {t({ mr: "पुढचा प्रश्न", semi: "Next Question", en: "Next Question" })}
                  </Button>
                ) : (
                  <Link href="/books/algebra/arithmetic-progression/#challenge">
                    <Button size="sm" className="bg-sky-700 hover:bg-sky-800">
                      <Trophy className="h-3.5 w-3.5" />
                      {t({
                        mr: "प्रकरण ३ चॅलेंज गेम खेळा →",
                        semi: "Play Ch. 3 Challenge →",
                        en: "Play Ch. 3 Challenge Game →",
                      })}
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
