"use client";

import Link from "next/link";
import { Box, Download } from "lucide-react";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";

export function PublicHeader() {
  const { isStandalone, promptInstall } = usePwaInstall();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3.5 sm:px-4">
        <Link
          href="/"
          className="flex items-center gap-2 min-w-0 notranslate"
          translate="no"
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-900 to-blue-600 text-white shadow-xs">
            <Box className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="leading-tight min-w-0">
            <span className="block truncate text-sm sm:text-base font-extrabold tracking-tight text-slate-900">
              Abhyas3D
            </span>
            <span className="hidden sm:block text-[10px] font-semibold text-slate-500">
              Class 10th SSC
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher compact />
          {!isStandalone && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => void promptInstall()}
              className="hidden sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Install
            </Button>
          )}
          <Link href="/home" className="notranslate" translate="no">
            <Button size="sm" className="whitespace-nowrap px-3.5">
              Open App
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
