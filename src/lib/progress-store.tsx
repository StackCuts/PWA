"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { LocalizedText } from "@/lib/i18n";

export type LiveModuleId =
  | "trig-m1"
  | "trig-m2"
  | "trig-m3"
  | "trig-m4"
  | "mens-m1"
  | "mens-m2"
  | "mens-m3"
  | "mens-m4";

export interface LastVisitedLesson {
  moduleId: LiveModuleId;
  href: string;
  title: LocalizedText;
  updatedAt: number;
}

export interface ProgressSnapshot {
  visitedModules: Record<string, boolean>;
  completedModules: Record<string, boolean>;
  solvedProblems: Record<string, boolean>;
  quizResults: Record<string, boolean>; // questionId -> gotRightAtLeastOnce
  savedOffline: Record<string, boolean>;
  lastVisited: LastVisitedLesson | null;
}

const STORAGE_KEY = "ganit3d_progress_v1";

const DEFAULT_SNAPSHOT: ProgressSnapshot = {
  visitedModules: {},
  completedModules: {},
  solvedProblems: {},
  quizResults: {},
  savedOffline: {
    trigonometry: true,
    mensuration: true,
  },
  lastVisited: null,
};

const TRIG_IDS: LiveModuleId[] = ["trig-m1", "trig-m2", "trig-m3", "trig-m4"];
const MENS_IDS: LiveModuleId[] = ["mens-m1", "mens-m2", "mens-m3", "mens-m4"];

interface ChapterSummary {
  completedCount: number;
  visitedCount: number;
  totalModules: number;
  percent: number;
}

interface ProgressContextValue extends ProgressSnapshot {
  totalXP: number;
  completedTotal: number;
  solvedTotal: number;
  quizCorrectTotal: number;
  quizAttemptedTotal: number;
  markModuleVisited: (
    moduleId: LiveModuleId,
    href: string,
    title: LocalizedText
  ) => void;
  toggleModuleComplete: (moduleId: LiveModuleId) => void;
  recordProblemSolved: (problemId: string) => void;
  recordQuizAttempt: (questionId: string, isCorrect: boolean) => void;
  toggleChapterOffline: (chapterId: string) => void;
  getChapterSummary: (chapterId: "trigonometry" | "mensuration") => ChapterSummary;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressSnapshot>(DEFAULT_SNAPSHOT);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProgressSnapshot>;
        setState({
          visitedModules: parsed.visitedModules ?? {},
          completedModules: parsed.completedModules ?? {},
          solvedProblems: parsed.solvedProblems ?? {},
          quizResults: parsed.quizResults ?? {},
          savedOffline: {
            trigonometry: true,
            mensuration: true,
            ...(parsed.savedOffline ?? {}),
          },
          lastVisited: parsed.lastVisited ?? null,
        });
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const persist = useCallback((next: ProgressSnapshot) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const updateState = useCallback(
    (updater: (prev: ProgressSnapshot) => ProgressSnapshot) => {
      setState((prev) => {
        const next = updater(prev);
        persist(next);
        return next;
      });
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
          solvedProblems: { ...prev.solvedProblems, [problemId]: true },
        };
      });
    },
    [updateState]
  );

  const recordQuizAttempt = useCallback(
    (questionId: string, isCorrect: boolean) => {
      updateState((prev) => {
        // Never downgrade an already-mastered question
        const prevVal = prev.quizResults[questionId];
        if (prevVal === true || (prevVal === false && !isCorrect)) return prev;
        return {
          ...prev,
          quizResults: { ...prev.quizResults, [questionId]: isCorrect },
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
    setState(DEFAULT_SNAPSHOT);
    persist(DEFAULT_SNAPSHOT);
  }, [persist]);

  const getChapterSummary = useCallback(
    (chapterId: "trigonometry" | "mensuration"): ChapterSummary => {
      const ids = chapterId === "trigonometry" ? TRIG_IDS : MENS_IDS;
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

  const stats = useMemo(() => {
    const completedTotal = Object.values(state.completedModules).filter(Boolean).length;
    const solvedTotal = Object.values(state.solvedProblems).filter(Boolean).length;
    const quizEntries = Object.values(state.quizResults);
    const quizAttemptedTotal = quizEntries.length;
    const quizCorrectTotal = quizEntries.filter(Boolean).length;
    const totalXP =
      completedTotal * 25 + solvedTotal * 10 + quizCorrectTotal * 15;
    return {
      totalXP,
      completedTotal,
      solvedTotal,
      quizCorrectTotal,
      quizAttemptedTotal,
    };
  }, [state.completedModules, state.solvedProblems, state.quizResults]);

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        ...stats,
        markModuleVisited,
        toggleModuleComplete,
        recordProblemSolved,
        recordQuizAttempt,
        toggleChapterOffline,
        getChapterSummary,
        resetProgress,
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
