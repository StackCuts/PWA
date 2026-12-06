"use client";

import dynamic from "next/dynamic";
import type { AlgApplicationsStageProps } from "@/components/three/algebra/AlgApplicationsStage";

const AlgApplicationsStage = dynamic(
  () =>
    import("@/components/three/algebra/AlgApplicationsStage").then(
      (m) => m.AlgApplicationsStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-slate-900 via-blue-950/65 to-slate-900 text-xs font-semibold text-blue-200">
        Loading 3D Applications &amp; River Boat Lab…
      </div>
    ),
  }
);

export function AlgApplicationsStageLoader(props: AlgApplicationsStageProps) {
  return <AlgApplicationsStage {...props} />;
}
