import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type PythagorasM3Mode =
  | "acute"
  | "obtuse"
  | "apollonius"
  | "rect-interior";

export interface PythagorasM3Problem {
  id: string;
  code: string;
  category: "ps22" | "examples";
  marks: 2 | 3 | 4;
  presetMode: PythagorasM3Mode;
  presetShift: number; // -1.1 to 1.1
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const PYTHAGORAS_M3_CONCEPTS: (ConceptStep & {
  linkedMode?: PythagorasM3Mode;
})[] = [
  {
    id: "acute-angle-relation",
    linkedMode: "acute",
    title: {
      mr: "पायरी १: लघुकोनासमोरील बाजूचा संबंध (पान 40, उदा. 1)",
      semi: "Step 1: Side Opposite Acute Angle — Minus Sign (Page 40)",
      en: "Step 1: Side Opposite an Acute Angle (Page 40)",
    },
    body: {
      mr: "△ABC मध्ये ∠C लघुकोन असेल व रेख AD ⊥ रेख BC काढली (B-D-C), तर लघुकोनासमोरील बाजू AB चा वर्ग हा BC² + AC² पेक्षा 2BC·DC ने कमी असतो (वजा चिन्ह!). यातूनच पुढे कोसाइन नियम व अपोलोनियस प्रमेय तयार होते.",
      semi: "∠C हा Acute (लघुकोन) असेल तर समोरील बाजू AB² = BC² + AC² − 2BC × DC (नेहमी वजा चिन्ह लक्षात ठेवा!).",
      en: "When ∠C is acute and AD ⊥ BC, the square of side AB opposite ∠C is AB² = BC² + AC² − 2BC × DC (notice the minus sign).",
    },
    formulas: [
      {
        latex:
          "AB^2 = BC^2 + AC^2 - 2BC \\times DC\\qquad (c^2 = a^2 + b^2 - 2ax)",
      },
    ],
  },
  {
    id: "obtuse-angle-relation",
    linkedMode: "obtuse",
    title: {
      mr: "पायरी २: विशालकोनासमोरील बाजूचा संबंध (पान 40–41, उदा. 2)",
      semi: "Step 2: Side Opposite Obtuse Angle — Plus Sign (Pages 40–41)",
      en: "Step 2: Side Opposite an Obtuse Angle (Pages 40–41)",
    },
    body: {
      mr: "△ABC मध्ये ∠ACB विशालकोन असेल व बाजू BC वाढवून AD ⊥ BC काढली (D-C-B), तर विशालकोनासमोरील बाजू AB चा वर्ग हा BC² + AC² पेक्षा 2BC·CD ने अधिक असतो (अधिक चिन्ह!).",
      semi: "∠ACB हा Obtuse (विशालकोन) असेल तर लंब बाहेर पडतो (D-C-B) आणि सूत्रामध्ये +2BC × CD येते!",
      en: "When ∠ACB is obtuse and AD ⊥ BC extended (D-C-B), AB² = BC² + AC² + 2BC × CD (plus sign).",
    },
    formulas: [
      {
        latex:
          "AB^2 = BC^2 + AC^2 + 2BC \\times CD\\qquad (c^2 = a^2 + b^2 + 2ax)",
      },
    ],
  },
  {
    id: "apollonius-theorem",
    linkedMode: "apollonius",
    title: {
      mr: "पायरी ३: अपोलोनियसचे प्रमेय (Apollonius’ Theorem — पान 41)",
      semi: "Step 3: Apollonius’ Theorem — AB² + AC² = 2AM² + 2BM² (Page 41)",
      en: "Step 3: Apollonius’ Theorem — Sides & Median Relation (Page 41)",
    },
    body: {
      mr: "△ABC मध्ये बिंदू M हा बाजू BC चा मध्यबिंदू असेल (AM ही मध्यगा), तर AB² + AC² = 2AM² + 2BM². सिद्धतेत ∠AMB विशालकोन (+2BM·MD) व ∠AMC लघुकोन (−2BM·MD) यांची बेरीज करताच मधली पदे रद्द होतात!",
      semi: "मध्यगा AM दिलेली असल्यास नेहमी अपोलोनियसचे प्रमेय लावा: AB² + AC² = 2AM² + 2BM² (किंवा 2MC²)!",
      en: "If M is midpoint of side BC (median AM), AB² + AC² = 2AM² + 2BM². Adding obtuse △AMB and acute △AMC cancels ±2BM·MD cleanly.",
    },
    formulas: [
      {
        latex: "AB^2 + AC^2 = 2AM^2 + 2BM^2\\qquad (BM = MC = \\tfrac{1}{2}BC)",
      },
      {
        latex:
          "\\text{Proof: } (AM^2+MB^2+2BM\\cdot MD) + (AM^2+MB^2-2BM\\cdot MD) = 2AM^2 + 2BM^2",
      },
    ],
    note: {
      mr: "जर AM ⊥ BC असेल तर समद्विभुज त्रिकोणात ∠AMB = ∠AMC = 90° घेऊन थेट पायथागोरसने सिद्ध होते!",
      semi: "Exam Favorite: Practice Set 2.2 मधील सर्व प्रश्न व PS 2 चे Q6, Q9, Q12, Q17★, Q18 या सूत्रावरच आहेत!",
      en: "High Yield: Solves all of Set 2.2 plus Problem Set 2 Q6, Q9, Q12, Q17★, Q18.",
    },
  },
  {
    id: "rect-and-rhombus",
    linkedMode: "rect-interior",
    title: {
      mr: "पायरी ४: समभुज चौकोन (उदा. 2) व आयतातील बिंदू T (2.2 Q5★)",
      semi: "Step 4: Rhombus Diagonals & Rectangle Interior Point T (Set 2.2 Q5★)",
      en: "Step 4: Rhombus & Rectangle Interior Point Theorems",
    },
    body: {
      mr: "समभुज चौकोनाचे कर्ण परस्परांना दुभागतात ⇒ चारही बाजूंच्या वर्गांची बेरीज = दोन्ही कर्णांच्या वर्गांची बेरीज! तसेच आयत PQRS च्या अंतर्भागात कोणताही बिंदू T असल्यास समोरासमोरील शिरोबिंदूंच्या अंतराच्या वर्गांची बेरीज समान असते: TS² + TQ² = TP² + TR²!",
      semi: "1) समभुज चौकोन: ∑Side² = d₁² + d₂²!  2) आयत PQRS मध्ये आतील कोणत्याही बिंदू T साठी TS² + TQ² = TP² + TR²!",
      en: "1) In a rhombus, sum of squares of 4 sides = PR² + QS². 2) For any point T inside rectangle PQRS, TS² + TQ² = TP² + TR²!",
    },
    formulas: [
      {
        latex: "PS^2 + SR^2 + QR^2 + PQ^2 = PR^2 + QS^2\\;\\text{(Rhombus)}",
      },
      {
        latex: "TS^2 + TQ^2 = TP^2 + TR^2\\;\\text{(Rectangle Interior } T\\text{)}",
      },
    ],
  },
];

export const PYTHAGORAS_M3_PROBLEMS: PythagorasM3Problem[] = [
  // ================= PRACTICE SET 2.2 (All 5 Qs, Page 43) =================
  {
    id: "ps22-q1",
    code: "2.2 • Q1",
    category: "ps22",
    marks: 2,
    presetMode: "apollonius",
    presetShift: 0.45,
    prompt: {
      mr: "सरावसंच 2.2 (1): △PQR मध्ये बिंदू S हा बाजू QR चा मध्यबिंदू आहे. जर PQ = 11, PR = 17, PS = 13 तर QR ची लांबी काढा.",
      semi: "Set 2.2 Q1: S midpoint of QR, PQ = 11, PR = 17, median PS = 13 → Find QR.",
      en: "In △PQR, point S is the midpoint of side QR. If PQ = 11, PR = 17, PS = 13, find QR.",
    },
    statementLatex: "PQ = 11,\\; PR = 17,\\; PS = 13 \\;(\\text{median})",
    steps: [
      {
        hint: {
          mr: "पायरी १: अपोलोनियसच्या प्रमेयानुसार PQ² + PR² = 2PS² + 2QS².",
          semi: "Step 1: By Apollonius Theorem: 11² + 17² = 2(13²) + 2QS².",
          en: "By Apollonius' theorem: PQ² + PR² = 2PS² + 2QS².",
        },
        latex: "121 + 289 = 2(169) + 2QS^2 \\implies 410 = 338 + 2QS^2",
      },
      {
        hint: {
          mr: "पायरी २: 2QS² = 410 − 338 = 72 ⇒ QS² = 36 ⇒ QS = 6; म्हणून QR = 2 × QS = 12!",
          semi: "Step 2: 2QS² = 72 ⇒ QS² = 36 ⇒ QS = 6 ⇒ QR = 2 × 6 = 12!",
          en: "2QS² = 72 ⇒ QS² = 36 ⇒ QS = 6 ⇒ QR = 2 × QS = 12.",
        },
        latex: "QS = 6 \\implies QR = 2 \\times 6 = 12",
      },
    ],
    answerLatex: "QR = 12",
  },
  {
    id: "ps22-q2",
    code: "2.2 • Q2",
    category: "ps22",
    marks: 3,
    presetMode: "apollonius",
    presetShift: -0.35,
    prompt: {
      mr: "सरावसंच 2.2 (2): △ABC मध्ये AB = 10, AC = 7, BC = 9 तर बिंदू C मधून बाजू AB वर काढलेल्या मध्यगेची लांबी किती?",
      semi: "Set 2.2 Q2: AB = 10, AC = 7, BC = 9 → Length of median from C to side AB?",
      en: "In △ABC, AB = 10, AC = 7, BC = 9; find the length of the median drawn from C to AB.",
    },
    statementLatex:
      "\\text{Let } CM \\text{ be median on } AB \\implies AM = \\frac{10}{2} = 5",
    steps: [
      {
        hint: {
          mr: "पायरी १: मध्यगा CM साठी अपोलोनियस प्रमेय: AC² + BC² = 2CM² + 2AM².",
          semi: "Step 1: Apollonius for median CM: 7² + 9² = 2CM² + 2(5²).",
          en: "By Apollonius theorem: AC² + BC² = 2CM² + 2AM².",
        },
        latex: "49 + 81 = 2CM^2 + 2(25) \\implies 130 = 2CM^2 + 50",
      },
      {
        hint: {
          mr: "पायरी २: 2CM² = 80 ⇒ CM² = 40 ⇒ CM = √(4 × 10) = 2√10!",
          semi: "Step 2: 2CM² = 80 ⇒ CM² = 40 ⇒ CM = 2√10!",
          en: "2CM² = 80 ⇒ CM² = 40 ⇒ CM = √40 = 2√10.",
        },
        latex: "CM = \\sqrt{40} = 2\\sqrt{10}",
      },
    ],
    answerLatex: "\\text{Median } CM = 2\\sqrt{10}",
  },
  {
    id: "ps22-q3",
    code: "2.2 • Q3",
    category: "ps22",
    marks: 4,
    presetMode: "apollonius",
    presetShift: -0.55,
    prompt: {
      mr: "सरावसंच 2.2 (3) (Fig. 2.28): रेख PS ही △PQR ची मध्यगा व PT ⊥ QR तर सिद्ध करा: (1) PR² = PS² + QR·ST + (QR/2)² आणि (2) PQ² = PS² − QR·ST + (QR/2)².",
      semi: "Set 2.2 Q3 (Fig. 2.28): Median PS & PT ⊥ QR ⇒ Prove both (1) Obtuse PR² & (2) Acute PQ² identities.",
      en: "In Fig. 2.28, PS is median and PT ⊥ QR. Prove (1) PR² = PS² + QR·ST + (QR/2)² and (2) PQ² = PS² − QR·ST + (QR/2)².",
    },
    statementLatex: "QS = SR = \\frac{QR}{2},\\; \\angle PSR \\text{ obtuse},\\; \\angle PSQ \\text{ acute}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (PR²): △PSR मध्ये ∠PSR विशालकोन व PT ⊥ SR (वाढवलेली) ⇒ PR² = PS² + SR² + 2·SR·ST. येथे SR = QR/2 घाला!",
          semi: "Step 1 (Obtuse △PSR): PR² = PS² + SR² + 2·SR·ST; sub SR = QR/2 (notice 2·(QR/2)·ST = QR·ST!).",
          en: "In obtuse △PSR: PR² = PS² + SR² + 2·SR·ST. Put SR = QR/2 ⇒ 2(QR/2)ST = QR·ST!",
        },
        latex: "PR^2 = PS^2 + \\left(\\frac{QR}{2}\\right)^2 + 2\\left(\\frac{QR}{2}\\right)ST = PS^2 + QR\\cdot ST + \\left(\\frac{QR}{2}\\right)^2",
      },
      {
        hint: {
          mr: "पायरी २ (PQ²): △PSQ मध्ये ∠PSQ लघुकोन व PT ⊥ QS ⇒ PQ² = PS² + QS² − 2·QS·ST. येथे QS = QR/2 घाला!",
          semi: "Step 2 (Acute △PSQ): PQ² = PS² + QS² − 2·QS·ST; sub QS = QR/2 ⇒ PQ² = PS² − QR·ST + (QR/2)²!",
          en: "In acute △PSQ: PQ² = PS² + QS² − 2·QS·ST. Put QS = QR/2 ⇒ PQ² = PS² − QR·ST + (QR/2)².",
        },
        latex: "PQ^2 = PS^2 + \\left(\\frac{QR}{2}\\right)^2 - 2\\left(\\frac{QR}{2}\\right)ST = PS^2 - QR\\cdot ST + \\left(\\frac{QR}{2}\\right)^2",
      },
    ],
    answerLatex: "\\text{Both Identities (1) and (2) Proved!}",
  },
  {
    id: "ps22-q4",
    code: "2.2 • Q4",
    category: "ps22",
    marks: 2,
    presetMode: "apollonius",
    presetShift: 0.3,
    prompt: {
      mr: "सरावसंच 2.2 (4) (Fig. 2.29): △ABC च्या बाजू BC चा M हा मध्यबिंदू आहे. जर AB² + AC² = 290 सेमी², AM = 8 सेमी तर BC काढा.",
      semi: "Set 2.2 Q4: AB² + AC² = 290 sq.cm, median AM = 8 cm → Find BC.",
      en: "In Fig. 2.29, M is midpoint of BC. If AB² + AC² = 290 sq.cm and AM = 8 cm, find BC.",
    },
    statementLatex: "AB^2 + AC^2 = 290,\\; AM = 8\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: अपोलोनियसच्या प्रमेयानुसार 290 = 2(8²) + 2BM² ⇒ 290 = 128 + 2BM².",
          semi: "Step 1: 290 = 2(64) + 2BM² ⇒ 2BM² = 162 ⇒ BM² = 81.",
          en: "By Apollonius theorem: 290 = 2(8²) + 2BM² ⇒ 2BM² = 162 ⇒ BM² = 81.",
        },
        latex: "2BM^2 = 290 - 128 = 162 \\implies BM^2 = 81 \\implies BM = 9\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: BC = 2 × BM = 2 × 9 = 18 सेमी!",
          semi: "Step 2: BC = 2 × 9 = 18 cm!",
          en: "Since M is midpoint, BC = 2 × BM = 18 cm.",
        },
        latex: "BC = 2 \\times 9 = 18\\text{ cm}",
      },
    ],
    answerLatex: "BC = 18\\text{ cm}",
  },
  {
    id: "ps22-q5",
    code: "2.2 • Q5★",
    category: "ps22",
    marks: 4,
    presetMode: "rect-interior",
    presetShift: -0.35,
    prompt: {
      mr: "सरावसंच 2.2 (5★) (Fig. 2.30): आयत PQRS च्या अंतर्भागात T बिंदू आहे (A-T-B, AB || SR काढल्यास), सिद्ध करा TS² + TQ² = TP² + TR².",
      semi: "Set 2.2 Q5★ (4 Marks HOTS): Interior point T of rectangle PQRS ⇒ Prove TS² + TQ² = TP² + TR².",
      en: "In Fig. 2.30, point T is inside rectangle PQRS (draw seg AB || SR, A-T-B). Prove TS² + TQ² = TP² + TR².",
    },
    statementLatex: "AB \\parallel SR \\implies AS = BR,\\; AP = BQ,\\; \\angle A = \\angle B = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: डावी बाजू (TS² + TQ²): काटकोन △TAS व △TBQ मध्ये पायथागोरसने TS² = AT² + AS² आणि TQ² = BT² + BQ².",
          semi: "Step 1 (LHS): Right △TAS and △TBQ give TS² + TQ² = AT² + AS² + BT² + BQ².",
          en: "In △TAS & △TBQ: TS² = AT² + AS², TQ² = BT² + BQ².",
        },
        latex: "TS^2 + TQ^2 = AT^2 + AS^2 + BT^2 + BQ^2 \\quad\\text{...(I)}",
      },
      {
        hint: {
          mr: "पायरी २: आयतामुळे AS = BR आणि BQ = AP आहे! या किमती (I) मध्ये ठेवताच TR² + TP² मिळते!",
          semi: "Step 2: Substitute AS = BR & BQ = AP: (AT² + AP²) + (BT² + BR²) = TP² + TR²!",
          en: "Since PQBA & ASRB are rectangles, AS = BR & BQ = AP. Regrouping gives (AT² + AP²) + (BT² + BR²) = TP² + TR²!",
        },
        latex: "(AT^2 + AP^2) + (BT^2 + BR^2) = TP^2 + TR^2",
      },
    ],
    answerLatex: "\\text{Proved: } TS^2 + TQ^2 = TP^2 + TR^2",
  },

  // ================= SOLVED EXAMPLES (Pages 40–42) =================
  {
    id: "ex-22-acute",
    code: "Acute Ex. 1 (p.40)",
    category: "examples",
    marks: 3,
    presetMode: "acute",
    presetShift: 0.45,
    prompt: {
      mr: "उदा. (1) पान 40 कृती (Fig. 2.23): △ABC मध्ये ∠C लघुकोन व AD ⊥ BC तर चौकटी भरून AB² = BC² + AC² − 2BC·DC सिद्ध करा.",
      semi: "Solved Ex. 1 Activity (Page 40): ∠C acute, AD ⊥ BC → Fill boxes to prove AB² = BC² + AC² − 2BC·DC.",
      en: "In Fig. 2.23, ∠C is acute and AD ⊥ BC. Complete boxes to prove AB² = BC² + AC² − 2BC·DC.",
    },
    statementLatex: "BD = a - x,\\; c^2 = (a-x)^2 + \\boxed{p^2},\\; b^2 = p^2 + \\boxed{x^2}",
    steps: [
      {
        hint: {
          mr: "पायरी १: c² = a² − 2ax + x² + [p²] (I) आणि p² = b² − [x²] (II).",
          semi: "Step 1: Boxes: c² = (a−x)² + [p²], so p² = b² − [x²].",
          en: "In △ADB: c² = (a−x)² + p² = a²−2ax+x²+p² (I). In △ADC: b² = p²+x² ⇒ p² = b²−x² (II).",
        },
        latex: "c^2 = a^2 - 2ax + x^2 + (b^2 - x^2) = a^2 + b^2 - 2ax",
      },
    ],
    answerLatex: "AB^2 = BC^2 + AC^2 - 2BC \\times DC",
  },
  {
    id: "ex-22-obtuse",
    code: "Obtuse Ex. 2 (p.40)",
    category: "examples",
    marks: 3,
    presetMode: "obtuse",
    presetShift: 0.55,
    prompt: {
      mr: "उदा. (2) पान 40–41 (Fig. 2.24): △ABC मध्ये ∠ACB विशालकोन व AD ⊥ BC तर सिद्ध करा AB² = BC² + AC² + 2BC·CD.",
      semi: "Solved Ex. 2 (Pages 40–41): ∠ACB obtuse, AD ⊥ BC → Prove AB² = BC² + AC² + 2BC·CD.",
      en: "In Fig. 2.24, ∠ACB is obtuse and AD ⊥ BC. Prove AB² = BC² + AC² + 2BC·CD.",
    },
    statementLatex: "DB = a + x,\\; c^2 = (a+x)^2 + p^2,\\; p^2 = b^2 - x^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: (I) मध्ये p² = b² − x² ठेवल्यास +x² व −x² रद्द होऊन c² = a² + 2ax + b² मिळते.",
          semi: "Step 1: Substitute p² = b² − x² into c² = a² + 2ax + x² + p² ⇒ x² cancels!",
          en: "Substituting p² = b² − x² gives c² = a² + 2ax + x² + b² − x² = a² + b² + 2ax.",
        },
        latex: "AB^2 = BC^2 + AC^2 + 2BC \\times CD",
      },
    ],
    answerLatex: "AB^2 = BC^2 + AC^2 + 2BC \\times CD",
  },
  {
    id: "ex-22-1",
    code: "Ex. 1 (p.41)",
    category: "examples",
    marks: 2,
    presetMode: "apollonius",
    presetShift: 0.4,
    prompt: {
      mr: "उदा. (1) पान 41–42 (Fig. 2.26): △PQR मध्ये रेख PM मध्यगा, PM = 9 आणि PQ² + PR² = 290 तर QR काढा.",
      semi: "Solved Ex. 1 (Pages 41–42): PM = 9, PQ² + PR² = 290 → Find QR.",
      en: "In Fig. 2.26, seg PM is median of △PQR. If PM = 9 and PQ² + PR² = 290, find QR.",
    },
    statementLatex: "290 = 2(9^2) + 2QM^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: 290 = 162 + 2QM² ⇒ 2QM² = 128 ⇒ QM² = 64 ⇒ QM = 8; म्हणून QR = 2 × 8 = 16!",
          semi: "Step 1: 2QM² = 128 ⇒ QM = 8 ⇒ QR = 16!",
          en: "2QM² = 290 − 162 = 128 ⇒ QM = 8 ⇒ QR = 2 × 8 = 16.",
        },
        latex: "QM = 8 \\implies QR = 2 \\times 8 = 16",
      },
    ],
    answerLatex: "QR = 16",
  },
  {
    id: "ex-22-2",
    code: "Ex. 2 Rhombus",
    category: "examples",
    marks: 3,
    presetMode: "apollonius",
    presetShift: 0.0,
    prompt: {
      mr: "उदा. (2) पान 42 (Fig. 2.27): समभुज चौकोनाच्या बाजूंच्या वर्गांची बेरीज त्याच्या कर्णांच्या वर्गांच्या बेरजेइतकी असते, हे सिद्ध करा.",
      semi: "Solved Ex. 2 (Page 42): Prove sum of squares of sides of rhombus equals sum of squares of diagonals.",
      en: "Prove that the sum of the squares of the diagonals of a rhombus equals the sum of the squares of its sides.",
    },
    statementLatex: "\\text{Rhombus diagonals bisect at } T \\implies RT = PT,\\; ST = QT",
    steps: [
      {
        hint: {
          mr: "पायरी १: △PQS व △QRS मध्ये अनुक्रमे PT व RT मध्यगा: PQ²+PS² = 2PT²+2QT² (I) व QR²+SR² = 2RT²+2QT² (II).",
          semi: "Step 1: Apply Apollonius to both triangles: (I) 2PT²+2QT² & (II) 2RT²+2QT².",
          en: "By Apollonius in △PQS & △RQS: PQ²+PS² = 2PT²+2QT² and QR²+SR² = 2RT²+2QT².",
        },
        latex: "\\sum \\text{Sides}^2 = 2(PT^2 + RT^2) + 4QT^2",
      },
      {
        hint: {
          mr: "पायरी २: RT = PT असल्याने 4PT² + 4QT² = (2PT)² + (2QT)² = PR² + QS² सिद्ध!",
          semi: "Step 2: Using RT = PT gives 4PT² + 4QT² = PR² + QS²!",
          en: "Since RT = PT, sum = 4PT² + 4QT² = (2PT)² + (2QT)² = PR² + QS².",
        },
        latex: "= (2PT)^2 + (2QT)^2 = PR^2 + QS^2",
      },
    ],
    answerLatex: "PS^2 + SR^2 + QR^2 + PQ^2 = PR^2 + QS^2",
  },
];

export const PYTHAGORAS_M3_QUIZ: TrigQuizQuestion[] = [
  {
    id: "pyth3-q1",
    question: {
      mr: "△PQR मध्ये S हा QR चा मध्यबिंदू, PQ = 11, PR = 17, PS = 13 तर QR किती? (सरावसंच 2.2 Q1)",
      semi: "Set 2.2 Q1: PQ=11, PR=17, median PS=13 ⇒ QR = ?",
      en: "In △PQR, S is midpoint of QR, PQ=11, PR=17, PS=13. Find QR:",
    },
    options: [
      { label: "12", correct: true },
      { label: "6", correct: false },
      { label: "14", correct: false },
      { label: "18", correct: false },
    ],
    explanation: {
      mr: "11²+17² = 410 = 2(169)+2QS² ⇒ 2QS² = 72 ⇒ QS = 6 ⇒ QR = 12!",
      semi: "QS² = 36 ⇒ QS = 6 ⇒ QR = 12!",
      en: "410 = 338 + 2QS² ⇒ QS = 6 ⇒ QR = 12.",
    },
    explanationLatex: "2QS^2 = 72 \\implies QS = 6 \\implies QR = 12",
  },
  {
    id: "pyth3-q2",
    question: {
      mr: "△ABC मध्ये M हा BC चा मध्यबिंदू, AB² + AC² = 290 सेमी² व AM = 8 सेमी तर BC किती? (सरावसंच 2.2 Q4)",
      semi: "Set 2.2 Q4: AB² + AC² = 290 sq.cm, median AM = 8 cm ⇒ BC = ?",
      en: "Set 2.2 Q4: AB² + AC² = 290 sq.cm and median AM = 8 cm ⇒ BC =",
    },
    options: [
      { label: "18 cm", correct: true },
      { label: "9 cm", correct: false },
      { label: "16 cm", correct: false },
      { label: "12 cm", correct: false },
    ],
    explanation: {
      mr: "290 = 2(64) + 2BM² ⇒ 2BM² = 162 ⇒ BM = 9 ⇒ BC = 18 सेमी!",
      semi: "BM² = 81 ⇒ BM = 9 ⇒ BC = 18 cm!",
      en: "2BM² = 290 − 128 = 162 ⇒ BM = 9 ⇒ BC = 18 cm.",
    },
    explanationLatex: "BM = \\sqrt{81} = 9 \\implies BC = 18\\text{ cm}",
  },
  {
    id: "pyth3-q3",
    question: {
      mr: "△ABC मध्ये AB = 10, AC = 7, BC = 9 तर C मधून AB वर काढलेल्या मध्यगेची लांबी किती? (सरावसंच 2.2 Q2)",
      semi: "Set 2.2 Q2: AB=10, AC=7, BC=9 ⇒ Median CM = ?",
      en: "Set 2.2 Q2: In △ABC, AB = 10, AC = 7, BC = 9. Median from C to AB =",
    },
    options: [
      { label: "2√10", latex: "2\\sqrt{10}", correct: true },
      { label: "4√10", latex: "4\\sqrt{10}", correct: false },
      { label: "√45", latex: "\\sqrt{45}", correct: false },
      { label: "8", correct: false },
    ],
    explanation: {
      mr: "7² + 9² = 130 = 2CM² + 2(5²) ⇒ 2CM² = 80 ⇒ CM = √40 = 2√10!",
      semi: "130 − 50 = 80 = 2CM² ⇒ CM² = 40 ⇒ CM = 2√10!",
      en: "7²+9² = 2CM²+2(5²) ⇒ CM² = 40 ⇒ CM = 2√10.",
    },
    explanationLatex: "CM^2 = \\frac{130 - 50}{2} = 40 \\implies CM = 2\\sqrt{10}",
  },
  {
    id: "pyth3-q4",
    question: {
      mr: "△ABC मध्ये ∠C विशालकोन व AD ⊥ BC (D-C-B) असल्यास अचूक सूत्र कोणते?",
      semi: "If ∠ACB is obtuse and AD ⊥ BC extended, which formula holds?",
      en: "In △ABC, ∠ACB is obtuse and AD ⊥ BC extended. Which relation holds?",
    },
    options: [
      { label: "AB² = BC² + AC² + 2BC·CD", latex: "AB^2 = BC^2 + AC^2 + 2BC\\cdot CD", correct: true },
      { label: "AB² = BC² + AC² − 2BC·CD", latex: "AB^2 = BC^2 + AC^2 - 2BC\\cdot CD", correct: false },
      { label: "AB² = BC² + AC²", latex: "AB^2 = BC^2 + AC^2", correct: false },
      { label: "AB² = 2BC² + 2AC²", latex: "AB^2 = 2BC^2 + 2AC^2", correct: false },
    ],
    explanation: {
      mr: "विशालकोनासमोरील बाजूच्या वर्गामध्ये नेहमी अधिक (+2BC·CD) चिन्ह येते!",
      semi: "Obtuse = Plus (+2BC·CD); Acute = Minus (−2BC·DC)!",
      en: "Obtuse angle adds +2BC·CD (whereas acute subtracts 2BC·DC).",
    },
    explanationLatex: "AB^2 = BC^2 + AC^2 + 2BC \\times CD",
  },
  {
    id: "pyth3-q5",
    question: {
      mr: "आयत PQRS च्या अंतर्भागात T बिंदू असून TP = 6, TR = 7, TS = 2 तर TQ किती? (2.2 Q5★ उपयोजन)",
      semi: "Set 2.2 Q5★ Application: Inside rectangle PQRS, TP = 6, TR = 7, TS = 2 ⇒ TQ = ?",
      en: "Point T lies inside rectangle PQRS. If TP = 6, TR = 7 and TS = 2, find TQ:",
    },
    options: [
      { label: "9", correct: true },
      { label: "11", correct: false },
      { label: "5", correct: false },
      { label: "√85", latex: "\\sqrt{85}", correct: false },
    ],
    explanation: {
      mr: "TS² + TQ² = TP² + TR² ⇒ 2² + TQ² = 6² + 7² = 36 + 49 = 85 ⇒ TQ² = 81 ⇒ TQ = 9!",
      semi: "4 + TQ² = 36 + 49 = 85 ⇒ TQ² = 81 ⇒ TQ = 9!",
      en: "TS² + TQ² = TP² + TR² ⇒ 4 + TQ² = 36 + 49 = 85 ⇒ TQ² = 81 ⇒ TQ = 9.",
    },
    explanationLatex: "TQ^2 = 6^2 + 7^2 - 2^2 = 81 \\implies TQ = 9",
  },
  {
    id: "pyth3-q6",
    question: {
      mr: "समभुज चौकोन PQRS मध्ये कर्ण 12 व 16 असल्यास चारही बाजूंच्या वर्गांची बेरीज किती?",
      semi: "Solved Ex. 2 Pattern: Rhombus diagonals 12 & 16 ⇒ Sum of squares of 4 sides?",
      en: "For a rhombus with diagonals 12 and 16, sum of squares of its 4 sides is:",
    },
    options: [
      { label: "400", correct: true },
      { label: "200", correct: false },
      { label: "100", correct: false },
      { label: "28", correct: false },
    ],
    explanation: {
      mr: "चारही बाजूंच्या वर्गांची बेरीज = d₁² + d₂² = 12² + 16² = 144 + 256 = 400!",
      semi: "∑Side² = 12² + 16² = 144 + 256 = 400!",
      en: "Sum of squares of sides = 12² + 16² = 144 + 256 = 400.",
    },
    explanationLatex: "12^2 + 16^2 = 144 + 256 = 400",
  },
];
