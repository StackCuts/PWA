"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { GEOM6_COMIC_DECK } from "@/data/chapters/trigonometry-comic";

export default function TrigonometryComicPage() {
  return (
    <FullPageComicBook
      deck={GEOM6_COMIC_DECK}
      backHref="/books/geometry/trigonometry/"
    />
  );
}
