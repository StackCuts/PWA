"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { ALG1_COMIC_DECK } from "@/data/chapters/linear-comic";

export default function LinearEquationsComicPage() {
  return (
    <FullPageComicBook
      deck={ALG1_COMIC_DECK}
      backHref="/books/algebra/linear-equations/"
    />
  );
}
