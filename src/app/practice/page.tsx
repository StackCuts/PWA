"use client";

import { useState } from "react";
import Link from "next/link";
import { ClipboardCheck, Gamepad2, Layers, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";
import { useProgress } from "@/lib/progress-store";

type SubjectFilter = "all" | "algebra" | "geometry";

export default function PracticePage() {
  const { t } = useLanguage();
  const { chapterGameStats } = useProgress();
  const [filter, setFilter] = useState<SubjectFilter>("all");
  const trigGame = chapterGameStats.trigonometry;
  const mensGame = chapterGameStats.mensuration;
  const simGame = chapterGameStats.similarity;
  const pythGame = chapterGameStats.pythagoras;
  const circleGame = chapterGameStats.circle;
  const constGame = chapterGameStats.constructions;
  const coordGame = chapterGameStats.coordinate;
  const alg1Game = chapterGameStats["linear-equations"];
  const alg2Game = chapterGameStats["quadratic-equations"];
  const alg3Game = chapterGameStats["arithmetic-progression"];
  const alg4Game = chapterGameStats["financial-planning"];
  const alg5Game = chapterGameStats.probability;
  const alg6Game = chapterGameStats.statistics;

  return (
    <AppShell title="Practice">
      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "सराव आणि बोर्ड प्रश्न",
              semi: "Practice & Board MCQs",
              en: "Practice & Board MCQs",
            })}
          </h1>
          <p className="text-xs text-slate-500">
            {t({
              mr: "भाग १ व भाग २ नुसार सराव निवडा.",
              semi: "Algebra व Geometry नुसार सराव निवडा.",
              en: "Filter quizzes and flashcards by Mathematics Part I or II.",
            })}
          </p>
        </div>

        {/* Subject Filter Pills */}
        <div className="flex gap-2">
          {(
            [
              { id: "all", label: "All Books" },
              { id: "algebra", label: "Part I: Algebra" },
              { id: "geometry", label: "Part II: Geometry" },
            ] as { id: SubjectFilter; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                filter === item.id
                  ? "bg-blue-700 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {(filter === "all" || filter === "algebra") && (
          <>
          <Card className="border-indigo-200 bg-gradient-to-br from-indigo-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-indigo-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part I: Algebra • Ch. 1 Linear Equations
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "निरसन (1.1), आलेख (1.2), क्रेमर (1.3), रूपांतरण-उपयोजन (1.4–1.5) व संपूर्ण संकीर्ण १ + 60s गेम.",
                  semi: "Elimination (1.1), Graphical (1.2), Cramer (1.3), Sets 1.4–1.5 & Complete PS 1 + 60s Game.",
                  en: "Algebra Ch. 1: Sets 1.1–1.5, Problem Set 1 (Q1–Q7★) + 60s Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/algebra/linear-equations/elimination-basics/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({ mr: "सराव 1.1 (M1)", semi: "Set 1.1 (M1)", en: "Set 1.1 (M1)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/linear-equations/graphical-method/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-indigo-700" />
                    {t({ mr: "आलेख 1.2 (M2)", semi: "Graph 1.2 (M2)", en: "Graph 1.2 (M2)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/linear-equations/cramer-determinants/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-indigo-700" />
                    {t({ mr: "क्रेमर 1.3 (M3)", semi: "Cramer 1.3 (M3)", en: "Cramer 1.3 (M3)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/linear-equations/reducible-applications/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-indigo-700" />
                    {t({ mr: "1.4–1.5 व PS1 (M4)", semi: "1.4–1.5 & PS1", en: "1.4–1.5 & PS1" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/linear-equations/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-indigo-700" />
                    {alg1Game?.bestScore
                      ? `Game (${alg1Game.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-200 bg-gradient-to-br from-indigo-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-indigo-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part I: Algebra • Ch. 2 Quadratic Equations
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "सामान्यरूप (2.1), अवयव-पूर्ण वर्ग (2.2–2.3), सूत्र Δ (2.4–2.5), उपयोजन व संकीर्ण २ + 60s गेम.",
                  semi: "Standard Form (2.1), Factor & Square (2.2–2.3), Formula Δ (2.4–2.5), Apps & PS 2 (2.6) + 60s Game.",
                  en: "Algebra Ch. 2: Sets 2.1–2.6, Problem Set 2 (Q1–Q15★) + 60s Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/algebra/quadratic-equations/standard-roots/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({ mr: "सराव 2.1 (M1)", semi: "Set 2.1 (M1)", en: "Set 2.1 (M1)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/quadratic-equations/factorisation-square/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-indigo-700" />
                    {t({ mr: "2.2–2.3 (M2)", semi: "2.2–2.3 (M2)", en: "2.2–2.3 (M2)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/quadratic-equations/formula-discriminant/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-indigo-700" />
                    {t({ mr: "सूत्र Δ (M3)", semi: "Formula Δ (M3)", en: "Formula Δ (M3)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/quadratic-equations/applications-ps2/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-indigo-700" />
                    {t({ mr: "2.6 व PS2 (M4)", semi: "2.6 & PS2 (M4)", en: "2.6 & PS2 (M4)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/quadratic-equations/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-indigo-700" />
                    {alg2Game?.bestScore
                      ? `Game (${alg2Game.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-sky-200 bg-gradient-to-br from-sky-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sky-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part I: Algebra • Ch. 3 Arithmetic Progression (NEW!)
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "क्रमिका व फरक d (3.1), n वे पद tn (3.2), गाऊस बेरीज Sn (3.3), उपयोजन 3.4 व संपूर्ण संकीर्ण ३ + 60s गेम.",
                  semi: "3D Staircase d (3.1), tn Bricks (3.2), Gauss Lock Sn (3.3), Sets 3.4 & PS 3 + 60s Game.",
                  en: "Algebra Ch. 3: Sets 3.1–3.4, Problem Set 3 (Q1–Q14★) + 60s Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/algebra/arithmetic-progression/sequence-basics/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({ mr: "सराव 3.1 (M1)", semi: "Set 3.1 (M1)", en: "Set 3.1 (M1)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/arithmetic-progression/nth-term/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-sky-700" />
                    {t({ mr: "n वे पद 3.2 (M2)", semi: "nth Term (M2)", en: "nth Term (M2)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/arithmetic-progression/sum-of-terms/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-sky-700" />
                    {t({ mr: "बेरीज Sn 3.3 (M3)", semi: "Gauss Sn (M3)", en: "Gauss Sn (M3)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/arithmetic-progression/applications-ps3/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-sky-700" />
                    {t({ mr: "3.4 व PS3 (M4)", semi: "3.4 & PS3 (M4)", en: "3.4 & PS3 (M4)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/arithmetic-progression/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-sky-700" />
                    {alg3Game?.bestScore
                      ? `Game (${alg3Game.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-cyan-200 bg-gradient-to-br from-cyan-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-cyan-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part I: Algebra • Ch. 4 Financial Planning (NEW!)
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "GST (4.1), साखळी ITC व 4A (4.2), शेअर्स व RoR (4.3), दलाली, MF, SIP व संकीर्ण 4B (4.4) + 60s गेम.",
                  semi: "3D GST (4.1), Chain ITC & 4A (4.2), Shares Dividend (4.3), Brokerage, MF & PS 4B (4.4) + 60s Game.",
                  en: "Algebra Ch. 4: Sets 4.1–4.4, Problem Sets 4A & 4B (Q1–Q11★) + 60s Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/algebra/financial-planning/gst-invoice/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({ mr: "GST व कर बीजक 4.1 (M1)", semi: "Set 4.1 (M1)", en: "Set 4.1 (M1)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/financial-planning/trading-chain-itc/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-cyan-700" />
                    {t({ mr: "साखळी व 4A (M2)", semi: "4.2 & PS 4A (M2)", en: "4.2 & PS 4A (M2)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/financial-planning/shares-dividend/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-cyan-700" />
                    {t({ mr: "शेअर्स 4.3 (M3)", semi: "Set 4.3 (M3)", en: "Set 4.3 (M3)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/financial-planning/brokerage-mf-ps4b/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-cyan-700" />
                    {t({ mr: "4.4 व PS 4B (M4)", semi: "4.4 & PS 4B (M4)", en: "4.4 & PS 4B (M4)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/financial-planning/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-cyan-700" />
                    {alg4Game?.bestScore
                      ? `Game (${alg4Game.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-violet-200 bg-gradient-to-br from-violet-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-violet-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part I: Algebra • Ch. 5 Probability
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "यादृच्छिक प्रयोग 5.1 (M1), नमुना अवकाश 5.2 (M2), घटना 5.3 (M3), संभाव्यता P(A) व संकीर्ण ५ Q1–Q17★ (M4) + 60s गेम.",
                  semi: "3D Experiments (5.1), Sample Space (5.2), Events (5.3), P(A) & PS 5 Q1–17★ (5.4) + 60s Game.",
                  en: "Algebra Ch. 5: Sets 5.1–5.4, Problem Set 5 (Q1–Q17★) + 60s Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/algebra/probability/random-experiment/">
                  <Button size="sm" variant="default" className="bg-violet-700 hover:bg-violet-800">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({ mr: "प्रयोग व 5.1 (M1)", semi: "Set 5.1 (M1)", en: "Set 5.1 (M1)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/probability/sample-space/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-violet-700" />
                    {t({ mr: "नमुना अवकाश 5.2 (M2)", semi: "Set 5.2 (M2)", en: "Set 5.2 (M2)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/probability/events-sets/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-violet-700" />
                    {t({ mr: "घटना व 5.3 (M3)", semi: "Set 5.3 (M3)", en: "Set 5.3 (M3)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/probability/probability-ps5/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-violet-700" />
                    {t({ mr: "5.4 व संकीर्ण ५ (M4)", semi: "5.4 & PS 5 (M4)", en: "5.4 & PS 5 (M4)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/probability/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-violet-700" />
                    {alg5Game?.bestScore
                      ? `Game (${alg5Game.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-teal-200 bg-gradient-to-br from-teal-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-teal-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part I: Algebra • Ch. 6 Statistics (NEW!)
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "वर्गीकृत मध्य 6.1 (M1), मध्यक-बहुलक 6.2–6.3 (M2), आयतालेख-बहुभुज 6.4–6.5 (M3), वृत्तालेख 6.6 व संकीर्ण ६ Q1–Q18 (M4) + 60s गेम.",
                  semi: "3D Seesaw Mean (6.1), Median & Mode (6.2–6.3), Histogram/Polygon (6.4–6.5), Pie & Misc-6 Q1–18 (M4) + 60s Game.",
                  en: "Algebra Ch. 6: Sets 6.1–6.6 & Complete Misc-6 (Q1–Q18) + 60s Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/algebra/statistics/grouped-mean/">
                  <Button size="sm" variant="default" className="bg-teal-700 hover:bg-teal-800">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({ mr: "मध्य 6.1 (M1)", semi: "Mean 6.1 (M1)", en: "Mean 6.1 (M1)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/statistics/median-mode/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-teal-700" />
                    {t({ mr: "मध्यक-बहुलक 6.2–6.3 (M2)", semi: "Sets 6.2–6.3 (M2)", en: "Sets 6.2–6.3 (M2)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/statistics/histogram-polygon/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-teal-700" />
                    {t({ mr: "आलेख 6.4–6.5 (M3)", semi: "Graphs 6.4–6.5 (M3)", en: "Graphs 6.4–6.5 (M3)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/statistics/pie-misc-6/">
                  <Button size="sm" variant="outline">
                    <ClipboardCheck className="h-4 w-4 text-teal-700" />
                    {t({ mr: "6.6 व संकीर्ण ६ (M4)", semi: "Pie & Misc-6 (M4)", en: "Pie & Misc-6 (M4)" })}
                  </Button>
                </Link>
                <Link href="/books/algebra/statistics/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-teal-700" />
                    {alg6Game?.bestScore
                      ? `Game (${alg6Game.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
          </>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Card className="border-indigo-200 bg-gradient-to-br from-indigo-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-indigo-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part II: Geometry • Ch. 5 Co-ordinate Geometry
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "अंतर (5.1), विभाजन व संपात (5.2), चढ (5.3) व संपूर्ण संकीर्ण ५ (Q1–Q22★) + 60s गेम.",
                  semi: "Distance (5.1), Section (5.2), Slope (5.3) & Complete Problem Set 5 (Q1–Q22★) + Game.",
                  en: "Chapter 5 Complete: Sets 5.1, 5.2, 5.3, Problem Set 5 (Q1–Q22★) & 60s Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/geometry/coordinate-geometry/distance-formula/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({
                      mr: "सरावसंच 5.1 (M1)",
                      semi: "Set 5.1 (M1)",
                      en: "Set 5.1 (M1)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/coordinate-geometry/section-centroid/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "सरावसंच 5.2 (M2)",
                      semi: "Set 5.2 (M2)",
                      en: "Set 5.2 (M2)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/coordinate-geometry/slope-of-line/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "सरावसंच 5.3 (M3)",
                      semi: "Set 5.3 (M3)",
                      en: "Set 5.3 (M3)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/coordinate-geometry/problem-set-5/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "संकीर्ण ५ (M4)",
                      semi: "PS 5 (M4)",
                      en: "PS 5 (M4)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/coordinate-geometry/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-indigo-700" />
                    {coordGame?.bestScore
                      ? `Game (${coordGame.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Card className="border-amber-200 bg-gradient-to-br from-amber-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-amber-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part II: Geometry • Ch. 4 Constructions
                  </span>
                </div>
                <Badge variant="success">All 4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "समरूप त्रिकोण (4.1), सर्व स्पर्शिका (4.2) व संपूर्ण संकीर्ण प्रश्नसंग्रह ४ (Q1–Q8) + गेम.",
                  semi: "Complete Ch. 4: Sets 4.1 & 4.2 + Problem Set 4 (Q1–Q8) + 60s Game.",
                  en: "Chapter 4 Complete: Sets 4.1, 4.2 & Problem Set 4 (Q1–Q8) + Arena.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/geometry/constructions/problem-set-4/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({
                      mr: "संकीर्ण ४ (Q1–Q8)",
                      semi: "Problem Set 4 (M4)",
                      en: "Problem Set 4 (M4)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/constructions/similar-triangles/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "4.1 (M1)",
                      semi: "4.1 (M1)",
                      en: "4.1 (M1)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/constructions/tangent-on-circle/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "स्पर्शिका (M2–M3)",
                      semi: "Tangents (M2–M3)",
                      en: "Tangents (M2–M3)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/constructions/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-amber-700" />
                    {constGame?.bestScore
                      ? `Game (${constGame.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Card className="border-sky-200 bg-gradient-to-br from-sky-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sky-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part II: Geometry • Ch. 3 Circle
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "स्पर्शिका, चक्रीय चौकोन, जीवा व संपूर्ण संकीर्ण ३ (3.1–3.5, Q1–Q25★) + 60s गेम.",
                  semi: "Complete Ch. 3: Sets 3.1–3.5 & Problem Set 3 (Q1–Q25★) + 60s Game.",
                  en: "Complete Chapter 3: Sets 3.1–3.5 & Problem Set 3 (Q1–Q25★) + Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/geometry/circle/tangents-touching/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({
                      mr: "सरावसंच 3.1 & 3.2",
                      semi: "Sets 3.1 & 3.2 (M1)",
                      en: "Sets 3.1 & 3.2 (M1)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/circle/arcs-inscribed/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "अंतर्लिखित व चक्रीय (3.3–3.4)",
                      semi: "Inscribed & Cyclic (M2)",
                      en: "Sets 3.3 & 3.4 (M2)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/circle/tangent-secant-chords/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "जीवा व स्पर्श-छेद (3.5)",
                      semi: "Set 3.5 & Chords (M3)",
                      en: "Set 3.5 & Chords (M3)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/circle/problem-set-3/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "संकीर्ण 3 (Q1–Q25★)",
                      semi: "Problem Set 3 (M4)",
                      en: "Problem Set 3 (M4)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/circle/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-sky-700" />
                    {circleGame?.bestScore
                      ? `Game (${circleGame.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Card className="border-teal-200 bg-gradient-to-br from-teal-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-teal-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part II: Geometry • Ch. 2 Pythagoras
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "सरावसंच 2.1, 2.2, प्रमेय सिद्धता व संपूर्ण संकीर्ण प्रश्नसंग्रह २ (Q1–18★) + गेम.",
                  semi: "Sets 2.1 & 2.2, Proofs & Complete Problem Set 2 (All 4 Modules) + Game.",
                  en: "Complete Chapter 2: Sets 2.1–2.2, Problem Set 2 (Q1–Q18★) + Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/geometry/pythagoras/triplets-special/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({
                      mr: "सरावसंच 2.1",
                      semi: "Set 2.1 (M1)",
                      en: "Set 2.1 (M1)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/pythagoras/geometric-mean/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "भूमितीमध्य व सिद्धता",
                      semi: "Geom. Mean (M2)",
                      en: "Geom. Mean (M2)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/pythagoras/apollonius/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "अपोलोनियस व 2.2",
                      semi: "Apollonius (2.2)",
                      en: "Apollonius (2.2)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/pythagoras/problem-set-2/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "संकीर्ण २ (Q1–18★)",
                      semi: "Problem Set 2",
                      en: "Problem Set 2",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/pythagoras/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-teal-700" />
                    {pythGame?.bestScore
                      ? `Game (${pythGame.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part II: Geometry • Ch. 1 Similarity
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "क्षेत्रफळ गुणोत्तर (1.1), BPT (1.2), कसोट्या (1.3), समरूप क्षेत्रफळ (1.4 & संकीर्ण 1) व प्रकरण १ गेम.",
                  semi: "Sets 1.1, 1.2, 1.3, 1.4 & Problem Set 1 (All Modules Complete) + Ch. 1 Game.",
                  en: "Complete Chapter 1: Sets 1.1–1.4, Problem Set 1 + 60s Game.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/geometry/similarity/areas-ratio/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({
                      mr: "सरावसंच 1.1",
                      semi: "Set 1.1",
                      en: "Set 1.1",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/similarity/bpt-bisector/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "BPT व 1.2",
                      semi: "BPT & 1.2",
                      en: "BPT & 1.2",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/similarity/tests/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "कसोट्या 1.3",
                      semi: "Tests 1.3",
                      en: "Tests 1.3",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/similarity/similar-areas-set1/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "1.4 व संकीर्ण 1",
                      semi: "1.4 & PS 1",
                      en: "1.4 & PS 1",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/similarity/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-emerald-700" />
                    {simGame?.bestScore
                      ? `Game (${simGame.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-purple-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part II: Geometry • Ch. 6 Trigonometry
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "सरावसंच 6.1 (१७ प्रश्न), सरावसंच 6.2 (६), संकीर्ण ६ व २४ बोर्ड क्विझ प्रश्न.",
                  semi: "Practice Sets 6.1 & 6.2, Problem Set 6 + 24 Board Quiz Questions.",
                  en: "Complete Practice Sets 6.1 & 6.2, Problem Set 6 & 24 Board MCQs.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/geometry/trigonometry/ratios/">
                  <Button size="sm" variant="outline">
                    {t({ mr: "गुणोत्तरे (M1)", semi: "Ratios (M1)", en: "Ratios (M1)" })}
                  </Button>
                </Link>
                <Link href="/books/geometry/trigonometry/identities/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({
                      mr: "सरावसंच 6.1 (M2)",
                      semi: "Set 6.1 (M2)",
                      en: "Set 6.1 (M2)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/trigonometry/elevation-depression/">
                  <Button size="sm" variant="outline">
                    {t({ mr: "उन्नत-अवनत (M3)", semi: "Angles (M3)", en: "Angles (M3)" })}
                  </Button>
                </Link>
                <Link href="/books/geometry/trigonometry/applications/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "6.2 व संकीर्ण 6 (M4)",
                      semi: "6.2 & Set 6 (M4)",
                      en: "6.2 & Set 6 (M4)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/trigonometry/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-purple-700" />
                    {trigGame?.bestScore
                      ? `Game (${trigGame.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-orange-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part II: Geometry • Ch. 7 Mensuration
                  </span>
                </div>
                <Badge variant="success">4 Modules + Game</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "सरावसंच 7.1 (१२), 7.2 (३), 7.3 (१३), 7.4 (५), संकीर्ण ७ व सर्व ८ MCQ.",
                  semi: "Sets 7.1–7.4, Frustum, Sector, Segment + Problem Set 7 (Q1–Q12).",
                  en: "Complete Practice Sets 7.1–7.4, Problem Set 7 & 8 Board MCQs.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/geometry/mensuration/solids/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({
                      mr: "सरावसंच 7.1 (M1)",
                      semi: "Set 7.1 (M1)",
                      en: "Set 7.1 (M1)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/mensuration/frustum/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "शंकूछेद 7.2 (M2)",
                      semi: "Frustum 7.2 (M2)",
                      en: "Frustum 7.2 (M2)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/mensuration/sector-arc/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "पाकळी 7.3 (M3)",
                      semi: "Sector 7.3 (M3)",
                      en: "Sector 7.3 (M3)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/mensuration/segments-set7/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "7.4 व संकीर्ण 7 (M4)",
                      semi: "7.4 & Set 7 (M4)",
                      en: "7.4 & Set 7 (M4)",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/mensuration/#challenge">
                  <Button size="sm" variant="secondary">
                    <Gamepad2 className="h-4 w-4 text-orange-700" />
                    {mensGame?.bestScore
                      ? `Game (${mensGame.bestScore})`
                      : t({ mr: "चॅलेंज खेळा", semi: "60s Game", en: "60s Game" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "algebra") && (
          <>
            <Link href="/books/algebra/quadratic-equations/#formulas" className="block">
              <Card className="border-indigo-200/80 hover:shadow-sm transition">
                <CardContent className="flex items-center justify-between gap-3 p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate text-sm font-bold text-slate-900">
                        {t({
                          mr: "वर्गसमीकरणे (Alg Ch. 2) — १-पान सूत्र कार्ड",
                          semi: "Alg Ch. 2 Quadratic • Formula Sheet",
                          en: "Alg Ch. 2 Quadratic • Formula Flashcards",
                        })}
                      </h2>
                      <p className="truncate text-xs text-slate-500">
                        Formula (-b±√Δ)/2a, Discriminant Δ &amp; Vieta Rules
                      </p>
                    </div>
                  </div>
                  <Badge variant="success" className="shrink-0">Live</Badge>
                </CardContent>
              </Card>
            </Link>
            <Link href="/books/algebra/arithmetic-progression/#formulas" className="block">
              <Card className="border-sky-200/80 hover:shadow-sm transition">
                <CardContent className="flex items-center justify-between gap-3 p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate text-sm font-bold text-slate-900">
                        {t({
                          mr: "अंकगणिती श्रेढी (Alg Ch. 3) — १-पान सूत्र कार्ड",
                          semi: "Alg Ch. 3 A.P. • Formula Sheet",
                          en: "Alg Ch. 3 A.P. • Formula Flashcards",
                        })}
                      </h2>
                      <p className="truncate text-xs text-slate-500">
                        tₙ = a+(n−1)d, Gauss Sₙ, n² Odd Sum &amp; Symmetric Choices
                      </p>
                    </div>
                  </div>
                  <Badge variant="success" className="shrink-0">Live</Badge>
                </CardContent>
              </Card>
            </Link>
            <Link href="/books/algebra/financial-planning/#formulas" className="block">
              <Card className="border-cyan-200/80 hover:shadow-sm transition">
                <CardContent className="flex items-center justify-between gap-3 p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate text-sm font-bold text-slate-900">
                        {t({
                          mr: "अर्थनियोजन (Alg Ch. 4) — १-पान सूत्र कार्ड",
                          semi: "Alg Ch. 4 Financial • Formula Sheet",
                          en: "Alg Ch. 4 Financial • Formula Flashcards",
                        })}
                      </h2>
                      <p className="truncate text-xs text-slate-500">
                        GST = CGST+SGST, ITC Offset, Dividend on FV, RoR &amp; NAV
                      </p>
                    </div>
                  </div>
                  <Badge variant="success" className="shrink-0">Live</Badge>
                </CardContent>
              </Card>
            </Link>
            <Link href="/books/algebra/probability/#formulas" className="block">
              <Card className="border-violet-200/80 hover:shadow-sm transition">
                <CardContent className="flex items-center justify-between gap-3 p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate text-sm font-bold text-slate-900">
                        {t({
                          mr: "संभाव्यता (Alg Ch. 5) — १-पान सूत्र कार्ड",
                          semi: "Alg Ch. 5 Probability • Formula Sheet",
                          en: "Alg Ch. 5 Probability • Formula Flashcards",
                        })}
                      </h2>
                      <p className="truncate text-xs text-slate-500">
                        n(S) Coins/Dice/52 Cards, Events A ⊆ S &amp; P(A) = n(A)/n(S)
                      </p>
                    </div>
                  </div>
                  <Badge variant="success" className="shrink-0">Live</Badge>
                </CardContent>
              </Card>
            </Link>
            <Link href="/books/algebra/statistics/#formulas" className="block">
              <Card className="border-teal-200/80 hover:shadow-sm transition">
                <CardContent className="flex items-center justify-between gap-3 p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate text-sm font-bold text-slate-900">
                        {t({
                          mr: "सांख्यिकी (Alg Ch. 6) — १-पान सूत्र कार्ड",
                          semi: "Alg Ch. 6 Statistics • Formula Sheet",
                          en: "Alg Ch. 6 Statistics • Formula Flashcards",
                        })}
                      </h2>
                      <p className="truncate text-xs text-slate-500">
                        Mean (Direct/Assumed/Step), Median, Mode &amp; Pie Angle θ
                      </p>
                    </div>
                  </div>
                  <Badge variant="success" className="shrink-0">Live</Badge>
                </CardContent>
              </Card>
            </Link>
          </>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Link href="/books/geometry/trigonometry/#formulas" className="block">
            <Card className="border-indigo-200/80 hover:shadow-sm transition">
              <CardContent className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold text-slate-900">
                      {t({
                        mr: "त्रिकोणमिती (Ch. 6) — १-पान सूत्र कार्ड",
                        semi: "Ch. 6 Trigonometry • Formula Sheet",
                        en: "Ch. 6 Trigonometry • Formula Sheet",
                      })}
                    </h2>
                    <p className="truncate text-xs text-slate-500">
                      6 Ratios, 0°–90° Table &amp; 3 Identities
                    </p>
                  </div>
                </div>
                <Badge variant="success" className="shrink-0">Live</Badge>
              </CardContent>
            </Card>
          </Link>
        )}
      </div>
    </AppShell>
  );
}
