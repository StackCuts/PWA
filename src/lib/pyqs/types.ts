import type { LocalizedText } from "@/lib/i18n";

export type PyqSubject = "algebra" | "geometry";
export type PyqYear = 2026 | 2025 | 2024 | 2023 | 2022;

export type PyqDiagramId =
  | "2024-alg-q2b1-rect"
  | "2024-alg-q4-2-polygon-sol"
  | "2024-alg-q5-1-pie"
  | "2024-alg-q5-2-graph-sol"
  | "2024-geo-q2a1-inscribed"
  | "2024-geo-q2a2-trig"
  | "2024-geo-q2a3-shaded"
  | "2024-geo-q2b3-secants"
  | "2024-geo-q3a1-bpt"
  | "2024-geo-q3a2-chords"
  | "2024-geo-q3b2-construct-sol"
  | "2024-geo-q3b4-bpt-sol"
  | "2024-geo-q4c-tangent-sol"
  | "2024-geo-q5a-trap-sol"
  | "2024-geo-q5b-circle-sol"
  | "2026-alg-q3b4-hist-sol"
  | "2026-alg-q5-1-pie-sol"
  | "2026-geo-q2a1-tangent-secant"
  | "2026-geo-q2a3-shaded-square"
  | "2026-geo-q2b1-bisector"
  | "2026-geo-q2b3-chords"
  | "2026-geo-q3a1-parallel"
  | "2026-geo-q3a2-right45"
  | "2026-geo-q3b1-tangent-sol"
  | "2026-geo-q3b2-construct-sol"
  | "2026-geo-q4-1-construct-sol"
  | "2026-geo-q5-1-circle-sol"
  | "2026-geo-q5-2-eagles-sol"
  | "2025-alg-q4-3-hist-sol"
  | "2025-alg-q5-1-graph-sol"
  | "2025-alg-q5-2-pie"
  | "2025-geo-q1b1-tri"
  | "2025-geo-q1b2-geom-mean"
  | "2025-geo-q2a1-sector"
  | "2025-geo-q2a2-chords"
  | "2025-geo-q2a3-tree"
  | "2025-geo-q2b1-bpt"
  | "2025-geo-q2b2-306090"
  | "2025-geo-q2b3-tangent"
  | "2025-geo-q3a1-parallel"
  | "2025-geo-q3a2-rhombus"
  | "2025-geo-q3b2-tangent-sol"
  | "2025-geo-q3b3-construct-sol"
  | "2025-geo-q4-1-sim"
  | "2025-geo-q4-2-construct-sol"
  | "2025-geo-q5-1-semi-sol"
  | "2023-alg-q4-2-polygon-sol"
  | "2023-alg-q5-1-graph-sol"
  | "2023-alg-q5-2-pie-sol"
  | "2023-geo-q2a-1-inscribed"
  | "2023-geo-q2b-1-trapezium"
  | "2023-geo-q2b-3-arc"
  | "2023-geo-q2b-5-elevation-sol"
  | "2023-geo-q3a-1-bisector"
  | "2023-geo-q3a-2-midpoint"
  | "2023-geo-q3b-1-apollonius-sol"
  | "2023-geo-q3b-2-theorem-sol"
  | "2023-geo-q3b-3-tangent-sol"
  | "2023-geo-q4-1-sim-sol"
  | "2023-geo-q4-2-construct-sol"
  | "2023-geo-q5-1-excircle"
  | "2022-alg-q3b-1-graph-sol"
  | "2022-alg-q4-3-isosceles-sol"
  | "2022-geo-q1b-1-right"
  | "2022-geo-q2a-1-bowtie"
  | "2022-geo-q2a-2-rect"
  | "2022-geo-q2b-2-secants"
  | "2022-geo-q2b-3-tangent-sol"
  | "2022-geo-q3a-1-chords"
  | "2022-geo-q3a-2-section"
  | "2022-geo-q3b-1-sim"
  | "2022-geo-q3b-2-cyclic-sol"
  | "2022-geo-q3b-3-construct-sol"
  | "2022-geo-q4-1-parallelogram"
  | "2022-geo-q4-2-tangents"
  | "2022-geo-q5-2-concentric-sol";

export interface PyqTable {
  headers: LocalizedText[];
  rows: (LocalizedText | string)[][];
}

export interface PyqMcqOption {
  label: "A" | "B" | "C" | "D";
  text: LocalizedText;
}

export interface PyqActivityLine {
  /** Text before/around boxes; use [[box:INDEX]] and [[frac:NUM|DEN]] inside the string. */
  template: LocalizedText;
  isMath?: boolean;
}

export interface PyqAnswerCheck {
  /** Short prompt label shown next to input, e.g. "x - y =" or "(a) Total ₹" */
  label: LocalizedText;
  /** Accepted normalized answer strings (case/whitespace/₹/comma-insensitive) */
  accepted: string[];
  placeholder?: string;
}

export interface PyqQuestion {
  id: string;
  label: string; // e.g. "(i)", "(ii)"
  marks: number;
  chapterRef: LocalizedText; // e.g. "Ch. 2 • Quadratic Equations"
  type: "mcq" | "solve" | "activity";
  prompt: LocalizedText;
  /** Optional sub-prompts like (1)/(2)/(3) or (a)/(b) */
  subPrompts?: { label: string; text: LocalizedText }[];
  table?: PyqTable;
  diagram?: PyqDiagramId;
  /** For MCQs */
  options?: PyqMcqOption[];
  correctOption?: "A" | "B" | "C" | "D";
  /** For Pen & Paper quick final answer checks */
  answerChecks?: PyqAnswerCheck[];
  /** For Activities (Q.2A / Q.3A) */
  activityIntro?: LocalizedText;
  activityLines?: PyqActivityLine[];
  activityBoxes?: LocalizedText[]; // Index matches [[box:0]], [[box:1]], ...
  /** Choice chips shown when tapping [?] box i in Activity Sheet */
  activityBoxChoices?: LocalizedText[][];
  /** Solution drawer */
  solutionSteps: LocalizedText[];
  solutionTable?: PyqTable;
  solutionDiagram?: PyqDiagramId;
  finalAnswer: LocalizedText;
  markingScheme: LocalizedText;
}

export interface PyqSection {
  id: string; // e.g. "q1a", "q1b", "q2a"
  shortNav: string; // e.g. "Q.1(A)"
  title: LocalizedText; // e.g. "1. (A) Choose the correct alternative from given :"
  instruction?: LocalizedText;
  totalMarks: number;
  attemptRule: string; // e.g. "4/4" or "Any 2 of 3"
  /** Exact max number of subquestions scored toward 40 marks (defaults to questions.length) */
  maxCountedQuestions?: number;
  questions: PyqQuestion[];
}

export interface PyqPaper {
  id: string; // e.g. "2024-march-algebra"
  year: PyqYear;
  session: LocalizedText;
  examDate: string;
  subject: PyqSubject;
  paperCode: string;
  durationMinutes: number;
  maxMarks: number;
  totalPages?: number;
  highlights: LocalizedText;
  specialNote?: LocalizedText;
  boardNotes: LocalizedText[];
  sections: PyqSection[];
}

export interface PyqVaultEntry {
  id: string;
  year: PyqYear;
  subject: PyqSubject;
  session: LocalizedText;
  paperCode: string;
  maxMarks: number;
  durationMinutes: number;
  highlights: LocalizedText;
  specialNote?: LocalizedText;
  isLive: boolean;
}
