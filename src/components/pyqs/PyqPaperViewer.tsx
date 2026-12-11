"use client";

import React, { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Trash2,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage, type LocalizedText } from "@/lib/i18n";
import {
  computePaperScore,
  usePyqPaperMarks,
  usePyqProgress,
} from "@/lib/pyqs/progress";
import type { PyqPaper, PyqQuestion, PyqTable } from "@/lib/pyqs/types";
import {
  ActivityTemplateLine,
  InlineTokens,
  RichMathText,
} from "@/components/pyqs/PyqRichText";
import { PyqDiagram } from "@/components/pyqs/PyqDiagram";

/** Normalizes Marathi Devanagari digits, rupees, spaces, and commas for fair answer checks. */
function normalizeAnswerInput(raw: string): string {
  const devanagariDigits = "०१२३४५६७८९";
  let out = "";
  for (const ch of raw) {
    const idx = devanagariDigits.indexOf(ch);
    out += idx >= 0 ? String(idx) : ch;
  }
  return out
    .toLowerCase()
    .replaceAll("₹", "")
    .replaceAll("rs.", "")
    .replaceAll("rs", "")
    .replaceAll("−", "-")
    .replaceAll("–", "-")
    .replaceAll(" ", "")
    .replace(/(?<=\d),(?=\d{2,3}\b)/g, "") // strip thousands commas like 72,000 -> 72000
    .trim();
}

function getMarkButtonsForMax(maxMarks: number): number[] {
  if (maxMarks === 1) return [0, 0.5, 1];
  if (maxMarks === 2) return [0, 1, 1.5, 2];
  if (maxMarks === 3) return [0, 1, 2, 3];
  return [0, 1, 2, 3, maxMarks];
}

function formatMarkValue(val: number): string {
  if (val === 0.5) return "½";
  if (val === 1.5) return "1½";
  if (val === 2.5) return "2½";
  return String(val);
}

export function PyqPaperViewer({ paper }: { paper: PyqPaper }) {
  const { t } = useLanguage();
  const { isPracticed, togglePracticed } = usePyqProgress();
  const { allMarks, setQuestionMark, clearPaperMarks } = usePyqPaperMarks();

  const practiced = isPracticed(paper.id);
  const paperMarks = allMarks[paper.id] ?? {};
  const { totalScore, attemptedCount, sectionScores } = computePaperScore(
    paper,
    paperMarks
  );

  const [mode, setMode] = useState<"study" | "exam">("study");
  const [showInstructions, setShowInstructions] = useState(false);
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [mcqPicks, setMcqPicks] = useState<Record<string, "A" | "B" | "C" | "D">>({});

  // Pen & Paper numerical check inputs + checked status per question
  const [textInputs, setTextInputs] = useState<Record<string, string[]>>({});
  const [textCheckResults, setTextCheckResults] = useState<
    Record<string, ("correct" | "wrong")[] | undefined>
  >({});

  // Activity interactive choice picks + checked flag per question
  const [activityPicks, setActivityPicks] = useState<
    Record<string, Record<number, string>>
  >({});
  const [activityChecked, setActivityChecked] = useState<Record<string, boolean>>({});
  const [activeActivityBox, setActiveActivityBox] = useState<
    Record<string, number | null>
  >({});

  // Optional 2-hour exam mode countdown timer
  const initialSeconds = paper.durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning || mode !== "exam") return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, mode]);

  const allQuestionIds = paper.sections.flatMap((s) => s.questions.map((q) => q.id));
  const allOpen =
    allQuestionIds.length > 0 && allQuestionIds.every((qid) => Boolean(openSolutions[qid]));

  const handleToggleAllSolutions = () => {
    const nextState = !allOpen;
    const updated: Record<string, boolean> = {};
    for (const qid of allQuestionIds) updated[qid] = nextState;
    setOpenSolutions(updated);
  };

  const handleSwitchMode = (nextMode: "study" | "exam") => {
    setMode(nextMode);
    if (nextMode === "exam") {
      setOpenSolutions({});
    } else {
      setTimerRunning(false);
    }
  };

  const toggleQuestionSolution = (qid: string) => {
    setOpenSolutions((prev) => ({ ...prev, [qid]: !prev[qid] }));
  };

  const handleSelectMcq = (question: PyqQuestion, opt: "A" | "B" | "C" | "D") => {
    setMcqPicks((prev) => ({ ...prev, [question.id]: opt }));
    const earned = question.correctOption === opt ? question.marks : 0;
    setQuestionMark(paper.id, question.id, earned);
  };

  const handleUpdateTextInput = (qid: string, idx: number, val: string, totalFields: number) => {
    setTextInputs((prev) => {
      const current = prev[qid] ?? Array(totalFields).fill("");
      const next = [...current];
      next[idx] = val;
      return { ...prev, [qid]: next };
    });
    // Clear stale check verdict while editing
    setTextCheckResults((prev) => ({ ...prev, [qid]: undefined }));
  };

  const handleCheckTextAnswers = (question: PyqQuestion) => {
    const checks = question.answerChecks ?? [];
    if (checks.length === 0) return;
    const current = textInputs[question.id] ?? Array(checks.length).fill("");
    const results = checks.map((check, idx) => {
      const norm = normalizeAnswerInput(current[idx] ?? "");
      const ok =
        norm.length > 0 &&
        check.accepted.some((ans) => normalizeAnswerInput(ans) === norm);
      return ok ? ("correct" as const) : ("wrong" as const);
    });
    setTextCheckResults((prev) => ({ ...prev, [question.id]: results }));

    if (results.every((r) => r === "correct")) {
      setQuestionMark(paper.id, question.id, question.marks);
    }
  };

  const handleActivityBoxClick = (question: PyqQuestion, boxIdx: number) => {
    setActiveActivityBox((prev) => ({
      ...prev,
      [question.id]: prev[question.id] === boxIdx ? null : boxIdx,
    }));
  };

  const handlePickActivityChoice = (
    question: PyqQuestion,
    boxIdx: number,
    choiceText: string
  ) => {
    const currentPicks = activityPicks[question.id] ?? {};
    const nextPicks = { ...currentPicks, [boxIdx]: choiceText };
    setActivityPicks((prev) => ({ ...prev, [question.id]: nextPicks }));
    setActivityChecked((prev) => ({ ...prev, [question.id]: false }));

    // Auto-advance focus to next unfilled box for quick mobile workflow
    const totalBoxes = question.activityBoxes?.length ?? 0;
    let nextEmpty: number | null = null;
    for (let offset = 1; offset < totalBoxes; offset++) {
      const candidate = (boxIdx + offset) % totalBoxes;
      if (!nextPicks[candidate]) {
        nextEmpty = candidate;
        break;
      }
    }
    setActiveActivityBox((prev) => ({ ...prev, [question.id]: nextEmpty }));
  };

  const handleCheckActivity = (question: PyqQuestion) => {
    const boxes = (question.activityBoxes ?? []).map((b) => t(b));
    const picks = activityPicks[question.id] ?? {};
    let correctCount = 0;
    for (let i = 0; i < boxes.length; i++) {
      if (picks[i] && picks[i] === boxes[i]) {
        correctCount++;
      }
    }
    setActivityChecked((prev) => ({ ...prev, [question.id]: true }));
    setActiveActivityBox((prev) => ({ ...prev, [question.id]: null }));
    const earned = Math.min(question.marks, correctCount * 0.5);
    setQuestionMark(paper.id, question.id, earned);
  };

  const handleResetPaperAll = () => {
    clearPaperMarks(paper.id);
    setMcqPicks({});
    setTextInputs({});
    setTextCheckResults({});
    setActivityPicks({});
    setActivityChecked({});
    setActiveActivityBox({});
  };

  const formatTimer = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const subjectLabel =
    paper.subject === "algebra"
      ? t({ mr: "बीजगणित (भाग १)", semi: "Algebra (Part I)", en: "Algebra (Part I)" })
      : t({ mr: "भूमिती (भाग २)", semi: "Geometry (Part II)", en: "Geometry (Part II)" });

  return (
    <AppShell
      backHref="/books/pyqs"
      title={`${t(paper.session)} • ${paper.subject === "algebra" ? "Algebra" : "Geometry"}`}
    >
      <div className="space-y-4 p-4 pb-8">
        {/* Official Board Header Card */}
        <Card className="overflow-hidden border-0 shadow-md">
          <div
            className={`p-5 text-white ${
              paper.subject === "algebra"
                ? "bg-gradient-to-br from-emerald-800 via-teal-700 to-cyan-700"
                : "bg-gradient-to-br from-teal-800 via-emerald-700 to-green-700"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                <FileText className="h-3 w-3" />
                {paper.paperCode}
              </span>
              <span className="rounded-full bg-amber-400/95 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
                {paper.maxMarks}{" "}
                {t({ mr: "गुण", semi: "Marks", en: "Marks" })}
              </span>
            </div>

            <h1 className="mt-2.5 text-xl font-extrabold tracking-tight">
              {t(paper.session)} — {subjectLabel}
            </h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/90">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {paper.durationMinutes === 135
                  ? t({ mr: "वेळ: २ तास १५ मि.", semi: "Time: 2h 15m", en: "Time: 2h 15m" })
                  : t({ mr: "वेळ: २ तास", semi: "Time: 2 Hours", en: "Time: 2 Hours" })}
              </span>
              <span>• {paper.examDate}</span>
              {paper.totalPages && <span>• {paper.totalPages} Pages</span>}
            </div>

            {/* Pen & Paper Workflow Tip */}
            <div className="mt-3 flex items-start gap-2 rounded-xl bg-white/15 px-3 py-2 text-[11px] leading-relaxed text-white/95">
              <PenTool className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>
                {t({
                  mr: "वही-पेन सोबत ठेवा: प्रश्न वहीत सोडवा, येथे अंतिम उत्तर तपासा आणि ४० पैकी गुण नोंदवा!",
                  semi: "Pen & Paper Tip: प्रश्न वहीत सोडवा, येथे final answer तपासा आणि 40 पैकी स्वतःचे गुण नोंदवा!",
                  en: "Pen & Paper Hybrid: Solve in your notebook, check final answers here, and track your live 40-mark score!",
                })}
              </span>
            </div>

            {paper.specialNote && (
              <div className="mt-2 rounded-xl bg-amber-400/20 px-3 py-2 text-[11px] font-semibold text-amber-100">
                {t(paper.specialNote)}
              </div>
            )}

            {/* Collapsible Official Board Notes */}
            <button
              type="button"
              onClick={() => setShowInstructions((v) => !v)}
              className="mt-2.5 flex w-full items-center justify-between rounded-xl bg-white/15 px-3 py-2 text-left text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <span>
                {t({
                  mr: "बोर्ड परीक्षेच्या अधिकृत सूचना (Notes i–iv)",
                  semi: "Official Board Instructions (Notes i–iv)",
                  en: "Official Board Instructions (Notes i–iv)",
                })}
              </span>
              {showInstructions ? (
                <ChevronUp className="h-4 w-4 shrink-0" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0" />
              )}
            </button>

            {showInstructions && (
              <ul className="mt-2 space-y-1.5 rounded-xl bg-slate-950/25 p-3 text-xs leading-relaxed text-white/95">
                {paper.boardNotes.map((note, idx) => (
                  <li key={idx}>{t(note)}</li>
                ))}
              </ul>
            )}
          </div>
        </Card>

        {/* Sticky Mode Switcher + Live 40-Mark Score + Section Jump Bar */}
        <div className="sticky top-14 z-30 -mx-4 border-b border-slate-200/90 bg-slate-50/95 px-4 py-2.5 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Study vs Exam toggle */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => handleSwitchMode("study")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  mode === "study"
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                {t({ mr: "अभ्यास", semi: "Study", en: "Study" })}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode("exam")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  mode === "exam"
                    ? "bg-blue-700 text-white shadow-2xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Timer className="h-3.5 w-3.5" />
                {paper.durationMinutes === 135
                  ? t({ mr: "टेस्ट (२ तास १५ मि.)", semi: "Exam (2h 15m)", en: "Exam (2h 15m)" })
                  : t({ mr: "टेस्ट (२ तास)", semi: "Exam (2h)", en: "Exam (2h)" })}
              </button>
            </div>

            {/* Live Score Pill + Mode Right Control */}
            <div className="flex items-center gap-1.5">
              <span
                className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-extrabold text-amber-950 tabular-nums"
                title={t({
                  mr: "बोर्ड नियमानुसार कमाल गुण मर्यादेसह स्कोअर",
                  semi: "Live SSC Board score with section caps",
                  en: "Live SSC Board score (with section caps)",
                })}
              >
                <Award className="h-3.5 w-3.5 text-amber-600" />
                {formatMarkValue(totalScore)}/{paper.maxMarks}
              </span>

              {mode === "study" ? (
                <button
                  type="button"
                  onClick={handleToggleAllSolutions}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  {allOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {allOpen
                    ? t({ mr: "लपवा", semi: "Hide", en: "Hide" })
                    : t({ mr: "सर्व उत्तरे", semi: "All Ans", en: "All Ans" })}
                </button>
              ) : (
                <div className="flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-2 py-1 text-xs font-extrabold text-blue-900 tabular-nums">
                  <span>{formatTimer(secondsLeft)}</span>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    aria-label={timerRunning ? "Pause timer" : "Start timer"}
                    className="rounded-md bg-blue-700 p-1 text-white hover:bg-blue-800"
                  >
                    {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(initialSeconds);
                    }}
                    aria-label="Reset timer"
                    className="rounded-md bg-white p-1 text-slate-700 hover:bg-slate-100"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Section Jump Chips */}
          <div className="mt-2 flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {paper.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#sec-${sec.id}`}
                className="shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800"
              >
                {sec.shortNav}
              </a>
            ))}
          </div>
        </div>

        {/* All Board Paper Sections */}
        <div className="space-y-6">
          {paper.sections.map((section) => {
            const secEarned = sectionScores[section.id] ?? 0;
            return (
              <section
                key={section.id}
                id={`sec-${section.id}`}
                className="scroll-mt-36 space-y-3"
              >
                {/* Section Heading Bar */}
                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-2xs">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-sm font-extrabold text-slate-900 sm:text-base">
                      {t(section.title)}
                    </h2>
                    <span className="shrink-0 rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-extrabold text-white tabular-nums">
                      {formatMarkValue(secEarned)}/{section.totalMarks}{" "}
                      {t({ mr: "गुण", semi: "M", en: "M" })}
                    </span>
                  </div>
                  {section.instruction && (
                    <p className="mt-1 text-xs font-medium text-emerald-700">
                      {t(section.instruction)}
                    </p>
                  )}
                </div>

                {/* Questions inside section */}
                <div className="space-y-3">
                  {section.questions.map((question) => (
                    <QuestionCard
                      key={question.id}
                      question={question}
                      earnedMark={
                        typeof paperMarks[question.id] === "number"
                          ? paperMarks[question.id]
                          : null
                      }
                      onSetMark={(val) =>
                        setQuestionMark(paper.id, question.id, val)
                      }
                      solutionOpen={Boolean(openSolutions[question.id])}
                      onToggleSolution={() => toggleQuestionSolution(question.id)}
                      selectedMcq={mcqPicks[question.id]}
                      onSelectMcq={(opt) => handleSelectMcq(question, opt)}
                      textInputs={
                        textInputs[question.id] ??
                        Array(question.answerChecks?.length ?? 0).fill("")
                      }
                      textCheckResults={textCheckResults[question.id]}
                      onTextInputChange={(idx, val) =>
                        handleUpdateTextInput(
                          question.id,
                          idx,
                          val,
                          question.answerChecks?.length ?? 0
                        )
                      }
                      onCheckText={() => handleCheckTextAnswers(question)}
                      activityPicks={activityPicks[question.id] ?? {}}
                      activityChecked={Boolean(activityChecked[question.id])}
                      activeActivityBox={activeActivityBox[question.id] ?? null}
                      onActivityBoxClick={(boxIdx) =>
                        handleActivityBoxClick(question, boxIdx)
                      }
                      onPickActivityChoice={(boxIdx, txt) =>
                        handlePickActivityChoice(question, boxIdx, txt)
                      }
                      onCheckActivity={() => handleCheckActivity(question)}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom Completion / Score Summary + Practiced Toggle Card */}
        <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/70">
          <CardContent className="space-y-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/70 pb-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {t({
                    mr: "तुमचा बोर्ड पेपर स्कोरकार्ड",
                    semi: "Your SSC Board Score Summary",
                    en: "Your SSC Board Score Summary",
                  })}
                </p>
                <p className="text-xl font-extrabold text-slate-900 tabular-nums">
                  {formatMarkValue(totalScore)} / {paper.maxMarks}{" "}
                  <span className="text-xs font-semibold text-slate-600">
                    ({attemptedCount}{" "}
                    {t({ mr: "उपप्रश्न तपासले", semi: "checked", en: "checked" })})
                  </span>
                </p>
              </div>
              {attemptedCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetPaperAll}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t({ mr: "गुण रीसेट करा", semi: "Reset Marks", en: "Reset Marks" })}
                </button>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    {practiced
                      ? t({
                          mr: "हा बोर्ड पेपर सराव पूर्ण म्हणून नोंदवला आहे!",
                          semi: "हा बोर्ड पेपर Practiced म्हणून नोंदवला आहे!",
                          en: "Paper marked as practiced!",
                        })
                      : t({
                          mr: "पेपर पूर्ण झाला? सराव नोंदवा",
                          semi: "पेपर सराव पूर्ण झाला का?",
                          en: "Finished practicing this paper?",
                        })}
                  </p>
                  <p className="text-xs text-slate-600">
                    {t({
                      mr: "तुमची PYQ प्रगती व गुण या डिव्हाइसवर सुरक्षित जतन राहतील.",
                      semi: "तुमची PYQ progress व गुण या डिव्हाइसवर सेव्ह राहतील.",
                      en: "Your PYQ progress and score save automatically on this device.",
                    })}
                  </p>
                </div>
              </div>
              <Button
                type="button"
                onClick={() => togglePracticed(paper.id)}
                className={`shrink-0 rounded-xl font-bold ${
                  practiced
                    ? "bg-emerald-700 text-white hover:bg-emerald-800"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                <CheckCircle2 className="mr-1.5 h-4 w-4" />
                {practiced
                  ? t({ mr: "सराव पूर्ण ✓", semi: "Practiced ✓", en: "Practiced ✓" })
                  : t({ mr: "पूर्ण झाले ✓", semi: "Mark Practiced", en: "Mark Practiced" })}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function QuestionCard({
  question,
  earnedMark,
  onSetMark,
  solutionOpen,
  onToggleSolution,
  selectedMcq,
  onSelectMcq,
  textInputs,
  textCheckResults,
  onTextInputChange,
  onCheckText,
  activityPicks,
  activityChecked,
  activeActivityBox,
  onActivityBoxClick,
  onPickActivityChoice,
  onCheckActivity,
}: {
  question: PyqQuestion;
  earnedMark: number | null;
  onSetMark: (val: number | null) => void;
  solutionOpen: boolean;
  onToggleSolution: () => void;
  selectedMcq?: "A" | "B" | "C" | "D";
  onSelectMcq: (opt: "A" | "B" | "C" | "D") => void;
  textInputs: string[];
  textCheckResults?: ("correct" | "wrong")[];
  onTextInputChange: (idx: number, val: string) => void;
  onCheckText: () => void;
  activityPicks: Record<number, string>;
  activityChecked: boolean;
  activeActivityBox: number | null;
  onActivityBoxClick: (boxIdx: number) => void;
  onPickActivityChoice: (boxIdx: number, choiceText: string) => void;
  onCheckActivity: () => void;
}) {
  const { t } = useLanguage();

  const resolvedBoxes = (question.activityBoxes ?? []).map((b) => t(b));
  const resolvedBoxChoices =
    question.activityBoxChoices?.map((list) => list.map((item) => t(item))) ?? [];

  const filledBoxCount = resolvedBoxes.filter((_, idx) => Boolean(activityPicks[idx])).length;
  const correctBoxCount = resolvedBoxes.filter(
    (ans, idx) => activityPicks[idx] === ans
  ).length;

  const hasInteractiveTable =
    question.type === "activity" &&
    Boolean(question.table) &&
    question.table!.rows.some((row) =>
      row.some((cell) => {
        const txt = typeof cell === "string" ? cell : t(cell);
        return txt.includes("[[box:");
      })
    );

  const activityContext =
    question.type === "activity"
      ? {
          boxes: resolvedBoxes,
          revealed: solutionOpen,
          checked: activityChecked,
          activeBoxIndex: activeActivityBox,
          pickedBoxes: activityPicks,
          onBoxClick: onActivityBoxClick,
        }
      : undefined;

  const markButtons = getMarkButtonsForMax(question.marks);
  const allTextCorrect =
    Boolean(textCheckResults) &&
    textCheckResults!.length > 0 &&
    textCheckResults!.every((r) => r === "correct");

  return (
    <Card className="overflow-hidden border-slate-200/90 bg-white shadow-2xs">
      <CardContent className="space-y-3 p-4">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-2 py-0.5 text-xs font-extrabold text-white">
              {question.label}
            </span>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-800">
              {t(question.chapterRef)}
            </span>
          </div>
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold tabular-nums ${
              earnedMark !== null
                ? earnedMark === question.marks
                  ? "bg-emerald-600 text-white"
                  : "bg-amber-100 text-amber-900"
                : "bg-emerald-50 text-emerald-800"
            }`}
          >
            {earnedMark !== null
              ? `${formatMarkValue(earnedMark)}/${question.marks}`
              : question.marks}{" "}
            {question.marks === 1
              ? t({ mr: "गुण", semi: "Mark", en: "Mark" })
              : t({ mr: "गुण", semi: "Marks", en: "Marks" })}
          </span>
        </div>

        {/* Question Prompt */}
        <RichMathText
          text={t(question.prompt)}
          className="text-sm font-medium text-slate-900"
        />

        {/* Optional Subprompts */}
        {question.subPrompts && question.subPrompts.length > 0 && (
          <div className="space-y-1.5 rounded-xl bg-slate-50 px-3 py-2.5 text-sm text-slate-800">
            {question.subPrompts.map((sub) => (
              <div key={sub.label} className="flex items-start gap-2">
                <span className="font-bold text-slate-900 shrink-0">{sub.label}</span>
                <RichMathText text={t(sub.text)} className="flex-1" />
              </div>
            ))}
          </div>
        )}

        {/* Question Table (rendered above unless it's an interactive Activity fill-in table) */}
        {question.table && !hasInteractiveTable && (
          <PyqTableView table={question.table} />
        )}

        {/* Question Diagram */}
        {question.diagram && <PyqDiagram id={question.diagram} />}

        {/* MCQ Options */}
        {question.type === "mcq" && question.options && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            {question.options.map((opt) => {
              const isPicked = selectedMcq === opt.label;
              const isCorrect = question.correctOption === opt.label;
              let btnStyle =
                "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-300 hover:bg-blue-50/50";
              if (selectedMcq) {
                if (isCorrect) {
                  btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold";
                } else if (isPicked) {
                  btnStyle = "border-rose-400 bg-rose-50 text-rose-900";
                }
              }

              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => onSelectMcq(opt.label)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm transition-colors ${btnStyle}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-extrabold text-slate-900 shadow-2xs">
                      {opt.label}
                    </span>
                    <RichMathText text={t(opt.text)} className="truncate" />
                  </div>
                  {selectedMcq && isCorrect && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  )}
                  {selectedMcq && isPicked && !isCorrect && (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Activity Box Sheet + Interactive Quick Chip Picker */}
        {question.type === "activity" &&
          (question.activityLines || hasInteractiveTable) && (
          <div className="space-y-2.5 rounded-2xl border border-blue-200/80 bg-blue-50/35 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wide text-blue-800">
                <Sparkles className="h-3 w-3" />
                {t({ mr: "कृती (Activity)", semi: "Activity Sheet", en: "Activity" })}
              </span>
              {!solutionOpen && (
                <span className="text-[11px] font-medium text-blue-700">
                  {t({
                    mr: "रिकाम्या चौकटी [?] वर क्लिक करून पर्याय निवडा",
                    semi: "Tap any [?] box to fill from choices",
                    en: "Tap any [?] box to fill your answer",
                  })}
                </span>
              )}
            </div>

            {question.activityIntro && (
              <RichMathText
                text={t(question.activityIntro)}
                className="text-xs font-medium text-slate-700"
              />
            )}

            {question.activityLines && (
              <div className="space-y-2.5 rounded-xl border border-white bg-white/95 p-3">
                {question.activityLines.map((line, lIdx) => (
                  <ActivityTemplateLine
                    key={lIdx}
                    template={t(line.template)}
                    boxes={resolvedBoxes}
                    revealed={solutionOpen}
                    checked={activityChecked}
                    activeBoxIndex={activeActivityBox}
                    pickedBoxes={activityPicks}
                    onBoxClick={onActivityBoxClick}
                  />
                ))}
              </div>
            )}

            {hasInteractiveTable && question.table && (
              <PyqTableView
                table={question.table}
                activityContext={activityContext}
              />
            )}

            {/* Active Box Choice Picker */}
            {!solutionOpen &&
              activeActivityBox !== null &&
              resolvedBoxChoices[activeActivityBox] && (
                <div className="rounded-xl border border-blue-300 bg-white p-2.5 shadow-xs">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-blue-900">
                    <span>
                      {t({
                        mr: `चौकट #${activeActivityBox + 1} साठी पर्याय निवडा:`,
                        semi: `Choose value for Box #${activeActivityBox + 1}:`,
                        en: `Choose value for Box #${activeActivityBox + 1}:`,
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() => onActivityBoxClick(activeActivityBox)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {resolvedBoxChoices[activeActivityBox].map((choice, cIdx) => {
                      const isCurrent = activityPicks[activeActivityBox] === choice;
                      return (
                        <button
                          key={cIdx}
                          type="button"
                          onClick={() =>
                            onPickActivityChoice(activeActivityBox, choice)
                          }
                          className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                            isCurrent
                              ? "border-blue-600 bg-blue-600 text-white"
                              : "border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 hover:bg-blue-50"
                          }`}
                        >
                          <InlineTokens text={choice} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            {/* Activity Check Button & Result */}
            {!solutionOpen && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <span className="text-[11px] font-semibold text-slate-600 tabular-nums">
                  {activityChecked
                    ? t({
                        mr: `${correctBoxCount}/${resolvedBoxes.length} चौकटी बरोबर (${formatMarkValue(correctBoxCount * 0.5)} गुण)`,
                        semi: `${correctBoxCount}/${resolvedBoxes.length} boxes correct (${formatMarkValue(correctBoxCount * 0.5)} M)`,
                        en: `${correctBoxCount}/${resolvedBoxes.length} boxes correct (${formatMarkValue(correctBoxCount * 0.5)} M)`,
                      })
                    : t({
                        mr: `${filledBoxCount}/${resolvedBoxes.length} चौकटी भरल्या`,
                        semi: `${filledBoxCount}/${resolvedBoxes.length} filled`,
                        en: `${filledBoxCount}/${resolvedBoxes.length} filled`,
                      })}
                </span>
                <button
                  type="button"
                  disabled={filledBoxCount === 0}
                  onClick={onCheckActivity}
                  className="inline-flex items-center gap-1 rounded-xl bg-blue-700 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Check className="h-3.5 w-3.5" />
                  {t({ mr: "कृती तपासा", semi: "Check Activity", en: "Check Activity" })}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Pen & Paper Final Answer Checker (for numerical/fraction questions) */}
        {question.answerChecks && question.answerChecks.length > 0 && (
          <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/85 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-slate-700">
              <PenTool className="h-3.5 w-3.5 text-emerald-700" />
              {t({
                mr: "वहीतील अंतिम उत्तर येथे तपासा",
                semi: "Check Your Notebook Answer",
                en: "Check Your Notebook Answer",
              })}
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {question.answerChecks.map((check, cIdx) => {
                const status = textCheckResults?.[cIdx];
                return (
                  <div
                    key={cIdx}
                    className={`flex items-center gap-2 rounded-xl border bg-white px-2.5 py-1.5 ${
                      status === "correct"
                        ? "border-emerald-500 bg-emerald-50/40"
                        : status === "wrong"
                          ? "border-rose-400 bg-rose-50/40"
                          : "border-slate-200"
                    }`}
                  >
                    <span className="shrink-0 text-xs font-bold text-slate-700">
                      <InlineTokens text={t(check.label)} />
                    </span>
                    <input
                      type="text"
                      value={textInputs[cIdx] ?? ""}
                      onChange={(e) => onTextInputChange(cIdx, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") onCheckText();
                      }}
                      placeholder={t({
                        mr: "उत्तर लिहा...",
                        semi: "Type answer...",
                        en: "Type answer...",
                      })}
                      aria-label={t(check.label)}
                      className="min-w-0 flex-1 bg-transparent text-sm font-bold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
                    />
                    {status === "correct" && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    )}
                    {status === "wrong" && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              {textCheckResults ? (
                <span
                  className={`text-xs font-bold ${
                    allTextCorrect ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {allTextCorrect
                    ? t({
                        mr: "अचूक उत्तर! ✓ (पूर्ण गुण जोडले — खाली पायऱ्या तपासा)",
                        semi: "Exact match! ✓ (Full marks added — verify steps below)",
                        en: "Correct answer! ✓ (Full marks added — check steps below)",
                      })
                    : t({
                        mr: "थोडा फरक आहे — पुन्हा तपासा किंवा खाली उत्तर पहा.",
                        semi: "Mismatch — recheck notebook calculation or view solution.",
                        en: "Doesn't match yet — recheck or view steps below.",
                      })}
                </span>
              ) : (
                <span className="text-[11px] text-slate-500">
                  {t({
                    mr: "फक्त अंतिम संख्या किंवा अपूर्णांक टाका",
                    semi: "फक्त final number किंवा fraction लिहा",
                    en: "Enter only the final number or fraction",
                  })}
                </span>
              )}
              <button
                type="button"
                onClick={onCheckText}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
              >
                <Check className="h-3.5 w-3.5" />
                {t({ mr: "तपासा", semi: "Check", en: "Check" })}
              </button>
            </div>
          </div>
        )}

        {/* Board Self-Mark Strip + Toggle Solution */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2">
          <span className="text-[11px] font-bold text-slate-700">
            {t({ mr: "मिळालेले गुण:", semi: "My Score:", en: "My Score:" })}
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {markButtons.map((val) => {
              const isSelected = earnedMark === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => onSetMark(isSelected ? null : val)}
                  className={`min-w-[2rem] rounded-lg border px-2 py-1 text-xs font-extrabold transition-colors tabular-nums ${
                    isSelected
                      ? val === question.marks
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : val === 0
                          ? "border-rose-500 bg-rose-500 text-white"
                          : "border-amber-500 bg-amber-500 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {formatMarkValue(val)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Toggle Solution Button */}
        <div>
          <button
            type="button"
            onClick={onToggleSolution}
            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
              solutionOpen
                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                : "border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100"
            }`}
          >
            {solutionOpen ? (
              <>
                <ChevronUp className="h-4 w-4" />
                {t({ mr: "उत्तर लपवा", semi: "Hide Solution", en: "Hide Solution" })}
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                {t({
                  mr: "उत्तर, स्टेप्स व गुण विभागणी पहा",
                  semi: "View Solution & Marking Scheme",
                  en: "View Solution & Marking Scheme",
                })}
              </>
            )}
          </button>
        </div>

        {/* Collapsible Solution & Marking Scheme */}
        {solutionOpen && (
          <div className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-sm">
            <div className="space-y-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                {t({
                  mr: "पायरी-दर-पायरी स्पष्टीकरण",
                  semi: "Step-by-Step Board Solution",
                  en: "Step-by-Step Solution",
                })}
              </p>
              <div className="space-y-1.5 text-slate-800">
                {question.solutionSteps.map((step, sIdx) => (
                  <RichMathText key={sIdx} text={t(step)} />
                ))}
              </div>
            </div>

            {question.solutionTable && <PyqTableView table={question.solutionTable} />}

            {question.solutionDiagram && <PyqDiagram id={question.solutionDiagram} />}

            {/* Final Answer */}
            <div className="rounded-xl border border-emerald-300 bg-white px-3 py-2 text-sm font-semibold text-emerald-950">
              <span className="mr-1.5 text-xs font-extrabold uppercase text-emerald-700">
                {t({ mr: "अंतिम उत्तर:", semi: "Ans:", en: "Ans:" })}
              </span>
              <RichMathText text={t(question.finalAnswer)} className="inline" />
            </div>

            {/* Official Marking Scheme */}
            <div className="rounded-xl bg-amber-50/90 px-3 py-2 text-xs text-amber-950 border border-amber-200/80">
              <span className="mr-1.5 font-extrabold text-amber-800">
                {t({ mr: "बोर्ड गुण विभागणी:", semi: "Marking Scheme:", en: "Marking Scheme:" })}
              </span>
              <RichMathText text={t(question.markingScheme)} className="inline" />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PyqTableView({
  table,
  activityContext,
}: {
  table: PyqTable;
  activityContext?: {
    boxes: string[];
    revealed: boolean;
    checked: boolean;
    activeBoxIndex: number | null;
    pickedBoxes: Record<number, string>;
    onBoxClick: (idx: number) => void;
  };
}) {
  const { t } = useLanguage();

  const renderCell = (cell: LocalizedText | string) =>
    typeof cell === "string" ? cell : t(cell);

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full border-collapse text-center text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-100/90 text-slate-900">
            {table.headers.map((h, i) => (
              <th key={i} className="border-r border-slate-200 px-2.5 py-2 font-bold last:border-r-0">
                <RichMathText text={t(h)} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className="border-b border-slate-100 last:border-b-0">
              {row.map((cell, cIdx) => {
                const raw = renderCell(cell);
                return (
                  <td
                    key={cIdx}
                    className="border-r border-slate-100 px-2.5 py-1.5 font-medium text-slate-800 last:border-r-0"
                  >
                    {activityContext && raw.includes("[[box:") ? (
                      <div className="flex justify-center">
                        <ActivityTemplateLine
                          template={raw}
                          boxes={activityContext.boxes}
                          revealed={activityContext.revealed}
                          checked={activityContext.checked}
                          activeBoxIndex={activityContext.activeBoxIndex}
                          pickedBoxes={activityContext.pickedBoxes}
                          onBoxClick={activityContext.onBoxClick}
                        />
                      </div>
                    ) : (
                      <RichMathText text={raw} />
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
