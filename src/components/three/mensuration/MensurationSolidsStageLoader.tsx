"use client";

import dynamic from "next/dynamic";
import type { MensurationSolidsStageProps } from "./MensurationSolidsStage";

const MensurationSolidsStageDynamic = dynamic(
  () => import("./MensurationSolidsStage").then((mod) => mod.MensurationSolidsStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Mensuration Solids...
      </div>
    ),
  }
);

export function MensurationSolidsStageLoader(props: MensurationSolidsStageProps) {
  return <MensurationSolidsStageDynamic {...props} />;
}
