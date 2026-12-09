"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Box,
  ChevronLeft,
  ClipboardCheck,
  Crown,
  Home,
  User,
  WifiOff,
} from "lucide-react";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
  title?: string;
  backHref?: string;
}

const emptySubscribe = () => () => {};

export function AppShell({
  children,
  hideBottomNav = false,
  title,
  backHref,
}: AppShellProps) {
  const pathname = usePathname();
  useLanguage();
  const { isOnline } = usePwaInstall();
  const { stage } = useDemoState();
  const { lastStudyDate } = useProgress();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  let studyPendingToday = false;
  if (isClient && (stage === "trial_active" || stage === "paid_pro")) {
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    studyPendingToday = lastStudyDate !== today;
  }

  const navItems = [
    {
      href: "/home",
      label: "Home",
      icon: Home,
      active: pathname.startsWith("/home") || pathname === "/learn" || pathname === "/learn/",
      showDot: false,
    },
    {
      href: "/books",
      label: "Books",
      icon: BookOpen,
      active: pathname.startsWith("/books") || pathname.startsWith("/learn/demo"),
      showDot: false,
    },
    {
      href: "/practice",
      label: "Practice",
      icon: ClipboardCheck,
      active: pathname.startsWith("/practice"),
      showDot: studyPendingToday && !pathname.startsWith("/practice"),
    },
    {
      href: "/profile",
      label: "Profile",
      icon: User,
      active: pathname.startsWith("/profile") || pathname.startsWith("/upgrade"),
      showDot: false,
    },
  ];

  const activeIndex = navItems.findIndex((item) => item.active);

  return (
    <div className="min-h-dvh bg-slate-100/70 text-slate-900 flex flex-col">
      {/* Native App Top Sticky Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-xl items-center justify-between gap-2 px-3.5">
          <div className="flex items-center gap-2 min-w-0">
            {backHref ? (
              <Link
                href={backHref}
                aria-label="Go back"
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 notranslate"
                translate="no"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Back</span>
              </Link>
            ) : (
              <Link href="/home" className="flex items-center gap-2 shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-900 to-blue-600 text-white shadow-xs">
                  <Box className="h-4 w-4" />
                </div>
              </Link>
            )}
            <span className="truncate text-sm font-extrabold tracking-tight text-slate-900 notranslate" translate="no">
              {title || "Ganit3D"}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isOnline && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 whitespace-nowrap">
                <WifiOff className="h-3 w-3" />
                Offline
              </span>
            )}
            <LanguageSwitcher compact />
            {stage === "paid_pro" ? (
              <Link
                href="/profile"
                aria-label="Pro Active"
                className="inline-flex h-8 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 text-[11px] font-bold text-emerald-700 whitespace-nowrap"
              >
                <Crown className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span>PRO</span>
              </Link>
            ) : stage === "guest" ? (
              <Link
                href="/login"
                aria-label="Sign In"
                className="inline-flex h-8 items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 text-[11px] font-bold text-blue-700 whitespace-nowrap hover:bg-blue-100"
              >
                <span>Login</span>
              </Link>
            ) : (
              <Link
                href="/upgrade"
                aria-label="Trial & Upgrade"
                className="inline-flex h-8 items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-2.5 text-[11px] font-bold text-orange-700 whitespace-nowrap hover:bg-orange-100"
              >
                <Crown className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <span>
                  {stage === "trial_expired" ? "Unlock" : "7d"}
                </span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Focused Mobile App Canvas */}
      <main
        className={cn(
          "mx-auto w-full max-w-xl flex-1 bg-slate-50/60",
          !hideBottomNav && "pb-28"
        )}
      >
        {children}
      </main>

      {/* Floating Rounded App Dock with Sliding Top Indicator */}
      {!hideBottomNav && (
        <div className="pointer-events-none fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <nav
            aria-label="App Navigation"
            translate="no"
            className="notranslate pointer-events-auto relative mx-auto grid h-[66px] max-w-xl grid-cols-4 rounded-2xl border border-slate-200/90 bg-white/95 px-1 backdrop-blur-md shadow-[0_8px_28px_rgba(15,23,42,0.10)]"
          >
            {activeIndex >= 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1 right-1"
              >
                <div
                  className="flex w-1/4 justify-center transition-transform duration-300 ease-out"
                  style={{ transform: `translateX(${activeIndex * 100}%)` }}
                >
                  <span className="h-[3px] w-10 rounded-b-full bg-blue-700" />
                </div>
              </div>
            )}

            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold tracking-tight transition-all duration-200 active:scale-95 select-none",
                    item.active
                      ? "text-blue-700"
                      : "text-slate-500 hover:text-slate-800"
                  )}
                >
                  <div
                    className={cn(
                      "relative flex h-7 w-11 items-center justify-center rounded-full transition-all duration-200",
                      item.active && "bg-blue-50/90 text-blue-700 scale-105"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-[20px] w-[20px] transition-all duration-200",
                        item.active
                          ? "stroke-[2.3] fill-blue-600/15"
                          : "stroke-[1.9]"
                      )}
                    />
                    {item.showDot && (
                      <span
                        aria-hidden="true"
                        className="absolute right-1.5 top-0.5 h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white"
                      />
                    )}
                  </div>
                  <span
                    className={cn(
                      "whitespace-nowrap leading-none",
                      item.active ? "font-bold text-blue-700" : "font-medium"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}
