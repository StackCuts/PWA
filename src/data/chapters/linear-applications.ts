import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type Alg1M4Mode =
  | "swap-1x"
  | "river-boat"
  | "rect-sides"
  | "road-meet";

export interface Alg1M4Problem {
  id: string;
  code: string;
  category: "set14" | "set15" | "examples" | "ps1";
  marks: 2 | 3 | 4;
  presetMode: Alg1M4Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALG1_M4_CONCEPTS: (ConceptStep & {
  linkedMode?: Alg1M4Mode;
})[] = [
  {
    id: "reducible-vars",
    linkedMode: "swap-1x",
    title: {
      mr: "१. अरेषीय समीकरणांचे रेषीय रूपांतरण: 1/x = m (पान १६–१९)",
      semi: "1. Transforming Non-Linear Equations via m = 1/x, n = 1/y (pp. 16–19)",
      en: "1. Equations Reducible to Linear Form by Variable Substitution",
    },
    body: {
      mr: "जर चल x किंवा y छेदात असेल (उदा. 4/x + 5/y = 7 किंवा 1/(x−y)), तर ती रेषीय समीकरणे नसतात (कोटी -1). अशा वेळी 1/x = m आणि 1/y = n (छेद ≠ 0) मानल्यास समीकरणे सामान्य रेषीय होतात! नंतर m, n सोडवून पुन्हा उलटे करून x, y काढा.",
      semi: "Equations with variables in the denominator (e.g., 4/x + 5/y = 7) are NOT linear. Substitute m = 1/x, n = 1/y (denominator ≠ 0) to get a standard linear pair, solve (m, n), then invert back: x = 1/m, y = 1/n!",
      en: "Convert denominator-variable equations into linear pairs by substituting new variables m and n, solving linearly, and back-substituting.",
    },
    formulas: [
      {
        latex:
          "\\frac{1}{x} = m,\\; \\frac{1}{y} = n \\;\\;\\text{or}\\;\\; \\frac{1}{x-y}=a,\\; \\frac{1}{x+y}=b \\implies \\text{Solve } (a,b) \\implies x, y",
      },
    ],
  },
  {
    id: "boat-current-model",
    linkedMode: "river-boat",
    title: {
      mr: "२. नाव व प्रवाहाचा वेग (x ± y) आणि परस्पर गती (पान २३, संकीर्ण १)",
      semi: "2. Boat & River Speeds: Downstream (x + y) vs Upstream (x − y) (p. 23)",
      en: "2. Relative Speed Models in Water Currents and Highways",
    },
    body: {
      mr: "नावेचा संथ पाण्यातील वेग x व प्रवाहाचा वेग y (x > y) असल्यास प्रवाहाच्या दिशेने (Downstream) वेग (x + y) होतो, तर विरुद्ध दिशेने (Upstream) वेग (x − y) होतो! वेळ = अंतर / वेग हे सूत्र वापरून समीकरणे मांडा.",
      semi: "With still-water speed x and current y (x > y): Downstream pushes WITH the stream ⇒ (x + y); Upstream pushes AGAINST ⇒ (x − y)! Use Time = Distance / Speed.",
      en: "Downstream speed adds current (x + y); upstream opposes it (x − y). On highways, opposite travel adds speeds while chasing subtracts them.",
    },
    formulas: [
      {
        latex:
          "\\text{Time} = \\frac{\\text{Distance}}{\\text{Speed}},\\qquad \\text{Downstream} = x+y,\\qquad \\text{Upstream} = x-y",
      },
    ],
  },
  {
    id: "rect-digit-model",
    linkedMode: "rect-sides",
    title: {
      mr: "३. आयत बाजू, दोन अंकी संख्या (10y + x) व अपूर्णांक (पान २०, २५–२८)",
      semi: "3. Rectangle Opposite Sides, Digits (10y + x) & Fractions (pp. 20–28)",
      en: "3. Geometric Equality, Place-Value & Fraction Word Models",
    },
    body: {
      mr: "आयताच्या समोरासमोरील बाजू समान असतात (लांबी₁ = लांबी₂, रुंदी₁ = रुंदी₂). तसेच दोन अंकी संख्येत एकक स्थान x व दशक स्थान y मानल्यास संख्या 10y + x आणि अंकांची अदलाबदल करून 10x + y मिळते.",
      semi: "For a rectangle (Set 1.5 Q2), equate opposite lengths & breadths first before finding Perimeter 2(L+B) and Area L×B! For 2-digit problems, digits y (tens) and x (units) make value 10y + x.",
      en: "Equate opposite sides in rectangles, express 2-digit numbers via 10y + x, and keep place values distinct from digit sums.",
    },
    formulas: [
      {
        latex:
          "P_{\\text{rect}} = 2(L+B),\\; A_{\\text{rect}} = L \\times B;\\qquad \\text{2-digit No.} = 10y + x",
      },
    ],
  },
  {
    id: "word-problem-strategy",
    linkedMode: "road-meet",
    title: {
      mr: "४. शाब्दिक उदाहरणे व संकीर्ण १ तपासणी (पान २०–२९)",
      semi: "4. Word Problem Blueprint & Problem Set 1 Rules (pp. 20–29)",
      en: "4. Translating Conditions & Unit Consistency Checklist",
    },
    body: {
      mr: "शाब्दिक गणितात दोन्ही अटींत एकके समान ठेवा (उदा. 1 टन = 1000 किग्रॅ, 20 मिनिटे = 1/3 तास, तसेच रिक्षाभाडे मूळ खर्चात वेगळे लक्षात घ्या). मिळालेले (x, y) दोन्ही अटींमध्ये तपासून खात्री करा!",
      semi: "Watch units! Convert 10 tons = 10,000 kg (Set 1.5 Q5) and 20 min = 1/3 hr (PS 1 Q7(6★)), and include fixed costs like ₹50 rickshaw fare carefully. Always verify in both sentences!",
      en: "Standardize units (tons to kg, minutes to hours), separate fixed charges, and cross-check solutions against both conditions.",
    },
    formulas: [
      {
        latex:
          "1\\text{ ton} = 1000\\text{ kg},\\qquad 20\\text{ min} = \\frac{1}{3}\\text{ hr},\\qquad an \\neq bm \\implies 1\\text{ sol}",
      },
    ],
  },
];

export const ALG1_M4_PROBLEMS: Alg1M4Problem[] = [
  // ================= PRACTICE SET 1.4 + p.16 TABLE (COMPLETE) =================
  {
    id: "ps14-act-p16",
    code: "p.16 Table Act.",
    category: "set14",
    marks: 2,
    presetMode: "swap-1x",
    prompt: {
      mr: "पान १६ कृती सारणी: दिलेली समीकरणे २ चलांतील रेषीय आहेत की नाहीत ते ठरवा.",
      semi: "Page 16 Activity Table: Identify number of variables & whether linear for all 4 equations.",
      en: "Page 16 Activity: Complete the table checking variables and linearity for all 4 fractional equations.",
    },
    statementLatex:
      "\\frac{3}{x}-\\frac{4}{y}=8,\\quad \\frac{6}{x-1}+\\frac{3}{y-2}=0,\\quad \\frac{7}{2x+1}+\\frac{13}{y+2}=0,\\quad \\frac{14}{x+y}+\\frac{3}{x-y}=5",
    steps: [
      {
        hint: {
          mr: "चारही समीकरणांत x आणि y अशी [२] चले आहेत, पण सर्व चले छेदात (घातांक -1) असल्याने एकही समीकरण [रेषीय नाही (Not linear)]!",
          semi: "All 4 rows have [2] variables (x, y), and because variables appear in denominators (degree -1), ALL 4 are [Not linear]!",
          en: "Every equation has 2 variables and is Not linear because variables lie in the denominator.",
        },
        latex:
          "\\text{All 4 rows: Variables } = [2],\\qquad \\text{Linear?} = \\text{[Not linear]}",
      },
    ],
    answerLatex: "\\text{Vars: } 2,\\; 2,\\; 2,\\; 2 \\qquad \\text{All Not linear}",
  },
  {
    id: "ps14-q1-1",
    code: "1.4 • Q1(1)",
    category: "set14",
    marks: 3,
    presetMode: "swap-1x",
    prompt: {
      mr: "सरावसंच 1.4 (1): सोडवा: 2/x − 3/y = 15 ; 8/x + 5/y = 77.",
      semi: "Set 1.4 Q1(1): Solve 2/x − 3/y = 15 and 8/x + 5/y = 77 by substitution.",
      en: "Set 1.4 Q1(1): Reduce and solve 2/x − 3/y = 15 and 8/x + 5/y = 77.",
    },
    statementLatex:
      "\\frac{2}{x} - \\frac{3}{y} = 15,\\qquad \\frac{8}{x} + \\frac{5}{y} = 77",
    steps: [
      {
        hint: {
          mr: "पायरी १: 1/x = m आणि 1/y = n मानू ⇒ 2m − 3n = 15 (I) आणि 8m + 5n = 77 (II).",
          semi: "Step 1: Let m = 1/x, n = 1/y ⇒ 2m − 3n = 15 and 8m + 5n = 77.",
          en: "Substitute m = 1/x, n = 1/y: 2m − 3n = 15, 8m + 5n = 77.",
        },
        latex: "2m - 3n = 15,\\qquad 8m + 5n = 77",
      },
      {
        hint: {
          mr: "पायरी २: (I) × 4 ⇒ 8m − 12n = 60. वजाबाकी करून 17n = 17 ⇒ n = 1, आणि 2m − 3 = 15 ⇒ m = 9.",
          semi: "Step 2: Multiply (I) by 4 ⇒ 8m − 12n = 60. Subtract from (II): 17n = 17 ⇒ n = 1, m = 9.",
          en: "Subtracting 8m − 12n = 60 from 8m + 5n = 77 yields 17n = 17 ⇒ n = 1, m = 9.",
        },
        latex: "17n = 17 \\implies n = 1,\\; m = 9",
      },
      {
        hint: {
          mr: "पायरी ३ (पुन्हा रूपांतर): x = 1/m = 1/9 आणि y = 1/n = 1.",
          semi: "Step 3 (Back-substitute): x = 1/9 and y = 1.",
          en: "x = 1/9, y = 1.",
        },
        latex: "x = \\frac{1}{9},\\qquad y = 1",
      },
    ],
    answerLatex: "(x, y) = \\left(\\frac{1}{9},\\; 1\\right)",
  },
  {
    id: "ps14-q1-2",
    code: "1.4 • Q1(2)",
    category: "set14",
    marks: 4,
    presetMode: "swap-1x",
    prompt: {
      mr: "सरावसंच 1.4 (2): सोडवा: 10/(x+y) + 2/(x−y) = 4 ; 15/(x+y) − 5/(x−y) = -2.",
      semi: "Set 1.4 Q1(2): Solve 10/(x+y) + 2/(x−y) = 4 ; 15/(x+y) − 5/(x−y) = -2.",
      en: "Set 1.4 Q1(2): Solve the simultaneous system in (x+y) and (x−y).",
    },
    statementLatex:
      "\\frac{10}{x+y} + \\frac{2}{x-y} = 4,\\qquad \\frac{15}{x+y} - \\frac{5}{x-y} = -2",
    steps: [
      {
        hint: {
          mr: "पायरी १: 1/(x+y) = a व 1/(x−y) = b ठेवू ⇒ 10a + 2b = 4 (अर्थात 5a + b = 2) आणि 15a − 5b = -2.",
          semi: "Step 1: Let a = 1/(x+y), b = 1/(x−y) ⇒ 5a + b = 2 and 15a − 5b = -2.",
          en: "Substitute a = 1/(x+y), b = 1/(x−y): 5a + b = 2 and 15a − 5b = -2.",
        },
        latex: "5a + b = 2,\\qquad 15a - 5b = -2",
      },
      {
        hint: {
          mr: "पायरी २: (5a + b = 2) × 5 ⇒ 25a + 5b = 10. बेरीज करून 40a = 8 ⇒ a = 1/5, बरोबर b = 1.",
          semi: "Step 2: 25a + 5b = 10; add 15a − 5b = -2 ⇒ 40a = 8 ⇒ a = 1/5, b = 1.",
          en: "40a = 8 gives a = 1/5 and b = 1.",
        },
        latex: "a = \\frac{1}{5},\\; b = 1 \\implies x + y = 5,\\; x - y = 1",
      },
      {
        hint: {
          mr: "पायरी ३: x + y = 5 व x − y = 1 यांची बेरीज 2x = 6 ⇒ x = 3, y = 2!",
          semi: "Step 3: Solve linear pair x+y=5, x−y=1 ⇒ 2x = 6 ⇒ x = 3, y = 2!",
          en: "Adding x + y = 5 and x − y = 1 gives x = 3, y = 2.",
        },
        latex: "2x = 6 \\implies x = 3,\\qquad y = 2",
      },
    ],
    answerLatex: "(x, y) = (3, 2)",
  },
  {
    id: "ps14-q1-3",
    code: "1.4 • Q1(3)",
    category: "set14",
    marks: 4,
    presetMode: "swap-1x",
    prompt: {
      mr: "सरावसंच 1.4 (3): सोडवा (अदलाबदल युक्ती!): 27/(x−2) + 31/(y+3) = 85 ; 31/(x−2) + 27/(y+3) = 89.",
      semi: "Set 1.4 Q1(3) (Combo Trap!): 27/(x−2) + 31/(y+3) = 85 ; 31/(x−2) + 27/(y+3) = 89.",
      en: "Set 1.4 Q1(3): Substitute m = 1/(x−2), n = 1/(y+3) and use swapped-coefficient trick.",
    },
    statementLatex:
      "\\frac{27}{x-2} + \\frac{31}{y+3} = 85,\\qquad \\frac{31}{x-2} + \\frac{27}{y+3} = 89",
    steps: [
      {
        hint: {
          mr: "पायरी १: 1/(x−2) = m, 1/(y+3) = n मानू ⇒ 27m + 31n = 85 आणि 31m + 27n = 89.",
          semi: "Step 1: Let m = 1/(x−2), n = 1/(y+3) ⇒ Swapped coefficients 27m+31n=85 & 31m+27n=89!",
          en: "27m + 31n = 85 and 31m + 27n = 89.",
        },
        latex: "27m + 31n = 85,\\qquad 31m + 27n = 89",
      },
      {
        hint: {
          mr: "पायरी २ (बेरीज व वजाबाकी): 58(m+n) = 174 ⇒ m+n = 3; व 4(m−n) = 4 ⇒ m−n = 1 ⇒ m = 2, n = 1!",
          semi: "Step 2: Add ÷ 58 ⇒ m + n = 3; Subtract (II − I) ÷ 4 ⇒ m − n = 1 ⇒ m = 2, n = 1!",
          en: "m + n = 3 and m − n = 1 give m = 2, n = 1.",
        },
        latex: "m = 2,\\; n = 1 \\implies x - 2 = \\frac{1}{2},\\; y + 3 = 1",
      },
      {
        hint: {
          mr: "पायरी ३: x = 2 + 1/2 = 5/2 आणि y = 1 − 3 = -2!",
          semi: "Step 3: x = 5/2 (or 2.5) and y = -2!",
          en: "x = 5/2 and y = -2.",
        },
        latex: "x = \\frac{5}{2},\\qquad y = -2",
      },
    ],
    answerLatex: "(x, y) = \\left(\\frac{5}{2},\\; -2\\right)",
  },
  {
    id: "ps14-q1-4",
    code: "1.4 • Q1(4) ★",
    category: "set14",
    marks: 4,
    presetMode: "swap-1x",
    prompt: {
      mr: "सरावसंच 1.4 (4): सोडवा: 1/(3x+y) + 1/(3x−y) = 3/4 ; 1/[2(3x+y)] − 1/[2(3x−y)] = -1/8.",
      semi: "Set 1.4 Q1(4): Solve with 1/(3x+y) = a and 1/(3x−y) = b.",
      en: "Set 1.4 Q1(4): Solve the two-level reducible simultaneous system.",
    },
    statementLatex:
      "\\frac{1}{3x+y} + \\frac{1}{3x-y} = \\frac{3}{4},\\qquad \\frac{1}{2(3x+y)} - \\frac{1}{2(3x-y)} = -\\frac{1}{8}",
    steps: [
      {
        hint: {
          mr: "पायरी १: a = 1/(3x+y), b = 1/(3x−y) ⇒ a + b = 3/4 आणि (1/2)(a − b) = -1/8 म्हणजेच a − b = -1/4!",
          semi: "Step 1: Let a = 1/(3x+y), b = 1/(3x−y) ⇒ a + b = 3/4 and multiplying Eq. II by 2 gives a − b = -1/4!",
          en: "a + b = 3/4 and a − b = -1/4.",
        },
        latex: "a + b = \\frac{3}{4},\\qquad a - b = -\\frac{1}{4}",
      },
      {
        hint: {
          mr: "पायरी २: बेरीज 2a = 2/4 = 1/2 ⇒ a = 1/4, व b = 1/2 ⇒ 3x + y = 4 आणि 3x − y = 2.",
          semi: "Step 2: Add ⇒ 2a = 1/2 ⇒ a = 1/4, b = 1/2 ⇒ 3x + y = 4 & 3x − y = 2.",
          en: "a = 1/4 and b = 1/2 yield 3x + y = 4 and 3x − y = 2.",
        },
        latex: "3x + y = 4,\\qquad 3x - y = 2",
      },
      {
        hint: {
          mr: "पायरी ३: बेरीज 6x = 6 ⇒ x = 1 आणि 3(1) + y = 4 ⇒ y = 1!",
          semi: "Step 3: 6x = 6 ⇒ x = 1, y = 1!",
          en: "x = 1 and y = 1.",
        },
        latex: "6x = 6 \\implies x = 1,\\qquad y = 1",
      },
    ],
    answerLatex: "(x, y) = (1, 1)",
  },

  // ================= PRACTICE SET 1.5 (COMPLETE Q1–Q6★, Page 26) =================
  {
    id: "ps15-q1",
    code: "1.5 • Q1",
    category: "set15",
    marks: 3,
    presetMode: "rect-sides",
    prompt: {
      mr: "सरावसंच 1.5 (1): दोन संख्यांमधील फरक 3 असून मोठ्या संख्येची तिप्पट आणि लहान संख्येची दुप्पट यांची बेरीज 19 आहे, तर त्या संख्या काढा.",
      semi: "Set 1.5 Q1: Two numbers differ by 3; 3×(greater) + 2×(smaller) = 19. Find the numbers.",
      en: "Set 1.5 Q1: Two numbers differ by 3, and thrice the greater plus twice the smaller is 19.",
    },
    statementLatex: "x - y = 3,\\qquad 3x + 2y = 19",
    steps: [
      {
        hint: {
          mr: "मोठी संख्या x व लहान y मानू (x > y): x − y = 3 (I) आणि 3x + 2y = 19 (II).",
          semi: "Let greater = x, smaller = y: x − y = 3 and 3x + 2y = 19.",
          en: "x − y = 3 and 3x + 2y = 19.",
        },
        latex: "2x - 2y = 6,\\qquad 3x + 2y = 19",
      },
      {
        hint: {
          mr: "(I) × 2 करून (II) मध्ये मिळवू: 5x = 25 ⇒ x = 5, आणि 5 − y = 3 ⇒ y = 2!",
          semi: "Add ⇒ 5x = 25 ⇒ x = 5 and y = 2!",
          en: "5x = 25 gives x = 5 and y = 2.",
        },
        latex: "5x = 25 \\implies x = 5,\\qquad y = 2",
      },
    ],
    answerLatex: "\\text{Numbers: } 5\\text{ and } 2",
  },
  {
    id: "ps15-q2",
    code: "1.5 • Q2 Rect",
    category: "set15",
    marks: 4,
    presetMode: "rect-sides",
    prompt: {
      mr: "सरावसंच 1.5 (2) कृती: आयताच्या बाजू (2x+y+8), (4x−y) आणि (2y), (x+4) दिल्या आहेत; x, y, परिमिती व क्षेत्रफळ काढा (3D पहा!).",
      semi: "Set 1.5 Q2 Activity (3D View!): Rectangle sides 2x+y+8 vs 4x−y and 2y vs x+4; find x, y, Perimeter & Area.",
      en: "Set 1.5 Q2: Find x, y, perimeter, and area of the given labeled rectangle.",
    },
    statementLatex: "2x + y + 8 = 4x - y,\\qquad x + 4 = 2y",
    steps: [
      {
        hint: {
          mr: "समोरासमोरील बाजू समान: 4x − y = 2x + y + 8 ⇒ 2x − 2y = 8 ⇒ x − y = 4 (I). तसेच x − 2y = -4 (II).",
          semi: "Opposite sides equal ⇒ 2x − 2y = 8 ⇒ x − y = 4; and x − 2y = -4.",
          en: "x − y = 4 and x − 2y = -4.",
        },
        latex: "x - y = 4,\\qquad x - 2y = -4",
      },
      {
        hint: {
          mr: "(I) − (II) वजाबाकी: y = 8; म्हणून x = 4 + 8 = 12!",
          semi: "Subtract (I) − (II): y = 8, so x = 12!",
          en: "y = 8 and x = 12.",
        },
        latex: "x = 12,\\qquad y = 8",
      },
      {
        hint: {
          mr: "लांबी L = 4(12)−8 = 40, रुंदी B = 2(8) = 16 ⇒ परिमिती = 2(40+16) = 112 व क्षेत्रफळ = 40×16 = 640 चौ.एकक!",
          semi: "Length = 40, Breadth = 16 ⇒ Perimeter = 2(40+16) = 112, Area = 40 × 16 = 640!",
          en: "L = 40, B = 16 ⇒ Perimeter = 112 units, Area = 640 sq. units.",
        },
        latex:
          "L=40,\\; B=16 \\implies P = 112\\text{ units},\\; A = 640\\text{ sq. units}",
      },
    ],
    answerLatex: "x = 12,\\; y = 8;\\quad P = 112,\\; \\text{Area} = 640",
  },
  {
    id: "ps15-q3",
    code: "1.5 • Q3 Age",
    category: "set15",
    marks: 3,
    presetMode: "rect-sides",
    prompt: {
      mr: "सरावसंच 1.5 (3): वडिलांच्या वयात मुलाच्या वयाची दुप्पट मिळवल्यास 70, तर मुलाच्या वयात वडिलांची दुप्पट मिळवल्यास 95 बेरीज येते. दोघांची वये काढा.",
      semi: "Set 1.5 Q3: Father's age + 2(Son) = 70; 2(Father) + Son = 95. Find present ages.",
      en: "Set 1.5 Q3: Find the present ages of father (x) and son (y).",
    },
    statementLatex: "x + 2y = 70,\\qquad 2x + y = 95",
    steps: [
      {
        hint: {
          mr: "सहगुणक अदलाबदल! बेरीज: 3x + 3y = 165 ⇒ x + y = 55. वजाबाकी (II − I): x − y = 25.",
          semi: "Swapped coeffs! Add ÷ 3 ⇒ x + y = 55; Subtract (II − I) ⇒ x − y = 25.",
          en: "x + y = 55 and x − y = 25.",
        },
        latex: "x + y = 55,\\qquad x - y = 25",
      },
      {
        hint: {
          mr: "बेरीज 2x = 80 ⇒ वडील x = 40 वर्षे, मुलगा y = 15 वर्षे!",
          semi: "2x = 80 ⇒ Father = 40 yrs, Son = 15 yrs!",
          en: "Father's age = 40 years, Son's age = 15 years.",
        },
        latex: "x = 40\\text{ yrs},\\qquad y = 15\\text{ yrs}",
      },
    ],
    answerLatex: "\\text{Father } = 40\\text{ yrs},\\; \\text{Son } = 15\\text{ yrs}",
  },
  {
    id: "ps15-q4",
    code: "1.5 • Q4 Frac",
    category: "set15",
    marks: 3,
    presetMode: "swap-1x",
    prompt: {
      mr: "सरावसंच 1.5 (4): एका अपूर्णांकाचा छेद अंशाच्या दुपटीपेक्षा 4 ने मोठा आहे. अंश व छेद 6 ने कमी केल्यास छेद अंशाच्या 12 पट होतो. अपूर्णांक काढा.",
      semi: "Set 1.5 Q4: Denominator is 4 more than twice numerator. Reducing both by 6 makes denominator 12× numerator.",
      en: "Set 1.5 Q4: Find the fraction x/y satisfying the two conditions.",
    },
    statementLatex: "y = 2x + 4,\\qquad y - 6 = 12(x - 6)",
    steps: [
      {
        hint: {
          mr: "अंश x व छेद y मानू: 2x − y = -4 (I) आणि y − 6 = 12x − 72 ⇒ 12x − y = 66 (II).",
          semi: "Eq I: 2x − y = -4; Eq II: 12x − y = 66.",
          en: "2x − y = -4 and 12x − y = 66.",
        },
        latex: "2x - y = -4,\\qquad 12x - y = 66",
      },
      {
        hint: {
          mr: "(II) − (I) वजाबाकी: 10x = 70 ⇒ x = 7; म्हणून y = 2(7) + 4 = 18 ⇒ अपूर्णांक 7/18!",
          semi: "Subtract: 10x = 70 ⇒ x = 7, y = 18 ⇒ Fraction = 7/18!",
          en: "10x = 70 gives x = 7, y = 18.",
        },
        latex: "10x = 70 \\implies x = 7,\\; y = 18",
      },
    ],
    answerLatex: "\\text{Fraction } = \\frac{7}{18}",
  },
  {
    id: "ps15-q5",
    code: "1.5 • Q5 Truck",
    category: "set15",
    marks: 4,
    presetMode: "rect-sides",
    prompt: {
      mr: "सरावसंच 1.5 (5): 10 टनांच्या ट्रकमध्ये 150 A व 100 B पेट्या मावतात; तसेच 260 A व 40 B पेट्याही 10 टन पूर्ण करतात. प्रत्येक पेटीचे वजन किती?",
      semi: "Set 1.5 Q5 (Unit Alert: 1 ton = 1000 kg!): Find weights of box A and box B fitting a 10-ton truck.",
      en: "Set 1.5 Q5: Find weights of Box A and Box B using 10 tons = 10,000 kg.",
    },
    statementLatex:
      "150x + 100y = 10000,\\qquad 260x + 40y = 10000",
    steps: [
      {
        hint: {
          mr: "A पेटी = x किग्रॅ, B = y किग्रॅ (10 टन = 10,000 किग्रॅ): 50 ने भागून 3x + 2y = 200; आणि 20 ने भागून 13x + 2y = 500.",
          semi: "Convert 10 tons = 10,000 kg! Simplify: 3x + 2y = 200 and 13x + 2y = 500.",
          en: "Divide by 50 and 20: 3x + 2y = 200 and 13x + 2y = 500.",
        },
        latex: "3x + 2y = 200,\\qquad 13x + 2y = 500",
      },
      {
        hint: {
          mr: "वजाबाकी करून 10x = 300 ⇒ x = 30 किग्रॅ (A), आणि 90 + 2y = 200 ⇒ y = 55 किग्रॅ (B)!",
          semi: "Subtract: 10x = 300 ⇒ x = 30 kg (0.03 ton), y = 55 kg (0.055 ton)!",
          en: "10x = 300 gives A = 30 kg and B = 55 kg.",
        },
        latex: "10x = 300 \\implies x = 30\\text{ kg},\\qquad y = 55\\text{ kg}",
      },
    ],
    answerLatex: "\\text{Box A} = 30\\text{ kg},\\quad \\text{Box B} = 55\\text{ kg}",
  },
  {
    id: "ps15-q6",
    code: "1.5 • Q6 ★",
    category: "set15",
    marks: 4,
    presetMode: "road-meet",
    prompt: {
      mr: "सरावसंच 1.5 (6★ बोर्ड स्टार): विशालने 1900 किमी पैकी काही अंतर बसने (60 किमी/तास) व उरलेले विमानाने (700 किमी/तास) 5 तासांत कापले; तर बस प्रवास किती किमी?",
      semi: "Set 1.5 Q6★: Out of 1900 km in 5 hrs (Bus 60 km/hr, Plane 700 km/hr), find distance travelled by bus!",
      en: "Set 1.5 Q6★: Find the distance Vishal travelled by bus.",
    },
    statementLatex: "x + y = 1900,\\qquad \\frac{x}{60} + \\frac{y}{700} = 5",
    steps: [
      {
        hint: {
          mr: "बस अंतर x किमी, विमान y किमी: x + y = 1900 (I). वेळेवरून x/60 + y/700 = 5; 2100 ने गुणून 35x + 3y = 10500 (II).",
          semi: "Let Bus = x km, Plane = y km. Multiply time eq by LCM 2100 ⇒ 35x + 3y = 10500!",
          en: "x + y = 1900 and 35x + 3y = 10500.",
        },
        latex: "x + y = 1900,\\qquad 35x + 3y = 10500",
      },
      {
        hint: {
          mr: "(I) × 3 ⇒ 3x + 3y = 5700. वजाबाकी: 32x = 4800 ⇒ बस अंतर x = 150 किमी!",
          semi: "Multiply (I) by 3 ⇒ 3x + 3y = 5700. Subtract from (II): 32x = 4800 ⇒ x = 150 km!",
          en: "32x = 4800 gives Bus distance x = 150 km.",
        },
        latex: "32x = 4800 \\implies x = 150\\text{ km}",
      },
    ],
    answerLatex: "\\text{Bus distance} = 150\\text{ km}",
  },

  // ================= TEXTBOOK SOLVED EXAMPLES & ACTIVITIES (pp. 17–25) =================
  {
    id: "m4-ex-p17-p18",
    code: "pp.17–18 Ex 1–2",
    category: "examples",
    marks: 3,
    presetMode: "swap-1x",
    prompt: {
      mr: "पान १७–१८ उदा. (1)–(2): 4/x + 5/y = 7 ; 3/x + 4/y = 5 तसेच 4/(x−y) + 1/(x+y) = 3 ; 2/(x−y) − 3/(x+y) = 5.",
      semi: "Pages 17–18 Solved Ex 1 & 2: Two classic substitution templates (1/x=m & 1/(x−y)=a).",
      en: "Pages 17–18 Solved Examples 1 and 2 on reducible linear substitutions.",
    },
    statementLatex:
      "\\text{Ex.1: } \\frac{4}{x}+\\frac{5}{y}=7,\\; \\frac{3}{x}+\\frac{4}{y}=5 \\qquad \\text{Ex.2: } \\frac{4}{x-y}+\\frac{1}{x+y}=3,\\; \\frac{2}{x-y}-\\frac{3}{x+y}=5",
    steps: [
      {
        hint: {
          mr: "उदा. 1: 1/x=m, 1/y=n ⇒ 4m+5n=7 व 3m+4n=5 ⇒ m=3, n=-1 ⇒ (x, y) = (1/3, -1).",
          semi: "Ex 1: m = 3, n = -1 ⇒ x = 1/3, y = -1.",
          en: "Ex 1 yields (1/3, -1).",
        },
        latex: "\\text{Ex.1: } (m, n) = (3, -1) \\implies (x, y) = \\left(\\frac{1}{3}, -1\\right)",
      },
      {
        hint: {
          mr: "उदा. 2: a=1/(x−y)=1, b=1/(x+y)=-1 ⇒ x−y=1 व x+y=-1 ⇒ (x, y) = (0, -1)!",
          semi: "Ex 2: a = 1, b = -1 ⇒ x − y = 1, x + y = -1 ⇒ (x, y) = (0, -1)!",
          en: "Ex 2 gives x − y = 1, x + y = -1 ⇒ (0, -1).",
        },
        latex: "\\text{Ex.2: } x - y = 1,\\; x + y = -1 \\implies (x, y) = (0, -1)",
      },
    ],
    answerLatex: "\\text{Ex.1: } \\left(\\frac{1}{3}, -1\\right);\\qquad \\text{Ex.2: } (0, -1)",
  },
  {
    id: "m4-act-p19-p20",
    code: "pp.19–20 Act.",
    category: "examples",
    marks: 3,
    presetMode: "swap-1x",
    prompt: {
      mr: "पान १९ फ्लोचार्ट व पान २० सार्थक-साक्षी कृती: चौकटी पूर्ण करा.",
      semi: "Pages 19 & 20 Textbook Activities: 5/(x−1) + 1/(y−2) = 2 ; 6/(x−1) − 3/(y−2) = 1 & Sarthak–Sakshi Equations.",
      en: "Complete Page 19 transformation activity and Page 20 age-equation boxes.",
    },
    statementLatex:
      "\\frac{5}{x-1} + \\frac{1}{y-2} = 2,\\qquad \\frac{6}{x-1} - \\frac{3}{y-2} = 1",
    steps: [
      {
        hint: {
          mr: "पान १९ कृती: [5m + n = 2] व 6m − 3n = 1 ⇒ m = [1/3], n = [1/3] ⇒ 1/(x−1)=1/3, [1/(y−2)=1/3] ⇒ x = [4], y = [5]!",
          semi: "p.19 Boxes: [5m + n = 2]; m = [1/3], n = [1/3]; [1/(y−2) = 1/3] ⇒ (x, y) = (4, 5)!",
          en: "p.19 boxes give (x, y) = (4, 5).",
        },
        latex: "m = \\frac{1}{3},\\; n = \\frac{1}{3} \\implies (x, y) = (4, 5)",
      },
      {
        hint: {
          mr: "पान २० कृती (सार्थक x, साक्षी y): वर x = 2y − 8 (x − 2y = -8), उजवीकडे x + y = 25, डावीकडे y − 4 = (x − 4) − 3 (x − y = 3).",
          semi: "p.20 Age Boxes: Top [x = 2y − 8], Right [x + y = 25], Left [y − 4 = (x − 4) − 3].",
          en: "p.20 boxes: x = 2y − 8, x + y = 25, x − y = 3.",
        },
        latex: "x = 2y - 8,\\quad x + y = 25,\\quad x - y = 3",
      },
    ],
    answerLatex: "\\text{p.19: } (4, 5);\\qquad \\text{p.20: Ages Equations Complete}",
  },
  {
    id: "m4-ex-p21-p24",
    code: "pp.21–24 Ex 2,4",
    category: "examples",
    marks: 3,
    presetMode: "rect-sides",
    prompt: {
      mr: "पान २१ घड्याळ विक्री (11x+6y=4330; 22x+5y=7330) व पान २४ मुले-रक्कम वाटप उदाहरण.",
      semi: "Pages 21–25 Solved Ex 2 & 4: Watch discount prices & Equal student distribution (₹400).",
      en: "Review textbook solved word models from Pages 21–25 (Watches & Money Distribution).",
    },
    statementLatex:
      "11x + 6y = 4330,\\; 22x + 5y = 7330 \\qquad (x+10)(y-2) = xy,\\; (x-15)(y+6) = xy",
    steps: [
      {
        hint: {
          mr: "घड्याळे (Ex. 2): (I) × 2 ⇒ 22x + 12y = 8660; वजा करून -7y = -1330 ⇒ डिजिटल y = ₹190, काटेवाले x = ₹290!",
          semi: "Ex 2 Watches: 22x+12y=8660 minus 22x+5y=7330 ⇒ 7y = 1330 ⇒ Digital ₹190, Analogue ₹290!",
          en: "Analogue watch = ₹290, Digital watch = ₹190.",
        },
        latex: "x = \\text{Rs } 290,\\qquad y = \\text{Rs } 190",
      },
      {
        hint: {
          mr: "मुले वाटप (Ex. 4): -x + 5y = 10 व 2x − 5y = 30 ⇒ बेरीज x = 40 मुले, प्रत्येकाला y = ₹10, एकूण रक्कम xy = ₹400!",
          semi: "Ex 4 Money: -x+5y=10 & 2x−5y=30 ⇒ x = 40 students, ₹10 each, Total = ₹400!",
          en: "40 students received ₹10 each (Total ₹400).",
        },
        latex: "x = 40,\\; y = 10 \\implies \\text{Total} = xy = \\text{Rs } 400",
      },
    ],
    answerLatex: "\\text{Watches: } (290, 190);\\qquad \\text{Students: } 40,\\; \\text{Rs } 400",
  },
  {
    id: "m4-ex-p23-boat",
    code: "p.23 River Boat",
    category: "examples",
    marks: 4,
    presetMode: "river-boat",
    prompt: {
      mr: "पान २३ उदा. (3) (3D नदी मॉडेल पाहा!): एक नाव प्रवाहाविरुद्ध 16 किमी व प्रवाहाच्या दिशेने 24 किमी 6 तासांत जाते; तर 36 किमी विरुद्ध व 48 किमी दिशेने 13 तासांत जाते.",
      semi: "Page 23 Solved Ex 3 (3D Boat Sim!): 16 km up + 24 km down in 6 hrs; 36 km up + 48 km down in 13 hrs.",
      en: "Page 23 Solved Ex 3: Find still-water boat speed x and water current speed y.",
    },
    statementLatex:
      "\\frac{16}{x-y} + \\frac{24}{x+y} = 6,\\qquad \\frac{36}{x-y} + \\frac{48}{x+y} = 13",
    steps: [
      {
        hint: {
          mr: "1/(x−y) = m व 1/(x+y) = n ठेवू ⇒ 16m + 24n = 6 आणि 36m + 48n = 13.",
          semi: "Downstream = (x+y), Upstream = (x−y). Set m = 1/(x−y), n = 1/(x+y) ⇒ 16m+24n=6 & 36m+48n=13.",
          en: "16m + 24n = 6 and 36m + 48n = 13.",
        },
        latex: "16m + 24n = 6,\\qquad 36m + 48n = 13",
      },
      {
        hint: {
          mr: "(I)×2 ⇒ 32m + 48n = 12; वजाबाकी करून 4m = 1 ⇒ m = 1/4, आणि n = 1/12!",
          semi: "Double Eq. I ⇒ 32m + 48n = 12; subtract from II ⇒ 4m = 1 ⇒ m = 1/4, n = 1/12!",
          en: "4m = 1 gives m = 1/4 and n = 1/12.",
        },
        latex: "x - y = 4,\\qquad x + y = 12",
      },
      {
        hint: {
          mr: "बेरीज 2x = 16 ⇒ संथ पाण्यात वेग x = 8 किमी/तास, प्रवाहाचा वेग y = 4 किमी/तास!",
          semi: "Add: 2x = 16 ⇒ Still water speed x = 8 km/hr, Stream speed y = 4 km/hr!",
          en: "Boat speed = 8 km/hr; Stream current = 4 km/hr.",
        },
        latex: "x = 8\\text{ km/hr},\\qquad y = 4\\text{ km/hr}",
      },
    ],
    answerLatex: "\\text{Boat } = 8\\text{ km/hr},\\quad \\text{Current } = 4\\text{ km/hr}",
  },

  // ================= PROBLEM SET 1 (COMPLETE Q2–Q7★, Pages 27–29) =================
  {
    id: "ps1-q2-q4",
    code: "PS1 • Q2 & Q4",
    category: "ps1",
    marks: 3,
    presetMode: "swap-1x",
    prompt: {
      mr: "संकीर्ण १ (Q2 व Q4): 2x − 6y = 3 सारणी पूर्ण करा आणि Q4 मधील तीनही निश्चयक सोडवा.",
      semi: "PS 1 Q2 & Q4 (p. 27): Complete 2x − 6y = 3 table + all three determinants Q4(1)–(3).",
      en: "Problem Set 1 Q2 table boxes and Q4 determinants (1) to (3).",
    },
    statementLatex:
      "2x - 6y = 3;\\qquad \\begin{vmatrix}4&3\\\\2&7\\end{vmatrix},\\; \\begin{vmatrix}5&-2\\\\-3&1\\end{vmatrix},\\; \\begin{vmatrix}3&-1\\\\1&4\\end{vmatrix}",
    steps: [
      {
        hint: {
          mr: "Q2 (2x−6y=3): x=-5 असताना -10−6y=3 ⇒ y = [-13/6], (-5, -13/6). तर y=0 असताना x = [3/2], (3/2, 0).",
          semi: "Q2 Boxes: Col 1 (x=-5) ⇒ y = [-13/6], [(-5, -13/6)]; Col 2 (y=0) ⇒ x = [3/2], [(3/2, 0)].",
          en: "Q2 pairs: (-5, -13/6) and (3/2, 0).",
        },
        latex: "\\left(-5, -\\frac{13}{6}\\right),\\qquad \\left(\\frac{3}{2}, 0\\right)",
      },
      {
        hint: {
          mr: "Q4 निश्चयक: (1) 28 − 6 = 22; (2) 5 − 6 = -1; (3) 12 − (-1) = 13!",
          semi: "Q4 Determinants: (1) 28−6 = 22; (2) 5−6 = -1; (3) 12−(-1) = 13!",
          en: "Q4 values: (1) 22, (2) -1, (3) 13.",
        },
        latex: "(1)\\; 22,\\qquad (2)\\; -1,\\qquad (3)\\; 13",
      },
    ],
    answerLatex: "\\text{Q2: } \\left(-5,-\\frac{13}{6}\\right),\\left(\\frac{3}{2},0\\right);\\quad \\text{Q4: } 22,\\;-1,\\;13",
  },
  {
    id: "ps1-q3-graphs",
    code: "PS1 • Q3 (1–5)",
    category: "ps1",
    marks: 3,
    presetMode: "rect-sides",
    prompt: {
      mr: "संकीर्ण १ Q3 (1–5): खालील ५ ही एकसामयिक समीकरणे आलेख पद्धतीने सोडविल्यास छेदनबिंदू (उकल) तपासा.",
      semi: "PS 1 Q3 (1–5) Graphical Answers Verification (p. 27).",
      en: "Problem Set 1 Q3(1)–(5) graphical solutions verification.",
    },
    statementLatex:
      "(1)\\;2x+3y=12, x-y=1 \\quad (2)\\;x-3y=1, 3x-2y+4=0 \\quad (3)\\;5x-6y+30=0, 5x+4y-20=0",
    steps: [
      {
        hint: {
          mr: "(1) 2(3)+3(2)=12, 3−2=1 ⇒ (3, 2); (2) -2−3(-1)=1, -6+2+4=0 ⇒ (-2, -1); (3) 5(0)−6(5)+30=0 ⇒ (0, 5)!",
          semi: "(1) (3, 2); (2) (-2, -1); (3) (0, 5) right on the Y-axis!",
          en: "(1) (3, 2), (2) (-2, -1), (3) (0, 5).",
        },
        latex: "(1)\\;(3,2),\\quad (2)\\;(-2,-1),\\quad (3)\\;(0,5)",
      },
      {
        hint: {
          mr: "(4) 3x−y−2=0; 2x+y=8 ⇒ (2, 4) आणि (5) 3x+y=10; x−y=2 ⇒ (3, 1)!",
          semi: "(4) 3x−y=2 & 2x+y=8 ⇒ (2, 4); (5) 3x+y=10 & x−y=2 ⇒ (3, 1)!",
          en: "(4) (2, 4) and (5) (3, 1).",
        },
        latex: "(4)\\;(2,4),\\quad (5)\\;(3,1)",
      },
    ],
    answerLatex: "(3,2),\\; (-2,-1),\\; (0,5),\\; (2,4),\\; (3,1)",
  },
  {
    id: "ps1-q5-cramer",
    code: "PS1 • Q5 (1–5)",
    category: "ps1",
    marks: 4,
    presetMode: "rect-sides",
    prompt: {
      mr: "संकीर्ण १ Q5 (1–5) क्रेमर पद्धती (पान २८): (1) ते (5) मधील सर्व एकसामयिक समीकरणांची उकल पाहा.",
      semi: "PS 1 Q5 (1–5) Complete Cramer's Rule Set (p. 28) — includes tricky Q5(5) triple equality!",
      en: "Problem Set 1 Q5(1)–(5) using Cramer's method.",
    },
    statementLatex:
      "\\text{Q5(5): } \\frac{x+y-8}{2} = \\frac{x+2y-14}{3} = \\frac{3x-y}{4}",
    steps: [
      {
        hint: {
          mr: "Q5(1)–(4): (1) 6x−3y=-10; 3x+5y=8 ⇒ (-2/3, 2); (2) 4m−2n=-4; 4m+3n=16 ⇒ (1, 4); (3) (1/2, -1/2); (4) 7x+3y=15; -5x+12y=39 ⇒ (7/11, 116/33).",
          semi: "Q5(1): (-2/3, 2); Q5(2): (1, 4); Q5(3): (1/2, -1/2); Q5(4) (Rewrite -5x+12y=39): (7/11, 116/33).",
          en: "(1) (-2/3, 2); (2) (1, 4); (3) (1/2, -1/2); (4) (7/11, 116/33).",
        },
        latex:
          "(1)\\left(-\\frac{2}{3},2\\right),\\;(2)(1,4),\\;(3)\\left(\\frac{1}{2},-\\frac{1}{2}\\right),\\;(4)\\left(\\frac{7}{11},\\frac{116}{33}\\right)",
      },
      {
        hint: {
          mr: "Q5(5) त्रिवार समानता: (I)=(II) ⇒ x−y=-4 आणि (II)=(III) ⇒ -5x+11y=56 ⇒ D=6, Dx=12, Dy=36 ⇒ (2, 6)!",
          semi: "Q5(5): Pair 1–2 ⇒ x−y = -4; Pair 2–3 ⇒ -5x+11y = 56 ⇒ Cramer gives (2, 6)!",
          en: "Q5(5) simplifies to x − y = -4 and -5x + 11y = 56 ⇒ (2, 6).",
        },
        latex: "x-y=-4,\\; -5x+11y=56 \\implies (x, y) = (2, 6)",
      },
    ],
    answerLatex: "\\text{Q5(5): } (2, 6)",
  },
  {
    id: "ps1-q6-reducible",
    code: "PS1 • Q6 (1–5)",
    category: "ps1",
    marks: 4,
    presetMode: "swap-1x",
    prompt: {
      mr: "संकीर्ण १ Q6 (1–5) रूपांतरण (पान २८): १ ते ५ मधील सर्व अपूर्णांकीय समीकरणे सोडवा.",
      semi: "PS 1 Q6 (1–5) Complete Reducible Set (p. 28) — includes Q6(3) xy-multiply & Q6(4) split!",
      en: "Problem Set 1 Q6(1)–(5) reducible equations.",
    },
    statementLatex:
      "(3)\\;\\frac{148}{x}+\\frac{231}{y}=\\frac{527}{xy},\\; \\frac{231}{x}+\\frac{148}{y}=\\frac{610}{xy};\\qquad (5)\\;\\frac{1}{2(3x+4y)}+\\frac{1}{5(2x-3y)}=\\frac{1}{4}",
    steps: [
      {
        hint: {
          mr: "Q6(1) (6, -4); Q6(2) 7/(2x+1)+13/(y+2)=27 व 13/(2x+1)+7/(y+2)=33 ⇒ a=2, b=1 ⇒ (-1/4, -1)!",
          semi: "Q6(1): (6, -4); Q6(2) (a+b=3, a−b=1 ⇒ a=2, b=1): x = -1/4, y = -1!",
          en: "(1) (6, -4) and (2) (-1/4, -1).",
        },
        latex: "(1)\\;(6, -4),\\qquad (2)\\;\\left(-\\frac{1}{4}, -1\\right)",
      },
      {
        hint: {
          mr: "Q6(3): xy ने गुणून 231x + 148y = 527; 148x + 231y = 610 ⇒ x+y=3 व x−y=-1 ⇒ (1, 2)! तर Q6(4) मध्ये (7/y − 2/x = 5; 8/y + 7/x = 15) ⇒ (1, 1)!",
          semi: "Q6(3) (×xy ⇒ swapped): (1, 2); Q6(4) (split /xy ⇒ m=1, n=1): (1, 1)!",
          en: "(3) (1, 2) and (4) (1, 1).",
        },
        latex: "(3)\\;(1, 2),\\qquad (4)\\;(1, 1)",
      },
      {
        hint: {
          mr: "Q6(5): 3x+4y=10 आणि 2x−3y=1 (a=1/10, b=1) ⇒ 17x = 34 ⇒ x = 2, y = 1!",
          semi: "Q6(5): 10a+4b=5 & 10a−4b=-3 ⇒ a=1/10, b=1 ⇒ 3x+4y=10 & 2x−3y=1 ⇒ (2, 1)!",
          en: "(5) gives 3x + 4y = 10 and 2x − 3y = 1 ⇒ (2, 1).",
        },
        latex: "(5)\\;(x, y) = (2, 1)",
      },
    ],
    answerLatex: "(6,-4),\\; \\left(-\\frac{1}{4},-1\\right),\\; (1,2),\\; (1,1),\\; (2,1)",
  },
  {
    id: "ps1-q7-1to4",
    code: "PS1 • Q7(1–4)",
    category: "ps1",
    marks: 4,
    presetMode: "rect-sides",
    prompt: {
      mr: "संकीर्ण १ Q7(1–4) शाब्दिक उदाहरणे (पान २८–२९): (1) दोन अंकी संख्या कृती, (2) कांताबाई चहा-साखर, (3) अनुष्का १००-५० रु. नोटा, (4) मनीषा-सविता वये.",
      semi: "PS 1 Q7(1)–(4) Word Problems (pp. 28–29): 2-Digit Act, Kantabai Tea/Sugar, Anushka Notes, Ages.",
      en: "Problem Set 1 Q7(1) to Q7(4) word problems.",
    },
    statementLatex:
      "\\text{Q7(2): } 1.5x+5y=650,\\; 2x+7y=880;\\qquad \\text{Q7(3): } 100x+50y=2500,\\; 50x+100y=2000",
    steps: [
      {
        hint: {
          mr: "Q7(1) कृती: मूळ संख्या = [10]y + x, उलट = [10]x + y ⇒ [11]x + [11]y = 143 ⇒ x+y=[13], x=[y]+3 ⇒ x=8, y=5 ⇒ संख्या 58!",
          semi: "Q7(1) Boxes: [10]y+x, [10]x+y ⇒ [11]x+[11]y=143 ⇒ x+y=[13], x=[y]+3 ⇒ x=8, y=5 ⇒ Number 58!",
          en: "Q7(1) original two-digit number = 58.",
        },
        latex: "\\text{Q7(1): } x=8,\\; y=5 \\implies 10y + x = 58",
      },
      {
        hint: {
          mr: "Q7(2) कांताबाई: रिक्षा ₹50 वगळून 1.5x+5y=650 (3x+10y=1300) व 2x+7y=880 ⇒ चहा ₹300/kg, साखर ₹40/kg!",
          semi: "Q7(2) Exclude ₹50 rickshaw! 3x+10y=1300 & 2x+7y=880 ⇒ Tea = ₹300/kg, Sugar = ₹40/kg!",
          en: "Tea = ₹300/kg, Sugar = ₹40/kg.",
        },
        latex: "\\text{Q7(2): Tea}=\\text{Rs }300/\\text{kg},\\; \\text{Sugar}=\\text{Rs }40/\\text{kg}",
      },
      {
        hint: {
          mr: "Q7(3) नोटा: 2x+y=50, x+2y=40 ⇒ ₹100 च्या 20 नोटा व ₹50 च्या 10 नोटा! Q7(4) वये: मनीषा = 23, सविता = 8 वर्षे.",
          semi: "Q7(3) Notes: ₹100 × [20], ₹50 × [10]. Q7(4) Ages: Manisha = 23 yrs, Savita = 8 yrs.",
          en: "Q7(3): 20 notes of ₹100, 10 notes of ₹50; Q7(4): Manisha 23 yrs, Savita 8 yrs.",
        },
        latex: "\\text{Q7(3): }(20, 10),\\qquad \\text{Q7(4): }(23, 8)",
      },
    ],
    answerLatex: "58;\\quad (300, 40);\\quad (20, 10);\\quad (23, 8)",
  },
  {
    id: "ps1-q7-5-6",
    code: "PS1 • Q7(5–6)★",
    category: "ps1",
    marks: 4,
    presetMode: "road-meet",
    prompt: {
      mr: "संकीर्ण १ Q7(5★ व 6★ बोर्ड स्टार): कुशल-अकुशल रोजगार व हमीद-जोसेफ मोटारसायकल प्रवास (3D महामार्ग सिम्युलेशन पाहा!).",
      semi: "PS 1 Q7(5★ & 6★ Board Stars, p. 29): 5:3 Wage Ratio & Hamid–Joseph 30 km Highway Meet (Live in 3D!).",
      en: "Problem Set 1 starred challenges Q7(5★) and Q7(6★).",
    },
    statementLatex:
      "\\text{Q7(5): } \\frac{x}{y}=\\frac{5}{3},\\; x+y=720 \\qquad \\text{Q7(6): } \\frac{1}{3}(x+y)=30,\\; 3(x-y)=30",
    steps: [
      {
        hint: {
          mr: "Q7(5★): कुशल x, अकुशल y मानू ⇒ 3x − 5y = 0 व x + y = 720 ⇒ 8x = 3600 ⇒ कुशल रोजगार ₹450, अकुशल ₹270!",
          semi: "Q7(5★): 3x = 5y & x + y = 720 ⇒ 8x = 3600 ⇒ Skilled = ₹450, Unskilled = ₹270!",
          en: "Skilled wage = ₹450, Unskilled wage = ₹270.",
        },
        latex: "\\text{Q7(5): } x = \\text{Rs } 450,\\qquad y = \\text{Rs } 270",
      },
      {
        hint: {
          mr: "Q7(6★) हमीद (x) व जोसेफ (y): समोरासमोर 20 मिनिटे (= 1/3 तास) ⇒ x + y = 90; विरुद्ध दिशेने 3 तासांत गाठले ⇒ 3x − 3y = 30 ⇒ x − y = 10!",
          semi: "Q7(6★): Opposite toward meet (20 min = 1/3 hr) ⇒ x + y = 90! Same-direction chase (3 hrs) ⇒ x − y = 10!",
          en: "x + y = 90 and x − y = 10.",
        },
        latex: "x + y = 90,\\qquad x - y = 10",
      },
      {
        hint: {
          mr: "बेरीज 2x = 100 ⇒ हमीदचा वेग x = 50 किमी/तास, जोसेफचा वेग y = 40 किमी/तास!",
          semi: "Add ⇒ 2x = 100 ⇒ Hamid = 50 km/hr, Joseph = 40 km/hr!",
          en: "Hamid = 50 km/hr, Joseph = 40 km/hr.",
        },
        latex: "\\text{Q7(6): Hamid}=50\\text{ km/hr},\\qquad \\text{Joseph}=40\\text{ km/hr}",
      },
    ],
    answerLatex: "\\text{Q7(5): }(450, 270);\\qquad \\text{Q7(6): } 50\\text{ km/hr},\\; 40\\text{ km/hr}",
  },
];

export const ALG1_M4_QUIZ: TrigQuizQuestion[] = [
  {
    id: "alg1-m4-q1",
    question: {
      mr: "[संकीर्ण 1 Q1(5) पान २७] ax + by = c व mx + ny = d मध्ये जर an ≠ bm असेल, तर या एकसामयिक समीकरणांना:",
      semi: "[PS 1 Q1(5) p.27] For ax + by = c and mx + ny = d, if an ≠ bm then these simultaneous equations have:",
      en: "[Problem Set 1 Q1(5)] If an ≠ bm for ax + by = c and mx + ny = d, the system has:",
    },
    options: [
      { label: "Only one common solution (एकच उकल)", correct: true },
      { label: "No solution (उकल नाही)", correct: false },
      { label: "Infinite number of solutions (असंख्य उकली)", correct: false },
      { label: "Only two solutions (दोन उकली)", correct: false },
    ],
    explanation: {
      mr: "D = |a b; m n| = an − bm! जर an ≠ bm असेल, तर D ≠ 0 येतो — म्हणजेच एकच सामाईक उकल मिळते!",
      semi: "Determinant D = an − bm. Since an ≠ bm, D ≠ 0 ⇒ Unique intersecting solution!",
      en: "an ≠ bm implies D ≠ 0, guaranteeing a unique common solution.",
    },
    explanationLatex: "D = an - bm \\neq 0 \\implies \\text{Only one common solution}",
  },
  {
    id: "alg1-m4-q2",
    question: {
      mr: "[पान १६ कृती] 6/(x−1) + 3/(y−2) = 0 हे समीकरण दोन चलांतील रेषीय आहे का?",
      semi: "[Page 16 Activity] Is the equation 6/(x−1) + 3/(y−2) = 0 a linear equation in two variables?",
      en: "[Page 16 Activity] Classify 6/(x−1) + 3/(y−2) = 0:",
    },
    options: [
      { label: "Linear, degree 1", correct: false },
      { label: "Not linear (variables in denominator)", correct: true },
      { label: "Linear in 1 variable", correct: false },
      { label: "Quadratic degree 2", correct: false },
    ],
    explanation: {
      mr: "x व y छेदात असल्यामुळे ते रेषीय समीकरण नाही; पण m = 1/(x−1), n = 1/(y−2) मानून त्याचे रेषीय समीकरणात रूपांतर करता येते!",
      semi: "Variables in denominators give degree -1 ⇒ Not linear (though reducible via substitution)!",
      en: "It is Not linear as written because variables are in denominators.",
    },
    explanationLatex: "\\frac{1}{x-1} = m,\\; \\frac{1}{y-2} = n \\;(\\text{Substitution needed})",
  },
  {
    id: "alg1-m4-q3",
    question: {
      mr: "[सरावसंच 1.5 Q6★] ताशी 60 किमी वेगाच्या बसपेक्षा ताशी 700 किमी वेगाच्या विमानाचा 1900 किमी मधील बसचा प्रवास किती किमी?",
      semi: "[Set 1.5 Q6★] Out of 1900 km in 5 hrs (Bus 60 km/hr, Plane 700 km/hr), Vishal travelled by bus:",
      en: "[Set 1.5 Q6★] Distance travelled by bus in Vishal's 1900 km, 5-hour trip is:",
    },
    options: [
      { label: "150 km", correct: true },
      { label: "300 km", correct: false },
      { label: "250 km", correct: false },
      { label: "1750 km", correct: false },
    ],
    explanation: {
      mr: "बस अंतर 150 किमी (वेळ 150/60 = 2.5 तास) व विमान अंतर 1750 किमी (1750/700 = 2.5 तास) = एकूण 5 तास ✓!",
      semi: "Check: 150/60 + 1750/700 = 2.5 + 2.5 = 5 hours total!",
      en: "32x = 4800 gives Bus = 150 km.",
    },
    explanationLatex: "\\frac{150}{60} + \\frac{1750}{700} = 2.5 + 2.5 = 5\\text{ hrs}",
  },
  {
    id: "alg1-m4-q4",
    question: {
      mr: "[पान २३ उदाहरण ३] नावेचा संथ पाण्यातील वेग x किमी/तास व प्रवाहाचा वेग y किमी/तास असल्यास प्रवाहाच्या विरुद्ध दिशेने वेग किती?",
      semi: "[Page 23 Boat Ex.] If still-water speed = x and stream speed = y, upstream (against stream) speed is:",
      en: "[Page 23 Ex. 3] Upstream speed of a boat (x > y) is:",
    },
    options: [
      { label: "(x + y) km/hr", correct: false },
      { label: "(x − y) km/hr", correct: true },
      { label: "(y − x) km/hr", correct: false },
      { label: "xy km/hr", correct: false },
    ],
    explanation: {
      mr: "प्रवाहाच्या विरुद्ध दिशेने जाताना प्रवाह नाव मागे ढकलतो ⇒ वेग कमी होऊन (x − y) किमी/तास होतो!",
      semi: "Going upstream fights the current ⇒ net speed slows to (x − y) km/hr!",
      en: "Opposing water current subtracts from still-water speed: (x − y).",
    },
    explanationLatex: "\\text{Upstream speed} = (x - y)\\text{ km/hr}",
  },
  {
    id: "alg1-m4-q5",
    question: {
      mr: "[सरावसंच 1.5 Q5] 10 टनांच्या ट्रक क्षमतेचे समीकरण किलोग्रॅममध्ये लिहिताना RHS ला 10 ऐवजी किती घ्यावे?",
      semi: "[Set 1.5 Q5 Unit Alert] When writing box weights in kg for a 10-ton truck capacity, 10 tons equals:",
      en: "[Set 1.5 Q5] 10 tons expressed in kilograms equals:",
    },
    options: [
      { label: "100 kg", correct: false },
      { label: "1000 kg", correct: false },
      { label: "10,000 kg", correct: true },
      { label: "1,00,000 kg", correct: false },
    ],
    explanation: {
      mr: "1 टन = 1000 किलोग्रॅम असल्यामुळे 10 टन = 10,000 किग्रॅ (Box A = 30 kg, Box B = 55 kg)!",
      semi: "Since 1 ton = 1000 kg, 10 tons = 10 × 1000 = 10,000 kg!",
      en: "10 tons × 1000 kg/ton = 10,000 kg.",
    },
    explanationLatex: "10\\text{ tons} = 10 \\times 1000 = 10000\\text{ kg}",
  },
  {
    id: "alg1-m4-q6",
    question: {
      mr: "[सरावसंच 1.5 Q2 आयत] जर x = 12 व y = 8 मिळाले, तर या आयताची परिमिती (L = 40, B = 16) किती?",
      semi: "[Set 1.5 Q2 Rectangle] With Length = 40 and Breadth = 16, the rectangle's Perimeter is:",
      en: "[Set 1.5 Q2] Perimeter of the rectangle with Length 40 and Breadth 16 is:",
    },
    options: [
      { label: "56 units", correct: false },
      { label: "112 units", correct: true },
      { label: "640 units", correct: false },
      { label: "80 units", correct: false },
    ],
    explanation: {
      mr: "परिमिती = 2(लांबी + रुंदी) = 2(40 + 16) = 2(56) = 112 एकक (आणि क्षेत्रफळ = 640 चौ.एकक)!",
      semi: "Don't stop at L+B = 56! Perimeter = 2(L + B) = 2(40 + 16) = 112 units!",
      en: "Perimeter = 2(40 + 16) = 112 units.",
    },
    explanationLatex: "P = 2(40 + 16) = 112\\text{ units}",
  },
];
