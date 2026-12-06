"use client";

import dynamic from "next/dynamic";
import type { ConstructionTriangleStageProps } from "./ConstructionTriangleStage";

const ConstructionTriangleStage = dynamic(
  () =>
    import("./ConstructionTriangleStage").then(
      (m) => m.ConstructionTriangleStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-amber-200/80 bg-slate-900 text-xs font-semibold text-amber-300">
        Loading 3D Compass Construction Lab...
      </div>
    ),
  }
);

export function ConstructionTriangleStageLoader(
  props: ConstructionTriangleStageProps
) {
  return <ConstructionTriangleStage {...props} />;
}
