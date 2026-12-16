import type { BookId } from "@/lib/curriculum";
import type { LocalizedText } from "@/lib/i18n";

export type NoteFormulaTag = "Formula" | "Theorem" | "Shortcut" | "Proof" | "Concept";
export type NoteProbabilityTag = "Sure-Shot" | "High" | "Concept";

export interface NoteFormulaItem {
  id: string;
  title: LocalizedText;
  latex: string;
  note: LocalizedText;
  tag: NoteFormulaTag;
  probability: NoteProbabilityTag;
}

export interface NoteTheoremProof {
  id: string;
  title: LocalizedText;
  marks: string;
  statement: LocalizedText;
  given: LocalizedText;
  toProve: LocalizedText;
  steps: LocalizedText[];
}

export interface NoteCommonMistake {
  id: string;
  wrong: LocalizedText;
  right: LocalizedText;
}

export interface NoteSolvedStep {
  text: LocalizedText;
  latex?: string;
}

export interface NoteSolvedExample {
  id: string;
  marksLabel: LocalizedText;
  question: LocalizedText;
  questionLatex?: string;
  steps: NoteSolvedStep[];
  finalAnswer: LocalizedText;
}

export interface ChapterExamNote {
  chapterId: string;
  bookId: BookId;
  chapterNumber: number;
  title: LocalizedText;
  weightageMarks: string;
  examProbabilityLabel: LocalizedText;
  blueprintSummary: LocalizedText;
  formulasAndShortcuts: NoteFormulaItem[];
  theorems: NoteTheoremProof[];
  commonMistakes: NoteCommonMistake[];
  solvedExamples: NoteSolvedExample[];
  chapterHubHref: string;
}

export interface ChapterNoteNavLink {
  chapterId: string;
  bookId: BookId;
  chapterNumber: number;
  title: LocalizedText;
}

export interface ChapterNoteIndexItem extends ChapterNoteNavLink {
  weightageMarks: string;
  examProbabilityLabel: LocalizedText;
  formulasCount: number;
  theoremsCount: number;
  mistakesCount: number;
  solvedCount: number;
}
