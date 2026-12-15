import type { LocalizedText } from "@/lib/i18n";

export interface ComicSpeechBubble {
  speaker: string;
  align: "left" | "right";
  tone: "blue" | "emerald" | "amber";
  text: LocalizedText;
}

export interface ComicWorkedStep {
  hint: LocalizedText;
  latex: string;
}

export interface ComicWorkedExample {
  title: LocalizedText;
  steps: ComicWorkedStep[];
}

export interface ComicMissionOption {
  id: string;
  label: string;
  correct: boolean;
  feedback: LocalizedText;
}

export interface ComicMissionSpec {
  badge: LocalizedText;
  prompt: LocalizedText;
  equationLatex?: string;
  options: ComicMissionOption[];
}

export interface ComicPageSpec {
  id: string;
  pageNumber: number;
  topicShort: string;
  bookRef: string;
  tag: LocalizedText;
  backdrop: "scene" | "chalkboard" | "notebook";
  sceneImage?: string;
  sceneAlt?: string;
  cutoutImage?: string;
  cutoutAlt?: string;
  cutoutSide?: "left" | "right" | "duo";
  secondaryCutoutImage?: string;
  secondaryCutoutAlt?: string;
  caption: LocalizedText;
  bubbles: ComicSpeechBubble[];
  workedExample?: ComicWorkedExample;
  examTrap?: LocalizedText;
  mission?: ComicMissionSpec;
  labLink?: {
    label: LocalizedText;
    href: string;
  };
}

export interface ChapterComicDeck {
  chapterId: string;
  coverBadge?: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summaryTitle?: LocalizedText;
  completedLabel?: LocalizedText;
  pages: ComicPageSpec[];
  summaryDecisionRows?: {
    situation: LocalizedText;
    method: LocalizedText;
    href: string;
  }[];
  nextLinks: {
    label: LocalizedText;
    href: string;
    primary?: boolean;
  }[];
}
