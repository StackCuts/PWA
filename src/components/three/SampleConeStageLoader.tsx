"use client";

import dynamic from "next/dynamic";
import type { SampleConeStageProps } from "./SampleConeStage";

const SampleConeStageDynamic = dynamic(
  () => import("./SampleConeStage").then((mod) => mod.SampleConeStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Stage...
      </div>
    ),
  }
);

export function SampleConeStageLoader(props: SampleConeStageProps) {
  return <SampleConeStageDynamic {...props} />;
}
