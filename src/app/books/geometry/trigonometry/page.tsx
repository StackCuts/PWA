"use client";

import Link from "next/link";
import { Clock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { TrigStoryIntro } from "@/components/chapters/TrigStoryIntro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TRIG_MODULES } from "@/data/chapters/trigonometry";
import { useLanguage } from "@/lib/i18n";

export default function TrigonometryHubPage() {
  const { t } = useLanguage();

  return (
    <AppShell
      backHref="/books/geometry"
      title={t({
        mr: "६. त्रिकोणमिती",
        semi: "6. Trigonometry",
        en: "6. Trigonometry",
      })}
    >
      <div className="space-y-5 p-4">
        {/* Animated Story Intro (Zero .mp4 bloat, Zoom-in / Pan story) */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h1 className="text-sm font-extrabold uppercase tracking-wide text-slate-500">
              {t({
                mr: "प्रकरण परिचय (Story Intro)",
                semi: "Chapter Story Intro",
                en: "Chapter Story Intro",
              })}
            </h1>
            <Badge variant="default">45-Sec Story</Badge>
          </div>
          <TrigStoryIntro />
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
            {TRIG_MODULES.map((mod) => (
              <Card
                key={mod.id}
                className={
                  mod.isReady
                    ? "border-2 border-blue-600/35 bg-white shadow-sm"
                    : "border-slate-200/80 bg-white/85"
                }
              >
                <CardContent className="flex items-center justify-between gap-3 p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                        mod.isReady
                          ? "bg-purple-100 text-purple-800"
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
                      <Button size="icon" variant="default" aria-label="Start Module 1">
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
