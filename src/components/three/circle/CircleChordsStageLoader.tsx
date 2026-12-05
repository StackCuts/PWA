"use client";

import dynamic from "next/dynamic";
import type { CircleChordsStageProps } from "./CircleChordsStage";

const CircleChordsStage = dynamic(
  () => import("./CircleChordsStage").then((m) => m.CircleChordsStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-sky-200/80 bg-slate-900 text-xs font-semibold text-sky-300">
        Loading 3D Chord &amp; Secant Lab...
      </div>
    ),
  }
);

export function CircleChordsStageLoader(props: CircleChordsStageProps) {
  return <CircleChordsStage {...props} />;
}
