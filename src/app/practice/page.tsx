"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Crown,
  Gamepad2,
  Layers,
  Lock,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { isChapterUnlocked, isProUser } from "@/lib/access";
import { useDemoState } from "@/lib/demo-state";
import type { LocalizedText } from "@/lib/i18n";
import { useLanguage } from "@/lib/i18n";
import { type LiveChapterId, useProgress } from "@/lib/progress-store";
import { PRICING_CONFIG } from "@/lib/site-config";
import type { TrigQuizQuestion } from "@/data/chapters/trigonometry";
import { ALG1_M4_QUIZ } from "@/data/chapters/linear-applications";
import { ALG2_M4_QUIZ } from "@/data/chapters/quadratic-m4";
import { ALG3_M4_QUIZ } from "@/data/chapters/arithmetic-m4";
import type { Alg3QuizQuestion } from "@/data/chapters/arithmetic-progression";
import { FP_M4_QUIZ } from "@/data/chapters/financial-m4";
import type { FpQuizQuestion } from "@/data/chapters/financial-planning";
import { PROB_M4_QUIZ } from "@/data/chapters/probability-m4";
import type { ProbQuizQuestion } from "@/data/chapters/probability";
import { STATS_M4_QUIZ } from "@/data/chapters/statistics-m4";
import type { StatsQuizQuestion } from "@/data/chapters/statistics";
import { SIMILARITY_M4_QUIZ } from "@/data/chapters/similarity-areas";
import { PYTHAGORAS_M4_QUIZ } from "@/data/chapters/pythagoras-ps2";
import { CIRCLE_M4_QUIZ } from "@/data/chapters/circle-set3";
import { CONST_M4_QUIZ } from "@/data/chapters/constructions-ps4";
import { COORD_M4_QUIZ } from "@/data/chapters/coordinate-ps5";
import { MODULE4_QUIZ } from "@/data/chapters/trigonometry-applications";
import { MENSURATION_M4_QUIZ } from "@/data/chapters/mensuration-segments";

type SubjectFilter = "all" | "algebra" | "geometry";
type PracticeMode = "quiz" | "sets" | "formulas";

interface NormalizedOption {
  label: LocalizedText;
  latex?: string;
  correct: boolean;
}

interface NormalizedMcq {
  id: string;
  book: "algebra" | "geometry";
  chapterTag: string;
  question: LocalizedText;
  options: NormalizedOption[];
  explanation: LocalizedText;
  explanationLatex?: string;
}

type IndexedQuizItem =
  | Alg3QuizQuestion
  | FpQuizQuestion
  | ProbQuizQuestion
  | StatsQuizQuestion;

function fromTrigQuiz(
  items: TrigQuizQuestion[],
  book: "algebra" | "geometry",
  chapterTag: string
): NormalizedMcq[] {
  return items.map((item) => ({
    id: item.id,
    book,
    chapterTag,
    question: item.question,
    options: item.options.map((o) => ({
      label: { mr: o.label, semi: o.label, en: o.label },
      latex: o.latex,
      correct: o.correct,
    })),
    explanation: item.explanation,
    explanationLatex: item.explanationLatex,
  }));
}

function fromIndexedQuiz(
  items: IndexedQuizItem[],
  book: "algebra" | "geometry",
  chapterTag: string
): NormalizedMcq[] {
  return items.map((item) => ({
    id: item.id,
    book,
    chapterTag,
    question: item.question,
    options: item.options.map((opt, idx) => ({
      label: opt,
      correct: idx === item.correctIndex,
    })),
    explanation: item.explanation,
  }));
}

function cleanQuizPrompt(text: string): string {
  return text
    .replace(/^\[[^\]]+\]\s*/u, "")
    .replace(
      /^(Practice Set|Problem Set|Solved Ex\.|संकीर्ण प्रश्नसंग्रह|संकीर्ण|सरावसंच|उदा\.)[^:]*:\s*/iu,
      ""
    )
    .trim();
}

const BOARD_MCQ_BANK: NormalizedMcq[] = [
  ...fromTrigQuiz(ALG1_M4_QUIZ, "algebra", "Algebra • Ch. 1"),
  ...fromTrigQuiz(ALG2_M4_QUIZ, "algebra", "Algebra • Ch. 2"),
  ...fromIndexedQuiz(ALG3_M4_QUIZ, "algebra", "Algebra • Ch. 3"),
  ...fromIndexedQuiz(FP_M4_QUIZ, "algebra", "Algebra • Ch. 4"),
  ...fromIndexedQuiz(PROB_M4_QUIZ, "algebra", "Algebra • Ch. 5"),
  ...fromIndexedQuiz(STATS_M4_QUIZ, "algebra", "Algebra • Ch. 6"),
  ...fromTrigQuiz(SIMILARITY_M4_QUIZ, "geometry", "Geometry • Ch. 1"),
  ...fromTrigQuiz(PYTHAGORAS_M4_QUIZ, "geometry", "Geometry • Ch. 2"),
  ...fromTrigQuiz(CIRCLE_M4_QUIZ, "geometry", "Geometry • Ch. 3"),
  ...fromTrigQuiz(CONST_M4_QUIZ, "geometry", "Geometry • Ch. 4"),
  ...fromTrigQuiz(COORD_M4_QUIZ, "geometry", "Geometry • Ch. 5"),
  ...fromTrigQuiz(MODULE4_QUIZ, "geometry", "Geometry • Ch. 6"),
  ...fromTrigQuiz(MENSURATION_M4_QUIZ, "geometry", "Geometry • Ch. 7"),
];

interface PracticeChapterSpec {
  id: LiveChapterId;
  book: "algebra" | "geometry";
  num: number;
  title: LocalizedText;
  hubHref: string;
  formulaSummary: string;
  accentBorder: string;
  accentBg: string;
  accentText: string;
  modules: { label: string; href: string }[];
}

const PRACTICE_CHAPTERS: PracticeChapterSpec[] = [
  // PART I: ALGEBRA (Ch. 1 → Ch. 6)
  {
    id: "linear-equations",
    book: "algebra",
    num: 1,
    title: { mr: "दोन चलांतील रेषीय समीकरणे", semi: "Linear Equations", en: "Linear Equations" },
    hubHref: "/books/algebra/linear-equations/",
    formulaSummary: "ax + by = c, Cramer D, Dx, Dy (x = Dx/D, y = Dy/D)",
    accentBorder: "border-indigo-200",
    accentBg: "bg-indigo-50",
    accentText: "text-indigo-700",
    modules: [
      { label: "Set 1.1 (M1)", href: "/books/algebra/linear-equations/elimination-basics/" },
      { label: "Graph 1.2 (M2)", href: "/books/algebra/linear-equations/graphical-method/" },
      { label: "Cramer 1.3 (M3)", href: "/books/algebra/linear-equations/cramer-determinants/" },
      { label: "1.4–1.5 & PS 1", href: "/books/algebra/linear-equations/reducible-applications/" },
    ],
  },
  {
    id: "quadratic-equations",
    book: "algebra",
    num: 2,
    title: { mr: "वर्गसमीकरणे", semi: "Quadratic Equations", en: "Quadratic Equations" },
    hubHref: "/books/algebra/quadratic-equations/",
    formulaSummary: "(-b ± √Δ)/2a, Δ = b² − 4ac, α+β = -b/a & αβ = c/a",
    accentBorder: "border-blue-200",
    accentBg: "bg-blue-50",
    accentText: "text-blue-700",
    modules: [
      { label: "Set 2.1 (M1)", href: "/books/algebra/quadratic-equations/standard-roots/" },
      { label: "2.2–2.3 (M2)", href: "/books/algebra/quadratic-equations/factorisation-square/" },
      { label: "Formula Δ (M3)", href: "/books/algebra/quadratic-equations/formula-discriminant/" },
      { label: "2.6 & PS 2", href: "/books/algebra/quadratic-equations/applications-ps2/" },
    ],
  },
  {
    id: "arithmetic-progression",
    book: "algebra",
    num: 3,
    title: { mr: "अंकगणिती श्रेढी", semi: "Arithmetic Progression", en: "Arithmetic Progression" },
    hubHref: "/books/algebra/arithmetic-progression/",
    formulaSummary: "tₙ = a + (n − 1)d, Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(t₁ + tₙ)",
    accentBorder: "border-sky-200",
    accentBg: "bg-sky-50",
    accentText: "text-sky-700",
    modules: [
      { label: "Set 3.1 (M1)", href: "/books/algebra/arithmetic-progression/sequence-basics/" },
      { label: "nth Term 3.2", href: "/books/algebra/arithmetic-progression/nth-term/" },
      { label: "Sum Sₙ 3.3", href: "/books/algebra/arithmetic-progression/sum-of-terms/" },
      { label: "3.4 & PS 3", href: "/books/algebra/arithmetic-progression/applications-ps3/" },
    ],
  },
  {
    id: "financial-planning",
    book: "algebra",
    num: 4,
    title: { mr: "अर्थनियोजन", semi: "Financial Planning", en: "Financial Planning" },
    hubHref: "/books/algebra/financial-planning/",
    formulaSummary: "GST = CGST + SGST, Payable GST = Output − ITC, RoR & NAV",
    accentBorder: "border-cyan-200",
    accentBg: "bg-cyan-50",
    accentText: "text-cyan-700",
    modules: [
      { label: "GST 4.1 (M1)", href: "/books/algebra/financial-planning/gst-invoice/" },
      { label: "ITC & PS 4A", href: "/books/algebra/financial-planning/trading-chain-itc/" },
      { label: "Shares 4.3", href: "/books/algebra/financial-planning/shares-dividend/" },
      { label: "MF & PS 4B", href: "/books/algebra/financial-planning/brokerage-mf-ps4b/" },
    ],
  },
  {
    id: "probability",
    book: "algebra",
    num: 5,
    title: { mr: "संभाव्यता", semi: "Probability", en: "Probability" },
    hubHref: "/books/algebra/probability/",
    formulaSummary: "n(S) Coins/Dice/52 Cards, P(A) = n(A) / n(S), 0 ≤ P(A) ≤ 1",
    accentBorder: "border-violet-200",
    accentBg: "bg-violet-50",
    accentText: "text-violet-700",
    modules: [
      { label: "Set 5.1 (M1)", href: "/books/algebra/probability/random-experiment/" },
      { label: "Space 5.2 (M2)", href: "/books/algebra/probability/sample-space/" },
      { label: "Events 5.3 (M3)", href: "/books/algebra/probability/events-sets/" },
      { label: "5.4 & PS 5", href: "/books/algebra/probability/probability-ps5/" },
    ],
  },
  {
    id: "statistics",
    book: "algebra",
    num: 6,
    title: { mr: "सांख्यिकी", semi: "Statistics", en: "Statistics" },
    hubHref: "/books/algebra/statistics/",
    formulaSummary: "Direct/Assumed/Step Mean, Median, Mode & Pie Angle θ = (f/N)×360°",
    accentBorder: "border-teal-200",
    accentBg: "bg-teal-50",
    accentText: "text-teal-700",
    modules: [
      { label: "Mean 6.1 (M1)", href: "/books/algebra/statistics/grouped-mean/" },
      { label: "Med/Mode 6.2–6.3", href: "/books/algebra/statistics/median-mode/" },
      { label: "Graphs 6.4–6.5", href: "/books/algebra/statistics/histogram-polygon/" },
      { label: "Pie 6.6 & PS 6", href: "/books/algebra/statistics/pie-misc-6/" },
    ],
  },

  // PART II: GEOMETRY (Ch. 1 → Ch. 7 STRICT ORDER)
  {
    id: "similarity",
    book: "geometry",
    num: 1,
    title: { mr: "समरूपता", semi: "Similarity", en: "Similarity" },
    hubHref: "/books/geometry/similarity/",
    formulaSummary: "Area Ratios, BPT, Angle Bisector Theorem & A₁/A₂ = s₁²/s₂²",
    accentBorder: "border-emerald-200",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-700",
    modules: [
      { label: "Set 1.1 (M1)", href: "/books/geometry/similarity/areas-ratio/" },
      { label: "BPT 1.2 (M2)", href: "/books/geometry/similarity/bpt-bisector/" },
      { label: "Tests 1.3 (M3)", href: "/books/geometry/similarity/tests/" },
      { label: "1.4 & PS 1", href: "/books/geometry/similarity/similar-areas-set1/" },
    ],
  },
  {
    id: "pythagoras",
    book: "geometry",
    num: 2,
    title: { mr: "पायथागोरसचे प्रमेय", semi: "Pythagoras Theorem", en: "Pythagoras Theorem" },
    hubHref: "/books/geometry/pythagoras/",
    formulaSummary: "a² + b² = c², 30°-60°-90°, Geo Mean QS² = PS·SR, Apollonius",
    accentBorder: "border-teal-200",
    accentBg: "bg-teal-50",
    accentText: "text-teal-700",
    modules: [
      { label: "Triplets (M1)", href: "/books/geometry/pythagoras/triplets-special/" },
      { label: "Geo Mean 2.1", href: "/books/geometry/pythagoras/geometric-mean/" },
      { label: "Apollonius 2.2", href: "/books/geometry/pythagoras/apollonius/" },
      { label: "Problem Set 2", href: "/books/geometry/pythagoras/problem-set-2/" },
    ],
  },
  {
    id: "circle",
    book: "geometry",
    num: 3,
    title: { mr: "वर्तुळ", semi: "Circle", en: "Circle" },
    hubHref: "/books/geometry/circle/",
    formulaSummary: "Tangent-Radius 90°, Inscribed Angle ½arc, Cyclic Quad & Secant",
    accentBorder: "border-sky-200",
    accentBg: "bg-sky-50",
    accentText: "text-sky-700",
    modules: [
      { label: "Tangents 3.1–3.2", href: "/books/geometry/circle/tangents-touching/" },
      { label: "Arcs 3.3–3.4", href: "/books/geometry/circle/arcs-inscribed/" },
      { label: "Chords 3.5 (M3)", href: "/books/geometry/circle/tangent-secant-chords/" },
      { label: "Problem Set 3", href: "/books/geometry/circle/problem-set-3/" },
    ],
  },
  {
    id: "constructions",
    book: "geometry",
    num: 4,
    title: { mr: "भौमितिक रचना", semi: "Constructions", en: "Geometric Constructions" },
    hubHref: "/books/geometry/constructions/",
    formulaSummary: "Similar △ Scaling (4.1), Tangent With/Without Centre (4.2)",
    accentBorder: "border-amber-200",
    accentBg: "bg-amber-50",
    accentText: "text-amber-700",
    modules: [
      { label: "Similar △ 4.1", href: "/books/geometry/constructions/similar-triangles/" },
      { label: "Tangent On Circle", href: "/books/geometry/constructions/tangent-on-circle/" },
      { label: "Tangent Outside 4.2", href: "/books/geometry/constructions/tangent-from-outside/" },
      { label: "Problem Set 4", href: "/books/geometry/constructions/problem-set-4/" },
    ],
  },
  {
    id: "coordinate",
    book: "geometry",
    num: 5,
    title: { mr: "निर्देशक भूमिती", semi: "Co-ordinate Geometry", en: "Co-ordinate Geometry" },
    hubHref: "/books/geometry/coordinate-geometry/",
    formulaSummary: "Distance Formula, Section m:n, Midpoint, Centroid & Slope tan θ",
    accentBorder: "border-indigo-200",
    accentBg: "bg-indigo-50",
    accentText: "text-indigo-700",
    modules: [
      { label: "Distance 5.1", href: "/books/geometry/coordinate-geometry/distance-formula/" },
      { label: "Section 5.2", href: "/books/geometry/coordinate-geometry/section-centroid/" },
      { label: "Slope 5.3", href: "/books/geometry/coordinate-geometry/slope-of-line/" },
      { label: "Problem Set 5★", href: "/books/geometry/coordinate-geometry/problem-set-5/" },
    ],
  },
  {
    id: "trigonometry",
    book: "geometry",
    num: 6,
    title: { mr: "त्रिकोणमिती", semi: "Trigonometry", en: "Trigonometry" },
    hubHref: "/books/geometry/trigonometry/",
    formulaSummary: "6 Ratios, 0°–90° Values, sin²+cos²=1, 1+tan²=sec², 1+cot²=cosec²",
    accentBorder: "border-purple-200",
    accentBg: "bg-purple-50",
    accentText: "text-purple-700",
    modules: [
      { label: "Ratios (M1)", href: "/books/geometry/trigonometry/ratios/" },
      { label: "Identities 6.1", href: "/books/geometry/trigonometry/identities/" },
      { label: "Elevation (M3)", href: "/books/geometry/trigonometry/elevation-depression/" },
      { label: "6.2 & PS 6", href: "/books/geometry/trigonometry/applications/" },
    ],
  },
  {
    id: "mensuration",
    book: "geometry",
    num: 7,
    title: { mr: "महत्त्वमापन", semi: "Mensuration", en: "Mensuration" },
    hubHref: "/books/geometry/mensuration/",
    formulaSummary: "Cone, Sphere, Frustum CSA/V, Sector (θ/360)πr² & Segment",
    accentBorder: "border-orange-200",
    accentBg: "bg-orange-50",
    accentText: "text-orange-700",
    modules: [
      { label: "Solids 7.1 (M1)", href: "/books/geometry/mensuration/solids/" },
      { label: "Frustum 7.2 (M2)", href: "/books/geometry/mensuration/frustum/" },
      { label: "Sector 7.3 (M3)", href: "/books/geometry/mensuration/sector-arc/" },
      { label: "7.4 & PS 7", href: "/books/geometry/mensuration/segments-set7/" },
    ],
  },
];

const FREE_QUIZ_TAGS = new Set(["Algebra • Ch. 1", "Geometry • Ch. 1"]);

function buildQuizDeck(
  subject: SubjectFilter,
  seedShift = 0,
  freeOnly = false
): NormalizedMcq[] {
  const baseBank = freeOnly
    ? BOARD_MCQ_BANK.filter((q) => FREE_QUIZ_TAGS.has(q.chapterTag))
    : BOARD_MCQ_BANK;
  const pool =
    subject === "all"
      ? baseBank
      : baseBank.filter((q) => q.book === subject);
  if (seedShift === 0) {
    // Deterministic balanced sample across pool on initial load (SSR-safe)
    const step = Math.max(1, Math.floor(pool.length / 10));
    const picked: NormalizedMcq[] = [];
    for (let i = 0; i < pool.length && picked.length < 10; i += step) {
      picked.push(pool[i]);
    }
    return picked;
  }
  const copy = [...pool];
  let seed = (seedShift * 2654435761 + copy.length * 1013904223) >>> 0;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 10);
}

export default function PracticePage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const proActive = isProUser(stage);
  const {
    chapterGameStats,
    quizCorrectTotal,
    quizAttemptedTotal,
    solvedTotal,
    recordQuizAttempt,
    getChapterSummary,
  } = useProgress();

  const [mode, setMode] = useState<PracticeMode>("quiz");
  const [filter, setFilter] = useState<SubjectFilter>("all");
  const [seedShift, setSeedShift] = useState(0);

  // Quick Board Quiz State (filters to Ch. 1 for Free Starter users)
  const deck = useMemo(
    () => buildQuizDeck(filter, seedShift, !proActive),
    [filter, seedShift, proActive]
  );
  const [qIndex, setQIndex] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const accuracyPct =
    quizAttemptedTotal > 0
      ? Math.round((quizCorrectTotal / quizAttemptedTotal) * 100)
      : 0;
  const gamesPlayedCount = Object.values(chapterGameStats).reduce(
    (acc, g) => acc + g.gamesPlayed,
    0
  );

  const handleFilterChange = (nextFilter: SubjectFilter) => {
    setFilter(nextFilter);
    setSeedShift((s) => s + 1);
    setQIndex(0);
    setSelectedOptIdx(null);
    setSessionCorrect(0);
    setQuizFinished(false);
  };

  const handleRestartQuiz = () => {
    setSeedShift((s) => s + 1);
    setQIndex(0);
    setSelectedOptIdx(null);
    setSessionCorrect(0);
    setQuizFinished(false);
  };

  const safeQIndex = deck.length > 0 ? Math.min(qIndex, deck.length - 1) : 0;
  const currentQ = deck[safeQIndex];

  const handleSelectOption = (optIdx: number) => {
    if (!currentQ || selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const isRight = Boolean(currentQ.options[optIdx]?.correct);
    if (isRight) {
      setSessionCorrect((c) => c + 1);
    }
    recordQuizAttempt(currentQ.id, isRight);
  };

  const handleNextQuestion = () => {
    if (safeQIndex + 1 < deck.length) {
      setQIndex(safeQIndex + 1);
      setSelectedOptIdx(null);
    } else {
      setQuizFinished(true);
    }
  };

  const visibleChapters = PRACTICE_CHAPTERS.filter(
    (ch) => filter === "all" || ch.book === filter
  );

  return (
    <AppShell title="Practice">
      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "सराव, बोर्ड क्विझ व सूत्रे",
              semi: "Practice Hub • MCQs & Formulas",
              en: "Practice Hub • MCQs & Formulas",
            })}
          </h1>
          <p className="text-xs text-slate-500">
            {t({
              mr: "८० अधिकृत बोर्ड प्रश्न, ५२ मॉड्यूल्स व सर्व १३ प्रकरणांची सूत्रे.",
              semi: "80 Board MCQs, 13 Chapter Games आणि सर्व Formula Sheets एका जागी.",
              en: "Mock quizzes from 80 Board MCQs, 60s games & all 13 formula sheets.",
            })}
          </p>
        </div>

        {/* Live Practice Scoreboard */}
        <div className="grid grid-cols-3 gap-2">
          <Card className="border-emerald-200/80 bg-emerald-50/70">
            <CardContent className="p-2.5 text-center">
              <p className="text-[10px] font-bold text-emerald-700 uppercase">
                Accuracy
              </p>
              <p className="text-base font-extrabold text-emerald-950 tabular-nums">
                {accuracyPct}%
              </p>
              <p className="text-[10px] text-emerald-700/80 tabular-nums">
                {quizCorrectTotal}/{quizAttemptedTotal} MCQs
              </p>
            </CardContent>
          </Card>
          <Card className="border-blue-200/80 bg-blue-50/70">
            <CardContent className="p-2.5 text-center">
              <p className="text-[10px] font-bold text-blue-700 uppercase">
                Solved Sums
              </p>
              <p className="text-base font-extrabold text-blue-950 tabular-nums">
                {solvedTotal}
              </p>
              <p className="text-[10px] text-blue-700/80">Board Steps</p>
            </CardContent>
          </Card>
          <Card className="border-amber-200/80 bg-amber-50/70">
            <CardContent className="p-2.5 text-center">
              <p className="text-[10px] font-bold text-amber-700 uppercase">
                60s Games
              </p>
              <p className="text-base font-extrabold text-amber-950 tabular-nums">
                {gamesPlayedCount}
              </p>
              <p className="text-[10px] text-amber-700/80">13 Arenas</p>
            </CardContent>
          </Card>
        </div>

        {/* 3 Mode Tabs */}
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200 bg-white p-1 shadow-xs">
          {(
            [
              {
                id: "quiz",
                icon: Target,
                label: t({ mr: "बोर्ड क्विझ", semi: "Quick Quiz", en: "Quick Quiz" }),
              },
              {
                id: "sets",
                icon: Gamepad2,
                label: t({ mr: "सराव व गेम", semi: "Sets & 60s", en: "Sets & 60s" }),
              },
              {
                id: "formulas",
                icon: Layers,
                label: t({ mr: "सूत्र संग्रह", semi: "Formulas", en: "Formulas" }),
              },
            ] as { id: PracticeMode; icon: typeof Target; label: string }[]
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`flex items-center justify-center gap-1 rounded-xl py-2 px-1.5 text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? "bg-blue-700 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Subject Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: "All Books (13)" },
              { id: "algebra", label: "Part I: Algebra (6)" },
              { id: "geometry", label: "Part II: Geometry (7)" },
            ] as { id: SubjectFilter; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleFilterChange(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                filter === item.id
                  ? "bg-slate-900 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* MODE 1: IN-APP QUICK BOARD QUIZ */}
        {mode === "quiz" && (
          <Card className="border-2 border-blue-200/80 bg-white shadow-sm">
            <CardContent className="p-4 space-y-4">
              {!proActive && (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-[11px]">
                  <span className="font-semibold text-amber-950">
                    {t({
                      mr: `मोफत Ch. 1 सराव • सर्व १३ प्रकरणांचे ८०+ प्रश्न ₹${PRICING_CONFIG.boardRevisionPrice} मध्ये`,
                      semi: `Ch. 1 Free Quiz • सर्व 13 Chapters (80+ MCQs) ₹${PRICING_CONFIG.boardRevisionPrice} मध्ये`,
                      en: `Ch. 1 Free Quiz • Unlock all 80+ MCQs across 13 chapters (₹${PRICING_CONFIG.boardRevisionPrice})`,
                    })}
                  </span>
                  <Link href="/upgrade" className="shrink-0 font-bold text-orange-700 hover:underline">
                    Unlock →
                  </Link>
                </div>
              )}
              {quizFinished ? (
                <div className="py-4 text-center space-y-3">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <Award className="h-8 w-8" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-lg font-extrabold text-slate-900">
                      {t({
                        mr: `मॉक टेस्ट पूर्ण! तुमचे गुण: ${sessionCorrect}/${deck.length}`,
                        semi: `Mock Test Complete! Score: ${sessionCorrect}/${deck.length}`,
                        en: `Mock Test Complete! Score: ${sessionCorrect}/${deck.length}`,
                      })}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {deck.length < 10
                        ? t({
                            mr: `अधिक सरावासाठी ${deck.length} प्रश्नांचा नवीन संच सुरू करा.`,
                            semi: `नवीन ${deck.length} Board MCQs साठी Shuffle करा!`,
                            en: `Start a freshly shuffled ${deck.length}-question Board MCQ set.`,
                          })
                        : t({
                            mr: "अधिक प्रश्नांसाठी नवीन १० प्रश्नांचा संच सुरू करा.",
                            semi: "नवीन १० Board MCQs साठी Shuffle करा!",
                            en: "Start a freshly shuffled 10-question Board MCQ set.",
                          })}
                    </p>
                  </div>
                  <Button onClick={handleRestartQuiz} variant="default" size="sm">
                    <RotateCcw className="h-4 w-4" />
                    {deck.length < 10
                      ? t({
                          mr: `पुन्हा ${deck.length} प्रश्न खेळा`,
                          semi: `New ${deck.length}-Q Shuffle`,
                          en: `New ${deck.length}-Q Shuffle`,
                        })
                      : t({
                          mr: "नवीन १० प्रश्न खेळा",
                          semi: "New 10-Q Shuffle",
                          en: "New 10-Q Shuffle",
                        })}
                  </Button>
                </div>
              ) : currentQ ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[11px] font-bold">
                      {currentQ.chapterTag}
                    </Badge>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-extrabold text-slate-500 tabular-nums">
                        Q {safeQIndex + 1}/{deck.length} • {sessionCorrect}✓
                      </span>
                      <button
                        type="button"
                        onClick={handleRestartQuiz}
                        title="Shuffle new set"
                        aria-label="Shuffle new 10-question set"
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Progress strip */}
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-700 transition-all"
                      style={{
                        width: `${Math.round(((safeQIndex + 1) / deck.length) * 100)}%`,
                      }}
                    />
                  </div>

                  <p className="text-sm font-bold text-slate-900 leading-relaxed">
                    {cleanQuizPrompt(t(currentQ.question))}
                  </p>

                  <div className="grid grid-cols-1 gap-2">
                    {currentQ.options.map((opt, idx) => {
                      const answered = selectedOptIdx !== null;
                      const isPicked = selectedOptIdx === idx;
                      let stateStyle =
                        "border-slate-200 bg-white hover:bg-slate-50 text-slate-800";
                      if (answered) {
                        if (opt.correct) {
                          stateStyle =
                            "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold";
                        } else if (isPicked) {
                          stateStyle =
                            "border-rose-400 bg-rose-50 text-rose-900";
                        } else {
                          stateStyle =
                            "border-slate-100 bg-slate-50/70 text-slate-400";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectOption(idx)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition cursor-pointer disabled:cursor-default ${stateStyle}`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[11px] font-extrabold text-slate-700">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="min-w-0 break-words">
                              {opt.latex ? (
                                <MathFormula latex={opt.latex} />
                              ) : (
                                t(opt.label)
                              )}
                            </span>
                          </div>
                          {answered && opt.correct && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                          )}
                          {answered && isPicked && !opt.correct && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOptIdx !== null && (
                    <div className="space-y-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
                      <p className="text-xs text-slate-800 leading-relaxed">
                        <strong className="text-blue-900">
                          {t({ mr: "स्पष्टीकरण:", semi: "Explanation:", en: "Explanation:" })}
                        </strong>{" "}
                        {t(currentQ.explanation)}
                      </p>
                      {currentQ.explanationLatex && (
                        <div className="rounded-lg bg-white px-2.5 py-1.5 border border-blue-100 overflow-x-auto">
                          <MathFormula latex={currentQ.explanationLatex} display />
                        </div>
                      )}
                      <Button
                        onClick={handleNextQuestion}
                        size="sm"
                        variant="default"
                        className="w-full"
                      >
                        {safeQIndex + 1 < deck.length
                          ? t({ mr: "पुढील प्रश्न", semi: "Next Question", en: "Next Question" })
                          : t({ mr: "निकाल पहा", semi: "Finish & See Score", en: "Finish & See Score" })}
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </>
              ) : null}
            </CardContent>
          </Card>
        )}

        {/* MODE 2: ORDERED CHAPTER PRACTICE SETS & 60s GAMES */}
        {mode === "sets" && (
          <div className="space-y-3">
            {visibleChapters.map((ch) => {
              const sum = getChapterSummary(ch.id);
              const game = chapterGameStats[ch.id];
              const unlocked = isChapterUnlocked(ch.id, stage);

              return (
                <Card
                  key={ch.id}
                  className={`${ch.accentBorder} bg-white shadow-xs`}
                >
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${ch.accentBg} ${ch.accentText}`}
                        >
                          {String(ch.num).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase text-slate-400">
                            {ch.book === "algebra"
                              ? `Part I: Algebra • Ch. ${ch.num}`
                              : `Part II: Geometry • Ch. ${ch.num}`}
                          </p>
                          <h2 className="truncate text-sm font-extrabold text-slate-900">
                            {t(ch.title)}
                          </h2>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {!unlocked ? (
                          <Badge
                            variant="warning"
                            className="bg-amber-100 text-amber-900 border-amber-200 text-[10px]"
                          >
                            <Lock className="h-2.5 w-2.5" />
                            Pro Pass
                          </Badge>
                        ) : game && game.bestScore > 0 ? (
                          <Badge variant="success" className="text-[10px]">
                            Best {game.bestScore} ({game.bestAccuracy}%)
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-[10px] tabular-nums">
                            {sum.completedCount}/4 Done
                          </Badge>
                        )}
                      </div>
                    </div>

                    {unlocked ? (
                      <>
                        <div className="grid grid-cols-2 gap-1.5">
                          {ch.modules.map((mod) => (
                            <Link key={mod.href} href={mod.href}>
                              <Button
                                size="sm"
                                variant="outline"
                                className="w-full justify-start text-[11px] h-8 px-2.5"
                              >
                                <ClipboardCheck
                                  className={`h-3.5 w-3.5 shrink-0 ${ch.accentText}`}
                                />
                                <span className="truncate">{mod.label}</span>
                              </Button>
                            </Link>
                          ))}
                        </div>

                        <Link href={`${ch.hubHref}#challenge`} className="block">
                          <Button
                            size="sm"
                            variant="secondary"
                            className="w-full h-8 text-xs font-bold"
                          >
                            <Gamepad2 className={`h-4 w-4 ${ch.accentText}`} />
                            {game?.bestScore
                              ? t({
                                  mr: `60s चॅलेंज खेळा (सर्वोत्तम: ${game.bestScore})`,
                                  semi: `Play 60s Challenge (Best: ${game.bestScore})`,
                                  en: `Play 60s Challenge (Best: ${game.bestScore})`,
                                })
                              : t({
                                  mr: "60s चॅलेंज अरेना खेळा",
                                  semi: "Play 60s Challenge Arena",
                                  en: "Play 60s Challenge Arena",
                                })}
                          </Button>
                        </Link>
                      </>
                    ) : (
                      <Link href="/upgrade" className="block">
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full h-8 border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 text-xs font-bold"
                        >
                          <Crown className="h-3.5 w-3.5 text-orange-500" />
                          {t({
                            mr: `सर्व सरावसंच व 60s गेम अनलॉक करा (₹${PRICING_CONFIG.boardRevisionPrice})`,
                            semi: `Unlock Sets & 60s Arena (₹${PRICING_CONFIG.boardRevisionPrice})`,
                            en: `Unlock Sets & 60s Arena (₹${PRICING_CONFIG.boardRevisionPrice})`,
                          })}
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* MODE 3: ALL 13 CHAPTER FORMULA VAULT */}
        {mode === "formulas" && (
          <div className="space-y-2.5">
            <Link
              href="/books/notes"
              className="flex items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-emerald-50 px-3.5 py-2.5 text-xs font-extrabold text-slate-900 hover:shadow-xs transition"
            >
              <span className="truncate">
                {t({
                  mr: "पूर्ण बोर्ड नोट्स पहा (प्रमेय सिद्धता, सामान्य चुका व उदाहरणे)",
                  semi: "Open Full Board Exam Notes (Theorems, Traps & Solved Sums)",
                  en: "Open Full Board Exam Notes (Theorems, Mistakes & Solved Sums)",
                })}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-indigo-700" />
            </Link>
            {visibleChapters.map((ch) => {
              const unlocked = isChapterUnlocked(ch.id, stage);
              const targetHref = unlocked ? `${ch.hubHref}#formulas` : "/upgrade";
              return (
                <Link
                  key={ch.id}
                  href={targetHref}
                  className="block group"
                >
                  <Card
                    className={`${ch.accentBorder} hover:shadow-sm transition bg-white`}
                  >
                    <CardContent className="flex items-center justify-between gap-3 p-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${ch.accentBg} ${ch.accentText}`}
                        >
                          <Layers className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-bold uppercase text-slate-400">
                              {ch.book === "algebra" ? `Alg ${ch.num}` : `Geo ${ch.num}`}
                            </span>
                            <h2 className="truncate text-sm font-bold text-slate-900">
                              {t(ch.title)}
                            </h2>
                          </div>
                          <p className="truncate text-xs text-slate-500">
                            {ch.formulaSummary}
                          </p>
                        </div>
                      </div>
                      {unlocked ? (
                        <Badge
                          variant="success"
                          className="shrink-0 text-[10px] gap-1"
                        >
                          <Sparkles className="h-2.5 w-2.5" />
                          Sheet
                        </Badge>
                      ) : (
                        <Badge
                          variant="warning"
                          className="shrink-0 bg-amber-100 text-amber-900 border-amber-200 text-[10px] gap-1"
                        >
                          <Lock className="h-2.5 w-2.5" />
                          Pro
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
