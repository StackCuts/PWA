"use client";

import dynamic from "next/dynamic";
import type { TrigApplicationsStageProps } from "./TrigApplicationsStage";

const TrigApplicationsStageDynamic = dynamic(
  () => import("./TrigApplicationsStage").then((mod) => mod.TrigApplicationsStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Word Problems Stage...
      </div>
    ),
  }
);

export function TrigApplicationsStageLoader(props: TrigApplicationsStageProps) {
  return <TrigApplicationsStageDynamic {...props} />;
}
