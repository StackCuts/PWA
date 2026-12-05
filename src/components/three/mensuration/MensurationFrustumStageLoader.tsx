"use client";

import dynamic from "next/dynamic";
import type { MensurationFrustumStageProps } from "./MensurationFrustumStage";

const MensurationFrustumStageDynamic = dynamic(
  () => import("./MensurationFrustumStage").then((mod) => mod.MensurationFrustumStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Frustum Explorer...
      </div>
    ),
  }
);

export function MensurationFrustumStageLoader(props: MensurationFrustumStageProps) {
  return <MensurationFrustumStageDynamic {...props} />;
}
