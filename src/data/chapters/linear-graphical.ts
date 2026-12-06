import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type Alg1M2Mode =
  | "intersect-solve"
  | "axes-parallel"
  | "coincident-parallel"
  | "four-points-rule";

export interface Alg1M2Problem {
  id: string;
  code: string;
  category: "set12" | "examples";
  marks: 2 | 3 | 4;
  presetMode: Alg1M2Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALG1_M2_CONCEPTS: (ConceptStep & {
  linkedMode?: Alg1M2Mode;
})[] = [
  {
    id: "ordered-pairs-4-points",
    linkedMode: "four-points-rule",
    title: {
      mr: "१. क्रमित जोड्या व नेहमी ४ बिंदू का शोधतात? (पान ५–६, ८)",
      semi: "1. Ordered Pairs & Why Plot 4 Points (pp. 5–6, 8)",
      en: "1. Finding Integer Ordered Pairs & The 4-Point Rule",
    },
    body: {
      mr: "दोन चलांतील रेषीय समीकरणाचा आलेख नेहमी एक सरळ रेषा असतो. फक्त २ किंवा ३ बिंदू घेतल्यास एका बिंदूची चूक पकडणे कठीण असते; पण ४ बिंदू घेतल्यास ३ एकरेषीय बिंदूंवरून चुकलेला चौथा बिंदू लगेच ओळखता येतो! तसेच बिंदू सोपे पूर्णांक यावेत म्हणून x किंवा y साठी 0 व अचूक पूर्णांक निवडा (पान ८).",
      semi: "2 points can draw a wrong line if 1 has a typo; with 3 points you can't tell which one is wrong; with 4 points the 3 collinear ones immediately expose the outlier! Always pick convenient integers (p. 8), not fractions like 4/3!",
      en: "Every ordered pair (x, y) satisfying ax + by + c = 0 lies on its straight line. Calculating 4 integer ordered pairs guarantees immediate error detection.",
    },
    formulas: [
      {
        latex: "2x - y = 4 \\implies (0, -4),\\; (2, 0),\\; (3, 2),\\; (-1, -6)\\;\\text{collinear}",
      },
    ],
  },
  {
    id: "axes-parallel-lines",
    linkedMode: "axes-parallel",
    title: {
      mr: "२. अक्षांना समांतर रेषा: y = b आणि x = a (पान ६)",
      semi: "2. Lines Parallel to X-axis (y = b) & Y-axis (x = a) (p. 6)",
      en: "2. Equations of Lines Parallel to Coordinate Axes",
    },
    body: {
      mr: "0x + y = 2 म्हणजेच y = 2 मध्ये x ची किंमत कोणतीही घेतली तरी y = 2 च राहतो ⇒ याचा आलेख X-अक्षाला समांतर असतो! तसेच x + 0y = 2 म्हणजेच x = 2 चा आलेख Y-अक्षाला समांतर असतो; या दोन्ही रेषा (2, 2) मध्ये काटकोनात छेदतात.",
      semi: "For 0x + y = b (e.g. y = 2), y stays fixed for all x ⇒ Parallel to X-axis! For x + 0y = a (e.g. x = 2), x stays fixed ⇒ Parallel to Y-axis! They meet orthogonally at (a, b).",
      en: "Graph of y = b is parallel to the X-axis (distance |b|), while x = a is parallel to the Y-axis; they intersect at (a, b).",
    },
    formulas: [
      {
        latex: "y = 2\\;(\\parallel X\\text{-axis}),\\qquad x = 2\\;(\\parallel Y\\text{-axis}) \\implies \\text{meet at }(2, 2)",
      },
    ],
  },
  {
    id: "graphical-intersection",
    linkedMode: "intersect-solve",
    title: {
      mr: "३. आलेख पद्धतीने एकसामयिक समीकरणांची उकल (पान ७)",
      semi: "3. Graphical Solution = Point of Intersection (p. 7 Ex.)",
      en: "3. Solving Simultaneous Equations by Graph Intersection",
    },
    body: {
      mr: "एकाच निर्देशक पद्धतीवर (Scale 1 cm = 1 unit) दोन्ही समीकरणांचे आलेख काढा. दोन्ही रेषा ज्या सामाईक बिंदूत (x₀, y₀) छेदतात, तो बिंदू दोन्ही समीकरणांचे समाधान करतो — हीच एकमेव उकल (x, y) असते! उदा. x + y = 4 व 2x − y = 2 चा छेदनबिंदू (2, 2) आहे.",
      semi: "Plot both lines on the same XY grid using clean ordered pairs. Their common intersection point (2, 2) satisfies BOTH x + y = 4 and 2x − y = 2 simultaneously!",
      en: "When two distinct lines intersect at a single point (x₀, y₀), those coordinates form the unique common solution of the simultaneous system.",
    },
    formulas: [
      {
        latex: "x + y = 4 \\;\\cap\\; 2x - y = 2 = \\{(2, 2)\\} \\implies x = 2,\\; y = 2",
      },
    ],
  },
  {
    id: "coincident-vs-parallel",
    linkedMode: "coincident-parallel",
    title: {
      mr: "४. छेदणाऱ्या, एकरूपी (असंख्य उकली) व समांतर (उकल नाही) रेषा (पान ९–१०)",
      semi: "4. Intersecting vs Coincident (∞) vs Parallel (No Solution) (pp. 9–10)",
      en: "4. Coefficient Ratios Determining Graphical Behavior",
    },
    body: {
      mr: "दोन रेषा नेहमी एकमेकींना छेदतीलच असे नाही! जर a₁/a₂ = b₁/b₂ = c₁/c₂ (उदा. x+2y=4 व 3x+6y=12), तर आलेख एकच रेषा (एकरूपी / संपाती) येतो व असंख्य उकली असतात. जर a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (उदा. x−2y=4 व 2x−4y=12), तर रेषा समांतर असतात व एकही उकल नसते!",
      semi: "Check coefficient ratios! Unique intersection: a₁/a₂ ≠ b₁/b₂ (1 solution). Same ratios including constants a₁/a₂ = b₁/b₂ = c₁/c₂: Coincident single line (∞ solutions, p.9). Equal slope ratio but c₁/c₂ differs: Parallel lines (No solution, p.10)!",
      en: "Compare a₁/a₂, b₁/b₂, and c₁/c₂: unequal x/y ratios give 1 intersection; all 3 equal give coincident lines (∞); equal x/y ratios with unequal constants give parallel lines (no solution).",
    },
    formulas: [
      {
        latex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2} \\;(\\infty\\text{ sols}),\\qquad \\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2} \\;(\\text{Parallel, } 0\\text{ sols})",
      },
    ],
  },
];

export const ALG1_M2_PROBLEMS: Alg1M2Problem[] = [
  // ================= PRACTICE SET 1.2 (COMPLETE Q1 & Q2(1)–(6★), Page 8) =================
  {
    id: "ps12-q1",
    code: "1.2 • Q1 Table",
    category: "set12",
    marks: 3,
    presetMode: "four-points-rule",
    prompt: {
      mr: "सरावसंच 1.2 (1): x + y = 3 आणि x − y = 4 या समीकरणांचा आलेख काढण्यासाठी सारणीतील रिकाम्या चौकटी पूर्ण करा.",
      semi: "Set 1.2 Q1 Activity: Complete the ordered-pair table boxes for (I) x + y = 3 and (II) x − y = 4.",
      en: "Set 1.2 Q1: Fill the missing table boxes to prepare ordered pairs for x + y = 3 and x − y = 4.",
    },
    statementLatex: "x + y = 3,\\qquad x - y = 4",
    steps: [
      {
        hint: {
          mr: "सारणी (I) x + y = 3: (1) x = 3 ठेवू ⇒ 3 + y = 3 ⇒ y = [0], (3, 0). (2) y = 5 ठेवू ⇒ x + 5 = 3 ⇒ x = [-2], [(-2, 5)]. (3) y = 3 व (0, 3) ⇒ x = [0]!",
          semi: "Table I (x + y = 3): Col 1 ⇒ y = [0]; Col 2 (y=5) ⇒ x = [-2], point [(-2, 5)]; Col 3 (y=3, (0,3)) ⇒ x = [0]!",
          en: "For x + y = 3: (3, 0) gives y = 0; y = 5 gives x = -2 and (-2, 5); (0, 3) gives x = 0.",
        },
        latex: "x + y = 3:\\quad (3, 0),\\; (-2, 5),\\; (0, 3)",
      },
      {
        hint: {
          mr: "सारणी (II) x − y = 4: (1) y = 0 ठेवू ⇒ x − 0 = 4 ⇒ x = [4], जोड्या [(4, 0)]. (2) x = -1 ठेवू ⇒ -1 − y = 4 ⇒ y = [-5], जोड्या [(-1, -5)]. (3) (0, -4) दिलेलीच आहे!",
          semi: "Table II (x − y = 4): Col 1 (y=0) ⇒ x = [4], [(4, 0)]; Col 2 (x=-1) ⇒ y = [-5], [(-1, -5)]; Col 3 ⇒ (0, -4)!",
          en: "For x − y = 4: y = 0 gives x = 4, (4, 0); x = -1 gives y = -5, (-1, -5); and (0, -4).",
        },
        latex: "x - y = 4:\\quad (4, 0),\\; (-1, -5),\\; (0, -4)",
      },
    ],
    answerLatex: "\\text{Boxes: } (0, -2, (-2, 5), 0) \\text{ and } (4, (4, 0), -5, (-1, -5))",
  },
  {
    id: "ps12-q2-1",
    code: "1.2 • Q2(1)",
    category: "set12",
    marks: 3,
    presetMode: "intersect-solve",
    prompt: {
      mr: "सरावसंच 1.2 (2.1): आलेख पद्धतीने सोडवा: x + y = 6 ; x − y = 4.",
      semi: "Set 1.2 Q2(1): Solve graphically: x + y = 6 ; x − y = 4.",
      en: "Set 1.2 Q2(1): Find ordered pairs and solve x + y = 6 and x − y = 4 graphically.",
    },
    statementLatex: "x + y = 6,\\qquad x - y = 4",
    steps: [
      {
        hint: {
          mr: "पायरी १ (४ क्रमित जोड्या): x + y = 6 साठी (0, 6), (2, 4), (5, 1), (6, 0). तसेच x − y = 4 साठी (0, -4), (4, 0), (5, 1), (6, 2).",
          semi: "Step 1 (4 Ordered Pairs each): x+y=6 ⇒ (0,6), (2,4), (5,1), (6,0); x−y=4 ⇒ (0,-4), (4,0), (5,1), (6,2).",
          en: "Points for x + y = 6: (0, 6), (2, 4), (5, 1), (6, 0). Points for x − y = 4: (0, -4), (4, 0), (5, 1), (6, 2).",
        },
        latex: "(0,6),(2,4),(5,1),(6,0) \\quad\\cap\\quad (0,-4),(4,0),(5,1),(6,2)",
      },
      {
        hint: {
          mr: "पायरी २ (छेदनबिंदू): आलेखावर दोन्ही रेषा परस्परांना (5, 1) मध्ये छेदतात! पडताळा: 5+1=6 आणि 5−1=4 ✓.",
          semi: "Step 2 (Intersection): Both lines intersect at (5, 1)! Hence x = 5, y = 1.",
          en: "Both plotted lines intersect at (5, 1), giving solution x = 5, y = 1.",
        },
        latex: "\\text{Intersection} = (5, 1) \\implies x = 5,\\; y = 1",
      },
    ],
    answerLatex: "(x, y) = (5, 1)",
  },
  {
    id: "ps12-q2-2",
    code: "1.2 • Q2(2)",
    category: "set12",
    marks: 3,
    presetMode: "intersect-solve",
    prompt: {
      mr: "सरावसंच 1.2 (2.2): आलेख पद्धतीने सोडवा: x + y = 5 ; x − y = 3.",
      semi: "Set 1.2 Q2(2): Solve graphically: x + y = 5 ; x − y = 3.",
      en: "Set 1.2 Q2(2): Solve x + y = 5 and x − y = 3 by graphical method.",
    },
    statementLatex: "x + y = 5,\\qquad x - y = 3",
    steps: [
      {
        hint: {
          mr: "पायरी १ (४ जोड्या): x + y = 5 साठी (0, 5), (2, 3), (4, 1), (5, 0). तसेच x − y = 3 साठी (0, -3), (3, 0), (4, 1), (5, 2).",
          semi: "Step 1 (Pairs): x+y=5 ⇒ (0,5), (2,3), (4,1), (5,0); x−y=3 ⇒ (0,-3), (3,0), (4,1), (5,2).",
          en: "x + y = 5 gives (0,5), (2,3), (4,1), (5,0); x − y = 3 gives (0,-3), (3,0), (4,1), (5,2).",
        },
        latex: "(0,5),(2,3),(4,1),(5,0) \\quad\\cap\\quad (0,-3),(3,0),(4,1),(5,2)",
      },
      {
        hint: {
          mr: "पायरी २ (छेदनबिंदू): दोन्ही रेषांचा छेदनबिंदू (4, 1) येतो ⇒ x = 4, y = 1.",
          semi: "Step 2 (Intersection): Both lines cross at (4, 1) ⇒ (x, y) = (4, 1).",
          en: "Point of intersection is (4, 1); hence x = 4, y = 1.",
        },
        latex: "\\text{Intersection} = (4, 1)",
      },
    ],
    answerLatex: "(x, y) = (4, 1)",
  },
  {
    id: "ps12-q2-3",
    code: "1.2 • Q2(3)",
    category: "set12",
    marks: 3,
    presetMode: "intersect-solve",
    prompt: {
      mr: "सरावसंच 1.2 (2.3): आलेख पद्धतीने सोडवा: x + y = 0 ; 2x − y = 9.",
      semi: "Set 1.2 Q2(3): Solve graphically: x + y = 0 ; 2x − y = 9.",
      en: "Set 1.2 Q2(3): Solve x + y = 0 and 2x − y = 9 graphically.",
    },
    statementLatex: "x + y = 0,\\qquad 2x - y = 9",
    steps: [
      {
        hint: {
          mr: "पायरी १: x + y = 0 म्हणजे y = -x ⇒ जोड्या (0, 0), (1, -1), (3, -3), (-2, 2). आणि 2x − y = 9 म्हणजे y = 2x − 9 ⇒ (2, -5), (3, -3), (4, -1), (5, 1).",
          semi: "Step 1: y = -x ⇒ (0,0), (1,-1), (3,-3), (-2,2); y = 2x − 9 ⇒ (2,-5), (3,-3), (4,-1), (5,1).",
          en: "Line I (y = -x): (0,0), (1,-1), (3,-3), (-2,2). Line II (y = 2x − 9): (2,-5), (3,-3), (4,-1), (5,1).",
        },
        latex: "y = -x\\;\\text{at }(3,-3),\\qquad y = 2x - 9\\;\\text{at }(3,-3)",
      },
      {
        hint: {
          mr: "पायरी २ (छेदनबिंदू): दोन्ही रेषा चौथ्या चरणात (3, -3) बिंदूत छेदतात ⇒ उकल (3, -3)!",
          semi: "Step 2: Lines intersect in Quadrant IV at (3, -3) ⇒ x = 3, y = -3!",
          en: "Intersection in Quadrant IV is (3, -3); hence x = 3, y = -3.",
        },
        latex: "3 + (-3) = 0,\\quad 2(3) - (-3) = 9 \\implies (x, y) = (3, -3)",
      },
    ],
    answerLatex: "(x, y) = (3, -3)",
  },
  {
    id: "ps12-q2-4",
    code: "1.2 • Q2(4)",
    category: "set12",
    marks: 3,
    presetMode: "intersect-solve",
    prompt: {
      mr: "सरावसंच 1.2 (2.4): आलेख पद्धतीने सोडवा: 3x − y = 2 ; 2x − y = 3.",
      semi: "Set 1.2 Q2(4): Solve graphically: 3x − y = 2 ; 2x − y = 3.",
      en: "Set 1.2 Q2(4): Solve 3x − y = 2 and 2x − y = 3 graphically.",
    },
    statementLatex: "3x - y = 2,\\qquad 2x - y = 3",
    steps: [
      {
        hint: {
          mr: "पायरी १: y = 3x − 2 साठी (-1, -5), (0, -2), (1, 1), (2, 4). आणि y = 2x − 3 साठी (-1, -5), (0, -3), (1, -1), (3, 3).",
          semi: "Step 1: y = 3x − 2 ⇒ (-1,-5), (0,-2), (1,1), (2,4); y = 2x − 3 ⇒ (-1,-5), (0,-3), (1,-1), (3,3).",
          en: "Points on 3x−y=2: (-1,-5), (0,-2), (1,1), (2,4). Points on 2x−y=3: (-1,-5), (0,-3), (1,-1), (3,3).",
        },
        latex: "y = 3x - 2,\\qquad y = 2x - 3",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही रेषा तिसऱ्या चरणात (-1, -5) वर छेदतात! पडताळा: 3(-1)−(-5)=2, 2(-1)−(-5)=3 ✓.",
          semi: "Step 2: Both lines meet in Quadrant III at (-1, -5) ⇒ (x, y) = (-1, -5)!",
          en: "Lines meet in Quadrant III at (-1, -5), giving solution x = -1, y = -5.",
        },
        latex: "3(-1) - (-5) = 2,\\quad 2(-1) - (-5) = 3 \\implies (-1, -5)",
      },
    ],
    answerLatex: "(x, y) = (-1, -5)",
  },
  {
    id: "ps12-q2-5",
    code: "1.2 • Q2(5)",
    category: "set12",
    marks: 4,
    presetMode: "four-points-rule",
    prompt: {
      mr: "सरावसंच 1.2 (2.5): आलेख पद्धतीने सोडवा: 3x − 4y = -7 ; 5x − 2y = 0.",
      semi: "Set 1.2 Q2(5): Solve graphically (Fractional Y Alert!): 3x − 4y = -7 ; 5x − 2y = 0.",
      en: "Set 1.2 Q2(5): Plot integer ordered pairs for 3x − 4y = -7 and 5x − 2y = 0 to find intersection.",
    },
    statementLatex: "3x - 4y = -7,\\qquad 5x - 2y = 0",
    steps: [
      {
        hint: {
          mr: "पायरी १ (पूर्णांक जोड्या निवडा): 3x − 4y = -7 साठी y = (3x+7)/4 ⇒ x = -5, -1, 3, 7 घ्या ⇒ (-5, -2), (-1, 1), (3, 4), (7, 7) सर्व अचूक पूर्णांक! आणि 5x − 2y = 0 साठी (0, 0), (2, 5), (-2, -5), (4, 10).",
          semi: "Step 1 (Choose integer points!): For 3x−4y=-7 pick x=-5,-1,3,7 ⇒ (-5,-2), (-1,1), (3,4), (7,7). For 5x−2y=0 ⇒ (-2,-5), (0,0), (2,5), (4,10).",
          en: "3x − 4y = -7 clean points: (-5,-2), (-1,1), (3,4), (7,7). 5x − 2y = 0 points: (-2,-5), (0,0), (2,5), (4,10).",
        },
        latex: "y = \\frac{3x+7}{4} \\text{ at } (-1,1),(3,4);\\quad y = \\frac{5}{2}x \\text{ at } (0,0),(2,5)",
      },
      {
        hint: {
          mr: "पायरी २ (दशांश छेदनबिंदू!): आलेखावर दोन्ही रेषा x = 1 आणि y = 2 आणि 3 च्या बरोबर मधोमध y = 2.5 (= 5/2) वर छेदतात! पडताळा: 3(1)−4(2.5) = -7, 5(1)−2(2.5) = 0.",
          semi: "Step 2 (Half-unit Intersection!): Both plotted lines cross neatly halfway at (1, 2.5) = (1, 5/2)!",
          en: "On the graph paper, the lines intersect at x = 1 and y = 2.5 (5 mm mark between 2 and 3).",
        },
        latex: "\\text{Intersection} = (1, 2.5) = \\left(1, \\frac{5}{2}\\right)",
      },
    ],
    answerLatex: "(x, y) = (1, 2.5)\\;\\;\\text{or}\\;\\;\\left(1, \\frac{5}{2}\\right)",
  },
  {
    id: "ps12-q2-6",
    code: "1.2 • Q2(6)★",
    category: "set12",
    marks: 4,
    presetMode: "intersect-solve",
    prompt: {
      mr: "सरावसंच 1.2 (2.6★ बोर्ड स्टार): आलेख पद्धतीने सोडवा: 2x − 3y = 4 ; 3y − x = 4.",
      semi: "Set 1.2 Q2(6)★: Solve graphically: 2x − 3y = 4 ; 3y − x = 4.",
      en: "Set 1.2 Q2(6)★: Solve the simultaneous equations 2x − 3y = 4 and 3y − x = 4 graphically.",
    },
    statementLatex: "2x - 3y = 4,\\qquad 3y - x = 4",
    steps: [
      {
        hint: {
          mr: "पायरी १ (2x − 3y = 4 साठी y सम संख्या घ्या): y = 0 ⇒ (2, 0); y = 2 ⇒ (5, 2); y = 4 ⇒ (8, 4); y = -2 ⇒ (-1, -2).",
          semi: "Step 1 (Pick even y in 2x−3y=4): (-1, -2), (2, 0), (5, 2), and (8, 4) — keep X-axis up to +8!",
          en: "For 2x − 3y = 4 (x = (4 + 3y)/2): (-1, -2), (2, 0), (5, 2), (8, 4).",
        },
        latex: "x = \\frac{4 + 3y}{2}:\\; (-1,-2),\\;(2,0),\\;(5,2),\\;(8,4)",
      },
      {
        hint: {
          mr: "पायरी २ (3y − x = 4 म्हणजे x = 3y − 4): y = 0 ⇒ (-4, 0); y = 1 ⇒ (-1, 1); y = 2 ⇒ (2, 2); y = 4 ⇒ (8, 4)! दोन्ही रेषा (8, 4) वर छेदतात!",
          semi: "Step 2 (3y − x = 4 ⇒ x = 3y − 4): (-4, 0), (-1, 1), (2, 2), (8, 4)! Both meet cleanly at (8, 4)!",
          en: "For 3y − x = 4 (x = 3y − 4): (-4,0), (-1,1), (2,2), (8,4). Intersection is (8, 4).",
        },
        latex: "2(8) - 3(4) = 4,\\quad 3(4) - 8 = 4 \\implies (x, y) = (8, 4)",
      },
    ],
    answerLatex: "(x, y) = (8, 4)",
  },

  // ================= TEXTBOOK EXAMPLES & ACTIVITIES (Pages 5–10) =================
  {
    id: "alg1-m2-ex-p5",
    code: "p.5 Ex. 2x−y=4",
    category: "examples",
    marks: 2,
    presetMode: "four-points-rule",
    prompt: {
      mr: "पान ५ उदाहरण: 2x − y = 4 या समीकरणाचा आलेख काढण्यासाठी ४ क्रमित जोड्या व अक्षावरील छेदनबिंदू पाहा.",
      semi: "Page 5 Recall Example: Draw the graph of 2x − y = 4 using x = 0 and y = 0 shortcuts.",
      en: "Page 5 Example: Plot 2x − y = 4 with 4 ordered pairs (0,-4), (2,0), (3,2), (-1,-6).",
    },
    statementLatex: "2x - y = 4 \\implies y = 2x - 4",
    steps: [
      {
        hint: {
          mr: "x = 0 घेतल्यास y = -4 ⇒ (0, -4); आणि y = 0 घेतल्यास x = 2 ⇒ (2, 0). आणखी जोड्या: x = 3 ⇒ (3, 2), x = -1 ⇒ (-1, -6).",
          semi: "x=0 gives Y-intercept (0, -4); y=0 gives X-intercept (2, 0). Extra check points: (3, 2) and (-1, -6).",
          en: "Take x=0 -> (0,-4), y=0 -> (2,0), x=3 -> (3,2), x=-1 -> (-1,-6).",
        },
        latex: "(0, -4),\\; (2, 0),\\; (3, 2),\\; (-1, -6)",
      },
      {
        hint: {
          mr: "सर्व ४ बिंदू एकाच सरळ रेषेवर येतात; त्यातून जाणारी रेषा हाच 2x − y = 4 चा आलेख आहे!",
          semi: "All 4 points lie on one straight line on the XY plane (Scale: 1 cm = 1 unit).",
          en: "All 4 plotted points are collinear, defining the unique line 2x − y = 4.",
        },
        latex: "\\text{Scale: } 1\\text{ cm} = 1\\text{ unit on both axes}",
      },
    ],
    answerLatex: "(0,-4),\\;(2,0),\\;(3,2),\\;(-1,-6)\\text{ collinear on }2x - y = 4",
  },
  {
    id: "alg1-m2-ex-p7",
    code: "p.7 Solved Ex.",
    category: "examples",
    marks: 3,
    presetMode: "intersect-solve",
    prompt: {
      mr: "पान ७ सोडवलेले उदाहरण: x + y = 4 आणि 2x − y = 2 आलेख व निरसन दोन्ही पद्धतींनी सोडवून पडताळा घ्या.",
      semi: "Page 7 Solved Ex.: Solve x + y = 4 & 2x − y = 2 graphically and verify by elimination.",
      en: "Page 7 Solved Ex.: Plot x + y = 4 & 2x − y = 2 to find intersection (2, 2) and verify algebraically.",
    },
    statementLatex: "x + y = 4,\\qquad 2x - y = 2",
    steps: [
      {
        hint: {
          mr: "x+y=4: (-1,5), (4,0), (1,3), (6,-2) आणि 2x−y=2: (0,-2), (1,0), (3,4), (-1,-4). दोन्ही रेषा (2, 2) मध्ये छेदतात!",
          semi: "Graph: x+y=4 passes (-1,5), (4,0), (1,3), (6,-2); 2x−y=2 passes (0,-2), (1,0), (3,4), (-1,-4). They meet at (2, 2)!",
          en: "Both lines intersect at (2, 2) on the coordinate plane.",
        },
        latex: "\\text{Graph Intersection} = (2, 2)",
      },
      {
        hint: {
          mr: "निरसन पडताळा: (I) + (II) बेरीज ⇒ 3x = 6 ⇒ x = 2; आणि 2 + y = 4 ⇒ y = 2. आलेख व निरसन उकल तंतोतंत समान!",
          semi: "Elimination check: (x+y) + (2x−y) = 4+2 ⇒ 3x = 6 ⇒ x = 2, y = 2 ✓.",
          en: "Elimination check: 3x = 6 ⇒ x = 2, y = 2 (matches graph!).",
        },
        latex: "3x = 6 \\implies x = 2,\\; y = 2",
      },
    ],
    answerLatex: "(x, y) = (2, 2)",
  },
  {
    id: "alg1-m2-act-p8",
    code: "p.8 Act. I–II",
    category: "examples",
    marks: 3,
    presetMode: "four-points-rule",
    prompt: {
      mr: "पान ८ कृती I व II: x − y = 1 आणि 5x − 3y = 1 च्या सारण्या पूर्ण करून आलेख व निरसन उकल पडताळा.",
      semi: "Page 8 Activity I–II: Complete tables for x − y = 1 & 5x − 3y = 1 and check common solution.",
      en: "Page 8 Activity I–II: Fill ordered-pair tables for x − y = 1 and 5x − 3y = 1, then find common intersection.",
    },
    statementLatex: "x - y = 1,\\qquad 5x - 3y = 1",
    steps: [
      {
        hint: {
          mr: "x − y = 1 सारणी: x=0 ⇒ (0, -1); y=0 ⇒ (1, 0); x=3 ⇒ (3, 2); y=-3 ⇒ (-2, -3). तसेच 5x − 3y = 1 सारणी: x=2 ⇒ (2, 3); y=8 ⇒ (5, 8); y=-2 ⇒ (-1, -2); x=-4 ⇒ (-4, -7).",
          semi: "x−y=1: (0,-1), (1,0), (3,2), (-2,-3); 5x−3y=1: (2,3), (5,8), (-1,-2), (-4,-7).",
          en: "Table 1: (0,-1), (1,0), (3,2), (-2,-3). Table 2: (2,3), (5,8), (-1,-2), (-4,-7).",
        },
        latex: "x-y=1:\\; (-1,-2) \\text{ also satisfies } 5(-1)-3(-2)=1",
      },
      {
        hint: {
          mr: "निरसन पडताळा (Activity II): 3x − 3y = 3 आणि 5x − 3y = 1 ची वजाबाकी ⇒ 2x = -2 ⇒ x = -1, y = -2!",
          semi: "Elimination Check (Activity II): (5x−3y) − (3x−3y) = 1 − 3 ⇒ 2x = -2 ⇒ (-1, -2)!",
          en: "By elimination: 2x = -2 ⇒ x = -1, y = -2 ⇒ (-1, -2).",
        },
        latex: "2x = -2 \\implies x = -1,\\; y = -2",
      },
    ],
    answerLatex: "(x, y) = (-1, -2)",
  },
  {
    id: "alg1-m2-coinc-par",
    code: "pp.9–10 Special",
    category: "examples",
    marks: 3,
    presetMode: "coincident-parallel",
    prompt: {
      mr: "पान ९–१० विशेष प्रकार: संपाती (x+2y=4; 3x+6y=12) विरुद्ध समांतर (x−2y=4; 2x−4y=12) आलेख व सहगुणक गुणोत्तरे.",
      semi: "Pages 9–10 Special Cases: Coincident lines (x+2y=4, 3x+6y=12) vs Parallel lines (x−2y=4, 2x−4y=12).",
      en: "Pages 9–10 Investigation: Compare infinite-solution coincident lines vs zero-solution parallel lines.",
    },
    statementLatex: "(A)\\;x+2y=4,\\; 3x+6y=12 \\qquad (B)\\;x-2y=4,\\; 2x-4y=12",
    steps: [
      {
        hint: {
          mr: "पान ९ (संपाती रेषा): 1/3 = 2/6 = 4/12 (= 1/3) ⇒ दोन्ही समीकरणे एकच रेषा देतात! रेषेवरील प्रत्येक बिंदू ही उकल ⇒ असंख्य उकली.",
          semi: "Page 9 (Coincident): a₁/a₂ = b₁/b₂ = c₁/c₂ = 1/3 ⇒ BOTH plot onto the EXACT same line ⇒ Infinitely many solutions!",
          en: "When a₁/a₂ = b₁/b₂ = c₁/c₂, the graphs coincide into one single line (infinite solutions).",
        },
        latex: "\\frac{1}{3} = \\frac{2}{6} = \\frac{4}{12} \\implies \\text{Same Line (}\\infty\\text{ solutions)}",
      },
      {
        hint: {
          mr: "पान १० (समांतर रेषा): 1/2 = -2/-4 (= 1/2), पण ≠ 4/12 (= 1/3) ⇒ दोन्ही रेषा समांतर असून कधीच छेदत नाहीत ⇒ एकही उकल नाही (∅)!",
          semi: "Page 10 (Parallel): a₁/a₂ = b₁/b₂ = 1/2 ≠ c₁/c₂ = 1/3 ⇒ Parallel lines never intersect ⇒ NO solution!",
          en: "For x−2y=4 and 2x−4y=12: 1/2 = -2/-4 ≠ 4/12 ⇒ Parallel lines with no common solution.",
        },
        latex: "\\frac{1}{2} = \\frac{-2}{-4} \\neq \\frac{4}{12} \\implies \\text{Parallel Lines (No solution)}",
      },
    ],
    answerLatex: "\\text{Coincident } (\\infty) \\;\\text{ vs }\\; \\text{Parallel } (\\text{No solution})",
  },
];

export const ALG1_M2_QUIZ: TrigQuizQuestion[] = [
  {
    id: "alg1-m2-q1",
    question: {
      mr: "[संकीर्ण 1 Q1(1) पान २७] 4x + 5y = 19 चा आलेख काढण्यासाठी x = 1 असताना y ची किंमत किती?",
      semi: "[PS 1 Q1(1) p.27] To draw the graph of 4x + 5y = 19, find y when x = 1:",
      en: "[Problem Set 1 Q1(1)] To draw graph of 4x + 5y = 19, find y when x = 1:",
    },
    options: [
      { label: "4", correct: false },
      { label: "3", correct: true },
      { label: "2", correct: false },
      { label: "-3", correct: false },
    ],
    explanation: {
      mr: "x = 1 ठेवल्यास 4(1) + 5y = 19 ⇒ 5y = 15 ⇒ y = 3!",
      semi: "Put x = 1: 4(1) + 5y = 19 ⇒ 5y = 15 ⇒ y = 3!",
      en: "4(1) + 5y = 19 ⇒ 5y = 15 ⇒ y = 3.",
    },
    explanationLatex: "4(1) + 5y = 19 \\implies 5y = 15 \\implies y = 3",
  },
  {
    id: "alg1-m2-q2",
    question: {
      mr: "[पान ६ नियम] x + 0y = -5 म्हणजेच x = -5 या समीकरणाचा आलेख खालीलपैकी कसा असतो?",
      semi: "[Page 6 Rule] The graph of x + 0y = -5 (i.e. x = -5) is:",
      en: "[Page 6 Rule] What is the orientation of the graph of x = -5?",
    },
    options: [
      { label: "Parallel to X-axis (X-अक्षाला समांतर)", correct: false },
      { label: "Parallel to Y-axis (Y-अक्षाला समांतर)", correct: true },
      { label: "Passes through origin O(0,0)", correct: false },
      { label: "Curved parabola", correct: false },
    ],
    explanation: {
      mr: "x = -5 मध्ये y ची किंमत कोणतीही घेतली तरी x नेहमी -5 राहतो ⇒ रेषा Y-अक्षाला समांतर (5 एकक डावीकडे) असते!",
      semi: "For any y, x stays fixed at -5 ⇒ Vertical line parallel to the Y-axis!",
      en: "Every point has x-coordinate -5, forming a vertical line parallel to the Y-axis.",
    },
    explanationLatex: "x + 0y = -5 \\implies \\text{Always } x = -5 \\;(\\parallel Y\\text{-axis})",
  },
  {
    id: "alg1-m2-q3",
    question: {
      mr: "[पान ९ चर्चा] x + 2y = 4 आणि 3x + 6y = 12 या समीकरणांचे आलेख कसे येतात व त्यांना किती उकली असतात?",
      semi: "[Page 9 Check] What are the graphs and solutions of x + 2y = 4 and 3x + 6y = 12?",
      en: "[Page 9 Check] Graphs of x + 2y = 4 and 3x + 6y = 12 have:",
    },
    options: [
      { label: "Intersecting lines (Only 1 solution)", correct: false },
      { label: "Parallel lines (No solution)", correct: false },
      { label: "Coincident / Single line (Infinite solutions)", correct: true },
      { label: "Only 2 solutions", correct: false },
    ],
    explanation: {
      mr: "1/3 = 2/6 = 4/12 असल्यामुळे दोन्ही समीकरणांची एकच संपाती रेषा येते आणि असंख्य उकली मिळतात!",
      semi: "Since 1/3 = 2/6 = 4/12, both equations represent the exact same line ⇒ infinitely many solutions!",
      en: "Equal ratios a₁/a₂ = b₁/b₂ = c₁/c₂ produce coincident lines with infinitely many solutions.",
    },
    explanationLatex: "\\frac{1}{3} = \\frac{2}{6} = \\frac{4}{12} \\implies \\text{Coincident (}\\infty\\text{)}",
  },
  {
    id: "alg1-m2-q4",
    question: {
      mr: "[पान १० नियम] x − 2y = 4 व 2x − 4y = 12 मध्ये 1/2 = -2/-4 ≠ 4/12 आहे; या रेषांचा प्रकार कोणता?",
      semi: "[Page 10 Check] For x − 2y = 4 and 2x − 4y = 12, 1/2 = -2/-4 ≠ 4/12. How do their graphs look?",
      en: "[Page 10 Check] Since a₁/a₂ = b₁/b₂ ≠ c₁/c₂ for x − 2y = 4 & 2x − 4y = 12, the lines are:",
    },
    options: [
      { label: "Parallel lines (0 solutions)", correct: true },
      { label: "Coincident lines (∞ solutions)", correct: false },
      { label: "Perpendicular at (2, 0)", correct: false },
      { label: "Intersecting at (0, 2)", correct: false },
    ],
    explanation: {
      mr: "x व y च्या सहगुणकांचे गुणोत्तर समान (1/2) पण स्थिरपदाचे वेगळे (1/3) असेल तर रेषा समांतर असतात व एकही उकल नसते!",
      semi: "Equal x/y ratios (1/2) but unequal constant ratio (4/12 = 1/3) means parallel lines with NO solution!",
      en: "Equal coefficient ratios with unequal constant ratios define parallel lines.",
    },
    explanationLatex: "\\frac{1}{2} = \\frac{-2}{-4} \\neq \\frac{4}{12} \\implies \\text{Parallel (No solution)}",
  },
  {
    id: "alg1-m2-q5",
    question: {
      mr: "[पान ६ तर्क] रेषेचा आलेख काढताना २ किंवा ३ पेक्षा नेहमी ४ क्रमित जोड्या का काढणे हिताचे असते?",
      semi: "[Page 6 Reasoning] Why is it best practice to plot 4 ordered pairs instead of 2 or 3?",
      en: "[Page 6 Reasoning] Why calculate 4 ordered pairs to draw a linear equation graph?",
    },
    options: [
      { label: "Because a straight line needs 4 intercepts", correct: false },
      { label: "1 wrong point is instantly exposed by the 3 collinear ones", correct: true },
      { label: "Because linear equations have degree 4", correct: false },
      { label: "To curve the straight line", correct: false },
    ],
    explanation: {
      mr: "३ बिंदू घेतल्यास १ चुकलेला बिंदू कोणता हे लगेच कळत नाही; पण ४ पैकी ३ एकरेषीय असल्याने चुकलेला चौथा बिंदू चटकन ओळखता येतो!",
      semi: "With 4 points, if 1 is miscalculated, the other 3 stay collinear so the outlier is spotted immediately!",
      en: "Three collinear points immediately expose a single erroneous fourth point.",
    },
    explanationLatex: "4\\text{ points} \\implies 3\\text{ collinear confirm the true line}",
  },
  {
    id: "alg1-m2-q6",
    question: {
      mr: "[सरावसंच 1.2 Q2(6★)] 2x − 3y = 4 आणि 3y − x = 4 या रेषांचा छेदनबिंदू कोणता?",
      semi: "[Set 1.2 Q2(6)★] Where do 2x − 3y = 4 and 3y − x = 4 intersect graphically?",
      en: "[Set 1.2 Q2(6)★] Solution (x, y) of 2x − 3y = 4 and 3y − x = 4 is:",
    },
    options: [
      { label: "(4, 8)", correct: false },
      { label: "(8, 4)", correct: true },
      { label: "(2, 0)", correct: false },
      { label: "(-1, 1)", correct: false },
    ],
    explanation: {
      mr: "2(8) − 3(4) = 16 − 12 = 4 आणि 3(4) − 8 = 12 − 8 = 4 ⇒ छेदनबिंदू (8, 4)!",
      semi: "Check (8, 4): 2(8) − 3(4) = 4 and 3(4) − 8 = 4 ⇒ Intersection is (8, 4)!",
      en: "Adding 2x − 3y = 4 and -x + 3y = 4 gives x = 8, then 3y = 12 ⇒ y = 4.",
    },
    explanationLatex: "(2x - 3y) + (-x + 3y) = 4 + 4 \\implies x = 8,\\; y = 4",
  },
];
