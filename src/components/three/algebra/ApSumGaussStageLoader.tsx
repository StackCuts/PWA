"use client";

import dynamic from "next/dynamic";
import type { ApSumGaussStageProps } from "@/components/three/algebra/ApSumGaussStage";

const ApSumGaussStage = dynamic(
  () =>
    import("@/components/three/algebra/ApSumGaussStage").then(
      (m) => m.ApSumGaussStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-sky-200/80 bg-gradient-to-b from-slate-900 via-emerald-950/55 to-slate-900 text-xs font-semibold text-emerald-200">
        Loading 3D Gauss Sum Lab…
      </div>
    ),
  }
);

export function ApSumGaussStageLoader(props: ApSumGaussStageProps) {
  return <ApSumGaussStage {...props} />;
}
