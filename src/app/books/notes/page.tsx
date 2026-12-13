"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, FileCheck2, ShieldCheck, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";

export default function ExamNotesLandingPage() {
  const { t } = useLanguage();

  return (
    <AppShell
      title={t({
        mr: "बोर्ड परीक्षा नोट्स",
        semi: "SSC Exam Notes",
        en: "SSC Exam Notes",
      })}
    >
      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t({ mr: "पुस्तके", semi: "Back to Books", en: "Back to Books" })}
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-white">
            <ShieldCheck className="h-3 w-3 text-emerald-400" />
            Web-Only • No PDF
          </span>
        </div>

        <div className="space-y-1">
          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "SSC बोर्ड हाय-प्रोबॅबिलिटी नोट्स",
              semi: "SSC Board High-Probability Exam Notes",
              en: "SSC Board High-Probability Exam Notes",
            })}
          </h1>
          <p className="text-xs text-slate-500">
            {t({
              mr: "गणित भाग १ (बीजगणित) किंवा भाग २ (भूमिती) चे प्रकरणनिहाय नोट्स निवडा.",
              semi: "Choose Mathematics Part I (Algebra) or Part II (Geometry) chapter-wise notes.",
              en: "Pick Mathematics Part I (Algebra) or Part II (Geometry) chapter-wise notes.",
            })}
          </p>
        </div>

        <div className="space-y-3">
          <Link href="/books/notes/algebra" className="block group">
            <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
              <div className="bg-gradient-to-br from-indigo-700 via-blue-700 to-sky-600 p-5 text-white">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                      {t({ mr: "गणित भाग - १", semi: "Mathematics Part - I", en: "Mathematics Part - I" })}
                    </span>
                    <h2 className="text-lg font-extrabold">
                      {t({
                        mr: "बीजगणित परीक्षा नोट्स (६ प्रकरणे)",
                        semi: "Algebra Exam Notes (6 Chapters)",
                        en: "Algebra Exam Notes (6 Chapters)",
                      })}
                    </h2>
                    <p className="text-xs text-white/90">
                      Cramer&apos;s Rule, Quadratic Δ, A.P., GST/Shares, Probability &amp; Statistics
                    </p>
                  </div>
                  <FileCheck2 className="h-6 w-6 shrink-0 text-white/90" />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2 py-0.5 text-[10px]">
                    <Sparkles className="h-3 w-3" /> Ch. 1 Free • Ch. 2–6 Pro
                  </span>
                  <span className="inline-flex items-center gap-1">
                    {t({ mr: "नोट्स पहा", semi: "Open Part I Notes", en: "Open Part I Notes" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/books/notes/geometry" className="block group">
            <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
              <div className="bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-600 p-5 text-white">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                      {t({ mr: "गणित भाग - २", semi: "Mathematics Part - II", en: "Mathematics Part - II" })}
                    </span>
                    <h2 className="text-lg font-extrabold">
                      {t({
                        mr: "भूमिती परीक्षा नोट्स (७ प्रकरणे)",
                        semi: "Geometry Exam Notes (7 Chapters)",
                        en: "Geometry Exam Notes (7 Chapters)",
                      })}
                    </h2>
                    <p className="text-xs text-white/90">
                      BPT &amp; Pythagoras Proofs, Circle Theorems, Constructions, Trig &amp; Frustum
                    </p>
                  </div>
                  <FileCheck2 className="h-6 w-6 shrink-0 text-white/90" />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] text-slate-950">
                    <Sparkles className="h-3 w-3" /> Ch. 1 Free • Ch. 2–7 Pro
                  </span>
                  <span className="inline-flex items-center gap-1">
                    {t({ mr: "नोट्स पहा", semi: "Open Part II Notes", en: "Open Part II Notes" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
