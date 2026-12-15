"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cloud,
  CloudOff,
  Crown,
  Download,
  Edit3,
  Flame,
  Gamepad2,
  Info,
  LogIn,
  LogOut,
  MapPin,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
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
import { useAuth } from "@/lib/auth-context";
import { useProgressSync } from "@/lib/progress-sync";
import { useLanguage } from "@/lib/i18n";
import {
  LIVE_MODULES_TOTAL,
  type LiveChapterId,
  useProgress,
} from "@/lib/progress-store";

const DISTRICTS = [
  "Maharashtra",
  "Pune",
  "Satara",
  "Nashik",
  "Kolhapur",
  "Chh. Sambhajinagar",
  "Nagpur",
  "Solapur",
  "Ahilyanagar",
  "Thane",
  "Sangli",
  "Amravati",
  "Jalgaon",
  "Other Maharashtra",
];

const CHAPTER_LABELS: {
  id: LiveChapterId;
  short: string;
  chipStyle: string;
}[] = [
  { id: "linear-equations", short: "Alg 1", chipStyle: "bg-indigo-50 text-indigo-800 border-indigo-200" },
  { id: "quadratic-equations", short: "Alg 2", chipStyle: "bg-blue-50 text-blue-800 border-blue-200" },
  { id: "arithmetic-progression", short: "Alg 3", chipStyle: "bg-sky-50 text-sky-800 border-sky-200" },
  { id: "financial-planning", short: "Alg 4", chipStyle: "bg-cyan-50 text-cyan-800 border-cyan-200" },
  { id: "probability", short: "Alg 5", chipStyle: "bg-violet-50 text-violet-800 border-violet-200" },
  { id: "statistics", short: "Alg 6", chipStyle: "bg-teal-50 text-teal-800 border-teal-200" },
  { id: "similarity", short: "Geo 1", chipStyle: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  { id: "pythagoras", short: "Geo 2", chipStyle: "bg-teal-50 text-teal-800 border-teal-200" },
  { id: "circle", short: "Geo 3", chipStyle: "bg-sky-50 text-sky-800 border-sky-200" },
  { id: "constructions", short: "Geo 4", chipStyle: "bg-amber-50 text-amber-800 border-amber-200" },
  { id: "coordinate", short: "Geo 5", chipStyle: "bg-indigo-50 text-indigo-800 border-indigo-200" },
  { id: "trigonometry", short: "Geo 6", chipStyle: "bg-purple-50 text-purple-800 border-purple-200" },
  { id: "mensuration", short: "Geo 7", chipStyle: "bg-orange-50 text-orange-800 border-orange-200" },
];

const ALGEBRA_IDS: LiveChapterId[] = [
  "linear-equations",
  "quadratic-equations",
  "arithmetic-progression",
  "financial-planning",
  "probability",
  "statistics",
];

const GEOMETRY_IDS: LiveChapterId[] = [
  "similarity",
  "pythagoras",
  "circle",
  "constructions",
  "coordinate",
  "trigonometry",
  "mensuration",
];

export default function ProfilePage() {
  const { t, lang } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();
  const { stage, profile, setProfile } = useDemoState();
  const { user, authReady, isAdmin, signOut, saveProfile } = useAuth();
  const { syncStatus, lastSyncedAt, syncNow } = useProgressSync();
  const [cloudError, setCloudError] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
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
    getChapterSummary,
    resetProgress,
  } = useProgress();

  // Inline Quick Edit State
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftPhone, setDraftPhone] = useState(profile.phone ?? "");
  const [draftDistrict, setDraftDistrict] = useState(profile.district || "Maharashtra");
  const [editError, setEditError] = useState<string | null>(null);
  const [showAllBadges, setShowAllBadges] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const displayName =
    profile.name.trim() ||
    t({
      mr: "SSC विद्यार्थी",
      semi: "SSC Student",
      en: "SSC Student",
    });

  const algebraDone = ALGEBRA_IDS.reduce(
    (acc, id) => acc + getChapterSummary(id).completedCount,
    0
  );
  const geometryDone = GEOMETRY_IDS.reduce(
    (acc, id) => acc + getChapterSummary(id).completedCount,
    0
  );
  const accuracyPct =
    quizAttemptedTotal > 0
      ? Math.round((quizCorrectTotal / quizAttemptedTotal) * 100)
      : 0;

  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;
  const sortedBadges = [...badges].sort(
    (a, b) => Number(b.unlocked) - Number(a.unlocked)
  );
  const visibleBadges = showAllBadges ? sortedBadges : sortedBadges.slice(0, 4);

  const bestScores = CHAPTER_LABELS.filter(
    (c) => (chapterGameStats[c.id]?.bestScore ?? 0) > 0
  );

  const openEditor = () => {
    setDraftName(profile.name);
    setDraftPhone(profile.phone ?? "");
    setDraftDistrict(profile.district || "Maharashtra");
    setEditError(null);
    setEditing(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = draftName.trim();
    if (!trimmedName) {
      setEditError(
        t({
          mr: "कृपया विद्यार्थ्याचे नाव टाका.",
          semi: "कृपया Student Name टाका.",
          en: "Please enter the student's name.",
        }),
      );
      return;
    }

    const rawPhoneInput = draftPhone.trim();
    const digits = rawPhoneInput.replace(/\D/g, "");
    const cleanPhone =
      digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;

    if (rawPhoneInput.length > 0 && cleanPhone.length !== 10) {
      setEditError(
        t({
          mr: "कृपया १० अंकी वैध मोबाईल नंबर टाका.",
          semi: "कृपया 10-digit वैध Mobile Number टाका.",
          en: "Please enter a valid 10-digit mobile number.",
        }),
      );
      return;
    }

    setEditError(null);
    const next = {
      ...profile,
      name: trimmedName,
      phone: cleanPhone.slice(0, 20),
      district: draftDistrict || "Maharashtra",
    };
    setProfile(next);
    setCloudError(false);
    if (user) {
      try {
        await saveProfile({ ...next, lang });
      } catch {
        // Saved on this device; cloud copy failed (offline / rules).
        setCloudError(true);
      }
    }
    setEditing(false);
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
    } finally {
      setSigningOut(false);
    }
  };

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmReset(false);
  };

  return (
    <AppShell title="Profile">
      <div className="space-y-4 p-4">
        {/* Student Identity Card with Inline Edit (Open Mode Friendly) */}
        <Card className="border-slate-200/90 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-900 to-blue-700 text-white shadow-xs">
                  {profile.name.trim() ? (
                    <span className="text-lg font-extrabold">
                      {profile.name.trim().charAt(0).toUpperCase()}
                    </span>
                  ) : (
                    <UserCircle2 className="h-7 w-7" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h1 className="truncate text-base font-extrabold text-slate-900">
                      {displayName}
                    </h1>
                    {isAdmin ? (
                      <Badge variant="success" className="text-[10px]">
                        Admin
                      </Badge>
                    ) : stage === "paid_pro" ? (
                      <Badge variant="success" className="text-[10px]">
                        Pro Active
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="border-blue-200 bg-blue-50 text-blue-700 text-[10px]"
                      >
                        Free Starter
                      </Badge>
                    )}
                  </div>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">
                      {profile.district || "Maharashtra"} • Class 10th SSC
                      {profile.phone ? ` • ${profile.phone}` : ""}
                    </span>
                  </p>
                </div>
              </div>

              {!editing && (
                <button
                  type="button"
                  onClick={openEditor}
                  aria-label="Edit student name and district"
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  {t({ mr: "बदला", semi: "Edit", en: "Edit" })}
                </button>
              )}
            </div>

            {authReady && (
              <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2">
                <p className="min-w-0 truncate text-[11px] font-medium text-slate-600">
                  {user
                    ? user.email ?? "Google account"
                    : t({
                        mr: "गेस्ट मोड — लॉगिन करून प्रगती सुरक्षित ठेवा",
                        semi: "Guest mode — Login करून progress safe ठेवा",
                        en: "Guest mode — sign in to keep your progress safe",
                      })}
                </p>
                {user ? (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={signingOut}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer disabled:opacity-60"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    {t({ mr: "लॉगआउट", semi: "Sign out", en: "Sign out" })}
                  </button>
                ) : (
                  <Link
                    href="/login/"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-blue-800"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    {t({ mr: "लॉगिन", semi: "Sign in", en: "Sign in" })}
                  </Link>
                )}
              </div>
            )}

            {authReady && isAdmin && (
              <Link
                href="/admin"
                className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
              >
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-700" />
                  Admin Panel (Coupons, Orders &amp; Pro Access)
                </span>
                <span>Open →</span>
              </Link>
            )}

            {cloudError && (
              <p className="rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-800">
                {t({
                  mr: "या डिव्हाइसवर सेव्ह झाले, पण क्लाउडवर सेव्ह होऊ शकले नाही. इंटरनेट तपासा.",
                  semi: "या device वर save झाले, पण cloud वर save होऊ शकले नाही. Internet check करा.",
                  en: "Saved on this device, but couldn't sync to the cloud. Check your internet.",
                })}
              </p>
            )}

            {editing && (
              <form
                onSubmit={handleSaveProfile}
                className="space-y-2.5 rounded-xl border border-blue-100 bg-blue-50/50 p-3"
              >
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700">
                      {t({
                        mr: "विद्यार्थ्याचे नाव",
                        semi: "Student Name",
                        en: "Student Name",
                      })}
                    </label>
                    <input
                      type="text"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      placeholder={t({
                        mr: "उदा. मयूर पाटील",
                        semi: "e.g. Mayur Patil",
                        en: "e.g. Mayur Patil",
                      })}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700">
                      {t({
                        mr: "मोबाईल नंबर",
                        semi: "Mobile / WhatsApp",
                        en: "Mobile Number",
                      })}
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={draftPhone}
                      onChange={(e) => setDraftPhone(e.target.value)}
                      placeholder="10-digit mobile"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700">
                      {t({
                        mr: "जिल्हा (District)",
                        semi: "District",
                        en: "District",
                      })}
                    </label>
                    <select
                      value={draftDistrict}
                      onChange={(e) => setDraftDistrict(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                    >
                      {DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {editError && (
                  <p role="alert" className="rounded-lg bg-red-50 px-2.5 py-1.5 text-[11px] font-medium text-red-700">
                    {editError}
                  </p>
                )}
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setEditing(false)}
                    className="h-8 text-xs"
                  >
                    {t({ mr: "रद्द करा", semi: "Cancel", en: "Cancel" })}
                  </Button>
                  <Button type="submit" size="sm" variant="default" className="h-8 text-xs">
                    {t({ mr: "सेव्ह करा", semi: "Save", en: "Save" })}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Mastery & Progress Summary Card */}
        <Card className="border-slate-200/90 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {t({
                    mr: "तुमची अभ्यास प्रगती",
                    semi: "Your Study Progress",
                    en: "Your Study Progress",
                  })}
                </h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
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
              <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-2.5">
                <div className="text-base font-extrabold text-blue-800 tabular-nums">
                  {completedTotal}/{LIVE_MODULES_TOTAL}
                </div>
                <div className="text-[10px] font-semibold text-slate-600">
                  {t({ mr: "पूर्ण भाग", semi: "Modules Done", en: "Modules" })}
                </div>
              </div>
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-2.5">
                <div className="text-base font-extrabold text-emerald-800 tabular-nums">
                  {solvedTotal}
                </div>
                <div className="text-[10px] font-semibold text-slate-600">
                  {t({ mr: "सोडवलेली उदाहरणे", semi: "Solved Sums", en: "Solved Sums" })}
                </div>
              </div>
              <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-2.5">
                <div className="text-base font-extrabold text-amber-800 tabular-nums">
                  {accuracyPct}%
                </div>
                <div className="text-[10px] font-semibold text-slate-600 tabular-nums">
                  {quizAttemptedTotal > 0
                    ? `${quizCorrectTotal}/${quizAttemptedTotal} MCQ`
                    : t({ mr: "अचूकता", semi: "Accuracy", en: "Accuracy" })}
                </div>
              </div>
            </div>

            {/* Book-Level Mastery Breakdown */}
            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 tabular-nums">
                  <span>{t({ mr: "गणित भाग १", semi: "Algebra", en: "Algebra" })}</span>
                  <span>{algebraDone}/24</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{
                      width: `${algebraDone > 0 ? Math.max(8, Math.round((algebraDone / 24) * 100)) : 0}%`,
                    }}
                  />
                </div>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 tabular-nums">
                  <span>{t({ mr: "गणित भाग २", semi: "Geometry", en: "Geometry" })}</span>
                  <span>{geometryDone}/28</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all"
                    style={{
                      width: `${geometryDone > 0 ? Math.max(8, Math.round((geometryDone / 28) * 100)) : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Collapsible Badges Shelf */}
            <div className="space-y-2 border-t border-slate-100 pt-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                <span>
                  {t({
                    mr: "मिळवलेले बॅजेस (Badges)",
                    semi: "Achievement Badges",
                    en: "Achievement Badges",
                  })}
                </span>
                <span className="text-slate-400 tabular-nums">
                  {unlockedBadgesCount}/{badges.length}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {visibleBadges.map((b) => (
                  <div
                    key={b.id}
                    className={`flex items-center gap-2 rounded-xl border p-2 ${
                      b.unlocked
                        ? "border-amber-300 bg-amber-50/70 text-slate-900"
                        : "border-slate-200 bg-slate-50/70 text-slate-400 opacity-80"
                    }`}
                  >
                    <span className="text-base shrink-0">{b.emoji}</span>
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-extrabold">
                        {t(b.title)}
                      </div>
                      <div className="truncate text-[9px]">
                        {b.unlocked ? "Unlocked ✓" : t(b.desc)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {badges.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllBadges((v) => !v)}
                  className="flex w-full items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 py-1.5 text-[11px] font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  {showAllBadges ? (
                    <>
                      {t({
                        mr: "कमी बॅजेस पहा",
                        semi: "Show Fewer Badges",
                        en: "Show Fewer Badges",
                      })}
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      {t({
                        mr: `सर्व ${badges.length} बॅजेस पहा`,
                        semi: `View All ${badges.length} Badges`,
                        en: `View All ${badges.length} Badges`,
                      })}
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              )}

              {bestScores.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <Gamepad2 className="h-3 w-3" />
                    {t({
                      mr: "60s चॅलेंज सर्वोत्तम गुण",
                      semi: "60s Challenge High Scores",
                      en: "60s Challenge High Scores",
                    })}
                  </p>
                  <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
                    {bestScores.map((c) => (
                      <span
                        key={c.id}
                        className={`rounded-lg border px-2 py-0.5 tabular-nums ${c.chipStyle}`}
                      >
                        {c.short}: {chapterGameStats[c.id].bestScore} pts
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Safe 2-Step Reset Progress */}
            {totalXP > 0 && (
              <div className="border-t border-slate-100 pt-2">
                {!confirmReset ? (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      {t({
                        mr: user ? "प्रगती रीसेट करा" : "स्थानिक प्रगती रीसेट करा",
                        semi: user ? "Reset Progress" : "Reset Local Progress",
                        en: user ? "Reset Progress" : "Reset Local Progress",
                      })}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs">
                    <span className="font-bold text-rose-900">
                      {t({
                        mr: user
                          ? "स्थानिक व क्लाउडवरील सर्व XP, स्ट्रीक आणि गुण मिटवायचे का?"
                          : "सर्व XP, स्ट्रीक आणि गुण मिटवायचे का?",
                        semi: user
                          ? "Local आणि Cloud वरचे सर्व XP, Streak & Progress मिटवायचे का?"
                          : "Erase all XP, Streak & Module progress?",
                        en: user
                          ? "Reset all local & cloud XP, Streak & Progress?"
                          : "Reset all local XP, Streak & Progress?",
                      })}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setConfirmReset(false)}
                        className="h-7 px-2.5 text-[11px]"
                      >
                        {t({ mr: "नाही", semi: "Cancel", en: "Cancel" })}
                      </Button>
                      <Button
                        size="sm"
                        variant="default"
                        onClick={handleConfirmReset}
                        className="h-7 bg-rose-600 px-2.5 text-[11px] hover:bg-rose-700"
                      >
                        {t({ mr: "हो, रीसेट करा", semi: "Confirm", en: "Confirm" })}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Settings & App Controls */}
        <Card className="border-slate-200/90 bg-white">
          <CardContent className="divide-y divide-slate-100 p-0">
            <div className="flex items-center justify-between p-4">
              <span className="text-xs font-bold text-slate-700">
                {t({
                  mr: "अभ्यासाची भाषा",
                  semi: "Study Language",
                  en: "Study Language",
                })}
              </span>
              <LanguageSwitcher compact />
            </div>

            <div className="flex items-center justify-between p-4">
              <span className="text-xs font-bold text-slate-700">
                {t({
                  mr: "फोनवर ॲप इन्स्टॉल स्थिती",
                  semi: "App Install Status",
                  en: "App Install Status",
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

            <div className="flex items-center justify-between gap-2 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 min-w-0">
                {syncStatus === "synced" || syncStatus === "syncing" ? (
                  <Cloud className="h-4 w-4 text-emerald-600 shrink-0" />
                ) : (
                  <CloudOff className="h-4 w-4 text-slate-400 shrink-0" />
                )}
                <div className="min-w-0">
                  <span className="block truncate">
                    {t({
                      mr: "क्लाउड प्रगती सिंक",
                      semi: "Cloud Progress Sync",
                      en: "Cloud Progress Sync",
                    })}
                  </span>
                  {syncStatus === "synced" && lastSyncedAt && (
                    <span className="block text-[10px] font-medium text-slate-400">
                      {t({
                        mr: "स्वयंचलित सेव्ह चालू",
                        semi: "Auto-saved to Firestore",
                        en: "Auto-saved to Firestore",
                      })}
                    </span>
                  )}
                </div>
              </div>
              {syncStatus === "guest" ? (
                <Link href="/login/" className="shrink-0">
                  <Badge variant="outline" className="text-[10px] border-blue-200 bg-blue-50 text-blue-700">
                    {t({ mr: "लॉगिन करा", semi: "Sign in to Sync", en: "Sign in to Sync" })}
                  </Badge>
                </Link>
              ) : syncStatus === "syncing" ? (
                <Badge variant="outline" className="shrink-0 gap-1 text-[10px] border-blue-200 bg-blue-50 text-blue-700">
                  <RefreshCw className="h-3 w-3 animate-spin" />
                  {t({ mr: "सिंक होत आहे…", semi: "Syncing…", en: "Syncing…" })}
                </Badge>
              ) : syncStatus === "synced" ? (
                <button
                  type="button"
                  onClick={() => void syncNow()}
                  title="Sync now"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                >
                  <CheckCircle2 className="h-3 w-3" />
                  {t({ mr: "सिंक पूर्ण", semi: "Synced", en: "Synced" })}
                </button>
              ) : syncStatus === "offline" ? (
                <Badge variant="outline" className="shrink-0 text-[10px] border-amber-200 bg-amber-50 text-amber-800">
                  {t({ mr: "इंटरनेट बंद (ऑनलाइन होताच सिंक होईल)", semi: "No Internet (Waiting to sync)", en: "No Internet (Pending Sync)" })}
                </Badge>
              ) : (
                <button
                  type="button"
                  onClick={() => void syncNow()}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" />
                  {t({ mr: "पुन्हा प्रयत्न करा", semi: "Retry Sync", en: "Retry Sync" })}
                </button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Course Plan & Trust Info */}
        <Card className="border-slate-200/80 bg-slate-50/70">
          <CardContent className="flex items-center justify-between gap-3 p-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <Crown className="h-5 w-5 shrink-0 text-amber-500" />
              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold text-slate-900">
                  {t({
                    mr: "अभ्यास 3D बोर्ड पास • ₹२९९ (नियमित ₹७९९)",
                    semi: "SSC 2027 Board Pass • ₹299 (Regular ₹799)",
                    en: "SSC 2027 Board Pass • ₹299 (Regular ₹799)",
                  })}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {t({
                    mr: "अँबेसेडर कोडने ₹५० सूट (फक्त ₹२४९) • ३० एप्रिल २०२७ पर्यंत वैध",
                    semi: "₹50 discount with Ambassador code (₹249) • Valid till April 30, 2027",
                    en: "₹50 off with Ambassador coupon (₹249) • Valid till April 30, 2027",
                  })}
                </p>
              </div>
            </div>
            <Link href="/pricing" className="shrink-0">
              <Button size="sm" variant="outline" className="h-8 text-xs">
                {t({ mr: "माहिती", semi: "Pricing", en: "Pricing" })}
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Parent & KYC Legal Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-2 pt-1 text-[11px] font-semibold text-slate-500">
          <Link href="/about" className="inline-flex items-center gap-1 hover:text-blue-700">
            <Info className="h-3 w-3" />
            About
          </Link>
          <Link href="/contact" className="hover:text-blue-700">
            Contact
          </Link>
          <Link href="/pricing" className="hover:text-blue-700">
            Pricing
          </Link>
          <Link href="/privacy" className="inline-flex items-center gap-1 hover:text-blue-700">
            <ShieldCheck className="h-3 w-3" />
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-blue-700">
            Terms
          </Link>
          <Link href="/refund" className="hover:text-blue-700">
            Refund Policy
          </Link>
          <Link href="/shipping" className="hover:text-blue-700">
            Delivery
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
