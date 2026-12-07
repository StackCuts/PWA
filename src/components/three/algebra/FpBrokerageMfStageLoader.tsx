"use client";

import dynamic from "next/dynamic";
import type { FpBrokerageMfStageProps } from "@/components/three/algebra/FpBrokerageMfStage";

const FpBrokerageMfStage = dynamic(
  () =>
    import("@/components/three/algebra/FpBrokerageMfStage").then(
      (m) => m.FpBrokerageMfStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-cyan-200/80 bg-gradient-to-b from-slate-900 via-teal-950/60 to-slate-900 text-xs font-semibold text-emerald-200">
        Loading 3D Brokerage, Mutual Fund &amp; SIP Lab…
      </div>
    ),
  }
);

export function FpBrokerageMfStageLoader(props: FpBrokerageMfStageProps) {
  return <FpBrokerageMfStage {...props} />;
}
