"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SSC_BOOKS } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";

export default function BooksPage() {
  const { t } = useLanguage();

  return (
    <AppShell title="Books">
      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Maharashtra State Board (SSC)
          </p>
          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "तुमचे पुस्तक निवडा",
              semi: "इयत्ता १० वी गणित पुस्तके (Select Book)",
              en: "Select Your Class 10th Textbook",
            })}
          </h1>
          <p className="text-xs text-slate-500">
            {t({
              mr: "गणित भाग १ (बीजगणित) किंवा भाग २ (भूमिती) उघडून प्रकरणे पहा.",
              semi: "Part I (Algebra) किंवा Part II (Geometry) निवडून Chapters पहा.",
              en: "Choose Mathematics Part I or Part II to explore 3D chapters.",
            })}
          </p>
        </div>

        <div className="space-y-4 pt-1">
          {SSC_BOOKS.map((book) => {
            const hasDemo = book.chapters.some((c) => c.isDemoReady);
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

                    <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-semibold">
                      <div className="flex items-center gap-2">
                        <span>
                          {book.chapters.length}{" "}
                          {t({
                            mr: "प्रकरणे",
                            semi: "Chapters",
                            en: "Chapters",
                          })}
                        </span>
                        {hasDemo && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-bold text-white">
                            <Sparkles className="h-3 w-3" />
                            3D Demo Live
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 font-bold">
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
        </div>

        {/* Helpful Info Card */}
        <Card className="border-slate-200/80 bg-white">
          <CardContent className="flex items-start gap-3 p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-900">
                {t({
                  mr: "महाराष्ट्र बोर्ड नवीन अभ्यासक्रम",
                  semi: "100% Maharashtra SSC Syllabus Aligned",
                  en: "100% Maharashtra SSC Syllabus Aligned",
                })}
              </p>
              <p className="text-[11px] leading-relaxed text-slate-500">
                {t({
                  mr: "कोणतेही प्रकरण ऑफलाइन सेव्ह केल्यास संध्याकाळी इंटरनेटशिवायही 3D मॉडेल्स आणि ऑडिओ चालतात.",
                  semi: "कोणत्याही chapter वर 'Save Offline' दाबल्यास इंटरनेटशिवायही 3D आणि ऑडिओ चालतो.",
                  en: "Save individual chapters offline to study with zero internet in the evening.",
                })}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
