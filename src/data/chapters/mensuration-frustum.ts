import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export interface FrustumProblem {
  id: string;
  code: string;
  category: "examples" | "ps72";
  marks: 2 | 3 | 4;
  r1: number;
  r2: number;
  h: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const MENSURATION_M2_CONCEPTS: (ConceptStep & {
  sliceCone?: boolean;
})[] = [
  {
    id: "what-is-frustum",
    sliceCone: true,
    title: {
      mr: "पायरी १: शंकूछेद (Frustum) कसा तयार होतो?",
      semi: "Step 1: What is a Frustum of a Cone (शंकूछेद)?",
      en: "Step 1: How Cutting a Cone Forms a Frustum (Pages 146–147)",
    },
    body: {
      mr: "शंकूला त्याच्या तळाला समांतर कापल्यावर वरचा भाग लहान शंकू असतो आणि खालचा ग्लास किंवा बादलीसारखा भाग म्हणजेच 'शंकूछेद' (Frustum)! वरच्या व खालच्या वर्तुळाकार बाजूंच्या त्रिज्या r₁ व r₂ (r₁ > r₂) असतात.",
      semi: "Cone ला त्याच्या base ला parallel कापले की वर एक छोटा cone वेगळा होतो आणि खाली जो ग्लास/बादली सारखा आकार उरतो त्याला Frustum (शंकूछेद) म्हणतात!",
      en: "When a cone is sliced parallel to its base, a small cone comes off the top and the remaining bucket-like lower piece is a Frustum with radii r₁ > r₂.",
    },
    formulas: [
      {
        latex:
          "r_1 = \\text{Larger Radius} \\quad,\\quad r_2 = \\text{Smaller Radius } (r_1 > r_2)",
      },
      {
        latex: "\\text{Real Life: Drinking Glass, Water Bucket, Lamp Shade}",
      },
    ],
    note: {
      mr: "वरील 3D मॉडेलवर 'शंकू कापा (Slice Cone)' बटण दाबून वरचा छोटा शंकू वेगळा होताना पहा!",
      semi: "वरील 3D मध्ये 'Slice Cone' toggle दाबून वरचा छोटा cone कसा वेगळा होतो ते पहा!",
      en: "Tap 'Slice Cone' on the 3D model above to watch the small top cone separate from the frustum!",
    },
  },
  {
    id: "frustum-slant",
    sliceCone: false,
    title: {
      mr: "पायरी २: शंकूछेदाची तिरकस उंची (Slant Height l)",
      semi: "Step 2: Slant Height Formula (पायथागोरस त्रिकुट)",
      en: "Step 2: Deriving Slant Height (l) Using Pythagoras",
    },
    body: {
      mr: "लहान त्रिज्येच्या काठावरून मोठ्या पायावर लंब टाकल्यास उंची h आणि पाया (r₁ − r₂) असलेला काटकोन त्रिकोण तयार होतो. पायथागोरस प्रमेयानुसार तिरकस उंची l मिळते!",
      semi: "शंकूछेदाच्या आत उंची h आणि तळाचा फरक (r₁ − r₂) यांचा right triangle बनतो, ज्याचा कर्ण म्हणजे तिरकस उंची l!",
      en: "Dropping a perpendicular from the smaller rim to the wider base forms a right triangle with legs h and (r₁ − r₂), giving hypotenuse l.",
    },
    formulas: [
      {
        latex: "l = \\sqrt{h^2 + (r_1 - r_2)^2}",
      },
      {
        latex:
          "\\text{Popular Triplets: } (6, 8, 10) \\;\\mid\\; (7, 24, 25) \\;\\mid\\; (5, 12, 13)",
      },
    ],
  },
  {
    id: "frustum-area",
    sliceCone: false,
    title: {
      mr: "पायरी ३: वक्रपृष्ठफळ (CSA) आणि एकूण पृष्ठफळ (TSA)",
      semi: "Step 3: Curved & Total Surface Area (बादलीची खास काळजी!)",
      en: "Step 3: Curved Surface Area & Total Surface Area",
    },
    body: {
      mr: "शंकूचे πrl होते, शंकूछेदात फक्त r च्या जागी (r₁ + r₂) ठेवा! एकूण पृष्ठफळात दोन्ही वर्तुळांची क्षेत्रफळे मिळवा. (टीप: उघडी बादली असल्यास तळाचे एकच वर्तुळ मोजा!)",
      semi: "Cone चे πrl होते — Frustum साठी r ऐवजी (r₁ + r₂) ठेवा! TSA मध्ये दोन्ही टोकाची circles πr₁² + πr₂² जोडा (पण उघडी बादली असेल तर फक्त १ base जोडा!).",
      en: "Think of Cone's πrl with r replaced by (r₁ + r₂)! For closed frustum TSA, add both circular ends (πr₁² + πr₂²). Note: an open bucket has only 1 base!",
    },
    formulas: [
      {
        latex: "\\text{CSA of Frustum} = \\pi l(r_1 + r_2)",
      },
      {
        latex: "\\text{TSA of Frustum} = \\pi l(r_1 + r_2) + \\pi r_1^2 + \\pi r_2^2",
      },
    ],
  },
  {
    id: "frustum-volume",
    sliceCone: true,
    title: {
      mr: "पायरी ४: शंकूछेदाचे घनफळ व बादलीची धारकता (Litres)",
      semi: "Step 4: Volume & Bucket Litre Capacity (1 L = 1000 cm³)",
      en: "Step 4: Volume Formula & Capacity in Litres",
    },
    body: {
      mr: "शंकूच्या (1/3)πr²h मधील r² च्या जागी (r₁² + r₂² + r₁ × r₂) लिहिले की शंकूछेदाचे घनफळ तयार! बादलीत किती लीटर पाणी मावेल हे काढण्यासाठी घ.सेमी उत्तराला 1000 ने भागा.",
      semi: "Cone च्या (1/3)πr²h मध्ये r² ऐवजी (r₁² + r₂² + r₁r₂) ठेवले की Frustum Volume सूत्र मिळते! Litres साठी उत्तर ÷ 1000 करा.",
      en: "In Cone's (1/3)πr²h, replace r² with (r₁² + r₂² + r₁r₂) to get Frustum Volume! Divide cubic cm by 1000 to convert directly into litres.",
    },
    formulas: [
      {
        latex: "V = \\frac{1}{3}\\pi h(r_1^2 + r_2^2 + r_1 r_2)",
      },
      {
        latex: "\\text{Litres} = \\frac{V\\text{ in cm}^3}{1000}",
      },
    ],
    note: {
      mr: "आता 'सरावसंच 7.2 व उदा.' टॅबमध्ये सर्व बादलीचे व परीघाचे कृती-प्रश्न सोडवून पहा!",
      semi: "आता शेजारच्या Tab मध्ये Ex. 1–2 आणि सरावसंच 7.2 चे सर्व प्रश्न सोडवून पहा!",
      en: "Switch to 'Set 7.2 & Ex.' next to step through Solved Ex. 1–2 and all of Practice Set 7.2!",
    },
  },
];

export const MENSURATION_P72_PROBLEMS: FrustumProblem[] = [
  // ---------- PRACTICE SET 7.2 (Q1 - Q3, Pages 148-149) ----------
  {
    id: "ps72-q1",
    code: "7.2 • Q1",
    category: "ps72",
    marks: 3,
    r1: 14,
    r2: 7,
    h: 30,
    prompt: {
      mr: "30 सेमी उंची असलेल्या शंकूछेद आकाराच्या बादलीच्या वर्तुळाकार बाजूंच्या त्रिज्या 14 सेमी व 7 सेमी असल्यास बादलीमध्ये किती लीटर पाणी मावेल? (1 लीटर = 1000 घसेमी)",
      semi: "Bucket h = 30 cm, r₁ = 14 cm, r₂ = 7 cm असल्यास तिच्यात किती Litres पाणी मावेल?",
      en: "The radii of circular ends of a frustum bucket are 14 cm and 7 cm, height is 30 cm. How many litres of water can it hold?",
    },
    statementLatex: "r_1 = 14\\text{ cm},\\; r_2 = 7\\text{ cm},\\; h = 30\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "शंकूछेदाचे घनफळ = (1/3)πh(r₁² + r₂² + r₁r₂) सूत्र वापरा (π = 22/7):",
          semi: "Volume सूत्रात किमती ठेवा:",
          en: "Substitute into Frustum Volume formula (π = 22/7):",
        },
        latex:
          "V = \\frac{1}{3} \\times \\frac{22}{7} \\times 30 \\times (14^2 + 7^2 + 14 \\times 7)",
      },
      {
        hint: {
          mr: "वर्ग व गुणाकार जोडून सोपे रूप द्या (3 ने 30 ला 10 भाग जातो):",
          semi: "कंस सोडवून 220/7 ने गुणा:",
          en: "Simplify inside brackets (196 + 49 + 98 = 343) and cancel 7:",
        },
        latex:
          "V = \\frac{220}{7} \\times 343 = 220 \\times 49 = 10,780\\text{ cm}^3",
      },
      {
        hint: {
          mr: "1000 ने भागून लीटरमध्ये रूपांतर करा:",
          semi: "1000 ने divide करून Litres काढा:",
          en: "Divide by 1000 to convert cm³ into litres:",
        },
        latex: "\\text{Capacity} = \\frac{10780}{1000} = 10.780\\text{ Litres}",
      },
    ],
    answerLatex: "10.780\\text{ Litres}",
  },
  {
    id: "ps72-q2",
    code: "7.2 • Q2",
    category: "ps72",
    marks: 4,
    r1: 14,
    r2: 6,
    h: 6,
    prompt: {
      mr: "शंकूछेदाच्या वर्तुळाकार भागांच्या त्रिज्या 14 सेमी व 6 सेमी आहेत व उंची 6 सेमी असल्यास: (1) वक्रपृष्ठफळ, (2) एकूण पृष्ठफळ, (3) घनफळ काढा. (π = 3.14)",
      semi: "Frustum r₁ = 14 cm, r₂ = 6 cm, h = 6 cm साठी (1) CSA, (2) TSA व (3) Volume काढा. (π = 3.14)",
      en: "Radii of ends of a frustum are 14 cm and 6 cm, height is 6 cm. Find (1) CSA, (2) TSA, and (3) Volume. (π = 3.14)",
    },
    statementLatex: "r_1 = 14\\text{ cm},\\; r_2 = 6\\text{ cm},\\; h = 6\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "प्रथम तिरकस उंची l = √[h² + (r₁ − r₂)²] काढा:",
          semi: "पायथागोरसने slant height l काढा:",
          en: "First compute slant height l:",
        },
        latex: "l = \\sqrt{6^2 + (14 - 6)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}",
      },
      {
        hint: {
          mr: "(1) वक्रपृष्ठफळ CSA = πl(r₁ + r₂):",
          semi: "CSA काढा (π = 3.14):",
          en: "Calculate (1) Curved Surface Area:",
        },
        latex: "\\text{CSA} = 3.14 \\times 10 \\times (14 + 6) = 31.4 \\times 20 = 628\\text{ cm}^2",
      },
      {
        hint: {
          mr: "(2) एकूण पृष्ठफळ TSA = CSA + π(r₁² + r₂²):",
          semi: "दोन्ही वर्तुळांची क्षेत्रफळे जोडून TSA काढा:",
          en: "Calculate (2) Total Surface Area:",
        },
        latex:
          "\\text{TSA} = 628 + 3.14(196 + 36) = 628 + 728.48 = 1356.48\\text{ cm}^2",
      },
      {
        hint: {
          mr: "(3) घनफळ V = (1/3)πh(r₁² + r₂² + r₁r₂):",
          semi: "Volume काढा:",
          en: "Calculate (3) Volume:",
        },
        latex:
          "V = \\frac{1}{3} \\times 3.14 \\times 6 \\times (196 + 36 + 84) = 6.28 \\times 316 = 1984.48\\text{ cm}^3",
      },
    ],
    answerLatex:
      "\\text{CSA} = 628\\text{ cm}^2,\\; \\text{TSA} = 1356.48\\text{ cm}^2,\\; V = 1984.48\\text{ cm}^3",
  },
  {
    id: "ps72-q3",
    code: "7.2 • Q3 (Activity)",
    category: "ps72",
    marks: 3,
    r1: 21,
    r2: 14,
    h: 24,
    prompt: {
      mr: "कृती (पेज 148–149): शंकूछेदाच्या वर्तुळाकार पायांचे परीघ 132 सेमी व 88 सेमी आहेत व उंची 24 सेमी आहे, तर वक्रपृष्ठफळ काढण्याची कृती पूर्ण करा. (π = 22/7)",
      semi: "Activity (Page 148): Circumferences 132 cm व 88 cm आणि height 24 cm असताना CSA काढण्याची रिकामी चौकट कृती पूर्ण करा!",
      en: "Activity (Page 148): Circumferences of circular faces of a frustum are 132 cm & 88 cm, height = 24 cm. Find CSA.",
    },
    statementLatex: "C_1 = 132\\text{ cm},\\; C_2 = 88\\text{ cm},\\; h = 24\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "परीघ = 2πr वरून दोन्ही त्रिज्या r₁ आणि r₂ काढा:",
          semi: "दोन्ही circumferences वरून r₁ व r₂ काढा:",
          en: "Solve r₁ and r₂ from 2πr = circumference:",
        },
        latex:
          "r_1 = \\frac{132}{2 \\times \\frac{22}{7}} = 21\\text{ cm} \\quad,\\quad r_2 = \\frac{88}{2 \\times \\frac{22}{7}} = 14\\text{ cm}",
      },
      {
        hint: {
          mr: "तिरकस उंची l = √[h² + (r₁ − r₂)²] मधील चौकटी भरा:",
          semi: "l = √(24² + 7²) काढा:",
          en: "Compute slant height l:",
        },
        latex: "l = \\sqrt{24^2 + (21 - 14)^2} = \\sqrt{576 + 49} = \\sqrt{625} = 25\\text{ cm}",
      },
      {
        hint: {
          mr: "शंकूछेदाचे वक्रपृष्ठफळ = π(r₁ + r₂)l:",
          semi: "शेवटच्या चौकटी भरून CSA काढा:",
          en: "Compute Curved Surface Area:",
        },
        latex:
          "\\text{CSA} = \\frac{22}{7} \\times (21 + 14) \\times 25 = \\frac{22}{7} \\times 35 \\times 25 = 2750\\text{ cm}^2",
      },
    ],
    answerLatex: "\\text{CSA} = 2750\\text{ cm}^2",
  },

  // ---------- SOLVED EXAMPLES 1-2 (Pages 147-148) ----------
  {
    id: "m2-ex1",
    code: "Ex. 1 (Bucket)",
    category: "examples",
    marks: 3,
    r1: 15,
    r2: 12,
    h: 28,
    prompt: {
      mr: "सोडवलेले उदा. (१) पेज 147: एका शंकूछेद आकाराच्या बादलीची उंची 28 सेमी व त्रिज्या 15 सेमी व 12 सेमी आहेत, तर बादलीत किती लीटर पाणी मावेल? (π = 22/7)",
      semi: "Solved Ex. (1): Bucket h = 28 cm, r₁ = 15 cm, r₂ = 12 cm. किती Litres पाणी मावेल?",
      en: "Solved Ex. (1): Frustum-shaped bucket has height 28 cm and radii 15 cm, 12 cm. Find capacity in litres.",
    },
    statementLatex: "r_1 = 15\\text{ cm},\\; r_2 = 12\\text{ cm},\\; h = 28\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "घनफळ सूत्र (1/3)πh(r₁² + r₂² + r₁r₂) वापरा (7 ने 28 ला 4 भाग जातो):",
          semi: "Volume काढा:",
          en: "Substitute into Volume formula:",
        },
        latex:
          "V = \\frac{1}{3} \\times \\frac{22}{7} \\times 28 (225 + 144 + 180) = \\frac{88}{3} \\times 549 = 88 \\times 183 = 16,104\\text{ cm}^3",
      },
      {
        hint: {
          mr: "1000 ने भागून लीटर काढा:",
          semi: "Litres मध्ये बदला:",
          en: "Divide by 1000 to convert to litres:",
        },
        latex: "\\text{Capacity} = \\frac{16104}{1000} = 16.104\\text{ Litres}",
      },
    ],
    answerLatex: "16.104\\text{ Litres}",
  },
  {
    id: "m2-ex2",
    code: "Ex. 2 (Frustum)",
    category: "examples",
    marks: 4,
    r1: 14,
    r2: 8,
    h: 8,
    prompt: {
      mr: "सोडवलेले उदा. (२) पेज 147–148: शंकूछेदाच्या त्रिज्या 14 सेमी व 8 सेमी आणि उंची 8 सेमी आहे, तर (i) वक्रपृष्ठफळ, (ii) एकूण पृष्ठफळ व (iii) घनफळ काढा. (π = 3.14)",
      semi: "Solved Ex. (2): r₁ = 14, r₂ = 8, h = 8 cm असताना CSA, TSA आणि Volume काढा (π = 3.14).",
      en: "Solved Ex. (2): Radii of a frustum are 14 cm & 8 cm, height = 8 cm. Find CSA, TSA & Volume. (π = 3.14)",
    },
    statementLatex: "r_1 = 14\\text{ cm},\\; r_2 = 8\\text{ cm},\\; h = 8\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "तिरकस उंची l = √[8² + (14 − 8)²] = √(64 + 36) = 10 सेमी:",
          semi: "l = 10 cm काढा:",
          en: "Compute slant height l:",
        },
        latex: "l = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\text{ cm}",
      },
      {
        hint: {
          mr: "वक्रपृष्ठफळ CSA = π(r₁ + r₂)l व एकूण पृष्ठफळ TSA:",
          semi: "CSA = 690.8 व TSA = 1507.2:",
          en: "Compute CSA and TSA:",
        },
        latex:
          "\\text{CSA} = 3.14(22)(10) = 690.8\\text{ cm}^2 \\;,\\quad \\text{TSA} = 690.8 + 816.4 = 1507.2\\text{ cm}^2",
      },
      {
        hint: {
          mr: "घनफळ V = (1/3)πh(r₁² + r₂² + r₁r₂):",
          semi: "Volume काढा:",
          en: "Compute Volume:",
        },
        latex:
          "V = \\frac{1}{3} \\times 3.14 \\times 8(196 + 64 + 112) = 3114.88\\text{ cm}^3",
      },
    ],
    answerLatex: "\\text{CSA} = 690.8\\text{ cm}^2,\\; \\text{TSA} = 1507.2\\text{ cm}^2,\\; V = 3114.88\\text{ cm}^3",
  },
];

export const MENSURATION_M2_QUIZ: TrigQuizQuestion[] = [
  {
    id: "m72-q1",
    question: {
      mr: "जर शंकूछेदाची उंची 8 सेमी व दोन्ही त्रिज्या 14 सेमी आणि 8 सेमी असतील, तर तिरकस उंची (l) किती?",
      semi: "Frustum r₁ = 14 cm, r₂ = 8 cm, h = 8 cm → Slant height l = ?",
      en: "If a frustum has radii 14 cm & 8 cm and height 8 cm, find slant height l.",
    },
    options: [
      { label: "6 cm", correct: false },
      { label: "10 cm", correct: true },
      { label: "12 cm", correct: false },
      { label: "14 cm", correct: false },
    ],
    explanation: {
      mr: "l = √[8² + (14 − 8)²] = √(64 + 36) = √100 = 10 सेमी!",
      semi: "l = √(8² + 6²) = √100 = 10 cm!",
      en: "l = √[h² + (r₁ − r₂)²] = √(8² + 6²) = 10 cm.",
    },
    explanationLatex: "l = \\sqrt{8^2 + (14 - 8)^2} = 10\\text{ cm}",
  },
  {
    id: "m72-q2",
    question: {
      mr: "शंकूला त्याच्या तळाला समांतर कापल्यास कोणते दोन आकार मिळतात?",
      semi: "Cone ला त्याच्या base ला parallel cut केल्यास कोणते २ भाग मिळतात?",
      en: "When a cone is cut parallel to its base, we get which two figures?",
    },
    options: [
      { label: "Cylinder & Cone", correct: false },
      { label: "Small Cone & Frustum", correct: true },
      { label: "Two Cylinders", correct: false },
      { label: "Sphere & Frustum", correct: false },
    ],
    explanation: {
      mr: "वरचा लहान भाग शंकू (Cone) असतो व खालचा भाग शंकूछेद (Frustum) असतो!",
      semi: "वरचा छोटा भाग Cone व खालचा मोठा भाग Frustum (शंकूछेद) तयार होतो.",
      en: "The upper part is a smaller Cone and the lower part is a Frustum.",
    },
    explanationLatex: "\\text{Cut Cone} = \\text{Small Cone} + \\text{Frustum}",
  },
  {
    id: "m72-q3",
    question: {
      mr: "शंकूछेदाचे वक्रपृष्ठफळ (Curved Surface Area) काढण्याचे अचूक सूत्र कोणते?",
      semi: "Which is the correct formula for Curved Surface Area of a frustum?",
      en: "Curved Surface Area of a frustum of slant height l and radii r₁, r₂:",
    },
    options: [
      { label: "πl(r₁ − r₂)", latex: "\\pi l(r_1 - r_2)", correct: false },
      { label: "πl(r₁ + r₂)", latex: "\\pi l(r_1 + r_2)", correct: true },
      { label: "2πl(r₁ + r₂)", latex: "2\\pi l(r_1 + r_2)", correct: false },
      { label: "π(r₁² + r₂²)", latex: "\\pi(r_1^2 + r_2^2)", correct: false },
    ],
    explanation: {
      mr: "शंकूछेदाचे वक्रपृष्ठफळ = πl(r₁ + r₂) असते.",
      semi: "शंकूचे πrl, तसंच Frustum साठी πl(r₁ + r₂).",
      en: "Curved surface area of a frustum is πl(r₁ + r₂).",
    },
    explanationLatex: "\\text{CSA} = \\pi l(r_1 + r_2)",
  },
  {
    id: "m72-q4",
    question: {
      mr: "जर एका शंकूछेद आकाराच्या बादलीचे घनफळ 16,104 घसेमी असेल, तर त्यात किती लीटर पाणी मावेल?",
      semi: "Bucket Volume = 16,104 cm³ असेल तर तिच्यात किती Litres पाणी मावेल?",
      en: "If a frustum bucket has volume 16,104 cm³, how many litres of water can it hold?",
    },
    options: [
      { label: "1.6104 L", correct: false },
      { label: "16.104 L", correct: true },
      { label: "161.04 L", correct: false },
      { label: "1610.4 L", correct: false },
    ],
    explanation: {
      mr: "1 लीटर = 1000 घसेमी! म्हणून 16104 ÷ 1000 = 16.104 लीटर.",
      semi: "1000 cm³ = 1 Litre → 16104 ÷ 1000 = 16.104 Litres.",
      en: "Since 1 litre = 1000 cm³, 16104 ÷ 1000 = 16.104 litres.",
    },
    explanationLatex: "\\frac{16104}{1000} = 16.104\\text{ L}",
  },
  {
    id: "m72-q5",
    question: {
      mr: "सरावसंच 7.2 (3): वर्तुळाकार पायांचे परीघ 132 सेमी व 88 सेमी असल्यास त्रिज्या r₁ व r₂ किती असतील?",
      semi: "Practice 7.2 (3): Circumferences 132 cm व 88 cm असल्यास radii r₁, r₂ = ?",
      en: "Practice 7.2 (3): If circular ends have circumferences 132 cm and 88 cm, find r₁ & r₂.",
    },
    options: [
      { label: "42 cm & 28 cm", correct: false },
      { label: "21 cm & 14 cm", correct: true },
      { label: "14 cm & 7 cm", correct: false },
      { label: "22 cm & 11 cm", correct: false },
    ],
    explanation: {
      mr: "2πr₁ = 132 ⇒ r₁ = 21 सेमी आणि 2πr₂ = 88 ⇒ r₂ = 14 सेमी!",
      semi: "2πr₁ = 132 वरून r₁ = 21 cm व 2πr₂ = 88 वरून r₂ = 14 cm.",
      en: "r₁ = 132 / (2π) = 21 cm and r₂ = 88 / (2π) = 14 cm.",
    },
    explanationLatex: "r_1 = 21\\text{ cm} \\;,\\quad r_2 = 14\\text{ cm}",
  },
  {
    id: "m72-q6",
    question: {
      mr: "संकीर्ण 7 (2): 21 सेमी उंची व 20 सेमी, 15 सेमी त्रिज्या असलेल्या टबाची धारकता काढण्यासाठी कोणते सूत्र वापराल?",
      semi: "Problem Set 7 (2): Washing tub (frustum) ची capacity काढण्यासाठी कोणता formula लावाल?",
      en: "Problem Set 7 (2): Which formula gives the volume of a frustum washing tub?",
    },
    options: [
      { label: "πh(r₁² + r₂²)", latex: "\\pi h(r_1^2 + r_2^2)", correct: false },
      { label: "(1/3)πh(r₁² + r₂² + r₁r₂)", latex: "\\frac{1}{3}\\pi h(r_1^2 + r_2^2 + r_1r_2)", correct: true },
      { label: "(1/3)πh(r₁² − r₂²)", latex: "\\frac{1}{3}\\pi h(r_1^2 - r_2^2)", correct: false },
      { label: "πl(r₁ + r₂)", latex: "\\pi l(r_1 + r_2)", correct: false },
    ],
    explanation: {
      mr: "शंकूछेदाच्या घनफळाचे सूत्र V = (1/3)πh(r₁² + r₂² + r₁r₂) असते.",
      semi: "Frustum Volume formula = (1/3)πh(r₁² + r₂² + r₁r₂).",
      en: "Volume of a frustum = (1/3)πh(r₁² + r₂² + r₁r₂).",
    },
    explanationLatex: "V = \\frac{1}{3}\\pi h(r_1^2 + r_2^2 + r_1r_2)",
  },
];
