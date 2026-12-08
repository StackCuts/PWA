"use client";

import dynamic from "next/dynamic";
import type { ProbSampleSpaceStageProps } from "@/components/three/algebra/ProbSampleSpaceStage";

const ProbSampleSpaceStage = dynamic(
  () =>
    import("@/components/three/algebra/ProbSampleSpaceStage").then(
      (m) => m.ProbSampleSpaceStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-violet-200/80 bg-gradient-to-b from-slate-900 via-violet-950/60 to-slate-900 text-xs font-semibold text-violet-200">
        Loading 3D Sample Space Lab…
      </div>
    ),
  }
);

export function ProbSampleSpaceStageLoader(props: ProbSampleSpaceStageProps) {
  return <ProbSampleSpaceStage {...props} />;
}
