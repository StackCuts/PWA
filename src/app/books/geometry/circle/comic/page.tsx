"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { GEOM3_COMIC_DECK } from "@/data/chapters/circle-comic";

export default function CircleComicPage() {
  return (
    <FullPageComicBook
      deck={GEOM3_COMIC_DECK}
      backHref="/books/geometry/circle/"
    />
  );
}
