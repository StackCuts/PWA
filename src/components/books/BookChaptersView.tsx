"use client";

import Link from "next/link";
import { ArrowRight, Crown, FileCheck2, Lock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { isChapterUnlocked, isProUser } from "@/lib/access";
import { SSC_BOOKS, type BookId } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { type LiveChapterId, useProgress } from "@/lib/progress-store";
import { PRICING_CONFIG } from "@/lib/site-config";

export function BookChaptersView({ bookId }: { bookId: BookId }) {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const { getChapterSummary } = useProgress();
  const book = SSC_BOOKS.find((b) => b.id === bookId) ?? SSC_BOOKS[1];
  const proActive = isProUser(stage);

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
  const bookPercent =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  return (
    <AppShell backHref="/books" title={book.shortTitle}>
      <div className="space-y-4 p-4">
        {/* Book Banner with Live Book-Level Progress */}
        <div
          className={`rounded-2xl bg-gradient-to-br ${book.gradient} p-5 text-white shadow-sm space-y-3`}
        >
          <div>
            <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
              {t(book.partLabel)}
            </span>
            <h1 className="mt-1.5 text-xl font-extrabold">{t(book.title)}</h1>
            <p className="mt-1 text-xs text-white/85">{t(book.description)}</p>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-white/90 tabular-nums">
              <span>
                {completedModules}/{totalModules}{" "}
                {t({
                  mr: "मॉड्यूल्स पूर्ण",
                  semi: "Modules Done",
                  en: "Modules Completed",
                })}
              </span>
              <span>{bookPercent}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all"
                style={{
                  width: `${completedModules > 0 ? Math.max(8, bookPercent) : 0}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Book-Specific High-Probability Exam Notes Entry */}
        <Link href={`/books/notes/${bookId}`} className="block group">
          <Card className="border-indigo-200/90 bg-gradient-to-r from-indigo-50/85 via-white to-emerald-50/75 hover:shadow-sm transition">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                  <FileCheck2 className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-slate-900">
                    {t({
                      mr: `${t(book.title)} — संभाव्य बोर्ड नोट्स (${book.chapters.length} प्रकरणे)`,
                      semi: `${t(book.title)} Exam Notes (${book.chapters.length} Chapters)`,
                      en: `${t(book.title)} Exam Notes (${book.chapters.length} Chapters)`,
                    })}
                  </p>
                  <p className="truncate text-[11px] text-slate-600">
                    {t({
                      mr: "प्रमेय सिद्धता, शॉर्टकट्स, सामान्य चुका व सोडवलेली उदाहरणे (No PDF)",
                      semi: "Theorems, Shortcuts, Mistake Traps & Solved Questions (Web-Only)",
                      en: "High-Probability Theorems, Mistakes & Solved Examples (Web-Only)",
                    })}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white">
                {t({ mr: "नोट्स", semi: "Notes", en: "Notes" })}
                <ArrowRight className="h-3 w-3" />
              </span>
            </CardContent>
          </Card>
        </Link>

        {/* Chapter List (Ch. 1 Free Forever, Ch. 2+ Pro Pass) */}
        {!proActive && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs">
            <span className="font-semibold text-amber-950">
              {t({
                mr: `प्रकरण १ कायमचे मोफत आहे • सर्व ${book.chapters.length} प्रकरणे ₹${PRICING_CONFIG.boardRevisionPrice} मध्ये अनलॉक करा.`,
                semi: `Chapter 1 कायमचे मोफत • सर्व ${book.chapters.length} Chapters ₹${PRICING_CONFIG.boardRevisionPrice} मध्ये अनलॉक करा.`,
                en: `Chapter 1 is Free Forever • Unlock all ${book.chapters.length} chapters for ₹${PRICING_CONFIG.boardRevisionPrice}.`,
              })}
            </span>
            <Link href="/upgrade" className="shrink-0">
              <Button size="sm" variant="accent" className="h-7 px-2.5 text-[11px]">
                <Crown className="h-3 w-3" />
                Unlock
              </Button>
            </Link>
          </div>
        )}

        <div className="space-y-2.5">
          {book.chapters.map((ch) => {
            const storeChapterId = (
              ch.id === "coordinate-geometry" ? "coordinate" : ch.id
            ) as LiveChapterId;
            const sum = getChapterSummary(storeChapterId);
            const unlocked = isChapterUnlocked(ch.id, stage);
            const targetHref = unlocked ? ch.href : "/upgrade";

            return (
              <Card
                key={ch.id}
                className={`min-w-0 overflow-hidden bg-white shadow-xs transition ${
                  unlocked
                    ? "border-2 border-blue-600/30 hover:shadow-md"
                    : "border border-slate-200 hover:border-orange-300"
                }`}
              >
                <CardContent className="flex min-w-0 items-center justify-between gap-2.5 p-3.5">
                  <Link
                    href={targetHref}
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
                        {unlocked ? (
                          <Badge
                            variant="success"
                            className="px-2 py-0 text-[10px]"
                          >
                            <Sparkles className="h-2.5 w-2.5" />
                            {ch.number === 1 && !proActive
                              ? "FREE • 4 Modules + Game"
                              : "4 Modules + Game"}
                          </Badge>
                        ) : (
                          <Badge
                            variant="warning"
                            className="bg-amber-100 text-amber-900 border-amber-200 px-2 py-0 text-[10px]"
                          >
                            <Lock className="h-2.5 w-2.5" />
                            Pro Pass
                          </Badge>
                        )}
                        <span className="text-[10px] text-slate-500">
                          {ch.topicsCount} Topics • {ch.sizeMb}
                        </span>
                        {unlocked && (sum.completedCount > 0 || sum.visitedCount > 0) && (
                          <span className="rounded-full bg-blue-50 px-1.5 py-0 text-[10px] font-bold text-blue-700 tabular-nums">
                            {sum.completedCount}/4 Done ({sum.percent}%)
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {unlocked ? (
                      <>
                        <Link
                          href={`/books/notes/${bookId}/${ch.id}`}
                          aria-label={`Exam Notes for ${t(ch.title)}`}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100"
                        >
                          <FileCheck2 className="h-3.5 w-3.5 shrink-0" />
                          <span className="hidden sm:inline">
                            {t({ mr: "नोट्स", semi: "Notes", en: "Notes" })}
                          </span>
                        </Link>
                        <Link href={ch.href}>
                          <Button
                            size="icon"
                            variant="default"
                            aria-label={`Open ${t(ch.title)}`}
                          >
                            <Play className="h-4 w-4 fill-current" />
                          </Button>
                        </Link>
                      </>
                    ) : (
                      <Link href="/upgrade">
                        <Button
                          size="icon"
                          variant="outline"
                          aria-label={`Unlock ${t(ch.title)}`}
                          className="border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
                        >
                          <Lock className="h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
