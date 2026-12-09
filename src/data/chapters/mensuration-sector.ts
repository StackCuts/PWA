import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export interface SectorProblem {
  id: string;
  code: string;
  category: "ps73" | "examples";
  marks: 2 | 3 | 4;
  presetTheta: number;
  presetRadius: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const MENSURATION_M3_CONCEPTS: (ConceptStep & {
  presetTheta?: number;
})[] = [
  {
    id: "sector-types",
    presetTheta: 90,
    title: {
      mr: "पायरी १: वर्तुळकंस व वर्तुळपाकळी (Minor vs Major Sector)",
      semi: "Step 1: Arcs & Sectors of a Circle (लघु व विशाल पाकळी)",
      en: "Step 1: Arcs, Minor Sector & Major Sector (Pages 149–150)",
    },
    body: {
      mr: "वर्तुळाच्या दोन त्रिज्या आणि त्यांना जोडणारा वर्तुळकंस यांनी बंदिस्त केलेला पिझ्झाच्या तुकड्यासारखा भाग म्हणजे 'वर्तुळपाकळी' (Sector)! लघुकंसामुळे लघुवर्तुळपाकळी (Minor) आणि विशालकंसामुळे विशालवर्तुळपाकळी (Major) तयार होते.",
      semi: "दोन radii आणि त्यांच्यामधील arc यांनी बंद केलेला (Pizza slice सारखा) भाग म्हणजे Sector! केंद्रीय कोन θ < 180° असल्यास Minor Sector आणि उरलेला मोठा भाग Major Sector असतो.",
      en: "A sector is a pizza-slice region bounded by two radii and their arc. Smaller angle θ forms the Minor Sector; the rest of the circle is the Major Sector (360° − θ).",
    },
    formulas: [
      {
        latex:
          "m(\\text{Major Arc}) = 360^\\circ - m(\\text{Minor Arc})",
      },
      {
        latex:
          "A(\\text{Major Sector}) = A(\\text{Circle}) - A(\\text{Minor Sector})",
      },
    ],
    note: {
      mr: "जरा आठवूया (आकृती 7.24): लघुकंस AXB = 100° असल्यास विशालकंस AYB = 360° − 100° = 260°!",
      semi: "Let's Recall (Fig. 7.24): Minor arc AXB = 100° → Major arc AYB = 260°!",
      en: "Recall Fig. 7.24: If minor arc AXB = 100°, then major arc AYB = 360° − 100° = 260°.",
    },
  },
  {
    id: "sector-area-arc",
    presetTheta: 60,
    title: {
      mr: "पायरी २: वर्तुळपाकळीचे क्षेत्रफळ (Area) व वर्तुळकंसाची लांबी (Arc l)",
      semi: "Step 2: Sector Area (θ/360 × πr²) & Arc Length (θ/360 × 2πr)",
      en: "Step 2: Sector Area & Length of an Arc (Pages 150–151)",
    },
    body: {
      mr: "पूर्ण वर्तुळाचा केंद्रीय कोन 360° असतो. म्हणून θ कोनाचा भाग म्हणजे संपूर्ण वर्तुळाचा θ/360 वा हिस्सा! क्षेत्रफळात θ/360 ला πr² ने गुणा, आणि कंसाच्या लांबीसाठी θ/360 ला परिघ (2πr) ने गुणा.",
      semi: "पूर्ण circle म्हणजे 360°, त्यामुळे θ अंश कोन म्हणजे (θ/360) भाग! Area साठी πr² ने आणि Arc length साठी circumference 2πr ने गुणा.",
      en: "Since a full circle measures 360°, a sector of angle θ is simply the fraction θ/360 of the circle's area (πr²) and arc length is θ/360 of its circumference (2πr)!",
    },
    formulas: [
      {
        latex: "\\text{Area of Sector } (A) = \\frac{\\theta}{360} \\times \\pi r^2",
      },
      {
        latex: "\\text{Length of Arc } (l) = \\frac{\\theta}{360} \\times 2\\pi r",
      },
    ],
  },
  {
    id: "perimeter-and-shortcut",
    presetTheta: 120,
    title: {
      mr: "पायरी ३: जादूचे शॉर्टकट सूत्र (A = lr/2) व वर्तुळपाकळीची परिमिती",
      semi: "Step 3: Magic Shortcut A = (l × r)/2 & Sector Perimeter",
      en: "Step 3: Direct Relation A = lr / 2 & Sector Perimeter",
    },
    body: {
      mr: "जेव्हा प्रश्नात कोन θ दिलेला नसतो, फक्त कंसाची लांबी l आणि त्रिज्या r दिली असते, तेव्हा θ शोधायची गरजच नाही — थेट A = (l × r)/2 वापरा! तसेच वर्तुळपाकळीची परिमिती म्हणजे दोन्ही त्रिज्या + कंस = l + 2r.",
      semi: "जर angle θ दिला नसेल आणि फक्त arc length l व radius r दिल्यास थेट A = lr/2 लावा! आणि Sector ची Perimeter नेहमी (l + 2r) असते (2r विसरू नका!).",
      en: "When θ isn't given, skip finding it using A = (l × r) / 2! And remember Perimeter of Sector = Arc length + TWO radii = l + 2r.",
    },
    formulas: [
      {
        latex:
          "A = \\frac{l \\times r}{2} \\quad,\\quad \\frac{A}{\\pi r^2} = \\frac{l}{2\\pi r} = \\frac{\\theta}{360}",
      },
      {
        latex: "\\text{Perimeter of Sector} = l + 2r",
      },
    ],
  },
  {
    id: "shaded-region-patterns",
    presetTheta: 90,
    title: {
      mr: "पायरी ४: छायांकित भागाचे क्षेत्रफळ (चौरस, समभुज त्रिकोण व स्पर्शिका)",
      semi: "Step 4: Board Shaded-Region Tricks (Ex. 2, Ex. 3 & Q12–Q13)",
      en: "Step 4: Shaded Regions Inside Squares & Triangles",
    },
    body: {
      mr: "बोर्ड परीक्षेत चौरसातून 90° पाकळी वजा करणे (उदा. 3), स्पर्शिकेच्या 30°-60°-90° त्रिकोणातून 60° पाकळी वजा करणे (उदा. 2), किंवा समभुज त्रिकोणाच्या (60°) तिन्ही शिरोबिंदूंच्या तीन पाकळ्या एकत्र करून अर्धवर्तुळ (180°) बनवणे (Q13) हे सुपरहिट प्रश्न आहेत!",
      semi: "Board 3–4 Mark Favorites: Square − 90° Sector (Ex. 3), 30°-60°-90° Tangent Triangle − 60° Sector (Ex. 2), व Equilateral Δ मधल्या तीन 60° sectors मिळून (180° = Semicircle) बनतायेत (Q13)!",
      en: "Key 3–4 mark exam patterns: Square minus 90° quadrant (Ex. 3), 30°-60°-90° tangent triangle minus 60° sector (Ex. 2), and 3 × 60° corners in an equilateral triangle (Q13)!",
    },
    formulas: [
      {
        latex:
          "A(\\text{Equilateral } \\triangle) = \\frac{\\sqrt{3}}{4}(\\text{side})^2 \\;,\\quad 3 \\times 60^\\circ = 180^\\circ",
      },
    ],
    note: {
      mr: "आता 'सरावसंच 7.3 व उदा.' टॅबमध्ये सर्व 13 प्रश्न व 3 उदाहरणे स्टेप-बाय-स्टेप सोडवा!",
      semi: "आता शेजारच्या Tab मध्ये Ex. 1–3 आणि सरावसंच 7.3 चे सर्व 13 प्रश्न पहा!",
      en: "Open 'Set 7.3 & Ex.' to step through Solved Ex. 1–3 and all 13 questions of Practice Set 7.3!",
    },
  },
];

export const MENSURATION_P73_PROBLEMS: SectorProblem[] = [
  // ---------- PRACTICE SET 7.3 (Q1 - Q13, Pages 154-155) ----------
  {
    id: "ps73-q1",
    code: "7.3 • Q1",
    category: "ps73",
    marks: 2,
    presetTheta: 54,
    presetRadius: 10,
    prompt: {
      mr: "वर्तुळाची त्रिज्या 10 सेमी व वर्तुळकंसाचे माप 54° असल्यास वर्तुळपाकळीचे क्षेत्रफळ काढा. (π = 3.14)",
      semi: "Radius = 10 cm व arc measure θ = 54° असल्यास Area of sector काढा. (π = 3.14)",
      en: "Radius of a circle is 10 cm and arc measure is 54°. Find area of the sector. (π = 3.14)",
    },
    statementLatex: "r = 10\\text{ cm},\\; \\theta = 54^\\circ,\\; \\pi = 3.14",
    steps: [
      {
        hint: {
          mr: "वर्तुळपाकळीचे क्षेत्रफळ A = (θ / 360) × πr²:",
          semi: "Formula मध्ये किमती ठेवा (54/360 = 3/20):",
          en: "Apply Sector Area = (θ / 360) × πr²:",
        },
        latex:
          "A = \\frac{54}{360} \\times 3.14 \\times 10^2 = \\frac{3}{20} \\times 314 = 3 \\times 15.7 = 47.1\\text{ cm}^2",
      },
    ],
    answerLatex: "A = 47.1\\text{ cm}^2",
  },
  {
    id: "ps73-q2",
    code: "7.3 • Q2",
    category: "ps73",
    marks: 2,
    presetTheta: 80,
    presetRadius: 18,
    prompt: {
      mr: "एका वर्तुळकंसाचे माप 80° आणि त्रिज्या 18 सेमी आहे, तर त्या वर्तुळकंसाची लांबी शोधा. (π = 3.14)",
      semi: "θ = 80°, r = 18 cm असताना Length of arc l काढा. (π = 3.14)",
      en: "Measure of an arc is 80° and radius is 18 cm. Find the length of the arc. (π = 3.14)",
    },
    statementLatex: "\\theta = 80^\\circ,\\; r = 18\\text{ cm},\\; \\pi = 3.14",
    steps: [
      {
        hint: {
          mr: "कंसाची लांबी l = (θ / 360) × 2πr:",
          semi: "Arc length सूत्रात किमती ठेवा:",
          en: "Apply l = (θ / 360) × 2πr:",
        },
        latex:
          "l = \\frac{80}{360} \\times 2 \\times 3.14 \\times 18 = \\frac{2}{9} \\times 36 \\times 3.14 = 8 \\times 3.14 = 25.12\\text{ cm}",
      },
    ],
    answerLatex: "l = 25.12\\text{ cm}",
  },
  {
    id: "ps73-q3",
    code: "7.3 • Q3",
    category: "ps73",
    marks: 2,
    presetTheta: 36,
    presetRadius: 7,
    prompt: {
      mr: "वर्तुळपाकळीची त्रिज्या 3.5 सेमी व कंसाची लांबी 2.2 सेमी असल्यास वर्तुळपाकळीचे क्षेत्रफळ काढा.",
      semi: "Radius = 3.5 cm व Arc length l = 2.2 cm असल्यास Area काढा.",
      en: "Radius of a sector is 3.5 cm and arc length is 2.2 cm. Find area of the sector.",
    },
    statementLatex: "r = 3.5\\text{ cm},\\; l = 2.2\\text{ cm} \\implies A = ?",
    steps: [
      {
        hint: {
          mr: "थेट संबंध सूत्र A = (l × r) / 2 वापरा:",
          semi: "Shortcut formula A = lr / 2 लावा:",
          en: "Use direct formula A = (l × r) / 2:",
        },
        latex: "A = \\frac{2.2 \\times 3.5}{2} = 1.1 \\times 3.5 = 3.85\\text{ cm}^2",
      },
    ],
    answerLatex: "A = 3.85\\text{ cm}^2",
  },
  {
    id: "ps73-q4",
    code: "7.3 • Q4",
    category: "ps73",
    marks: 2,
    presetTheta: 115,
    presetRadius: 10,
    prompt: {
      mr: "वर्तुळाची त्रिज्या 10 सेमी असून एका वर्तुळपाकळीचे क्षेत्रफळ 100 चौसेमी आहे, तर संगत विशाल वर्तुळपाकळीचे क्षेत्रफळ काढा. (π = 3.14)",
      semi: "Radius = 10 cm, Minor sector = 100 cm² → Major sector area = ? (π = 3.14)",
      en: "Radius is 10 cm and area of a sector is 100 cm². Find area of its corresponding major sector. (π = 3.14)",
    },
    statementLatex: "r = 10\\text{ cm},\\; A(\\text{Minor}) = 100\\text{ cm}^2",
    steps: [
      {
        hint: {
          mr: "प्रथम संपूर्ण वर्तुळाचे क्षेत्रफळ = πr² काढा:",
          semi: "Area of circle काढा:",
          en: "First find total area of circle = πr²:",
        },
        latex: "A(\\text{Circle}) = 3.14 \\times 10^2 = 314\\text{ cm}^2",
      },
      {
        hint: {
          mr: "विशाल पाकळी = वर्तुळ क्षेत्रफळ − लघु पाकळी:",
          semi: "314 मधून 100 वजा करा:",
          en: "Subtract minor sector from circle:",
        },
        latex: "A(\\text{Major Sector}) = 314 - 100 = 214\\text{ cm}^2",
      },
    ],
    answerLatex: "A(\\text{Major}) = 214\\text{ cm}^2",
  },
  {
    id: "ps73-q5",
    code: "7.3 • Q5",
    category: "ps73",
    marks: 2,
    presetTheta: 30,
    presetRadius: 15,
    prompt: {
      mr: "15 सेमी त्रिज्या असलेल्या वर्तुळपाकळीचे क्षेत्रफळ 30 चौसेमी असेल, तर संबंधित वर्तुळकंसाची लांबी काढा.",
      semi: "r = 15 cm व Sector Area = 30 cm² असल्यास Arc length l काढा.",
      en: "Area of a sector of radius 15 cm is 30 cm². Find the length of the arc of the sector.",
    },
    statementLatex: "r = 15\\text{ cm},\\; A = 30\\text{ cm}^2 \\implies l = ?",
    steps: [
      {
        hint: {
          mr: "A = lr / 2 सूत्रात A = 30 आणि r = 15 ठेवा:",
          semi: "30 = (l × 15) / 2 सोडवा:",
          en: "Substitute into A = (l × r) / 2:",
        },
        latex: "30 = \\frac{l \\times 15}{2} \\implies l = \\frac{60}{15} = 4\\text{ cm}",
      },
    ],
    answerLatex: "l = 4\\text{ cm}",
  },
  {
    id: "ps73-q6",
    code: "7.3 • Q6",
    category: "ps73",
    marks: 3,
    presetTheta: 60,
    presetRadius: 7,
    prompt: {
      mr: "आकृती 7.31 मध्ये त्रिज्या 7 सेमी व m(कंस MBN) = 60°, तर (1) वर्तुळ क्षेत्रफळ, (2) A(O−MBN), (3) A(O−MCN) काढा.",
      semi: "Fig. 7.31: r = 7 cm, θ = 60° → Circle, Minor Sector व Major Sector क्षेत्रफळ काढा (π = 22/7).",
      en: "In Fig. 7.31, radius = 7 cm and m(arc MBN) = 60°. Find (1) Circle area, (2) A(O−MBN), (3) A(O−MCN).",
    },
    statementLatex: "r = 7\\text{ cm},\\; \\theta = 60^\\circ,\\; \\pi = \\frac{22}{7}",
    steps: [
      {
        hint: {
          mr: "(1) वर्तुळाचे क्षेत्रफळ = πr²:",
          semi: "(1) Area of Circle:",
          en: "(1) Area of Circle = πr²:",
        },
        latex: "A(\\text{Circle}) = \\frac{22}{7} \\times 7^2 = 154\\text{ cm}^2",
      },
      {
        hint: {
          mr: "(2) लघुपाकळी A(O−MBN) = (60/360) × 154:",
          semi: "(2) Minor sector = 154 / 6:",
          en: "(2) Minor sector A(O−MBN):",
        },
        latex: "A(O\\text{-}MBN) = \\frac{1}{6} \\times 154 = \\frac{77}{3} = 25.67\\text{ cm}^2",
      },
      {
        hint: {
          mr: "(3) विशालपाकळी A(O−MCN) = 154 − 25.67:",
          semi: "(3) Major sector:",
          en: "(3) Major sector A(O−MCN):",
        },
        latex: "A(O\\text{-}MCN) = 154 - 25.67 = 128.33\\text{ cm}^2",
      },
    ],
    answerLatex: "154\\text{ cm}^2,\\; 25.67\\;(\\approx 25.7)\\text{ cm}^2,\\; 128.33\\;(\\approx 128.3)\\text{ cm}^2",
  },
  {
    id: "ps73-q7",
    code: "7.3 • Q7",
    category: "ps73",
    marks: 3,
    presetTheta: 100,
    presetRadius: 6,
    prompt: {
      mr: "3.4 सेमी त्रिज्या असलेल्या वर्तुळपाकळीची परिमिती 12.8 सेमी आहे, तर तिचे क्षेत्रफळ काढा.",
      semi: "Radius = 3.4 cm व Perimeter = 12.8 cm असलेल्या Sector चे Area काढा.",
      en: "Radius of circle is 3.4 cm and perimeter of sector P-ABC is 12.8 cm. Find A(P-ABC).",
    },
    statementLatex: "r = 3.4\\text{ cm},\\; \\text{Perimeter} = 12.8\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "परिमिती = कंसाची लांबी l + 2r वरून l काढा:",
          semi: "12.8 = l + 2(3.4) वरून l काढा:",
          en: "Perimeter = l + 2r gives arc length l:",
        },
        latex: "l = 12.8 - 2(3.4) = 12.8 - 6.8 = 6\\text{ cm}",
      },
      {
        hint: {
          mr: "आता A = (l × r) / 2 लावा:",
          semi: "Area = (6 × 3.4) / 2:",
          en: "Compute Sector Area = (l × r) / 2:",
        },
        latex: "A = \\frac{6 \\times 3.4}{2} = 3 \\times 3.4 = 10.2\\text{ cm}^2",
      },
    ],
    answerLatex: "A(P\\text{-}ABC) = 10.2\\text{ cm}^2",
  },
  {
    id: "ps73-q8",
    code: "7.3 • Q8",
    category: "ps73",
    marks: 3,
    presetTheta: 60,
    presetRadius: 21,
    prompt: {
      mr: "आकृती 7.33 मध्ये ∠ROQ = ∠MON = 60°, OR = 7 सेमी व OM = 21 सेमी असल्यास कंस RXQ व कंस MYN ची लांबी काढा. (π = 22/7)",
      semi: "θ = 60°, OR = 7 cm व OM = 21 cm साठी दोन्ही arcs ची लांबी काढा. (π = 22/7)",
      en: "In Fig. 7.33, ∠ROQ = ∠MON = 60°, OR = 7 cm, OM = 21 cm. Find lengths of arc RXQ & arc MYN.",
    },
    statementLatex: "\\theta = 60^\\circ,\\; r_1 = 7\\text{ cm},\\; r_2 = 21\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "कंस RXQ (r = 7 सेमी) ची लांबी:",
          semi: "Arc RXQ साठी l = (60/360) × 2π(7):",
          en: "Length of inner arc RXQ (r = 7):",
        },
        latex:
          "l(\\text{arc } RXQ) = \\frac{60}{360} \\times 2 \\times \\frac{22}{7} \\times 7 = \\frac{44}{6} = 7.33\\text{ cm}",
      },
      {
        hint: {
          mr: "कंस MYN (r = 21 सेमी) ची लांबी:",
          semi: "Arc MYN साठी l = (60/360) × 2π(21):",
          en: "Length of outer arc MYN (r = 21):",
        },
        latex:
          "l(\\text{arc } MYN) = \\frac{1}{6} \\times 2 \\times \\frac{22}{7} \\times 21 = 22\\text{ cm}",
      },
    ],
    answerLatex: "l(RXQ) = 7.33\\;(\\approx 7.3)\\text{ cm},\\; l(MYN) = 22\\text{ cm}",
  },
  {
    id: "ps73-q9",
    code: "7.3 • Q9",
    category: "ps73",
    marks: 3,
    presetTheta: 90,
    presetRadius: 14,
    prompt: {
      mr: "A(P−ABC) = 154 चौसेमी आणि त्रिज्या 14 सेमी असेल तर (1) ∠APC चे माप व (2) कंस ABC ची लांबी काढा.",
      semi: "A(P−ABC) = 154 cm² व r = 14 cm असल्यास (1) ∠APC आणि (2) l(arc ABC) काढा.",
      en: "If A(P−ABC) = 154 cm² and radius = 14 cm, find (1) ∠APC and (2) length of arc ABC.",
    },
    statementLatex: "A = 154\\text{ cm}^2,\\; r = 14\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "क्षेत्रफळाच्या सूत्रावरून कोन θ काढा:",
          semi: "154 = (θ/360) × (22/7) × 14² सोडवा:",
          en: "Solve central angle θ from sector area:",
        },
        latex:
          "154 = \\frac{\\theta}{360} \\times \\frac{22}{7} \\times 196 \\implies 154 = \\frac{\\theta}{360} \\times 616 \\implies \\theta = 90^\\circ",
      },
      {
        hint: {
          mr: "आता A = (l × r) / 2 (किंवा 90/360 × 2πr) वरून कंसाची लांबी काढा:",
          semi: "l(arc ABC) काढा:",
          en: "Find length of arc ABC:",
        },
        latex: "l = \\frac{90}{360} \\times 2 \\times \\frac{22}{7} \\times 14 = 22\\text{ cm}",
      },
    ],
    answerLatex: "\\angle APC = 90^\\circ,\\; l(\\text{arc } ABC) = 22\\text{ cm}",
  },
  {
    id: "ps73-q10",
    code: "7.3 • Q10",
    category: "ps73",
    marks: 3,
    presetTheta: 210,
    presetRadius: 7,
    prompt: {
      mr: "त्रिज्या 7 सेमी असताना कंसाचे माप (1) 30°, (2) 210° व (3) 3 काटकोन (270°) असल्यास क्षेत्रफळे काढा.",
      semi: "r = 7 cm साठी (1) 30°, (2) 210° व (3) 270° (3 right angles) ची Sector Areas काढा.",
      en: "Radius = 7 cm. Find sector area when central angle is (1) 30°, (2) 210°, (3) three right angles (270°).",
    },
    statementLatex: "r = 7\\text{ cm} \\implies \\pi r^2 = 154\\text{ cm}^2",
    steps: [
      {
        hint: {
          mr: "(1) θ = 30° व (2) θ = 210°:",
          semi: "θ/360 × 154 लावा:",
          en: "Compute (1) 30° and (2) 210°:",
        },
        latex:
          "A_1 = \\frac{30}{360} \\times 154 = 12.83\\text{ cm}^2 \\;,\\quad A_2 = \\frac{210}{360} \\times 154 = 89.83\\text{ cm}^2",
      },
      {
        hint: {
          mr: "(3) 3 काटकोन = 3 × 90° = 270°:",
          semi: "270/360 = 3/4 भाग:",
          en: "For 3 right angles (270°):",
        },
        latex: "A_3 = \\frac{270}{360} \\times 154 = \\frac{3}{4} \\times 154 = 115.5\\text{ cm}^2",
      },
    ],
    answerLatex: "12.83\\text{ cm}^2,\\; 89.83\\text{ cm}^2,\\; 115.5\\text{ cm}^2",
  },
  {
    id: "ps73-q11",
    code: "7.3 • Q11",
    category: "ps73",
    marks: 3,
    presetTheta: 36,
    presetRadius: 7,
    prompt: {
      mr: "लघुवर्तुळपाकळीचे क्षेत्रफळ 3.85 चौसेमी व केंद्रीय कोन 36° असल्यास वर्तुळाची त्रिज्या काढा.",
      semi: "Minor sector area = 3.85 cm² व θ = 36° असल्यास Radius r काढा.",
      en: "Area of minor sector is 3.85 cm² and central angle is 36°. Find the radius of the circle.",
    },
    statementLatex: "A = 3.85\\text{ cm}^2,\\; \\theta = 36^\\circ \\implies r = ?",
    steps: [
      {
        hint: {
          mr: "3.85 = (36/360) × (22/7) × r² मांडून r² काढा:",
          semi: "r² काढून वर्गमूळ घ्या:",
          en: "Substitute into Sector Area formula and solve for r²:",
        },
        latex:
          "3.85 = \\frac{1}{10} \\times \\frac{22}{7} \\times r^2 \\implies r^2 = \\frac{38.5 \\times 7}{22} = 12.25 \\implies r = 3.5\\text{ cm}",
      },
    ],
    answerLatex: "r = 3.5\\text{ cm}",
  },
  {
    id: "ps73-q12",
    code: "7.3 • Q12",
    category: "ps73",
    marks: 4,
    presetTheta: 90,
    presetRadius: 14,
    prompt: {
      mr: "आकृती 7.35 मध्ये □PQRS आयत आहे (PQ = 14, QR = 21 सेमी). त्यातील x, y आणि z या प्रत्येक भागाचे क्षेत्रफळ काढा.",
      semi: "Fig. 7.35 Rectangle PQRS (14 × 21 cm) मधले x, y व z भागांचे क्षेत्रफळ काढा!",
      en: "In Fig. 7.35, rectangle PQRS has PQ = 14 cm, QR = 21 cm. Find areas of regions x, y, and z.",
    },
    statementLatex: "\\text{Rect } 14 \\times 21,\\; r_x = 14\\text{ cm},\\; r_y = 21 - 14 = 7\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "x ही 90° कोन व r = 14 सेमी ची वर्तुळपाकळी आहे:",
          semi: "Area of quadrant x (r = 14 cm):",
          en: "Region x is a 90° quadrant of radius 14 cm:",
        },
        latex: "A(x) = \\frac{90}{360} \\times \\frac{22}{7} \\times 14^2 = 154\\text{ cm}^2",
      },
      {
        hint: {
          mr: "उरलेली बाजू AR = 21 − 14 = 7 सेमी (पाकळी y ची त्रिज्या):",
          semi: "Quadrant y (r = 7 cm):",
          en: "Region y has radius 21 − 14 = 7 cm:",
        },
        latex: "A(y) = \\frac{90}{360} \\times \\frac{22}{7} \\times 7^2 = 38.5\\text{ cm}^2",
      },
      {
        hint: {
          mr: "आयताच्या क्षेत्रफळातून (14 × 21 = 294) x व y वजा करून z काढा:",
          semi: "A(z) = Rectangle − (x + y):",
          en: "Subtract (x + y) from rectangle area (294):",
        },
        latex: "A(z) = 294 - (154 + 38.5) = 101.5\\text{ cm}^2",
      },
    ],
    answerLatex: "x = 154\\text{ cm}^2,\\; y = 38.5\\text{ cm}^2,\\; z = 101.5\\text{ cm}^2",
  },
  {
    id: "ps73-q13",
    code: "7.3 • Q13",
    category: "ps73",
    marks: 4,
    presetTheta: 60,
    presetRadius: 7,
    prompt: {
      mr: "समभुज △LMN ची बाजू 14 सेमी असून तिन्ही शिरोबिंदूंवर 7 सेमी त्रिज्येच्या तीन वर्तुळपाकळ्या काढल्या आहेत. (1) A(△LMN), (2) एका पाकळीचे, (3) तीन पाकळ्यांचे व (4) रेखांकित भागाचे क्षेत्रफळ काढा.",
      semi: "Equilateral △LMN (side = 14 cm, 3 sectors r = 7 cm): त्रिकोण, 3 sectors व मधल्या shaded region चे क्षेत्रफळ काढा!",
      en: "Equilateral △LMN has side 14 cm with three 7 cm sectors at its vertices. Find △ area, 1 sector, 3 sectors & shaded area.",
    },
    statementLatex: "\\text{Side } = 14\\text{ cm},\\; r = 7\\text{ cm},\\; \\theta = 60^\\circ",
    steps: [
      {
        hint: {
          mr: "(1) समभुज △LMN चे क्षेत्रफळ = (√3 / 4) × बाजू² (√3 ≈ 1.73):",
          semi: "(1) Area of equilateral △LMN:",
          en: "(1) Area of equilateral △LMN:",
        },
        latex:
          "A(\\triangle LMN) = \\frac{\\sqrt{3}}{4} \\times 14^2 = 49\\sqrt{3} \\approx 84.77\\text{ cm}^2",
      },
      {
        hint: {
          mr: "(2) एक पाकळी (60°) व (3) तीनही पाकळ्यांची बेरीज:",
          semi: "(2) १ sector = 25.67, (3) ३ sectors = 77 cm²:",
          en: "(2) 1 sector (60°) & (3) 3 sectors (180° total):",
        },
        latex:
          "A_{\\text{1 sector}} = \\frac{60}{360} \\times \\frac{22}{7} \\times 49 = 25.67\\text{ cm}^2 \\;,\\quad A_{\\text{3 sectors}} = 77\\text{ cm}^2",
      },
      {
        hint: {
          mr: "(4) मधला रेखांकित भाग = A(△LMN) − तीन पाकळ्या:",
          semi: "(4) Shaded area = 84.77 − 77:",
          en: "(4) Shaded area = △ − 3 sectors:",
        },
        latex: "\\text{Shaded Area} = 84.77 - 77 = 7.77\\text{ cm}^2",
      },
    ],
    answerLatex: "(1)\\;84.87\\;(\\text{or }84.77),\\; (2)\\;25.67,\\; (3)\\;77.01\\;(\\text{or }77),\\; (4)\\;7.86\\text{ cm}^2\\;(\\text{Key p. 168; }7.77\\text{ if }\\sqrt{3}=1.73)",
  },

  // ---------- SOLVED EXAMPLES 1-3 (Pages 152-154) ----------
  {
    id: "m3-ex1",
    code: "Ex. 1 (150°)",
    category: "examples",
    marks: 3,
    presetTheta: 150,
    presetRadius: 21,
    prompt: {
      mr: "सोडवलेले उदा. (१) पेज 152: 21 सेमी त्रिज्या व 150° केंद्रीय कोन असलेल्या वर्तुळपाकळीचे क्षेत्रफळ व कंसाची लांबी काढा. (π = 22/7)",
      semi: "Solved Ex. (1): r = 21 cm, θ = 150° → Sector Area व Arc Length काढा.",
      en: "Solved Ex. (1): Central angle 150° and radius 21 cm. Find arc length and sector area.",
    },
    statementLatex: "r = 21\\text{ cm},\\; \\theta = 150^\\circ,\\; \\pi = \\frac{22}{7}",
    steps: [
      {
        hint: {
          mr: "क्षेत्रफळ A = (150/360) × (22/7) × 21 × 21:",
          semi: "Sector Area काढा:",
          en: "Calculate Sector Area:",
        },
        latex: "A = \\frac{150}{360} \\times \\frac{22}{7} \\times 21 \\times 21 = 577.5\\text{ cm}^2",
      },
      {
        hint: {
          mr: "कंसाची लांबी l = (150/360) × 2 × (22/7) × 21:",
          semi: "Arc length l काढा:",
          en: "Calculate Arc Length l:",
        },
        latex: "l = \\frac{150}{360} \\times 2 \\times \\frac{22}{7} \\times 21 = 55\\text{ cm}",
      },
    ],
    answerLatex: "A = 577.5\\text{ cm}^2,\\; l = 55\\text{ cm}",
  },
  {
    id: "m3-ex2",
    code: "Ex. 2 (Tangent)",
    category: "examples",
    marks: 4,
    presetTheta: 60,
    presetRadius: 6,
    prompt: {
      mr: "सोडवलेले उदा. (२) पेज 153: वर्तुळ केंद्र P व त्रिज्या PQ = 6 सेमी, स्पर्शिका QR, PR = 12 सेमी असल्यास त्रिकोण आणि पाकळीमधील छायांकित भागाचे क्षेत्रफळ काढा. (√3 = 1.73)",
      semi: "Solved Ex. (2): PQ = 6 cm, PR = 12 cm (Tangent QR) → Shaded region A(△PQR) − A(P−QAB) काढा.",
      en: "Solved Ex. (2): P is centre, radius PQ = 6 cm, QR tangent, PR = 12 cm. Find shaded area between triangle & sector.",
    },
    statementLatex: "PQ = 6\\text{ cm},\\; PR = 12\\text{ cm} \\implies \\angle P = 60^\\circ",
    steps: [
      {
        hint: {
          mr: "PQ = PR/2 असल्याने 30°-60°-90° त्रिकोण: ∠P = 60° व QR = 6√3 सेमी:",
          semi: "△PQR चे क्षेत्रफळ = (1/2) × 6√3 × 6 = 18√3:",
          en: "Since PQ = PR/2, 30°-60°-90° theorem gives ∠P = 60° and QR = 6√3:",
        },
        latex: "A(\\triangle PQR) = \\frac{1}{2} \\times 6\\sqrt{3} \\times 6 = 18(1.73) = 31.14\\text{ cm}^2",
      },
      {
        hint: {
          mr: "पाकळी A(P−QAB) वजा करून छायांकित क्षेत्रफळ काढा:",
          semi: "Sector = 18.84 cm² वजा करा:",
          en: "Subtract 60° sector area (18.84 cm²):",
        },
        latex:
          "A(P\\text{-}QAB) = \\frac{60}{360} \\times 3.14 \\times 36 = 18.84\\text{ cm}^2 \\implies \\text{Shaded} = 31.14 - 18.84 = 12.30\\text{ cm}^2",
      },
    ],
    answerLatex: "\\text{Shaded Area} = 12.30\\text{ cm}^2",
  },
  {
    id: "m3-ex3",
    code: "Ex. 3 (Square)",
    category: "examples",
    marks: 3,
    presetTheta: 90,
    presetRadius: 7,
    prompt: {
      mr: "सोडवलेले उदा. (३) पेज 154: बाजू 7 सेमी असलेल्या चौरस ABCD मधून D−AXC वर्तुळपाकळी वजा करून छायांकित भाग काढण्याची कृती.",
      semi: "Solved Ex. (3) Activity: Square side = 7 cm मधून Quarter Circle (r = 7) वजा करा.",
      en: "Solved Ex. (3) Activity: Square ABCD has side 7 cm with quadrant D−AXC. Find shaded area.",
    },
    statementLatex: "\\text{Side } = 7\\text{ cm},\\; \\theta = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "चौरस ABCD = 7² = 49 चौसेमी व वर्तुळपाकळी (90°) = 38.5 चौसेमी:",
          semi: "Square (49) व Sector (38.5) काढा:",
          en: "Square area = 49 cm², Sector area = 38.5 cm²:",
        },
        latex:
          "A(\\square) = 49\\text{ cm}^2 \\;,\\quad A(\\text{Sector}) = \\frac{90}{360} \\times \\frac{22}{7} \\times 49 = 38.5\\text{ cm}^2",
      },
      {
        hint: {
          mr: "रेखांकित भाग = 49 − 38.5:",
          semi: "वजाबाकी करा:",
          en: "Subtract sector from square:",
        },
        latex: "\\text{Shaded} = 49 - 38.5 = 10.5\\text{ cm}^2",
      },
    ],
    answerLatex: "\\text{Shaded Area} = 10.5\\text{ cm}^2",
  },
];

export const MENSURATION_M3_QUIZ: TrigQuizQuestion[] = [
  {
    id: "m73-q1",
    question: {
      mr: "संकीर्ण 7 (2): 44 सेमी लांबी असलेल्या वर्तुळकंसाचे माप 160° असेल, तर त्या वर्तुळाचा परीघ किती?",
      semi: "Problem Set 7 (2): Arc length = 44 cm व central angle = 160° → Circumference?",
      en: "Problem Set 7 (2): If measure of an arc is 160° and its length is 44 cm, find circumference.",
    },
    options: [
      { label: "66 cm", correct: false },
      { label: "44 cm", correct: false },
      { label: "160 cm", correct: false },
      { label: "99 cm", correct: true },
    ],
    explanation: {
      mr: "कंसाची लांबी / परीघ = θ / 360 ⇒ 44 / C = 160 / 360 = 4 / 9 ⇒ C = 44 × 9 / 4 = 99 सेमी!",
      semi: "l / C = 160 / 360 ⇒ 44 / C = 4 / 9 ⇒ C = 99 cm!",
      en: "l / Circumference = θ / 360 ⇒ 44 / C = 160 / 360 ⇒ C = 99 cm.",
    },
    explanationLatex: "C = 44 \\times \\frac{360}{160} = 44 \\times \\frac{9}{4} = 99\\text{ cm}",
  },
  {
    id: "m73-q2",
    question: {
      mr: "संकीर्ण 7 (3): कंसाचे माप 90° आणि त्रिज्या 7 सेमी असलेल्या वर्तुळपाकळीची परिमिती किती?",
      semi: "Problem Set 7 (3): Radius = 7 cm, θ = 90° → Perimeter of sector?",
      en: "Problem Set 7 (3): Find the perimeter of a sector of radius 7 cm and angle 90°.",
    },
    options: [
      { label: "44 cm", correct: false },
      { label: "25 cm", correct: true },
      { label: "36 cm", correct: false },
      { label: "56 cm", correct: false },
    ],
    explanation: {
      mr: "कंस l = (90/360) × 2(22/7)(7) = 11 सेमी. परिमिती = l + 2r = 11 + 14 = 25 सेमी!",
      semi: "Arc l = 11 cm आणि २ त्रिज्या 2r = 14 cm ⇒ Perimeter = 11 + 14 = 25 cm!",
      en: "Arc length l = 11 cm; Perimeter = l + 2r = 11 + 14 = 25 cm.",
    },
    explanationLatex: "\\text{Perimeter} = l + 2r = 11 + 14 = 25\\text{ cm}",
  },
  {
    id: "m73-q3",
    question: {
      mr: "सरावसंच 7.3 (3): वर्तुळपाकळीची त्रिज्या 3.5 सेमी व कंसाची लांबी 2.2 सेमी असल्यास क्षेत्रफळ किती?",
      semi: "Practice Set 7.3 (3): r = 3.5 cm व arc length l = 2.2 cm → Sector Area?",
      en: "Practice Set 7.3 (3): Radius 3.5 cm, arc length 2.2 cm. Sector area?",
    },
    options: [
      { label: "7.7 cm²", correct: false },
      { label: "3.85 cm²", correct: true },
      { label: "1.92 cm²", correct: false },
      { label: "5.7 cm²", correct: false },
    ],
    explanation: {
      mr: "A = (l × r) / 2 = (2.2 × 3.5) / 2 = 1.1 × 3.5 = 3.85 चौसेमी!",
      semi: "A = lr / 2 = (2.2 × 3.5) / 2 = 3.85 cm²!",
      en: "Using A = (l × r) / 2 = (2.2 × 3.5) / 2 = 3.85 cm².",
    },
    explanationLatex: "A = \\frac{l \\cdot r}{2} = \\frac{2.2 \\times 3.5}{2} = 3.85\\text{ cm}^2",
  },
  {
    id: "m73-q4",
    question: {
      mr: "संकीर्ण 7 (1): जर वर्तुळाचा परीघ व क्षेत्रफळ यांचे गुणोत्तर 2:7 असेल, तर वर्तुळाचा परीघ किती?",
      semi: "Problem Set 7 (1): Circumference : Area = 2 : 7 → Circumference?",
      en: "Problem Set 7 (1): Ratio of circumference to area of a circle is 2 : 7. Find circumference.",
    },
    options: [
      { label: "14π", latex: "14\\pi", correct: true },
      { label: "7/π", latex: "\\frac{7}{\\pi}", correct: false },
      { label: "7π", latex: "7\\pi", correct: false },
      { label: "14/π", latex: "\\frac{14}{\\pi}", correct: false },
    ],
    explanation: {
      mr: "(2πr) / (πr²) = 2 / 7 ⇒ 2 / r = 2 / 7 ⇒ r = 7. म्हणून परीघ = 2π(7) = 14π!",
      semi: "2πr / πr² = 2/7 ⇒ r = 7 ⇒ Circumference = 2π(7) = 14π!",
      en: "2πr / πr² = 2/7 ⇒ 2/r = 2/7 ⇒ r = 7, so Circumference = 2π(7) = 14π.",
    },
    explanationLatex: "\\frac{2\\pi r}{\\pi r^2} = \\frac{2}{7} \\implies r = 7 \\implies 2\\pi r = 14\\pi",
  },
  {
    id: "m73-q5",
    question: {
      mr: "लघुकंस AXB चे माप 100° असल्यास संगत विशालकंस AYB चे माप किती?",
      semi: "Minor arc = 100° असल्यास Major arc चे माप किती?",
      en: "If a minor arc measures 100°, what is the measure of the major arc?",
    },
    options: [
      { label: "80°", correct: false },
      { label: "180°", correct: false },
      { label: "260°", correct: true },
      { label: "200°", correct: false },
    ],
    explanation: {
      mr: "पूर्ण वर्तुळ 360° असते! म्हणून विशालकंस = 360° − 100° = 260°.",
      semi: "Major arc = 360° − 100° = 260°.",
      en: "Major arc = 360° − 100° = 260°.",
    },
    explanationLatex: "360^\\circ - 100^\\circ = 260^\\circ",
  },
  {
    id: "m73-q6",
    question: {
      mr: "15 सेमी त्रिज्या असलेल्या वर्तुळपाकळीचे क्षेत्रफळ 30 चौसेमी आहे, तर कंसाची लांबी किती?",
      semi: "r = 15 cm, Area = 30 cm² → Arc length l = ?",
      en: "Sector area is 30 cm² and radius is 15 cm. Find arc length l.",
    },
    options: [
      { label: "2 cm", correct: false },
      { label: "4 cm", correct: true },
      { label: "6 cm", correct: false },
      { label: "8 cm", correct: false },
    ],
    explanation: {
      mr: "A = lr/2 ⇒ 30 = 15l / 2 ⇒ l = 4 सेमी!",
      semi: "l = 2A / r = 60 / 15 = 4 cm!",
      en: "l = 2A / r = 60 / 15 = 4 cm.",
    },
    explanationLatex: "l = \\frac{2 \\times 30}{15} = 4\\text{ cm}",
  },
];
