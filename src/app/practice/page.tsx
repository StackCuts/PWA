"use client";

import { useState } from "react";
import Link from "next/link";
import { ClipboardCheck, Layers, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";

type SubjectFilter = "all" | "algebra" | "geometry";

export default function PracticePage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<SubjectFilter>("all");

  return (
    <AppShell title="Practice">
      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "सराव आणि बोर्ड प्रश्न",
              semi: "Practice & Board MCQs",
              en: "Practice & Board MCQs",
            })}
          </h1>
          <p className="text-xs text-slate-500">
            {t({
              mr: "भाग १ व भाग २ नुसार सराव निवडा.",
              semi: "Algebra व Geometry नुसार सराव निवडा.",
              en: "Filter quizzes and flashcards by Mathematics Part I or II.",
            })}
          </p>
        </div>

        {/* Subject Filter Pills */}
        <div className="flex gap-2">
          {(
            [
              { id: "all", label: "All Books" },
              { id: "algebra", label: "Part I: Algebra" },
              { id: "geometry", label: "Part II: Geometry" },
            ] as { id: SubjectFilter; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                filter === item.id
                  ? "bg-blue-700 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {(filter === "all" || filter === "geometry") && (
          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white shadow-xs">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-purple-800">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-bold">
                    Part II: Geometry • Ch. 6 Trigonometry
                  </span>
                </div>
                <Badge variant="success">4 Modules Live</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "सरावसंच 6.1 (१७ प्रश्न), सरावसंच 6.2 (६), संकीर्ण ६ व २४ बोर्ड क्विझ प्रश्न.",
                  semi: "Practice Sets 6.1 & 6.2, Problem Set 6 + 24 Board Quiz Questions.",
                  en: "Complete Practice Sets 6.1 & 6.2, Problem Set 6 & 24 Board MCQs.",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/books/geometry/trigonometry/identities/">
                  <Button size="sm" variant="default">
                    <ClipboardCheck className="h-4 w-4" />
                    {t({
                      mr: "सरावसंच 6.1",
                      semi: "Set 6.1 Solver",
                      en: "Set 6.1 Solver",
                    })}
                  </Button>
                </Link>
                <Link href="/books/geometry/trigonometry/applications/">
                  <Button size="sm" variant="outline">
                    {t({
                      mr: "6.2 व संकीर्ण 6",
                      semi: "6.2 & Set 6",
                      en: "6.2 & Set 6",
                    })}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-blue-800">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-xs font-bold">
                    Part II: Geometry • Mensuration
                  </span>
                </div>
                <Badge variant="success">Live Demo</Badge>
              </div>
              <p className="text-xs text-slate-600">
                {t({
                  mr: "शंकू (Cone) वर आधारित 3D प्रश्न आणि स्टेप-बाय-स्टेप उत्तर पहा.",
                  semi: "Cone वर आधारित interactive 3D MCQ सोडून पहा.",
                  en: "Try the sample interactive Cone MCQ with visual explanation.",
                })}
              </p>
              <Link href="/learn/demo/?from=practice&tab=quiz">
                <Button size="sm">
                  <ClipboardCheck className="h-4 w-4" />
                  {t({
                    mr: "डेमो क्विझ उघडा",
                    semi: "Open Sample Quiz",
                    en: "Open Sample Quiz",
                  })}
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "algebra") && (
          <Card>
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    {t({
                      mr: "भाग १ (Algebra) — सूत्र कार्ड्स",
                      semi: "Part I (Algebra) • Formula Cards",
                      en: "Part I (Algebra) • Formula Flashcards",
                    })}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Quadratic Formula, A.P. tn/Sn &amp; Probability
                  </p>
                </div>
              </div>
              <Badge variant="outline">Coming Soon</Badge>
            </CardContent>
          </Card>
        )}

        {(filter === "all" || filter === "geometry") && (
          <Link href="/books/geometry/trigonometry/#formulas" className="block">
            <Card className="border-indigo-200/80 hover:shadow-sm transition">
              <CardContent className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold text-slate-900">
                      {t({
                        mr: "त्रिकोणमिती (Ch. 6) — १-पान सूत्र कार्ड",
                        semi: "Ch. 6 Trigonometry • Formula Sheet",
                        en: "Ch. 6 Trigonometry • Formula Sheet",
                      })}
                    </h2>
                    <p className="truncate text-xs text-slate-500">
                      6 Ratios, 0°–90° Table &amp; 3 Identities
                    </p>
                  </div>
                </div>
                <Badge variant="success" className="shrink-0">Live</Badge>
              </CardContent>
            </Card>
          </Link>
        )}
      </div>
    </AppShell>
  );
}
