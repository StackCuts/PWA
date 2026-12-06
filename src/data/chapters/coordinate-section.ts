import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type CoordM2Mode =
  | "section-ratio"
  | "midpoint"
  | "trisection"
  | "centroid";

export interface CoordM2Problem {
  id: string;
  code: string;
  category: "ps52" | "examples";
  marks: 2 | 3 | 4;
  presetMode: CoordM2Mode;
  presetRatio?: { m: number; n: number };
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const COORD_M2_CONCEPTS: (ConceptStep & {
  linkedMode?: CoordM2Mode;
})[] = [
  {
    id: "section-formula",
    linkedMode: "section-ratio",
    title: {
      mr: "१. रेषाखंडाच्या विभाजनाचे सूत्र (m : n, पान १०९)",
      semi: "1. Section Formula for m : n Division (p. 109 Fig. 5.13)",
      en: "1. Section Formula: Internal Division in Ratio m : n",
    },
    body: {
      mr: "तीन समांतर रेषांच्या आंतरछेदांच्या गुणधर्मावरून A(x₁, y₁) व B(x₂, y₂) यांना जोडणाऱ्या रेख AB चे m : n गुणोत्तरात विभाजन करणाऱ्या P चे निर्देशक ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)) असतात! लक्षात ठेवा: m ला B चे व n ला A चे निर्देशक गुणतात.",
      semi: "Note the cross-weight! P divides AB in m:n ⇒ multiply m by opposite end B(x₂,y₂) and n by A(x₁,y₁): P = ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n))!",
      en: "Derived via intercepts of three parallel lines (Fig. 5.13): cross-multiply ratio parts m and n with B(x₂, y₂) and A(x₁, y₁), divided by (m + n).",
    },
    formulas: [
      {
        latex: "P(x, y) = \\left(\\frac{mx_2 + nx_1}{m + n},\\;\\; \\frac{my_2 + ny_1}{m + n}\\right)",
      },
    ],
  },
  {
    id: "midpoint-formula",
    linkedMode: "midpoint",
    title: {
      mr: "२. मध्यबिंदूचे सूत्र (m = n, पान ११०)",
      semi: "2. Midpoint Formula & Diameter Centre (p. 110 Fig. 5.14)",
      en: "2. Midpoint Formula (Special Case m = n)",
    },
    body: {
      mr: "जर P हा रेख AB चा मध्यबिंदू असेल तर m = n = 1, म्हणून P = ((x₁+x₂)/2, (y₁+y₂)/2). वर्तुळाचा व्यास AB व केंद्र P असल्यास दोन टोकांपैकी कोणतेही एक टोक मध्यबिंदूच्या सूत्राने सहज निघते (उदा. सराव 5.2 Q4)!",
      semi: "When P bisects AB (m = n = 1), coordinates simply average: M = ((x₁+x₂)/2, (y₁+y₂)/2). For circle diameter AB with centre P, midpoint formula gives endpoint B cleanly!",
      en: "Setting m = n simplifies Section Formula to average coordinates: P = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
    },
    formulas: [
      {
        latex: "\\text{Midpoint } M = \\left(\\frac{x_1 + x_2}{2},\\;\\; \\frac{y_1 + y_2}{2}\\right)",
      },
    ],
  },
  {
    id: "centroid-formula",
    linkedMode: "centroid",
    title: {
      mr: "३. त्रिकोणाचा मध्यगासंपात बिंदू G (Centroid, पान १११–११२)",
      semi: "3. Centroid Formula G (2:1 Median Split, pp. 111–112)",
      en: "3. Centroid of a Triangle G(x, y) via 2:1 Division",
    },
    body: {
      mr: "△ABC च्या तिन्ही मध्यगा एकसंपाती असतात आणि संपातबिंदू G मध्यगेचे 2:1 गुणोत्तरात विभाजन करतो (AG : GD = 2 : 1)! विभाजन सूत्रावरून मध्यगासंपात बिंदू G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3) मिळतो.",
      semi: "Medians of △ABC concur at Centroid G splitting each median 2:1 (AG:GD = 2:1)! Applying section formula gives average of all 3 vertices: G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)!",
      en: "Because Centroid G divides median AD in 2:1 ratio, applying Section Formula with D = midpoint(BC) yields G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).",
    },
    formulas: [
      {
        latex: "AG : GD = 2 : 1 \\implies G = \\left(\\frac{x_1 + x_2 + x_3}{3},\\;\\; \\frac{y_1 + y_2 + y_3}{3}\\right)",
      },
    ],
  },
  {
    id: "trisection-and-equal-parts",
    linkedMode: "trisection",
    title: {
      mr: "४. त्रिभाजन (1:2 व 2:1) आणि 4 व 5 समान भाग (5.2 Q10–Q12)",
      semi: "4. Trisection (1:2 & 2:1), 4 Parts & 5 Equal Parts Tricks",
      en: "4. Points of Trisection & Multi-Part Segment Division",
    },
    body: {
      mr: "त्रिभाजक बिंदू P व Q रेख AB चे 3 समान भाग करतात: AP = PQ = QB ⇒ बिंदू P चे गुणोत्तर 1:2 व बिंदू Q चे 2:1 असते! 4 समान भागांसाठी (Q11) सलग मध्यबिंदू घ्या, तर 5 भागांसाठी (Q12) 1:4, 2:3, 3:2, 4:1 वापरा.",
      semi: "Trisection splits AB into 3 equal chunks ⇒ first point P divides 1:2, second Q divides 2:1 (or midpoint of PB!). For 4 parts (Q11), bisect repeatedly; for 5 parts (Q12), use ratios 1:4, 2:3, 3:2, 4:1!",
      en: "Trisection points P and Q divide AB in ratios 1:2 and 2:1 respectively. Four equal parts use successive midpoints; five equal parts use ratios 1:4 through 4:1.",
    },
    formulas: [
      {
        latex: "\\text{Trisection: } P\\;(1:2)\\;\\&\\; Q\\;(2:1),\\qquad \\text{4 parts: } \\text{midpoint chaining}",
      },
    ],
  },
];

export const COORD_M2_PROBLEMS: CoordM2Problem[] = [
  // ================= PRACTICE SET 5.2 (ALL Q1–Q12, Pages 115–116) =================
  {
    id: "ps52-q1",
    code: "5.2 • Q1",
    category: "ps52",
    marks: 2,
    presetMode: "section-ratio",
    presetRatio: { m: 2, n: 3 },
    prompt: {
      mr: "सरावसंच 5.2 (1): जर P बिंदू हा A(-1, 7) आणि B(4, -3) यांना जोडणाऱ्या रेषाखंडाचे 2 : 3 या गुणोत्तरात विभाजन करत असेल तर P बिंदूचे निर्देशक काढा.",
      semi: "Set 5.2 Q1: Point P divides seg joining A(-1, 7) and B(4, -3) in ratio 2 : 3 → Find P.",
      en: "Set 5.2 Q1: Find coordinates of point P dividing seg AB joining A(-1, 7) & B(4, -3) in ratio 2 : 3.",
    },
    statementLatex: "m:n = 2:3,\\quad A(-1, 7),\\; B(4, -3)",
    steps: [
      {
        hint: {
          mr: "पायरी १ (विभाजन सूत्र): x = (2×4 + 3×(-1)) / (2 + 3) = (8 − 3)/5 = 5/5 = 1.",
          semi: "Step 1 (x-coordinate): x = (2×4 + 3×(-1)) / (2 + 3) = (8 − 3)/5 = 1!",
          en: "Using section formula: x = (2×4 + 3×(-1)) / (2 + 3) = 5 / 5 = 1.",
        },
        latex: "x = \\frac{2(4) + 3(-1)}{2 + 3} = \\frac{8 - 3}{5} = 1",
      },
      {
        hint: {
          mr: "पायरी २ (y-निर्देशक): y = (2×(-3) + 3×7) / (2 + 3) = (-6 + 21)/5 = 15/5 = 3 ⇒ P(1, 3)!",
          semi: "Step 2 (y-coordinate): y = (2×(-3) + 3×7) / 5 = (-6 + 21)/5 = 3 ⇒ P(1, 3)!",
          en: "y = (2×(-3) + 3×7) / 5 = 15 / 5 = 3 ⇒ Coordinates of P are (1, 3).",
        },
        latex: "y = \\frac{2(-3) + 3(7)}{2 + 3} = \\frac{-6 + 21}{5} = 3 \\implies P(1, 3)",
      },
    ],
    answerLatex: "P(1, 3)",
  },
  {
    id: "ps52-q2",
    code: "5.2 • Q2(1–3)",
    category: "ps52",
    marks: 4,
    presetMode: "section-ratio",
    presetRatio: { m: 2, n: 1 },
    prompt: {
      mr: "सरावसंच 5.2 (2): रेख PQ चे a : b गुणोत्तरात विभाजन करणारा A काढा: (1) P(-3,7), Q(1,-4), 2:1  (2) P(-2,-5), Q(4,3), 3:4  (3) P(2,6), Q(-4,1), 1:2.",
      semi: "Set 5.2 Q2(1–3): Find point A dividing PQ in ratio a:b: (1) 2:1, (2) 3:4, (3) 1:2.",
      en: "Set 5.2 Q2(1–3): Find coordinates of point A dividing seg PQ in ratio a : b for (1), (2), and (3).",
    },
    statementLatex: "A = \\left(\\frac{ax_2 + bx_1}{a + b},\\;\\; \\frac{ay_2 + by_1}{a + b}\\right)",
    steps: [
      {
        hint: {
          mr: "(1) A = ((2×1 + 1×(-3))/3, (2×(-4) + 1×7)/3) = (-1/3, -1/3)!",
          semi: "(1) x = (2−3)/3 = -1/3, y = (-8+7)/3 = -1/3 ⇒ A(-1/3, -1/3)!",
          en: "(1) A = ((2−3)/3, (-8+7)/3) = (-1/3, -1/3).",
        },
        latex: "(1)\\; A = \\left(-\\frac{1}{3},\\; -\\frac{1}{3}\\right)",
      },
      {
        hint: {
          mr: "(2) A = ((3×4 + 4×(-2))/7, (3×3 + 4×(-5))/7) = ((12−8)/7, (9−20)/7) = (4/7, -11/7)!",
          semi: "(2) x = (12−8)/7 = 4/7, y = (9−20)/7 = -11/7 ⇒ A(4/7, -11/7)!",
          en: "(2) A = ((12−8)/7, (9−20)/7) = (4/7, -11/7).",
        },
        latex: "(2)\\; A = \\left(\\frac{4}{7},\\; -\\frac{11}{7}\\right)",
      },
      {
        hint: {
          mr: "(3) A = ((1×(-4) + 2×2)/3, (1×1 + 2×6)/3) = (0/3, 13/3) = (0, 13/3)!",
          semi: "(3) x = (-4+4)/3 = 0, y = (1+12)/3 = 13/3 ⇒ A(0, 13/3)!",
          en: "(3) A = (0, 13/3).",
        },
        latex: "(3)\\; A = \\left(0,\\; \\frac{13}{3}\\right)",
      },
    ],
    answerLatex: "(1)\\left(-\\frac{1}{3},-\\frac{1}{3}\\right),\\; (2)\\left(\\frac{4}{7},-\\frac{11}{7}\\right),\\; (3)\\left(0,\\frac{13}{3}\\right)",
  },
  {
    id: "ps52-q3",
    code: "5.2 • Q3",
    category: "ps52",
    marks: 3,
    presetMode: "section-ratio",
    presetRatio: { m: 2, n: 7 },
    prompt: {
      mr: "सरावसंच 5.2 (3): P-T-Q असून, बिंदू T(-1, 6) हा बिंदू P(-3, 10) आणि बिंदू Q(6, -8) यांना जोडणाऱ्या रेषाखंडाला कोणत्या गुणोत्तरात विभागतो?",
      semi: "Set 5.2 Q3: Find ratio in which T(-1, 6) divides segment joining P(-3, 10) and Q(6, -8).",
      en: "Set 5.2 Q3: Find the ratio in which T(-1, 6) divides seg PQ with P(-3, 10) & Q(6, -8).",
    },
    statementLatex: "-1 = \\frac{6m - 3n}{m + n}",
    steps: [
      {
        hint: {
          mr: "पायरी १: T हा रेख PQ चे m : n गुणोत्तरात विभाजन करतो मानू. x-निर्देशकावरून: -1 = (6m − 3n) / (m + n).",
          semi: "Step 1: Let ratio = m : n. Substitute x = -1: -1(m + n) = 6m − 3n ⇒ -m − n = 6m − 3n.",
          en: "Assume ratio m : n. Using x-coordinate: -m − n = 6m − 3n.",
        },
        latex: "-m - n = 6m - 3n",
      },
      {
        hint: {
          mr: "पायरी २: 3n − n = 6m + m ⇒ 2n = 7m ⇒ m / n = 2 / 7 ⇒ विभाजन गुणोत्तर 2 : 7!",
          semi: "Step 2: 2n = 7m ⇒ m / n = 2 / 7! Ratio = 2 : 7 (y check: (-16+70)/9 = 6 ✓).",
          en: "Rearranging gives 2n = 7m ⇒ m : n = 2 : 7.",
        },
        latex: "2n = 7m \\implies \\frac{m}{n} = \\frac{2}{7} \\implies 2 : 7",
      },
    ],
    answerLatex: "\\text{Ratio } m : n = 2 : 7",
  },
  {
    id: "ps52-q4",
    code: "5.2 • Q4",
    category: "ps52",
    marks: 3,
    presetMode: "midpoint",
    prompt: {
      mr: "सरावसंच 5.2 (4): रेख AB हा वर्तुळाचा व्यास असून बिंदू P हे केंद्र आहे. A(2, -3) आणि P(-2, 0) असल्यास B बिंदूचे निर्देशक काढा.",
      semi: "Set 5.2 Q4: Circle diameter AB has centre P(-2, 0) & endpoint A(2, -3) → Find endpoint B.",
      en: "Set 5.2 Q4: Point P(-2, 0) is the centre of a circle with diameter AB and A(2, -3). Find B.",
    },
    statementLatex: "\\text{Centre } P\\text{ is midpoint of } AB \\implies (-2, 0) = \\left(\\frac{2+x}{2},\\; \\frac{-3+y}{2}\\right)",
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्तुळाचा केंद्र P हा व्यास AB चा मध्यबिंदू असतो! B(x, y) मानू. मध्यबिंदू सूत्राने -2 = (2 + x)/2 ⇒ -4 = 2 + x ⇒ x = -6.",
          semi: "Step 1: Centre P bisects diameter AB! Set B(x, y): (2 + x)/2 = -2 ⇒ 2 + x = -4 ⇒ x = -6!",
          en: "P is midpoint of diameter AB: (2 + x)/2 = -2 ⇒ x = -6.",
        },
        latex: "\\frac{2 + x}{2} = -2 \\implies x = -6",
      },
      {
        hint: {
          mr: "पायरी २ (y-निर्देशक): (-3 + y)/2 = 0 ⇒ -3 + y = 0 ⇒ y = 3! म्हणून बिंदू B(-6, 3).",
          semi: "Step 2: (-3 + y)/2 = 0 ⇒ y = 3 ⇒ B = (-6, 3)!",
          en: "(-3 + y)/2 = 0 ⇒ y = 3 ⇒ Coordinates of B are (-6, 3).",
        },
        latex: "\\frac{-3 + y}{2} = 0 \\implies y = 3 \\implies B(-6, 3)",
      },
    ],
    answerLatex: "B(-6, 3)",
  },
  {
    id: "ps52-q5",
    code: "5.2 • Q5",
    category: "ps52",
    marks: 3,
    presetMode: "section-ratio",
    presetRatio: { m: 2, n: 5 },
    prompt: {
      mr: "सरावसंच 5.2 (5): बिंदू A(8, 9) आणि B(1, 2) यांना जोडणाऱ्या रेख AB चे P(k, 7) हा बिंदू कोणत्या गुणोत्तरात विभाजन करतो व k ची किंमत काढा.",
      semi: "Set 5.2 Q5: Find ratio in which P(k, 7) divides A(8, 9) & B(1, 2), and find value of k.",
      en: "Set 5.2 Q5: Find ratio in which P(k, 7) divides seg AB joining A(8, 9) & B(1, 2); also find k.",
    },
    statementLatex: "7 = \\frac{2m + 9n}{m + n},\\qquad k = \\frac{1m + 8n}{m + n}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (गुणोत्तर शोधणे): ज्ञात y = 7 वापरून: 7 = (2m + 9n)/(m + n) ⇒ 7m + 7n = 2m + 9n ⇒ 5m = 2n ⇒ गुणोत्तर 2 : 5!",
          semi: "Step 1 (Find ratio from y = 7): 7m + 7n = 2m + 9n ⇒ 5m = 2n ⇒ Ratio = 2 : 5!",
          en: "Using known y = 7: 7(m + n) = 2m + 9n ⇒ 5m = 2n ⇒ ratio m : n = 2 : 5.",
        },
        latex: "7m + 7n = 2m + 9n \\implies 5m = 2n \\implies m : n = 2 : 5",
      },
      {
        hint: {
          mr: "पायरी २ (k काढणे): m = 2, n = 5 ठेवून k = (2×1 + 5×8) / (2 + 5) = (2 + 40)/7 = 42/7 = 6!",
          semi: "Step 2 (Find k): Put m = 2, n = 5: k = (2(1) + 5(8)) / (2 + 5) = 42 / 7 = 6!",
          en: "Substitute m=2, n=5: k = (2×1 + 5×8) / 7 = 42 / 7 = 6.",
        },
        latex: "k = \\frac{2(1) + 5(8)}{2 + 5} = \\frac{42}{7} = 6",
      },
    ],
    answerLatex: "\\text{Ratio } 2 : 5,\\qquad k = 6",
  },
  {
    id: "ps52-q6",
    code: "5.2 • Q6",
    category: "ps52",
    marks: 2,
    presetMode: "midpoint",
    prompt: {
      mr: "सरावसंच 5.2 (6): (22, 20) आणि (0, 16) यांना जोडणाऱ्या रेषाखंडाच्या मध्यबिंदूचे निर्देशक काढा.",
      semi: "Set 5.2 Q6: Find the midpoint of segment joining points (22, 20) and (0, 16).",
      en: "Set 5.2 Q6: Find coordinates of midpoint of segment joining (22, 20) and (0, 16).",
    },
    statementLatex: "M = \\left(\\frac{22 + 0}{2},\\;\\; \\frac{20 + 16}{2}\\right)",
    steps: [
      {
        hint: {
          mr: "पायरी १: मध्यबिंदू सूत्राने x = (22 + 0) / 2 = 22 / 2 = 11.",
          semi: "Step 1: x = (22 + 0)/2 = 11.",
          en: "x-coordinate = (22 + 0) / 2 = 11.",
        },
        latex: "x = \\frac{22 + 0}{2} = 11",
      },
      {
        hint: {
          mr: "पायरी २: y = (20 + 16) / 2 = 36 / 2 = 18 ⇒ मध्यबिंदू (11, 18)!",
          semi: "Step 2: y = (20 + 16)/2 = 18 ⇒ Midpoint is (11, 18)!",
          en: "y-coordinate = (20 + 16) / 2 = 18 ⇒ Midpoint (11, 18).",
        },
        latex: "y = \\frac{20 + 16}{2} = 18 \\implies (11, 18)",
      },
    ],
    answerLatex: "\\text{Midpoint is } (11, 18)",
  },
  {
    id: "ps52-q7",
    code: "5.2 • Q7(1–3)",
    category: "ps52",
    marks: 3,
    presetMode: "centroid",
    prompt: {
      mr: "सरावसंच 5.2 (7): मध्यगासंपातबिंदू G काढा: (1) (-7,6),(2,-2),(8,5)  (2) (3,-5),(4,3),(11,-4)  (3) (4,7),(8,4),(7,11).",
      semi: "Set 5.2 Q7(1–3): Find centroids of triangles for all 3 vertex triples.",
      en: "Set 5.2 Q7(1–3): Find centroid coordinates for vertex triples (1), (2), and (3).",
    },
    statementLatex: "G = \\left(\\frac{x_1 + x_2 + x_3}{3},\\;\\; \\frac{y_1 + y_2 + y_3}{3}\\right)",
    steps: [
      {
        hint: {
          mr: "(1) G = ((-7+2+8)/3, (6−2+5)/3) = (3/3, 9/3) = (1, 3)!",
          semi: "(1) G = (3/3, 9/3) = (1, 3)!",
          en: "(1) G = ((-7+2+8)/3, (6-2+5)/3) = (1, 3).",
        },
        latex: "(1)\\; G = \\left(\\frac{3}{3}, \\frac{9}{3}\\right) = (1, 3)",
      },
      {
        hint: {
          mr: "(2) G = ((3+4+11)/3, (-5+3−4)/3) = (18/3, -6/3) = (6, -2)!",
          semi: "(2) G = (18/3, -6/3) = (6, -2)!",
          en: "(2) G = ((3+4+11)/3, (-5+3-4)/3) = (6, -2).",
        },
        latex: "(2)\\; G = \\left(\\frac{18}{3}, \\frac{-6}{3}\\right) = (6, -2)",
      },
      {
        hint: {
          mr: "(3) G = ((4+8+7)/3, (7+4+11)/3) = (19/3, 22/3)!",
          semi: "(3) G = (19/3, 22/3)!",
          en: "(3) G = (19/3, 22/3).",
        },
        latex: "(3)\\; G = \\left(\\frac{19}{3},\\; \\frac{22}{3}\\right)",
      },
    ],
    answerLatex: "(1)(1, 3),\\quad (2)(6, -2),\\quad (3)\\left(\\frac{19}{3}, \\frac{22}{3}\\right)",
  },
  {
    id: "ps52-q8",
    code: "5.2 • Q8",
    category: "ps52",
    marks: 3,
    presetMode: "centroid",
    prompt: {
      mr: "सरावसंच 5.2 (8): △ABC चा G(-4, -7) हा मध्यगासंपात असून A(-14, -19), B(3, 5) दिले आहेत, तर C बिंदूचे निर्देशक काढा.",
      semi: "Set 5.2 Q8: In △ABC, centroid G(-4, -7), A(-14, -19), B(3, 5) → Find vertex C.",
      en: "Set 5.2 Q8: G(-4, -7) is centroid of △ABC with A(-14, -19) and B(3, 5). Find C.",
    },
    statementLatex: "-4 = \\frac{-14 + 3 + x}{3},\\qquad -7 = \\frac{-19 + 5 + y}{3}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (x-निर्देशक): -4 = (-14 + 3 + x)/3 ⇒ -12 = -11 + x ⇒ x = -1!",
          semi: "Step 1: (-14 + 3 + x)/3 = -4 ⇒ -11 + x = -12 ⇒ x = -1!",
          en: "(-14 + 3 + x)/3 = -4 ⇒ x − 11 = -12 ⇒ x = -1.",
        },
        latex: "-12 = -11 + x \\implies x = -1",
      },
      {
        hint: {
          mr: "पायरी २ (y-निर्देशक): -7 = (-19 + 5 + y)/3 ⇒ -21 = -14 + y ⇒ y = -7 ⇒ C(-1, -7)!",
          semi: "Step 2: (-19 + 5 + y)/3 = -7 ⇒ -14 + y = -21 ⇒ y = -7 ⇒ C(-1, -7)!",
          en: "(-19 + 5 + y)/3 = -7 ⇒ y − 14 = -21 ⇒ y = -7 ⇒ C(-1, -7).",
        },
        latex: "-21 = -14 + y \\implies y = -7 \\implies C(-1, -7)",
      },
    ],
    answerLatex: "C(-1, -7)",
  },
  {
    id: "ps52-q9",
    code: "5.2 • Q9",
    category: "ps52",
    marks: 3,
    presetMode: "centroid",
    prompt: {
      mr: "सरावसंच 5.2 (9): मध्यगासंपात G(1, 5) असलेल्या त्रिकोणाचे A(h, -6), B(2, 3) आणि C(-6, k) हे शिरोबिंदू आहेत, तर h आणि k काढा.",
      semi: "Set 5.2 Q9: Centroid is G(1, 5) with vertices A(h, -6), B(2, 3) & C(-6, k) → Find h & k.",
      en: "Set 5.2 Q9: Find h and k if A(h, -6), B(2, 3), C(-6, k) have centroid G(1, 5).",
    },
    statementLatex: "1 = \\frac{h + 2 - 6}{3},\\qquad 5 = \\frac{-6 + 3 + k}{3}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (h शोधणे): 1 = (h + 2 − 6)/3 ⇒ 3 = h − 4 ⇒ h = 7!",
          semi: "Step 1: (h − 4)/3 = 1 ⇒ h − 4 = 3 ⇒ h = 7!",
          en: "(h + 2 − 6)/3 = 1 ⇒ h − 4 = 3 ⇒ h = 7.",
        },
        latex: "h - 4 = 3 \\implies h = 7",
      },
      {
        hint: {
          mr: "पायरी २ (k शोधणे): 5 = (-6 + 3 + k)/3 ⇒ 15 = k − 3 ⇒ k = 18!",
          semi: "Step 2: (-3 + k)/3 = 5 ⇒ k − 3 = 15 ⇒ k = 18!",
          en: "(-6 + 3 + k)/3 = 5 ⇒ k − 3 = 15 ⇒ k = 18.",
        },
        latex: "-3 + k = 15 \\implies k = 18",
      },
    ],
    answerLatex: "h = 7,\\qquad k = 18",
  },
  {
    id: "ps52-q10",
    code: "5.2 • Q10",
    category: "ps52",
    marks: 3,
    presetMode: "trisection",
    prompt: {
      mr: "सरावसंच 5.2 (10): बिंदू A(2, 7) आणि B(-4, -8) यांना जोडणाऱ्या रेख AB चे त्रिभाजन करणाऱ्या बिंदूंचे निर्देशक काढा.",
      semi: "Set 5.2 Q10: Find points of trisection of seg AB joining A(2, 7) and B(-4, -8).",
      en: "Set 5.2 Q10: Find coordinates of trisection points of line segment joining A(2, 7) & B(-4, -8).",
    },
    statementLatex: "P\\text{ splits } AB\\text{ in } 1:2,\\qquad Q\\text{ splits } AB\\text{ in } 2:1",
    steps: [
      {
        hint: {
          mr: "पायरी १ (P बिंदू — 1:2 गुणोत्तर): x = (1×(-4) + 2×2)/3 = 0/3 = 0; y = (1×(-8) + 2×7)/3 = 6/3 = 2 ⇒ P(0, 2)!",
          semi: "Step 1 (Point P at 1:2): x = (-4 + 4)/3 = 0, y = (-8 + 14)/3 = 2 ⇒ P(0, 2)!",
          en: "P (ratio 1:2): x = (-4+4)/3 = 0, y = (-8+14)/3 = 2 ⇒ P(0, 2).",
        },
        latex: "P(1:2) = \\left(\\frac{-4+4}{3}, \\frac{-8+14}{3}\\right) = (0, 2)",
      },
      {
        hint: {
          mr: "पायरी २ (Q बिंदू — 2:1 किंवा PB मध्यबिंदू): x = (0 + (-4))/2 = -2; y = (2 + (-8))/2 = -3 ⇒ Q(-2, -3)!",
          semi: "Step 2 (Point Q as midpoint of PB): x = (0 − 4)/2 = -2, y = (2 − 8)/2 = -3 ⇒ Q(-2, -3)!",
          en: "Q (midpoint of PB / 2:1): (-2, -3). Equal steps (-2, -5) verified!",
        },
        latex: "Q(2:1) = (-2, -3)",
      },
    ],
    answerLatex: "\\text{Trisection points: } (0, 2)\\;\\&\\; (-2, -3)",
  },
  {
    id: "ps52-q11",
    code: "5.2 • Q11",
    category: "ps52",
    marks: 4,
    presetMode: "trisection",
    prompt: {
      mr: "सरावसंच 5.2 (11): A(-14, -10), B(6, -2) असलेल्या रेख AB चे चार एकरूप रेषाखंडांत विभाजन करणाऱ्या बिंदूंचे निर्देशक काढा.",
      semi: "Set 5.2 Q11: Find coordinates of points dividing seg AB joining A(-14, -10) & B(6, -2) into 4 equal parts.",
      en: "Set 5.2 Q11: Find points dividing A(-14, -10) and B(6, -2) into four congruent parts.",
    },
    statementLatex: "A\\text{-}P\\text{-}Q\\text{-}R\\text{-}B,\\quad Q = \\text{mid}(AB),\\; P = \\text{mid}(AQ),\\; R = \\text{mid}(QB)",
    steps: [
      {
        hint: {
          mr: "पायरी १ (मधला बिंदू Q): Q हा AB चा मध्यबिंदू ⇒ Q = ((-14+6)/2, (-10-2)/2) = (-4, -6).",
          semi: "Step 1 (Middle point Q): Q = ((-14+6)/2, (-10-2)/2) = (-4, -6)!",
          en: "Find centre midpoint Q of AB: ((-14+6)/2, (-10-2)/2) = (-4, -6).",
        },
        latex: "Q = \\left(\\frac{-14+6}{2}, \\frac{-10-2}{2}\\right) = (-4, -6)",
      },
      {
        hint: {
          mr: "पायरी २ (P व R): P = AQ चा मध्यबिंदू = ((-14-4)/2, (-10-6)/2) = (-9, -8); R = QB चा मध्यबिंदू = ((-4+6)/2, (-6-2)/2) = (1, -4)!",
          semi: "Step 2: P = mid(AQ) = (-9, -8); R = mid(QB) = (1, -4)!",
          en: "P = mid(AQ) = (-9, -8) and R = mid(QB) = (1, -4).",
        },
        latex: "P(-9, -8),\\quad Q(-4, -6),\\quad R(1, -4)",
      },
    ],
    answerLatex: "(-9, -8),\\quad (-4, -6),\\quad (1, -4)",
  },
  {
    id: "ps52-q12",
    code: "5.2 • Q12",
    category: "ps52",
    marks: 4,
    presetMode: "trisection",
    prompt: {
      mr: "सरावसंच 5.2 (12): A(20, 10), B(0, 20) असलेल्या रेख AB चे पाच एकरूप रेषाखंडांत विभाजन करणाऱ्या बिंदूंचे निर्देशक काढा.",
      semi: "Set 5.2 Q12: Find points dividing A(20, 10) & B(0, 20) into five congruent parts.",
      en: "Set 5.2 Q12: Find coordinates of points dividing seg AB (A(20,10), B(0,20)) into 5 congruent parts.",
    },
    statementLatex: "P(1:4),\\quad Q(2:3),\\quad R(3:2),\\quad S(4:1)",
    steps: [
      {
        hint: {
          mr: "पायरी १ (P — 1:4): x = (1×0 + 4×20)/5 = 16, y = (1×20 + 4×10)/5 = 60/5 = 12 ⇒ P(16, 12). तसेच P हा AQ मध्यबिंदू वापरूनही पुढे काढता येते!",
          semi: "Step 1: P (1:4) = ((0+80)/5, (20+40)/5) = (16, 12)! Notice each 1/5 step changes (-4, +2)!",
          en: "Section formula 1:4 gives P = (16, 12). Each equal part shifts by (-4, +2).",
        },
        latex: "P(1:4) = (16, 12),\\qquad Q(2:3) = (12, 14)",
      },
      {
        hint: {
          mr: "पायरी २ (Q, R, S): समान फरकाने किंवा विभाजन सूत्राने: Q(2:3) = (12, 14), R(3:2) = (8, 16), S(4:1) = (4, 18)!",
          semi: "Step 2: Applying section/midpoint yields Q(12, 14), R(8, 16), S(4, 18)!",
          en: "Q = (12, 14), R = (8, 16), and S = (4, 18).",
        },
        latex: "R(3:2) = (8, 16),\\qquad S(4:1) = (4, 18)",
      },
    ],
    answerLatex: "(16, 12),\\; (12, 14),\\; (8, 16),\\; (4, 18)",
  },

  // ================= SOLVED EXAMPLES (Pages 110–114) =================
  {
    id: "ex-52-1",
    code: "p.110 Ex.1–2",
    category: "examples",
    marks: 3,
    presetMode: "section-ratio",
    presetRatio: { m: 2, n: 3 },
    prompt: {
      mr: "सोडवलेली उदा. (पान 110–111): Ex.1: A(3,5), B(7,9) व Q(2:3); Ex.2: A(-4,2), B(6,2) चा मध्यबिंदू P.",
      semi: "Solved Ex. (pp. 110–111): Ex.1: A(3,5), B(7,9) split 2:3; Ex.2: Midpoint of (-4,2) & (6,2).",
      en: "Solved Examples (pp. 110–111): Section formula 2:3 & Midpoint formula.",
    },
    statementLatex: "Q = \\left(\\frac{2x_2+3x_1}{5}, \\frac{2y_2+3y_1}{5}\\right),\\quad P = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)",
    steps: [
      {
        hint: {
          mr: "उदा. 1 (पान 110): x = (2×7 + 3×3)/5 = 23/5; y = (2×9 + 3×5)/5 = 33/5 ⇒ Q(23/5, 33/5).",
          semi: "Ex. 1: x = (14+9)/5 = 23/5, y = (18+15)/5 = 33/5 ⇒ Q(23/5, 33/5)!",
          en: "Ex. 1: Q = ((14+9)/5, (18+15)/5) = (23/5, 33/5).",
        },
        latex: "Q = \\left(\\frac{23}{5},\\; \\frac{33}{5}\\right)",
      },
      {
        hint: {
          mr: "उदा. 2 (पान 111): P = ((-4+6)/2, (2+2)/2) = (2/2, 4/2) = (1, 2)!",
          semi: "Ex. 2: Midpoint P = (2/2, 4/2) = (1, 2)!",
          en: "Ex. 2: Midpoint P = ((-4+6)/2, (2+2)/2) = (1, 2).",
        },
        latex: "P = (1, 2)",
      },
    ],
    answerLatex: "\\text{Ex.1: }\\left(\\frac{23}{5},\\frac{33}{5}\\right);\\qquad \\text{Ex.2: }(1, 2)",
  },
  {
    id: "ex-52-2",
    code: "p.113 Ex.1–2",
    category: "examples",
    marks: 3,
    presetMode: "section-ratio",
    presetRatio: { m: 7, n: 2 },
    prompt: {
      mr: "सोडवलेली उदा. 1–2 (पान 113): Ex.1: A(-7,4), B(-6,-5), T(7:2); Ex.2: P(-4,6) हा A(-6,10) व B(r,s) चे 2:1 विभाजन करतो तर B काढा.",
      semi: "Solved Ex. 1–2 (p. 113): Ex.1: T splits (-7,4),(-6,-5) in 7:2; Ex.2: Find endpoint B(r,s) for P(-4,6).",
      en: "Solved Ex. 1–2 (p. 113): Direct section division & reverse endpoint discovery.",
    },
    statementLatex: "T = \\left(\\frac{7x_2+2x_1}{9}, \\frac{7y_2+2y_1}{9}\\right),\\qquad (-4,6) = \\left(\\frac{2r-6}{3}, \\frac{2s+10}{3}\\right)",
    steps: [
      {
        hint: {
          mr: "उदा. 1 (पान 113): x = (7(-6)+2(-7))/9 = -56/9; y = (7(-5)+2(4))/9 = -27/9 = -3 ⇒ T(-56/9, -3).",
          semi: "Ex. 1: T = ((-42-14)/9, (-35+8)/9) = (-56/9, -3)!",
          en: "Ex. 1: T = (-56/9, -3).",
        },
        latex: "T = \\left(-\\frac{56}{9},\\; -3\\right)",
      },
      {
        hint: {
          mr: "उदा. 2 (पान 113): 2r − 6 = -12 ⇒ r = -3; आणि 2s + 10 = 18 ⇒ s = 4 ⇒ B(-3, 4)!",
          semi: "Ex. 2: 2r − 6 = -12 ⇒ r = -3; 2s + 10 = 18 ⇒ s = 4 ⇒ B(-3, 4)!",
          en: "Ex. 2: r = -3, s = 4 ⇒ B(-3, 4).",
        },
        latex: "r = -3,\\; s = 4 \\implies B(-3, 4)",
      },
    ],
    answerLatex: "\\text{Ex.1: }\\left(-\\frac{56}{9}, -3\\right);\\qquad \\text{Ex.2: }B(-3, 4)",
  },
  {
    id: "ex-52-3",
    code: "p.114 Ex.3–4",
    category: "examples",
    marks: 3,
    presetMode: "trisection",
    prompt: {
      mr: "सोडवलेली उदा. 3–4 (पान 113–114): Ex.3: P(11,15) हा A(15,5), B(9,20) ला कोणत्या गुणोत्तरात विभागतो; Ex.4: A(2,-2), B(-7,4) चे त्रिभाजक बिंदू.",
      semi: "Solved Ex. 3–4 (pp. 113–114): Ratio of P(11,15) on AB, and trisection of A(2,-2), B(-7,4).",
      en: "Solved Ex. 3–4 (pp. 113–114): Ratio calculation & Trisection example.",
    },
    statementLatex: "11 = \\frac{9m + 15n}{m + n},\\qquad A(2, -2),\\; B(-7, 4)",
    steps: [
      {
        hint: {
          mr: "उदा. 3: 11m + 11n = 9m + 15n ⇒ 2m = 4n ⇒ m : n = 2 : 1 (y-निर्देशकातूनही 2:1 येते)!",
          semi: "Ex. 3: 2m = 4n ⇒ Ratio = 2 : 1!",
          en: "Ex. 3: 11m + 11n = 9m + 15n ⇒ 2m = 4n ⇒ ratio 2 : 1.",
        },
        latex: "2m = 4n \\implies m : n = 2 : 1",
      },
      {
        hint: {
          mr: "उदा. 4 (त्रिभाजन): P(1:2) = ((-7+4)/3, (4-4)/3) = (-1, 0); Q(2:1) = ((-14+2)/3, (8-2)/3) = (-4, 2)!",
          semi: "Ex. 4 (Trisection): P(1:2) = (-1, 0) & Q(2:1) = (-4, 2)!",
          en: "Ex. 4: Trisection points are (-1, 0) and (-4, 2).",
        },
        latex: "P(-1, 0),\\qquad Q(-4, 2)",
      },
    ],
    answerLatex: "\\text{Ex.3: } 2:1;\\qquad \\text{Ex.4: } (-1, 0)\\;\\&\\; (-4, 2)",
  },
];

export const COORD_M2_QUIZ: TrigQuizQuestion[] = [
  {
    id: "coo2-q1",
    question: {
      mr: "[सरावसंच 5.2 Q6 आधारित] (22, 20) आणि (0, 16) यांना जोडणाऱ्या रेषाखंडाच्या मध्यबिंदूचे निर्देशक कोणते?",
      semi: "[Set 5.2 Q6 Check] Find the midpoint of segment joining (22, 20) and (0, 16):",
      en: "[Set 5.2 Q6 Check] Midpoint of seg joining (22, 20) and (0, 16) is:",
    },
    options: [
      { label: "(11, 18)", correct: true },
      { label: "(22, 36)", correct: false },
      { label: "(11, 2)", correct: false },
      { label: "(10, 18)", correct: false },
    ],
    explanation: {
      mr: "((22+0)/2, (20+16)/2) = (11, 18)!",
      semi: "Average coordinates: ((22+0)/2, (20+16)/2) = (11, 18)!",
      en: "((22+0)/2, (20+16)/2) = (11, 18).",
    },
    explanationLatex: "M = \\left(\\frac{22+0}{2}, \\frac{20+16}{2}\\right) = (11, 18)",
  },
  {
    id: "coo2-q2",
    question: {
      mr: "[पान 111–112 प्रमेय आधारित] त्रिकोणाचा मध्यगासंपात बिंदू (Centroid G) प्रत्येक मध्यगेचे कोणत्या गुणोत्तरात विभाजन करतो?",
      semi: "[Text p. 111–112 Proof Check] Centroid G divides each median of △ABC (from vertex to base) in ratio:",
      en: "[Text p. 111–112 Concept] Centroid G divides each median from vertex toward opposite side in ratio:",
    },
    options: [
      { label: "1 : 1", correct: false },
      { label: "2 : 1", correct: true },
      { label: "3 : 1", correct: false },
      { label: "1 : 2", correct: false },
    ],
    explanation: {
      mr: "मध्यगासंपात बिंदू G हा नेहमी मध्यगेचे 2 : 1 (AG : GD = 2 : 1) गुणोत्तरात विभाजन करतो!",
      semi: "AG : GD = 2 : 1 (the longer 2-part segment is toward the vertex)!",
      en: "Centroid splits every median in ratio 2 : 1 from the vertex to the midpoint.",
    },
    explanationLatex: "AG : GD = 2 : 1",
  },
  {
    id: "coo2-q3",
    question: {
      mr: "[सरावसंच 5.2 Q1 आधारित] A(-1, 7) आणि B(4, -3) चे 2 : 3 गुणोत्तरात विभाजन करणाऱ्या P चे निर्देशक कोणते?",
      semi: "[Set 5.2 Q1 Check] Coordinates of P dividing A(-1, 7) and B(4, -3) in ratio 2 : 3:",
      en: "[Set 5.2 Q1 Check] Point P dividing seg AB (A(-1,7), B(4,-3)) in ratio 2 : 3 is:",
    },
    options: [
      { label: "(1, 3)", correct: true },
      { label: "(2, 1)", correct: false },
      { label: "(3, 1)", correct: false },
      { label: "(1.5, 2)", correct: false },
    ],
    explanation: {
      mr: "x = (2×4 + 3×(-1))/5 = 5/5 = 1; y = (2×(-3) + 3×7)/5 = 15/5 = 3 ⇒ (1, 3)!",
      semi: "x = (8−3)/5 = 1, y = (-6+21)/5 = 3 ⇒ (1, 3)!",
      en: "x = (8−3)/5 = 1 and y = (-6+21)/5 = 3 ⇒ P(1, 3).",
    },
    explanationLatex: "P = \\left(\\frac{8-3}{5}, \\frac{-6+21}{5}\\right) = (1, 3)",
  },
  {
    id: "coo2-q4",
    question: {
      mr: "[सरावसंच 5.2 Q4 आधारित] AB वर्तुळाचा व्यास व P(-2, 0) केंद्र आहे. जर A(2, -3) असेल तर B बिंदूचे निर्देशक कोणते?",
      semi: "[Set 5.2 Q4 Check] Centre P(-2, 0) bisects diameter AB with A(2, -3) → B = ?",
      en: "[Set 5.2 Q4 Check] Diameter AB has centre P(-2, 0) & endpoint A(2, -3). Point B is:",
    },
    options: [
      { label: "(0, -1.5)", correct: false },
      { label: "(-6, 3)", correct: true },
      { label: "(-4, 3)", correct: false },
      { label: "(6, -3)", correct: false },
    ],
    explanation: {
      mr: "(2 + x)/2 = -2 ⇒ x = -6 आणि (-3 + y)/2 = 0 ⇒ y = 3 ⇒ (-6, 3)!",
      semi: "2 + x = -4 ⇒ x = -6; -3 + y = 0 ⇒ y = 3 ⇒ B(-6, 3)!",
      en: "Using midpoint P(-2,0): x = 2(-2)−2 = -6, y = 2(0)−(-3) = 3 ⇒ (-6, 3).",
    },
    explanationLatex: "x = 2(-2) - 2 = -6,\\quad y = 2(0) + 3 = 3",
  },
  {
    id: "coo2-q5",
    question: {
      mr: "[सरावसंच 5.2 Q7(2) आधारित] (3, -5), (4, 3), (11, -4) शिरोबिंदू असलेल्या त्रिकोणाचा मध्यगासंपात बिंदू कोणता?",
      semi: "[Set 5.2 Q7(2) Check] Find the centroid G of vertices (3, -5), (4, 3), (11, -4):",
      en: "[Set 5.2 Q7(2) Check] Centroid of triangle with vertices (3, -5), (4, 3) & (11, -4) is:",
    },
    options: [
      { label: "(9, -3)", correct: false },
      { label: "(6, -2)", correct: true },
      { label: "(6, 2)", correct: false },
      { label: "(4, -2)", correct: false },
    ],
    explanation: {
      mr: "x = (3+4+11)/3 = 18/3 = 6; y = (-5+3-4)/3 = -6/3 = -2 ⇒ (6, -2)!",
      semi: "G = (18/3, -6/3) = (6, -2)!",
      en: "Average of 3 vertices: ((3+4+11)/3, (-5+3-4)/3) = (6, -2).",
    },
    explanationLatex: "G = \\left(\\frac{18}{3}, \\frac{-6}{3}\\right) = (6, -2)",
  },
  {
    id: "coo2-q6",
    question: {
      mr: "[सरावसंच 5.2 Q10 आधारित] रेख AB चे तीन समान भाग करणाऱ्या (त्रिभाजन) दोन बिंदूंपैकी A जवळील पहिला बिंदू रेषाखंडाचे कोणत्या गुणोत्तरात विभाजन करतो?",
      semi: "[Set 5.2 Q10 Check] First point of trisection P (closer to A) divides seg AB in which ratio?",
      en: "[Set 5.2 Q10 Check] First trisection point P closer to A divides seg AB in ratio:",
    },
    options: [
      { label: "1 : 3", correct: false },
      { label: "1 : 2", correct: true },
      { label: "2 : 1", correct: false },
      { label: "3 : 1", correct: false },
    ],
    explanation: {
      mr: "AP = PQ = QB ⇒ PB = 2·AP असल्याने AP : PB = 1 : 2 (आणि दुसरा बिंदू Q हा 2 : 1 गुणोत्तरात विभागतो)!",
      semi: "Since AP = PQ = QB, P leaves 1 part on left & 2 parts on right ⇒ 1 : 2!",
      en: "With three equal parts AP=PQ=QB, P divides AB in 1 : 2 (and Q in 2 : 1).",
    },
    explanationLatex: "\\frac{AP}{PB} = \\frac{1}{1+1} = \\frac{1}{2}\\;(1 : 2)",
  },
];
