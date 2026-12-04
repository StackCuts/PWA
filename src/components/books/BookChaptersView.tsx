"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  Lock,
  Play,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SSC_BOOKS, type BookId } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";

export function BookChaptersView({ bookId }: { bookId: BookId }) {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const book = SSC_BOOKS.find((b) => b.id === bookId) ?? SSC_BOOKS[1];
  const [savedOffline, setSavedOffline] = useState<Record<string, boolean>>({
    mensuration: true,
  });

  const toggleOffline = (id: string) => {
    setSavedOffline((prev) => ({ ...prev, [id]: !prev[id] }));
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

        {/* Chapter List */}
        <div className="space-y-2.5">
          {book.chapters.map((ch) => {
            const isSaved = Boolean(savedOffline[ch.id]);
            return (
              <Card
                key={ch.id}
                className={`min-w-0 overflow-hidden transition-all ${
                  ch.isDemoReady
                    ? "border-2 border-blue-600/35 bg-white shadow-sm"
                    : "border-slate-200/80 bg-white/90"
                }`}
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
                      <div className="flex items-center gap-1.5">
                        <h2 className="truncate text-sm font-extrabold text-slate-900">
                          {t(ch.title)}
                        </h2>
                      </div>
                      <p className="truncate text-xs text-slate-500">
                        {t(ch.subtitle)}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        {ch.isDemoReady ? (
                          <Badge
                            variant="success"
                            className="px-2 py-0 text-[10px]"
                          >
                            <Sparkles className="h-2.5 w-2.5" />
                            3D Demo Live
                          </Badge>
                        ) : (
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
                        )}
                        <span className="text-[10px] text-slate-400">
                          {ch.topicsCount} Topics • {ch.sizeMb}
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleOffline(ch.id)}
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

                    <Link href={stage === "paid_pro" && !ch.isDemoReady ? "/learn/demo" : ch.href}>
                      {ch.isDemoReady || stage === "paid_pro" ? (
                        <Button size="icon" variant="default" aria-label="Open 3D lesson">
                          <Play className="h-4 w-4 fill-current" />
                        </Button>
                      ) : (
                        <Button size="icon" variant="ghost" aria-label="Locked chapter">
                          <Lock className="h-4 w-4 text-slate-400" />
                        </Button>
                      )}
                    </Link>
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
