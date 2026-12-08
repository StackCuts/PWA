"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  Download,
  Flame,
  HardDrive,
  LogOut,
  MapPin,
  Trophy,
  UserCircle2,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { LIVE_MODULES_TOTAL, useProgress } from "@/lib/progress-store";

export default function ProfilePage() {
  const { t } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();
  const { stage, setStage, profile } = useDemoState();
  const {
    totalXP,
    completedTotal,
    solvedTotal,
    quizCorrectTotal,
    quizAttemptedTotal,
    streakCount,
    rank,
    badges,
    chapterGameStats,
    resetProgress,
  } = useProgress();

  const isGuest = stage === "guest";
  const displayName = isGuest ? "Guest" : profile.name.trim() || "Student";

  return (
    <AppShell title="Profile">
      <div className="space-y-4 p-4">
        {/* Identity / Guest Sign-In Card */}
        {isGuest ? (
          <Card className="border-blue-200 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
            <CardContent className="p-5 space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                  <UserCircle2 className="h-7 w-7" />
                </div>
                <div>
                  <h1 className="text-base font-extrabold">
                    {t({
                      mr: "तुमचे खाते लॉगिन करा",
                      semi: "Sign in to Save Progress",
                      en: "Sign in to Save Progress",
                    })}
                  </h1>
                  <p className="text-xs text-blue-100">
                    {t({
                      mr: "७ दिवस मोफत ट्रायल सुरू करा व प्रगती सेव्ह करा.",
                      semi: "7-Day Free Trial सुरू करा आणि अभ्यास सेव्ह ठेवा.",
                      en: "Start your 7-Day Free Trial and sync your progress.",
                    })}
                  </p>
                </div>
              </div>
              <Link href="/login" className="block">
                <Button size="default" variant="accent" className="w-full">
                  {t({
                    mr: "Google ने लॉगिन करा",
                    semi: "Login with Google",
                    en: "Login with Google",
                  })}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                  <UserCircle2 className="h-7 w-7" />
                </div>
                <div>
                  <h1 className="text-base font-extrabold text-slate-900">
                    {displayName}
                  </h1>
                  <p className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {profile.district} • Class 10th SSC
                  </p>
                </div>
              </div>
              {stage === "paid_pro" ? (
                <Badge variant="success">Pro Active</Badge>
              ) : stage === "trial_expired" ? (
                <Badge
                  variant="warning"
                  className="bg-rose-50 text-rose-700 border-rose-200"
                >
                  Trial Ended
                </Badge>
              ) : (
                <Badge variant="warning">7-Day Trial</Badge>
              )}
            </CardContent>
          </Card>
        )}

        {/* Real Study Progress & Mastery Summary */}
        <Card className="border-slate-200/90 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {t({
                    mr: "तुमची अभ्यास प्रगती",
                    semi: "Your Study Progress",
                    en: "Your Study Progress",
                  })}
                </h2>
                <p className="text-xs font-extrabold text-slate-900 mt-0.5 flex items-center gap-1.5">
                  <Trophy className="h-3.5 w-3.5 text-amber-500" />
                  Lv.{rank.level} • {t(rank.title)}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {streakCount > 0 && (
                  <Badge variant="warning" className="px-2 py-0.5 text-[10px]">
                    <Flame className="h-3 w-3 text-orange-600" />
                    {streakCount}d
                  </Badge>
                )}
                <Badge variant="default" className="px-2 py-0.5 text-[11px]">
                  {totalXP} XP
                </Badge>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-blue-50/70 p-2.5 border border-blue-100">
                <div className="text-base font-extrabold text-blue-800 tabular-nums">
                  {completedTotal}/{LIVE_MODULES_TOTAL}
                </div>
                <div className="text-[10px] font-semibold text-slate-600">
                  {t({ mr: "पूर्ण भाग", semi: "Modules Done", en: "Modules" })}
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50/70 p-2.5 border border-emerald-100">
                <div className="text-base font-extrabold text-emerald-800 tabular-nums">
                  {solvedTotal}
                </div>
                <div className="text-[10px] font-semibold text-slate-600">
                  {t({ mr: "सोडवलेले प्रश्न", semi: "Solved Qs", en: "Solved Qs" })}
                </div>
              </div>
              <div className="rounded-xl bg-amber-50/70 p-2.5 border border-amber-100">
                <div className="text-base font-extrabold text-amber-800 tabular-nums">
                  {quizAttemptedTotal > 0
                    ? `${quizCorrectTotal}/${quizAttemptedTotal}`
                    : "0"}
                </div>
                <div className="text-[10px] font-semibold text-slate-600">
                  {t({ mr: "अचूक MCQ", semi: "Quiz Correct", en: "Quiz Right" })}
                </div>
              </div>
            </div>
            {/* Badges Shelf */}
            <div className="space-y-1.5 pt-1 border-t border-slate-100">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                <span>
                  {t({
                    mr: "मिळवलेले बॅजेस (Badges)",
                    semi: "Achievement Badges",
                    en: "Achievement Badges",
                  })}
                </span>
                <span className="text-slate-400">
                  {badges.filter((b) => b.unlocked).length}/{badges.length}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {badges.map((b) => (
                  <div
                    key={b.id}
                    className={`flex items-center gap-2 rounded-xl border p-2 ${
                      b.unlocked
                        ? "border-amber-300 bg-amber-50/70 text-slate-900"
                        : "border-slate-200 bg-slate-50/70 text-slate-400 opacity-75"
                    }`}
                  >
                    <span className="text-base shrink-0">{b.emoji}</span>
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-extrabold">
                        {t(b.title)}
                      </div>
                      <div className="truncate text-[9px]">
                        {b.unlocked
                          ? "Unlocked ✓"
                          : t(b.desc)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {(chapterGameStats.similarity?.bestScore ||
                chapterGameStats.pythagoras?.bestScore ||
                chapterGameStats.circle?.bestScore ||
                chapterGameStats.constructions?.bestScore ||
                chapterGameStats.coordinate?.bestScore ||
                chapterGameStats.trigonometry?.bestScore ||
                chapterGameStats.mensuration?.bestScore ||
                chapterGameStats["linear-equations"]?.bestScore ||
                chapterGameStats["quadratic-equations"]?.bestScore ||
                chapterGameStats["arithmetic-progression"]?.bestScore ||
                chapterGameStats["financial-planning"]?.bestScore ||
                chapterGameStats.probability?.bestScore ||
                chapterGameStats.statistics?.bestScore) && (
                <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-bold text-slate-600">
                  {chapterGameStats["linear-equations"]?.bestScore ? (
                    <span className="rounded-lg bg-blue-50 px-2 py-0.5 text-blue-800 border border-blue-200">
                      Alg Ch.1 Sprint Best: {chapterGameStats["linear-equations"].bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats["quadratic-equations"]?.bestScore ? (
                    <span className="rounded-lg bg-indigo-50 px-2 py-0.5 text-indigo-800 border border-indigo-200">
                      Alg Ch.2 Sprint Best: {chapterGameStats["quadratic-equations"].bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats["arithmetic-progression"]?.bestScore ? (
                    <span className="rounded-lg bg-sky-50 px-2 py-0.5 text-sky-800 border border-sky-200">
                      Alg Ch.3 Sprint Best: {chapterGameStats["arithmetic-progression"].bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats["financial-planning"]?.bestScore ? (
                    <span className="rounded-lg bg-cyan-50 px-2 py-0.5 text-cyan-800 border border-cyan-200">
                      Alg Ch.4 Sprint Best: {chapterGameStats["financial-planning"].bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats.probability?.bestScore ? (
                    <span className="rounded-lg bg-violet-50 px-2 py-0.5 text-violet-800 border border-violet-200">
                      Alg Ch.5 Sprint Best: {chapterGameStats.probability.bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats.statistics?.bestScore ? (
                    <span className="rounded-lg bg-teal-50 px-2 py-0.5 text-teal-800 border border-teal-200">
                      Alg Ch.6 Sprint Best: {chapterGameStats.statistics.bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats.similarity?.bestScore ? (
                    <span className="rounded-lg bg-emerald-50 px-2 py-0.5 text-emerald-800 border border-emerald-200">
                      Ch.1 Sprint Best: {chapterGameStats.similarity.bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats.pythagoras?.bestScore ? (
                    <span className="rounded-lg bg-teal-50 px-2 py-0.5 text-teal-800 border border-teal-200">
                      Ch.2 Sprint Best: {chapterGameStats.pythagoras.bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats.circle?.bestScore ? (
                    <span className="rounded-lg bg-sky-50 px-2 py-0.5 text-sky-800 border border-sky-200">
                      Ch.3 Sprint Best: {chapterGameStats.circle.bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats.constructions?.bestScore ? (
                    <span className="rounded-lg bg-amber-50 px-2 py-0.5 text-amber-800 border border-amber-200">
                      Ch.4 Sprint Best: {chapterGameStats.constructions.bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats.coordinate?.bestScore ? (
                    <span className="rounded-lg bg-indigo-50 px-2 py-0.5 text-indigo-800 border border-indigo-200">
                      Ch.5 Sprint Best: {chapterGameStats.coordinate.bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats.trigonometry?.bestScore ? (
                    <span className="rounded-lg bg-purple-50 px-2 py-0.5 text-purple-800 border border-purple-200">
                      Ch.6 Sprint Best: {chapterGameStats.trigonometry.bestScore}
                    </span>
                  ) : null}
                  {chapterGameStats.mensuration?.bestScore ? (
                    <span className="rounded-lg bg-orange-50 px-2 py-0.5 text-orange-800 border border-orange-200">
                      Ch.7 Sprint Best: {chapterGameStats.mensuration.bestScore}
                    </span>
                  ) : null}
                </div>
              )}
            </div>
            {totalXP > 0 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={resetProgress}
                  className="text-[11px] font-semibold text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  {t({
                    mr: "प्रगती रीसेट करा",
                    semi: "Reset Local Progress",
                    en: "Reset Local Progress",
                  })}
                </button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upgrade Banner (Hidden for Pro Active) */}
        {stage !== "paid_pro" && (
          <Card className="border-orange-200 bg-orange-50/70">
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-3">
                <Crown className="h-6 w-6 shrink-0 text-orange-500" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {t({
                      mr: "संपूर्ण कोर्स अनलॉक करा (₹९००/वर्ष)",
                      semi: "Full Year Access अनलॉक करा (₹900)",
                      en: "Unlock Full Year Access (₹900)",
                    })}
                  </p>
                  <p className="text-xs text-slate-600">
                    {t({
                      mr: "अँबेसेडर कोडने ₹१०० सूट मिळवा (फक्त ₹८००!)",
                      semi: "Ambassador coupon code लावून ₹100 डिस्काउंट मिळवा",
                      en: "Apply an ambassador coupon code for ₹100 instant off",
                    })}
                  </p>
                </div>
              </div>
              <Link href="/upgrade">
                <Button size="sm" variant="accent">
                  Upgrade
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* App Settings */}
        <Card>
          <CardContent className="divide-y divide-slate-100 p-0">
            <div className="flex items-center justify-between p-4">
              <span className="text-xs font-bold text-slate-700">
                {t({
                  mr: "अभ्यासाची भाषा",
                  semi: "App Language",
                  en: "App Language",
                })}
              </span>
              <LanguageSwitcher compact />
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <HardDrive className="h-4 w-4 text-slate-500" />
                <span>
                  {t({
                    mr: "ऑफलाइन स्टोरेज",
                    semi: "Offline Storage",
                    en: "Offline Storage",
                  })}
                </span>
              </div>
              <span className="text-xs text-slate-500">Ready</span>
            </div>

            <div className="flex items-center justify-between p-4">
              <span className="text-xs font-bold text-slate-700">
                {t({
                  mr: "फोनवर ॲप इन्स्टॉल स्थिती",
                  semi: "Install App",
                  en: "Install App",
                })}
              </span>
              {isStandalone ? (
                <Badge variant="success">
                  <CheckCircle2 className="h-3 w-3" />
                  Installed
                </Badge>
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => void promptInstall()}
                >
                  <Download className="h-3.5 w-3.5" />
                  Install
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-semibold text-blue-700 hover:underline">
              ← Website Home
            </Link>
            <Link href="/about" className="font-semibold hover:text-blue-700">
              About &amp; Support
            </Link>
            {!isGuest && (
              <Link href="/onboarding" className="font-semibold hover:text-blue-700">
                Edit Profile
              </Link>
            )}
          </div>
          {!isGuest && (
            <button
              type="button"
              onClick={() => setStage("guest")}
              className="inline-flex items-center gap-1 font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          )}
        </div>
      </div>
    </AppShell>
  );
}
