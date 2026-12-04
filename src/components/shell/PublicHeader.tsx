"use client";

import Link from "next/link";
import { Box, Download } from "lucide-react";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { UI_COPY, useLanguage } from "@/lib/i18n";

export function PublicHeader() {
  const { t } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-900 to-blue-600 text-white shadow-xs">
            <Box className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-slate-900">
              {t(UI_COPY.brandName)}
            </span>
            <span className="block text-[10px] font-medium text-slate-500">
              Class 10th SSC
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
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
          <Link href="/home">
            <Button size="sm">{t({ mr: "ॲप उघडा", semi: "Open App", en: "Open App" })}</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
