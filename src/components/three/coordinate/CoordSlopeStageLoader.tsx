"use client";

import dynamic from "next/dynamic";
import type { CoordSlopeStageProps } from "./CoordSlopeStage";

const DynamicCoordSlopeStage = dynamic(
  () => import("./CoordSlopeStage").then((mod) => mod.CoordSlopeStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-indigo-200/80 bg-slate-900 text-xs font-bold text-indigo-300 animate-pulse">
        Loading 3D Slope Plane...
      </div>
    ),
  }
);

export function CoordSlopeStageLoader(props: CoordSlopeStageProps) {
  return <DynamicCoordSlopeStage {...props} />;
}
