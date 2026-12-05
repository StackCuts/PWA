"use client";

import dynamic from "next/dynamic";
import type { PythagorasTripletStageProps } from "./PythagorasTripletStage";

const PythagorasTripletStageDynamic = dynamic(
  () =>
    import("./PythagorasTripletStage").then(
      (mod) => mod.PythagorasTripletStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Pythagoras Lab...
      </div>
    ),
  }
);

export function PythagorasTripletStageLoader(
  props: PythagorasTripletStageProps
) {
  return <PythagorasTripletStageDynamic {...props} />;
}
