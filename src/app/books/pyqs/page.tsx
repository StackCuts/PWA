"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Crown,
  FileText,
  Lock,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { isProUser, isPyqUnlocked } from "@/lib/access";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { LIVE_PYQ_PAPER_IDS, PYQ_SCORE_META, SSC_PYQ_VAULT } from "@/lib/pyqs/vault";
import { computePaperScore, usePyqPaperMarks, usePyqProgress } from "@/lib/pyqs/progress";
import type { PyqSubject, PyqYear } from "@/lib/pyqs/types";
import { PRICING_CONFIG } from "@/lib/site-config";

const YEAR_OPTIONS: ("all" | PyqYear)[] = ["all", 2026, 2025, 2024, 2023, 2022];

export default function PyqsHubPage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const proActive = isProUser(stage);
  const { practicedIds, isPracticed } = usePyqProgress();
  const { allMarks } = usePyqPaperMarks();

  const [selectedYear, setSelectedYear] = useState<"all" | PyqYear>("all");
  const [selectedSubject, setSelectedSubject] = useState<"all" | PyqSubject>("all");

  const filtered = SSC_PYQ_VAULT.filter((item) => {
    if (selectedYear !== "all" && item.year !== selectedYear) return false;
    if (selectedSubject !== "all" && item.subject !== selectedSubject) return false;
    return true;
  });

  const liveCount = LIVE_PYQ_PAPER_IDS.length;
  const totalCount = SSC_PYQ_VAULT.length;

  return (
    <AppShell backHref="/books" title="SSC Board PYQs">
      <div className="space-y-4 p-4 pb-8">
        {/* Vault Hero Banner */}
        <Card className="overflow-hidden border-0 shadow-md">
          <div className="bg-gradient-to-br from-emerald-800 via-teal-700 to-cyan-600 p-5 text-white relative overflow-hidden">
            <div className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rounded-full border-[12px] border-white/10" />
            <div className="relative z-10 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                  <Sparkles className="h-3 w-3" />
                  SSC Board Vault • 2022–2026
                </span>
                <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
                  {liveCount}/{totalCount}{" "}
                  {t({ mr: "पेपर लाइव्ह", semi: "Live", en: "Live" })}
                </span>
              </div>

              <h1 className="text-xl font-extrabold tracking-tight">
                {t({
                  mr: "SSC बोर्ड मागील ५ वर्षांच्या प्रश्नपत्रिका",
                  semi: "SSC Board PYQs (2022–2026)",
                  en: "SSC Board PYQs (2022–2026)",
                })}
              </h1>
              <p className="text-xs leading-relaxed text-white/90">
                {t({
                  mr: "अधिकृत मार्च बोर्ड पेपर्स • ४० गुण पॅटर्न • स्टेप-बाय-स्टेप उत्तरे, गुण विभागणी आणि मराठी + इंग्रजी माध्यम.",
                  semi: "Official March Board Papers • 40 Marks • Step-by-step solutions, marking scheme & Marathi/English support.",
                  en: "Official March Board Papers • 40 Marks format • Step-by-step solutions, marking schemes & bilingual support.",
                })}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3 text-[11px] font-bold text-white/95">
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3.5 w-3.5" />
                  {practicedIds.length}/{liveCount}{" "}
                  {t({ mr: "पेपर सराव पूर्ण", semi: "Practiced", en: "Practiced" })}
                </span>
                <span>•</span>
                <span>
                  {t({ mr: "२ तासांचा टेस्ट मोड", semi: "2h Exam Mode", en: "2h Exam Mode" })}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Year Filter Pills */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {YEAR_OPTIONS.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  selectedYear === yr
                    ? "border-emerald-700 bg-emerald-700 text-white shadow-2xs"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {yr === "all"
                  ? t({ mr: "सर्व वर्षे", semi: "All Years", en: "All Years" })
                  : yr}
              </button>
            ))}
          </div>

          {/* Subject Filter */}
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "all", label: { mr: "दोन्ही विषय", semi: "Both", en: "Both" } },
                { id: "algebra", label: { mr: "बीजगणित I", semi: "Algebra I", en: "Algebra I" } },
                { id: "geometry", label: { mr: "भूमिती II", semi: "Geometry II", en: "Geometry II" } },
              ] as const
            ).map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSelectedSubject(sub.id)}
                className={`rounded-xl border py-1.5 text-xs font-bold transition-colors ${
                  selectedSubject === sub.id
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t(sub.label)}
              </button>
            ))}
          </div>
        </div>

        {/* Paper Cards */}
        <div className="space-y-3">
          {filtered.map((paper) => {
            const practiced = isPracticed(paper.id);
            const scoreMeta = PYQ_SCORE_META[paper.id];
            const savedMarks = allMarks[paper.id];
            const scoreSummary =
              scoreMeta && savedMarks
                ? computePaperScore(scoreMeta, savedMarks)
                : null;
            const subjectTag =
              paper.subject === "algebra"
                ? t({ mr: "बीजगणित (भाग १)", semi: "Algebra (Part I)", en: "Algebra (Part I)" })
                : t({ mr: "भूमिती (भाग २)", semi: "Geometry (Part II)", en: "Geometry (Part II)" });

            if (!paper.isLive) {
              return (
                <Card
                  key={paper.id}
                  className="border-slate-200/80 bg-white/75 opacity-85"
                >
                  <CardContent className="flex items-center justify-between gap-3 p-4">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                          {t(paper.session)}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                          {subjectTag}
                        </span>
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                          {t({ mr: "लवकरच येत आहे", semi: "Adding Next", en: "Adding Next" })}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700 truncate">
                        {t(paper.highlights)}
                      </p>
                      {paper.specialNote && (
                        <p className="text-[11px] text-amber-700 font-medium">
                          {t(paper.specialNote)}
                        </p>
                      )}
                    </div>
                    <FileText className="h-5 w-5 shrink-0 text-slate-400" />
                  </CardContent>
                </Card>
              );
            }

            const unlocked = isPyqUnlocked(paper.id, stage);
            const targetHref = unlocked ? `/books/pyqs/${paper.id}` : "/upgrade";

            return (
              <Link
                key={paper.id}
                href={targetHref}
                className="block group"
              >
                <Card
                  className={`overflow-hidden bg-white shadow-sm transition-transform group-hover:-translate-y-0.5 ${
                    unlocked ? "border-emerald-300" : "border-slate-200 hover:border-orange-300"
                  }`}
                >
                  <CardContent className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-lg px-2.5 py-0.5 text-xs font-extrabold text-white ${
                            unlocked ? "bg-emerald-700" : "bg-slate-700"
                          }`}
                        >
                          {t(paper.session)}
                        </span>
                        <span className="rounded-lg bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-800">
                          {subjectTag}
                        </span>
                        {!proActive && unlocked && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                            <Sparkles className="h-3 w-3" />
                            FREE
                          </span>
                        )}
                        {!unlocked && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                            <Lock className="h-3 w-3" />
                            Pro Pass
                          </span>
                        )}
                        {unlocked && practiced && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" />
                            {t({ mr: "सराव पूर्ण", semi: "Practiced", en: "Practiced" })}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {unlocked && scoreSummary && scoreSummary.attemptedCount > 0 && (
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-900 tabular-nums">
                            {scoreSummary.totalScore}/{paper.maxMarks}
                          </span>
                        )}
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-900">
                          {paper.maxMarks} {t({ mr: "गुण", semi: "M", en: "M" })}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-sm font-extrabold text-slate-900">
                        {paper.paperCode}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {t(paper.highlights)}
                      </p>
                    </div>

                    <div
                      className={`flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-bold ${
                        unlocked ? "text-emerald-800" : "text-orange-700"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                        <Clock className="h-3.5 w-3.5" />
                        {paper.durationMinutes === 135
                          ? t({ mr: "२ तास १५ मि. • उत्तरे", semi: "2h 15m • Full Solutions", en: "2h 15m • Full Solutions" })
                          : t({ mr: "२ तास • संपूर्ण उत्तरे", semi: "2 Hrs • Full Solutions", en: "2 Hrs • Full Solutions" })}
                      </span>
                      {unlocked ? (
                        <span className="inline-flex items-center gap-1">
                          {t({ mr: "पेपर उघडा", semi: "Open Paper", en: "Open Paper" })}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <Crown className="h-3.5 w-3.5" />
                          {t({
                            mr: `अनलॉक करा (₹${PRICING_CONFIG.boardRevisionPrice})`,
                            semi: `Unlock (₹${PRICING_CONFIG.boardRevisionPrice})`,
                            en: `Unlock (₹${PRICING_CONFIG.boardRevisionPrice})`,
                          })}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
