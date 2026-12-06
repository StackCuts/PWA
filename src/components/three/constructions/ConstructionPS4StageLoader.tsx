"use client";

import dynamic from "next/dynamic";
import type { ConstructionPS4StageProps } from "./ConstructionPS4Stage";

const ConstructionPS4Stage = dynamic(
  () =>
    import("./ConstructionPS4Stage").then(
      (m) => m.ConstructionPS4Stage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-amber-200/80 bg-slate-900 text-xs font-semibold text-amber-300">
        Loading 3D Problem Set 4 Lab...
      </div>
    ),
  }
);

export function ConstructionPS4StageLoader(
  props: ConstructionPS4StageProps
) {
  return <ConstructionPS4Stage {...props} />;
}
