"use client";

import React from "react";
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
import { UI_COPY, useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
  title?: string;
  backHref?: string;
}

export function AppShell({
  children,
  hideBottomNav = false,
  title,
  backHref,
}: AppShellProps) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { isOnline } = usePwaInstall();
  const { stage } = useDemoState();

  const navItems = [
    {
      href: "/home",
      label: "Home",
      icon: Home,
      active: pathname.startsWith("/home") || pathname === "/learn" || pathname === "/learn/",
    },
    {
      href: "/books",
      label: "Books",
      icon: BookOpen,
      active: pathname.startsWith("/books") || pathname.startsWith("/learn/demo"),
    },
    {
      href: "/practice",
      label: "Practice",
      icon: ClipboardCheck,
      active: pathname.startsWith("/practice"),
    },
    {
      href: "/profile",
      label: "Profile",
      icon: User,
      active: pathname.startsWith("/profile") || pathname.startsWith("/upgrade"),
    },
  ];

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
                  {stage === "trial_expired"
                    ? "Unlock"
                    : stage === "trial_active"
                    ? "4d"
                    : "7d"}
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
          !hideBottomNav && "pb-24"
        )}
      >
        {children}
      </main>

      {/* Clean English-Only 4-Tab Bottom Navigation Bar */}
      {!hideBottomNav && (
        <nav
          aria-label="App Navigation"
          translate="no"
          className="notranslate fixed bottom-0 inset-x-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-md shadow-[0_-4px_16px_rgba(15,23,42,0.04)] pb-[env(safe-area-inset-bottom)]"
        >
          <div className="mx-auto grid h-16 max-w-xl grid-cols-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex flex-col items-center justify-center gap-1 text-[11px] font-semibold tracking-tight transition-colors select-none",
                    item.active
                      ? "text-blue-700"
                      : "text-slate-400 hover:text-slate-700"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-7 w-11 items-center justify-center rounded-full transition-all",
                      item.active && "bg-blue-50 text-blue-700"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-[19px] w-[19px]",
                        item.active && "stroke-[2.4]"
                      )}
                    />
                  </div>
                  <span className={cn(item.active && "font-bold")}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
