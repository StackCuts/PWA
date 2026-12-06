"use client";

import dynamic from "next/dynamic";
import type { CircleSet3StageProps } from "./CircleSet3Stage";

const CircleSet3Stage = dynamic(
  () => import("./CircleSet3Stage").then((m) => m.CircleSet3Stage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-sky-200/80 bg-slate-900 text-xs font-semibold text-sky-300">
        Loading 3D Problem Set 3 HOTS Lab...
      </div>
    ),
  }
);

export function CircleSet3StageLoader(props: CircleSet3StageProps) {
  return <CircleSet3Stage {...props} />;
}
