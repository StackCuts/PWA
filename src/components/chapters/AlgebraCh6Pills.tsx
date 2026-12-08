"use client";

import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { ALGEBRA_CH6_MODULES } from "@/data/chapters/statistics";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHORT_LABELS: Record<string, { mr: string; semi: string; en: string }> = {
  "grouped-mean": {
    mr: "M1: वर्गीकृत मध्य (6.1)",
    semi: "M1: Grouped Mean (6.1)",
    en: "M1: Mean & PS 6.1",
  },
  "median-mode": {
    mr: "M2: मध्यक व बहुलक (6.2–6.3)",
    semi: "M2: Median & Mode (6.2–6.3)",
    en: "M2: Median & Mode",
  },
  "histogram-polygon": {
    mr: "M3: आयतालेख व बहुभुज (6.4–6.5)",
    semi: "M3: Histogram & Polygon (6.4–6.5)",
    en: "M3: Graphs (6.4–6.5)",
  },
  "pie-misc-6": {
    mr: "M4: वृत्तालेख व संकीर्ण ६",
    semi: "M4: Pie (6.6) & Misc-6",
    en: "M4: Pie & Misc-6",
  },
};

export function AlgebraCh6Pills({
  current,
}: {
  current: 1 | 2 | 3 | 4;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden"
      aria-label="Algebra Chapter 6 module switcher"
    >
      {ALGEBRA_CH6_MODULES.map((mod) => {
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
                ? "border-teal-700 bg-teal-700 text-white shadow-xs"
                : "border-teal-200 bg-teal-50/70 text-teal-900 hover:bg-teal-100"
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
