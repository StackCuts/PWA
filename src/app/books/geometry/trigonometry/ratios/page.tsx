"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  SlidersHorizontal,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import {
  TrigTriangleStageLoader,
} from "@/components/three/trig/TrigTriangleStageLoader";
import type { RatioHighlight } from "@/components/three/trig/TrigTriangleStage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  MODULE1_CONCEPTS,
  MODULE1_QUIZ,
  TRIG_TABLE_ANGLES,
  TRIG_TABLE_ROWS,
} from "@/data/chapters/trigonometry";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type DrawerTab = "concepts" | "play" | "quiz";

export default function TrigonometryRatiosPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("concepts");
  const [angleDeg, setAngleDeg] = useState(30);
  const [highlight, setHighlight] = useState<RatioHighlight>("all");
  const [step, setStep] = useState(0);

  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const rad = (angleDeg * Math.PI) / 180;
  const oppVal = 10 * Math.sin(rad);
  const adjVal = 10 * Math.cos(rad);
  const hypVal = 10;

  const sinV = oppVal / hypVal;
  const cosV = adjVal / hypVal;
  const tanV = oppVal / adjVal;
  const cosecV = hypVal / oppVal;
  const secV = hypVal / adjVal;
  const cotV = adjVal / oppVal;

  const ratioCards: {
    id: RatioHighlight;
    latex: string;
    val: string;
    pairText: string;
    calcLatex: string;
  }[] = [
    {
      id: "sin",
      latex: "\\sin\\theta",
      val: sinV.toFixed(2),
      pairText: "AB / AC",
      calcLatex: `\\sin ${angleDeg}^\\circ = \\frac{AB}{AC} = \\frac{${oppVal.toFixed(1)}}{10.0} = ${sinV.toFixed(2)}`,
    },
    {
      id: "cos",
      latex: "\\cos\\theta",
      val: cosV.toFixed(2),
      pairText: "BC / AC",
      calcLatex: `\\cos ${angleDeg}^\\circ = \\frac{BC}{AC} = \\frac{${adjVal.toFixed(1)}}{10.0} = ${cosV.toFixed(2)}`,
    },
    {
      id: "tan",
      latex: "\\tan\\theta",
      val: tanV.toFixed(2),
      pairText: "AB / BC",
      calcLatex: `\\tan ${angleDeg}^\\circ = \\frac{AB}{BC} = \\frac{${oppVal.toFixed(1)}}{${adjVal.toFixed(1)}} = ${tanV.toFixed(2)}`,
    },
    {
      id: "cosec",
      latex: "\\operatorname{cosec}\\theta",
      val: cosecV.toFixed(2),
      pairText: "AC / AB",
      calcLatex: `\\operatorname{cosec} ${angleDeg}^\\circ = \\frac{AC}{AB} = \\frac{10.0}{${oppVal.toFixed(1)}} = ${cosecV.toFixed(2)}`,
    },
    {
      id: "sec",
      latex: "\\sec\\theta",
      val: secV.toFixed(2),
      pairText: "AC / BC",
      calcLatex: `\\sec ${angleDeg}^\\circ = \\frac{AC}{BC} = \\frac{10.0}{${adjVal.toFixed(1)}} = ${secV.toFixed(2)}`,
    },
    {
      id: "cot",
      latex: "\\cot\\theta",
      val: cotV.toFixed(2),
      pairText: "BC / AB",
      calcLatex: `\\cot ${angleDeg}^\\circ = \\frac{BC}{AB} = \\frac{${adjVal.toFixed(1)}}{${oppVal.toFixed(1)}} = ${cotV.toFixed(2)}`,
    },
  ];

  const activeRatioCard =
    ratioCards.find((rc) => rc.id === highlight) ?? ratioCards[0];

  const currentConcept = MODULE1_CONCEPTS[step];
  const currentQ = MODULE1_QUIZ[quizIdx];

  return (
    <AppShell
      hideBottomNav
      backHref="/books/geometry/trigonometry"
      title={t({
        mr: "१. त्रिकोणमितीय गुणोत्तरे",
        semi: "Module 1: Ratios & Table",
        en: "Module 1: Ratios & Table",
      })}
    >
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Top 3D Right Triangle Stage */}
        <TrigTriangleStageLoader angleDeg={angleDeg} highlight={highlight} />

        {/* Audio Explanation Bar */}
        <AudioGuideCard
          src="/audio/trigonometry/m1-ratios.mp3"
          fallbackDuration="1:02"
          ariaLabel="Play Module 1 audio guide"
          title={t({
            mr: "ऑडिओ स्पष्टीकरण: cosec, sec, cot",
            semi: "Audio Guide: cosec, sec, cot",
            en: "Audio Guide: cosec, sec, cot",
          })}
          idleSubtitle={t({
            mr: "मराठी + सेमी-इंग्लिश ऐकण्यासाठी Play दाबा",
            semi: "मराठी + Semi-English मध्ये ऐकण्यासाठी Play दाबा",
            en: "Tap Play to hear Marathi + Semi-English guide",
          })}
          playingSubtitle={t({
            mr: "“sin θ चे व्यस्त म्हणजेच reciprocal असते cosec θ...”",
            semi: "“sin θ चे reciprocal म्हणजे cosec आणि cos चे sec...”",
            en: "“Reciprocal of sin θ is cosec θ, and cos θ is sec θ...”",
          })}
        />

        {/* Progress & XP Bar */}
        <ModuleProgressBar
          moduleId="trig-m1"
          href="/books/geometry/trigonometry/ratios/"
          title={{
            mr: "त्रिकोणमिती M1: गुणोत्तरे व सारणी",
            semi: "Trig M1: Ratios & Table",
            en: "Trig M1: Ratios & Table",
          }}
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
                id: "play" as DrawerTab,
                icon: SlidersHorizontal,
                label: t({ mr: "स्लायडर व सारणी", semi: "Sliders & Table", en: "Sliders & Table" }),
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
                    {MODULE1_CONCEPTS.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={`Concept step ${idx + 1}`}
                        onClick={() => setStep(idx)}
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
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                    >
                      Prev
                    </Button>
                    <Button
                      size="sm"
                      variant="default"
                      disabled={step === MODULE1_CONCEPTS.length - 1}
                      onClick={() =>
                        setStep((s) =>
                          Math.min(MODULE1_CONCEPTS.length - 1, s + 1)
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
                  <p className="rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-900 border border-amber-200">
                    {t(currentConcept.note)}
                  </p>
                )}
              </div>
            )}

            {/* TAB 2: SLIDERS & STANDARD ANGLE TABLE */}
            {tab === "play" && (
              <div className="space-y-4">
                {/* Angle Slider + Presets */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">
                      {t({
                        mr: "कोन θ बदला:",
                        semi: "Angle θ बदला:",
                        en: "Adjust Angle θ:",
                      })}
                    </span>
                    <div className="flex items-center gap-1">
                      {[30, 45, 60].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setAngleDeg(preset)}
                          className={cn(
                            "rounded-lg px-2 py-0.5 text-[11px] font-bold cursor-pointer transition",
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
                  <input
                    type="range"
                    min={15}
                    max={75}
                    step={1}
                    value={angleDeg}
                    onChange={(e) => setAngleDeg(Number(e.target.value))}
                    aria-label="Angle theta slider"
                    className="h-2 w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                {/* Interactive 6 Ratios Grid (Tap to Highlight Sides in 3D!) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>
                      {t({
                        mr: "बाजू हायलाइट करण्यासाठी गुणोत्तरावर टॅप करा:",
                        semi: "3D बाजू highlight करण्यासाठी ratio वर tap करा:",
                        en: "Tap any ratio to highlight its 2 sides in 3D:",
                      })}
                    </span>
                    {highlight !== "all" && (
                      <button
                        type="button"
                        onClick={() => setHighlight("all")}
                        className="font-bold text-blue-700 cursor-pointer"
                      >
                        Show All
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {ratioCards.map((rc) => {
                      const active = highlight === rc.id;
                      return (
                        <button
                          key={rc.id}
                          type="button"
                          onClick={() =>
                            setHighlight((prev) =>
                              prev === rc.id ? "all" : rc.id
                            )
                          }
                          className={cn(
                            "rounded-xl border p-2 text-center transition cursor-pointer",
                            active
                              ? "border-blue-600 bg-blue-50 shadow-xs"
                              : "border-slate-200 bg-slate-50/70 hover:bg-slate-100"
                          )}
                        >
                          <div className="text-xs font-bold text-slate-800">
                            <MathFormula latex={rc.latex} />
                          </div>
                          <p className="mt-0.5 text-sm font-extrabold text-blue-700">
                            {rc.val}
                          </p>
                          <p className="text-[10px] font-medium text-slate-500">
                            {rc.pairText}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Fraction Calculation Pill */}
                  <div className="rounded-xl border border-blue-100 bg-blue-50/80 px-3 py-2 text-center text-xs text-blue-950">
                    <MathFormula latex={activeRatioCard.calcLatex} />
                  </div>
                </div>

                {/* Official 0°–90° Values Table */}
                <div className="space-y-1.5 pt-1">
                  <p className="text-xs font-extrabold text-slate-800">
                    {t({
                      mr: "प्रमाण कोनांची सारणी (0° ते 90°):",
                      semi: "Standard Angles Table (0° – 90°):",
                      en: "Standard Angles Table (0° – 90°):",
                    })}
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-center text-[11px]">
                      <thead className="bg-slate-100 text-slate-700">
                        <tr>
                          <th className="p-2 text-left font-bold">Ratio</th>
                          {TRIG_TABLE_ANGLES.map((ang) => (
                            <th
                              key={ang}
                              className={cn(
                                "p-2 font-bold",
                                angleDeg === ang && "bg-amber-100 text-amber-900"
                              )}
                            >
                              {ang}°
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {TRIG_TABLE_ROWS.map((row) => (
                          <tr key={row.ratio}>
                            <td className="p-2 text-left font-semibold text-slate-800 whitespace-nowrap">
                              <MathFormula latex={row.ratio} />
                            </td>
                            {TRIG_TABLE_ANGLES.map((ang) => (
                              <td
                                key={ang}
                                className={cn(
                                  "p-2 whitespace-nowrap",
                                  angleDeg === ang && "bg-amber-50/70 font-bold"
                                )}
                              >
                                <MathFormula latex={row.values[ang]} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[10px] text-slate-400">
                    * ND = {t({ mr: "ठरवता येत नाही", semi: "Not Defined (ठरवता येत नाही)", en: "Not Defined" })}
                  </p>
                </div>
              </div>
            )}

            {/* TAB 3: QUIZ */}
            {tab === "quiz" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-blue-700">
                    Question {quizIdx + 1} / {MODULE1_QUIZ.length}
                  </span>
                  <div className="flex gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={quizIdx === 0}
                      onClick={() => {
                        setQuizIdx((i) => Math.max(0, i - 1));
                        setSelectedOption(null);
                      }}
                    >
                      Prev
                    </Button>
                    <Button
                      size="sm"
                      variant="default"
                      disabled={quizIdx === MODULE1_QUIZ.length - 1}
                      onClick={() => {
                        setQuizIdx((i) =>
                          Math.min(MODULE1_QUIZ.length - 1, i + 1)
                        );
                        setSelectedOption(null);
                      }}
                    >
                      Next
                    </Button>
                  </div>
                </div>

                <p className="text-xs font-bold text-slate-900 leading-relaxed">
                  {t(currentQ.question)}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {currentQ.options.map((opt, i) => {
                    const picked = selectedOption === i;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedOption(i)}
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-bold cursor-pointer",
                          picked
                            ? opt.correct
                              ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                              : "border-rose-400 bg-rose-50 text-rose-800"
                            : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                        )}
                      >
                        <span>
                          {opt.latex ? (
                            <MathFormula latex={opt.latex} />
                          ) : (
                            opt.label
                          )}
                        </span>
                        {picked &&
                          (opt.correct ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
                          ))}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="space-y-1.5 rounded-xl bg-blue-50 p-3 text-xs text-blue-950">
                    <p>{t(currentQ.explanation)}</p>
                    <div>
                      <MathFormula latex={currentQ.explanationLatex} display />
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bottom Next Module Navigation */}
        <div className="flex gap-2">
          <Link href="/books/geometry/trigonometry" className="shrink-0">
            <Button variant="outline">
              {t({ mr: "मुख्य पान", semi: "Hub", en: "Hub" })}
            </Button>
          </Link>
          <Link
            href="/books/geometry/trigonometry/identities"
            className="flex-1"
          >
            <Button variant="default" className="w-full">
              <span>
                {t({
                  mr: "पुढे: नित्यसमानता (M2) →",
                  semi: "Next: Module 2 (Identities) →",
                  en: "Next: Module 2 (Identities) →",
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
