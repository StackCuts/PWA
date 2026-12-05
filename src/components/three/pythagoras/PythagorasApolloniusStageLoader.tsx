"use client";

import dynamic from "next/dynamic";
import type { PythagorasApolloniusStageProps } from "./PythagorasApolloniusStage";

const PythagorasApolloniusStageDynamic = dynamic(
  () =>
    import("./PythagorasApolloniusStage").then(
      (mod) => mod.PythagorasApolloniusStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Apollonius Lab...
      </div>
    ),
  }
);

export function PythagorasApolloniusStageLoader(
  props: PythagorasApolloniusStageProps
) {
  return <PythagorasApolloniusStageDynamic {...props} />;
}
