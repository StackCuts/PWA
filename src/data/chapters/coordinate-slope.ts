import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type CoordM3Mode =
  | "slope-ratio"
  | "angle-tan"
  | "axes-slope"
  | "parallel-check";

export interface CoordM3Problem {
  id: string;
  code: string;
  category: "ps53" | "examples";
  marks: 2 | 3 | 4;
  presetMode: CoordM3Mode;
  presetAngle?: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const COORD_M3_CONCEPTS: (ConceptStep & {
  linkedMode?: CoordM3Mode;
})[] = [
  {
    id: "slope-formula",
    linkedMode: "slope-ratio",
    title: {
      mr: "१. रेषेचा चढ (Slope m = Δy / Δx, पान ११६–११७)",
      semi: "1. Slope of a Line m = (y₂ − y₁) / (x₂ − x₁) (pp. 116–117)",
      en: "1. Slope Formula Between Two Points on a Line",
    },
    body: {
      mr: "एकाच रेषेवरील कोणतेही दोन बिंदू P(x₁, y₁) आणि Q(x₂, y₂) घेतल्यास (y₂ − y₁) / (x₂ − x₁) हे गुणोत्तर नेहमी स्थिर असते! यालाच रेषेचा चढ (Slope m) म्हणतात (कृती I मध्ये नेहमी 3/2 मिळतो).",
      semi: "For any two distinct points P(x₁, y₁) & Q(x₂, y₂) on a non-vertical line, vertical change ÷ horizontal change = (y₂ − y₁)/(x₂ − x₁) stays constant — that constant is Slope m!",
      en: "For any pair of distinct points on a line, the ratio (y₂ − y₁) / (x₂ − x₁) is constant and is defined as the slope (m) of that line.",
    },
    formulas: [
      {
        latex: "m = \\frac{y_2 - y_1}{x_2 - x_1} \\qquad (x_2 \\neq x_1)",
      },
    ],
  },
  {
    id: "slope-angle-tan",
    linkedMode: "angle-tan",
    title: {
      mr: "२. त्रिकोणमिती सूत्र m = tan θ व चढाचे चिन्ह (पान ११८–११९)",
      semi: "2. Angle Formula m = tan θ: Acute (+m) vs Obtuse (−m)",
      en: "2. Slope via Inclination Angle θ (m = tan θ)",
    },
    body: {
      mr: "रेषेने X-अक्षाच्या धन दिशेशी केलेला कोन θ असल्यास m = tan θ असतो! जेव्हा θ लघुकोन (< 90°) असतो तेव्हा चढ धन (+), आणि जेव्हा θ विशालकोन (> 90°) असतो तेव्हा चढ ऋण (−) असतो (कृती II).",
      semi: "Angle θ with +X axis connects Geometry to Trigonometry: m = tan θ! Acute angle (0° < θ < 90°) gives positive slope; obtuse angle (90° < θ < 180°) gives negative slope!",
      en: "The tangent of the angle θ made by a line with the positive X-axis equals its slope (m = tan θ). Acute angles yield +m; obtuse angles yield −m.",
    },
    formulas: [
      {
        latex: "m = \\tan\\theta,\\qquad 0^\\circ < \\theta < 90^\\circ \\implies m > 0",
      },
    ],
  },
  {
    id: "axes-and-collinear",
    linkedMode: "axes-slope",
    title: {
      mr: "३. अक्षांचे चढ व एकरेषीयपणा कसोटी (पान ११८, १२०)",
      semi: "3. Slopes of X/Y Axes (0 vs Undefined) & Collinearity",
      en: "3. Slopes of Axes & Collinearity Test via Slope",
    },
    body: {
      mr: "X-अक्ष व त्याला समांतर रेषेचा चढ 0 असतो (Δy = 0). Y-अक्ष व त्याला समांतर रेषेत x₂ − x₁ = 0 येत असल्याने शून्याने भाग देता येत नाही — म्हणून चढ काढता येत नाही (अव्याख्येय)! दोन जोड्‍यांचा चढ समान व एक बिंदू सामाईक असल्यास बिंदू एकरेषीय असतात.",
      semi: "X-axis or horizontal lines have slope 0; Y-axis or vertical lines divide by 0 so slope CANNOT be determined! Points P, Q, R are collinear iff slope(PQ) = slope(QR)!",
      en: "Horizontal lines have slope 0; vertical lines have undefined slope (division by zero). Three points P, Q, R are collinear if slope(PQ) = slope(QR).",
    },
    formulas: [
      {
        latex: "m_{X\\text{-axis}} = 0,\\qquad m_{Y\\text{-axis}} = \\text{Undefined},\\qquad m_{PQ}=m_{QR} \\implies \\text{Collinear}",
      },
    ],
  },
  {
    id: "parallel-lines",
    linkedMode: "parallel-check",
    title: {
      mr: "४. समांतर रेषांचे चढ व समांतरभुज चौकोन कसोटी (पान ११९–१२१)",
      semi: "4. Parallel Lines Have Equal Slopes (m₁ = m₂, Fig. 5.24)",
      en: "4. Parallel Lines Condition & Parallelogram Proof",
    },
    body: {
      mr: "जर रेषा l ∥ रेषा t असेल तर संगत कोन θ समान असतात ⇒ त्यांचे चढ नेहमी समान असतात (m₁ = m₂)! या उलट दोन्हींचे चढ समान असतील तर रेषा समांतर असतात — यावरून चौकोनाच्या संमुख बाजू समांतर दाखवणे (Ex. 4 व Q5) खूप सोपे जाते!",
      semi: "Equal inclination θ ⇒ parallel lines ALWAYS have equal slopes (l ∥ t ⇔ m₁ = m₂)! Showing m(AB)=m(CD) and m(BC)=m(DA) proves □ABCD is a parallelogram in 4 quick lines!",
      en: "Non-vertical lines are parallel if and only if they have equal slopes (m₁ = m₂), making parallelogram proofs much shorter than distance formula.",
    },
    formulas: [
      {
        latex: "\\text{line } l \\parallel \\text{line } t \\iff m_l = m_t",
      },
    ],
  },
];

export const COORD_M3_PROBLEMS: CoordM3Problem[] = [
  // ================= PRACTICE SET 5.3 (ALL Q1–Q8, Pages 121–122) =================
  {
    id: "ps53-q1",
    code: "5.3 • Q1(1–3)",
    category: "ps53",
    marks: 3,
    presetMode: "angle-tan",
    presetAngle: 45,
    prompt: {
      mr: "सरावसंच 5.3 (1): रेषांनी X-अक्षाच्या धन दिशेशी केलेले कोन दिले आहेत, तर चढ काढा: (1) 45°  (2) 60°  (3) 90°.",
      semi: "Set 5.3 Q1(1–3): Angles made with +X axis are (1) 45°, (2) 60°, (3) 90° → Find slopes.",
      en: "Set 5.3 Q1(1–3): Find the slope of lines making angles (1) 45°, (2) 60°, (3) 90° with the +X axis.",
    },
    statementLatex: "m = \\tan\\theta,\\qquad \\theta \\in \\{45^\\circ,\\; 60^\\circ,\\; 90^\\circ\\}",
    steps: [
      {
        hint: {
          mr: "(1) θ = 45° ⇒ चढ m = tan 45° = 1; आणि (2) θ = 60° ⇒ चढ m = tan 60° = √3.",
          semi: "(1) θ = 45° ⇒ m = tan 45° = 1; (2) θ = 60° ⇒ m = tan 60° = √3!",
          en: "(1) m = tan 45° = 1; (2) m = tan 60° = √3.",
        },
        latex: "(1)\\; m = \\tan 45^\\circ = 1,\\qquad (2)\\; m = \\tan 60^\\circ = \\sqrt{3}",
      },
      {
        hint: {
          mr: "(3) θ = 90° ⇒ रेषा Y-अक्षाला समांतर आहे (tan 90° अव्याख्येय) ⇒ चढ काढता येत नाही!",
          semi: "(3) θ = 90° ⇒ tan 90° is undefined (parallel to Y-axis) ⇒ Cannot be determined!",
          en: "(3) At θ = 90°, tan 90° is not defined ⇒ Slope cannot be determined.",
        },
        latex: "(3)\\; \\tan 90^\\circ \\implies \\text{Cannot be determined}",
      },
    ],
    answerLatex: "(1)\\; 1,\\qquad (2)\\; \\sqrt{3},\\qquad (3)\\; \\text{Not defined}",
  },
  {
    id: "ps53-q2",
    code: "5.3 • Q2(1–6)",
    category: "ps53",
    marks: 4,
    presetMode: "slope-ratio",
    presetAngle: 60,
    prompt: {
      mr: "सरावसंच 5.3 (2): बिंदूंतून जाणाऱ्या रेषांचे चढ काढा: (1) A(2,3), B(4,7)  (2) P(-3,1), Q(5,-2)  (3) C(5,-2), D(7,3)  (4) L(-2,-3), M(-6,-8)  (5) E(-4,-2), F(6,3)  (6) T(0,-3), S(0,4).",
      semi: "Set 5.3 Q2(1–6): Find slopes of all 6 lines through the given point pairs.",
      en: "Set 5.3 Q2(1–6): Find the slopes of lines passing through each given pair of points (1)–(6).",
    },
    statementLatex: "m = \\frac{y_2 - y_1}{x_2 - x_1}",
    steps: [
      {
        hint: {
          mr: "(1) AB = (7−3)/(4−2) = 4/2 = 2; (2) PQ = (-2−1)/(5−(-3)) = -3/8; (3) CD = (3−(-2))/(7−5) = 5/2.",
          semi: "(1) m(AB)=2; (2) m(PQ)=-3/8; (3) m(CD)=5/2!",
          en: "(1) 4/2 = 2; (2) -3/8; (3) 5/2.",
        },
        latex: "(1)\\; 2,\\qquad (2)\\; -\\frac{3}{8},\\qquad (3)\\; \\frac{5}{2}",
      },
      {
        hint: {
          mr: "(4) LM = (-8−(-3))/(-6−(-2)) = -5/-4 = 5/4; (5) EF = (3−(-2))/(6−(-4)) = 5/10 = 1/2; (6) TS = (4−(-3))/(0−0) = 7/0 ⇒ काढता येत नाही!",
          semi: "(4) m(LM)=5/4; (5) m(EF)=1/2; (6) m(TS)=7/0 ⇒ Cannot be determined!",
          en: "(4) -5/-4 = 5/4; (5) 5/10 = 1/2; (6) 7/0 ⇒ Undefined (parallel to Y-axis).",
        },
        latex: "(4)\\; \\frac{5}{4},\\qquad (5)\\; \\frac{1}{2},\\qquad (6)\\; \\text{Undefined}",
      },
    ],
    answerLatex: "2,\\; -\\frac{3}{8},\\; \\frac{5}{2},\\; \\frac{5}{4},\\; \\frac{1}{2},\\; \\text{Not defined}",
  },
  {
    id: "ps53-q3a",
    code: "5.3 • Q3(1–3)",
    category: "ps53",
    marks: 3,
    presetMode: "slope-ratio",
    presetAngle: 60,
    prompt: {
      mr: "सरावसंच 5.3 (3) भाग १: बिंदू एकरेषीय आहेत का? (1) A(-1,-1), B(0,1), C(1,3)  (2) D(-2,-3), E(1,0), F(2,1)  (3) L(2,5), M(3,3), N(5,1).",
      semi: "Set 5.3 Q3(1–3): Check collinearity using equal slope rule for (1), (2), and (3).",
      en: "Set 5.3 Q3(1–3): Determine whether triples (1), (2), and (3) are collinear via slope.",
    },
    statementLatex: "\\text{Collinear iff } m_{AB} = m_{BC}\\text{ with common point } B",
    steps: [
      {
        hint: {
          mr: "(1) m(AB) = (1+1)/(0+1) = 2; m(BC) = (3−1)/(1−0) = 2 ⇒ समान चढ, B सामाईक ⇒ एकरेषीय! (2) m(DE) = 3/3 = 1; m(EF) = 1/1 = 1 ⇒ एकरेषीय!",
          semi: "(1) m(AB)=2 & m(BC)=2 ⇒ Collinear! (2) m(DE)=1 & m(EF)=1 ⇒ Collinear!",
          en: "(1) Both slopes = 2 (Collinear); (2) Both slopes = 1 (Collinear).",
        },
        latex: "(1)\\; m_{AB}=m_{BC}=2,\\qquad (2)\\; m_{DE}=m_{EF}=1",
      },
      {
        hint: {
          mr: "(3) m(LM) = (3−5)/(3−2) = -2; पण m(MN) = (1−3)/(5−3) = -2/2 = -1. चढ असमान (-2 ≠ -1) ⇒ एकरेषीय नाहीत!",
          semi: "(3) m(LM) = -2 but m(MN) = -1 (-2 ≠ -1) ⇒ NOT Collinear!",
          en: "(3) m(LM) = -2 ≠ m(MN) = -1 ⇒ L, M, N are NOT collinear.",
        },
        latex: "(3)\\; m_{LM} = -2 \\neq m_{MN} = -1 \\implies \\text{Not collinear}",
      },
    ],
    answerLatex: "(1)\\;\\text{Collinear},\\quad (2)\\;\\text{Collinear},\\quad (3)\\;\\text{Not collinear}",
  },
  {
    id: "ps53-q3b",
    code: "5.3 • Q3(4–6)",
    category: "ps53",
    marks: 3,
    presetMode: "angle-tan",
    presetAngle: 120,
    prompt: {
      mr: "सरावसंच 5.3 (3) भाग २: बिंदू एकरेषीय आहेत का? (4) P(2,-5), Q(1,-3), R(-2,3)  (5) R(1,-4), S(-2,2), T(-3,4)  (6) A(-4,4), K(-2, 5/2), N(4,-2).",
      semi: "Set 5.3 Q3(4–6): Check collinearity via negative slopes for (4), (5), and fractional (6).",
      en: "Set 5.3 Q3(4–6): Determine collinearity for point triples (4), (5), and (6).",
    },
    statementLatex: "m_{PQ} = m_{QR} \\text{ or } m_{AK} = m_{KN}",
    steps: [
      {
        hint: {
          mr: "(4) m(PQ) = (-3+5)/(1−2) = -2; m(QR) = (3+3)/(-2−1) = -2 ⇒ एकरेषीय! (5) m(RS) = (2+4)/(-2−1) = -2; m(ST) = (4−2)/(-3+2) = -2 ⇒ एकरेषीय!",
          semi: "(4) m(PQ)=m(QR)=-2 ⇒ Collinear! (5) m(RS)=m(ST)=-2 ⇒ Collinear!",
          en: "(4) Both slopes = -2 (Collinear); (5) Both slopes = -2 (Collinear).",
        },
        latex: "(4)\\; m=-2,\\qquad (5)\\; m=-2\\; (\\text{both collinear})",
      },
      {
        hint: {
          mr: "(6) m(AK) = (5/2 − 4)/(-2+4) = (-3/2)/2 = -3/4; m(KN) = (-2 − 5/2)/(4+2) = (-9/2)/6 = -3/4 ⇒ समान चढ ⇒ एकरेषीय!",
          semi: "(6) m(AK) = (-3/2)/2 = -3/4; m(KN) = (-9/2)/6 = -3/4 ⇒ Collinear!",
          en: "(6) m(AK) = -3/4 and m(KN) = -3/4 ⇒ Points A, K, N are collinear.",
        },
        latex: "(6)\\; m_{AK} = m_{KN} = -\\frac{3}{4} \\implies \\text{Collinear}",
      },
    ],
    answerLatex: "\\text{All three }(4),(5),(6)\\text{ are Collinear}",
  },
  {
    id: "ps53-q4",
    code: "5.3 • Q4",
    category: "ps53",
    marks: 3,
    presetMode: "slope-ratio",
    presetAngle: 30,
    prompt: {
      mr: "सरावसंच 5.3 (4): A(1, -1), B(0, 4), C(-5, 3) हे त्रिकोणाचे शिरोबिंदू आहेत, तर प्रत्येक बाजूचा चढ काढा.",
      semi: "Set 5.3 Q4: Vertices of triangle are A(1, -1), B(0, 4), C(-5, 3) → Find slopes of all 3 sides.",
      en: "Set 5.3 Q4: Find the slope of each side of △ABC with A(1, -1), B(0, 4), and C(-5, 3).",
    },
    statementLatex: "m_{AB},\\quad m_{BC},\\quad m_{AC}",
    steps: [
      {
        hint: {
          mr: "पायरी १: बाजू AB चा चढ = (4 − (-1)) / (0 − 1) = 5 / -1 = -5; आणि बाजू BC = (3 − 4) / (-5 − 0) = -1 / -5 = 1/5.",
          semi: "Step 1: m(AB) = (4+1)/(0−1) = -5; m(BC) = (3−4)/(-5−0) = 1/5!",
          en: "Slope(AB) = 5/(-1) = -5; Slope(BC) = (-1)/(-5) = 1/5.",
        },
        latex: "m_{AB} = -5,\\qquad m_{BC} = \\frac{1}{5}",
      },
      {
        hint: {
          mr: "पायरी २: बाजू AC चा चढ = (3 − (-1)) / (-5 − 1) = 4 / -6 = -2/3.",
          semi: "Step 2: m(AC) = (3+1)/(-5−1) = 4/(-6) = -2/3!",
          en: "Slope(AC) = 4 / (-6) = -2/3.",
        },
        latex: "m_{AC} = \\frac{3 - (-1)}{-5 - 1} = -\\frac{2}{3}",
      },
    ],
    answerLatex: "m_{AB}=-5,\\quad m_{BC}=\\frac{1}{5},\\quad m_{AC}=-\\frac{2}{3}",
  },
  {
    id: "ps53-q5",
    code: "5.3 • Q5",
    category: "ps53",
    marks: 4,
    presetMode: "parallel-check",
    prompt: {
      mr: "सरावसंच 5.3 (5): A(-4, -7), B(-1, 2), C(8, 5), D(5, -4) हे □ABCD समांतरभुज चौकोनाचे शिरोबिंदू आहेत, हे दाखवा.",
      semi: "Set 5.3 Q5: Show A(-4,-7), B(-1,2), C(8,5), D(5,-4) are vertices of parallelogram ABCD.",
      en: "Set 5.3 Q5: Prove □ABCD with A(-4,-7), B(-1,2), C(8,5), D(5,-4) is a parallelogram using slopes.",
    },
    statementLatex: "\\text{Prove } m_{AB}=m_{CD}\\;\\&\\; m_{BC}=m_{DA}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (AB व CD): m(AB) = (2+7)/(-1+4) = 9/3 = 3; m(CD) = (-4−5)/(5−8) = -9/-3 = 3 ⇒ AB ∥ CD!",
          semi: "Step 1: m(AB) = 9/3 = 3; m(CD) = -9/-3 = 3 ⇒ AB ∥ CD!",
          en: "Slope(AB) = 9/3 = 3 and Slope(CD) = (-9)/(-3) = 3 ⇒ AB ∥ CD.",
        },
        latex: "m_{AB} = m_{CD} = 3 \\implies \\text{line } AB \\parallel \\text{line } CD",
      },
      {
        hint: {
          mr: "पायरी २ (BC व DA): m(BC) = (5−2)/(8+1) = 3/9 = 1/3; m(DA) = (-7+4)/(-4−5) = -3/-9 = 1/3 ⇒ BC ∥ DA! दोन्ही संमुख जोड्‍या समांतर ⇒ □ABCD समांतरभुज चौकोन आहे!",
          semi: "Step 2: m(BC) = 3/9 = 1/3; m(DA) = -3/-9 = 1/3 ⇒ BC ∥ DA ⇒ □ABCD is a parallelogram!",
          en: "Slope(BC) = Slope(DA) = 1/3 ⇒ BC ∥ DA. Both opposite pairs parallel ⇒ □ABCD is a parallelogram.",
        },
        latex: "m_{BC} = m_{DA} = \\frac{1}{3} \\implies \\square ABCD\\text{ is a parallelogram}",
      },
    ],
    answerLatex: "m_{AB}=m_{CD}=3,\\; m_{BC}=m_{DA}=\\frac{1}{3}\\;(\\text{Proved})",
  },
  {
    id: "ps53-q6",
    code: "5.3 • Q6",
    category: "ps53",
    marks: 2,
    presetMode: "angle-tan",
    presetAngle: 120,
    prompt: {
      mr: "सरावसंच 5.3 (6): R(1, -1) आणि S(-2, k) असून रेषा RS चा चढ -2 असेल तर k ची किंमत काढा.",
      semi: "Set 5.3 Q6: Points R(1, -1) & S(-2, k) lie on line RS with slope -2 → Find k.",
      en: "Set 5.3 Q6: Find k if slope of line joining R(1, -1) and S(-2, k) is -2.",
    },
    statementLatex: "\\frac{k - (-1)}{-2 - 1} = -2",
    steps: [
      {
        hint: {
          mr: "पायरी १: चढाचे सूत्र वापरून (k + 1) / (-3) = -2.",
          semi: "Step 1: (k − (-1))/(-2 − 1) = -2 ⇒ (k + 1)/(-3) = -2.",
          en: "Slope formula gives (k + 1) / (-3) = -2.",
        },
        latex: "\\frac{k + 1}{-3} = -2",
      },
      {
        hint: {
          mr: "पायरी २: k + 1 = (-2)×(-3) = 6 ⇒ k = 6 − 1 = 5!",
          semi: "Step 2: k + 1 = 6 ⇒ k = 5!",
          en: "k + 1 = 6 ⇒ k = 5.",
        },
        latex: "k + 1 = 6 \\implies k = 5",
      },
    ],
    answerLatex: "k = 5",
  },
  {
    id: "ps53-q7",
    code: "5.3 • Q7",
    category: "ps53",
    marks: 2,
    presetMode: "slope-ratio",
    presetAngle: 75,
    prompt: {
      mr: "सरावसंच 5.3 (7): B(k, -5) आणि C(1, 2) रेषेचा चढ 7 असेल तर k ची किंमत काढा.",
      semi: "Set 5.3 Q7: Slope of line through B(k, -5) & C(1, 2) is 7 → Find k.",
      en: "Set 5.3 Q7: Find k if B(k, -5), C(1, 2) and slope of line BC is 7.",
    },
    statementLatex: "\\frac{2 - (-5)}{1 - k} = 7",
    steps: [
      {
        hint: {
          mr: "पायरी १: (2 + 5) / (1 − k) = 7 ⇒ 7 / (1 − k) = 7.",
          semi: "Step 1: 7 / (1 − k) = 7 ⇒ divide both sides by 7: 1 − k = 1.",
          en: "7 / (1 − k) = 7 ⇒ 1 − k = 1.",
        },
        latex: "\\frac{7}{1 - k} = 7 \\implies 1 - k = 1",
      },
      {
        hint: {
          mr: "पायरी २: -k = 0 ⇒ k = 0!",
          semi: "Step 2: k = 1 − 1 = 0!",
          en: "k = 0 (so point B is on Y-axis: B(0, -5)).",
        },
        latex: "k = 0",
      },
    ],
    answerLatex: "k = 0",
  },
  {
    id: "ps53-q8",
    code: "5.3 • Q8",
    category: "ps53",
    marks: 3,
    presetMode: "parallel-check",
    prompt: {
      mr: "सरावसंच 5.3 (8): P(2, 4), Q(3, 6), R(3, 1), S(5, k) असून रेषा PQ ∥ रेषा RS आहे, तर k ची किंमत काढा.",
      semi: "Set 5.3 Q8: Line PQ ∥ line RS with P(2,4), Q(3,6), R(3,1), S(5,k) → Find k.",
      en: "Set 5.3 Q8: Find k if line PQ ∥ line RS for P(2,4), Q(3,6), R(3,1), and S(5,k).",
    },
    statementLatex: "\\text{line } PQ \\parallel \\text{line } RS \\implies m_{PQ} = m_{RS}",
    steps: [
      {
        hint: {
          mr: "पायरी १: रेषा PQ चा चढ = (6 − 4)/(3 − 2) = 2/1 = 2; आणि RS चा चढ = (k − 1)/(5 − 3) = (k − 1)/2.",
          semi: "Step 1: m(PQ) = (6−4)/(3−2) = 2; m(RS) = (k − 1)/(5 − 3) = (k − 1)/2.",
          en: "Slope(PQ) = 2; Slope(RS) = (k − 1) / 2.",
        },
        latex: "m_{PQ} = 2,\\qquad m_{RS} = \\frac{k - 1}{2}",
      },
      {
        hint: {
          mr: "पायरी २ (समांतर रेषांचे चढ समान): (k − 1)/2 = 2 ⇒ k − 1 = 4 ⇒ k = 5!",
          semi: "Step 2: Parallel lines have equal slopes ⇒ (k − 1)/2 = 2 ⇒ k − 1 = 4 ⇒ k = 5!",
          en: "Since PQ ∥ RS, (k − 1)/2 = 2 ⇒ k − 1 = 4 ⇒ k = 5.",
        },
        latex: "\\frac{k - 1}{2} = 2 \\implies k - 1 = 4 \\implies k = 5",
      },
    ],
    answerLatex: "k = 5",
  },

  // ================= ACTIVITIES & SOLVED EXAMPLES (Pages 116–121) =================
  {
    id: "ex-53-act",
    code: "p.116–18 Act.I–II",
    category: "examples",
    marks: 3,
    presetMode: "slope-ratio",
    presetAngle: 60,
    prompt: {
      mr: "कृती I व II (पान 116–118): रेषा l वरील A(-2,-5), B(0,-2), C(2,1), D(4,4), E(6,7) मधील कोणत्याही दोन बिंदूंचा चढ समान येतो.",
      semi: "Activity I–II (pp. 116–118): Verify constant slope 3/2 on A(-2,-5), B(0,-2), C(2,1), D(4,4), E(6,7).",
      en: "Activity I–II (pp. 116–118): Verify constant slope along line l and sign rules from Fig. 5.21.",
    },
    statementLatex: "\\frac{7 - 1}{6 - 2} = \\frac{4 - (-5)}{4 - (-2)} = \\frac{1 - (-2)}{2 - 0} = \\frac{3}{2}",
    steps: [
      {
        hint: {
          mr: "कृती I तक्ता: C–E = 6/4 = 3/2; A–D = 9/6 = 3/2; B–C = (1−(-2))/(2−0) = 3/2; A–C = (1+5)/(2+2) = 6/4 = 3/2!",
          semi: "Activity I ratios: CE = 6/4 = 3/2; AD = 9/6 = 3/2; BC = 3/2; AC = 6/4 = 3/2!",
          en: "Every pair on line l yields identical ratio 3/2 regardless of point order.",
        },
        latex: "m_{BC} = \\frac{1-(-2)}{2-0} = \\frac{3}{2},\\qquad m_{AC} = \\frac{6}{4} = \\frac{3}{2}",
      },
      {
        hint: {
          mr: "कृती II निष्कर्ष: लघुकोन रेषा (l, t) चा चढ धन (+) तर विशालकोन रेषा (n) चा चढ ऋण (−) असतो.",
          semi: "Activity II (p. 118): Acute angles with +X give +slope; obtuse angles give −slope!",
          en: "Acute inclination ⇒ positive slope; obtuse inclination ⇒ negative slope.",
        },
        latex: "\\theta < 90^\\circ \\implies m > 0,\\qquad \\theta > 90^\\circ \\implies m < 0",
      },
    ],
    answerLatex: "\\text{Constant Slope } = \\frac{3}{2}\\text{ across all pairs}",
  },
  {
    id: "ex-53-1",
    code: "p.120 Ex.1–2",
    category: "examples",
    marks: 3,
    presetMode: "angle-tan",
    presetAngle: 150,
    prompt: {
      mr: "सोडवलेली उदा. 1–2 (पान 120): Ex.1: A(-3,5), B(4,-1) चा चढ; Ex.2: P(-2,3), Q(1,2), R(4,1) एकरेषीय दाखवा.",
      semi: "Solved Ex. 1–2 (p. 120): Ex.1 slope of A(-3,5), B(4,-1); Ex.2 prove P(-2,3), Q(1,2), R(4,1) collinear.",
      en: "Solved Ex. 1–2 (p. 120): Negative slope calculation & collinearity proof.",
    },
    statementLatex: "m_{AB} = \\frac{-1 - 5}{4 - (-3)},\\qquad P(-2,3),\\; Q(1,2),\\; R(4,1)",
    steps: [
      {
        hint: {
          mr: "उदा. 1: m(AB) = (-1 − 5) / (4 − (-3)) = -6 / 7.",
          semi: "Ex. 1: m(AB) = -6 / 7!",
          en: "Ex. 1: Slope(AB) = -6 / 7.",
        },
        latex: "\\text{Ex.1: } m_{AB} = -\\frac{6}{7}",
      },
      {
        hint: {
          mr: "उदा. 2: m(PQ) = (2−3)/(1+2) = -1/3 आणि m(QR) = (1−2)/(4−1) = -1/3; बिंदू Q सामाईक ⇒ एकरेषीय!",
          semi: "Ex. 2: m(PQ) = -1/3 and m(QR) = -1/3 with common point Q ⇒ Collinear!",
          en: "Ex. 2: m(PQ) = m(QR) = -1/3, point Q lies on both ⇒ Collinear.",
        },
        latex: "\\text{Ex.2: } m_{PQ} = m_{QR} = -\\frac{1}{3} \\implies \\text{Collinear}",
      },
    ],
    answerLatex: "\\text{Ex.1: }-\\frac{6}{7};\\qquad \\text{Ex.2: Collinear }\\left(m=-\\frac{1}{3}\\right)",
  },
  {
    id: "ex-53-2",
    code: "p.121 Ex.3–4",
    category: "examples",
    marks: 3,
    presetMode: "parallel-check",
    prompt: {
      mr: "सोडवलेली उदा. 3–4 (पान 120–121): Ex.3: P(k,0), Q(-3,-2) चढ 2/7 ⇒ k काढा; Ex.4: A(6,1), B(8,2), C(9,4), D(7,3) समांतरभुज दाखवा.",
      semi: "Solved Ex. 3–4 (pp. 120–121): Ex.3 find k; Ex.4 prove A(6,1),B(8,2),C(9,4),D(7,3) is a parallelogram.",
      en: "Solved Ex. 3–4 (pp. 120–121): Unknown coordinate from slope & parallelogram proof.",
    },
    statementLatex: "\\frac{-2 - 0}{-3 - k} = \\frac{2}{7},\\qquad A(6,1),B(8,2),C(9,4),D(7,3)",
    steps: [
      {
        hint: {
          mr: "उदा. 3: -2 / (-3 − k) = 2 / 7 ⇒ -14 = -6 − 2k ⇒ 2k = 8 ⇒ k = 4!",
          semi: "Ex. 3: -2 / (-3−k) = 2/7 ⇒ -3 − k = -7 ⇒ k = 4!",
          en: "Ex. 3: (-2)/(-3-k) = 2/7 ⇒ -3 - k = -7 ⇒ k = 4.",
        },
        latex: "\\text{Ex.3: } -3 - k = -7 \\implies k = 4",
      },
      {
        hint: {
          mr: "उदा. 4: m(AB) = (2−1)/(8−6) = 1/2 व m(CD) = (3−4)/(7−9) = 1/2 ⇒ AB ∥ CD; आणि m(BC) = 2 = m(DA) ⇒ BC ∥ DA ⇒ समांतरभुज!",
          semi: "Ex. 4: m(AB)=m(CD)=1/2 and m(BC)=m(DA)=2 ⇒ Parallelogram!",
          en: "Ex. 4: Opposite slopes match (1/2 and 2) ⇒ □ABCD is a parallelogram.",
        },
        latex: "\\text{Ex.4: } m_{AB}=m_{CD}=\\frac{1}{2},\\; m_{BC}=m_{DA}=2",
      },
    ],
    answerLatex: "\\text{Ex.3: } k = 4;\\qquad \\text{Ex.4: Parallelogram (Proved)}",
  },
];

export const COORD_M3_QUIZ: TrigQuizQuestion[] = [
  {
    id: "coo3-q1",
    question: {
      mr: "[संकीर्ण 5 Q1(4) — अधिकृत बोर्ड MCQ] एका रेषेने X-अक्षाच्या धन दिशेशी 30° चा कोन केला आहे, म्हणून त्या रेषेचा चढ .......... आहे.",
      semi: "[Problem Set 5 Q1(4) — Official Board MCQ] A line makes an angle of 30° with positive X-axis. Slope of the line is:",
      en: "[Problem Set 5 Q1(4) — Official Board MCQ] A line makes an angle of 30° with the positive X-axis. Its slope is:",
    },
    options: [
      { latex: "\\frac{1}{2}", label: "1/2", correct: false },
      { latex: "\\frac{\\sqrt{3}}{2}", label: "√3/2", correct: false },
      { latex: "\\frac{1}{\\sqrt{3}}", label: "1/√3", correct: true },
      { latex: "\\sqrt{3}", label: "√3", correct: false },
    ],
    explanation: {
      mr: "m = tan 30° = 1/√3!",
      semi: "Using m = tan θ: tan 30° = 1/√3!",
      en: "Slope m = tan 30° = 1/√3.",
    },
    explanationLatex: "m = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}",
  },
  {
    id: "coo3-q2",
    question: {
      mr: "[पान 118, 120 नियम] Y-अक्षाचा किंवा Y-अक्षाला समांतर असणाऱ्या कोणत्याही रेषेचा चढ किती असतो?",
      semi: "[Text pp. 118, 120 Rule] What is the slope of Y-axis or any line parallel to Y-axis?",
      en: "[Text pp. 118, 120 Rule] Slope of Y-axis and of any line parallel to Y-axis is:",
    },
    options: [
      { label: "0", correct: false },
      { label: "1", correct: false },
      { label: "काढता येत नाही (Undefined)", correct: true },
      { label: "-1", correct: false },
    ],
    explanation: {
      mr: "x₂ − x₁ = 0 येत असल्याने शून्याने भाग देता येत नाही; म्हणून Y-अक्ष व समांतर रेषांचा चढ काढता येत नाही!",
      semi: "Because x₂ − x₁ = 0 and division by 0 is impossible, slope CANNOT be determined!",
      en: "Division by zero (x₂ − x₁ = 0) is undefined, so slope cannot be determined.",
    },
    explanationLatex: "m = \\frac{y_2 - y_1}{0} \\implies \\text{Cannot be determined}",
  },
  {
    id: "coo3-q3",
    question: {
      mr: "[सरावसंच 5.3 Q1(2) आधारित] X-अक्षाच्या धन दिशेशी 60° कोन करणाऱ्या रेषेचा चढ कोणता?",
      semi: "[Set 5.3 Q1(2) Check] Slope of a line making 60° with the positive X-axis is:",
      en: "[Set 5.3 Q1(2) Check] Find slope if angle with +X axis is 60°:",
    },
    options: [
      { latex: "1", label: "1", correct: false },
      { latex: "\\sqrt{3}", label: "√3", correct: true },
      { latex: "\\frac{1}{\\sqrt{3}}", label: "1/√3", correct: false },
      { latex: "0", label: "0", correct: false },
    ],
    explanation: {
      mr: "m = tan 60° = √3!",
      semi: "m = tan 60° = √3!",
      en: "Using m = tan θ: m = tan 60° = √3.",
    },
    explanationLatex: "m = \\tan 60^\\circ = \\sqrt{3}",
  },
  {
    id: "coo3-q4",
    question: {
      mr: "[सरावसंच 5.3 Q2(2) आधारित] P(-3, 1) आणि Q(5, -2) मधून जाणाऱ्या रेषेचा चढ कोणता?",
      semi: "[Set 5.3 Q2(2) Check] Slope of line passing through P(-3, 1) and Q(5, -2):",
      en: "[Set 5.3 Q2(2) Check] Slope of line PQ for P(-3, 1) and Q(5, -2) is:",
    },
    options: [
      { latex: "\\frac{3}{8}", label: "3/8", correct: false },
      { latex: "-\\frac{3}{8}", label: "-3/8", correct: true },
      { latex: "-\\frac{1}{2}", label: "-1/2", correct: false },
      { latex: "\\frac{8}{3}", label: "8/3", correct: false },
    ],
    explanation: {
      mr: "(-2 − 1) / (5 − (-3)) = -3 / 8!",
      semi: "(-2 − 1)/(5 + 3) = -3/8!",
      en: "m = (-2 - 1)/(5 - (-3)) = -3/8.",
    },
    explanationLatex: "m = \\frac{-2 - 1}{5 - (-3)} = -\\frac{3}{8}",
  },
  {
    id: "coo3-q5",
    question: {
      mr: "[सरावसंच 5.3 Q7 आधारित] B(k, -5) आणि C(1, 2) रेषेचा चढ 7 असल्यास k ची किंमत किती?",
      semi: "[Set 5.3 Q7 Check] If slope of line through B(k, -5) & C(1, 2) is 7, then k = ?",
      en: "[Set 5.3 Q7 Check] If slope of BC joining B(k, -5) and C(1, 2) is 7, find k:",
    },
    options: [
      { label: "-1", correct: false },
      { label: "0", correct: true },
      { label: "2", correct: false },
      { label: "7", correct: false },
    ],
    explanation: {
      mr: "(2 − (-5)) / (1 − k) = 7 ⇒ 7/(1−k) = 7 ⇒ 1 − k = 1 ⇒ k = 0!",
      semi: "7/(1 − k) = 7 ⇒ 1 − k = 1 ⇒ k = 0!",
      en: "7 / (1 − k) = 7 ⇒ 1 − k = 1 ⇒ k = 0.",
    },
    explanationLatex: "\\frac{7}{1 - k} = 7 \\implies k = 0",
  },
  {
    id: "coo3-q6",
    question: {
      mr: "[पान 119 प्रमेय] दोन समांतर रेषांच्या चढांमधील संबंध कोणता असतो?",
      semi: "[Text p. 119 Theorem] What is true about the slopes of any two non-vertical parallel lines?",
      en: "[Text p. 119 Theorem] Which relation holds for slopes m₁, m₂ of two parallel lines?",
    },
    options: [
      { latex: "m_1 + m_2 = 0", label: "m₁ + m₂ = 0", correct: false },
      { latex: "m_1 \\cdot m_2 = -1", label: "m₁ · m₂ = -1", correct: false },
      { latex: "m_1 = m_2", label: "m₁ = m₂", correct: true },
      { latex: "m_1 - m_2 = 1", label: "m₁ − m₂ = 1", correct: false },
    ],
    explanation: {
      mr: "समांतर रेषा X-अक्षाच्या धन दिशेशी समान कोन θ करतात, म्हणून त्यांचे चढ समान असतात (m₁ = m₂)!",
      semi: "Parallel lines make equal angle θ with +X axis ⇒ tan θ₁ = tan θ₂ ⇒ m₁ = m₂!",
      en: "Corresponding angles with the X-axis are equal ⇒ equal tangents ⇒ m₁ = m₂.",
    },
    explanationLatex: "l \\parallel t \\iff m_l = m_t",
  },
];
