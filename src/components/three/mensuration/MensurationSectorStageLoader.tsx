"use client";

import dynamic from "next/dynamic";
import type { MensurationSectorStageProps } from "./MensurationSectorStage";

const MensurationSectorStageDynamic = dynamic(
  () => import("./MensurationSectorStage").then((mod) => mod.MensurationSectorStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Sector &amp; Arc Disc...
      </div>
    ),
  }
);

export function MensurationSectorStageLoader(props: MensurationSectorStageProps) {
  return <MensurationSectorStageDynamic {...props} />;
}
