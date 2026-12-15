"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { ALG3_COMIC_DECK } from "@/data/chapters/arithmetic-comic";

export default function ArithmeticProgressionComicPage() {
  return (
    <FullPageComicBook
      deck={ALG3_COMIC_DECK}
      backHref="/books/algebra/arithmetic-progression/"
    />
  );
}
