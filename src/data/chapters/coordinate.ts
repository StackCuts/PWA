import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export interface CoordinateModuleMeta {
  id: string;
  number: 1 | 2 | 3 | 4;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  href: string;
  isReady: boolean;
}

export const COORDINATE_STORY_SLIDES: {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
}[] = [
  {
    id: "gps-distance-grid",
    badge: {
      mr: "पान १००–१०७ • अंतराचे सूत्र (Distance)",
      semi: "Story 1 • GPS Grid & Pythagoras Distance",
      en: "Story 1 • From Number Line to 2D Distance Formula",
    },
    title: {
      mr: "नकाशावरील दोन शहरांमधील थेट अंतर कसे मोजतात?",
      semi: "How Pythagoras Finds Straight-Line Distance on Any XY Grid!",
      en: "Any Slanted Distance Becomes a Right Triangle Hypotenuse!",
    },
    body: {
      mr: "X व Y अक्षांवर दोन बिंदू A(x₁, y₁) आणि B(x₂, y₂) घेतल्यास तेथून तयार होणाऱ्या काटकोन त्रिकोणाच्या बाजू (x₂−x₁) व (y₂−y₁) असतात! पायथागोरस प्रमेयाने सरळ अंतर AB = √((x₂−x₁)² + (y₂−y₁)²) मिळते.",
      semi: "Horizontal gap Δx = x₂−x₁ and vertical gap Δy = y₂−y₁ form a right triangle! Pythagoras immediately gives distance d(A,B) = √((x₂−x₁)² + (y₂−y₁)²), and from Origin d(O,P) = √(x² + y²).",
      en: "Projecting points A and B onto axes creates horizontal leg (x₂−x₁) and vertical leg (y₂−y₁). Applying Pythagoras gives d(A, B) = √((x₂−x₁)² + (y₂−y₁)²).",
    },
  },
  {
    id: "section-balance-centroid",
    badge: {
      mr: "पान १०८–११५ • विभाजन, मध्यबिंदू व मध्यगासंपात",
      semi: "Story 2 • Ratio Divider, Midpoint & Centroid Balance",
      en: "Story 2 • Section Division m:n & Triangle Centroid G",
    },
    title: {
      mr: "रेषाखंडाचे m:n भागांत विभाजन आणि त्रिकोणाचे संतुलन केंद्र G!",
      semi: "Weighted Coordinates Split Any Segment m:n or Balance △ABC at G!",
      en: "Splitting Segments in m:n Ratio & Finding Centroid G(x, y)",
    },
    body: {
      mr: "तीन समांतर रेषांच्या गुणधर्मावरून m:n विभाजनाचे सूत्र ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)) मिळते. m=n असल्यास मध्यबिंदू (x₁+x₂)/2 आणि मध्यगांचे 2:1 विभाजन मध्यगासंपात G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3) देतो!",
      semi: "Three-parallel-lines theorem yields Section Formula (mx₂+nx₁)/(m+n). Equal halves (1:1) give Midpoint, and triangle medians cut 2:1 at Centroid G = average of all 3 vertices!",
      en: "Section formula weights opposite coordinates by m:n; setting m=n gives the Midpoint average, and 2:1 division along medians yields Centroid G.",
    },
  },
  {
    id: "slope-climb-tan",
    badge: {
      mr: "पान ११६–१२३ • रेषेचा चढ (Slope = tan θ)",
      semi: "Story 3 • Hill Climb Steepness & Parallel Line Slopes",
      en: "Story 3 • Measuring Steepness with Rise/Run & tan θ",
    },
    title: {
      mr: "डोंगराचा चढ कसा मोजतात? चढ m = (y₂−y₁)/(x₂−x₁) = tan θ!",
      semi: "Rise ÷ Run = tan θ Controls Uphill Positive, Flat Zero & Vertical Undefined!",
      en: "Constant Ratio (y₂−y₁)/(x₂−x₁) Equals tan θ & Detects Parallel Lines!",
    },
    body: {
      mr: "कोणत्याही सरळ रेषेवर (y₂−y₁)/(x₂−x₁) हे गुणोत्तर स्थिर असते, यालाच चढ (m) किंवा tan θ म्हणतात! समांतर रेषांचे चढ समान असतात, X-अक्षाचा चढ 0 असतो आणि Y-अक्षाचा चढ ठरविता येत नाही.",
      semi: "Every pair on a line shares constant slope m = (y₂−y₁)/(x₂−x₁) = tan θ! X-axis slope = 0, Y-axis slope = undefined, obtuse angle = negative slope, and parallel lines have equal slopes!",
      en: "Slope m = (y₂−y₁)/(x₂−x₁) equals tan θ with the positive X-axis. Parallel lines share equal slopes; horizontal lines have m = 0; vertical lines have undefined slope.",
    },
  },
];

export const COORDINATE_MODULES: CoordinateModuleMeta[] = [
  {
    id: "distance-formula",
    number: 1,
    title: {
      mr: "१. अंतराचे सूत्र व एकरेषीय बिंदू (5.1)",
      semi: "1. Distance Formula & Set 5.1 (Q1–Q8)",
      en: "1. Distance Formula, Collinearity & Set 5.1",
    },
    subtitle: {
      mr: "अंतराचे सूत्र, आरंभबिंदू अंतर, एकरेषीयता व चौकोन प्रकार (Q1–Q8)",
      semi: "√((x₂−x₁)²+(y₂−y₁)²), Equidistant Locus & Quadrilaterals",
      en: "Distance Proof, Solved Ex. 1–8 & Complete Practice Set 5.1",
    },
    pagesRef: "Pages 100–108",
    href: "/books/geometry/coordinate-geometry/distance-formula/",
    isReady: true,
  },
  {
    id: "section-centroid",
    number: 2,
    title: {
      mr: "२. विभाजन, मध्यबिंदू व मध्यगासंपात सूत्र (5.2)",
      semi: "2. Section, Midpoint & Centroid (Set 5.2)",
      en: "2. Section, Midpoint & Centroid Formulas",
    },
    subtitle: {
      mr: "m:n विभाजन, त्रिभाजन, बाह्यविभाजन व संपातबिंदू G (Q1–Q12)",
      semi: "Section m:n, Midpoint, Trisection & Centroid + Set 5.2 Q1–Q12",
      en: "Division Ratio m:n, Centroid G & Complete Practice Set 5.2",
    },
    pagesRef: "Pages 108–116",
    href: "/books/geometry/coordinate-geometry/section-centroid/",
    isReady: false,
  },
  {
    id: "slope-of-line",
    number: 3,
    title: {
      mr: "३. रेषेचा चढ व समांतर रेषा (5.3)",
      semi: "3. Slope of a Line & Parallel Lines (Set 5.3)",
      en: "3. Slope of a Line, tan θ & Set 5.3",
    },
    subtitle: {
      mr: "चढ सूत्र (y₂−y₁)/(x₂−x₁), m = tan θ, अक्ष चढ व सरावसंच 5.3",
      semi: "Slope Formula, Acute/Obtuse Angles, Parallel Slopes (Q1–Q8)",
      en: "Rise/Run Formula, Angle tan θ & Complete Practice Set 5.3",
    },
    pagesRef: "Pages 116–122",
    href: "/books/geometry/coordinate-geometry/slope-of-line/",
    isReady: false,
  },
  {
    id: "problem-set-5",
    number: 4,
    title: {
      mr: "४. संपूर्ण संकीर्ण प्रश्नसंग्रह ५ (Q1–Q22★)",
      semi: "4. Complete Problem Set 5 (Q1–Q22★)",
      en: "4. Complete Problem Set 5 (MCQs & Q2–Q22★)",
    },
    subtitle: {
      mr: "४ बोर्ड MCQs + Y-अक्ष विभाजन, ५ समान भाग व ★ आव्हानात्मक प्रश्न",
      semi: "Official MCQs Q1(1–4) + All Q2–Q22★ Mastery",
      en: "Official MCQs, Axis Cuts, Circumcentre & Challenging ★ Questions",
    },
    pagesRef: "Pages 122–123",
    href: "/books/geometry/coordinate-geometry/problem-set-5/",
    isReady: false,
  },
];

export type CoordM1Mode =
  | "right-triangle"
  | "collinear-test"
  | "square-check"
  | "circumcentre";

export interface CoordM1Problem {
  id: string;
  code: string;
  category: "ps51" | "examples";
  marks: 2 | 3 | 4;
  presetMode: CoordM1Mode;
  presetCoords?: { x1: number; y1: number; x2: number; y2: number };
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const COORD_M1_CONCEPTS: (ConceptStep & {
  linkedMode?: CoordM1Mode;
})[] = [
  {
    id: "axis-and-parallel-distance",
    linkedMode: "right-triangle",
    title: {
      mr: "१. अक्षावरील व अक्षांना समांतर बिंदूंमधील अंतर (पान १००–१०१)",
      semi: "1. Distance on an Axis & Parallel Segments (pp. 100–101)",
      en: "1. Distance on Coordinate Axes & Parallel Lines",
    },
    body: {
      mr: "X-अक्षावरील बिंदूंचे निर्देशक (x, 0) तर Y-अक्षावरील बिंदूंचे निर्देशक (0, y) असतात. जर x₂ > x₁ असेल तर X-अक्षास समांतर अंतर = x₂ − x₁ आणि Y-अक्षास समांतर अंतर = y₂ − y₁ (मोठ्या निर्देशकातून लहान वजा करा).",
      semi: "Points on X-axis have y = 0; on Y-axis have x = 0. For horizontal segments (equal y), distance = x₂ − x₁ (with x₂ > x₁); for vertical segments (equal x), distance = y₂ − y₁!",
      en: "On lines parallel to X-axis (y equal), distance is x₂ − x₁ (for x₂ > x₁). On lines parallel to Y-axis (x equal), distance is y₂ − y₁ (for y₂ > y₁).",
    },
    formulas: [
      {
        latex: "\\parallel\\text{ X-axis: } d = x_2 - x_1,\\qquad \\parallel\\text{ Y-axis: } d = y_2 - y_1",
      },
    ],
  },
  {
    id: "distance-formula-origin",
    linkedMode: "right-triangle",
    title: {
      mr: "२. अंतराचे सूत्र आणि आरंभबिंदूपासून अंतर (पान १०२–१०३)",
      semi: "2. Distance Formula & Distance from Origin O(0, 0)",
      en: "2. The 2D Distance Formula & Origin Formula (pp. 102–103)",
    },
    body: {
      mr: "XY प्रतलातील कोणत्याही दोन बिंदू A(x₁, y₁) व B(x₂, y₂) साठी पायथागोरसच्या प्रमेयाने AB = √((x₂ − x₁)² + (y₂ − y₁)²). आरंभबिंदू O(0, 0) पासून P(x, y) चे अंतर d(O, P) = √(x² + y²) असते!",
      semi: "For any two points A(x₁, y₁) & B(x₂, y₂): d(A,B) = √((x₂−x₁)² + (y₂−y₁)²) = √((x₁−x₂)² + (y₁−y₂)²). From Origin O(0, 0) to P(x, y): d(O, P) = √(x² + y²)!",
      en: "By Pythagoras on projection △ABD (Fig. 5.7), d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²). For origin O(0, 0), d(O, P) = √(x² + y²).",
    },
    formulas: [
      {
        latex: "AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2},\\qquad d(O, P) = \\sqrt{x^2 + y^2}",
      },
    ],
  },
  {
    id: "collinearity-distance",
    linkedMode: "collinear-test",
    title: {
      mr: "३. तीन बिंदू एकरेषीय असण्याची कसोटी (पान १०४–१०५)",
      semi: "3. Collinearity Test via Distances (pp. 104–105)",
      en: "3. Testing Whether Three Points Are Collinear",
    },
    body: {
      mr: "तीन अंतरे d(A, B), d(B, C), d(A, C) काढा. जर कोणत्याही दोन लहान अंतरांची बेरीज सर्वात मोठ्या अंतराएवढी असेल, तरच ते तीन बिंदू एकरेषीय (Collinear) असतात! समान न आल्यास ते एकरेषीय नाहीत.",
      semi: "Find all 3 pairwise distances d(A,B), d(B,C), d(A,C). If sum of the two smaller distances EQUALS the largest distance, points are COLLINEAR (otherwise they form a triangle / non-collinear)!",
      en: "Compute all 3 segment lengths. Points are collinear if and only if the sum of two lengths equals the third (largest) length.",
    },
    formulas: [
      {
        latex: "\\text{Collinear} \\iff \\text{small}_1 + \\text{small}_2 = \\text{largest}",
      },
    ],
  },
  {
    id: "quad-and-locus",
    linkedMode: "square-check",
    title: {
      mr: "४. चौकोन ओळख व अक्षावरील समदूर बिंदू (पान १०५–१०७)",
      semi: "4. Quadrilateral Proofs & Equidistant Point Setup",
      en: "4. Classifying Quadrilaterals & Axis Point Tricks",
    },
    body: {
      mr: "चौरस: चारही बाजू समान + दोन्ही कर्ण समान! समभुज चौकोन: चारही बाजू समान (कर्ण वेगळे असू शकतात). समांतरभुज: संमुख बाजू समान. X-अक्षावरील बिंदू (x, 0) व Y-अक्षावरील बिंदू (0, y) घ्या व PA² = PB² सोडवा!",
      semi: "Square: 4 equal sides + equal diagonals! Rhombus: 4 equal sides only. Parallelogram: opposite sides equal. Equidistant point on X-axis ⇒ P(x, 0); on Y-axis ⇒ P(0, y), then square PA² = PB²!",
      en: "Square needs all 4 sides AND both diagonals equal; Rhombus needs 4 equal sides; Parallelogram needs opposite sides equal. Use (x, 0) on X-axis and (0, y) on Y-axis.",
    },
    formulas: [
      {
        latex: "\\text{On X-axis: } (x, 0),\\quad \\text{On Y-axis: } (0, y),\\quad \\text{Circumcentre: } PA^2 = PB^2 = PC^2",
      },
    ],
  },
];

export const COORD_M1_PROBLEMS: CoordM1Problem[] = [
  // ================= PRACTICE SET 5.1 (Q1–Q8 — 100% ALL SUBQUESTIONS) =================
  {
    id: "ps51-q1a",
    code: "5.1 • Q1(1–3)",
    category: "ps51",
    marks: 3,
    presetMode: "right-triangle",
    presetCoords: { x1: 2, y1: 3, x2: 4, y2: 1 },
    prompt: {
      mr: "सरावसंच 5.1 Q1(1–3): बिंदूंच्या जोड्यांतील अंतर काढा: (1) A(2, 3), B(4, 1)  (2) P(-5, 7), Q(-1, 3)  (3) R(0, -3), S(0, 5/2).",
      semi: "Set 5.1 Q1(1–3): Find distance between: (1) A(2, 3), B(4, 1)  (2) P(-5, 7), Q(-1, 3)  (3) R(0, -3), S(0, 5/2).",
      en: "Set 5.1 Q1(1–3): Find distances between (1) A(2, 3), B(4, 1); (2) P(-5, 7), Q(-1, 3); (3) R(0, -3), S(0, 5/2).",
    },
    statementLatex: "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
    steps: [
      {
        hint: {
          mr: "(1) d(A, B) = √((4−2)² + (1−3)²) = √(4 + 4) = √8 = 2√2.",
          semi: "(1) d(A, B) = √((4−2)² + (1−3)²) = √(4 + 4) = √8 = 2√2!",
          en: "(1) d(A, B) = √((4−2)² + (1−3)²) = √(2² + (-2)²) = √8 = 2√2.",
        },
        latex: "d(A, B) = \\sqrt{2^2 + (-2)^2} = \\sqrt{8} = 2\\sqrt{2}",
      },
      {
        hint: {
          mr: "(2) d(P, Q) = √((-1+5)² + (3−7)²) = √(16 + 16) = √32 = 4√2.",
          semi: "(2) d(P, Q) = √((-1 − (-5))² + (3−7)²) = √(16 + 16) = √32 = 4√2!",
          en: "(2) d(P, Q) = √(4² + (-4)²) = √32 = 4√2.",
        },
        latex: "d(P, Q) = \\sqrt{4^2 + (-4)^2} = \\sqrt{32} = 4\\sqrt{2}",
      },
      {
        hint: {
          mr: "(3) दोन्ही Y-अक्षावर (x=0): d(R, S) = √(0 + (5/2 + 3)²) = |11/2| = 11/2 = 5.5!",
          semi: "(3) Both on Y-axis (x = 0): d(R, S) = 5/2 − (-3) = 11/2 = 5.5!",
          en: "(3) Both points lie on Y-axis: d(R, S) = 5/2 − (-3) = 11/2 (or 5.5).",
        },
        latex: "d(R, S) = \\sqrt{0^2 + \\left(\\frac{5}{2} + 3\\right)^2} = \\frac{11}{2}",
      },
    ],
    answerLatex: "(1)\\;2\\sqrt{2},\\qquad (2)\\;4\\sqrt{2},\\qquad (3)\\;\\frac{11}{2}",
  },
  {
    id: "ps51-q1b",
    code: "5.1 • Q1(4–6)",
    category: "ps51",
    marks: 3,
    presetMode: "right-triangle",
    presetCoords: { x1: -2, y1: -3, x2: 3, y2: 2 },
    prompt: {
      mr: "सरावसंच 5.1 Q1(4–6): बिंदूंच्या जोड्यांतील अंतर काढा: (4) L(5, -8), M(-7, -3)  (5) T(-3, 6), R(9, -10)  (6) W(-7/2, 4), X(11, 4).",
      semi: "Set 5.1 Q1(4–6): Find distance between: (4) L(5, -8), M(-7, -3)  (5) T(-3, 6), R(9, -10)  (6) W(-7/2, 4), X(11, 4).",
      en: "Set 5.1 Q1(4–6): Find distances between (4) L(5,-8), M(-7,-3); (5) T(-3,6), R(9,-10); (6) W(-7/2,4), X(11,4).",
    },
    statementLatex: "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
    steps: [
      {
        hint: {
          mr: "(4) d(L, M) = √((-7−5)² + (-3+8)²) = √((-12)² + 5²) = √(144 + 25) = √169 = 13!",
          semi: "(4) d(L, M) = √((-12)² + 5²) = √169 = 13 (5-12-13 Triplet)!",
          en: "(4) d(L, M) = √((-12)² + 5²) = √169 = 13.",
        },
        latex: "d(L, M) = \\sqrt{(-12)^2 + 5^2} = \\sqrt{169} = 13",
      },
      {
        hint: {
          mr: "(5) d(T, R) = √((9+3)² + (-10−6)²) = √(12² + (-16)²) = √(144 + 256) = √400 = 20!",
          semi: "(5) d(T, R) = √(12² + (-16)²) = √400 = 20 (12-16-20 Triplet)!",
          en: "(5) d(T, R) = √(12² + (-16)²) = √400 = 20.",
        },
        latex: "d(T, R) = \\sqrt{12^2 + (-16)^2} = \\sqrt{400} = 20",
      },
      {
        hint: {
          mr: "(6) दोन्ही y = 4 रेषेवर (X-अक्षाला समांतर): d(W, X) = 11 − (-7/2) = 11 + 3.5 = 29/2 = 14.5!",
          semi: "(6) Equal y = 4 (parallel to X-axis): d(W, X) = 11 − (-7/2) = 29/2 = 14.5!",
          en: "(6) Since both y = 4, d(W, X) = 11 − (-7/2) = 29/2 = 14.5.",
        },
        latex: "d(W, X) = \\left(11 + \\frac{7}{2}\\right) = \\frac{29}{2} = 14.5",
      },
    ],
    answerLatex: "(4)\\;13,\\qquad (5)\\;20,\\qquad (6)\\;\\frac{29}{2}\\;(14.5)",
  },
  {
    id: "ps51-q2a",
    code: "5.1 • Q2(1–2)",
    category: "ps51",
    marks: 3,
    presetMode: "collinear-test",
    prompt: {
      mr: "सरावसंच 5.1 Q2(1–2): बिंदू एकरेषीय आहेत की नाहीत ठरवा: (1) A(1,-3), B(2,-5), C(-4,7)  (2) L(-2,3), M(1,-3), N(5,4).",
      semi: "Set 5.1 Q2(1–2): Test collinearity: (1) A(1,-3), B(2,-5), C(-4,7)  (2) L(-2,3), M(1,-3), N(5,4).",
      en: "Set 5.1 Q2(1–2): Determine whether collinear: (1) A(1,-3), B(2,-5), C(-4,7); (2) L(-2,3), M(1,-3), N(5,4).",
    },
    statementLatex: "\\text{Check if } d_1 + d_2 = d_3",
    steps: [
      {
        hint: {
          mr: "(1) AB = √(1²+(-2)²) = √5; BC = √((-6)²+12²) = √180 = 6√5; AC = √((-5)²+10²) = √125 = 5√5. येथे AB + AC = √5 + 5√5 = 6√5 = BC ⇒ बिंदू A, B, C एकरेषीय आहेत!",
          semi: "(1) AB = √5, AC = 5√5, BC = 6√5. Since √5 + 5√5 = 6√5 (AB + AC = BC) ⇒ Collinear!",
          en: "(1) AB = √5, AC = 5√5, BC = 6√5 ⇒ AB + AC = BC ⇒ A, B, C are collinear.",
        },
        latex: "(1)\\; \\sqrt{5} + 5\\sqrt{5} = 6\\sqrt{5} \\implies \\text{Collinear}",
      },
      {
        hint: {
          mr: "(2) LM = √(9+36) = √45 = 3√5; MN = √(16+49) = √65; LN = √(49+1) = √50 = 5√2. स्पष्टपणे 3√5 + 5√2 ≠ √65 ⇒ L, M, N एकरेषीय नाहीत!",
          semi: "(2) LM = 3√5 (≈6.71), LN = 5√2 (≈7.07), MN = √65 (≈8.06). Clearly 3√5 + 5√2 ≠ √65 ⇒ NOT collinear!",
          en: "(2) LM = 3√5, LN = 5√2, MN = √65. Since LM + LN ≠ MN ⇒ Not collinear.",
        },
        latex: "(2)\\; 3\\sqrt{5} + 5\\sqrt{2} \\neq \\sqrt{65} \\implies \\text{Not Collinear}",
      },
    ],
    answerLatex: "(1)\\;\\text{Collinear},\\qquad (2)\\;\\text{Not Collinear}",
  },
  {
    id: "ps51-q2b",
    code: "5.1 • Q2(3–4)",
    category: "ps51",
    marks: 3,
    presetMode: "collinear-test",
    prompt: {
      mr: "सरावसंच 5.1 Q2(3–4): बिंदू एकरेषीय आहेत की नाहीत ठरवा: (3) R(0,3), D(2,1), S(3,-1)  (4) P(-2,3), Q(1,2), R(4,1).",
      semi: "Set 5.1 Q2(3–4): Test collinearity: (3) R(0,3), D(2,1), S(3,-1)  (4) P(-2,3), Q(1,2), R(4,1).",
      en: "Set 5.1 Q2(3–4): Determine whether collinear: (3) R(0,3), D(2,1), S(3,-1); (4) P(-2,3), Q(1,2), R(4,1).",
    },
    statementLatex: "\\text{Check pairwise distances}",
    steps: [
      {
        hint: {
          mr: "(3) RD = √(4+4) = √8 = 2√2; DS = √(1+4) = √5; RS = √(9+16) = 5. आता (2√2 + √5)² = 13 + 4√10 > 25 ⇒ RD + DS ≠ RS ⇒ R, D, S एकरेषीय नाहीत!",
          semi: "(3) RD = 2√2, DS = √5, RS = 5. Since (2√2 + √5)² = 13 + 4√10 > 25 ⇒ RD + DS ≠ RS ⇒ NOT collinear!",
          en: "(3) RD = 2√2, DS = √5, RS = 5. Since RD + DS > RS ⇒ Not collinear.",
        },
        latex: "(3)\\; 2\\sqrt{2} + \\sqrt{5} > 5 \\implies \\text{Not Collinear}",
      },
      {
        hint: {
          mr: "(4) PQ = √(9+1) = √10; QR = √(9+1) = √10; PR = √(36+4) = √40 = 2√10. येथे PQ + QR = √10 + √10 = 2√10 = PR ⇒ बिंदू P, Q, R एकरेषीय आहेत!",
          semi: "(4) PQ = √10, QR = √10, PR = 2√10. Since √10 + √10 = 2√10 (PQ + QR = PR) ⇒ Collinear!",
          en: "(4) PQ = √10, QR = √10, PR = 2√10 ⇒ PQ + QR = PR ⇒ P, Q, R are collinear.",
        },
        latex: "(4)\\; \\sqrt{10} + \\sqrt{10} = 2\\sqrt{10} \\implies \\text{Collinear}",
      },
    ],
    answerLatex: "(3)\\;\\text{Not Collinear},\\qquad (4)\\;\\text{Collinear}",
  },
  {
    id: "ps51-q3",
    code: "5.1 • Q3",
    category: "ps51",
    marks: 3,
    presetMode: "circumcentre",
    prompt: {
      mr: "सरावसंच 5.1 (3): X-अक्षावरील असा बिंदू शोधा की जो बिंदू A(-3, 4) आणि B(1, -4) यांच्यापासून समदूर आहे.",
      semi: "Set 5.1 Q3: Find the point on X-axis equidistant from A(-3, 4) and B(1, -4).",
      en: "Set 5.1 Q3: Find the point on X-axis equidistant from A(-3, 4) and B(1, -4).",
    },
    statementLatex: "\\text{Let } P(x, 0)\\text{ on X-axis},\\quad PA^2 = PB^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: X-अक्षावरील बिंदू P(x, 0) मानू. PA² = PB² ⇒ (x + 3)² + (0 − 4)² = (x − 1)² + (0 + 4)².",
          semi: "Step 1: Let P(x, 0) on X-axis. Equate PA² = PB²: (x + 3)² + 16 = (x − 1)² + 16.",
          en: "Let P(x, 0) lie on X-axis. Then PA² = PB² ⇒ (x + 3)² + (-4)² = (x − 1)² + 4².",
        },
        latex: "x^2 + 6x + 9 + 16 = x^2 - 2x + 1 + 16",
      },
      {
        hint: {
          mr: "पायरी २: x² आणि 16 दोन्ही बाजूंनी रद्द होतात ⇒ 6x + 9 = -2x + 1 ⇒ 8x = -8 ⇒ x = -1. म्हणून इष्ट बिंदू (-1, 0)!",
          semi: "Step 2: Cancel x² & 16: 6x + 9 = -2x + 1 ⇒ 8x = -8 ⇒ x = -1! Required point: (-1, 0).",
          en: "Simplifying gives 8x = -8 ⇒ x = -1. Required point on X-axis is (-1, 0).",
        },
        latex: "8x = -8 \\implies x = -1 \\implies P(-1, 0)",
      },
    ],
    answerLatex: "\\text{Point on X-axis is } (-1, 0)",
  },
  {
    id: "ps51-q4",
    code: "5.1 • Q4",
    category: "ps51",
    marks: 3,
    presetMode: "right-triangle",
    presetCoords: { x1: -2, y1: 2, x2: 2, y2: 7 },
    prompt: {
      mr: "सरावसंच 5.1 (4): P(-2, 2), Q(2, 2) आणि R(2, 7) हे काटकोन त्रिकोणाचे शिरोबिंदू आहेत, हे पडताळून पाहा.",
      semi: "Set 5.1 Q4: Verify that P(-2, 2), Q(2, 2) and R(2, 7) are vertices of a right-angled triangle.",
      en: "Set 5.1 Q4: Verify that points P(-2, 2), Q(2, 2), and R(2, 7) form a right-angled triangle.",
    },
    statementLatex: "\\text{Check if } PQ^2 + QR^2 = PR^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: PQ² = (2+2)² + (2−2)² = 16; QR² = (2−2)² + (7−2)² = 25; PR² = (2+2)² + (7−2)² = 16 + 25 = 41.",
          semi: "Step 1: PQ² = 4² + 0² = 16; QR² = 0² + 5² = 25; PR² = 4² + 5² = 41.",
          en: "PQ² = 16, QR² = 25, and PR² = 16 + 25 = 41.",
        },
        latex: "PQ^2 = 16,\\quad QR^2 = 25,\\quad PR^2 = 41",
      },
      {
        hint: {
          mr: "पायरी २: PQ² + QR² = 16 + 25 = 41 = PR²! म्हणून पायथागोरस प्रमेयाच्या व्यत्यासाने △PQR हा काटकोन त्रिकोण आहे (∠Q = 90°).",
          semi: "Step 2: 16 + 25 = 41 ⇒ PQ² + QR² = PR²! By Converse of Pythagoras, △PQR is right-angled!",
          en: "Since PQ² + QR² = PR², by Converse of Pythagoras Theorem, △PQR is right-angled at Q.",
        },
        latex: "PQ^2 + QR^2 = 16 + 25 = 41 = PR^2 \\implies \\triangle PQR\\text{ is right-angled}",
      },
    ],
    answerLatex: "\\text{Verified: } \\triangle PQR\\text{ is right-angled } (\\angle Q = 90^\\circ)",
  },
  {
    id: "ps51-q5",
    code: "5.1 • Q5",
    category: "ps51",
    marks: 3,
    presetMode: "square-check",
    prompt: {
      mr: "सरावसंच 5.1 (5): P(2, -2), Q(7, 3), R(11, -1) आणि S(6, -6) हे शिरोबिंदू असलेला चौकोन समांतरभुज आहे हे दाखवा.",
      semi: "Set 5.1 Q5: Show that P(2,-2), Q(7,3), R(11,-1), S(6,-6) are vertices of a parallelogram.",
      en: "Set 5.1 Q5: Show that points P(2,-2), Q(7,3), R(11,-1) & S(6,-6) are vertices of a parallelogram.",
    },
    statementLatex: "\\text{Show opposite sides } PQ = RS\\;\\&\\; QR = PS",
    steps: [
      {
        hint: {
          mr: "पायरी १: PQ = √((7−2)² + (3+2)²) = √50; QR = √((11−7)² + (-1−3)²) = √32; RS = √((6−11)² + (-6+1)²) = √50; PS = √((6−2)² + (-6+2)²) = √32.",
          semi: "Step 1: PQ = √50, QR = √32, RS = √50, PS = √32!",
          en: "Compute all 4 side lengths: PQ = √50, QR = √32, RS = √50, and PS = √32.",
        },
        latex: "PQ = RS = \\sqrt{50},\\qquad QR = PS = \\sqrt{32}",
      },
      {
        hint: {
          mr: "पायरी २: संमुख भुजा समान लांबीच्या (PQ = RS आणि QR = PS) असल्याने □PQRS हा समांतरभुज चौकोन आहे!",
          semi: "Step 2: Both pairs of opposite sides are equal ⇒ □PQRS is a Parallelogram!",
          en: "Since opposite sides of □PQRS are congruent, □PQRS is a parallelogram.",
        },
        latex: "\\text{Opposite sides congruent} \\implies \\square PQRS\\text{ is a parallelogram}",
      },
    ],
    answerLatex: "PQ = RS = 5\\sqrt{2},\\; QR = PS = 4\\sqrt{2} \\implies \\text{Parallelogram}",
  },
  {
    id: "ps51-q6",
    code: "5.1 • Q6",
    category: "ps51",
    marks: 3,
    presetMode: "square-check",
    prompt: {
      mr: "सरावसंच 5.1 (6): A(-4, -7), B(-1, 2), C(8, 5) आणि D(5, -4) हे ABCD या समभुज चौकोनाचे शिरोबिंदू आहेत हे दाखवा.",
      semi: "Set 5.1 Q6: Show that A(-4,-7), B(-1,2), C(8,5), D(5,-4) are vertices of a rhombus ABCD.",
      en: "Set 5.1 Q6: Show that points A(-4,-7), B(-1,2), C(8,5), D(5,-4) form a rhombus ABCD.",
    },
    statementLatex: "\\text{Show } AB = BC = CD = DA",
    steps: [
      {
        hint: {
          mr: "पायरी १: AB = √((-1+4)² + (2+7)²) = √(9+81) = √90; BC = √(9²+3²) = √90; CD = √((-3)²+(-9)²) = √90; DA = √((-9)²+(-3)²) = √90!",
          semi: "Step 1: AB = √90, BC = √90, CD = √90, and DA = √90 (all 4 = 3√10)!",
          en: "By distance formula: AB = BC = CD = DA = √90 = 3√10.",
        },
        latex: "AB = BC = CD = DA = \\sqrt{90} = 3\\sqrt{10}",
      },
      {
        hint: {
          mr: "पायरी २: चौकोनाच्या चारही बाजू समान लांबीच्या आहेत (तसेच कर्ण AC=12√2 ≠ BD=6√2) ⇒ □ABCD हा समभुज चौकोन (Rhombus) आहे!",
          semi: "Step 2: All 4 sides are equal (while diagonals 12√2 ≠ 6√2) ⇒ ABCD is a Rhombus!",
          en: "All four sides of □ABCD are equal ⇒ ABCD is a rhombus.",
        },
        latex: "AB = BC = CD = DA \\implies \\square ABCD\\text{ is a rhombus}",
      },
    ],
    answerLatex: "\\text{All 4 sides } = 3\\sqrt{10} \\implies ABCD\\text{ is a rhombus}",
  },
  {
    id: "ps51-q7",
    code: "5.1 • Q7",
    category: "ps51",
    marks: 3,
    presetMode: "right-triangle",
    presetCoords: { x1: 1, y1: 15, x2: 7, y2: 7 },
    prompt: {
      mr: "सरावसंच 5.1 (7): जर बिंदू L(x, 7) आणि M(1, 15) यातील अंतर 10 असेल, तर x ची किंमत काढा.",
      semi: "Set 5.1 Q7: Find x if distance between L(x, 7) and M(1, 15) is 10.",
      en: "Set 5.1 Q7: Find x if distance between points L(x, 7) and M(1, 15) is 10.",
    },
    statementLatex: "LM = 10,\\quad L(x, 7),\\; M(1, 15)",
    steps: [
      {
        hint: {
          mr: "पायरी १: अंतराच्या सूत्रानुसार (1 − x)² + (15 − 7)² = 10² ⇒ (x − 1)² + 64 = 100 ⇒ (x − 1)² = 36.",
          semi: "Step 1: Square distance: (1 − x)² + 8² = 10² ⇒ (x − 1)² + 64 = 100 ⇒ (x − 1)² = 36!",
          en: "Using LM² = 10²: (1 − x)² + (15 − 7)² = 100 ⇒ (x − 1)² = 36.",
        },
        latex: "(x - 1)^2 = 100 - 64 = 36",
      },
      {
        hint: {
          mr: "पायरी २: वर्गमूळ घेऊन x − 1 = ±6 ⇒ x = 6 + 1 = 7 किंवा x = -6 + 1 = -5!",
          semi: "Step 2: Take square root: x − 1 = +6 or -6 ⇒ x = 7 or x = -5!",
          en: "Taking square roots: x − 1 = ±6 ⇒ x = 7 or x = -5.",
        },
        latex: "x - 1 = \\pm 6 \\implies x = 7 \\;\\text{or}\\; x = -5",
      },
    ],
    answerLatex: "x = 7 \\;\\text{or}\\; x = -5",
  },
  {
    id: "ps51-q8",
    code: "5.1 • Q8",
    category: "ps51",
    marks: 3,
    presetMode: "right-triangle",
    presetCoords: { x1: 1, y1: 2, x2: 1, y2: 6 },
    prompt: {
      mr: "सरावसंच 5.1 (8): A(1, 2), B(1, 6), C(1 + 2√3, 4) हे समभुज त्रिकोणाचे शिरोबिंदू आहेत हे दाखवा.",
      semi: "Set 5.1 Q8: Show that A(1, 2), B(1, 6) & C(1 + 2√3, 4) are vertices of an equilateral triangle.",
      en: "Set 5.1 Q8: Show that points A(1, 2), B(1, 6), C(1 + 2√3, 4) form an equilateral triangle.",
    },
    statementLatex: "\\text{Check if } AB = BC = AC",
    steps: [
      {
        hint: {
          mr: "पायरी १: AB = √((1−1)² + (6−2)²) = 4. नंतर BC = √((1+2√3−1)² + (4−6)²) = √((2√3)² + (-2)²) = √(12 + 4) = √16 = 4.",
          semi: "Step 1: AB = 4; BC = √((2√3)² + (-2)²) = √(12 + 4) = 4!",
          en: "AB = 4, and BC = √((2√3)² + (-2)²) = √(12 + 4) = √16 = 4.",
        },
        latex: "AB = 4,\\qquad BC = \\sqrt{12 + 4} = 4",
      },
      {
        hint: {
          mr: "पायरी २: AC = √((2√3)² + (4−2)²) = √(12 + 4) = 4. येथे AB = BC = AC = 4 ⇒ △ABC समभुज त्रिकोण आहे!",
          semi: "Step 2: AC = √(12 + 4) = 4 too! Thus AB = BC = AC = 4 ⇒ Equilateral △ABC!",
          en: "AC = √(12 + 4) = 4 as well ⇒ AB = BC = AC = 4 ⇒ Equilateral triangle.",
        },
        latex: "AC = 4 \\implies AB = BC = AC = 4\\;(\\text{Equilateral})",
      },
    ],
    answerLatex: "AB = BC = AC = 4 \\implies \\triangle ABC\\text{ is equilateral}",
  },

  // ================= ACTIVITY & SOLVED EXAMPLES (Pages 102–107) =================
  {
    id: "ex-51-act",
    code: "p.102 Activity",
    category: "examples",
    marks: 2,
    presetMode: "right-triangle",
    presetCoords: { x1: -2, y1: 2, x2: 2, y2: 3 },
    prompt: {
      mr: "कृती (पान 102, Fig. 5.6): A(2, 3), C(-2, 2) असून रेख AB ∥ Y-अक्ष व रेख CB ∥ X-अक्ष तर बिंदू B व AC ची लांबी काढा.",
      semi: "p. 102 Activity (Fig. 5.6): A(2, 3), C(-2, 2), AB ∥ Y-axis, CB ∥ X-axis → Find B & AC.",
      en: "p. 102 Activity (Fig. 5.6): Given A(2, 3), C(-2, 2) with AB ∥ Y-axis & CB ∥ X-axis, find B & AC.",
    },
    statementLatex: "AB^2 + BC^2 = AC^2,\\qquad B = (x_A, y_C)",
    steps: [
      {
        hint: {
          mr: "पायरी १: CB ∥ X-अक्ष ⇒ B चा y = 2; BA ∥ Y-अक्ष ⇒ B चा x = 2 ⇒ B = (2, 2). म्हणून AB = 3 − 2 = 1 व BC = 2 − (-2) = 4!",
          semi: "Step 1: B has (x_A, y_C) = (2, 2)! Thus AB = 3 − 2 = 1 & BC = 2 − (-2) = 4!",
          en: "y_B = 2 and x_B = 2 ⇒ B(2, 2). AB = 3 − 2 = 1 and BC = 2 − (-2) = 4.",
        },
        latex: "B(2, 2),\\quad AB = 1,\\quad BC = 4",
      },
      {
        hint: {
          mr: "पायरी २: पायथागोरस प्रमेयावरून AC² = 1² + 4² = 1 + 16 = 17 ⇒ AC = √17!",
          semi: "Step 2: AC² = 1² + 4² = 17 ⇒ AC = √17!",
          en: "AC² = 1² + 4² = 17 ⇒ AC = √17.",
        },
        latex: "AC^2 = 1 + 16 = 17 \\implies AC = \\sqrt{17}",
      },
    ],
    answerLatex: "B(2, 2),\\; AB=1,\\; BC=4,\\; AC=\\sqrt{17}",
  },
  {
    id: "ex-51-1",
    code: "p.104 Ex.1–2",
    category: "examples",
    marks: 3,
    presetMode: "collinear-test",
    prompt: {
      mr: "सोडवलेली उदा. 1 व 2 (पान 104): Ex.1: P(-1,1), Q(5,-7) मधील अंतर; Ex.2: A(-3,2), B(1,-2), C(9,-10) एकरेषीय दाखवा.",
      semi: "Solved Ex. 1 & 2 (p. 104): Ex.1: d(P(-1,1), Q(5,-7)); Ex.2: Show A(-3,2), B(1,-2), C(9,-10) are collinear.",
      en: "Solved Ex. 1 & 2 (p. 104): Distance P(-1,1) to Q(5,-7), and collinearity of A(-3,2), B(1,-2), C(9,-10).",
    },
    statementLatex: "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
    steps: [
      {
        hint: {
          mr: "उदा. 1: d(P, Q) = √((5+1)² + (-7−1)²) = √(6² + (-8)²) = √(36+64) = √100 = 10!",
          semi: "Ex. 1: d(P, Q) = √(6² + (-8)²) = √100 = 10!",
          en: "Ex. 1: d(P, Q) = √(6² + (-8)²) = √100 = 10.",
        },
        latex: "d(P, Q) = \\sqrt{36 + 64} = 10",
      },
      {
        hint: {
          mr: "उदा. 2: AB = √(16+16) = 4√2, BC = √(64+64) = 8√2, AC = √(144+144) = 12√2. कारण 4√2 + 8√2 = 12√2 ⇒ A, B, C एकरेषीय!",
          semi: "Ex. 2: AB = 4√2, BC = 8√2, AC = 12√2. Since 4√2 + 8√2 = 12√2 ⇒ Collinear!",
          en: "Ex. 2: AB = 4√2, BC = 8√2, AC = 12√2 ⇒ d(A,B) + d(B,C) = d(A,C) ⇒ Collinear.",
        },
        latex: "4\\sqrt{2} + 8\\sqrt{2} = 12\\sqrt{2} \\implies \\text{Collinear}",
      },
    ],
    answerLatex: "\\text{Ex.1: }10;\\qquad \\text{Ex.2: Collinear }(4\\sqrt{2}+8\\sqrt{2}=12\\sqrt{2})",
  },
  {
    id: "ex-51-3",
    code: "p.105 Ex.3–4",
    category: "examples",
    marks: 4,
    presetMode: "square-check",
    prompt: {
      mr: "सोडवलेली उदा. 3 व 4 (पान 105): Ex.3: P(6,-6), Q(3,-7), R(3,3) एकरेषीय नाहीत; Ex.4: (1,7),(4,2),(-1,-1),(-4,4) चौरस दाखवा.",
      semi: "Solved Ex. 3 & 4 (p. 105): Ex.3: Check P(6,-6), Q(3,-7), R(3,3); Ex.4: Prove (1,7),(4,2),(-1,-1),(-4,4) is Square.",
      en: "Solved Ex. 3 & 4 (p. 105): Non-collinear check & Square vertices proof.",
    },
    statementLatex: "\\text{Square} \\iff \\text{All 4 sides equal } \\& \\text{ Both diagonals equal}",
    steps: [
      {
        hint: {
          mr: "उदा. 3: PQ = √10, QR = √100 = 10, PR = √90. येथे (√10 + √90)² > 100 ⇒ PQ + PR ≠ QR ⇒ एकरेषीय नाहीत.",
          semi: "Ex. 3: PQ = √10, PR = √90, QR = 10. Since √10 + √90 ≠ 10 ⇒ NOT collinear!",
          en: "Ex. 3: PQ = √10, PR = √90, QR = 10 ⇒ PQ + PR > QR ⇒ Not collinear.",
        },
        latex: "\\sqrt{10} + \\sqrt{90} > \\sqrt{100} \\implies \\text{Not Collinear}",
      },
      {
        hint: {
          mr: "उदा. 4: AB = BC = CD = DA = √34 आणि कर्ण AC = BD = √68 ⇒ चारही बाजू व दोन्ही कर्ण समान ⇒ हा चौकोन चौरस आहे!",
          semi: "Ex. 4: Four sides = √34 each & both diagonals AC = BD = √68 ⇒ Square!",
          en: "Ex. 4: All four sides equal √34 and diagonals AC = BD = √68 ⇒ Square.",
        },
        latex: "AB = BC = CD = DA = \\sqrt{34},\\quad AC = BD = \\sqrt{68}",
      },
    ],
    answerLatex: "\\text{Ex.3: Not Collinear};\\quad \\text{Ex.4: Square}",
  },
  {
    id: "ex-51-5",
    code: "p.106 Ex.5–6",
    category: "examples",
    marks: 4,
    presetMode: "circumcentre",
    prompt: {
      mr: "सोडवलेली उदा. 5 व 6 (पान 106): Ex.5: Y-अक्षावरील बिंदू M(-5,-2), N(3,2) पासून समदूर; Ex.6: A(-3,-4), B(-5,0), C(3,0) चे परिकेंद्र.",
      semi: "Solved Ex. 5 & 6 (p. 106): Ex.5: Point on Y-axis equidistant from (-5,-2)&(3,2); Ex.6: Circumcentre of △ABC.",
      en: "Solved Ex. 5 & 6 (p. 106): Y-axis equidistant point & Circumcentre of △ABC.",
    },
    statementLatex: "PA^2 = PB^2 = PC^2\\;(\\text{Circumcentre } P(a, b))",
    steps: [
      {
        hint: {
          mr: "उदा. 5: P(0, y) साठी 25 + (y+2)² = 9 + (y−2)² ⇒ 29 + 4y = 13 − 4y ⇒ 8y = -16 ⇒ y = -2 ⇒ बिंदू (0, -2)!",
          semi: "Ex. 5: Let P(0, y): 25 + (y+2)² = 9 + (y−2)² ⇒ 8y = -16 ⇒ y = -2 ⇒ (0, -2)!",
          en: "Ex. 5: Equating PM² = PN² gives 8y = -16 ⇒ y = -2 ⇒ (0, -2).",
        },
        latex: "\\text{Ex.5: } 8y = -16 \\implies (0, -2)",
      },
      {
        hint: {
          mr: "उदा. 6: P(a, b) परिकेंद्र: PA²=PB² वरून a − 2b = 0 आणि PA²=PC² वरून 3a + 2b = -4 ⇒ सोडवून a = -1, b = -1/2 ⇒ (-1, -1/2)!",
          semi: "Ex. 6: PA² = PB² gives a − 2b = 0; PA² = PC² gives 3a + 2b = -4 ⇒ Adding gives 4a = -4 ⇒ (-1, -1/2)!",
          en: "Ex. 6: Solving a − 2b = 0 & 3a + 2b = -4 yields circumcentre (-1, -1/2).",
        },
        latex: "a - 2b = 0,\\; 3a + 2b = -4 \\implies \\left(-1, -\\frac{1}{2}\\right)",
      },
    ],
    answerLatex: "\\text{Ex.5: }(0, -2);\\qquad \\text{Ex.6: }\\left(-1, -\\frac{1}{2}\\right)",
  },
  {
    id: "ex-51-7",
    code: "p.107 Ex.7–8",
    category: "examples",
    marks: 3,
    presetMode: "right-triangle",
    presetCoords: { x1: 2, y1: -2, x2: -1, y2: 2 },
    prompt: {
      mr: "सोडवलेली उदा. 7 व 8 (पान 107): Ex.7: (x,y) हा (7,1),(3,5) पासून समदूर ⇒ y = x−2; Ex.8: A(2,-2), B(-1,y) मधील अंतर 5 तर y = ?",
      semi: "Solved Ex. 7 & 8 (p. 107): Ex.7: Equidistant from (7,1),(3,5) ⇒ y=x−2; Ex.8: d(A(2,-2), B(-1,y))=5 ⇒ y=?",
      en: "Solved Ex. 7 & 8 (p. 107): Equidistant relation y = x−2 & solving unknown y.",
    },
    statementLatex: "(x - 7)^2 + (y - 1)^2 = (x - 3)^2 + (y - 5)^2",
    steps: [
      {
        hint: {
          mr: "उदा. 7: दोन्ही बाजू विस्तारून -14x − 2y + 50 = -6x − 10y + 34 ⇒ -8x + 8y = -16 ⇒ x − y = 2 ⇒ y = x − 2 सिद्ध!",
          semi: "Ex. 7: Expanding AP² = BP² simplifies to -8x + 8y = -16 ⇒ x − y = 2 ⇒ y = x − 2!",
          en: "Ex. 7: Expanding (x−7)² + (y−1)² = (x−3)² + (y−5)² gives -8x + 8y = -16 ⇒ y = x − 2.",
        },
        latex: "-8x + 8y = -16 \\implies y = x - 2",
      },
      {
        hint: {
          mr: "उदा. 8: (-3)² + (y + 2)² = 5² ⇒ (y + 2)² = 16 ⇒ y + 2 = ±4 ⇒ y = 2 किंवा y = -6!",
          semi: "Ex. 8: (-3)² + (y + 2)² = 25 ⇒ (y + 2)² = 16 ⇒ y + 2 = ±4 ⇒ y = 2 or -6!",
          en: "Ex. 8: 9 + (y + 2)² = 25 ⇒ y + 2 = ±4 ⇒ y = 2 or y = -6.",
        },
        latex: "(y + 2)^2 = 16 \\implies y = 2\\;\\text{or}\\;y = -6",
      },
    ],
    answerLatex: "\\text{Ex.7: } y = x - 2;\\qquad \\text{Ex.8: } y = 2\\;\\text{or}\\; -6",
  },
];

export const COORD_M1_QUIZ: TrigQuizQuestion[] = [
  // Official Board MCQs from Problem Set 5 Q1(1–3) p. 122 + 3 Set 5.1 concept checks
  {
    id: "coo1-q1",
    question: {
      mr: "[बोर्ड संकीर्ण 5 Q1(1)] रेख AB, हा Y-अक्षाला समांतर असून A बिंदूचे निर्देशक (1, 3) आहेत तर, B बिंदूचे निर्देशक .......... असू शकतील.",
      semi: "[Official PS 5 Q1(1)] Seg AB is parallel to Y-axis and coordinates of point A are (1, 3) then coordinates of point B can be ........",
      en: "[Official PS 5 Q1(1)] Seg AB ∥ Y-axis with A(1, 3); possible coordinates of B are:",
    },
    options: [
      { label: "(3, 1)", correct: false },
      { label: "(5, 3)", correct: false },
      { label: "(3, 0)", correct: false },
      { label: "(1, -3)", correct: true },
    ],
    explanation: {
      mr: "Y-अक्षाला समांतर रेषेवरील सर्व बिंदूंचे x-निर्देशक समान असतात! A चा x = 1 असल्याने B चे निर्देशक (1, -3) असू शकतील.",
      semi: "Every point on a line parallel to Y-axis has the SAME x-coordinate (x = 1) ⇒ (1, -3)!",
      en: "Points on a vertical line (∥ Y-axis) share the same x-coordinate x = 1, so B can be (1, -3).",
    },
    explanationLatex: "\\parallel\\text{ Y-axis} \\implies x_B = x_A = 1 \\implies (1, -3)",
  },
  {
    id: "coo1-q2",
    question: {
      mr: "[बोर्ड संकीर्ण 5 Q1(2)] खालीलपैकी ........ हा बिंदू X-अक्षावर आरंभबिंदूच्या उजवीकडे आहे.",
      semi: "[Official PS 5 Q1(2)] Out of the following, point ........ lies to the right of the origin on X-axis.",
      en: "[Official PS 5 Q1(2)] Which point lies to the right of the origin on the X-axis?",
    },
    options: [
      { label: "(-2, 0)", correct: false },
      { label: "(0, 2)", correct: false },
      { label: "(2, 3)", correct: false },
      { label: "(2, 0)", correct: true },
    ],
    explanation: {
      mr: "X-अक्षावरील बिंदूचा y-निर्देशक 0 असतो आणि आरंभबिंदूच्या उजवीकडे x > 0 असतो ⇒ (2, 0)!",
      semi: "On X-axis, y = 0; right of origin means x > 0 ⇒ (2, 0)!",
      en: "On the X-axis y = 0, and right of the origin has x > 0 ⇒ (2, 0).",
    },
    explanationLatex: "y = 0\\;\\&\\; x > 0 \\implies (2, 0)",
  },
  {
    id: "coo1-q3",
    question: {
      mr: "[बोर्ड संकीर्ण 5 Q1(3)] (-3, 4) या बिंदूचे आरंभबिंदूपासून अंतर ...... आहे.",
      semi: "[Official PS 5 Q1(3)] Distance of point (-3, 4) from the origin is ......",
      en: "[Official PS 5 Q1(3)] Distance of point (-3, 4) from the origin O(0, 0) is:",
    },
    options: [
      { label: "7", correct: false },
      { label: "1", correct: false },
      { label: "5", correct: true },
      { label: "-5", correct: false },
    ],
    explanation: {
      mr: "d(O, P) = √(x² + y²) = √((-3)² + 4²) = √(9 + 16) = √25 = 5!",
      semi: "d(O, P) = √((-3)² + 4²) = √(9 + 16) = √25 = 5!",
      en: "Using d(O, P) = √(x² + y²) = √(9 + 16) = 5.",
    },
    explanationLatex: "d = \\sqrt{(-3)^2 + 4^2} = \\sqrt{25} = 5",
  },
  {
    id: "coo1-q4",
    question: {
      mr: "[सरावसंच 5.1 Q1(4) आधारित] L(5, -8) आणि M(-7, -3) या दोन बिंदूंमधील अंतर किती?",
      semi: "[Set 5.1 Q1(4) Check] What is the distance between L(5, -8) and M(-7, -3)?",
      en: "[Set 5.1 Q1(4) Check] Distance between L(5, -8) and M(-7, -3) is:",
    },
    options: [
      { label: "12", correct: false },
      { label: "13", correct: true },
      { label: "17", correct: false },
      { label: "√119", correct: false },
    ],
    explanation: {
      mr: "√((-7−5)² + (-3+8)²) = √((-12)² + 5²) = √(144 + 25) = √169 = 13!",
      semi: "√((-12)² + 5²) = √169 = 13 (5-12-13 Pythagorean Triplet)!",
      en: "√((-12)² + 5²) = √(144 + 25) = 13.",
    },
    explanationLatex: "\\sqrt{(-12)^2 + 5^2} = 13",
  },
  {
    id: "coo1-q5",
    question: {
      mr: "[सरावसंच 5.1 Q3 आधारित] A(-3, 4) आणि B(1, -4) या बिंदूंपासून समदूर असलेला X-अक्षावरील बिंदू कोणता?",
      semi: "[Set 5.1 Q3 Check] Which point on X-axis is equidistant from A(-3, 4) and B(1, -4)?",
      en: "[Set 5.1 Q3 Check] Point on X-axis equidistant from A(-3, 4) and B(1, -4) is:",
    },
    options: [
      { label: "(0, -1)", correct: false },
      { label: "(-1, 0)", correct: true },
      { label: "(1, 0)", correct: false },
      { label: "(-2, 0)", correct: false },
    ],
    explanation: {
      mr: "(x+3)² + 16 = (x−1)² + 16 ⇒ 6x + 9 = -2x + 1 ⇒ 8x = -8 ⇒ x = -1 ⇒ (-1, 0)!",
      semi: "(x+3)² + 16 = (x−1)² + 16 ⇒ 8x = -8 ⇒ x = -1 ⇒ (-1, 0)!",
      en: "Solving PA² = PB² for P(x, 0) gives 8x = -8 ⇒ (-1, 0).",
    },
    explanationLatex: "8x = -8 \\implies P(-1, 0)",
  },
  {
    id: "coo1-q6",
    question: {
      mr: "[पान 105 उदा. 4 आधारित] चौकोनाच्या चारही बाजू समान (AB=BC=CD=DA) असतील, तर तो 'चौरस' सिद्ध करण्यासाठी अजून काय समान दाखवावे लागते?",
      semi: "[Text p. 105 Ex. 4 Check] If all 4 sides of a quad are equal, what ALSO must be equal to prove it is a SQUARE?",
      en: "[Text p. 105 Ex. 4 Check] Given 4 equal sides, proving a quad is a SQUARE also requires:",
    },
    options: [
      { label: "फक्त एक कर्ण मोठा (Unequal diagonals)", correct: false },
      { label: "दोन्ही कर्ण समान लांबीचे (Diagonals AC = BD)", correct: true },
      { label: "तीन बिंदू एकरेषीय (Three collinear points)", correct: false },
      { label: "आरंभबिंदू (0, 0) वर असावा", correct: false },
    ],
    explanation: {
      mr: "केवळ चार बाजू समान असतील तर तो समभुज चौकोन (Rhombus) असतो; दोन्ही कर्ण समान असतील तरच तो चौरस (Square) ठरतो!",
      semi: "Four equal sides alone prove a Rhombus; EQUAL DIAGONALS (AC = BD) prove it is a Square!",
      en: "4 equal sides gives a Rhombus; adding congruent diagonals (AC = BD) proves it is a Square.",
    },
    explanationLatex: "\\text{4 equal sides} + (AC = BD) \\implies \\text{Square}",
  },
];
