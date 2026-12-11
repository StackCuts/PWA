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
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { useAuth } from "@/lib/auth-context";
import { getFirebaseDb } from "@/lib/firebase";
import {
  DEFAULT_SNAPSHOT,
  type LiveChapterId,
  type LiveModuleId,
  type ProgressSnapshot,
  useProgress,
} from "@/lib/progress-store";
import {
  type AllMarksMap,
  clearAllPyqProgress,
  getPyqSnapshot,
  replacePyqState,
  subscribePyqMutations,
} from "@/lib/pyqs/progress";

export type ProgressSyncStatus = "guest" | "syncing" | "synced" | "offline" | "error";

interface ProgressSyncContextValue {
  syncStatus: ProgressSyncStatus;
  lastSyncedAt: number | null;
  syncNow: () => Promise<void>;
}

const ProgressSyncContext = createContext<ProgressSyncContextValue | null>(null);

const OWNER_KEY = "ganit3d_progress_owner_v1";
const PROGRESS_STORE_KEY = "ganit3d_progress_v1";

function getProgressOwnerUid(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(OWNER_KEY);
  } catch {
    return null;
  }
}

function setProgressOwnerUid(uid: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (uid) {
      window.localStorage.setItem(OWNER_KEY, uid);
    } else {
      window.localStorage.removeItem(OWNER_KEY);
    }
  } catch {
    // Ignore storage restrictions
  }
}

function readLocalSnapshotDirect(): ProgressSnapshot {
  if (typeof window === "undefined") return DEFAULT_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORE_KEY);
    if (!raw) return DEFAULT_SNAPSHOT;
    const parsed = JSON.parse(raw) as Partial<ProgressSnapshot>;
    return {
      visitedModules: parsed.visitedModules ?? {},
      completedModules: parsed.completedModules ?? {},
      solvedProblems: parsed.solvedProblems ?? {},
      quizResults: parsed.quizResults ?? {},
      savedOffline: {
        ...DEFAULT_SNAPSHOT.savedOffline,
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

function mergeTrueFlags(
  a?: Record<string, boolean>,
  b?: Record<string, boolean>,
): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const src of [a, b]) {
    if (!src) continue;
    for (const [k, v] of Object.entries(src)) {
      if (v === true) out[k] = true;
    }
  }
  return out;
}

function mergeQuizResults(
  a?: Record<string, boolean>,
  b?: Record<string, boolean>,
): Record<string, boolean> {
  const out: Record<string, boolean> = { ...(a ?? {}) };
  if (b) {
    for (const [k, v] of Object.entries(b)) {
      if (v === true || out[k] === undefined) {
        out[k] = Boolean(v);
      }
    }
  }
  return out;
}

function mergeChapterGameStats(
  a?: ProgressSnapshot["chapterGameStats"],
  b?: ProgressSnapshot["chapterGameStats"],
): ProgressSnapshot["chapterGameStats"] {
  const out: ProgressSnapshot["chapterGameStats"] = {};
  const keys = new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})]);
  for (const id of keys) {
    const sa = a?.[id];
    const sb = b?.[id];
    if (!sa && !sb) continue;
    out[id] = {
      bestScore: Math.max(sa?.bestScore ?? 0, sb?.bestScore ?? 0),
      bestAccuracy: Math.max(sa?.bestAccuracy ?? 0, sb?.bestAccuracy ?? 0),
      maxCombo: Math.max(sa?.maxCombo ?? 0, sb?.maxCombo ?? 0),
      gamesPlayed: Math.max(sa?.gamesPlayed ?? 0, sb?.gamesPlayed ?? 0),
    };
  }
  return out;
}

export function mergeProgressSnapshots(
  local: ProgressSnapshot,
  remote: Partial<ProgressSnapshot> | null,
): ProgressSnapshot {
  if (!remote) return local;

  const localLast = local.lastVisited;
  const remoteLast = remote.lastVisited ?? null;
  const lastVisited =
    localLast && remoteLast
      ? localLast.updatedAt >= remoteLast.updatedAt
        ? localLast
        : remoteLast
      : localLast ?? remoteLast;

  const localDate = local.lastStudyDate;
  const remoteDate = typeof remote.lastStudyDate === "string" ? remote.lastStudyDate : null;
  let lastStudyDate = localDate ?? remoteDate;
  let streakCount = Math.max(local.streakCount || 0, remote.streakCount || 0);
  if (localDate && remoteDate) {
    if (localDate > remoteDate) {
      lastStudyDate = localDate;
      streakCount = local.streakCount || 0;
    } else if (remoteDate > localDate) {
      lastStudyDate = remoteDate;
      streakCount = remote.streakCount || 0;
    } else {
      lastStudyDate = localDate;
      streakCount = Math.max(local.streakCount || 0, remote.streakCount || 0);
    }
  } else if (localDate) {
    streakCount = local.streakCount || 0;
  } else if (remoteDate) {
    streakCount = remote.streakCount || 0;
  }

  return {
    visitedModules: mergeTrueFlags(local.visitedModules, remote.visitedModules),
    completedModules: mergeTrueFlags(local.completedModules, remote.completedModules),
    solvedProblems: mergeTrueFlags(local.solvedProblems, remote.solvedProblems),
    quizResults: mergeQuizResults(local.quizResults, remote.quizResults),
    savedOffline: {
      ...DEFAULT_SNAPSHOT.savedOffline,
      ...(remote.savedOffline ?? {}),
      ...local.savedOffline,
    },
    lastVisited,
    streakCount,
    lastStudyDate,
    gameBonusXP: Math.max(local.gameBonusXP || 0, remote.gameBonusXP || 0),
    chapterGameStats: mergeChapterGameStats(local.chapterGameStats, remote.chapterGameStats),
  };
}

function mergePyqProgress(
  localPracticed: string[],
  localMarks: AllMarksMap,
  remotePracticed: unknown,
  remoteMarks: unknown,
): { practicedIds: string[]; allMarks: AllMarksMap } {
  const remoteIds = Array.isArray(remotePracticed)
    ? remotePracticed.filter((x): x is string => typeof x === "string")
    : [];
  const practicedIds = Array.from(new Set([...localPracticed, ...remoteIds]));

  const allMarks: AllMarksMap = {};
  const remoteMap =
    remoteMarks && typeof remoteMarks === "object" && !Array.isArray(remoteMarks)
      ? (remoteMarks as AllMarksMap)
      : {};
  const papers = new Set([...Object.keys(localMarks), ...Object.keys(remoteMap)]);
  for (const paperId of papers) {
    const lPaper = localMarks[paperId] ?? {};
    const rPaper = remoteMap[paperId] ?? {};
    const mergedPaper: Record<string, number> = {};
    const qIds = new Set([...Object.keys(lPaper), ...Object.keys(rPaper)]);
    for (const qId of qIds) {
      const lv = lPaper[qId];
      const rv = rPaper[qId];
      if (typeof lv === "number" && typeof rv === "number") {
        mergedPaper[qId] = Math.max(lv, rv);
      } else if (typeof rv === "number") {
        mergedPaper[qId] = rv;
      } else if (typeof lv === "number") {
        mergedPaper[qId] = lv;
      }
    }
    if (Object.keys(mergedPaper).length > 0) {
      allMarks[paperId] = mergedPaper;
    }
  }
  return { practicedIds, allMarks };
}

function hasMeaningfulProgress(
  snap: ProgressSnapshot,
  pyqPracticed: string[],
  pyqMarks: AllMarksMap,
): boolean {
  return (
    Object.keys(snap.visitedModules).length > 0 ||
    Object.keys(snap.completedModules).length > 0 ||
    Object.keys(snap.solvedProblems).length > 0 ||
    Object.keys(snap.quizResults).length > 0 ||
    snap.gameBonusXP > 0 ||
    snap.streakCount > 0 ||
    snap.lastVisited !== null ||
    pyqPracticed.length > 0 ||
    Object.keys(pyqMarks).length > 0
  );
}

interface RemoteProgressDoc extends Partial<ProgressSnapshot> {
  pyqPracticed?: unknown;
  pyqMarks?: unknown;
}

function progressPayloadForCloud(
  snap: ProgressSnapshot,
  pyqPracticed: string[],
  pyqMarks: AllMarksMap,
) {
  return {
    visitedModules: snap.visitedModules,
    completedModules: snap.completedModules,
    solvedProblems: snap.solvedProblems,
    quizResults: snap.quizResults,
    savedOffline: snap.savedOffline,
    lastVisited: snap.lastVisited,
    streakCount: Math.max(0, Math.round(snap.streakCount || 0)),
    lastStudyDate: snap.lastStudyDate,
    gameBonusXP: Math.max(0, Math.round(snap.gameBonusXP || 0)),
    chapterGameStats: snap.chapterGameStats,
    pyqPracticed,
    pyqMarks,
  };
}

function extractCurrentSnapshot(ctx: ReturnType<typeof useProgress>): ProgressSnapshot {
  return {
    visitedModules: ctx.visitedModules,
    completedModules: ctx.completedModules,
    solvedProblems: ctx.solvedProblems,
    quizResults: ctx.quizResults,
    savedOffline: ctx.savedOffline as Record<LiveChapterId | string, boolean>,
    lastVisited: ctx.lastVisited
      ? {
          ...ctx.lastVisited,
          moduleId: ctx.lastVisited.moduleId as LiveModuleId,
        }
      : null,
    streakCount: ctx.streakCount,
    lastStudyDate: ctx.lastStudyDate,
    gameBonusXP: ctx.gameBonusXP,
    chapterGameStats: ctx.chapterGameStats,
  };
}

export function ProgressSyncProvider({ children }: { children: React.ReactNode }) {
  const { user, authReady, registerPreSignOut } = useAuth();
  const progress = useProgress();
  const { mutationSeq, resetSeq, applyCloudSnapshot } = progress;

  const [rawStatus, setRawStatus] = useState<Exclude<ProgressSyncStatus, "guest">>("synced");
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [pyqMutationSeq, setPyqMutationSeq] = useState(0);
  const [isOnline, setIsOnline] = useState(
    () => (typeof navigator === "undefined" ? true : navigator.onLine),
  );

  const latestSnapshotRef = useRef<ProgressSnapshot>(extractCurrentSnapshot(progress));
  useEffect(() => {
    latestSnapshotRef.current = extractCurrentSnapshot(progress);
  });

  const syncedUidRef = useRef<string | null>(null);
  const dirtyRef = useRef(false);
  const flushTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    return subscribePyqMutations(() => setPyqMutationSeq((n) => n + 1));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const pushToCloud = useCallback(async (uid: string) => {
    if (inFlightRef.current) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      dirtyRef.current = true;
      setRawStatus("offline");
      return;
    }
    inFlightRef.current = true;
    setRawStatus("syncing");
    try {
      const pyq = getPyqSnapshot();
      const payload = progressPayloadForCloud(
        latestSnapshotRef.current,
        pyq.practicedIds,
        pyq.allMarks,
      );
      await setDoc(doc(getFirebaseDb(), "users", uid, "progress", "main"), {
        ...payload,
        updatedAt: serverTimestamp(),
      });
      setProgressOwnerUid(uid);
      dirtyRef.current = false;
      setRawStatus("synced");
      setLastSyncedAt(Date.now());
    } catch {
      dirtyRef.current = true;
      setRawStatus(
        typeof navigator !== "undefined" && !navigator.onLine ? "offline" : "error",
      );
    } finally {
      inFlightRef.current = false;
    }
  }, []);

  const pullAndMerge = useCallback(
    async (uid: string) => {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        setRawStatus("offline");
        return;
      }
      setRawStatus("syncing");
      try {
        const ref = doc(getFirebaseDb(), "users", uid, "progress", "main");
        const snap = await getDoc(ref);
        const remote = snap.exists() ? (snap.data() as RemoteProgressDoc) : null;

        const ownerUid = getProgressOwnerUid();
        const isDifferentUserCache = Boolean(ownerUid && ownerUid !== uid);
        const localSnap = isDifferentUserCache ? DEFAULT_SNAPSHOT : readLocalSnapshotDirect();
        const localPyq = isDifferentUserCache
          ? { practicedIds: [], allMarks: {} }
          : getPyqSnapshot();

        const mergedSnap = mergeProgressSnapshots(localSnap, remote);
        const mergedPyq = mergePyqProgress(
          localPyq.practicedIds,
          localPyq.allMarks,
          remote?.pyqPracticed,
          remote?.pyqMarks,
        );

        applyCloudSnapshot(mergedSnap);
        replacePyqState(mergedPyq.practicedIds, mergedPyq.allMarks);
        latestSnapshotRef.current = mergedSnap;
        setProgressOwnerUid(uid);
        syncedUidRef.current = uid;

        const mergedPayload = progressPayloadForCloud(
          mergedSnap,
          mergedPyq.practicedIds,
          mergedPyq.allMarks,
        );
        const remoteComparable = remote
          ? progressPayloadForCloud(
              mergeProgressSnapshots(DEFAULT_SNAPSHOT, remote),
              Array.isArray(remote.pyqPracticed)
                ? remote.pyqPracticed.filter((x): x is string => typeof x === "string")
                : [],
              remote.pyqMarks && typeof remote.pyqMarks === "object"
                ? (remote.pyqMarks as AllMarksMap)
                : {},
            )
          : null;

        const shouldUpload =
          (!snap.exists() &&
            hasMeaningfulProgress(mergedSnap, mergedPyq.practicedIds, mergedPyq.allMarks)) ||
          (remoteComparable !== null &&
            JSON.stringify(mergedPayload) !== JSON.stringify(remoteComparable));

        if (shouldUpload) {
          await setDoc(ref, {
            ...mergedPayload,
            updatedAt: serverTimestamp(),
          });
        }

        dirtyRef.current = false;
        setRawStatus("synced");
        setLastSyncedAt(Date.now());
      } catch {
        setRawStatus(
          typeof navigator !== "undefined" && !navigator.onLine ? "offline" : "error",
        );
      }
    },
    [applyCloudSnapshot],
  );

  // Initial pull & merge when signed in (or when coming back online before initial sync).
  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      syncedUidRef.current = null;
      dirtyRef.current = false;
      if (flushTimerRef.current) {
        clearTimeout(flushTimerRef.current);
        flushTimerRef.current = null;
      }
      return;
    }
    if (syncedUidRef.current !== user.uid) {
      const uid = user.uid;
      void Promise.resolve().then(() => pullAndMerge(uid));
    } else if (dirtyRef.current && isOnline) {
      const uid = user.uid;
      void Promise.resolve().then(() => pushToCloud(uid));
    }
  }, [authReady, user, isOnline, pullAndMerge, pushToCloud]);

  // Debounced upload on local study / PYQ changes while signed in.
  useEffect(() => {
    if (!user || mutationSeq + pyqMutationSeq === 0) return;
    if (syncedUidRef.current !== user.uid) return;
    dirtyRef.current = true;
    if (flushTimerRef.current) clearTimeout(flushTimerRef.current);
    const uid = user.uid;
    flushTimerRef.current = setTimeout(() => {
      flushTimerRef.current = null;
      void pushToCloud(uid);
    }, 1500);
    return () => {
      if (flushTimerRef.current) {
        clearTimeout(flushTimerRef.current);
        flushTimerRef.current = null;
      }
    };
  }, [user, mutationSeq, pyqMutationSeq, pushToCloud]);

  // Immediate overwrite on explicit Reset Progress while signed in.
  useEffect(() => {
    if (!user || resetSeq === 0) return;
    if (flushTimerRef.current) {
      clearTimeout(flushTimerRef.current);
      flushTimerRef.current = null;
    }
    const uid = user.uid;
    void Promise.resolve().then(() => pushToCloud(uid));
  }, [user, resetSeq, pushToCloud]);

  // Flush pending progress if tab backgrounds or closes.
  useEffect(() => {
    if (!user) return;
    const flushIfDirty = () => {
      if (dirtyRef.current && syncedUidRef.current === user.uid) {
        if (flushTimerRef.current) {
          clearTimeout(flushTimerRef.current);
          flushTimerRef.current = null;
        }
        void pushToCloud(user.uid);
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flushIfDirty();
    };
    window.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flushIfDirty);
    return () => {
      window.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flushIfDirty);
    };
  }, [user, pushToCloud]);

  // Flush pending progress and wipe device progress on explicit Sign-Out (shared-device hygiene).
  useEffect(() => {
    return registerPreSignOut(async () => {
      if (flushTimerRef.current) {
        clearTimeout(flushTimerRef.current);
        flushTimerRef.current = null;
      }
      if (user && dirtyRef.current && syncedUidRef.current === user.uid) {
        await pushToCloud(user.uid);
      }
      syncedUidRef.current = null;
      dirtyRef.current = false;
      applyCloudSnapshot(DEFAULT_SNAPSHOT);
      clearAllPyqProgress();
      setProgressOwnerUid(null);
    });
  }, [registerPreSignOut, user, pushToCloud, applyCloudSnapshot]);

  const syncNow = useCallback(async () => {
    if (!user) return;
    if (flushTimerRef.current) {
      clearTimeout(flushTimerRef.current);
      flushTimerRef.current = null;
    }
    if (syncedUidRef.current !== user.uid) {
      await pullAndMerge(user.uid);
    } else {
      await pushToCloud(user.uid);
    }
  }, [user, pullAndMerge, pushToCloud]);

  const syncStatus: ProgressSyncStatus = !user
    ? "guest"
    : !isOnline
      ? "offline"
      : rawStatus;

  const value = useMemo<ProgressSyncContextValue>(
    () => ({ syncStatus, lastSyncedAt, syncNow }),
    [syncStatus, lastSyncedAt, syncNow],
  );

  return (
    <ProgressSyncContext.Provider value={value}>
      {children}
    </ProgressSyncContext.Provider>
  );
}

export function useProgressSync() {
  const ctx = useContext(ProgressSyncContext);
  if (!ctx) throw new Error("useProgressSync must be used inside ProgressSyncProvider");
  return ctx;
}
