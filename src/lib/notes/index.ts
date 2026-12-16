import type { BookId } from "@/lib/curriculum";
import { ALGEBRA_EXAM_NOTES } from "./algebra";
import { GEOMETRY_EXAM_NOTES } from "./geometry";
import type {
  ChapterExamNote,
  ChapterNoteIndexItem,
  ChapterNoteNavLink,
} from "./types";

export * from "./types";
export { ALGEBRA_EXAM_NOTES, GEOMETRY_EXAM_NOTES };

export const ALL_EXAM_NOTES: ChapterExamNote[] = [
  ...ALGEBRA_EXAM_NOTES,
  ...GEOMETRY_EXAM_NOTES,
];

export function getNotesByBook(bookId: BookId): ChapterExamNote[] {
  return bookId === "algebra" ? ALGEBRA_EXAM_NOTES : GEOMETRY_EXAM_NOTES;
}

export function getNoteIndexByBook(bookId: BookId): ChapterNoteIndexItem[] {
  return getNotesByBook(bookId).map((n) => ({
    chapterId: n.chapterId,
    bookId: n.bookId,
    chapterNumber: n.chapterNumber,
    title: n.title,
    weightageMarks: n.weightageMarks,
    examProbabilityLabel: n.examProbabilityLabel,
    formulasCount: n.formulasAndShortcuts.length,
    theoremsCount: n.theorems.length,
    mistakesCount: n.commonMistakes.length,
    solvedCount: n.solvedExamples.length,
  }));
}

export function getAdjacentNoteLinks(
  bookId: BookId,
  chapterId: string
): { prevNote: ChapterNoteNavLink | null; nextNote: ChapterNoteNavLink | null } {
  const list = getNotesByBook(bookId);
  const idx = list.findIndex((n) => n.chapterId === chapterId);
  const toNav = (n: ChapterExamNote): ChapterNoteNavLink => ({
    chapterId: n.chapterId,
    bookId: n.bookId,
    chapterNumber: n.chapterNumber,
    title: n.title,
  });
  return {
    prevNote: idx > 0 ? toNav(list[idx - 1]) : null,
    nextNote: idx >= 0 && idx < list.length - 1 ? toNav(list[idx + 1]) : null,
  };
}

export function getChapterNote(
  bookId: BookId,
  chapterId: string
): ChapterExamNote | undefined {
  return getNotesByBook(bookId).find((n) => n.chapterId === chapterId);
}
