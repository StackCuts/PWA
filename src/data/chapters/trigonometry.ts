import type { LocalizedText } from "@/lib/i18n";

export interface StorySlide {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  scene: "lighthouse" | "triangle" | "sliders";
}

export interface TrigModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  isReady: boolean;
  href: string;
}

export interface ConceptStep {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  formulas: { label?: LocalizedText; latex: string }[];
  note?: LocalizedText;
}

export interface TrigQuizQuestion {
  id: string;
  question: LocalizedText;
  questionLatex?: string;
  options: { label: string; latex?: string; correct: boolean }[];
  explanation: LocalizedText;
  explanationLatex: string;
}

export const TRIG_STORY_SLIDES: StorySlide[] = [
  {
    id: "hook",
    badge: {
      mr: "कथा १ / ३ • प्रश्न",
      semi: "Story 1 / 3 • Hook",
      en: "Story 1 / 3 • The Puzzle",
    },
    title: {
      mr: "टेपशिवाय जहाजाचे अंतर कसे मोजायचे?",
      semi: "समुद्रात न उतरता जहाजाचे अंतर कसे मोजायचे?",
      en: "How do you measure a ship's distance without crossing the sea?",
    },
    caption: {
      mr: "दीपगृहावरून दिसणारे जहाज किंवा उंच झाड — आपण प्रत्यक्षात टेप लावून मोजू शकत नाही. इथेच 'त्रिकोणमिती' मदतीला येते!",
      semi: "Lighthouse वरून दिसणारे जहाज किंवा उंच झाड प्रत्यक्षात टेपने मोजता येत नाही — इथेच Trigonometry कामी येते!",
      en: "You can't stretch a measuring tape across the ocean to a ship — that's where Trigonometry works like magic!",
    },
    scene: "lighthouse",
  },
  {
    id: "reveal",
    badge: {
      mr: "कथा २ / ३ • रहस्य",
      semi: "Story 2 / 3 • The Secret",
      en: "Story 2 / 3 • The Triangle Secret",
    },
    title: {
      mr: "संपूर्ण जगात लपलेला 'काटकोन त्रिकोण'!",
      semi: "प्रत्येक उंची आणि अंतरात लपलेला Right Triangle!",
      en: "Every height & distance hides a Right-Angled Triangle!",
    },
    caption: {
      mr: "थोर भारतीय गणिती आर्यभट यांनी खगोलशास्त्रात 'ज्या' (sine) वापरली. फक्त कोन (θ) आणि एक बाजू माहित असेल तर उरलेली उंची व अंतर काढता येते.",
      semi: "महान भारतीय गणिती Aryabhata यांनी खगोलशास्त्रात 'ज्या' (sine) वापरली. फक्त angle θ आणि एक side माहित असेल तर उरलेले अंतर निघते!",
      en: "Indian mathematician Aryabhata pioneered sine ('jya'). Knowing just one angle θ and one side unlocks the entire triangle!",
    },
    scene: "triangle",
  },
  {
    id: "play",
    badge: {
      mr: "कथा ३ / ३ • आता तुमची पाळी",
      semi: "Story 3 / 3 • Your Turn",
      en: "Story 3 / 3 • Your Turn",
    },
    title: {
      mr: "कोन θ बदला आणि 6 गुणोत्तरे पहा!",
      semi: "कोन θ बदलून 6 Ratios स्वतः तपासा!",
      en: "Drag angle θ and watch all 6 Ratios respond live!",
    },
    caption: {
      mr: "पुढील धड्यात आपण sin, cos, tan सोबत cosec, sec आणि cot ही नवीन गुणोत्तरे 3D त्रिकोणावर खेळत खेळत शिकणार आहोत.",
      semi: "Module 1 मध्ये sin, cos, tan सोबत cosec, sec आणि cot ही गुणोत्तरे 3D त्रिकोणावर स्वतः बदलून पहा.",
      en: "In Module 1, explore sin, cos, tan alongside cosec, sec, and cot on an interactive 3D triangle.",
    },
    scene: "sliders",
  },
];

export const TRIG_MODULES: TrigModuleMeta[] = [
  {
    id: "ratios",
    number: 1,
    title: {
      mr: "त्रिकोणमितीय गुणोत्तरे व सारणी",
      semi: "Ratios (cosec, sec, cot) & 0°–90° Table",
      en: "Trigonometric Ratios & Angle Table",
    },
    subtitle: {
      mr: "9वी उजळणी, व्यस्त गुणोत्तरे आणि 0° ते 90° किमती",
      semi: "Class 9 Recap, Reciprocal Ratios & Standard Values",
      en: "Reciprocals (cosec, sec, cot) & 0°–90° Values",
    },
    pagesRef: "Pages 124–127",
    isReady: true,
    href: "/books/geometry/trigonometry/ratios/",
  },
  {
    id: "identities",
    number: 2,
    title: {
      mr: "त्रिकोणमितीय नित्यसमानता",
      semi: "Trigonometric Identities (सरावसंच 6.1)",
      en: "Trigonometric Identities & Proofs",
    },
    subtitle: {
      mr: "sin²θ + cos²θ = 1 व इतर सूत्रे + पायरी-पायरीने सिद्धता",
      semi: "3 Fundamental Identities + Step-by-Step Practice Set 6.1",
      en: "3 Fundamental Identities + Guided Practice Set 6.1",
    },
    pagesRef: "Pages 127–132",
    isReady: true,
    href: "/books/geometry/trigonometry/identities/",
  },
  {
    id: "elevation-depression",
    number: 3,
    title: {
      mr: "उन्नत कोन व अवनत कोन (3D)",
      semi: "Elevation & Depression in 3D",
      en: "Angle of Elevation & Depression in 3D",
    },
    subtitle: {
      mr: "दृष्टीरेषा, क्षितिज समांतर रेषा आणि व्युत्क्रम कोन 3D मध्ये",
      semi: "Line of Vision, Lighthouse-Ship & Alternate Angles in 3D",
      en: "Line of Vision, Horizontal Line & Alternate Angles",
    },
    pagesRef: "Pages 132–134",
    isReady: true,
    href: "/books/geometry/trigonometry/elevation-depression/",
  },
  {
    id: "applications",
    number: 4,
    title: {
      mr: "उंची व अंतरे + संकीर्ण प्रश्नसंग्रह 6",
      semi: "3D Word Problems (6.2) & Problem Set 6",
      en: "Heights & Distances 3D + Problem Set 6",
    },
    subtitle: {
      mr: "मोडलेले झाड, दोन इमारती, शिडी व बोर्ड पॅटर्न MCQs",
      semi: "Broken Tree, Two Buildings & Official Board MCQs",
      en: "Broken Tree, Two Buildings & Official Board MCQs",
    },
    pagesRef: "Pages 134–139",
    isReady: true,
    href: "/books/geometry/trigonometry/applications/",
  },
];

export const MODULE1_CONCEPTS: ConceptStep[] = [
  {
    id: "recap",
    title: {
      mr: "पायरी १: इयत्ता ९ वी उजळणी (sin, cos, tan)",
      semi: "Step 1: Class 9 Recap (sin, cos, tan)",
      en: "Step 1: Class 9 Recap (sin, cos, tan)",
    },
    body: {
      mr: "काटकोन △ABC मध्ये ∠B = 90° आणि ∠C = θ असल्यास, θ समोरील बाजू (AB) ही संमुख बाजू, लगतची बाजू (BC) आणि 90° समोरील बाजू (AC) हा कर्ण असतो.",
      semi: "काटकोन △ABC मध्ये ∠B = 90° आणि ∠C = θ असेल तर AB ही Opposite side (संमुख), BC ही Adjacent side (लगतची) आणि AC हा Hypotenuse (कर्ण) असतो.",
      en: "In right △ABC (∠B = 90°, ∠C = θ), AB is the Opposite side, BC is the Adjacent side, and AC is the Hypotenuse.",
    },
    formulas: [
      {
        latex:
          "\\sin\\theta = \\frac{\\text{Opposite}}{\\text{Hypotenuse}} = \\frac{AB}{AC}",
      },
      {
        latex:
          "\\cos\\theta = \\frac{\\text{Adjacent}}{\\text{Hypotenuse}} = \\frac{BC}{AC}",
      },
      {
        latex:
          "\\tan\\theta = \\frac{\\text{Opposite}}{\\text{Adjacent}} = \\frac{AB}{BC} = \\frac{\\sin\\theta}{\\cos\\theta}",
      },
    ],
  },
  {
    id: "reciprocals",
    title: {
      mr: "पायरी २: नवीन गुणोत्तरे (cosec, sec, cot)",
      semi: "Step 2: Reciprocal Ratios (cosec, sec, cot)",
      en: "Step 2: Reciprocal Ratios (cosec, sec, cot)",
    },
    body: {
      mr: "sin, cos आणि tan च्या व्यस्त (उलट) गुणोत्तरांना अनुक्रमे cosec, sec आणि cot म्हणतात. म्हणजेच फक्त अंश आणि छेद उलटे करायचे!",
      semi: "sin, cos आणि tan च्या multiplicative inverse (व्यस्त) ला अनुक्रमे cosec, sec आणि cot म्हणतात — फक्त numerator आणि denominator उलटे करा!",
      en: "cosec, sec, and cot are simply the reciprocals (multiplicative inverses) of sin, cos, and tan respectively.",
    },
    formulas: [
      {
        latex:
          "\\operatorname{cosec}\\theta = \\frac{1}{\\sin\\theta} = \\frac{AC}{AB} = \\frac{\\text{Hypotenuse}}{\\text{Opposite}}",
      },
      {
        latex:
          "\\sec\\theta = \\frac{1}{\\cos\\theta} = \\frac{AC}{BC} = \\frac{\\text{Hypotenuse}}{\\text{Adjacent}}",
      },
      {
        latex:
          "\\cot\\theta = \\frac{1}{\\tan\\theta} = \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{BC}{AB}",
      },
    ],
  },
  {
    id: "relations",
    title: {
      mr: "पायरी ३: परस्परसंबंध आणि आर्यभट माहिती",
      semi: "Step 3: Reciprocal Products & Aryabhata",
      en: "Step 3: Reciprocal Products & Aryabhata",
    },
    body: {
      mr: "कोणत्याही गुणोत्तराला त्याच्या व्यस्त गुणोत्तराने गुणल्यास उत्तर नेहमी 1 येते! (तसेच, इ.स. 476 मध्ये भारतीय गणिती आर्यभट यांनी खगोलशास्त्रात प्रथम 'ज्या / sine' गुणोत्तर वापरले.)",
      semi: "कोणत्याही ratio ला त्याच्या reciprocal ने multiply केले तर उत्तर नेहमी 1 येते! (Note: भारतीय गणिती Aryabhata यांनी प्रथम 'ज्या / sine' संकल्पना वापरली.)",
      en: "Multiplying any trigonometric ratio by its reciprocal always gives 1! (Fun fact: Aryabhata first introduced the sine ratio in 476 A.D.)",
    },
    formulas: [
      { latex: "\\sin\\theta \\times \\operatorname{cosec}\\theta = 1" },
      { latex: "\\cos\\theta \\times \\sec\\theta = 1" },
      { latex: "\\tan\\theta \\times \\cot\\theta = 1" },
    ],
    note: {
      mr: "लक्षात ठेवा: sin(θ) = cos(90° - θ) आणि tan(θ) × tan(90° - θ) = 1.",
      semi: "Remember: sin(θ) = cos(90° - θ) आणि cos(θ) = sin(90° - θ).",
      en: "Also remember: sin(θ) = cos(90° - θ) and cos(θ) = sin(90° - θ).",
    },
  },
];

export const TRIG_TABLE_ANGLES = [0, 30, 45, 60, 90] as const;

export const TRIG_TABLE_ROWS: {
  ratio: string;
  values: Record<(typeof TRIG_TABLE_ANGLES)[number], string>;
}[] = [
  {
    ratio: "\\sin\\theta",
    values: {
      0: "0",
      30: "\\frac{1}{2}",
      45: "\\frac{1}{\\sqrt{2}}",
      60: "\\frac{\\sqrt{3}}{2}",
      90: "1",
    },
  },
  {
    ratio: "\\cos\\theta",
    values: {
      0: "1",
      30: "\\frac{\\sqrt{3}}{2}",
      45: "\\frac{1}{\\sqrt{2}}",
      60: "\\frac{1}{2}",
      90: "0",
    },
  },
  {
    ratio: "\\tan\\theta",
    values: {
      0: "0",
      30: "\\frac{1}{\\sqrt{3}}",
      45: "1",
      60: "\\sqrt{3}",
      90: "\\text{ND}",
    },
  },
  {
    ratio: "\\operatorname{cosec}\\theta",
    values: {
      0: "\\text{ND}",
      30: "2",
      45: "\\sqrt{2}",
      60: "\\frac{2}{\\sqrt{3}}",
      90: "1",
    },
  },
  {
    ratio: "\\sec\\theta",
    values: {
      0: "1",
      30: "\\frac{2}{\\sqrt{3}}",
      45: "\\sqrt{2}",
      60: "2",
      90: "\\text{ND}",
    },
  },
  {
    ratio: "\\cot\\theta",
    values: {
      0: "\\text{ND}",
      30: "\\sqrt{3}",
      45: "1",
      60: "\\frac{1}{\\sqrt{3}}",
      90: "0",
    },
  },
];

export const MODULE1_QUIZ: TrigQuizQuestion[] = [
  {
    id: "q1",
    question: {
      mr: "संकीर्ण 6 (1): sin θ × cosec θ = किती?",
      semi: "Problem Set 6 (1): sin θ × cosec θ = ?",
      en: "Problem Set 6 (1): sin θ × cosec θ = ?",
    },
    options: [
      { label: "1", correct: true },
      { label: "0", correct: false },
      { label: "1/2", latex: "\\frac{1}{2}", correct: false },
      { label: "√2", latex: "\\sqrt{2}", correct: false },
    ],
    explanation: {
      mr: "कारण cosec θ = 1 / sin θ, म्हणून sin θ × (1 / sin θ) = 1.",
      semi: "कारण cosec θ = 1 / sin θ आहे, त्यामुळे sin θ × cosec θ = 1.",
      en: "Since cosec θ is the reciprocal of sin θ, their product is always 1.",
    },
    explanationLatex: "\\sin\\theta \\times \\frac{1}{\\sin\\theta} = 1",
  },
  {
    id: "q2",
    question: {
      mr: "संकीर्ण 6 (2): cosec 45° ची किंमत खालीलपैकी कोणती?",
      semi: "Problem Set 6 (2): cosec 45° ची किंमत किती?",
      en: "Problem Set 6 (2): What is the value of cosec 45°?",
    },
    options: [
      { label: "1/√2", latex: "\\frac{1}{\\sqrt{2}}", correct: false },
      { label: "√2", latex: "\\sqrt{2}", correct: true },
      { label: "√3/2", latex: "\\frac{\\sqrt{3}}{2}", correct: false },
      { label: "2/√3", latex: "\\frac{2}{\\sqrt{3}}", correct: false },
    ],
    explanation: {
      mr: "sin 45° = 1/√2 आहे, म्हणून त्याचा व्यस्त cosec 45° = √2 होतो.",
      semi: "sin 45° = 1/√2 असल्याने त्याचा reciprocal cosec 45° = √2 येतो.",
      en: "Because sin 45° = 1/√2, its reciprocal cosec 45° = √2.",
    },
    explanationLatex: "\\operatorname{cosec}45^\\circ = \\frac{1}{\\sin 45^\\circ} = \\sqrt{2}",
  },
  {
    id: "q3",
    question: {
      mr: "पायथागोरस व गुणोत्तर: जर काटकोन △ABC मध्ये sin θ = 7/25 असेल, तर cosec θ किती?",
      semi: "जर sin θ = 7/25 असेल, तर cosec θ ची किंमत किती?",
      en: "If sin θ = 7/25, what is the value of cosec θ?",
    },
    options: [
      { label: "24/25", latex: "\\frac{24}{25}", correct: false },
      { label: "7/24", latex: "\\frac{7}{24}", correct: false },
      { label: "25/7", latex: "\\frac{25}{7}", correct: true },
      { label: "25/24", latex: "\\frac{25}{24}", correct: false },
    ],
    explanation: {
      mr: "cosec θ हा sin θ चा व्यस्त (उलट) असतो, म्हणून 7/25 चा व्यस्त = 25/7.",
      semi: "cosec θ हा sin θ चा reciprocal असतो, म्हणून 7/25 चे उलटे = 25/7.",
      en: "cosec θ is the reciprocal of sin θ, so flipping 7/25 gives 25/7.",
    },
    explanationLatex: "\\operatorname{cosec}\\theta = \\frac{1}{\\sin\\theta} = \\frac{25}{7}",
  },
  {
    id: "q4",
    question: {
      mr: "जरा आठवूया: cos 30° = sin (90° - ?) — रिकाम्या जागी कोणता कोन येईल?",
      semi: "जरा आठवूया: cos 30° = sin (90° - ?) — रिकामी जागा भरा:",
      en: "Recall: cos θ = sin(90° - ?). For θ = 30°, what fills the blank?",
    },
    options: [
      { label: "60°", correct: false },
      { label: "30°", correct: true },
      { label: "45°", correct: false },
      { label: "90°", correct: false },
    ],
    explanation: {
      mr: "कारण cos θ = sin(90° - θ), म्हणून cos 30° = sin(90° - 30°) = sin 60°.",
      semi: "सूत्र cos θ = sin(90° - θ) नुसार cos 30° = sin(90° - 30°) = sin 60°.",
      en: "Using cos θ = sin(90° - θ), putting θ = 30° gives cos 30° = sin(90° - 30°).",
    },
    explanationLatex: "\\cos 30^\\circ = \\sin(90^\\circ - 30^\\circ) = \\sin 60^\\circ",
  },
  {
    id: "q5",
    question: {
      mr: "सरावसंच 6.1 (2): जर tan θ = 3/4 असेल, तर sec θ ची किंमत किती?",
      semi: "Practice Set 6.1 (2): जर tan θ = 3/4 असेल, तर sec θ किती?",
      en: "Practice Set 6.1 (2): If tan θ = 3/4, find the value of sec θ.",
    },
    options: [
      { label: "4/5", latex: "\\frac{4}{5}", correct: false },
      { label: "5/4", latex: "\\frac{5}{4}", correct: true },
      { label: "5/3", latex: "\\frac{5}{3}", correct: false },
      { label: "3/5", latex: "\\frac{3}{5}", correct: false },
    ],
    explanation: {
      mr: "संमुख बाजू = 3k व लगतची बाजू = 4k. पायथागोरसने कर्ण = √(3² + 4²) = 5k. म्हणून sec θ = कर्ण / लगतची = 5/4.",
      semi: "Opp = 3k, Adj = 4k → Pythagoras ने Hyp = 5k. म्हणून sec θ = Hyp / Adj = 5/4.",
      en: "With Opp = 3k and Adj = 4k, Pythagoras gives Hyp = 5k. Thus sec θ = Hyp / Adj = 5/4.",
    },
    explanationLatex:
      "\\sec\\theta = \\frac{\\text{Hyp}}{\\text{Adj}} = \\frac{\\sqrt{3^2 + 4^2}}{4} = \\frac{5}{4}",
  },
  {
    id: "q6",
    question: {
      mr: "सरावसंच 6.1 (3): जर cot θ = 40/9 असेल, तर cosec θ ची किंमत किती?",
      semi: "Practice Set 6.1 (3): जर cot θ = 40/9 असेल, तर cosec θ किती?",
      en: "Practice Set 6.1 (3): If cot θ = 40/9, find the value of cosec θ.",
    },
    options: [
      { label: "41/9", latex: "\\frac{41}{9}", correct: true },
      { label: "9/41", latex: "\\frac{9}{41}", correct: false },
      { label: "41/40", latex: "\\frac{41}{40}", correct: false },
      { label: "40/41", latex: "\\frac{40}{41}", correct: false },
    ],
    explanation: {
      mr: "लगतची बाजू = 40k व संमुख बाजू = 9k. पायथागोरसने कर्ण = √(40² + 9²) = √1681 = 41k. म्हणून cosec θ = 41/9.",
      semi: "Adj = 40k, Opp = 9k → Hyp = √(1600 + 81) = 41k. म्हणून cosec θ = Hyp / Opp = 41/9.",
      en: "With Adj = 40k and Opp = 9k, Hyp = √(40² + 9²) = 41k. Thus cosec θ = Hyp / Opp = 41/9.",
    },
    explanationLatex:
      "\\operatorname{cosec}\\theta = \\frac{\\text{Hyp}}{\\text{Opp}} = \\frac{\\sqrt{40^2 + 9^2}}{9} = \\frac{41}{9}",
  },
];
