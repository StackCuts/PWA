"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Crown,
  Download,
  HardDrive,
  LogOut,
  MapPin,
  Sliders,
  UserCircle2,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { STAGE_LABELS, useDemoState, type UserStage } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";

const STAGES: UserStage[] = [
  "guest",
  "trial_new",
  "trial_active",
  "trial_expired",
  "paid_pro",
];

export default function ProfilePage() {
  const { t } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();
  const { stage, setStage, profile } = useDemoState();

  return (
    <AppShell title="Profile">
      <div className="space-y-4 p-4">
        {/* Student Identity Card */}
        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                <UserCircle2 className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-base font-extrabold text-slate-900">
                  {stage === "guest" ? "Guest Student" : profile.name}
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
              <Badge variant="warning" className="bg-rose-50 text-rose-700 border-rose-200">
                Trial Ended
              </Badge>
            ) : stage === "guest" ? (
              <Badge variant="outline">Guest</Badge>
            ) : (
              <Badge variant="warning">7-Day Trial</Badge>
            )}
          </CardContent>
        </Card>

        {/* Upgrade Banner (Hidden once Pro is Active) */}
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

        {/* Settings */}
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
              <span className="text-xs text-slate-500">App Shell Cached</span>
            </div>

            <div className="flex items-center justify-between p-4">
              <span className="text-xs font-bold text-slate-700">
                {t({
                  mr: "फोनवर ॲप इन्स्टॉल स्थिती",
                  semi: "Install PWA App",
                  en: "Install PWA App",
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

        {/* Phase 0 Stage Switcher (Test all Home Screen stages!) */}
        <Card className="border-dashed border-slate-300 bg-white">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
              <Sliders className="h-4 w-4 text-blue-700" />
              <span>Phase 0 Preview: Test User Stages</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Switch stages below and return to <strong>Home</strong> to preview
              how each student sees the Home Screen:
            </p>
            <div className="space-y-1.5">
              {STAGES.map((st) => {
                const active = stage === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStage(st)}
                    className={`w-full rounded-xl border p-2.5 text-left transition cursor-pointer ${
                      active
                        ? "border-blue-600 bg-blue-50/70"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">
                        {STAGE_LABELS[st].title}
                      </span>
                      {active && <Badge variant="default">Active</Badge>}
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {STAGE_LABELS[st].desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-semibold text-blue-700 hover:underline">
              ← Website Home
            </Link>
            <Link href="/onboarding" className="font-semibold hover:text-blue-700">
              Edit Profile
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setStage("guest")}
            className="inline-flex items-center gap-1 font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </AppShell>
  );
}
