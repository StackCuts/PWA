"use client";

import { AppLanguage, useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS: { id: AppLanguage; label: string }[] = [
  { id: "mr", label: "मराठी" },
  { id: "semi", label: "Semi" },
  { id: "en", label: "EN" },
];

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5"
    >
      {OPTIONS.map((opt) => {
        const active = lang === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setLang(opt.id)}
            className={cn(
              "rounded-full font-semibold transition-all cursor-pointer select-none",
              compact ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs sm:text-sm",
              active
                ? "bg-blue-700 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
