"use client";

import dynamic from "next/dynamic";
import type { QuadSquareStageProps } from "@/components/three/algebra/QuadSquareStage";

const QuadSquareStage = dynamic(
  () =>
    import("@/components/three/algebra/QuadSquareStage").then(
      (m) => m.QuadSquareStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-slate-900 via-blue-950/65 to-slate-900 text-xs font-semibold text-blue-200">
        Loading 3D Square &amp; Factor Lab…
      </div>
    ),
  }
);

export function QuadSquareStageLoader(props: QuadSquareStageProps) {
  return <QuadSquareStage {...props} />;
}
