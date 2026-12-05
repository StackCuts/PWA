"use client";

import dynamic from "next/dynamic";
import type { SimilarityTestsStageProps } from "./SimilarityTestsStage";

const SimilarityTestsStageDynamic = dynamic(
  () =>
    import("./SimilarityTestsStage").then((mod) => mod.SimilarityTestsStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Similarity Tests Lab...
      </div>
    ),
  }
);

export function SimilarityTestsStageLoader(props: SimilarityTestsStageProps) {
  return <SimilarityTestsStageDynamic {...props} />;
}
