"use client";

import dynamic from "next/dynamic";
import type { AlgEliminationStageProps } from "./AlgEliminationStage";

const DynamicAlgEliminationStage = dynamic(
  () =>
    import("./AlgEliminationStage").then((mod) => mod.AlgEliminationStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-indigo-200/80 bg-slate-900 text-xs font-bold text-blue-300 animate-pulse">
        Loading 3D Equation Balance...
      </div>
    ),
  }
);

export function AlgEliminationStageLoader(props: AlgEliminationStageProps) {
  return <DynamicAlgEliminationStage {...props} />;
}
