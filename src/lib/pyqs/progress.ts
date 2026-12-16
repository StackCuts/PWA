"use client";

import { useCallback, useSyncExternalStore } from "react";

const PRACTICED_KEY = "ganit3d_pyq_practiced_v1";
const MARKS_KEY = "ganit3d_pyq_marks_v1";

const listeners = new Set<() => void>();
let cachedPracticedRaw: string | null = null;
let cachedPracticedIds: string[] = [];

export type AllMarksMap = Record<string, Record<string, number>>;
let cachedMarksRaw: string | null = null;
let cachedMarksMap: AllMarksMap = {};
const pyqMutationListeners = new Set<() => void>();

function emitPyqMutation() {
  for (const fn of pyqMutationListeners) fn();
}

export function subscribePyqMutations(listener: () => void): () => void {
  pyqMutationListeners.add(listener);
  return () => {
    pyqMutationListeners.delete(listener);
  };
}

export function getPyqSnapshot(): { practicedIds: string[]; allMarks: AllMarksMap } {
  return {
    practicedIds: readPracticedIds(),
    allMarks: readAllMarks(),
  };
}

export function replacePyqState(practicedIds: string[], allMarks: AllMarksMap): void {
  if (typeof window === "undefined") return;
  const rawPracticed = JSON.stringify(practicedIds);
  const rawMarks = JSON.stringify(allMarks);
  cachedPracticedRaw = rawPracticed;
  cachedPracticedIds = practicedIds;
  cachedMarksRaw = rawMarks;
  cachedMarksMap = allMarks;
  try {
    window.localStorage.setItem(PRACTICED_KEY, rawPracticed);
    window.localStorage.setItem(MARKS_KEY, rawMarks);
  } catch {
    // Ignore storage restrictions
  }
  emitChange();
}

export function clearAllPyqProgress(): void {
  replacePyqState([], {});
}

function readPracticedIds(): string[] {
  if (typeof window === "undefined") return cachedPracticedIds;
  try {
    const raw = window.localStorage.getItem(PRACTICED_KEY) ?? "[]";
    if (raw === cachedPracticedRaw) return cachedPracticedIds;
    cachedPracticedRaw = raw;
    const parsed = JSON.parse(raw);
    cachedPracticedIds = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
    return cachedPracticedIds;
  } catch {
    return cachedPracticedIds;
  }
}

function readAllMarks(): AllMarksMap {
  if (typeof window === "undefined") return cachedMarksMap;
  try {
    const raw = window.localStorage.getItem(MARKS_KEY) ?? "{}";
    if (raw === cachedMarksRaw) return cachedMarksMap;
    cachedMarksRaw = raw;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      cachedMarksMap = parsed as AllMarksMap;
    }
    return cachedMarksMap;
  } catch {
    return cachedMarksMap;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === PRACTICED_KEY || e.key === MARKS_KEY) listener();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function emitChange() {
  for (const listener of listeners) listener();
}

const EMPTY_IDS: string[] = [];
const EMPTY_MARKS_MAP: AllMarksMap = {};

/** Safe localStorage-backed PYQ practiced tracker (independent of progress-store.tsx). */
export function usePyqProgress() {
  const practicedIds = useSyncExternalStore(
    subscribe,
    readPracticedIds,
    () => EMPTY_IDS
  );

  const togglePracticed = useCallback((paperId: string) => {
    if (typeof window === "undefined") return;
    const current = readPracticedIds();
    const exists = current.includes(paperId);
    const next = exists
      ? current.filter((id) => id !== paperId)
      : [...current, paperId];
    const raw = JSON.stringify(next);
    cachedPracticedRaw = raw;
    cachedPracticedIds = next;
    try {
      window.localStorage.setItem(PRACTICED_KEY, raw);
    } catch {
      // Ignore quota/storage errors in restricted contexts
    }
    emitChange();
    emitPyqMutation();
  }, []);

  const isPracticed = useCallback(
    (paperId: string) => practicedIds.includes(paperId),
    [practicedIds]
  );

  return { practicedIds, togglePracticed, isPracticed };
}

/** Safe localStorage-backed per-question Board self-evaluation & auto-score store. */
export function usePyqPaperMarks() {
  const allMarks = useSyncExternalStore(
    subscribe,
    readAllMarks,
    () => EMPTY_MARKS_MAP
  );

  const setQuestionMark = useCallback(
    (paperId: string, questionId: string, marks: number | null) => {
      if (typeof window === "undefined") return;
      const currentAll = readAllMarks();
      const paperMarks = { ...(currentAll[paperId] ?? {}) };
      if (marks === null) {
        delete paperMarks[questionId];
      } else {
        paperMarks[questionId] = marks;
      }
      const nextAll: AllMarksMap = { ...currentAll, [paperId]: paperMarks };
      const raw = JSON.stringify(nextAll);
      cachedMarksRaw = raw;
      cachedMarksMap = nextAll;
      try {
        window.localStorage.setItem(MARKS_KEY, raw);
      } catch {
        // Ignore storage restrictions
      }
      emitChange();
      emitPyqMutation();
    },
    []
  );

  const clearPaperMarks = useCallback((paperId: string) => {
    if (typeof window === "undefined") return;
    const currentAll = readAllMarks();
    const nextAll: AllMarksMap = { ...currentAll };
    delete nextAll[paperId];
    const raw = JSON.stringify(nextAll);
    cachedMarksRaw = raw;
    cachedMarksMap = nextAll;
    try {
      window.localStorage.setItem(MARKS_KEY, raw);
    } catch {
      // Ignore storage restrictions
    }
    emitChange();
    emitPyqMutation();
  }, []);

  return { allMarks, setQuestionMark, clearPaperMarks };
}

export interface ScorablePaperLike {
  maxMarks: number;
  sections: ReadonlyArray<{
    id: string;
    totalMarks: number;
    maxCountedQuestions?: number;
    attemptRule: string;
    questions?: ReadonlyArray<{ id: string }>;
    questionIds?: ReadonlyArray<string>;
  }>;
}

/**
 * Computes SSC Board score out of 40 by taking the highest N scores per section
 * (capped at section.totalMarks), matching official Maharashtra SSC rules (e.g. Any 2 of 3, Any 4 of 5).
 */
export function computePaperScore(
  paper: ScorablePaperLike,
  paperMarks: Record<string, number>
): { totalScore: number; attemptedCount: number; sectionScores: Record<string, number> } {
  let totalScore = 0;
  let attemptedCount = 0;
  const sectionScores: Record<string, number> = {};

  for (const section of paper.sections) {
    const qIds =
      section.questionIds ?? section.questions?.map((q) => q.id) ?? [];
    const capCount =
      section.maxCountedQuestions ??
      parseAttemptRuleCount(section.attemptRule, qIds.length);

    const scores: number[] = [];
    for (const qId of qIds) {
      if (typeof paperMarks[qId] === "number") {
        attemptedCount++;
        scores.push(paperMarks[qId]);
      }
    }
    scores.sort((a, b) => b - a);
    const sectionSum = Math.min(
      section.totalMarks,
      scores.slice(0, capCount).reduce((acc, v) => acc + v, 0)
    );
    sectionScores[section.id] = sectionSum;
    totalScore += sectionSum;
  }

  return {
    totalScore: Math.min(paper.maxMarks, totalScore),
    attemptedCount,
    sectionScores,
  };
}

function parseAttemptRuleCount(rule: string, fallback: number): number {
  const anyMatch = /Any\s+(\d+)/i.exec(rule);
  if (anyMatch) return Number.parseInt(anyMatch[1], 10);
  const ratioMatch = /^(\d+)\s*\//.exec(rule);
  if (ratioMatch) return Number.parseInt(ratioMatch[1], 10);
  return fallback;
}
