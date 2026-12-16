import { notFound } from "next/navigation";
import { ChapterNotesReader } from "@/components/notes/ChapterNotesReader";
import type { BookId } from "@/lib/curriculum";
import {
  ALL_EXAM_NOTES,
  getAdjacentNoteLinks,
  getChapterNote,
} from "@/lib/notes";

export function generateStaticParams() {
  return ALL_EXAM_NOTES.map((note) => ({
    bookId: note.bookId,
    chapterId: note.chapterId,
  }));
}

export default async function ChapterNotePage({
  params,
}: {
  params: Promise<{ bookId: string; chapterId: string }>;
}) {
  const { bookId, chapterId } = await params;
  if (bookId !== "algebra" && bookId !== "geometry") {
    notFound();
  }
  const note = getChapterNote(bookId as BookId, chapterId);
  if (!note) notFound();
  const { prevNote, nextNote } = getAdjacentNoteLinks(bookId as BookId, chapterId);
  return (
    <ChapterNotesReader
      note={note}
      prevNote={prevNote}
      nextNote={nextNote}
    />
  );
}
