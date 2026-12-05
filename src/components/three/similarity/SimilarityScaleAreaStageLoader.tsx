"use client";

import dynamic from "next/dynamic";
import type { SimilarityScaleAreaStageProps } from "./SimilarityScaleAreaStage";

const SimilarityScaleAreaStageDynamic = dynamic(
  () =>
    import("./SimilarityScaleAreaStage").then(
      (mod) => mod.SimilarityScaleAreaStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Similar Areas Lab...
      </div>
    ),
  }
);

export function SimilarityScaleAreaStageLoader(
  props: SimilarityScaleAreaStageProps
) {
  return <SimilarityScaleAreaStageDynamic {...props} />;
}
