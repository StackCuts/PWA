import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export interface AlgCh1ModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  href: string;
  isReady: boolean;
}

export type Alg1M1Mode =
  | "balance-cancel"
  | "swapped-trick"
  | "substitution-flow"
  | "linear-test";

export interface Alg1M1Problem {
  id: string;
  code: string;
  category: "set11" | "examples";
  marks: 2 | 3 | 4;
  presetMode: Alg1M1Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALGEBRA_CH1_STORY_SLIDES: {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  line: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
}[] = [
  {
    id: "alg1-story-1",
    tag: {
      mr: "प्रसंग १ • तराजू संतुलन (1.1)",
      semi: "Scene 1 • 3D Equation Balance Scale",
      en: "Scene 1 • Balance Elimination (pp. 1–5)",
    },
    title: {
      mr: "समान चलांची जोड विरुद्ध चिन्हांनी रद्द होते!",
      semi: "Match a coefficient pair → cancel y in 1 step!",
      en: "Equate Coefficients or Add Swapped Pairs",
    },
    line: {
      mr: "जर 5x−3y=8 आणि 3x+y=2 असतील, तर दुसऱ्या समीकरणास 3 ने गुणून −3y आणि +3y शून्य जोडी बनते. तर 99x+101y वर गुणाकार न करता फक्त बेरीज व वजाबाकी करा!",
      semi: "Two 3D balance beams show how +3y and −3y cancel to 0! And for swapped pairs like 99x+101y, just Add once & Subtract once!",
      en: "Multiply one balance beam to create zero-pairs (+3y − 3y = 0), or add & subtract directly when x and y coefficients swap.",
    },
    ctaLabel: {
      mr: "M1: निरसन पद्धती शिका",
      semi: "Launch M1 Elimination",
      en: "Start M1 Elimination",
    },
    ctaHref: "/books/algebra/linear-equations/elimination-basics/",
  },
  {
    id: "alg1-story-2",
    tag: {
      mr: "प्रसंग २ • रेषा छेदन व क्रेमर स्तंभ",
      semi: "Scene 2 • Line Intersection & Determinants",
      en: "Scene 2 • Graphs & Cramer's Rule (pp. 5–16)",
    },
    title: {
      mr: "आलेख छेदनबिंदू व D, Dx, Dy ची जादू!",
      semi: "Where Two Lines Meet = Cramer Ratio (Dx/D, Dy/D)!",
      en: "Same Solution via Graph Intersection or Cramer Columns",
    },
    line: {
      mr: "प्रत्येक रेषीय समीकरण एक सरळ रेषा दर्शवते. दोन्ही रेषांचा छेदनबिंदू (x, y) म्हणजेच क्रेमरच्या निश्चयक पद्धतीने मिळणारे (Dx/D, Dy/D) मूल्य!",
      semi: "Plot 4 ordered pairs for each equation to locate intersection (x, y) — or swap column c into D directly via Cramer's determinant rule!",
      en: "Intersecting lines cross at the unique solution (x, y), matching Gabriel Cramer's 2×2 determinant ratios ad − bc.",
    },
    ctaLabel: {
      mr: "प्रकरण १ गेम खेळा",
      semi: "Play Speed Sprint",
      en: "Play Ch. 1 Challenge",
    },
    ctaHref: "#challenge",
  },
  {
    id: "alg1-story-3",
    tag: {
      mr: "प्रसंग ३ • अपूर्णांक रूपांतर व शाब्दिक गणित",
      semi: "Scene 3 • 1/x → m Substitution & Boat/Speed Models",
      en: "Scene 3 • Reducible Equations & Applications",
    },
    title: {
      mr: "छेदातील 1/x व प्रवाहातील नावेचा वेग (x ± y)!",
      semi: "Swap 1/x → m cleanly, and model Downstream (x+y) vs Upstream (x−y)!",
      en: "Linearize Fractional Pairs & Word Problems",
    },
    line: {
      mr: "4/x + 5/y = 7 सारखी अपूर्णांकीय समीकरणे 1/x = m मानून रेषीय होतात; तर नाव, घड्याळ विक्री व नोटांचे शाब्दिक प्रश्न सहज सुटतात.",
      semi: "Transform fractional denominators into clean linear blocks, then solve upstream/downstream speed, digits, and profit problems.",
      en: "Substitute m = 1/x and n = 1/y to linearize non-linear equations, then tackle word problems in Sets 1.4, 1.5 & Problem Set 1.",
    },
    ctaLabel: {
      mr: "निर्णय तक्ता पहा",
      semi: "View Method Sheet",
      en: "Open Algebra Sheet",
    },
    ctaHref: "#formulas",
  },
];

export const ALGEBRA_CH1_MODULES: AlgCh1ModuleMeta[] = [
  {
    id: "elimination-basics",
    number: 1,
    title: {
      mr: "निरसन व अदलाबदल सहगुणक पद्धती (1.1)",
      semi: "Elimination, Substitution & Swapped Trick (Set 1.1)",
      en: "Linear Form, Elimination & Practice Set 1.1",
    },
    subtitle: {
      mr: "सामान्यरूप ax+by+c=0, लोप पद्धत, कृती व सरावसंच 1.1 (Q1–Q2)",
      semi: "General Form Table (p.1), Cancellation, Swapped x/y & Set 1.1",
      en: "3D Equation Balance Scale + Complete Practice Set 1.1",
    },
    pagesRef: "Pages 1–5",
    href: "/books/algebra/linear-equations/elimination-basics/",
    isReady: true,
  },
  {
    id: "graphical-method",
    number: 2,
    title: {
      mr: "आलेख पद्धती व रेषा प्रकार (1.2)",
      semi: "Graphical Method & Line Conditions (Set 1.2)",
      en: "Graphical Solution & Practice Set 1.2",
    },
    subtitle: {
      mr: "४ क्रमित जोड्या, एकच/समांतर रेषा (p.9–10) व सरावसंच 1.2 (Q1–Q2(6★))",
      semi: "4 Ordered Pairs, Axes-Parallel Lines & Complete Set 1.2",
      en: "Interactive XY Graph Intersection & Set 1.2 Q1–Q2(6★)",
    },
    pagesRef: "Pages 5–10",
    href: "/books/algebra/linear-equations/graphical-method/",
    isReady: false,
  },
  {
    id: "cramer-determinants",
    number: 3,
    title: {
      mr: "निश्चयक व क्रेमरची पद्धती (1.3)",
      semi: "Determinants & Cramer's Rule (Set 1.3)",
      en: "2×2 Determinants & Cramer's Rule (Set 1.3)",
    },
    subtitle: {
      mr: "निश्चयक किंमत ad−bc, D, Dx, Dy स्तंभ व सरावसंच 1.3 (Q1–Q3)",
      semi: "Determinant ad − bc, Column Swaps D, Dx, Dy & Set 1.3",
      en: "3D Matrix Columns + Complete Practice Set 1.3",
    },
    pagesRef: "Pages 10–16",
    href: "/books/algebra/linear-equations/cramer-determinants/",
    isReady: false,
  },
  {
    id: "reducible-applications",
    number: 4,
    title: {
      mr: "रूपांतरण (1.4), उपयोजन (1.5) व संकीर्ण १",
      semi: "Reducible Equations, Word Problems & Problem Set 1",
      en: "Sets 1.4, 1.5 & Complete Problem Set 1 (Q1–Q7★)",
    },
    subtitle: {
      mr: "1/x=m रूपांतरण, वेग/वय प्रश्न (1.5) व अधिकृत संकीर्ण 1 (Q1–Q7★)",
      semi: "1/x Substitution (1.4), Applications (1.5) & PS 1 Q1–Q7★",
      en: "Substitution Gate, Boat/Speed Sim & Problem Set 1",
    },
    pagesRef: "Pages 16–29",
    href: "/books/algebra/linear-equations/reducible-applications/",
    isReady: false,
  },
];

export const ALG1_M1_CONCEPTS: (ConceptStep & {
  linkedMode?: Alg1M1Mode;
})[] = [
  {
    id: "general-form-degree",
    linkedMode: "linear-test",
    title: {
      mr: "१. दोन चलांतील रेषीय समीकरण: सामान्यरूप व अटी (पान १)",
      semi: "1. Standard Form ax + by + c = 0 & Degree-1 Test (p. 1 Table)",
      en: "1. Definition & Validity Conditions for Two-Variable Linear Equation",
    },
    body: {
      mr: "दोन चले आणि चल असलेल्या प्रत्येक पदाची कोटी नेमकी 1 असेल तरच समीकरण रेषीय असते! महत्वाच्या ३ अटी: (i) कोणतीही वर्ग/x·y/छेदात चल असलेली पदे नकोत, (ii) दोन्ही चलांचे सहगुणक a आणि b एकाच वेळी शून्य नसतात, पण कोणताही एक (0x किंवा 0y) असल्यास ते एका चलातील होते!",
      semi: "Look carefully at the p. 1 Activity table traps! Must have BOTH variables non-zero (a ≠ 0 and b ≠ 0), degree strictly 1 (NO x², NO 4xy, NO 4/x in denominator)!",
      en: "In ax + by + c = 0, a, b, c ∈ ℝ, a and b are not zero simultaneously, every variable term has degree 1 (unlike 3x², 4/x, or 4xy), and both variables actually appear with non-zero coefficients.",
    },
    formulas: [
      {
        latex: "ax + by + c = 0,\\qquad \\text{deg}(\\text{each variable term}) = 1,\\;\\; a \\neq 0,\\; b \\neq 0",
      },
    ],
  },
  {
    id: "method1-elimination",
    linkedMode: "balance-cancel",
    title: {
      mr: "२. निरसन (लोप) पद्धत: विरुद्ध सहगुणक बनवणे (पान २, उदा. १)",
      semi: "2. Elimination Method (Method I): Create Zero-Pairs (p. 2 Ex. 1)",
      en: "2. Solving by Eliminating One Variable (Coefficient Balancing)",
    },
    body: {
      mr: "5x − 3y = 8 व 3x + y = 2 मध्ये दोन्ही समीकरणांतील एका चलाचे सहगुणक समान करण्यासाठी समीकरण (II) च्या दोन्ही बाजूंना 3 ने गुणा (9x + 3y = 6). आता विरुद्ध चिन्हांमुळे बेरीज करताच (−3y + 3y = 0) y चा लोप होतो आणि 14x = 14 ⇒ x = 1 मिळतो!",
      semi: "Notice the 3D Balance Scales! Multiply Eq. (II) 3x + y = 2 by 3 ⇒ 9x + 3y = 6. Now −3y (Eq. I) and +3y (Eq. III) cancel on addition ⇒ 14x = 14 ⇒ x = 1!",
      en: "Scale one equation so coefficients of one variable match in magnitude. Same signs ⇒ Subtract; opposite signs ⇒ Add to eliminate that variable cleanly.",
    },
    formulas: [
      {
        latex: "(5x - 3y = 8) + 3(3x + y = 2) \\implies 14x = 14 \\implies x = 1,\\; y = -1",
      },
    ],
  },
  {
    id: "method2-substitution",
    linkedMode: "substitution-flow",
    title: {
      mr: "३. पर्याय / प्रतिस्थापन पद्धत (रीत II, पान २)",
      semi: "3. Substitution Method (Method II): Isolate y in terms of x",
      en: "3. Expressing One Variable in Terms of the Other",
    },
    body: {
      mr: "ज्या चलाचा सहगुणक 1 आहे, त्याची किंमत दुसऱ्या चलाच्या रूपात लिहा: 3x + y = 2 ⇒ y = 2 − 3x. ही किंमत पहिल्या समीकरणात ठेवा: 5x − 3(2 − 3x) = 8 ⇒ 14x = 14 ⇒ x = 1, आणि म्हणून y = −1!",
      semi: "Pick the equation where a variable has coefficient ±1! From 3x + y = 2, write y = 2 − 3x and plug straight into Eq. (I): 5x − 3(2 − 3x) = 8!",
      en: "Isolate a coefficient-1 variable from the simpler equation (y = 2 − 3x) and substitute it into the remaining equation to solve directly.",
    },
    formulas: [
      {
        latex: "y = 2 - 3x \\implies 5x - 3(2 - 3x) = 8 \\implies 14x - 6 = 8 \\implies (1, -1)",
      },
    ],
  },
  {
    id: "swapped-coefficients",
    linkedMode: "swapped-trick",
    title: {
      mr: "४. सहगुणक अदलाबदल युक्ती: एकदा बेरीज, एकदा वजाबाकी (पान ३–४)",
      semi: "4. Swapped-Coefficient Trick: Add Once + Subtract Once (Ex. 3 & Set 1.1)",
      en: "4. Handling ax + by = p and bx + ay = q Without Big Multiplications",
    },
    body: {
      mr: "जेव्हा पहिल्या व दुसऱ्या समीकरणात x व y चे सहगुणक अदलाबदल असतात (उदा. 15x + 17y = 21 आणि 17x + 15y = 11, किंवा 99x + 101y = 499), तेव्हा मोठ्या संख्यांनी गुणू नका! एकदा बेरीज (32x + 32y = 32 ⇒ x + y = 1) व एकदा वजाबाकी (−2x + 2y = 10 ⇒ −x + y = 5) करा!",
      semi: "Board Favorite Trick! Whenever x and y coefficients swap (Ex. 3: 15x+17y vs 17x+15y, Set 1.1 Q2(7) 99x+101y, Q2(8) 49x−57y): (1) Add both & divide, (2) Subtract & divide!",
      en: "When x and y coefficients swap across two equations, add them to get (x + y) and subtract them to get (x − y) — zero heavy multiplication!",
    },
    formulas: [
      {
        latex: "ax + by = p,\\; bx + ay = q \\implies (x + y) = \\frac{p + q}{a + b},\\quad (x - y) = \\frac{p - q}{a - b}",
      },
    ],
  },
];

export const ALG1_M1_PROBLEMS: Alg1M1Problem[] = [
  // ================= PRACTICE SET 1.1 (COMPLETE Q1 & Q2(1)–(8), Pages 4–5) =================
  {
    id: "ps11-q1",
    code: "1.1 • Q1 Act.",
    category: "set11",
    marks: 2,
    presetMode: "balance-cancel",
    prompt: {
      mr: "सरावसंच 1.1 (1) कृती: 5x + 3y = 9 ---(I) आणि 2x − 3y = 12 ---(II) सोडवण्यासाठी चौकटी पूर्ण करा.",
      semi: "Set 1.1 Q1 Activity: Complete activity boxes to solve 5x + 3y = 9 and 2x − 3y = 12.",
      en: "Set 1.1 Q1 (Activity): Add equations (I) & (II) to cancel 3y and complete the solution.",
    },
    statementLatex: "5x + 3y = 9\\;\\text{ (I)},\\qquad 2x - 3y = 12\\;\\text{ (II)}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (समी. I + II बेरीज): (5x + 2x) + (3y − 3y) = 9 + 12 ⇒ [7]x = [21] ⇒ x = 21/7 = [3]!",
          semi: "Step 1 (Add I & II): [7]x = [21] ⇒ x = [21]/[7] ⇒ x = [3]!",
          en: "Adding (I) & (II) cancels ±3y: 7x = 21 ⇒ x = 3.",
        },
        latex: "7x = 21 \\implies x = \\frac{21}{7} = 3",
      },
      {
        hint: {
          mr: "पायरी २ (x = 3 समी. I मध्ये ठेवू): 5×[3] + 3y = 9 ⇒ 3y = 9 − [15] = [-6] ⇒ y = [-6]/3 = [-2] ⇒ उकल (3, -2)!",
          semi: "Step 2 (Put x = 3 in I): 5×[3] + 3y = 9 ⇒ 3y = 9 − [15] = [-6] ⇒ y = [-2] ⇒ (3, -2)!",
          en: "Put x = 3 in (I): 15 + 3y = 9 ⇒ 3y = -6 ⇒ y = -2 ⇒ (x, y) = (3, -2).",
        },
        latex: "3y = 9 - 15 = -6 \\implies y = -2 \\implies (x, y) = (3, -2)",
      },
    ],
    answerLatex: "(x, y) = (3, -2)",
  },
  {
    id: "ps11-q2-1",
    code: "1.1 • Q2(1)",
    category: "set11",
    marks: 2,
    presetMode: "balance-cancel",
    prompt: {
      mr: "सरावसंच 1.1 (2.1): एकसामयिक समीकरणे सोडवा: 3a + 5b = 26 ; a + 5b = 22.",
      semi: "Set 1.1 Q2(1): Solve simultaneous equations: 3a + 5b = 26 ; a + 5b = 22.",
      en: "Set 1.1 Q2(1): Solve 3a + 5b = 26 and a + 5b = 22.",
    },
    statementLatex: "3a + 5b = 26,\\qquad a + 5b = 22",
    steps: [
      {
        hint: {
          mr: "पायरी १ (समी. I − II वजाबाकी): 5b आणि 5b समान आहेत ⇒ (3a − a) = 26 − 22 ⇒ 2a = 4 ⇒ a = 2!",
          semi: "Step 1 (Subtract II from I): Equal +5b cancels ⇒ 2a = 4 ⇒ a = 2!",
          en: "Subtracting (II) from (I): 2a = 4 ⇒ a = 2.",
        },
        latex: "(3a + 5b) - (a + 5b) = 26 - 22 \\implies 2a = 4 \\implies a = 2",
      },
      {
        hint: {
          mr: "पायरी २ (a = 2 समी. II मध्ये): 2 + 5b = 22 ⇒ 5b = 20 ⇒ b = 4 ⇒ उकल (a, b) = (2, 4)!",
          semi: "Step 2 (Put a = 2 in II): 2 + 5b = 22 ⇒ 5b = 20 ⇒ b = 4 ⇒ (2, 4)!",
          en: "2 + 5b = 22 ⇒ 5b = 20 ⇒ b = 4 ⇒ (a, b) = (2, 4).",
        },
        latex: "2 + 5b = 22 \\implies 5b = 20 \\implies b = 4",
      },
    ],
    answerLatex: "(a, b) = (2, 4)",
  },
  {
    id: "ps11-q2-2",
    code: "1.1 • Q2(2)",
    category: "set11",
    marks: 2,
    presetMode: "substitution-flow",
    prompt: {
      mr: "सरावसंच 1.1 (2.2): सोडवा: x + 7y = 10 ; 3x − 2y = 7.",
      semi: "Set 1.1 Q2(2): Solve x + 7y = 10 and 3x − 2y = 7.",
      en: "Set 1.1 Q2(2): Solve simultaneous equations x + 7y = 10 ; 3x − 2y = 7.",
    },
    statementLatex: "x + 7y = 10,\\qquad 3x - 2y = 7",
    steps: [
      {
        hint: {
          mr: "पायरी १ (समी. I ला 3 ने गुणू): 3x + 21y = 30. यातून 3x − 2y = 7 वजा करा ⇒ 23y = 23 ⇒ y = 1!",
          semi: "Step 1 (Multiply I by 3 & subtract II): (3x + 21y) − (3x − 2y) = 30 − 7 ⇒ 23y = 23 ⇒ y = 1!",
          en: "Multiply (I) by 3: 3x + 21y = 30; subtracting (II) gives 23y = 23 ⇒ y = 1.",
        },
        latex: "(3x + 21y) - (3x - 2y) = 30 - 7 \\implies 23y = 23 \\implies y = 1",
      },
      {
        hint: {
          mr: "पायरी २ (y = 1 समी. I मध्ये): x + 7(1) = 10 ⇒ x = 3 ⇒ उकल (3, 1)!",
          semi: "Step 2: x + 7(1) = 10 ⇒ x = 3 ⇒ (x, y) = (3, 1)!",
          en: "Substitute y = 1 in (I): x + 7 = 10 ⇒ x = 3 ⇒ (3, 1).",
        },
        latex: "x + 7(1) = 10 \\implies x = 3",
      },
    ],
    answerLatex: "(x, y) = (3, 1)",
  },
  {
    id: "ps11-q2-3",
    code: "1.1 • Q2(3)",
    category: "set11",
    marks: 2,
    presetMode: "balance-cancel",
    prompt: {
      mr: "सरावसंच 1.1 (2.3): सोडवा: 2x − 3y = 9 ; 2x + y = 13.",
      semi: "Set 1.1 Q2(3): Solve 2x − 3y = 9 and 2x + y = 13.",
      en: "Set 1.1 Q2(3): Solve 2x − 3y = 9 ; 2x + y = 13.",
    },
    statementLatex: "2x - 3y = 9,\\qquad 2x + y = 13",
    steps: [
      {
        hint: {
          mr: "पायरी १ (समी. II मधून I वजा करू): 2x रद्द होईल ⇒ (y − (-3y)) = 13 − 9 ⇒ 4y = 4 ⇒ y = 1!",
          semi: "Step 1 (Subtract I from II): 2x cancels ⇒ 4y = 4 ⇒ y = 1!",
          en: "Subtracting (I) from (II): 4y = 4 ⇒ y = 1.",
        },
        latex: "(2x + y) - (2x - 3y) = 13 - 9 \\implies 4y = 4 \\implies y = 1",
      },
      {
        hint: {
          mr: "पायरी २ (y = 1 ठेवून): 2x + 1 = 13 ⇒ 2x = 12 ⇒ x = 6 ⇒ उकल (6, 1)!",
          semi: "Step 2: 2x + 1 = 13 ⇒ 2x = 12 ⇒ x = 6 ⇒ (6, 1)!",
          en: "Put y = 1 in (II): 2x + 1 = 13 ⇒ x = 6 ⇒ (6, 1).",
        },
        latex: "2x + 1 = 13 \\implies x = 6",
      },
    ],
    answerLatex: "(x, y) = (6, 1)",
  },
  {
    id: "ps11-q2-4",
    code: "1.1 • Q2(4)",
    category: "set11",
    marks: 3,
    presetMode: "substitution-flow",
    prompt: {
      mr: "सरावसंच 1.1 (2.4): सोडवा: 5m − 3n = 19 ; m − 6n = -7.",
      semi: "Set 1.1 Q2(4): Solve 5m − 3n = 19 and m − 6n = -7.",
      en: "Set 1.1 Q2(4): Solve 5m − 3n = 19 ; m − 6n = -7.",
    },
    statementLatex: "5m - 3n = 19,\\qquad m - 6n = -7",
    steps: [
      {
        hint: {
          mr: "पायरी १ (m = 6n − 7 ठेवू किंवा समी. I ला 2 ने गुणू): 10m − 6n = 38. यातून m − 6n = -7 वजा करा ⇒ 9m = 45 ⇒ m = 5!",
          semi: "Step 1 (Multiply I by 2 & subtract II): (10m − 6n) − (m − 6n) = 38 − (-7) ⇒ 9m = 45 ⇒ m = 5!",
          en: "2×(I) − (II): 9m = 45 ⇒ m = 5.",
        },
        latex: "(10m - 6n) - (m - 6n) = 38 - (-7) \\implies 9m = 45 \\implies m = 5",
      },
      {
        hint: {
          mr: "पायरी २ (m = 5 ठेवून): 5 − 6n = -7 ⇒ -6n = -12 ⇒ n = 2 ⇒ उकल (5, 2)!",
          semi: "Step 2: 5 − 6n = -7 ⇒ 6n = 12 ⇒ n = 2 ⇒ (m, n) = (5, 2)!",
          en: "5 − 6n = -7 ⇒ 6n = 12 ⇒ n = 2 ⇒ (m, n) = (5, 2).",
        },
        latex: "5 - 6n = -7 \\implies 6n = 12 \\implies n = 2",
      },
    ],
    answerLatex: "(m, n) = (5, 2)",
  },
  {
    id: "ps11-q2-5",
    code: "1.1 • Q2(5)",
    category: "set11",
    marks: 3,
    presetMode: "substitution-flow",
    prompt: {
      mr: "सरावसंच 1.1 (2.5): सोडवा: 5x + 2y = -3 ; x + 5y = 4.",
      semi: "Set 1.1 Q2(5): Solve 5x + 2y = -3 and x + 5y = 4.",
      en: "Set 1.1 Q2(5): Solve 5x + 2y = -3 ; x + 5y = 4.",
    },
    statementLatex: "5x + 2y = -3,\\qquad x + 5y = 4",
    steps: [
      {
        hint: {
          mr: "पायरी १ (x = 4 − 5y ठेवू): 5(4 − 5y) + 2y = -3 ⇒ 20 − 25y + 2y = -3 ⇒ -23y = -23 ⇒ y = 1!",
          semi: "Step 1 (Substitute x = 4 − 5y): 20 − 23y = -3 ⇒ -23y = -23 ⇒ y = 1!",
          en: "Put x = 4 − 5y into (I): 20 − 25y + 2y = -3 ⇒ -23y = -23 ⇒ y = 1.",
        },
        latex: "5(4 - 5y) + 2y = -3 \\implies -23y = -23 \\implies y = 1",
      },
      {
        hint: {
          mr: "पायरी २ (y = 1 ठेवून): x = 4 − 5(1) = -1 ⇒ उकल (-1, 1)!",
          semi: "Step 2: x = 4 − 5(1) = -1 ⇒ (x, y) = (-1, 1)!",
          en: "x = 4 − 5(1) = -1 ⇒ Solution is (-1, 1).",
        },
        latex: "x = 4 - 5(1) = -1",
      },
    ],
    answerLatex: "(x, y) = (-1, 1)",
  },
  {
    id: "ps11-q2-6",
    code: "1.1 • Q2(6)",
    category: "set11",
    marks: 3,
    presetMode: "balance-cancel",
    prompt: {
      mr: "सरावसंच 1.1 (2.6): सोडवा: (1/3)x + y = 10/3 ; 2x + (1/4)y = 11/4.",
      semi: "Set 1.1 Q2(6): Solve (1/3)x + y = 10/3 ; 2x + (1/4)y = 11/4.",
      en: "Set 1.1 Q2(6): Clear denominators and solve (1/3)x + y = 10/3 ; 2x + (1/4)y = 11/4.",
    },
    statementLatex: "\\frac{1}{3}x + y = \\frac{10}{3},\\qquad 2x + \\frac{1}{4}y = \\frac{11}{4}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (अपूर्णांक घालवा: I ला 3 ने व II ला 4 ने गुणा): x + 3y = 10 (III) आणि 8x + y = 11 (IV).",
          semi: "Step 1 (Clear fractions ×3 and ×4): x + 3y = 10 (III) and 8x + y = 11 (IV)!",
          en: "Multiply (I) by 3 and (II) by 4: x + 3y = 10 and 8x + y = 11.",
        },
        latex: "x + 3y = 10\\;\\text{ (III)},\\qquad 8x + y = 11\\;\\text{ (IV)}",
      },
      {
        hint: {
          mr: "पायरी २ (III ला 8 ने गुणून IV वजा करा): (8x + 24y) − (8x + y) = 80 − 11 ⇒ 23y = 69 ⇒ y = 3! आणि x = 10 − 9 = 1 ⇒ (1, 3)!",
          semi: "Step 2: 24y − y = 80 − 11 ⇒ 23y = 69 ⇒ y = 3; x = 10 − 3(3) = 1 ⇒ (1, 3)!",
          en: "8×(III) − (IV) gives 23y = 69 ⇒ y = 3; x = 10 − 9 = 1 ⇒ (1, 3).",
        },
        latex: "23y = 69 \\implies y = 3,\\qquad x = 10 - 3(3) = 1",
      },
    ],
    answerLatex: "(x, y) = (1, 3)",
  },
  {
    id: "ps11-q2-7",
    code: "1.1 • Q2(7)",
    category: "set11",
    marks: 3,
    presetMode: "swapped-trick",
    prompt: {
      mr: "सरावसंच 1.1 (2.7): सोडवा: 99x + 101y = 499 ; 101x + 99y = 501.",
      semi: "Set 1.1 Q2(7): Solve swapped equations 99x + 101y = 499 ; 101x + 99y = 501.",
      en: "Set 1.1 Q2(7): Solve 99x + 101y = 499 and 101x + 99y = 501 using Add+Subtract.",
    },
    statementLatex: "99x + 101y = 499,\\qquad 101x + 99y = 501",
    steps: [
      {
        hint: {
          mr: "पायरी १ (बेरीज ÷ 200 व वजाबाकी ÷ -2): बेरीज ⇒ 200x + 200y = 1000 ⇒ x + y = 5 (III). वजाबाकी (I − II) ⇒ -2x + 2y = -2 ⇒ x − y = 1 (IV)!",
          semi: "Step 1 (Add & Subtract): Add ⇒ 200(x+y)=1000 ⇒ x+y = 5; Subtract (II−I) ⇒ 2x−2y = 2 ⇒ x−y = 1!",
          en: "Add ⇒ 200(x + y) = 1000 ⇒ x + y = 5; Subtract (II − I) ⇒ 2(x − y) = 2 ⇒ x − y = 1.",
        },
        latex: "x + y = 5,\\qquad x - y = 1",
      },
      {
        hint: {
          mr: "पायरी २ (III + IV बेरीज): 2x = 6 ⇒ x = 3; आणि y = 5 − 3 = 2 ⇒ उकल (3, 2)!",
          semi: "Step 2: 2x = 6 ⇒ x = 3; y = 5 − 3 = 2 ⇒ Solution (3, 2)!",
          en: "Adding gives 2x = 6 ⇒ x = 3, and y = 5 − 3 = 2 ⇒ (3, 2).",
        },
        latex: "2x = 6 \\implies x = 3,\\qquad y = 5 - 3 = 2",
      },
    ],
    answerLatex: "(x, y) = (3, 2)",
  },
  {
    id: "ps11-q2-8",
    code: "1.1 • Q2(8)",
    category: "set11",
    marks: 3,
    presetMode: "swapped-trick",
    prompt: {
      mr: "सरावसंच 1.1 (2.8): सोडवा: 49x − 57y = 172 ; 57x − 49y = 252.",
      semi: "Set 1.1 Q2(8): Solve swapped equations 49x − 57y = 172 ; 57x − 49y = 252.",
      en: "Set 1.1 Q2(8): Solve 49x − 57y = 172 and 57x − 49y = 252.",
    },
    statementLatex: "49x - 57y = 172,\\qquad 57x - 49y = 252",
    steps: [
      {
        hint: {
          mr: "पायरी १ (बेरीज व वजाबाकी): बेरीज ⇒ 106x − 106y = 424 ⇒ x − y = 4 (III). वजाबाकी (II − I) ⇒ 8x + 8y = 80 ⇒ x + y = 10 (IV)!",
          semi: "Step 1 (Add ÷106 & Subtract ÷8): Sum ⇒ 106(x−y)=424 ⇒ x−y = 4; Diff (II−I) ⇒ 8(x+y)=80 ⇒ x+y = 10!",
          en: "Add ⇒ 106(x − y) = 424 ⇒ x − y = 4; Subtract (II − I) ⇒ 8(x + y) = 80 ⇒ x + y = 10.",
        },
        latex: "x - y = 4,\\qquad x + y = 10",
      },
      {
        hint: {
          mr: "पायरी २ (III + IV बेरीज): 2x = 14 ⇒ x = 7; आणि y = 10 − 7 = 3 ⇒ उकल (7, 3)!",
          semi: "Step 2: 2x = 14 ⇒ x = 7; y = 10 − 7 = 3 ⇒ Solution (7, 3)!",
          en: "2x = 14 ⇒ x = 7; y = 10 − 7 = 3 ⇒ (7, 3).",
        },
        latex: "2x = 14 \\implies x = 7,\\qquad y = 3",
      },
    ],
    answerLatex: "(x, y) = (7, 3)",
  },

  // ================= TEXTBOOK TABLE (p.1) & SOLVED EXAMPLES (pp. 2–4) =================
  {
    id: "alg1-ex-p1",
    code: "p.1 Table (1–7)",
    category: "examples",
    marks: 2,
    presetMode: "linear-test",
    prompt: {
      mr: "पान १ कृती सारणी (1–7): खालील ७ पैकी कोणती समीकरणे 'दोन चलांतील रेषीय समीकरणे' आहेत ते ठरवा.",
      semi: "Page 1 Activity Table (1–7): Identify which equations are linear equations in 2 variables!",
      en: "Page 1 Activity Table (1–7): Check all 7 equations against the two-variable linear definition.",
    },
    statementLatex: "ax + by + c = 0\\;\\;(\\text{degree 1},\\; a \\neq 0,\\; b \\neq 0)",
    steps: [
      {
        hint: {
          mr: "(1) 4m+3n=12 ⇒ आहे ✅ | (2) 3x²−7y=13 ⇒ नाही ❌ (x ची कोटी 2!) | (3) √2x−√5y=16 ⇒ आहे ✅ (सहगुणक वास्तव संख्या असू शकतात!)",
          semi: "(1) 4m+3n=12 ⇒ Yes ✅ | (2) 3x²−7y=13 ⇒ No ❌ (degree 2) | (3) √2x−√5y=16 ⇒ Yes ✅ (coefficients ∈ ℝ)!",
          en: "(1) Yes; (2) No (x² term); (3) Yes (√2, √5 are real coefficients).",
        },
        latex: "(1)\\;\\text{Yes},\\quad (2)\\;\\text{No }(x^2),\\quad (3)\\;\\text{Yes}",
      },
      {
        hint: {
          mr: "(4) 0x+6y−3=0 ⇒ नाही ❌ (a=0, एकच चल) | (5) 0.3x+0y−36=0 ⇒ नाही ❌ (b=0) | (6) 4/x+5/y=4 ⇒ नाही ❌ (कोटी −1) | (7) 4xy−5y−8=0 ⇒ नाही ❌ (xy ची कोटी 1+1=2!)",
          semi: "(4) 0x+6y−3=0 ⇒ No ❌ (a=0) | (5) 0.3x+0y−36=0 ⇒ No ❌ (b=0) | (6) 4/x+5/y=4 ⇒ No ❌ (x⁻¹) | (7) 4xy−5y−8=0 ⇒ No ❌ (xy degree 2)!",
          en: "(4) No (a=0); (5) No (b=0); (6) No (denominator variable); (7) No (term 4xy has degree 2).",
        },
        latex: "(4)\\text{No},\\; (5)\\text{No},\\; (6)\\text{No }\\left(\\tfrac{1}{x}\\right),\\; (7)\\text{No }(xy)",
      },
    ],
    answerLatex: "\\text{Only (1) and (3) are Linear in 2 Variables}",
  },
  {
    id: "alg1-ex-1",
    code: "p.2 Ex.1",
    category: "examples",
    marks: 2,
    presetMode: "balance-cancel",
    prompt: {
      mr: "सोडवलेले उदा. 1 (पान २, रीत I व II): 5x − 3y = 8 ; 3x + y = 2 सोडवा.",
      semi: "Solved Ex. 1 (p. 2 — Both Methods): Solve 5x − 3y = 8 and 3x + y = 2.",
      en: "Solved Ex. 1 (p. 2): Solve 5x − 3y = 8 ; 3x + y = 2 via Elimination & Substitution.",
    },
    statementLatex: "5x - 3y = 8\\;\\text{ (I)},\\qquad 3x + y = 2\\;\\text{ (II)}",
    steps: [
      {
        hint: {
          mr: "रीत I (निरसन): (II) ला 3 ने गुणू ⇒ 9x + 3y = 6 (III). (I)+(III) ⇒ 14x = 14 ⇒ x = 1; आणि y = 2 − 3(1) = -1.",
          semi: "Method I (Elimination): 3×(II) = 9x + 3y = 6; Adding (I)+(III) ⇒ 14x = 14 ⇒ x = 1, y = -1!",
          en: "Method I: Add (5x − 3y = 8) & (9x + 3y = 6) ⇒ 14x = 14 ⇒ x = 1, y = -1.",
        },
        latex: "14x = 14 \\implies x = 1,\\qquad y = 2 - 3(1) = -1",
      },
      {
        hint: {
          mr: "रीत II (प्रतिस्थापन): y = 2 − 3x (I) मध्ये ठेवू ⇒ 5x − 3(2 − 3x) = 8 ⇒ 14x = 14 ⇒ x = 1, y = -1 (दोन्ही रीतींनी तीच उकल!).",
          semi: "Method II (Substitution): 5x − 3(2 − 3x) = 8 ⇒ 14x − 6 = 8 ⇒ x = 1, y = -1!",
          en: "Method II: y = 2 − 3x gives 5x − 6 + 9x = 8 ⇒ 14x = 14 ⇒ (1, -1).",
        },
        latex: "5x - 3(2 - 3x) = 8 \\implies (x, y) = (1, -1)",
      },
    ],
    answerLatex: "(x, y) = (1, -1)",
  },
  {
    id: "alg1-ex-2",
    code: "p.3 Ex.2 Act.",
    category: "examples",
    marks: 3,
    presetMode: "balance-cancel",
    prompt: {
      mr: "सोडवलेले उदा. 2 कृती (पान ३): 3x + 2y = 29 ; 5x − y = 18 चौकटी पूर्ण करून सोडवा.",
      semi: "Solved Ex. 2 Activity (p. 3): Fill boxes to eliminate y in 3x + 2y = 29 ; 5x − y = 18.",
      en: "Solved Ex. 2 (p. 3): Multiply Eq. (II) by 2 to eliminate y and find (x, y).",
    },
    statementLatex: "3x + 2y = 29,\\qquad 5x - y = 18",
    steps: [
      {
        hint: {
          mr: "पायरी १ ((II)×2): 5x×[2] − y×[2] = 18×[2] ⇒ 10x − 2y = [36]. (I)+(III): 3x+2y=29 + [10x]−[2y]=[36] ⇒ [13x] = [65] ⇒ x = [5]!",
          semi: "Step 1: 10x − 2y = [36]; Add to (I): [13x] = [65] ⇒ x = [5]!",
          en: "Eq. (III): 10x − 2y = 36. Adding (I) & (III): 13x = 65 ⇒ x = 5.",
        },
        latex: "(3x + 2y) + (10x - 2y) = 29 + 36 \\implies 13x = 65 \\implies x = 5",
      },
      {
        hint: {
          mr: "पायरी २ (x=5 समी. I मध्ये): 3×[5] + 2y = 29 ⇒ [15] + 2y = 29 ⇒ 2y = [14] ⇒ y = [7] ⇒ (5, 7)!",
          semi: "Step 2: 3×[5] + 2y = 29 ⇒ 2y = 29 − [15] = [14] ⇒ y = [7] ⇒ (5, 7)!",
          en: "15 + 2y = 29 ⇒ 2y = 14 ⇒ y = 7 ⇒ Solution (5, 7).",
        },
        latex: "15 + 2y = 29 \\implies 2y = 14 \\implies y = 7",
      },
    ],
    answerLatex: "(x, y) = (5, 7)",
  },
  {
    id: "alg1-ex-3",
    code: "p.3–4 Ex.3",
    category: "examples",
    marks: 3,
    presetMode: "swapped-trick",
    prompt: {
      mr: "सोडवलेले उदा. 3 (पान ३–४): सहगुणक अदलाबदल असलेले 15x + 17y = 21 ; 17x + 15y = 11 सोडवा.",
      semi: "Solved Ex. 3 (pp. 3–4): Solve 15x + 17y = 21 and 17x + 15y = 11 via Add + Subtract.",
      en: "Solved Ex. 3 (pp. 3–4): Solve swapped-coefficient system 15x + 17y = 21 ; 17x + 15y = 11.",
    },
    statementLatex: "15x + 17y = 21,\\qquad 17x + 15y = 11",
    steps: [
      {
        hint: {
          mr: "पायरी १ (I + II ÷ 32 व I − II ÷ 2): 32x + 32y = 32 ⇒ x + y = 1 (III); आणि -2x + 2y = 10 ⇒ -x + y = 5 (IV)!",
          semi: "Step 1: Add ⇒ 32x+32y=32 ⇒ x+y = 1; Subtract (I−II) ⇒ -2x+2y=10 ⇒ -x+y = 5!",
          en: "Sum ÷ 32 gives x + y = 1 (III); Difference ÷ 2 gives -x + y = 5 (IV).",
        },
        latex: "x + y = 1,\\qquad -x + y = 5",
      },
      {
        hint: {
          mr: "पायरी २ (III + IV): 2y = 6 ⇒ y = 3; आणि x + 3 = 1 ⇒ x = -2 ⇒ (-2, 3)!",
          semi: "Step 2: 2y = 6 ⇒ y = 3; x = 1 − 3 = -2 ⇒ (-2, 3)!",
          en: "Adding (III) & (IV) gives 2y = 6 ⇒ y = 3, x = -2 ⇒ (-2, 3).",
        },
        latex: "2y = 6 \\implies y = 3,\\qquad x = -2",
      },
    ],
    answerLatex: "(x, y) = (-2, 3)",
  },
];

export const ALG1_M1_QUIZ: TrigQuizQuestion[] = [
  {
    id: "alg1-m1-q1",
    question: {
      mr: "[पान १ कृती सारणी आधारित] खालीलपैकी कोणते समीकरण दोन चलांतील रेषीय समीकरण आहे?",
      semi: "[Page 1 Activity Check] Which of the following IS a linear equation in two variables?",
      en: "[Page 1 Table Check] Identify the valid linear equation in two variables:",
    },
    options: [
      { latex: "3x^2 - 7y = 13", label: "3x² - 7y = 13", correct: false },
      { latex: "\\sqrt{2}x - \\sqrt{5}y = 16", label: "√2x - √5y = 16", correct: true },
      { latex: "4xy - 5y - 8 = 0", label: "4xy - 5y - 8 = 0", correct: false },
      { latex: "0x + 6y - 3 = 0", label: "0x + 6y - 3 = 0", correct: false },
    ],
    explanation: {
      mr: "√2x − √5y = 16 मध्ये दोन चले (x, y), प्रत्येकाची कोटी 1 व दोन्ही सहगुणक शून्येतर वास्तव संख्या आहेत! इतर समीकरणांत कोटी 2 (x², xy) किंवा a = 0 आहे.",
      semi: "√2 and √5 are valid real coefficients, both x & y have degree 1! Others fail due to degree 2 (x², xy) or 0x!",
      en: "√2 and √5 are non-zero real numbers and both variables have degree 1.",
    },
    explanationLatex: "a = \\sqrt{2},\\; b = -\\sqrt{5},\\; \\deg(x)=\\deg(y)=1",
  },
  {
    id: "alg1-m1-q2",
    question: {
      mr: "[पान १ नियम] 3x = 4y − 12 या समीकरणाचे ax + by + c = 0 हे सामान्यरूप कोणते?",
      semi: "[Page 1 General Form] Write 3x = 4y − 12 in general form ax + by + c = 0:",
      en: "[Page 1 General Form] Standard form ax + by + c = 0 of 3x = 4y − 12 is:",
    },
    options: [
      { latex: "3x + 4y - 12 = 0", label: "3x + 4y - 12 = 0", correct: false },
      { latex: "3x - 4y + 12 = 0", label: "3x - 4y + 12 = 0", correct: true },
      { latex: "3x - 4y - 12 = 0", label: "3x - 4y - 12 = 0", correct: false },
      { latex: "-3x - 4y + 12 = 0", label: "-3x - 4y + 12 = 0", correct: false },
    ],
    explanation: {
      mr: "4y आणि −12 दोन्ही डावीकडे नेल्यावर चिन्हे बदलतात ⇒ 3x − 4y + 12 = 0!",
      semi: "Shifting +4y → −4y and −12 → +12 to LHS gives 3x − 4y + 12 = 0!",
      en: "Transposing 4y − 12 to the left yields 3x − 4y + 12 = 0.",
    },
    explanationLatex: "3x = 4y - 12 \\implies 3x - 4y + 12 = 0",
  },
  {
    id: "alg1-m1-q3",
    question: {
      mr: "[सरावसंच 1.1 Q2(7) युक्ती] 99x + 101y = 499 आणि 101x + 99y = 501 यांची बेरीज केल्यास x + y ची किंमत किती मिळेल?",
      semi: "[Set 1.1 Q2(7) Trick] On adding 99x + 101y = 499 and 101x + 99y = 501, what is (x + y)?",
      en: "[Set 1.1 Q2(7) Check] Adding 99x + 101y = 499 and 101x + 99y = 501 gives x + y = ?",
    },
    options: [
      { label: "4", correct: false },
      { label: "5", correct: true },
      { label: "10", correct: false },
      { label: "200", correct: false },
    ],
    explanation: {
      mr: "200x + 200y = 1000 ⇒ दोन्ही बाजूंना 200 ने भागून x + y = 5!",
      semi: "200(x + y) = 1000 ⇒ divide by 200 ⇒ x + y = 5!",
      en: "200x + 200y = 1000 ⇒ dividing by 200 gives x + y = 5.",
    },
    explanationLatex: "200(x + y) = 1000 \\implies x + y = 5",
  },
  {
    id: "alg1-m1-q4",
    question: {
      mr: "[सरावसंच 1.1 Q1 आधारित] 5x + 3y = 9 व 2x − 3y = 12 यांची बेरीज केल्यावर x ची किंमत किती येते?",
      semi: "[Set 1.1 Q1 Check] Solve for x from 5x + 3y = 9 and 2x − 3y = 12:",
      en: "[Set 1.1 Q1 Check] On adding 5x + 3y = 9 and 2x − 3y = 12, x equals:",
    },
    options: [
      { label: "x = 2", correct: false },
      { label: "x = 3", correct: true },
      { label: "x = -2", correct: false },
      { label: "x = 7", correct: false },
    ],
    explanation: {
      mr: "7x = 21 ⇒ x = 3 (आणि y = -2)!",
      semi: "5x + 2x = 7x and 9 + 12 = 21 ⇒ x = 21/7 = 3!",
      en: "7x = 21 ⇒ x = 3.",
    },
    explanationLatex: "7x = 21 \\implies x = 3",
  },
  {
    id: "alg1-m1-q5",
    question: {
      mr: "[पान १ कृती (7)] 4xy − 5y − 8 = 0 या समीकरणात 4xy या पदाची कोटी किती आहे?",
      semi: "[Page 1 Trap Q(7)] What is the degree of term 4xy in 4xy − 5y − 8 = 0?",
      en: "[Page 1 Trap Q(7)] Degree of the variable term 4xy in 4xy − 5y − 8 = 0 is:",
    },
    options: [
      { label: "1 (रेषीय आहे)", correct: false },
      { label: "2 (रेषीय नाही)", correct: true },
      { label: "0 (स्थिरपद)", correct: false },
      { label: "-1 (अपूर्णांक)", correct: false },
    ],
    explanation: {
      mr: "4x¹y¹ मधील घातांकांची बेरीज 1 + 1 = 2 होते! रेषीय समीकरणात प्रत्येक चल पदाची कोटी 1 असणे आवश्यक आहे.",
      semi: "Exponents of x¹ and y¹ add up to 1 + 1 = 2 ≠ 1 ⇒ NOT linear!",
      en: "Sum of exponents in x¹y¹ is 1 + 1 = 2, violating the degree-1 rule.",
    },
    explanationLatex: "\\deg(x^1 y^1) = 1 + 1 = 2 \\neq 1",
  },
  {
    id: "alg1-m1-q6",
    question: {
      mr: "[सरावसंच 1.1 Q2(8) आधारित] 49x − 57y = 172 ; 57x − 49y = 252 ची उकल कोणती?",
      semi: "[Set 1.1 Q2(8) Check] What is the solution of 49x − 57y = 172 and 57x − 49y = 252?",
      en: "[Set 1.1 Q2(8) Check] Solution (x, y) of 49x − 57y = 172 and 57x − 49y = 252 is:",
    },
    options: [
      { label: "(3, 7)", correct: false },
      { label: "(7, 3)", correct: true },
      { label: "(5, 1)", correct: false },
      { label: "(-7, 3)", correct: false },
    ],
    explanation: {
      mr: "x − y = 4 व x + y = 10 ⇒ x = 7, y = 3!",
      semi: "x − y = 4 and x + y = 10 ⇒ 2x = 14 ⇒ (7, 3)!",
      en: "Sum gives x − y = 4, difference gives x + y = 10 ⇒ (7, 3).",
    },
    explanationLatex: "x - y = 4,\\; x + y = 10 \\implies (7, 3)",
  },
];
