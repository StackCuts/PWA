"use client";

import dynamic from "next/dynamic";
import type { CoordDistanceStageProps } from "./CoordDistanceStage";

const CoordDistanceStage = dynamic(
  () => import("./CoordDistanceStage").then((m) => m.CoordDistanceStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-indigo-200/80 bg-slate-900 text-xs font-semibold text-indigo-300">
        Loading 3D Coordinate Distance Lab...
      </div>
    ),
  }
);

export function CoordDistanceStageLoader(props: CoordDistanceStageProps) {
  return <CoordDistanceStage {...props} />;
}
