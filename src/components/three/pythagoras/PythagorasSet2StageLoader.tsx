"use client";

import dynamic from "next/dynamic";
import type { PythagorasSet2StageProps } from "./PythagorasSet2Stage";

const PythagorasSet2StageDynamic = dynamic(
  () =>
    import("./PythagorasSet2Stage").then(
      (mod) => mod.PythagorasSet2Stage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Problem Set 2 Lab...
      </div>
    ),
  }
);

export function PythagorasSet2StageLoader(props: PythagorasSet2StageProps) {
  return <PythagorasSet2StageDynamic {...props} />;
}
