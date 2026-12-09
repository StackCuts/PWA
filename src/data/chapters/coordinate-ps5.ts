import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type CoordM4Mode =
  | "axis-cut"
  | "circle-centre"
  | "five-parts"
  | "parallelogram-three";

export interface CoordM4Problem {
  id: string;
  code: string;
  category: "ps5a" | "ps5b";
  marks: 2 | 3 | 4;
  presetMode: CoordM4Mode;
  presetVariant?: 1 | 2 | 3;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const COORD_M4_CONCEPTS: (ConceptStep & {
  linkedMode?: CoordM4Mode;
})[] = [
  {
    id: "ps5-axis-cuts",
    linkedMode: "axis-cut",
    title: {
      mr: "१. अक्षावरील बिंदू व विभाजन शॉर्टकट (Q4, Q5)",
      semi: "1. Axis-Cut Shortcut: x = 0 on Y-axis, y = 0 on X-axis (Q4, Q5)",
      en: "1. Axis Intersection & Equidistant Point Tricks (Q4, Q5)",
    },
    body: {
      mr: "जर बिंदू Y-अक्षावर असेल तर x = 0 (म्हणून P(0, y)), आणि X-अक्षावर असेल तर y = 0 (म्हणून P(x, 0))! संकीर्ण Q4 मध्ये x = 0 ठेवून Y-अक्ष गुणोत्तर व Q5 मध्ये PA² = PB² वापरून समदूर बिंदू लगेच मिळतो.",
      semi: "Every Y-axis point has x = 0 ⇒ (0, y); every X-axis point has y = 0 ⇒ (x, 0)! Plug x = 0 directly into section formula (Q4) or PA² = PB² (Q5) to solve in 3 lines!",
      en: "Use (0, y) on Y-axis and (x, 0) on X-axis. Setting x = 0 in the section formula directly gives the ratio cut by the Y-axis.",
    },
    formulas: [
      {
        latex: "\\text{Y-axis: } (0, y),\\qquad \\text{X-axis: } (x, 0)",
      },
    ],
  },
  {
    id: "ps5-circumcentre",
    linkedMode: "circle-centre",
    title: {
      mr: "२. त्रिकोणाचे परिकेंद्र व वर्तुळ केंद्र शोधणे (Q7, Q16, Q20)",
      semi: "2. Circumcentre / Circle Centre via OA = OB = OC (Q7, Q16, Q20)",
      en: "2. Circumcentre Formula Strategy: Equidistant Vertex Equations",
    },
    body: {
      mr: "परिकेंद्र किंवा वर्तुळ केंद्र O(x, y) हा तीनही बिंदूंपासून समान अंतरावर असतो (OA = OB = OC)! OA² = OB² आणि OB² = OC² ही दोन रेषीय समीकरणे सोडवून केंद्र व नंतर त्रिज्या R = OA काढा.",
      semi: "Circumcentre O(x, y) is equidistant from A, B, C ⇒ OA² = OB² and OB² = OC²! Squaring removes square roots and turns it into simple linear simultaneous equations in x & y.",
      en: "Equating squared distances OA² = OB² and OB² = OC² eliminates x² + y² terms cleanly to yield simultaneous linear equations for centre O(x, y).",
    },
    formulas: [
      {
        latex: "OA^2 = OB^2 \\;\\&\\; OB^2 = OC^2 \\implies \\text{Radius } R = OA",
      },
    ],
  },
  {
    id: "ps5-midpoint-quads",
    linkedMode: "parallelogram-three",
    title: {
      mr: "३. समांतरभुज चौकोनाचा चौथा शिरोबिंदू — ३ जोड्या! (Q21★)",
      semi: "3. Three Possible Fourth Vertices D of a Parallelogram (Q21★)",
      en: "3. Quad Classification & 3 Possible Parallelograms (Q21★)",
    },
    body: {
      mr: "तीन अ-एकरेषीय बिंदू A, B, C दिल्यास कोणत्याही दोन बिंदूंना कर्ण मानता येते ⇒ समांतरभुज चौकोनाच्या चौथ्या शिरोबिंदू D च्या नेहमी तीन शक्य जोड्या मिळतात: (A+B−C), (A+C−B), आणि (B+C−A)!",
      semi: "Since diagonals of a parallelogram bisect each other, each side BC, AC, or AB can serve as a diagonal ⇒ 3 distinct positions for D: A+B−C, A+C−B, and B+C−A!",
      en: "Any one of AB, BC, or AC can act as a diagonal whose midpoint equals the other diagonal's midpoint, giving three distinct solutions for D.",
    },
    formulas: [
      {
        latex: "\\text{Mid}(AC) = \\text{Mid}(BD) \\implies D = A + C - B\\;\\text{(3 cases)}",
      },
    ],
  },
  {
    id: "ps5-star-tricks",
    linkedMode: "five-parts",
    title: {
      mr: "४. ★ आव्हानात्मक प्रश्न युक्त्या (Q14★ मध्यबिंदू G & Q19★ ५ भाग)",
      semi: "4. ★ Star Tricks: Midpoint-Triangle Centroid (Q14★) & Reverse Step (Q19★)",
      en: "4. ★ Challenging Board Insights: Q14★ Centroid & Q19★ Equal Parts",
    },
    body: {
      mr: "महत्त्वाचा गुणधर्म (Q14★): कोणत्याही △ABC च्या बाजूंच्या मध्यबिंदूंपासून तयार होणाऱ्या △DEF चा मध्यगासंपात बिंदू G हा मूळ △ABC चाच G असतो! आणि Q19★ मध्ये R = mid(QS) काढून समान फरकाने A, P, B चटकन निघतात.",
      semi: "Super-shortcut Q14★: Centroid of midpoint triangle △DEF is IDENTICAL to centroid of original △ABC ⇒ just average D, E, F! In Q19★, R = mid(QS) reveals constant step (−4, +2).",
      en: "Key theorem (Q14★): Centroid of △DEF formed by side midpoints coincides with centroid of △ABC. In Q19★, R = mid(QS) determines the uniform step along AB.",
    },
    formulas: [
      {
        latex: "G_{\\triangle ABC} = G_{\\triangle DEF} = \\left(\\frac{x_D+x_E+x_F}{3},\\; \\frac{y_D+y_E+y_F}{3}\\right)",
      },
    ],
  },
];

export const COORD_M4_PROBLEMS: CoordM4Problem[] = [
  // ================= SET A: PROBLEM SET 5 (Q2–Q12, Pages 122–123) =================
  {
    id: "ps5-q2",
    code: "PS5 • Q2(1–3)",
    category: "ps5a",
    marks: 3,
    presetMode: "axis-cut",
    prompt: {
      mr: "संकीर्ण 5 (Q2): बिंदू एकरेषीय आहेत का? (1) A(0,2), B(1,-0.5), C(2,-3)  (2) P(1,2), Q(2, 8/5), R(3, 6/5)  (3) L(1,2), M(5,3), N(8,6).",
      semi: "PS 5 Q2(1–3): Determine collinearity using slopes for (1), (2), and (3).",
      en: "PS 5 Q2(1–3): Determine whether each triple of points (1), (2), and (3) is collinear.",
    },
    statementLatex: "\\text{Check if } m_{AB} = m_{BC}",
    steps: [
      {
        hint: {
          mr: "(1) m(AB) = (-0.5 − 2)/1 = -2.5; m(BC) = (-3 + 0.5)/1 = -2.5 ⇒ एकरेषीय! (2) m(PQ) = (8/5 − 2)/1 = -2/5; m(QR) = (6/5 − 8/5)/1 = -2/5 ⇒ एकरेषीय!",
          semi: "(1) m(AB)=m(BC)=-5/2 ⇒ Collinear! (2) m(PQ)=m(QR)=-2/5 ⇒ Collinear!",
          en: "(1) Slopes both = -5/2 (Collinear); (2) Slopes both = -2/5 (Collinear).",
        },
        latex: "(1)\\; m = -\\frac{5}{2}\\;(\\text{Collinear}),\\qquad (2)\\; m = -\\frac{2}{5}\\;(\\text{Collinear})",
      },
      {
        hint: {
          mr: "(3) m(LM) = (3−2)/(5−1) = 1/4; पण m(MN) = (6−3)/(8−5) = 3/3 = 1 ⇒ 1/4 ≠ 1 ⇒ L, M, N एकरेषीय नाहीत!",
          semi: "(3) m(LM) = 1/4 whereas m(MN) = 1 (1/4 ≠ 1) ⇒ NOT collinear!",
          en: "(3) m(LM) = 1/4 ≠ m(MN) = 1 ⇒ L, M, N are NOT collinear.",
        },
        latex: "(3)\\; m_{LM} = \\frac{1}{4} \\neq m_{MN} = 1 \\implies \\text{Not collinear}",
      },
    ],
    answerLatex: "(1),(2)\\;\\text{Collinear};\\qquad (3)\\;\\text{Not collinear}",
  },
  {
    id: "ps5-q3",
    code: "PS5 • Q3",
    category: "ps5a",
    marks: 2,
    presetMode: "five-parts",
    prompt: {
      mr: "संकीर्ण 5 (Q3): P(0, 6) आणि Q(12, 20) यांना जोडणाऱ्या रेषाखंडाच्या मध्यबिंदूचे निर्देशक काढा.",
      semi: "PS 5 Q3: Find midpoint coordinates of segment joining P(0, 6) and Q(12, 20).",
      en: "PS 5 Q3: Find the coordinates of midpoint of line segment joining P(0, 6) & Q(12, 20).",
    },
    statementLatex: "M = \\left(\\frac{0 + 12}{2},\\; \\frac{6 + 20}{2}\\right)",
    steps: [
      {
        hint: {
          mr: "पायरी १: x = (0 + 12) / 2 = 6.",
          semi: "Step 1: x = (0 + 12)/2 = 6.",
          en: "x-coordinate = (0 + 12)/2 = 6.",
        },
        latex: "x = \\frac{12}{2} = 6",
      },
      {
        hint: {
          mr: "पायरी २: y = (6 + 20) / 2 = 26 / 2 = 13 ⇒ मध्यबिंदू (6, 13)!",
          semi: "Step 2: y = (6 + 20)/2 = 13 ⇒ Midpoint (6, 13)!",
          en: "y-coordinate = 26/2 = 13 ⇒ Midpoint is (6, 13).",
        },
        latex: "y = \\frac{26}{2} = 13 \\implies (6, 13)",
      },
    ],
    answerLatex: "(6, 13)",
  },
  {
    id: "ps5-q4",
    code: "PS5 • Q4",
    category: "ps5a",
    marks: 3,
    presetMode: "axis-cut",
    prompt: {
      mr: "संकीर्ण 5 (Q4): A(3, 8) आणि B(-9, 3) यांना जोडणाऱ्या रेषाखंडाला Y-अक्ष कोणत्या गुणोत्तरात विभाजित करतो?",
      semi: "PS 5 Q4: In what ratio does Y-axis divide segment joining A(3, 8) & B(-9, 3)?",
      en: "PS 5 Q4: Find ratio in which the Y-axis divides line segment joining A(3, 8) and B(-9, 3).",
    },
    statementLatex: "P(0, y)\\in Y\\text{-axis},\\qquad x = 0 = \\frac{-9m + 3n}{m + n}",
    steps: [
      {
        hint: {
          mr: "पायरी १: Y-अक्षावरील छेदनबिंदू P(0, y) मानू. विभाजन सूत्रात x = 0 ठेवून: (-9m + 3n) / (m + n) = 0.",
          semi: "Step 1: Let intersection on Y-axis be P(0, y) with ratio m:n ⇒ -9m + 3n = 0.",
          en: "Point on Y-axis has x = 0 ⇒ (-9m + 3n)/(m + n) = 0 ⇒ -9m + 3n = 0.",
        },
        latex: "-9m + 3n = 0 \\implies 9m = 3n",
      },
      {
        hint: {
          mr: "पायरी २: m / n = 3 / 9 = 1 / 3 ⇒ गुणोत्तर 1 : 3! (टीप: पाठ्यपुस्तक उत्तरसूची पृ. १६६ वर क्रम उलटा धरून 3 : 1 दिले आहे, पण A(3, 8) पासून B(-9, 3) पर्यंत अचूक गुणोत्तर 1 : 3 च येते; y-निर्देशक = 27/4).",
          semi: "Step 2: m / n = 3 / 9 = 1 / 3 ⇒ Ratio 1 : 3! (Note: Textbook key p. 166 prints 3 : 1 from B to A, while A → B is accurately 1 : 3.)",
          en: "m : n = 3 : 9 = 1 : 3 (Note: Textbook Answer Key p. 166 prints 3 : 1 taking ratio from B to A, while from A to B it is 1 : 3).",
        },
        latex: "\\frac{m}{n} = \\frac{3}{9} = \\frac{1}{3} \\implies 1 : 3",
      },
    ],
    answerLatex: "\\text{Ratio (A to B) } = 1 : 3\\;\\text{(Key p. 166 prints }3:1\\text{)}",
  },
  {
    id: "ps5-q5",
    code: "PS5 • Q5",
    category: "ps5a",
    marks: 3,
    presetMode: "axis-cut",
    prompt: {
      mr: "संकीर्ण 5 (Q5): X-अक्षावरील असा बिंदू शोधा की जो P(2, -5) आणि Q(-2, 9) पासून समदूर असेल.",
      semi: "PS 5 Q5: Find point on X-axis equidistant from P(2, -5) and Q(-2, 9).",
      en: "PS 5 Q5: Find the point on X-axis which is equidistant from P(2, -5) and Q(-2, 9).",
    },
    statementLatex: "A(x, 0),\\qquad AP^2 = AQ^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: A(x, 0) X-अक्षावर मानू. (x − 2)² + (0 + 5)² = (x + 2)² + (0 − 9)².",
          semi: "Step 1: (x − 2)² + 25 = (x + 2)² + 81 ⇒ x² − 4x + 29 = x² + 4x + 85.",
          en: "Equating squared distances: x² − 4x + 4 + 25 = x² + 4x + 4 + 81.",
        },
        latex: "x^2 - 4x + 29 = x^2 + 4x + 85",
      },
      {
        hint: {
          mr: "पायरी २: -8x = 56 ⇒ x = -7 ⇒ बिंदू (-7, 0)!",
          semi: "Step 2: -8x = 56 ⇒ x = -7 ⇒ Point on X-axis is (-7, 0)!",
          en: "-8x = 56 ⇒ x = -7 ⇒ Required point is (-7, 0).",
        },
        latex: "-8x = 56 \\implies x = -7 \\implies (-7, 0)",
      },
    ],
    answerLatex: "(-7, 0)",
  },
  {
    id: "ps5-q6",
    code: "PS5 • Q6(1–3)",
    category: "ps5a",
    marks: 3,
    presetMode: "axis-cut",
    prompt: {
      mr: "संकीर्ण 5 (Q6): अंतरे काढा: (1) A(a, 0), B(0, a)  (2) P(-6, -3), Q(-1, 9)  (3) R(-3a, a), S(a, -2a).",
      semi: "PS 5 Q6(1–3): Find distances (1) A(a,0), B(0,a); (2) P(-6,-3), Q(-1,9); (3) R(-3a,a), S(a,-2a).",
      en: "PS 5 Q6(1–3): Find the distances between points (1), (2), and (3).",
    },
    statementLatex: "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
    steps: [
      {
        hint: {
          mr: "(1) √((0−a)² + (a−0)²) = √(2a²) = a√2 (किंवा |a|√2); (2) √(5² + 12²) = √169 = 13!",
          semi: "(1) √(a² + a²) = |a|√2; (2) √(25 + 144) = 13!",
          en: "(1) AB = a√2 (taking a > 0; |a|√2 generally); (2) PQ = 13.",
        },
        latex: "(1)\\; |a|\\sqrt{2},\\qquad (2)\\; 13",
      },
      {
        hint: {
          mr: "(3) RS = √((a − (-3a))² + (-2a − a)²) = √((4a)² + (-3a)²) = √(25a²) = 5|a|!",
          semi: "(3) RS = √(16a² + 9a²) = √(25a²) = 5|a|!",
          en: "(3) RS = √(16a² + 9a²) = 5|a|.",
        },
        latex: "(3)\\; \\sqrt{(4a)^2 + (-3a)^2} = 5|a|",
      },
    ],
    answerLatex: "(1)\\;|a|\\sqrt{2},\\quad (2)\\;13,\\quad (3)\\;5|a|",
  },
  {
    id: "ps5-q7",
    code: "PS5 • Q7",
    category: "ps5a",
    marks: 4,
    presetMode: "circle-centre",
    prompt: {
      mr: "संकीर्ण 5 (Q7): शिरोबिंदू A(-3, 1), B(0, -2), C(1, 3) असलेल्या त्रिकोणाच्या परिकेंद्राचे निर्देशक काढा.",
      semi: "PS 5 Q7: Find circumcentre of triangle with vertices (-3, 1), (0, -2), and (1, 3).",
      en: "PS 5 Q7: Find coordinates of the circumcentre of △ with vertices A(-3,1), B(0,-2), C(1,3).",
    },
    statementLatex: "O(x, y),\\qquad OA^2 = OB^2 = OC^2",
    steps: [
      {
        hint: {
          mr: "पायरी १ (OA² = OB²): (x+3)² + (y−1)² = x² + (y+2)² ⇒ 6x + 9 − 2y + 1 = 4y + 4 ⇒ 6x − 6y = -6 ⇒ x − y = -1 ...(I).",
          semi: "Step 1 (OA² = OB²): 6x − 2y + 10 = 4y + 4 ⇒ x − y = -1 ...(I).",
          en: "OA² = OB² simplifies to 6x − 6y = -6 ⇒ x − y = -1.",
        },
        latex: "x - y = -1 \\quad \\text{...(I)}",
      },
      {
        hint: {
          mr: "पायरी २ (OB² = OC²): x² + (y+2)² = (x−1)² + (y−3)² ⇒ 4y + 4 = -2x + 1 − 6y + 9 ⇒ 2x + 10y = 6 ⇒ x + 5y = 3 ...(II). (II)−(I): 6y = 4 ⇒ y = 2/3, x = -1/3!",
          semi: "Step 2 (OB² = OC²): x + 5y = 3 ...(II). Subtracting (I): 6y = 4 ⇒ y = 2/3, x = -1/3!",
          en: "OB² = OC² gives x + 5y = 3. Solving with (I): y = 2/3 and x = -1/3.",
        },
        latex: "x + 5y = 3 \\implies y = \\frac{2}{3},\\; x = -\\frac{1}{3}",
      },
    ],
    answerLatex: "\\text{Circumcentre } = \\left(-\\frac{1}{3},\\; \\frac{2}{3}\\right)",
  },
  {
    id: "ps5-q8",
    code: "PS5 • Q8(1–3)",
    category: "ps5a",
    marks: 4,
    presetMode: "parallelogram-three",
    prompt: {
      mr: "संकीर्ण 5 (Q8): त्रिकोण तयार होईल का व प्रकार सांगा: (1) L(6,4), M(-5,-3), N(-6,8)  (2) P(-2,-6), Q(-4,-2), R(-5,0)  (3) A(√2, √2), B(-√2, -√2), C(-√6, √6).",
      semi: "PS 5 Q8(1–3): Check if segments form a triangle and classify by sides for (1), (2), (3).",
      en: "PS 5 Q8(1–3): State whether given points form a triangle and identify its type by sides.",
    },
    statementLatex: "\\text{Triangle iff non-collinear (sum of any 2 sides } > \\text{3rd side)}",
    steps: [
      {
        hint: {
          mr: "(1) LM = √170, MN = √122, LN = √160 (तिन्ही बाजू असमान, त्रिकोण नियम लागू) ⇒ विषमभुज त्रिकोण! (2) m(PQ) = m(QR) = -2 ⇒ एकरेषीय ⇒ त्रिकोण होत नाही!",
          semi: "(1) √170, √122, √160 (all unequal, non-collinear) ⇒ Scalene △! (2) Slopes = -2 ⇒ Collinear ⇒ NO triangle!",
          en: "(1) Three distinct lengths satisfying triangle inequality ⇒ Scalene triangle; (2) Collinear ⇒ No triangle.",
        },
        latex: "(1)\\; \\text{Scalene } \\triangle,\\qquad (2)\\; \\text{Collinear (No } \\triangle\\text{)}",
      },
      {
        hint: {
          mr: "(3) AB = √((2√2)² + (2√2)²) = √16 = 4; BC = √((-√6+√2)² + (√6+√2)²) = √(8+8) = 4; AC = 4 ⇒ समभुज त्रिकोण!",
          semi: "(3) AB = 4, BC = 4, AC = 4 (all three sides equal!) ⇒ Equilateral Triangle!",
          en: "(3) AB = BC = AC = 4 ⇒ Equilateral triangle.",
        },
        latex: "(3)\\; AB = BC = AC = 4 \\implies \\text{Equilateral } \\triangle",
      },
    ],
    answerLatex: "(1)\\;\\text{Scalene},\\quad (2)\\;\\text{No }\\triangle,\\quad (3)\\;\\text{Equilateral}",
  },
  {
    id: "ps5-q9",
    code: "PS5 • Q9–Q10",
    category: "ps5a",
    marks: 3,
    presetMode: "axis-cut",
    prompt: {
      mr: "संकीर्ण 5 (Q9 & Q10): Q9: P(-12,-3), Q(4,k) रेषेचा चढ 1/2 ⇒ k काढा. Q10: A(4,8), B(5,5) ही रेषा C(2,4), D(1,7) ला समांतर दाखवा.",
      semi: "PS 5 Q9–Q10: Find k if slope of PQ is 1/2; show line AB ∥ line CD using slopes.",
      en: "PS 5 Q9–Q10: Find k for slope 1/2 (Q9) and prove line AB ∥ line CD via equal slopes (Q10).",
    },
    statementLatex: "Q9: \\frac{k+3}{4+12} = \\frac{1}{2},\\qquad Q10: m_{AB} = m_{CD}",
    steps: [
      {
        hint: {
          mr: "Q9: (k + 3)/16 = 1/2 ⇒ k + 3 = 8 ⇒ k = 5!",
          semi: "Q9: (k + 3)/16 = 1/2 ⇒ k + 3 = 8 ⇒ k = 5!",
          en: "Q9: (k + 3) / 16 = 1/2 ⇒ k = 5.",
        },
        latex: "Q9:\\; k + 3 = 8 \\implies k = 5",
      },
      {
        hint: {
          mr: "Q10: m(AB) = (5−8)/(5−4) = -3; आणि m(CD) = (7−4)/(1−2) = 3/-1 = -3 ⇒ m(AB) = m(CD) ⇒ रेषा AB ∥ रेषा CD!",
          semi: "Q10: m(AB) = -3 and m(CD) = -3 ⇒ Equal slopes ⇒ AB ∥ CD!",
          en: "Q10: Slope(AB) = -3 and Slope(CD) = -3 ⇒ AB ∥ CD.",
        },
        latex: "Q10:\\; m_{AB} = m_{CD} = -3 \\implies AB \\parallel CD",
      },
    ],
    answerLatex: "Q9:\\; k = 5;\\qquad Q10:\\; m_{AB}=m_{CD}=-3\\;(\\text{Parallel})",
  },
  {
    id: "ps5-q11",
    code: "PS5 • Q11–Q12",
    category: "ps5a",
    marks: 4,
    presetMode: "parallelogram-three",
    presetVariant: 1,
    prompt: {
      mr: "संकीर्ण 5 (Q11 & Q12): Q11: P(1,-2), Q(5,2), R(3,-1), S(-1,-5) समांतरभुज दाखवा. Q12: P(2,1), Q(-1,3), R(-5,-3), S(-2,-5) आयत दाखवा.",
      semi: "PS 5 Q11–Q12: Prove □PQRS (Q11) is parallelogram & □PQRS (Q12) is rectangle.",
      en: "PS 5 Q11–Q12: Prove parallelogram (Q11) via slopes/sides and rectangle (Q12) via opposite sides & equal diagonals.",
    },
    statementLatex: "Q12\\text{ Rectangle: } PQ=RS,\\; QR=SP,\\;\\&\\; PR=QS",
    steps: [
      {
        hint: {
          mr: "Q11: m(PQ) = 4/4 = 1, m(RS) = -4/-4 = 1 ⇒ PQ ∥ RS; m(QR) = -3/-2 = 3/2, m(SP) = 3/2 ⇒ QR ∥ SP ⇒ समांतरभुज!",
          semi: "Q11: m(PQ)=m(RS)=1 and m(QR)=m(SP)=3/2 ⇒ Parallelogram!",
          en: "Q11: Both opposite side pairs have equal slopes (1 and 3/2) ⇒ Parallelogram.",
        },
        latex: "Q11:\\; m_{PQ}=m_{RS}=1,\\; m_{QR}=m_{SP}=\\frac{3}{2}",
      },
      {
        hint: {
          mr: "Q12: बाजू PQ = RS = √13, QR = SP = √52 (समांतरभुज), आणि कर्ण PR = √(49+16) = √65, QS = √(1+64) = √65 (कर्ण एकरूप) ⇒ आयत!",
          semi: "Q12: Opposite sides equal (√13, √52) AND equal diagonals PR = QS = √65 ⇒ Rectangle!",
          en: "Q12: PQ = RS = √13, QR = SP = √52, and diagonals PR = QS = √65 ⇒ Rectangle.",
        },
        latex: "Q12:\\; PQ=RS=\\sqrt{13},\\; QR=SP=\\sqrt{52},\\; PR=QS=\\sqrt{65}",
      },
    ],
    answerLatex: "\\text{Q11 Parallelogram; Q12 Rectangle (Proved)}",
  },

  // ================= SET B: CHALLENGE & ★ STAR Q13–Q22 (Page 123) =================
  {
    id: "ps5-q13",
    code: "PS5 • Q13",
    category: "ps5b",
    marks: 4,
    presetMode: "five-parts",
    prompt: {
      mr: "संकीर्ण 5 (Q13): A(-1, 1), B(5, -3) आणि C(3, 5) हे शिरोबिंदू असलेल्या त्रिकोणाच्या मध्यगांची लांबी काढा.",
      semi: "PS 5 Q13: Find lengths of all 3 medians of triangle A(-1,1), B(5,-3), C(3,5).",
      en: "PS 5 Q13: Find the lengths of the medians of △ABC with A(-1, 1), B(5, -3), and C(3, 5).",
    },
    statementLatex: "D=\\text{mid}(BC),\\; E=\\text{mid}(AC),\\; F=\\text{mid}(AB)",
    steps: [
      {
        hint: {
          mr: "पायरी १ (मध्यबिंदू): D = (4, 1), E = (1, 3), F = (2, -1).",
          semi: "Step 1 (Midpoints): D = (4, 1), E = (1, 3), F = (2, -1)!",
          en: "Midpoints: D(BC) = (4, 1), E(AC) = (1, 3), F(AB) = (2, -1).",
        },
        latex: "D(4, 1),\\quad E(1, 3),\\quad F(2, -1)",
      },
      {
        hint: {
          mr: "पायरी २ (मध्यगा लांबी): AD = √(5²+0²) = 5; BE = √((-4)²+6²) = √52 = 2√13; CF = √((-1)²+(-6)²) = √37!",
          semi: "Step 2: AD = 5, BE = √52 = 2√13, CF = √37!",
          en: "Distances: AD = 5, BE = √52 = 2√13, and CF = √37.",
        },
        latex: "AD = 5,\\quad BE = 2\\sqrt{13},\\quad CF = \\sqrt{37}",
      },
    ],
    answerLatex: "5,\\quad 2\\sqrt{13},\\quad \\sqrt{37}",
  },
  {
    id: "ps5-q14",
    code: "PS5 • Q14★",
    category: "ps5b",
    marks: 3,
    presetMode: "five-parts",
    prompt: {
      mr: "संकीर्ण 5 (Q14★): जर D(-7, 6), E(8, 5), F(2, -2) हे त्रिकोणाच्या बाजूंचे मध्यबिंदू असतील, तर त्या त्रिकोणाच्या मध्यगासंपातबिंदूचे निर्देशक काढा.",
      semi: "PS 5 Q14★: D(-7,6), E(8,5), F(2,-2) are midpoints of sides → Find centroid of the triangle.",
      en: "PS 5 Q14★: If D(-7, 6), E(8, 5), and F(2, -2) are side midpoints of △ABC, find centroid of △ABC.",
    },
    statementLatex: "G_{\\triangle ABC} = G_{\\triangle DEF} = \\left(\\frac{-7 + 8 + 2}{3},\\; \\frac{6 + 5 - 2}{3}\\right)",
    steps: [
      {
        hint: {
          mr: "पायरी १ (गुणधर्म): मध्यबिंदूंपासून बनणाऱ्या △DEF चा मध्यगासंपात बिंदू हा मूळ △ABC च्याच मध्यगासंपात बिंदूइतका असतो!",
          semi: "Step 1 (Key Theorem): Centroid of △ABC equals centroid of midpoint-triangle △DEF!",
          en: "Summing x₁+x₂ = 2(-7), x₂+x₃ = 16, x₁+x₃ = 4 gives (x₁+x₂+x₃) = -7+8+2 = 3; hence centroid coincides with △DEF.",
        },
        latex: "\\frac{x_1+x_2+x_3}{3} = \\frac{-7+8+2}{3} = \\frac{3}{3} = 1",
      },
      {
        hint: {
          mr: "पायरी २ (y-निर्देशक): y = (6 + 5 − 2) / 3 = 9 / 3 = 3 ⇒ संपातबिंदू (1, 3)!",
          semi: "Step 2: y = (6 + 5 − 2)/3 = 3 ⇒ Centroid G = (1, 3)!",
          en: "y = (6 + 5 − 2)/3 = 3 ⇒ Centroid is (1, 3).",
        },
        latex: "y = \\frac{9}{3} = 3 \\implies G(1, 3)",
      },
    ],
    answerLatex: "\\text{Centroid } G(1, 3)",
  },
  {
    id: "ps5-q15",
    code: "PS5 • Q15",
    category: "ps5b",
    marks: 4,
    presetMode: "parallelogram-three",
    presetVariant: 1,
    prompt: {
      mr: "संकीर्ण 5 (Q15): A(4, -1), B(6, 0), C(7, -2), D(5, -3) हे चौरसाचे शिरोबिंदू आहेत हे दाखवा.",
      semi: "PS 5 Q15: Show that A(4, -1), B(6, 0), C(7, -2), and D(5, -3) are vertices of a square.",
      en: "PS 5 Q15: Prove A(4, -1), B(6, 0), C(7, -2), D(5, -3) form a square.",
    },
    statementLatex: "\\text{Square iff } AB=BC=CD=DA\\;\\&\\; AC=BD",
    steps: [
      {
        hint: {
          mr: "पायरी १ (चारही बाजू): AB = √(2²+1²) = √5; BC = √(1²+2²) = √5; CD = √5; DA = √5 (सर्व बाजू समान ⇒ समभुज चौकोन!).",
          semi: "Step 1 (4 Equal Sides): AB = BC = CD = DA = √5!",
          en: "All four sides equal √(4 + 1) = √5.",
        },
        latex: "AB = BC = CD = DA = \\sqrt{5}",
      },
      {
        hint: {
          mr: "पायरी २ (दोन्ही कर्ण): AC = √(3²+(-1)²) = √10 आणि BD = √((-1)²+(-3)²) = √10 (कर्ण एकरूप ⇒ चौरस सिद्ध!).",
          semi: "Step 2 (Equal Diagonals): AC = BD = √10 ⇒ Square proved!",
          en: "Diagonals AC = BD = √10 ⇒ Rhombus with equal diagonals is a Square.",
        },
        latex: "AC = BD = \\sqrt{10} \\implies \\square ABCD\\text{ is a square}",
      },
    ],
    answerLatex: "\\text{All sides }\\sqrt{5},\\;\\text{Diagonals }\\sqrt{10}\\;(\\text{Square})",
  },
  {
    id: "ps5-q16",
    code: "PS5 • Q16",
    category: "ps5b",
    marks: 4,
    presetMode: "circle-centre",
    prompt: {
      mr: "संकीर्ण 5 (Q16): A(7, 1), B(3, 5), C(2, 0) शिरोबिंदू असलेल्या त्रिकोणाच्या परिवर्तुळाचे केंद्र व त्रिज्या काढा.",
      semi: "PS 5 Q16: Find circumcentre & radius of circumcircle of △ABC with A(7,1), B(3,5), C(2,0).",
      en: "PS 5 Q16: Find circumcentre coordinates and circumradius for A(7, 1), B(3, 5), C(2, 0).",
    },
    statementLatex: "OA^2 = OB^2 = OC^2,\\qquad R = OA",
    steps: [
      {
        hint: {
          mr: "पायरी १: OA² = OB² ⇒ (x−7)²+(y−1)² = (x−3)²+(y−5)² ⇒ -8x + 8y = -16 ⇒ x − y = 2 ...(I).",
          semi: "Step 1 (OA² = OB²): x − y = 2 ...(I).",
          en: "OA² = OB² yields -14x - 2y + 50 = -6x - 10y + 34 ⇒ x − y = 2.",
        },
        latex: "x - y = 2 \\quad \\text{...(I)}",
      },
      {
        hint: {
          mr: "पायरी २: OB² = OC² ⇒ -6x−10y+34 = -4x+4 ⇒ 2x + 10y = 30 ⇒ x + 5y = 15 ...(II). सोडवता 6y = 13 ⇒ y = 13/6, x = 25/6; आणि R = √((25/6−2)²+(13/6)²) = 13/(3√2)!",
          semi: "Step 2 (OB² = OC²): x + 5y = 15 ⇒ y = 13/6, x = 25/6; Circumradius R = 13√2 / 6!",
          en: "Solving (I) & (II): centre O(25/6, 13/6); R = √((13/6)²+(13/6)²) = 13√2 / 6.",
        },
        latex: "O\\left(\\frac{25}{6},\\; \\frac{13}{6}\\right),\\qquad R = \\frac{13\\sqrt{2}}{6}",
      },
    ],
    answerLatex: "\\text{Centre }\\left(\\frac{25}{6}, \\frac{13}{6}\\right),\\; R = \\frac{13\\sqrt{2}}{6}",
  },
  {
    id: "ps5-q17",
    code: "PS5 • Q17",
    category: "ps5b",
    marks: 2,
    presetMode: "axis-cut",
    prompt: {
      mr: "संकीर्ण 5 (Q17): जर A(4, -3) आणि B(8, 5), तर रेख AB चे 3 : 1 या गुणोत्तरात विभाजन करणाऱ्या बिंदूचे निर्देशक काढा.",
      semi: "PS 5 Q17: Given A(4, -3) and B(8, 5), find point dividing seg AB in ratio 3 : 1.",
      en: "PS 5 Q17: Find coordinates of point dividing seg AB (A(4,-3), B(8,5)) in ratio 3 : 1.",
    },
    statementLatex: "P = \\left(\\frac{3(8) + 1(4)}{3+1},\\;\\; \\frac{3(5) + 1(-3)}{3+1}\\right)",
    steps: [
      {
        hint: {
          mr: "पायरी १: x = (24 + 4) / 4 = 28 / 4 = 7.",
          semi: "Step 1: x = (24 + 4)/4 = 7!",
          en: "x = (24 + 4)/4 = 7.",
        },
        latex: "x = \\frac{28}{4} = 7",
      },
      {
        hint: {
          mr: "पायरी २: y = (15 − 3) / 4 = 12 / 4 = 3 ⇒ P(7, 3)!",
          semi: "Step 2: y = (15 − 3)/4 = 3 ⇒ Point (7, 3)!",
          en: "y = 12/4 = 3 ⇒ Point is (7, 3).",
        },
        latex: "y = \\frac{12}{4} = 3 \\implies (7, 3)",
      },
    ],
    answerLatex: "(7, 3)",
  },
  {
    id: "ps5-q18",
    code: "PS5 • Q18★",
    category: "ps5b",
    marks: 4,
    presetMode: "parallelogram-three",
    presetVariant: 1,
    prompt: {
      mr: "संकीर्ण 5 (Q18★): A(-4, -2), B(-3, -7), C(3, -2) आणि D(2, 3) हे बिंदू क्रमाने जोडल्यास तयार होणाऱ्या □ABCD चा प्रकार लिहा.",
      semi: "PS 5 Q18★: Find type of quadrilateral ABCD formed serially by (-4,-2), (-3,-7), (3,-2), (2,3).",
      en: "PS 5 Q18★: Identify quadrilateral ABCD with vertices (-4,-2), (-3,-7), (3,-2), (2,3) joined serially.",
    },
    statementLatex: "AB, BC, CD, DA\\;\\&\\;\\text{Diagonals } AC, BD",
    steps: [
      {
        hint: {
          mr: "पायरी १ (बाजू): AB = √(1²+(-5)²) = √26; BC = √(6²+5²) = √61; CD = √((-1)²+5²) = √26; DA = √((-6)²+(-5)²) = √61.",
          semi: "Step 1: AB = CD = √26 and BC = DA = √61 (opposite pairs equal, adjacent unequal!).",
          en: "AB = CD = √26, BC = DA = √61.",
        },
        latex: "AB = CD = \\sqrt{26},\\qquad BC = DA = \\sqrt{61}",
      },
      {
        hint: {
          mr: "पायरी २ (कर्ण): AC = √(7²+0²) = 7; BD = √(5²+10²) = √125 (कर्ण असमान) ⇒ □ABCD हा समांतरभुज चौकोन आहे!",
          semi: "Step 2: Diagonals AC = 7 ≠ BD = √125 ⇒ □ABCD is a Parallelogram (not rectangle)!",
          en: "Diagonals AC = 7 ≠ BD = √125 ⇒ Quadrilateral ABCD is a Parallelogram.",
        },
        latex: "AC = 7 \\neq BD = \\sqrt{125} \\implies \\text{Parallelogram}",
      },
    ],
    answerLatex: "\\text{Parallelogram (समांतरभुज चौकोन)}",
  },
  {
    id: "ps5-q19",
    code: "PS5 • Q19★",
    category: "ps5b",
    marks: 4,
    presetMode: "five-parts",
    prompt: {
      mr: "संकीर्ण 5 (Q19★): रेख AB वर P, Q, R, S असे 5 एकरूप भाग (A-P-Q-R-S-B) आहेत. जर Q(12, 14) व S(4, 18) असतील तर A, P, R, B काढा.",
      semi: "PS 5 Q19★: Seg AB split into 5 congruent parts A-P-Q-R-S-B. Given Q(12,14) & S(4,18) → Find A, P, R, B.",
      en: "PS 5 Q19★: P, Q, R, S divide seg AB into 5 equal parts. Given Q(12, 14), S(4, 18), find A, P, R, B.",
    },
    statementLatex: "AP = PQ = QR = RS = SB,\\qquad Q(12, 14),\\; S(4, 18)",
    steps: [
      {
        hint: {
          mr: "पायरी १ (मध्यबिंदू R): QR = RS असल्याने R हा QS चा मध्यबिंदू ⇒ R = ((12+4)/2, (14+18)/2) = (8, 16)!",
          semi: "Step 1 (Middle point R): R = mid(QS) = (8, 16)! Notice each part shifts by (−4, +2)!",
          en: "R is midpoint of QS ⇒ R = (8, 16). Each step forward shifts coordinates by (-4, +2).",
        },
        latex: "R = \\text{mid}(QS) = (8, 16),\\qquad \\Delta = (-4, +2)",
      },
      {
        hint: {
          mr: "पायरी २ (Q = mid(PR), P = mid(AQ), S = mid(RB)): B = (4−4, 18+2) = (0, 20); P = (12+4, 14−2) = (16, 12); A = (16+4, 12−2) = (20, 10)!",
          semi: "Step 2 (Midpoint chaining): P(16, 12), A(20, 10), and B(0, 20)!",
          en: "Using midpoint identities P = 2Q − R = (16, 12), A = 2P − Q = (20, 10), B = 2S − R = (0, 20).",
        },
        latex: "A(20, 10),\\quad P(16, 12),\\quad R(8, 16),\\quad B(0, 20)",
      },
    ],
    answerLatex: "A(20,10),\\; P(16,12),\\; R(8,16),\\; B(0,20)",
  },
  {
    id: "ps5-q20",
    code: "PS5 • Q20",
    category: "ps5b",
    marks: 4,
    presetMode: "circle-centre",
    prompt: {
      mr: "संकीर्ण 5 (Q20): P(6, -6), Q(3, -7) आणि R(3, 3) या बिंदूंतून जाणाऱ्या वर्तुळाच्या केंद्राचे निर्देशक काढा.",
      semi: "PS 5 Q20: Find the centre of the circle passing through P(6, -6), Q(3, -7) and R(3, 3).",
      en: "PS 5 Q20: Find coordinates of the centre of circle passing through P(6, -6), Q(3, -7), R(3, 3).",
    },
    statementLatex: "O(x, y),\\qquad OP^2 = OQ^2 = OR^2",
    steps: [
      {
        hint: {
          mr: "पायरी १ (OQ² = OR²): (x−3)² + (y+7)² = (x−3)² + (y−3)² ⇒ (y+7)² = (y−3)² ⇒ 14y + 49 = -6y + 9 ⇒ 20y = -40 ⇒ y = -2!",
          semi: "Step 1 (OQ² = OR² cancels (x−3)²!): (y+7)² = (y−3)² ⇒ 20y = -40 ⇒ y = -2!",
          en: "OQ² = OR² eliminates (x−3)² immediately ⇒ 14y + 49 = -6y + 9 ⇒ y = -2.",
        },
        latex: "14y + 49 = -6y + 9 \\implies y = -2",
      },
      {
        hint: {
          mr: "पायरी २ (OP² = OR² मध्ये y = -2 ठेवून): (x−6)² + (-2+6)² = (x−3)² + (-2−3)² ⇒ x²−12x+52 = x²−6x+34 ⇒ 6x = 18 ⇒ x = 3 ⇒ केंद्र O(3, -2)!",
          semi: "Step 2 (Put y = -2 in OP² = OR²): -12x + 52 = -6x + 34 ⇒ 6x = 18 ⇒ x = 3 ⇒ O(3, -2)!",
          en: "Substituting y = -2 into OP² = OR² gives 6x = 18 ⇒ x = 3 ⇒ Centre is (3, -2).",
        },
        latex: "6x = 18 \\implies x = 3 \\implies O(3, -2)",
      },
    ],
    answerLatex: "\\text{Centre } = (3, -2)",
  },
  {
    id: "ps5-q21",
    code: "PS5 • Q21★",
    category: "ps5b",
    marks: 4,
    presetMode: "parallelogram-three",
    presetVariant: 1,
    prompt: {
      mr: "संकीर्ण 5 (Q21★): समांतरभुज चौकोनाचे तीन शिरोबिंदू A(5, 6), B(1, -2), C(3, -2) असतील तर चौथ्या बिंदूच्या निर्देशकांच्या शक्य त्या सर्व जोड्या काढा.",
      semi: "PS 5 Q21★: Vertices A(5,6), B(1,-2), C(3,-2) belong to a parallelogram → Find ALL possible 4th vertex D pairs.",
      en: "PS 5 Q21★: Three vertices of a parallelogram are A(5, 6), B(1, -2), C(3, -2). Find all possible pairs for 4th vertex D.",
    },
    statementLatex: "D = A+B-C,\\quad A+C-B,\\quad\\text{or}\\quad B+C-A",
    steps: [
      {
        hint: {
          mr: "केस १ (□ABCD, कर्ण AC & BD): D₁ = (5+3−1, 6+(-2)−(-2)) = (7, 6). केस २ (□ABDC, कर्ण AD & BC): D₂ = (1+3−5, -2+(-2)−6) = (-1, -10).",
          semi: "Case 1 (AC diagonal): D₁ = (7, 6); Case 2 (BC diagonal): D₂ = (-1, -10)!",
          en: "Diagonal AC gives D₁(7, 6); diagonal BC gives D₂(-1, -10).",
        },
        latex: "D_1(7, 6),\\qquad D_2(-1, -10)",
      },
      {
        hint: {
          mr: "केस ३ (□ACBD, कर्ण AB & CD): D₃ = (5+1−3, 6+(-2)−(-2)) = (3, 6)! वर ३D प्रतलात Case 1–3 दाबून तिन्ही पहा! (टीप: उत्तरसूची पृ. १६७ वर फक्त (7, 6) व (3, 6) या २ जोड्या दिल्या आहेत; (-1, -10) ही तिसरीही वैध जोडी आहे.)",
          semi: "Case 3 (AB diagonal): D₃ = (3, 6)! Switch Pairs 1/2/3 above! (Note: Textbook key p. 167 lists (7, 6) & (3, 6); (-1, -10) is the valid 3rd case.)",
          en: "Diagonal AB gives D₃(3, 6). Thus there are 3 possible points: (7, 6), (3, 6), and (-1, -10) (Textbook key p. 167 lists (7, 6) and (3, 6)).",
        },
        latex: "D_3(3, 6) \\implies (7, 6),\\; (3, 6),\\; (-1, -10)",
      },
    ],
    answerLatex: "(7, 6),\\; (3, 6),\\; (-1, -10)\\;\\text{(Key p. 167 lists }(7,6)\\text{ and }(3,6)\\text{)}",
  },
  {
    id: "ps5-q22",
    code: "PS5 • Q22",
    category: "ps5b",
    marks: 3,
    presetMode: "axis-cut",
    prompt: {
      mr: "संकीर्ण 5 (Q22): A(1, 7), B(6, 3), C(0, -3), D(-3, 3) या चौकोनाच्या प्रत्येक कर्णाचा चढ काढा.",
      semi: "PS 5 Q22: Find the slope of each diagonal of quadrilateral A(1,7), B(6,3), C(0,-3), D(-3,3).",
      en: "PS 5 Q22: Find the slopes of diagonals AC and BD of quadrilateral ABCD with A(1,7), B(6,3), C(0,-3), D(-3,3).",
    },
    statementLatex: "\\text{Diagonals: } AC \\;\\&\\; BD",
    steps: [
      {
        hint: {
          mr: "पायरी १ (कर्ण AC): m(AC) = (-3 − 7) / (0 − 1) = -10 / -1 = 10!",
          semi: "Step 1 (Diagonal AC): m(AC) = (-3 − 7)/(0 − 1) = 10!",
          en: "Slope of diagonal AC = (-3 − 7) / (0 − 1) = 10.",
        },
        latex: "m_{AC} = \\frac{-3 - 7}{0 - 1} = 10",
      },
      {
        hint: {
          mr: "पायरी २ (कर्ण BD): m(BD) = (3 − 3) / (-3 − 6) = 0 / -9 = 0! (कर्ण BD हा X-अक्षाला समांतर आहे!)",
          semi: "Step 2 (Diagonal BD): m(BD) = (3 − 3)/(-3 − 6) = 0 (horizontal diagonal)!",
          en: "Slope of diagonal BD = (3 − 3)/(-3 − 6) = 0.",
        },
        latex: "m_{BD} = \\frac{3 - 3}{-3 - 6} = 0",
      },
    ],
    answerLatex: "m_{AC} = 10,\\qquad m_{BD} = 0",
  },
];

export const COORD_M4_QUIZ: TrigQuizQuestion[] = [
  {
    id: "coo4-q1",
    question: {
      mr: "[संकीर्ण 5 Q1(1) — अधिकृत बोर्ड MCQ] रेख AB हा Y-अक्षाला समांतर असून A चे निर्देशक (1, 3) आहेत, तर B चे निर्देशक .......... असू शकतील.",
      semi: "[Problem Set 5 Q1(1) — Official Board MCQ] Seg AB is parallel to Y-axis & A = (1, 3). Coordinates of B can be:",
      en: "[Problem Set 5 Q1(1) — Official Board MCQ] Seg AB is parallel to Y-axis and A(1, 3) is given; co-ordinates of B can be:",
    },
    options: [
      { label: "(3, 1)", correct: false },
      { label: "(5, 3)", correct: false },
      { label: "(3, 0)", correct: false },
      { label: "(1, -3)", correct: true },
    ],
    explanation: {
      mr: "Y-अक्षाला समांतर रेषेवरील सर्व बिंदूंचे x-निर्देशक समान (x = 1) असतात ⇒ B(1, -3)!",
      semi: "Lines parallel to Y-axis preserve x = 1 everywhere ⇒ B can be (1, -3)!",
      en: "Every point on a line parallel to the Y-axis has the same x-coordinate (x = 1).",
    },
    explanationLatex: "x_B = x_A = 1 \\implies B(1, -3)",
  },
  {
    id: "coo4-q2",
    question: {
      mr: "[संकीर्ण 5 Q1(2) — अधिकृत बोर्ड MCQ] खालीलपैकी ........ हा बिंदू X-अक्षावर आरंभबिंदूच्या उजवीकडे आहे.",
      semi: "[Problem Set 5 Q1(2) — Official Board MCQ] Out of the following, point ........ lies to the right of origin on X-axis.",
      en: "[Problem Set 5 Q1(2) — Official Board MCQ] Which point lies to the right of the origin on the X-axis?",
    },
    options: [
      { label: "(-2, 0)", correct: false },
      { label: "(0, 2)", correct: false },
      { label: "(2, 3)", correct: false },
      { label: "(2, 0)", correct: true },
    ],
    explanation: {
      mr: "X-अक्षावर y = 0 आणि आरंभबिंदूच्या उजवीकडे x > 0 ⇒ (2, 0)!",
      semi: "On X-axis y = 0, and to the right of origin x > 0 ⇒ (2, 0)!",
      en: "Points on the positive X-axis satisfy y = 0 and x > 0, i.e., (2, 0).",
    },
    explanationLatex: "y = 0,\\; x > 0 \\implies (2, 0)",
  },
  {
    id: "coo4-q3",
    question: {
      mr: "[संकीर्ण 5 Q1(3) — अधिकृत बोर्ड MCQ] (-3, 4) या बिंदूचे आरंभबिंदूपासून अंतर ...... आहे.",
      semi: "[Problem Set 5 Q1(3) — Official Board MCQ] Distance of point (-3, 4) from the origin is:",
      en: "[Problem Set 5 Q1(3) — Official Board MCQ] Distance of point (-3, 4) from the origin is:",
    },
    options: [
      { label: "7", correct: false },
      { label: "1", correct: false },
      { label: "5", correct: true },
      { label: "-5", correct: false },
    ],
    explanation: {
      mr: "√((-3)² + 4²) = √(9 + 16) = √25 = 5!",
      semi: "√((-3)² + 4²) = √25 = 5!",
      en: "Distance from origin = √((-3)² + 4²) = 5.",
    },
    explanationLatex: "\\sqrt{(-3)^2 + 4^2} = \\sqrt{25} = 5",
  },
  {
    id: "coo4-q4",
    question: {
      mr: "[संकीर्ण 5 Q1(4) — अधिकृत बोर्ड MCQ] एका रेषेने X-अक्षाच्या धन दिशेशी 30° चा कोन केला आहे, म्हणून त्या रेषेचा चढ .......... आहे.",
      semi: "[Problem Set 5 Q1(4) — Official Board MCQ] Line makes 30° with +X axis ⇒ Slope of the line is:",
      en: "[Problem Set 5 Q1(4) — Official Board MCQ] A line makes 30° with positive X-axis. Its slope is:",
    },
    options: [
      { latex: "\\frac{1}{2}", label: "1/2", correct: false },
      { latex: "\\frac{\\sqrt{3}}{2}", label: "√3/2", correct: false },
      { latex: "\\frac{1}{\\sqrt{3}}", label: "1/√3", correct: true },
      { latex: "\\sqrt{3}", label: "√3", correct: false },
    ],
    explanation: {
      mr: "m = tan 30° = 1/√3!",
      semi: "Slope = tan 30° = 1/√3!",
      en: "Slope m = tan 30° = 1/√3.",
    },
    explanationLatex: "m = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}",
  },
  {
    id: "coo4-q5",
    question: {
      mr: "[संकीर्ण 5 Q14★ आधारित] जर △ABC च्या बाजूंचे मध्यबिंदू D(-7,6), E(8,5), F(2,-2) असतील तर △ABC चा मध्यगासंपात G कोणता?",
      semi: "[PS 5 Q14★ Check] If D(-7,6), E(8,5), F(2,-2) are side midpoints of △ABC, centroid G = ?",
      en: "[PS 5 Q14★ Check] Centroid of △ABC when side midpoints are (-7,6), (8,5), (2,-2):",
    },
    options: [
      { label: "(1, 3)", correct: true },
      { label: "(3, 9)", correct: false },
      { label: "(-1, 3)", correct: false },
      { label: "(1.5, 4.5)", correct: false },
    ],
    explanation: {
      mr: "G(△ABC) = G(△DEF) = ((-7+8+2)/3, (6+5-2)/3) = (3/3, 9/3) = (1, 3)!",
      semi: "Centroid matches △DEF ⇒ (3/3, 9/3) = (1, 3)!",
      en: "G = ((-7+8+2)/3, (6+5-2)/3) = (1, 3).",
    },
    explanationLatex: "G = \\left(\\frac{-7+8+2}{3},\\; \\frac{6+5-2}{3}\\right) = (1, 3)",
  },
  {
    id: "coo4-q6",
    question: {
      mr: "[संकीर्ण 5 Q21★ आधारित] तीन अ-एकरेषीय बिंदू A, B, C दिल्यास समांतरभुज चौकोनाच्या चौथ्या शिरोबिंदू D च्या एकूण किती शक्य जोड्या मिळतात?",
      semi: "[PS 5 Q21★ Check] Given 3 non-collinear vertices A, B, C of a parallelogram, how many positions exist for 4th vertex D?",
      en: "[PS 5 Q21★ Check] How many distinct positions exist for the 4th vertex D of a parallelogram given A, B, C?",
    },
    options: [
      { label: "1", correct: false },
      { label: "2", correct: false },
      { label: "3", correct: true },
      { label: "4", correct: false },
    ],
    explanation: {
      mr: "AB, BC व AC पैकी प्रत्येक बाजू कर्ण असू शकते, म्हणून चौथ्या बिंदूच्या ३ शक्य जोड्या मिळतात!",
      semi: "Each of AB, BC, AC can act as a diagonal ⇒ 3 possible coordinates for D!",
      en: "Three distinct choices arise from choosing AC, BC, or AB as a diagonal.",
    },
    explanationLatex: "D \\in \\{A+B-C,\\; A+C-B,\\; B+C-A\\}\\;(3\\text{ pairs})",
  },
];
