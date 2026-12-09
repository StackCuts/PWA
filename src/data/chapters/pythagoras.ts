import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type PythagorasM1Mode =
  | "triplet"
  | "tri306090"
  | "tri454590"
  | "trapezium-proof";

export interface PythagorasModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  isReady: boolean;
  href: string;
}

export interface PythagorasM1Problem {
  id: string;
  code: string;
  category: "ps21" | "examples";
  marks: 2 | 3 | 4;
  presetMode: PythagorasM1Mode;
  presetA: number;
  presetB: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const PYTHAGORAS_STORY_SLIDES = [
  {
    id: "squares-meaning",
    badge: {
      mr: "३D चौरस क्षेत्रफळ",
      semi: "3D Squares on Triangle Sides",
      en: "Why a² + b² = c² Visually",
    },
    title: {
      mr: "कर्णावरील चौरस = इतर दोन बाजूंवरील चौरसांची बेरीज!",
      semi: "Square on Hypotenuse = Sum of Squares on Legs",
      en: "The Square on the Hypotenuse Equals Both Leg Squares Combined",
    },
    body: {
      mr: "काटकोन त्रिकोणाच्या (3, 4, 5) बाजूंवर प्रत्यक्ष चौरस काढल्यास 3² + 4² = 9 + 16 = 25 = 5² हा समतोल दिसतो!",
      semi: "3, 4, 5 या बाजूंच्या चौरसांचे क्षेत्रफळ 9 + 16 = 25 हे तंतोतंत कर्णावरील 5² चौरसाइतके असते!",
      en: "On a (3, 4, 5) right triangle, physical squares of area 9 and 16 add up exactly to the 5² = 25 hypotenuse square.",
    },
  },
  {
    id: "ladder-street",
    badge: {
      mr: "रिअल-लाईफ शिडी (2.1 Q10★)",
      semi: "Street & Ladder (Set 2.1 Q10★)",
      en: "Real-Life Ladder Across a Street",
    },
    title: {
      mr: "५.८ मी शिडी दोन्ही इमारतींना टेकते — रस्त्याची रुंदी किती?",
      semi: "5.8 m Ladder Reaches Both Windows: Find Street Width",
      en: "Same 5.8 m Ladder Pivots Between Two Buildings",
    },
    body: {
      mr: "दोन्ही बाजूंनी काटकोन त्रिकोण बनतात: √(5.8² − 4²) = 4.2 मी आणि √(5.8² − 4.2²) = 4.0 मी ⇒ एकूण रुंदी = 8.2 मी!",
      semi: "दोन्ही काटकोन त्रिकोणांत कर्ण 5.8 मी समान आहे: 4.2 + 4.0 = 8.2 m रस्ता!",
      en: "Pivoting a 5.8 m ladder to heights 4 m and 4.2 m solves two right triangles to give 4.2 + 4.0 = 8.2 m!",
    },
  },
  {
    id: "special-angles",
    badge: {
      mr: "३०°-६०°-९०° व ४५°-४५°-९०°",
      semi: "Special Triangle Shortcuts",
      en: "30°-60°-90° & 45°-45°-90° Shortcuts",
    },
    title: {
      mr: "फक्त कर्ण व कोन माहित असताना झटपट बाजू काढा!",
      semi: "Instant Side Lengths from Hypotenuse Only",
      en: "Instant Side Formulas Without Running Pythagoras Twice",
    },
    body: {
      mr: "30° समोर ½ कर्ण, 60° समोर (√3/2) कर्ण आणि 45° समोर (1/√2) कर्ण — परीक्षेत सर्वात जलद ट्रिक!",
      semi: "30° → ½ Hyp, 60° → (√3/2) Hyp आणि 45° → (1/√2) Hyp या ३ गुणधर्मांनी झटपट उत्तरे निघतात!",
      en: "Opposite 30° is ½ Hyp, opposite 60° is (√3/2) Hyp, and 45°-45°-90° legs are (1/√2) Hyp.",
    },
  },
];

export const PYTHAGORAS_MODULES: PythagorasModuleMeta[] = [
  {
    id: "triplets-special",
    number: 1,
    title: {
      mr: "१. त्रिकुटे, 30°-60°-90° व 45°-45°-90° (2.1)",
      semi: "Triplets, 30°-60°-90° & 45°-45°-90° (Set 2.1)",
      en: "Pythagorean Triplets & Special Triangles (Set 2.1)",
    },
    subtitle: {
      mr: "(a²+b², a²-b², 2ab) सूत्र, पान 32 कृती व सरावसंच 2.1 (Q1,4,5,6,8,10★)",
      semi: "3D Side-Squares, Triplet Formula, Ex. 1,2,5,6 & Set 2.1",
      en: "3D Side-Squares, Triplets, Page 32 Proof & Set 2.1",
    },
    pagesRef: "Pages 30–32, 36–39",
    isReady: true,
    href: "/books/geometry/pythagoras/triplets-special/",
  },
  {
    id: "geometric-mean",
    number: 2,
    title: {
      mr: "२. काटकोन समरूपता, भूमितीमध्य व प्रमेय सिद्धता",
      semi: "Geometric Mean Theorem & Pythagoras Proofs (2.1)",
      en: "Geometric Mean & Similarity Proofs (Set 2.1)",
    },
    subtitle: {
      mr: "QS² = PS×SR, पायथागोरस व व्यत्यास सिद्धता, उदा. 3,4,7 व 2.1 (Q2,3,7,9★)",
      semi: "Right Triangle Similarity, Proofs & Set 2.1 Q2, 3, 7, 9★",
      en: "Right-Triangle Similarity, Geometric Mean & Proofs",
    },
    pagesRef: "Pages 33–39",
    isReady: true,
    href: "/books/geometry/pythagoras/geometric-mean/",
  },
  {
    id: "apollonius",
    number: 3,
    title: {
      mr: "३. पायथागोरस उपयोजन व अपोलोनियसचे प्रमेय (2.2)",
      semi: "Pythagoras Applications & Apollonius Theorem (2.2)",
      en: "Acute/Obtuse Applications & Apollonius Theorem (Set 2.2)",
    },
    subtitle: {
      mr: "लघुकोन/विशालकोन संबंध, AB²+AC² = 2AM²+2BM² व संपूर्ण सरावसंच 2.2",
      semi: "Acute/Obtuse Proofs, Rhombus Ex. 2 & All 5 Qs of Set 2.2",
      en: "Apollonius Proof, Median Problems & Complete Set 2.2",
    },
    pagesRef: "Pages 40–43",
    isReady: true,
    href: "/books/geometry/pythagoras/apollonius/",
  },
  {
    id: "problem-set-2",
    number: 4,
    title: {
      mr: "४. संपूर्ण संकीर्ण प्रश्नसंग्रह २ (Q1–Q18★)",
      semi: "Complete Problem Set 2 (8 MCQs + Q2–Q18★)",
      en: "Complete Problem Set 2 (MCQs & Board HOTS)",
    },
    subtitle: {
      mr: "सर्व ८ बहुपर्यायी, समभुज उंची, समलंब चौकोन व सर्व ★ प्रश्न",
      semi: "Problem Set 2 Q1(1–8) & Q2–Q18 Incl. All ★ Starred Qs",
      en: "Complete Board Revision: Problem Set 2 Q1 to Q18★",
    },
    pagesRef: "Pages 43–46",
    isReady: true,
    href: "/books/geometry/pythagoras/problem-set-2/",
  },
];

export const PYTHAGORAS_M1_CONCEPTS: (ConceptStep & {
  linkedMode?: PythagorasM1Mode;
})[] = [
  {
    id: "triplet-formula",
    linkedMode: "triplet",
    title: {
      mr: "पायरी १: पायथागोरसचे त्रिकुट व बनविण्याचे सूत्र (पान 30–31)",
      semi: "Step 1: Pythagorean Triplets & Generator Formula (Pages 30–31)",
      en: "Step 1: Pythagorean Triplets & Generator Formula (Pages 30–31)",
    },
    body: {
      mr: "नैसर्गिक संख्यांच्या त्रिकुटात सर्वात मोठ्या संख्येचा वर्ग हा उरलेल्या दोन संख्यांच्या वर्गांच्या बेरजेइतका असेल, तर ते 'पायथागोरसचे त्रिकुट' असते! तसेच a > b नैसर्गिक संख्या घेऊन [(a²+b²), (a²−b²), (2ab)] या सूत्राने नवीन त्रिकुटे मिळतात.",
      semi: "सर्वात मोठ्या संख्येचा वर्ग = उरलेल्या दोन संख्यांच्या वर्गांची बेरीज असल्यास ते Pythagorean Triplet असते! जसे (11, 60, 61): 11² + 60² = 3721 = 61².",
      en: "In a triplet of natural numbers, if the square of the largest equals the sum of squares of the other two, it is a Pythagorean triplet. For a > b, [(a²+b²), (a²−b²), 2ab] always generates one!",
    },
    formulas: [
      {
        latex: "PR^2 = PQ^2 + QR^2 \\quad (\\text{or } q^2 = p^2 + r^2)",
      },
      {
        latex:
          "a > b \\implies \\big[(a^2 + b^2),\\; (a^2 - b^2),\\; (2ab)\\big] \\;\\text{is always a Triplet!}",
      },
    ],
    note: {
      mr: "उदा. a = 5, b = 3 ⇒ 5²+3² = 34, 5²−3² = 16, 2(5)(3) = 30 ⇒ (34, 16, 30)!",
      semi: "Standard Triplets लक्षात ठेवा: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (11,60,61)!",
      en: "Example: a = 5, b = 3 gives (34, 16, 30). Common SSC triplets: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (11,60,61).",
    },
  },
  {
    id: "prop-30-60-90",
    linkedMode: "tri306090",
    title: {
      mr: "पायरी २: 30°-60°-90° त्रिकोणाचा गुणधर्म व व्यत्यास (पान 31, 35)",
      semi: "Step 2: 30°-60°-90° Triangle Theorem & Converse (Pages 31, 35)",
      en: "Step 2: 30°-60°-90° Triangle Property & Converse (Pages 31, 35)",
    },
    body: {
      mr: "काटकोन त्रिकोणाचे लघुकोन 30° व 60° असतील, तर 30° कोनासमोरील बाजू कर्णाच्या निम्मी (½) व 60° कोनासमोरील बाजू कर्णाच्या (√3/2) पट असते. व्यत्यास: काटकोन त्रिकोणात एक बाजू कर्णाच्या निम्मी असल्यास तिच्या समोरील कोन 30° असतो!",
      semi: "30° समोरील बाजू = ½ × कर्ण आणि 60° समोरील बाजू = (√3/2) × कर्ण! (Converse: एक बाजू कर्णाच्या निम्मी असल्यास समोरचा कोन = 30°!).",
      en: "In a 30°-60°-90° triangle, side opposite 30° = ½ × hypotenuse and side opposite 60° = (√3/2) × hypotenuse. Converse: if a leg equals ½ hypotenuse, its opposite angle is 30°.",
    },
    formulas: [
      {
        latex:
          "\\text{Side opp. } 30^\\circ = \\frac{1}{2} \\times \\text{Hyp},\\qquad \\text{Side opp. } 60^\\circ = \\frac{\\sqrt{3}}{2} \\times \\text{Hyp}",
      },
      {
        latex:
          "\\text{Ex (Fig. 2.2): } LN=6 \\implies MN = 3,\\; LM = 3\\sqrt{3}",
      },
    ],
  },
  {
    id: "prop-45-45-90",
    linkedMode: "tri454590",
    title: {
      mr: "पायरी ३: 45°-45°-90° समद्विभुज काटकोन त्रिकोण (पान 32)",
      semi: "Step 3: 45°-45°-90° Isosceles Right Triangle Theorem (Page 32)",
      en: "Step 3: 45°-45°-90° Triangle Theorem (Page 32)",
    },
    body: {
      mr: "काटकोन त्रिकोणाचे लघुकोन 45° व 45° असतील तर काटकोन करणारी प्रत्येक बाजू ही कर्णाच्या (1/√2) पट असते. यावरून चौरसाचा कर्ण = बाजू × √2 हे ही सहज मिळते!",
      semi: "दोन्ही लघुकोन 45° असल्यास दोन्ही काटकोन बाजू समान असतात आणि प्रत्येकी (1/√2) × कर्ण इतकी असते!",
      en: "If acute angles are 45° and 45°, both perpendicular legs are equal and each is (1/√2) times the hypotenuse (Square diagonal = side × √2).",
    },
    formulas: [
      {
        latex: "XY = XZ = \\frac{1}{\\sqrt{2}} \\times ZY",
      },
      {
        latex:
          "\\text{Ex (Fig. 2.3): } ZY = 3\\sqrt{2} \\implies XY = XZ = \\frac{1}{\\sqrt{2}} \\times 3\\sqrt{2} = 3\\text{ cm}",
      },
    ],
  },
  {
    id: "trapezium-activity-p32",
    linkedMode: "trapezium-proof",
    title: {
      mr: "पायरी ४: पान 32 कृती — समलंब चौकोनावरून पायथागोरस सिद्धता",
      semi: "Step 4: Page 32 Activity — Trapezium Area Proof of Pythagoras",
      en: "Step 4: Page 32 Activity — Proving Pythagoras via Trapezium Area",
    },
    body: {
      mr: "आकृती 2.4 मध्ये दोन एकरूप काटकोन त्रिकोण (बाजू x, y व कर्ण z) आणि एक समद्विभुज काटकोन त्रिकोण (बाजू z, z) जोडून समलंब चौकोन बनतो. समलंब चौकोनाचे क्षेत्रफळ = तिन्ही त्रिकोणांचे क्षेत्रफळ घेऊन x² + y² = z² सिद्ध होते!",
      semi: "आकृती 2.4 पहा: Trapezium Area = ½(x + y)(x + y) आणि तीन त्रिकोण = 2(½xy) + ½z². दोन्ही बाजू समान धरताच x² + y² = z² मिळते!",
      en: "Joining two congruent right triangles (x, y, z) and one isosceles right triangle (z, z) forms a trapezium of parallel sides x, y and height (x+y). Equating its area to the 3 triangles yields x² + y² = z²!",
    },
    formulas: [
      {
        latex:
          "\\frac{1}{2}(x+y)(x+y) = 2\\!\\left(\\frac{1}{2}xy\\right) + \\frac{1}{2}z^2",
      },
      {
        latex:
          "x^2 + 2xy + y^2 = 2xy + z^2 \\implies x^2 + y^2 = z^2",
      },
    ],
  },
];

export const PYTHAGORAS_M1_PROBLEMS: PythagorasM1Problem[] = [
  // ================= PRACTICE SET 2.1 (Triplets & Special Angles: Q1, 4, 5, 6, 8, 10★) =================
  {
    id: "ps21-q1",
    code: "2.1 • Q1 (1–6)",
    category: "ps21",
    marks: 3,
    presetMode: "triplet",
    presetA: 3,
    presetB: 4,
    prompt: {
      mr: "सरावसंच 2.1 (1): खालीलपैकी पायथागोरसची त्रिकुटे कोणती आहेत ते सकारण लिहा: (1) (3,5,4), (2) (4,9,12), (3) (5,12,13), (4) (24,70,74), (5) (10,24,27), (6) (11,60,61).",
      semi: "Practice Set 2.1 Q1 (1–6): Identify all 6 triplets with square comparison reason.",
      en: "Identify, with reason, which of (3,5,4), (4,9,12), (5,12,13), (24,70,74), (10,24,27), (11,60,61) are Pythagorean triplets.",
    },
    statementLatex:
      "\\text{Rule: Largest}^2 \\stackrel{?}{=} \\text{Side}_1^2 + \\text{Side}_2^2",
    steps: [
      {
        hint: {
          mr: "भाग (1) ते (3): (3,5,4) मध्ये 5² = 25 = 3²+4² (त्रिकुट आहे); (4,9,12) मध्ये 144 ≠ 97 (नाही); (5,12,13) मध्ये 169 = 25+144 (आहे).",
          semi: "Parts (1)–(3): (3,5,4) ✓ [25=9+16], (4,9,12) ✗ [144≠97], (5,12,13) ✓ [169=25+144].",
          en: "(1) 5²=25=3²+4² (Yes); (2) 12²=144 ≠ 4²+9²=97 (No); (3) 13²=169=5²+12² (Yes).",
        },
        latex:
          "(1)\\; 25=9+16\\;(\\checkmark)\\;\\mid\\;(2)\\;144\\neq 97\\;(\\times)\\;\\mid\\;(3)\\;169=25+144\\;(\\checkmark)",
      },
      {
        hint: {
          mr: "भाग (4) ते (6): (24,70,74) मध्ये 74²=5476 = 576+4900 (आहे); (10,24,27) मध्ये 729 ≠ 676 (नाही); (11,60,61) मध्ये 3721 = 121+3600 (आहे).",
          semi: "Parts (4)–(6): (24,70,74) ✓ [5476=576+4900], (10,24,27) ✗ [729≠676], (11,60,61) ✓ [3721=121+3600].",
          en: "(4) 74²=5476=24²+70² (Yes); (5) 27²=729 ≠ 10²+24²=676 (No); (6) 61²=3721=11²+60² (Yes).",
        },
        latex:
          "(4)\\; 5476=576+4900\\;(\\checkmark)\\;\\mid\\;(5)\\;729\\neq 676\\;(\\times)\\;\\mid\\;(6)\\;3721=121+3600\\;(\\checkmark)",
      },
    ],
    answerLatex:
      "\\text{Triplets: } (1),(3),(4),(6)\\quad\\mid\\quad\\text{Not triplets: }(2),(5)",
  },
  {
    id: "ps21-q4",
    code: "2.1 • Q4",
    category: "ps21",
    marks: 2,
    presetMode: "tri306090",
    presetA: 6,
    presetB: 12,
    prompt: {
      mr: "सरावसंच 2.1 (4) (Fig. 2.19): △PSR मध्ये ∠S = 90°, ∠P = 30°, SR = 6 तर RP व PS काढा.",
      semi: "Set 2.1 Q4 (Fig. 2.19): In △PSR, ∠S=90°, ∠P=30°, SR=6 → Find RP and PS.",
      en: "See Fig. 2.19: In △PSR, ∠S = 90°, ∠P = 30° and SR = 6. Find RP and PS.",
    },
    statementLatex: "\\angle S = 90^\\circ,\\; \\angle P = 30^\\circ,\\; SR = 6",
    steps: [
      {
        hint: {
          mr: "पायरी १: △PSR चे कोन 30°-60°-90° आहेत (∠R = 60°). 30° समोरील बाजू SR = ½ × RP ⇒ RP = 12.",
          semi: "Step 1: ∠R = 60° (30°-60°-90° △): SR = ½·RP ⇒ 6 = ½·RP ⇒ RP = 12!",
          en: "∠R = 60°. By 30°-60°-90° theorem: SR = ½ RP ⇒ RP = 2 × 6 = 12.",
        },
        latex: "6 = \\frac{1}{2} \\times RP \\implies RP = 12",
      },
      {
        hint: {
          mr: "पायरी २: 60° समोरील बाजू PS = (√3/2) × RP = (√3/2) × 12 = 6√3.",
          semi: "Step 2: PS = (√3/2) × 12 = 6√3!",
          en: "PS = (√3/2) × RP = (√3/2) × 12 = 6√3.",
        },
        latex: "PS = \\frac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}",
      },
    ],
    answerLatex: "RP = 12,\\quad PS = 6\\sqrt{3}",
  },
  {
    id: "ps21-q5",
    code: "2.1 • Q5 Act.",
    category: "ps21",
    marks: 3,
    presetMode: "tri454590",
    presetA: 2,
    presetB: 2,
    prompt: {
      mr: "सरावसंच 2.1 (5) कृती (Fig. 2.20): समद्विभुज काटकोन △ABC मध्ये AC = √8, AB = BC तर AB आणि BC काढण्यासाठी कृती पूर्ण करा.",
      semi: "Set 2.1 Q5 Activity (Fig. 2.20): AB = BC, ∠B = 90°, AC = √8 → Complete boxes.",
      en: "Using Fig. 2.20 (AB = BC, ∠B = 90°, AC = √8), complete the activity to find AB and BC.",
    },
    statementLatex:
      "AB = BC\\;(\\text{Given}),\\; AC = \\sqrt{8} = 2\\sqrt{2}",
    steps: [
      {
        hint: {
          mr: "पायरी १: AB = BC (पक्ष), म्हणून समद्विभुज त्रिकोण प्रमेयाने ∠BAC = ∠BCA = 45°.",
          semi: "Step 1: Box 1 = Given (पक्ष); Box 2: ∠BAC = 45°.",
          en: "AB = BC (Given) ⇒ ∠BAC = 45° (45°-45°-90° triangle).",
        },
        latex:
          "AB = BC\\;\\boxed{\\text{Given}},\\qquad \\angle BAC = \\boxed{45^\\circ}",
      },
      {
        hint: {
          mr: "पायरी २: AB = BC = (1/√2) × AC = (1/√2) × 2√2 = 2!",
          semi: "Step 2: प्रत्येक बाजू = (1/√2) × 2√2 = 2!",
          en: "AB = BC = (1/√2) × √8 = (1/√2) × 2√2 = 2.",
        },
        latex:
          "AB = BC = \\boxed{\\frac{1}{\\sqrt{2}}} \\times \\sqrt{8} = \\boxed{\\frac{1}{\\sqrt{2}}} \\times 2\\sqrt{2} = \\boxed{2}",
      },
    ],
    answerLatex: "AB = BC = 2",
  },
  {
    id: "ps21-q6",
    code: "2.1 • Q6",
    category: "ps21",
    marks: 2,
    presetMode: "tri454590",
    presetA: 7,
    presetB: 7,
    prompt: {
      mr: "सरावसंच 2.1 (6): एका चौरसाचा कर्ण 10 सेमी आहे, तर त्याच्या बाजूची लांबी व परिमिती काढा.",
      semi: "Set 2.1 Q6: Square diagonal = 10 cm → Find side and perimeter.",
      en: "Find the side and perimeter of a square whose diagonal is 10 cm.",
    },
    statementLatex: "\\text{Diagonal } d = 10\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: चौरसाचे कर्ण बाजूच्या काटकोनात 45°-45°-90° त्रिकोण तयार करतात: बाजू = 10 / √2 = (10√2)/2 = 5√2 सेमी.",
          semi: "Step 1: Side = Diagonal / √2 = 10/√2 = 5√2 cm.",
          en: "By 45°-45°-90° (or s² + s² = 10²): side = 10 / √2 = 5√2 cm.",
        },
        latex: "s = \\frac{10}{\\sqrt{2}} = \\frac{10\\sqrt{2}}{2} = 5\\sqrt{2}\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: परिमिती = 4 × बाजू = 4 × 5√2 = 20√2 सेमी.",
          semi: "Step 2: Perimeter = 4 × 5√2 = 20√2 cm.",
          en: "Perimeter of square = 4 × side = 4 × 5√2 = 20√2 cm.",
        },
        latex: "\\text{Perimeter} = 4 \\times 5\\sqrt{2} = 20\\sqrt{2}\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Side} = 5\\sqrt{2}\\text{ cm},\\quad \\text{Perimeter} = 20\\sqrt{2}\\text{ cm}",
  },
  {
    id: "ps21-q8",
    code: "2.1 • Q8",
    category: "ps21",
    marks: 2,
    presetMode: "triplet",
    presetA: 12,
    presetB: 35,
    prompt: {
      mr: "सरावसंच 2.1 (8): एका आयताची लांबी 35 सेमी व रुंदी 12 सेमी आहे, तर कर्णाची लांबी काढा.",
      semi: "Set 2.1 Q8: Rectangle 35 cm × 12 cm → Find diagonal length.",
      en: "Find the diagonal of a rectangle whose length is 35 cm and breadth is 12 cm.",
    },
    statementLatex: "l = 35\\text{ cm},\\; b = 12\\text{ cm},\\; \\angle = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: आयताचा प्रत्येक कोन 90° असल्याने कर्ण² = 35² + 12² = 1225 + 144 = 1369.",
          semi: "Step 1: Diagonal² = 35² + 12² = 1225 + 144 = 1369.",
          en: "By Pythagoras theorem: d² = 35² + 12² = 1225 + 144 = 1369.",
        },
        latex: "d^2 = 35^2 + 12^2 = 1225 + 144 = 1369",
      },
      {
        hint: {
          mr: "पायरी २: वर्गमूळ घ्या: √1369 = 37 सेमी ((12, 35, 37) त्रिकुट!).",
          semi: "Step 2: d = √1369 = 37 cm!",
          en: "Taking square root: d = √1369 = 37 cm.",
        },
        latex: "d = \\sqrt{1369} = 37\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Diagonal} = 37\\text{ cm}",
  },
  {
    id: "ps21-q10",
    code: "2.1 • Q10★",
    category: "ps21",
    marks: 4,
    presetMode: "triplet",
    presetA: 4,
    presetB: 4.2,
    prompt: {
      mr: "सरावसंच 2.1 (10★): रस्त्याच्या दुतर्फा समांतर भिंती आहेत. 5.8 मी लांबीची शिडी पहिल्या इमारतीच्या 4 मी उंच खिडकीस व दुसऱ्या बाजूस वळवल्यास 4.2 मी उंच खिडकीस टेकते. रस्त्याची रुंदी काढा.",
      semi: "Set 2.1 Q10★: 5.8 m ladder reaches 4 m & 4.2 m windows on opposite walls → Width of street?",
      en: "A 5.8 m ladder reaches windows at heights 4 m and 4.2 m on opposite parallel walls. Find the width of the street.",
    },
    statementLatex:
      "\\text{Ladder } = 5.8\\text{ m},\\; h_1 = 4\\text{ m},\\; h_2 = 4.2\\text{ m}",
    steps: [
      {
        hint: {
          mr: "पायरी १: डावीकडील काटकोन त्रिकोण: d₁² = 5.8² − 4² = 33.64 − 16 = 17.64 ⇒ d₁ = 4.2 मी!",
          semi: "Step 1: Wall 1 distance d₁ = √(5.8² − 4²) = √17.64 = 4.2 m.",
          en: "Distance from wall 1: d₁² = 5.8² − 4² = 33.64 − 16 = 17.64 ⇒ d₁ = 4.2 m.",
        },
        latex: "d_1 = \\sqrt{5.8^2 - 4^2} = \\sqrt{17.64} = 4.2\\text{ m}",
      },
      {
        hint: {
          mr: "पायरी २: उजवीकडील काटकोन त्रिकोण: d₂² = 5.8² − 4.2² = 33.64 − 17.64 = 16 ⇒ d₂ = 4.0 मी ⇒ एकूण रुंदी = 4.2 + 4.0 = 8.2 मी!",
          semi: "Step 2: Wall 2 distance d₂ = √(33.64 − 17.64) = √16 = 4.0 m ⇒ Width = 4.2 + 4.0 = 8.2 m!",
          en: "Distance from wall 2: d₂ = √(5.8² − 4.2²) = √16 = 4 m ⇒ Total street width = 4.2 + 4 = 8.2 m.",
        },
        latex:
          "d_2 = \\sqrt{5.8^2 - 4.2^2} = 4\\text{ m} \\implies \\text{Width} = 4.2 + 4 = 8.2\\text{ m}",
      },
    ],
    answerLatex: "\\text{Width of street} = 8.2\\text{ m}",
  },

  // ================= SOLVED EXAMPLES & PAGE 32 ACTIVITY =================
  {
    id: "m1-p32-act",
    code: "Page 32 Act.",
    category: "examples",
    marks: 3,
    presetMode: "trapezium-proof",
    presetA: 3,
    presetB: 4,
    prompt: {
      mr: "पान 32 कृती (Fig. 2.4): दोन एकरूप काटकोन त्रिकोण (बाजू x, y, कर्ण z) व एक समद्विभुज काटकोन त्रिकोण (बाजू z, z) जोडून समलंब चौकोन बनतो. क्षेत्रफळावरून x² + y² = z² सिद्ध करा.",
      semi: "Page 32 Activity (Fig. 2.4): Prove Pythagoras Theorem using Trapezium Area = Sum of 3 Triangles.",
      en: "Join two congruent right triangles (x, y, z) and one isosceles right triangle (z, z) into a trapezium; prove x² + y² = z² via areas.",
    },
    statementLatex:
      "A(\\text{Trapezium}) = \\frac{1}{2}(\\text{sum of }\\parallel\\text{ sides}) \\times \\text{height}",
    steps: [
      {
        hint: {
          mr: "पायरी १: समलंब चौकोनाचे क्षेत्रफळ = ½(x + y)(x + y); तीन त्रिकोणांचे क्षेत्रफळ = ½xy + ½xy + ½z².",
          semi: "Step 1: Trapezium area = ½(x+y)²; Sum of 3 triangles = xy + ½z².",
          en: "Trapezium area = ½(x+y)(x+y); Sum of 3 triangles = ½xy + ½xy + ½z².",
        },
        latex: "\\frac{1}{2}(x+y)^2 = xy + \\frac{1}{2}z^2",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही बाजूंस 2 ने गुणून 2xy रद्द करताच x² + y² = z² सिद्ध!",
          semi: "Step 2: Multiply by 2: x² + 2xy + y² = 2xy + z² ⇒ x² + y² = z²!",
          en: "Multiply by 2: x² + 2xy + y² = 2xy + z² ⇒ x² + y² = z².",
        },
        latex: "x^2 + 2xy + y^2 = 2xy + z^2 \\implies x^2 + y^2 = z^2",
      },
    ],
    answerLatex: "\\text{Proved: } x^2 + y^2 = z^2",
  },
  {
    id: "ex-21-1",
    code: "Ex. 1 (p.36)",
    category: "examples",
    marks: 2,
    presetMode: "tri306090",
    presetA: 7,
    presetB: 14,
    prompt: {
      mr: "उदा. (1) पान 36 (Fig. 2.11): △ABC मध्ये ∠B = 90°, ∠A = 30°, AC = 14 तर AB व BC काढा.",
      semi: "Solved Ex. 1 (Page 36): ∠B=90°, ∠A=30°, AC=14 → Find AB and BC.",
      en: "In Fig. 2.11, △ABC has ∠B = 90°, ∠A = 30°, AC = 14. Find AB and BC.",
    },
    statementLatex: "\\angle A = 30^\\circ,\\; \\angle C = 60^\\circ,\\; AC = 14",
    steps: [
      {
        hint: {
          mr: "पायरी १: 30°-60°-90° प्रमेयानुसार BC = ½ × 14 = 7 आणि AB = (√3/2) × 14 = 7√3.",
          semi: "Step 1: BC = ½·AC = 7, AB = (√3/2)·AC = 7√3.",
          en: "By 30°-60°-90° theorem: BC = ½ × 14 = 7; AB = (√3/2) × 14 = 7√3.",
        },
        latex:
          "BC = \\frac{1}{2}(14) = 7,\\qquad AB = \\frac{\\sqrt{3}}{2}(14) = 7\\sqrt{3}",
      },
    ],
    answerLatex: "BC = 7,\\quad AB = 7\\sqrt{3}",
  },
  {
    id: "ex-21-2",
    code: "Ex. 2 (p.36)",
    category: "examples",
    marks: 3,
    presetMode: "tri454590",
    presetA: 8,
    presetB: 8,
    prompt: {
      mr: "उदा. (2) पान 36 (Fig. 2.12): △ABC मध्ये AD ⊥ BC, ∠C = 45°, BD = 5 आणि AC = 8√2 तर AD आणि BC काढा.",
      semi: "Solved Ex. 2 (Page 36): AD⊥BC, ∠C=45°, BD=5, AC=8√2 → Find AD and BC.",
      en: "In Fig. 2.12, seg AD ⊥ seg BC, ∠C = 45°, BD = 5 and AC = 8√2. Find AD and BC.",
    },
    statementLatex: "\\triangle ADC: \\angle D = 90^\\circ,\\; \\angle C = 45^\\circ,\\; AC = 8\\sqrt{2}",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ADC मध्ये 45°-45°-90° प्रमेय: AD = DC = (1/√2) × 8√2 = 8.",
          semi: "Step 1: In △ADC (45°-45°-90°): AD = DC = (1/√2) × 8√2 = 8.",
          en: "In △ADC, ∠DAC = 45° ⇒ AD = DC = (1/√2) × 8√2 = 8.",
        },
        latex: "AD = DC = \\frac{1}{\\sqrt{2}} \\times 8\\sqrt{2} = 8",
      },
      {
        hint: {
          mr: "पायरी २: BC = BD + DC = 5 + 8 = 13!",
          semi: "Step 2: BC = BD + DC = 5 + 8 = 13!",
          en: "BC = BD + DC = 5 + 8 = 13.",
        },
        latex: "BC = 5 + 8 = 13",
      },
    ],
    answerLatex: "AD = 8,\\quad BC = 13",
  },
  {
    id: "ex-21-5",
    code: "Ex. 5 (p.37)",
    category: "examples",
    marks: 2,
    presetMode: "triplet",
    presetA: 9,
    presetB: 12,
    prompt: {
      mr: "उदा. (5) पान 37 (Fig. 2.15): काटकोन त्रिकोणात काटकोन करणाऱ्या बाजू 9 सेमी व 12 सेमी आहेत, तर कर्ण काढा.",
      semi: "Solved Ex. 5 (Page 37): Right legs = 9 cm, 12 cm → Hypotenuse?",
      en: "Sides making the right angle are 9 cm and 12 cm. Find the hypotenuse.",
    },
    statementLatex: "PQ = 9\\text{ cm},\\; QR = 12\\text{ cm},\\; \\angle Q = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: PR² = 9² + 12² = 81 + 144 = 225 ⇒ PR = 15 सेमी.",
          semi: "Step 1: PR² = 81 + 144 = 225 ⇒ PR = 15 cm.",
          en: "PR² = 9² + 12² = 81 + 144 = 225 ⇒ PR = 15 cm.",
        },
        latex: "PR = \\sqrt{81 + 144} = \\sqrt{225} = 15\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Hypotenuse} = 15\\text{ cm}",
  },
  {
    id: "ex-21-6",
    code: "Ex. 6 (p.38)",
    category: "examples",
    marks: 2,
    presetMode: "triplet",
    presetA: 5,
    presetB: 12,
    prompt: {
      mr: "उदा. (6) पान 38: △LMN मध्ये l = 5, m = 13, n = 12 तर △LMN हा काटकोन त्रिकोण आहे का ते ठरवा.",
      semi: "Solved Ex. 6 (Page 38): l=5, m=13, n=12 → Is △LMN a right triangle?",
      en: "In △LMN, l = 5, m = 13, n = 12. State whether △LMN is a right-angled triangle.",
    },
    statementLatex: "l^2 = 25,\\; m^2 = 169,\\; n^2 = 144",
    steps: [
      {
        hint: {
          mr: "पायरी १: m² = 169 आणि l² + n² = 25 + 144 = 169 ⇒ m² = l² + n².",
          semi: "Step 1: m² = l² + n² ⇒ By Converse of Pythagoras Theorem, △LMN is a right-angled triangle!",
          en: "Since m² = 169 = l² + n², △LMN is a right-angled triangle (Converse of Pythagoras).",
        },
        latex: "m^2 = l^2 + n^2 \\implies \\triangle LMN \\text{ is right-angled!}",
      },
    ],
    answerLatex: "\\text{Yes, right-angled triangle (Converse)}",
  },
];

export const PYTHAGORAS_M1_QUIZ: TrigQuizQuestion[] = [
  {
    id: "pyth1-q1",
    question: {
      mr: "खालीलपैकी कोणते पायथागोरसचे त्रिकुट आहे? (संकीर्ण २ Q1(1))",
      semi: "Problem Set 2 Q1(1): Out of the following which is a Pythagorean triplet?",
      en: "Problem Set 2 Q1(1): Out of the following, which is the Pythagorean triplet?",
    },
    options: [
      { label: "(1, 5, 10)", correct: false },
      { label: "(3, 4, 5)", correct: true },
      { label: "(2, 2, 2)", correct: false },
      { label: "(5, 5, 2)", correct: false },
    ],
    explanation: {
      mr: "3² + 4² = 9 + 16 = 25 = 5² म्हणून (3, 4, 5) हे पायथागोरसचे त्रिकुट आहे!",
      semi: "3² + 4² = 9 + 16 = 25 = 5²!",
      en: "Since 3² + 4² = 9 + 16 = 25 = 5², (3, 4, 5) is a Pythagorean triplet.",
    },
    explanationLatex: "3^2 + 4^2 = 9 + 16 = 25 = 5^2",
  },
  {
    id: "pyth1-q2",
    question: {
      mr: "खालीलपैकी कोणत्या तारखेतील संख्या हे पायथागोरसचे त्रिकुट आहे? (संकीर्ण २ Q1(3))",
      semi: "Problem Set 2 Q1(3): Which date constitutes a Pythagorean triplet?",
      en: "Problem Set 2 Q1(3): Out of the dates below, which constitutes a Pythagorean triplet?",
    },
    options: [
      { label: "15/08/17", correct: true },
      { label: "16/08/16", correct: false },
      { label: "3/5/17", correct: false },
      { label: "4/9/15", correct: false },
    ],
    explanation: {
      mr: "8² + 15² = 64 + 225 = 289 = 17² म्हणून 15/08/17 (8, 15, 17) हे त्रिकुट आहे!",
      semi: "8² + 15² = 64 + 225 = 289 = 17² ⇒ 15/08/17!",
      en: "8² + 15² = 64 + 225 = 289 = 17², so 15/08/17 is a Pythagorean triplet.",
    },
    explanationLatex: "8^2 + 15^2 = 64 + 225 = 289 = 17^2",
  },
  {
    id: "pyth1-q3",
    question: {
      mr: "एका चौरसाचा कर्ण 10√2 सेमी असल्यास त्याची परिमिती किती असेल? (संकीर्ण २ Q1(5))",
      semi: "Problem Set 2 Q1(5): Diagonal = 10√2 cm ⇒ Perimeter of square?",
      en: "Problem Set 2 Q1(5): Find the perimeter of a square if its diagonal is 10√2 cm.",
    },
    options: [
      { label: "10 cm", correct: false },
      { label: "40√2 cm", correct: false },
      { label: "20 cm", correct: false },
      { label: "40 cm", correct: true },
    ],
    explanation: {
      mr: "बाजू = कर्ण/√2 = 10√2/√2 = 10 सेमी; म्हणून परिमिती = 4 × 10 = 40 सेमी!",
      semi: "Side = 10 cm ⇒ Perimeter = 4 × 10 = 40 cm!",
      en: "Side = 10√2 / √2 = 10 cm ⇒ Perimeter = 4 × 10 = 40 cm.",
    },
    explanationLatex: "\\text{Side} = \\frac{10\\sqrt{2}}{\\sqrt{2}} = 10 \\implies P = 4\\times 10 = 40\\text{ cm}",
  },
  {
    id: "pyth1-q4",
    question: {
      mr: "△ABC मध्ये AB = 6√3 सेमी, AC = 12 सेमी आणि BC = 6 सेमी तर ∠A चे माप किती? (संकीर्ण २ Q1(8))",
      semi: "Problem Set 2 Q1(8): AB=6√3, AC=12, BC=6 ⇒ ∠A = ?",
      en: "Problem Set 2 Q1(8): In △ABC, AB = 6√3 cm, AC = 12 cm, BC = 6 cm. Find ∠A:",
    },
    options: [
      { label: "30°", correct: true },
      { label: "60°", correct: false },
      { label: "90°", correct: false },
      { label: "45°", correct: false },
    ],
    explanation: {
      mr: "(6√3)² + 6² = 108 + 36 = 144 = 12² ⇒ ∠B = 90°. तसेच BC = ½ AC (6 = ½ × 12) म्हणून BC समोरील कोन ∠A = 30°!",
      semi: "∠B = 90° आणि BC = ½ AC ⇒ BC समोरील कोन ∠A = 30° (Converse of 30°-60°-90°)!",
      en: "AB² + BC² = 108 + 36 = 144 = AC² (∠B = 90°). Since BC = ½ AC, opposite angle ∠A = 30°.",
    },
    explanationLatex: "BC = 6 = \\frac{1}{2}(12) = \\frac{1}{2}AC \\implies \\angle A = 30^\\circ",
  },
  {
    id: "pyth1-q5",
    question: {
      mr: "a = 5 आणि b = 3 घेऊन [(a²+b²), (a²−b²), 2ab] सूत्राने कोणते त्रिकुट मिळेल?",
      semi: "Generator Check (Page 31): a=5, b=3 ⇒ [(a²+b²), (a²−b²), 2ab] =",
      en: "Using [(a²+b²), (a²−b²), (2ab)] with a = 5, b = 3 gives which triplet?",
    },
    options: [
      { label: "(34, 16, 30)", correct: true },
      { label: "(25, 9, 15)", correct: false },
      { label: "(34, 16, 15)", correct: false },
      { label: "(16, 8, 30)", correct: false },
    ],
    explanation: {
      mr: "5² + 3² = 34, 5² − 3² = 16, आणि 2 × 5 × 3 = 30!",
      semi: "25+9=34, 25−9=16, 2(5)(3)=30 ⇒ (34, 16, 30)!",
      en: "5² + 3² = 34, 5² − 3² = 16, 2×5×3 = 30.",
    },
    explanationLatex: "(5^2+3^2,\\; 5^2-3^2,\\; 2\\cdot 5\\cdot 3) = (34, 16, 30)",
  },
  {
    id: "pyth1-q6",
    question: {
      mr: "काटकोन त्रिकोणात बाजू 24 सेमी व 18 सेमी असतील तर कर्ण किती असेल? (संकीर्ण २ Q1(7))",
      semi: "Problem Set 2 Q1(7): Legs = 24 cm, 18 cm ⇒ Hypotenuse =",
      en: "Problem Set 2 Q1(7): Height and base of a right triangle are 24 cm and 18 cm. Find hypotenuse:",
    },
    options: [
      { label: "24 cm", correct: false },
      { label: "30 cm", correct: true },
      { label: "15 cm", correct: false },
      { label: "18 cm", correct: false },
    ],
    explanation: {
      mr: "√(24² + 18²) = √(576 + 324) = √900 = 30 सेमी! (किंवा 6×(3, 4, 5) = (18, 24, 30)!)",
      semi: "6 × (3, 4, 5) = (18, 24, 30) ⇒ Hypotenuse = 30 cm!",
      en: "24² + 18² = 576 + 324 = 900 ⇒ √900 = 30 cm.",
    },
    explanationLatex: "\\sqrt{24^2 + 18^2} = \\sqrt{900} = 30\\text{ cm}",
  },
];
