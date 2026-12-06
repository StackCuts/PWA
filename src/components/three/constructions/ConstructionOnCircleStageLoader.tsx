"use client";

import dynamic from "next/dynamic";
import type { ConstructionOnCircleStageProps } from "./ConstructionOnCircleStage";

const ConstructionOnCircleStage = dynamic(
  () =>
    import("./ConstructionOnCircleStage").then(
      (m) => m.ConstructionOnCircleStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-amber-200/80 bg-slate-900 text-xs font-semibold text-amber-300">
        Loading 3D Tangent Construction Lab...
      </div>
    ),
  }
);

export function ConstructionOnCircleStageLoader(
  props: ConstructionOnCircleStageProps
) {
  return <ConstructionOnCircleStage {...props} />;
}
