"use client";

import dynamic from "next/dynamic";
import type { ProbFormulaStageProps } from "@/components/three/algebra/ProbFormulaStage";

const ProbFormulaStage = dynamic(
  () =>
    import("@/components/three/algebra/ProbFormulaStage").then(
      (m) => m.ProbFormulaStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-violet-200/80 bg-gradient-to-b from-slate-900 via-violet-950/60 to-slate-900 text-xs font-semibold text-violet-200">
        Loading 3D Probability Formula &amp; PS 5 Lab…
      </div>
    ),
  }
);

export function ProbFormulaStageLoader(props: ProbFormulaStageProps) {
  return <ProbFormulaStage {...props} />;
}
