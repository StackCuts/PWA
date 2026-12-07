"use client";

import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { ALGEBRA_CH4_MODULES } from "@/data/chapters/financial-planning";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHORT_LABELS: Record<string, { mr: string; semi: string; en: string }> = {
  "gst-invoice": {
    mr: "M1: GST व बीजक (4.1)",
    semi: "M1: GST & Invoice (4.1)",
    en: "M1: GST & Invoice (4.1)",
  },
  "trading-chain-itc": {
    mr: "M2: साखळी व ITC (4.2)",
    semi: "M2: Chain & ITC (4.2)",
    en: "M2: Chain & ITC (4.2)",
  },
  "shares-dividend": {
    mr: "M3: शेअर्स व लाभांश (4.3)",
    semi: "M3: Shares & RoR (4.3)",
    en: "M3: Shares & RoR (4.3)",
  },
  "brokerage-mf-ps4b": {
    mr: "M4: दलाली, MF व 4B",
    semi: "M4: Broker, MF & 4B",
    en: "M4: Broker, MF & 4B",
  },
};

export function AlgebraCh4Pills({
  current,
}: {
  current: 1 | 2 | 3 | 4;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden"
      aria-label="Algebra Chapter 4 module switcher"
    >
      {ALGEBRA_CH4_MODULES.map((mod) => {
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
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition shrink-0",
              active
                ? "bg-cyan-700 text-white shadow-xs"
                : "border border-cyan-200 bg-cyan-50/70 text-cyan-800 hover:bg-cyan-100"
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
