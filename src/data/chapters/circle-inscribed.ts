import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type CircleM2Mode =
  | "inscribed-central"
  | "same-semicircle"
  | "cyclic-quad"
  | "secant-angles";

export interface CircleM2Problem {
  id: string;
  code: string;
  category: "ps33" | "ps34" | "examples";
  marks: 2 | 3 | 4;
  presetMode: CircleM2Mode;
  presetAngle: number; // central arc / cyclic angle / chord angle parameter
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const CIRCLE_M2_CONCEPTS: (ConceptStep & {
  linkedMode?: CircleM2Mode;
})[] = [
  {
    id: "arcs-congruence-chords",
    linkedMode: "inscribed-central",
    title: {
      mr: "१. वर्तुळकंस, एकरूपता व जीवा गुणधर्म (पान ५९–६१)",
      semi: "1. Arc Measures, Congruence & Equal Chords (pp. 59–61)",
      en: "1. Arc Measures, Congruence & Congruent Chords (pp. 59–61)",
    },
    body: {
      mr: "लघुकंसाचे माप = संगत केंद्रीय कोनाचे माप (θ); विशालकंस = 360° − θ; अर्धवर्तुळ = 180°; पूर्ण वर्तुळ = 360°. दोन कंस एकरूप होण्यासाठी त्यांची मापे व त्रिज्या दोन्ही समान हव्यात! एकरूप कंसांच्या संगत जीवा एकरूप असतात (उलटही सत्य).",
      semi: "Minor arc = central angle θ, Major arc = 360° − θ, Semicircle = 180°. Two arcs are congruent iff BOTH measures and radii are equal! Congruent chords ↔ Congruent arcs.",
      en: "Measure of minor arc = central angle θ; major arc = 360° − θ; semicircle = 180°. Two arcs are congruent iff BOTH their measures AND radii are equal! Congruent chords ↔ Congruent arcs.",
    },
    formulas: [
      {
        latex: "m(\\text{major arc}) = 360^\\circ - m(\\text{minor arc}),\\qquad \\text{Semicircle} = 180^\\circ",
      },
      {
        latex: "m(\\text{arc } ABC) + m(\\text{arc } CDE) = m(\\text{arc } ACE) \\quad(\\text{only common pt } C)",
      },
    ],
    note: {
      mr: "पान ६१ कृती (एकरूप कंसांच्या संगत जीवा): AB ≅ DB (त्रिज्या), BC ≅ BE (त्रिज्या), ∠ABC ≅ ∠DBE ⇒ बाकोबा (SAS) कसोटी ⇒ जीवा AC ≅ जीवा DE!",
      semi: "p. 61 Proof Activity: AB≅DB & BC≅BE (radii), ∠ABC≅∠DBE (congruent arcs) ⇒ △ABC≅△DBE (SAS) ⇒ chord AC ≅ chord DE!",
      en: "p. 61 Proof blanks: side BE (radii), congruent arcs, SAS test, c.s.c.t. ⇒ chord AC ≅ chord DE.",
    },
  },
  {
    id: "inscribed-angle-corollaries",
    linkedMode: "same-semicircle",
    title: {
      mr: "२. अंतर्लिखित कोनाचे प्रमेय व उपप्रमेये (पान ६६–६८)",
      semi: "2. Inscribed Angle Theorem (½ Arc) & Corollaries",
      en: "2. Inscribed Angle Theorem & Both Corollaries (pp. 66–68)",
    },
    body: {
      mr: "वर्तुळात अंतर्लिखित केलेल्या कोनाचे माप त्याने अंतर्खंडित केलेल्या कंसाच्या मापाच्या निम्मे असते: ∠BAC = ½ m(कंस BDC). उपप्रमेये: (1) एकाच कंसात अंतर्लिखित सर्व कोन एकरूप असतात; (2) अर्धवर्तुळात अंतर्लिखित कोन नेहमी 90° (काटकोन) असतो!",
      semi: "Inscribed Angle = ½ intercepted arc = ½ central angle! Corollaries: (1) Angles inscribed in the same arc are congruent; (2) Angle inscribed in a semicircle is ALWAYS 90°!",
      en: "Measure of an inscribed angle is half its intercepted arc: ∠BAC = ½ m(arc BDC). Corollaries: (1) Angles in same arc are congruent; (2) Angle inscribed in a semicircle is 90°.",
    },
    formulas: [
      {
        latex: "\\angle_{\\text{inscribed}} = \\frac{1}{2}\\,m(\\text{intercepted arc}) = \\frac{1}{2}\\angle_{\\text{central}}",
      },
      {
        latex: "\\text{Same arc: } \\angle PQR \\cong \\angle PSR \\qquad\\mid\\qquad \\text{Semicircle: } \\angle ABC = 90^\\circ",
      },
    ],
  },
  {
    id: "cyclic-quadrilateral",
    linkedMode: "cyclic-quad",
    title: {
      mr: "३. चक्रीय चौकोनाचे प्रमेय, उपप्रमेय व ४ एकवर्तुळी बिंदू (पान ६८–७०)",
      semi: "3. Cyclic Quadrilateral (180°), Exterior Angle & Concyclic Points",
      en: "3. Cyclic Quadrilateral, Exterior Angle & 4 Concyclic Points",
    },
    body: {
      mr: "चौकोनाचे चारही शिरोबिंदू एकाच वर्तुळावर असतील तर तो चक्रीय चौकोन. (1) संमुख कोन पूरक (∠B + ∠D = 180°); (2) बाह्यकोन संलग्न कोनाच्या संमुख कोनाशी एकरूप असतो; (3) व्यत्यास: संमुख कोन 180° ⇒ चक्रीय! (4) रेषेच्या एकाच बाजूला समान कोन करणाऱ्या ४ बिंदू एकाच वर्तुळावर असतात.",
      semi: "Cyclic □ABCD: (1) Opposite angles sum to 180° (converse: sum 180° ⇒ cyclic!); (2) Exterior angle = opposite interior angle; (3) Two points on same side of line AD subtending equal ∠s (∠ABD ≅ ∠ACD) ⇒ concyclic!",
      en: "Cyclic □ABCD: (1) Opposite angles sum to 180° (converse proves cyclic!); (2) Exterior angle equals opposite interior angle; (3) Equal angles on same side of a line segment make all 4 points concyclic (p. 70).",
    },
    formulas: [
      {
        latex: "\\text{Cyclic } \\square ABCD \\iff \\angle A + \\angle C = 180^\\circ,\\;\\; \\angle B + \\angle D = 180^\\circ",
      },
      {
        latex: "\\angle_{\\text{ext}} = \\angle_{\\text{opp. interior}} \\qquad\\mid\\qquad \\angle ABD \\cong \\angle ACD \\implies A,B,C,D\\text{ concyclic}",
      },
    ],
  },
  {
    id: "chords-secants-angle",
    linkedMode: "secant-angles",
    title: {
      mr: "४. अंतर्छेदन व बाह्यछेदन कोन नियम (पान ७१–७३)",
      semi: "4. Angles Between Intersecting Chords (+ Interior / − Exterior)",
      en: "4. Chord & Secant Angles: Internal (+) vs External (−)",
    },
    body: {
      mr: "दोन जीवा वर्तुळाच्या आत (E मध्ये) छेदल्यास कोनाचे माप दोन्ही अंतर्खंडित कंसांच्या बेरजेच्या निम्मे असते (+); तर जीवांच्या रेषा बाहेर छेदल्यास कोन दोन्ही कंसांच्या फरकाच्या निम्मा असतो (−)!",
      semi: "लक्षात ठेवा (p. 72–73): जीवा आत छेदल्यास बेरीज ½(arc₁ + arc₂), बाहेर छेदल्यास वजाबाकी ½(arc₁ − arc₂)!",
      en: "If chords intersect INSIDE the circle: angle = ½(sum of intercepted arcs). If lines containing chords intersect OUTSIDE: angle = ½(difference of intercepted arcs).",
    },
    formulas: [
      {
        latex: "\\text{Inside (Fig. 3.54): } \\angle AEC = \\frac{1}{2}\\left[m(\\text{arc } AC) + m(\\text{arc } DB)\\right]",
      },
      {
        latex: "\\text{Outside (Fig. 3.55): } \\angle BED = \\frac{1}{2}\\left[m(\\text{arc } BD) - m(\\text{arc } AC)\\right]",
      },
    ],
  },
];

export const CIRCLE_M2_PROBLEMS: CircleM2Problem[] = [
  // ================= PRACTICE SET 3.3 (Q1–Q3 ALL) =================
  {
    id: "ps33-q1",
    code: "3.3 • Q1",
    category: "ps33",
    marks: 3,
    presetMode: "inscribed-central",
    presetAngle: 70,
    prompt: {
      mr: "सरावसंच 3.3 (1) (Fig. 3.37): केंद्र C वर्तुळावर G, D, E, F बिंदू आहेत. ∠ECF = 70° व कंस DGF = 200° तर कंस DE व कंस DEF ची मापे काढा.",
      semi: "Set 3.3 Q1 (Fig. 3.37): Centre C, ∠ECF = 70°, m(arc DGF) = 200° → Find m(arc DE) & m(arc DEF).",
      en: "Set 3.3 Q1 (Fig. 3.37): G, D, E, F lie on circle (centre C). ∠ECF = 70°, m(arc DGF) = 200°. Find m(arc DE) & m(arc DEF).",
    },
    statementLatex: "\\angle ECF = 70^\\circ,\\; m(\\text{arc } DGF) = 200^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: केंद्रीय कोनावरून m(कंस EF) = ∠ECF = 70°. पूर्ण वर्तुळाचे माप 360° असते ⇒ m(कंस DE) + m(कंस EF) + m(कंस DGF) = 360°.",
          semi: "Step 1: By central angle, m(arc EF) = 70°. Full circle = 360° ⇒ m(arc DE) = 360° − (200° + 70°) = 90°!",
          en: "Measure of minor arc = central angle ⇒ m(arc EF) = 70°. Since full circle = 360°, m(arc DE) = 360° − 270° = 90°.",
        },
        latex: "m(\\text{arc } DE) = 360^\\circ - (200^\\circ + 70^\\circ) = 90^\\circ",
      },
      {
        hint: {
          mr: "पायरी २: कंस बेरजेच्या गुणधर्माने m(कंस DEF) = m(कंस DE) + m(कंस EF) = 90° + 70° = 160°!",
          semi: "Step 2: Arc addition property: m(arc DEF) = 90° + 70° = 160°!",
          en: "By arc addition property: m(arc DEF) = m(arc DE) + m(arc EF) = 90° + 70° = 160°.",
        },
        latex: "m(\\text{arc } DEF) = 90^\\circ + 70^\\circ = 160^\\circ",
      },
    ],
    answerLatex: "m(\\text{arc } DE) = 90^\\circ,\\;\\; m(\\text{arc } DEF) = 160^\\circ",
  },
  {
    id: "ps33-q2",
    code: "3.3 • Q2★",
    category: "ps33",
    marks: 3,
    presetMode: "inscribed-central",
    presetAngle: 120,
    prompt: {
      mr: "सरावसंच 3.3 (2★) (Fig. 3.38): △QRS समभुज त्रिकोण आहे तर दाखवा (1) कंस RS ≅ कंस QS ≅ कंस QR, (2) कंस QRS चे माप 240° आहे.",
      semi: "Set 3.3 Q2★ (Fig. 3.38): Equilateral △QRS. Prove (1) arc RS ≅ arc QS ≅ arc QR (2) m(arc QRS) = 240°.",
      en: "Set 3.3 Q2★ (Fig. 3.38): △QRS is equilateral. Prove (1) arc RS ≅ arc QS ≅ arc QR (2) m(arc QRS) = 240°.",
    },
    statementLatex: "\\triangle QRS \\text{ equilateral} \\implies \\text{chord } QR \\cong \\text{chord } RS \\cong \\text{chord } QS",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1)]: समभुज त्रिकोणाच्या तिन्ही बाजू (जीवा QR ≅ जीवा RS ≅ जीवा QS) एकरूप आहेत. एकरूप जीवांचे संगत लघुकंस एकरूप असतात ⇒ कंस RS ≅ कंस QS ≅ कंस QR!",
          semi: "Step 1 (1): All sides equal ⇒ congruent chords have congruent corresponding minor arcs ⇒ arc RS ≅ arc QS ≅ arc QR!",
          en: "(1) All sides of equilateral △QRS are equal ⇒ corresponding arcs of congruent chords are congruent: arc RS ≅ arc QS ≅ arc QR.",
        },
        latex: "m(\\text{arc } RS) = m(\\text{arc } QS) = m(\\text{arc } QR) = x^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ [(2)]: पूर्ण वर्तुळ x + x + x = 360° ⇒ x = 120°. म्हणून m(कंस QRS) = m(कंस QR) + m(कंस RS) = 120° + 120° = 240°!",
          semi: "Step 2 (2): 3x = 360° ⇒ x = 120° ⇒ m(arc QRS) = 120° + 120° = 240°!",
          en: "(2) 3x = 360° ⇒ each arc = 120°. Therefore m(arc QRS) = m(arc QR) + m(arc RS) = 120° + 120° = 240°.",
        },
        latex: "m(\\text{arc } QRS) = 120^\\circ + 120^\\circ = 240^\\circ",
      },
    ],
    answerLatex: "\\text{Proved: } m(\\text{arc } QRS) = 240^\\circ",
  },
  {
    id: "ps33-q3",
    code: "3.3 • Q3",
    category: "ps33",
    marks: 3,
    presetMode: "same-semicircle",
    presetAngle: 90,
    prompt: {
      mr: "सरावसंच 3.3 (3) (Fig. 3.39): जीवा AB ≅ जीवा CD तर सिद्ध करा कंस AC ≅ कंस BD.",
      semi: "Set 3.3 Q3 (Fig. 3.39): Chord AB ≅ chord CD → Prove arc AC ≅ arc BD.",
      en: "Set 3.3 Q3 (Fig. 3.39): Chord AB ≅ chord CD. Prove that arc AC ≅ arc BD.",
    },
    statementLatex: "\\text{chord } AB \\cong \\text{chord } CD",
    steps: [
      {
        hint: {
          mr: "पायरी १: एकरूप जीवांचे संगत लघुकंस एकरूप असतात: जीवा AB ≅ जीवा CD ⇒ कंस ACB ≅ कंस CBD ⇒ m(कंस ACB) = m(कंस CBD).",
          semi: "Step 1: Congruent chords have congruent minor arcs ⇒ m(arc ACB) = m(arc CBD).",
          en: "Corresponding minor arcs of congruent chords are congruent ⇒ m(arc ACB) = m(arc CBD).",
        },
        latex: "m(\\text{arc } AC) + m(\\text{arc } CB) = m(\\text{arc } CB) + m(\\text{arc } BD)",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही बाजूंतून सामाईक m(कंस CB) वजा केल्यास m(कंस AC) = m(कंस BD) ⇒ एकाच वर्तुळाचे कंस असल्याने कंस AC ≅ कंस BD सिद्ध!",
          semi: "Step 2: Subtracting common m(arc CB) gives m(arc AC) = m(arc BD) ⇒ arc AC ≅ arc BD!",
          en: "Subtracting m(arc CB) from both sides: m(arc AC) = m(arc BD) ⇒ arc AC ≅ arc BD (same circle).",
        },
        latex: "m(\\text{arc } AC) = m(\\text{arc } BD) \\implies \\text{arc } AC \\cong \\text{arc } BD",
      },
    ],
    answerLatex: "\\text{Proved: arc } AC \\cong \\text{arc } BD",
  },

  // ================= PRACTICE SET 3.4 (Q1–Q8 ALL) =================
  {
    id: "ps34-q1",
    code: "3.4 • Q1",
    category: "ps34",
    marks: 3,
    presetMode: "inscribed-central",
    presetAngle: 60,
    prompt: {
      mr: "सरावसंच 3.4 (1) (Fig. 3.56): केंद्र O वर्तुळात जीवा AB ची लांबी त्रिज्येएवढी आहे तर (1) ∠AOB (2) ∠ACB (3) कंस AB (4) कंस ACB काढा.",
      semi: "Set 3.4 Q1 (Fig. 3.56): Chord AB = radius. Find (1) ∠AOB (2) ∠ACB (3) arc AB (4) arc ACB.",
      en: "Set 3.4 Q1 (Fig. 3.56): Length of chord AB equals radius of circle (O). Find (1) ∠AOB (2) ∠ACB (3) arc AB (4) arc ACB.",
    },
    statementLatex: "OA = OB = AB = r",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1) व (2)]: OA = OB = AB असल्याने △OAB समभुज त्रिकोण ⇒ (1) केंद्रीय कोन ∠AOB = 60°! अंतर्लिखित कोनाच्या प्रमेयाने (2) ∠ACB = ½ ∠AOB = ½(60°) = 30°!",
          semi: "Step 1 (1 & 2): △OAB is equilateral ⇒ (1) ∠AOB = 60°; (2) ∠ACB = ½ ∠AOB = 30°!",
          en: "OA = OB = AB ⇒ △OAB is equilateral ⇒ (1) ∠AOB = 60°. Inscribed angle theorem ⇒ (2) ∠ACB = ½(60°) = 30°.",
        },
        latex: "\\angle AOB = 60^\\circ,\\qquad \\angle ACB = \\frac{1}{2}(60^\\circ) = 30^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ [(3) व (4)]: (3) m(कंस AB) = केंद्रीय ∠AOB = 60°; (4) m(कंस ACB) = 360° − 60° = 300°!",
          semi: "Step 2 (3 & 4): (3) m(arc AB) = 60°; (4) m(arc ACB) = 360° − 60° = 300°!",
          en: "(3) m(arc AB) = central ∠AOB = 60°. (4) m(arc ACB) = 360° − 60° = 300°.",
        },
        latex: "m(\\text{arc } AB) = 60^\\circ,\\qquad m(\\text{arc } ACB) = 360^\\circ - 60^\\circ = 300^\\circ",
      },
    ],
    answerLatex: "\\angle AOB=60^\\circ,\\; \\angle ACB=30^\\circ,\\; \\text{arc } AB=60^\\circ,\\; \\text{arc } ACB=300^\\circ",
  },
  {
    id: "ps34-q2",
    code: "3.4 • Q2",
    category: "ps34",
    marks: 4,
    presetMode: "cyclic-quad",
    presetAngle: 110,
    prompt: {
      mr: "सरावसंच 3.4 (2) (Fig. 3.57): चक्रीय □PQRS मध्ये बाजू PQ ≅ बाजू RQ व ∠PSR = 110° तर (1) ∠PQR (2) m(कंस PQR) (3) m(कंस QR) (4) ∠PRQ काढा.",
      semi: "Set 3.4 Q2 (Fig. 3.57): Cyclic □PQRS, PQ≅RQ, ∠PSR = 110°. Find (1) ∠PQR (2) m(arc PQR) (3) m(arc QR) (4) ∠PRQ.",
      en: "Set 3.4 Q2 (Fig. 3.57): □PQRS is cyclic, side PQ ≅ side RQ, ∠PSR = 110°. Find (1) ∠PQR (2) m(arc PQR) (3) m(arc QR) (4) ∠PRQ.",
    },
    statementLatex: "\\angle PSR = 110^\\circ,\\; \\text{side } PQ \\cong \\text{side } RQ",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1) व (2)]: चक्रीय संमुख कोन पूरक ⇒ (1) ∠PQR = 180° − 110° = 70°. अंतर्लिखित ∠PSR ने कंस PQR अंतर्खंडित केला ⇒ (2) m(कंस PQR) = 2 × 110° = 220°!",
          semi: "Step 1 (1 & 2): ∠PQR = 180° − 110° = 70°. Inscribed ∠PSR intercepts arc PQR ⇒ m(arc PQR) = 2(110°) = 220°!",
          en: "(1) Cyclic opposite angles: ∠PQR = 180° − 110° = 70°. (2) m(arc PQR) = 2 × ∠PSR = 2 × 110° = 220°.",
        },
        latex: "\\angle PQR = 70^\\circ,\\qquad m(\\text{arc } PQR) = 220^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ [(3) व (4)]: जीवा PQ ≅ जीवा QR ⇒ कंस PQ ≅ कंस QR ⇒ (3) m(कंस QR) = 220° / 2 = 110°! पुढे (4) ∠PRQ = ½ m(कंस PQ) = ½(110°) = 55°!",
          semi: "Step 2 (3 & 4): PQ ≅ QR ⇒ m(arc PQ) = m(arc QR) = 220°/2 = 110°! Then ∠PRQ = ½(110°) = 55°!",
          en: "(3) Since chord PQ ≅ chord QR, m(arc PQ) = m(arc QR) = 220°/2 = 110°. (4) ∠PRQ = ½ m(arc PQ) = 55°.",
        },
        latex: "m(\\text{arc } QR) = 110^\\circ,\\qquad \\angle PRQ = \\frac{1}{2}(110^\\circ) = 55^\\circ",
      },
    ],
    answerLatex: "\\angle PQR=70^\\circ,\\; \\text{arc } PQR=220^\\circ,\\; \\text{arc } QR=110^\\circ,\\; \\angle PRQ=55^\\circ",
  },
  {
    id: "ps34-q3",
    code: "3.4 • Q3",
    category: "ps34",
    marks: 3,
    presetMode: "cyclic-quad",
    presetAngle: 92,
    prompt: {
      mr: "सरावसंच 3.4 (3): चक्रीय □MRPN मध्ये ∠R = (5x − 13)° आणि ∠N = (4x + 4)° तर ∠R आणि ∠N काढा.",
      semi: "Set 3.4 Q3: Cyclic □MRPN, ∠R = (5x − 13)°, ∠N = (4x + 4)° → Find ∠R and ∠N.",
      en: "Set 3.4 Q3: □MRPN is cyclic, ∠R = (5x − 13)°, ∠N = (4x + 4)°. Find measures of ∠R and ∠N.",
    },
    statementLatex: "\\angle R + \\angle N = 180^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: चक्रीय चौकोनाचे संमुख कोन पूरक असतात ⇒ (5x − 13) + (4x + 4) = 180 ⇒ 9x − 9 = 180 ⇒ 9x = 189 ⇒ x = 21!",
          semi: "Step 1: Opposite angles of cyclic quad sum to 180° ⇒ 9x − 9 = 180 ⇒ 9x = 189 ⇒ x = 21!",
          en: "Opposite angles of cyclic □MRPN sum to 180° ⇒ (5x − 13) + (4x + 4) = 180 ⇒ 9x = 189 ⇒ x = 21.",
        },
        latex: "9x - 9 = 180 \\implies x = 21",
      },
      {
        hint: {
          mr: "पायरी २: ∠R = 5(21) − 13 = 105 − 13 = 92° व ∠N = 4(21) + 4 = 88°!",
          semi: "Step 2: ∠R = 5(21) − 13 = 92° and ∠N = 4(21) + 4 = 88°!",
          en: "∠R = 5(21) − 13 = 92° and ∠N = 4(21) + 4 = 88°.",
        },
        latex: "\\angle R = 92^\\circ,\\qquad \\angle N = 88^\\circ",
      },
    ],
    answerLatex: "\\angle R = 92^\\circ,\\;\\; \\angle N = 88^\\circ",
  },
  {
    id: "ps34-q4",
    code: "3.4 • Q4",
    category: "ps34",
    marks: 3,
    presetMode: "same-semicircle",
    presetAngle: 90,
    prompt: {
      mr: "सरावसंच 3.4 (4) (Fig. 3.58): रेख RS केंद्र O वर्तुळाचा व्यास व T बाह्यबिंदू आहे, तर दाखवा ∠RTS हा लघुकोन आहे.",
      semi: "Set 3.4 Q4 (Fig. 3.58): Diameter RS, exterior point T → Prove ∠RTS is an acute angle.",
      en: "Set 3.4 Q4 (Fig. 3.58): Seg RS is a diameter; point T lies in exterior. Prove ∠RTS is acute.",
    },
    statementLatex: "\\text{Draw RT intersecting circle at } P;\\; \\text{join } PS",
    steps: [
      {
        hint: {
          mr: "पायरी १: रेख RT वर्तुळास P मध्ये छेदतो असे मानून रेख PS काढा. ∠RPS अर्धवर्तुळात अंतर्लिखित असल्याने ∠RPS = 90°.",
          semi: "Step 1: Let RT meet circle at P; draw seg PS. Angle in semicircle gives ∠RPS = 90°.",
          en: "Let seg RT intersect the circle at P and draw seg PS. Angle inscribed in a semicircle ⇒ ∠RPS = 90°.",
        },
        latex: "\\angle RPS = 90^\\circ",
      },
      {
        hint: {
          mr: "पायरी २: △PTS चा बाह्यकोन ∠RPS असल्याने 90° = ∠PTS + ∠PST ⇒ ∠PTS = ∠RTS < 90° ⇒ ∠RTS हा लघुकोन आहे!",
          semi: "Step 2: Exterior angle ∠RPS = ∠PTS + ∠PST = 90° ⇒ ∠RTS < 90° (acute angle)!",
          en: "By exterior angle theorem on △PTS: ∠RPS = ∠PTS + ∠PST ⇒ 90° = ∠RTS + ∠PST ⇒ ∠RTS < 90° (acute angle).",
        },
        latex: "\\angle RTS < 90^\\circ \\implies \\angle RTS \\text{ is acute}",
      },
    ],
    answerLatex: "\\text{Proved: } \\angle RTS \\text{ is acute}",
  },
  {
    id: "ps34-q5",
    code: "3.4 • Q5",
    category: "ps34",
    marks: 2,
    presetMode: "cyclic-quad",
    presetAngle: 90,
    prompt: {
      mr: "सरावसंच 3.4 (5): कोणताही आयत हा चक्रीय चौकोन असतो हे सिद्ध करा.",
      semi: "Set 3.4 Q5: Prove that any rectangle is a cyclic quadrilateral.",
      en: "Set 3.4 Q5: Prove that any rectangle is a cyclic quadrilateral.",
    },
    statementLatex: "\\square ABCD \\text{ is a rectangle} \\implies \\angle A=\\angle B=\\angle C=\\angle D=90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: आयताचा प्रत्येक कोन काटकोन (90°) असतो ⇒ संमुख कोनांची बेरीज ∠A + ∠C = 90° + 90° = 180°!",
          semi: "Step 1: Every angle of a rectangle is 90° ⇒ sum of opposite angles ∠A + ∠C = 90° + 90° = 180°.",
          en: "Each angle of rectangle ABCD is 90°, so ∠A + ∠C = 90° + 90° = 180°.",
        },
        latex: "\\angle A + \\angle C = 180^\\circ",
      },
      {
        hint: {
          mr: "पायरी २: चक्रीय चौकोनाच्या प्रमेयाच्या व्यत्यासाने (संमुख कोन पूरक असल्याने) कोणताही आयत हा चक्रीय चौकोन असतो!",
          semi: "Step 2: By Converse of Cyclic Quadrilateral Theorem, any rectangle is cyclic!",
          en: "Since opposite angles are supplementary, by converse of cyclic quadrilateral theorem, □ABCD is cyclic.",
        },
        latex: "\\square ABCD \\text{ is cyclic (Converse)}",
      },
    ],
    answerLatex: "\\text{Proved: Any rectangle is cyclic}",
  },
  {
    id: "ps34-q6",
    code: "3.4 • Q6",
    category: "ps34",
    marks: 4,
    presetMode: "cyclic-quad",
    presetAngle: 90,
    prompt: {
      mr: "सरावसंच 3.4 (6) (Fig. 3.59): △WXY चे शिरोलंब YZ व XT बिंदू P मध्ये छेदतात तर सिद्ध करा (1) □WZPT चक्रीय आहे (2) बिंदू X, Z, T, Y एकाच वर्तुळावर आहेत.",
      semi: "Set 3.4 Q6 (Fig. 3.59): Altitudes YZ & XT of △WXY meet at P. Prove (1) □WZPT cyclic (2) X, Z, T, Y concyclic.",
      en: "Set 3.4 Q6 (Fig. 3.59): Altitudes YZ and XT of △WXY intersect at P. Prove (1) □WZPT is cyclic (2) X, Z, T, Y are concyclic.",
    },
    statementLatex: "YZ \\perp WX,\\; XT \\perp WY",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1)]: □WZPT मध्ये ∠WZP = 90° व ∠WTP = 90° ⇒ संमुख कोनांची बेरीज 90° + 90° = 180° ⇒ व्यत्यासाने □WZPT चक्रीय आहे!",
          semi: "Step 1 (1): In □WZPT, ∠WZP + ∠WTP = 90° + 90° = 180° ⇒ Converse ⇒ □WZPT is cyclic!",
          en: "(1) In □WZPT, ∠WZP + ∠WTP = 90° + 90° = 180° ⇒ by converse of cyclic theorem, □WZPT is cyclic.",
        },
        latex: "\\angle WZP + \\angle WTP = 180^\\circ \\implies \\square WZPT\\text{ cyclic}",
      },
      {
        hint: {
          mr: "पायरी २ [(2)]: रेषा XY च्या एकाच बाजूला असणाऱ्या Z व T या बिंदूंपाशी X व Y ने समान कोन ∠XZY = ∠XTY = 90° केले आहेत ⇒ X, Z, T, Y एकाच वर्तुळावर आहेत!",
          semi: "Step 2 (2): Points X, Y subtend equal 90° angles at Z & T on the same side of XY ⇒ X, Z, T, Y are concyclic!",
          en: "(2) Points X, Y subtend equal angles ∠XZY = ∠XTY = 90° on the same side of XY ⇒ X, Z, T, Y are concyclic.",
        },
        latex: "\\angle XZY \\cong \\angle XTY \\implies X, Z, T, Y \\text{ concyclic}",
      },
    ],
    answerLatex: "\\text{Proved: (1) } \\square WZPT\\text{ cyclic, (2) } X,Z,T,Y\\text{ concyclic}",
  },
  {
    id: "ps34-q7",
    code: "3.4 • Q7",
    category: "ps34",
    marks: 2,
    presetMode: "secant-angles",
    presetAngle: 125,
    prompt: {
      mr: "सरावसंच 3.4 (7) (Fig. 3.60): m(कंस NS) = 125°, m(कंस EF) = 37° तर ∠NMS चे माप काढा.",
      semi: "Set 3.4 Q7 (Fig. 3.60): m(arc NS) = 125°, m(arc EF) = 37° → Find ∠NMS.",
      en: "Set 3.4 Q7 (Fig. 3.60): m(arc NS) = 125°, m(arc EF) = 37°. Find measure of ∠NMS.",
    },
    statementLatex: "m(\\text{arc } NS) = 125^\\circ,\\;\\; m(\\text{arc } EF) = 37^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्तुळाच्या बाह्यभागात छेदणाऱ्या वृत्तछेदिकांमधील कोन = ½ [m(कंस NS) − m(कंस EF)].",
          semi: "Step 1: External intersection ⇒ ∠NMS = ½ [m(arc NS) − m(arc EF)].",
          en: "Since chord secants intersect outside the circle at M: ∠NMS = ½ [m(arc NS) − m(arc EF)].",
        },
        latex: "\\angle NMS = \\frac{1}{2}(125^\\circ - 37^\\circ)",
      },
      {
        hint: {
          mr: "पायरी २: ∠NMS = ½ × 88° = 44°!",
          semi: "Step 2: ∠NMS = ½ × 88° = 44°!",
          en: "∠NMS = ½ × 88° = 44°.",
        },
        latex: "\\angle NMS = \\frac{1}{2}(88^\\circ) = 44^\\circ",
      },
    ],
    answerLatex: "\\angle NMS = 44^\\circ",
  },
  {
    id: "ps34-q8",
    code: "3.4 • Q8",
    category: "ps34",
    marks: 3,
    presetMode: "secant-angles",
    presetAngle: 108,
    prompt: {
      mr: "सरावसंच 3.4 (8) (Fig. 3.61): जीवा AC व DE बिंदू B मध्ये छेदतात. जर ∠ABE = 108° व m(कंस AE) = 95° तर m(कंस DC) काढा.",
      semi: "Set 3.4 Q8 (Fig. 3.61): Chords AC & DE meet inside at B. ∠ABE = 108°, m(arc AE) = 95° → Find m(arc DC).",
      en: "Set 3.4 Q8 (Fig. 3.61): Chords AC and DE intersect inside at B. If ∠ABE = 108° & m(arc AE) = 95°, find m(arc DC).",
    },
    statementLatex: "\\angle ABE = 108^\\circ,\\; m(\\text{arc } AE) = 95^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: आत छेदणाऱ्या जीवांच्या नियमाने ∠ABE = ½ [m(कंस AE) + m(कंस DC)] ⇒ 108° = ½ [95° + m(कंस DC)].",
          semi: "Step 1: Internal intersection ⇒ 108° = ½ [95° + m(arc DC)] ⇒ 216° = 95° + m(arc DC).",
          en: "Internal chords rule: ∠ABE = ½ [m(arc AE) + m(arc DC)] ⇒ 2 × 108° = 95° + m(arc DC).",
        },
        latex: "216^\\circ = 95^\\circ + m(\\text{arc } DC)",
      },
      {
        hint: {
          mr: "पायरी २: m(कंस DC) = 216° − 95° = 121°!",
          semi: "Step 2: m(arc DC) = 216° − 95° = 121°!",
          en: "m(arc DC) = 216° − 95° = 121°.",
        },
        latex: "m(\\text{arc } DC) = 121^\\circ",
      },
    ],
    answerLatex: "m(\\text{arc } DC) = 121^\\circ",
  },

  // ================= SOLVED EXAMPLES (Pages 62–72) =================
  {
    id: "ex-33-1",
    code: "p.62 Ex.1",
    category: "examples",
    marks: 3,
    presetMode: "inscribed-central",
    presetAngle: 110,
    prompt: {
      mr: "सोडवलेले उदा. (1) (पान 62, Fig. 3.35): केंद्र O वर्तुळावर A, B, C बिंदू आहेत. कंस BC = 110° व कंस AB = 125° तर सर्व कंसांची नावे व मापे लिहा.",
      semi: "Solved Ex. 1 (p. 62, Fig. 3.35): m(arc BC) = 110°, m(arc AB) = 125° → Find all remaining arcs.",
      en: "Solved Ex. 1 (p. 62, Fig. 3.35): A, B, C on circle (O). m(arc BC) = 110°, m(arc AB) = 125°. Name & find all arcs.",
    },
    statementLatex: "m(\\text{arc } AB)=125^\\circ,\\;\\; m(\\text{arc } BC)=110^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(i) व (ii)]: ६ कंस = कंस AB, BC, AC, ABC, ACB, BAC. पुढे m(कंस ABC) = 125° + 110° = 235° ⇒ m(कंस AC) = 360° − 235° = 125°!",
          semi: "Step 1 (i & ii): 6 arcs = AB, BC, AC, ABC, ACB, BAC. Then m(arc ABC) = 235° ⇒ m(arc AC) = 360° − 235° = 125°!",
          en: "(i) All 6 arcs: arc AB, arc BC, arc AC, arc ABC, arc ACB, arc BAC. (ii) m(arc ABC) = 125° + 110° = 235° ⇒ m(arc AC) = 360° − 235° = 125°.",
        },
        latex: "m(\\text{arc } ABC) = 235^\\circ,\\qquad m(\\text{arc } AC) = 125^\\circ",
      },
      {
        hint: {
          mr: "पायरी २: m(कंस ACB) = 360° − 125° = 235° व m(कंस BAC) = 360° − 110° = 250°!",
          semi: "Step 2: m(arc ACB) = 360° − 125° = 235° and m(arc BAC) = 360° − 110° = 250°!",
          en: "m(arc ACB) = 360° − 125° = 235° and m(arc BAC) = 360° − 110° = 250°.",
        },
        latex: "m(\\text{arc } ACB) = 235^\\circ,\\qquad m(\\text{arc } BAC) = 250^\\circ",
      },
    ],
    answerLatex: "\\text{AC}=125^\\circ,\\; \\text{ABC}=\\text{ACB}=235^\\circ,\\; \\text{BAC}=250^\\circ",
  },
  {
    id: "ex-33-2",
    code: "p.63 Ex.2",
    category: "examples",
    marks: 3,
    presetMode: "cyclic-quad",
    presetAngle: 90,
    prompt: {
      mr: "सोडवलेले उदा. (2) (पान 63, Fig. 3.36): वर्तुळात आयत PQRS अंतर्लिखित केला तर दाखवा (i) कंस PQ ≅ कंस SR, (ii) कंस SPQ ≅ कंस PQR.",
      semi: "Solved Ex. 2 (p. 63, Fig. 3.36): Rectangle PQRS inscribed in circle → Prove (i) arc PQ ≅ arc SR (ii) arc SPQ ≅ arc PQR.",
      en: "Solved Ex. 2 (p. 63, Fig. 3.36): Rectangle PQRS is inscribed in circle (T). Prove (i) arc PQ ≅ arc SR (ii) arc SPQ ≅ arc PQR.",
    },
    statementLatex: "\\square PQRS\\text{ rectangle} \\implies PQ \\cong SR,\\;\\; PS \\cong QR",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(i)]: आयताच्या संमुख बाजू समान (जीवा PQ ≅ जीवा SR) ⇒ एकरूप जीवांचे संगत कंस एकरूप ⇒ कंस PQ ≅ कंस SR!",
          semi: "Step 1 (i): Opposite sides of rectangle equal (chord PQ ≅ SR) ⇒ arc PQ ≅ arc SR!",
          en: "(i) Chord PQ ≅ chord SR (opposite sides of rectangle) ⇒ arc PQ ≅ arc SR.",
        },
        latex: "\\text{arc } PQ \\cong \\text{arc } SR,\\qquad \\text{arc } SP \\cong \\text{arc } QR",
      },
      {
        hint: {
          mr: "पायरी २ [(ii)]: कंस SP ≅ कंस QR च्या मापांत दोन्ही बाजूंना m(कंस PQ) मिळवल्यास m(कंस SPQ) = m(कंस PQR) ⇒ कंस SPQ ≅ कंस PQR!",
          semi: "Step 2 (ii): Adding m(arc PQ) to both sides of m(arc SP) = m(arc QR) gives arc SPQ ≅ arc PQR!",
          en: "(ii) Adding m(arc PQ) to m(arc SP) = m(arc QR): m(arc SPQ) = m(arc PQR) ⇒ arc SPQ ≅ arc PQR.",
        },
        latex: "\\text{arc } SPQ \\cong \\text{arc } PQR",
      },
    ],
    answerLatex: "\\text{Proved: (i) arc PQ}\\cong\\text{SR, (ii) arc SPQ}\\cong\\text{PQR}",
  },
  {
    id: "ex-34-1",
    code: "p.70 Ex.1",
    category: "examples",
    marks: 3,
    presetMode: "inscribed-central",
    presetAngle: 70,
    prompt: {
      mr: "सोडवलेले उदा. (1) (पान 70, Fig. 3.51): जीवा LM ≅ जीवा LN व ∠L = 35° तर (i) m(कंस MN) व (ii) m(कंस LN) काढा.",
      semi: "Solved Ex. 1 (p. 70, Fig. 3.51): Chord LM ≅ LN, ∠L = 35° → Find (i) m(arc MN) (ii) m(arc LN).",
      en: "Solved Ex. 1 (p. 70, Fig. 3.51): Chord LM ≅ chord LN, ∠L = 35°. Find (i) m(arc MN) (ii) m(arc LN).",
    },
    statementLatex: "\\angle L = 35^\\circ,\\; \\text{chord } LM \\cong \\text{chord } LN",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(i)]: अंतर्लिखित कोन प्रमेय: 35° = ½ m(कंस MN) ⇒ m(कंस MN) = 2 × 35° = 70°.",
          semi: "Step 1 (i): Inscribed angle ⇒ m(arc MN) = 2 × 35° = 70°.",
          en: "(i) By inscribed angle theorem, m(arc MN) = 2 × 35° = 70°.",
        },
        latex: "m(\\text{arc } MN) = 70^\\circ,\\qquad m(\\text{arc } MLN) = 360^\\circ - 70^\\circ = 290^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ [(ii)]: जीवा LM ≅ जीवा LN ⇒ कंस LM ≅ कंस LN ⇒ m(कंस LN) = 290° / 2 = 145°!",
          semi: "Step 2 (ii): Congruent chords ⇒ m(arc LM) = m(arc LN) = 290°/2 = 145°!",
          en: "(ii) Congruent chords give m(arc LM) = m(arc LN) = 290°/2 = 145°.",
        },
        latex: "m(\\text{arc } LN) = \\frac{290^\\circ}{2} = 145^\\circ",
      },
    ],
    answerLatex: "m(\\text{arc } MN)=70^\\circ,\\;\\; m(\\text{arc } LN)=145^\\circ",
  },
  {
    id: "ex-34-2",
    code: "p.71 Ex.2",
    category: "examples",
    marks: 3,
    presetMode: "secant-angles",
    presetAngle: 58,
    prompt: {
      mr: "सोडवलेले उदा. (2) (पान 71, Fig. 3.52): जीवा PQ व RS T मध्ये छेदतात. ∠STQ = 58° व ∠PSR = 24° तर m(कंस SQ) काढा व सूत्र पडताळून पाहा.",
      semi: "Solved Ex. 2 (p. 71, Fig. 3.52): Chords meet inside at T. ∠STQ = 58°, ∠PSR = 24° → Find m(arc SQ) & verify.",
      en: "Solved Ex. 2 (p. 71, Fig. 3.52): Chords PQ & RS intersect at T. ∠STQ = 58°, ∠PSR = 24°. Find m(arc SQ) & verify.",
    },
    statementLatex: "\\angle STQ = 58^\\circ,\\;\\; \\angle PSR = 24^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: △PTS चा बाह्यकोन गुणधर्म: ∠SPQ = 58° − 24° = 34° ⇒ m(कंस SQ) = 2 × 34° = 68°.",
          semi: "Step 1: Exterior angle ⇒ ∠SPQ = 58° − 24° = 34° ⇒ m(arc SQ) = 68°.",
          en: "By exterior angle theorem: ∠SPQ = 58° − 24° = 34° ⇒ m(arc SQ) = 2 × 34° = 68°.",
        },
        latex: "m(\\text{arc } SQ) = 68^\\circ,\\qquad m(\\text{arc } PR) = 2(24^\\circ) = 48^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ (पडताळा): ½ [m(कंस PR) + m(कंस SQ)] = ½ [48° + 68°] = 58° = ∠STQ!",
          semi: "Step 2 (Verify): ½ [48° + 68°] = ½(116°) = 58° = ∠STQ ✓",
          en: "Verification: ½ [m(arc PR) + m(arc SQ)] = ½ (48° + 68°) = 58° = ∠STQ.",
        },
        latex: "\\angle STQ = \\frac{1}{2}(48^\\circ + 68^\\circ) = 58^\\circ",
      },
    ],
    answerLatex: "m(\\text{arc } SQ) = 68^\\circ",
  },
  {
    id: "ex-34-3",
    code: "p.72 Ex.3",
    category: "examples",
    marks: 3,
    presetMode: "secant-angles",
    presetAngle: 120,
    prompt: {
      mr: "सोडवलेले उदा. (3) (पान 72, Fig. 3.53): बाह्यभागात बिंदू E मध्ये छेदणाऱ्या जीवांमधील कोन ∠AEC = ½ [m(कंस AC) − m(कंस BD)] हे सिद्ध करा.",
      semi: "Solved Ex. 3 (p. 72, Fig. 3.53): Prove for external secants: ∠AEC = ½ [m(arc AC) − m(arc BD)].",
      en: "Solved Ex. 3 (p. 72, Fig. 3.53): Prove external secant angle ∠AEC = ½ [m(arc AC) − m(arc BD)].",
    },
    statementLatex: "\\text{Draw seg } AD \\implies \\text{Exterior } \\angle ADC \\text{ of } \\triangle AED",
    steps: [
      {
        hint: {
          mr: "पायरी १: रेख AD काढा. △AED च्या बाह्यकोनाच्या प्रमेयाने ∠ADC = ∠AEC + ∠BAD ⇒ ∠AEC = ∠ADC − ∠BAD.",
          semi: "Step 1: Draw seg AD. Exterior angle of △AED: ∠ADC = ∠AEC + ∠BAD ⇒ ∠AEC = ∠ADC − ∠BAD.",
          en: "Draw seg AD. By exterior angle theorem in △AED: ∠ADC = ∠AEC + ∠BAD ⇒ ∠AEC = ∠ADC − ∠BAD.",
        },
        latex: "\\angle AEC = \\angle ADC - \\angle BAD",
      },
      {
        hint: {
          mr: "पायरी २: अंतर्लिखित कोन प्रमेयाने ∠ADC = ½ m(कंस AC) व ∠BAD = ½ m(कंस BD) ठेवल्यास ∠AEC = ½ [m(कंस AC) − m(कंस BD)] सिद्ध!",
          semi: "Step 2: Substitute inscribed angles: ½ m(arc AC) − ½ m(arc BD) = ½ [m(arc AC) − m(arc BD)]!",
          en: "Substitute inscribed angles: ∠AEC = ½ m(arc AC) − ½ m(arc BD) = ½ [m(arc AC) − m(arc BD)].",
        },
        latex: "\\angle AEC = \\frac{1}{2}\\left[m(\\text{arc } AC) - m(\\text{arc } BD)\\right]",
      },
    ],
    answerLatex: "\\text{Proved: } \\angle AEC = \\frac{1}{2}[m(\\text{arc }AC)-m(\\text{arc }BD)]",
  },
];

// 6 OFFICIAL BOARD MCQs FOR MODULE 2 (PS 3 Q1(6,8,9★,10) & Set 3.4)
export const CIRCLE_M2_QUIZ: TrigQuizQuestion[] = [
  {
    id: "cir2-q1",
    question: {
      mr: "केंद्र O वर्तुळाच्या कंस ACB मध्ये ∠ACB अंतर्लिखित आहे. जर ∠ACB = 65° तर m(कंस ACB) किती? (संकीर्ण 3 Q1(6))",
      semi: "PS 3 Q1(6): ∠ACB inscribed in arc ACB, ∠ACB = 65° → Find m(arc ACB)!",
      en: "PS 3 Q1(6): ∠ACB is inscribed in arc ACB. If ∠ACB = 65°, find m(arc ACB):",
    },
    options: [
      { label: "65°", correct: false },
      { label: "130°", correct: false },
      { label: "295°", correct: false },
      { label: "230°", correct: true },
    ],
    explanation: {
      mr: "अंतर्लिखित ∠ACB ने विशाल/विरुद्ध कंस AB अंतर्खंडित केला ⇒ m(कंस AB) = 2×65° = 130° ⇒ m(कंस ACB) = 360° − 130° = 230°! (सावध: 130° हा कंस AB आहे!)",
      semi: "Intercepted arc AB = 2×65° = 130° ⇒ arc ACB = 360° − 130° = 230°!",
      en: "Intercepted arc AB = 2×65° = 130°, so m(arc ACB) = 360° − 130° = 230°!",
    },
    explanationLatex: "m(\\text{arc } ACB) = 360^\\circ - 2(65^\\circ) = 230^\\circ",
  },
  {
    id: "cir2-q2",
    question: {
      mr: "चक्रीय □ABCD मध्ये ∠A च्या मापाची दुप्पट ही ∠C च्या मापाच्या तिप्पटी एवढी आहे, तर ∠C किती? (संकीर्ण 3 Q1(8))",
      semi: "PS 3 Q1(8): Cyclic □ABCD, twice ∠A = thrice ∠C → Find ∠C?",
      en: "PS 3 Q1(8): In cyclic □ABCD, 2∠A = 3∠C. Find measure of ∠C:",
    },
    options: [
      { label: "36°", correct: false },
      { label: "72°", correct: true },
      { label: "90°", correct: false },
      { label: "108°", correct: false },
    ],
    explanation: {
      mr: "∠A + ∠C = 180° व ∠A = (3/2)∠C ⇒ 2.5∠C = 180° ⇒ ∠C = 72°!",
      semi: "1.5∠C + ∠C = 180° ⇒ 2.5∠C = 180° ⇒ ∠C = 72°!",
      en: "2(180° − ∠C) = 3∠C ⇒ 5∠C = 360° ⇒ ∠C = 72°.",
    },
    explanationLatex: "5\\angle C = 360^\\circ \\implies \\angle C = 72^\\circ",
  },
  {
    id: "cir2-q3",
    question: {
      mr: "एकाच वर्तुळावर A, B, C असे आहेत की m(कंस AB) = m(कंस BC) = 120° (B सामाईक). तर △ABC कोणत्या प्रकारचा? (संकीर्ण 3 Q1(9)★)",
      semi: "PS 3 Q1(9)★: m(arc AB) = m(arc BC) = 120° (common pt B) → Type of △ABC?",
      en: "PS 3 Q1(9)★: Points A, B, C on circle with m(arc AB) = m(arc BC) = 120°. Type of △ABC:",
    },
    options: [
      { label: "समभुज (Equilateral △)", correct: true },
      { label: "विषमभुज (Scalene △)", correct: false },
      { label: "काटकोन (Right △)", correct: false },
      { label: "समद्विभुज (Isosceles △)", correct: false },
    ],
    explanation: {
      mr: "m(कंस AC) = 360° − (120° + 120°) = 120°! तिन्ही कंस 120° असल्याने तिन्ही जीवा AB = BC = AC समान ⇒ समभुज त्रिकोण!",
      semi: "Remaining arc AC = 360° − 240° = 120° ⇒ all 3 chords equal ⇒ Equilateral △!",
      en: "m(arc AC) = 360° − 240° = 120° ⇒ all 3 arcs = 120° ⇒ AB = BC = AC ⇒ Equilateral triangle.",
    },
    explanationLatex: "m(\\text{arc } AC) = 120^\\circ \\implies AB = BC = AC\\;(\\text{Equilateral})",
  },
  {
    id: "cir2-q4",
    question: {
      mr: "रेख XZ व्यास असलेल्या वर्तुळाच्या अंतर्भागात Y बिंदू आहे. तर (i) ∠XYZ लघुकोन शक्य नाही (ii) काटकोन शक्य नाही (iii) विशालकोन आहे (iv) निश्चित सांगता येणार नाही — यांतील किती विधाने सत्य? (संकीर्ण 3 Q1(10))",
      semi: "PS 3 Q1(10): Diameter XZ, interior point Y. How many statements true: (i) not acute (ii) not 90° (iii) obtuse (iv) can't tell?",
      en: "PS 3 Q1(10): XZ is diameter, Y is in interior. True count among (i) not acute (ii) not 90° (iii) obtuse (iv) indefinite:",
    },
    options: [
      { label: "फक्त १ (Only one)", correct: false },
      { label: "फक्त २ (Only two)", correct: false },
      { label: "फक्त ३ (Only three)", correct: true },
      { label: "सर्व (All)", correct: false },
    ],
    explanation: {
      mr: "अंतर्भागातील बिंदूपाशी कोन नेहमी 90° पेक्षा मोठा (विशालकोन) असतो ⇒ (i), (ii), (iii) अशी ३ विधाने सत्य (फक्त (iv) असत्य)!",
      semi: "Angle subtended by diameter at an interior point is ALWAYS obtuse (> 90°) ⇒ (i), (ii), (iii) are ALL 3 true!",
      en: "Angle subtended by diameter inside the circle is strictly obtuse (> 90°), so (i), (ii), (iii) = Only 3 statements are true.",
    },
    explanationLatex: "\\angle XYZ > 90^\\circ \\text{ (Always Obtuse)} \\implies 3\\text{ statements true}",
  },
  {
    id: "cir2-q5",
    question: {
      mr: "दोन जीवा वर्तुळाच्या आत छेदतात: दोन्ही अंतर्खंडित कंस 95° व 121° असतील तर जीवांमधील कोन किती? (सरावसंच 3.4 Q8)",
      semi: "Set 3.4 Q8 Check: Chords meet inside; intercepted arcs = 95° & 121° → Angle =",
      en: "Chords intersect inside a circle intercepting arcs 95° and 121°. Angle between them:",
    },
    options: [
      { label: "13°", correct: false },
      { label: "108°", correct: true },
      { label: "216°", correct: false },
      { label: "54°", correct: false },
    ],
    explanation: {
      mr: "आत छेदणाऱ्या जीवा ⇒ ½(95° + 121°) = ½(216°) = 108°!",
      semi: "Internal chords angle = ½(95° + 121°) = 108°!",
      en: "Angle = ½(95° + 121°) = ½(216°) = 108°.",
    },
    explanationLatex: "\\frac{1}{2}(95^\\circ + 121^\\circ) = 108^\\circ",
  },
  {
    id: "cir2-q6",
    question: {
      mr: "दोन वृत्तछेदिका वर्तुळाच्या बाहेर छेदतात: कंस NS = 125° व कंस EF = 37° तर ∠NMS किती? (सरावसंच 3.4 Q7)",
      semi: "Set 3.4 Q7 Check: Secants meet outside; arcs = 125° & 37° → ∠NMS =",
      en: "Two secants meet outside, intercepting arcs 125° and 37°. Angle between secants:",
    },
    options: [
      { label: "81°", correct: false },
      { label: "44°", correct: true },
      { label: "88°", correct: false },
      { label: "62.5°", correct: false },
    ],
    explanation: {
      mr: "बाहेर छेदणाऱ्या छेदिका ⇒ ½(125° − 37°) = ½(88°) = 44°!",
      semi: "External secants angle = ½(125° − 37°) = 44°!",
      en: "Angle = ½(125° − 37°) = ½(88°) = 44°.",
    },
    explanationLatex: "\\frac{1}{2}(125^\\circ - 37^\\circ) = 44^\\circ",
  },
];
