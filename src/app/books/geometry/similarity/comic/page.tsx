"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { GEOM1_COMIC_DECK } from "@/data/chapters/similarity-comic";

export default function SimilarityComicPage() {
  return (
    <FullPageComicBook
      deck={GEOM1_COMIC_DECK}
      backHref="/books/geometry/similarity/"
    />
  );
}
