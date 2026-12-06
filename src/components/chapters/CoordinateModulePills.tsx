"use client";

import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { COORDINATE_MODULES } from "@/data/chapters/coordinate";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHORT_LABELS: Record<string, { mr: string; semi: string; en: string }> = {
  "distance-formula": { mr: "M1: अंतर (5.1)", semi: "M1: Distance", en: "M1: Distance" },
  "section-centroid": { mr: "M2: विभाजन 5.2", semi: "M2: Section", en: "M2: Section" },
  "slope-of-line": { mr: "M3: चढ (5.3)", semi: "M3: Slope", en: "M3: Slope" },
  "problem-set-5": { mr: "M4: PS 5", semi: "M4: PS 5", en: "M4: PS 5" },
};

export function CoordinateModulePills({
  current,
}: {
  current: 1 | 2 | 3 | 4;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden"
      aria-label="Chapter 5 module switcher"
    >
      {COORDINATE_MODULES.map((mod) => {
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
        href="/books/geometry/coordinate-geometry/#challenge"
        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 transition ml-auto"
      >
        <Sparkles className="h-3 w-3" />
        {t({ mr: "गेम", semi: "Game", en: "Game" })}
      </Link>
    </div>
  );
}
