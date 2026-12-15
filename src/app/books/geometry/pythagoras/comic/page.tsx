"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { GEOM2_COMIC_DECK } from "@/data/chapters/pythagoras-comic";

export default function PythagorasComicPage() {
  return (
    <FullPageComicBook
      deck={GEOM2_COMIC_DECK}
      backHref="/books/geometry/pythagoras/"
    />
  );
}
