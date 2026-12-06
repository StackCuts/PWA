import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type ConstM3Mode =
  | "text-method"
  | "ps42-q6"
  | "ps42-q7"
  | "semicircle-proof";

export interface ConstM3Problem {
  id: string;
  code: string;
  category: "ps42" | "examples";
  marks: 2 | 3;
  presetMode: ConstM3Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const CONST_M3_CONCEPTS: (ConceptStep & {
  linkedMode?: ConstM3Mode;
})[] = [
  {
    id: "outside-bisector-method",
    linkedMode: "text-method",
    title: {
      mr: "१. बाह्यबिंदूतून स्पर्शिका रचनेच्या ६ पायऱ्या (पान ९८)",
      semi: "1. Tangents from External Point: 6-Step Method (p. 98)",
      en: "1. Standard Method: Tangents from Exterior Point P (Fig. 4.14)",
    },
    body: {
      mr: "केंद्र O चे वर्तुळ व बाह्यबिंदू P घ्या. रेख OP चा लंबदुभाजक काढून मध्यबिंदू M मिळवा. आता M केंद्र व OM त्रिज्येचे वर्तुळ (किंवा कंस) काढून मूळ वर्तुळास A व B मध्ये छेदा; रेषा PA व PB या दोन स्पर्शिका तयार होतील!",
      semi: "Draw circle (O) and exterior point P. Join seg OP, construct its perpendicular bisector to locate midpoint M, draw auxiliary circle ⊙(M, OM) cutting original circle at A & B, then join tangents PA & PB!",
      en: "Draw circle with centre O and exterior point P. Construct perpendicular bisector of seg OP to find midpoint M. Draw arcs with centre M and radius OM cutting circle at A and B; draw tangent lines PA and PB.",
    },
    formulas: [
      {
        latex: "M = \\text{midpoint of } OP,\\qquad \\odot(M, OM) \\cap \\odot(O, r) = \\{A, B\\}",
      },
    ],
  },
  {
    id: "semicircle-proof",
    linkedMode: "semicircle-proof",
    title: {
      mr: "२. अर्धवर्तुळ कोन प्रमेयाचा आधार (पान ९८, Fig. 4.13)",
      semi: "2. Why It Works: Angle Inscribed in a Semicircle = 90°",
      en: "2. Proof Rationale: Semicircle Property (p. 98 Fig. 4.13)",
    },
    body: {
      mr: "रेख OP हा सहाय्यक वर्तुळाचा व्यास आहे; त्यामुळे अर्धवर्तुळात अंतर्लिखित झालेले ∠OAP आणि ∠OBP प्रत्येकी 90° असतात! त्रिज्या ⊥ रेषा असल्याने PA व PB आपोआप स्पर्शिका ठरतात आणि PA = PB समान लांबीच्या असतात.",
      semi: "Since OP is diameter of the auxiliary circle, angles ∠OAP & ∠OBP inscribed in a semicircle are ALWAYS 90°! Radius ⊥ line at A and B guarantees PA and PB are exact tangents (with PA = PB).",
      en: "With OP as diameter of auxiliary circle ⊙(M, OM), inscribed angles ∠OAP and ∠OBP equal 90°. By Tangent-Radius Theorem, PA and PB are tangents and PA = PB.",
    },
    formulas: [
      {
        latex: "\\angle OAP = \\angle OBP = 90^\\circ \\implies PA \\perp OA,\\; PB \\perp OB,\\; PA = PB",
      },
    ],
  },
  {
    id: "interior-midpoint-q6",
    linkedMode: "ps42-q6",
    title: {
      mr: "३. महत्त्वाची टीप: जेव्हा मध्यबिंदू M वर्तुळाच्या आत असतो (4.2 Q6)",
      semi: "3. Exam Insight: When Midpoint M Lies INSIDE Circle (4.2 Q6)",
      en: "3. Key Check: Midpoint M Inside Original Circle (Set 4.2 Q6)",
    },
    body: {
      mr: "सरावसंच 4.2 Q6 मध्ये त्रिज्या 3.4 सेमी आणि अंतर PQ = 5.5 सेमी आहे. येथे मध्यबिंदू M चे P पासून अंतर 5.5 / 2 = 2.75 सेमी < 3.4 सेमी असल्याने M वर्तुळाच्या आत येईल! घाबरू नका — लंबदुभाजक व MQ त्रिज्येचा कंस तीच अचूक स्पर्शिका देतो.",
      semi: "In Set 4.2 Q6 (r = 3.4 cm, PQ = 5.5 cm), midpoint M sits at 2.75 cm (< 3.4 cm), INSIDE the given circle! The perpendicular bisector & arc ⊙(M, MP) still intersect the circle at exact touchpoints A & B.",
      en: "Whenever r < OP < 2r (like Q6: r=3.4, PQ=5.5 ⇒ PM=2.75 < 3.4), midpoint M lies inside the given circle. As long as OP > r, ⊙(M, MP) always cuts the circle cleanly at two touchpoints.",
    },
    formulas: [
      {
        latex: "r < OP < 2r \\implies \\frac{OP}{2} < r\\;\\;(\\text{midpoint } M \\text{ inside } \\odot)",
      },
    ],
  },
  {
    id: "tangent-count-rule",
    linkedMode: "ps42-q7",
    title: {
      mr: "४. बाह्यबिंदूपासून कमाल २ स्पर्शिका (संकीर्ण 4 Q1(2))",
      semi: "4. Tangent Count Rule & Set 4.2 Q7 (7.3 cm Case)",
      en: "4. Maximum Tangents Rule (PS 4 Q1(2)) & Tangent Length",
    },
    body: {
      mr: "वर्तुळाच्या बाहेरील कोणत्याही बिंदूतून वर्तुळाला जास्तीत जास्त २ स्पर्शिका काढता येतात (आतील बिंदू: 0, वर्तुळावरील बिंदू: 1). पायथागोरसच्या प्रमेयाने स्पर्शिकाखंडाची लांबी √(d² − r²) असते.",
      semi: "From any exterior point (d > r), maximum tangents drawable = 2 (same length PA = PB = √(d² − r²)). Point ON circle = 1 tangent; INSIDE = 0.",
      en: "A point OUTSIDE the circle (d > r) allows at most 2 tangents of equal length √(d² − r²); ON circle allows 1; INSIDE allows 0 tangents.",
    },
    formulas: [
      {
        latex: "\\text{Outside } (d > r) \\implies 2\\text{ tangents},\\qquad PA = PB = \\sqrt{d^2 - r^2}",
      },
    ],
  },
];

export const CONST_M3_PROBLEMS: ConstM3Problem[] = [
  // ================= PRACTICE SET 4.2 (Q6–Q7, Page 99) =================
  {
    id: "ps42-q6",
    code: "4.2 • Q6",
    category: "ps42",
    marks: 3,
    presetMode: "ps42-q6",
    prompt: {
      mr: "सरावसंच 4.2 (6): P केंद्र व 3.4 सेमी त्रिज्या घेऊन एक वर्तुळ काढा. वर्तुळ केंद्रापासून 5.5 सेमी अंतरावर Q बिंदू घ्या. Q बिंदूतून वर्तुळाला स्पर्शिका काढा.",
      semi: "Set 4.2 Q6: Circle centre P, radius 3.4 cm; point Q at 5.5 cm from P → Construct tangents from Q.",
      en: "Set 4.2 Q6: Draw a circle with centre P and radius 3.4 cm. Take point Q at 5.5 cm from centre P. Construct tangents from Q.",
    },
    statementLatex: "\\text{Centre } P,\\; r = 3.4\\text{ cm},\\; PQ = 5.5\\text{ cm}\\;\\;(\\text{midpoint } M\\text{ at }2.75\\text{ cm})",
    steps: [
      {
        hint: {
          mr: "पायरी १: केंद्र P घेऊन 3.4 सेमी त्रिज्येचे वर्तुळ काढा. पट्टीने P पासून 5.5 सेमी अंतरावर बाह्यबिंदू Q घेऊन रेख PQ जोडा.",
          semi: "Step 1: Draw circle (P, r = 3.4 cm), mark exterior point Q with PQ = 5.5 cm, and join seg PQ.",
          en: "Draw circle with centre P and radius 3.4 cm; locate Q at PQ = 5.5 cm and draw segment PQ.",
        },
        latex: "\\odot(P,\\; 3.4\\text{ cm}),\\qquad PQ = 5.5\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: रेख PQ चा लंबदुभाजक काढून मध्यबिंदू M मिळवा (PM = 2.75 सेमी वर्तुळाच्या आत येईल). M केंद्र व PM त्रिज्येचे कंस मूळ वर्तुळाला A आणि B बिंदूत छेदणारे काढा.",
          semi: "Step 2: Construct perpendicular bisector of seg PQ to find midpoint M (2.75 cm from P); draw arcs (centre M, radius PM) cutting circle at A and B.",
          en: "Construct perpendicular bisector of seg PQ to get midpoint M; draw arc with centre M & radius MP cutting circle at A and B.",
        },
        latex: "PM = MQ = 2.75\\text{ cm},\\qquad \\odot(M, MP) \\cap \\odot(P, 3.4) = \\{A, B\\}",
      },
      {
        hint: {
          mr: "पायरी ३: बिंदू Q ला A आणि B शी जोडून रेषा QA व रेषा QB वाढवा ⇒ ह्या दोघी Q मधून काढलेल्या इष्ट स्पर्शिका आहेत! (QA = QB ≈ 4.3 सेमी)",
          semi: "Step 3: Draw rays/lines QA and QB ⇒ QA & QB are the required tangents from exterior point Q (QA = QB ≈ 4.3 cm)!",
          en: "Join lines QA and QB ⇒ these are the two required tangents from Q (tangent length ≈ 4.32 cm).",
        },
        latex: "\\text{Lines } QA \\& QB\\text{ are tangents}\\quad (QA = QB \\approx 4.3\\text{ cm})",
      },
    ],
    answerLatex: "\\text{Tangents } QA \\& QB\\text{ constructed from } Q\\; (PQ = 5.5,\\; r = 3.4)",
  },
  {
    id: "ps42-q7",
    code: "4.2 • Q7",
    category: "ps42",
    marks: 3,
    presetMode: "ps42-q7",
    prompt: {
      mr: "सरावसंच 4.2 (7): 4.1 सेमी त्रिज्या घेऊन एक वर्तुळ काढा. वर्तुळ केंद्रापासून 7.3 सेमी अंतरावरील बिंदूतून स्पर्शिका काढा.",
      semi: "Set 4.2 Q7: Draw circle (r = 4.1 cm) & tangents from a point at distance 7.3 cm from centre.",
      en: "Set 4.2 Q7: Draw a circle of radius 4.1 cm. Construct tangents to the circle from a point at 7.3 cm from centre.",
    },
    statementLatex: "r = 4.1\\text{ cm},\\;\\; OP = 7.3\\text{ cm}\\;\\;(\\text{midpoint } M\\text{ at }3.65\\text{ cm})",
    steps: [
      {
        hint: {
          mr: "पायरी १: केंद्र O घेऊन 4.1 सेमी त्रिज्येचे वर्तुळ काढा; O पासून 7.3 सेमी अंतरावर बाह्यबिंदू P घेऊन रेख OP जोडा.",
          semi: "Step 1: Draw circle (O, r = 4.1 cm), mark point P with OP = 7.3 cm, and draw seg OP.",
          en: "Construct circle (O, 4.1 cm), place exterior point P at OP = 7.3 cm, and join seg OP.",
        },
        latex: "\\odot(O,\\; 4.1\\text{ cm}),\\qquad OP = 7.3\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: रेख OP चा लंबदुभाजक काढून मध्यबिंदू M (OM = 3.65 सेमी) मिळवा; M केंद्र व OM त्रिज्येचे कंस मूळ वर्तुळाला A व B मध्ये छेदणारे काढा.",
          semi: "Step 2: Draw perpendicular bisector of seg OP to mark midpoint M (3.65 cm); draw arcs (centre M, radius OM) cutting circle at A and B.",
          en: "Bisect seg OP perpendicularly to find M (OM = 3.65 cm); draw auxiliary arcs (centre M, radius OM) cutting circle at A and B.",
        },
        latex: "OM = MP = 3.65\\text{ cm},\\qquad \\odot(M, OM) \\text{ cuts } \\odot(O, 4.1)\\text{ at } A, B",
      },
      {
        hint: {
          mr: "पायरी ३: रेषा PA आणि रेषा PB काढा ⇒ ह्या P बिंदूतून काढलेल्या दोन स्पर्शिका आहेत! (स्पर्शिका लांबी √(7.3² − 4.1²) ≈ 6.04 सेमी)",
          semi: "Step 3: Join tangent lines PA and PB ⇒ required tangents from P (PA = PB ≈ 6.04 cm)!",
          en: "Draw lines PA and PB ⇒ required tangents from exterior point P (PA = PB ≈ 6.04 cm).",
        },
        latex: "\\text{Tangents } PA \\& PB,\\qquad PA = PB = \\sqrt{7.3^2 - 4.1^2} \\approx 6.04\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Two tangents } PA \\& PB\\text{ constructed}\\;(OP = 7.3,\\; r = 4.1)",
  },

  // ================= TEXTBOOK METHOD & PROOF (Page 98) =================
  {
    id: "ex-42-text",
    code: "p.98 Fig.4.14",
    category: "examples",
    marks: 3,
    presetMode: "text-method",
    prompt: {
      mr: "पाठ्यपुस्तक रीत (पान 98, आकृती 4.14): केंद्र O असलेल्या कोणत्याही वर्तुळाला त्याच्या बाहेरील P बिंदूतून दोन स्पर्शिका काढण्याची प्रमाणित रीत लिहा.",
      semi: "Text Method (p. 98, Fig. 4.14): Standard 6-step procedure to construct tangents to ⊙(O) from exterior point P.",
      en: "Textbook Construction (p. 98, Fig. 4.14): Construct tangents to a circle (centre O) from exterior point P.",
    },
    statementLatex: "\\text{Aux circle with diameter } OP \\implies \\angle OAP = \\angle OBP = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: केंद्र O असलेले वर्तुळ व बाह्यबिंदू P घेऊन रेख OP काढा. कंपासने OP चा लंबदुभाजक काढून मध्यबिंदू M निश्चित करा.",
          semi: "Step 1: Draw circle (O), exterior point P, seg OP, and its perpendicular bisector to locate midpoint M.",
          en: "Draw circle (O) and outside point P; draw seg OP and its perpendicular bisector to locate midpoint M.",
        },
        latex: "\\perp\\text{ bisector of } OP \\implies \\text{midpoint } M",
      },
      {
        hint: {
          mr: "पायरी २: केंद्र M व त्रिज्या OM घेऊन वर्तुळ कंस काढा; तो मूळ वर्तुळास A व B बिंदूंत छेदेल. रेषा PA व रेषा PB काढा — याच दोन अपेक्षित स्पर्शिका होत!",
          semi: "Step 2: Draw arcs with centre M, radius OM intersecting circle at A and B, then draw lines PA and PB!",
          en: "Draw arcs of radius OM with centre M intersecting circle at A & B, and draw tangent lines PA & PB.",
        },
        latex: "\\text{Draw } \\odot(M, OM) \\to \\{A, B\\},\\quad \\text{join } PA \\& PB",
      },
    ],
    answerLatex: "\\text{Lines } PA \\text{ and } PB \\text{ are required tangents from } P",
  },
  {
    id: "ex-42-proof",
    code: "p.98 Proof",
    category: "examples",
    marks: 2,
    presetMode: "semicircle-proof",
    prompt: {
      mr: "पाठ्यपुस्तक विश्लेषण (पान 98, Fig. 4.13): केंद्र M व त्रिज्या OM घेऊन काढलेले कंस स्पर्शबिंदू A व B अचूक का देतात ते सिद्ध करा.",
      semi: "Text Analysis (p. 98, Fig. 4.13): Prove why intersections A, B with ⊙(M, OM) give true tangents PA & PB.",
      en: "Textbook Analysis (p. 98, Fig. 4.13): Explain why circle ⊙(M, OM) locates exact tangent points A & B.",
    },
    statementLatex: "OP\\text{ = diameter of } \\odot(M, OM) \\implies \\angle OAP = \\angle OBP = ?",
    steps: [
      {
        hint: {
          mr: "पायरी १: OP हा सहाय्यक वर्तुळ ⊙(M, OM) चा व्यास आहे व A, B हे त्या अर्धवर्तुळावरील बिंदू आहेत; म्हणून 'अर्धवर्तुळात अंतर्लिखित केलेला कोन काटकोन असतो' ⇒ ∠OAP = ∠OBP = 90°.",
          semi: "Step 1: Since OP is diameter of ⊙(M, OM), ∠OAP & ∠OBP are inscribed in a semicircle ⇒ ∠OAP = ∠OBP = 90°!",
          en: "OP is diameter of ⊙(M, OM), so inscribed angles in semicircle satisfy ∠OAP = ∠OBP = 90°.",
        },
        latex: "\\angle OAP = \\angle OBP = 90^\\circ\\;(\\text{angle in semicircle})",
      },
      {
        hint: {
          mr: "पायरी २: रेख OA व OB त्रिज्या असून त्रिज्या ⊥ रेषा PA / PB आहे; म्हणून स्पर्शिका प्रमेयाच्या व्यत्यासानुसार रेषा PA व PB या वर्तुळाच्या स्पर्शिका आहेत!",
          semi: "Step 2: Radius OA ⊥ line PA & radius OB ⊥ line PB ⇒ PA & PB are tangents (by Converse of Tangent Theorem)!",
          en: "Since radius OA ⊥ line PA and OB ⊥ line PB at their outer ends, PA and PB are tangents.",
        },
        latex: "OA \\perp PA,\\; OB \\perp PB \\implies PA, PB\\text{ are tangents}",
      },
    ],
    answerLatex: "\\angle OAP = \\angle OBP = 90^\\circ \\text{ proves } PA \\& PB \\text{ are tangents}",
  },
];

export const CONST_M3_QUIZ: TrigQuizQuestion[] = [
  {
    id: "con3-q1",
    question: {
      mr: "[बोर्ड संकीर्ण 4 Q1(2)] वर्तुळाबाहेरील बिंदूतून वर्तुळाला जास्तीत जास्त ............... स्पर्शिका काढता येतात.",
      semi: "[Official PS 4 Q1(2)] The maximum number of tangents that can be drawn to a circle from a point outside it is:",
      en: "[Official PS 4 Q1(2)] Maximum number of tangents that can be drawn to a circle from a point outside it is:",
    },
    options: [
      { label: "2", correct: true },
      { label: "1", correct: false },
      { label: "एक आणि एकच (One and only one)", correct: false },
      { label: "0", correct: false },
    ],
    explanation: {
      mr: "वर्तुळाबाहेरील कोणत्याही बिंदूतून वर्तुळाला नेहमी जास्तीत जास्त २ स्पर्शिका काढता येतात (आणि त्या दोन्हींची लांबी समान असते)!",
      semi: "From an outside point, maximum 2 equal-length tangents can be drawn to the circle!",
      en: "Exactly 2 tangents (of equal length PA = PB) can be drawn from a point outside the circle.",
    },
    explanationLatex: "\\text{Point OUTSIDE circle} \\implies 2\\text{ tangents}",
  },
  {
    id: "con3-q2",
    question: {
      mr: "[पान 98 आकृती 4.14 आधारित] बाह्यबिंदू P मधून स्पर्शिका काढण्यासाठी सर्वप्रथम रेख OP चा कोणता गुणधर्म/रचना काढतात?",
      semi: "[Text p. 98 Fig. 4.14 Check] To draw tangents from exterior point P, we first construct the ............... of seg OP.",
      en: "[Text p. 98 Fig. 4.14 Check] First step on seg OP when constructing tangents from outside point P is drawing its:",
    },
    options: [
      { label: "कोनदुभाजक (Angle bisector)", correct: false },
      { label: "लंबदुभाजक — मध्यबिंदू M साठी (Perpendicular bisector)", correct: true },
      { label: "समांतर रेषा (Parallel line)", correct: false },
      { label: "जीवा (Chord)", correct: false },
    ],
    explanation: {
      mr: "रेख OP चा लंबदुभाजक काढून मध्यबिंदू M मिळवल्यावरच OM त्रिज्येचे सहाय्यक वर्तुळ काढता येते!",
      semi: "Perpendicular bisector of OP gives exact midpoint M (centre of the auxiliary circle)!",
      en: "Constructing the perpendicular bisector of seg OP locates midpoint M, the centre for circle ⊙(M, OM).",
    },
    explanationLatex: "\\perp\\text{ bisector of } OP \\implies \\text{midpoint } M",
  },
  {
    id: "con3-q3",
    question: {
      mr: "[पान 98 प्रमेय आधारित] सहाय्यक वर्तुळ ⊙(M, OM) मुळे स्पर्शबिंदू A व B पाशी ∠OAP = 90° का असतो?",
      semi: "[Text p. 98 Proof Check] Why does auxiliary circle ⊙(M, OM) ensure ∠OAP = 90°?",
      en: "[Text p. 98 Proof Check] Auxiliary circle ⊙(M, OM) guarantees ∠OAP = 90° because:",
    },
    options: [
      { label: "एकाच कंसात अंतर्लिखित कोन एकरूप असतात", correct: false },
      { label: "अर्धवर्तुळात अंतर्लिखित केलेला कोन काटकोन असतो", correct: true },
      { label: "चक्रीय चौकोनाचे संमुख कोन पूरक असतात", correct: false },
      { label: "समान जीवांशी संबंधित कंस एकरूप असतात", correct: false },
    ],
    explanation: {
      mr: "पान 98 विश्लेषण: OP व्यास असल्याने ∠OAP हा अर्धवर्तुळात अंतर्लिखित झालेला कोन आहे ⇒ म्हणून तो काटकोन (90°) असतो!",
      semi: "OP is diameter of ⊙(M, OM), and any angle inscribed in a semicircle is a right angle (90°)!",
      en: "Angle inscribed in a semicircle (with diameter OP) is always a right angle (90°).",
    },
    explanationLatex: "\\angle OAP = 90^\\circ\\;(\\text{Angle inscribed in semicircle})",
  },
  {
    id: "con3-q4",
    question: {
      mr: "[सरावसंच 4.2 Q6 आधारित] जर वर्तुळाची त्रिज्या 3.4 सेमी आणि PQ = 5.5 सेमी असेल, तर मध्यबिंदू M वर्तुळाच्या कुठे असेल?",
      semi: "[Set 4.2 Q6 Check] With radius = 3.4 cm and PQ = 5.5 cm, where does midpoint M of PQ lie?",
      en: "[Set 4.2 Q6 Check] For radius 3.4 cm and PQ = 5.5 cm, midpoint M of seg PQ lies:",
    },
    options: [
      { label: "वर्तुळाच्या बाहेर (Outside the circle)", correct: false },
      { label: "वर्तुळाच्या आत — कारण PM = 2.75 < 3.4 (Inside circle)", correct: true },
      { label: "नक्की वर्तुळावर (On the circle)", correct: false },
      { label: "स्पर्शरेषेवर (On the tangent)", correct: false },
    ],
    explanation: {
      mr: "PM = 5.5 / 2 = 2.75 सेमी < त्रिज्या 3.4 सेमी ⇒ केंद्र P पासून अंतर त्रिज्येपेक्षा लहान असल्याने M वर्तुळाच्या आत असतो!",
      semi: "PM = 5.5 / 2 = 2.75 cm < radius 3.4 cm ⇒ M lies INSIDE the given circle!",
      en: "Since PM = 2.75 cm < radius 3.4 cm, midpoint M lies inside the original circle.",
    },
    explanationLatex: "PM = \\frac{5.5}{2} = 2.75 < 3.4 \\implies M\\text{ inside } \\odot",
  },
  {
    id: "con3-q5",
    question: {
      mr: "[सरावसंच 4.2 Q7 आधारित] त्रिज्या 4.1 सेमी व केंद्रापासून 7.3 सेमी अंतरावरील P बिंदूतून काढलेल्या दोन्ही स्पर्शिकाखंडांचा कोणता संबंध नेहमी सत्य असतो?",
      semi: "[Set 4.2 Q7 Check] For tangents PA & PB drawn from P at 7.3 cm (r = 4.1 cm), which is ALWAYS true?",
      en: "[Set 4.2 Q7 Check] For tangents PA and PB drawn from outside point P (d = 7.3, r = 4.1):",
    },
    options: [
      { label: "PA > PB", correct: false },
      { label: "PA = PB (समान लांबीचे स्पर्शिकाखंड)", correct: true },
      { label: "PA + PB = 7.3 सेमी", correct: false },
      { label: "PA = 4.1 सेमी", correct: false },
    ],
    explanation: {
      mr: "स्पर्शिकाखंड प्रमेयानुसार बाह्यबिंदू P पासून वर्तुळाला काढलेल्या दोन्ही स्पर्शिकाखंडांची लांबी समान असते (PA = PB ≈ 6.04 सेमी)!",
      semi: "By Tangent Segment Theorem, tangents drawn from an external point have equal lengths: PA = PB!",
      en: "Tangent segments drawn from an exterior point to a circle are congruent: PA = PB (≈ 6.04 cm).",
    },
    explanationLatex: "PA \\cong PB \\approx \\sqrt{7.3^2 - 4.1^2} \\approx 6.04\\text{ cm}",
  },
  {
    id: "con3-q6",
    question: {
      mr: "[पान 98 आधारित] सहाय्यक वर्तुळ काढताना कंपासमध्ये कोणती त्रिज्या व कोणता केंद्रबिंदू घेतात?",
      semi: "[Text p. 98 Check] To draw the auxiliary circle (arcs cutting at A & B), we take centre ...... & radius ......",
      en: "[Text p. 98 Check] Which centre and radius are used for the auxiliary circle intersecting at A and B?",
    },
    options: [
      { label: "केंद्र O, त्रिज्या OP", correct: false },
      { label: "केंद्र P, त्रिज्या r", correct: false },
      { label: "केंद्र M (मध्यबिंदू), त्रिज्या OM", correct: true },
      { label: "केंद्र O, त्रिज्या OM", correct: false },
    ],
    explanation: {
      mr: "पान 98 पायरी (4): 'केंद्र M व त्रिज्या OM घेऊन वर्तुळ कंस काढा!' हा कंस O व P मधून जातो आणि A व B मध्ये छेदतो.",
      semi: "Textbook Step (4): Take centre M (midpoint of OP) and radius OM (which equals MP)!",
      en: "Step (4) uses midpoint M as centre and OM (= MP) as radius so OP becomes the diameter.",
    },
    explanationLatex: "\\odot(M,\\; OM)\\quad\\text{where } OM = MP = \\frac{1}{2}OP",
  },
];
