"use client";

import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { ALGEBRA_CH5_MODULES } from "@/data/chapters/probability";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHORT_LABELS: Record<string, { mr: string; semi: string; en: string }> = {
  "random-experiment": {
    mr: "M1: प्रयोग व पत्ते (5.1)",
    semi: "M1: Experiment & 52 Cards (5.1)",
    en: "M1: Experiment & 5.1",
  },
  "sample-space": {
    mr: "M2: नमुना अवकाश (5.2)",
    semi: "M2: Sample Space (5.2)",
    en: "M2: Sample Space (5.2)",
  },
  "events-sets": {
    mr: "M3: घटना व संच (5.3)",
    semi: "M3: Events & Sets (5.3)",
    en: "M3: Events (5.3)",
  },
  "probability-ps5": {
    mr: "M4: P(A) व संकीर्ण ५",
    semi: "M4: P(A), 5.4 & PS 5",
    en: "M4: P(A) & PS 5",
  },
};

export function AlgebraCh5Pills({
  current,
}: {
  current: 1 | 2 | 3 | 4;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden"
      aria-label="Algebra Chapter 5 module switcher"
    >
      {ALGEBRA_CH5_MODULES.map((mod) => {
        const active = mod.number === current;
        const label = t(SHORT_LABELS[mod.id] ?? mod.title);

        if (!mod.isReady) {
          return (
            <span
              key={mod.id}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-400 shrink-0"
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
              "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition shrink-0",
              active
                ? "border-violet-700 bg-violet-700 text-white shadow-xs"
                : "border-violet-200 bg-violet-50/70 text-violet-900 hover:bg-violet-100"
            )}
          >
            {active && <Sparkles className="h-2.5 w-2.5" />}
            {label}
          </Link>
        );
      })}
    </div>
  );
}
