"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Crown, Download, Lock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { isChapterUnlocked, isProUser } from "@/lib/access";
import { SSC_BOOKS, type BookId, type ChapterMeta } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { type LiveChapterId, useProgress } from "@/lib/progress-store";
import { PRICING_CONFIG } from "@/lib/site-config";

export function BookChaptersView({ bookId }: { bookId: BookId }) {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const { savedOffline, toggleChapterOffline, getChapterSummary } = useProgress();
  const book = SSC_BOOKS.find((b) => b.id === bookId) ?? SSC_BOOKS[1];
  const [offlineFeedback, setOfflineFeedback] = useState<string | null>(null);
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

  const handleToggleOffline = (ch: ChapterMeta, storeChapterId: string) => {
    const willSave = !savedOffline[storeChapterId];
    toggleChapterOffline(storeChapterId);
    if (willSave && typeof window !== "undefined") {
      // Warm-cache chapter entry route via Service Worker / browser cache
      void fetch(ch.href, { credentials: "same-origin" }).catch(() => {});
    }
    setOfflineFeedback(
      willSave
        ? `${t(ch.title)} — ${t({
            mr: "ऑफलाइन अभ्यासासाठी सेव्ह केले ✓",
            semi: "Saved for Offline Study ✓",
            en: "Saved for Offline Study ✓",
          })}`
        : `${t(ch.title)} — ${t({
            mr: "ऑफलाइन सूचीतून काढले",
            semi: "Removed from Offline List",
            en: "Removed from Offline List",
          })}`
    );
  };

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

        {/* Crisp Inline Offline Feedback Banner */}
        {offlineFeedback && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900">
            <span className="truncate">{offlineFeedback}</span>
            <button
              type="button"
              onClick={() => setOfflineFeedback(null)}
              className="shrink-0 text-[11px] font-bold text-emerald-700 hover:underline"
            >
              OK
            </button>
          </div>
        )}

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
            const isSaved = Boolean(savedOffline[storeChapterId]);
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
                        <button
                          type="button"
                          onClick={() => handleToggleOffline(ch, storeChapterId)}
                          title={
                            isSaved
                              ? t({
                                  mr: "ऑफलाइन सेव्ह केलेले आहे",
                                  semi: "Offline Saved",
                                  en: "Saved Offline",
                                })
                              : t({
                                  mr: "ऑफलाइन सेव्ह करा",
                                  semi: "Save Offline",
                                  en: "Save Offline",
                                })
                          }
                          aria-label={
                            isSaved
                              ? `${t(ch.title)} offline saved`
                              : `Save ${t(ch.title)} offline`
                          }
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
