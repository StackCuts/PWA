"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { LocalizedText } from "@/lib/i18n";

export type LiveModuleId =
  | "sim-m1"
  | "sim-m2"
  | "sim-m3"
  | "sim-m4"
  | "pyth-m1"
  | "pyth-m2"
  | "pyth-m3"
  | "pyth-m4"
  | "circle-m1"
  | "circle-m2"
  | "circle-m3"
  | "circle-m4"
  | "const-m1"
  | "const-m2"
  | "const-m3"
  | "const-m4"
  | "coord-m1"
  | "coord-m2"
  | "coord-m3"
  | "coord-m4"
  | "trig-m1"
  | "trig-m2"
  | "trig-m3"
  | "trig-m4"
  | "mens-m1"
  | "mens-m2"
  | "mens-m3"
  | "mens-m4"
  | "alg1-m1"
  | "alg1-m2"
  | "alg1-m3"
  | "alg1-m4"
  | "alg2-m1"
  | "alg2-m2"
  | "alg2-m3"
  | "alg2-m4"
  | "alg3-m1"
  | "alg3-m2"
  | "alg3-m3"
  | "alg3-m4"
  | "alg4-m1"
  | "alg4-m2"
  | "alg4-m3"
  | "alg4-m4"
  | "alg5-m1"
  | "alg5-m2"
  | "alg5-m3"
  | "alg5-m4"
  | "alg6-m1"
  | "alg6-m2"
  | "alg6-m3"
  | "alg6-m4";

export type LiveChapterId =
  | "similarity"
  | "pythagoras"
  | "circle"
  | "constructions"
  | "coordinate"
  | "trigonometry"
  | "mensuration"
  | "linear-equations"
  | "quadratic-equations"
  | "arithmetic-progression"
  | "financial-planning"
  | "probability"
  | "statistics";

const CHAPTER_MODULES_MAP: Record<LiveChapterId, LiveModuleId[]> = {
  similarity: ["sim-m1", "sim-m2", "sim-m3", "sim-m4"],
  pythagoras: ["pyth-m1", "pyth-m2", "pyth-m3", "pyth-m4"],
  circle: ["circle-m1", "circle-m2", "circle-m3", "circle-m4"],
  constructions: ["const-m1", "const-m2", "const-m3", "const-m4"],
  coordinate: ["coord-m1", "coord-m2", "coord-m3", "coord-m4"],
  trigonometry: ["trig-m1", "trig-m2", "trig-m3", "trig-m4"],
  mensuration: ["mens-m1", "mens-m2", "mens-m3", "mens-m4"],
  "linear-equations": ["alg1-m1", "alg1-m2", "alg1-m3", "alg1-m4"],
  "quadratic-equations": ["alg2-m1", "alg2-m2", "alg2-m3", "alg2-m4"],
  "arithmetic-progression": ["alg3-m1", "alg3-m2", "alg3-m3", "alg3-m4"],
  "financial-planning": ["alg4-m1", "alg4-m2", "alg4-m3", "alg4-m4"],
  probability: ["alg5-m1", "alg5-m2", "alg5-m3", "alg5-m4"],
  statistics: ["alg6-m1", "alg6-m2", "alg6-m3", "alg6-m4"],
};

export const LIVE_MODULES_TOTAL = 52;

export interface LastVisitedLesson {
  moduleId: LiveModuleId;
  href: string;
  title: LocalizedText;
  updatedAt: number;
}

export interface ChapterGameStats {
  bestScore: number;
  bestAccuracy: number;
  maxCombo: number;
  gamesPlayed: number;
}

export interface BadgeMeta {
  id: string;
  emoji: string;
  title: LocalizedText;
  desc: LocalizedText;
  unlocked: boolean;
}

export interface ProgressSnapshot {
  visitedModules: Record<string, boolean>;
  completedModules: Record<string, boolean>;
  solvedProblems: Record<string, boolean>;
  quizResults: Record<string, boolean>;
  savedOffline: Record<string, boolean>;
  lastVisited: LastVisitedLesson | null;
  streakCount: number;
  lastStudyDate: string | null;
  gameBonusXP: number;
  chapterGameStats: Record<string, ChapterGameStats>;
}

const STORAGE_KEY = "ganit3d_progress_v1";

export const DEFAULT_SNAPSHOT: ProgressSnapshot = {
  visitedModules: {},
  completedModules: {},
  solvedProblems: {},
  quizResults: {},
  savedOffline: {
    similarity: true,
    pythagoras: true,
    circle: true,
    constructions: true,
    coordinate: true,
    trigonometry: true,
    mensuration: true,
    "linear-equations": true,
    "quadratic-equations": true,
    "arithmetic-progression": true,
    "financial-planning": true,
    probability: true,
    statistics: true,
  },
  lastVisited: null,
  streakCount: 0,
  lastStudyDate: null,
  gameBonusXP: 0,
  chapterGameStats: {},
};

interface ChapterSummary {
  completedCount: number;
  visitedCount: number;
  totalModules: number;
  percent: number;
}

function getLocalDateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function applyDailyStreak(
  prev: ProgressSnapshot
): Pick<ProgressSnapshot, "streakCount" | "lastStudyDate"> {
  const today = getLocalDateKey(0);
  if (prev.lastStudyDate === today) {
    return { streakCount: Math.max(1, prev.streakCount), lastStudyDate: today };
  }
  const yesterday = getLocalDateKey(-1);
  if (prev.lastStudyDate === yesterday) {
    return {
      streakCount: Math.max(1, prev.streakCount) + 1,
      lastStudyDate: today,
    };
  }
  return { streakCount: 1, lastStudyDate: today };
}

interface ProgressContextValue extends ProgressSnapshot {
  totalXP: number;
  completedTotal: number;
  solvedTotal: number;
  quizCorrectTotal: number;
  quizAttemptedTotal: number;
  rank: { level: number; title: LocalizedText };
  badges: BadgeMeta[];
  markModuleVisited: (
    moduleId: LiveModuleId,
    href: string,
    title: LocalizedText
  ) => void;
  toggleModuleComplete: (moduleId: LiveModuleId) => void;
  recordProblemSolved: (problemId: string) => void;
  recordQuizAttempt: (questionId: string, isCorrect: boolean) => void;
  recordChapterGameResult: (args: {
    chapterId: string;
    xpEarned: number;
    score?: number;
    accuracy?: number;
    maxCombo?: number;
  }) => void;
  toggleChapterOffline: (chapterId: string) => void;
  getChapterSummary: (chapterId: LiveChapterId) => ChapterSummary;
  resetProgress: () => void;
  mutationSeq: number;
  resetSeq: number;
  applyCloudSnapshot: (next: ProgressSnapshot) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function readStoredSnapshot(): ProgressSnapshot {
  if (typeof window === "undefined") return DEFAULT_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SNAPSHOT;
    const parsed = JSON.parse(raw) as Partial<ProgressSnapshot>;
    return {
      visitedModules: parsed.visitedModules ?? {},
      completedModules: parsed.completedModules ?? {},
      solvedProblems: parsed.solvedProblems ?? {},
      quizResults: parsed.quizResults ?? {},
      savedOffline: {
        similarity: true,
        pythagoras: true,
        circle: true,
        constructions: true,
        coordinate: true,
        trigonometry: true,
        mensuration: true,
        "linear-equations": true,
        "quadratic-equations": true,
        "arithmetic-progression": true,
        "financial-planning": true,
        probability: true,
        statistics: true,
        ...(parsed.savedOffline ?? {}),
      },
      lastVisited: parsed.lastVisited ?? null,
      streakCount: parsed.streakCount ?? 0,
      lastStudyDate: parsed.lastStudyDate ?? null,
      gameBonusXP: parsed.gameBonusXP ?? 0,
      chapterGameStats: parsed.chapterGameStats ?? {},
    };
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressSnapshot>(DEFAULT_SNAPSHOT);
  const [mutationSeq, setMutationSeq] = useState(0);
  const [resetSeq, setResetSeq] = useState(0);
  const hydratedRef = useRef(false);

  useEffect(() => {
    const loaded = readStoredSnapshot();
    hydratedRef.current = true;
    setState(loaded);
  }, []);

  const persist = useCallback((next: ProgressSnapshot) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateState = useCallback(
    (updater: (prev: ProgressSnapshot) => ProgressSnapshot) => {
      setState((prev) => {
        // Child useEffects (e.g. ModuleProgressBar) fire before parent hydration on cold reload;
        // always seed from localStorage before writing so saved progress is never overwritten.
        const base = hydratedRef.current ? prev : readStoredSnapshot();
        hydratedRef.current = true;
        const next = updater(base);
        persist(next);
        return next;
      });
      setMutationSeq((n) => n + 1);
    },
    [persist]
  );

  const applyCloudSnapshot = useCallback(
    (next: ProgressSnapshot) => {
      hydratedRef.current = true;
      setState(next);
      persist(next);
    },
    [persist]
  );

  const markModuleVisited = useCallback(
    (moduleId: LiveModuleId, href: string, title: LocalizedText) => {
      updateState((prev) => {
        const alreadyVisited = prev.visitedModules[moduleId];
        const sameLast = prev.lastVisited?.moduleId === moduleId;
        if (alreadyVisited && sameLast) return prev;
        return {
          ...prev,
          visitedModules: { ...prev.visitedModules, [moduleId]: true },
          lastVisited: { moduleId, href, title, updatedAt: Date.now() },
        };
      });
    },
    [updateState]
  );

  const toggleModuleComplete = useCallback(
    (moduleId: LiveModuleId) => {
      updateState((prev) => ({
        ...prev,
        ...applyDailyStreak(prev),
        visitedModules: { ...prev.visitedModules, [moduleId]: true },
        completedModules: {
          ...prev.completedModules,
          [moduleId]: !prev.completedModules[moduleId],
        },
      }));
    },
    [updateState]
  );

  const recordProblemSolved = useCallback(
    (problemId: string) => {
      updateState((prev) => {
        if (prev.solvedProblems[problemId]) return prev;
        return {
          ...prev,
          ...applyDailyStreak(prev),
          solvedProblems: { ...prev.solvedProblems, [problemId]: true },
        };
      });
    },
    [updateState]
  );

  const recordQuizAttempt = useCallback(
    (questionId: string, isCorrect: boolean) => {
      updateState((prev) => {
        const prevVal = prev.quizResults[questionId];
        if (prevVal === true || (prevVal === false && !isCorrect)) return prev;
        return {
          ...prev,
          ...applyDailyStreak(prev),
          quizResults: { ...prev.quizResults, [questionId]: isCorrect },
        };
      });
    },
    [updateState]
  );

  const recordChapterGameResult = useCallback(
    ({
      chapterId,
      xpEarned,
      score = 0,
      accuracy = 0,
      maxCombo = 0,
    }: {
      chapterId: string;
      xpEarned: number;
      score?: number;
      accuracy?: number;
      maxCombo?: number;
    }) => {
      updateState((prev) => {
        const existing = prev.chapterGameStats[chapterId] ?? {
          bestScore: 0,
          bestAccuracy: 0,
          maxCombo: 0,
          gamesPlayed: 0,
        };
        return {
          ...prev,
          ...applyDailyStreak(prev),
          gameBonusXP: prev.gameBonusXP + Math.max(0, xpEarned),
          chapterGameStats: {
            ...prev.chapterGameStats,
            [chapterId]: {
              bestScore: Math.max(existing.bestScore, score),
              bestAccuracy: Math.max(existing.bestAccuracy, accuracy),
              maxCombo: Math.max(existing.maxCombo, maxCombo),
              gamesPlayed: existing.gamesPlayed + 1,
            },
          },
        };
      });
    },
    [updateState]
  );

  const toggleChapterOffline = useCallback(
    (chapterId: string) => {
      updateState((prev) => ({
        ...prev,
        savedOffline: {
          ...prev.savedOffline,
          [chapterId]: !prev.savedOffline[chapterId],
        },
      }));
    },
    [updateState]
  );

  const resetProgress = useCallback(() => {
    hydratedRef.current = true;
    setState(DEFAULT_SNAPSHOT);
    persist(DEFAULT_SNAPSHOT);
    setResetSeq((n) => n + 1);
  }, [persist]);

  const getChapterSummary = useCallback(
    (chapterId: LiveChapterId): ChapterSummary => {
      const ids = CHAPTER_MODULES_MAP[chapterId];
      const completedCount = ids.filter((id) => state.completedModules[id]).length;
      const visitedCount = ids.filter((id) => state.visitedModules[id]).length;
      const rawScore = completedCount * 25 + (visitedCount - completedCount) * 8;
      return {
        completedCount,
        visitedCount,
        totalModules: ids.length,
        percent: Math.min(100, rawScore),
      };
    },
    [state.completedModules, state.visitedModules]
  );

  const computed = useMemo(() => {
    const completedTotal = Object.values(state.completedModules).filter(Boolean).length;
    const solvedTotal = Object.values(state.solvedProblems).filter(Boolean).length;
    const quizEntries = Object.values(state.quizResults);
    const quizAttemptedTotal = quizEntries.length;
    const quizCorrectTotal = quizEntries.filter(Boolean).length;
    const totalXP =
      completedTotal * 25 +
      solvedTotal * 10 +
      quizCorrectTotal * 15 +
      state.gameBonusXP;

    const rank =
      totalXP >= 300
        ? {
            level: 4,
            title: {
              mr: "गणित मास्टर",
              semi: "SSC Maths Master",
              en: "SSC Maths Master",
            },
          }
        : totalXP >= 150
          ? {
              level: 3,
              title: {
                mr: "बोर्ड स्पर्धक",
                semi: "Board Challenger",
                en: "Board Challenger",
              },
            }
          : totalXP >= 50
            ? {
                level: 2,
                title: {
                  mr: "सूत्र अभ्यासक",
                  semi: "Formula Explorer",
                  en: "Formula Explorer",
                },
              }
            : {
                level: 1,
                title: {
                  mr: "सुरुवात",
                  semi: "Starter",
                  en: "Starter",
                },
              };

    const simCompleted = CHAPTER_MODULES_MAP.similarity.filter(
      (id) => state.completedModules[id]
    ).length;
    const pythCompleted = CHAPTER_MODULES_MAP.pythagoras.filter(
      (id) => state.completedModules[id]
    ).length;
    const circleCompleted = CHAPTER_MODULES_MAP.circle.filter(
      (id) => state.completedModules[id]
    ).length;
    const constCompleted = CHAPTER_MODULES_MAP.constructions.filter(
      (id) => state.completedModules[id]
    ).length;
    const coordCompleted = CHAPTER_MODULES_MAP.coordinate.filter(
      (id) => state.completedModules[id]
    ).length;
    const trigCompleted = CHAPTER_MODULES_MAP.trigonometry.filter(
      (id) => state.completedModules[id]
    ).length;
    const mensCompleted = CHAPTER_MODULES_MAP.mensuration.filter(
      (id) => state.completedModules[id]
    ).length;
    const alg1Completed = CHAPTER_MODULES_MAP["linear-equations"].filter(
      (id) => state.completedModules[id]
    ).length;
    const alg2Completed = CHAPTER_MODULES_MAP["quadratic-equations"].filter(
      (id) => state.completedModules[id]
    ).length;
    const alg3Completed = CHAPTER_MODULES_MAP["arithmetic-progression"].filter(
      (id) => state.completedModules[id]
    ).length;
    const alg4Completed = CHAPTER_MODULES_MAP["financial-planning"].filter(
      (id) => state.completedModules[id]
    ).length;
    const alg5Completed = CHAPTER_MODULES_MAP.probability.filter(
      (id) => state.completedModules[id]
    ).length;
    const alg6Completed = CHAPTER_MODULES_MAP.statistics.filter(
      (id) => state.completedModules[id]
    ).length;
    const simStats = state.chapterGameStats.similarity;
    const pythStats = state.chapterGameStats.pythagoras;
    const circleStats = state.chapterGameStats.circle;
    const constStats = state.chapterGameStats.constructions;
    const coordStats = state.chapterGameStats.coordinate;
    const trigStats = state.chapterGameStats.trigonometry;
    const mensStats = state.chapterGameStats.mensuration;
    const alg1Stats = state.chapterGameStats["linear-equations"];
    const alg2Stats = state.chapterGameStats["quadratic-equations"];
    const alg3Stats = state.chapterGameStats["arithmetic-progression"];
    const alg4Stats = state.chapterGameStats["financial-planning"];
    const alg5Stats = state.chapterGameStats.probability;
    const alg6Stats = state.chapterGameStats.statistics;
    const bestCombo = Math.max(
      0,
      ...Object.values(state.chapterGameStats).map((s) => s.maxCombo)
    );
    const totalGames = Object.values(state.chapterGameStats).reduce(
      (acc, s) => acc + s.gamesPlayed,
      0
    );

    const badges: BadgeMeta[] = [
      {
        id: "first-spark",
        emoji: "⚡",
        title: {
          mr: "पहिला चॅलेंज",
          semi: "First Sprint Win",
          en: "First Challenge",
        },
        desc: {
          mr: "कोणत्याही एका प्रकरणाचा गेम खेळा",
          semi: "Complete 1 Chapter Challenge",
          en: "Finish any Chapter Challenge game",
        },
        unlocked: totalGames >= 1,
      },
      {
        id: "combo-king",
        emoji: "🔥",
        title: {
          mr: "५x कॉम्बो हिरो",
          semi: "5x Combo Hero",
          en: "5x Combo Streak",
        },
        desc: {
          mr: "सलग ५ अचूक उत्तरे द्या",
          semi: "Hit 5+ correct answers in a row",
          en: "Answer 5+ in a row during a sprint",
        },
        unlocked: bestCombo >= 5,
      },
      {
        id: "sim-master",
        emoji: "🔺",
        title: {
          mr: "समरूपता मास्टर",
          semi: "Similarity Master",
          en: "Similarity Master",
        },
        desc: {
          mr: "Ch. 1 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Ch. 1 modules or score 80+ pts",
          en: "Complete all 4 Ch. 1 modules or score 80+ in Sprint",
        },
        unlocked: simCompleted === 4 || (simStats?.bestScore ?? 0) >= 80,
      },
      {
        id: "pyth-master",
        emoji: "📏",
        title: {
          mr: "पायथागोरस मास्टर",
          semi: "Pythagoras Master",
          en: "Pythagoras Master",
        },
        desc: {
          mr: "Ch. 2 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Ch. 2 modules or score 80+ pts",
          en: "Complete all 4 Ch. 2 modules or score 80+ in Sprint",
        },
        unlocked: pythCompleted === 4 || (pythStats?.bestScore ?? 0) >= 80,
      },
      {
        id: "circle-master",
        emoji: "⭕",
        title: {
          mr: "वर्तुळ मास्टर",
          semi: "Circle Master",
          en: "Circle Master",
        },
        desc: {
          mr: "Ch. 3 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Ch. 3 modules or score 80+ pts",
          en: "Complete all 4 Ch. 3 modules or score 80+ in Sprint",
        },
        unlocked: circleCompleted === 4 || (circleStats?.bestScore ?? 0) >= 80,
      },
      {
        id: "constructions-master",
        emoji: "🧭",
        title: {
          mr: "रचना मास्टर",
          semi: "Constructions Master",
          en: "Constructions Master",
        },
        desc: {
          mr: "Ch. 4 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Ch. 4 modules or score 80+ pts",
          en: "Complete all 4 Ch. 4 modules or score 80+ in Sprint",
        },
        unlocked: constCompleted === 4 || (constStats?.bestScore ?? 0) >= 80,
      },
      {
        id: "coordinate-master",
        emoji: "📍",
        title: {
          mr: "निर्देशक मास्टर",
          semi: "Co-ordinate Master",
          en: "Co-ordinate Master",
        },
        desc: {
          mr: "Ch. 5 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Ch. 5 modules or score 80+ pts",
          en: "Complete all 4 Ch. 5 modules or score 80+ in Sprint",
        },
        unlocked: coordCompleted === 4 || (coordStats?.bestScore ?? 0) >= 80,
      },
      {
        id: "trig-master",
        emoji: "📐",
        title: {
          mr: "त्रिकोणमिती मास्टर",
          semi: "Trigonometry Master",
          en: "Trigonometry Master",
        },
        desc: {
          mr: "Ch. 6 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Trig modules or score 80+ in Ch. 6",
          en: "Complete all 4 Trig modules or score 80+ in Ch. 6 Sprint",
        },
        unlocked: trigCompleted === 4 || (trigStats?.bestScore ?? 0) >= 80,
      },
      {
        id: "mens-master",
        emoji: "🧊",
        title: {
          mr: "महत्त्वमापन मास्टर",
          semi: "Mensuration Master",
          en: "Mensuration Master",
        },
        desc: {
          mr: "Ch. 7 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Mensuration modules or score 80+ in Ch. 7",
          en: "Complete all 4 Mensuration modules or score 80+ in Ch. 7 Sprint",
        },
        unlocked: mensCompleted === 4 || (mensStats?.bestScore ?? 0) >= 80,
      },
      {
        id: "linear-master",
        emoji: "⚖️",
        title: {
          mr: "रेषीय समीकरण मास्टर",
          semi: "Linear Equations Master",
          en: "Linear Equations Master",
        },
        desc: {
          mr: "बीजगणित Ch. 1 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Algebra Ch. 1 modules or score 80+ in Sprint",
          en: "Complete all 4 Algebra Ch. 1 modules or score 80+ pts",
        },
        unlocked: alg1Completed === 4 || (alg1Stats?.bestScore ?? 0) >= 80,
      },
      {
        id: "quadratic-master",
        emoji: "📈",
        title: {
          mr: "वर्गसमीकरण मास्टर",
          semi: "Quadratic Master",
          en: "Quadratic Equations Master",
        },
        desc: {
          mr: "बीजगणित Ch. 2 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Algebra Ch. 2 modules or score 80+ in Sprint",
          en: "Complete all 4 Algebra Ch. 2 modules or score 80+ pts",
        },
        unlocked: alg2Completed === 4 || (alg2Stats?.bestScore ?? 0) >= 80,
      },
      {
        id: "ap-master",
        emoji: "🪜",
        title: {
          mr: "अंकगणिती श्रेढी मास्टर",
          semi: "A.P. Master",
          en: "Arithmetic Progression Master",
        },
        desc: {
          mr: "बीजगणित Ch. 3 चे ४ भाग पूर्ण किंवा 80+ गुण",
          semi: "Finish all 4 Algebra Ch. 3 modules or score 80+ in Sprint",
          en: "Complete all 4 Algebra Ch. 3 modules or score 80+ pts",
        },
        unlocked: alg3Completed === 4 || (alg3Stats?.bestScore ?? 0) >= 80,
      },
      {
        id: "financial-master",
        emoji: "🪙",
        title: {
          mr: "अर्थनियोजन मास्टर",
          semi: "Financial Planner",
          en: "Financial Planning Master",
        },
        desc: {
          mr: "बीजगणित Ch. 4 पूर्ण करा किंवा चॅलेंजमध्ये 80+ गुण मिळवा",
          semi: "Complete Algebra Ch. 4 modules or score 80+ in Sprint",
          en: "Complete Algebra Ch. 4 modules or score 80+ pts",
        },
        unlocked: alg4Completed === 4 || (alg4Stats?.bestScore ?? 0) >= 80,
      },
      {
        id: "probability-master",
        emoji: "🎲",
        title: {
          mr: "संभाव्यता मास्टर",
          semi: "Probability Master",
          en: "Probability Master",
        },
        desc: {
          mr: "बीजगणित Ch. 5 पूर्ण करा किंवा चॅलेंजमध्ये 80+ गुण मिळवा",
          semi: "Complete Algebra Ch. 5 modules or score 80+ in Sprint",
          en: "Complete Algebra Ch. 5 modules or score 80+ pts",
        },
        unlocked: alg5Completed === 4 || (alg5Stats?.bestScore ?? 0) >= 80,
      },
      {
        id: "statistics-master",
        emoji: "📊",
        title: {
          mr: "सांख्यिकी मास्टर",
          semi: "Statistics Master",
          en: "Statistics Master",
        },
        desc: {
          mr: "बीजगणित Ch. 6 पूर्ण करा किंवा चॅलेंजमध्ये 80+ गुण मिळवा",
          semi: "Complete Algebra Ch. 6 modules or score 80+ in Sprint",
          en: "Complete Algebra Ch. 6 modules or score 80+ pts",
        },
        unlocked: alg6Completed === 4 || (alg6Stats?.bestScore ?? 0) >= 80,
      },
    ];

    return {
      totalXP,
      completedTotal,
      solvedTotal,
      quizCorrectTotal,
      quizAttemptedTotal,
      rank,
      badges,
    };
  }, [
    state.completedModules,
    state.solvedProblems,
    state.quizResults,
    state.gameBonusXP,
    state.chapterGameStats,
  ]);

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        ...computed,
        markModuleVisited,
        toggleModuleComplete,
        recordProblemSolved,
        recordQuizAttempt,
        recordChapterGameResult,
        toggleChapterOffline,
        getChapterSummary,
        resetProgress,
        mutationSeq,
        resetSeq,
        applyCloudSnapshot,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return ctx;
}
