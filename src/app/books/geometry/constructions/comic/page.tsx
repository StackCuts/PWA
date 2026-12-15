"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { GEOM4_COMIC_DECK } from "@/data/chapters/constructions-comic";

export default function ConstructionsComicPage() {
  return (
    <FullPageComicBook
      deck={GEOM4_COMIC_DECK}
      backHref="/books/geometry/constructions/"
    />
  );
}
