"use client";

import dynamic from "next/dynamic";
import type { CircleTangentStageProps } from "./CircleTangentStage";

const CircleTangentStage = dynamic(
  () =>
    import("./CircleTangentStage").then((m) => m.CircleTangentStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-sky-200/80 bg-slate-900 text-xs font-semibold text-sky-300">
        Loading 3D Circle Lab...
      </div>
    ),
  }
);

export function CircleTangentStageLoader(props: CircleTangentStageProps) {
  return <CircleTangentStage {...props} />;
}
