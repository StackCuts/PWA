import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type ConstM2Mode =
  | "with-centre"
  | "without-centre"
  | "diameter-parallel"
  | "chord-intersect";

export interface ConstM2Problem {
  id: string;
  code: string;
  category: "ps42" | "examples";
  marks: 2 | 3;
  presetMode: ConstM2Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const CONST_M2_CONCEPTS: (ConceptStep & {
  linkedMode?: ConstM2Mode;
})[] = [
  {
    id: "tangent-with-centre",
    linkedMode: "with-centre",
    title: {
      mr: "१. वर्तुळकेंद्राचा उपयोग करून स्पर्शिका काढणे (पान ९६)",
      semi: "1. Tangent at Point ON Circle: Using Centre (p. 96)",
      en: "1. Method (i): Tangent Using Centre of Circle (p. 96)",
    },
    body: {
      mr: "स्पर्शिका प्रमेय: त्रिज्येच्या बाह्यटोकाशी काढलेली लंबरेषा ही वर्तुळाची स्पर्शिका असते. केंद्र C चे वर्तुळ व त्यावर P बिंदू घेऊन किरण CX काढा; P च्या दोन्ही बाजूंना समान अंतरावर कंस मारून P मधून CX ला लंब रेषा l काढा!",
      semi: "Tangent Theorem: Line ⊥ radius at outer endpoint P is the tangent! Draw circle (C), take point P, extend ray CPX, mark equal arcs flanking P, and construct perpendicular line l through P!",
      en: "Draw circle with centre C and point P on it. Draw ray CP (CX) and construct perpendicular line l to ray CX passing through P (Fig. 4.10).",
    },
    formulas: [
      {
        latex: "\\text{radius } CP \\perp \\text{line } l \\text{ at point } P \\implies l\\text{ is tangent}",
      },
    ],
  },
  {
    id: "tangent-without-centre",
    linkedMode: "without-centre",
    title: {
      mr: "२. वर्तुळकेंद्राचा उपयोग न करता स्पर्शिका काढणे (पान ९७)",
      semi: "2. Tangent WITHOUT Using Centre (p. 97 Fig. 4.12)",
      en: "2. Method (ii): Tangent Without Using Circle Centre (p. 97)",
    },
    body: {
      mr: "स्पर्शिका-छेदिका कोनाच्या प्रमेयाच्या व्यत्यासाचा उपयोग करा! वर्तुळावरील C बिंदूपासून जीवा CB व अंतर्लिखित ∠CAB काढा. आता कंपासने A जवळ कंस MN आणि तीच त्रिज्या C जवळ R पाशी घेऊन MN एवढ्या अंतराचा कंस D वर छेदा — म्हणजे ∠BCD ≅ ∠BAC (△MAN ≅ △RCD बाबाबा कसोटी) ⇒ रेषा CD ही स्पर्शिका!",
      semi: "Use Converse of Tangent-Secant Theorem! Draw chord CB & inscribed ∠CAB. Copy ∠BAC at C using equal compass arcs (R on CB, RD = MN) so △MAN ≅ △RCD (SSS) ⇒ ∠BCD ≅ ∠BAC ⇒ line CD is tangent!",
      en: "Draw chord CB and inscribed ∠CAB. Using compass arcs at A (M, N) and matching radius at C (cutting CB at R, then arc distance d(MN) cutting at D), copy ∠BCD ≅ ∠BAC (△MAN ≅ △RCD by SSS).",
    },
    formulas: [
      {
        latex: "\\triangle MAN \\cong \\triangle RCD\\;(\\text{SSS}) \\implies \\angle BCD \\cong \\angle BAC \\implies CD\\text{ is tangent}",
      },
    ],
  },
  {
    id: "diameter-parallel-tangents",
    linkedMode: "diameter-parallel",
    title: {
      mr: "३. व्यासाच्या अंत्यबिंदूंवरील स्पर्शिका समांतर असतात (सराव 4.2 Q4)",
      semi: "3. Tangents at Endpoints of a Diameter Are Parallel (Q4)",
      en: "3. Diameter Endpoints Rule (Set 4.2 Q4: r = 3.3, PQ = 6.6)",
    },
    body: {
      mr: "जर त्रिज्या r = 3.3 सेमी व जीवा PQ = 6.6 सेमी (= 2r) असेल तर PQ हा वर्तुळाचा व्यास आहे! P व Q मधून काढलेल्या दोन्ही स्पर्शिका व्यासाला 90° लंब असतात (90° + 90° = 180° आंतरकोन) ⇒ व्यासाच्या टोकांवरील स्पर्शिका नेहमी परस्परांना समांतर असतात!",
      semi: "Notice chord PQ = 6.6 cm = 2 × 3.3 cm = DIAMETER! Tangents drawn at P & Q are both ⊥ PQ (90° + 90° = 180° interior angles) ⇒ Tangents at ends of a diameter are PARALLEL!",
      en: "When chord length equals 2r (e.g., 6.6 = 2 × 3.3), it is a diameter. Since both tangents make 90° with the diameter, interior angles sum to 180° ⇒ tangents are PARALLEL.",
    },
    formulas: [
      {
        latex: "PQ = 2r\\;(\\text{diameter}),\\;\\; \\angle P = \\angle Q = 90^\\circ \\implies \\text{tangent } P \\parallel \\text{tangent } Q",
      },
    ],
  },
  {
    id: "chord-intersecting-tangents",
    linkedMode: "chord-intersect",
    title: {
      mr: "४. व्यासापेक्षा लहान जीवेच्या स्पर्शिका बाहेर छेदतात (सराव 4.2 Q5)",
      semi: "4. Non-Diameter Chord: Tangents Intersect Outside (Q5)",
      en: "4. Shorter Chord Rule (Set 4.2 Q5: r = 3.4, MN = 5.7 < 6.8)",
    },
    body: {
      mr: "जर r = 3.4 सेमी (व्यास = 6.8 सेमी) आणि जीवा MN = 5.7 सेमी (< 6.8 सेमी) असेल तर MN व्यास नाही; त्यामुळे M व N मधून काढलेल्या स्पर्शिका समांतर नसतात — त्या वर्तुळाबाहेरील एका बिंदूत समान लांबीने छेदतात!",
      semi: "When chord MN = 5.7 cm < diameter 6.8 cm (r = 3.4), central angle < 180° ⇒ tangents at M and N are NOT parallel; they converge and intersect outside at equal tangent lengths!",
      en: "If chord MN < 2r (5.7 < 6.8 cm), tangents at M and N are not parallel; extending them meets at an exterior point with congruent tangent segments.",
    },
    formulas: [
      {
        latex: "MN < 2r \\implies \\text{Tangents at } M \\& N \\text{ intersect outside circle}",
      },
    ],
  },
];

export const CONST_M2_PROBLEMS: ConstM2Problem[] = [
  // ================= TEXT EXAMPLES (pp. 96–97) =================
  {
    id: "ex-42-1",
    code: "p.96 Using C",
    category: "examples",
    marks: 2,
    presetMode: "with-centre",
    prompt: {
      mr: "पाठ्यपुस्तक रीत (i) (पान 96, Fig. 4.10): केंद्र C असलेल्या वर्तुळावरील बिंदू P मधून वर्तुळाला स्पर्शिका रेषा l काढा.",
      semi: "Text Method (i) (p. 96, Fig. 4.10): Construct tangent line l at point P on circle using centre C.",
      en: "Text Method (i) (p. 96, Fig. 4.10): Construct a tangent to circle (centre C) at point P on it using centre.",
    },
    statementLatex: "\\text{Centre } C,\\;\\; P\\text{ on circle} \\implies l \\perp \\text{ray } CX\\text{ at } P",
    steps: [
      {
        hint: {
          mr: "पायरी १: केंद्र C चे एक वर्तुळ काढा, त्यावर कोणताही बिंदू P घ्या आणि किरण CP (CX) वर्तुळाबाहेरपर्यंत काढा.",
          semi: "Step 1: Draw circle with centre C, mark point P on it, and draw ray CP extending outside as CX.",
          en: "Draw a circle with centre C, take any point P on it, and draw ray CP extending outward past P to X.",
        },
        latex: "\\text{Draw } \\odot(C),\\text{ point }P\\text{ on circle, and ray } CPX",
      },
      {
        hint: {
          mr: "पायरी २: कंपासच्या मदतीने P च्या दोन्ही बाजूंना किरण CX वर समान अंतरावर चाप मारा व त्यांचा लंबदुभाजक (P मधून जाणारी रेषा l) काढा ⇒ रेषा l ही अपेक्षित स्पर्शिका!",
          semi: "Step 2: Using compass, mark two equidistant points flanking P on ray CX and draw their perpendicular bisector l through P!",
          en: "Cut two equal arcs on ray CX on either side of P, then construct their perpendicular bisector line l passing through P.",
        },
        latex: "\\text{line } l \\perp \\text{ray } CX\\text{ at }P \\implies l\\text{ is tangent}",
      },
    ],
    answerLatex: "\\text{Perpendicular line } l \\text{ at } P \\text{ is the required tangent}",
  },
  {
    id: "ex-42-2",
    code: "p.97 No Centre",
    category: "examples",
    marks: 3,
    presetMode: "without-centre",
    prompt: {
      mr: "पाठ्यपुस्तक रीत (ii) (पान 97, Fig. 4.12): कोणत्याही त्रिज्येचे वर्तुळ व त्यावर C बिंदू घ्या; वर्तुळकेंद्राचा उपयोग न करता C मधून स्पर्शिका CD काढा.",
      semi: "Text Method (ii) (p. 97, Fig. 4.12): Construct tangent at point C on circle WITHOUT using its centre.",
      en: "Text Method (ii) (p. 97, Fig. 4.12): Take point C on circle of any radius and draw tangent CD without using centre.",
    },
    statementLatex: "\\triangle MAN \\cong \\triangle RCD\\;(\\text{SSS}) \\implies \\angle BCD \\cong \\angle BAC",
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्तुळावर C बिंदू घेऊन जीवा CB व अंतर्लिखित ∠CAB काढा. बिंदू A केंद्र ठेवून सोयीस्कर त्रिज्येचा कंस भुजा AB, AC ला M व N मध्ये छेदणारा काढा.",
          semi: "Step 1: Take C on circle, draw chord CB & inscribed ∠CAB. With centre A draw arc cutting AB, AC at M & N.",
          en: "Take C on circle; draw chord CB & inscribed ∠CAB. With centre A & convenient radius, draw an arc cutting arms at M, N.",
        },
        latex: "\\text{Chord } CB,\\;\\; \\text{inscribed } \\angle CAB,\\;\\; \\text{arc } MN\\text{ at }A",
      },
      {
        hint: {
          mr: "पायरी २: तीच त्रिज्या व केंद्र C घेऊन CB ला R मध्ये छेदणारा कंस काढा; नंतर कंपासमध्ये d(MN) अंतर घेऊन R वरून कंस D मध्ये छेदा ⇒ रेषा CD ही वर्तुळाची स्पर्शिका!",
          semi: "Step 2: Same radius at C cuts CB at R; take compass width d(MN) from centre R to cut arc at D ⇒ draw tangent line CD!",
          en: "Same radius from C cuts CB at R; take radius d(MN) with centre R to intersect arc at D ⇒ draw tangent line CD.",
        },
        latex: "CD\\text{ drawn via } d(RD) = d(MN) \\implies \\text{tangent } CD",
      },
    ],
    answerLatex: "\\text{Line } CD \\text{ is the required tangent without centre}",
  },

  // ================= PRACTICE SET 4.2 (Q1–Q5, Pages 98–99) =================
  {
    id: "ps42-q1",
    code: "4.2 • Q1",
    category: "ps42",
    marks: 2,
    presetMode: "with-centre",
    prompt: {
      mr: "सरावसंच 4.2 (1): केंद्र P व त्रिज्या 3.2 सेमी असलेल्या वर्तुळाला त्यावरील M बिंदूतून स्पर्शिका काढा.",
      semi: "Set 4.2 Q1: Construct tangent to circle (centre P, radius 3.2 cm) at any point M on it.",
      en: "Set 4.2 Q1: Construct a tangent to a circle with centre P and radius 3.2 cm at any point M on it.",
    },
    statementLatex: "\\text{Centre } P,\\;\\; r = 3.2\\text{ cm},\\;\\; M\\text{ on circle}",
    steps: [
      {
        hint: {
          mr: "पायरी १: कंपासमध्ये 3.2 सेमी त्रिज्या घेऊन P केंद्राचे वर्तुळ काढा; त्यावर M बिंदू घेऊन किरण PM वर्तुळाबाहेरपर्यंत वाढवा.",
          semi: "Step 1: Draw circle of radius 3.2 cm (centre P), mark point M on circle, and draw ray PM outward.",
          en: "Draw a circle of radius 3.2 cm with centre P, mark any point M on it, and draw ray PM outward.",
        },
        latex: "PM = 3.2\\text{ cm},\\quad \\text{extend ray } PMX",
      },
      {
        hint: {
          mr: "पायरी २: बिंदू M मधून किरण PM ला लंब रेषा l (M च्या दोन्ही बाजूंना समान कंस व लंबदुभाजक करून) काढा ⇒ रेषा l ही वर्तुळाची स्पर्शिका आहे!",
          semi: "Step 2: Construct line l ⊥ ray PM passing through point M (two equidistant compass arcs flanking M)!",
          en: "Draw perpendicular line l to ray PM at M using compass arcs flanking M ⇒ required tangent at M.",
        },
        latex: "\\text{line } l \\perp \\text{ray } PMX\\text{ at } M",
      },
    ],
    answerLatex: "\\text{Tangent constructed at } M\\;(r = 3.2\\text{ cm})",
  },
  {
    id: "ps42-q2",
    code: "4.2 • Q2",
    category: "ps42",
    marks: 2,
    presetMode: "with-centre",
    prompt: {
      mr: "सरावसंच 4.2 (2): 2.7 सेमी त्रिज्या असलेले वर्तुळ काढा. या वर्तुळाला त्यावरील बिंदूतून स्पर्शिका काढा.",
      semi: "Set 4.2 Q2: Draw a circle of radius 2.7 cm and construct a tangent at any point on it.",
      en: "Set 4.2 Q2: Draw a circle of radius 2.7 cm. Draw a tangent to the circle at any point on it.",
    },
    statementLatex: "r = 2.7\\text{ cm},\\;\\; \\text{point } A\\text{ on } \\odot(O)",
    steps: [
      {
        hint: {
          mr: "पायरी १: केंद्र O घेऊन 2.7 सेमी त्रिज्येचे वर्तुळ काढा; त्यावर A बिंदू घेऊन किरण OA बाहेरील दिशेने वाढवा.",
          semi: "Step 1: Draw circle (O, r = 2.7 cm), choose point A on it, and draw ray OA outward.",
          en: "Construct circle (O, r = 2.7 cm), pick a point A on circle, and draw outward ray OA.",
        },
        latex: "OA = 2.7\\text{ cm},\\quad \\text{extend ray } OAX",
      },
      {
        hint: {
          mr: "पायरी २: बिंदू A वर किरण OA ला लंब रेषा l काढा (त्रिज्या ⊥ स्पर्शिका नियमाने रेषा l ही अपेक्षित स्पर्शिका आहे)!",
          semi: "Step 2: Construct perpendicular line l to ray OA at A ⇒ required tangent at A!",
          en: "Draw line l ⊥ ray OAX through A ⇒ line l is the tangent at A.",
        },
        latex: "l \\perp OA\\text{ at }A",
      },
    ],
    answerLatex: "\\text{Tangent } l \\perp \\text{radius } OA\\;(r = 2.7\\text{ cm})",
  },
  {
    id: "ps42-q3",
    code: "4.2 • Q3",
    category: "ps42",
    marks: 3,
    presetMode: "without-centre",
    prompt: {
      mr: "सरावसंच 4.2 (3): 3.6 सेमी त्रिज्येचे वर्तुळ काढा. या वर्तुळाला त्यावरील कोणत्याही बिंदूतून वर्तुळकेंद्र विचारात न घेता स्पर्शिका काढा.",
      semi: "Set 4.2 Q3: Draw circle (r = 3.6 cm) & tangent at a point WITHOUT using the centre.",
      en: "Set 4.2 Q3: Draw a circle of radius 3.6 cm. Draw a tangent at any point on it without using the centre.",
    },
    statementLatex: "r = 3.6\\text{ cm},\\;\\; \\text{copy inscribed } \\angle BAC \\cong \\angle BCD\\;(\\text{SSS})",
    steps: [
      {
        hint: {
          mr: "पायरी १: 3.6 सेमी त्रिज्येचे वर्तुळ काढा (रचनेनंतर केंद्र विचारात घेऊ नका). वर्तुळावर C बिंदू घेऊन जीवा CB व अंतर्लिखित ∠CAB काढा.",
          semi: "Step 1: Draw 3.6 cm circle, pick C on it, draw chord CB & inscribed ∠CAB (ignore centre afterward).",
          en: "Draw 3.6 cm circle; mark point C, draw chord CB and any inscribed ∠CAB.",
        },
        latex: "\\text{Chord } CB,\\;\\; \\angle CAB\\text{ inscribed on opposite arc}",
      },
      {
        hint: {
          mr: "पायरी २: A वरून कंस MN आणि तीच त्रिज्या C वरून CB वर R वर मारून d(MN) अंतराने D वर छेदा ⇒ रेषा CD ही केंद्राशिवाय स्पर्शिका!",
          semi: "Step 2: Copy ∠BAC at C using equal compass arcs (R on CB, RD = MN) ⇒ draw tangent line CD!",
          en: "Mark arc MN at A, same radius at C cuts CB at R, compass width MN from R marks D ⇒ draw tangent line CD.",
        },
        latex: "\\angle BCD \\cong \\angle BAC \\implies \\text{tangent } CD",
      },
    ],
    answerLatex: "\\text{Tangent at } C \\text{ constructed without centre } (r = 3.6\\text{ cm})",
  },
  {
    id: "ps42-q4",
    code: "4.2 • Q4",
    category: "ps42",
    marks: 3,
    presetMode: "diameter-parallel",
    prompt: {
      mr: "सरावसंच 4.2 (4): 3.3 सेमी त्रिज्येचे वर्तुळ काढा. त्यात 6.6 सेमी लांबीची जीवा PQ काढा. बिंदू P व बिंदू Q मधून वर्तुळाला स्पर्शिका काढा आणि निरीक्षण नोंदवा.",
      semi: "Set 4.2 Q4: Circle r = 3.3 cm, chord PQ = 6.6 cm → Draw tangents at P & Q & write observation.",
      en: "Set 4.2 Q4: Draw circle (r = 3.3 cm) and chord PQ = 6.6 cm. Draw tangents at P and Q. Write observation.",
    },
    statementLatex: "PQ = 6.6 = 2 \\times 3.3 = 2r\\;(\\text{Diameter!})",
    steps: [
      {
        hint: {
          mr: "पायरी १ (ओळख व रचना): व्यास = 2 × 3.3 = 6.6 सेमी असल्याने जीवा PQ हा वर्तुळाचा व्यास आहे! P व Q दोन्ही टोकांशी किरण OP व OQ वर लंब रेषा (स्पर्शिका) काढा.",
          semi: "Step 1: Since PQ = 6.6 = 2r, PQ IS a diameter! Draw lines ⊥ PQ at both P and Q.",
          en: "Note 6.6 = 2 × 3.3, so PQ passes through centre O (diameter). Construct tangents ⊥ PQ at P and Q.",
        },
        latex: "l_1 \\perp PQ\\text{ at }P,\\qquad l_2 \\perp PQ\\text{ at }Q",
      },
      {
        hint: {
          mr: "पायरी २ (निरीक्षण / Observation): व्यासाच्या दोन्ही अंत्यबिंदूंपाशी काढलेल्या स्पर्शिका परस्परांना समांतर असतात (l₁ ∥ l₂), कारण 90° + 90° = 180° (आंतरकोन कसोटी)!",
          semi: "Step 2 (Observation): Tangents drawn at P & Q are PARALLEL to each other (l₁ ∥ l₂ since interior ∠s sum to 180°)!",
          en: "Observation: Tangents drawn at endpoints P and Q of diameter PQ are PARALLEL to each other.",
        },
        latex: "\\angle P + \\angle Q = 90^\\circ + 90^\\circ = 180^\\circ \\implies l_1 \\parallel l_2",
      },
    ],
    answerLatex: "\\text{Observation: Tangents at } P \\& Q \\text{ are PARALLEL}",
  },
  {
    id: "ps42-q5",
    code: "4.2 • Q5",
    category: "ps42",
    marks: 3,
    presetMode: "chord-intersect",
    prompt: {
      mr: "सरावसंच 4.2 (5): 3.4 सेमी त्रिज्येचे वर्तुळ काढा. त्यात 5.7 सेमी लांबीची जीवा MN काढा. बिंदू M व बिंदू N मधून वर्तुळाला स्पर्शिका काढा.",
      semi: "Set 4.2 Q5: Circle r = 3.4 cm, chord MN = 5.7 cm → Construct tangents at points M and N.",
      en: "Set 4.2 Q5: Draw circle (r = 3.4 cm) and chord MN = 5.7 cm in it. Construct tangents at points M & N.",
    },
    statementLatex: "r = 3.4\\text{ cm}\\;(\\text{dia} = 6.8),\\;\\; MN = 5.7\\text{ cm} < 6.8\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: केंद्र O घेऊन 3.4 सेमी त्रिज्येचे वर्तुळ काढा; वर्तुळावर M बिंदू घेऊन कंपासमध्ये 5.7 सेमी अंतराने वर्तुळावर N बिंदू छेदा व जीवा MN काढा.",
          semi: "Step 1: Draw circle (O, 3.4 cm), pick M on it, and cut arc 5.7 cm to mark N on circle (chord MN).",
          en: "Draw circle (O, r = 3.4 cm), mark M on circle, cut compass arc 5.7 cm to mark N, and join chord MN.",
        },
        latex: "\\text{Draw } \\odot(O, 3.4\\text{ cm}),\\;\\; \\text{chord } MN = 5.7\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: किरण OM व किरण ON वर्तुळाबाहेरपर्यंत काढून M व N बिंदूंवर लंब स्पर्शिका काढा. MN < व्यास असल्याने दोन्ही स्पर्शिका वर्तुळाबाहेर एका बिंदूत छेदतात!",
          semi: "Step 2: Draw rays OM & ON and construct perpendiculars at M & N ⇒ non-parallel tangents intersect outside!",
          en: "Extend rays OM and ON and construct perpendicular tangents at M and N (they intersect outside since MN < 6.8 cm).",
        },
        latex: "l_M \\perp OM,\\quad l_N \\perp ON\\;(\\text{intersect outside})",
      },
    ],
    answerLatex: "\\text{Tangents at } M \\& N \\text{ intersect outside at equal lengths}",
  },
];

export const CONST_M2_QUIZ: TrigQuizQuestion[] = [
  {
    id: "con2-q1",
    question: {
      mr: "[बोर्ड संकीर्ण 4 Q1(1)] वर्तुळावरील दिलेल्या बिंदूतून वर्तुळाला काढता येणाऱ्या स्पर्शिकांची संख्या ............... असते.",
      semi: "[Official PS 4 Q1(1)] The number of tangents that can be drawn to a circle at a point ON the circle is:",
      en: "[Official PS 4 Q1(1)] Number of tangents drawable to a circle at a point on the circle is:",
    },
    options: [
      { label: "3", correct: false },
      { label: "2", correct: false },
      { label: "1", correct: true },
      { label: "0", correct: false },
    ],
    explanation: {
      mr: "त्रिज्येच्या बाह्यटोकाशी फक्त १ आणि १ च लंबरेषा (स्पर्शिका) काढता येते!",
      semi: "Only 1 unique line passes through P perpendicular to radius CP!",
      en: "Only 1 unique perpendicular can be drawn at a given point on the circle.",
    },
    explanationLatex: "\\text{Point ON circle} \\implies 1\\text{ tangent}",
  },
  {
    id: "con2-q2",
    question: {
      mr: "[पान 97 पाठ्यपुस्तक आधारित] केंद्र न वापरता बिंदू C वर स्पर्शिका CD काढताना △MAN ≅ △RCD (अंतर्लिखित ∠MAN ≅ ∠BCD साठी) कोणती त्रिकोण कसोटी वापरतात?",
      semi: "[Text p. 97 Check] In tangent WITHOUT centre (Fig. 4.12), △MAN ≅ △RCD proves ∠BCD ≅ ∠BAC by which test?",
      en: "[Text p. 97 Concept] When constructing a tangent without centre (Fig. 4.12), △MAN ≅ △RCD is congruent by:",
    },
    options: [
      { label: "कोको (AA)", correct: false },
      { label: "बाबाबा (SSS)", correct: true },
      { label: "कर्ण-भुजा (Hypotenuse-Side)", correct: false },
      { label: "कोबाको (ASA)", correct: false },
    ],
    explanation: {
      mr: "पान 97 वर स्पष्ट दिले आहे: AM=CR, AN=CD व MN=RD (कंपासची समान त्रिज्या) ⇒ बाबाबा (SSS) कसोटीने △MAN ≅ △RCD!",
      semi: "Textbook p. 97 explicitly notes AM=CR, AN=CD, MN=RD ⇒ SSS test!",
      en: "As noted on p. 97, equal compass radii give SSS congruence: △MAN ≅ △RCD.",
    },
    explanationLatex: "\\triangle MAN \\cong \\triangle RCD\\;(\\text{SSS test})",
  },
  {
    id: "con2-q3",
    question: {
      mr: "[सरावसंच 4.2 Q4 आधारित] त्रिज्या 3.3 सेमी व जीवा PQ = 6.6 सेमी असल्यास P व Q मधून काढलेल्या स्पर्शिका परस्परांना कशा असतील?",
      semi: "[Set 4.2 Q4 Check] If radius = 3.3 cm and chord PQ = 6.6 cm, tangents drawn at P & Q are:",
      en: "[Set 4.2 Q4 Observation] For radius 3.3 cm and chord PQ = 6.6 cm, tangents at P and Q are:",
    },
    options: [
      { label: "एकमेकींना समांतर (Parallel)", correct: true },
      { label: "एकमेकींना लंब (Perpendicular)", correct: false },
      { label: "वर्तुळाबाहेर छेदणाऱ्या (Intersecting outside)", correct: false },
      { label: "वर्तुळाच्या आत छेदणाऱ्या (Intersecting inside)", correct: false },
    ],
    explanation: {
      mr: "6.6 = 2 × 3.3 म्हणजे PQ व्यास आहे! व्यासाच्या टोकांवरील स्पर्शिका व्यासाला 90° असल्याने समांतर असतात.",
      semi: "PQ = 6.6 = diameter ⇒ 90° + 90° = 180° ⇒ Tangents are Parallel!",
      en: "PQ = 2r = diameter, so both tangents are ⊥ PQ and therefore parallel.",
    },
    explanationLatex: "PQ = 2r \\implies \\text{Tangents are parallel}",
  },
  {
    id: "con2-q4",
    question: {
      mr: "[सरावसंच 4.2 Q5 आधारित] r = 3.4 सेमी वर्तुळात जीवा MN = 5.7 सेमी घेऊन M व N बिंदूतून काढलेल्या स्पर्शिका .........",
      semi: "[Set 4.2 Q5 Check] Circle r = 3.4 cm, chord MN = 5.7 cm. Tangents at M & N:",
      en: "[Set 4.2 Q5 Concept] With r = 3.4 cm and chord MN = 5.7 cm, tangents drawn at M and N:",
    },
    options: [
      { label: "समांतर असतात (Are parallel)", correct: false },
      { label: "वर्तुळाबाहेर छेदतात (Intersect outside)", correct: true },
      { label: "वर्तुळाच्या केंद्रातून जातात (Pass through centre)", correct: false },
      { label: "काढता येत नाहीत (Cannot be drawn)", correct: false },
    ],
    explanation: {
      mr: "व्यास = 6.8 सेमी > जीवा 5.7 सेमी ⇒ ही जीवा व्यास नाही; म्हणून M व N मधील स्पर्शिका समांतर न राहता वर्तुळाबाहेर छेदतात!",
      semi: "Chord 5.7 < diameter 6.8 ⇒ Not parallel ⇒ Intersect outside the circle!",
      en: "Since chord MN (5.7) < diameter (6.8), tangents at M and N are non-parallel and intersect outside.",
    },
    explanationLatex: "MN = 5.7 < 6.8\\text{ (diameter)} \\implies \\text{intersect outside}",
  },
  {
    id: "con2-q5",
    question: {
      mr: "[पान 97 प्रमेय आधारित] केंद्राचा उपयोग न करता स्पर्शिका काढण्याच्या रचनेचा आधार कोणते प्रमेय आहे?",
      semi: "[Text p. 97 Concept] Tangent construction WITHOUT centre works because of which theorem?",
      en: "[Text p. 97 Principle] Constructing tangent CD by copying inscribed ∠BAC relies on:",
    },
    options: [
      { label: "स्पर्शिका-छेदिका कोनाच्या प्रमेयाचा व्यत्यास", correct: true },
      { label: "जीवा अंतर्छेदन प्रमेय", correct: false },
      { label: "पायथागोरस प्रमेय", correct: false },
      { label: "मध्यगा प्रमेय", correct: false },
    ],
    explanation: {
      mr: "पान 97 विश्लेषण: जर रेषा CD ने जीवेशी केलेला ∠BCD हा अंतर्लिखित ∠BAC एवढा असेल, तर स्पर्शिका-छेदिका कोनाच्या व्यत्यासाने रेषा CD स्पर्शिका असते!",
      semi: "Converse of Tangent-Secant Angle Theorem (if ∠BCD ≅ ∠BAC, CD is tangent)!",
      en: "By Converse of Tangent-Secant Theorem, ∠BCD = ∠BAC implies line CD is a tangent.",
    },
    explanationLatex: "\\angle BCD \\cong \\angle BAC \\implies CD\\text{ is tangent (Converse)}",
  },
  {
    id: "con2-q6",
    question: {
      mr: "[पान 96 आधारित] केंद्र C असणाऱ्या वर्तुळावर P बिंदू घेऊन केंद्र वापरून स्पर्शिका काढताना कोणती मूलभूत रचना केली जाते?",
      semi: "[Text p. 96 Check] Constructing a tangent AT point P using centre C directly uses:",
      en: "[Text p. 96 Method] Drawing tangent at P using centre C directly uses which basic construction?",
    },
    options: [
      { label: "रेषेवरील दिलेल्या बिंदूतून लंब रेषा काढणे", correct: true },
      { label: "रेषाखंडाचे ५ समान भाग करणे", correct: false },
      { label: "दोन रेषांमधील कोन दुभागणे", correct: false },
      { label: "त्रिकोणाचे परिवर्तुळ काढणे", correct: false },
    ],
    explanation: {
      mr: "किरण CP (CX) काढून त्यावरील P बिंदूतून जाणारी लंब रेषा l काढणे ही रचनेची मुख्य पायरी आहे!",
      semi: "Drawing perpendicular to ray CX through point P ON it!",
      en: "Constructing a line perpendicular to ray CX passing through point P on it.",
    },
    explanationLatex: "\\text{Perpendicular to ray } CX\\text{ through point } P",
  },
];
