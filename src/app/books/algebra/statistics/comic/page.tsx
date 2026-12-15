"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { ALG6_COMIC_DECK } from "@/data/chapters/statistics-comic";

export default function StatisticsComicPage() {
  return (
    <FullPageComicBook
      deck={ALG6_COMIC_DECK}
      backHref="/books/algebra/statistics/"
    />
  );
}
