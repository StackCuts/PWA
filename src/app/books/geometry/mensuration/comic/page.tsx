"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { GEOM7_COMIC_DECK } from "@/data/chapters/mensuration-comic";

export default function MensurationComicPage() {
  return (
    <FullPageComicBook
      deck={GEOM7_COMIC_DECK}
      backHref="/books/geometry/mensuration/"
    />
  );
}
