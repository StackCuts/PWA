"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { ALG2_COMIC_DECK } from "@/data/chapters/quadratic-comic";

export default function QuadraticEquationsComicPage() {
  return (
    <FullPageComicBook
      deck={ALG2_COMIC_DECK}
      backHref="/books/algebra/quadratic-equations/"
    />
  );
}
