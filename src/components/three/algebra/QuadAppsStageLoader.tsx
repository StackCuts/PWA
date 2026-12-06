"use client";

import dynamic from "next/dynamic";
import type { QuadAppsStageProps } from "@/components/three/algebra/QuadAppsStage";

const QuadAppsStage = dynamic(
  () =>
    import("@/components/three/algebra/QuadAppsStage").then(
      (m) => m.QuadAppsStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-slate-900 via-blue-950/65 to-slate-900 text-xs font-semibold text-blue-200">
        Loading 3D Word Applications &amp; PS 2 Lab…
      </div>
    ),
  }
);

export function QuadAppsStageLoader(props: QuadAppsStageProps) {
  return <QuadAppsStage {...props} />;
}
