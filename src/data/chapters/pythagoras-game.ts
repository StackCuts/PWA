import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const CH2_GAME_DECK: ChapterGameDeck = {
  chapterId: "pythagoras",
  chapterTitle: {
    mr: "प्रकरण २: पायथागोरस • ६०s स्प्रिंट व सूत्र जोड्या",
    semi: "Ch. 2 Pythagoras • Triplets, 30°-60°-90° & Apollonius",
    en: "Ch. 2 Pythagoras • Triplets, Geometric Mean & Apollonius",
  },
  sprintSubtitle: {
    mr: "त्रिकुटे, ३०°-६०°-९०°, भूमितीमध्य व अपोलोनियस स्प्रिंट",
    semi: "Triplets, Special ∠s, Geometric Mean & Apollonius Sprint",
    en: "Triplets, 30-60-90, Geometric Mean & Apollonius",
  },
  matchSubtitle: {
    mr: "प्रमेय व पायथागोरसची सूत्रे जोड्या लावा",
    semi: "Match Ch. 2 Theorems & Formulas",
    en: "Match Chapter 2 Theorems & Formulas",
  },
  sprintCards: [
    {
      id: "p-sp-1",
      prompt: {
        mr: "खालीलपैकी कोणती तारीख पायथागोरसचे त्रिकुट (Pythagorean Triplet) तयार करते?",
        semi: "Problem Set 2 Q1(3): Which date is a Pythagorean Triplet?",
        en: "Which of these dates forms a Pythagorean Triplet?",
      },
      promptLatex: "a^2 + b^2 = c^2",
      options: [
        { label: "15/08/17", correct: true },
        { label: "16/08/16", correct: false },
        { label: "3/5/17", correct: false },
        { label: "4/9/15", correct: false },
      ],
      hint: {
        mr: "8² + 15² = 64 + 225 = 289 = 17² म्हणून 15/08/17!",
        semi: "(8, 15, 17): 64 + 225 = 289 = 17²!",
        en: "8² + 15² = 64 + 225 = 289 = 17².",
      },
    },
    {
      id: "p-sp-2",
      prompt: {
        mr: "काटकोन त्रिकोणात 30° कोनासमोरील बाजू कर्णाच्या किती पट असते?",
        semi: "30°-60°-90° Theorem: Side opposite 30° =",
        en: "In a 30°-60°-90° triangle, side opposite 30° equals:",
      },
      promptLatex: "\\angle A = 30^\\circ,\\; \\angle B = 90^\\circ",
      options: [
        { label: "½ × Hypotenuse", latex: "\\frac{1}{2} \\times \\text{Hyp}", correct: true },
        { label: "(√3/2) × Hyp", latex: "\\frac{\\sqrt{3}}{2} \\times \\text{Hyp}", correct: false },
        { label: "(1/√2) × Hyp", latex: "\\frac{1}{\\sqrt{2}} \\times \\text{Hyp}", correct: false },
        { label: "2 × Hyp", correct: false },
      ],
      hint: {
        mr: "30° कोनासमोरील बाजू नेहमी कर्णाच्या निम्मी (½) असते!",
        semi: "30° → ½ × Hypotenuse; 60° → (√3/2) × Hypotenuse!",
        en: "Side opposite 30° is ½ × Hypotenuse.",
      },
    },
    {
      id: "p-sp-3",
      prompt: {
        mr: "एका चौरसाचा कर्ण 10√2 सेमी असल्यास चौरसाची परिमिती किती? (PS2 Q1(5))",
        semi: "Problem Set 2 Q1(5): Square diagonal = 10√2 cm → Perimeter?",
        en: "If diagonal of a square is 10√2 cm, its perimeter is:",
      },
      promptLatex: "d = 10\\sqrt{2}\\text{ cm} \\implies P = \\;?",
      options: [
        { label: "40 cm", correct: true },
        { label: "40√2 cm", correct: false },
        { label: "20 cm", correct: false },
        { label: "10 cm", correct: false },
      ],
      hint: {
        mr: "बाजू = 10√2 / √2 = 10 सेमी ⇒ परिमिती = 4 × 10 = 40 सेमी!",
        semi: "Side = 10 cm ⇒ Perimeter = 40 cm!",
        en: "Side = 10 cm, so perimeter = 4 × 10 = 40 cm.",
      },
    },
    {
      id: "p-sp-4",
      prompt: {
        mr: "कर्णावरील शिरोलंबामुळे कर्णाचे 4 सेमी व 9 सेमी असे भाग होतात, तर शिरोलंबाची लांबी किती?",
        semi: "Geometric Mean (PS2 Q1(6)): Segments = 4 & 9 → Altitude?",
        en: "Altitude on hypotenuse divides it into 4 cm and 9 cm. Altitude length:",
      },
      promptLatex: "h^2 = 4 \\times 9 \\implies h = \\;?",
      options: [
        { label: "6 cm", correct: true },
        { label: "2√6 cm", latex: "2\\sqrt{6}\\text{ cm}", correct: false },
        { label: "9 cm", correct: false },
        { label: "13 cm", correct: false },
      ],
      hint: {
        mr: "भूमितीमध्याच्या प्रमेयानुसार h = √(4 × 9) = √36 = 6 सेमी!",
        semi: "Geometric mean: √(4 × 9) = √36 = 6 cm!",
        en: "By geometric mean theorem, h = √(4×9) = 6 cm.",
      },
    },
    {
      id: "p-sp-5",
      prompt: {
        mr: "काटकोन करणाऱ्या बाजूंच्या वर्गांची बेरीज 169 असल्यास कर्ण किती? (PS2 Q1(2))",
        semi: "PS2 Q1(2): Sum of squares of right-angle legs = 169 → Hypotenuse?",
        en: "Sum of squares of perpendicular legs is 169. Length of hypotenuse is:",
      },
      promptLatex: "AB^2 + BC^2 = 169 \\implies AC = \\;?",
      options: [
        { label: "13", correct: true },
        { label: "15", correct: false },
        { label: "12", correct: false },
        { label: "5", correct: false },
      ],
      hint: {
        mr: "AC² = 169 ⇒ AC = √169 = 13!",
        semi: "AC = √169 = 13!",
        en: "AC = √169 = 13.",
      },
    },
    {
      id: "p-sp-6",
      prompt: {
        mr: "आयताची लांबी 35 सेमी व रुंदी 12 सेमी असल्यास कर्ण किती?",
        semi: "Set 2.1 Q8: Rectangle 35 cm × 12 cm → Diagonal?",
        en: "Diagonal of a 35 cm × 12 cm rectangle is:",
      },
      promptLatex: "\\sqrt{35^2 + 12^2} = \\;?",
      options: [
        { label: "37 cm", correct: true },
        { label: "47 cm", correct: false },
        { label: "25 cm", correct: false },
        { label: "39 cm", correct: false },
      ],
      hint: {
        mr: "1225 + 144 = 1369 ⇒ √1369 = 37 सेमी!",
        semi: "(12, 35, 37) Triplet: Diagonal = 37 cm!",
        en: "35² + 12² = 1369 ⇒ √1369 = 37 cm.",
      },
    },
    {
      id: "p-sp-7",
      prompt: {
        mr: "काटकोन त्रिकोणात बाजू 24 सेमी व 18 सेमी असल्यास कर्ण किती? (PS2 Q1(7))",
        semi: "PS2 Q1(7): Right sides 24 cm & 18 cm → Hypotenuse?",
        en: "Sides making right angle are 24 cm and 18 cm. Find hypotenuse:",
      },
      promptLatex: "\\sqrt{24^2 + 18^2} = \\;?",
      options: [
        { label: "30 cm", correct: true },
        { label: "24 cm", correct: false },
        { label: "15 cm", correct: false },
        { label: "42 cm", correct: false },
      ],
      hint: {
        mr: "576 + 324 = 900 ⇒ √900 = 30 सेमी!",
        semi: "6 × (3, 4, 5) = (18, 24, 30) ⇒ 30 cm!",
        en: "√(576 + 324) = √900 = 30 cm.",
      },
    },
    {
      id: "p-sp-8",
      prompt: {
        mr: "समभुज त्रिकोणाची बाजू 2a असल्यास त्याची उंची किती? (PS2 Q2(1))",
        semi: "PS2 Q2(1): Equilateral triangle of side 2a → Altitude?",
        en: "Height of an equilateral triangle with side 2a is:",
      },
      promptLatex: "\\text{Side} = 2a \\implies h = \\frac{\\sqrt{3}}{2}(2a) = \\;?",
      options: [
        { label: "√3 a", latex: "\\sqrt{3}a", correct: true },
        { label: "2√3 a", latex: "2\\sqrt{3}a", correct: false },
        { label: "a / √2", latex: "\\frac{a}{\\sqrt{2}}", correct: false },
        { label: "3 a", correct: false },
      ],
      hint: {
        mr: "समभुज त्रिकोणाचे कोन 60° असतात: h = (√3/2) × 2a = √3 a!",
        semi: "60° opp. side = (√3/2) × 2a = √3a!",
        en: "Height = (√3/2) × side = (√3/2) × 2a = √3 a.",
      },
    },
    {
      id: "p-sp-9",
      prompt: {
        mr: "△ABC मध्ये AB² + AC² = 2AM² + 2BM² हे प्रमेय कोणते?",
        semi: "Median relation AB² + AC² = 2AM² + 2BM² is named:",
        en: "If M is midpoint of BC, AB² + AC² = 2AM² + 2BM² is:",
      },
      promptLatex: "AB^2 + AC^2 = 2AM^2 + 2BM^2",
      options: [
        { label: "Apollonius Theorem", correct: true },
        { label: "Geometric Mean", correct: false },
        { label: "BPT", correct: false },
        { label: "30°-60°-90°", correct: false },
      ],
      hint: {
        mr: "बाजू व मध्यगा यांचा संबंध 'अपोलोनियसचे प्रमेय' दाखवते!",
        semi: "Side & Median relation = Apollonius' Theorem!",
        en: "Relation between sides and median = Apollonius Theorem.",
      },
    },
    {
      id: "p-sp-10",
      prompt: {
        mr: "a > b साठी पायथागोरस त्रिकुट देणारे सूत्र ओळखा:",
        semi: "Formula generating a Pythagorean Triplet for a > b:",
        en: "Which formula generates a Pythagorean triplet for a > b?",
      },
      promptLatex: "a > b \\implies (\\;?,\\; ?,\\; ?)",
      options: [
        { label: "(a²+b², a²−b², 2ab)", latex: "(a^2+b^2,\\; a^2-b^2,\\; 2ab)", correct: true },
        { label: "(a+b, a−b, ab)", latex: "(a+b,\\; a-b,\\; ab)", correct: false },
        { label: "(a², b², 2ab)", latex: "(a^2,\\; b^2,\\; 2ab)", correct: false },
        { label: "(2a, 2b, a+b)", correct: false },
      ],
      hint: {
        mr: "(a²+b²)² = (a²−b²)² + (2ab)²!",
        semi: "[(a²+b²), (a²−b²), (2ab)]!",
        en: "[(a²+b²), (a²−b²), 2ab] always satisfies Pythagoras theorem.",
      },
    },
    {
      id: "p-sp-11",
      prompt: {
        mr: "△PQR मध्ये PQ = √8, QR = √5, PR = √3 तर कोणता कोन 90° चा असेल?",
        semi: "PS2 Q2(6): PQ=√8, QR=√5, PR=√3 → Which angle = 90°?",
        en: "In △PQR, PQ = √8, QR = √5, PR = √3. Which angle is 90°?",
      },
      promptLatex: "(\\sqrt{5})^2 + (\\sqrt{3})^2 = 5 + 3 = 8 = (\\sqrt{8})^2",
      options: [
        { label: "∠R = 90°", correct: true },
        { label: "∠P = 90°", correct: false },
        { label: "∠Q = 90°", correct: false },
        { label: "Not right-angled", correct: false },
      ],
      hint: {
        mr: "PQ सर्वात मोठी बाजू (कर्ण) असल्याने तिच्या समोरील कोन ∠R = 90°!",
        semi: "PQ कर्ण आहे ⇒ समोरील कोन ∠R = 90°!",
        en: "PQ is hypotenuse ⇒ angle opposite PQ is ∠R = 90°.",
      },
    },
    {
      id: "p-sp-12",
      prompt: {
        mr: "△ABC मध्ये AM मध्यगा असून AB² + AC² = 290 सेमी², AM = 8 सेमी तर BC किती?",
        semi: "Set 2.2 Q4: AB²+AC² = 290 sq.cm, median AM = 8 cm → BC =",
        en: "In △ABC, AM is median. If AB² + AC² = 290 sq.cm and AM = 8 cm, find BC:",
      },
      promptLatex: "290 = 2(8^2) + 2BM^2 \\implies BC = \\;?",
      options: [
        { label: "18 cm", correct: true },
        { label: "9 cm", correct: false },
        { label: "16 cm", correct: false },
        { label: "81 cm", correct: false },
      ],
      hint: {
        mr: "290 − 128 = 162 = 2BM² ⇒ BM = 9 ⇒ BC = 2 × 9 = 18 सेमी!",
        semi: "BM² = 81 ⇒ BM = 9 ⇒ BC = 18 cm!",
        en: "2BM² = 290 − 128 = 162 ⇒ BM = 9 ⇒ BC = 18 cm.",
      },
    },
  ],
  matchRounds: [
    {
      id: "pyth-r1",
      title: {
        mr: "फेरी १: पायथागोरस व त्रिकुटे",
        semi: "Round 1: Core & Special Ratios",
        en: "Round 1: Core & Special Triangles",
      },
      pairs: [
        { id: "pr1-a", left: "Hypotenuse² (PR²)", rightLatex: "PQ^2 + QR^2" },
        { id: "pr1-b", left: "Opp. 30° side", rightLatex: "\\frac{1}{2} \\times \\text{Hyp}" },
        { id: "pr1-c", left: "Opp. 60° side", rightLatex: "\\frac{\\sqrt{3}}{2} \\times \\text{Hyp}" },
        { id: "pr1-d", left: "Opp. 45° side", rightLatex: "\\frac{1}{\\sqrt{2}} \\times \\text{Hyp}" },
      ],
    },
    {
      id: "pyth-r2",
      title: {
        mr: "फेरी २: प्रमेये (Ch. 2)",
        semi: "Round 2: Geometric Mean & Apollonius",
        en: "Round 2: Geometric Mean & Apollonius",
      },
      pairs: [
        { id: "pr2-a", left: "Geometric Mean", rightLatex: "QS^2 = PS \\times SR" },
        { id: "pr2-b", left: "Apollonius Theorem", rightLatex: "AB^2+AC^2=2AM^2+2BM^2" },
        { id: "pr2-c", left: "Triplet Generator", rightLatex: "(a^2+b^2,\\;a^2-b^2,\\;2ab)" },
        { id: "pr2-d", left: "Equilateral Height", rightLatex: "\\frac{\\sqrt{3}}{2} \\times \\text{Side}" },
      ],
    },
    {
      id: "pyth-r3",
      title: {
        mr: "फेरी ३: त्रिकोण व उपयोजन",
        semi: "Round 3: Applications & Converse",
        en: "Round 3: Acute, Obtuse & Rhombus",
      },
      pairs: [
        { id: "pr3-a", left: "AB² (opp. acute ∠C)", rightLatex: "BC^2+AC^2-2BC\\cdot DC" },
        { id: "pr3-b", left: "AB² (opp. obtuse ∠C)", rightLatex: "BC^2+AC^2+2BC\\cdot CD" },
        { id: "pr3-c", left: "Rhombus Side² Sum", rightLatex: "d_1^2 + d_2^2" },
        { id: "pr3-d", left: "Square Perimeter", rightLatex: "4 \\times \\frac{d}{\\sqrt{2}}" },
      ],
    },
  ],
};
