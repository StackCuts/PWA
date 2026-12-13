"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, FileCheck2, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { isProUser } from "@/lib/access";
import { SSC_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { type LiveChapterId, useProgress } from "@/lib/progress-store";
import { LIVE_PYQ_PAPERS, SSC_PYQ_VAULT } from "@/lib/pyqs";
import { usePyqProgress } from "@/lib/pyqs/progress";

export default function BooksPage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const proActive = isProUser(stage);
  const { getChapterSummary } = useProgress();
  const { practicedIds } = usePyqProgress();
  const livePyqCount = LIVE_PYQ_PAPERS.length;
  const totalPyqCount = SSC_PYQ_VAULT.length;
  const practicedPyqCount = practicedIds.filter((id) =>
    LIVE_PYQ_PAPERS.some((p) => p.id === id)
  ).length;
  const pyqPercent =
    livePyqCount > 0 ? Math.round((practicedPyqCount / livePyqCount) * 100) : 0;

  return (
    <AppShell title="Books">
      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Maharashtra State Board (SSC)
          </p>
          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "इयत्ता १० वी गणित पुस्तके",
              semi: "इयत्ता १० वी गणित पुस्तके",
              en: "Class 10th Maths Textbooks",
            })}
          </h1>
          <p className="text-xs text-slate-500">
            {t({
              mr: "गणित भाग १ (बीजगणित), भाग २ (भूमिती) किंवा मागील ५ वर्षांचे बोर्ड पेपर्स निवडा.",
              semi: "Part I (Algebra), Part II (Geometry) किंवा 5-Year Board PYQs निवडा.",
              en: "Choose Mathematics Part I, Part II, or 5-Year SSC Board PYQs.",
            })}
          </p>
        </div>

        <div className="space-y-4 pt-1">
          {SSC_BOOKS.map((book) => {
            const totalModules = book.chapters.reduce(
              (acc, ch) => acc + ch.topicsCount,
              0
            );
            const completedModules = book.chapters.reduce((acc, ch) => {
              const storeId = (
                ch.id === "coordinate-geometry" ? "coordinate" : ch.id
              ) as LiveChapterId;
              return acc + getChapterSummary(storeId).completedCount;
            }, 0);
            const percent =
              totalModules > 0
                ? Math.round((completedModules / totalModules) * 100)
                : 0;

            return (
              <Link
                key={book.id}
                href={`/books/${book.id}`}
                className="block group"
              >
                <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
                  <div
                    className={`bg-gradient-to-br ${book.gradient} p-5 text-white relative overflow-hidden`}
                  >
                    {/* Subtle geometric background decoration */}
                    <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full border-[14px] border-white/10" />
                    <div className="pointer-events-none absolute right-6 top-4 h-12 w-12 rotate-12 rounded-xl border-2 border-white/15" />

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-xs">
                          {t(book.partLabel)}
                        </span>
                        <h2 className="text-xl font-extrabold tracking-tight">
                          {t(book.title)}
                        </h2>
                        <p className="text-xs text-white/85 max-w-sm leading-relaxed">
                          {t(book.description)}
                        </p>
                      </div>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs">
                        <BookOpen className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Book-Level Live Progress Bar */}
                    <div className="relative z-10 mt-4 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-white/90 tabular-nums">
                        <span>
                          {completedModules}/{totalModules}{" "}
                          {t({
                            mr: "मॉड्यूल्स पूर्ण",
                            semi: "Modules Done",
                            en: "Modules Completed",
                          })}
                        </span>
                        <span>{percent}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
                        <div
                          className="h-full rounded-full bg-white transition-all"
                          style={{
                            width: `${completedModules > 0 ? Math.max(8, percent) : 0}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-semibold">
                      <div className="flex flex-wrap items-center gap-2">
                        <span>
                          {book.chapters.length}{" "}
                          {t({
                            mr: "प्रकरणे",
                            semi: "Chapters",
                            en: "Chapters",
                          })}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-bold text-white">
                          <Sparkles className="h-3 w-3" />
                          {proActive
                            ? `${totalModules} ${t({
                                mr: "मॉड्यूल्स अनलॉक",
                                semi: "Modules Unlocked",
                                en: "Modules Unlocked",
                              })}`
                            : t({
                                mr: "Ch. 1 मोफत • Ch. 2+ Pro",
                                semi: "Ch. 1 Free • Ch. 2+ Pro",
                                en: "Ch. 1 Free • Ch. 2+ Pro",
                              })}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-bold shrink-0">
                        {t({
                          mr: "प्रकरणे पहा",
                          semi: "Open Book",
                          en: "Open Book",
                        })}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}

          {/* 3rd Card: SSC Board PYQs (5 Years • 2022–2026) */}
          <Link href="/books/pyqs" className="block group">
            <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
              <div className="bg-gradient-to-br from-emerald-800 via-teal-700 to-cyan-600 p-5 text-white relative overflow-hidden">
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full border-[14px] border-white/10" />
                <div className="pointer-events-none absolute right-6 top-4 h-12 w-12 rotate-12 rounded-xl border-2 border-white/15" />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-xs">
                      {t({
                        mr: "बोर्ड परीक्षा संग्रह • २०२२–२०२६",
                        semi: "Board Exam Vault • 2022–2026",
                        en: "Board Exam Vault • 2022–2026",
                      })}
                    </span>
                    <h2 className="text-xl font-extrabold tracking-tight">
                      {t({
                        mr: "SSC बोर्ड PYQs (५ वर्षे)",
                        semi: "SSC Board PYQs (5 Years)",
                        en: "SSC Board PYQs (5 Years)",
                      })}
                    </h2>
                    <p className="text-xs text-white/85 max-w-sm leading-relaxed">
                      {t({
                        mr: "मार्च २०२२–२०२६ • बीजगणित व भूमिती ४०-गुण बोर्ड पेपर, कृती व पायरी-दर-पायरी उत्तरे.",
                        semi: "March 2022–2026 • Algebra & Geometry 40-mark papers with step solutions & marking scheme.",
                        en: "March 2022–2026 • Algebra & Geometry 40-mark official papers with step-by-step solutions.",
                      })}
                    </p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs">
                    <FileText className="h-5 w-5" />
                  </div>
                </div>

                {/* PYQ Live Progress Bar */}
                <div className="relative z-10 mt-4 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-white/90 tabular-nums">
                    <span>
                      {practicedPyqCount}/{livePyqCount}{" "}
                      {t({
                        mr: "लाइव्ह पेपर सराव पूर्ण",
                        semi: "Live Papers Practiced",
                        en: "Live Papers Practiced",
                      })}
                    </span>
                    <span>{pyqPercent}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-white transition-all"
                      style={{
                        width: `${practicedPyqCount > 0 ? Math.max(8, pyqPercent) : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-semibold">
                  <div className="flex flex-wrap items-center gap-2">
                    <span>
                      5 {t({ mr: "वर्षे", semi: "Years", en: "Years" })}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                      <Sparkles className="h-3 w-3" />
                      {proActive
                        ? `${livePyqCount}/${totalPyqCount} ${t({ mr: "पेपर्स लाइव्ह", semi: "Papers Live", en: "Papers Live" })}`
                        : t({
                            mr: "२०२२ मोफत • २०२३–२६ Pro",
                            semi: "2022 Free • 2023–26 Pro",
                            en: "2022 Free • 2023–26 Pro",
                          })}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold shrink-0">
                    {t({
                      mr: "PYQs पहा",
                      semi: "Open PYQs",
                      en: "Open PYQs",
                    })}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        {/* Dedicated Board Exam Notes Section (Part I & Part II Separate) */}
        <section className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                {t({
                  mr: "हाय-प्रोबॅबिलिटी परीक्षा तयारी",
                  semi: "High-Probability Board Notes",
                  en: "High-Probability Exam Notes",
                })}
              </p>
              <h2 className="text-base font-extrabold text-slate-900">
                {t({
                  mr: "बोर्ड परीक्षा नोट्स (भाग १ व भाग २ स्वतंत्र)",
                  semi: "SSC Exam Notes (Part I & Part II)",
                  en: "Board Exam Notes (Part I & Part II)",
                })}
              </h2>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-white">
              <ShieldCheck className="h-3 w-3 text-emerald-400" />
              Web-Only
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/books/notes/algebra" className="block group min-w-0">
              <Card className="h-full border-indigo-200/90 bg-gradient-to-br from-indigo-50 via-white to-blue-50/70 transition-all group-hover:-translate-y-0.5 group-hover:shadow-md">
                <CardContent className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-extrabold text-indigo-800">
                      {t({ mr: "गणित भाग १", semi: "Mathematics Part I", en: "Mathematics Part I" })}
                    </span>
                    <FileCheck2 className="h-4 w-4 text-indigo-700 shrink-0" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {t({
                        mr: "बीजगणित परीक्षा नोट्स (६ प्रकरणे)",
                        semi: "Algebra Exam Notes (6 Ch.)",
                        en: "Algebra Exam Notes (6 Ch.)",
                      })}
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-600 leading-relaxed">
                      {t({
                        mr: "सूत्रे, शॉर्टकट्स, सामान्य चुका व संभाव्य बोर्ड उदाहरणे.",
                        semi: "Formulas, Shortcuts, Common Mistakes & Solved Sums.",
                        en: "Formulas, Shortcuts, Common Mistakes & Solved Sums.",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1 text-[11px] font-bold text-indigo-700">
                    <span>Ch. 1 Free • Ch. 2–6 Pro</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      {t({ mr: "पहा", semi: "Open", en: "Open" })}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/books/notes/geometry" className="block group min-w-0">
              <Card className="h-full border-emerald-200/90 bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 transition-all group-hover:-translate-y-0.5 group-hover:shadow-md">
                <CardContent className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                      {t({ mr: "गणित भाग २", semi: "Mathematics Part II", en: "Mathematics Part II" })}
                    </span>
                    <FileCheck2 className="h-4 w-4 text-emerald-700 shrink-0" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {t({
                        mr: "भूमिती परीक्षा नोट्स (७ प्रकरणे)",
                        semi: "Geometry Exam Notes (7 Ch.)",
                        en: "Geometry Exam Notes (7 Ch.)",
                      })}
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-600 leading-relaxed">
                      {t({
                        mr: "BPT/पायथागोरस/वर्तुळ प्रमेय सिद्धता, सूत्रे व चुका टाळा.",
                        semi: "Board Theorem Proofs, Shortcuts, Mistakes & Examples.",
                        en: "Board Theorem Proofs, Shortcuts, Mistakes & Examples.",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1 text-[11px] font-bold text-emerald-700">
                    <span>Ch. 1 Free • Ch. 2–7 Pro</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      {t({ mr: "पहा", semi: "Open", en: "Open" })}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* Helpful Syllabus Info Card */}
        <Card className="border-slate-200/80 bg-white">
          <CardContent className="flex items-start gap-3 p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-900">
                {proActive
                  ? t({
                      mr: "सर्व १३ प्रकरणे (५२ मॉड्यूल्स) अभ्यासासाठी सज्ज!",
                      semi: "सर्व 13 Chapters (52 3D Modules) Ready!",
                      en: "All 13 SSC Chapters (52 3D Modules) Unlocked!",
                    })
                  : t({
                      mr: "भाग १ व २ चे पहिले प्रकरण + २०२२ चे बोर्ड पेपर कायमचे मोफत!",
                      semi: "Algebra & Geometry Ch. 1 + March 2022 Papers कायमचे मोफत!",
                      en: "Algebra & Geometry Ch. 1 + March 2022 PYQs are Free Forever!",
                    })}
              </p>
              <p className="text-[11px] leading-relaxed text-slate-500">
                {proActive
                  ? t({
                      mr: "कोणत्याही पुस्तकात जाऊन ३D मॉडेल्स, मराठी ऑडिओ आणि संकीर्ण प्रश्नसंग्रह सहज अभ्यासा.",
                      semi: "तुम्ही कोणतेही प्रकरण उघडून 3D मॉडेल्स, ऑडिओ व सर्व सरावसंच अभ्यासू शकता.",
                      en: "Open either book to explore 3D models, audio guides, and all textbook exercises anytime.",
                    })
                  : t({
                      mr: "सर्व १३ प्रकरणे व २०२२–२०२६ बोर्ड पेपर्स SSC Board Pass (₹२९९, कूपनने ₹२४९) द्वारे अनलॉक होतात.",
                      semi: "सर्व 13 Chapters आणि 2022–2026 PYQs ₹299 (कूपन कोडने ₹249) Board Pass ने अनलॉक होतात.",
                      en: "Unlock all 13 chapters & 2022–2026 board papers with the ₹299 Board Pass (₹249 with coupon).",
                    })}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
