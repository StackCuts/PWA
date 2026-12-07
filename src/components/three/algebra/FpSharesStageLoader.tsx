"use client";

import dynamic from "next/dynamic";
import type { FpSharesStageProps } from "@/components/three/algebra/FpSharesStage";

const FpSharesStage = dynamic(
  () =>
    import("@/components/three/algebra/FpSharesStage").then(
      (m) => m.FpSharesStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-cyan-200/80 bg-gradient-to-b from-slate-900 via-teal-950/60 to-slate-900 text-xs font-semibold text-emerald-200">
        Loading 3D Shares &amp; Dividend Lab…
      </div>
    ),
  }
);

export function FpSharesStageLoader(props: FpSharesStageProps) {
  return <FpSharesStage {...props} />;
}
