"use client";

import dynamic from "next/dynamic";
import type { ConstructionFromOutsideStageProps } from "./ConstructionFromOutsideStage";

const ConstructionFromOutsideStage = dynamic(
  () =>
    import("./ConstructionFromOutsideStage").then(
      (m) => m.ConstructionFromOutsideStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-amber-200/80 bg-slate-900 text-xs font-semibold text-amber-300">
        Loading 3D External Tangents Lab...
      </div>
    ),
  }
);

export function ConstructionFromOutsideStageLoader(
  props: ConstructionFromOutsideStageProps
) {
  return <ConstructionFromOutsideStage {...props} />;
}
