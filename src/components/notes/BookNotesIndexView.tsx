"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { isChapterUnlocked, isProUser } from "@/lib/access";
import { type BookId, SSC_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { getNotesByBook } from "@/lib/notes";

export function BookNotesIndexView({ bookId }: { bookId: BookId }) {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const proActive = isProUser(stage);
  const book = SSC_BOOKS.find((b) => b.id === bookId) ?? SSC_BOOKS[0];
  const notes = getNotesByBook(bookId);
  const isAlgebra = bookId === "algebra";

  return (
    <AppShell
      title={t({
        mr: isAlgebra ? "भाग १ परीक्षा नोट्स" : "भाग २ परीक्षा नोट्स",
        semi: isAlgebra ? "Part I Exam Notes" : "Part II Exam Notes",
        en: isAlgebra ? "Part I Exam Notes" : "Part II Exam Notes",
      })}
    >
      <div className="space-y-4 p-4 pb-8">
        {/* Top Back + Part Switcher */}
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
            {t({
              mr: "केवळ अॅप वाचन (No PDF)",
              semi: "Web-Only Notes • No PDF",
              en: "Web-Only • Non-Downloadable",
            })}
          </span>
        </div>

        {/* Hero Banner */}
        <div
          className={`rounded-2xl bg-gradient-to-br ${
            isAlgebra
              ? "from-indigo-700 via-blue-700 to-sky-600"
              : "from-emerald-700 via-teal-700 to-cyan-600"
          } p-4 text-white shadow-md`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/85">
                {t(book.partLabel)} • {t({
                  mr: "हाय-प्रोबॅबिलिटी बोर्ड नोट्स",
                  semi: "High-Probability SSC Board Notes",
                  en: "High-Probability SSC Board Notes",
                })}
              </p>
              <h1 className="text-lg font-extrabold leading-snug">
                {t(book.title)} —{" "}
                {t({
                  mr: "परीक्षा नोट्स",
                  semi: "Exam Notes",
                  en: "Exam Notes",
                })}
              </h1>
              <p className="text-xs text-white/90 leading-relaxed">
                {t({
                  mr: "बोर्डात वारंवार येणारे प्रमेय, सूत्रे, चुका टाळण्याचे नियम व सोप्या उदाहरणांसह.",
                  semi: "Board-focused formulas, theorems, common mistake alerts & solved questions.",
                  en: "Curated formulas, theorems, mistake traps & high-probability solved questions.",
                })}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <FileCheck2 className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Part I vs Part II Quick Switcher */}
        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/books/notes/algebra"
            className={`rounded-xl border px-3 py-2 text-center text-xs font-extrabold transition-colors ${
              isAlgebra
                ? "border-indigo-700 bg-indigo-700 text-white shadow-2xs"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {t({
              mr: "भाग १: बीजगणित (६ प्रकरणे)",
              semi: "Part I: Algebra (6 Ch.)",
              en: "Part I: Algebra (6 Ch.)",
            })}
          </Link>
          <Link
            href="/books/notes/geometry"
            className={`rounded-xl border px-3 py-2 text-center text-xs font-extrabold transition-colors ${
              !isAlgebra
                ? "border-emerald-700 bg-emerald-700 text-white shadow-2xs"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {t({
              mr: "भाग २: भूमिती (७ प्रकरणे)",
              semi: "Part II: Geometry (7 Ch.)",
              en: "Part II: Geometry (7 Ch.)",
            })}
          </Link>
        </div>

        {/* Chapter-Wise Notes Cards */}
        <div className="space-y-2.5">
          {notes.map((note) => {
            const unlocked = isChapterUnlocked(note.chapterId, stage);
            const href = unlocked
              ? `/books/notes/${bookId}/${note.chapterId}`
              : "/upgrade";

            return (
              <Link key={note.chapterId} href={href} className="block group">
                <Card
                  className={`border-slate-200/90 transition-all ${
                    unlocked
                      ? "bg-white hover:border-blue-300 hover:shadow-sm"
                      : "bg-slate-50/85 hover:border-amber-300"
                  }`}
                >
                  <CardContent className="p-3.5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                            unlocked
                              ? isAlgebra
                                ? "bg-indigo-50 text-indigo-700"
                                : "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          Ch.{note.chapterNumber}
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-sm font-extrabold text-slate-900 leading-snug">
                            {t(note.title)}
                          </h2>
                          <p className="mt-0.5 text-[11px] font-semibold text-blue-700">
                            {note.weightageMarks}
                          </p>
                        </div>
                      </div>

                      {unlocked ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                          {proActive ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <Sparkles className="h-3 w-3" />
                          )}
                          {proActive
                            ? t({ mr: "अनलॉक", semi: "Unlocked", en: "Unlocked" })
                            : t({ mr: "मोफत", semi: "Free", en: "Free" })}
                        </span>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                          <Lock className="h-3 w-3" />
                          Pro
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {t(note.examProbabilityLabel)}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[11px] font-semibold text-slate-500">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-700">
                          {note.formulasAndShortcuts.length}{" "}
                          {t({ mr: "सूत्रे", semi: "Formulas", en: "Formulas" })}
                        </span>
                        {note.theorems.length > 0 && (
                          <span className="rounded-md bg-purple-50 px-1.5 py-0.5 text-purple-700">
                            {note.theorems.length}{" "}
                            {t({ mr: "प्रमेय सिद्धता", semi: "Proof", en: "Proof" })}
                          </span>
                        )}
                        <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-rose-700">
                          {note.commonMistakes.length}{" "}
                          {t({ mr: "सावधगिरी", semi: "Traps", en: "Traps" })}
                        </span>
                        <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-emerald-700">
                          {note.solvedExamples.length}{" "}
                          {t({ mr: "उदाहरणे", semi: "Solved", en: "Solved" })}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 font-bold text-slate-800 group-hover:translate-x-0.5 transition-transform">
                        {unlocked
                          ? t({ mr: "नोट्स वाचा", semi: "Read Notes", en: "Read Notes" })
                          : t({ mr: "अनलॉक करा", semi: "Unlock", en: "Unlock" })}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Jump to corresponding Book Modules */}
        <Link href={`/books/${bookId}`} className="block">
          <Card className="border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <BookOpen className="h-4 w-4 shrink-0 text-blue-700" />
                <span className="truncate text-xs font-bold text-slate-800">
                  {t({
                    mr: `${t(book.title)} चे ३D मॉड्यूल्स व गेम्स पहा`,
                    semi: `Open ${t(book.title)} 3D Chapters & Games`,
                    en: `Open ${t(book.title)} 3D Chapters & Games`,
                  })}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" />
            </CardContent>
          </Card>
        </Link>
      </div>
    </AppShell>
  );
}
