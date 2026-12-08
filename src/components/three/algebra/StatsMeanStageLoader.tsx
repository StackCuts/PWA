"use client";

import dynamic from "next/dynamic";
import type { StatsMeanStageProps } from "@/components/three/algebra/StatsMeanStage";

const StatsMeanStage = dynamic(
  () =>
    import("@/components/three/algebra/StatsMeanStage").then(
      (m) => m.StatsMeanStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-teal-200/80 bg-gradient-to-b from-slate-900 via-teal-950/60 to-slate-900 text-xs font-semibold text-teal-200">
        Loading 3D Grouped Mean Lab…
      </div>
    ),
  }
);

export function StatsMeanStageLoader(props: StatsMeanStageProps) {
  return <StatsMeanStage {...props} />;
}
