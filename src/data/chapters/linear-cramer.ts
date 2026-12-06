import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type Alg1M3Mode =
  | "cross-det"
  | "cramer-swap"
  | "std-form-trap"
  | "zero-d-check";

export type CramerDetFocus = "D" | "Dx" | "Dy";

export interface Alg1M3Problem {
  id: string;
  code: string;
  category: "set13" | "examples";
  marks: 1 | 2 | 3 | 4;
  presetMode: Alg1M3Mode;
  presetDet?: CramerDetFocus;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALG1_M3_CONCEPTS: (ConceptStep & {
  linkedMode?: Alg1M3Mode;
})[] = [
  {
    id: "determinant-def",
    linkedMode: "cross-det",
    title: {
      mr: "१. निश्चयक (Determinant) आणि ad − bc किंमत (पान १०)",
      semi: "1. 2×2 Determinant Meaning & Cross-Product ad − bc (p. 10)",
      en: "1. Definition & Value of a Degree-2 Determinant",
    },
    body: {
      mr: "चार संख्यांच्या चौकटीत (२ आडव्या ओळी व २ उभे स्तंभ) मांडलेल्या मांडणीस कोटी २ चा निश्चयक म्हणतात. याला A, B, C, D सारख्या कॅपिटल अक्षराने नाव देतात. तिरकस गुणाकारांची वजाबाकी (ad − bc) ही त्याची किंमत असते; ऋण चिन्हांची विशेष काळजी घ्या!",
      semi: "A degree-2 determinant has 2 rows and 2 columns representing a single number: (top-left × bottom-right) MINUS (top-right × bottom-left) = ad − bc. Always wrap negative numbers in brackets!",
      en: "A 2×2 determinant |a b; c d| has degree 2 and evaluates to the scalar number ad − bc via cross-multiplication.",
    },
    formulas: [
      {
        latex:
          "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc, \\qquad \\text{Degree } = 2",
      },
    ],
  },
  {
    id: "cramer-columns",
    linkedMode: "cramer-swap",
    title: {
      mr: "२. क्रेमरची पद्धती: तीन स्तंभांचा क्रम a, b, c (पान ११–१३)",
      semi: "2. Cramer's Rule: The 3-Column Order (a, b, c) & Swaps (pp. 11–13)",
      en: "2. Building D, Dx, Dy from Coefficient Columns",
    },
    body: {
      mr: "स्विस गणितज्ञ गेब्रियल क्रेमर (1704–1752) यांनी ही सोपी पद्धत दिली. समीकरणे a₁x + b₁y = c₁ व a₂x + b₂y = c₂ रूपात लिहून तीन स्तंभ (a₁,a₂), (b₁,b₂), (c₁,c₂) तयार होतात. D मध्ये c स्तंभ वगळतात; Dx साठी a जागी c ठेवतात; Dy साठी b जागी c ठेवतात!",
      semi: "Gabriel Cramer proved: for a₁x + b₁y = c₁ and a₂x + b₂y = c₂, form columns a, b, c. D uses (a, b) omitting c. Dx replaces column a with c! Dy replaces column b with c! Then x = Dx/D and y = Dy/D.",
      en: "Write equations in ax + by = c form to extract columns (a₁,a₂), (b₁,b₂), (c₁,c₂), construct D, Dx, Dy, and compute x = Dx/D, y = Dy/D.",
    },
    formulas: [
      {
        latex:
          "D = \\begin{vmatrix} a_1 & b_1 \\\\ a_2 & b_2 \\end{vmatrix},\\; D_x = \\begin{vmatrix} c_1 & b_1 \\\\ c_2 & b_2 \\end{vmatrix},\\; D_y = \\begin{vmatrix} a_1 & c_1 \\\\ a_2 & c_2 \\end{vmatrix} \\implies x = \\frac{D_x}{D},\\; y = \\frac{D_y}{D}",
      },
    ],
  },
  {
    id: "standard-form-trap",
    linkedMode: "std-form-trap",
    title: {
      mr: "३. बोर्ड सावधानता: आधी ax + by = c रूप करून घ्या! (पान १३–१४)",
      semi: "3. Board Trap Alert: Always Convert to ax + by = c First! (pp. 13–14)",
      en: "3. Mandatory Alignment Rule Before Finding D, Dx, Dy",
    },
    body: {
      mr: "परीक्षेत समीकरणे y + 2x − 19 = 0 किंवा 6x = 8 − 5y अशा उलट्या क्रमाने देतात. थेट सहगुणक घेतल्यास D चे उत्तर चुकते! आधी x चे पद, मग y चे पद डावीकडे आणि स्थिरपद c उजवीकडे (= c) व्यवस्थित मांडूनच स्तंभ लिहा.",
      semi: "Exam trap! Equations like y + 2x − 19 = 0 or 6x = 8 − 5y swap term order and sides. ALWAYS rewrite strictly as ax + by = c (x first, y second, constant on RHS) before extracting D, Dx, Dy!",
      en: "Rearrange terms into strict ax + by = c order so x-coefficients stay in column 1, y-coefficients in column 2, and constants on the RHS.",
    },
    formulas: [
      {
        latex:
          "y + 2x - 19 = 0 \\implies 2x + 1y = 19,\\qquad 6x = 8 - 5y \\implies 6x + 5y = 8",
      },
    ],
  },
  {
    id: "when-d-zero",
    linkedMode: "zero-d-check",
    title: {
      mr: "४. विचार करूया: जर D = 0 असेल तर उकलीचे स्वरूप काय? (पान १६)",
      semi: "4. Think Alert (p. 16): What Happens When D = 0?",
      en: "4. Singular Systems (D = 0): Parallel vs Coincident Lines",
    },
    body: {
      mr: "क्रेमर सूत्र x = Dx/D मध्ये छेद D ≠ 0 असणे आवश्यक आहे. जर D = 0 आणि Dx व Dy दोन्ही शून्य असतील, तर रेषा संपाती असतात (असंख्य उकली). पण D = 0 असून Dx किंवा Dy ≠ 0 असेल, तर रेषा समांतर असतात व सामाईक उकल नसते!",
      semi: "Cramer's division by D requires D ≠ 0. If D = 0 AND Dx = Dy = 0 ⇒ Coincident lines (∞ solutions). If D = 0 AND Dx ≠ 0 (or Dy ≠ 0) ⇒ Parallel lines (No common solution)!",
      en: "When D = 0, unique intersection fails: Dx = Dy = 0 implies coincident lines (infinite solutions), whereas non-zero Dx or Dy implies parallel lines (no solution).",
    },
    formulas: [
      {
        latex:
          "D \\neq 0 \\implies 1\\text{ sol};\\quad D = D_x = D_y = 0 \\implies \\infty;\\quad D = 0,\\; D_x \\neq 0 \\implies \\text{Parallel (0 sols)}",
      },
    ],
  },
];

export const ALG1_M3_PROBLEMS: Alg1M3Problem[] = [
  // ================= PRACTICE SET 1.3 (COMPLETE Q1, Q2(1-3), Q3(1-6), Page 16) =================
  {
    id: "ps13-q1",
    code: "1.3 • Q1 Box",
    category: "set13",
    marks: 1,
    presetMode: "cross-det",
    prompt: {
      mr: "सरावसंच 1.3 (1): योग्य संख्या लिहून निश्चयकाची रिकामी चौकट पूर्ण करा.",
      semi: "Set 1.3 Q1 Activity: Fill in the blank boxes to evaluate |3 2; 4 5|.",
      en: "Set 1.3 Q1: Fill in the blanks with the correct numbers to compute the determinant.",
    },
    statementLatex: "\\begin{vmatrix} 3 & 2 \\\\ 4 & 5 \\end{vmatrix}",
    steps: [
      {
        hint: {
          mr: "तिरकस गुणाकारांची वजाबाकी: 3 × [5] − [2] × 4 = [15] − 8 = [7]!",
          semi: "Cross product: 3 × [5] − [2] × 4 = [15] − 8 = [7]!",
          en: "3 × 5 − 2 × 4 = 15 − 8 = 7.",
        },
        latex: "3 \\times [5] - [2] \\times 4 = [15] - 8 = [7]",
      },
    ],
    answerLatex: "\\text{Boxes: } 5,\\; 2,\\; 15,\\; 7",
  },
  {
    id: "ps13-q2-1",
    code: "1.3 • Q2(1)",
    category: "set13",
    marks: 1,
    presetMode: "cross-det",
    prompt: {
      mr: "सरावसंच 1.3 (2.1): निश्चयकाची किंमत काढा: |-1  7 ; 2  4|.",
      semi: "Set 1.3 Q2(1): Find the value of determinant |-1 7; 2 4|.",
      en: "Set 1.3 Q2(1): Evaluate the 2×2 determinant |-1 7; 2 4|.",
    },
    statementLatex: "\\begin{vmatrix} -1 & 7 \\\\ 2 & 4 \\end{vmatrix}",
    steps: [
      {
        hint: {
          mr: "((-1) × 4) − (7 × 2) = -4 − 14 = -18.",
          semi: "[(-1) × 4] − [7 × 2] = -4 − 14 = -18.",
          en: "(-1)(4) − (7)(2) = -4 − 14 = -18.",
        },
        latex: "(-1 \\times 4) - (7 \\times 2) = -4 - 14 = -18",
      },
    ],
    answerLatex: "-18",
  },
  {
    id: "ps13-q2-2",
    code: "1.3 • Q2(2)",
    category: "set13",
    marks: 1,
    presetMode: "cross-det",
    prompt: {
      mr: "सरावसंच 1.3 (2.2): निश्चयकाची किंमत काढा: |5  3 ; -7  0| (दुहेरी वजाबाकी सांभाळा!).",
      semi: "Set 1.3 Q2(2): Evaluate |5 3; -7 0| — watch the double minus sign!",
      en: "Set 1.3 Q2(2): Find the value of |5 3; -7 0|.",
    },
    statementLatex: "\\begin{vmatrix} 5 & 3 \\\\ -7 & 0 \\end{vmatrix}",
    steps: [
      {
        hint: {
          mr: "(5 × 0) − (3 × (-7)) = 0 − (-21) = 0 + 21 = 21!",
          semi: "[5 × 0] − [3 × (-7)] = 0 − (-21) = +21!",
          en: "(5)(0) − (3)(-7) = 0 − (-21) = 21.",
        },
        latex: "(5 \\times 0) - [3 \\times (-7)] = 0 - (-21) = 21",
      },
    ],
    answerLatex: "21",
  },
  {
    id: "ps13-q2-3",
    code: "1.3 • Q2(3)",
    category: "set13",
    marks: 2,
    presetMode: "cross-det",
    prompt: {
      mr: "सरावसंच 1.3 (2.3): अपूर्णांकांचा निश्चयक काढा: |7/3  5/3 ; 3/2  1/2|.",
      semi: "Set 1.3 Q2(3): Evaluate fractional determinant |7/3  5/3; 3/2  1/2|.",
      en: "Set 1.3 Q2(3): Find the value of the fraction determinant.",
    },
    statementLatex:
      "\\begin{vmatrix} \\frac{7}{3} & \\frac{5}{3} \\\\[4pt] \\frac{3}{2} & \\frac{1}{2} \\end{vmatrix}",
    steps: [
      {
        hint: {
          mr: "तिरकस गुणाकार: (7/3 × 1/2) − (5/3 × 3/2) = 7/6 − 15/6.",
          semi: "Cross multiply: (7/3 × 1/2) − (5/3 × 3/2) = 7/6 − 15/6 (keep common denominator 6!).",
          en: "(7/3 × 1/2) − (5/3 × 3/2) = 7/6 − 15/6.",
        },
        latex:
          "\\left(\\frac{7}{3} \\times \\frac{1}{2}\\right) - \\left(\\frac{5}{3} \\times \\frac{3}{2}\\right) = \\frac{7}{6} - \\frac{15}{6}",
      },
      {
        hint: {
          mr: "वजाबाकी व संक्षिप्त रूप: (7 − 15)/6 = -8/6 = -4/3!",
          semi: "(7 − 15)/6 = -8/6; divide top & bottom by 2 ⇒ -4/3!",
          en: "-8/6 simplifies to -4/3.",
        },
        latex: "= \\frac{7 - 15}{6} = \\frac{-8}{6} = -\\frac{4}{3}",
      },
    ],
    answerLatex: "-\\frac{4}{3}",
  },
  {
    id: "ps13-q3-1",
    code: "1.3 • Q3(1)",
    category: "set13",
    marks: 3,
    presetMode: "cramer-swap",
    presetDet: "D",
    prompt: {
      mr: "सरावसंच 1.3 (3.1): क्रेमरच्या पद्धतीने सोडवा: 3x − 4y = 10 ; 4x + 3y = 5.",
      semi: "Set 1.3 Q3(1): Solve using Cramer's rule: 3x − 4y = 10 ; 4x + 3y = 5.",
      en: "Set 1.3 Q3(1): Solve 3x − 4y = 10 and 4x + 3y = 5 by determinant method.",
    },
    statementLatex: "3x - 4y = 10,\\qquad 4x + 3y = 5",
    steps: [
      {
        hint: {
          mr: "दोन्ही समीकरणे ax + by = c रूपात आहेत: D = |3 -4; 4 3| = 9 − (-16) = 25.",
          semi: "Already ax + by = c! D = |3 -4; 4 3| = 3(3) − (-4)(4) = 9 + 16 = 25.",
          en: "D = 3(3) − (-4)(4) = 9 + 16 = 25.",
        },
        latex:
          "D = \\begin{vmatrix} 3 & -4 \\\\ 4 & 3 \\end{vmatrix} = 9 - (-16) = 25",
      },
      {
        hint: {
          mr: "Dx व Dy काढा: Dx = |10 -4; 5 3| = 30 − (-20) = 50; Dy = |3 10; 4 5| = 15 − 40 = -25.",
          semi: "Swap c into Col 1 ⇒ Dx = 30 + 20 = 50. Swap c into Col 2 ⇒ Dy = 15 − 40 = -25.",
          en: "Dx = 10(3) − (-4)(5) = 50; Dy = 3(5) − 10(4) = -25.",
        },
        latex:
          "D_x = \\begin{vmatrix} 10 & -4 \\\\ 5 & 3 \\end{vmatrix} = 50,\\qquad D_y = \\begin{vmatrix} 3 & 10 \\\\ 4 & 5 \\end{vmatrix} = -25",
      },
      {
        hint: {
          mr: "क्रेमर सूत्राने: x = 50/25 = 2 आणि y = -25/25 = -1.",
          semi: "x = Dx/D = 50/25 = 2 and y = Dy/D = -25/25 = -1.",
          en: "x = 50/25 = 2, y = -25/25 = -1.",
        },
        latex: "x = \\frac{50}{25} = 2,\\qquad y = \\frac{-25}{25} = -1",
      },
    ],
    answerLatex: "(x, y) = (2, -1)",
  },
  {
    id: "ps13-q3-2",
    code: "1.3 • Q3(2)",
    category: "set13",
    marks: 3,
    presetMode: "std-form-trap",
    prompt: {
      mr: "सरावसंच 1.3 (3.2): क्रेमरच्या पद्धतीने सोडवा: 4x + 3y − 4 = 0 ; 6x = 8 − 5y.",
      semi: "Set 1.3 Q3(2) (Standard Form Alert!): Solve 4x + 3y − 4 = 0 ; 6x = 8 − 5y.",
      en: "Set 1.3 Q3(2): Rewrite in ax + by = c form and solve by Cramer's rule.",
    },
    statementLatex: "4x + 3y - 4 = 0,\\qquad 6x = 8 - 5y",
    steps: [
      {
        hint: {
          mr: "पायरी १ (सावधानता!): आधी ax + by = c रूपात लिहा ⇒ 4x + 3y = 4 व 6x + 5y = 8!",
          semi: "Step 1 (Convert first!): 4x + 3y = 4 and 6x + 5y = 8 (move -4 & -5y across '='!).",
          en: "Standard form equations: 4x + 3y = 4 and 6x + 5y = 8.",
        },
        latex: "4x + 3y = 4,\\qquad 6x + 5y = 8",
      },
      {
        hint: {
          mr: "पायरी २: D = |4 3; 6 5| = 20 − 18 = 2; Dx = |4 3; 8 5| = 20 − 24 = -4; Dy = |4 4; 6 8| = 32 − 24 = 8.",
          semi: "Step 2: D = 20 − 18 = 2; Dx = 20 − 24 = -4; Dy = 32 − 24 = 8.",
          en: "D = 2, Dx = -4, Dy = 8.",
        },
        latex: "D = 2,\\qquad D_x = -4,\\qquad D_y = 8",
      },
      {
        hint: {
          mr: "पायरी ३: x = -4/2 = -2 आणि y = 8/2 = 4.",
          semi: "Step 3: x = -4/2 = -2, y = 8/2 = 4 ⇒ (-2, 4).",
          en: "x = -4/2 = -2, y = 8/2 = 4.",
        },
        latex: "x = \\frac{-4}{2} = -2,\\qquad y = \\frac{8}{2} = 4",
      },
    ],
    answerLatex: "(x, y) = (-2, 4)",
  },
  {
    id: "ps13-q3-3",
    code: "1.3 • Q3(3)",
    category: "set13",
    marks: 3,
    presetMode: "cramer-swap",
    presetDet: "Dx",
    prompt: {
      mr: "सरावसंच 1.3 (3.3): क्रेमरच्या पद्धतीने सोडवा: x + 2y = -1 ; 2x − 3y = 12.",
      semi: "Set 1.3 Q3(3): Solve using Cramer's rule: x + 2y = -1 ; 2x − 3y = 12.",
      en: "Set 1.3 Q3(3): Solve x + 2y = -1 and 2x − 3y = 12 by determinant method.",
    },
    statementLatex: "x + 2y = -1,\\qquad 2x - 3y = 12",
    steps: [
      {
        hint: {
          mr: "D = |1 2; 2 -3| = -3 − 4 = -7.",
          semi: "D = (1)(-3) − (2)(2) = -3 − 4 = -7.",
          en: "D = -3 − 4 = -7.",
        },
        latex:
          "D = \\begin{vmatrix} 1 & 2 \\\\ 2 & -3 \\end{vmatrix} = -3 - 4 = -7",
      },
      {
        hint: {
          mr: "Dx = |-1 2; 12 -3| = 3 − 24 = -21; आणि Dy = |1 -1; 2 12| = 12 − (-2) = 14.",
          semi: "Dx = 3 − 24 = -21 and Dy = 12 − (-2) = 14.",
          en: "Dx = -21, Dy = 14.",
        },
        latex: "D_x = -21,\\qquad D_y = 14",
      },
      {
        hint: {
          mr: "x = -21/(-7) = 3 आणि y = 14/(-7) = -2.",
          semi: "x = (-21)/(-7) = 3 and y = 14/(-7) = -2 ⇒ (3, -2).",
          en: "x = 3, y = -2.",
        },
        latex: "x = \\frac{-21}{-7} = 3,\\qquad y = \\frac{14}{-7} = -2",
      },
    ],
    answerLatex: "(x, y) = (3, -2)",
  },
  {
    id: "ps13-q3-4",
    code: "1.3 • Q3(4)",
    category: "set13",
    marks: 3,
    presetMode: "cramer-swap",
    presetDet: "Dy",
    prompt: {
      mr: "सरावसंच 1.3 (3.4): क्रेमरच्या पद्धतीने सोडवा: 6x − 4y = -12 ; 8x − 3y = -2.",
      semi: "Set 1.3 Q3(4): Solve using Cramer's rule: 6x − 4y = -12 ; 8x − 3y = -2.",
      en: "Set 1.3 Q3(4): Solve 6x − 4y = -12 and 8x − 3y = -2 by Cramer's rule.",
    },
    statementLatex: "6x - 4y = -12,\\qquad 8x - 3y = -2",
    steps: [
      {
        hint: {
          mr: "D = |6 -4; 8 -3| = -18 − (-32) = 14.",
          semi: "D = (6)(-3) − (-4)(8) = -18 + 32 = 14.",
          en: "D = -18 − (-32) = 14.",
        },
        latex:
          "D = \\begin{vmatrix} 6 & -4 \\\\ 8 & -3 \\end{vmatrix} = -18 + 32 = 14",
      },
      {
        hint: {
          mr: "Dx = |-12 -4; -2 -3| = 36 − 8 = 28; आणि Dy = |6 -12; 8 -2| = -12 − (-96) = 84.",
          semi: "Dx = 36 − 8 = 28; Dy = -12 − (-96) = 84.",
          en: "Dx = 28, Dy = 84.",
        },
        latex: "D_x = 28,\\qquad D_y = 84",
      },
      {
        hint: {
          mr: "x = 28/14 = 2 आणि y = 84/14 = 6.",
          semi: "x = 28/14 = 2 and y = 84/14 = 6.",
          en: "x = 2, y = 6.",
        },
        latex: "x = \\frac{28}{14} = 2,\\qquad y = \\frac{84}{14} = 6",
      },
    ],
    answerLatex: "(x, y) = (2, 6)",
  },
  {
    id: "ps13-q3-5",
    code: "1.3 • Q3(5)",
    category: "set13",
    marks: 3,
    presetMode: "cramer-swap",
    presetDet: "D",
    prompt: {
      mr: "सरावसंच 1.3 (3.5): क्रेमरच्या पद्धतीने सोडवा (चले m, n): 4m + 6n = 54 ; 3m + 2n = 28.",
      semi: "Set 1.3 Q3(5) (Variables m, n): Solve 4m + 6n = 54 ; 3m + 2n = 28 by Cramer's rule.",
      en: "Set 1.3 Q3(5): Find (m, n) for 4m + 6n = 54 and 3m + 2n = 28 using Dm and Dn.",
    },
    statementLatex: "4m + 6n = 54,\\qquad 3m + 2n = 28",
    steps: [
      {
        hint: {
          mr: "येथे चले m, n असल्याने D, Dm, Dn काढा: D = |4 6; 3 2| = 8 − 18 = -10.",
          semi: "Use Dm & Dn for variables m, n! D = (4)(2) − (6)(3) = 8 − 18 = -10.",
          en: "D = 8 − 18 = -10.",
        },
        latex:
          "D = \\begin{vmatrix} 4 & 6 \\\\ 3 & 2 \\end{vmatrix} = 8 - 18 = -10",
      },
      {
        hint: {
          mr: "Dm = |54 6; 28 2| = 108 − 168 = -60; आणि Dn = |4 54; 3 28| = 112 − 162 = -50.",
          semi: "Dm = 54(2) − 6(28) = 108 − 168 = -60; Dn = 4(28) − 54(3) = 112 − 162 = -50.",
          en: "Dm = -60, Dn = -50.",
        },
        latex: "D_m = -60,\\qquad D_n = -50",
      },
      {
        hint: {
          mr: "m = -60/(-10) = 6 आणि n = -50/(-10) = 5.",
          semi: "m = -60/(-10) = 6 and n = -50/(-10) = 5.",
          en: "m = 6, n = 5.",
        },
        latex: "m = \\frac{-60}{-10} = 6,\\qquad n = \\frac{-50}{-10} = 5",
      },
    ],
    answerLatex: "(m, n) = (6, 5)",
  },
  {
    id: "ps13-q3-6",
    code: "1.3 • Q3(6) ★",
    category: "set13",
    marks: 4,
    presetMode: "std-form-trap",
    prompt: {
      mr: "सरावसंच 1.3 (3.6): क्रेमरच्या पद्धतीने सोडवा: 2x + 3y = 2 ; x − y/2 = 1/2.",
      semi: "Set 1.3 Q3(6) (Fraction Cleanup!): Solve 2x + 3y = 2 ; x − y/2 = 1/2.",
      en: "Set 1.3 Q3(6): Solve 2x + 3y = 2 and x − y/2 = 1/2 by Cramer's rule.",
    },
    statementLatex: "2x + 3y = 2,\\qquad x - \\frac{y}{2} = \\frac{1}{2}",
    steps: [
      {
        hint: {
          mr: "सोपी युक्ती: दुसऱ्या समीकरणास 2 ने गुणून अपूर्णांक काढा ⇒ 2x − y = 1! (किंवा थेट 1, -1/2, 1/2 घेतले तरी तेच उत्तर येते).",
          semi: "Clean Pro Tip: Multiply Eq. (II) by 2 to eliminate fractions ⇒ 2x − y = 1! (Both give the exact same answer.)",
          en: "Multiply x − y/2 = 1/2 by 2 to get integer coefficients: 2x − y = 1.",
        },
        latex: "2x + 3y = 2,\\qquad 2x - y = 1",
      },
      {
        hint: {
          mr: "D = |2 3; 2 -1| = -2 − 6 = -8; Dx = |2 3; 1 -1| = -2 − 3 = -5; Dy = |2 2; 2 1| = 2 − 4 = -2.",
          semi: "D = -2 − 6 = -8; Dx = -2 − 3 = -5; Dy = 2 − 4 = -2.",
          en: "D = -8, Dx = -5, Dy = -2.",
        },
        latex: "D = -8,\\qquad D_x = -5,\\qquad D_y = -2",
      },
      {
        hint: {
          mr: "x = -5/(-8) = 5/8 आणि y = -2/(-8) = 1/4!",
          semi: "x = (-5)/(-8) = 5/8 and y = (-2)/(-8) = 2/8 = 1/4!",
          en: "x = 5/8 and y = 1/4.",
        },
        latex:
          "x = \\frac{-5}{-8} = \\frac{5}{8},\\qquad y = \\frac{-2}{-8} = \\frac{1}{4}",
      },
    ],
    answerLatex: "(x, y) = \\left(\\frac{5}{8},\\; \\frac{1}{4}\\right)",
  },

  // ================= TEXTBOOK EXAMPLES & ACTIVITIES (Pages 10–16) =================
  {
    id: "alg1-m3-det-exs",
    code: "p.10–11 Det Ex (1–3)",
    category: "examples",
    marks: 2,
    presetMode: "cross-det",
    prompt: {
      mr: "पान १०–११ सोडवलेली उदाहरणे (1)–(3): A = |5 3; 7 9|, N = |-8 -3; 2 4|, आणि वर्गमूळाचे B = |2√3 9; 2 3√3| सोडवा.",
      semi: "Pages 10–11 Solved Ex. (1)–(3): Evaluate A, N (negatives), and B (surds = 0!).",
      en: "Pages 10–11 Solved Examples: Evaluate determinants A, N, and surd determinant B.",
    },
    statementLatex:
      "A = \\begin{vmatrix} 5 & 3 \\\\ 7 & 9 \\end{vmatrix},\\quad N = \\begin{vmatrix} -8 & -3 \\\\ 2 & 4 \\end{vmatrix},\\quad B = \\begin{vmatrix} 2\\sqrt{3} & 9 \\\\ 2 & 3\\sqrt{3} \\end{vmatrix}",
    steps: [
      {
        hint: {
          mr: "(1) A = (5 × 9) − (3 × 7) = 45 − 21 = 24. (2) N = (-8 × 4) − (-3 × 2) = -32 − (-6) = -26.",
          semi: "A = 45 − 21 = 24. N = -32 − (-6) = -32 + 6 = -26.",
          en: "A = 24; N = -26.",
        },
        latex: "A = 24,\\qquad N = -32 + 6 = -26",
      },
      {
        hint: {
          mr: "(3) वर्गमूळ नियम √3 × √3 = 3! म्हणून (2√3 × 3√3) = 6 × 3 = 18 ⇒ B = 18 − 18 = 0!",
          semi: "Surd check: (2√3)(3√3) = 6 × 3 = 18, and (9 × 2) = 18 ⇒ B = 18 − 18 = 0!",
          en: "2√3 × 3√3 = 18, so B = 18 − 18 = 0.",
        },
        latex: "B = (2\\sqrt{3} \\times 3\\sqrt{3}) - (9 \\times 2) = 18 - 18 = 0",
      },
    ],
    answerLatex: "A = 24,\\; N = -26,\\; B = 0",
  },
  {
    id: "alg1-m3-ex-p14",
    code: "p.14 Solved Ex.",
    category: "examples",
    marks: 3,
    presetMode: "cramer-swap",
    presetDet: "D",
    prompt: {
      mr: "पान १४ सोडवलेले उदाहरण: 5x + 3y = -11 ; 2x + 4y = -10 क्रेमरच्या पद्धतीने सोडवा (3D मॉडेल पाहा!).",
      semi: "Page 14 Solved Ex.: Solve 5x + 3y = -11 & 2x + 4y = -10 via Cramer's Rule (Live in 3D!).",
      en: "Page 14 Solved Ex.: Solve 5x + 3y = -11 and 2x + 4y = -10 using determinants D, Dx, Dy.",
    },
    statementLatex: "5x + 3y = -11,\\qquad 2x + 4y = -10",
    steps: [
      {
        hint: {
          mr: "स्तंभ (5, 2), (3, 4), (-11, -10) तयार करा. D = |5 3; 2 4| = 20 − 6 = 14.",
          semi: "Columns a=(5,2), b=(3,4), c=(-11,-10). D = 20 − 6 = 14.",
          en: "D = 5(4) − 3(2) = 14.",
        },
        latex:
          "D = \\begin{vmatrix} 5 & 3 \\\\ 2 & 4 \\end{vmatrix} = 20 - 6 = 14",
      },
      {
        hint: {
          mr: "Dx = |-11 3; -10 4| = -44 − (-30) = -14; Dy = |5 -11; 2 -10| = -50 − (-22) = -28.",
          semi: "Dx = -44 + 30 = -14; Dy = -50 + 22 = -28.",
          en: "Dx = -14, Dy = -28.",
        },
        latex: "D_x = -44 + 30 = -14,\\qquad D_y = -50 + 22 = -28",
      },
      {
        hint: {
          mr: "x = -14/14 = -1 आणि y = -28/14 = -2 ⇒ (-1, -2)!",
          semi: "x = -14/14 = -1 and y = -28/14 = -2 ⇒ (-1, -2)!",
          en: "x = -1, y = -2.",
        },
        latex: "x = \\frac{-14}{14} = -1,\\qquad y = \\frac{-28}{14} = -2",
      },
    ],
    answerLatex: "(x, y) = (-1, -2)",
  },
  {
    id: "alg1-m3-act1-p14",
    code: "p.14–15 Act. 1",
    category: "examples",
    marks: 3,
    presetMode: "std-form-trap",
    prompt: {
      mr: "पान १४–१५ कृती १ (बोर्ड नमुना): y + 2x − 19 = 0 ; 2x − 3y + 3 = 0 च्या चौकटी पूर्ण करा.",
      semi: "Pages 14–15 Activity 1: Fill the boxes to solve y + 2x − 19 = 0 & 2x − 3y + 3 = 0.",
      en: "Pages 14–15 Activity 1: Convert y + 2x − 19 = 0 and 2x − 3y + 3 = 0 to standard form and fill boxes.",
    },
    statementLatex: "y + 2x - 19 = 0,\\qquad 2x - 3y + 3 = 0",
    steps: [
      {
        hint: {
          mr: "मानक रूप ax + by = c: 2x + 1y = 19 आणि 2x − 3y = -3. मग D = |2 1; 2 -3| = -6 − 2 = -8.",
          semi: "Standard Form: 2x + y = 19, 2x − 3y = -3. D = [2]×(-3) − 2×[1] = [-6] − [2] = [-8].",
          en: "2x + y = 19 and 2x − 3y = -3 give D = -6 − 2 = -8.",
        },
        latex:
          "D = \\begin{vmatrix} 2 & 1 \\\\ 2 & -3 \\end{vmatrix} = -6 - 2 = -8",
      },
      {
        hint: {
          mr: "Dx = |19 1; -3 -3| = -57 − (-3) = -54 आणि Dy = |2 19; 2 -3| = -6 − 38 = -44!",
          semi: "Dx = 19(-3) − (-3)(1) = -57 − (-3) = -54; Dy = 2(-3) − 2(19) = -6 − 38 = -44!",
          en: "Dx = -54 and Dy = -44.",
        },
        latex: "D_x = -57 + 3 = -54,\\qquad D_y = -6 - 38 = -44",
      },
      {
        hint: {
          mr: "x = -54/(-8) = 27/4 आणि y = -44/(-8) = 11/2.",
          semi: "x = -54/(-8) = 27/4 and y = -44/(-8) = 11/2.",
          en: "x = 27/4, y = 11/2.",
        },
        latex: "x = \\frac{27}{4},\\qquad y = \\frac{11}{2}",
      },
    ],
    answerLatex: "(x, y) = \\left(\\frac{27}{4},\\; \\frac{11}{2}\\right)",
  },
  {
    id: "alg1-m3-act2-p15",
    code: "p.15 Act. 2",
    category: "examples",
    marks: 3,
    presetMode: "cramer-swap",
    presetDet: "Dy",
    prompt: {
      mr: "पान १५ कृती २ (फ्लोचार्ट): 3x − 2y = 3 आणि 2x + y = 16 साठी D, Dx, Dy व उकल (x, y) काढा.",
      semi: "Page 15 Activity 2 Flowchart: Compute D, Dx, Dy and (x, y) for 3x − 2y = 3 & 2x + y = 16.",
      en: "Page 15 Activity 2: Complete the flowchart for 3x − 2y = 3 and 2x + y = 16.",
    },
    statementLatex: "3x - 2y = 3,\\qquad 2x + y = 16",
    steps: [
      {
        hint: {
          mr: "D = |3 -2; 2 1| = 3 − (-4) = 7; Dx = |3 -2; 16 1| = 3 − (-32) = 35; Dy = |3 3; 2 16| = 48 − 6 = 42.",
          semi: "D = 3 − (-4) = 7; Dx = 3 − (-32) = 35; Dy = 48 − 6 = 42.",
          en: "D = 7, Dx = 35, Dy = 42.",
        },
        latex: "D = 7,\\qquad D_x = 35,\\qquad D_y = 42",
      },
      {
        hint: {
          mr: "क्रेमर सूत्र: x = 35/7 = 5 आणि y = 42/7 = 6 ⇒ (x, y) = (5, 6)!",
          semi: "x = 35/7 = 5 and y = 42/7 = 6 ⇒ (x, y) = (5, 6)!",
          en: "x = 5, y = 6 ⇒ (5, 6).",
        },
        latex: "x = \\frac{35}{7} = 5,\\qquad y = \\frac{42}{7} = 6",
      },
    ],
    answerLatex: "(x, y) = (5, 6)",
  },
];

export const ALG1_M3_QUIZ: TrigQuizQuestion[] = [
  {
    id: "alg1-m3-q1",
    question: {
      mr: "[संकीर्ण 1 Q1(2) पान २७] जर Dx = 49, Dy = -63 व D = 7 असेल, तर x = किती?",
      semi: "[PS 1 Q1(2) p.27] If Dx = 49, Dy = -63, and D = 7 for simultaneous equations, then x = ?",
      en: "[Problem Set 1 Q1(2)] Given Dx = 49, Dy = -63, and D = 7, find x:",
    },
    options: [
      { label: "7", correct: true },
      { label: "-7", correct: false },
      { label: "1/7", correct: false },
      { label: "-1/7", correct: false },
    ],
    explanation: {
      mr: "क्रेमर सूत्राने x = Dx / D = 49 / 7 = 7! (लक्षात ठेवा: y = -63 / 7 = -9 आहे, प्रश्न फक्त x विचारतो!).",
      semi: "By Cramer's rule, x = Dx / D = 49 / 7 = 7! (y = -63/7 = -9, watch what the question asks!)",
      en: "x = Dx / D = 49 / 7 = 7.",
    },
    explanationLatex: "x = \\frac{D_x}{D} = \\frac{49}{7} = 7",
  },
  {
    id: "alg1-m3-q2",
    question: {
      mr: "[संकीर्ण 1 Q1(3) पान २७] निश्चयक |5  3 ; -7  -4| ची किंमत किती?",
      semi: "[PS 1 Q1(3) p.27] Find the value of the determinant |5 3; -7 -4|:",
      en: "[Problem Set 1 Q1(3)] Evaluate the determinant |5 3; -7 -4|:",
    },
    options: [
      { label: "-1", correct: false },
      { label: "-41", correct: false },
      { label: "41", correct: false },
      { label: "1", correct: true },
    ],
    explanation: {
      mr: "(5 × -4) − (3 × -7) = -20 − (-21) = -20 + 21 = 1! दुहेरी वजाबाकीचे (+) चिन्ह लक्षात ठेवा.",
      semi: "(5 × -4) − (3 × -7) = -20 − (-21) = -20 + 21 = +1!",
      en: "-20 − (-21) = -20 + 21 = 1.",
    },
    explanationLatex: "(5)(-4) - (3)(-7) = -20 + 21 = 1",
  },
  {
    id: "alg1-m3-q3",
    question: {
      mr: "[संकीर्ण 1 Q1(4) पान २७] x + y = 3 ; 3x − 2y − 4 = 0 ही समीकरणे क्रेमर पद्धतीने सोडवण्यासाठी D किती?",
      semi: "[PS 1 Q1(4) p.27] To solve x + y = 3 and 3x − 2y − 4 = 0 by determinant method, find D:",
      en: "[Problem Set 1 Q1(4)] Find D for x + y = 3 and 3x − 2y − 4 = 0:",
    },
    options: [
      { label: "5", correct: false },
      { label: "1", correct: false },
      { label: "-5", correct: true },
      { label: "-1", correct: false },
    ],
    explanation: {
      mr: "x + 1y = 3 आणि 3x − 2y = 4 ⇒ D = |1 1; 3 -2| = (1 × -2) − (1 × 3) = -2 − 3 = -5!",
      semi: "D uses columns a=(1,3) and b=(1,-2): (1)(-2) − (1)(3) = -2 − 3 = -5!",
      en: "D = |1 1; 3 -2| = -2 − 3 = -5.",
    },
    explanationLatex:
      "D = \\begin{vmatrix} 1 & 1 \\\\ 3 & -2 \\end{vmatrix} = -2 - 3 = -5",
  },
  {
    id: "alg1-m3-q4",
    question: {
      mr: "[पान १३ नियम] निश्चयक Dx लिहिताना D मधील कोणत्या स्तंभाच्या जागी (c₁, c₂) हा स्थिरपदांचा स्तंभ घेतात?",
      semi: "[Page 13 Rule] When writing Dx, which column of D is replaced by constants (c₁, c₂)?",
      en: "[Page 13 Rule] In Dx, constants (c₁, c₂) replace:",
    },
    options: [
      { label: "Column 1: x-coefficients (a₁, a₂)", correct: true },
      { label: "Column 2: y-coefficients (b₁, b₂)", correct: false },
      { label: "Bottom row (a₂, b₂)", correct: false },
      { label: "Top row (a₁, b₁)", correct: false },
    ],
    explanation: {
      mr: "Dx साठी x च्या सहगुणकांचा (पहिला) स्तंभ (a₁, a₂) वगळून त्याजागी स्थिरपदांचा स्तंभ (c₁, c₂) ठेवतात!",
      semi: "To get Dx, replace the x-coefficient column (a₁, a₂) with the constant column (c₁, c₂)!",
      en: "Column 1 (x-coefficients) is replaced by constants (c₁, c₂).",
    },
    explanationLatex:
      "D_x = \\begin{vmatrix} c_1 & b_1 \\\\ c_2 & b_2 \\end{vmatrix}",
  },
  {
    id: "alg1-m3-q5",
    question: {
      mr: "[पान १६ विचार करूया] जर D = 0 आणि Dx ≠ 0 असेल, तर त्या दोन समीकरणांच्या रेषा व उकली कशा असतील?",
      semi: "[Page 16 Think Alert] If D = 0 and Dx ≠ 0, what can you say about the lines and solution?",
      en: "[Page 16 Check] If D = 0 and Dx ≠ 0, the simultaneous equations have:",
    },
    options: [
      { label: "Unique solution at (0, 0)", correct: false },
      { label: "Parallel lines (No common solution)", correct: true },
      { label: "Coincident lines (∞ solutions)", correct: false },
      { label: "Perpendicular lines", correct: false },
    ],
    explanation: {
      mr: "D = 0 म्हणजे रेषांचे उतार समान; Dx ≠ 0 असल्याने रेषा एकच नसून समांतर असतात — म्हणून सामाईक उकल नसते!",
      semi: "D = 0 gives equal slopes; Dx ≠ 0 means they don't overlap ⇒ Parallel lines with NO common solution!",
      en: "Equal slopes (D = 0) with different intercepts (Dx ≠ 0) produce parallel lines and no solution.",
    },
    explanationLatex:
      "D = 0,\\; D_x \\neq 0 \\implies \\text{Parallel Lines (No Solution)}",
  },
  {
    id: "alg1-m3-q6",
    question: {
      mr: "[पान १४ कृती 1] y + 2x − 19 = 0 चे मानक रूप ax + by = c लिहिल्यास स्तंभांचे घटक (a₁, b₁, c₁) कोणते?",
      semi: "[Page 14 Activity 1] Rewriting y + 2x − 19 = 0 in ax + by = c form gives (a₁, b₁, c₁) =",
      en: "[Page 14 Activity 1] Writing y + 2x − 19 = 0 as a₁x + b₁y = c₁ gives:",
    },
    options: [
      { label: "(1, 2, 19)", correct: false },
      { label: "(2, 1, -19)", correct: false },
      { label: "(2, 1, 19)", correct: true },
      { label: "(1, 2, -19)", correct: false },
    ],
    explanation: {
      mr: "2x + 1y = 19 हे अचूक मानक रूप आहे! म्हणून a₁ = 2 (x चा सहगुणक), b₁ = 1 (y चा), आणि c₁ = +19 (उजवीकडे).",
      semi: "Reorder x before y and move -19 to RHS: 2x + 1y = 19 ⇒ (a₁, b₁, c₁) = (2, 1, 19)!",
      en: "2x + 1y = 19 gives a₁ = 2, b₁ = 1, c₁ = 19.",
    },
    explanationLatex: "y + 2x - 19 = 0 \\implies 2x + 1y = 19",
  },
];
