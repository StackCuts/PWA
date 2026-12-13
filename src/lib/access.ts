import type { UserStage } from "@/lib/demo-state";

/** Chapters permanently free for all students (Algebra Ch. 1 & Geometry Ch. 1). */
export const FREE_CHAPTER_IDS = ["linear-equations", "similarity"] as const;

/** SSC Board PYQ papers permanently free (March 2022 Algebra & Geometry). */
export const FREE_PYQ_IDS = [
  "2022-march-algebra",
  "2022-march-geometry",
] as const;

export function isProUser(stage: UserStage): boolean {
  return stage === "paid_pro";
}

export function isChapterFree(chapterId: string): boolean {
  return (FREE_CHAPTER_IDS as readonly string[]).includes(chapterId);
}

export function isPyqFree(paperId: string): boolean {
  return (FREE_PYQ_IDS as readonly string[]).includes(paperId);
}

export function isChapterUnlocked(chapterId: string, stage: UserStage): boolean {
  return isProUser(stage) || isChapterFree(chapterId);
}

export function isPyqUnlocked(paperId: string, stage: UserStage): boolean {
  return isProUser(stage) || isPyqFree(paperId);
}

export interface RouteLockStatus {
  locked: boolean;
  kind?: "chapter" | "pyq";
}

/**
 * Evaluates whether a book chapter/module route or PYQ paper route requires Pro access.
 * Normalizes trailing slashes from `trailingSlash: true` static exports.
 */
export function getRouteLockStatus(
  pathname: string | null,
  stage: UserStage
): RouteLockStatus {
  if (!pathname || isProUser(stage)) {
    return { locked: false };
  }

  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] !== "books") {
    return { locked: false };
  }

  // /books/algebra/<chapterId>/... or /books/geometry/<chapterId>/...
  if (
    (segments[1] === "algebra" || segments[1] === "geometry") &&
    segments[2]
  ) {
    return {
      locked: !isChapterFree(segments[2]),
      kind: "chapter",
    };
  }

  // /books/pyqs/<paperId>
  if (segments[1] === "pyqs" && segments[2]) {
    return {
      locked: !isPyqFree(segments[2]),
      kind: "pyq",
    };
  }

  // /books/notes/<bookId>/<chapterId>
  if (
    segments[1] === "notes" &&
    (segments[2] === "algebra" || segments[2] === "geometry") &&
    segments[3]
  ) {
    return {
      locked: !isChapterFree(segments[3]),
      kind: "chapter",
    };
  }

  return { locked: false };
}
