"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Info,
  Play,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SSC_BOOKS, type BookId, type ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";
import { useProgress } from "@/lib/progress-store";

export function BookChaptersView({ bookId }: { bookId: BookId }) {
  const { t } = useLanguage();
  const { savedOffline, toggleChapterOffline, getChapterSummary } = useProgress();
  const book = SSC_BOOKS.find((b) => b.id === bookId) ?? SSC_BOOKS[1];
  const hasAnyReadyChapter = book.chapters.some((c) => c.isDemoReady);
  const [comingSoonNotice, setComingSoonNotice] = useState<string | null>(null);

  const toggleOffline = (id: string) => {
    toggleChapterOffline(id);
  };

  const handleComingSoonClick = (ch: ChapterMeta) => {
    setComingSoonNotice(t(ch.title));
  };

  return (
    <AppShell backHref="/books" title={book.shortTitle}>
      <div className="space-y-4 p-4">
        {/* Book Banner */}
        <div
          className={`rounded-2xl bg-gradient-to-br ${book.gradient} p-5 text-white shadow-sm`}
        >
          <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
            {t(book.partLabel)}
          </span>
          <h1 className="mt-1.5 text-xl font-extrabold">{t(book.title)}</h1>
          <p className="mt-1 text-xs text-white/85">{t(book.description)}</p>
        </div>

        {/* Helpful Redirect Banner for Books with All Chapters Coming Soon (e.g. Algebra) */}
        {!hasAnyReadyChapter && (
          <Card className="border-blue-200 bg-blue-50/80">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-start gap-2.5 min-w-0">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                <p className="text-xs font-medium text-blue-950 leading-relaxed">
                  {t({
                    mr: "या पुस्तकाचे 3D धडे तयार होत आहेत. तोपर्यंत तुम्ही Geometry चे संपूर्ण Ch. 1 ते 7 (सर्व २८ मॉड्यूल्स + 3D + ऑडिओ) पाहू शकता!",
                    semi: "या पुस्तकाचे 3D Chapters तयार होत आहेत. तोपर्यंत Geometry चे संपूर्ण Ch. 1–7 (100% Live) पहा!",
                    en: "3D lessons for Algebra are next! Explore all 7 complete chapters (Ch. 1–7) in Geometry meanwhile.",
                  })}
                </p>
              </div>
              <Link href="/books/geometry/coordinate-geometry/" className="shrink-0">
                <Button size="sm" variant="default">
                  Part II Live
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Friendly Inline Notice when tapping a Coming Soon chapter */}
        {comingSoonNotice && (
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
            <p className="min-w-0">
              <strong>{comingSoonNotice}</strong> —{" "}
              {book.id === "algebra"
                ? t({
                    mr: "बीजगणित प्रकरण १ ते ६ (संपूर्ण ६ प्रकरणे + २४ लाइव्ह मॉड्यूल्स) मोफत पहा!",
                    semi: "Algebra Ch. 1–6 (संपूर्ण ६ प्रकरणे + २४ 3D मॉड्यूल्स) मोफत पहा!",
                    en: "Explore all Algebra Chapters 1–6 (100% Live)!",
                  })
                : t({
                    mr: "हा धडा लवकरच येत आहे! तोपर्यंत Geometry मधील Ch. 1 ते 7 (सर्व २८ मॉड्यूल्स + ऑडिओ) मोफत पहा.",
                    semi: "हा धडा लवकरच येत आहे! तोपर्यंत Geometry चे संपूर्ण Ch. 1–7 पहा.",
                    en: "Coming soon! Explore complete 3D Geometry Chapters 1–7 meanwhile.",
                  })}
            </p>
            <Link
              href={
                book.id === "algebra"
                  ? "/books/algebra/statistics/"
                  : "/books/geometry/trigonometry/"
              }
              className="shrink-0 rounded-lg bg-amber-200/70 px-2.5 py-1 text-[11px] font-bold text-amber-950 hover:bg-amber-200"
            >
              {book.id === "algebra" ? "Alg Ch. 6 →" : "Ch. 6 →"}
            </Link>
          </div>
        )}

        {/* Chapter List */}
        <div className="space-y-2.5">
          {book.chapters.map((ch) => {
            const storeChapterId =
              ch.id === "coordinate-geometry" ? "coordinate" : ch.id;
            const isSaved = Boolean(savedOffline[storeChapterId]);

            if (ch.isDemoReady) {
              return (
                <Card
                  key={ch.id}
                  className="min-w-0 overflow-hidden border-2 border-blue-600/35 bg-white shadow-sm"
                >
                  <CardContent className="flex min-w-0 items-center justify-between gap-2.5 p-3.5">
                    <Link
                      href={ch.href}
                      className="flex min-w-0 flex-1 items-center gap-3"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${ch.accentBg} ${ch.accentText}`}
                      >
                        {String(ch.number).padStart(2, "0")}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h2 className="truncate text-sm font-extrabold text-slate-900">
                          {t(ch.title)}
                        </h2>
                        <p className="truncate text-xs text-slate-500">
                          {t(ch.subtitle)}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <Badge
                            variant="success"
                            className="px-2 py-0 text-[10px]"
                          >
                            <Sparkles className="h-2.5 w-2.5" />
                            {ch.id === "trigonometry" ||
                            ch.id === "mensuration" ||
                            ch.id === "similarity" ||
                            ch.id === "pythagoras" ||
                            ch.id === "circle" ||
                            ch.id === "constructions" ||
                            ch.id === "coordinate-geometry" ||
                            ch.id === "linear-equations" ||
                            ch.id === "quadratic-equations" ||
                            ch.id === "arithmetic-progression" ||
                            ch.id === "financial-planning" ||
                            ch.id === "probability" ||
                            ch.id === "statistics"
                              ? "4 Modules + Game"
                              : "3D Demo Live"}
                          </Badge>
                          <span className="text-[10px] text-slate-400">
                            {ch.topicsCount} Topics • {ch.sizeMb}
                          </span>
                          {(ch.id === "similarity" ||
                            ch.id === "pythagoras" ||
                            ch.id === "circle" ||
                            ch.id === "constructions" ||
                            ch.id === "coordinate-geometry" ||
                            ch.id === "trigonometry" ||
                            ch.id === "mensuration" ||
                            ch.id === "linear-equations" ||
                            ch.id === "quadratic-equations" ||
                            ch.id === "arithmetic-progression" ||
                            ch.id === "financial-planning" ||
                            ch.id === "probability" ||
                            ch.id === "statistics") &&
                            (() => {
                              const sum = getChapterSummary(
                                ch.id === "coordinate-geometry"
                                  ? "coordinate"
                                  : ch.id
                              );
                              if (sum.completedCount === 0 && sum.visitedCount === 0)
                                return null;
                              return (
                                <span className="rounded-full bg-blue-50 px-1.5 py-0 text-[10px] font-bold text-blue-700">
                                  {sum.completedCount}/4 Done ({sum.percent}%)
                                </span>
                              );
                            })()}
                        </div>
                      </div>
                    </Link>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleOffline(storeChapterId)}
                        aria-label="Toggle offline download"
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border cursor-pointer transition ${
                          isSaved
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        {isSaved ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Download className="h-4 w-4" />
                        )}
                      </button>

                      <Link href={ch.href}>
                        <Button size="icon" variant="default" aria-label="Open 3D lesson">
                          <Play className="h-4 w-4 fill-current" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            }

            /* Coming Soon Chapters — No Fake Download, No Misleading /upgrade Lock */
            return (
              <Card
                key={ch.id}
                className="min-w-0 overflow-hidden border-slate-200/80 bg-white/85"
              >
                <button
                  type="button"
                  onClick={() => handleComingSoonClick(ch)}
                  className="flex w-full min-w-0 items-center justify-between gap-2.5 p-3.5 text-left cursor-pointer hover:bg-slate-50/80 transition"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${ch.accentBg} ${ch.accentText}`}
                    >
                      {String(ch.number).padStart(2, "0")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="truncate text-sm font-bold text-slate-900">
                        {t(ch.title)}
                      </h2>
                      <p className="truncate text-xs text-slate-500">
                        {t(ch.subtitle)}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <Badge
                          variant="outline"
                          className="px-2 py-0 text-[10px]"
                        >
                          {t({
                            mr: "लवकरच",
                            semi: "Coming Soon",
                            en: "Coming Soon",
                          })}
                        </Badge>
                        <span className="text-[10px] text-slate-400">
                          {ch.topicsCount} Topics
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                    <Clock className="h-4 w-4" />
                  </div>
                </button>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
