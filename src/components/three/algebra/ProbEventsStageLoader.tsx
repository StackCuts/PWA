"use client";

import dynamic from "next/dynamic";
import type { ProbEventsStageProps } from "@/components/three/algebra/ProbEventsStage";

const ProbEventsStage = dynamic(
  () =>
    import("@/components/three/algebra/ProbEventsStage").then(
      (m) => m.ProbEventsStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-violet-200/80 bg-gradient-to-b from-slate-900 via-violet-950/60 to-slate-900 text-xs font-semibold text-violet-200">
        Loading 3D Events &amp; Subset Lab…
      </div>
    ),
  }
);

export function ProbEventsStageLoader(props: ProbEventsStageProps) {
  return <ProbEventsStage {...props} />;
}
