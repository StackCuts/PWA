"use client";

import dynamic from "next/dynamic";
import type { CoordProblemSet5StageProps } from "./CoordProblemSet5Stage";

const DynamicCoordProblemSet5Stage = dynamic(
  () =>
    import("./CoordProblemSet5Stage").then((mod) => mod.CoordProblemSet5Stage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-indigo-200/80 bg-slate-900 text-xs font-bold text-indigo-300 animate-pulse">
        Loading 3D Problem Set 5 Arena...
      </div>
    ),
  }
);

export function CoordProblemSet5StageLoader(props: CoordProblemSet5StageProps) {
  return <DynamicCoordProblemSet5Stage {...props} />;
}
