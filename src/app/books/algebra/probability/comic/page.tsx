"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { ALG5_COMIC_DECK } from "@/data/chapters/probability-comic";

export default function ProbabilityComicPage() {
  return (
    <FullPageComicBook
      deck={ALG5_COMIC_DECK}
      backHref="/books/algebra/probability/"
    />
  );
}
