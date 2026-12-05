"use client";

import dynamic from "next/dynamic";
import type { TrigElevationStageProps } from "./TrigElevationStage";

const TrigElevationStageDynamic = dynamic(
  () => import("./TrigElevationStage").then((mod) => mod.TrigElevationStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Elevation &amp; Depression Scene...
      </div>
    ),
  }
);

export function TrigElevationStageLoader(props: TrigElevationStageProps) {
  return <TrigElevationStageDynamic {...props} />;
}
