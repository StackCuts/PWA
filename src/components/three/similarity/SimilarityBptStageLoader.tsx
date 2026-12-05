"use client";

import dynamic from "next/dynamic";
import type { SimilarityBptStageProps } from "./SimilarityBptStage";

const SimilarityBptStageDynamic = dynamic(
  () =>
    import("./SimilarityBptStage").then((mod) => mod.SimilarityBptStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D BPT &amp; Angle Bisector Lab...
      </div>
    ),
  }
);

export function SimilarityBptStageLoader(props: SimilarityBptStageProps) {
  return <SimilarityBptStageDynamic {...props} />;
}
