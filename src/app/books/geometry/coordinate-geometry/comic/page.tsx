"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { GEOM5_COMIC_DECK } from "@/data/chapters/coordinate-comic";

export default function CoordinateComicPage() {
  return (
    <FullPageComicBook
      deck={GEOM5_COMIC_DECK}
      backHref="/books/geometry/coordinate-geometry/"
    />
  );
}
