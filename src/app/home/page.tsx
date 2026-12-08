"use client";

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
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { SSC_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { LIVE_MODULES_TOTAL, useProgress } from "@/lib/progress-store";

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
    rank,
    chapterGameStats,
  } = useProgress();
  const alg1Sum = getChapterSummary("linear-equations");
  const alg2Sum = getChapterSummary("quadratic-equations");
  const alg3Sum = getChapterSummary("arithmetic-progression");
  const alg4Sum = getChapterSummary("financial-planning");
  const alg5Sum = getChapterSummary("probability");
  const alg6Sum = getChapterSummary("statistics");
  const ch1Sum = getChapterSummary("similarity");
  const ch2Sum = getChapterSummary("pythagoras");
  const ch3Sum = getChapterSummary("circle");
  const ch4Sum = getChapterSummary("constructions");
  const ch5Sum = getChapterSummary("coordinate");
  const ch6Sum = getChapterSummary("trigonometry");
  const ch7Sum = getChapterSummary("mensuration");
  const alg1Best = chapterGameStats["linear-equations"]?.bestScore ?? 0;
  const alg2Best = chapterGameStats["quadratic-equations"]?.bestScore ?? 0;
  const alg3Best = chapterGameStats["arithmetic-progression"]?.bestScore ?? 0;
  const alg4Best = chapterGameStats["financial-planning"]?.bestScore ?? 0;
  const alg5Best = chapterGameStats.probability?.bestScore ?? 0;
  const alg6Best = chapterGameStats.statistics?.bestScore ?? 0;
  const ch1Best = chapterGameStats.similarity?.bestScore ?? 0;
  const ch2Best = chapterGameStats.pythagoras?.bestScore ?? 0;
  const ch3Best = chapterGameStats.circle?.bestScore ?? 0;
  const ch4Best = chapterGameStats.constructions?.bestScore ?? 0;
  const ch5Best = chapterGameStats.coordinate?.bestScore ?? 0;
  const ch6Best = chapterGameStats.trigonometry?.bestScore ?? 0;
  const ch7Best = chapterGameStats.mensuration?.bestScore ?? 0;

  const firstName = profile.name.trim().split(" ")[0] || "";

  return (
    <AppShell title="Home">
      <div className="space-y-5 p-4">
        {/* Clean Greeting Header (No duplicate status pill) */}
        <div>
          <p className="text-xs font-semibold text-slate-500">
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

        {/* STAGE 0: GUEST (Login Required Before Trial) */}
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

        {/* STAGE 1A: BRAND NEW STUDENT (Trial Active Day 1 — NO Resume Button!) */}
        {stage === "trial_new" && (
          <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 text-white shadow-md">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                    <CheckCircle2 className="h-3 w-3" />
                    {t({
                      mr: "7-Day Free Trial सुरू आहे (७ दिवस बाकी)",
                      semi: "7-Day Trial Active (7 Days Left)",
                      en: "7-Day Trial Active (7 Days Left)",
                    })}
                  </span>
                  <h2 className="text-lg font-extrabold leading-snug">
                    {t({
                      mr: "तुमचा पहिला 3D धडा सुरू करा!",
                      semi: "तुमचा पहिला 3D Lesson सुरू करा!",
                      en: "Start Your First Interactive 3D Lesson!",
                    })}
                  </h2>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-orange-300">
                  <Box className="h-6 w-6" />
                </div>
              </div>

              <Link href="/learn/demo/?from=home" className="block">
                <Button size="lg" variant="accent" className="w-full">
                  <Play className="h-4 w-4 fill-current" />
                  {t({
                    mr: "पहिला 3D धडा सुरू करा (शंकू)",
                    semi: "Start First 3D Lesson (Cone)",
                    en: "Start First 3D Lesson",
                  })}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* STAGE 1B: TRIAL ACTIVE (Already Studying — Shows Resume Card!) */}
        {stage === "trial_active" && (
          <>
            <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 text-white shadow-md">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-100">
                      {t({
                        mr: "पुढे अभ्यास करा",
                        semi: "Continue Studying",
                        en: "Continue Studying",
                      })}
                    </span>
                    <h2 className="text-lg font-extrabold leading-snug">
                      {t({
                        mr: "शंकू (Cone) — क्षेत्रफळ व घनफळ",
                        semi: "Mensuration: शंकू (Cone) 3D",
                        en: "Mensuration: 3D Cone Explorer",
                      })}
                    </h2>
                    <p className="text-xs text-blue-100/90">
                      {t({
                        mr: "गणित भाग - २ (भूमिती) • प्रकरण ७",
                        semi: "Maths Part - II (Geometry) • Ch. 7",
                        en: "Maths Part - II (Geometry) • Chapter 7",
                      })}
                    </p>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-orange-300">
                    <Box className="h-6 w-6" />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-[11px] text-blue-100">
                      <span>Progress</span>
                      <span>25%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                      <div className="h-full w-1/4 rounded-full bg-orange-400" />
                    </div>
                  </div>

                  <Link href="/learn/demo/?from=home" className="shrink-0">
                    <Button size="sm" variant="accent" className="rounded-xl px-4">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      {t({ mr: "पुढे वाचा", semi: "Resume", en: "Resume" })}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Trial Countdown Strip */}
            <Card className="border-amber-200 bg-amber-50/80">
              <CardContent className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="text-xs">
                  <p className="font-extrabold text-amber-950">
                    {t({
                      mr: "ट्रायलचे ७ दिवस बाकी आहेत",
                      semi: "Free Trial चे 7 दिवस बाकी आहेत",
                      en: "7 Days Left in Free Trial",
                    })}
                  </p>
                  <p className="text-[11px] text-amber-800">
                    {t({
                      mr: "अँबेसेडर कोडने ₹९०० वर ₹१०० सूट मिळवा (फक्त ₹८००!).",
                      semi: "Ambassador code वर ₹900 मधून ₹100 सूट (फक्त ₹800).",
                      en: "Unlock full year at ₹900 (₹800 with Ambassador coupon).",
                    })}
                  </p>
                </div>
                <Link href="/upgrade" className="shrink-0">
                  <Button size="sm" variant="outline" className="border-amber-300 bg-white text-amber-900">
                    Upgrade
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </>
        )}

        {/* STAGE 2: TRIAL EXPIRED (Payment Needed) */}
        {stage === "trial_expired" && (
          <>
            <Card className="overflow-hidden border-2 border-orange-300 bg-gradient-to-br from-orange-50 via-white to-amber-50 shadow-sm">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <Badge variant="warning" className="bg-orange-500 text-white border-0">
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
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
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

        {/* STAGE 3: PAID PRO ACTIVE (Clean Unlocked Learning Dashboard!) */}
        {stage === "paid_pro" && (
          <Card className="overflow-hidden border-0 bg-gradient-to-br from-emerald-800 via-teal-800 to-blue-900 text-white shadow-md">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                    <Crown className="h-3 w-3" />
                    Ganit3D Pro Active • Valid till March 2028
                  </span>
                  <h2 className="text-lg font-extrabold leading-snug">
                    {lastVisited
                      ? t(lastVisited.title)
                      : t({
                          mr: "पुढे अभ्यास करा: महत्त्वमापन (Ch. 7)",
                          semi: "Continue Studying: Mensuration 3D",
                          en: "Continue Studying: Mensuration 3D",
                        })}
                  </h2>
                  <p className="text-xs text-emerald-100/90">
                    {t({
                      mr: `लाइव्ह मॉड्यूल्स पूर्ण: ${LIVE_MODULES_TOTAL} पैकी ${completedTotal} (${Math.round((completedTotal / LIVE_MODULES_TOTAL) * 100)}%)`,
                      semi: `Live Progress: ${completedTotal} of ${LIVE_MODULES_TOTAL} Modules Completed`,
                      en: `Live Progress: ${completedTotal} of ${LIVE_MODULES_TOTAL} Modules Completed`,
                    })}
                  </p>
                </div>
                <Link
                  href={lastVisited?.href ?? "/books/geometry/similarity/"}
                  className="shrink-0"
                >
                  <Button size="sm" variant="accent" className="rounded-xl px-4">
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Resume
                  </Button>
                </Link>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-emerald-300 transition-all"
                  style={{ width: `${Math.max(8, Math.round((completedTotal / LIVE_MODULES_TOTAL) * 100))}%` }}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* INSTALL APP CARD: Only shown when running in Browser (User-benefit copy) */}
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

        {/* GAMIFICATION XP / STREAK STRIP */}
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-amber-200/80 bg-gradient-to-r from-amber-50 via-white to-orange-50 px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Trophy className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-extrabold text-slate-900 truncate">
                  Lv.{rank.level} • {t(rank.title)}
                </span>
                <span className="rounded-full bg-amber-100 px-1.5 py-0 text-[10px] font-extrabold text-amber-800 tabular-nums shrink-0">
                  {totalXP} XP
                </span>
              </div>
              <p className="text-[10px] text-slate-500 flex items-center gap-1 truncate">
                <Flame className="h-3 w-3 text-orange-500 shrink-0" />
                {streakCount > 0
                  ? `${streakCount}-Day Streak • Ready for Chapter Challenge Arena`
                  : t({
                      mr: "६० सेकंदांचे चॅलेंज गेम खेळा आणि XP मिळवा!",
                      semi: "Play Chapter Games to unlock Badges & Streak!",
                      en: "Play Chapter Speed Sprints to earn Badges!",
                    })}
              </p>
            </div>
          </div>
          <Link href="/books/geometry/coordinate-geometry/#challenge" className="shrink-0">
            <Button size="sm" variant="outline" className="h-8 text-[11px] px-2.5">
              <Gamepad2 className="h-3.5 w-3.5 text-indigo-700" />
              Play
            </Button>
          </Link>
        </div>

        {/* PART I: ALGEBRA CHAPTER 1 HIGHLIGHT CARD (NEW) */}
        <Link href="/books/algebra/linear-equations/" className="block">
          <Card className="border-2 border-indigo-500/40 bg-gradient-to-br from-indigo-50 via-white to-blue-50/70 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-800 font-extrabold text-xs">
                  A•01
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "बीजगणित १: दोन चलांतील रेषीय समीकरणे (नवीन!)",
                        semi: "Algebra Ch. 1: Linear Equations (NEW!)",
                        en: "Algebra Ch. 1: Linear Equations (NEW!)",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {alg1Best > 0
                        ? `Best: ${alg1Best} pts`
                        : alg1Sum.completedCount > 0
                          ? `${alg1Sum.completedCount}/4 Done (${alg1Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "निरसन (1.1), आलेख (1.2), क्रेमर (1.3), उपयोजन व संकीर्ण १",
                      semi: "3D Balance, Graphs, Cramer (1.1–1.5) & Problem Set 1",
                      en: "4 Modules (Sets 1.1–1.5 & PS 1) + 60s Challenge Arena",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Algebra Chapter 1 Linear Equations">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        {/* ALGEBRA CHAPTER 2 HIGHLIGHT CARD */}
        <Link href="/books/algebra/quadratic-equations/" className="block">
          <Card className="border-2 border-indigo-600/45 bg-gradient-to-br from-indigo-50 via-white to-blue-50/80 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white font-extrabold text-sm">
                  A•02
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "बीजगणित २: वर्गसमीकरणे (नवीन!)",
                        semi: "Algebra Ch. 2: Quadratic Equations (NEW!)",
                        en: "Algebra Ch. 2: Quadratic Equations (NEW!)",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {alg2Best > 0
                        ? `Best: ${alg2Best} pts`
                        : alg2Sum.completedCount > 0
                          ? `${alg2Sum.completedCount}/4 Done (${alg2Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "सामान्यरूप (2.1), अवयव-पूर्ण वर्ग (2.2–2.3), सूत्र Δ (2.4–2.5), संकीर्ण २",
                      semi: "3D Parabola, Square Tiles, Formula Δ (2.1–2.6) & Problem Set 2",
                      en: "4 Modules (Sets 2.1–2.6 & PS 2) + 60s Challenge Arena",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Algebra Chapter 2 Quadratic Equations">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        {/* ALGEBRA CHAPTER 3 HIGHLIGHT CARD */}
        <Link href="/books/algebra/arithmetic-progression/" className="block">
          <Card className="border-2 border-sky-600/45 bg-gradient-to-br from-sky-50 via-white to-cyan-50/80 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-700 text-white font-extrabold text-sm">
                  A•03
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "बीजगणित ३: अंकगणिती श्रेढी (नवीन!)",
                        semi: "Algebra Ch. 3: Arithmetic Progression (NEW!)",
                        en: "Algebra Ch. 3: Arithmetic Progression (NEW!)",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {alg3Best > 0
                        ? `Best: ${alg3Best} pts`
                        : alg3Sum.completedCount > 0
                          ? `${alg3Sum.completedCount}/4 Done (${alg3Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "क्रमिका व d (3.1), n वे पद tn (3.2), गाऊस Sn (3.3), उपयोजन व संकीर्ण ३",
                      semi: "3D Staircase d, tn Bricks, Gauss Lock Sn (3.1–3.4) & PS 3",
                      en: "4 Modules (Sets 3.1–3.4 & PS 3) + 60s Challenge Arena",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Algebra Chapter 3 Arithmetic Progression">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        {/* ALGEBRA CHAPTER 4 CARD */}
        <Link href="/books/algebra/financial-planning/" className="block">
          <Card className="border-2 border-cyan-600/45 bg-gradient-to-br from-cyan-50 via-white to-teal-50/80 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-700 text-white font-extrabold text-sm">
                  A•04
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "बीजगणित ४: अर्थनियोजन",
                        semi: "Algebra Ch. 4: Financial Planning",
                        en: "Algebra Ch. 4: Financial Planning",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {alg4Best > 0
                        ? `Best: ${alg4Best} pts`
                        : alg4Sum.completedCount > 0
                          ? `${alg4Sum.completedCount}/4 Done (${alg4Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "GST (4.1), साखळी ITC (4.2, 4A), शेअर्स (4.3), दलाली MF व 4B (4.4)",
                      semi: "3D GST (4.1), ITC (4.2, 4A), Shares (4.3), Brokerage, MF & SIP (4.4, 4B)",
                      en: "4 Modules (Sets 4.1–4.4, PS 4A & 4B) + 60s Challenge Arena",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Algebra Chapter 4 Financial Planning">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        {/* ALGEBRA CHAPTER 5 HIGHLIGHT CARD */}
        <Link href="/books/algebra/probability/" className="block">
          <Card className="border-2 border-violet-600/45 bg-gradient-to-br from-violet-50 via-white to-purple-50/80 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-700 text-white font-extrabold text-sm">
                  A•05
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "बीजगणित ५: संभाव्यता (Probability)",
                        semi: "Algebra Ch. 5: Probability",
                        en: "Algebra Ch. 5: Probability",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {alg5Best > 0
                        ? `Best: ${alg5Best} pts`
                        : alg5Sum.completedCount > 0
                          ? `${alg5Sum.completedCount}/4 Done (${alg5Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "प्रयोग (5.1), नमुना अवकाश (5.2), घटना (5.3), P(A) व संकीर्ण ५ (5.4)",
                      semi: "3D Experiments (5.1), Sample Space (5.2), Events (5.3), P(A) & PS 5 (5.4)",
                      en: "4 Modules (Sets 5.1–5.4, Problem Set 5 Q1–Q17★) + 60s Challenge Arena",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Algebra Chapter 5 Probability">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        {/* ALGEBRA CHAPTER 6 HIGHLIGHT CARD */}
        <Link href="/books/algebra/statistics/" className="block">
          <Card className="border-2 border-teal-600/45 bg-gradient-to-br from-teal-50 via-white to-emerald-50/80 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white font-extrabold text-sm">
                  A•06
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "बीजगणित ६: सांख्यिकी (नवीन!)",
                        semi: "Algebra Ch. 6: Statistics (NEW!)",
                        en: "Algebra Ch. 6: Statistics (NEW!)",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {alg6Best > 0
                        ? `Best: ${alg6Best} pts`
                        : alg6Sum.completedCount > 0
                          ? `${alg6Sum.completedCount}/4 Done (${alg6Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "मध्य (6.1), मध्यक-बहुलक (6.2–6.3), आयतालेख-बहुभुज (6.4–6.5), वृत्तालेख (6.6)",
                      semi: "3D Seesaw Mean (6.1), Median & Mode, Histogram, Polygon & 3D Pie Diagram",
                      en: "Grouped Mean (6.1), Median & Mode (6.2–6.3), Graphs & Pie Charts + 60s Game",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0 bg-teal-700 hover:bg-teal-800" aria-label="Open Algebra Chapter 6 Statistics">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        {/* LIVE CHAPTER 1–7 HIGHLIGHT CARDS (Ordered Ch. 1 → Ch. 7) */}
        <Link href="/books/geometry/similarity/" className="block">
          <Card className="border-2 border-emerald-500/35 bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 font-extrabold text-sm">
                  01
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "प्रकरण १: समरूपता",
                        semi: "Ch. 1: Similarity",
                        en: "Ch. 1: Similarity",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {ch1Best > 0
                        ? `Best: ${ch1Best} pts`
                        : ch1Sum.completedCount > 0
                          ? `${ch1Sum.completedCount}/4 Done (${ch1Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "३D मॉडेल्स, मराठी ऑडिओ, सरावसंच 1.1 ते संकीर्ण 1 पूर्ण",
                      semi: "3D Labs, Marathi Audio, Sets 1.1–1.4 & Problem Set 1",
                      en: "3D Labs, Audio Guides, Sets 1.1–1.4 & Problem Set 1",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Chapter 1 Similarity">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/books/geometry/pythagoras/" className="block">
          <Card className="border-2 border-teal-500/35 bg-gradient-to-br from-teal-50 via-white to-cyan-50/70 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800 font-extrabold text-sm">
                  02
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "प्रकरण २: पायथागोरसचे प्रमेय",
                        semi: "Ch. 2: Pythagoras Theorem",
                        en: "Ch. 2: Pythagoras Theorem",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {ch2Best > 0
                        ? `Best: ${ch2Best} pts`
                        : ch2Sum.completedCount > 0
                          ? `${ch2Sum.completedCount}/4 Done (${ch2Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "३D त्रिकुटे, भूमितीमध्य, अपोलोनियस व संपूर्ण संकीर्ण २",
                      semi: "3D Labs, Geometric Mean, Apollonius & Complete PS 2",
                      en: "3D Squares, Proofs, Apollonius & Complete Problem Set 2",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Chapter 2 Pythagoras">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/books/geometry/circle/" className="block">
          <Card className="border-2 border-sky-500/35 bg-gradient-to-br from-sky-50 via-white to-blue-50/70 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800 font-extrabold text-sm">
                  03
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "प्रकरण ३: वर्तुळ",
                        semi: "Ch. 3: Circle",
                        en: "Ch. 3: Circle",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {ch3Best > 0
                        ? `Best: ${ch3Best} pts`
                        : ch3Sum.completedCount > 0
                          ? `${ch3Sum.completedCount}/4 Done (${ch3Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "स्पर्शिका, चक्रीय चौकोन, जीवा व संपूर्ण संकीर्ण ३ (3.1–3.5)",
                      semi: "3D Tangents, Cyclic Quad, Chords & Complete PS 3",
                      en: "Tangents, Cyclic Quad, Chords & Complete Problem Set 3",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Chapter 3 Circle">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/books/geometry/constructions/" className="block">
          <Card className="border-2 border-amber-500/35 bg-gradient-to-br from-amber-50 via-white to-orange-50/70 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 font-extrabold text-sm">
                  04
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "प्रकरण ४: भौमितिक रचना",
                        semi: "Ch. 4: Constructions",
                        en: "Ch. 4: Constructions",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {ch4Best > 0
                        ? `Best: ${ch4Best} pts`
                        : ch4Sum.completedCount > 0
                          ? `${ch4Sum.completedCount}/4 Done (${ch4Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "4.1, 4.2, संकीर्ण 4 (Q1–Q8) — सर्व ४ मॉड्यूल्स + गेम पूर्ण!",
                      semi: "Complete Ch. 4: Sets 4.1, 4.2 & PS 4 (Q1–Q8) + Game",
                      en: "Complete Ch. 4: 4 Modules (Sets 4.1–4.2 & PS 4) + Arena",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Chapter 4 Constructions">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/books/geometry/coordinate-geometry/" className="block">
          <Card className="border-2 border-indigo-500/35 bg-gradient-to-br from-indigo-50 via-white to-violet-50/70 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-800 font-extrabold text-sm">
                  05
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "प्रकरण ५: निर्देशक भूमिती",
                        semi: "Ch. 5: Co-ordinate Geometry",
                        en: "Ch. 5: Co-ordinate Geometry",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {ch5Best > 0
                        ? `Best: ${ch5Best} pts`
                        : ch5Sum.completedCount > 0
                          ? `${ch5Sum.completedCount}/4 Done (${ch5Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "४ मॉड्यूल्स (5.1, 5.2, 5.3 व संकीर्ण ५★) + 60s गेम",
                      semi: "4 Modules (5.1–5.3 & PS 5★) + 3D XY Plane + Game",
                      en: "All 4 Modules (5.1–5.3, PS 5 Q1–22★) & 60s Game",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Chapter 5 Co-ordinate Geometry">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/books/geometry/trigonometry/" className="block">
          <Card className="border-2 border-purple-500/35 bg-gradient-to-br from-purple-50 via-white to-indigo-50/70 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-800 font-extrabold text-sm">
                  06
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "प्रकरण ६: त्रिकोणमिती",
                        semi: "Ch. 6: Trigonometry",
                        en: "Ch. 6: Trigonometry",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {ch6Best > 0
                        ? `Best: ${ch6Best} pts`
                        : ch6Sum.completedCount > 0
                          ? `${ch6Sum.completedCount}/4 Done (${ch6Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "३D मॉडेल्स, मराठी ऑडिओ, सरावसंच 6.1 व 6.2",
                      semi: "Interactive 3D, Audio Guides, Sets 6.1 & 6.2",
                      en: "Interactive 3D, Audio Guides & Complete Exercises",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Chapter 6 Trigonometry">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/books/geometry/mensuration/" className="block">
          <Card className="border-2 border-orange-500/35 bg-gradient-to-br from-orange-50 via-white to-amber-50/70 shadow-xs hover:shadow-md transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-800 font-extrabold text-sm">
                  07
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {t({
                        mr: "प्रकरण ७: महत्त्वमापन",
                        semi: "Ch. 7: Mensuration",
                        en: "Ch. 7: Mensuration",
                      })}
                    </span>
                    <Badge variant="success" className="px-1.5 py-0 text-[9px] shrink-0">
                      {ch7Best > 0
                        ? `Best: ${ch7Best} pts`
                        : ch7Sum.completedCount > 0
                          ? `${ch7Sum.completedCount}/4 Done (${ch7Sum.percent}%)`
                          : "4 Modules + Game"}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-600">
                    {t({
                      mr: "३D शंकूछेद, पाकळी, वर्तुळखंड व संकीर्ण ७ पूर्ण",
                      semi: "3D Solids, Frustum, Sector, Segment & Sets 7.1–7.4",
                      en: "3D Solids, Frustum, Sector, Segment & Complete Set 7",
                    })}
                  </p>
                </div>
              </div>
              <Button size="icon" variant="default" className="shrink-0" aria-label="Open Chapter 7 Mensuration">
                <Play className="h-4 w-4 fill-current" />
              </Button>
            </CardContent>
          </Card>
        </Link>

        {/* YOUR TEXTBOOKS */}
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
              {t({ mr: "सर्व पहा", semi: "View all", en: "View all" })}
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {SSC_BOOKS.map((book) => (
              <Link key={book.id} href={`/books/${book.id}`} className="group">
                <Card className="h-full overflow-hidden border-slate-200/90 transition-all group-hover:-translate-y-0.5 group-hover:shadow-md">
                  <div
                    className={`h-2 w-full bg-gradient-to-r ${book.gradient}`}
                  />
                  <CardContent className="p-3.5 space-y-2">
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
                    <h3 className="text-sm font-extrabold text-slate-900 leading-tight">
                      {t(book.title)}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {stage === "paid_pro"
                        ? `${book.chapters.length} Chapters • Unlocked`
                        : stage === "trial_expired"
                        ? "1 Free Demo • Upgrade for all"
                        : `${book.chapters.length} Chapters`}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* How It Works (Only for Guest / New Student) OR Quick Practice Card */}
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
          <Card className="border-slate-200/80">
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
