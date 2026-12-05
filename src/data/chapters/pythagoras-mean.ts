import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type PythagorasM2Mode =
  | "right-sim"
  | "geom-mean"
  | "pyth-proof"
  | "converse";

export interface PythagorasM2Problem {
  id: string;
  code: string;
  category: "ps21" | "examples";
  marks: 2 | 3 | 4;
  presetMode: PythagorasM2Mode;
  presetLeft: number;
  presetRight: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const PYTHAGORAS_M2_CONCEPTS: (ConceptStep & {
  linkedMode?: PythagorasM2Mode;
})[] = [
  {
    id: "right-triangle-similarity",
    linkedMode: "right-sim",
    title: {
      mr: "पायरी १: समरूपता आणि काटकोन त्रिकोण (पान 33, आकृती 2.5)",
      semi: "Step 1: Similarity & Right-Angled Triangles (Page 33)",
      en: "Step 1: Similarity of Right-Angled Triangles (Page 33)",
    },
    body: {
      mr: "काटकोन त्रिकोणात कर्णावर टाकलेल्या शिरोलंबामुळे (BD ⊥ AC) जे दोन लहान त्रिकोण तयार होतात, ते मूळ काटकोन त्रिकोणाशी व परस्परांशी समरूप असतात! प्रत्येक जोडीत एक सामाईक कोन व एक 90° कोन असल्याने AA कसोटी व संक्रामकता (Transitivity) वापरतात.",
      semi: "△ABC मध्ये ∠B=90° व BD ⊥ AC काढल्यास दोन्ही लहान त्रिकोण △ADB व △BDC मूळ △ABC शी व एकमेकांशी AA कसोटीने Similar असतात!",
      en: "In a right triangle, the altitude drawn to the hypotenuse splits it into two right triangles similar to the original triangle and to each other (by AA test + transitivity).",
    },
    formulas: [
      {
        latex:
          "\\triangle ADB \\sim \\triangle ABC,\\quad \\triangle BDC \\sim \\triangle ABC \\implies \\triangle ADB \\sim \\triangle BDC \\sim \\triangle ABC",
      },
      {
        latex: "\\angle DAB \\cong \\angle BAC\\;(\\text{Common}),\\quad \\angle ADB = \\angle ABC = 90^\\circ\\;(\\text{AA Test})",
      },
    ],
    note: {
      mr: "शिरोबिंदूंची संगती (Correspondence) अचूक ठेवा: △ADB ~ △BDC ~ △ABC!",
      semi: "Tip: Always match 90° vertex in the middle: △ADB ~ △BDC ~ △ABC!",
      en: "Important: Keep the 90° vertex aligned when writing similarity: △ADB ~ △BDC ~ △ABC.",
    },
  },
  {
    id: "theorem-geometric-mean",
    linkedMode: "geom-mean",
    title: {
      mr: "पायरी २: भूमितीमध्याचे प्रमेय (Theorem of Geometric Mean, पान 33)",
      semi: "Step 2: Theorem of Geometric Mean — QS² = PS × SR (Page 33)",
      en: "Step 2: Theorem of Geometric Mean — QS² = PS × SR (Page 33)",
    },
    body: {
      mr: "काटकोन त्रिकोणात कर्णावर काढलेला शिरोलंब (QS), त्या शिरोलंबामुळे होणाऱ्या कर्णाच्या दोन भागांचा (PS व SR) 'भूमितीमध्य' असतो! कारण △QSR ~ △PSQ मधून QS/PS = SR/QS मिळते.",
      semi: "कर्णावरील शिरोलंबाचा वर्ग हा कर्णाच्या दोन्ही तुकड्यांच्या गुणाकाराएवढा असतो: QS² = PS × SR ⇒ QS = √(PS × SR)!",
      en: "The perpendicular drawn from the 90° vertex to the hypotenuse is the geometric mean of the two hypotenuse segments it creates.",
    },
    formulas: [
      {
        latex:
          "\\triangle QSR \\sim \\triangle PSQ \\implies \\frac{QS}{PS} = \\frac{SR}{QS} \\implies QS^2 = PS \\times SR",
      },
      {
        latex: "QS = \\sqrt{PS \\times SR}",
      },
    ],
  },
  {
    id: "pythagoras-similarity-proof",
    linkedMode: "pyth-proof",
    title: {
      mr: "पायरी ३: पायथागोरसच्या प्रमेयाची सिद्धता (समरूपतेद्वारे — पान 34)",
      semi: "Step 3: Proof of Pythagoras Theorem via Similarity (Page 34)",
      en: "Step 3: Proof of Pythagoras Theorem by Similarity (Page 34)",
    },
    body: {
      mr: "रचना: बिंदू B मधून कर्ण AC वर रेख BD लंब काढा (A-D-C). समरूपतेनुसार △ABC ~ △ADB मधून AB² = AD·AC (I) आणि △ABC ~ △BDC मधून BC² = DC·AC (II) मिळते. (I) + (II) केल्यास AB² + BC² = AC(AD + DC) = AC² सिद्ध!",
      semi: "Board 3–4 Marks Proof: BD ⊥ AC काढा → (I) AB² = AD×AC आणि (II) BC² = DC×AC मिळवून त्यांची बेरीज करा: AC(AD+DC) = AC²!",
      en: "Draw BD ⊥ AC. Using △ABC ~ △ADB (AB² = AD·AC) and △ABC ~ △BDC (BC² = DC·AC), add both equations: AB² + BC² = AC(AD + DC) = AC²!",
    },
    formulas: [
      {
        latex:
          "AB^2 = AD \\times AC\\;(I),\\qquad BC^2 = DC \\times AC\\;(II)",
      },
      {
        latex:
          "AB^2 + BC^2 = AC(AD + DC) = AC \\times AC = AC^2",
      },
    ],
    note: {
      mr: "बोर्डाच्या परीक्षेत ३ ते ४ गुणांसाठी विचारली जाणारी अत्यंत महत्त्वाची सिद्धता!",
      semi: "Exam Favorite: SSC Board मध्ये सर्वाधिक वेळा विचारला जाणारा 3-Mark Proof!",
      en: "High-Yield Board Proof: Essential 3–4 mark theorem proof for SSC exams.",
    },
  },
  {
    id: "converse-pythagoras",
    linkedMode: "converse",
    title: {
      mr: "पायरी ४: पायथागोरसच्या प्रमेयाचा व्यत्यास (Converse — पान 34–35)",
      semi: "Step 4: Converse of Pythagoras Theorem (SSS Proof, Pages 34–35)",
      en: "Step 4: Converse of Pythagoras Theorem (Pages 34–35)",
    },
    body: {
      mr: "एखाद्या त्रिकोणातील एका बाजूचा वर्ग इतर दोन बाजूंच्या वर्गांच्या बेरजेइतका असेल (AC² = AB² + BC²), तर तो काटकोन त्रिकोण असतो (∠ABC = 90°). सिद्धतेसाठी AB=PQ, BC=QR, ∠Q=90° असलेला △PQR काढून बाबाबा (SSS) कसोटीने △ABC ≅ △PQR दाखवतात.",
      semi: "जर AC² = AB² + BC² असेल तर △ABC काटकोन असतो! Proof साठी बाजू PQ=AB, QR=BC व ∠Q=90° घेऊन PR=AC मिळवा ⇒ SSS ने △ABC ≅ △PQR!",
      en: "If AC² = AB² + BC² in △ABC, construct right △PQR with PQ=AB, QR=BC, ∠Q=90°. Then PR² = PQ²+QR² = AC² ⇒ △ABC ≅ △PQR (SSS) ⇒ ∠B = 90°.",
    },
    formulas: [
      {
        latex:
          "PR^2 = PQ^2 + QR^2 = AB^2 + BC^2 = AC^2 \\implies PR = AC",
      },
      {
        latex:
          "\\triangle ABC \\cong \\triangle PQR\\;(\\text{SSS}) \\implies \\angle ABC = \\angle PQR = 90^\\circ",
      },
    ],
  },
];

export const PYTHAGORAS_M2_PROBLEMS: PythagorasM2Problem[] = [
  // ================= PRACTICE SET 2.1 (Q2, Q3, Q7, Q9★) =================
  {
    id: "ps21-q2",
    code: "2.1 • Q2",
    category: "ps21",
    marks: 2,
    presetMode: "geom-mean",
    presetLeft: 9,
    presetRight: 4,
    prompt: {
      mr: "सरावसंच 2.1 (2) (Fig. 2.17): ∠MNP = 90°, रेख NQ ⊥ रेख MP, MQ = 9, QP = 4 तर NQ काढा.",
      semi: "Practice Set 2.1 Q2 (Fig. 2.17): ∠MNP=90°, NQ⊥MP, MQ=9, QP=4 → Find NQ.",
      en: "In Fig. 2.17, ∠MNP = 90°, seg NQ ⊥ seg MP, MQ = 9, QP = 4. Find NQ.",
    },
    statementLatex: "\\angle MNP = 90^\\circ,\\; NQ \\perp MP,\\; MQ = 9,\\; QP = 4",
    steps: [
      {
        hint: {
          mr: "पायरी १: भूमितीमध्याच्या प्रमेयानुसार NQ² = MQ × QP.",
          semi: "Step 1: By theorem of geometric mean: NQ² = MQ × QP.",
          en: "By theorem of geometric mean: NQ² = MQ × QP.",
        },
        latex: "NQ^2 = MQ \\times QP = 9 \\times 4 = 36",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही बाजूंचे वर्गमूळ घेऊन NQ = 6 मिळते.",
          semi: "Step 2: Taking square root: NQ = 6!",
          en: "Taking square roots: NQ = √36 = 6.",
        },
        latex: "NQ = \\sqrt{36} = 6",
      },
    ],
    answerLatex: "NQ = 6",
  },
  {
    id: "ps21-q3",
    code: "2.1 • Q3",
    category: "ps21",
    marks: 2,
    presetMode: "geom-mean",
    presetLeft: 8,
    presetRight: 12.5,
    prompt: {
      mr: "सरावसंच 2.1 (3) (Fig. 2.18): ∠QPR = 90°, रेख PM ⊥ रेख QR आणि Q-M-R, PM = 10, QM = 8 वरून QR काढा.",
      semi: "Set 2.1 Q3 (Fig. 2.18): ∠QPR=90°, PM⊥QR, PM=10, QM=8 → Find QR.",
      en: "In Fig. 2.18, ∠QPR = 90°, seg PM ⊥ seg QR (Q-M-R), PM = 10, QM = 8. Find QR.",
    },
    statementLatex: "PM^2 = QM \\times MR,\\; PM = 10,\\; QM = 8",
    steps: [
      {
        hint: {
          mr: "पायरी १: भूमितीमध्य प्रमेयाने 10² = 8 × MR ⇒ MR = 100/8 = 12.5.",
          semi: "Step 1: By geometric mean: 10² = 8 × MR ⇒ MR = 100/8 = 12.5.",
          en: "By geometric mean theorem: 10² = 8 × MR ⇒ MR = 100/8 = 12.5.",
        },
        latex: "100 = 8 \\times MR \\implies MR = \\frac{100}{8} = 12.5",
      },
      {
        hint: {
          mr: "पायरी २: Q-M-R असल्याने QR = QM + MR = 8 + 12.5 = 20.5!",
          semi: "Step 2: QR = QM + MR = 8 + 12.5 = 20.5!",
          en: "Since Q-M-R, QR = QM + MR = 8 + 12.5 = 20.5.",
        },
        latex: "QR = 8 + 12.5 = 20.5",
      },
    ],
    answerLatex: "QR = 20.5",
  },
  {
    id: "ps21-q7",
    code: "2.1 • Q7 (3 sub)",
    category: "ps21",
    marks: 3,
    presetMode: "geom-mean",
    presetLeft: 8,
    presetRight: 18,
    prompt: {
      mr: "सरावसंच 2.1 (7) (Fig. 2.21): ∠DFE = 90°, FG ⊥ ED, GD = 8, FG = 12 तर (1) EG, (2) FD व (3) EF काढा.",
      semi: "Set 2.1 Q7 (Fig. 2.21): ∠DFE=90°, FG⊥ED, GD=8, FG=12 → (1) EG, (2) FD, (3) EF.",
      en: "In Fig. 2.21, ∠DFE = 90°, FG ⊥ ED. If GD = 8, FG = 12, find (1) EG, (2) FD, and (3) EF.",
    },
    statementLatex: "FG^2 = GD \\times EG,\\; GD = 8,\\; FG = 12",
    steps: [
      {
        hint: {
          mr: "पायरी १ (EG): भूमितीमध्य प्रमेयाने 12² = 8 × EG ⇒ EG = 144/8 = 18.",
          semi: "Step 1 (EG): Geometric mean: 12² = 8 × EG ⇒ EG = 144/8 = 18.",
          en: "(1) Geometric mean: FG² = GD·EG ⇒ 144 = 8·EG ⇒ EG = 18.",
        },
        latex: "(1)\\; 144 = 8 \\times EG \\implies EG = 18",
      },
      {
        hint: {
          mr: "पायरी २ (FD व EF): काटकोन △FGD मध्ये FD = √(8²+12²) = √208 = 4√13; आणि △EGF मध्ये EF = √(18²+12²) = √468 = 6√13.",
          semi: "Step 2 (FD & EF): Pythagoras gives FD = √208 = 4√13 and EF = √468 = 6√13!",
          en: "(2) FD = √(8²+12²) = √208 = 4√13; (3) EF = √(18²+12²) = √468 = 6√13.",
        },
        latex:
          "(2)\\; FD = \\sqrt{64+144} = 4\\sqrt{13},\\qquad (3)\\; EF = \\sqrt{324+144} = 6\\sqrt{13}",
      },
    ],
    answerLatex: "EG = 18,\\quad FD = 4\\sqrt{13},\\quad EF = 6\\sqrt{13}",
  },
  {
    id: "ps21-q9",
    code: "2.1 • Q9★",
    category: "ps21",
    marks: 4,
    presetMode: "pyth-proof",
    presetLeft: 8,
    presetRight: 8,
    prompt: {
      mr: "सरावसंच 2.1 (9★) (Fig. 2.22): M हा बाजू QR चा मध्यबिंदू आहे व ∠PRQ = 90°, तर सिद्ध करा: PQ² = 4PM² − 3PR².",
      semi: "Set 2.1 Q9★ (4 Marks HOTS): M midpoint of QR, ∠PRQ = 90° ⇒ Prove PQ² = 4PM² − 3PR².",
      en: "In Fig. 2.22, M is midpoint of QR and ∠PRQ = 90°. Prove that PQ² = 4PM² − 3PR².",
    },
    statementLatex: "RM = MQ = \\frac{1}{2}RQ,\\; \\angle PRQ = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: △PRM मध्ये ∠R = 90° ⇒ PM² = PR² + RM² म्हणून RM² = PM² − PR² ... (I).",
          semi: "Step 1: In right △PRM: PM² = PR² + RM² ⇒ RM² = PM² − PR² ... (I).",
          en: "In right △PRM: PM² = PR² + RM² ⇒ RM² = PM² − PR² ... (I).",
        },
        latex: "RM^2 = PM^2 - PR^2 \\quad\\text{...(I)}",
      },
      {
        hint: {
          mr: "पायरी २: △PRQ मध्ये PQ² = PR² + RQ² = PR² + (2RM)² = PR² + 4RM²; आता (I) मधील RM² ची किंमत घाला!",
          semi: "Step 2: In right △PRQ: PQ² = PR² + (2RM)² = PR² + 4RM². Substitute RM² from (I)!",
          en: "In △PRQ: PQ² = PR² + (2RM)² = PR² + 4RM². Substitute RM² = PM² − PR²:",
        },
        latex: "PQ^2 = PR^2 + 4(PM^2 - PR^2) = PR^2 + 4PM^2 - 4PR^2",
      },
      {
        hint: {
          mr: "पायरी ३: PR² − 4PR² = −3PR² ⇒ PQ² = 4PM² − 3PR² सिद्ध!",
          semi: "Step 3: Combine PR² − 4PR² = −3PR² ⇒ PQ² = 4PM² − 3PR² proved!",
          en: "Simplifying gives PQ² = 4PM² − 3PR².",
        },
        latex: "PQ^2 = 4PM^2 - 3PR^2",
      },
    ],
    answerLatex: "\\text{Proved: } PQ^2 = 4PM^2 - 3PR^2",
  },

  // ================= SOLVED EXAMPLES (Ex. 3, Ex. 4, Ex. 7 — Pages 36–38) =================
  {
    id: "ex-21-3",
    code: "Ex. 3 (p.36)",
    category: "examples",
    marks: 2,
    presetMode: "geom-mean",
    presetLeft: 9,
    presetRight: 16,
    prompt: {
      mr: "उदा. (3) पान 36 (Fig. 2.13): ∠PQR = 90°, रेख QN ⊥ रेख PR, PN = 9, NR = 16 तर QN काढा.",
      semi: "Solved Ex. 3 (Page 36): ∠PQR=90°, QN⊥PR, PN=9, NR=16 → Find QN.",
      en: "In Fig. 2.13, ∠PQR = 90°, seg QN ⊥ seg PR, PN = 9, NR = 16. Find QN.",
    },
    statementLatex: "QN^2 = PN \\times NR,\\; PN = 9,\\; NR = 16",
    steps: [
      {
        hint: {
          mr: "पायरी १: भूमितीमध्याचे प्रमेय: QN = √(9 × 16) = 3 × 4 = 12.",
          semi: "Step 1: QN = √(9 × 16) = 3 × 4 = 12!",
          en: "By theorem of geometric mean: QN = √(9 × 16) = 3 × 4 = 12.",
        },
        latex: "QN = \\sqrt{9 \\times 16} = 3 \\times 4 = 12",
      },
    ],
    answerLatex: "QN = 12",
  },
  {
    id: "ex-21-4",
    code: "Ex. 4 (p.37)",
    category: "examples",
    marks: 3,
    presetMode: "geom-mean",
    presetLeft: 10,
    presetRight: 8,
    prompt: {
      mr: "उदा. (4) पान 37 (Fig. 2.14): ∠PQR = 90°, QS ⊥ PR, PS = 10, SR = 8 तर x (=QS), y (=QR), z (=PQ) च्या किमती काढा.",
      semi: "Solved Ex. 4 (Page 37): PS=10, SR=8 → Find x (QS), y (QR), and z (PQ).",
      en: "In Fig. 2.14, ∠PQR = 90°, QS ⊥ PR, PS = 10, SR = 8. Find x, y, and z.",
    },
    statementLatex: "PS = 10,\\; SR = 8,\\; x = QS,\\; y = QR,\\; z = PQ",
    steps: [
      {
        hint: {
          mr: "पायरी १ (x): भूमितीमध्याने QS = √(10 × 8) = √80 = √(16×5) = 4√5!",
          semi: "Step 1 (x): Geometric mean gives QS = √(10×8) = √80 = 4√5.",
          en: "By geometric mean: x = QS = √(10 × 8) = √(16 × 5) = 4√5.",
        },
        latex: "x = \\sqrt{10 \\times 8} = \\sqrt{16 \\times 5} = 4\\sqrt{5}",
      },
      {
        hint: {
          mr: "पायरी २ (y व z): △QSR व △PSQ मध्ये पायथागोरस लावून QR² = 80+64 = 144 ⇒ y = 12 आणि PQ² = 80+100 = 180 ⇒ z = 6√5!",
          semi: "Step 2 (y & z): Pythagoras gives y = √(80+64) = 12 and z = √(80+100) = √180 = 6√5!",
          en: "In △QSR: y² = (4√5)² + 8² = 144 ⇒ y = 12. In △PSQ: z² = (4√5)² + 10² = 180 ⇒ z = 6√5.",
        },
        latex:
          "y = \\sqrt{80 + 64} = 12,\\qquad z = \\sqrt{80 + 100} = \\sqrt{36 \\times 5} = 6\\sqrt{5}",
      },
    ],
    answerLatex: "x = 4\\sqrt{5},\\quad y = 12,\\quad z = 6\\sqrt{5}",
  },
  {
    id: "ex-21-7",
    code: "Ex. 7 (p.38)",
    category: "examples",
    marks: 3,
    presetMode: "right-sim",
    presetLeft: 6,
    presetRight: 10,
    prompt: {
      mr: "उदा. (7) पान 38 (Fig. 2.16): △ABC मध्ये रेख AD ⊥ रेख BC तर सिद्ध करा: AB² + CD² = BD² + AC².",
      semi: "Solved Ex. 7 (Page 38): AD ⊥ BC in △ABC ⇒ Prove AB² + CD² = BD² + AC².",
      en: "In Fig. 2.16, seg AD ⊥ seg BC in △ABC. Prove that AB² + CD² = BD² + AC².",
    },
    statementLatex: "\\triangle ADC \\;\\&\\; \\triangle ADB \\text{ share altitude } AD",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ADC व △ADB मध्ये पायथागोरसवरून AD² = AC² − CD² (I) आणि AD² = AB² − BD² (II).",
          semi: "Step 1: Express AD² from both right triangles: AC² − CD² = AB² − BD².",
          en: "From △ADC: AD² = AC² − CD². From △ADB: AD² = AB² − BD².",
        },
        latex: "AB^2 - BD^2 = AC^2 - CD^2",
      },
      {
        hint: {
          mr: "पायरी २: पक्षांतर करून AB² + CD² = AC² + BD² सिद्ध!",
          semi: "Step 2: Rearrange terms: AB² + CD² = BD² + AC²!",
          en: "Rearranging: AB² + CD² = BD² + AC².",
        },
        latex: "AB^2 + CD^2 = BD^2 + AC^2",
      },
    ],
    answerLatex: "\\text{Proved: } AB^2 + CD^2 = BD^2 + AC^2",
  },
];

export const PYTHAGORAS_M2_QUIZ: TrigQuizQuestion[] = [
  {
    id: "pyth2-q1",
    question: {
      mr: "काटकोन त्रिकोणात कर्णावरील शिरोलंबामुळे कर्णाचे 4 सेमी व 9 सेमी असे भाग होतात, तर शिरोलंबाची लांबी किती? (संकीर्ण २ Q1(6))",
      semi: "Problem Set 2 Q1(6): Hypotenuse segments = 4 cm & 9 cm → Altitude length?",
      en: "Problem Set 2 Q1(6): Altitude on hypotenuse divides it into 4 cm & 9 cm. Altitude =",
    },
    options: [
      { label: "9 cm", correct: false },
      { label: "4 cm", correct: false },
      { label: "6 cm", correct: true },
      { label: "2√6 cm", latex: "2\\sqrt{6}\\text{ cm}", correct: false },
    ],
    explanation: {
      mr: "भूमितीमध्य प्रमेय: h² = 4 × 9 = 36 ⇒ h = 6 सेमी!",
      semi: "Geometric mean: h = √(4 × 9) = 6 cm!",
      en: "Geometric mean theorem: h = √(4 × 9) = √36 = 6 cm.",
    },
    explanationLatex: "h = \\sqrt{4 \\times 9} = \\sqrt{36} = 6\\text{ cm}",
  },
  {
    id: "pyth2-q2",
    question: {
      mr: "△PQR मध्ये ∠Q = 90° व QS ⊥ PR असल्यास अचूक समरूपता साखळी ओळखा:",
      semi: "Right △ Similarity (Page 33/35): ∠Q=90°, QS⊥PR ⇒",
      en: "In right △PQR (∠Q = 90°, QS ⊥ PR), which similarity chain holds?",
    },
    options: [
      { label: "△PQR ~ △PSQ ~ △QSR", correct: true },
      { label: "△PQR ~ △QPS ~ △SQR", correct: false },
      { label: "△PQR ~ △SPQ ~ △RQS", correct: false },
      { label: "Only △PSQ ~ △QSR", correct: false },
    ],
    explanation: {
      mr: "तिन्ही त्रिकोणांत 90° कोन मध्यभागी व संगत लघुकोन समान असल्याने △PQR ~ △PSQ ~ △QSR!",
      semi: "Remember This (Page 35): △PQR ~ △PSQ ~ △QSR!",
      en: "Matching right angles (Q, S, S) and common acute angles gives △PQR ~ △PSQ ~ △QSR.",
    },
    explanationLatex: "\\triangle PQR \\sim \\triangle PSQ \\sim \\triangle QSR",
  },
  {
    id: "pyth2-q3",
    question: {
      mr: "काटकोन करणाऱ्या बाजूंच्या वर्गांची बेरीज 169 असेल तर कर्णाची लांबी किती? (संकीर्ण २ Q1(2))",
      semi: "Problem Set 2 Q1(2): Sum of squares of right legs = 169 → Hypotenuse?",
      en: "Problem Set 2 Q1(2): Sum of squares of perpendicular legs is 169. Hypotenuse =",
    },
    options: [
      { label: "15", correct: false },
      { label: "13", correct: true },
      { label: "5", correct: false },
      { label: "12", correct: false },
    ],
    explanation: {
      mr: "कर्ण² = 169 ⇒ कर्ण = √169 = 13!",
      semi: "Hypotenuse² = 169 ⇒ Hypotenuse = 13!",
      en: "By Pythagoras theorem: Hyp = √169 = 13.",
    },
    explanationLatex: "\\text{Hyp}^2 = 169 \\implies \\text{Hyp} = 13",
  },
  {
    id: "pyth2-q4",
    question: {
      mr: "∠QPR = 90°, PM ⊥ QR, PM = 10 व QM = 8 तर QR किती? (सरावसंच 2.1 Q3)",
      semi: "Set 2.1 Q3: PM=10, QM=8 ⇒ MR = ?, hence QR = ?",
      en: "Set 2.1 Q3: In right △PQR (PM ⊥ QR), PM = 10, QM = 8. Find QR:",
    },
    options: [
      { label: "20.5", correct: true },
      { label: "12.5", correct: false },
      { label: "18", correct: false },
      { label: "16.5", correct: false },
    ],
    explanation: {
      mr: "10² = 8 × MR ⇒ MR = 12.5; म्हणून पूर्ण कर्ण QR = 8 + 12.5 = 20.5!",
      semi: "MR = 100/8 = 12.5 ⇒ QR = 8 + 12.5 = 20.5!",
      en: "100 = 8·MR ⇒ MR = 12.5; so QR = 8 + 12.5 = 20.5.",
    },
    explanationLatex: "MR = \\frac{100}{8} = 12.5 \\implies QR = 8 + 12.5 = 20.5",
  },
  {
    id: "pyth2-q5",
    question: {
      mr: "पायथागोरस प्रमेयाच्या व्यत्यासाच्या सिद्धतेत रचना केलेला △PQR व मूळ △ABC कोणत्या कसोटीने एकरूप असतात?",
      semi: "Converse Proof (Page 35): △ABC ≅ △PQR by which congruence test?",
      en: "In the Converse of Pythagoras proof (Page 35), △ABC ≅ △PQR is proved by:",
    },
    options: [
      { label: "SSS Test (बाबाबा)", correct: true },
      { label: "SAS Test (बाकोबा)", correct: false },
      { label: "AA Test (कोको)", correct: false },
      { label: "Hypotenuse-Side", correct: false },
    ],
    explanation: {
      mr: "AB=PQ, BC=QR (रचना) आणि AC=PR सिद्ध केल्यामुळे बाबाबा (SSS) कसोटीने एकरूप होतात!",
      semi: "तिन्ही बाजू समान दाखवल्या जातात ⇒ SSS Test!",
      en: "AB = PQ, BC = QR (construction) and AC = PR (proved) gives congruence by SSS test.",
    },
    explanationLatex: "\\triangle ABC \\cong \\triangle PQR\\;(\\text{SSS Test}) \\implies \\angle B = 90^\\circ",
  },
  {
    id: "pyth2-q6",
    question: {
      mr: "बाजूंच्या लांबी a, b, c असून a² + b² = c² असल्यास तो त्रिकोण कोणता? (संकीर्ण २ Q1(4))",
      semi: "Problem Set 2 Q1(4): If a² + b² = c², name the type of triangle:",
      en: "Problem Set 2 Q1(4): If sides a, b, c satisfy a² + b² = c², the triangle is:",
    },
    options: [
      { label: "Obtuse angled", correct: false },
      { label: "Acute angled", correct: false },
      { label: "Right angled", correct: true },
      { label: "Equilateral", correct: false },
    ],
    explanation: {
      mr: "पायथागोरस प्रमेयाच्या व्यत्यासानुसार तो काटकोन त्रिकोण (Right angled triangle) असतो!",
      semi: "Converse of Pythagoras Theorem ⇒ Right angled triangle!",
      en: "By the converse of Pythagoras theorem, it is a right-angled triangle.",
    },
    explanationLatex: "a^2 + b^2 = c^2 \\implies \\text{Right-angled triangle}",
  },
];
