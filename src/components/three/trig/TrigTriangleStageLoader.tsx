"use client";

import dynamic from "next/dynamic";
import type { TrigTriangleStageProps } from "./TrigTriangleStage";

const TrigTriangleStageDynamic = dynamic(
  () => import("./TrigTriangleStage").then((mod) => mod.TrigTriangleStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Triangle...
      </div>
    ),
  }
);

export function TrigTriangleStageLoader(props: TrigTriangleStageProps) {
  return <TrigTriangleStageDynamic {...props} />;
}
