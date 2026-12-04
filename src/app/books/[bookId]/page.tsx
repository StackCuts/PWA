import { BookChaptersView } from "@/components/books/BookChaptersView";
import type { BookId } from "@/lib/curriculum";

export function generateStaticParams() {
  return [{ bookId: "algebra" }, { bookId: "geometry" }];
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ bookId: string }>;
}) {
  const { bookId } = await params;
  const resolvedId: BookId = bookId === "algebra" ? "algebra" : "geometry";
  return <BookChaptersView bookId={resolvedId} />;
}
