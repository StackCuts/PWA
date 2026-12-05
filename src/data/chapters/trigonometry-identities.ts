import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type IdentityId = "pythagoras" | "sec-tan" | "cosec-cot";

export interface PracticeStep {
  hint: LocalizedText;
  latex: string;
}

export interface Practice61Problem {
  id: string;
  code: string;
  category: "numerical" | "prove";
  marks: 2 | 3 | 4;
  identity: IdentityId;
  prompt: LocalizedText;
  statementLatex: string;
  steps: PracticeStep[];
  answerLatex: string;
  /** Optional numeric verification at theta (in radians) for "Verify at θ" pill */
  verifyAtRad?: (rad: number) => { lhsLabel: string; rhsLabel: string; val: number };
}

export const IDENTITY_CARDS: {
  id: IdentityId;
  badge: string;
  formulaLatex: string;
  shortTitle: LocalizedText;
  divideNote: LocalizedText;
  terms: {
    term1Latex: string;
    term2Latex: string;
    rhsLatex: string;
  };
}[] = [
  {
    id: "pythagoras",
    badge: "I",
    formulaLatex: "\\sin^2\\theta + \\cos^2\\theta = 1",
    shortTitle: {
      mr: "मूलभूत नित्यसमानता १",
      semi: "Identity 1 (÷ Hyp²)",
      en: "Identity 1 (Divide by AC²)",
    },
    divideNote: {
      mr: "AB² + BC² = AC² ला AC² ने भागून",
      semi: "Pythagoras AB² + BC² = AC² ला AC² ने divide केले",
      en: "Dividing Pythagoras AB² + BC² = AC² by AC²",
    },
    terms: {
      term1Latex: "\\sin^2\\theta",
      term2Latex: "\\cos^2\\theta",
      rhsLatex: "1",
    },
  },
  {
    id: "sec-tan",
    badge: "II",
    formulaLatex: "1 + \\tan^2\\theta = \\sec^2\\theta",
    shortTitle: {
      mr: "नित्यसमानता २ (tan व sec)",
      semi: "Identity 2 (÷ cos²θ)",
      en: "Identity 2 (Divide by cos²θ)",
    },
    divideNote: {
      mr: "sin²θ + cos²θ = 1 ला cos²θ ने भागून",
      semi: "sin²θ + cos²θ = 1 ला cos²θ ने divide केले",
      en: "Dividing sin²θ + cos²θ = 1 by cos²θ",
    },
    terms: {
      term1Latex: "1",
      term2Latex: "\\tan^2\\theta",
      rhsLatex: "\\sec^2\\theta",
    },
  },
  {
    id: "cosec-cot",
    badge: "III",
    formulaLatex: "1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta",
    shortTitle: {
      mr: "नित्यसमानता ३ (cot व cosec)",
      semi: "Identity 3 (÷ sin²θ)",
      en: "Identity 3 (Divide by sin²θ)",
    },
    divideNote: {
      mr: "sin²θ + cos²θ = 1 ला sin²θ ने भागून",
      semi: "sin²θ + cos²θ = 1 ला sin²θ ने divide केले",
      en: "Dividing sin²θ + cos²θ = 1 by sin²θ",
    },
    terms: {
      term1Latex: "1",
      term2Latex: "\\cot^2\\theta",
      rhsLatex: "\\operatorname{cosec}^2\\theta",
    },
  },
];

export const MODULE2_CONCEPTS: (ConceptStep & {
  linkedIdentity?: IdentityId;
})[] = [
  {
    id: "identity-1",
    linkedIdentity: "pythagoras",
    title: {
      mr: "पायरी १: पायथागोरसपासून sin²θ + cos²θ = 1 कसे मिळते?",
      semi: "Step 1: Deriving sin²θ + cos²θ = 1 from Pythagoras",
      en: "Step 1: Deriving sin²θ + cos²θ = 1 from Pythagoras",
    },
    body: {
      mr: "काटकोन △ABC (∠B = 90°, ∠C = θ) मध्ये पायथागोरस प्रमेयानुसार AB² + BC² = AC². दोन्ही बाजूंना AC² ने भागल्यास पहिली नित्यसमानता मिळते!",
      semi: "काटकोन △ABC (∠B = 90°, ∠C = θ) मध्ये AB² + BC² = AC². दोन्ही बाजूंना AC² ने divide केले की पहिली fundamental identity मिळते!",
      en: "In right △ABC (∠B = 90°, ∠C = θ), Pythagoras gives AB² + BC² = AC². Divide both sides by AC² to get our first identity!",
    },
    formulas: [
      {
        latex: "\\frac{AB^2}{AC^2} + \\frac{BC^2}{AC^2} = \\frac{AC^2}{AC^2} = 1",
      },
      {
        latex:
          "\\left(\\frac{AB}{AC}\\right)^2 + \\left(\\frac{BC}{AC}\\right)^2 = 1 \\implies \\sin^2\\theta + \\cos^2\\theta = 1",
      },
      {
        latex:
          "\\sin^2\\theta = 1 - \\cos^2\\theta \\quad,\\quad \\cos^2\\theta = 1 - \\sin^2\\theta",
      },
    ],
    note: {
      mr: "वरील 3D त्रिकोणावरचे निळे, केशरी आणि हिरवे चौरस पहा — θ काहीही असो, दोन लहान चौरसांचे क्षेत्रफळ नेहमी मोठ्या चौरसाइतके (1) असते!",
      semi: "वरील 3D stage वर पहा — θ बदलला तरी दोन लहान चौरसांची बेरीज नेहमी मोठ्या चौरसाइतकी (1.00) राहते!",
      en: "Watch the 3D squares above: as θ changes, the areas of sin²θ and cos²θ trade off smoothly while their sum always equals 1.00!",
    },
  },
  {
    id: "identity-2-3",
    linkedIdentity: "sec-tan",
    title: {
      mr: "पायरी २: उरलेल्या दोन नित्यसमानता (tan–sec आणि cot–cosec)",
      semi: "Step 2: Identities II & III (1+tan²θ = sec²θ & 1+cot²θ = cosec²θ)",
      en: "Step 2: Identities II & III (Divide by cos²θ and sin²θ)",
    },
    body: {
      mr: "समीकरण sin²θ + cos²θ = 1 च्या दोन्ही बाजूंना एकदा cos²θ ने आणि एकदा sin²θ ने भागले की उरलेल्या दोन्ही मूलभूत नित्यसमानता मिळतात.",
      semi: "sin²θ + cos²θ = 1 ला cos²θ ने divide केल्यास (II) आणि sin²θ ने divide केल्यास (III) मिळते. पाठ न करता झटपट काढता येतात!",
      en: "Divide sin²θ + cos²θ = 1 by cos²θ to get the sec–tan identity, and divide by sin²θ to get the cosec–cot identity.",
    },
    formulas: [
      {
        latex:
          "\\frac{\\sin^2\\theta}{\\cos^2\\theta} + \\frac{\\cos^2\\theta}{\\cos^2\\theta} = \\frac{1}{\\cos^2\\theta} \\implies 1 + \\tan^2\\theta = \\sec^2\\theta",
      },
      {
        latex:
          "\\frac{\\sin^2\\theta}{\\sin^2\\theta} + \\frac{\\cos^2\\theta}{\\sin^2\\theta} = \\frac{1}{\\sin^2\\theta} \\implies 1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta",
      },
      {
        latex:
          "\\sec^2\\theta - \\tan^2\\theta = 1 \\quad,\\quad \\operatorname{cosec}^2\\theta - \\cot^2\\theta = 1",
      },
    ],
  },
  {
    id: "two-methods",
    linkedIdentity: "pythagoras",
    title: {
      mr: "पायरी ३: किमती काढण्याच्या २ पद्धती (सोडवलेले उदा. १ ते ४)",
      semi: "Step 3: Two Methods to Solve Ratios (Textbook Ex. 1–4)",
      en: "Step 3: Identity vs Pythagoras k-Method (Solved Ex. 1–4)",
    },
    body: {
      mr: "एक गुणोत्तर दिलेले असताना दुसरे काढायचे असल्यास बोर्ड परीक्षेत २ रिती वापरतात: रीत I (नित्यसमानता वापरून) किंवा रीत II (काटकोन त्रिकोण व k मानून). उदा. sinθ = 20/29 असल्यास:",
      semi: "कोणत्याही प्रश्नात तुम्ही Method I (Identity formula) किंवा Method II (Triangle + k) वापरू शकता — पण जर प्रश्न 'using identity' म्हणाला तर Method I बंधनकारक आहे!",
      en: "You can solve ratio problems by Method I (using an identity) or Method II (triangle + k). Note: if an exam says 'using trigonometric identity', you MUST use Method I!",
    },
    formulas: [
      {
        latex:
          "\\text{Ex. 1: } \\sin\\theta = \\frac{20}{29} \\implies \\cos^2\\theta = 1 - \\left(\\frac{20}{29}\\right)^2 = \\frac{441}{841} \\implies \\cos\\theta = \\frac{21}{29}",
      },
      {
        latex:
          "\\text{Ex. 3: } 5\\sin\\theta - 12\\cos\\theta = 0 \\implies \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta = \\frac{12}{5} \\implies \\sec\\theta = \\frac{13}{5}",
      },
    ],
    note: {
      mr: "लक्षात ठेवा: संकीर्ण ६ (२) मध्ये 'नित्यसमानतेचा उपयोग करून' विचारले आहे, तिथे रीत I वापरा.",
      semi: "Exam Tip: जेव्हा sinθ/cosθ = tanθ मिळते, तेव्हा 1 + tan²θ = sec²θ ही सर्वात सोपी shortcut रीत ठरते.",
      en: "Exam Tip: Whenever you find tanθ = a/b, using 1 + tan²θ = sec²θ gives secθ and cosθ immediately.",
    },
  },
  {
    id: "proof-toolkit",
    linkedIdentity: "cosec-cot",
    title: {
      mr: "पायरी ४: सिद्धता व निरसन करण्याच्या ४ सोप्या ट्रिक्स (उदा. ५ व ६)",
      semi: "Step 4: 4 Proof Tricks & Eliminating θ (Solved Ex. 5 & 6)",
      en: "Step 4: Proof Toolkit & Eliminating θ (Solved Ex. 5 & 6)",
    },
    body: {
      mr: "सरावसंच ६.१ मधील 'सिद्ध करा' प्रश्न सहज सुटण्यासाठी हे ४ नियम वापरा: (१) tan, cot, sec, cosec चे sin/cos मध्ये रूपांतर करा, (२) करणी संख्येत अनुबद्ध जोडीने गुणा (उदा. ५), (३) a² - b² वापरा, (४) θ निरसन करताना बेरीज-वजाबाकी करा (उदा. ६).",
      semi: "Prove That प्रश्नांसाठी ४ Golden Tricks: (1) सगळं sin/cos मध्ये बदला, (2) Root मध्ये (1∓sinθ) असेल तर conjugate ने multiply करा (Ex. 5), (3) a² - b² वापरा, (4) θ eliminate करताना (I)+(II) व (II)-(I) करा (Ex. 6).",
      en: "Use 4 reliable proof strategies: (1) Rewrite into sin/cos, (2) Multiply by conjugate inside square roots (Ex. 5), (3) Factor a² - b², (4) Eliminate θ by adding/subtracting equations (Ex. 6).",
    },
    formulas: [
      {
        latex:
          "\\text{Ex. 5: } \\sec x + \\tan x = \\frac{1+\\sin x}{\\cos x} = \\sqrt{\\frac{(1+\\sin x)^2}{1-\\sin^2 x}} = \\sqrt{\\frac{1+\\sin x}{1-\\sin x}}",
      },
      {
        latex:
          "\\text{Ex. 6: } \\cot\\theta = \\frac{x+y}{2a},\\ \\operatorname{cosec}\\theta = \\frac{y-x}{2b} \\implies \\left(\\frac{y-x}{b}\\right)^2 - \\left(\\frac{y+x}{a}\\right)^2 = 4",
      },
    ],
  },
];

export const PRACTICE_6_1_ITEMS: Practice61Problem[] = [
  // ---------- NUMERICALS (Q1 - Q5) ----------
  {
    id: "ps61-q1",
    code: "6.1 • Q1",
    category: "numerical",
    marks: 2,
    identity: "pythagoras",
    prompt: {
      mr: "जर sin θ = 7/25, तर cos θ व tan θ च्या किमती काढा.",
      semi: "जर sin θ = 7/25 असेल, तर cos θ व tan θ च्या किमती काढा.",
      en: "If sin θ = 7/25, find the values of cos θ and tan θ.",
    },
    statementLatex:
      "\\sin\\theta = \\frac{7}{25} \\implies \\cos\\theta = ? \\;,\\; \\tan\\theta = ?",
    steps: [
      {
        hint: {
          mr: "मूलभूत नित्यसमानता १ वापरा:",
          semi: "Identity 1 वापरा:",
          en: "Use fundamental identity sin²θ + cos²θ = 1:",
        },
        latex: "\\sin^2\\theta + \\cos^2\\theta = 1",
      },
      {
        hint: {
          mr: "sin θ = 7/25 ही किंमत ठेवा:",
          semi: "sin θ = 7/25 ठेवा आणि वर्ग करा:",
          en: "Substitute sin θ = 7/25 and square it:",
        },
        latex:
          "\\left(\\frac{7}{25}\\right)^2 + \\cos^2\\theta = 1 \\implies \\frac{49}{625} + \\cos^2\\theta = 1",
      },
      {
        hint: {
          mr: "cos²θ काढून दोन्ही बाजूंची वर्गमुळे घ्या:",
          semi: "Subtract करून square root घ्या:",
          en: "Subtract and take the square root:",
        },
        latex:
          "\\cos^2\\theta = 1 - \\frac{49}{625} = \\frac{576}{625} \\implies \\cos\\theta = \\frac{24}{25}",
      },
      {
        hint: {
          mr: "आता tan θ = sin θ / cos θ वापरा:",
          semi: "आता tan θ = sin θ / cos θ काढा:",
          en: "Now compute tan θ = sin θ / cos θ:",
        },
        latex:
          "\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{7/25}{24/25} = \\frac{7}{24}",
      },
    ],
    answerLatex: "\\cos\\theta = \\frac{24}{25} \\;,\\quad \\tan\\theta = \\frac{7}{24}",
  },
  {
    id: "ps61-q2",
    code: "6.1 • Q2",
    category: "numerical",
    marks: 2,
    identity: "sec-tan",
    prompt: {
      mr: "जर tan θ = 3/4, तर sec θ व cos θ च्या किमती काढा.",
      semi: "जर tan θ = 3/4 असेल, तर sec θ व cos θ च्या किमती काढा.",
      en: "If tan θ = 3/4, find the values of sec θ and cos θ.",
    },
    statementLatex:
      "\\tan\\theta = \\frac{3}{4} \\implies \\sec\\theta = ? \\;,\\; \\cos\\theta = ?",
    steps: [
      {
        hint: {
          mr: "नित्यसमानता २ वापरा:",
          semi: "Identity 2 वापरा:",
          en: "Use identity 1 + tan²θ = sec²θ:",
        },
        latex: "1 + \\tan^2\\theta = \\sec^2\\theta",
      },
      {
        hint: {
          mr: "tan θ = 3/4 ठेवून बेरीज करा:",
          semi: "tan θ = 3/4 ठेवून LCM घ्या:",
          en: "Substitute tan θ = 3/4 and simplify:",
        },
        latex:
          "\\sec^2\\theta = 1 + \\left(\\frac{3}{4}\\right)^2 = 1 + \\frac{9}{16} = \\frac{25}{16}",
      },
      {
        hint: {
          mr: "दोन्ही बाजूंचे वर्गमूळ घेऊन sec θ काढा:",
          semi: "Square root घेऊन sec θ मिळवा:",
          en: "Take square root to get sec θ:",
        },
        latex: "\\sec\\theta = \\frac{5}{4}",
      },
      {
        hint: {
          mr: "cos θ हा sec θ चा व्यस्त असतो:",
          semi: "cos θ = 1 / sec θ वापरा:",
          en: "Use reciprocal cos θ = 1 / sec θ:",
        },
        latex: "\\cos\\theta = \\frac{1}{\\sec\\theta} = \\frac{4}{5}",
      },
    ],
    answerLatex: "\\sec\\theta = \\frac{5}{4} \\;,\\quad \\cos\\theta = \\frac{4}{5}",
  },
  {
    id: "ps61-q3",
    code: "6.1 • Q3",
    category: "numerical",
    marks: 2,
    identity: "cosec-cot",
    prompt: {
      mr: "जर cot θ = 40/9, तर cosec θ व sin θ च्या किमती काढा.",
      semi: "जर cot θ = 40/9 असेल, तर cosec θ व sin θ च्या किमती काढा.",
      en: "If cot θ = 40/9, find the values of cosec θ and sin θ.",
    },
    statementLatex:
      "\\cot\\theta = \\frac{40}{9} \\implies \\operatorname{cosec}\\theta = ? \\;,\\; \\sin\\theta = ?",
    steps: [
      {
        hint: {
          mr: "नित्यसमानता ३ वापरा:",
          semi: "Identity 3 वापरा:",
          en: "Use identity 1 + cot²θ = cosec²θ:",
        },
        latex: "1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta",
      },
      {
        hint: {
          mr: "cot θ = 40/9 ठेवा (40² = 1600, 9² = 81):",
          semi: "cot θ = 40/9 ठेवून बेरीज करा:",
          en: "Substitute cot θ = 40/9 and add fractions:",
        },
        latex:
          "\\operatorname{cosec}^2\\theta = 1 + \\frac{1600}{81} = \\frac{81 + 1600}{81} = \\frac{1681}{81}",
      },
      {
        hint: {
          mr: "√1681 = 41 आणि √81 = 9 असते:",
          semi: "Square root घ्या (41² = 1681):",
          en: "Take square root (41² = 1681):",
        },
        latex: "\\operatorname{cosec}\\theta = \\frac{41}{9}",
      },
      {
        hint: {
          mr: "sin θ = 1 / cosec θ वापरा:",
          semi: "sin θ हा cosec θ चा reciprocal असतो:",
          en: "Find sin θ = 1 / cosec θ:",
        },
        latex: "\\sin\\theta = \\frac{1}{\\operatorname{cosec}\\theta} = \\frac{9}{41}",
      },
    ],
    answerLatex:
      "\\operatorname{cosec}\\theta = \\frac{41}{9} \\;,\\quad \\sin\\theta = \\frac{9}{41}",
  },
  {
    id: "ps61-q4",
    code: "6.1 • Q4",
    category: "numerical",
    marks: 3,
    identity: "sec-tan",
    prompt: {
      mr: "जर 5 sec θ − 12 cosec θ = 0 असेल, तर sec θ, cos θ व sin θ च्या किमती शोधा.",
      semi: "जर 5 sec θ − 12 cosec θ = 0 असेल, तर sec θ, cos θ व sin θ काढा.",
      en: "If 5 sec θ − 12 cosec θ = 0, find the values of sec θ, cos θ and sin θ.",
    },
    statementLatex: "5\\sec\\theta - 12\\operatorname{cosec}\\theta = 0",
    steps: [
      {
        hint: {
          mr: "12 cosec θ ला उजव्या बाजूला न्या आणि cos व sin मध्ये बदला:",
          semi: "समीकरण मांडून sec = 1/cos व cosec = 1/sin ठेवा:",
          en: "Rearrange and rewrite sec = 1/cos, cosec = 1/sin:",
        },
        latex:
          "5\\sec\\theta = 12\\operatorname{cosec}\\theta \\implies \\frac{5}{\\cos\\theta} = \\frac{12}{\\sin\\theta}",
      },
      {
        hint: {
          mr: "sin θ / cos θ = tan θ मिळवा:",
          semi: "तिरकस गुणाकार करून tan θ काढा:",
          en: "Cross-multiply to isolate tan θ = sin θ / cos θ:",
        },
        latex: "\\frac{\\sin\\theta}{\\cos\\theta} = \\frac{12}{5} \\implies \\tan\\theta = \\frac{12}{5}",
      },
      {
        hint: {
          mr: "आता 1 + tan²θ = sec²θ वापरा:",
          semi: "Identity 1 + tan²θ = sec²θ वापरून sec θ काढा:",
          en: "Apply 1 + tan²θ = sec²θ to find sec θ:",
        },
        latex:
          "\\sec^2\\theta = 1 + \\frac{144}{25} = \\frac{169}{25} \\implies \\sec\\theta = \\frac{13}{5}",
      },
      {
        hint: {
          mr: "cos θ = 1/sec θ आणि sin θ = tan θ × cos θ काढा:",
          semi: "cos θ व sin θ च्या किमती मिळवा:",
          en: "Compute cos θ = 1/sec θ and sin θ = tan θ · cos θ:",
        },
        latex:
          "\\cos\\theta = \\frac{5}{13} \\;,\\quad \\sin\\theta = \\frac{12}{5} \\times \\frac{5}{13} = \\frac{12}{13}",
      },
    ],
    answerLatex:
      "\\sec\\theta = \\frac{13}{5} \\;,\\quad \\cos\\theta = \\frac{5}{13} \\;,\\quad \\sin\\theta = \\frac{12}{13}",
  },
  {
    id: "ps61-q5",
    code: "6.1 • Q5",
    category: "numerical",
    marks: 3,
    identity: "pythagoras",
    prompt: {
      mr: "जर tan θ = 1, तर (sin θ + cos θ) / (sec θ + cosec θ) ची किंमत काढा.",
      semi: "जर tan θ = 1, तर (sin θ + cos θ) / (sec θ + cosec θ) ची किंमत काढा.",
      en: "If tan θ = 1, find the value of (sin θ + cos θ) / (sec θ + cosec θ).",
    },
    statementLatex:
      "\\tan\\theta = 1 \\implies \\frac{\\sin\\theta + \\cos\\theta}{\\sec\\theta + \\operatorname{cosec}\\theta} = ?",
    steps: [
      {
        hint: {
          mr: "सारणीवरून tan 45° = 1 असते, म्हणून θ = 45°:",
          semi: "tan 45° = 1 म्हणून θ = 45° घ्या:",
          en: "Since tan 45° = 1, we get θ = 45°:",
        },
        latex: "\\tan\\theta = 1 = \\tan 45^\\circ \\implies \\theta = 45^\\circ",
      },
      {
        hint: {
          mr: "45° च्या सर्व चारही किमती सारणीतून लिहा:",
          semi: "45° साठी sin, cos, sec, cosec च्या values लिहा:",
          en: "Write the standard values for θ = 45°:",
        },
        latex:
          "\\sin 45^\\circ = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}} \\;,\\quad \\sec 45^\\circ = \\operatorname{cosec} 45^\\circ = \\sqrt{2}",
      },
      {
        hint: {
          mr: "दिलेल्या पदावलीत सर्व किमती ठेवून सोडवा:",
          semi: "दिलेल्या fraction मध्ये values ठेवा:",
          en: "Substitute values into the expression:",
        },
        latex:
          "\\frac{\\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}}}{\\sqrt{2} + \\sqrt{2}} = \\frac{\\frac{2}{\\sqrt{2}}}{2\\sqrt{2}} = \\frac{2}{\\sqrt{2} \\times 2\\sqrt{2}} = \\frac{2}{4} = \\frac{1}{2}",
      },
    ],
    answerLatex: "\\frac{1}{2}",
  },
  {
    id: "ex6-eliminate",
    code: "Ex. 6 (Eliminate θ)",
    category: "numerical",
    marks: 4,
    identity: "cosec-cot",
    prompt: {
      mr: "सोडवलेले उदा. (६) पेज 131: x = a cot θ − b cosec θ व y = a cot θ + b cosec θ मधून θ चे निरसन करा.",
      semi: "Solved Ex. (6) Page 131: x = a cot θ − b cosec θ आणि y = a cot θ + b cosec θ मधून θ eliminate करा.",
      en: "Solved Ex. (6) Page 131: Eliminate θ from x = a cot θ − b cosec θ and y = a cot θ + b cosec θ.",
    },
    statementLatex:
      "x = a\\cot\\theta - b\\operatorname{cosec}\\theta \\;,\\quad y = a\\cot\\theta + b\\operatorname{cosec}\\theta",
    steps: [
      {
        hint: {
          mr: "समीकरण (I) व (II) ची बेरीज करून cot θ वेगळा करा:",
          semi: "(I) + (II) केल्यास b cosec θ रद्द होतो आणि cot θ मिळतो:",
          en: "Add equations (I) and (II) to isolate cot θ:",
        },
        latex: "x + y = 2a\\cot\\theta \\implies \\cot\\theta = \\frac{x + y}{2a}",
      },
      {
        hint: {
          mr: "समीकरण (II) मधून (I) वजा करून cosec θ काढा:",
          semi: "(II) − (I) करून cosec θ काढा:",
          en: "Subtract equation (I) from (II) to isolate cosec θ:",
        },
        latex: "y - x = 2b\\operatorname{cosec}\\theta \\implies \\operatorname{cosec}\\theta = \\frac{y - x}{2b}",
      },
      {
        hint: {
          mr: "आता नित्यसमानता cosec²θ − cot²θ = 1 मध्ये दोन्ही किमती ठेवा:",
          semi: "cosec²θ − cot²θ = 1 मध्ये दोन्ही values ठेवून θ काढून टाका:",
          en: "Substitute both into identity cosec²θ − cot²θ = 1:",
        },
        latex:
          "\\left(\\frac{y - x}{2b}\\right)^2 - \\left(\\frac{y + x}{2a}\\right)^2 = 1 \\implies \\left(\\frac{y - x}{b}\\right)^2 - \\left(\\frac{y + x}{a}\\right)^2 = 4",
      },
    ],
    answerLatex: "\\left(\\frac{y - x}{b}\\right)^2 - \\left(\\frac{y + x}{a}\\right)^2 = 4",
  },

  // ---------- PROVE THAT (Q6: 1 - 12) ----------
  {
    id: "ps61-q6-1",
    code: "6.1 • Q6 (1)",
    category: "prove",
    marks: 2,
    identity: "pythagoras",
    prompt: {
      mr: "सिद्ध करा: (sin²θ / cos θ) + cos θ = sec θ",
      semi: "सिद्ध करा: (sin²θ / cos θ) + cos θ = sec θ",
      en: "Prove that: (sin²θ / cos θ) + cos θ = sec θ",
    },
    statementLatex: "\\frac{\\sin^2\\theta}{\\cos\\theta} + \\cos\\theta = \\sec\\theta",
    steps: [
      {
        hint: {
          mr: "डावी बाजू (LHS) लिहून छेद समान (LCM = cos θ) करा:",
          semi: "LHS पासून सुरुवात करून LCM (cos θ) घ्या:",
          en: "Start with LHS and take common denominator cos θ:",
        },
        latex:
          "\\text{LHS} = \\frac{\\sin^2\\theta}{\\cos\\theta} + \\frac{\\cos^2\\theta}{\\cos\\theta} = \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\cos\\theta}",
      },
      {
        hint: {
          mr: "sin²θ + cos²θ = 1 ही नित्यसमानता ठेवा:",
          semi: "Numerator ला sin²θ + cos²θ = 1 ठेवा:",
          en: "Apply sin²θ + cos²θ = 1 in the numerator:",
        },
        latex: "= \\frac{1}{\\cos\\theta} = \\sec\\theta = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const lhs = (Math.sin(rad) ** 2) / Math.cos(rad) + Math.cos(rad);
      return { lhsLabel: "LHS", rhsLabel: "sec θ", val: lhs };
    },
  },
  {
    id: "ps61-q6-2",
    code: "6.1 • Q6 (2)",
    category: "prove",
    marks: 2,
    identity: "sec-tan",
    prompt: {
      mr: "सिद्ध करा: cos²θ (1 + tan²θ) = 1",
      semi: "सिद्ध करा: cos²θ (1 + tan²θ) = 1",
      en: "Prove that: cos²θ (1 + tan²θ) = 1",
    },
    statementLatex: "\\cos^2\\theta (1 + \\tan^2\\theta) = 1",
    steps: [
      {
        hint: {
          mr: "कंसात 1 + tan²θ = sec²θ ही नित्यसमानता वापरा:",
          semi: "1 + tan²θ = sec²θ ही Identity ठेवा:",
          en: "Substitute 1 + tan²θ = sec²θ:",
        },
        latex: "\\text{LHS} = \\cos^2\\theta \\cdot \\sec^2\\theta",
      },
      {
        hint: {
          mr: "sec²θ = 1 / cos²θ ठेवून अंश-छेद रद्द करा:",
          semi: "sec θ = 1 / cos θ ठेवून cancel करा:",
          en: "Rewrite sec²θ = 1 / cos²θ and cancel:",
        },
        latex: "= \\cos^2\\theta \\cdot \\frac{1}{\\cos^2\\theta} = 1 = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const lhs = Math.cos(rad) ** 2 * (1 + Math.tan(rad) ** 2);
      return { lhsLabel: "LHS", rhsLabel: "1", val: lhs };
    },
  },
  {
    id: "ps61-q6-3",
    code: "6.1 • Q6 (3)",
    category: "prove",
    marks: 3,
    identity: "pythagoras",
    prompt: {
      mr: "सिद्ध करा: √[(1 − sin θ) / (1 + sin θ)] = sec θ − tan θ",
      semi: "सिद्ध करा: √[(1 − sin θ) / (1 + sin θ)] = sec θ − tan θ",
      en: "Prove that: √[(1 − sin θ) / (1 + sin θ)] = sec θ − tan θ",
    },
    statementLatex: "\\sqrt{\\frac{1 - \\sin\\theta}{1 + \\sin\\theta}} = \\sec\\theta - \\tan\\theta",
    steps: [
      {
        hint: {
          mr: "करणीतील अंश व छेदाला (1 − sin θ) या अनुबद्ध जोडीने गुणा:",
          semi: "Root च्या आत (1 − sin θ) ने numerator व denominator ला multiply करा:",
          en: "Multiply numerator & denominator inside the root by conjugate (1 − sin θ):",
        },
        latex:
          "\\text{LHS} = \\sqrt{\\frac{(1 - \\sin\\theta)(1 - \\sin\\theta)}{(1 + \\sin\\theta)(1 - \\sin\\theta)}} = \\sqrt{\\frac{(1 - \\sin\\theta)^2}{1 - \\sin^2\\theta}}",
      },
      {
        hint: {
          mr: "छेदात 1 − sin²θ = cos²θ ठेवा आणि वर्गमूळ घ्या:",
          semi: "1 − sin²θ = cos²θ ठेवून square root काढून टाका:",
          en: "Replace 1 − sin²θ with cos²θ and take the square root:",
        },
        latex: "= \\sqrt{\\frac{(1 - \\sin\\theta)^2}{\\cos^2\\theta}} = \\frac{1 - \\sin\\theta}{\\cos\\theta}",
      },
      {
        hint: {
          mr: "छेद दोन्ही पदांना स्वतंत्र द्या:",
          semi: "दोन्ही terms वेगळ्या करा:",
          en: "Split the fraction into two terms:",
        },
        latex: "= \\frac{1}{\\cos\\theta} - \\frac{\\sin\\theta}{\\cos\\theta} = \\sec\\theta - \\tan\\theta = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const lhs = Math.sqrt((1 - Math.sin(rad)) / (1 + Math.sin(rad)));
      return { lhsLabel: "LHS", rhsLabel: "secθ−tanθ", val: lhs };
    },
  },
  {
    id: "ps61-q6-4",
    code: "6.1 • Q6 (4)",
    category: "prove",
    marks: 3,
    identity: "pythagoras",
    prompt: {
      mr: "सिद्ध करा: (sec θ − cos θ)(cot θ + tan θ) = tan θ sec θ",
      semi: "सिद्ध करा: (sec θ − cos θ)(cot θ + tan θ) = tan θ sec θ",
      en: "Prove that: (sec θ − cos θ)(cot θ + tan θ) = tan θ sec θ",
    },
    statementLatex:
      "(\\sec\\theta - \\cos\\theta)(\\cot\\theta + \\tan\\theta) = \\tan\\theta\\sec\\theta",
    steps: [
      {
        hint: {
          mr: "सर्व पदे sin θ आणि cos θ मध्ये लिहा:",
          semi: "सगळ्या terms ला sin θ व cos θ मध्ये convert करा:",
          en: "Rewrite sec, cot, tan in terms of sin θ and cos θ:",
        },
        latex:
          "\\text{LHS} = \\left(\\frac{1}{\\cos\\theta} - \\cos\\theta\\right)\\left(\\frac{\\cos\\theta}{\\sin\\theta} + \\frac{\\sin\\theta}{\\cos\\theta}\\right)",
      },
      {
        hint: {
          mr: "दोन्ही कंसांचा LCM घेऊन बेरीज/वजाबाकी करा:",
          semi: "दोन्ही brackets चे LCM घ्या:",
          en: "Combine fractions inside both brackets:",
        },
        latex:
          "= \\left(\\frac{1 - \\cos^2\\theta}{\\cos\\theta}\\right)\\left(\\frac{\\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta\\cos\\theta}\\right)",
      },
      {
        hint: {
          mr: "1 − cos²θ = sin²θ व cos²θ + sin²θ = 1 ठेवून रद्द करा:",
          semi: "Pythagorean identity लावून cancel करा:",
          en: "Apply 1 − cos²θ = sin²θ and cos²θ + sin²θ = 1, then simplify:",
        },
        latex:
          "= \\frac{\\sin^2\\theta}{\\cos\\theta} \\cdot \\frac{1}{\\sin\\theta\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} \\cdot \\frac{1}{\\cos\\theta} = \\tan\\theta\\sec\\theta",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const c = Math.cos(rad);
      const s = Math.sin(rad);
      const lhs = (1 / c - c) * (c / s + s / c);
      return { lhsLabel: "LHS", rhsLabel: "tanθ·secθ", val: lhs };
    },
  },
  {
    id: "ps61-q6-5",
    code: "6.1 • Q6 (5)",
    category: "prove",
    marks: 2,
    identity: "pythagoras",
    prompt: {
      mr: "सिद्ध करा: cot θ + tan θ = cosec θ sec θ",
      semi: "सिद्ध करा: cot θ + tan θ = cosec θ sec θ",
      en: "Prove that: cot θ + tan θ = cosec θ sec θ",
    },
    statementLatex: "\\cot\\theta + \\tan\\theta = \\operatorname{cosec}\\theta\\sec\\theta",
    steps: [
      {
        hint: {
          mr: "cot θ = cos θ / sin θ आणि tan θ = sin θ / cos θ ठेवा:",
          semi: "sin आणि cos मध्ये convert करा:",
          en: "Rewrite cot θ and tan θ in terms of sin θ and cos θ:",
        },
        latex:
          "\\text{LHS} = \\frac{\\cos\\theta}{\\sin\\theta} + \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta\\cos\\theta}",
      },
      {
        hint: {
          mr: "cos²θ + sin²θ = 1 ठेवून व्यस्त रूप लिहा:",
          semi: "अंशात 1 ठेवून reciprocal लिहा:",
          en: "Use cos²θ + sin²θ = 1 and split reciprocals:",
        },
        latex:
          "= \\frac{1}{\\sin\\theta\\cos\\theta} = \\frac{1}{\\sin\\theta} \\cdot \\frac{1}{\\cos\\theta} = \\operatorname{cosec}\\theta\\sec\\theta = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const lhs = 1 / Math.tan(rad) + Math.tan(rad);
      return { lhsLabel: "LHS", rhsLabel: "cosecθ·secθ", val: lhs };
    },
  },
  {
    id: "ps61-q6-6",
    code: "6.1 • Q6 (6)",
    category: "prove",
    marks: 2,
    identity: "sec-tan",
    prompt: {
      mr: "सिद्ध करा: 1 / (sec θ − tan θ) = sec θ + tan θ",
      semi: "सिद्ध करा: 1 / (sec θ − tan θ) = sec θ + tan θ",
      en: "Prove that: 1 / (sec θ − tan θ) = sec θ + tan θ",
    },
    statementLatex: "\\frac{1}{\\sec\\theta - \\tan\\theta} = \\sec\\theta + \\tan\\theta",
    steps: [
      {
        hint: {
          mr: "अंश व छेदाला (sec θ + tan θ) ने गुणा:",
          semi: "Numerator व denominator ला conjugate (sec θ + tan θ) ने multiply करा:",
          en: "Multiply numerator and denominator by conjugate (sec θ + tan θ):",
        },
        latex:
          "\\text{LHS} = \\frac{1 \\times (\\sec\\theta + \\tan\\theta)}{(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta)} = \\frac{\\sec\\theta + \\tan\\theta}{\\sec^2\\theta - \\tan^2\\theta}",
      },
      {
        hint: {
          mr: "नित्यसमानता 1 + tan²θ = sec²θ वरून sec²θ − tan²θ = 1:",
          semi: "छेदात sec²θ − tan²θ = 1 ठेवा:",
          en: "Since 1 + tan²θ = sec²θ, we have sec²θ − tan²θ = 1:",
        },
        latex: "= \\frac{\\sec\\theta + \\tan\\theta}{1} = \\sec\\theta + \\tan\\theta = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const s = 1 / Math.cos(rad);
      const t = Math.tan(rad);
      return { lhsLabel: "LHS", rhsLabel: "secθ+tanθ", val: 1 / (s - t) };
    },
  },
  {
    id: "ps61-q6-7",
    code: "6.1 • Q6 (7)",
    category: "prove",
    marks: 3,
    identity: "pythagoras",
    prompt: {
      mr: "सिद्ध करा: sin⁴θ − cos⁴θ = 1 − 2cos²θ",
      semi: "सिद्ध करा: sin⁴θ − cos⁴θ = 1 − 2cos²θ",
      en: "Prove that: sin⁴θ − cos⁴θ = 1 − 2cos²θ",
    },
    statementLatex: "\\sin^4\\theta - \\cos^4\\theta = 1 - 2\\cos^2\\theta",
    steps: [
      {
        hint: {
          mr: "a² − b² = (a − b)(a + b) या अवयव सूत्राने फोडा:",
          semi: "a² − b² वापरून (sin²θ)² − (cos²θ)² चे factors काढा:",
          en: "Factor using a² − b² = (a − b)(a + b):",
        },
        latex:
          "\\text{LHS} = (\\sin^2\\theta)^2 - (\\cos^2\\theta)^2 = (\\sin^2\\theta - \\cos^2\\theta)(\\sin^2\\theta + \\cos^2\\theta)",
      },
      {
        hint: {
          mr: "sin²θ + cos²θ = 1 ठेवा:",
          semi: "दुसऱ्या कंसात sin²θ + cos²θ = 1 ठेवा:",
          en: "Substitute sin²θ + cos²θ = 1:",
        },
        latex: "= (\\sin^2\\theta - \\cos^2\\theta)(1) = \\sin^2\\theta - \\cos^2\\theta",
      },
      {
        hint: {
          mr: "उत्तर cos²θ मध्ये हवे आहे, म्हणून sin²θ = 1 − cos²θ ठेवा:",
          semi: "sin²θ च्या जागी 1 − cos²θ ठेवा:",
          en: "Replace sin²θ with 1 − cos²θ:",
        },
        latex: "= (1 - \\cos^2\\theta) - \\cos^2\\theta = 1 - 2\\cos^2\\theta = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const lhs = Math.sin(rad) ** 4 - Math.cos(rad) ** 4;
      return { lhsLabel: "LHS", rhsLabel: "1−2cos²θ", val: lhs };
    },
  },
  {
    id: "ps61-q6-8",
    code: "6.1 • Q6 (8)",
    category: "prove",
    marks: 3,
    identity: "pythagoras",
    prompt: {
      mr: "सिद्ध करा: sec θ + tan θ = cos θ / (1 − sin θ)",
      semi: "सिद्ध करा: sec θ + tan θ = cos θ / (1 − sin θ)",
      en: "Prove that: sec θ + tan θ = cos θ / (1 − sin θ)",
    },
    statementLatex: "\\sec\\theta + \\tan\\theta = \\frac{\\cos\\theta}{1 - \\sin\\theta}",
    steps: [
      {
        hint: {
          mr: "LHS ला sin θ व cos θ मध्ये लिहा:",
          semi: "LHS ला sin आणि cos मध्ये convert करा:",
          en: "Express LHS in terms of sin θ and cos θ:",
        },
        latex:
          "\\text{LHS} = \\frac{1}{\\cos\\theta} + \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{1 + \\sin\\theta}{\\cos\\theta}",
      },
      {
        hint: {
          mr: "RHS च्या छेदात (1 − sin θ) आणण्यासाठी (1 − sin θ) ने अंश-छेदाला गुणा:",
          semi: "(1 − sin θ) ने numerator व denominator ला multiply करा:",
          en: "Multiply numerator and denominator by (1 − sin θ):",
        },
        latex:
          "= \\frac{(1 + \\sin\\theta)(1 - \\sin\\theta)}{\\cos\\theta(1 - \\sin\\theta)} = \\frac{1 - \\sin^2\\theta}{\\cos\\theta(1 - \\sin\\theta)}",
      },
      {
        hint: {
          mr: "1 − sin²θ = cos²θ ठेवून एक cos θ रद्द करा:",
          semi: "1 − sin²θ = cos²θ ठेवून cancel करा:",
          en: "Replace 1 − sin²θ with cos²θ and cancel one cos θ:",
        },
        latex:
          "= \\frac{\\cos^2\\theta}{\\cos\\theta(1 - \\sin\\theta)} = \\frac{\\cos\\theta}{1 - \\sin\\theta} = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const lhs = 1 / Math.cos(rad) + Math.tan(rad);
      return { lhsLabel: "LHS", rhsLabel: "RHS", val: lhs };
    },
  },
  {
    id: "ps61-q6-9",
    code: "6.1 • Q6 (9)",
    category: "prove",
    marks: 3,
    identity: "sec-tan",
    prompt: {
      mr: "जर tan θ + 1/tan θ = 2, तर दाखवा की tan²θ + 1/tan²θ = 2.",
      semi: "जर tan θ + 1/tan θ = 2, तर दाखवा की tan²θ + 1/tan²θ = 2.",
      en: "If tan θ + 1/tan θ = 2, then show that tan²θ + 1/tan²θ = 2.",
    },
    statementLatex:
      "\\tan\\theta + \\frac{1}{\\tan\\theta} = 2 \\implies \\tan^2\\theta + \\frac{1}{\\tan^2\\theta} = 2",
    steps: [
      {
        hint: {
          mr: "दिलेल्या समीकरणाच्या दोन्ही बाजूंचा वर्ग करा:",
          semi: "दोन्ही बाजूंचा square करा:",
          en: "Square both sides of the given equation:",
        },
        latex:
          "\\left(\\tan\\theta + \\frac{1}{\\tan\\theta}\\right)^2 = 2^2",
      },
      {
        hint: {
          mr: "(a + b)² = a² + 2ab + b² चा विस्तार करा:",
          semi: "(a + b)² ने expand करा:",
          en: "Expand using (a + b)² = a² + 2ab + b²:",
        },
        latex:
          "\\tan^2\\theta + 2(\\tan\\theta)\\left(\\frac{1}{\\tan\\theta}\\right) + \\frac{1}{\\tan^2\\theta} = 4",
      },
      {
        hint: {
          mr: "tan θ × (1/tan θ) = 1 रद्द करून 2 उजव्या बाजूला न्या:",
          semi: "मधले 2 पलीकडे वजा करा:",
          en: "Simplify 2·tanθ·(1/tanθ) = 2 and subtract 2 from both sides:",
        },
        latex:
          "\\tan^2\\theta + 2 + \\frac{1}{\\tan^2\\theta} = 4 \\implies \\tan^2\\theta + \\frac{1}{\\tan^2\\theta} = 2",
      },
    ],
    answerLatex: "\\tan^2\\theta + \\frac{1}{\\tan^2\\theta} = 2",
  },
  {
    id: "ps61-q6-10",
    code: "6.1 • Q6 (10)",
    category: "prove",
    marks: 4,
    identity: "sec-tan",
    prompt: {
      mr: "सिद्ध करा: tan A / (1 + tan²A)² + cot A / (1 + cot²A)² = sin A cos A",
      semi: "सिद्ध करा: tan A / (1 + tan²A)² + cot A / (1 + cot²A)² = sin A cos A",
      en: "Prove that: tan A / (1 + tan²A)² + cot A / (1 + cot²A)² = sin A cos A",
    },
    statementLatex:
      "\\frac{\\tan A}{(1 + \\tan^2 A)^2} + \\frac{\\cot A}{(1 + \\cot^2 A)^2} = \\sin A \\cos A",
    steps: [
      {
        hint: {
          mr: "छेदात 1 + tan²A = sec²A आणि 1 + cot²A = cosec²A ठेवा:",
          semi: "दोन्ही identities (II व III) ठेवा:",
          en: "Substitute 1 + tan²A = sec²A and 1 + cot²A = cosec²A:",
        },
        latex:
          "\\text{LHS} = \\frac{\\tan A}{(\\sec^2 A)^2} + \\frac{\\cot A}{(\\operatorname{cosec}^2 A)^2} = \\frac{\\tan A}{\\sec^4 A} + \\frac{\\cot A}{\\operatorname{cosec}^4 A}",
      },
      {
        hint: {
          mr: "सर्व पदे sin A व cos A मध्ये बदला:",
          semi: "सगळे sin A आणि cos A मध्ये convert करा:",
          en: "Convert everything to sin A and cos A:",
        },
        latex:
          "= \\left(\\frac{\\sin A}{\\cos A}\\right)\\cos^4 A + \\left(\\frac{\\cos A}{\\sin A}\\right)\\sin^4 A = \\sin A \\cos^3 A + \\cos A \\sin^3 A",
      },
      {
        hint: {
          mr: "sin A · cos A सामाईक (common) काढा आणि cos²A + sin²A = 1 ठेवा:",
          semi: "sin A cos A common काढा:",
          en: "Factor out sin A cos A and apply cos²A + sin²A = 1:",
        },
        latex:
          "= \\sin A \\cos A (\\cos^2 A + \\sin^2 A) = \\sin A \\cos A (1) = \\sin A \\cos A",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const t = Math.tan(rad);
      const c = 1 / t;
      const lhs = t / (1 + t * t) ** 2 + c / (1 + c * c) ** 2;
      return { lhsLabel: "LHS", rhsLabel: "sinθ·cosθ", val: lhs };
    },
  },
  {
    id: "ps61-q6-11",
    code: "6.1 • Q6 (11)",
    category: "prove",
    marks: 4,
    identity: "sec-tan",
    prompt: {
      mr: "सिद्ध करा: sec⁴A (1 − sin⁴A) − 2tan²A = 1",
      semi: "सिद्ध करा: sec⁴A (1 − sin⁴A) − 2tan²A = 1",
      en: "Prove that: sec⁴A (1 − sin⁴A) − 2tan²A = 1",
    },
    statementLatex: "\\sec^4 A (1 - \\sin^4 A) - 2\\tan^2 A = 1",
    steps: [
      {
        hint: {
          mr: "1 − sin⁴A चे (1 − sin²A)(1 + sin²A) असे अवयव पाडा:",
          semi: "a² − b² ने (1 − sin⁴A) चे factors काढा:",
          en: "Factor (1 − sin⁴A) using difference of squares:",
        },
        latex:
          "\\text{LHS} = \\sec^4 A (1 - \\sin^2 A)(1 + \\sin^2 A) - 2\\tan^2 A",
      },
      {
        hint: {
          mr: "1 − sin²A = cos²A ठेवा आणि sec⁴A × cos²A = sec²A करा:",
          semi: "1 − sin²A = cos²A ठेवल्यावर sec⁴A · cos²A = sec²A मिळते:",
          en: "Replace 1 − sin²A with cos²A; sec⁴A · cos²A simplifies to sec²A:",
        },
        latex:
          "= \\sec^4 A \\cdot \\cos^2 A (1 + \\sin^2 A) - 2\\tan^2 A = \\sec^2 A (1 + \\sin^2 A) - 2\\tan^2 A",
      },
      {
        hint: {
          mr: "sec²A ने कंसात गुणा (sec²A · sin²A = tan²A):",
          semi: "Bracket उघडा; sin²A / cos²A = tan²A होते:",
          en: "Expand bracket; note sec²A · sin²A = sin²A / cos²A = tan²A:",
        },
        latex:
          "= \\sec^2 A + \\frac{\\sin^2 A}{\\cos^2 A} - 2\\tan^2 A = \\sec^2 A + \\tan^2 A - 2\\tan^2 A",
      },
      {
        hint: {
          mr: "tan²A − 2tan²A = −tan²A आणि sec²A − tan²A = 1:",
          semi: "शेवटी sec²A − tan²A = 1 ठेवा:",
          en: "Simplify to sec²A − tan²A = 1:",
        },
        latex: "= \\sec^2 A - \\tan^2 A = 1 = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const s = 1 / Math.cos(rad);
      const lhs = s ** 4 * (1 - Math.sin(rad) ** 4) - 2 * Math.tan(rad) ** 2;
      return { lhsLabel: "LHS", rhsLabel: "1", val: lhs };
    },
  },
  {
    id: "ps61-q6-12",
    code: "6.1 • Q6 (12)",
    category: "prove",
    marks: 4,
    identity: "sec-tan",
    prompt: {
      mr: "सिद्ध करा: tan θ / (sec θ − 1) = (tan θ + sec θ + 1) / (tan θ + sec θ − 1)",
      semi: "सिद्ध करा: tan θ / (sec θ − 1) = (tan θ + sec θ + 1) / (tan θ + sec θ − 1)",
      en: "Prove that: tan θ / (sec θ − 1) = (tan θ + sec θ + 1) / (tan θ + sec θ − 1)",
    },
    statementLatex:
      "\\frac{\\tan\\theta}{\\sec\\theta - 1} = \\frac{\\tan\\theta + \\sec\\theta + 1}{\\tan\\theta + \\sec\\theta - 1}",
    steps: [
      {
        hint: {
          mr: "नित्यसमानता tan²θ = sec²θ − 1 पासून सुरुवात करा:",
          semi: "1 + tan²θ = sec²θ वरून tan²θ = sec²θ − 1 लिहा:",
          en: "Start from tan²θ = sec²θ − 1:",
        },
        latex: "\\tan^2\\theta = \\sec^2\\theta - 1 = (\\sec\\theta - 1)(\\sec\\theta + 1)",
      },
      {
        hint: {
          mr: "गुणोत्तराची पुनर्मांडणी करा:",
          semi: "दोन्ही बाजू गुणोत्तराच्या स्वरूपात मांडा:",
          en: "Rearrange into an equal ratio proportion:",
        },
        latex: "\\frac{\\tan\\theta}{\\sec\\theta - 1} = \\frac{\\sec\\theta + 1}{\\tan\\theta}",
      },
      {
        hint: {
          mr: "समान गुणोत्तरांच्या सिद्धांतानुसार (Theorem on Equal Ratios) अंशांची व छेदांची बेरीज करा:",
          semi: "Theorem on Equal Ratios (a/b = c/d = (a+c)/(b+d)) वापरा:",
          en: "Apply the Theorem on Equal Ratios (add numerators & denominators):",
        },
        latex:
          "\\frac{\\tan\\theta}{\\sec\\theta - 1} = \\frac{\\tan\\theta + (\\sec\\theta + 1)}{(\\sec\\theta - 1) + \\tan\\theta} = \\frac{\\tan\\theta + \\sec\\theta + 1}{\\tan\\theta + \\sec\\theta - 1}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
    verifyAtRad: (rad) => {
      const t = Math.tan(rad);
      const s = 1 / Math.cos(rad);
      return { lhsLabel: "LHS", rhsLabel: "RHS", val: t / (s - 1) };
    },
  },
];

export const MODULE2_QUIZ: TrigQuizQuestion[] = [
  {
    id: "m2-q1",
    question: {
      mr: "संकीर्ण 6 (3): 1 + tan²θ = खालीलपैकी कोणते?",
      semi: "Problem Set 6 (3): 1 + tan²θ = ?",
      en: "Problem Set 6 (3): 1 + tan²θ = ?",
    },
    options: [
      { label: "cot²θ", latex: "\\cot^2\\theta", correct: false },
      { label: "cosec²θ", latex: "\\operatorname{cosec}^2\\theta", correct: false },
      { label: "sec²θ", latex: "\\sec^2\\theta", correct: true },
      { label: "tan²θ", latex: "\\tan^2\\theta", correct: false },
    ],
    explanation: {
      mr: "दुसऱ्या मूलभूत त्रिकोणमितीय नित्यसमानतेनुसार 1 + tan²θ = sec²θ.",
      semi: "Fundamental Identity 2 नुसार 1 + tan²θ = sec²θ असते.",
      en: "By the second fundamental trigonometric identity, 1 + tan²θ = sec²θ.",
    },
    explanationLatex: "1 + \\tan^2\\theta = \\sec^2\\theta",
  },
  {
    id: "m2-q2",
    question: {
      mr: "सरावसंच 6.1 (1): जर sin θ = 7/25 असेल, तर cos θ ची किंमत किती?",
      semi: "Practice Set 6.1 (1): जर sin θ = 7/25 असेल, तर cos θ किती?",
      en: "Practice Set 6.1 (1): If sin θ = 7/25, what is the value of cos θ?",
    },
    options: [
      { label: "24/25", latex: "\\frac{24}{25}", correct: true },
      { label: "7/24", latex: "\\frac{7}{24}", correct: false },
      { label: "18/25", latex: "\\frac{18}{25}", correct: false },
      { label: "25/24", latex: "\\frac{25}{24}", correct: false },
    ],
    explanation: {
      mr: "cos²θ = 1 − (7/25)² = 1 − 49/625 = 576/625. वर्गमूळ घेऊन cos θ = 24/25.",
      semi: "cos²θ = 1 − 49/625 = 576/625 → square root घेतल्यास cos θ = 24/25.",
      en: "cos²θ = 1 − (7/25)² = 576/625, so taking square root gives cos θ = 24/25.",
    },
    explanationLatex:
      "\\cos\\theta = \\sqrt{1 - \\frac{49}{625}} = \\sqrt{\\frac{576}{625}} = \\frac{24}{25}",
  },
  {
    id: "m2-q3",
    question: {
      mr: "सरावसंच 6.1 (4): जर 5 sec θ − 12 cosec θ = 0, तर sec θ ची किंमत किती?",
      semi: "Practice Set 6.1 (4): जर 5 sec θ − 12 cosec θ = 0, तर sec θ किती?",
      en: "Practice Set 6.1 (4): If 5 sec θ − 12 cosec θ = 0, find sec θ.",
    },
    options: [
      { label: "12/5", latex: "\\frac{12}{5}", correct: false },
      { label: "5/13", latex: "\\frac{5}{13}", correct: false },
      { label: "13/5", latex: "\\frac{13}{5}", correct: true },
      { label: "13/12", latex: "\\frac{13}{12}", correct: false },
    ],
    explanation: {
      mr: "5/cos θ = 12/sin θ ⇒ tan θ = 12/5. आता 1 + tan²θ = 1 + 144/25 = 169/25 = sec²θ ⇒ sec θ = 13/5.",
      semi: "tan θ = 12/5 मिळतो. 1 + tan²θ = sec²θ वापरल्यास sec θ = 13/5 मिळतो.",
      en: "Rearranging gives tan θ = 12/5. Then sec²θ = 1 + (12/5)² = 169/25, so sec θ = 13/5.",
    },
    explanationLatex:
      "\\sec\\theta = \\sqrt{1 + \\left(\\frac{12}{5}\\right)^2} = \\frac{13}{5}",
  },
  {
    id: "m2-q4",
    question: {
      mr: "सरावसंच 6.1 (5): जर tan θ = 1, तर (sin θ + cos θ) / (sec θ + cosec θ) = किती?",
      semi: "Practice Set 6.1 (5): जर tan θ = 1, तर (sin θ + cos θ) / (sec θ + cosec θ) = ?",
      en: "Practice Set 6.1 (5): If tan θ = 1, find (sin θ + cos θ) / (sec θ + cosec θ).",
    },
    options: [
      { label: "1", correct: false },
      { label: "1/2", latex: "\\frac{1}{2}", correct: true },
      { label: "√2", latex: "\\sqrt{2}", correct: false },
      { label: "1/4", latex: "\\frac{1}{4}", correct: false },
    ],
    explanation: {
      mr: "θ = 45° असल्याने अंश = 2/√2 = √2 आणि छेद = 2√2. भागाकार = √2 / (2√2) = 1/2.",
      semi: "θ = 45° ठेवल्यास अंश = 2/√2 व छेद = 2√2, म्हणून उत्तर 1/2 येते.",
      en: "For θ = 45°, numerator = 2/√2 = √2 and denominator = 2√2, giving √2 / (2√2) = 1/2.",
    },
    explanationLatex:
      "\\frac{\\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}}}{\\sqrt{2} + \\sqrt{2}} = \\frac{2}{4} = \\frac{1}{2}",
  },
  {
    id: "m2-q5",
    question: {
      mr: "संकीर्ण 6 (5.1): sec θ (1 − sin θ)(sec θ + tan θ) चे सरळ रूप कोणते?",
      semi: "Problem Set 6 (5.1): Simplify sec θ (1 − sin θ)(sec θ + tan θ):",
      en: "Problem Set 6 (5.1): Simplify sec θ (1 − sin θ)(sec θ + tan θ):",
    },
    options: [
      { label: "0", correct: false },
      { label: "1", correct: true },
      { label: "cos²θ", latex: "\\cos^2\\theta", correct: false },
      { label: "sec²θ", latex: "\\sec^2\\theta", correct: false },
    ],
    explanation: {
      mr: "(1 − sin θ)/cos θ × (1 + sin θ)/cos θ = (1 − sin²θ)/cos²θ = cos²θ/cos²θ = 1.",
      semi: "sin/cos मध्ये लिहिल्यास [(1 − sin θ)(1 + sin θ)] / cos²θ = (1 − sin²θ)/cos²θ = 1.",
      en: "Rewriting into sin/cos gives [(1 − sin θ)(1 + sin θ)] / cos²θ = cos²θ / cos²θ = 1.",
    },
    explanationLatex:
      "\\frac{1 - \\sin\\theta}{\\cos\\theta} \\cdot \\frac{1 + \\sin\\theta}{\\cos\\theta} = \\frac{1 - \\sin^2\\theta}{\\cos^2\\theta} = 1",
  },
  {
    id: "m2-q6",
    question: {
      mr: "सरावसंच 6.1 (6.9): जर tan θ + 1/tan θ = 2 असेल, तर tan²θ + 1/tan²θ = किती?",
      semi: "Practice Set 6.1 (6.9): जर tan θ + 1/tan θ = 2, तर tan²θ + 1/tan²θ = ?",
      en: "Practice Set 6.1 (6.9): If tan θ + 1/tan θ = 2, find tan²θ + 1/tan²θ.",
    },
    options: [
      { label: "4", correct: false },
      { label: "2", correct: true },
      { label: "1", correct: false },
      { label: "6", correct: false },
    ],
    explanation: {
      mr: "दोन्ही बाजूंचा वर्ग केल्यास tan²θ + 2 + 1/tan²θ = 4, म्हणून tan²θ + 1/tan²θ = 4 − 2 = 2.",
      semi: "(tan θ + 1/tan θ)² = 4 ⇒ tan²θ + 2 + 1/tan²θ = 4 ⇒ उत्तर = 2.",
      en: "Squaring both sides gives tan²θ + 2 + 1/tan²θ = 4, so tan²θ + 1/tan²θ = 2.",
    },
    explanationLatex:
      "\\tan^2\\theta + \\frac{1}{\\tan^2\\theta} = 2^2 - 2 = 2",
  },
];
