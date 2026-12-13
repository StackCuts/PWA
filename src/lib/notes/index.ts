import type { BookId } from "@/lib/curriculum";
import { ALGEBRA_EXAM_NOTES } from "./algebra";
import { GEOMETRY_EXAM_NOTES } from "./geometry";
import type { ChapterExamNote } from "./types";

export * from "./types";
export { ALGEBRA_EXAM_NOTES, GEOMETRY_EXAM_NOTES };

export const ALL_EXAM_NOTES: ChapterExamNote[] = [
  ...ALGEBRA_EXAM_NOTES,
  ...GEOMETRY_EXAM_NOTES,
];

export function getNotesByBook(bookId: BookId): ChapterExamNote[] {
  return bookId === "algebra" ? ALGEBRA_EXAM_NOTES : GEOMETRY_EXAM_NOTES;
}

export function getChapterNote(
  bookId: BookId,
  chapterId: string
): ChapterExamNote | undefined {
  return getNotesByBook(bookId).find((n) => n.chapterId === chapterId);
}
