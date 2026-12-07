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
import { AlgebraCh4Pills } from "@/components/chapters/AlgebraCh4Pills";
import { FpGstInvoiceStageLoader } from "@/components/three/algebra/FpGstInvoiceStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  FP_M1_CONCEPTS,
  FP_M1_PROBLEMS,
  FP_M1_QUIZ,
  type FpM1Mode,
} from "@/data/chapters/financial-planning";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set41" | "examples";

const SLAB_RATES = [0, 5, 12, 18, 28];

export default function FpGstInvoicePage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<FpM1Mode>("subsumed-funnel");

  const [unifyPct, setUnifyPct] = useState(85);
  const [gstinPreset, setGstinPreset] = useState(0);
  const [gstinZone, setGstinZone] = useState(1);
  const [invoicePreset, setInvoicePreset] = useState(0);
  const [discountPct, setDiscountPct] = useState(10);
  const [gstSlab, setGstSlab] = useState(18);
  const [peelPct, setPeelPct] = useState(30);
  const [activeSlabIdx, setActiveSlabIdx] = useState(3);

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set41");
  const [selectedProblemId, setSelectedProblemId] = useState("ps41-q1-q2");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = FP_M1_CONCEPTS[step];
  const currentQ = FP_M1_QUIZ[quizIdx];

  const filteredProblems = FP_M1_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = FP_M1_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = FP_M1_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      setSelectedProblemId(first.id);
      setRevealedCount(1);
      setMode(first.presetMode);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = FP_M1_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      if (id === "ps41-q5-toy") {
        setInvoicePreset(3);
        setPeelPct(65);
      } else if (id === "ps41-q6-ac") {
        setInvoicePreset(2);
        setPeelPct(65);
      } else if (id === "ps41-q7-washer") {
        setInvoicePreset(1);
        setDiscountPct(5);
        setGstSlab(28);
        setPeelPct(20);
      } else if (id === "ex41-solved-3") {
        setInvoicePreset(0);
        setDiscountPct(10);
        setGstSlab(18);
        setPeelPct(20);
      }
    }
  };

  const liveSummary = (() => {
    if (mode === "subsumed-funnel") {
      return unifyPct >= 95
        ? "10+ Taxes → Unified GST (1 Jul 2017) ✓"
        : `Merging Pre-2017 Taxes: ${unifyPct}%`;
    }
    if (mode === "gstin-scanner") {
      const codes = ["27 MH", "24 GJ", "04 CH (UT)"];
      return `${codes[gstinPreset]} • Zone ${gstinZone}/5`;
    }
    if (mode === "invoice-stack") {
      if (invoicePreset === 2) return "AC ₹51,200 (128%) ⇒ Taxable ₹40,000";
      if (invoicePreset === 3) return "Toy ₹1,770 (118%) ⇒ Taxable ₹1,500";
      const base = invoicePreset === 1 ? 40000 : 50000;
      const tax = Math.round(base * (1 - discountPct / 100));
      const total = Math.round(tax * (1 + gstSlab / 100));
      return `Taxable ₹${tax.toLocaleString("en-IN")} + ${gstSlab}% = ₹${total.toLocaleString("en-IN")}`;
    }
    const r = SLAB_RATES[activeSlabIdx] ?? 18;
    return `Slab ${r}% (CGST ${r / 2}% + SGST ${r / 2}%)`;
  })();

  return (
    <AppShell
      backHref="/books/algebra/financial-planning/"
      title={t({
        mr: "मॉड्यूल १: GST परिचय व कर बीजक (4.1)",
        semi: "Module 1: GST, GSTIN & Tax Invoice (Set 4.1)",
        en: "Module 1: GST & Tax Invoice (Set 4.1)",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh4Pills current={1} />

        {/* Interactive 3D GST & Tax Invoice Lab */}
        <FpGstInvoiceStageLoader
          mode={mode}
          unifyPct={unifyPct}
          gstinPreset={gstinPreset}
          gstinZone={gstinZone}
          invoicePreset={invoicePreset}
          discountPct={discountPct}
          gstSlab={gstSlab}
          peelPct={peelPct}
          activeSlabIdx={activeSlabIdx}
        />

        {/* Mode Switcher + Live Interactive Controls */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "subsumed-funnel",
                  label: t({ mr: "10 कर → GST", semi: "10 Taxes Funnel", en: "GST Funnel" }),
                },
                {
                  id: "gstin-scanner",
                  label: t({ mr: "GSTIN (15 अंक)", semi: "15-Char GSTIN", en: "GSTIN Decoder" }),
                },
                {
                  id: "invoice-stack",
                  label: t({ mr: "बिल व उलट GST", semi: "Invoice & Peel", en: "Invoice Peeler" }),
                },
                {
                  id: "slab-shelf",
                  label: t({ mr: "५ कर स्लॅब", semi: "5 GST Slabs", en: "GST Slabs" }),
                },
              ] as { id: FpM1Mode; label: string }[]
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

              {mode === "gstin-scanner" && (
                <div className="flex flex-wrap gap-1">
                  {["27 MH", "24 GJ", "04 CH (UT)"].map((lbl, idx) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setGstinPreset(idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        gstinPreset === idx
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              )}

              {mode === "invoice-stack" && (
                <div className="flex flex-wrap gap-1">
                  {[
                    { idx: 0, label: "Laptop ₹50k", d: 10, s: 18, p: 20 },
                    { idx: 1, label: "Washer ₹40k", d: 5, s: 28, p: 20 },
                    { idx: 2, label: "AC 128→100", d: 0, s: 28, p: 70 },
                    { idx: 3, label: "Toy 118→100", d: 0, s: 18, p: 70 },
                  ].map((pr) => (
                    <button
                      key={pr.idx}
                      type="button"
                      onClick={() => {
                        setInvoicePreset(pr.idx);
                        setDiscountPct(pr.d);
                        setGstSlab(pr.s);
                        setPeelPct(pr.p);
                      }}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        invoicePreset === pr.idx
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

            {mode === "subsumed-funnel" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="fp-unify" className="shrink-0 text-slate-600">
                  {t({ mr: "कर एकत्रीकरण", semi: "Unify Into GST", en: "Unify Into GST" })}
                </label>
                <input
                  id="fp-unify"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={unifyPct}
                  onChange={(e) => setUnifyPct(Number(e.target.value))}
                  className="flex-1 accent-cyan-700"
                />
                <span className="w-10 text-right tabular-nums">{unifyPct}%</span>
              </div>
            )}

            {mode === "gstin-scanner" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="fp-gstin-zone" className="shrink-0 text-slate-600">
                  {t({ mr: "GSTIN विभाग (1..5)", semi: "Inspect Zone (1–5)", en: "Inspect Zone (1–5)" })}
                </label>
                <input
                  id="fp-gstin-zone"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={gstinZone}
                  onChange={(e) => setGstinZone(Number(e.target.value))}
                  className="flex-1 accent-cyan-700"
                />
                <span className="w-10 text-right tabular-nums">Z{gstinZone}</span>
              </div>
            )}

            {mode === "invoice-stack" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {invoicePreset < 2 ? (
                  <>
                    <div className="flex items-center gap-2">
                      <label htmlFor="fp-disc" className="shrink-0 text-slate-600">
                        Discount ({discountPct}%)
                      </label>
                      <input
                        id="fp-disc"
                        type="range"
                        min={0}
                        max={20}
                        step={5}
                        value={discountPct}
                        onChange={(e) => setDiscountPct(Number(e.target.value))}
                        className="flex-1 accent-cyan-700"
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-600 shrink-0">Slab:</span>
                      {SLAB_RATES.map((sr) => (
                        <button
                          key={sr}
                          type="button"
                          onClick={() => setGstSlab(sr)}
                          className={cn(
                            "rounded-md px-1.5 py-0.5 text-[10px] font-bold cursor-pointer",
                            gstSlab === sr
                              ? "bg-cyan-700 text-white"
                              : "bg-white border border-slate-200 text-slate-600"
                          )}
                        >
                          {sr}%
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between gap-2 sm:col-span-2">
                    <label htmlFor="fp-peel" className="shrink-0 text-slate-600">
                      {t({ mr: "कर वेगळा करा", semi: "Peel Tax Cap", en: "Peel Tax Cap" })}
                    </label>
                    <input
                      id="fp-peel"
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={peelPct}
                      onChange={(e) => setPeelPct(Number(e.target.value))}
                      className="flex-1 accent-cyan-700"
                    />
                    <span className="w-10 text-right tabular-nums">{peelPct}%</span>
                  </div>
                )}
              </div>
            )}

            {mode === "slab-shelf" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="fp-slab-idx" className="shrink-0 text-slate-600">
                  {t({ mr: "कर स्लॅब (0–28%)", semi: "Select Slab", en: "Select Slab" })}
                </label>
                <input
                  id="fp-slab-idx"
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={activeSlabIdx}
                  onChange={(e) => setActiveSlabIdx(Number(e.target.value))}
                  className="flex-1 accent-cyan-700"
                />
                <span className="w-10 text-right tabular-nums">
                  {SLAB_RATES[activeSlabIdx]}%
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch4-m1-gst-invoice.mp3"
          fallbackDuration="1:19"
          title={t({
            mr: "GST परिचय, GSTIN व कर बीजक (मराठी ऑडिओ गाईड)",
            semi: "GST, GSTIN & Tax Invoice (Marathi Audio Guide)",
            en: "GST Intro & Tax Invoice (Marathi Voice Guide)",
          })}
          idleSubtitle={t({
            mr: "१० जुने कर ते GST, 15-अंकाक्षरी GSTIN व 100/(100+r) सूत्र ऐका",
            semi: "Tap to hear GST unification, HSN/SAC & reverse tax",
            en: "Tap to play Marathi voice guide for Module 1",
          })}
          playingSubtitle={t({
            mr: "ऑडिओ सुरू आहे — वरच्या 3D स्लायडर्सनी तपासणी करा",
            semi: "Playing audio — test GST funnel & GSTIN zones above",
            en: "Playing guide — drag 3D sliders above as you listen",
          })}
        />

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg4-m1"
          href="/books/algebra/financial-planning/gst-invoice/"
          title={{
            mr: "M1: GST व कर बीजक (4.1)",
            semi: "M1: GST & Tax Invoice (4.1)",
            en: "M1: GST & Tax Invoice (4.1)",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg4-m1:${activeProblem.id}`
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
              { id: "sets", icon: ListChecks, label: t({ mr: "सरावसंच 4.1", semi: "Set 4.1 & Ex", en: "Set 4.1 & Ex" }) },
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
                  {step + 1} / {FP_M1_CONCEPTS.length}
                </span>
                <div className="flex gap-1">
                  {FP_M1_CONCEPTS.map((c, idx) => (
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
                {step < FP_M1_CONCEPTS.length - 1 ? (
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
                    {t({ mr: "सरावसंच 4.1 सोडवा", semi: "Open Set 4.1", en: "Practice Set 4.1" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 4.1 & SOLVED EXAMPLES */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
              {(
                [
                  { id: "set41", label: t({ mr: "सरावसंच 4.1 (Q1–Q7)", semi: "Set 4.1 (Q1–Q7)", en: "Set 4.1 (Q1–Q7)" }) },
                  { id: "examples", label: t({ mr: "बीजके व उदा. (1–3)", semi: "Invoices & Ex (1–3)", en: "Invoices & Ex (1–3)" }) },
                ] as { id: FilterCat; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "rounded-xl py-1.5 px-2 text-xs font-bold transition cursor-pointer",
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
                  Question {quizIdx + 1} / {FP_M1_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  Ch. 4 M1 Checkpoint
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
                {quizIdx < FP_M1_QUIZ.length - 1 ? (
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
                  <Link href="/books/algebra/financial-planning/#challenge">
                    <Button size="sm" className="bg-cyan-700 hover:bg-cyan-800">
                      <Trophy className="h-3.5 w-3.5" />
                      {t({
                        mr: "प्रकरण ४ चॅलेंज खेळा →",
                        semi: "Play Ch. 4 Challenge →",
                        en: "Play Ch. 4 Challenge →",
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
