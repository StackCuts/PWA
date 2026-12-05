"use client";

import dynamic from "next/dynamic";
import type { MensurationSegmentStageProps } from "./MensurationSegmentStage";

const MensurationSegmentStageDynamic = dynamic(
  () =>
    import("./MensurationSegmentStage").then(
      (mod) => mod.MensurationSegmentStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Segment &amp; Chord Slicer...
      </div>
    ),
  }
);

export function MensurationSegmentStageLoader(
  props: MensurationSegmentStageProps
) {
  return <MensurationSegmentStageDynamic {...props} />;
}
