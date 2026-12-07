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
import { AlgebraCh4Pills } from "@/components/chapters/AlgebraCh4Pills";
import { FpSharesStageLoader } from "@/components/three/algebra/FpSharesStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  FP_M3_CONCEPTS,
  FP_M3_PROBLEMS,
  FP_M3_QUIZ,
  type FpM3Mode,
} from "@/data/chapters/financial-m3";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set43" | "examples";

export default function FpSharesDividendPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<FpM3Mode>("fv-mv-meter");

  const [fv, setFv] = useState(100);
  const [mv, setMv] = useState(120);
  const [divRate, setDivRate] = useState(15);
  const [portfolioId, setPortfolioId] = useState(0);
  const [focusCo, setFocusCo] = useState(0);
  const [compAMv, setCompAMv] = useState(80);
  const [compADiv, setCompADiv] = useState(16);
  const [compBMv, setCompBMv] = useState(120);
  const [compBDiv, setCompBDiv] = useState(20);

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set43");
  const [selectedProblemId, setSelectedProblemId] = useState("ps43-q1-table");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = FP_M3_CONCEPTS[step];
  const currentQ = FP_M3_QUIZ[quizIdx];

  const filteredProblems = FP_M3_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = FP_M3_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = FP_M3_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      handleSelectProblem(first.id);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = FP_M3_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      if (id === "ps43-q1-table") {
        setFv(10);
        setMv(5);
      } else if (id === "ex43-sum-ror1") {
        setFv(100);
        setMv(120);
        setDivRate(15);
      } else if (id === "ps43-q2-amol") {
        setFv(100);
        setMv(80);
        setDivRate(20);
      } else if (id === "ps43-q3-q4") {
        setPortfolioId(1);
        setFocusCo(0);
      } else if (id === "ex43-ex2to4-neel") {
        setPortfolioId(0);
        setFocusCo(0);
      } else if (id === "ex43-ex5-ex6") {
        setFv(10);
        setMv(25);
        setDivRate(30);
      } else if (id === "ps43-q5-q6") {
        setCompAMv(80);
        setCompADiv(16);
        setCompBMv(120);
        setCompBDiv(20);
      }
    }
  };

  const liveSummary = (() => {
    if (mode === "fv-mv-meter") {
      const diff = mv - fv;
      return diff > 0
        ? `MV ₹${mv} > FV ₹${fv} ⇒ Premium ₹${diff}`
        : diff < 0
          ? `MV ₹${mv} < FV ₹${fv} ⇒ Discount ₹${Math.abs(diff)}`
          : `MV ₹${mv} = FV ₹${fv} ⇒ At Par`;
    }
    if (mode === "dividend-fv-lock") {
      const divPer = +((fv * divRate) / 100).toFixed(2);
      const ror = +((divPer / Math.max(1, mv)) * 100).toFixed(2);
      return `Div ₹${divPer}/sh (Locked on FV ₹${fv}) | RoR = ${ror}%`;
    }
    if (mode === "portfolio-skyline") {
      return portfolioId === 0
        ? "Neel (Ex.4 p.101): ₹5,950 + ₹11,000 + ₹7,500 = ₹24,450"
        : "Joseph (4.3 Q3): ₹4,000 + ₹22,500 + ₹10,540 = ₹37,040";
    }
    const rorA = +((compADiv / Math.max(1, compAMv)) * 100).toFixed(2);
    const rorB = +((compBDiv / Math.max(1, compBMv)) * 100).toFixed(2);
    if (rorA === rorB) {
      return `Same FV=₹100: Co.A ${rorA}% = Co.B ${rorB}% (Tie)`;
    }
    return `Same FV=₹100: A ${rorA}% vs B ${rorB}% ⇒ ${rorA > rorB ? "Co.A Better ✓" : "Co.B Better ✓"}`;
  })();

  return (
    <AppShell
      backHref="/books/algebra/financial-planning/"
      title={t({
        mr: "मॉड्यूल ३: शेअर्स, लाभांश व परताव्याचा दर",
        semi: "Module 3: Shares (FV vs MV), Dividend & RoR",
        en: "Module 3: Shares, Dividend & Rate of Return",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh4Pills current={3} />

        {/* Interactive 3D Shares & Dividend Visualizer */}
        <FpSharesStageLoader
          mode={mode}
          fv={fv}
          mv={mv}
          divRate={divRate}
          portfolioId={portfolioId}
          focusCo={focusCo}
          compAMv={compAMv}
          compADiv={compADiv}
          compBMv={compBMv}
          compBDiv={compBDiv}
        />

        {/* Mode Switcher + Live Interactive Controls */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "fv-mv-meter",
                  label: t({ mr: "FV vs MV स्तर", semi: "FV vs MV Meter", en: "FV vs MV Meter" }),
                },
                {
                  id: "dividend-fv-lock",
                  label: t({ mr: "लाभांश FV लॉक", semi: "Dividend-on-FV", en: "Dividend-on-FV" }),
                },
                {
                  id: "portfolio-skyline",
                  label: t({ mr: "कंपनी पोर्टफोलिओ", semi: "Portfolio 3D", en: "Portfolio 3D" }),
                },
                {
                  id: "ror-duel",
                  label: t({ mr: "RoR तुलना (4.3 Q6)", semi: "RoR Comparator", en: "RoR Comparator" }),
                },
              ] as { id: FpM3Mode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl py-1.5 px-2 text-[11px] font-bold transition cursor-pointer truncate",
                  mode === m.id
                    ? "bg-cyan-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 rounded-xl border border-cyan-100 bg-cyan-50/45 p-2.5 text-[11px] font-bold text-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-extrabold text-cyan-800 border border-cyan-100">
                <SlidersHorizontal className="h-3 w-3 shrink-0 text-cyan-600" />
                {liveSummary}
              </span>

              {mode === "fv-mv-meter" && (
                <div className="flex flex-wrap gap-1">
                  {[
                    { label: "Ex.2 Prem", fv: 100, mv: 165 },
                    { label: "Ex.3 Disc", fv: 25, mv: 16 },
                    { label: "At Par", fv: 100, mv: 100 },
                  ].map((pr) => (
                    <button
                      key={pr.label}
                      type="button"
                      onClick={() => {
                        setFv(pr.fv);
                        setMv(pr.mv);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        fv === pr.fv && mv === pr.mv
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "dividend-fv-lock" && (
                <div className="flex flex-wrap gap-1">
                  {[
                    { label: "Amol 4.3 Q2", fv: 100, mv: 80, d: 20 },
                    { label: "Shriyash Ex.1", fv: 100, mv: 120, d: 15 },
                    { label: "Ex.6", fv: 10, mv: 25, d: 30 },
                    { label: "Shantilal Q5", fv: 100, mv: 120, d: 7 },
                  ].map((pr) => (
                    <button
                      key={pr.label}
                      type="button"
                      onClick={() => {
                        setFv(pr.fv);
                        setMv(pr.mv);
                        setDivRate(pr.d);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        fv === pr.fv && mv === pr.mv && divRate === pr.d
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "portfolio-skyline" && (
                <div className="flex gap-1">
                  {[
                    { id: 0, label: "Neel (Ex.4)" },
                    { id: 1, label: "Joseph (4.3 Q3)" },
                  ].map((pr) => (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => {
                        setPortfolioId(pr.id);
                        setFocusCo(0);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        portfolioId === pr.id
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "ror-duel" && (
                <div className="flex flex-wrap gap-1">
                  {[
                    { label: "4.3 Q6", aMv: 80, aDiv: 16, bMv: 120, bDiv: 20 },
                    { label: "4B Q7", aMv: 132, aDiv: 12, bMv: 144, bDiv: 16 },
                  ].map((pr) => (
                    <button
                      key={pr.label}
                      type="button"
                      onClick={() => {
                        setCompAMv(pr.aMv);
                        setCompADiv(pr.aDiv);
                        setCompBMv(pr.bMv);
                        setCompBDiv(pr.bDiv);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        compAMv === pr.aMv && compADiv === pr.aDiv && compBMv === pr.bMv && compBDiv === pr.bDiv
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {(mode === "fv-mv-meter" || mode === "dividend-fv-lock") && (
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] text-slate-500">FV:</span>
                  {[2, 5, 10, 25, 75, 100].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setFv(v)}
                      className={cn(
                        "rounded-md px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        fv === v
                          ? "bg-amber-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      )}
                    >
                      ₹{v}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="flex items-center gap-2">
                    <label htmlFor="m3-mv" className="shrink-0 text-slate-600">
                      MV (₹{mv})
                    </label>
                    <input
                      id="m3-mv"
                      type="range"
                      min={4}
                      max={200}
                      step={1}
                      value={mv}
                      onChange={(e) => setMv(Number(e.target.value))}
                      className="flex-1 accent-cyan-700"
                    />
                  </div>
                  {mode === "dividend-fv-lock" && (
                    <div className="flex items-center gap-2">
                      <label htmlFor="m3-div" className="shrink-0 text-slate-600">
                        Div ({divRate}%)
                      </label>
                      <input
                        id="m3-div"
                        type="range"
                        min={5}
                        max={60}
                        step={1}
                        value={divRate}
                        onChange={(e) => setDivRate(Number(e.target.value))}
                        className="flex-1 accent-cyan-700"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {mode === "portfolio-skyline" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m3-focus-co" className="shrink-0 text-slate-600">
                  {t({ mr: "कंपनी हायलाइट", semi: "Focus Company", en: "Focus Company" })}
                </label>
                <div className="flex gap-1">
                  {["All", "Co.A", "Co.B", "Co.C"].map((lbl, idx) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setFocusCo(idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        focusCo === idx
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      )}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === "ror-duel" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <label htmlFor="m3-coa-mv" className="shrink-0 text-slate-600">
                    Co.A MV (₹{compAMv})
                  </label>
                  <input
                    id="m3-coa-mv"
                    type="range"
                    min={40}
                    max={200}
                    step={2}
                    value={compAMv}
                    onChange={(e) => setCompAMv(Number(e.target.value))}
                    className="flex-1 accent-cyan-700"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="m3-coa-div" className="shrink-0 text-slate-600">
                    Co.A Div ({compADiv}%)
                  </label>
                  <input
                    id="m3-coa-div"
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={compADiv}
                    onChange={(e) => setCompADiv(Number(e.target.value))}
                    className="flex-1 accent-cyan-700"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="m3-cob-mv" className="shrink-0 text-slate-600">
                    Co.B MV (₹{compBMv})
                  </label>
                  <input
                    id="m3-cob-mv"
                    type="range"
                    min={40}
                    max={200}
                    step={2}
                    value={compBMv}
                    onChange={(e) => setCompBMv(Number(e.target.value))}
                    className="flex-1 accent-cyan-700"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="m3-cob-div" className="shrink-0 text-slate-600">
                    Co.B Div ({compBDiv}%)
                  </label>
                  <input
                    id="m3-cob-div"
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={compBDiv}
                    onChange={(e) => setCompBDiv(Number(e.target.value))}
                    className="flex-1 accent-cyan-700"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch4-m3-shares-dividend.mp3"
          fallbackDuration="1:21"
          title={t({
            mr: "शेअर्स, लाभांश व परताव्याचा दर (मराठी ऑडिओ गाईड)",
            semi: "Shares, Dividend & RoR (Marathi Audio Guide)",
            en: "Shares & Dividend (Marathi Voice Guide)",
          })}
          idleSubtitle={t({
            mr: "FV vs MV, लाभांश फक्त FV वर आणि सरावसंच 4.3 स्पष्टीकरण ऐका",
            semi: "Tap to hear why Dividend locks to FV & how RoR compares companies",
            en: "Tap to play Marathi voice guide for pp. 97–103 & Set 4.3",
          })}
          playingSubtitle={t({
            mr: "ऑडिओ सुरू आहे — वरच्या MV व RoR स्लायडर्सनी तपासणी करा",
            semi: "Playing audio — drag MV & Co.A/B sliders above",
            en: "Playing guide — adjust MV & RoR sliders above as you listen",
          })}
        />

        {/* Chapter Progress Tracker */}
        <ModuleProgressBar
          moduleId="alg4-m3"
          href="/books/algebra/financial-planning/shares-dividend/"
          title={{
            mr: "M3: शेअर्स, लाभांश व परताव्याचा दर",
            semi: "M3: Shares, Dividend & RoR",
            en: "M3: Shares, Dividend & Rate of Return",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg4-m3:${activeProblem.id}`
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

        {/* Drawer Navigation Tabs */}
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setTab("concepts")}
            className={cn(
              "flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition cursor-pointer",
              tab === "concepts"
                ? "bg-white text-cyan-800 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {t({ mr: "संकल्पना", semi: "Concepts", en: "Concepts" })}
          </button>
          <button
            type="button"
            onClick={() => setTab("sets")}
            className={cn(
              "flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition cursor-pointer",
              tab === "sets"
                ? "bg-white text-cyan-800 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <ListChecks className="h-3.5 w-3.5" />
            {t({ mr: "सराव 4.3 व उदा.", semi: "Set 4.3 & Ex", en: "Set 4.3 & Ex" })}
          </button>
          <button
            type="button"
            onClick={() => setTab("quiz")}
            className={cn(
              "flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition cursor-pointer",
              tab === "quiz"
                ? "bg-white text-cyan-800 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            {t({ mr: "चाचणी (4)", semi: "Quiz (4)", en: "Quiz (4)" })}
          </button>
        </div>

        {/* TAB 1: CONCEPTS */}
        {tab === "concepts" && currentConcept && (
          <Card className="border-cyan-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <Badge className="bg-cyan-700 text-white hover:bg-cyan-800">
                  {step + 1} / {FP_M3_CONCEPTS.length}
                </Badge>
                <div className="flex gap-1">
                  {FP_M3_CONCEPTS.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectConcept(idx)}
                      className={cn(
                        "h-7 w-7 rounded-lg text-xs font-extrabold transition cursor-pointer",
                        idx === step
                          ? "bg-cyan-700 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      )}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="text-sm font-extrabold text-slate-900">
                {t(currentConcept.title)}
              </h3>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-slate-900">
                <MathFormula latex={currentConcept.formula} display />
              </div>

              <p className="text-xs leading-relaxed text-slate-700">
                {t(currentConcept.explanation)}
              </p>

              <div className="flex justify-between pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={step === 0}
                  onClick={() => handleSelectConcept(Math.max(0, step - 1))}
                >
                  {t({ mr: "मागील", semi: "Prev", en: "Prev" })}
                </Button>
                {step < FP_M3_CONCEPTS.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-cyan-700 hover:bg-cyan-800"
                    onClick={() => handleSelectConcept(step + 1)}
                  >
                    {t({ mr: "पुढील पायरी →", semi: "Next Concept →", en: "Next Concept →" })}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => setTab("sets")}
                  >
                    {t({ mr: "सरावसंच 4.3 सोडवा →", semi: "Solve Set 4.3 →", en: "Solve Set 4.3 →" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 4.3 & SOLVED EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
              {(
                [
                  { id: "set43", label: t({ mr: "सरावसंच 4.3 (Q1–Q6)", semi: "Set 4.3 (Q1–Q6)", en: "Set 4.3 (Q1–Q6)" }) },
                  { id: "examples", label: t({ mr: "सोडवलेली उदा. (100–102)", semi: "Solved Ex (pp.100–102)", en: "Solved Ex (pp.100–102)" }) },
                ] as { id: FilterCat; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "rounded-lg py-1.5 text-[11px] font-extrabold transition cursor-pointer",
                    category === cat.id
                      ? "bg-cyan-700 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {filteredProblems.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectProblem(p.id)}
                  className={cn(
                    "rounded-xl px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                    p.id === activeProblem.id
                      ? "bg-cyan-700 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {p.code}
                </button>
              ))}
            </div>

            <Card className="border-cyan-200/80 bg-white">
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-cyan-800">
                    {activeProblem.code}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    {activeProblem.marks} {t({ mr: "गुण • बोर्ड फॉरमॅट", semi: "Marks • Board Format", en: "Marks • Board Format" })}
                  </Badge>
                </div>

                <p className="text-xs leading-relaxed text-slate-800">
                  {t(activeProblem.prompt)}
                </p>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-900">
                  <MathFormula latex={activeProblem.statementLatex} display />
                </div>

                <div className="space-y-2">
                  {activeProblem.steps.slice(0, revealedCount).map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-cyan-100 bg-cyan-50/40 p-2.5 space-y-1.5"
                    >
                      <p className="text-[11px] font-medium text-slate-700">
                        {t(st.hint)}
                      </p>
                      <div className="text-slate-900">
                        <MathFormula latex={st.latex} display />
                      </div>
                    </div>
                  ))}
                </div>

                {revealedCount >= activeProblem.steps.length && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5 text-emerald-950">
                    <div className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-700 mb-1">
                      {t({ mr: "अंतिम उत्तर", semi: "Final Board Answer", en: "Final Answer" })}
                    </div>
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
                    {t({ mr: "रीसेट", semi: "Reset", en: "Reset" })}
                  </Button>

                  {revealedCount < activeProblem.steps.length ? (
                    <Button
                      size="sm"
                      className="bg-cyan-700 hover:bg-cyan-800"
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
          <Card className="border-cyan-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-cyan-700">
                  {t({ mr: "प्रश्न", semi: "Question", en: "Question" })} {quizIdx + 1} / {FP_M3_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  {t({ mr: "प्र. ४ M3 तपासणी", semi: "Ch. 4 M3 Checkpoint", en: "Ch. 4 M3 Checkpoint" })}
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
                          "border-slate-200 bg-white hover:border-cyan-300 hover:bg-cyan-50/40",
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
                <div className="rounded-xl border border-cyan-200 bg-cyan-50/60 p-3 text-xs leading-relaxed text-slate-700">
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
                {quizIdx < FP_M3_QUIZ.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-cyan-700 hover:bg-cyan-800"
                    onClick={() => {
                      setQuizIdx((q) => q + 1);
                      setSelectedOption(null);
                    }}
                  >
                    {t({ mr: "पुढचा प्रश्न", semi: "Next Question", en: "Next Question" })}
                  </Button>
                ) : (
                  <Link href="/books/algebra/financial-planning/brokerage-mf-ps4b/">
                    <Button size="sm" className="bg-cyan-700 hover:bg-cyan-800">
                      <Sparkles className="h-3.5 w-3.5" />
                      {t({
                        mr: "पुढे: M4 दलाली, MF व 4B →",
                        semi: "Next: M4 Brokerage & MF →",
                        en: "Next: M4 Brokerage & MF →",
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
