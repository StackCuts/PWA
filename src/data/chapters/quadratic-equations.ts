import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export interface AlgCh2ModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  href: string;
  isReady: boolean;
}

export type Alg2M1Mode =
  | "plot-area"
  | "degree-check"
  | "root-probe"
  | "coeff-align";

export interface Alg2M1Problem {
  id: string;
  code: string;
  category: "set21" | "examples";
  marks: 1 | 2 | 3;
  presetMode: Alg2M1Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALGEBRA_CH2_STORY_SLIDES: {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  line: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
}[] = [
  {
    id: "alg2-story-1",
    tag: {
      mr: "प्रसंग १ • संकेतचा भूखंड (पान ३०)",
      semi: "Scene 1 • Area x(x+10) = 200 & Degree 2",
      en: "Scene 1 • Rectangular Plot to ax² + bx + c = 0",
    },
    title: {
      mr: "लांबी × रुंदी मधून मिळते कोटी २ चे वर्गसमीकरण!",
      semi: "Length × Breadth creates degree-2 quadratic ax² + bx + c = 0 (a ≠ 0)!",
      en: "From Area Plots to Standard Quadratic Equations",
    },
    line: {
      mr: "संकेतच्या 200 चौमी भूखंडावरून x(x+10) = 200 म्हणजेच x² + 10x − 200 = 0 मिळते. एका चलाचा मोठा घातांक 2 व a ≠ 0 असणे आवश्यक!",
      semi: "Sanket's 200 m² plot yields x² + 10x − 200 = 0. Probe where the parabola crosses y = 0 to check roots immediately!",
      en: "A quadratic equation has one variable, whole-number exponents, maximum index 2, and a ≠ 0.",
    },
    ctaLabel: {
      mr: "M1: सामान्यरूप व मुळे शिका",
      semi: "Launch M1 Standard & Roots",
      en: "Start M1 Standard & Roots",
    },
    ctaHref: "/books/algebra/quadratic-equations/standard-roots/",
  },
  {
    id: "alg2-story-2",
    tag: {
      mr: "प्रसंग २ • पॅराबोला व विवेचक Δ",
      semi: "Scene 2 • Roots, Completing Square & Δ",
      en: "Scene 2 • Factoring, Formula & Discriminant",
    },
    title: {
      mr: "b² − 4ac ठरवतो वर्गसमीकरणाच्या मुळांचे स्वरूप!",
      semi: "Discriminant Δ = b² − 4ac & Quadratic Formula (-b ± √Δ)/2a!",
      en: "How Discriminant Determines Parabola X-Intercepts",
    },
    line: {
      mr: "Δ > 0 असल्यास दोन भिन्न वास्तव मुळे, Δ = 0 साठी समान मुळे, तर Δ < 0 असल्यास वास्तव मुळे नसतात; तर α+β = -b/a व αβ = c/a!",
      semi: "Explore factorisation, completing the square, quadratic formula roots α, β, and framing equations from x² − (α+β)x + αβ = 0!",
      en: "Compare factorisation, completing the square, formula roots, and Vieta sum/product relations.",
    },
    ctaLabel: {
      mr: "प्रकरण २ गेम खेळा",
      semi: "Play Speed Sprint",
      en: "Play Ch. 2 Challenge",
    },
    ctaHref: "#challenge",
  },
  {
    id: "alg2-story-3",
    tag: {
      mr: "प्रसंग ३ • दैनंदिन उपयोजन (2.6 & PS2)",
      semi: "Scene 3 • Storehouses, Trains & Taps",
      en: "Scene 3 • Word Models & Problem Set 2",
    },
    title: {
      mr: "कांदाचाळ (पायथागोरस), वेग व नळ टाकी उदाहरणे!",
      semi: "Solve Kandachal Pythagoras, Train Speed & Dual-Tap Tank models!",
      en: "Real-World Quadratic Applications & Root Rejection",
    },
    line: {
      mr: "लांबी, वेग किंवा वय कधीही ऋण नसते — त्यामुळे मिळालेल्या दोन मुळांपैकी ऋण मूल्य वगळून अचूक उत्तर निवडले जाते.",
      semi: "Translate practical word problems into quadratics and discard negative lengths, speeds, or ages carefully.",
      en: "Convert geometry, travel, and work problems into standard quadratics and reject impossible negative roots.",
    },
    ctaLabel: {
      mr: "सूत्र तक्ता पहा",
      semi: "View Formula Sheet",
      en: "Open Formula Sheet",
    },
    ctaHref: "#formulas",
  },
];

export const ALGEBRA_CH2_MODULES: AlgCh2ModuleMeta[] = [
  {
    id: "standard-roots",
    number: 1,
    title: {
      mr: "सामान्यरूप ax²+bx+c=0 व मुळे (2.1)",
      semi: "Standard Form & Checking Roots (Set 2.1)",
      en: "Quadratic Form, Coefficients & Roots (2.1)",
    },
    subtitle: {
      mr: "कोटी २ ओळख, a,b,c किमती, मूळ पडताळा व सरावसंच 2.1 (Q1–Q6)",
      semi: "Degree-2 Test, Standard Form (p.31), k Value & Set 2.1 (Q1–Q6)",
      en: "3D Parabola Root Probe + Complete Practice Set 2.1",
    },
    pagesRef: "Pages 30–34",
    href: "/books/algebra/quadratic-equations/standard-roots/",
    isReady: true,
  },
  {
    id: "factorisation-square",
    number: 2,
    title: {
      mr: "अवयव (2.2) व पूर्ण वर्ग पद्धती (2.3)",
      semi: "Factorisation & Completing the Square (2.2–2.3)",
      en: "Factorisation (2.2) & Completing the Square (2.3)",
    },
    subtitle: {
      mr: "अवयव पद्धत (2.2 Q1–12★) व (x+b/2)² पूर्ण वर्ग पद्धत (2.3 Q1–6)",
      semi: "Middle-Term Split, Surd Factors & Completing Square Geometry",
      en: "3D Square-Tile Geometry + Complete Sets 2.2 & 2.3",
    },
    pagesRef: "Pages 34–39",
    href: "/books/algebra/quadratic-equations/factorisation-square/",
    isReady: true,
  },
  {
    id: "formula-discriminant",
    number: 3,
    title: {
      mr: "वर्गसूत्र (2.4), विवेचक Δ व मुळे-सहगुणक (2.5)",
      semi: "Formula, Discriminant Δ & Root Relations (2.4–2.5)",
      en: "Quadratic Formula (2.4), Δ & Vieta Relations (2.5)",
    },
    subtitle: {
      mr: "सूत्र (-b±√Δ)/2a, Δ=b²−4ac मुळांचे स्वरूप, α+β, αβ व 2.4–2.5",
      semi: "Formula Method, Discriminant Nature, α+β/-b/a & Sets 2.4–2.5",
      en: "3D Discriminant Slider & Complete Sets 2.4–2.5",
    },
    pagesRef: "Pages 39–50",
    href: "/books/algebra/quadratic-equations/formula-discriminant/",
    isReady: true,
  },
  {
    id: "applications-ps2",
    number: 4,
    title: {
      mr: "शाब्दिक उपयोजन (2.6) व संकीर्ण प्रश्नसंग्रह २",
      semi: "Word Applications (2.6) & Problem Set 2",
      en: "Applications (Set 2.6) & Problem Set 2 (Q1–Q15★)",
    },
    subtitle: {
      mr: "कांदाचाळ, गाडीचा वेग, नळ-टाकी (2.6 Q1–10★) व अधिकृत संकीर्ण 2 (Q1–15★)",
      semi: "Pythagoras, Train, Trapezium (2.6) & Complete Problem Set 2",
      en: "3D Application Models + Complete Set 2.6 & PS 2",
    },
    pagesRef: "Pages 50–54",
    href: "/books/algebra/quadratic-equations/applications-ps2/",
    isReady: true,
  },
];

export const ALG2_M1_CONCEPTS: (ConceptStep & {
  linkedMode?: Alg2M1Mode;
})[] = [
  {
    id: "quad-plot-intro",
    linkedMode: "plot-area",
    title: {
      mr: "१. वर्गबहुपदीपासून वर्गसमीकरण व संकेतचा भूखंड (पान ३०)",
      semi: "1. Quadratic Polynomial = 0 & Sanket's Plot Area (p. 30)",
      en: "1. From Quadratic Polynomials to Quadratic Equations",
    },
    body: {
      mr: "एका चलातील ज्या बहुपदीची कोटी १ असते ती रेषीय बहुपदी (उदा. 5x + 9, 3x − 7), आणि ज्या बहुपदीची कोटी २ असते ती वर्ग बहुपदी (उदा. x² + 3x − 5, 3x² − 5x, 5x²). वर्ग बहुपदीची किंमत 0 घेऊन वर्गसमीकरण तयार होते — उदा. x(x+10) = 200 ⇒ x² + 10x − 200 = 0!",
      semi: "Degree-1 polynomials (5x+9, 3x−7) are linear; degree-2 polynomials (x²+3x−5, 3x²−5x, 5x²) are quadratic. Equating a quadratic polynomial to 0 gives a quadratic equation!",
      en: "Equating a degree-2 polynomial in one variable to 0 produces a quadratic equation such as x² + 10x − 200 = 0.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}\\text{Area} = x(x + 10) = 200 \\\\ \\implies x^2 + 10x - 200 = 0\\end{gathered}",
      },
    ],
  },
  {
    id: "std-form-a-nonzero",
    linkedMode: "coeff-align",
    title: {
      mr: "२. वर्गसमीकरणाचे सामान्य रूप: ax² + bx + c = 0 (a ≠ 0) (पान ३१)",
      semi: "2. Standard Form ax² + bx + c = 0 & Extracting (a, b, c) (p. 31)",
      en: "2. General Form & Coefficient Rules",
    },
    body: {
      mr: "ज्या एका चलातील समीकरणात सर्व घातांक पूर्ण संख्या असून चलाचा मोठ्यात मोठा घातांक २ असतो, त्याचे सामान्य रूप ax² + bx + c = 0 असते (येथे a, b, c वास्तव संख्या व a ≠ 0!). गहाळ पदांसाठी सहगुणक 0 लिहा: उदा. y² = 2y − 7 ⇒ y² − 2y + 7 = 0 (a=1, b=-2, c=7), तर x² − 4 = 0 मध्ये b = 0!",
      semi: "Standard form is ax² + bx + c = 0 (a, b, c real, a ≠ 0). Rewrite all terms on LHS in descending powers (x², x, constant), putting 0 for missing terms!",
      en: "Always move all terms to LHS as ax² + bx + c = 0 with a ≠ 0 before reading coefficients a, b, and c.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}ax^2 + bx + c = 0 \\quad (a \\neq 0) \\\\ x^2 - 4 = 0 \\implies (a,b,c) = (1, 0, -4)\\end{gathered}",
      },
    ],
  },
  {
    id: "degree-2-traps",
    linkedMode: "degree-check",
    title: {
      mr: "३. वर्गसमीकरण ओळखण्याची कसोटी व बोर्ड सापळे (पान ३१, ३४)",
      semi: "3. Degree-2 Classifier & Denominator Traps (pp. 31, 34)",
      en: "3. Testing Whether an Equation Is Quadratic",
    },
    body: {
      mr: "वर्गसमीकरणासाठी ३ अटी: (१) फक्त एकच चल, (२) सर्व घातांक पूर्ण संख्या, (३) मोठा घातांक 2 (म्हणजे x² पद टिकून राहिले पाहिजे!). लक्ष द्या: m³ − 5m² + 4 = 0 मध्ये कोटी ३ असल्याने ते वर्गसमीकरण नाही! पण x + 1/x = -2 ला x ने गुणून x² + 2x + 1 = 0 मिळते ⇒ हे वर्गसमीकरण आहे; याउलट y² + 1/y = 2 ला y ने गुणून y³ − 2y + 1 = 0 (कोटी 3) होते ⇒ नाही!",
      semi: "Check simplified whole-number degree! m³ − 5m² + 4 = 0 and y² + 1/y = 2 (y³ − 2y + 1 = 0) have degree 3 ⇒ NOT quadratic. Whereas x + 1/x = -2 becomes x² + 2x + 1 = 0 ⇒ Quadratic!",
      en: "Clear denominators and cancel like terms before checking if a single variable remains with highest whole-number power 2.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}x+\\tfrac{1}{x}=-2 \\implies x^2+2x+1=0\\;(\\checkmark) \\\\ y^2+\\tfrac{1}{y}=2 \\implies y^3-2y+1=0\\;(\\times)\\end{gathered}",
      },
    ],
  },
  {
    id: "roots-verify-k",
    linkedMode: "root-probe",
    title: {
      mr: "४. वर्गसमीकरणाची मुळे (Roots) तपासणे व k ची किंमत काढणे (पान ३२–३३)",
      semi: "4. Checking Roots p(r) = 0 & Finding Unknown k (pp. 32–33)",
      en: "4. Verifying Quadratic Roots & Solving for Parameters",
    },
    body: {
      mr: "चलाच्या ज्या किमतीने वर्गसमीकरणाच्या दोन्ही बाजू समान होतात (p(r) = 0), तिला समीकरणचे मूळ (Root) किंवा उकल म्हणतात. उदा. x² + 5x − 6 मध्ये x = -6 ठेवल्यास 36 − 30 − 6 = 0 ⇒ -6 हे मूळ आहे; पण x = 2 वर 8 ≠ 0 ⇒ नाही! तसेच जर x = 5 हे kx² − 14x − 5 = 0 चे मूळ असेल, तर x = 5 ठेवून 25k − 75 = 0 ⇒ k = 3 मिळते.",
      semi: "If substituting x = r makes LHS = 0 (like x = -6 in x² + 5x − 6 = 0), then r is a root! Given a known root (say x = 5), plug it in directly to solve for unknown k.",
      en: "A value r is a root of ax² + bx + c = 0 iff ar² + br + c = 0.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}p(-6) = (-6)^2 + 5(-6) - 6 = 0\\;(\\checkmark) \\\\ p(2) = 2^2 + 5(2) - 6 = 8 \\neq 0\\;(\\times)\\end{gathered}",
      },
    ],
  },
];

export const ALG2_M1_PROBLEMS: Alg2M1Problem[] = [
  // ================= PRACTICE SET 2.1 (COMPLETE Q1–Q6, Page 34) =================
  {
    id: "ps21-q1-q2",
    code: "2.1 • Q1 & Q2(1–6)",
    category: "set21",
    marks: 2,
    presetMode: "degree-check",
    prompt: {
      mr: "सरावसंच 2.1 (1 व 2): कोणतीही २ वर्गसमीकरणे लिहा व Q2(1)–(6) पैकी कोणती वर्गसमीकरणे आहेत ते ठरवा.",
      semi: "Set 2.1 Q1 & Q2(1)–(6): Write 2 sample quadratics and classify all 6 equations.",
      en: "Set 2.1 Q1 & Q2(1)–(6): Identify which equations are quadratic.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;x^2+5x-2=0 \\\\ (2)\\;y^2=5y-10 \\\\ (3)\\;y^2+\\frac{1}{y}=2 \\\\ (4)\\;x+\\frac{1}{x}=-2 \\\\ (5)\\;(m+2)(m-5)=0 \\\\ (6)\\;m^3+3m^2-2=3m^3\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q1 (कोणतीही २ उदाहरणे): x² − 7x + 12 = 0 आणि 3y² + 5 = 0. Q2(1) x²+5x−2=0 (आहे ✓); Q2(2) y²−5y+10=0 (आहे ✓); Q2(5) (m+2)(m−5)=m²−3m−10=0 (आहे ✓).",
          semi: "Q1 Samples: x² − 7x + 12 = 0 & 3y² + 5 = 0. Q2(1), Q2(2) y²−5y+10=0, Q2(5) m²−3m−10=0 ⇒ All 3 ARE quadratic ✓!",
          en: "Q2(1), (2), and (5) simplify to degree 2 in one variable ⇒ Yes.",
        },
        latex: "\\begin{gathered}(1),(2),(5) \\implies \\text{Max index} = 2 \\\\ \\implies \\text{Quadratic}\\;(\\checkmark)\\end{gathered}",
      },
      {
        hint: {
          mr: "Q2(3) y ने गुणून y³ − 2y + 1 = 0 (कोटी 3 ⇒ नाही ✗); Q2(4) x ने गुणून x² + 2x + 1 = 0 (कोटी 2 ⇒ आहे ✓); Q2(6) 2m³ − 3m² + 2 = 0 (कोटी 3 ⇒ नाही ✗)!",
          semi: "Q2(3) ×y gives y³−2y+1=0 (Deg 3 ⇒ NO ✗); Q2(4) ×x gives x²+2x+1=0 (Deg 2 ⇒ YES ✓); Q2(6) gives 2m³−3m²+2=0 (Deg 3 ⇒ NO ✗)!",
          en: "(3) and (6) have degree 3 (Not quadratic); (4) reduces to x² + 2x + 1 = 0 (Quadratic).",
        },
        latex: "\\begin{gathered}(3),(6):\\;\\deg=3\\;(\\text{Not quad}) \\\\ (4):\\;x^2+2x+1=0\\;(\\checkmark)\\end{gathered}",
      },
    ],
    answerLatex: "\\begin{gathered}\\text{Quadratic: }(1),(2),(4),(5) \\\\ \\text{Not quadratic: }(3),(6)\\end{gathered}",
  },
  {
    id: "ps21-q3-all",
    code: "2.1 • Q3(1–6)",
    category: "set21",
    marks: 3,
    presetMode: "coeff-align",
    prompt: {
      mr: "सरावसंच 2.1 (3): सर्व ६ समीकरणे ax² + bx + c = 0 रूपात लिहून a, b, c च्या किमती ठरवा.",
      semi: "Set 2.1 Q3(1)–(6): Write all 6 in ax² + bx + c = 0 form and find (a, b, c).",
      en: "Set 2.1 Q3(1)–(6): Rewrite in standard quadratic form and list a, b, c.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;2y=10-y^2 \\\\ (2)\\;(x-1)^2=2x+3 \\\\ (3)\\;x^2+5x=-(3-x) \\\\ (4)\\;3m^2=2m^2-9 \\\\ (5)\\;p(3+6p)=-5 \\\\ (6)\\;x^2-9=13\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) y²+2y−10=0 ⇒ (1, 2, -10); (2) x²−2x+1 = 2x+3 ⇒ x²−4x−2=0 ⇒ (1, -4, -2); (3) x²+5x = -3+x ⇒ x²+4x+3=0 ⇒ (1, 4, 3).",
          semi: "(1) y²+2y−10=0 ⇒ (1, 2, -10); (2) x²−4x−2=0 ⇒ (1, -4, -2); (3) x²+4x+3=0 ⇒ (1, 4, 3).",
          en: "(1) (1, 2, -10); (2) (1, -4, -2); (3) (1, 4, 3).",
        },
        latex:
          "\\begin{gathered}(1)\\;y^2+2y-10=0 \\\\ (2)\\;x^2-4x-2=0 \\\\ (3)\\;x^2+4x+3=0\\end{gathered}",
      },
      {
        hint: {
          mr: "(4) 3m² − 2m² + 9 = 0 ⇒ m² + 0m + 9 = 0 ⇒ (1, 0, 9); (5) 6p² + 3p + 5 = 0 ⇒ (6, 3, 5); (6) x² + 0x − 22 = 0 ⇒ (1, 0, -22)!",
          semi: "(4) m²+0m+9=0 ⇒ (1, 0, 9); (5) 6p²+3p+5=0 ⇒ (6, 3, 5); (6) x²+0x−22=0 ⇒ (1, 0, -22)!",
          en: "(4) (1, 0, 9); (5) (6, 3, 5); (6) (1, 0, -22).",
        },
        latex:
          "\\begin{gathered}(4)\\;m^2+0m+9=0 \\\\ (5)\\;6p^2+3p+5=0 \\\\ (6)\\;x^2+0x-22=0\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(1)(1,2,-10),\\;(2)(1,-4,-2) \\\\ (3)(1,4,3),\\;(4)(1,0,9) \\\\ (5)(6,3,5),\\;(6)(1,0,-22)\\end{gathered}",
  },
  {
    id: "ps21-q4-1",
    code: "2.1 • Q4(1)",
    category: "set21",
    marks: 2,
    presetMode: "root-probe",
    prompt: {
      mr: "सरावसंच 2.1 (4.1): x² + 4x − 5 = 0 ची x = 1 व x = -1 ही मुळे आहेत का ते ठरवा.",
      semi: "Set 2.1 Q4(1): Determine whether x = 1 and x = -1 are roots of x² + 4x − 5 = 0.",
      en: "Set 2.1 Q4(1): Check if x = 1 and x = -1 satisfy x² + 4x − 5 = 0.",
    },
    statementLatex: "x^2 + 4x - 5 = 0;\\qquad x = 1,\\; -1",
    steps: [
      {
        hint: {
          mr: "x = 1 ठेवू: (1)² + 4(1) − 5 = 1 + 4 − 5 = 0 ⇒ x = 1 हे मूळ आहे ✓!",
          semi: "Put x = 1: 1² + 4(1) − 5 = 0 ⇒ x = 1 IS a root ✓!",
          en: "At x = 1, LHS = 1 + 4 − 5 = 0 (Root).",
        },
        latex: "\\text{At } x = 1:\\; (1)^2 + 4(1) - 5 = 0 \\;(\\checkmark\\text{ Root})",
      },
      {
        hint: {
          mr: "x = -1 ठेवू: (-1)² + 4(-1) − 5 = 1 − 4 − 5 = -8 ≠ 0 ⇒ x = -1 हे मूळ नाही ✗!",
          semi: "Put x = -1: (-1)² + 4(-1) − 5 = 1 − 4 − 5 = -8 ≠ 0 ⇒ NOT a root ✗!",
          en: "At x = -1, LHS = 1 − 4 − 5 = -8 ≠ 0 (Not a root).",
        },
        latex: "\\text{At } x = -1:\\; (-1)^2 + 4(-1) - 5 = -8 \\neq 0 \\;(\\times\\text{ Not Root})",
      },
    ],
    answerLatex: "x = 1\\text{ is a root};\\quad x = -1\\text{ is NOT a root}",
  },
  {
    id: "ps21-q4-2",
    code: "2.1 • Q4(2)",
    category: "set21",
    marks: 2,
    presetMode: "root-probe",
    prompt: {
      mr: "सरावसंच 2.1 (4.2): 2m² − 5m = 0 ची m = 2 व m = 5/2 ही मुळे आहेत का ते ठरवा.",
      semi: "Set 2.1 Q4(2): Check whether m = 2 and m = 5/2 are roots of 2m² − 5m = 0.",
      en: "Set 2.1 Q4(2): Check if m = 2 and m = 5/2 satisfy 2m² − 5m = 0.",
    },
    statementLatex: "2m^2 - 5m = 0;\\qquad m = 2,\\; \\frac{5}{2}",
    steps: [
      {
        hint: {
          mr: "m = 2 ठेवू: 2(2)² − 5(2) = 8 − 10 = -2 ≠ 0 ⇒ m = 2 मूळ नाही ✗.",
          semi: "Put m = 2: 2(4) − 10 = -2 ≠ 0 ⇒ m = 2 is NOT a root ✗.",
          en: "At m = 2, LHS = 8 − 10 = -2 ≠ 0.",
        },
        latex: "\\text{At } m = 2:\\; 2(2)^2 - 5(2) = -2 \\neq 0",
      },
      {
        hint: {
          mr: "m = 5/2 ठेवू: 2(25/4) − 5(5/2) = 25/2 − 25/2 = 0 ⇒ m = 5/2 हे मूळ आहे ✓!",
          semi: "Put m = 5/2: 2(25/4) − 25/2 = 25/2 − 25/2 = 0 ⇒ m = 5/2 IS a root ✓!",
          en: "At m = 5/2, LHS = 25/2 − 25/2 = 0 (Root).",
        },
        latex:
          "\\begin{gathered}m = \\tfrac{5}{2}:\\; 2\\left(\\tfrac{25}{4}\\right) - 5\\left(\\tfrac{5}{2}\\right) \\\\ = \\tfrac{25}{2} - \\tfrac{25}{2} = 0\\end{gathered}",
      },
    ],
    answerLatex: "m = 2\\text{ is NOT a root};\\quad m = \\frac{5}{2}\\text{ IS a root}",
  },
  {
    id: "ps21-q5",
    code: "2.1 • Q5",
    category: "set21",
    marks: 2,
    presetMode: "root-probe",
    prompt: {
      mr: "सरावसंच 2.1 (5): जर x = 3 हे kx² − 10x + 3 = 0 चे एक मूळ असेल, तर k ची किंमत किती?",
      semi: "Set 2.1 Q5: Find k if x = 3 is a root of kx² − 10x + 3 = 0.",
      en: "Set 2.1 Q5: If x = 3 is a root of kx² − 10x + 3 = 0, find k.",
    },
    statementLatex: "kx^2 - 10x + 3 = 0,\\quad \\text{Root } x = 3",
    steps: [
      {
        hint: {
          mr: "समीकरणात x = 3 ठेवू: k(3)² − 10(3) + 3 = 0 ⇒ 9k − 30 + 3 = 0.",
          semi: "Substitute x = 3: k(9) − 10(3) + 3 = 0 ⇒ 9k − 27 = 0.",
          en: "Substituting x = 3 yields 9k − 30 + 3 = 0.",
        },
        latex: "k(3)^2 - 10(3) + 3 = 0 \\implies 9k - 27 = 0",
      },
      {
        hint: {
          mr: "9k = 27 ⇒ k = 27 / 9 = 3!",
          semi: "9k = 27 ⇒ k = 3!",
          en: "9k = 27 ⇒ k = 3.",
        },
        latex: "9k = 27 \\implies k = 3",
      },
    ],
    answerLatex: "k = 3",
  },
  {
    id: "ps21-q6",
    code: "2.1 • Q6 Act.",
    category: "set21",
    marks: 3,
    presetMode: "root-probe",
    prompt: {
      mr: "सरावसंच 2.1 (6) कृती: 5m² + 2m + k = 0 चे एक मूळ -7/5 असेल तर चौकटी पूर्ण करून k काढा.",
      semi: "Set 2.1 Q6 Activity: One root of 5m² + 2m + k = 0 is -7/5. Fill the boxes to find k.",
      en: "Set 2.1 Q6: Complete the activity given m = -7/5 is a root of 5m² + 2m + k = 0.",
    },
    statementLatex: "5m^2 + 2m + k = 0,\\quad \\text{Root } = -\\frac{7}{5}",
    steps: [
      {
        hint: {
          mr: "मूळ = [-7/5] ठेवू: 5 × [-7/5]² + 2 × [-7/5] + k = 0 ⇒ [49/5] + [-14/5] + k = 0!",
          semi: "Put m = [-7/5]: 5×(49/25) + 2×(-7/5) + k = 0 ⇒ [49/5] + [-14/5] + k = 0!",
          en: "5(49/25) + 2(-7/5) + k = 49/5 − 14/5 + k = 0.",
        },
        latex:
          "\\begin{gathered}5\\left[-\\tfrac{7}{5}\\right]^2 + 2\\left[-\\tfrac{7}{5}\\right] + k = 0 \\\\ \\implies \\left[\\tfrac{49}{5}\\right] + \\left[-\\tfrac{14}{5}\\right] + k = 0\\end{gathered}",
      },
      {
        hint: {
          mr: "(49 − 14)/5 = 35/5 = [7]! म्हणून [7] + k = 0 ⇒ k = [-7]!",
          semi: "35/5 = [7] ⇒ [7] + k = 0 ⇒ k = [-7]!",
          en: "7 + k = 0 gives k = -7.",
        },
        latex: "[7] + k = 0 \\implies k = [-7]",
      },
    ],
    answerLatex: "\\text{Boxes: } -\\frac{7}{5},\\; \\frac{49}{5},\\; -\\frac{14}{5},\\; 7,\\; -7",
  },

  // ================= TEXTBOOK EXAMPLES & ACTIVITIES (pp. 30–34) =================
  {
    id: "alg2-m1-act-p30-31",
    code: "pp.30–31 Act.",
    category: "examples",
    marks: 2,
    presetMode: "plot-area",
    prompt: {
      mr: "पान ३०–३१ कृती व भूखंड उदाहरण: रेषीय विरुद्ध वर्ग बहुपदी ओळखा आणि संकेतच्या 200 चौमी भूखंडाचे समीकरण व सारणी पूर्ण करा.",
      semi: "Pages 30–31 Activities & Plot Ex.: Linear vs Quadratic, Index Form boxes & Standard Form Table.",
      en: "Complete Pages 30–31 polynomial classification, plot example, and table.",
    },
    statementLatex:
      "\\begin{gathered}5x+9,\\; x^2+3x-5,\\; 3x-7,\\; 3x^2-5x,\\; 5x^2 \\\\ \\text{Table: } y^2=2y-7,\\quad x^2+2x=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "रेषीय (कोटी १): 5x+9, 3x−7; वर्ग (कोटी २): x²+3x−5, 3x²−5x, 5x². भूखंड: x(x+10)=200 ⇒ x²+10x−200=0!",
          semi: "Linear: 5x+9, 3x−7; Quadratic: x²+3x−5, 3x²−5x, 5x². Plot: x² + 10x − 200 = 0. x coeffs: 3, [-5], [0]; constants: [-5], [0], [0].",
          en: "Linear: 5x+9, 3x−7; Quadratic: x²+3x−5, 3x²−5x, 5x².",
        },
        latex: "x^2 + 10x - 200 = 0",
      },
      {
        hint: {
          mr: "पान ३१ तक्ता: y²=2y−7 ⇒ y²−2y+7=0 (a=1, b=-2, c=7); आणि x²+2x=0 ⇒ x²+2x+0=0 (a=1, b=2, c=0)!",
          semi: "p.31 Table: y²−2y+7=0 ⇒ (1, -2, 7); x²+2x+0=0 ⇒ (1, 2, 0)!",
          en: "y² − 2y + 7 = 0 gives (1, -2, 7); x² + 2x + 0 = 0 gives (1, 2, 0).",
        },
        latex: "\\begin{gathered}y^2-2y+7=0:\\;(1,-2,7) \\\\ x^2+2x+0=0:\\;(1,2,0)\\end{gathered}",
      },
    ],
    answerLatex: "\\text{Both activities completed}",
  },
  {
    id: "alg2-m1-ex-p31-classify",
    code: "pp.31–32 Ex.(1)",
    category: "examples",
    marks: 2,
    presetMode: "degree-check",
    prompt: {
      mr: "पान ३१–३२ सोडवलेले उदा. (1): खालीलपैकी कोणती समीकरणे वर्गसमीकरणे आहेत ते ठरवा.",
      semi: "Pages 31–32 Solved Ex.(1): Decide which of the 4 equations are quadratic equations.",
      en: "Pages 31–32 Solved Ex.(1): Classify each equation as quadratic or not.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;3x^2-5x+3=0 \\\\ (2)\\;9y^2+5=0 \\\\ (3)\\;m^3-5m^2+4=0 \\\\ (4)\\;(l+2)(l-5)=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) 3x²−5x+3=0 मध्ये एकच चल x व मोठा घातांक २ ⇒ आहे ✓. (2) 9y²+5=0 मध्ये एकच चल y व मोठा घातांक २ ⇒ आहे ✓.",
          semi: "(1) Only var x, max index 2 ⇒ Quadratic ✓. (2) 9y²+0y+5=0: only var y, max index 2 ⇒ Quadratic ✓.",
          en: "(1) and (2) both have one variable with maximum index 2 ⇒ Quadratic.",
        },
        latex: "\\begin{gathered}(1)\\;3x^2-5x+3=0\\;(\\checkmark) \\\\ (2)\\;9y^2+5=0\\;(\\checkmark)\\end{gathered}",
      },
      {
        hint: {
          mr: "(3) m³−5m²+4=0 मध्ये मोठा घातांक ३ (२ नाही) ⇒ वर्गसमीकरण नाही ✗. (4) विस्तार: l²−3l−10=0 (एकच चल l, कोटी २) ⇒ आहे ✓!",
          semi: "(3) Max index is 3 ≠ 2 ⇒ NOT quadratic ✗. (4) Expands to l² − 3l − 10 = 0 (Deg 2) ⇒ Quadratic ✓!",
          en: "(3) Max index is 3 (Not quadratic); (4) simplifies to l² − 3l − 10 = 0 (Quadratic).",
        },
        latex: "\\begin{gathered}(3)\\;\\deg=3\\;(\\times) \\\\ (4)\\;l^2-3l-10=0\\;(\\checkmark)\\end{gathered}",
      },
    ],
    answerLatex: "\\begin{gathered}\\text{Quadratic: }(1),(2),(4) \\\\ \\text{Not Quadratic: }(3)\\end{gathered}",
  },
  {
    id: "alg2-m1-ex-p31-32",
    code: "pp.31–33 Ex & Act",
    category: "examples",
    marks: 3,
    presetMode: "root-probe",
    prompt: {
      mr: "पान ३१–३३ उदा. (1), उकल (3/2, -2) व कृती (x = 5 ⇒ k = 3): सोडवलेली उदाहरणे तपासा.",
      semi: "Pages 31–33 Solved Examples & Activity: 2x² − 7x + 6 = 0 at (3/2, -2) & Activity k = 3.",
      en: "Check roots of 2x² − 7x + 6 = 0 and solve Page 33 activity for k.",
    },
    statementLatex:
      "\\begin{gathered}2x^2-7x+6=0\\;\\text{at } x=\\tfrac{3}{2},-2 \\\\ kx^2-14x-5=0\\;(\\text{root }5)\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "x = 3/2: 2(9/4) − 7(3/2) + 6 = 9/2 − 21/2 + 12/2 = 0 (उकल ✓). तर x = -2: 2(4) + 14 + 6 = 28 ≠ 0 (उकल नाही ✗).",
          semi: "x = 3/2 gives 0 (Solution ✓); x = -2 gives 28 ≠ 0 (Not a solution ✗).",
          en: "3/2 gives 0 (solution); -2 gives 28 ≠ 0 (not solution).",
        },
        latex: "\\begin{gathered}x=\\tfrac{3}{2}:\\; 0\\;(\\checkmark) \\\\ x=-2:\\; 28 \\neq 0\\;(\\times)\\end{gathered}",
      },
      {
        hint: {
          mr: "पान ३३ कृती: x = [5] ठेवू ⇒ 25k − [75] = 0 ⇒ 25k = [75] ⇒ k = 75/25 = 3!",
          semi: "p.33 Activity: 25k − 70 − 5 = 0 ⇒ 25k − [75] = 0 ⇒ 25k = [75] ⇒ k = [75]/[25] = 3!",
          en: "25k − 75 = 0 ⇒ k = 75/25 = 3.",
        },
        latex: "25k - 75 = 0 \\implies k = \\frac{75}{25} = 3",
      },
    ],
    answerLatex: "x=\\frac{3}{2}\\;(\\checkmark),\\quad k = 3",
  },
  {
    id: "alg2-m1-recall-p34",
    code: "p.34 Recall",
    category: "examples",
    marks: 2,
    presetMode: "coeff-align",
    prompt: {
      mr: "पान ३४ जरा आठवूया (अवयव उजळणी): x²−4x−5, 2m²−5m आणि a²−25 चे अवयव पाडा.",
      semi: "Page 34 Factor Recall Activity: Factorise x²−4x−5, 2m²−5m, and a²−25.",
      en: "Factorise the 3 warm-up polynomials ahead of Module 2.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;x^2-4x-5 \\\\ (2)\\;2m^2-5m \\\\ (3)\\;a^2-25\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) x² − 5x + 1x − 5 = x(x−5) + 1(x−5) = (x−5)(x+1); (2) m कॉमन घ्या ⇒ m(2m−5); (3) a² − 5² = (a+5)(a−5)!",
          semi: "(1) (x − 5)(x + 1); (2) m(2m − 5); (3) (a + 5)(a − 5)!",
          en: "(x−5)(x+1); m(2m−5); (a+5)(a−5).",
        },
        latex: "\\begin{gathered}(x-5)(x+1) \\\\ m(2m-5),\\quad (a+5)(a-5)\\end{gathered}",
      },
    ],
    answerLatex: "\\begin{gathered}(x-5)(x+1) \\\\ m(2m-5),\\quad (a+5)(a-5)\\end{gathered}",
  },
];

export const ALG2_M1_QUIZ: TrigQuizQuestion[] = [
  {
    id: "alg2-m1-q1",
    question: {
      mr: "[संकीर्ण 2 Q1(1) पान ५३] खालीलपैकी कोणते वर्गसमीकरण आहे?",
      semi: "[PS 2 Q1(1) p.53] Which of the following is a quadratic equation?",
      en: "[Problem Set 2 Q1(1)] Which one is a quadratic equation?",
    },
    options: [
      { label: "5/x − 3 = x²", correct: false },
      { label: "x(x + 5) = 2", correct: true },
      { label: "n − 1 = 2n", correct: false },
      { label: "(1/x²)(x + 2) = x", correct: false },
    ],
    explanation: {
      mr: "x(x + 5) = 2 म्हणजेच x² + 5x − 2 = 0 (कोटी २)! तर पर्याय (A) व (D) मध्ये x³ व (C) मध्ये कोटी 1 येते.",
      semi: "x(x + 5) = 2 simplifies to x² + 5x − 2 = 0 (Degree 2!). Options A & D become degree 3, C is degree 1.",
      en: "x(x + 5) = 2 expands cleanly to x² + 5x − 2 = 0.",
    },
    explanationLatex: "x(x+5)=2 \\implies x^2 + 5x - 2 = 0 \\;(\\text{Degree } 2)",
  },
  {
    id: "alg2-m1-q2",
    question: {
      mr: "[संकीर्ण 2 Q1(2) पान ५३] खालीलपैकी कोणते वर्गसमीकरण नाही?",
      semi: "[PS 2 Q1(2) p.53] Out of the following, which one is NOT a quadratic equation?",
      en: "[Problem Set 2 Q1(2)] Which of these is NOT a quadratic equation?",
    },
    options: [
      { label: "x² + 4x = 11 + x²", correct: true },
      { label: "x² = 4x", correct: false },
      { label: "5x² = 90", correct: false },
      { label: "2x − x² = x² + 5", correct: false },
    ],
    explanation: {
      mr: "दोन्ही बाजूंचे x² रद्द होतात ⇒ 4x − 11 = 0 ही कोटी 1 ची रेषीय समीकरण बनते (a = 0)! तर (D) मध्ये 2x² − 2x + 5 = 0 शिल्लक राहते.",
      semi: "Cancel x² on both sides in x² + 4x = 11 + x² ⇒ 4x − 11 = 0 (a = 0 ⇒ Linear, NOT quadratic!).",
      en: "The x² terms cancel out, leaving 4x − 11 = 0 (linear).",
    },
    explanationLatex: "x^2 + 4x = 11 + x^2 \\implies 4x - 11 = 0 \\;(a = 0)",
  },
  {
    id: "alg2-m1-q3",
    question: {
      mr: "[संकीर्ण 2 Q1(8) पान ५३] x² + mx − 5 = 0 या वर्गसमीकरणाचे एक मूळ 2 असेल, तर m ची किंमत किती?",
      semi: "[PS 2 Q1(8) p.53] One of the roots of x² + mx − 5 = 0 is 2; find m:",
      en: "[Problem Set 2 Q1(8)] If 2 is a root of x² + mx − 5 = 0, m equals:",
    },
    options: [
      { label: "-2", correct: false },
      { label: "-1/2", correct: false },
      { label: "1/2", correct: true },
      { label: "2", correct: false },
    ],
    explanation: {
      mr: "x = 2 ठेवू: (2)² + m(2) − 5 = 0 ⇒ 4 + 2m − 5 = 0 ⇒ 2m − 1 = 0 ⇒ m = 1/2!",
      semi: "Put x = 2: 2² + 2m − 5 = 0 ⇒ 2m − 1 = 0 ⇒ m = 1/2!",
      en: "4 + 2m − 5 = 0 gives 2m = 1 ⇒ m = 1/2.",
    },
    explanationLatex: "2^2 + 2m - 5 = 0 \\implies 2m = 1 \\implies m = \\frac{1}{2}",
  },
  {
    id: "alg2-m1-q4",
    question: {
      mr: "[सरावसंच 2.1 Q3(2)] (x − 1)² = 2x + 3 चे सामान्य रूप ax² + bx + c = 0 लिहिल्यास (a, b, c) किती?",
      semi: "[Set 2.1 Q3(2)] Expanding (x − 1)² = 2x + 3 into ax² + bx + c = 0 gives (a, b, c) =",
      en: "[Set 2.1 Q3(2)] Standard form coefficients (a, b, c) for (x − 1)² = 2x + 3 are:",
    },
    options: [
      { label: "(1, -2, -3)", correct: false },
      { label: "(1, -4, -2)", correct: true },
      { label: "(1, 0, -2)", correct: false },
      { label: "(1, -4, 4)", correct: false },
    ],
    explanation: {
      mr: "x² − 2x + 1 = 2x + 3 ⇒ x² − 2x − 2x + 1 − 3 = 0 ⇒ x² − 4x − 2 = 0 ⇒ (1, -4, -2)!",
      semi: "x² − 2x + 1 = 2x + 3 ⇒ x² − 4x − 2 = 0 ⇒ a = 1, b = -4, c = -2!",
      en: "x² − 4x − 2 = 0 has (a, b, c) = (1, -4, -2).",
    },
    explanationLatex: "x^2 - 2x + 1 = 2x + 3 \\implies x^2 - 4x - 2 = 0",
  },
  {
    id: "alg2-m1-q5",
    question: {
      mr: "[सरावसंच 2.1 Q2(3) सापळा] y² + 1/y = 2 हे वर्गसमीकरण का नाही?",
      semi: "[Set 2.1 Q2(3) Trap] Why is y² + 1/y = 2 NOT a quadratic equation?",
      en: "[Set 2.1 Q2(3)] Why is y² + 1/y = 2 classified as NOT quadratic?",
    },
    options: [
      { label: "It becomes y³ − 2y + 1 = 0 (Degree 3)", correct: true },
      { label: "Because variable is y instead of x", correct: false },
      { label: "Because a = 0", correct: false },
      { label: "It has two variables", correct: false },
    ],
    explanation: {
      mr: "दोन्ही बाजूंना y ने गुणल्यास y³ + 1 = 2y ⇒ y³ − 2y + 1 = 0 मिळते — चलाचा मोठ्यात मोठा घातांक ३ (२ नाही) असल्याने हे घनसमीकरण आहे!",
      semi: "Multiplying by y gives y³ − 2y + 1 = 0, whose maximum exponent is 3 ≠ 2!",
      en: "Clearing 1/y creates y³, making maximum index 3 instead of 2.",
    },
    explanationLatex: "y^2 + \\frac{1}{y} = 2 \\implies y^3 - 2y + 1 = 0 \\;(\\deg = 3)",
  },
  {
    id: "alg2-m1-q6",
    question: {
      mr: "[सरावसंच 2.1 Q5] जर x = 3 हे kx² − 10x + 3 = 0 चे मूळ असेल, तर k = किती?",
      semi: "[Set 2.1 Q5] If x = 3 is a root of kx² − 10x + 3 = 0, find k:",
      en: "[Set 2.1 Q5] Value of k when x = 3 is a root of kx² − 10x + 3 = 0:",
    },
    options: [
      { label: "k = -3", correct: false },
      { label: "k = 9", correct: false },
      { label: "k = 3", correct: true },
      { label: "k = 27", correct: false },
    ],
    explanation: {
      mr: "k(3)² − 10(3) + 3 = 0 ⇒ 9k − 27 = 0 ⇒ k = 3!",
      semi: "9k − 30 + 3 = 0 ⇒ 9k = 27 ⇒ k = 3!",
      en: "9k − 27 = 0 yields k = 3.",
    },
    explanationLatex: "9k - 30 + 3 = 0 \\implies 9k = 27 \\implies k = 3",
  },
];
