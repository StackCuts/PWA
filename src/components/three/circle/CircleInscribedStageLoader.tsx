"use client";

import dynamic from "next/dynamic";
import type { CircleInscribedStageProps } from "./CircleInscribedStage";

const CircleInscribedStage = dynamic(
  () =>
    import("./CircleInscribedStage").then((m) => m.CircleInscribedStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-sky-200/80 bg-slate-900 text-xs font-semibold text-sky-300">
        Loading 3D Circle Angle Lab...
      </div>
    ),
  }
);

export function CircleInscribedStageLoader(props: CircleInscribedStageProps) {
  return <CircleInscribedStage {...props} />;
}
