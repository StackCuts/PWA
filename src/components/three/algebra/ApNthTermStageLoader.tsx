"use client";

import dynamic from "next/dynamic";
import type { ApNthTermStageProps } from "@/components/three/algebra/ApNthTermStage";

const ApNthTermStage = dynamic(
  () =>
    import("@/components/three/algebra/ApNthTermStage").then(
      (m) => m.ApNthTermStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-sky-200/80 bg-gradient-to-b from-slate-900 via-indigo-950/65 to-slate-900 text-xs font-semibold text-sky-200">
        Loading 3D nth Term Formula Lab…
      </div>
    ),
  }
);

export function ApNthTermStageLoader(props: ApNthTermStageProps) {
  return <ApNthTermStage {...props} />;
}
