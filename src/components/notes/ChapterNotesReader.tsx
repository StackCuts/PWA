"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Box,
  CheckCircle2,
  FileCheck2,
  Lock,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { isChapterUnlocked } from "@/lib/access";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { type ChapterExamNote, getNotesByBook } from "@/lib/notes";

export function ChapterNotesReader({ note }: { note: ChapterExamNote }) {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const [onlyFormulasMode, setOnlyFormulasMode] = useState(false);

  const bookNotes = getNotesByBook(note.bookId);
  const currentIdx = bookNotes.findIndex((n) => n.chapterId === note.chapterId);
  const prevNote = currentIdx > 0 ? bookNotes[currentIdx - 1] : null;
  const nextNote =
    currentIdx >= 0 && currentIdx < bookNotes.length - 1
      ? bookNotes[currentIdx + 1]
      : null;

  const isAlgebra = note.bookId === "algebra";

  return (
    <AppShell title={`Ch.${note.chapterNumber} ${t(note.title)}`}>
      {/* Print-block message if user invokes browser Print / Save PDF */}
      <div className="hidden print:block p-8 text-center space-y-2">
        <p className="text-base font-extrabold text-slate-900">
          Abhyas3D — Web-Only SSC Board Exam Notes
        </p>
        <p className="text-xs text-slate-600">
          Printing or PDF export is disabled. Study interactively inside Abhyas3D (abhyas3d.vercel.app).
        </p>
      </div>

      {/* Protected non-downloadable container */}
      <div
        className="notes-protected space-y-4 p-4 pb-10 print:hidden"
        onContextMenu={(e) => e.preventDefault()}
        onCopy={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        {/* Top Navigation + Web-Only Lock Pill */}
        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/books/notes/${note.bookId}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t({
              mr: isAlgebra ? "भाग १ नोट्स" : "भाग २ नोट्स",
              semi: isAlgebra ? "Part I Notes" : "Part II Notes",
              en: isAlgebra ? "Part I Notes" : "Part II Notes",
            })}
          </Link>

          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-white">
            <ShieldCheck className="h-3 w-3 text-emerald-400" />
            {t({
              mr: "Web-Only (डाउनलोड बंद)",
              semi: "Web-Only • No Download",
              en: "Web-Only • Protected",
            })}
          </span>
        </div>

        {/* Chapter Header Card */}
        <div
          className={`rounded-2xl bg-gradient-to-br ${
            isAlgebra
              ? "from-indigo-700 via-blue-700 to-sky-600"
              : "from-emerald-700 via-teal-700 to-cyan-600"
          } p-4 text-white shadow-md space-y-2.5`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
              {isAlgebra
                ? t({ mr: "गणित भाग १", semi: "Algebra • Part I", en: "Algebra • Part I" })
                : t({ mr: "गणित भाग २", semi: "Geometry • Part II", en: "Geometry • Part II" })}{" "}
              • Ch. {note.chapterNumber}
            </span>
            <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
              {note.weightageMarks}
            </span>
          </div>

          <h1 className="text-lg font-extrabold leading-snug">{t(note.title)}</h1>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => setOnlyFormulasMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                onlyFormulasMode
                  ? "bg-amber-300 text-slate-950"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              {onlyFormulasMode
                ? t({
                    mr: "✓ २-मिनिट सूत्र मोड चालू (सर्व पहा)",
                    semi: "✓ 2-Min Formula Mode On (Show All)",
                    en: "✓ 2-Min Formula Mode (Show Full Notes)",
                  })
                : t({
                    mr: "२-मिनिट परीक्षा सकाळ मोड (फक्त सूत्रे)",
                    semi: "2-Min Exam Morning Mode (Formulas Only)",
                    en: "2-Min Exam Mode (Formulas & Theorems Only)",
                  })}
            </button>

            <Link
              href={note.chapterHubHref}
              className="inline-flex items-center gap-1 rounded-xl bg-slate-950/35 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-950/50"
            >
              <Box className="h-3.5 w-3.5" />
              {t({ mr: "3D मध्ये समजून घ्या", semi: "Open 3D Chapter", en: "Explore 3D Chapter" })}
            </Link>
          </div>
        </div>

        {/* Section 1: High-Probability Exam Blueprint */}
        <Card className="border-blue-200/90 bg-gradient-to-br from-blue-50/80 to-white">
          <CardContent className="p-3.5 space-y-2">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-blue-700 shrink-0" />
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-800">
                {t({
                  mr: "बोर्ड परीक्षेत येण्याची शक्यता (Blueprint)",
                  semi: "Board Exam Probability & Paper Pattern",
                  en: "High-Probability Topics & Blueprint",
                })}
              </h2>
            </div>
            <p className="text-xs font-bold text-slate-900 leading-relaxed">
              {t(note.examProbabilityLabel)}
            </p>
            {!onlyFormulasMode && (
              <p className="rounded-xl bg-white/90 border border-blue-100 p-2.5 text-[11px] text-slate-600 leading-relaxed">
                {t(note.blueprintSummary)}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Section 2: Must-Know Formulas & Shortcuts */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "अत्यावश्यक सूत्रे व शॉर्टकट्स",
                semi: "Must-Know Formulas & Exam Shortcuts",
                en: "Must-Know Formulas & Shortcuts",
              })}
            </h2>
          </div>

          <div className="space-y-2.5">
            {note.formulasAndShortcuts.map((item) => (
              <Card key={item.id} className="border-slate-200 bg-white">
                <CardContent className="p-3.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="text-xs font-extrabold text-slate-900">
                      {t(item.title)}
                    </h3>
                    <div className="flex items-center gap-1">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          item.probability === "Sure-Shot"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-indigo-50 text-indigo-700"
                        }`}
                      >
                        {item.probability === "Sure-Shot"
                          ? t({ mr: "अति-संभाव्य ★", semi: "Sure-Shot ★", en: "Sure-Shot ★" })
                          : item.tag}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-2.5 py-2 text-slate-900 overflow-x-auto">
                    <MathFormula latex={item.latex} display />
                  </div>

                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {t(item.note)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Section 3: High-Probability Theorems & Proofs */}
        {note.theorems.length > 0 && (
          <section className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-purple-700" />
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "बोर्ड प्रमेय सिद्धता (३ गुणांसाठी)",
                  semi: "Board Theorem Proofs (3-Mark Picks)",
                  en: "High-Probability Theorem Proofs",
                })}
              </h2>
            </div>

            {note.theorems.map((thm) => (
              <Card key={thm.id} className="border-purple-200 bg-purple-50/35">
                <CardContent className="p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="text-xs font-extrabold text-purple-950">
                      {t(thm.title)}
                    </h3>
                    <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-extrabold text-purple-800">
                      {thm.marks}
                    </span>
                  </div>

                  <div className="rounded-xl bg-white border border-purple-100 p-2.5 text-xs text-slate-800 leading-relaxed">
                    <span className="font-extrabold text-purple-800">
                      {t({ mr: "प्रमेय विधान: ", semi: "Statement: ", en: "Statement: " })}
                    </span>
                    {t(thm.statement)}
                  </div>

                  <div className="grid gap-1.5 sm:grid-cols-2 text-[11px]">
                    <div className="rounded-lg bg-white border border-slate-200 p-2">
                      <span className="font-bold text-slate-700">
                        {t({ mr: "पक्ष (Given): ", semi: "Given: ", en: "Given: " })}
                      </span>
                      <span className="text-slate-600">{t(thm.given)}</span>
                    </div>
                    <div className="rounded-lg bg-white border border-slate-200 p-2">
                      <span className="font-bold text-slate-700">
                        {t({ mr: "साध्य (To Prove): ", semi: "To Prove: ", en: "To Prove: " })}
                      </span>
                      <span className="font-semibold text-emerald-700">{t(thm.toProve)}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wide text-purple-800">
                      {t({ mr: "सिद्धतेच्या पायऱ्या:", semi: "Proof Steps:", en: "Proof Steps:" })}
                    </p>
                    <ol className="space-y-1.5">
                      {thm.steps.map((st, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 rounded-lg bg-white border border-purple-100 px-2.5 py-1.5 text-xs text-slate-800"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-purple-600 text-[10px] font-bold text-white">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{t(st)}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>
        )}

        {/* Section 4: Common Board Mistakes (Hidden in 2-Min Formula Mode) */}
        {!onlyFormulasMode && (
          <section className="space-y-2.5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "येथे गुण कापले जातात! (सामान्य चुका टाळा)",
                  semi: "Common Exam Mistakes (Avoid Losing Marks!)",
                  en: "Common Mistakes & How to Avoid Them",
                })}
              </h2>
            </div>

            <div className="space-y-2">
              {note.commonMistakes.map((m) => (
                <Card key={m.id} className="border-rose-200/80 bg-white">
                  <CardContent className="p-3 space-y-2 text-xs">
                    <div className="rounded-lg bg-rose-50 border border-rose-100 p-2 text-rose-900">
                      <span className="font-extrabold">
                        ✗ {t({ mr: "चूक: ", semi: "Mistake: ", en: "Wrong: " })}
                      </span>
                      {t(m.wrong)}
                    </div>
                    <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-2 text-emerald-900">
                      <span className="font-extrabold">
                        ✓ {t({ mr: "बरोबर पद्धत: ", semi: "Fix: ", en: "Correct: " })}
                      </span>
                      {t(m.right)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Section 5: Solved High-Probability Board Questions */}
        {!onlyFormulasMode && (
          <section className="space-y-2.5">
            <div className="flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-emerald-700" />
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "सोडवलेली संभाव्य बोर्ड उदाहरणे",
                  semi: "Solved High-Probability Board Questions",
                  en: "Solved Board-Pattern Examples",
                })}
              </h2>
            </div>

            <div className="space-y-3">
              {note.solvedExamples.map((ex, idx) => (
                <Card key={ex.id} className="border-emerald-200/90 bg-white">
                  <CardContent className="p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                        {t(ex.marksLabel)}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">
                        Q.{idx + 1}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-slate-900 leading-relaxed">
                      {t(ex.question)}
                    </p>

                    {ex.questionLatex && (
                      <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 border border-slate-200 overflow-x-auto">
                        <MathFormula latex={ex.questionLatex} display />
                      </div>
                    )}

                    <div className="space-y-2 border-t border-slate-100 pt-2">
                      {ex.steps.map((st, sIdx) => (
                        <div key={sIdx} className="space-y-1">
                          <p className="text-[11px] font-semibold text-slate-700">
                            {sIdx + 1}. {t(st.text)}
                          </p>
                          {st.latex && (
                            <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 border border-slate-200 overflow-x-auto">
                              <MathFormula latex={st.latex} display />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-extrabold text-emerald-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{t(ex.finalAnswer)}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* CTA: Go to Interactive 3D Chapter */}
        <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardContent className="flex items-center justify-between gap-3 p-3.5">
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-900">
                {t({
                  mr: "अधिक स्पष्टतेसाठी ३D मॉडेल पहा!",
                  semi: "Want better clarity? Try the 3D Visuals!",
                  en: "Practice with Interactive 3D Models",
                })}
              </p>
              <p className="text-[11px] text-slate-600 truncate">
                {t({
                  mr: "ऑडिओ, सरावसंच व ६० सेकंद चॅलेंज गेमसह",
                  semi: "With Voice Audio, Exercise Sets & 60s Game",
                  en: "Includes Audio, Exercises & 60s Challenge",
                })}
              </p>
            </div>
            <Link href={note.chapterHubHref} className="shrink-0">
              <Button size="sm" className="h-8 text-xs font-bold">
                <Box className="h-3.5 w-3.5" />
                {t({ mr: "3D उघडा", semi: "Open 3D", en: "Open 3D" })}
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Prev / Next Chapter Notes */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {prevNote ? (
            <Link
              href={
                isChapterUnlocked(prevNote.chapterId, stage)
                  ? `/books/notes/${prevNote.bookId}/${prevNote.chapterId}`
                  : "/upgrade"
              }
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Ch.{prevNote.chapterNumber} {t(prevNote.title)}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextNote ? (
            (() => {
              const nextUnlocked = isChapterUnlocked(nextNote.chapterId, stage);
              return (
                <Link
                  href={
                    nextUnlocked
                      ? `/books/notes/${nextNote.bookId}/${nextNote.chapterId}`
                      : "/upgrade"
                  }
                  className={`flex items-center justify-end gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold ${
                    nextUnlocked
                      ? "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                      : "border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100"
                  }`}
                >
                  <span className="truncate">
                    Ch.{nextNote.chapterNumber} {t(nextNote.title)}
                  </span>
                  {nextUnlocked ? (
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 shrink-0" />
                  )}
                </Link>
              );
            })()
          ) : (
            <div />
          )}
        </div>
      </div>
    </AppShell>
  );
}
