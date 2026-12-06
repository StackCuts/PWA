"use client";

import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { ALGEBRA_CH3_MODULES } from "@/data/chapters/arithmetic-progression";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHORT_LABELS: Record<string, { mr: string; semi: string; en: string }> = {
  "sequence-basics": {
    mr: "M1: क्रमिका व d (3.1)",
    semi: "M1: Sequence & d (3.1)",
    en: "M1: Sequence & d (3.1)",
  },
  "nth-term": {
    mr: "M2: n वे पद tn (3.2)",
    semi: "M2: nth Term tn (3.2)",
    en: "M2: nth Term tn (3.2)",
  },
  "sum-of-terms": {
    mr: "M3: गाऊस बेरीज Sn (3.3)",
    semi: "M3: Gauss Sum Sn (3.3)",
    en: "M3: Gauss Sum Sn (3.3)",
  },
  "applications-ps3": {
    mr: "M4: उपयोजन व संकीर्ण ३",
    semi: "M4: Apps & PS3 (3.4)",
    en: "M4: Apps & PS3 (3.4)",
  },
};

export function AlgebraCh3Pills({
  current,
}: {
  current: 1 | 2 | 3 | 4;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden"
      aria-label="Algebra Chapter 3 module switcher"
    >
      {ALGEBRA_CH3_MODULES.map((mod) => {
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
        href="/books/algebra/arithmetic-progression/#challenge"
        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-800 hover:bg-sky-100 transition"
      >
        <Sparkles className="h-3 w-3" />
        {t({ mr: "60s गेम", semi: "60s Game", en: "60s Game" })}
      </Link>
    </div>
  );
}
