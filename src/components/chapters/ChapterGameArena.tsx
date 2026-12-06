"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Flame,
  Gamepad2,
  Puzzle,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import { useLanguage, type LocalizedText } from "@/lib/i18n";
import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

export interface SprintCard {
  id: string;
  prompt: LocalizedText;
  promptLatex?: string;
  options: { label: string; latex?: string; correct: boolean }[];
  hint: LocalizedText;
}

export interface FormulaMatchPair {
  id: string;
  left: string;
  leftIsLatex?: boolean;
  rightLatex: string;
}

export interface ChapterGameDeck {
  chapterId: "trigonometry" | "mensuration" | string;
  chapterTitle: LocalizedText;
  sprintSubtitle: LocalizedText;
  matchSubtitle: LocalizedText;
  sprintCards: SprintCard[];
  matchRounds: {
    id: string;
    title: LocalizedText;
    pairs: FormulaMatchPair[];
  }[];
}

type ActiveGameMode = "idle" | "sprint" | "sprint-done" | "match";

const SPRINT_DURATION = 60;

function playTone(type: "right" | "wrong" | "win", muted: boolean) {
  if (muted || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === "right") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(784, now + 0.12);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === "wrong") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(160, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    }
    window.setTimeout(() => void ctx.close(), 450);
  } catch {
    // Audio context blocked or unsupported
  }
}

export function ChapterGameArena({
  deck,
  accent = "purple",
}: {
  deck: ChapterGameDeck;
  accent?: "purple" | "orange" | "emerald" | "teal" | "sky" | "indigo";
}) {
  const { t } = useLanguage();
  const { chapterGameStats, recordChapterGameResult } = useProgress();
  const stats = chapterGameStats[deck.chapterId];

  const [mode, setMode] = useState<ActiveGameMode>("idle");
  const [muted, setMuted] = useState(false);

  // Sprint state
  const [timeLeft, setTimeLeft] = useState(SPRINT_DURATION);
  const [cardIdx, setCardIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [sprintCardsOrder, setSprintCardsOrder] = useState<SprintCard[]>(
    deck.sprintCards
  );
  const recordedSprintRef = useRef(false);

  // Formula Match state
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlashId, setWrongFlashId] = useState<string | null>(null);
  const [roundXPClaimed, setRoundXPClaimed] = useState(false);

  const finishSprint = useCallback(
    (finalScore: number, finalCorrect: number, finalTotal: number, finalMaxCombo: number) => {
      if (recordedSprintRef.current) return;
      recordedSprintRef.current = true;
      const accuracy =
        finalTotal > 0 ? Math.round((finalCorrect / finalTotal) * 100) : 0;
      const xpEarned = Math.max(10, Math.round(finalScore / 2));
      recordChapterGameResult({
        chapterId: deck.chapterId,
        xpEarned,
        score: finalScore,
        accuracy,
        maxCombo: finalMaxCombo,
      });
      playTone("win", muted);
      setMode("sprint-done");
    },
    [deck.chapterId, muted, recordChapterGameResult]
  );

  // Countdown Timer for 60s Sprint
  useEffect(() => {
    if (mode !== "sprint") return;
    if (timeLeft <= 0) {
      finishSprint(score, correctCount, answeredCount, maxCombo);
      return;
    }
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, timeLeft, score, correctCount, answeredCount, maxCombo, finishSprint]);

  const startSprint = () => {
    const shuffle = <T,>(arr: T[]): T[] => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };
    const shuffled = shuffle(deck.sprintCards).map((card) => ({
      ...card,
      options: shuffle(card.options),
    }));
    setSprintCardsOrder(shuffled);
    setTimeLeft(SPRINT_DURATION);
    setCardIdx(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setAnsweredCount(0);
    setCorrectCount(0);
    setPickedIdx(null);
    recordedSprintRef.current = false;
    setMode("sprint");
  };

  const handleSprintPick = (idx: number) => {
    if (pickedIdx !== null || mode !== "sprint") return;
    const card = sprintCardsOrder[cardIdx];
    const isRight = Boolean(card.options[idx]?.correct);
    setPickedIdx(idx);

    const nextAnswered = answeredCount + 1;
    const nextCorrect = isRight ? correctCount + 1 : correctCount;
    const nextCombo = isRight ? combo + 1 : 0;
    const nextMaxCombo = Math.max(maxCombo, nextCombo);
    const mult = nextCombo >= 5 ? 3 : nextCombo >= 3 ? 2 : 1;
    const nextScore = isRight ? score + 10 * mult : score;

    setAnsweredCount(nextAnswered);
    setCorrectCount(nextCorrect);
    setCombo(nextCombo);
    setMaxCombo(nextMaxCombo);
    setScore(nextScore);

    playTone(isRight ? "right" : "wrong", muted);

    window.setTimeout(
      () => {
        setPickedIdx(null);
        if (cardIdx + 1 >= sprintCardsOrder.length) {
          finishSprint(nextScore, nextCorrect, nextAnswered, nextMaxCombo);
        } else {
          setCardIdx((i) => i + 1);
        }
      },
      isRight ? 520 : 1250
    );
  };

  // Formula Match helpers
  const activeRound = deck.matchRounds[roundIdx] ?? deck.matchRounds[0];
  const shuffledRights = useMemo(() => {
    const list = activeRound.pairs;
    if (list.length === 4) {
      // Explicit derangements so no right-side item sits directly opposite its prompt
      const maps = [
        [2, 0, 3, 1],
        [1, 3, 0, 2],
        [3, 2, 1, 0],
      ];
      const order = maps[roundIdx % maps.length];
      return order.map((idx) => list[idx]);
    }
    return [...list].reverse();
  }, [activeRound, roundIdx]);

  const startMatch = (targetRound = 0) => {
    setRoundIdx(targetRound);
    setSelectedLeftId(null);
    setMatchedIds([]);
    setWrongFlashId(null);
    setRoundXPClaimed(false);
    setMode("match");
  };

  const handleMatchRightTap = (rightId: string) => {
    if (!selectedLeftId || matchedIds.includes(rightId)) return;
    if (selectedLeftId === rightId) {
      const nextMatched = [...matchedIds, rightId];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      playTone("right", muted);

      if (nextMatched.length === activeRound.pairs.length && !roundXPClaimed) {
        setRoundXPClaimed(true);
        recordChapterGameResult({
          chapterId: deck.chapterId,
          xpEarned: 40,
          accuracy: 100,
        });
        playTone("win", muted);
      }
    } else {
      playTone("wrong", muted);
      setWrongFlashId(rightId);
      window.setTimeout(() => setWrongFlashId(null), 500);
    }
  };

  const accentCardClass =
    accent === "orange"
      ? "border-orange-300/80 bg-gradient-to-br from-orange-50 via-white to-amber-50/70"
      : accent === "emerald"
        ? "border-emerald-300/80 bg-gradient-to-br from-emerald-50 via-white to-teal-50/70"
        : accent === "teal"
          ? "border-teal-300/80 bg-gradient-to-br from-teal-50 via-white to-cyan-50/70"
          : accent === "sky"
            ? "border-sky-300/80 bg-gradient-to-br from-sky-50 via-white to-blue-50/70"
            : accent === "indigo"
              ? "border-indigo-300/80 bg-gradient-to-br from-indigo-50 via-white to-violet-50/70"
              : "border-purple-300/80 bg-gradient-to-br from-purple-50 via-white to-indigo-50/70";

  const accentBadgeBg =
    accent === "orange"
      ? "bg-orange-100 text-orange-800"
      : accent === "emerald"
        ? "bg-emerald-100 text-emerald-800"
        : accent === "teal"
          ? "bg-teal-100 text-teal-800"
          : accent === "sky"
            ? "bg-sky-100 text-sky-800"
            : accent === "indigo"
              ? "bg-indigo-100 text-indigo-800"
              : "bg-purple-100 text-purple-800";

  const currentCard = sprintCardsOrder[cardIdx];
  const comboMultiplier = combo >= 5 ? 3 : combo >= 3 ? 2 : 1;

  return (
    <section id="challenge" className="scroll-mt-20 space-y-2">
      <Card className={cn("overflow-hidden border-2 shadow-sm", accentCardClass)}>
        <CardContent className="p-3.5 space-y-3">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                  accentBadgeBg
                )}
              >
                <Gamepad2 className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h2 className="text-sm font-extrabold text-slate-900 truncate">
                    {t({
                      mr: "चॅलेंज झोन (Game Arena)",
                      semi: "Chapter Challenge Arena",
                      en: "Chapter Challenge Arena",
                    })}
                  </h2>
                  {stats && stats.bestScore > 0 && (
                    <Badge variant="success" className="px-1.5 py-0 text-[10px]">
                      Best: {stats.bestScore}
                    </Badge>
                  )}
                </div>
                <p className="truncate text-[11px] text-slate-500">
                  {t(deck.chapterTitle)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute game sounds" : "Mute game sounds"}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                {muted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
              {mode !== "idle" && (
                <button
                  type="button"
                  onClick={() => setMode("idle")}
                  aria-label="Close game arena"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-rose-600 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* IDLE LAUNCHER */}
          {mode === "idle" && (
            <div className="space-y-2.5">
              {stats && stats.gamesPlayed > 0 && (
                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-white/90 p-2 border border-slate-200/80 text-center">
                  <div>
                    <div className="text-xs font-extrabold text-slate-900 tabular-nums">
                      {stats.bestScore} pts
                    </div>
                    <div className="text-[10px] text-slate-500">Best Sprint</div>
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-amber-700 tabular-nums">
                      {stats.maxCombo}x
                    </div>
                    <div className="text-[10px] text-slate-500">Max Combo</div>
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-emerald-700 tabular-nums">
                      {stats.gamesPlayed}
                    </div>
                    <div className="text-[10px] text-slate-500">Played</div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={startSprint}
                  className="flex flex-col items-start gap-1 rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-xs hover:border-blue-400 hover:bg-blue-50/40 transition cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                    <Zap className="h-3 w-3" />
                    60s Timer
                  </span>
                  <span className="text-xs font-extrabold text-slate-900">
                    {t({
                      mr: "६०s स्पीड स्प्रिंट",
                      semi: "60s Speed Sprint",
                      en: "60s Speed Sprint",
                    })}
                  </span>
                  <span className="text-[10px] leading-tight text-slate-500">
                    {t(deck.sprintSubtitle)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => startMatch(0)}
                  className="flex flex-col items-start gap-1 rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-xs hover:border-emerald-400 hover:bg-emerald-50/40 transition cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                    <Puzzle className="h-3 w-3" />
                    {deck.matchRounds.length} Rounds
                  </span>
                  <span className="text-xs font-extrabold text-slate-900">
                    {t({
                      mr: "सूत्र जोड्या लावा",
                      semi: "Formula Match",
                      en: "Formula Match",
                    })}
                  </span>
                  <span className="text-[10px] leading-tight text-slate-500">
                    {t(deck.matchSubtitle)}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* MODE A: 60s BOARD SPRINT */}
          {mode === "sprint" && currentCard && (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3">
              {/* Top HUD */}
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "rounded-lg px-2 py-0.5 font-extrabold tabular-nums",
                      timeLeft <= 10
                        ? "bg-rose-100 text-rose-700 animate-pulse"
                        : "bg-slate-900 text-white"
                    )}
                  >
                    {timeLeft}s
                  </span>
                  {combo >= 2 && (
                    <span className="inline-flex items-center gap-0.5 rounded-lg bg-orange-100 px-2 py-0.5 text-[11px] font-extrabold text-orange-700">
                      <Flame className="h-3 w-3 fill-current" />
                      {combo} ({comboMultiplier}x)
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 font-extrabold text-blue-800 tabular-nums">
                  <span>
                    {cardIdx + 1}/{sprintCardsOrder.length}
                  </span>
                  <span className="rounded-lg bg-blue-50 px-2 py-0.5">
                    {score} pts
                  </span>
                </div>
              </div>

              {/* Countdown Progress Bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={cn(
                    "h-full transition-all duration-700",
                    timeLeft <= 10 ? "bg-rose-500" : "bg-blue-600"
                  )}
                  style={{ width: `${(timeLeft / SPRINT_DURATION) * 100}%` }}
                />
              </div>

              {/* Prompt */}
              <div className="space-y-1.5 rounded-xl bg-slate-50 p-3 border border-slate-100">
                <p className="text-xs font-extrabold text-slate-900 leading-snug">
                  {t(currentCard.prompt)}
                </p>
                {currentCard.promptLatex && (
                  <div className="text-sm text-blue-950">
                    <MathFormula latex={currentCard.promptLatex} display />
                  </div>
                )}
              </div>

              {/* 4 Options */}
              <div className="grid grid-cols-2 gap-2">
                {currentCard.options.map((opt, idx) => {
                  const isPicked = pickedIdx === idx;
                  const showReveal = pickedIdx !== null;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={showReveal}
                      onClick={() => handleSprintPick(idx)}
                      className={cn(
                        "flex min-h-11 items-center justify-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-bold transition cursor-pointer text-center",
                        !showReveal &&
                          "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40",
                        showReveal &&
                          opt.correct &&
                          "border-emerald-500 bg-emerald-50 text-emerald-900",
                        showReveal &&
                          isPicked &&
                          !opt.correct &&
                          "border-rose-500 bg-rose-50 text-rose-900",
                        showReveal &&
                          !isPicked &&
                          !opt.correct &&
                          "border-slate-200 bg-slate-50 opacity-50"
                      )}
                    >
                      {showReveal && opt.correct && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      )}
                      {showReveal && isPicked && !opt.correct && (
                        <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600" />
                      )}
                      <span>
                        {opt.latex ? <MathFormula latex={opt.latex} /> : opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Wrong Answer Instant Hint */}
              {pickedIdx !== null && !currentCard.options[pickedIdx]?.correct && (
                <p className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-900 border border-amber-200">
                  💡 {t(currentCard.hint)}
                </p>
              )}
            </div>
          )}

          {/* SPRINT RESULTS SCREEN */}
          {mode === "sprint-done" && (
            <div className="space-y-3 rounded-2xl border border-emerald-200 bg-white p-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <Trophy className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {t({
                    mr: "स्प्रिंट पूर्ण!",
                    semi: "Sprint Complete!",
                    en: "Sprint Complete!",
                  })}
                </h3>
                <p className="text-xs text-slate-500">
                  +{Math.max(10, Math.round(score / 2))} XP added to your profile
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-blue-50 p-2">
                  <div className="text-sm font-extrabold text-blue-800 tabular-nums">
                    {score}
                  </div>
                  <div className="text-[10px] text-slate-600">Score</div>
                </div>
                <div className="rounded-xl bg-emerald-50 p-2">
                  <div className="text-sm font-extrabold text-emerald-800 tabular-nums">
                    {answeredCount > 0
                      ? `${Math.round((correctCount / answeredCount) * 100)}%`
                      : "0%"}
                  </div>
                  <div className="text-[10px] text-slate-600">Accuracy</div>
                </div>
                <div className="rounded-xl bg-amber-50 p-2">
                  <div className="text-sm font-extrabold text-amber-800 tabular-nums">
                    {maxCombo}x
                  </div>
                  <div className="text-[10px] text-slate-600">Max Combo</div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" className="flex-1" onClick={startSprint}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t({ mr: "पुन्हा खेळा", semi: "Play Again", en: "Play Again" })}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => startMatch(0)}
                >
                  <Puzzle className="h-3.5 w-3.5" />
                  Formula Match
                </Button>
              </div>
            </div>
          )}

          {/* MODE B: FORMULA PAIR MATCH */}
          {mode === "match" && (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-800 truncate">
                  {t(activeRound.title)}
                </span>
                <div className="flex gap-1 shrink-0">
                  {deck.matchRounds.map((r, i) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => startMatch(i)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[10px] font-bold cursor-pointer transition",
                        roundIdx === i
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      )}
                    >
                      R{i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-[11px] text-slate-500">
                {t({
                  mr: "डावीकडील एक आणि उजवीकडील योग्य सूत्र निवडून जोडी लावा:",
                  semi: "Left मधून एक tap करा आणि Right मधले बरोबर formula match करा:",
                  en: "Tap a prompt on the left, then tap its matching formula on the right:",
                })}
              </p>

              <div className="grid grid-cols-2 gap-2">
                {/* Left Prompts */}
                <div className="space-y-2">
                  {activeRound.pairs.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isSelected = selectedLeftId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => setSelectedLeftId(pair.id)}
                        className={cn(
                          "flex min-h-12 w-full items-center justify-center overflow-x-auto max-w-full rounded-xl border px-2 py-1.5 text-[11px] font-bold transition cursor-pointer text-center",
                          isMatched &&
                            "border-emerald-400 bg-emerald-50 text-emerald-800 opacity-75",
                          !isMatched &&
                            isSelected &&
                            "border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-200",
                          !isMatched &&
                            !isSelected &&
                            "border-slate-200 bg-slate-50 hover:bg-slate-100"
                        )}
                      >
                        {pair.leftIsLatex ? (
                          <MathFormula latex={pair.left} />
                        ) : (
                          <span>{pair.left}</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right Shuffled Targets */}
                <div className="space-y-2">
                  {shuffledRights.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isWrong = wrongFlashId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => handleMatchRightTap(pair.id)}
                        className={cn(
                          "flex min-h-12 w-full items-center justify-center overflow-x-auto max-w-full rounded-xl border px-2 py-1.5 text-[11px] font-bold transition cursor-pointer text-center",
                          isMatched &&
                            "border-emerald-400 bg-emerald-50 text-emerald-800 opacity-75",
                          !isMatched &&
                            isWrong &&
                            "border-rose-500 bg-rose-50 text-rose-800",
                          !isMatched &&
                            !isWrong &&
                            "border-slate-200 bg-white hover:border-emerald-400"
                        )}
                      >
                        <MathFormula latex={pair.rightLatex} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {matchedIds.length === activeRound.pairs.length && (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                    <Sparkles className="h-4 w-4 text-emerald-600" />
                    <span>All Matched! +40 XP</span>
                  </div>
                  {roundIdx < deck.matchRounds.length - 1 ? (
                    <Button
                      size="sm"
                      onClick={() => startMatch(roundIdx + 1)}
                    >
                      Next Round →
                    </Button>
                  ) : (
                    <Button size="sm" onClick={startSprint}>
                      Play 60s Sprint →
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
