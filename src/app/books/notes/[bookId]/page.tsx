import { BookNotesIndexView } from "@/components/notes/BookNotesIndexView";
import type { BookId } from "@/lib/curriculum";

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
  return <BookNotesIndexView bookId={resolvedId} />;
}
