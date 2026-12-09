import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type CircleM4Mode =
  | "q6-touching-ms"
  | "q9-chord-radius"
  | "q22-common-tangent"
  | "q25-orthocentre";

export interface CircleM4Problem {
  id: string;
  code: string;
  category: "q2-12" | "q13-19" | "q20-25";
  marks: 2 | 3 | 4;
  presetMode: CircleM4Mode;
  presetParam: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const CIRCLE_M4_CONCEPTS: (ConceptStep & {
  linkedMode?: CircleM4Mode;
})[] = [
  {
    id: "ps3-touching-ratios",
    linkedMode: "q6-touching-ms",
    title: {
      mr: "१. स्पर्शवर्तुळे + काटकोन पॅटर्न (Q5, Q6, Q19)",
      semi: "1. Touching Circles + Right Triangle Patterns (Q5, Q6, Q19)",
      en: "1. Touching Circles & Circumscribed Parallelogram (Q5–Q8, Q19)",
    },
    body: {
      mr: "संकीर्ण ३ मधील HOTS पॅटर्न: (1) वर्तुळाभोवती परिलिखित समांतरभुज चौकोन हा नेहमी समभुज (Rhombus) असतो (Q5); (2) अंतर्स्पर्शी केंद्रांतील अंतर MN = R − r आणि स्पर्शिका ⊥ त्रिज्या वापरून MS : SR = 2 : 1 (Q6); (3) अंतर्स्पर्शी लहान वर्तुळाचा व्यास DE असल्यास अर्धवर्तुळ कोन 90° ⇒ जीवा EA = AB (Q19).",
      semi: "Key Exam Patterns: (1) Parallelogram circumscribing a circle is always a rhombus (Q5: AD = AE + EB); (2) Internal touch + tangent radius at S forms right △NSM ⇒ MS:SR = 2:1 (Q6); (3) Semicircle ∠EAD = 90° bisects outer chord EB (Q19).",
      en: "Master HOTS Patterns: (1) Parallelogram circumscribing a circle has AB+CD = BC+AD ⇒ Rhombus (Q5); (2) In Q6, MN = R − r and NS ⊥ MR yields MS by Pythagoras; (3) In Q19, inner diameter DE gives ∠EAD = 90° ⇒ EA = AB.",
    },
    formulas: [
      {
        latex: "\\text{Q5: } AD = AB = AE + EB \\qquad\\mid\\qquad \\text{Q6: } MN = R - r,\\;\\; MS = \\sqrt{MN^2 - r^2}",
      },
    ],
  },
  {
    id: "ps3-chord-bisector",
    linkedMode: "q9-chord-radius",
    title: {
      mr: "२. समांतर जीवा व मध्यबिंदू त्रिज्या नियम (Q9, Q10★, Q21)",
      semi: "2. Parallel Chord, Intercepts & Radius Calculation (Q9, Q10★, Q21)",
      en: "2. Midpoint-Radius, Parallel Intercepts & Chords (Q9, Q10★, Q21)",
    },
    body: {
      mr: "Q9: त्रिज्या OP च्या मध्यबिंदू Q मधून स्पर्शिकेस समांतर जीवा RS काढल्यास OQ = r/2 आणि RQ = RS/2 ⇒ (r/2)² + 6² = r² ⇒ r = 4√3! Q10★: तीन समांतर रेषांच्या आंतरछेद प्रमेयाने AP ∥ CT ∥ BQ ⇒ PT = TQ ⇒ △CTP ≅ △CTQ ⇒ CP ≅ CQ! Q21: व्यासाचा छेद (r−5)(r+5) = 9×16 ⇒ r = 13!",
      semi: "Q9: OQ = r/2 & RQ = 6 ⇒ (r/2)² + 36 = r² ⇒ r = 4√3! Q10★: Parallel intercepts AP∥CT∥BQ make PT = TQ ⇒ CP ≅ CQ! Q21 shortcut: (r−5)(r+5) = 9×16 ⇒ r = 13!",
      en: "Q9 uses 30°-60°-90° / Pythagoras with OQ = r/2. Q10★ uses intercepts of three parallel lines (Ch.1) to prove PT = TQ. Q21 yields radius r = 13 via perpendicular bisector or chord segments.",
    },
    formulas: [
      {
        latex: "\\text{Q9: } \\left(\\frac{r}{2}\\right)^2 + 6^2 = r^2 \\implies r = 4\\sqrt{3} \\qquad\\mid\\qquad \\text{Q21: } r^2 - 5^2 = 9 \\times 16 \\implies r = 13",
      },
    ],
  },
  {
    id: "ps3-common-tangent-secants",
    linkedMode: "q22-common-tangent",
    title: {
      mr: "३. छेदणाऱ्या दोन वर्तुळांची सामाईक स्पर्शिका (Q22★, Q23★, Q24★)",
      semi: "3. Two Intersecting Circles HOTS Proofs (Q22★, Q23★, Q24★)",
      en: "3. Starred Proof Strategies for Two Intersecting Circles (Q22★–Q24★)",
    },
    body: {
      mr: "सर्व ★ सिद्धतेत सामाईक जीवा (SR, MN किंवा AE) काढा! Q22★ व Q24★ मध्ये स्पर्शिका-छेदिका कोनाच्या पर्यायी विधानाने दोन्ही कोन एकत्र मिळून विरुद्ध कोन 180° देतात. Q23★ मध्ये दोन्ही चक्रीय चौकोनांचा वापर करून आंतरकोन 180° ⇒ रेख SQ ∥ रेख RP सिद्ध होते!",
      semi: "Golden HOTS Trick: Always draw the common chord (SR, MN, or AE)! Then apply Tangent-Secant Theorem (Q22★, Q24★) or two cyclic quads (Q23★) to link angles from both circles!",
      en: "Always construct the common chord first! Q22★ & Q24★ pair Tangent-Secant angles on both sides; Q23★ chains two cyclic quadrilaterals RMNP & SMNQ via exterior angle congruence.",
    },
    formulas: [
      {
        latex: "\\text{Q22}^\\star:\\; \\angle RPQ = \\angle RSP,\\;\\angle RQP = \\angle RSQ \\implies \\angle PRQ + \\angle PSQ = 180^\\circ",
      },
    ],
  },
  {
    id: "ps3-orthocentre-incentre",
    linkedMode: "q25-orthocentre",
    title: {
      mr: "४. शिरोलंबसंपात O हा △DEF चा अंतर्मध्य (Q25★ HOTS)",
      semi: "4. Orthocentre O = Incentre of Pedal △DEF (Q25★ Classic HOTS)",
      en: "4. Orthocentre O as Incentre of △DEF (Q25★ 4-Mark HOTS)",
    },
    body: {
      mr: "तीन शिरोलंब AD, BE, CF बिंदू O मध्ये छेदतात. चार एकवर्तुळी बिंदूंचे ३ संच शोधा: (1) □BFOD चक्रीय (90°+90°=180°) ⇒ ∠ODF = ∠OBF; (2) □ODEC चक्रीय ⇒ ∠ODE = ∠OCE; (3) B,F,E,C एकाच वर्तुळावर (∠BFC = ∠BEC = 90°) ⇒ ∠FBE = ∠FCE ⇒ ∠ODF = ∠ODE! म्हणजेच किरण DO ∠FDE चा दुभाजक आहे ⇒ O अंतर्मध्य!",
      semi: "Three cyclic quads unlock Q25★ cleanly: □BFOD (⇒ ∠ODF = ∠OBF), □ODEC (⇒ ∠ODE = ∠OCE), and B,F,E,C concyclic (90° on same side of BC ⇒ ∠OBF = ∠OCE)! Hence DO bisects ∠FDE ⇒ O is incentre of △DEF!",
      en: "Chain 3 cyclic proofs: □BFOD gives ∠ODF = ∠OBF; □ODEC gives ∠ODE = ∠OCE; concyclic B,F,E,C gives ∠FBE = ∠FCE ⇒ ∠ODF = ∠ODE ⇒ DO bisects ∠FDE (similarly EO bisects ∠DEF).",
    },
    formulas: [
      {
        latex: "\\angle ODF = \\angle OBF = \\angle OCE = \\angle ODE \\implies OD\\text{ bisects }\\angle FDE",
      },
    ],
  },
];

export const CIRCLE_M4_PROBLEMS: CircleM4Problem[] = [
  // ================= CATEGORY 1: Q2 TO Q12★ (Pages 84–86) =================
  {
    id: "ps3-q2",
    code: "Q2",
    category: "q2-12",
    marks: 3,
    presetMode: "q9-chord-radius",
    presetParam: 9,
    prompt: {
      mr: "संकीर्ण 3 (Q2) (पान 84, Fig. 3.82): केंद्र O वर्तुळास रेषा l बिंदू P मध्ये स्पर्श करते, त्रिज्या 9 सेमी: (1) d(O,P)=? का? (2) d(O,Q)=8 सेमी तर Q कोठे? (3) d(O,R)=15 सेमी तर रेषा l वर R ची किती स्थाने व P पासून अंतर किती?",
      semi: "PS 3 Q2 (Fig. 3.82): Radius = 9 cm, tangent l at P. Find (1) d(O,P); (2) Q if d(O,Q)=8; (3) positions of R if d(O,R)=15 cm & distance from P.",
      en: "PS 3 Q2 (p. 84): Line l touches circle (O, r = 9 cm) at P. (1) d(O,P)=? Why? (2) Where is Q if d(O,Q)=8 cm? (3) If d(O,R)=15 cm (note English print says PQ=15), find locations of R on l and distance PR.",
    },
    statementLatex: "OP = 9\\text{ cm},\\;\\; OP \\perp l",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1) व (2)]: (1) d(O, P) = 9 सेमी (त्रिज्या व स्पर्शबिंदू अंतर). (2) d(O, Q) = 8 < 9 (त्रिज्येपेक्षा लहान) असल्याने बिंदू Q वर्तुळाच्या अंतर्भागात असेल.",
          semi: "Step 1 (1 & 2): d(O,P) = 9 cm (tangent ⊥ radius). d(O,Q) = 8 < 9 ⇒ point Q lies INSIDE circle!",
          en: "(1) d(O, P) = 9 cm (radius at point of contact). (2) Since 8 < 9, Q lies in the interior of the circle.",
        },
        latex: "(1)\\; d(O,P)=9\\text{ cm},\\qquad (2)\\; Q\\text{ lies in interior}",
      },
      {
        hint: {
          mr: "पायरी २ [(3)]: काटकोन △OPR मध्ये OR = 15, OP = 9 ⇒ PR = √(15² − 9²) = √(225 − 81) = √144 = 12 सेमी! रेषा l वर P च्या दोन्ही बाजूंना २ स्थाने (12 सेमी अंतरावर) असतील.",
          semi: "Step 2 (3): PR = √(15² − 9²) = 12 cm. So 2 positions of R on line l (one on each side of P, 12 cm away)!",
          en: "(3) In right △OPR (tangent theorem), PR = √(15² − 9²) = 12 cm. There are 2 locations on line l, 12 cm from P on either side.",
        },
        latex: "(3)\\; PR = \\sqrt{15^2 - 9^2} = 12\\text{ cm (2 locations on }l)",
      },
    ],
    answerLatex: "(1)\\; 9\\text{ cm},\\; (2)\\;\\text{Interior},\\; (3)\\; 2\\text{ pts at }12\\text{ cm}",
  },
  {
    id: "ps3-q3",
    code: "Q3",
    category: "q2-12",
    marks: 3,
    presetMode: "q9-chord-radius",
    presetParam: 6,
    prompt: {
      mr: "संकीर्ण 3 (Q3) (पान 84, Fig. 3.83): M वर्तुळकेंद्र व रेख KL स्पर्शिकाखंड आहे. जर MK = 12, KL = 6√3 तर (1) वर्तुळाची त्रिज्या व (2) ∠K आणि ∠M काढा.",
      semi: "PS 3 Q3 (Fig. 3.83): Tangent KL = 6√3, MK = 12 → Find (1) radius ML & (2) ∠K, ∠M.",
      en: "PS 3 Q3 (Fig. 3.83): M is centre, seg KL is tangent segment, MK = 12, KL = 6√3. Find (1) radius (2) ∠K & ∠M.",
    },
    statementLatex: "\\angle MLK = 90^\\circ,\\;\\; MK = 12,\\;\\; KL = 6\\sqrt{3}",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1)]: स्पर्शिका प्रमेयाने ∠MLK = 90°. पायथागोरस: ML = √(12² − (6√3)²) = √(144 − 108) = √36 = 6!",
          semi: "Step 1 (1): ∠MLK = 90° ⇒ ML = √(144 − 108) = √36 = 6!",
          en: "(1) Tangent theorem ⇒ ∠MLK = 90°. Pythagoras: ML = √(12² − (6√3)²) = √(144 − 108) = 6.",
        },
        latex: "ML = \\sqrt{144 - 108} = 6",
      },
      {
        hint: {
          mr: "पायरी २ [(2)]: त्रिज्या ML = 6 = ½ MK असल्याने 30°-60°-90° प्रमेयाच्या व्यत्यासाने ∠K = 30° व उरलेला ∠M = 60°!",
          semi: "Step 2 (2): Since ML = ½ MK (6 = ½×12) ⇒ ∠K = 30° and ∠M = 60°!",
          en: "(2) Since ML = ½ MK, by converse of 30°-60°-90° theorem, ∠K = 30° and ∠M = 60°.",
        },
        latex: "\\angle K = 30^\\circ,\\qquad \\angle M = 60^\\circ",
      },
    ],
    answerLatex: "\\text{Radius} = 6,\\;\\; \\angle K = 30^\\circ,\\;\\; \\angle M = 60^\\circ",
  },
  {
    id: "ps3-q4",
    code: "Q4",
    category: "q2-12",
    marks: 3,
    presetMode: "q9-chord-radius",
    presetParam: 7,
    prompt: {
      mr: "संकीर्ण 3 (Q4) (पान 84, Fig. 3.84): केंद्र O, स्पर्शिकाखंड AB व AC. त्रिज्या r व l(AB) = r असेल तर दाखवा □ABOC चौरस आहे.",
      semi: "PS 3 Q4 (Fig. 3.84): Tangents AB, AC with radius r & AB = r → Prove □ABOC is a square.",
      en: "PS 3 Q4 (Fig. 3.84): Seg AB, AC are tangent segments, radius = r & l(AB) = r. Prove □ABOC is a square.",
    },
    statementLatex: "OB = OC = r,\\;\\; AB = r",
    steps: [
      {
        hint: {
          mr: "पायरी १: स्पर्शिकाखंड प्रमेयाने AB = AC = r. तसेच OB = OC = r (त्रिज्या) ⇒ चारही बाजू समान (AB = BO = OC = CA = r) ⇒ □ABOC समभुज चौकोन आहे.",
          semi: "Step 1: Tangent segments theorem ⇒ AB = AC = r. With radii OB = OC = r, all 4 sides = r (rhombus).",
          en: "By tangent segments theorem, AB = AC = r. Also OB = OC = r (radii) ⇒ all four sides = r (rhombus).",
        },
        latex: "AB = BO = OC = CA = r",
      },
      {
        hint: {
          mr: "पायरी २: स्पर्शिका प्रमेयाने ∠OBA = 90°. ज्या समभुज चौकोनाचा एक कोन 90° असतो तो चौरस असतो ⇒ □ABOC चौरस सिद्ध!",
          semi: "Step 2: ∠OBA = 90° (tangent ⊥ radius). A rhombus with a 90° angle is a square ✓",
          en: "By tangent theorem, ∠OBA = 90°. A rhombus with one right angle is a square ⇒ □ABOC is a square.",
        },
        latex: "\\angle OBA = 90^\\circ \\implies \\square ABOC \\text{ is a square}",
      },
    ],
    answerLatex: "\\text{Proved: } \\square ABOC \\text{ is a square}",
  },
  {
    id: "ps3-q5",
    code: "Q5",
    category: "q2-12",
    marks: 3,
    presetMode: "q9-chord-radius",
    presetParam: 10,
    prompt: {
      mr: "संकीर्ण 3 (Q5) (पान 85, Fig. 3.85): समांतरभुज □ABCD वर्तुळाभोवती परिलिखित (स्पर्शबिंदू E,F,G,H). जर AE = 4.5, EB = 5.5 तर AD काढा.",
      semi: "PS 3 Q5 (Fig. 3.85): Parallelogram □ABCD circumscribes circle; AE = 4.5, EB = 5.5 → Find AD.",
      en: "PS 3 Q5 (Fig. 3.85): □ABCD is a parallelogram circumscribing circle (T) at E, F, G, H. If AE = 4.5, EB = 5.5, find AD.",
    },
    statementLatex: "AB = AE + EB = 4.5 + 5.5 = 10",
    steps: [
      {
        hint: {
          mr: "पायरी १: स्पर्शिकाखंड समान असल्याने AE = AH, BE = BF, CG = CF, DG = DH. या सर्वांची बेरीज: AB + CD = BC + AD.",
          semi: "Step 1: Equal tangent segments give AE=AH, BE=BF, CG=CF, DG=DH ⇒ AB + CD = BC + AD.",
          en: "Summing tangent segments (AE=AH, BE=BF, CF=CG, DG=DH) gives AB + CD = BC + AD.",
        },
        latex: "AB + CD = BC + AD",
      },
      {
        hint: {
          mr: "पायरी २: समांतरभुज चौकोनाच्या संमुख बाजू समान (CD = AB व BC = AD) ⇒ 2AB = 2AD ⇒ AD = AB = 4.5 + 5.5 = 10!",
          semi: "Step 2: Opposite sides of parallelogram equal (CD=AB, BC=AD) ⇒ 2AB = 2AD ⇒ AD = AB = 10!",
          en: "Since CD = AB and BC = AD in parallelogram, 2AB = 2AD ⇒ AD = AB = 4.5 + 5.5 = 10.",
        },
        latex: "AD = AB = 4.5 + 5.5 = 10",
      },
    ],
    answerLatex: "AD = 10",
  },
  {
    id: "ps3-q6",
    code: "Q6",
    category: "q2-12",
    marks: 4,
    presetMode: "q6-touching-ms",
    presetParam: 2.5,
    prompt: {
      mr: "संकीर्ण 3 (Q6) (पान 85, Fig. 3.86): केंद्र M व केंद्र N ची अंतर्स्पर्शी वर्तुळे T मध्ये स्पर्श करतात; त्रिज्या RM लहान वर्तुळास S मध्ये स्पर्श करते. त्रिज्या 9 व 2.5 सेमी तर (1) MT (2) MN (3) ∠NSM व MS:SR गुणोत्तर काढा.",
      semi: "PS 3 Q6 (Fig. 3.86): Radii R=9, r=2.5 touch internally at T; RM touches smaller at S. Find (1) MT (2) MN (3) ∠NSM & ratio MS:SR.",
      en: "PS 3 Q6 (Fig. 3.86): Circles (M, 9 cm) & (N, 2.5 cm) touch internally at T; RM touches inner circle at S. Find MT, MN, ∠NSM & MS:SR.",
    },
    statementLatex: "R = 9\\text{ cm},\\;\\; r = 2.5\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1)–(3)]: (1) MT = मोठ्या वर्तुळाची त्रिज्या = 9 सेमी; (2) अंतर्स्पर्शी केंद्रांतील अंतर MN = 9 − 2.5 = 6.5 सेमी; (3) स्पर्शिका प्रमेयाने ∠NSM = 90°!",
          semi: "Step 1 (1–3): MT = 9 cm (radius); MN = 9 − 2.5 = 6.5 cm; ∠NSM = 90° (tangent ⊥ NS)!",
          en: "(1) MT = 9 cm (radius). (2) MN = 9 − 2.5 = 6.5 cm (internal touch). (3) ∠NSM = 90° (tangent theorem).",
        },
        latex: "MT = 9,\\quad MN = 6.5,\\quad \\angle NSM = 90^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ (MS : SR): काटकोन △NSM मध्ये MS = √(6.5² − 2.5²) = √(9 × 4) = 6 सेमी. MR = 9 असल्याने SR = 9 − 6 = 3 सेमी ⇒ MS : SR = 6 : 3 = 2 : 1!",
          semi: "Step 2: MS = √(6.5² − 2.5²) = 6 cm. SR = MR − MS = 9 − 6 = 3 cm ⇒ MS : SR = 6 : 3 = 2 : 1!",
          en: "In △NSM, MS = √(6.5² − 2.5²) = √36 = 6 cm. Since MR = 9 cm, SR = 9 − 6 = 3 cm ⇒ MS : SR = 6 : 3 = 2 : 1.",
        },
        latex: "MS = 6,\\; SR = 3 \\implies MS : SR = 2 : 1",
      },
    ],
    answerLatex: "MT=9,\\; MN=6.5,\\; \\angle NSM=90^\\circ,\\; MS:SR = 2:1",
  },
  {
    id: "ps3-q7",
    code: "Q7",
    category: "q2-12",
    marks: 3,
    presetMode: "q6-touching-ms",
    presetParam: 3.0,
    prompt: {
      mr: "संकीर्ण 3 (Q7) (पान 85–86, Fig. 3.87): केंद्र X व Y ची स्पर्शवर्तुळे Z मध्ये स्पर्श करतात; Z मधून जाणारी छेदिका A व B मध्ये छेदते तर रिकाम्या जागा भरून त्रिज्या XA ∥ त्रिज्या YB सिद्ध करा.",
      semi: "PS 3 Q7 (Fig. 3.87, Blanks): Externally touching circles at Z; secant A–Z–B → Prove radius XA ∥ radius YB.",
      en: "PS 3 Q7 (p. 85–86 Fill-in-blanks): Circles (X, Y) touch at Z; secant cuts them at A, B. Complete proof that radius XA ∥ radius YB.",
    },
    statementLatex: "\\text{Construction: Draw seg } XZ\\text{ and seg } YZ",
    steps: [
      {
        hint: {
          mr: "पायरी १ (रिक्त जागा १–५): X, Z, Y एकरेषीय आहेत. ∠XZA ≅ ∠BZY (विरुद्ध कोन = a). XA ≅ XZ (एकाच वर्तुळाच्या त्रिज्या) ⇒ ∠XAZ = ∠XZA = a!",
          semi: "Step 1 (Blanks 1–5): seg YZ; X,Z,Y collinear; ∠XZA ≅ ∠BZY (=a); XA ≅ XZ (radii) ⇒ ∠XAZ = ∠XZA = a.",
          en: "Draw seg YZ; X, Z, Y are collinear; ∠XZA ≅ ∠BZY (vert opp); XA ≅ XZ (radii) ⇒ ∠XAZ = ∠XZA = a.",
        },
        latex: "\\angle XAZ = \\angle XZA = a,\\qquad YB \\cong YZ \\implies \\angle BZY = \\angle YBZ = a",
      },
      {
        hint: {
          mr: "पायरी २ (रिक्त जागा ६–८): YB ≅ YZ (त्रिज्या) ⇒ ∠BZY = ∠YBZ = a. म्हणून ∠XAZ = ∠YBZ ⇒ व्युत्क्रम कोन कसोटीने (alternate angles test) त्रिज्या XA ∥ त्रिज्या YB सिद्ध!",
          semi: "Step 2 (Blanks 6–8): ∠XAZ = ∠YBZ (= a) ⇒ radius XA ∥ radius YB (alternate angles test) ✓",
          en: "From (I),(II),(III): ∠XAZ = ∠YBZ ⇒ radius XA ∥ radius YB (by alternate angles test).",
        },
        latex: "\\angle XAZ = \\angle YBZ \\implies \\text{radius } XA \\parallel \\text{radius } YB",
      },
    ],
    answerLatex: "\\text{Proved: radius } XA \\parallel \\text{radius } YB",
  },
  {
    id: "ps3-q8",
    code: "Q8",
    category: "q2-12",
    marks: 3,
    presetMode: "q6-touching-ms",
    presetParam: 2.8,
    prompt: {
      mr: "संकीर्ण 3 (Q8) (पान 86, Fig. 3.88): केंद्र X व Y ची अंतर्स्पर्शी वर्तुळे Z मध्ये स्पर्श करतात. मोठ्या वर्तुळाची जीवा BZ लहान वर्तुळास A मध्ये छेदते तर दाखवा रेख AX ∥ रेख BY.",
      semi: "PS 3 Q8 (Fig. 3.88): Internally touching circles (X, Y) at Z; chord B–A–Z → Prove seg AX ∥ seg BY.",
      en: "PS 3 Q8 (Fig. 3.88): Circles (X, Y) touch internally at Z. Chord BZ cuts inner circle at A. Prove seg AX ∥ seg BY.",
    },
    statementLatex: "Y\\text{-}X\\text{-}Z\\text{ collinear},\\;\\; XA = XZ,\\;\\; YB = YZ",
    steps: [
      {
        hint: {
          mr: "पायरी १: स्पर्शवर्तुळांच्या प्रमेयाने Y-X-Z एकरेषीय. समद्विभुज △XAZ मध्ये XA = XZ ⇒ ∠XAZ = ∠XZA. तसेच △YBZ मध्ये YB = YZ ⇒ ∠YBZ = ∠YZB.",
          semi: "Step 1: Isosceles △XAZ & △YBZ give ∠XAZ = ∠XZA and ∠YBZ = ∠YZB.",
          en: "Since Y-X-Z and Z-A-B are collinear, ∠XAZ = ∠XZA (XA=XZ) and ∠YBZ = ∠YZB (YB=YZ).",
        },
        latex: "\\angle XAZ = \\angle XZA = \\angle YZB = \\angle YBZ",
      },
      {
        hint: {
          mr: "पायरी २: ∠XZA व ∠YZB एकच कोन असल्याने ∠XAZ ≅ ∠YBZ ⇒ संगत कोन कसोटीने (corresponding angles test) रेख AX ∥ रेख BY सिद्ध!",
          semi: "Step 2: ∠XAZ ≅ ∠YBZ ⇒ seg AX ∥ seg BY by corresponding angles test ✓",
          en: "Hence ∠XAZ ≅ ∠YBZ ⇒ seg AX ∥ seg BY by corresponding angles test for parallel lines.",
        },
        latex: "\\angle XAZ \\cong \\angle YBZ \\implies \\text{seg } AX \\parallel \\text{seg } BY",
      },
    ],
    answerLatex: "\\text{Proved: seg } AX \\parallel \\text{seg } BY",
  },
  {
    id: "ps3-q9",
    code: "Q9",
    category: "q2-12",
    marks: 3,
    presetMode: "q9-chord-radius",
    presetParam: 12,
    prompt: {
      mr: "संकीर्ण 3 (Q9) (पान 86, Fig. 3.89): रेषा l केंद्र O वर्तुळास P मध्ये स्पर्श करते; Q हा त्रिज्या OP चा मध्यबिंदू असून Q मधून जाणारी जीवा RS ∥ रेषा l आहे. RS = 12 तर वर्तुळाची त्रिज्या काढा.",
      semi: "PS 3 Q9 (Fig. 3.89): Q midpoint of OP, chord RS ∥ tangent l, RS = 12 → Find radius r.",
      en: "PS 3 Q9 (Fig. 3.89): Line l touches (O) at P. Q is midpoint of radius OP; chord RS through Q ∥ line l. If RS = 12, find radius.",
    },
    statementLatex: "OQ = \\frac{r}{2},\\;\\; RS \\parallel l \\implies OQ \\perp RS,\\;\\; RQ = 6",
    steps: [
      {
        hint: {
          mr: "पायरी १: OP ⊥ l व RS ∥ l ⇒ OQ ⊥ जीवा RS ⇒ केंद्राचा लंब जीवेस दुभागतो ⇒ RQ = ½(12) = 6, आणि OQ = r/2.",
          semi: "Step 1: OP ⊥ l & RS ∥ l ⇒ OQ ⊥ RS ⇒ RQ = ½(12) = 6 and OQ = r/2.",
          en: "Since OP ⊥ l and RS ∥ l, OQ ⊥ RS ⇒ Q bisects RS ⇒ RQ = 6 and OQ = r/2.",
        },
        latex: "\\left(\\frac{r}{2}\\right)^2 + 6^2 = r^2 \\implies r^2 - \\frac{r^2}{4} = 36",
      },
      {
        hint: {
          mr: "पायरी २: (3/4)r² = 36 ⇒ r² = 48 ⇒ r = √(16 × 3) = 4√3!",
          semi: "Step 2: 3r² / 4 = 36 ⇒ r² = 48 ⇒ r = 4√3!",
          en: "3r² / 4 = 36 ⇒ r² = 48 ⇒ r = √(16 × 3) = 4√3.",
        },
        latex: "r^2 = 48 \\implies r = 4\\sqrt{3}",
      },
    ],
    answerLatex: "\\text{Radius } r = 4\\sqrt{3}",
  },
  {
    id: "ps3-q10",
    code: "Q10★",
    category: "q2-12",
    marks: 4,
    presetMode: "q9-chord-radius",
    presetParam: 8,
    prompt: {
      mr: "संकीर्ण 3 (Q10★) (पान 86, Fig. 3.90): केंद्र C वर्तुळाचा व्यास AB, स्पर्शिका PQ बिंदू T मध्ये स्पर्श करते, AP ⊥ PQ व BQ ⊥ PQ तर दाखवा रेख CP ≅ रेख CQ.",
      semi: "PS 3 Q10★ (Fig. 3.90): Diameter AB (C), tangent PQ at T, AP⊥PQ, BQ⊥PQ → Prove CP ≅ CQ.",
      en: "PS 3 Q10★ (Fig. 3.90): Diameter AB (C), tangent PQ at T, AP ⊥ PQ & BQ ⊥ PQ. Prove seg CP ≅ seg CQ.",
    },
    statementLatex: "\\text{Draw seg } CT \\implies CT \\perp PQ \\implies AP \\parallel CT \\parallel BQ",
    steps: [
      {
        hint: {
          mr: "पायरी १: रेख CT काढा ⇒ CT ⊥ PQ ⇒ तीन समांतर रेषा AP ∥ CT ∥ BQ! तीन समांतर रेषांच्या आंतरछेद गुणधर्माने AC/CB = PT/TQ. त्रिज्या AC = CB ⇒ PT = TQ!",
          semi: "Step 1: Draw CT ⊥ PQ ⇒ AP ∥ CT ∥ BQ. Parallel intercepts give PT/TQ = AC/CB = 1 ⇒ PT = TQ!",
          en: "Draw radius CT ⇒ CT ⊥ PQ ⇒ AP ∥ CT ∥ BQ. By 3-parallel-lines intercept property, PT/TQ = AC/CB = 1 ⇒ PT = TQ.",
        },
        latex: "PT = TQ \\quad(\\text{since } AC = CB = r)",
      },
      {
        hint: {
          mr: "पायरी २: △CTP व △CTQ मध्ये CT सामाईक, ∠CTP = ∠CTQ = 90°, PT = TQ ⇒ बाकोबा (SAS) कसोटीने △CTP ≅ △CTQ ⇒ रेख CP ≅ रेख CQ सिद्ध!",
          semi: "Step 2: △CTP ≅ △CTQ (SAS: CT common, 90°, PT=TQ) ⇒ seg CP ≅ seg CQ ✓",
          en: "In △CTP & △CTQ, CT is common, ∠CTP = ∠CTQ = 90°, PT = TQ ⇒ SAS ⇒ seg CP ≅ seg CQ.",
        },
        latex: "\\triangle CTP \\cong \\triangle CTQ \\implies \\text{seg } CP \\cong \\text{seg } CQ",
      },
    ],
    answerLatex: "\\text{Proved: seg } CP \\cong \\text{seg } CQ",
  },
  {
    id: "ps3-q11",
    code: "Q11★",
    category: "q2-12",
    marks: 3,
    presetMode: "q6-touching-ms",
    presetParam: 3.0,
    prompt: {
      mr: "संकीर्ण 3 (Q11★) (पान 86): प्रत्येकी 3 सेमी त्रिज्येची केंद्र A, B व C असणारी तीन वर्तुळे अशी काढा की प्रत्येक वर्तुळ इतर दोन वर्तुळांना स्पर्श करेल.",
      semi: "PS 3 Q11★ (p. 86): Draw 3 mutually tangent circles with centres A, B, C each of radius 3 cm.",
      en: "PS 3 Q11★ (p. 86): Draw circles with centres A, B, C each of radius 3 cm such that each circle touches the other two.",
    },
    statementLatex: "AB = BC = CA = r_1 + r_2 = 3 + 3 = 6\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (कच्ची व अंतर गणना): दोन बाह्यस्पर्शी वर्तुळांच्या केंद्रांतील अंतर त्रिज्यांच्या बेरजेएवढे = 3 + 3 = 6 सेमी असते ⇒ प्रथम 6 सेमी बाजूचा समभुज △ABC काढा.",
          semi: "Step 1: Distance between externally touching centres = 3 + 3 = 6 cm. Construct equilateral △ABC with side 6 cm.",
          en: "Distance between centres of externally touching circles = 3 + 3 = 6 cm. First construct equilateral △ABC of side 6 cm.",
        },
        latex: "l(AB) = l(BC) = l(CA) = 6\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २ (वर्तुळ रचना): कंपासमध्ये 3 सेमी अंतर घेऊन A, B व C केंद्र ठेवून तीन वर्तुळे काढा. तिन्ही बाजूंच्या मध्यबिंदूवर ती परस्परांना अचूक स्पर्श करतील!",
          semi: "Step 2: With compass radius 3 cm, draw circles centred at A, B, and C — they touch at midpoints of all 3 sides!",
          en: "With radius 3 cm in compass, draw three circles centred at A, B, and C. Each touches the other two at side midpoints.",
        },
        latex: "\\text{Draw } \\odot(A,3),\\; \\odot(B,3),\\; \\odot(C,3)",
      },
    ],
    answerLatex: "\\text{Construct } \\triangle ABC\\text{ (6 cm side), draw 3 cm circles at } A,B,C",
  },
  {
    id: "ps3-q12",
    code: "Q12★",
    category: "q2-12",
    marks: 3,
    presetMode: "q22-common-tangent",
    presetParam: 70,
    prompt: {
      mr: "संकीर्ण 3 (Q12★) (पान 86): वर्तुळाचे कोणतेही तीन बिंदू एकरेषीय नसतात, हे सिद्ध करा.",
      semi: "PS 3 Q12★ (p. 86): Prove that any three points on a circle cannot be collinear (Indirect Proof).",
      en: "PS 3 Q12★ (p. 86): Prove that any three points on a circle cannot be collinear.",
    },
    statementLatex: "\\text{Indirect Proof: Suppose collinear } A\\text{-}B\\text{-}C \\text{ lie on } \\odot(O)",
    steps: [
      {
        hint: {
          mr: "पायरी १ (अप्रत्यक्ष गृहीतक): समजा वर्तुळावरील तीन भिन्न बिंदू A, B, C एकाच रेषा l वर (एकरेषीय) आहेत. जीवा AB व जीवा BC चे लंबदुभाजक एकाच रेषा l वर लंब आहेत.",
          semi: "Step 1 (Assumption): Suppose A, B, C on circle lie on line l. Perp bisectors of AB & BC are both ⊥ line l.",
          en: "Assume distinct points A, B, C on circle (O) lie on line l. Both perpendicular bisectors of chords AB & BC are ⊥ line l.",
        },
        latex: "\\text{Perp bisector of } AB \\parallel \\text{Perp bisector of } BC",
      },
      {
        hint: {
          mr: "पायरी २ (विसंगती): एकाच रेषेस लंब असणाऱ्या दोन्ही रेषा परस्परांना समांतर असतात (कधीही छेदत नाहीत). परंतु केंद्र O दोन्ही लंबदुभाजकांवर असायला हवा — ही विसंगती आहे! म्हणून तीन बिंदू एकरेषीय नसतात.",
          semi: "Step 2 (Contradiction): Two lines ⊥ to line l are parallel and cannot meet at centre O — Contradiction! ✓",
          en: "Parallel perpendicular bisectors cannot intersect, contradicting that circle centre O lies on both! Hence no 3 circle points are collinear.",
        },
        latex: "\\text{Contradiction } \\implies \\text{No 3 points on circle are collinear}",
      },
    ],
    answerLatex: "\\text{Proved by indirect method}",
  },

  // ================= CATEGORY 2: Q13 TO Q19 (Pages 87–88) =================
  {
    id: "ps3-q13",
    code: "Q13",
    category: "q13-19",
    marks: 4,
    presetMode: "q22-common-tangent",
    presetParam: 65,
    prompt: {
      mr: "संकीर्ण 3 (Q13) (पान 87, Fig. 3.91): रेषा PR स्पर्शिका (स्पर्शबिंदू Q): (1) ∠TAQ+∠TSQ=? (2) ∠AQP शी एकरूप कोन? (3) ∠QTS शी एकरूप कोन? (4) ∠TAS=65° तर ∠TQS व कंस TS? (5) ∠AQP=42°, ∠SQR=58° तर ∠ATS?",
      semi: "PS 3 Q13 (Fig. 3.91): Tangent PR at Q. Find (1) ∠TAQ+∠TSQ, (2) ≅∠AQP, (3) ≅∠QTS, (4) ∠TQS & arc TS for ∠TAS=65°, (5) ∠ATS.",
      en: "PS 3 Q13 (Fig. 3.91): Line PR touches circle at Q. (1) ∠TAQ+∠TSQ; (2) ∠s≅∠AQP; (3) ∠s≅∠QTS; (4) If ∠TAS=65°, find ∠TQS & arc TS; (5) If ∠AQP=42° & ∠SQR=58°, find ∠ATS.",
    },
    statementLatex: "\\text{Cyclic } \\square AQST,\\;\\; \\text{tangent } PR\\text{ at } Q",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1)–(3)]: (1) चक्रीय संमुख कोन ∠TAQ + ∠TSQ = 180°; (2) स्पर्श-छेदिका व एकाच कंसात अंतर्लिखित: ∠AQP ≅ ∠ATQ ≅ ∠ASQ; (3) ∠QTS ≅ ∠QAS ≅ ∠SQR.",
          semi: "Step 1 (1–3): (1) 180° (cyclic); (2) ∠ATQ & ∠ASQ; (3) ∠QAS & ∠SQR.",
          en: "(1) 180° (opposite angles of cyclic □AQST). (2) ∠ATQ and ∠ASQ. (3) ∠QAS and ∠SQR.",
        },
        latex: "(1)\\; 180^\\circ,\\quad (2)\\; \\angle ATQ,\\angle ASQ,\\quad (3)\\; \\angle QAS,\\angle SQR",
      },
      {
        hint: {
          mr: "पायरी २ [(4) व (5)]: (4) ∠TAS = 65° ⇒ कंस TS = 130° व ∠TQS = 65°! (5) ∠ATQ = ∠AQP = 42° व ∠QTS = ∠SQR = 58° ⇒ ∠ATS = 42° + 58° = 100°!",
          semi: "Step 2 (4 & 5): (4) ∠TQS = 65°, arc TS = 130°. (5) ∠ATS = ∠ATQ + ∠QTS = 42° + 58° = 100°!",
          en: "(4) ∠TQS = ∠TAS = 65° (same arc), m(arc TS) = 130°. (5) ∠ATS = 42° + 58° = 100°.",
        },
        latex: "(4)\\; \\angle TQS=65^\\circ,\\; \\text{arc }TS=130^\\circ,\\qquad (5)\\; \\angle ATS = 100^\\circ",
      },
    ],
    answerLatex: "(1)\\;180^\\circ,\\; (2)\\;\\angle ATQ,\\angle ASQ,\\; (3)\\;\\angle QAS,\\angle SQR,\\; (4)\\;65^\\circ,130^\\circ,\\; (5)\\;100^\\circ",
  },
  {
    id: "ps3-q14",
    code: "Q14",
    category: "q13-19",
    marks: 3,
    presetMode: "q22-common-tangent",
    presetParam: 70,
    prompt: {
      mr: "संकीर्ण 3 (Q14) (पान 87, Fig. 3.92): केंद्र O वर्तुळात जीवा PQ ≅ जीवा RS. जर ∠POR = 70° आणि m(कंस RS) = 80° तर (1) m(कंस PR) (2) m(कंस QS) (3) m(कंस QSR) काढा.",
      semi: "PS 3 Q14 (Fig. 3.92): Chord PQ ≅ chord RS, ∠POR = 70°, arc RS = 80° → Find (1) PR (2) QS (3) QSR.",
      en: "PS 3 Q14 (Fig. 3.92): O is centre, chord PQ ≅ chord RS. If ∠POR = 70° and m(arc RS) = 80°, find (1) m(arc PR) (2) m(arc QS) (3) m(arc QSR).",
    },
    statementLatex: "\\angle POR = 70^\\circ,\\;\\; m(\\text{arc } PQ) = m(\\text{arc } RS) = 80^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1) व (2)]: (1) केंद्रीय कोनाने m(कंस PR) = ∠POR = 70°. एकरूप जीवांचे संगत कंस समान ⇒ m(कंस PQ) = m(कंस RS) = 80°. पूर्ण वर्तुळ 360° वरून (2) m(कंस QS) = 360° − (80°+70°+80°) = 130°!",
          semi: "Step 1 (1 & 2): m(arc PR) = 70°; m(arc PQ) = 80° ⇒ m(arc QS) = 360° − 230° = 130°!",
          en: "(1) m(arc PR) = ∠POR = 70°. Since PQ≅RS, m(arc PQ)=80°. (2) m(arc QS) = 360° − (80°+70°+80°) = 130°.",
        },
        latex: "(1)\\; m(\\text{arc } PR) = 70^\\circ,\\qquad (2)\\; m(\\text{arc } QS) = 130^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ [(3)]: कंस बेरजेच्या गुणधर्माने m(कंस QSR) = m(कंस QS) + m(कंस RS) = 130° + 80° = 210°!",
          semi: "Step 2 (3): m(arc QSR) = 130° + 80° = 210°!",
          en: "(3) By arc addition: m(arc QSR) = m(arc QS) + m(arc RS) = 130° + 80° = 210°.",
        },
        latex: "(3)\\; m(\\text{arc } QSR) = 130^\\circ + 80^\\circ = 210^\\circ",
      },
    ],
    answerLatex: "\\text{PR}=70^\\circ,\\;\\; \\text{QS}=130^\\circ,\\;\\; \\text{QSR}=210^\\circ",
  },
  {
    id: "ps3-q15",
    code: "Q15",
    category: "q13-19",
    marks: 4,
    presetMode: "q9-chord-radius",
    presetParam: 8,
    prompt: {
      mr: "संकीर्ण 3 (Q15) (पान 87, Fig. 3.93): कंस WY = 44°, कंस ZX = 68°: (1) ∠ZTX काढा; (2) WT=4.8, TX=8, YT=6.4 तर TZ; (3) WX=25, YT=8, YZ=26 तर WT काढा.",
      semi: "PS 3 Q15 (Fig. 3.93): arc WY=44°, arc ZX=68°. Find (1) ∠ZTX; (2) TZ for WT=4.8, TX=8, YT=6.4; (3) WT for WX=25, YT=8, YZ=26.",
      en: "PS 3 Q15 (Fig. 3.93): m(arc WY)=44°, m(arc ZX)=68°. (1) ∠ZTX; (2) WT=4.8, TX=8.0, YT=6.4 ⇒ TZ; (3) WX=25, YT=8, YZ=26 ⇒ WT.",
    },
    statementLatex: "WT \\times TX = YT \\times TZ,\\qquad \\angle ZTX = \\frac{1}{2}(44^\\circ + 68^\\circ)",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1) व (2)]: (1) आत छेदणाऱ्या जीवा ⇒ ∠ZTX = ½(44°+68°) = 56°. (2) 4.8 × 8.0 = 6.4 × TZ ⇒ TZ = 38.4 / 6.4 = 6.0!",
          semi: "Step 1 (1 & 2): (1) ∠ZTX = ½(112°) = 56°. (2) TZ = (4.8×8)/6.4 = 6.0!",
          en: "(1) ∠ZTX = ½(44° + 68°) = 56°. (2) WT×TX = YT×TZ ⇒ 38.4 = 6.4 × TZ ⇒ TZ = 6.0.",
        },
        latex: "(1)\\; \\angle ZTX = 56^\\circ,\\qquad (2)\\; TZ = 6.0",
      },
      {
        hint: {
          mr: "पायरी २ [(3)]: TZ = 26 − 8 = 18. समजा WT = x ⇒ TX = 25 − x. समीकरण: x(25 − x) = 8 × 18 = 144 ⇒ x² − 25x + 144 = 0 ⇒ (x−9)(x−16) = 0 ⇒ WT = 9 किंवा 16!",
          semi: "Step 2 (3): TZ = 26 − 8 = 18. x(25−x) = 8×18 = 144 ⇒ (x−9)(x−16) = 0 ⇒ WT = 9 or 16!",
          en: "(3) TZ = 26 − 8 = 18. x(25 − x) = 144 ⇒ x² − 25x + 144 = 0 ⇒ WT = 9 or 16.",
        },
        latex: "(3)\\; (WT - 9)(WT - 16) = 0 \\implies WT = 9 \\text{ or } 16",
      },
    ],
    answerLatex: "(1)\\;56^\\circ,\\; (2)\\;6.0,\\; (3)\\;9\\text{ or }16",
  },
  {
    id: "ps3-q16",
    code: "Q16",
    category: "q13-19",
    marks: 4,
    presetMode: "q22-common-tangent",
    presetParam: 54,
    prompt: {
      mr: "संकीर्ण 3 (Q16) (पान 88, Fig. 3.94): (1) कंस CE = 54°, कंस BD = 23° तर ∠CAE; (2) AB=4.2, BC=5.4, AE=12.0 तर AD; (3) AB=3.6, AC=9.0, AD=5.4 तर AE काढा.",
      semi: "PS 3 Q16 (Fig. 3.94): (1) arc CE=54°, BD=23° → ∠CAE; (2) AB=4.2, BC=5.4, AE=12 → AD; (3) AB=3.6, AC=9, AD=5.4 → AE.",
      en: "PS 3 Q16 (Fig. 3.94): (1) m(arc CE)=54°, m(arc BD)=23° ⇒ ∠CAE; (2) AB=4.2, BC=5.4, AE=12.0 ⇒ AD; (3) AB=3.6, AC=9.0, AD=5.4 ⇒ AE.",
    },
    statementLatex: "AB \\times AC = AD \\times AE",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1)]: बाहेर छेदणाऱ्या छेदिका ⇒ ∠CAE = ½(54° − 23°) = ½(31°) = 15.5°!",
          semi: "Step 1 (1): External secants ⇒ ∠CAE = ½(54° − 23°) = 15.5°!",
          en: "(1) External secant angle: ∠CAE = ½(54° − 23°) = 15.5°.",
        },
        latex: "(1)\\; \\angle CAE = \\frac{1}{2}(31^\\circ) = 15.5^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ [(2) व (3)]: (2) AC = 4.2+5.4 = 9.6 ⇒ AD = (4.2 × 9.6)/12 = 3.36! (3) AE = (3.6 × 9.0)/5.4 = 6.0!",
          semi: "Step 2 (2 & 3): (2) AC = 9.6 ⇒ AD = 40.32/12 = 3.36; (3) AE = 32.4/5.4 = 6.0!",
          en: "(2) AC = 4.2 + 5.4 = 9.6 ⇒ AD = (4.2×9.6)/12 = 3.36. (3) AE = (3.6×9.0)/5.4 = 6.0.",
        },
        latex: "(2)\\; AD = 3.36,\\qquad (3)\\; AE = 6.0",
      },
    ],
    answerLatex: "(1)\\;15.5^\\circ,\\; (2)\\;3.36,\\; (3)\\;6.0",
  },
  {
    id: "ps3-q17",
    code: "Q17",
    category: "q13-19",
    marks: 3,
    presetMode: "q22-common-tangent",
    presetParam: 75,
    prompt: {
      mr: "संकीर्ण 3 (Q17) (पान 88, Fig. 3.95): जीवा EF ∥ जीवा GH तर रिकाम्या जागा भरून जीवा EG ≅ जीवा FH सिद्ध करा.",
      semi: "PS 3 Q17 (Fig. 3.95, Blanks): chord EF ∥ chord GH → Prove chord EG ≅ chord FH.",
      en: "PS 3 Q17 (Fig. 3.95 Fill-in-blanks): chord EF ∥ chord GH. Prove chord EG ≅ chord FH.",
    },
    statementLatex: "\\text{Draw seg } GF \\implies \\angle EFG = \\angle FGH \\;(\\text{alternate angles})",
    steps: [
      {
        hint: {
          mr: "पायरी १ (रिक्त जागा १–३): ∠EFG = ∠FGH (व्युत्क्रम कोन). अंतर्लिखित कोन प्रमेय: ∠EFG = ½ m(कंस EG) व ∠FGH = ½ m(कंस FH).",
          semi: "Step 1 (Blanks 1–3): alternate angles; ½ m(arc EG); ½ m(arc FH).",
          en: "∠EFG = ∠FGH (alternate angles); ∠EFG = ½ m(arc EG); ∠FGH = ½ m(arc FH).",
        },
        latex: "\\frac{1}{2}m(\\text{arc } EG) = \\frac{1}{2}m(\\text{arc } FH)",
      },
      {
        hint: {
          mr: "पायरी २ (रिक्त जागा ४–५): म्हणून m(कंस EG) = m(कंस FH) ⇒ एकरूप कंसांच्या संगत जीवा एकरूप असतात म्हणून जीवा EG ≅ जीवा FH!",
          semi: "Step 2 (Blanks 4–5): m(arc EG) = m(arc FH) ⇒ chord EG ≅ chord FH (chords of congruent arcs) ✓",
          en: "m(arc EG) = m(arc FH) ⇒ chord EG ≅ chord FH (chords corresponding to congruent arcs).",
        },
        latex: "\\text{chord } EG \\cong \\text{chord } FH",
      },
    ],
    answerLatex: "\\text{Proved: chord } EG \\cong \\text{chord } FH",
  },
  {
    id: "ps3-q18",
    code: "Q18",
    category: "q13-19",
    marks: 4,
    presetMode: "q22-common-tangent",
    presetParam: 36,
    prompt: {
      mr: "संकीर्ण 3 (Q18) (पान 88, Fig. 3.96): P स्पर्शबिंदू: (1) कंस PR = 140°, ∠POR = 36° तर कंस PQ; (2) OP=7.2, OQ=3.2 तर OR व QR; (3) OP=7.2, OR=16.2 तर QR काढा.",
      semi: "PS 3 Q18 (Fig. 3.96): Tangent OP. (1) arc PR=140°, ∠POR=36° → PQ; (2) OP=7.2, OQ=3.2 → OR, QR; (3) OP=7.2, OR=16.2 → QR.",
      en: "PS 3 Q18 (Fig. 3.96): P is contact point. (1) m(arc PR)=140°, ∠POR=36° ⇒ m(arc PQ); (2) OP=7.2, OQ=3.2 ⇒ OR, QR; (3) OP=7.2, OR=16.2 ⇒ QR.",
    },
    statementLatex: "OP^2 = OQ \\times OR",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1)]: बाहेर छेदणाऱ्या स्पर्शिका-छेदिकेसाठी ∠POR = ½[140° − m(कंस PQ)] ⇒ 36° = ½(140° − m(कंस PQ)) ⇒ m(कंस PQ) = 140° − 72° = 68°!",
          semi: "Step 1 (1): 36° = ½(140° − m(arc PQ)) ⇒ m(arc PQ) = 140° − 72° = 68°!",
          en: "(1) 36° = ½[140° − m(arc PQ)] ⇒ m(arc PQ) = 140° − 72° = 68°.",
        },
        latex: "(1)\\; m(\\text{arc } PQ) = 140^\\circ - 72^\\circ = 68^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ [(2) व (3)]: (2) OR = 7.2² / 3.2 = 51.84 / 3.2 = 16.2, QR = 16.2 − 3.2 = 13! (3) OQ = 51.84 / 16.2 = 3.2 ⇒ QR = 16.2 − 3.2 = 13!",
          semi: "Step 2 (2 & 3): (2) OR = 51.84/3.2 = 16.2, QR = 13! (3) OQ = 51.84/16.2 = 3.2 ⇒ QR = 13!",
          en: "(2) OR = 7.2²/3.2 = 16.2, QR = 13. (3) OQ = 7.2²/16.2 = 3.2 ⇒ QR = 16.2 − 3.2 = 13.",
        },
        latex: "(2)\\; OR=16.2,\\; QR=13,\\qquad (3)\\; QR = 13",
      },
    ],
    answerLatex: "(1)\\; 68^\\circ,\\;\\; (2)\\; OR=16.2, QR=13,\\;\\; (3)\\; QR=13",
  },
  {
    id: "ps3-q19",
    code: "Q19",
    category: "q13-19",
    marks: 3,
    presetMode: "q6-touching-ms",
    presetParam: 2.5,
    prompt: {
      mr: "संकीर्ण 3 (Q19) (पान 88, Fig. 3.97): केंद्र C व केंद्र D अंतर्स्पर्शी वर्तुळे E मध्ये स्पर्श करतात; D आतील वर्तुळावर असून जीवा EB आतील वर्तुळास A मध्ये छेदते तर दाखवा रेख EA ≅ रेख AB.",
      semi: "PS 3 Q19 (Fig. 3.97): Circles (C) & (D) touch internally at E; D on inner circle; chord EB cuts at A → Prove EA ≅ AB.",
      en: "PS 3 Q19 (Fig. 3.97): Circles (C) & (D) touch internally at E; D lies on inner circle; chord EB cuts inner at A. Prove EA ≅ AB.",
    },
    statementLatex: "\\text{seg } ED\\text{ is diameter of inner circle } (C)",
    steps: [
      {
        hint: {
          mr: "पायरी १: E, C, D एकरेषीय असून D आतील वर्तुळावर असल्याने रेख ED हा लहान वर्तुळाचा व्यास आहे! अर्धवर्तुळात अंतर्लिखित ∠EAD = 90° ⇒ रेख DA ⊥ जीवा EB.",
          semi: "Step 1: ED is diameter of inner circle ⇒ inscribed ∠EAD = 90° ⇒ seg DA ⊥ chord EB!",
          en: "Since E–C–D are collinear and D lies on inner circle, seg ED is its diameter ⇒ ∠EAD = 90° (semicircle) ⇒ DA ⊥ EB.",
        },
        latex: "\\angle EAD = 90^\\circ \\implies DA \\perp \\text{chord } EB",
      },
      {
        hint: {
          mr: "पायरी २: मोठ्या वर्तुळाच्या केंद्र D मधून जीवा EB वर काढलेला लंब जीवेस दुभागतो ⇒ EA = AB ⇒ रेख EA ≅ रेख AB सिद्ध!",
          semi: "Step 2: Perpendicular from outer centre D bisects chord EB ⇒ seg EA ≅ seg AB ✓",
          en: "Perpendicular from outer centre D to chord EB bisects it ⇒ seg EA ≅ seg AB.",
        },
        latex: "\\text{seg } EA \\cong \\text{seg } AB",
      },
    ],
    answerLatex: "\\text{Proved: seg } EA \\cong \\text{seg } AB",
  },

  // ================= CATEGORY 3: Q20 TO Q25★ HOTS (Pages 89–90) =================
  {
    id: "ps3-q20",
    code: "Q20",
    category: "q20-25",
    marks: 3,
    presetMode: "q9-chord-radius",
    presetParam: 9,
    prompt: {
      mr: "संकीर्ण 3 (Q20) (पान 89, Fig. 3.98): व्यास AB, ∠ACB चा दुभाजक वर्तुळास D मध्ये छेदतो तर रिकाम्या जागा भरून रेख AD ≅ रेख BD सिद्ध करा.",
      semi: "PS 3 Q20 (Fig. 3.98, Blanks): Diameter AB, bisector CD of ∠ACB → Prove seg AD ≅ seg BD.",
      en: "PS 3 Q20 (Fig. 3.98 Fill-in-blanks): Diameter AB, bisector of ∠ACB hits circle at D. Prove seg AD ≅ seg BD.",
    },
    statementLatex: "\\text{Draw seg } OD",
    steps: [
      {
        hint: {
          mr: "पायरी १ (रिक्त जागा १–४): ∠ACB = 90° (अर्धवर्तुळ); ∠DCB = 45° (दुभाजक); m(कंस DB) = 90° (अंतर्लिखित प्रमेय); ∠DOB = 90° (केंद्रीय कोन) (I).",
          semi: "Step 1 (Blanks 1–4): ∠ACB = 90°, ∠DCB = 45°, m(arc DB) = 90°, ∠DOB = 90°.",
          en: "Blanks: ∠ACB = 90°; ∠DCB = 45°; m(arc DB) = 90°; ∠DOB = 90° (I).",
        },
        latex: "\\angle ACB=90^\\circ,\\; \\angle DCB=45^\\circ,\\; \\angle DOB=90^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ (रिक्त जागा ५–६): OA ≅ OB (एकाच वर्तुळाच्या त्रिज्या) (II) ⇒ रेषा OD ही रेख AB ची लंबदुभाजक (perpendicular bisector) रेषा आहे ⇒ रेख AD ≅ रेख BD सिद्ध!",
          semi: "Step 2 (Blanks 5–6): radii of same circle ⇒ OD is perpendicular bisector of AB ⇒ AD ≅ BD ✓",
          en: "OA ≅ OB (radii) ⇒ line OD is the perpendicular bisector of seg AB ⇒ seg AD ≅ seg BD.",
        },
        latex: "OD \\text{ is perp bisector of } AB \\implies \\text{seg } AD \\cong \\text{seg } BD",
      },
    ],
    answerLatex: "\\text{Proved: seg } AD \\cong \\text{seg } BD",
  },
  {
    id: "ps3-q21",
    code: "Q21",
    category: "q20-25",
    marks: 4,
    presetMode: "q9-chord-radius",
    presetParam: 13,
    prompt: {
      mr: "संकीर्ण 3 (Q21) (पान 89, Fig. 3.99): केंद्र O वर्तुळात जीवा MN = 25, बिंदू L जीवेवर असा आहे की ML = 9 आणि d(O, L) = 5 तर वर्तुळाची त्रिज्या किती?",
      semi: "PS 3 Q21 (Fig. 3.99): Chord MN = 25, ML = 9, d(O,L) = 5 → Find radius r.",
      en: "PS 3 Q21 (Fig. 3.99): seg MN is a chord, MN = 25, point L on MN with ML = 9 and d(O, L) = 5. Find radius.",
    },
    statementLatex: "ML = 9,\\;\\; LN = 25 - 9 = 16,\\;\\; OL = 5",
    steps: [
      {
        hint: {
          mr: "पायरी १ (लंब पद्धत / जीवा पद्धत): OK ⊥ MN काढल्यास MK = 12.5, LK = 12.5−9 = 3.5 ⇒ OK² = 5² − 3.5² = 12.75. (किंवा L मधून व्यास काढून: (r−5)(r+5) = 9×16 = 144!)",
          semi: "Step 1: Draw OK ⊥ MN ⇒ MK=12.5, LK=3.5 ⇒ OK²=12.75. (Chord shortcut: (r−5)(r+5) = 9×16 = 144!)",
          en: "OK ⊥ MN gives MK = 12.5, LK = 3.5 ⇒ OK² = 5² − 3.5² = 12.75. (Or diameter through L: r² − 5² = 9 × 16.)",
        },
        latex: "r^2 = 12.75 + 12.5^2 = 12.75 + 156.25 = 169",
      },
      {
        hint: {
          mr: "पायरी २: r² = 169 ⇒ दोन्ही बाजूंचे वर्गमूळ घेऊन वर्तुळाची त्रिज्या r = 13!",
          semi: "Step 2: r² = 169 ⇒ radius r = 13!",
          en: "Taking square root: r = √169 = 13.",
        },
        latex: "r = 13",
      },
    ],
    answerLatex: "\\text{Radius } = 13",
  },
  {
    id: "ps3-q22",
    code: "Q22★",
    category: "q20-25",
    marks: 4,
    presetMode: "q22-common-tangent",
    presetParam: 65,
    prompt: {
      mr: "संकीर्ण 3 (Q22★) (पान 89, Fig. 3.100): दोन वर्तुळे S व R मध्ये छेदतात. त्यांची सामाईक स्पर्शिका PQ त्यांना P व Q मध्ये स्पर्श करते तर दाखवा ∠PRQ + ∠PSQ = 180°.",
      semi: "PS 3 Q22★ (Fig. 3.100): Intersecting circles at S,R; common tangent PQ → Prove ∠PRQ + ∠PSQ = 180°.",
      en: "PS 3 Q22★ (Fig. 3.100): Two circles intersect at S & R; common tangent touches at P & Q. Prove ∠PRQ + ∠PSQ = 180°.",
    },
    statementLatex: "\\text{Draw common chord } SR \\implies \\angle RPQ = \\angle RSP,\\; \\angle RQP = \\angle RSQ",
    steps: [
      {
        hint: {
          mr: "पायरी १: सामाईक जीवा SR काढा. स्पर्शिका-छेदिका कोनाच्या पर्यायी विधानाने ∠RPQ = ∠RSP (डावे वर्तुळ) आणि ∠RQP = ∠RSQ (उजवे वर्तुळ). बेरीज करून ∠RPQ + ∠RQP = ∠PSQ!",
          semi: "Step 1: Draw chord SR. Alternate segment theorem: ∠RPQ = ∠RSP & ∠RQP = ∠RSQ ⇒ sum = ∠PSQ!",
          en: "Draw common chord SR. By alternate segment theorem: ∠RPQ = ∠RSP and ∠RQP = ∠RSQ ⇒ ∠RPQ + ∠RQP = ∠PSQ.",
        },
        latex: "\\angle RPQ + \\angle RQP = \\angle RSP + \\angle RSQ = \\angle PSQ",
      },
      {
        hint: {
          mr: "पायरी २: △PRQ च्या तीन कोनांची बेरीज ∠PRQ + ∠RPQ + ∠RQP = 180° मध्ये मूल्य ठेवल्यास ∠PRQ + ∠PSQ = 180° सिद्ध!",
          semi: "Step 2: In △PRQ: ∠PRQ + (∠RPQ + ∠RQP) = 180° ⇒ ∠PRQ + ∠PSQ = 180° ✓",
          en: "In △PRQ, ∠PRQ + ∠RPQ + ∠RQP = 180° ⇒ ∠PRQ + ∠PSQ = 180°.",
        },
        latex: "\\angle PRQ + \\angle PSQ = 180^\\circ",
      },
    ],
    answerLatex: "\\text{Proved: } \\angle PRQ + \\angle PSQ = 180^\\circ",
  },
  {
    id: "ps3-q23",
    code: "Q23★",
    category: "q20-25",
    marks: 4,
    presetMode: "q22-common-tangent",
    presetParam: 72,
    prompt: {
      mr: "संकीर्ण 3 (Q23★) (पान 90, Fig. 3.101): दोन वर्तुळे M व N मध्ये छेदतात; M व N मधून काढलेल्या छेदिका R,S व P,Q मध्ये छेदतात तर दाखवा रेख SQ ∥ रेख RP.",
      semi: "PS 3 Q23★ (Fig. 3.101): Secants R–M–S & P–N–Q through intersection M,N → Prove seg SQ ∥ seg RP.",
      en: "PS 3 Q23★ (Fig. 3.101): Circles cut at M & N; secants cut at R, S and P, Q. Prove seg SQ ∥ seg RP.",
    },
    statementLatex: "\\text{Draw common chord } MN \\implies \\square RMNP\\;\\&\\;\\square SMNQ\\text{ are cyclic}",
    steps: [
      {
        hint: {
          mr: "पायरी १: सामाईक जीवा MN काढा. चक्रीय □RMNP चा बाह्यकोन ∠SMN ≅ ∠RPN (किंवा ∠PRN + ∠MNP = 180°). तसेच चक्रीय □SMNQ चे संमुख कोन ∠SMN + ∠SQN = 180°.",
          semi: "Step 1: Draw chord MN. Exterior ∠SMN of cyclic □RMNP = ∠RPN; also in cyclic □SMNQ, ∠SMN + ∠SQN = 180°.",
          en: "Draw common chord MN. In cyclic □RMNP, ∠RPN + ∠RMN = 180° = ∠SMN + ∠RMN ⇒ ∠SMN = ∠RPN. In cyclic □SMNQ, ∠SMN + ∠SQN = 180°.",
        },
        latex: "\\angle RPN + \\angle SQN = \\angle SMN + \\angle SQN = 180^\\circ",
      },
      {
        hint: {
          mr: "पायरी २: रेषा PQ छेदिकेच्या एकाच बाजूच्या आंतरकोनांची बेरीज ∠RPQ + ∠SQP = 180° ⇒ आंतरकोन कसोटीने रेख SQ ∥ रेख RP सिद्ध!",
          semi: "Step 2: Interior angles on same side of PQ sum to 180° ⇒ seg SQ ∥ seg RP ✓",
          en: "Interior angles ∠RPQ + ∠SQP = 180° along transversal PQ ⇒ seg SQ ∥ seg RP.",
        },
        latex: "\\text{seg } SQ \\parallel \\text{seg } RP",
      },
    ],
    answerLatex: "\\text{Proved: seg } SQ \\parallel \\text{seg } RP",
  },
  {
    id: "ps3-q24",
    code: "Q24★",
    category: "q20-25",
    marks: 4,
    presetMode: "q22-common-tangent",
    presetParam: 60,
    prompt: {
      mr: "संकीर्ण 3 (Q24★) (पान 90, Fig. 3.102): दोन वर्तुळे A व E मध्ये छेदतात; E मधून सामाईक छेदिका B व D मध्ये छेदते आणि B, D मधील स्पर्शिका C मध्ये छेदतात तर दाखवा □ABCD चक्रीय आहे.",
      semi: "PS 3 Q24★ (Fig. 3.102): Circles cut at A,E; common secant B–E–D; tangents at B,D meet at C → Prove □ABCD cyclic.",
      en: "PS 3 Q24★ (Fig. 3.102): Circles intersect at A & E; secant B–E–D & tangents at B, D meet at C. Prove □ABCD is cyclic.",
    },
    statementLatex: "\\text{Draw } AB, AE, AD \\implies \\angle CBE = \\angle BAE,\\; \\angle CDE = \\angle DAE",
    steps: [
      {
        hint: {
          mr: "पायरी १: AB, AE, AD काढा. स्पर्शिका-छेदिका प्रमेयाने ∠CBD = ∠CBE = ∠BAE व ∠CDB = ∠CDE = ∠DAE. बेरीज: ∠CBD + ∠CDB = ∠BAE + ∠DAE = ∠BAD!",
          semi: "Step 1: Draw AB, AE, AD. Tangent-secant ⇒ ∠CBD = ∠BAE & ∠CDB = ∠DAE ⇒ ∠CBD + ∠CDB = ∠BAD!",
          en: "By tangent-secant theorem: ∠CBD = ∠CBE = ∠BAE and ∠CDB = ∠CDE = ∠DAE ⇒ ∠CBD + ∠CDB = ∠BAD.",
        },
        latex: "\\angle CBD + \\angle CDB = \\angle BAD",
      },
      {
        hint: {
          mr: "पायरी २: △BCD मध्ये ∠BCD + ∠CBD + ∠CDB = 180° ⇒ ∠BCD + ∠BAD = 180° ⇒ संमुख कोन पूरक असल्याने □ABCD चक्रीय सिद्ध!",
          semi: "Step 2: In △BCD: ∠BCD + ∠BAD = 180° ⇒ Converse ⇒ □ABCD is cyclic ✓",
          en: "In △BCD: ∠BCD + (∠CBD + ∠CDB) = 180° ⇒ ∠BCD + ∠BAD = 180° ⇒ □ABCD is cyclic (converse).",
        },
        latex: "\\angle BCD + \\angle BAD = 180^\\circ \\implies \\square ABCD\\text{ is cyclic}",
      },
    ],
    answerLatex: "\\text{Proved: } \\square ABCD \\text{ is cyclic}",
  },
  {
    id: "ps3-q25",
    code: "Q25★",
    category: "q20-25",
    marks: 4,
    presetMode: "q25-orthocentre",
    presetParam: 70,
    prompt: {
      mr: "संकीर्ण 3 (Q25★) (पान 90, Fig. 3.103): △ABC मध्ये AD ⊥ BC, BE ⊥ AC, CF ⊥ AB असून O शिरोलंबसंपात आहे तर दाखवा O हा △DEF चा अंतर्मध्य (Incentre) आहे.",
      semi: "PS 3 Q25★ (Fig. 3.103): Altitudes AD, BE, CF meet at orthocentre O → Prove O is incentre of △DEF.",
      en: "PS 3 Q25★ (Fig. 3.103): Altitudes AD ⊥ BC, BE ⊥ AC, CF ⊥ AB meet at orthocentre O. Prove point O is incentre of △DEF.",
    },
    statementLatex: "\\angle BFO + \\angle BDO = 180^\\circ,\\;\\; \\angle ODC + \\angle OEC = 180^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: (1) □BFOD चक्रीय (90°+90°=180°) ⇒ ∠ODF = ∠OBF; (2) □ODEC चक्रीय ⇒ ∠ODE = ∠OCE; (3) BC च्या एकाच बाजूला ∠BFC = ∠BEC = 90° असल्याने B,F,E,C एकवर्तुळी ⇒ ∠FBE = ∠FCE (म्हणजे ∠OBF = ∠OCE)!",
          semi: "Step 1: □BFOD cyclic (∠ODF=∠OBF); □ODEC cyclic (∠ODE=∠OCE); B,F,E,C concyclic (∠OBF=∠OCE)!",
          en: "□BFOD is cyclic ⇒ ∠ODF = ∠OBF; □ODEC is cyclic ⇒ ∠ODE = ∠OCE; B,F,E,C concyclic (90° on same side of BC) ⇒ ∠OBF = ∠OCE.",
        },
        latex: "\\angle ODF = \\angle OBF = \\angle OCE = \\angle ODE",
      },
      {
        hint: {
          mr: "पायरी २: ∠ODF = ∠ODE म्हणजेच किरण DO हा ∠FDE चा दुभाजक! तसेच किरण EO ∠DEF चा व FO ∠DFE चा दुभाजक ⇒ कोनदुभाजकांचा संपात O हा △DEF चा अंतर्मध्य सिद्ध!",
          semi: "Step 2: OD bisects ∠FDE; similarly OE bisects ∠DEF & OF bisects ∠DFE ⇒ O is incentre of △DEF ✓",
          en: "Thus OD bisects ∠FDE (similarly OE bisects ∠DEF & OF bisects ∠DFE) ⇒ O is incentre of △DEF.",
        },
        latex: "OD, OE, OF \\text{ bisect } \\triangle DEF\\text{ angles} \\implies O\\text{ is incentre}",
      },
    ],
    answerLatex: "\\text{Proved: } O \\text{ is the incentre of } \\triangle DEF",
  },
];

// ALL 10 OFFICIAL PROBLEM SET 3 MCQs (Page 83–84 Q1(1) – Q1(10))
export const CIRCLE_M4_QUIZ: TrigQuizQuestion[] = [
  {
    id: "cir4-q1",
    question: {
      mr: "Q1(1): त्रिज्या 5.5 सेमी आणि 3.3 सेमी असलेली दोन वर्तुळे परस्परांना स्पर्श करतात, तर त्यांच्या केंद्रातील अंतर किती सेमी आहे?",
      semi: "Q1(1): Circles of radii 5.5 cm & 3.3 cm touch each other. Distance between centres =",
      en: "Q1(1): Two circles of radii 5.5 cm & 3.3 cm touch each other. What is distance between their centres?",
    },
    options: [
      { label: "4.4 सेमी (cm)", correct: false },
      { label: "8.8 सेमी (cm)", correct: false },
      { label: "2.2 सेमी (cm)", correct: false },
      { label: "8.8 किंवा 2.2 सेमी (or)", correct: true },
    ],
    explanation: {
      mr: "बाह्यस्पर्शी: 5.5 + 3.3 = 8.8 सेमी; अंतर्स्पर्शी: 5.5 − 3.3 = 2.2 सेमी ⇒ दोन्ही शक्य!",
      semi: "External = 5.5 + 3.3 = 8.8 cm; Internal = 5.5 − 3.3 = 2.2 cm ⇒ 8.8 or 2.2 cm!",
      en: "Touch can be external (5.5+3.3 = 8.8 cm) or internal (5.5−3.3 = 2.2 cm).",
    },
    explanationLatex: "d = 5.5 \\pm 3.3 = 8.8 \\text{ or } 2.2\\text{ cm}",
  },
  {
    id: "cir4-q2",
    question: {
      mr: "Q1(2): परस्परांना छेदणाऱ्या दोन वर्तुळांपैकी प्रत्येक वर्तुळ दुसऱ्याच्या केंद्रातून जाते. केंद्रांतील अंतर 12 सेमी असल्यास प्रत्येक वर्तुळाची त्रिज्या किती?",
      semi: "Q1(2): Each circle passes through centre of the other; centre distance = 12 → Radius =",
      en: "Q1(2): Two circles intersect such that each passes through the other's centre (distance = 12). Radius of each circle:",
    },
    options: [
      { label: "6 सेमी (cm)", correct: false },
      { label: "12 सेमी (cm)", correct: true },
      { label: "24 सेमी (cm)", correct: false },
      { label: "सांगता येत नाही (can't say)", correct: false },
    ],
    explanation: {
      mr: "दुसरे केंद्र वर्तुळावरच आहे म्हणजेच दोन्ही केंद्रांमधील अंतर हीच त्रिज्या = 12 सेमी!",
      semi: "The other centre lies ON the circle ⇒ distance = radius = 12 cm!",
      en: "Each centre lies on the circumference of the other ⇒ radius = distance = 12 cm.",
    },
    explanationLatex: "r = d(\\text{centres}) = 12\\text{ cm}",
  },
  {
    id: "cir4-q3",
    question: {
      mr: "Q1(3): ‘एक वर्तुळ एका समांतरभुज चौकोनाच्या सर्व बाजूंना स्पर्श करते, तर तो समांतरभुज चौकोन ........... असला पाहिजे.’",
      semi: "Q1(3): A circle touches all sides of a parallelogram. So the parallelogram must be a:",
      en: "Q1(3): A circle touches all sides of a parallelogram. So the parallelogram must be a:",
    },
    options: [
      { label: "आयत (Rectangle)", correct: false },
      { label: "समभुज चौकोन (Rhombus)", correct: true },
      { label: "चौरस (Square)", correct: false },
      { label: "समलंब चौकोन (Trapezium)", correct: false },
    ],
    explanation: {
      mr: "AB + CD = BC + AD व संमुख बाजू समान ⇒ 2AB = 2BC ⇒ सर्व बाजू समान ⇒ समभुज चौकोन!",
      semi: "2AB = 2BC ⇒ all 4 sides equal ⇒ Rhombus!",
      en: "AB+CD = BC+AD with opposite sides equal ⇒ AB = BC ⇒ Rhombus.",
    },
    explanationLatex: "2AB = 2BC \\implies AB = BC\\;(\\text{Rhombus})",
  },
  {
    id: "cir4-q4",
    question: {
      mr: "Q1(4): केंद्रापासून 12.5 सेमी अंतरावरील बिंदूतून काढलेल्या स्पर्शिकाखंडाची लांबी 12 सेमी आहे, तर त्या वर्तुळाचा व्यास किती?",
      semi: "Q1(4): Point 12.5 cm from centre, tangent segment = 12 cm → Diameter =",
      en: "Q1(4): Tangent segment from point 12.5 cm from centre is 12 cm. Find diameter:",
    },
    options: [
      { label: "25 सेमी (cm)", correct: false },
      { label: "24 सेमी (cm)", correct: false },
      { label: "7 सेमी (cm)", correct: true },
      { label: "14 सेमी (cm)", correct: false },
    ],
    explanation: {
      mr: "त्रिज्या r = √(12.5² − 12²) = √12.25 = 3.5 सेमी ⇒ व्यास = 2 × 3.5 = 7 सेमी!",
      semi: "r = √(156.25 − 144) = 3.5 cm ⇒ Diameter = 2 × 3.5 = 7 cm!",
      en: "r = √(12.5² − 12²) = 3.5 cm ⇒ Diameter = 2 × 3.5 = 7 cm.",
    },
    explanationLatex: "r = 3.5\\text{ cm} \\implies d = 2 \\times 3.5 = 7\\text{ cm}",
  },
  {
    id: "cir4-q5",
    question: {
      mr: "Q1(5): एकमेकांना बाहेरून स्पर्श करणाऱ्या दोन वर्तुळांना जास्तीत जास्त किती सामाईक स्पर्शिका काढता येतील?",
      semi: "Q1(5): Externally touching two circles → maximum number of common tangents?",
      en: "Q1(5): If two circles touch externally, how many common tangents can be drawn?",
    },
    options: [
      { label: "एक (One)", correct: false },
      { label: "दोन (Two)", correct: false },
      { label: "तीन (Three)", correct: true },
      { label: "चार (Four)", correct: false },
    ],
    explanation: {
      mr: "२ बाह्य (direct) आणि स्पर्शबिंदूवर १ सामाईक ⇒ एकूण ३ सामाईक स्पर्शिका!",
      semi: "2 outer direct tangents + 1 at contact point = Three (3)!",
      en: "Two outer direct tangents + one transverse tangent at contact point = Three.",
    },
    explanationLatex: "2 + 1 = 3\\text{ common tangents}",
  },
  {
    id: "cir4-q6",
    question: {
      mr: "Q1(6): केंद्र O वर्तुळाच्या कंस ACB मध्ये ∠ACB अंतर्लिखित आहे. जर ∠ACB = 65° तर m(कंस ACB) = किती?",
      semi: "Q1(6): ∠ACB inscribed in arc ACB, ∠ACB = 65° → m(arc ACB) =",
      en: "Q1(6): ∠ACB is inscribed in arc ACB of circle (O). If ∠ACB = 65°, find m(arc ACB):",
    },
    options: [
      { label: "65°", correct: false },
      { label: "130°", correct: false },
      { label: "295°", correct: false },
      { label: "230°", correct: true },
    ],
    explanation: {
      mr: "अंतर्खंडित कंस AB = 2×65° = 130° ⇒ उरलेला कंस ACB = 360° − 130° = 230°!",
      semi: "Intercepted arc AB = 130° ⇒ m(arc ACB) = 360° − 130° = 230°!",
      en: "m(arc AB) = 2×65° = 130° ⇒ m(arc ACB) = 360° − 130° = 230°.",
    },
    explanationLatex: "360^\\circ - 2(65^\\circ) = 230^\\circ",
  },
  {
    id: "cir4-q7",
    question: {
      mr: "Q1(7): जीवा AB आणि CD वर्तुळाच्या आत E मध्ये छेदतात. जर AE = 5.6, EB = 10, CE = 8 तर ED = किती?",
      semi: "Q1(7): Chords AB, CD cut inside at E. AE = 5.6, EB = 10, CE = 8 → ED =",
      en: "Q1(7): Chords AB & CD intersect inside at E. AE = 5.6, EB = 10, CE = 8. Find ED:",
    },
    options: [
      { label: "7", correct: true },
      { label: "8", correct: false },
      { label: "11.2", correct: false },
      { label: "9", correct: false },
    ],
    explanation: {
      mr: "5.6 × 10 = 8 × ED ⇒ ED = 56 / 8 = 7!",
      semi: "5.6 × 10 = 8 × ED ⇒ ED = 56 / 8 = 7!",
      en: "AE × EB = CE × ED ⇒ 56 = 8 × ED ⇒ ED = 7.",
    },
    explanationLatex: "ED = \\frac{5.6 \\times 10}{8} = 7",
  },
  {
    id: "cir4-q8",
    question: {
      mr: "Q1(8): चक्रीय □ABCD मध्ये ∠A च्या मापाची दुप्पट ही ∠C च्या मापाच्या तिप्पटी एवढी आहे, तर ∠C किती?",
      semi: "Q1(8): Cyclic □ABCD, 2∠A = 3∠C → Find ∠C?",
      en: "Q1(8): In cyclic □ABCD, twice ∠A equals thrice ∠C. Find ∠C:",
    },
    options: [
      { label: "36", correct: false },
      { label: "72", correct: true },
      { label: "90", correct: false },
      { label: "108", correct: false },
    ],
    explanation: {
      mr: "∠A = 1.5∠C आणि ∠A + ∠C = 180° ⇒ 2.5∠C = 180° ⇒ ∠C = 72!",
      semi: "1.5∠C + ∠C = 180° ⇒ 2.5∠C = 180° ⇒ ∠C = 72!",
      en: "2(180 − ∠C) = 3∠C ⇒ 5∠C = 360 ⇒ ∠C = 72.",
    },
    explanationLatex: "5\\angle C = 360 \\implies \\angle C = 72",
  },
  {
    id: "cir4-q9",
    question: {
      mr: "Q1(9)★: एकाच वर्तुळावर A, B, C असे आहेत की m(कंस AB) = m(कंस BC) = 120° (फक्त B सामाईक). तर △ABC कोणत्या प्रकारचा?",
      semi: "Q1(9)★: m(arc AB) = m(arc BC) = 120° (only B common) → Type of △ABC?",
      en: "Q1(9)★: Points A, B, C on circle with m(arc AB) = m(arc BC) = 120°. Type of △ABC:",
    },
    options: [
      { label: "समभुज त्रिकोण (Equilateral)", correct: true },
      { label: "विषमभुज त्रिकोण (Scalene)", correct: false },
      { label: "काटकोन त्रिकोण (Right angled)", correct: false },
      { label: "समद्विभुज त्रिकोण (Isosceles)", correct: false },
    ],
    explanation: {
      mr: "उरलेला m(कंस AC) = 360° − 240° = 120° ⇒ तिन्ही जीवा समान ⇒ समभुज त्रिकोण!",
      semi: "Remaining arc AC = 120° ⇒ all 3 chords equal ⇒ Equilateral △!",
      en: "m(arc AC) = 120° ⇒ all 3 arcs & chords equal ⇒ Equilateral triangle.",
    },
    explanationLatex: "AB = BC = AC \\implies \\text{Equilateral}",
  },
  {
    id: "cir4-q10",
    question: {
      mr: "Q1(10): रेख XZ व्यास असलेल्या वर्तुळाच्या अंतर्भागात Y बिंदू आहे. (i) लघुकोन शक्य नाही (ii) काटकोन शक्य नाही (iii) विशालकोन आहे (iv) निश्चित सांगता येणार नाही — यांपैकी किती विधाने सत्य?",
      semi: "Q1(10): Diameter XZ, interior point Y. How many true: (i) not acute (ii) not 90° (iii) obtuse (iv) indefinite?",
      en: "Q1(10): Diameter XZ, Y in interior. True count among (i) not acute (ii) not 90° (iii) obtuse (iv) indefinite:",
    },
    options: [
      { label: "फक्त एक (Only one)", correct: false },
      { label: "फक्त दोन (Only two)", correct: false },
      { label: "फक्त तीन (Only three)", correct: true },
      { label: "सर्व (All)", correct: false },
    ],
    explanation: {
      mr: "अंतर्भागातील बिंदूपाशी ∠XYZ नेहमी विशालकोन (> 90°) असतो ⇒ (i), (ii), (iii) अशी ३ विधाने सत्य!",
      semi: "Interior angle subtended by diameter is strictly obtuse ⇒ Only three statements (i, ii, iii) are true!",
      en: "Angle subtended by diameter inside circle is strictly obtuse (> 90°), so Only three statements are true.",
    },
    explanationLatex: "\\angle XYZ > 90^\\circ \\implies \\text{Only 3 true}",
  },
];
