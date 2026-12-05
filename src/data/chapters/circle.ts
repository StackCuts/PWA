import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export interface CircleModuleMeta {
  id: string;
  number: 1 | 2 | 3 | 4;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  href: string;
  isReady: boolean;
}

export const CIRCLE_STORY_SLIDES: {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
}[] = [
  {
    id: "wheel-tangent",
    badge: {
      mr: "पान ५० • स्पर्शिका ⊥ त्रिज्या = 90°",
      semi: "Story 1 • Tangent ⊥ Radius = 90°",
      en: "Story 1 • Tangent ⊥ Radius = 90°",
    },
    title: {
      mr: "पावसाळ्यातील चाकाचे पाणी व ठिणग्या स्पर्शिकेप्रमाणे का उडतात?",
      semi: "Wheel Water Splashes & Fireworks Along a Tangent!",
      en: "Motorbike Wheel Splashes & Fireworks Along Tangents!",
    },
    body: {
      mr: "वर्तुळाच्या कोणत्याही बिंदूवर जाणारी स्पर्शिका (Tangent) त्रिज्येला नेहमी 90° लंब असते! तसेच बाहेरील बिंदूपासून काढलेले दोन्ही स्पर्शिकाखंड DP = DQ समान असतात.",
      semi: "चाकावरून उडणारे पाणी व स्पर्शिका त्रिज्येला नेहमी 90° (लंब) असतात (Tangent Theorem). बाह्य बिंदूपासून दोन स्पर्शिकाखंड नेहमी एकरूप (DP = DQ) असतात!",
      en: "Every tangent touches the circle at exactly 1 point and is perpendicular (90°) to the radius. Two tangent segments from an external point are always equal (DP = DQ).",
    },
  },
  {
    id: "touching-gears",
    badge: {
      mr: "पान ५७ • स्पर्शवर्तुळे",
      semi: "Story 2 • Touching Circles",
      en: "Story 2 • Touching Circles",
    },
    title: {
      mr: "दोन स्पर्शवर्तुळे — बाह्यस्पर्शी (R+r) व अंतर्स्पर्शी (|R−r|)",
      semi: "External Touch (R + r) vs Internal Touch (|R − r|)",
      en: "Touching Circles: External (R + r) & Internal (|R − r|)",
    },
    body: {
      mr: "परस्परांना स्पर्श करणाऱ्या दोन वर्तुळांचा स्पर्शबिंदू केंद्रबिंदू जोडणाऱ्या रेषेवर असतो! बाह्यस्पर्शी अंतर = R + r (३ सामाईक स्पर्शिका), तर अंतर्स्पर्शी अंतर = |R − r| (१ सामाईक स्पर्शिका).",
      semi: "स्पर्शबिंदू नेहमी दोन्ही केंद्रे जोडणाऱ्या रेषेवर असतो! बाह्यस्पर्शी मध्ये d = R + r (३ सामाईक स्पर्शिका) आणि अंतर्स्पर्शी मध्ये d = |R − r| (१ सामाईक स्पर्शिका).",
      en: "The point of contact always lies on the line joining centres! Distance = R + r externally (3 common tangents) or |R − r| internally (1 common tangent).",
    },
  },
  {
    id: "inscribed-cyclic",
    badge: {
      mr: "पान ६६–७९ • कंस व जीवा",
      semi: "Story 3 • Inscribed & Chords",
      en: "Story 3 • Angles & Intersecting Chords",
    },
    title: {
      mr: "केंद्रीय कोन = २× अंतर्लिखित कोन व जीवा गुणाकार नियम!",
      semi: "Inscribed Angle (½ Arc), Cyclic 180° & ET² = EA·EB",
      en: "Inscribed Angle = ½ Arc, Cyclic Quad 180° & ET² = EA·EB",
    },
    body: {
      mr: "अंतर्लिखित कोन हा अंतर्खंडित कंसाच्या निम्मा असतो (अर्धवर्तुळ कोन = 90°), चक्रीय चौकोनाचे संमुख कोन 180° असतात आणि जीवांसाठी AE·EB = CE·ED व स्पर्शिका-छेदिकेसाठी ET² = EA·EB लागू पडते!",
      semi: "अर्धवर्तुळातील कोन 90°, चक्रीय चौकोनाचे संमुख कोन 180°, आणि वर्तुळात जीवा छेदल्यास AE·EB = CE·ED (आणि स्पर्शिका-छेदिकेसाठी ET² = EA·EB)!",
      en: "An inscribed angle is ½ its intercepted arc, cyclic opposite angles sum to 180°, intersecting chords satisfy AE·EB = CE·ED, and tangent-secant satisfies ET² = EA·EB.",
    },
  },
];

export const CIRCLE_MODULES: CircleModuleMeta[] = [
  {
    id: "tangents-touching",
    number: 1,
    title: {
      mr: "१. स्पर्शिका व स्पर्शवर्तुळे (3.1–3.2)",
      semi: "1. Tangents & Touching Circles (3.1–3.2)",
      en: "1. Tangents & Touching Circles (Sets 3.1–3.2)",
    },
    subtitle: {
      mr: "स्पर्शिका-त्रिज्या 90°, DP=DQ, R±r + सरावसंच 3.1–3.2",
      semi: "Tangent 90°, DP=DQ, Touching R±r + Sets 3.1 & 3.2",
      en: "Tangent Theorem, DP=DQ, Touching Circles & Sets 3.1–3.2",
    },
    pagesRef: "Pages 47–58",
    href: "/books/geometry/circle/tangents-touching/",
    isReady: true,
  },
  {
    id: "arcs-inscribed",
    number: 2,
    title: {
      mr: "२. कंस, अंतर्लिखित कोन व चक्रीय चौकोन (3.3–3.4)",
      semi: "2. Arcs, Inscribed Angles & Cyclic (3.3–3.4)",
      en: "2. Arcs, Inscribed Angles & Cyclic Quad (Sets 3.3–3.4)",
    },
    subtitle: {
      mr: "अंतर्लिखित कोन, चक्रीय 180° + सरावसंच 3.3–3.4",
      semi: "Inscribed ½ Arc, Cyclic 180° + Sets 3.3 & 3.4",
      en: "Congruent Arcs, Inscribed Angle, Cyclic Quad & Sets 3.3–3.4",
    },
    pagesRef: "Pages 59–74",
    href: "/books/geometry/circle/arcs-inscribed/",
    isReady: false,
  },
  {
    id: "tangent-secant-chords",
    number: 3,
    title: {
      mr: "३. स्पर्शिका-छेदिका व जीवांचे प्रमेय (3.5)",
      semi: "3. Tangent-Secant & Chords Theorem (3.5)",
      en: "3. Tangent-Secant & Intersecting Chords (Set 3.5)",
    },
    subtitle: {
      mr: "अंतर्छेदन/बाह्यछेदन AE·EB=CE·ED, ET²=EA·EB + 3.5",
      semi: "Alternate Segment, AE·EB=CE·ED, ET²=EA·EB + Set 3.5",
      en: "Tangent-Secant Angle, Chord Division, ET²=EA·EB & Set 3.5",
    },
    pagesRef: "Pages 74–82",
    href: "/books/geometry/circle/tangent-secant-chords/",
    isReady: false,
  },
  {
    id: "problem-set-3",
    number: 4,
    title: {
      mr: "४. संपूर्ण संकीर्ण प्रश्नसंग्रह ३ (Q1–Q25★)",
      semi: "4. Complete Problem Set 3 (Q1–Q25★)",
      en: "4. Complete Problem Set 3 (10 MCQs & Q2–Q25★)",
    },
    subtitle: {
      mr: "१० बोर्ड MCQs + Q2 ते Q25★ सर्व HOTS उदाहरणे",
      semi: "10 Official MCQs + Complete Q2–Q25★ Star HOTS",
      en: "All 10 Official MCQs + All 24 Problems (Q2–Q25★)",
    },
    pagesRef: "Pages 83–90",
    href: "/books/geometry/circle/problem-set-3/",
    isReady: false,
  },
];

export type CircleM1Mode =
  | "tangent-90"
  | "tangent-segments"
  | "external-touch"
  | "internal-touch";

export interface CircleM1Problem {
  id: string;
  code: string;
  category: "ps31" | "ps32" | "examples";
  marks: 1 | 2 | 3 | 4;
  presetMode: CircleM1Mode;
  presetR1: number;
  presetR2: number;
  presetDist: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const CIRCLE_M1_CONCEPTS: (ConceptStep & {
  linkedMode?: CircleM1Mode;
})[] = [
  {
    id: "points-circles-rule",
    linkedMode: "tangent-90",
    title: {
      mr: "१. एका, दोन व तीन बिंदूंतून जाणारी वर्तुळे (पान ४९)",
      semi: "1. Circles Through 1, 2 & 3 Points (Page 49)",
      en: "1. Circles Passing Through 1, 2 & 3 Points (Page 49)",
    },
    body: {
      mr: "१ बिंदूतून असंख्य वर्तुळे, २ भिन्न बिंदूंतून असंख्य वर्तुळे (केंद्रे लंबदुभाजकावर), ३ नैकरेषीय बिंदूंतून १ व एकच वर्तुळ (परिवर्तुळ), आणि ३ एकरेषीय बिंदूंतून एकही (०) वर्तुळ जात नाही!",
      semi: "नियम पाठ ठेवा: १ बिंदू ⇒ असंख्य, २ भिन्न बिंदू ⇒ असंख्य, ३ नैकरेषीय (non-collinear) बिंदू ⇒ एक आणि एकच (Unique 1), तर ३ एकरेषीय (collinear) बिंदू ⇒ शून्य (0) वर्तुळे!",
      en: "Remember (Page 49): 1 point → Infinite circles; 2 distinct points → Infinite circles (centres on perpendicular bisector); 3 non-collinear points → Unique 1 circle; 3 collinear points → 0 circles.",
    },
    formulas: [
      {
        latex: "1\\text{ pt}\\to\\infty,\\; 2\\text{ pts}\\to\\infty,\\; 3\\text{ non-collinear}\\to 1\\text{ unique},\\; 3\\text{ collinear}\\to 0",
      },
    ],
  },
  {
    id: "tangent-radius-90",
    linkedMode: "tangent-90",
    title: {
      mr: "२. वृत्तछेदिका, स्पर्शिका व स्पर्शिका-त्रिज्या प्रमेय (पान ५०–५२)",
      semi: "2. Secant vs Tangent, Tangent Theorem & Converse (90°)",
      en: "2. Secant, Tangent Theorem (90°) & Converse (pp. 50–52)",
    },
    body: {
      mr: "वर्तुळास २ बिंदूंत छेदणारी रेषा = वृत्तछेदिका (Secant); १ बिंदूत स्पर्श करणारी = स्पर्शिका (Tangent). स्पर्शिका त्रिज्येला नेहमी 90° लंब असते (l ⊥ OA). व्यत्यास: त्रिज्येच्या बाह्यटोकाशी लंब रेषा हीच स्पर्शिका असते.",
      semi: "२ बिंदूंत छेदते ती Secant, १ बिंदूत स्पर्श करते ती Tangent! वर्तुळावरील बिंदूतून फक्त एकच (1) स्पर्शिका निघते व ती त्रिज्येला 90° असते (OA ⊥ line l). व्यत्यास (Converse): त्रिज्येला बाह्यटोकाशी लंब असणारी रेषा स्पर्शिका असते.",
      en: "A secant cuts a circle in 2 points; a tangent touches at 1 point (only 1 tangent exists through a point ON the circle). Tangent Theorem: tangent ⊥ radius (90°). Converse: a line ⊥ to a radius at its outer endpoint is a tangent.",
    },
    formulas: [
      {
        latex: "\\text{Line } l \\text{ tangent at } A \\iff \\text{line } l \\perp \\text{radius } OA\\;(\\angle = 90^\\circ)",
      },
      {
        latex: "\\text{Right } \\triangle OAP:\\; OP^2 = r^2 + AP^2",
      },
    ],
  },
  {
    id: "tangent-segments-eq",
    linkedMode: "tangent-segments",
    title: {
      mr: "३. स्पर्शिकाखंडाचे प्रमेय (Tangent Segment Theorem — पान ५३)",
      semi: "3. Tangent Segment Theorem (DP = DQ)",
      en: "3. Tangent Segment Theorem (External Point)",
    },
    body: {
      mr: "अंतर्भागातील बिंदूतून 0, वर्तुळावरील बिंदूतून 1, तर बाह्यभागातील बिंदू D पासून वर्तुळाला २ स्पर्शिकाखंड काढता येतात व ते दोन्ही एकरूप (DP = DQ) असतात!",
      semi: "अंतर्भागातील बिंदूतून 0, वर्तुळावर 1, तर बाहेरील बिंदू D पासून २ स्पर्शिकाखंड निघतात व ते एकरूप असतात (DP = DQ = √(AD² − r²))!",
      en: "Tangents from a point: Interior → 0, On circle → 1, Exterior → 2 congruent tangent segments (DP ≅ DQ, length √(AD² − r²)).",
    },
    formulas: [
      {
        latex: "\\triangle PAD \\cong \\triangle QAD \\;(\\text{Hyp-Side}) \\implies DP = DQ = \\sqrt{AD^2 - r^2}",
      },
      {
        latex: "\\angle P = \\angle Q = 90^\\circ \\implies \\angle PDQ + \\angle PAQ = 180^\\circ",
      },
    ],
    note: {
      mr: "पान ५३ कृती (४ रिकाम्या जागा): (1) बाजू PA ≅ बाजू QA (त्रिज्या), (2) AD ≅ AD (सामाईक बाजू), (3) कर्णभुजा कसोटी (△PAD ≅ △QAD), (4) एकरूप त्रिकोणांच्या संगत बाजू (DP ≅ DQ)!",
      semi: "Board Proof Blanks (p. 53): (1) seg QA (radii), (2) common side (AD), (3) Hypotenuse-Side test (△PAD ≅ △QAD), (4) c.s.c.t. ⇒ seg DP ≅ seg DQ!",
      en: "Textbook Activity p. 53 (all 4 blanks): (1) seg QA (same circle radii), (2) common side, (3) hypotenuse-side test, (4) c.s.c.t. (seg DP ≅ seg DQ).",
    },
  },
  {
    id: "touching-external",
    linkedMode: "external-touch",
    title: {
      mr: "४. बाह्यस्पर्शी वर्तुळे (Externally Touching Circles — पान ५७)",
      semi: "4. Externally Touching Circles (d = R + r)",
      en: "4. Externally Touching Circles (d = R + r)",
    },
    body: {
      mr: "परस्परांना स्पर्श करणाऱ्या वर्तुळांचा स्पर्शबिंदू केंद्रबिंदू जोडणाऱ्या रेषेवर असतो! बाह्यस्पर्शी वर्तुळांमध्ये केंद्रांतील अंतर = R + r असते व बरोबर ३ सामाईक स्पर्शिका काढता येतात.",
      semi: "स्पर्शवर्तुळांचे प्रमेय: C हा A–B रेषेवर असतो! बाह्यस्पर्शी वर्तुळांमध्ये d(A,B) = R + r आणि एकूण ३ Common Tangents असतात.",
      en: "Point of contact lies on the line joining their centres (Theorem of Touching Circles). For externally touching circles, d = R + r and exactly 3 common tangents exist.",
    },
    formulas: [
      {
        latex: "d(A, B) = R + r \\qquad\\text{(A-C-B collinear)}",
      },
    ],
  },
  {
    id: "touching-internal",
    linkedMode: "internal-touch",
    title: {
      mr: "५. अंतर्स्पर्शी वर्तुळे (Internally Touching Circles — पान ५७–५८)",
      semi: "5. Internally Touching Circles (d = |R − r|)",
      en: "5. Internally Touching Circles (d = |R − r|)",
    },
    body: {
      mr: "दोन वर्तुळे आतून स्पर्श करतात तेव्हा केंद्रांतील अंतर = R − r (मोठी − लहान त्रिज्या) व बरोबर १ सामाईक स्पर्शिका असते! बाह्यस्पर्शी सामाईक स्पर्शिका सूत्र (3.2 Q5★): CD = √((R+r)² − (R−r)²) = 2√(Rr).",
      semi: "अंतर्स्पर्शी वर्तुळांमध्ये d(A,B) = R − r (R > r) व १ Common Tangent असते! तसेच 3.2 Q5★ सामाईक स्पर्शिका: CD = √((R+r)² − (R−r)²).",
      en: "For internally touching circles (R > r), distance = R − r and exactly 1 common tangent exists. Bonus for 3.2 Q5★: direct common tangent CD = √((R+r)² − (R−r)²).",
    },
    formulas: [
      {
        latex: "d(A, B) = |R - r| = R - r \\quad(R > r)",
      },
      {
        latex: "\\text{Direct Common Tangent (3.2 Q5}\\star\\text{): } CD = \\sqrt{(R+r)^2 - (R-r)^2} = 2\\sqrt{Rr}",
      },
    ],
  },
];

export const CIRCLE_M1_PROBLEMS: CircleM1Problem[] = [
  // ================= PRACTICE SET 3.1 (Q1–Q4 ALL) =================
  {
    id: "ps31-q1",
    code: "3.1 • Q1",
    category: "ps31",
    marks: 3,
    presetMode: "tangent-90",
    presetR1: 6,
    presetR2: 4,
    presetDist: 6,
    prompt: {
      mr: "सरावसंच 3.1 (1) (Fig. 3.19): केंद्र C असलेल्या वर्तुळाची त्रिज्या 6 सेमी व रेषा AB बिंदू A मध्ये स्पर्शिका आहे. (1) ∠CAB? (2) C चे रेषा AB पासून अंतर? (3) d(A,B)=6 सेमी तर d(B,C)? (4) ∠ABC?",
      semi: "Set 3.1 Q1 (Fig. 3.19): Radius CA = 6 cm, tangent AB at A. Find (1) ∠CAB (2) dist(C, AB) (3) If d(A,B)=6 cm, find d(B,C) (4) ∠ABC.",
      en: "Set 3.1 Q1: Centre C, radius 6 cm, line AB is tangent at A. Find (1) ∠CAB (2) dist(C, line AB) (3) d(B,C) if d(A,B)=6 cm (4) ∠ABC.",
    },
    statementLatex: "CA = 6\\text{ cm},\\; AB = 6\\text{ cm},\\; \\text{line } AB \\text{ tangent at } A",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1) व (2)]: स्पर्शिका-त्रिज्या प्रमेयाने ∠CAB = 90°! आणि CA ⊥ AB असल्याने बिंदू C चे रेषा AB पासूनचे अंतर = त्रिज्या CA = 6 सेमी.",
          semi: "Step 1 (1 & 2): ∠CAB = 90° (Tangent theorem). Distance of C from line AB = CA = 6 cm (⊥ distance).",
          en: "(1) ∠CAB = 90° (Tangent theorem). (2) Perpendicular distance of C from line AB = CA = radius = 6 cm.",
        },
        latex: "\\angle CAB = 90^\\circ,\\qquad d(C, \\text{line } AB) = CA = 6\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २ [(3)]: काटकोन △CAB मध्ये पायथागोरसने d(B,C) = √(6² + 6²) = √72 = 6√2 सेमी!",
          semi: "Step 2 (3): In right △CAB: BC = √(6² + 6²) = √72 = 6√2 cm!",
          en: "(3) By Pythagoras in right △CAB: d(B,C) = √(6² + 6²) = √72 = 6√2 cm.",
        },
        latex: "BC = \\sqrt{6^2 + 6^2} = \\sqrt{72} = 6\\sqrt{2}\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी ३ [(4)]: △CAB मध्ये CA = AB = 6 सेमी व ∠CAB = 90° ⇒ समद्विभुज काटकोन त्रिकोण ⇒ ∠ABC = 45°!",
          semi: "Step 3 (4): Since CA = AB = 6 cm & ∠A = 90°, isosceles right △ ⇒ ∠ABC = 45°!",
          en: "(4) In right △CAB, CA = AB = 6 cm ⇒ ∠ABC = ∠BCA = 45°.",
        },
        latex: "CA = AB \\implies \\angle ABC = 45^\\circ",
      },
    ],
    answerLatex: "\\angle CAB = 90^\\circ,\\; 6\\text{ cm},\\; d(B,C) = 6\\sqrt{2}\\text{ cm},\\; \\angle ABC = 45^\\circ",
  },
  {
    id: "ps31-q2",
    code: "3.1 • Q2",
    category: "ps31",
    marks: 3,
    presetMode: "tangent-segments",
    presetR1: 5,
    presetR2: 4,
    presetDist: 10,
    prompt: {
      mr: "सरावसंच 3.1 (2) (Fig. 3.20): केंद्र O असलेल्या वर्तुळास R पासून RM व RN स्पर्शिकाखंड आहेत. जर OR = 10 सेमी व त्रिज्या = 5 सेमी तर (1) प्रत्येक स्पर्शिकाखंडाची लांबी? (2) ∠MRO? (3) ∠MRN?",
      semi: "Set 3.1 Q2 (Fig. 3.20): Tangents RM, RN from R to circle (O). OR = 10 cm, radius = 5 cm. Find (1) RM & RN (2) ∠MRO (3) ∠MRN.",
      en: "Set 3.1 Q2: Tangent segments RM, RN from R to circle (centre O). OR = 10 cm, radius = 5 cm. Find (1) RM & RN (2) ∠MRO (3) ∠MRN.",
    },
    statementLatex: "OR = 10\\text{ cm},\\; OM = ON = 5\\text{ cm},\\; \\angle OMR = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1)]: काटकोन △OMR मध्ये ∠OMR = 90° (स्पर्शिका प्रमेय). RM² = OR² − OM² = 10² − 5² = 75 ⇒ RM = 5√3 सेमी; आणि स्पर्शिकाखंडांच्या प्रमेयाने RN = RM = 5√3 सेमी!",
          semi: "Step 1 (1): Right △OMR ⇒ RM = √(10² − 5²) = 5√3 cm; and by Tangent Segment Theorem, RN = RM = 5√3 cm!",
          en: "(1) Tangent theorem ⇒ ∠OMR = 90°, so RM = 5√3 cm. By Tangent Segment Theorem, RN = RM = 5√3 cm.",
        },
        latex: "RM = RN = \\sqrt{10^2 - 5^2} = \\sqrt{75} = 5\\sqrt{3}\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २ [(2) व (3)]: △OMR मध्ये OM = 5 = ½ × 10 = ½ OR ⇒ 30°-60°-90° व्यत्यासाने ∠MRO = 30°! तसेच ∠NRO = 30° ⇒ ∠MRN = 30° + 30° = 60°!",
          semi: "Step 2 (2 & 3): OM = ½ OR ⇒ ∠MRO = 30° (converse of 30-60-90). Similarly ∠NRO = 30° ⇒ ∠MRN = 60°!",
          en: "(2) Since OM = ½ OR (5 = ½×10), converse of 30°-60°-90° gives ∠MRO = 30°. (3) Similarly ∠NRO = 30° ⇒ ∠MRN = 60°.",
        },
        latex: "\\angle MRO = 30^\\circ \\implies \\angle MRN = 30^\\circ + 30^\\circ = 60^\\circ",
      },
    ],
    answerLatex: "RM=RN=5\\sqrt{3}\\text{ cm},\\; \\angle MRO=30^\\circ,\\; \\angle MRN=60^\\circ",
  },
  {
    id: "ps31-q3",
    code: "3.1 • Q3",
    category: "ps31",
    marks: 3,
    presetMode: "tangent-segments",
    presetR1: 5,
    presetR2: 4,
    presetDist: 10,
    prompt: {
      mr: "सरावसंच 3.1 (3) (Fig. 3.21): रेख RM आणि RN केंद्र O असलेल्या वर्तुळाचे स्पर्शिकाखंड आहेत, तर सिद्ध करा रेख OR हा ∠MRN आणि ∠MON या दोन्ही कोनांचा दुभाजक आहे.",
      semi: "Set 3.1 Q3 (Fig. 3.21): Seg RM & seg RN are tangent segments (centre O). Prove OR bisects ∠MRN and ∠MON.",
      en: "Set 3.1 Q3: Seg RM and seg RN are tangent segments of circle with centre O. Prove OR bisects ∠MRN and ∠MON.",
    },
    statementLatex: "\\triangle OMR \\text{ and } \\triangle ONR:\\; \\angle OMR = \\angle ONR = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: △OMR आणि △ONR मध्ये ∠OMR = ∠ONR = 90° (स्पर्शिका प्रमेय), कर्ण OR ≅ कर्ण OR (सामाईक बाजू), बाजू OM ≅ बाजू ON (एकाच वर्तुळाच्या त्रिज्या).",
          semi: "Step 1: In right △OMR & △ONR: hyp OR ≅ hyp OR (common), side OM ≅ side ON (radii).",
          en: "In right triangles △OMR & △ONR: hypotenuse OR ≅ OR (common), side OM ≅ ON (radii of same circle).",
        },
        latex: "\\triangle OMR \\cong \\triangle ONR \\qquad(\\text{Hypotenuse-Side test})",
      },
      {
        hint: {
          mr: "पायरी २: एकरूप त्रिकोणांचे संगत कोन: ∠MRO ≅ ∠NRO आणि ∠MOR ≅ ∠NOR ⇒ रेख OR हा ∠MRN आणि ∠MON दोघांचा दुभाजक आहे!",
          semi: "Step 2: c.a.c.t.: ∠MRO ≅ ∠NRO & ∠MOR ≅ ∠NOR ⇒ seg OR bisects both ∠MRN & ∠MON!",
          en: "By c.a.c.t., ∠MRO ≅ ∠NRO and ∠MOR ≅ ∠NOR. Thus seg OR bisects both ∠MRN and ∠MON.",
        },
        latex: "\\angle MRO \\cong \\angle NRO,\\;\\; \\angle MOR \\cong \\angle NOR \\;(\\text{c.a.c.t.})",
      },
    ],
    answerLatex: "\\text{Proved: seg } OR \\text{ bisects } \\angle MRN \\text{ and } \\angle MON",
  },
  {
    id: "ps31-q4",
    code: "3.1 • Q4",
    category: "ps31",
    marks: 2,
    presetMode: "tangent-90",
    presetR1: 4.5,
    presetR2: 3,
    presetDist: 4.5,
    prompt: {
      mr: "सरावसंच 3.1 (4): त्रिज्या 4.5 सेमी असलेल्या वर्तुळाच्या दोन स्पर्शिका परस्परांना समांतर आहेत, तर त्या स्पर्शिकांतील अंतर किती हे सकारण लिहा.",
      semi: "Set 3.1 Q4: Radius = 4.5 cm, two tangents are parallel. Find distance between them with reason.",
      en: "Set 3.1 Q4: What is the distance between two parallel tangents of a circle having radius 4.5 cm? Justify.",
    },
    statementLatex: "r = 4.5\\text{ cm},\\; \\text{line } a \\parallel \\text{line } b",
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्तुळाच्या दोन समांतर स्पर्शिकांच्या स्पर्शबिंदूंना जोडणारा रेषाखंड वर्तुळाचा व्यास असतो (Solved Ex. 2 प्रमाणे P-O-Q एकरेषीय).",
          semi: "Step 1: Segment joining points of contact of two parallel tangents is always the diameter!",
          en: "As proved in Solved Ex. 2, the segment joining points of contact of parallel tangents is a diameter.",
        },
        latex: "\\text{Distance between parallel tangents} = \\text{Diameter} = 2r",
      },
      {
        hint: {
          mr: "पायरी २: अंतर = 2 × 4.5 = 9 सेमी!",
          semi: "Step 2: Distance = 2 × 4.5 = 9 cm!",
          en: "Distance = 2 × 4.5 = 9 cm.",
        },
        latex: "\\text{Distance} = 2 \\times 4.5 = 9\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Distance} = 9\\text{ cm}",
  },

  // ================= PRACTICE SET 3.2 (Q1–Q5★ ALL) =================
  {
    id: "ps32-q1",
    code: "3.2 • Q1",
    category: "ps32",
    marks: 1,
    presetMode: "internal-touch",
    presetR1: 4.8,
    presetR2: 3.5,
    presetDist: 1.3,
    prompt: {
      mr: "सरावसंच 3.2 (1): दोन अंतर्स्पर्शी वर्तुळांच्या त्रिज्या अनुक्रमे 3.5 सेमी व 4.8 सेमी आहेत, तर त्यांच्या केंद्रांतील अंतर किती आहे?",
      semi: "Set 3.2 Q1: Two circles (radii 3.5 cm, 4.8 cm) touch internally. Find distance between centres.",
      en: "Set 3.2 Q1: Two circles having radii 3.5 cm and 4.8 cm touch internally. Find distance between centres.",
    },
    statementLatex: "R = 4.8\\text{ cm},\\; r = 3.5\\text{ cm}\\;(\\text{Internal touch})",
    steps: [
      {
        hint: {
          mr: "पायरी १: स्पर्शवर्तुळांच्या प्रमेयाने दोन अंतर्स्पर्शी वर्तुळांच्या केंद्रांतील अंतर त्यांच्या त्रिज्यांतील फरकाएवढे (R − r) असते.",
          semi: "Step 1: Distance between centres of internally touching circles = difference of radii (R − r).",
          en: "By theorem of touching circles, distance between centres of internally touching circles equals |R − r|.",
        },
        latex: "d = R - r",
      },
      {
        hint: {
          mr: "पायरी २: d = 4.8 − 3.5 = 1.3 सेमी!",
          semi: "Step 2: d = 4.8 − 3.5 = 1.3 cm!",
          en: "Substitute R = 4.8 cm and r = 3.5 cm: d = 4.8 − 3.5 = 1.3 cm.",
        },
        latex: "d = 4.8 - 3.5 = 1.3\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Distance} = 1.3\\text{ cm}",
  },
  {
    id: "ps32-q2",
    code: "3.2 • Q2",
    category: "ps32",
    marks: 1,
    presetMode: "external-touch",
    presetR1: 5.5,
    presetR2: 4.2,
    presetDist: 9.7,
    prompt: {
      mr: "सरावसंच 3.2 (2): बाह्यस्पर्शी असलेल्या दोन वर्तुळांच्या त्रिज्या अनुक्रमे 5.5 सेमी व 4.2 सेमी असतील तर त्यांच्या केंद्रांतील अंतर किती?",
      semi: "Set 3.2 Q2: Radii 5.5 cm & 4.2 cm touch externally. Find distance between centres.",
      en: "Set 3.2 Q2: Two circles of radii 5.5 cm and 4.2 cm touch externally. Find distance between their centres.",
    },
    statementLatex: "R = 5.5\\text{ cm},\\; r = 4.2\\text{ cm}\\;(\\text{External touch})",
    steps: [
      {
        hint: {
          mr: "पायरी १: बाह्यस्पर्शी वर्तुळांच्या केंद्रांतील अंतर त्यांच्या त्रिज्यांच्या बेरजेएवढे (R + r) असते.",
          semi: "Step 1: Distance between centres of externally touching circles = sum of radii (R + r).",
          en: "Distance between centres of externally touching circles equals sum of their radii (R + r).",
        },
        latex: "d = R + r",
      },
      {
        hint: {
          mr: "पायरी २: d = 5.5 + 4.2 = 9.7 सेमी!",
          semi: "Step 2: d = 5.5 + 4.2 = 9.7 cm!",
          en: "Substitute R = 5.5 cm, r = 4.2 cm: d = 5.5 + 4.2 = 9.7 cm.",
        },
        latex: "d = 5.5 + 4.2 = 9.7\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Distance} = 9.7\\text{ cm}",
  },
  {
    id: "ps32-q3",
    code: "3.2 • Q3",
    category: "ps32",
    marks: 2,
    presetMode: "external-touch",
    presetR1: 4,
    presetR2: 2.8,
    presetDist: 6.8,
    prompt: {
      mr: "सरावसंच 3.2 (3): त्रिज्या अनुक्रमे 4 सेमी आणि 2.8 सेमी असणारी (i) बाह्यस्पर्शी (ii) अंतर्स्पर्शी वर्तुळे काढा.",
      semi: "Set 3.2 Q3: Draw circles of radii 4 cm & 2.8 cm touching (i) externally (ii) internally.",
      en: "Set 3.2 Q3: If radii are 4 cm and 2.8 cm, draw figures touching (i) externally (ii) internally.",
    },
    statementLatex: "R = 4\\text{ cm},\\; r = 2.8\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(i) बाह्यस्पर्शी]: रेषाखंड AB = 4 + 2.8 = 6.8 सेमी काढा. A कडून 4 सेमी व B कडून 2.8 सेमी त्रिज्येची वर्तुळे काढा — ती रेख AB वर स्पर्श करतील.",
          semi: "Step 1 (i External): Take A–C–B with AB = 4 + 2.8 = 6.8 cm; draw circles (A, 4 cm) & (B, 2.8 cm) meeting at C.",
          en: "(i) External touch: Draw line segment AB = 4 + 2.8 = 6.8 cm; circles with centres A (4 cm) and B (2.8 cm) touch on AB.",
        },
        latex: "\\text{(i) External: } d(A,B) = 4 + 2.8 = 6.8\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २ [(ii) अंतर्स्पर्शी]: रेषाखंड AB = 4 − 2.8 = 1.2 सेमी काढा (किरण AB वर B पासून 2.8 सेमी पुढे C घ्या). दोन्ही वर्तुळे C मध्ये आतून स्पर्श करतील.",
          semi: "Step 2 (ii Internal): Take A–B–C with AB = 4 − 2.8 = 1.2 cm; draw circles (A, 4 cm) & (B, 2.8 cm) touching at C.",
          en: "(ii) Internal touch: Mark collinear A–B–C with AB = 4 − 2.8 = 1.2 cm; circles (A, 4 cm) & (B, 2.8 cm) touch internally.",
        },
        latex: "\\text{(ii) Internal: } d(A,B) = 4 - 2.8 = 1.2\\text{ cm}",
      },
    ],
    answerLatex: "\\text{External } d = 6.8\\text{ cm},\\;\\; \\text{Internal } d = 1.2\\text{ cm}",
  },
  {
    id: "ps32-q4",
    code: "3.2 • Q4",
    category: "ps32",
    marks: 3,
    presetMode: "external-touch",
    presetR1: 4.5,
    presetR2: 3.2,
    presetDist: 7.7,
    prompt: {
      mr: "सरावसंच 3.2 (4) (Fig. 3.27): केंद्र P व Q असलेली वर्तुळे R मध्ये स्पर्श करतात. R मधून जाणारी रेषा त्यांना A व B मध्ये छेदते तर (1) रेख AP ∥ रेख BQ (2) △APR ~ △RQB सिद्ध करा (3) ∠PAR = 35° तर ∠RQB = ?",
      semi: "Set 3.2 Q4 (Fig. 3.27): Touching circles at R; secant A-R-B. Prove (1) AP ∥ BQ (2) △APR ~ △RQB (3) If ∠PAR = 35°, find ∠RQB.",
      en: "Set 3.2 Q4: Circles with centres P, Q touch at R. Line through R meets circles at A, B. Prove (1) seg AP ∥ BQ (2) △APR ~ △RQB (3) Find ∠RQB if ∠PAR=35°.",
    },
    statementLatex: "P\\text{-}R\\text{-}Q \\text{ collinear},\\; PA = PR,\\; QB = QR",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1) व (2)]: समद्विभुज △APR (PA=PR) व △BQR (QB=QR) मध्ये ∠PAR = ∠PRA = ∠QRB (विरुद्ध कोन) = ∠QBR! व्युत्क्रम कोन कसोटीने AP ∥ BQ आणि कोको कसोटीने △APR ~ △RQB!",
          semi: "Step 1 (1 & 2): PA=PR & QB=QR ⇒ ∠PAR = ∠PRA = ∠QRB = ∠QBR ⇒ Alternate angles give AP ∥ BQ, and AA test gives △APR ~ △RQB!",
          en: "(1) PA=PR & QB=QR ⇒ ∠PAR = ∠PRA = ∠QRB = ∠QBR (vert. opp.) ⇒ Alternate angles ⇒ AP ∥ BQ. (2) By AA test, △APR ~ △RQB.",
        },
        latex: "\\angle PAR = \\angle QBR \\implies AP \\parallel BQ,\\quad \\triangle APR \\sim \\triangle RQB",
      },
      {
        hint: {
          mr: "पायरी २ [(3)]: ∠PAR = 35° असल्याने ∠QRB = ∠QBR = 35° ⇒ △RQB मध्ये ∠RQB = 180° − (35° + 35°) = 110°!",
          semi: "Step 2 (3): ∠QRB = ∠QBR = 35° ⇒ In △RQB, ∠RQB = 180° − 70° = 110°!",
          en: "(3) ∠QRB = ∠QBR = 35° ⇒ In △RQB, ∠RQB = 180° − (35° + 35°) = 110°.",
        },
        latex: "\\angle RQB = 180^\\circ - (35^\\circ + 35^\\circ) = 110^\\circ",
      },
    ],
    answerLatex: "(1)\\;AP \\parallel BQ,\\;\\; (2)\\;\\triangle APR \\sim \\triangle RQB,\\;\\; (3)\\;\\angle RQB = 110^\\circ",
  },
  {
    id: "ps32-q5",
    code: "3.2 • Q5★",
    category: "ps32",
    marks: 4,
    presetMode: "external-touch",
    presetR1: 4,
    presetR2: 6,
    presetDist: 10,
    prompt: {
      mr: "सरावसंच 3.2 (5★) (Fig. 3.28): केंद्र A व B असलेली वर्तुळे E मध्ये स्पर्श करतात. सामाईक स्पर्शिका l त्यांना C व D मध्ये स्पर्श करते. त्रिज्या 4 सेमी व 6 सेमी असल्यास रेख CD ची लांबी काढा.",
      semi: "Set 3.2 Q5★ (Fig. 3.28): Externally touching circles (radii 4 cm & 6 cm), common tangent l at C, D → Find length of seg CD.",
      en: "Set 3.2 Q5★ (HOTS): Circles with centres A, B (radii 4 cm, 6 cm) touch at E. Common tangent touches at C, D. Find seg CD.",
    },
    statementLatex: "AC = 4,\\; BD = 6,\\; AB = 4 + 6 = 10\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: A पासून रेख BD वर AM ⊥ BD काढा. ∠C = ∠D = 90° (स्पर्शिका प्रमेय) व ∠AMD = 90° ⇒ □AMDC आयत होतो ⇒ MD = AC = 4 सेमी व BM = 6 − 4 = 2 सेमी!",
          semi: "Step 1: Draw seg AM ⊥ seg BD. Since ∠C = ∠D = ∠AMD = 90°, □AMDC is a rectangle ⇒ MD = 4, BM = 6 − 4 = 2 cm & CD = AM!",
          en: "Draw seg AM ⊥ seg BD. ∠ACD = ∠BDC = ∠AMD = 90° ⇒ □AMDC is a rectangle ⇒ BM = 6 − 4 = 2 cm & CD = AM.",
        },
        latex: "AB = 4+6=10,\\qquad BM = 6-4=2\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: काटकोन △AMB मध्ये AM² = AB² − BM² = 10² − 2² = 96 ⇒ CD = AM = √96 = 4√6 सेमी!",
          semi: "Step 2: In right △AMB: AM = √(10² − 2²) = √96 = 4√6 cm ⇒ CD = 4√6 cm!",
          en: "In right △AMB: CD = AM = √(10² − 2²) = √96 = √(16×6) = 4√6 cm.",
        },
        latex: "CD = AM = \\sqrt{10^2 - 2^2} = \\sqrt{96} = 4\\sqrt{6}\\text{ cm}",
      },
    ],
    answerLatex: "\\text{seg } CD = 4\\sqrt{6}\\text{ cm}",
  },

  // ================= SOLVED EXAMPLES & RECALL (Pages 47–54) =================
  {
    id: "m1-recall-1",
    code: "p.47 Act I",
    category: "examples",
    marks: 2,
    presetMode: "tangent-90",
    presetR1: 6,
    presetR2: 4,
    presetDist: 8,
    prompt: {
      mr: "पान 47 कृती I (Fig. 3.1): केंद्र C वर्तुळ, जीवा DE = 16 सेमी, व्यास = 20 सेमी व CF ⊥ DE तर CF काढा.",
      semi: "p.47 Activity I (Fig. 3.1): Chord DE = 16 cm, diameter = 20 cm, CF ⊥ DE → Find CF.",
      en: "p.47 Activity I (Fig. 3.1): Centre C, diameter = 20 cm, chord DE = 16 cm, seg CF ⊥ DE. Find CF.",
    },
    statementLatex: "\\text{Radius } CD = \\frac{20}{2} = 10\\text{ cm},\\;\\; \\text{DF} = \\frac{16}{2} = 8\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्तुळकेंद्रातून जीवेवर काढलेला लंब जीवेस दुभागतो ⇒ DF = ½(16) = 8 सेमी व त्रिज्या CD = 10 सेमी.",
          semi: "Step 1: Perpendicular from centre to chord bisects chord ⇒ DF = 8 cm, radius CD = 10 cm.",
          en: "Perpendicular drawn from centre to a chord bisects the chord ⇒ DF = 8 cm and radius CD = 10 cm.",
        },
        latex: "CF^2 + DF^2 = CD^2 \\quad(\\text{Pythagoras Theorem})",
      },
      {
        hint: {
          mr: "पायरी २: CF = √(10² − 8²) = √36 = 6 सेमी!",
          semi: "Step 2: CF = √(100 − 64) = √36 = 6 cm!",
          en: "CF = √(10² − 8²) = √(100 − 64) = √36 = 6 cm.",
        },
        latex: "CF = \\sqrt{10^2 - 8^2} = 6\\text{ cm}",
      },
    ],
    answerLatex: "CF = 6\\text{ cm}",
  },
  {
    id: "m1-recall-2",
    code: "p.48 Act II",
    category: "examples",
    marks: 2,
    presetMode: "tangent-90",
    presetR1: 10,
    presetR2: 4,
    presetDist: 12,
    prompt: {
      mr: "पान 48 कृती II (Fig. 3.2): केंद्र O, जीवा QR = 24, मध्यबिंदू P आणि OP = 10 तर वर्तुळाची त्रिज्या काढा.",
      semi: "p.48 Activity II (Fig. 3.2): Chord QR = 24, P midpoint of QR, OP = 10 → Radius?",
      en: "p.48 Activity II (Fig. 3.2): Chord QR = 24, P is midpoint of QR, OP = 10. Find radius of the circle.",
    },
    statementLatex: "OP \\perp QR,\\; PQ = \\frac{24}{2} = 12,\\; OP = 10",
    steps: [
      {
        hint: {
          mr: "पायरी १: केंद्र व जीवेचा मध्यबिंदू यांना जोडणारा रेषाखंड जीवेला लंब असतो (OP ⊥ QR). म्हणून ∠OPQ = 90° व PQ = 24/2 = 12.",
          semi: "Step 1: Segment joining centre and midpoint of chord is ⊥ to chord ⇒ ∠OPQ = 90° & PQ = 12.",
          en: "Segment joining centre and midpoint of a chord is perpendicular to chord (OP ⊥ QR) with PQ = 12.",
        },
        latex: "OQ^2 = OP^2 + PQ^2 = 10^2 + 12^2",
      },
      {
        hint: {
          mr: "पायरी २: त्रिज्या OQ = √(100 + 144) = √244 = 2√61!",
          semi: "Step 2: OQ = √244 = 2√61!",
          en: "OQ = √(100 + 144) = √244 = √(4 × 61) = 2√61.",
        },
        latex: "OQ = \\sqrt{244} = 2\\sqrt{61}",
      },
    ],
    answerLatex: "\\text{Radius} = 2\\sqrt{61}",
  },
  {
    id: "m1-recall-3",
    code: "p.48 Act III",
    category: "examples",
    marks: 3,
    presetMode: "tangent-90",
    presetR1: 6,
    presetR2: 4,
    presetDist: 6,
    prompt: {
      mr: "पान 48 कृती III (Fig. 3.3): वर्तुळकेंद्र M, रेख AB व्यास, MS ⊥ जीवा AD, MT ⊥ जीवा AC व ∠DAB ≅ ∠CAB तर सिद्ध करा जीवा AD ≅ जीवा AC.",
      semi: "p.48 Activity III (Fig. 3.3): Diameter AB, MS ⊥ chord AD, MT ⊥ chord AC, ∠DAB ≅ ∠CAB → Prove chord AD ≅ chord AC.",
      en: "p.48 Activity III (Fig. 3.3): Centre M, diameter AB, MS ⊥ AD, MT ⊥ AC, ∠DAB ≅ ∠CAB. Prove chord AD ≅ chord AC.",
    },
    statementLatex: "MS \\perp AD,\\; MT \\perp AC,\\; \\angle SAM \\cong \\angle TAM",
    steps: [
      {
        hint: {
          mr: "पायरी १: △AMS आणि △AMT मध्ये ∠ASM = ∠ATM = 90°, ∠MAS ≅ ∠MAT (पक्ष), कर्ण AM ≅ कर्ण AM (सामाईक) ⇒ कोकोबा कसोटीने (AAS test) △AMS ≅ △AMT!",
          semi: "Step 1: In △AMS & △AMT: ∠ASM=∠ATM=90°, ∠SAM≅∠TAM (given), AM≅AM (common) ⇒ AAS test ⇒ △AMS ≅ △AMT!",
          en: "In △AMS & △AMT: ∠ASM = ∠ATM = 90°, ∠MAS ≅ ∠MAT, side AM ≅ side AM ⇒ △AMS ≅ △AMT (AAS test).",
        },
        latex: "\\triangle AMS \\cong \\triangle AMT \\;(\\text{AAS Test}) \\implies MS = MT",
      },
      {
        hint: {
          mr: "पायरी २: केंद्रापासून समदूर असणाऱ्या वर्तुळाच्या जीवा समान लांबीच्या असतात ⇒ जीवा AD ≅ जीवा AC सिद्ध!",
          semi: "Step 2: Chords equidistant from centre are equal in length ⇒ chord AD ≅ chord AC!",
          en: "Chords equidistant from the centre are congruent ⇒ chord AD ≅ chord AC.",
        },
        latex: "MS = MT \\implies \\text{chord } AD \\cong \\text{chord } AC",
      },
    ],
    answerLatex: "\\text{Proved: chord } AD \\cong \\text{chord } AC",
  },
  {
    id: "ex-31-1",
    code: "Solved Ex.1",
    category: "examples",
    marks: 2,
    presetMode: "tangent-segments",
    presetR1: 5,
    presetR2: 4,
    presetDist: 11,
    prompt: {
      mr: "सोडवलेले उदा. (1) (पान 53, Fig. 3.17): केंद्र D असलेले वर्तुळ ∠ACB च्या बाजूंना A व B मध्ये स्पर्श करते. जर ∠ACB = 52° तर ∠ADB काढा.",
      semi: "Solved Ex. 1 (p. 53, Fig. 3.17): Circle (centre D) touches sides of ∠ACB at A & B. If ∠ACB = 52°, find ∠ADB.",
      en: "Solved Ex. 1 (p. 53, Fig. 3.17): Circle with centre D touches sides of ∠ACB at A and B. If ∠ACB = 52°, find ∠ADB.",
    },
    statementLatex: "\\angle CAD = \\angle CBD = 90^\\circ,\\; \\angle ACB = 52^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: स्पर्शिका-त्रिज्या प्रमेयाने ∠CAD = ∠CBD = 90° आणि चौकोन CADB च्या कोनांची बेरीज = 360°.",
          semi: "Step 1: Tangent theorem ⇒ ∠CAD = ∠CBD = 90°; angle sum of quad CADB = 360°.",
          en: "Tangent theorem gives ∠CAD = ∠CBD = 90°; sum of angles of quadrilateral CADB = 360°.",
        },
        latex: "52^\\circ + 90^\\circ + 90^\\circ + \\angle ADB = 360^\\circ",
      },
      {
        hint: {
          mr: "पायरी २: ∠ADB = 360° − 232° = 128°!",
          semi: "Step 2: ∠ADB = 360° − 232° = 128°!",
          en: "∠ADB + 232° = 360° ⇒ ∠ADB = 128°.",
        },
        latex: "\\angle ADB = 360^\\circ - 232^\\circ = 128^\\circ",
      },
    ],
    answerLatex: "\\angle ADB = 128^\\circ",
  },
  {
    id: "ex-31-2",
    code: "Solved Ex.2",
    category: "examples",
    marks: 3,
    presetMode: "tangent-90",
    presetR1: 6,
    presetR2: 3,
    presetDist: 6,
    prompt: {
      mr: "सोडवलेले उदा. (2) (पान 54, Fig. 3.18): रेषा a व b ह्या केंद्र O वर्तुळाच्या समांतर स्पर्शिका वर्तुळास P व Q मध्ये स्पर्श करतात, तर रेख PQ व्यास आहे हे सिद्ध करा.",
      semi: "Solved Ex. 2 (p. 54): Parallel tangents a, b touch at P, Q. Prove seg PQ is a diameter.",
      en: "Solved Ex. 2 (p. 54): Line a ∥ line b are tangents at P and Q. Prove seg PQ is a diameter.",
    },
    statementLatex: "\\text{Construct } c \\parallel a \\text{ through } O \\implies b \\parallel c",
    steps: [
      {
        hint: {
          mr: "पायरी १: O मधून c ∥ a काढा. ∠OPT = 90° (स्पर्शिका प्रमेय) ⇒ ∠SOP = 90° (अंतर्कोन गुणधर्म). तसेच c ∥ b वरून ∠SOQ = 90°!",
          semi: "Step 1: Draw c ∥ a through O. Interior angles give ∠SOP = 90° and ∠SOQ = 90°.",
          en: "Draw line c ∥ line a through O. By tangent theorem & interior angle property, ∠SOP = 90° and ∠SOQ = 90°.",
        },
        latex: "\\angle SOP + \\angle SOQ = 90^\\circ + 90^\\circ = 180^\\circ",
      },
      {
        hint: {
          mr: "पायरी २: म्हणून किरण OP व OQ विरुद्ध किरण ⇒ P, O, Q एकरेषीय ⇒ रेख PQ हा वर्तुळाचा व्यास आहे!",
          semi: "Step 2: Rays OP & OQ are opposite rays ⇒ P–O–Q collinear ⇒ seg PQ is diameter!",
          en: "Hence ray OP and ray OQ are opposite rays ⇒ P, O, Q are collinear ⇒ seg PQ is a diameter.",
        },
        latex: "P\\text{-}O\\text{-}Q \\text{ collinear} \\implies \\text{seg } PQ \\text{ is diameter}",
      },
    ],
    answerLatex: "\\text{Proved: seg } PQ \\text{ is a diameter}",
  },
];

// 6 OFFICIAL BOARD MCQs FOR MODULE 1 (Pages 83–84 & 3.1–3.2)
export const CIRCLE_M1_QUIZ: TrigQuizQuestion[] = [
  {
    id: "cir1-q1",
    question: {
      mr: "त्रिज्या 5.5 सेमी आणि 3.3 सेमी असलेली दोन वर्तुळे परस्परांना स्पर्श करतात. त्यांच्या केंद्रांतील अंतर किती सेमी? (संकीर्ण 3 Q1(1))",
      semi: "PS 3 Q1(1): Two circles of radii 5.5 cm & 3.3 cm touch each other. Distance between centres =",
      en: "PS 3 Q1(1): Two circles of radii 5.5 cm and 3.3 cm touch each other. Distance between their centres:",
    },
    options: [
      { label: "4.4 cm", correct: false },
      { label: "8.8 cm", correct: false },
      { label: "2.2 cm", correct: false },
      { label: "8.8 or 2.2 cm", correct: true },
    ],
    explanation: {
      mr: "स्पर्श प्रकार न दिल्यास दोन्ही शक्यता: बाह्यस्पर्शी = 5.5 + 3.3 = 8.8 सेमी किंवा अंतर्स्पर्शी = 5.5 − 3.3 = 2.2 सेमी!",
      semi: "Touch can be external (5.5+3.3 = 8.8) OR internal (5.5−3.3 = 2.2)!",
      en: "Since touch type isn't specified: external = 5.5+3.3 = 8.8 cm OR internal = 5.5−3.3 = 2.2 cm.",
    },
    explanationLatex: "5.5+3.3 = 8.8\\text{ cm}\\quad\\text{or}\\quad 5.5-3.3 = 2.2\\text{ cm}",
  },
  {
    id: "cir1-q2",
    question: {
      mr: "केंद्रापासून 12.5 सेमी अंतरावरील बिंदूतून काढलेल्या स्पर्शिकाखंडाची लांबी 12 सेमी आहे, तर वर्तुळाचा व्यास किती? (संकीर्ण 3 Q1(4))",
      semi: "PS 3 Q1(4): Point at distance 12.5 cm, tangent segment = 12 cm → Diameter?",
      en: "PS 3 Q1(4): Tangent from point 12.5 cm away from centre has length 12 cm. Diameter =",
    },
    options: [
      { label: "25 cm", correct: false },
      { label: "24 cm", correct: false },
      { label: "7 cm", correct: true },
      { label: "14 cm", correct: false },
    ],
    explanation: {
      mr: "त्रिज्या r = √(12.5² − 12²) = √(156.25 − 144) = √12.25 = 3.5 सेमी ⇒ व्यास = 2 × 3.5 = 7 सेमी!",
      semi: "Radius r = √(12.5² − 12²) = 3.5 cm ⇒ Diameter = 2 × 3.5 = 7 cm! (सावध: त्रिज्या ३.५, व्यास ७!)",
      en: "r = √(12.5² − 12²) = √12.25 = 3.5 cm ⇒ Diameter = 2r = 7 cm!",
    },
    explanationLatex: "r = \\sqrt{12.5^2 - 12^2} = 3.5 \\implies d = 2r = 7\\text{ cm}",
  },
  {
    id: "cir1-q3",
    question: {
      mr: "एकमेकांना बाहेरून स्पर्श करणाऱ्या दोन वर्तुळांना जास्तीत जास्त किती सामाईक स्पर्शिका काढता येतील? (संकीर्ण 3 Q1(5))",
      semi: "PS 3 Q1(5): How many common tangents can be drawn to two externally touching circles?",
      en: "PS 3 Q1(5): If two circles touch externally, how many common tangents can be drawn?",
    },
    options: [
      { label: "१ (One)", correct: false },
      { label: "२ (Two)", correct: false },
      { label: "३ (Three)", correct: true },
      { label: "४ (Four)", correct: false },
    ],
    explanation: {
      mr: "२ बाह्य सामाईक स्पर्शिका + स्पर्शबिंदूतून १ सामाईक स्पर्शिका = एकूण ३ (Three) सामाईक स्पर्शिका!",
      semi: "2 outer common tangents + 1 common tangent at contact point = 3!",
      en: "Two direct common tangents + one transverse common tangent at point of contact = 3.",
    },
    explanationLatex: "2 \\text{ direct} + 1 \\text{ at point of contact} = 3",
  },
  {
    id: "cir1-q4",
    question: {
      mr: "परस्परांना छेदणाऱ्या दोन वर्तुळांपैकी प्रत्येक वर्तुळ दुसऱ्याच्या केंद्रातून जाते. केंद्रांतील अंतर 12 सेमी तर प्रत्येक वर्तुळाची त्रिज्या किती? (संकीर्ण 3 Q1(2))",
      semi: "PS 3 Q1(2): Two intersecting circles each pass through the other's centre. Centre distance = 12 cm → Radius?",
      en: "PS 3 Q1(2): Two circles each pass through centre of the other; distance between centres = 12 cm. Radius =",
    },
    options: [
      { label: "6 cm", correct: false },
      { label: "12 cm", correct: true },
      { label: "24 cm", correct: false },
      { label: "Can't say (सांगता येणार नाही)", correct: false },
    ],
    explanation: {
      mr: "दोन्ही केंद्रे एकमेकांच्या वर्तुळावर असल्याने केंद्रांतील अंतरच त्यांची त्रिज्या असते = 12 सेमी!",
      semi: "Since B lies on circle A and A lies on circle B, distance AB = radius = 12 cm!",
      en: "Each centre lies on the other's circumference, so distance between centres equals the radius = 12 cm.",
    },
    explanationLatex: "d(A, B) = \\text{Radius} = 12\\text{ cm}",
  },
  {
    id: "cir1-q5",
    question: {
      mr: "तीन एकरेषीय बिंदूंतून जाणारी किती वर्तुळे असतात? (पान ४९)",
      semi: "Page 49 Rule: How many circles pass through 3 collinear points?",
      en: "Page 49 Rule: How many circles can pass through 3 collinear points?",
    },
    options: [
      { label: "Infinite (असंख्य)", correct: false },
      { label: "Unique 1 (फक्त १)", correct: false },
      { label: "Zero / None (०)", correct: true },
      { label: "Two (२)", correct: false },
    ],
    explanation: {
      mr: "तीन एकरेषीय बिंदूंतून जाणारे एकही वर्तुळ नसते (०)! (३ नैकरेषीय बिंदूंतून १ व एकच असते.)",
      semi: "Zero (No circle passes through 3 collinear points; 1 unique passes through 3 non-collinear)!",
      en: "No circle can pass through 3 collinear points (3 non-collinear points determine 1 unique circle).",
    },
    explanationLatex: "3\\text{ collinear points} \\implies 0\\text{ circles}",
  },
  {
    id: "cir1-q6",
    question: {
      mr: "एक वर्तुळ समांतरभुज चौकोनाच्या चारही बाजूंना स्पर्श करते, तर तो चौकोन कोणता असला पाहिजे? (संकीर्ण 3 Q1(3))",
      semi: "PS 3 Q1(3): A circle touches all sides of a parallelogram. So it must be a:",
      en: "PS 3 Q1(3): A circle touches all sides of a parallelogram, so the parallelogram must be a:",
    },
    options: [
      { label: "Rectangle (आयत)", correct: false },
      { label: "Rhombus (समभुज चौकोन)", correct: true },
      { label: "Trapezium (समलंब)", correct: false },
      { label: "Kite (पतंग)", correct: false },
    ],
    explanation: {
      mr: "स्पर्शिकाखंडांच्या प्रमेयाने AB + CD = BC + DA; समांतरभुज चौकोनात AB=CD व BC=DA ⇒ AB = BC ⇒ समभुज चौकोन (Rhombus)!",
      semi: "Tangent segments give AB + CD = BC + DA; opposite sides equal ⇒ AB = BC ⇒ Rhombus!",
      en: "Since AB+CD = BC+DA and AB=CD, BC=DA in a parallelogram, we get 2AB = 2BC ⇒ AB = BC ⇒ Rhombus.",
    },
    explanationLatex: "AB + CD = BC + DA \\implies AB = BC \\implies \\text{Rhombus}",
  },
];
