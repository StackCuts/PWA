"use client";

import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { CIRCLE_MODULES } from "@/data/chapters/circle";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHORT_LABELS: Record<string, { mr: string; semi: string; en: string }> = {
  "tangents-touching": { mr: "M1: 3.1–3.2", semi: "M1: 3.1–3.2", en: "M1: 3.1–3.2" },
  "arcs-inscribed": { mr: "M2: 3.3–3.4", semi: "M2: 3.3–3.4", en: "M2: 3.3–3.4" },
  "tangent-secant-chords": { mr: "M3: 3.5", semi: "M3: 3.5", en: "M3: 3.5" },
  "problem-set-3": { mr: "M4: PS 3", semi: "M4: PS 3", en: "M4: PS 3" },
};

export function CircleModulePills({
  current,
}: {
  current: 1 | 2 | 3 | 4;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden"
      aria-label="Chapter 3 module switcher"
    >
      {CIRCLE_MODULES.map((mod) => {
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
                ? "bg-sky-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            )}
          >
            {label}
          </Link>
        );
      })}

      <Link
        href="/books/geometry/circle/#challenge"
        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 hover:bg-amber-100 transition ml-auto"
      >
        <Sparkles className="h-3 w-3" />
        {t({ mr: "गेम", semi: "Game", en: "Game" })}
      </Link>
    </div>
  );
}
