"use client";

import Link from "next/link";
import { Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { MensurationStoryIntro } from "@/components/chapters/MensurationStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MENSURATION_MODULES } from "@/data/chapters/mensuration";
import { useLanguage } from "@/lib/i18n";

export default function MensurationHubPage() {
  const { t } = useLanguage();

  return (
    <AppShell
      backHref="/books/geometry"
      title={t({
        mr: "७. महत्त्वमापन",
        semi: "7. Mensuration",
        en: "7. Mensuration",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Compact Story Intro */}
        <section className="space-y-2">
          <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "महत्त्वमापन परिचय",
              semi: "Mensuration Intro",
              en: "Mensuration Intro",
            })}
          </h1>
          <MensurationStoryIntro />
        </section>

        {/* 4 Bite-Sized Modules List */}
        <section className="space-y-2.5">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
            {t({
              mr: "या प्रकरणातील ४ भाग (Modules)",
              semi: "Chapter Modules (4 Parts)",
              en: "Chapter Modules (4 Parts)",
            })}
          </h2>

          <div className="space-y-2.5">
            {MENSURATION_MODULES.map((mod) => (
              <Card
                key={mod.id}
                className={
                  mod.isReady
                    ? "border-2 border-orange-500/35 bg-white shadow-sm"
                    : "border-slate-200/80 bg-white/85"
                }
              >
                <CardContent className="flex items-center justify-between gap-3 p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                        mod.isReady
                          ? "bg-orange-100 text-orange-800"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      M{mod.number}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-extrabold text-slate-900">
                        {t(mod.title)}
                      </h3>
                      <p className="truncate text-xs text-slate-500">
                        {t(mod.subtitle)}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        {mod.isReady ? (
                          <Badge variant="success" className="px-2 py-0 text-[10px]">
                            <Sparkles className="h-2.5 w-2.5" />
                            Interactive Live
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="px-2 py-0 text-[10px]">
                            {t({
                              mr: "लवकरच",
                              semi: "Coming Soon",
                              en: "Coming Soon",
                            })}
                          </Badge>
                        )}
                        <span className="text-[10px] text-slate-400">
                          {mod.pagesRef}
                        </span>
                      </div>
                    </div>
                  </div>

                  {mod.isReady ? (
                    <Link href={mod.href} className="shrink-0">
                      <Button
                        size="icon"
                        variant="default"
                        aria-label={`Start Mensuration Module ${mod.number}`}
                      >
                        <Play className="h-4 w-4 fill-current" />
                      </Button>
                    </Link>
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                      <Clock className="h-4 w-4" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
