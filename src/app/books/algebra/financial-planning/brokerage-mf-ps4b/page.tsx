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
import { FpBrokerageMfStageLoader } from "@/components/three/algebra/FpBrokerageMfStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  FP_M4_CONCEPTS,
  FP_M4_PROBLEMS,
  FP_M4_QUIZ,
  type FpM4Mode,
} from "@/data/chapters/financial-m4";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "sets" | "quiz";
type FilterCat = "set44" | "ps4b" | "examples";

export default function FpBrokerageMfPs4bPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [mode, setMode] = useState<FpM4Mode>("broker-gate");

  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [mv, setMv] = useState(150);
  const [brokPct, setBrokPct] = useState(0.5);
  const [includeGst, setIncludeGst] = useState(true);
  const [tradePreset, setTradePreset] = useState(0);
  const [nav, setNav] = useState(25);
  const [investAmt, setInvestAmt] = useState(10000);
  const [sipMonthly, setSipMonthly] = useState(1000);

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<FilterCat>("set44");
  const [selectedProblemId, setSelectedProblemId] = useState("ps44-q1-q2");
  const [revealedCount, setRevealedCount] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentConcept = FP_M4_CONCEPTS[step];
  const currentQ = FP_M4_QUIZ[quizIdx];

  const filteredProblems = FP_M4_PROBLEMS.filter(
    (p) => p.category === category
  );
  const activeProblem =
    filteredProblems.find((p) => p.id === selectedProblemId) ??
    filteredProblems[0];

  const handleSelectConcept = (idx: number) => {
    setStep(idx);
    const lm = FP_M4_CONCEPTS[idx]?.linkedMode;
    if (lm) setMode(lm);
  };

  const handleSelectCategory = (nextCat: FilterCat) => {
    setCategory(nextCat);
    const first = FP_M4_PROBLEMS.find((p) => p.category === nextCat);
    if (first) {
      handleSelectProblem(first.id);
    }
  };

  const handleSelectProblem = (id: string) => {
    const found = FP_M4_PROBLEMS.find((p) => p.id === id);
    setSelectedProblemId(id);
    setRevealedCount(1);
    if (found) {
      setMode(found.presetMode);
      if (id === "ex44-ex4-ex5-act") {
        setTradePreset(0);
        setIncludeGst(true);
      } else if (id === "ps44-q5-dsouza") {
        setTradePreset(1);
      } else if (id === "ps4b-q6-q7") {
        setTradePreset(2);
      } else if (id === "ps4b-q11-star") {
        setTradePreset(3);
      } else if (id === "ps44-q1-q2") {
        setSide("buy");
        setMv(200);
        setBrokPct(0.3);
        setIncludeGst(false);
      } else if (id === "ps44-q3-contract") {
        setSide("buy");
        setMv(45);
        setBrokPct(0.2);
        setIncludeGst(true);
      } else if (id === "ps44-q4-desai") {
        setSide("sell");
        setMv(50);
        setBrokPct(0.2);
        setIncludeGst(true);
      } else if (id === "ex44-ex1to3-bashir") {
        setSide("buy");
        setMv(150);
        setBrokPct(0.5);
        setIncludeGst(true);
      } else if (id === "ps4b-q2to5") {
        setSide("buy");
        setMv(130);
        setBrokPct(0.3);
        setIncludeGst(false);
      } else if (id === "ps4b-q8to10-star") {
        setSide("buy");
        setMv(1200);
        setBrokPct(0.3);
        setIncludeGst(true);
      } else if (id === "ps4b-q1-mcqs") {
        setNav(10.65);
        setInvestAmt(5325);
      } else if (id === "ex44-mf-ex1-2") {
        setNav(25);
        setInvestAmt(10000);
      }
    }
  };

  const fmtAmt = (val: number) => {
    const rounded2 = Math.round(val * 100) / 100;
    if (Math.abs(val - rounded2) > 0.0004) return val.toFixed(3);
    if (Number.isInteger(rounded2)) return rounded2.toLocaleString("en-IN");
    return rounded2.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const liveSummary = (() => {
    if (mode === "broker-gate") {
      const brok = (mv * brokPct) / 100;
      const gst = includeGst ? 0.18 * brok : 0;
      const fee = brok + gst;
      const total = side === "buy" ? mv + fee : mv - fee;
      return `${side === "buy" ? "Buy" : "Sell"} ₹${mv} ${side === "buy" ? "+" : "−"} ₹${fmtAmt(fee)} = ₹${fmtAmt(total)}/sh`;
    }
    if (mode === "profit-balance") {
      if (tradePreset === 0) {
        return includeGst
          ? "Nalinitai +18% GST (p.107): Loss = ₹451.92 ✓"
          : "Nalinitai No GST (Ex.5): Loss = ₹444";
      }
      if (tradePreset === 1) return "Mr. D'souza (4.4 Q5): Loss = ₹8,560";
      if (tradePreset === 2) return "Mita Agrawal (4B Q6): Profit = ₹1,058.52";
      return "Anagha Doshi (4B Q11★): Profit = ₹191.18 (~1%)";
    }
    if (mode === "mf-nav-slicer") {
      const units = +(investAmt / Math.max(0.01, nav)).toFixed(1);
      return `₹${investAmt.toLocaleString("en-IN")} ÷ NAV ₹${fmtAmt(nav)} = ${units} Units`;
    }
    const navs = [25, 20, 12.5, 20, 25, 40];
    const totalUnits = +navs.reduce((acc, n) => acc + sipMonthly / n, 0).toFixed(1);
    return `SIP ₹${sipMonthly}/mo × 6 mos = ${totalUnits} Total Units`;
  })();

  return (
    <AppShell
      backHref="/books/algebra/financial-planning/"
      title={t({
        mr: "मॉड्यूल ४: दलाली, म्युच्युअल फंड, SIP व संकीर्ण 4B",
        semi: "Module 4: Brokerage, MF, SIP & PS 4B",
        en: "Module 4: Brokerage, Mutual Funds, SIP & PS 4B",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <AlgebraCh4Pills current={4} />

        {/* Interactive 3D Brokerage, MF & SIP Lab */}
        <FpBrokerageMfStageLoader
          mode={mode}
          side={side}
          mv={mv}
          brokPct={brokPct}
          includeGst={includeGst}
          tradePreset={tradePreset}
          nav={nav}
          investAmt={investAmt}
          sipMonthly={sipMonthly}
        />

        {/* Mode Switcher + Live Interactive Controls */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                {
                  id: "broker-gate",
                  label: t({ mr: "दलाली व GST गेट", semi: "Broker Gate", en: "Broker Gate" }),
                },
                {
                  id: "profit-balance",
                  label: t({ mr: "नफा-तोटा तराजू", semi: "P/L Balance", en: "P/L Balance" }),
                },
                {
                  id: "mf-nav-slicer",
                  label: t({ mr: "MF फंड व NAV", semi: "MF & NAV Pool", en: "MF & NAV Pool" }),
                },
                {
                  id: "sip-wave",
                  label: t({ mr: "SIP बचत लाट", semi: "SIP Dip Wave", en: "SIP Dip Wave" }),
                },
              ] as { id: FpM4Mode; label: string }[]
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

              {mode === "broker-gate" && (
                <div className="flex flex-wrap gap-1">
                  {(["buy", "sell"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSide(s)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        side === s
                          ? s === "buy"
                            ? "bg-emerald-600 text-white"
                            : "bg-rose-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      )}
                    >
                      {s === "buy" ? "Buy (+)" : "Sell (−)"}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIncludeGst((v) => !v)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                      includeGst
                        ? "bg-violet-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    )}
                  >
                    18% GST: {includeGst ? "ON" : "OFF"}
                  </button>
                </div>
              )}

              {mode === "profit-balance" && (
                <div className="flex flex-wrap gap-1">
                  {[
                    { idx: 0, label: "Nalinitai" },
                    { idx: 1, label: "D'souza 4.4" },
                    { idx: 2, label: "Mita 4B" },
                    { idx: 3, label: "Anagha 4B" },
                  ].map((pr) => (
                    <button
                      key={pr.idx}
                      type="button"
                      onClick={() => setTradePreset(pr.idx)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        tradePreset === pr.idx
                          ? "bg-cyan-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      )}
                    >
                      {pr.label}
                    </button>
                  ))}
                  {tradePreset === 0 && (
                    <button
                      type="button"
                      onClick={() => setIncludeGst((v) => !v)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-extrabold cursor-pointer",
                        includeGst
                          ? "bg-violet-700 text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      )}
                    >
                      +18% GST ({includeGst ? "451.92" : "444"})
                    </button>
                  )}
                </div>
              )}
            </div>

            {mode === "broker-gate" && (
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-[10px] text-slate-500">
                    {t({ mr: "उदाहरणे:", semi: "Presets:", en: "Presets:" })}
                  </span>
                  {[
                    { label: "Ex.2 (150)", mv: 150, b: 0.5, s: "buy" as const, g: true },
                    { label: "4.4 Q3 (45 B)", mv: 45, b: 0.2, s: "buy" as const, g: true },
                    { label: "Desai (50 S)", mv: 50, b: 0.2, s: "sell" as const, g: true },
                    { label: "Aruna 4B (1200)", mv: 1200, b: 0.3, s: "buy" as const, g: true },
                    { label: "4.4 Q1 (200)", mv: 200, b: 0.3, s: "buy" as const, g: false },
                  ].map((pr) => (
                    <button
                      key={pr.label}
                      type="button"
                      onClick={() => {
                        setMv(pr.mv);
                        setBrokPct(pr.b);
                        setSide(pr.s);
                        setIncludeGst(pr.g);
                      }}
                      className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="flex items-center gap-2">
                    <label htmlFor="m4-mv" className="shrink-0 text-slate-600">
                      MV (₹{mv})
                    </label>
                    <input
                      id="m4-mv"
                      type="range"
                      min={20}
                      max={1200}
                      step={5}
                      value={mv}
                      onChange={(e) => setMv(Number(e.target.value))}
                      className="flex-1 accent-cyan-700"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor="m4-brok" className="shrink-0 text-slate-600">
                      Brok ({brokPct}%)
                    </label>
                    <input
                      id="m4-brok"
                      type="range"
                      min={0.1}
                      max={0.5}
                      step={0.1}
                      value={brokPct}
                      onChange={(e) => setBrokPct(Number(e.target.value))}
                      className="flex-1 accent-cyan-700"
                    />
                  </div>
                </div>
              </div>
            )}

            {mode === "mf-nav-slicer" && (
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-[10px] text-slate-500">
                    {t({ mr: "उदाहरणे:", semi: "Presets:", en: "Presets:" })}
                  </span>
                  {[
                    { label: "MF Ex.1–2 (₹25, 10k)", n: 25, amt: 10000 },
                    { label: "4B Q1(3) (₹10.65, 5325)", n: 10.65, amt: 5325 },
                  ].map((pr) => (
                    <button
                      key={pr.label}
                      type="button"
                      onClick={() => {
                        setNav(pr.n);
                        setInvestAmt(pr.amt);
                      }}
                      className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="flex items-center gap-2">
                    <label htmlFor="m4-nav" className="shrink-0 text-slate-600">
                      NAV (₹{fmtAmt(nav)})
                    </label>
                    <input
                      id="m4-nav"
                      type="range"
                      min={10}
                      max={50}
                      step={1}
                      value={nav}
                      onChange={(e) => setNav(Number(e.target.value))}
                      className="flex-1 accent-cyan-700"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor="m4-inv" className="shrink-0 text-slate-600">
                      Invest (₹{investAmt.toLocaleString("en-IN")})
                    </label>
                    <input
                      id="m4-inv"
                      type="range"
                      min={2500}
                      max={25000}
                      step={500}
                      value={investAmt}
                      onChange={(e) => setInvestAmt(Number(e.target.value))}
                      className="flex-1 accent-cyan-700"
                    />
                  </div>
                </div>
              </div>
            )}

            {mode === "sip-wave" && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="m4-sip" className="shrink-0 text-slate-600">
                  {t({ mr: "मासिक SIP गुंतवणूक", semi: "Monthly SIP Amount", en: "Monthly SIP Amount" })}
                </label>
                <input
                  id="m4-sip"
                  type="range"
                  min={500}
                  max={3000}
                  step={500}
                  value={sipMonthly}
                  onChange={(e) => setSipMonthly(Number(e.target.value))}
                  className="flex-1 accent-cyan-700"
                />
                <span className="w-16 text-right tabular-nums">₹{sipMonthly}</span>
              </div>
            )}
          </div>
        </div>

        {/* Marathi Audio Guide */}
        <AudioGuideCard
          src="/audio/algebra/ch4-m4-brokerage-mf.mp3"
          fallbackDuration="1:19"
          title={t({
            mr: "दलाली, म्युच्युअल फंड व SIP (मराठी ऑडिओ गाईड)",
            semi: "Brokerage, Mutual Fund & SIP (Marathi Audio Guide)",
            en: "Brokerage, MF & SIP (Marathi Voice Guide)",
          })}
          idleSubtitle={t({
            mr: "दलाली (+18% GST), नलिनीताई कृती, NAV व SIP स्पष्टीकरण ऐका",
            semi: "Tap to hear Buy/Sell brokerage, Nalinitai GST, NAV & SIP",
            en: "Tap to play Marathi voice guide for pp. 103–112",
          })}
          playingSubtitle={t({
            mr: "ऑडिओ सुरू आहे — वरच्या ब्रोकर गेट व NAV स्लायडर्सनी तपासणी करा",
            semi: "Playing audio — test Buy/Sell GST & SIP controls above",
            en: "Playing guide — drag Brokerage & NAV sliders above",
          })}
        />

        {/* Progress Strip */}
        <ModuleProgressBar
          moduleId="alg4-m4"
          href="/books/algebra/financial-planning/brokerage-mf-ps4b/"
          title={{
            mr: "M4: दलाली, म्युच्युअल फंड व 4B",
            semi: "M4: Brokerage, MF & PS 4B",
            en: "M4: Brokerage, Mutual Funds & PS 4B",
          }}
          solvedProblemId={
            tab === "sets" && activeProblem
              ? `alg4-m4:${activeProblem.id}`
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
              { id: "sets", icon: ListChecks, label: t({ mr: "4.4 व संकीर्ण 4B", semi: "4.4 & PS 4B", en: "4.4 & PS 4B" }) },
              { id: "quiz", icon: HelpCircle, label: t({ mr: "चाचणी (4)", semi: "Quiz (4)", en: "Quiz (4)" }) },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition cursor-pointer",
                  tab === item.id
                    ? "bg-white text-cyan-800 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: CONCEPTS */}
        {tab === "concepts" && currentConcept && (
          <Card className="border-cyan-200/80 bg-white">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <Badge className="bg-cyan-700 text-white hover:bg-cyan-800">
                  {step + 1} / {FP_M4_CONCEPTS.length}
                </Badge>
                <div className="flex gap-1">
                  {FP_M4_CONCEPTS.map((c, idx) => (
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
                {step < FP_M4_CONCEPTS.length - 1 ? (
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
                    {t({ mr: "4.4 व संकीर्ण 4B सोडवा →", semi: "Solve 4.4 & PS 4B →", en: "Solve 4.4 & PS 4B →" })}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: SET 4.4, SOLVED EX & PS 4B */}
        {tab === "sets" && activeProblem && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1">
              {(
                [
                  { id: "set44", label: t({ mr: "सराव 4.4 (1–5)", semi: "Set 4.4 (1–5)", en: "Set 4.4 (1–5)" }) },
                  { id: "ps4b", label: t({ mr: "संकीर्ण 4B (1–11★)", semi: "PS 4B (1–11★)", en: "PS 4B (1–11★)" }) },
                  { id: "examples", label: t({ mr: "उदा. व MF (103–108)", semi: "Ex & MF (103–108)", en: "Ex & MF (103–108)" }) },
                ] as { id: FilterCat; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "rounded-lg py-1.5 text-[11px] font-extrabold transition cursor-pointer truncate px-1",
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
                  {t({ mr: "प्रश्न", semi: "Question", en: "Question" })} {quizIdx + 1} / {FP_M4_QUIZ.length}
                </span>
                <Badge variant="outline" className="text-[10px]">
                  {t({ mr: "प्र. ४ अंतिम तपासणी", semi: "Ch. 4 M4 Final Checkpoint", en: "Ch. 4 M4 Final Checkpoint" })}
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
                {quizIdx < FP_M4_QUIZ.length - 1 ? (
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
