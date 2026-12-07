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
import { FpTradingChainStageLoader } from "@/components/three/algebra/FpTradingChainStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  FP_M2_CONCEPTS,
  FP_M2_PROBLEMS,
  FP_M2_QUIZ,
  type FpM2Mode,
} from "@/data/chapters/financial-m2";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set42" | "ps4a" | "examples";

export default function FpTradingChainItcPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<FpM2Mode>("watch-chain");

  const [chainPreset, setChainPreset] = useState(0);
  const [chainStage, setChainStage] = useState(4);
  const [itcPreset, setItcPreset] = useState(0);
  const [outputTax, setOutputTax] = useState(8000);
  const [inputTax, setInputTax] = useState(6500);
  const [compType, setCompType] = useState<"trader" | "restaurant">("trader");
  const [compSalesLakh, setCompSalesLakh] = useState(4);
  const [igstPct, setIgstPct] = useState(100);

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set42");
  const [selectedProblemId, setSelectedProblemId] = useState("ps42-q1-q2");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = FP_M2_CONCEPTS[step];
  const currentQ = FP_M2_QUIZ[quizIdx];

  const filteredProblems = FP_M2_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = FP_M2_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = FP_M2_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      handleSelectProblem(first.id);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = FP_M2_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      if (id === "ps4a-q10-star") {
        setChainPreset(2);
        setChainStage(4);
      } else if (id === "ex42-cycle-igst") {
        setChainPreset(1);
        setChainStage(4);
        setIgstPct(100);
      } else if (id === "ex42-solved-1to3") {
        setItcPreset(2);
        setOutputTax(1525.42);
        setInputTax(1220.34);
      } else if (id === "ps42-q1-q2") {
        setItcPreset(-1);
        setOutputTax(14750);
        setInputTax(12500);
      }
    }
  };

  const liveSummary = (() => {
    if (mode === "watch-chain") {
      const names = ["Watch (200→300→400)", "Cycle (4k→4.8k→5.2k)", "Q10★ (5k→6k→6.5k)"];
      return `${names[chainPreset]} • Stage ${chainStage}/4`;
    }
    if (mode === "itc-deductor") {
      const payable = +(Math.max(0, outputTax - inputTax)).toFixed(2);
      const excess = +(Math.max(0, inputTax - outputTax)).toFixed(2);
      if (Math.abs(outputTax - inputTax) < 0.005) {
        return `Out ₹${outputTax.toLocaleString("en-IN")} = ITC ⇒ Pay ₹0 ✓`;
      }
      return excess > 0
        ? `Excess ITC ₹${excess.toLocaleString("en-IN")} ⇒ Pay ₹0 (Carried)`
        : `Out ₹${outputTax.toLocaleString("en-IN")} − ITC ₹${inputTax.toLocaleString("en-IN")} = ₹${payable.toLocaleString("en-IN")}`;
    }
    if (mode === "composition-compare") {
      const rate = compType === "restaurant" ? 5 : 1;
      const tax = compSalesLakh * 1000 * rate;
      return `Sales ₹${compSalesLakh}L @${rate}% = ₹${tax.toLocaleString("en-IN")} (No ITC)`;
    }
    const tVal = igstPct / 100;
    const cgstCleared = Math.round(Math.min(1, Math.max(0, (tVal - 0.15) / 0.4)) * 3500);
    const sgstCleared = Math.round(Math.min(1, Math.max(0, (tVal - 0.55) / 0.45)) * 2100);
    const sgstCashDue = 3500 - sgstCleared;
    return `IGST ₹5,600 (${igstPct}%) ⇒ CGST −₹${cgstCleared} | SGST Due ₹${sgstCashDue.toLocaleString("en-IN")}`;
  })();

  return (
    <AppShell
      backHref="/books/algebra/financial-planning/"
      title={t({
        mr: "मॉड्यूल २: व्यवसाय साखळी, ITC व संकीर्ण 4A",
        semi: "Module 2: Trading Chain, ITC & PS 4A",
        en: "Module 2: Trading Chain, ITC & PS 4A",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh4Pills current={2} />

        {/* Interactive 3D Trading Chain & ITC Lab */}
        <FpTradingChainStageLoader
          mode={mode}
          chainPreset={chainPreset}
          chainStage={chainStage}
          itcPreset={itcPreset}
          outputTax={outputTax}
          inputTax={inputTax}
          compType={compType}
          compSalesLakh={compSalesLakh}
          igstPct={igstPct}
        />

        {/* Mode Switcher + Live Interactive Controls */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "watch-chain",
                  label: t({ mr: "साखळी B2B/B2C", semi: "Trading Chain", en: "Trading Chain" }),
                },
                {
                  id: "itc-deductor",
                  label: t({ mr: "ITC वजावट", semi: "Output − ITC", en: "ITC Piston" }),
                },
                {
                  id: "composition-compare",
                  label: t({ mr: "आपसमेळ योजना", semi: "Composition 1%/5%", en: "Composition" }),
                },
                {
                  id: "igst-waterfall",
                  label: t({ mr: "IGST क्रेडिट क्रम", semi: "IGST Cascade", en: "IGST Cascade" }),
                },
              ] as { id: FpM2Mode; label: string }[]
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

              {mode === "watch-chain" && (
                <div className="flex flex-wrap gap-1">
                  {["Watch 12%", "Cycle Ex.4", "4A Q10★"].map((lbl, idx) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setChainPreset(idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        chainPreset === idx
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              )}

              {mode === "itc-deductor" && (
                <div className="flex flex-wrap gap-1">
                  {[
                    { idx: 0, label: "Ex.1 Rohit", out: 8000, inp: 6500 },
                    { idx: 1, label: "Ex.2 Jay", out: 1800, inp: 1440 },
                    { idx: 2, label: "Ex.3 Incl.", out: 1525.42, inp: 1220.34 },
                    { idx: 3, label: "Out = ITC", out: 5000, inp: 5000 },
                    { idx: 4, label: "Out < ITC", out: 3500, inp: 4200 },
                  ].map((pr) => (
                    <button
                      key={pr.idx}
                      type="button"
                      onClick={() => {
                        setItcPreset(pr.idx);
                        setOutputTax(pr.out);
                        setInputTax(pr.inp);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        itcPreset === pr.idx
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              )}

              {mode === "composition-compare" && (
                <div className="flex gap-1">
                  {(["trader", "restaurant"] as const).map((tp) => (
                    <button
                      key={tp}
                      type="button"
                      onClick={() => setCompType(tp)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        compType === tp
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {tp === "trader" ? "Trader 1%" : "Restaurant 5%"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {mode === "watch-chain" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m2-chain-stage" className="shrink-0 text-slate-600">
                  {t({ mr: "व्यवहार टप्पा (1..4)", semi: "Trading Stage (1–4)", en: "Trading Stage (1–4)" })}
                </label>
                <input
                  id="m2-chain-stage"
                  type="range"
                  min={1}
                  max={4}
                  step={1}
                  value={chainStage}
                  onChange={(e) => setChainStage(Number(e.target.value))}
                  className="flex-1 accent-cyan-700"
                />
                <span className="w-10 text-right tabular-nums">{chainStage}/4</span>
              </div>
            )}

            {mode === "itc-deductor" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <label htmlFor="m2-out-tax" className="shrink-0 text-slate-600">
                    Output ({outputTax})
                  </label>
                  <input
                    id="m2-out-tax"
                    type="range"
                    min={1000}
                    max={15000}
                    step={250}
                    value={outputTax}
                    onChange={(e) => {
                      setItcPreset(-1);
                      setOutputTax(Number(e.target.value));
                    }}
                    className="flex-1 accent-cyan-700"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="m2-in-tax" className="shrink-0 text-slate-600">
                    ITC ({inputTax})
                  </label>
                  <input
                    id="m2-in-tax"
                    type="range"
                    min={500}
                    max={12500}
                    step={250}
                    value={inputTax}
                    onChange={(e) => {
                      setItcPreset(-1);
                      setInputTax(Number(e.target.value));
                    }}
                    className="flex-1 accent-cyan-700"
                  />
                </div>
              </div>
            )}

            {mode === "composition-compare" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m2-comp-sales" className="shrink-0 text-slate-600">
                  {t({ mr: "तिमाही विक्री (लाख)", semi: "Quarterly Sales (₹L)", en: "Quarterly Sales (₹L)" })}
                </label>
                <input
                  id="m2-comp-sales"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={compSalesLakh}
                  onChange={(e) => setCompSalesLakh(Number(e.target.value))}
                  className="flex-1 accent-cyan-700"
                />
                <span className="w-10 text-right tabular-nums">₹{compSalesLakh}L</span>
              </div>
            )}

            {mode === "igst-waterfall" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m2-igst-pct" className="shrink-0 text-slate-600">
                  {t({ mr: "IGST वजावट प्रगती", semi: "IGST Set-Off Flow", en: "IGST Set-Off Flow" })}
                </label>
                <input
                  id="m2-igst-pct"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={igstPct}
                  onChange={(e) => setIgstPct(Number(e.target.value))}
                  className="flex-1 accent-cyan-700"
                />
                <span className="w-10 text-right tabular-nums">{igstPct}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch4-m2-trading-chain.mp3"
          fallbackDuration="1:20"
          title={t({
            mr: "व्यवसाय साखळी, ITC व संकीर्ण 4A (मराठी ऑडिओ गाईड)",
            semi: "Trading Chain, ITC & PS 4A (Marathi Audio Guide)",
            en: "Trading Chain & ITC (Marathi Voice Guide)",
          })}
          idleSubtitle={t({
            mr: "B2B/B2C साखळी, Output − ITC, आपसमेळ व IGST नियम ऐका",
            semi: "Tap to hear B2B/B2C, ITC formula, Composition & IGST cascade",
            en: "Tap to play Marathi voice guide for Module 2",
          })}
          playingSubtitle={t({
            mr: "ऑडिओ सुरू आहे — वरच्या साखळी व ITC स्लायडर्सनी तपासणी करा",
            semi: "Playing audio — test Stage 1–4 & IGST sliders above",
            en: "Playing guide — drag 3D controls above as you listen",
          })}
        />

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg4-m2"
          href="/books/algebra/financial-planning/trading-chain-itc/"
          title={{
            mr: "M2: साखळी, ITC व संकीर्ण 4A",
            semi: "M2: Chain, ITC & PS 4A",
            en: "M2: Trading Chain, ITC & PS 4A",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg4-m2:${activeProblem.id}`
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
              { id: "sets", icon: ListChecks, label: t({ mr: "4.2 व संकीर्ण 4A", semi: "4.2 & PS 4A", en: "4.2 & PS 4A" }) },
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
                    ? "bg-white text-cyan-800 shadow-xs"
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
          <Card className="border-cyan-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wide text-cyan-700">
                  {step + 1} / {FP_M2_CONCEPTS.length}
                </span>
                <div className="flex gap-1">
                  {FP_M2_CONCEPTS.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectConcept(idx)}
                      className={cn(
                        "h-6 w-6 rounded-full text-[11px] font-bold transition cursor-pointer",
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
              <h2 className="text-sm font-extrabold text-slate-900">
                {t(currentConcept.title)}
              </h2>
              <div className="rounded-xl border border-cyan-100 bg-cyan-50/50 p-2.5 text-slate-950">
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
                {step < FP_M2_CONCEPTS.length - 1 ? (
                  <Button
                    size="sm"
                    className="bg-cyan-700 hover:bg-cyan-800"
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
                    {t({ mr: "4.2 व 4A सोडवा", semi: "Open 4.2 & PS 4A", en: "Practice 4.2 & 4A" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 4.2 + PS 4A + EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  { id: "set42", label: t({ mr: "सरावसंच 4.2", semi: "Set 4.2 (1–7)", en: "Set 4.2 (1–7)" }) },
                  { id: "ps4a", label: t({ mr: "संकीर्ण 4A", semi: "PS 4A (1–10★)", en: "PS 4A (1–10★)" }) },
                  { id: "examples", label: t({ mr: "उदा. व IGST", semi: "Ex & IGST", en: "Examples & IGST" }) },
                ] as { id: FilterCat; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "rounded-xl py-1.5 px-2 text-xs font-bold transition cursor-pointer truncate",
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
              {filteredProblems.map((prob) => (
                <button
                  key={prob.id}
                  type="button"
                  onClick={() => handleSelectProblem(prob.id)}
                  className={cn(
                    "rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer",
                    activeProblem.id === prob.id
                      ? "bg-cyan-700 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {prob.code}
                </button>
              ))}
            </div>

            <Card className="border-cyan-200/80 bg-white">
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-cyan-700">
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
                      className="rounded-xl border border-cyan-100 bg-cyan-50/40 p-2.5 space-y-1.5"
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
                  Question {quizIdx + 1} / {FP_M2_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  Ch. 4 M2 Checkpoint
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
                {quizIdx < FP_M2_QUIZ.length - 1 ? (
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
                  <Link href="/books/algebra/financial-planning/shares-dividend/">
                    <Button size="sm" className="bg-cyan-700 hover:bg-cyan-800">
                      <Sparkles className="h-3.5 w-3.5" />
                      {t({
                        mr: "पुढे: M3 शेअर्स व लाभांश →",
                        semi: "Next: M3 Shares & RoR →",
                        en: "Next: M3 Shares & RoR →",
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
