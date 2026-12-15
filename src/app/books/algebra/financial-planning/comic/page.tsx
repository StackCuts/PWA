"use client";

import { FullPageComicBook } from "@/components/chapters/ChapterComicReader";
import { ALG4_COMIC_DECK } from "@/data/chapters/financial-comic";

export default function FinancialPlanningComicPage() {
  return (
    <FullPageComicBook
      deck={ALG4_COMIC_DECK}
      backHref="/books/algebra/financial-planning/"
    />
  );
}
