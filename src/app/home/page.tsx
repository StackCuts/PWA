"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  ChevronRight,
  Compass,
  Crown,
  Download,
  Flame,
  Gamepad2,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  Tag,
  Trophy,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { SSC_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import type { LocalizedText } from "@/lib/i18n";
import { useLanguage } from "@/lib/i18n";
import {
  LIVE_MODULES_TOTAL,
  type LiveChapterId,
  type LiveModuleId,
  useProgress,
} from "@/lib/progress-store";

interface ChapterMetaLookup {
  progressId: LiveChapterId;
  bookLabel: LocalizedText;
  chapterCode: string;
  chapterTitle: LocalizedText;
  hubHref: string;
}

const PREFIX_CHAPTER_MAP: Record<string, ChapterMetaLookup> = {
  alg1: {
    progressId: "linear-equations",
    bookLabel: { mr: "गणित भाग - १", semi: "Algebra", en: "Algebra Part - I" },
    chapterCode: "Ch. 1",
    chapterTitle: {
      mr: "दोन चलांतील रेषीय समीकरणे",
      semi: "Linear Equations",
      en: "Linear Equations",
    },
    hubHref: "/books/algebra/linear-equations/",
  },
  alg2: {
    progressId: "quadratic-equations",
    bookLabel: { mr: "गणित भाग - १", semi: "Algebra", en: "Algebra Part - I" },
    chapterCode: "Ch. 2",
    chapterTitle: {
      mr: "वर्गसमीकरणे",
      semi: "Quadratic Equations",
      en: "Quadratic Equations",
    },
    hubHref: "/books/algebra/quadratic-equations/",
  },
  alg3: {
    progressId: "arithmetic-progression",
    bookLabel: { mr: "गणित भाग - १", semi: "Algebra", en: "Algebra Part - I" },
    chapterCode: "Ch. 3",
    chapterTitle: {
      mr: "अंकगणिती श्रेढी",
      semi: "Arithmetic Progression",
      en: "Arithmetic Progression",
    },
    hubHref: "/books/algebra/arithmetic-progression/",
  },
  alg4: {
    progressId: "financial-planning",
    bookLabel: { mr: "गणित भाग - १", semi: "Algebra", en: "Algebra Part - I" },
    chapterCode: "Ch. 4",
    chapterTitle: {
      mr: "अर्थनियोजन",
      semi: "Financial Planning",
      en: "Financial Planning",
    },
    hubHref: "/books/algebra/financial-planning/",
  },
  alg5: {
    progressId: "probability",
    bookLabel: { mr: "गणित भाग - १", semi: "Algebra", en: "Algebra Part - I" },
    chapterCode: "Ch. 5",
    chapterTitle: {
      mr: "संभाव्यता",
      semi: "Probability",
      en: "Probability",
    },
    hubHref: "/books/algebra/probability/",
  },
  alg6: {
    progressId: "statistics",
    bookLabel: { mr: "गणित भाग - १", semi: "Algebra", en: "Algebra Part - I" },
    chapterCode: "Ch. 6",
    chapterTitle: {
      mr: "सांख्यिकी",
      semi: "Statistics",
      en: "Statistics",
    },
    hubHref: "/books/algebra/statistics/",
  },
  sim: {
    progressId: "similarity",
    bookLabel: { mr: "गणित भाग - २", semi: "Geometry", en: "Geometry Part - II" },
    chapterCode: "Ch. 1",
    chapterTitle: { mr: "समरूपता", semi: "Similarity", en: "Similarity" },
    hubHref: "/books/geometry/similarity/",
  },
  pyth: {
    progressId: "pythagoras",
    bookLabel: { mr: "गणित भाग - २", semi: "Geometry", en: "Geometry Part - II" },
    chapterCode: "Ch. 2",
    chapterTitle: {
      mr: "पायथागोरसचे प्रमेय",
      semi: "Pythagoras Theorem",
      en: "Pythagoras Theorem",
    },
    hubHref: "/books/geometry/pythagoras/",
  },
  circle: {
    progressId: "circle",
    bookLabel: { mr: "गणित भाग - २", semi: "Geometry", en: "Geometry Part - II" },
    chapterCode: "Ch. 3",
    chapterTitle: { mr: "वर्तुळ", semi: "Circle", en: "Circle" },
    hubHref: "/books/geometry/circle/",
  },
  const: {
    progressId: "constructions",
    bookLabel: { mr: "गणित भाग - २", semi: "Geometry", en: "Geometry Part - II" },
    chapterCode: "Ch. 4",
    chapterTitle: {
      mr: "भौमितिक रचना",
      semi: "Geometric Constructions",
      en: "Geometric Constructions",
    },
    hubHref: "/books/geometry/constructions/",
  },
  coord: {
    progressId: "coordinate",
    bookLabel: { mr: "गणित भाग - २", semi: "Geometry", en: "Geometry Part - II" },
    chapterCode: "Ch. 5",
    chapterTitle: {
      mr: "निर्देशक भूमिती",
      semi: "Co-ordinate Geometry",
      en: "Co-ordinate Geometry",
    },
    hubHref: "/books/geometry/coordinate-geometry/",
  },
  trig: {
    progressId: "trigonometry",
    bookLabel: { mr: "गणित भाग - २", semi: "Geometry", en: "Geometry Part - II" },
    chapterCode: "Ch. 6",
    chapterTitle: {
      mr: "त्रिकोणमिती",
      semi: "Trigonometry",
      en: "Trigonometry",
    },
    hubHref: "/books/geometry/trigonometry/",
  },
  mens: {
    progressId: "mensuration",
    bookLabel: { mr: "गणित भाग - २", semi: "Geometry", en: "Geometry Part - II" },
    chapterCode: "Ch. 7",
    chapterTitle: {
      mr: "महत्त्वमापन",
      semi: "Mensuration",
      en: "Mensuration",
    },
    hubHref: "/books/geometry/mensuration/",
  },
};

function resolveModuleContext(moduleId?: LiveModuleId): ChapterMetaLookup | null {
  if (!moduleId) return null;
  const prefix = moduleId.split("-")[0];
  return PREFIX_CHAPTER_MAP[prefix] ?? null;
}

const ALGEBRA_CHAPTER_IDS: LiveChapterId[] = [
  "linear-equations",
  "quadratic-equations",
  "arithmetic-progression",
  "financial-planning",
  "probability",
  "statistics",
];

const GEOMETRY_CHAPTER_IDS: LiveChapterId[] = [
  "similarity",
  "pythagoras",
  "circle",
  "constructions",
  "coordinate",
  "trigonometry",
  "mensuration",
];

const emptySubscribe = () => () => {};

export default function HomePage() {
  const { t } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();
  const { stage, profile } = useDemoState();
  const {
    completedTotal,
    lastVisited,
    getChapterSummary,
    totalXP,
    streakCount,
    lastStudyDate,
    rank,
  } = useProgress();

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  let studiedToday = false;
  if (isClient && lastStudyDate) {
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    studiedToday = lastStudyDate === today;
  }

  const firstName = profile.name.trim().split(" ")[0] || "";
  const activeContext = resolveModuleContext(lastVisited?.moduleId);
  const activeChapterSum = activeContext
    ? getChapterSummary(activeContext.progressId)
    : null;

  const syllabusPercent = Math.round(
    (completedTotal / LIVE_MODULES_TOTAL) * 100
  );

  const algebraDone = ALGEBRA_CHAPTER_IDS.reduce(
    (acc, id) => acc + getChapterSummary(id).completedCount,
    0
  );
  const algebraTotal = ALGEBRA_CHAPTER_IDS.length * 4;

  const geometryDone = GEOMETRY_CHAPTER_IDS.reduce(
    (acc, id) => acc + getChapterSummary(id).completedCount,
    0
  );
  const geometryTotal = GEOMETRY_CHAPTER_IDS.length * 4;

  const smartChallengeHref = activeContext
    ? `${activeContext.hubHref}#challenge`
    : "/books/geometry/similarity/#challenge";

  const showContinueHero =
    (stage === "trial_new" ||
      stage === "trial_active" ||
      stage === "paid_pro") &&
    Boolean(lastVisited);
  const showStartPrompt =
    (stage === "trial_new" ||
      stage === "trial_active" ||
      stage === "paid_pro") &&
    !lastVisited;

  return (
    <AppShell title="Home">
      <div className="space-y-4 p-4">
        {/* Greeting + Duolingo-Style Live Stat Pills */}
        <div className="space-y-2.5">
          <div>
            <p className="text-[11px] font-semibold text-slate-500">
              {t({
                mr: "इयत्ता १० वी SSC • २०२७–२८",
                semi: "Class 10th SSC • 2027–28",
                en: "Class 10th SSC • 2027–28",
              })}
            </p>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
              {stage === "guest" || !firstName
                ? t({
                    mr: "Ganit3D मध्ये स्वागत! 👋",
                    semi: "Ganit3D मध्ये स्वागत! 👋",
                    en: "Welcome to Ganit3D! 👋",
                  })
                : t({
                    mr: `नमस्कार, ${firstName}! 👋`,
                    semi: `नमस्कार, ${firstName}! 👋`,
                    en: `Hello, ${firstName}! 👋`,
                  })}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold border ${
                studiedToday
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-orange-200 bg-orange-50 text-orange-800"
              }`}
            >
              <Flame
                className={`h-3.5 w-3.5 ${
                  studiedToday ? "text-emerald-600" : "text-orange-500"
                }`}
              />
              {streakCount > 0
                ? `${streakCount}d Streak`
                : t({ mr: "0d Streak", semi: "0d Streak", en: "0d Streak" })}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 tabular-nums">
              <Zap className="h-3.5 w-3.5 text-amber-600" />
              {totalXP} XP • Lv.{rank.level}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-800 tabular-nums">
              <Trophy className="h-3.5 w-3.5 text-blue-600" />
              {completedTotal}/{LIVE_MODULES_TOTAL}
            </span>
          </div>
        </div>

        {/* BLOCK 1: STAGE-AWARE HERO ACTION CARD */}
        {stage === "guest" && (
          <Card className="overflow-hidden border-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-700 text-white shadow-md">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-blue-100">
                    <Sparkles className="h-3 w-3 text-orange-300" />
                    {t({
                      mr: "७ दिवस मोफत ट्रायल",
                      semi: "7-Day Free Trial",
                      en: "7-Day Free Trial",
                    })}
                  </span>
                  <h2 className="text-lg font-extrabold leading-snug">
                    {t({
                      mr: "लॉगिन करा आणि 3D गणित मोफत सुरू करा!",
                      semi: "Google Login ने 7-Day Free Trial सुरू करा!",
                      en: "Sign in with Google to start your 7-Day Free Trial!",
                    })}
                  </h2>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-orange-300">
                  <Box className="h-6 w-6" />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link href="/login" className="flex-1 min-w-[180px]">
                  <Button size="default" variant="accent" className="w-full">
                    {t({
                      mr: "लॉगिन व ट्रायल सुरू करा",
                      semi: "Login & Start 7-Day Trial",
                      en: "Login & Start Trial",
                    })}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/learn/demo/?from=home">
                  <Button
                    size="default"
                    variant="outline"
                    className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                  >
                    {t({
                      mr: "मोफत 3D झलक",
                      semi: "Free 3D Demo",
                      en: "Free 3D Demo",
                    })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {showStartPrompt && (
          <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 text-white shadow-md">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                    {stage === "paid_pro" ? (
                      <Crown className="h-3 w-3" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {stage === "paid_pro"
                      ? t({
                          mr: "Ganit3D Pro सुरू आहे",
                          semi: "Ganit3D Pro Active",
                          en: "Ganit3D Pro Active",
                        })
                      : t({
                          mr: "7-Day Free Trial सुरू आहे",
                          semi: "7-Day Free Trial Active",
                          en: "7-Day Free Trial Active",
                        })}
                  </span>
                  <h2 className="text-lg font-extrabold leading-snug">
                    {t({
                      mr: "तुमचा पहिला 3D अध्याय निवडा व सुरू करा!",
                      semi: "तुमचा पहिला 3D Chapter निवडून अभ्यास सुरू करा!",
                      en: "Pick Your First Interactive 3D Chapter!",
                    })}
                  </h2>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-orange-300">
                  <Box className="h-6 w-6" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link href="/books/algebra/linear-equations/">
                  <Button size="default" variant="accent" className="w-full text-xs">
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {t({
                      mr: "बीजगणित पाठ १",
                      semi: "Algebra Ch. 1",
                      en: "Algebra Ch. 1",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/similarity/">
                  <Button
                    size="default"
                    variant="outline"
                    className="w-full border-white/30 bg-white/10 text-xs text-white hover:bg-white/20"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {t({
                      mr: "भूमिती पाठ १",
                      semi: "Geometry Ch. 1",
                      en: "Geometry Ch. 1",
                    })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {showContinueHero && lastVisited && (
          <Card
            className={`overflow-hidden border-0 text-white shadow-md ${
              stage === "paid_pro"
                ? "bg-gradient-to-br from-emerald-800 via-teal-800 to-blue-900"
                : "bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700"
            }`}
          >
            <CardContent className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5 min-w-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-blue-100">
                    {stage === "paid_pro" && (
                      <Crown className="h-3 w-3 text-emerald-300" />
                    )}
                    {t({
                      mr: "पुढे अभ्यास करा",
                      semi: "Continue Studying",
                      en: "Continue Studying",
                    })}
                  </span>
                  <h2 className="text-lg font-extrabold leading-snug line-clamp-2">
                    {t(lastVisited.title)}
                  </h2>
                  <p className="text-xs text-blue-100/90 truncate">
                    {activeContext
                      ? `${t(activeContext.bookLabel)} • ${activeContext.chapterCode} (${t(activeContext.chapterTitle)})`
                      : t({
                          mr: "तुमचा शेवटचा उघडलेला ३D धडा",
                          semi: "Your last studied 3D module",
                          en: "Your last studied 3D module",
                        })}
                  </p>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-orange-300">
                  <Box className="h-6 w-6" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-[11px] text-blue-100 tabular-nums">
                    <span>
                      {activeChapterSum
                        ? `${activeChapterSum.completedCount}/${activeChapterSum.totalModules} ${t({ mr: "मॉड्यूल्स", semi: "Modules", en: "Modules" })}`
                        : `${completedTotal}/${LIVE_MODULES_TOTAL}`}
                    </span>
                    <span>
                      {activeChapterSum
                        ? `${activeChapterSum.percent}%`
                        : `${syllabusPercent}%`}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/20">
                    <div
                      className={`h-full rounded-full transition-all ${
                        stage === "paid_pro" ? "bg-emerald-300" : "bg-orange-400"
                      }`}
                      style={{
                        width: `${Math.max(
                          10,
                          activeChapterSum ? activeChapterSum.percent : syllabusPercent
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                <Link href={lastVisited.href} className="shrink-0">
                  <Button size="sm" variant="accent" className="rounded-xl px-4">
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {t({ mr: "पुढे वाचा", semi: "Resume", en: "Resume" })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Trial Countdown Strip (Only in Trial Active) */}
        {stage === "trial_active" && (
          <Card className="border-amber-200 bg-amber-50/80">
            <CardContent className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="text-xs min-w-0">
                <p className="font-extrabold text-amber-950">
                  {t({
                    mr: "मोफत ट्रायल सक्रिय (७ दिवस)",
                    semi: "7-Day Free Trial Active",
                    en: "7-Day Free Trial Active",
                  })}
                </p>
                <p className="truncate text-[11px] text-amber-800">
                  {t({
                    mr: "अँबेसेडर कोडने ₹९०० ऐवजी फक्त ₹८००/वर्ष!",
                    semi: "Ambassador code ने ₹900 ऐवजी फक्त ₹800/वर्ष!",
                    en: "Unlock full year at ₹900 (₹800 with Ambassador coupon).",
                  })}
                </p>
              </div>
              <Link href="/upgrade" className="shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-amber-300 bg-white text-amber-900"
                >
                  Upgrade
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* STAGE 2: TRIAL EXPIRED */}
        {stage === "trial_expired" && (
          <>
            <Card className="overflow-hidden border-2 border-orange-300 bg-gradient-to-br from-orange-50 via-white to-amber-50 shadow-sm">
              <CardContent className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <Badge
                    variant="warning"
                    className="bg-orange-500 text-white border-0"
                  >
                    7-Day Trial Ended
                  </Badge>
                  <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
                    {t({
                      mr: "पुढील सर्व १३ प्रकरणे अनलॉक करा — ₹९००/वर्ष",
                      semi: "पुढील सर्व 13 Chapters अनलॉक करा — ₹900/वर्ष",
                      en: "Unlock All 13 Chapters — ₹900 for Full Year!",
                    })}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t({
                      mr: "बोर्ड परीक्षेपर्यंत गणित भाग १ व २ चे सर्व 3D मॉडल्स, ऑडिओ आणि ऑफलाइन डाउनलोड्स मिळवा.",
                      semi: "Board Exam पर्यंत Algebra + Geometry चे सर्व 3D धडे, ऑडिओ आणि Offline सेव्ह अनलॉक होईल.",
                      en: "Get full Algebra & Geometry 3D lessons, audio explanations & offline access till Board Exams.",
                    })}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-orange-200 bg-white px-3 py-2 text-xs text-slate-700">
                  <Tag className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                  <span>
                    {t({
                      mr: "अँबेसेडर कूपन कोड वापरल्यास ₹१०० सूट — फक्त ₹८०० भरा!",
                      semi: "Ambassador Coupon Code असल्यास ₹100 डिस्काउंट (फक्त ₹800)!",
                      en: "Have an Ambassador Coupon? Get ₹100 Off — Pay only ₹800!",
                    })}
                  </span>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Link href="/upgrade" className="flex-1">
                    <Button size="lg" variant="accent" className="w-full">
                      <Crown className="h-4 w-4" />
                      {t({
                        mr: "आता अनलॉक करा (₹८०० / ₹९००)",
                        semi: "Unlock Full Course Now (₹900)",
                        en: "Unlock Full Course Now (₹900)",
                      })}
                    </Button>
                  </Link>
                  <Link href="/learn/demo/?from=home">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto"
                    >
                      {t({
                        mr: "मोफत सॅम्पल पहा",
                        semi: "Free Sample",
                        en: "Free Sample",
                      })}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[11px] font-semibold text-slate-600">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>
                {t({
                  mr: "१ वेळ पेमेंट • कोणतेही मासिक शुल्क नाही • सुरक्षित UPI",
                  semi: "1-Time Annual Payment • कोणतेही लपवलेले शुल्क नाही • Safe UPI",
                  en: "1-Time Annual Payment • No Auto-Renewal • Safe Razorpay/Cashfree UPI",
                })}
              </span>
            </div>
          </>
        )}

        {/* BLOCK 2: INSTALL APP STRIP (Browser Only) */}
        {!isStandalone && (
          <Card className="border-blue-200/80 bg-blue-50/70">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-blue-950">
                  {t({
                    mr: "फोनवर ॲप इन्स्टॉल करा",
                    semi: "फोनवर App Install करा",
                    en: "Install App on Your Phone",
                  })}
                </p>
                <p className="truncate text-[11px] text-blue-800">
                  {t({
                    mr: "होम स्क्रीनवर जोडा आणि इंटरनेटशिवायही वेगाने अभ्यास करा.",
                    semi: "होम स्क्रीनवर जोडा आणि इंटरनेटशिवायही अभ्यास करा.",
                    en: "Save to home screen and study smoothly even offline.",
                  })}
                </p>
              </div>
              <Button
                size="sm"
                variant="default"
                onClick={() => void promptInstall()}
                className="shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                Install
              </Button>
            </CardContent>
          </Card>
        )}

        {/* BLOCK 3: DUOLINGO DAILY MISSION / STREAK GUARD */}
        <Card
          className={`border ${
            studiedToday
              ? "border-emerald-200/90 bg-gradient-to-r from-emerald-50 via-white to-teal-50/70"
              : "border-amber-200/90 bg-gradient-to-r from-amber-50 via-white to-orange-50/80"
          } shadow-xs`}
        >
          <CardContent className="flex items-center justify-between gap-3 p-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  studiedToday
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-orange-100 text-orange-600"
                }`}
              >
                {studiedToday ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <Flame className="h-5 w-5" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-slate-900 truncate">
                  {studiedToday
                    ? t({
                        mr: "आजचे लक्ष्य पूर्ण! Streak सुरक्षित 🎉",
                        semi: "आजचे Daily Goal पूर्ण! Streak सुरक्षित 🎉",
                        en: "Today's Goal Complete! Streak Safe 🎉",
                      })
                    : t({
                        mr: "आजची Streak वाचवा — ५ मिनिटे चॅलेंज खेळा!",
                        semi: "आजची Streak वाचवा — 60s Challenge खेळा!",
                        en: "Save Today's Streak — Play a 60s Challenge!",
                      })}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {activeContext
                    ? `${t({ mr: "लक्ष्य:", semi: "Up Next:", en: "Suggested:" })} ${t(activeContext.chapterTitle)}`
                    : t({
                        mr: "६० सेकंदांचे चॅलेंज खेळून +XP व बॅज मिळवा",
                        semi: "60s गेम खेळून +XP आणि Badges मिळवा",
                        en: "Earn +XP and unlock chapter badges in 60s",
                      })}
                </p>
              </div>
            </div>

            <Link href={smartChallengeHref} className="shrink-0">
              <Button
                size="sm"
                variant={studiedToday ? "outline" : "default"}
                className="h-9 px-3 text-xs font-bold"
              >
                <Gamepad2 className="h-3.5 w-3.5" />
                {t({ mr: "खेळा", semi: "Play", en: "Play" })}
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* BLOCK 4: YOUR TEXTBOOKS (Live Book-Level Progress Grid — Replaces 13 Cluttered Cards) */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "तुमची पुस्तके (Textbooks)",
                semi: "SSC Maths Books",
                en: "Your SSC Maths Books",
              })}
            </h2>
            <Link
              href="/books"
              className="inline-flex items-center gap-0.5 text-xs font-bold text-blue-700 hover:underline"
            >
              {t({ mr: "सर्व १३ प्रकरणे पहा", semi: "All 13 Chapters", en: "View all" })}
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {SSC_BOOKS.map((book) => {
              const isAlgebra = book.id === "algebra";
              const done = isAlgebra ? algebraDone : geometryDone;
              const total = isAlgebra ? algebraTotal : geometryTotal;
              const pct = Math.round((done / total) * 100);

              return (
                <Link key={book.id} href={`/books/${book.id}`} className="group">
                  <Card className="h-full overflow-hidden border-slate-200/90 transition-all group-hover:-translate-y-0.5 group-hover:shadow-md">
                    <div
                      className={`h-2 w-full bg-gradient-to-r ${book.gradient}`}
                    />
                    <CardContent className="p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold ${book.badgeBg}`}
                        >
                          {t(book.partLabel)}
                        </span>
                        {stage === "trial_expired" && (
                          <Lock className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                        )}
                        {stage === "paid_pro" && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        )}
                      </div>

                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900 leading-tight">
                          {t(book.title)}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                          {book.chapters.length}{" "}
                          {t({ mr: "प्रकरणे", semi: "Ch.", en: "Chapters" })} •{" "}
                          {done}/{total}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-all ${
                              isAlgebra ? "bg-indigo-600" : "bg-emerald-600"
                            }`}
                            style={{ width: `${Math.max(done > 0 ? 8 : 0, pct)}%` }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        {/* BLOCK 5: 3-STEP GUIDE (New) OR QUICK BOARD PRACTICE */}
        {stage === "guest" || stage === "trial_new" ? (
          <Card className="border-slate-200/80 bg-white">
            <CardContent className="p-4 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {t({
                  mr: "अभ्यास कसा करायचा? (३ सोप्या पायऱ्या)",
                  semi: "हे App कसे वापरावे? (3 Easy Steps)",
                  en: "How It Works (3 Simple Steps)",
                })}
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  {
                    num: "1",
                    label: t({
                      mr: "3D फिरवून पहा",
                      semi: "3D Rotate करा",
                      en: "Explore 3D",
                    }),
                  },
                  {
                    num: "2",
                    label: t({
                      mr: "ऑडिओ ऐका",
                      semi: "Audio ऐका",
                      en: "Hear Audio",
                    }),
                  },
                  {
                    num: "3",
                    label: t({
                      mr: "Quiz सोडवा",
                      semi: "Quiz सोडवा",
                      en: "Solve Quiz",
                    }),
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="rounded-xl bg-slate-50 p-2.5 border border-slate-100"
                  >
                    <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-blue-700 text-[11px] font-bold text-white">
                      {item.num}
                    </span>
                    <p className="mt-1.5 text-[11px] font-bold text-slate-800">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-slate-200/80 bg-white">
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Compass className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-slate-900">
                    {t({
                      mr: "बोर्ड पॅटर्न सराव (Practice)",
                      semi: "Board-Pattern Quiz & Formulas",
                      en: "Board-Pattern Quiz & Formulas",
                    })}
                  </h3>
                  <p className="truncate text-xs text-slate-500">
                    {t({
                      mr: "भाग १ आणि भाग २ चे प्रश्न सोडवा.",
                      semi: "Algebra व Geometry साठी झटपट सराव.",
                      en: "Quick revision for Part I & Part II.",
                    })}
                  </p>
                </div>
              </div>
              <Link href="/practice" className="shrink-0">
                <Button size="sm" variant="secondary">
                  <BookOpen className="h-3.5 w-3.5" />
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
