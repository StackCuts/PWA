"use client";

import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { ALGEBRA_CH2_MODULES } from "@/data/chapters/quadratic-equations";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHORT_LABELS: Record<string, { mr: string; semi: string; en: string }> = {
  "standard-roots": { mr: "M1: सामान्यरूप (2.1)", semi: "M1: Standard (2.1)", en: "M1: Standard (2.1)" },
  "factorisation-square": { mr: "M2: अवयव व पूर्ण वर्ग", semi: "M2: Factor & Square", en: "M2: Factor & Square" },
  "formula-discriminant": { mr: "M3: सूत्र व विवेचक Δ", semi: "M3: Formula & Δ", en: "M3: Formula & Δ" },
  "applications-ps2": { mr: "M4: 2.6 व संकीर्ण २", semi: "M4: Apps & PS2", en: "M4: Apps & PS2" },
};

export function AlgebraCh2Pills({
  current,
}: {
  current: 1 | 2 | 3 | 4;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden"
      aria-label="Algebra Chapter 2 module switcher"
    >
      {ALGEBRA_CH2_MODULES.map((mod) => {
        const active = mod.number === current;
        const label = t(
          SHORT_LABELS[mod.id] ?? {
            mr: `M${mod.number}`,
            semi: `M${mod.number}`,
            en: `M${mod.number}`,
          }
        );

        if (!mod.isReady) {
          return (
            <span
              key={mod.id}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-[11px] font-bold text-slate-400"
            >
              <Lock className="h-2.5 w-2.5" />
              {label}
            </span>
          );
        }

        return (
          <Link
            key={mod.id}
            href={mod.href}
            className={cn(
              "inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-bold transition",
              active
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            )}
          >
            {label}
          </Link>
        );
      })}
      <Link
        href="/books/algebra/quadratic-equations/#challenge"
        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 transition"
      >
        <Sparkles className="h-3 w-3" />
        {t({ mr: "60s गेम", semi: "60s Game", en: "60s Game" })}
      </Link>
    </div>
  );
}
