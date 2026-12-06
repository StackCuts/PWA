"use client";

import dynamic from "next/dynamic";
import type { CoordSectionStageProps } from "./CoordSectionStage";

const CoordSectionStage = dynamic(
  () => import("./CoordSectionStage").then((m) => m.CoordSectionStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-indigo-200/80 bg-slate-900 text-xs font-semibold text-indigo-300">
        Loading 3D Section & Centroid Lab...
      </div>
    ),
  }
);

export function CoordSectionStageLoader(props: CoordSectionStageProps) {
  return <CoordSectionStage {...props} />;
}
