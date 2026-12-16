import { BookNotesIndexView } from "@/components/notes/BookNotesIndexView";
import type { BookId } from "@/lib/curriculum";
import { getNoteIndexByBook } from "@/lib/notes";

export function generateStaticParams() {
  return [{ bookId: "algebra" }, { bookId: "geometry" }];
}

export default async function BookNotesIndexPage({
  params,
}: {
  params: Promise<{ bookId: string }>;
}) {
  const { bookId } = await params;
  const resolvedId: BookId = bookId === "algebra" ? "algebra" : "geometry";
  const notes = getNoteIndexByBook(resolvedId);
  return <BookNotesIndexView bookId={resolvedId} notes={notes} />;
}
