"use client";

import dynamic from "next/dynamic";
import type { AlgGraphStageProps } from "@/components/three/algebra/AlgGraphStage";

const AlgGraphStage = dynamic(
  () =>
    import("@/components/three/algebra/AlgGraphStage").then(
      (m) => m.AlgGraphStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-slate-900 via-blue-950/65 to-slate-900 text-xs font-semibold text-blue-200">
        Loading 3D Coordinate Graph Lab…
      </div>
    ),
  }
);

export function AlgGraphStageLoader(props: AlgGraphStageProps) {
  return <AlgGraphStage {...props} />;
}
