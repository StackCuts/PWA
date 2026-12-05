"use client";

import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { PYTHAGORAS_MODULES } from "@/data/chapters/pythagoras";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHORT_LABELS: Record<string, { mr: string; semi: string; en: string }> = {
  "triplets-special": { mr: "M1: 2.1", semi: "M1: 2.1", en: "M1: 2.1" },
  "geometric-mean": { mr: "M2: Mean", semi: "M2: Mean", en: "M2: Mean" },
  apollonius: { mr: "M3: 2.2", semi: "M3: 2.2", en: "M3: 2.2" },
  "problem-set-2": { mr: "M4: PS 2", semi: "M4: PS 2", en: "M4: PS 2" },
};

export function PythagorasModulePills({
  current,
}: {
  current: 1 | 2 | 3 | 4;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
      aria-label="Chapter 2 module switcher"
    >
      {PYTHAGORAS_MODULES.map((mod) => {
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
                ? "bg-teal-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            )}
          >
            {label}
          </Link>
        );
      })}

      <Link
        href="/books/geometry/pythagoras/#challenge"
        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 hover:bg-amber-100 transition ml-auto"
      >
        <Sparkles className="h-3 w-3" />
        {t({ mr: "गेम", semi: "Game", en: "Game" })}
      </Link>
    </div>
  );
}
