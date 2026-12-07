"use client";

import dynamic from "next/dynamic";
import type { FpGstInvoiceStageProps } from "@/components/three/algebra/FpGstInvoiceStage";

const FpGstInvoiceStage = dynamic(
  () =>
    import("@/components/three/algebra/FpGstInvoiceStage").then(
      (m) => m.FpGstInvoiceStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] sm:h-[420px] w-full items-center justify-center rounded-2xl border border-cyan-200/80 bg-gradient-to-b from-slate-900 via-cyan-950/60 to-slate-900 text-xs font-semibold text-cyan-200">
        Loading 3D GST &amp; Invoice Lab…
      </div>
    ),
  }
);

export function FpGstInvoiceStageLoader(props: FpGstInvoiceStageProps) {
  return <FpGstInvoiceStage {...props} />;
}
