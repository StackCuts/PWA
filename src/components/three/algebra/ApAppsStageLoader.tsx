"use client";

import dynamic from "next/dynamic";
import type { ApAppsStageProps } from "@/components/three/algebra/ApAppsStage";

const ApAppsStage = dynamic(
  () =>
    import("@/components/three/algebra/ApAppsStage").then(
      (m) => m.ApAppsStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-sky-200/80 bg-gradient-to-b from-slate-900 via-sky-950/65 to-slate-900 text-xs font-semibold text-sky-200">
        Loading 3D A.P. Applications Lab…
      </div>
    ),
  }
);

export function ApAppsStageLoader(props: ApAppsStageProps) {
  return <ApAppsStage {...props} />;
}
