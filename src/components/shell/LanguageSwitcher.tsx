"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { AppLanguage, useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS: { id: AppLanguage; short: string; label: string; desc: string }[] = [
  {
    id: "mr",
    short: "मराठी",
    label: "मराठी",
    desc: "संपूर्ण मराठी माध्यम",
  },
  {
    id: "semi",
    short: "Semi",
    label: "Semi-English",
    desc: "मराठी समजावणी + English Terms",
  },
  {
    id: "en",
    short: "EN",
    label: "English",
    desc: "Full English Medium",
  },
];

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const current = OPTIONS.find((o) => o.id === lang) ?? OPTIONS[1];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleOutside);
    }
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  return (
    <div ref={containerRef} className="relative notranslate" translate="no">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/90 font-bold text-slate-800 transition hover:bg-slate-200/70 cursor-pointer select-none whitespace-nowrap",
          compact ? "h-8 px-2.5 text-xs" : "h-9 px-3 text-xs sm:text-sm"
        )}
      >
        <Globe className="h-3.5 w-3.5 text-blue-700 shrink-0" />
        <span>{current.short}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-slate-500 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language options"
          className="absolute right-0 mt-1.5 w-56 origin-top-right rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl z-50"
        >
          {OPTIONS.map((opt) => {
            const active = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLang(opt.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition cursor-pointer",
                  active
                    ? "bg-blue-50 text-blue-800"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                <div>
                  <p className="text-xs font-extrabold">{opt.label}</p>
                  <p className="text-[11px] font-medium text-slate-500">
                    {opt.desc}
                  </p>
                </div>
                {active && <Check className="h-4 w-4 shrink-0 text-blue-700" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
