"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LearnRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/home");
  }, [router]);

  return (
    <div className="min-h-dvh flex items-center justify-center bg-slate-50 text-xs font-semibold text-slate-500">
      Opening Home...
    </div>
  );
}
