"use client";

import dynamic from "next/dynamic";
import type { FpTradingChainStageProps } from "@/components/three/algebra/FpTradingChainStage";

const FpTradingChainStage = dynamic(
  () =>
    import("@/components/three/algebra/FpTradingChainStage").then(
      (m) => m.FpTradingChainStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-cyan-200/80 bg-gradient-to-b from-slate-900 via-teal-950/60 to-slate-900 text-xs font-semibold text-emerald-200">
        Loading 3D Trading Chain &amp; ITC Lab…
      </div>
    ),
  }
);

export function FpTradingChainStageLoader(props: FpTradingChainStageProps) {
  return <FpTradingChainStage {...props} />;
}
