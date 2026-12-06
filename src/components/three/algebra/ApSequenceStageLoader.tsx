"use client";

import dynamic from "next/dynamic";
import type { ApSequenceStageProps } from "@/components/three/algebra/ApSequenceStage";

const ApSequenceStage = dynamic(
  () =>
    import("@/components/three/algebra/ApSequenceStage").then(
      (m) => m.ApSequenceStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-sky-200/80 bg-gradient-to-b from-slate-900 via-sky-950/65 to-slate-900 text-xs font-semibold text-sky-200">
        Loading 3D Sequence &amp; Staircase Lab…
      </div>
    ),
  }
);

export function ApSequenceStageLoader(props: ApSequenceStageProps) {
  return <ApSequenceStage {...props} />;
}
