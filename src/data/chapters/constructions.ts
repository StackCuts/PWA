import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export interface ConstructionsModuleMeta {
  id: string;
  number: 1 | 2 | 3 | 4;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  href: string;
  isReady: boolean;
}

export const CONSTRUCTIONS_STORY_SLIDES: {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
}[] = [
  {
    id: "blueprint-scale",
    badge: {
      mr: "पान ९१–९५ • समरूप त्रिकोण प्रमाण",
      semi: "Story 1 • Blueprint Scale Ratios (5:3 vs 5:7)",
      en: "Story 1 • Blueprint Scale Ratios (5:3 vs 5:7)",
    },
    title: {
      mr: "इमारतीचा नकाशा (Blueprint) व खऱ्या इमारतीचा आकार समरूप का असतो?",
      semi: "Architect Blueprints & Scale Similar Triangles!",
      en: "From School Maps to Similar Triangle Constructions!",
    },
    body: {
      mr: "इमारतीचा आराखडा आणि मूळ इमारत समरूप असतात! जेव्हा सामाईक शिरोबिंदू नसेल तेव्हा गुणोत्तरावरून सर्व बाजू मोजून काढा (उदा. 1); सामाईक शिरोबिंदू असल्यास BPT ने पायाचे समान भाग करून समांतर रेषा काढा!",
      semi: "No common vertex? Compute side lengths by proportion & construct separately (Set 4.1 Q1, Q3). Common vertex? Divide base into equal parts & draw a parallel side!",
      en: "Distinct vertices require computing all proportional sides first; a common vertex uses equal divisions along an auxiliary ray and BPT parallel lines!",
    },
  },
  {
    id: "tangent-two-ways",
    badge: {
      mr: "पान ९६–९७ • स्पर्शिका रचना (२ रीती)",
      semi: "Story 2 • Tangent at Point: With vs Without Centre",
      en: "Story 2 • Constructing a Tangent at a Point on Circle",
    },
    title: {
      mr: "केंद्र माहित नसले तरीही वर्तुळाला अचूक स्पर्शिका कशी काढायची?",
      semi: "Centre Missing? Use Congruent Angles (△MAN ≅ △RCD)!",
      en: "Two Compass Tricks: Centre Ray ⊥ vs Congruent Angle Copy!",
    },
    body: {
      mr: "केंद्र C माहित असल्यास किरण CP काढून बिंदू P वर लंब रेषा काढा! केंद्र वापरू नका असे दिल्यास जीवा व अंतर्लिखित ∠CAB च्या एकरूप ∠BCD काढा (स्पर्शिका-छेदिका व्यत्यासाने)!",
      semi: "Method 1: Draw ray CX through centre C and construct perpendicular at P. Method 2: Inscribe ∠CAB on chord CB and copy congruent angle ∠BCD = ∠BAC at C!",
      en: "Using centre draws a perpendicular to ray CP; without centre uses tangent-secant converse by copying inscribed ∠BAC cleanly with compass arcs!",
    },
  },
  {
    id: "exterior-semicircle",
    badge: {
      mr: "पान ९८ • बाह्यबिंदूतून स्पर्शिका (अर्धवर्तुळ 90°)",
      semi: "Story 3 • Tangents from External Point (∠ in Semicircle)",
      en: "Story 3 • External Point Tangents via Perpendicular Bisector",
    },
    title: {
      mr: "बाह्यबिंदू P मधून काढलेल्या स्पर्शिकांचा स्पर्शबिंदू अर्धवर्तुळात का सापडतो?",
      semi: "Why Auxiliary Circle on Diameter OP Finds Exact Points A & B!",
      en: "Why Segment OP's Perpendicular Bisector Solves Exterior Tangents!",
    },
    body: {
      mr: "∠OAP = 90° व ∠OBP = 90° हवे असतात. रेख OP चा लंबदुभाजक काढून मध्यबिंदू M मिळवा व त्रिज्या OM चे वर्तुळ काढा — अर्धवर्तुळातील कोन नेहमी 90° असल्याने छेदनबिंदू A व B अचूक मिळतात!",
      semi: "Bisect seg OP at midpoint M, draw arc with radius OM intersecting circle (O) at A & B. By semicircle = 90°, PA & PB become exact tangents!",
      en: "Bisect seg OP to find midpoint M, sweep radius OM to cut circle (O) at A and B — semicircle angle = 90° guarantees exact perpendicularity!",
    },
  },
];

export const CONSTRUCTIONS_MODULES: ConstructionsModuleMeta[] = [
  {
    id: "similar-triangles",
    number: 1,
    title: {
      mr: "१. समरूप त्रिकोणाची रचना (4.1)",
      semi: "1. Similar Triangle Construction (Set 4.1)",
      en: "1. Similar Triangles (No Common & Common Vertex)",
    },
    subtitle: {
      mr: "उदा. 1–3, बो-टाय आकृती व सरावसंच 4.1 (Q1–Q4)",
      semi: "Solved Ex. 1–3, Fig. 4.6 & Practice Set 4.1 (Q1–Q4)",
      en: "Distinct vs Common Vertex Scale Constructions + Set 4.1",
    },
    pagesRef: "Pages 91–96",
    href: "/books/geometry/constructions/similar-triangles/",
    isReady: true,
  },
  {
    id: "tangent-on-circle",
    number: 2,
    title: {
      mr: "२. वर्तुळावरील बिंदूतून स्पर्शिका (केंद्रासह व केंद्राशिवाय)",
      semi: "2. Tangent at Point (With & Without Centre)",
      en: "2. Tangent at a Point on Circle (Set 4.2 Q1–Q5)",
    },
    subtitle: {
      mr: "किरण लंब रीत, SSS कोन नक्कल व व्यास-स्पर्शिका गुणधर्म",
      semi: "Using Centre, Without Centre (∠BCD≅∠BAC) & Q1–Q5",
      en: "Centre Perp Method, Angle-Copy Method & Diameter Parallel Qs",
    },
    pagesRef: "Pages 96–99",
    href: "/books/geometry/constructions/tangent-on-circle/",
    isReady: true,
  },
  {
    id: "tangent-from-outside",
    number: 3,
    title: {
      mr: "३. बाह्यबिंदूतून वर्तुळास स्पर्शिका (4.2)",
      semi: "3. Tangents from Exterior Point (Set 4.2)",
      en: "3. Tangents from External Point (Set 4.2 Q6–Q7)",
    },
    subtitle: {
      mr: "OP चा लंबदुभाजक, मध्यबिंदू M व सहाय्यक अर्धवर्तुळ रीत",
      semi: "OP Perpendicular Bisector, Midpoint M & Auxiliary Circle",
      en: "External Tangents via OP Bisector + Set 4.2 Q6–Q7",
    },
    pagesRef: "Pages 98–99",
    href: "/books/geometry/constructions/tangent-from-outside/",
    isReady: false,
  },
  {
    id: "problem-set-4",
    number: 4,
    title: {
      mr: "४. संपूर्ण संकीर्ण प्रश्नसंग्रह ४ (Q1–Q8)",
      semi: "4. Complete Problem Set 4 (Q1–Q8)",
      en: "4. Complete Problem Set 4 (MCQs & Q2–Q8)",
    },
    subtitle: {
      mr: "३ बोर्ड MCQs + 100° कंस, E-F-A व समरूप त्रिकोण Q2–Q8",
      semi: "Official MCQs Q1(1–3) + All Q2–Q8 Complete Mastery",
      en: "3 Official MCQs + 100° Arc Tangents, E–F–A & △ Consts",
    },
    pagesRef: "Page 99",
    href: "/books/geometry/constructions/problem-set-4/",
    isReady: false,
  },
];

export type ConstM1Mode =
  | "no-common-vertex"
  | "common-smaller"
  | "common-larger"
  | "bowtie-alt";

export interface ConstM1Problem {
  id: string;
  code: string;
  category: "ps41" | "examples";
  marks: 3 | 4;
  presetMode: ConstM1Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const CONST_M1_CONCEPTS: (ConceptStep & {
  linkedMode?: ConstM1Mode;
})[] = [
  {
    id: "distinct-vertices-ratio",
    linkedMode: "no-common-vertex",
    title: {
      mr: "१. सामाईक शिरोबिंदू नसताना (Distinct Vertices, पान ९२)",
      semi: "1. Similar Triangle With NO Common Vertex (p. 92)",
      en: "1. Case (i): Distinct Vertices — Calculate All Sides First",
    },
    body: {
      mr: "जेव्हा △ABC व △PQR मध्ये एकही अक्षर (शिरोबिंदू) सामाईक नसते, तेव्हा समरूप त्रिकोणांच्या संगत बाजू एकाच प्रमाणात असतात (AB/PQ = BC/QR = AC/PR) हे समीकरण मांडून दुसऱ्या त्रिकोणाच्या तिन्ही बाजूंची लांबी काढा व दोन्ही त्रिकोण स्वतंत्र काढा!",
      semi: "If no letter/vertex is common between △ABC and △PQR, equate side ratios to compute every side (or SAS angle) of △PQR first, then construct BOTH triangles independently!",
      en: "When vertices are distinct (like △ABC ~ △PQR), set up the proportion AB/PQ = BC/QR = AC/PR, solve for each unknown side, and draw both triangles separately.",
    },
    formulas: [
      {
        latex: "\\triangle ABC \\sim \\triangle PQR \\implies \\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} = \\frac{m}{n}",
      },
    ],
  },
  {
    id: "common-vertex-smaller",
    linkedMode: "common-smaller",
    title: {
      mr: "२. सामाईक शिरोबिंदू: छोटा त्रिकोण (5 : 3 रीत, पान ९३–९४)",
      semi: "2. Common Vertex Smaller Triangle (AB:A'B = 5:3)",
      en: "2. Case (ii-a): Common Vertex — Constructed △ Inside Given △",
    },
    body: {
      mr: "येथे B शिरोबिंदू सामाईक आहे व AB : A'B = 5 : 3 म्हणजेच नवीन △A'BC' लहान आहे! आधार BC वर खालच्या बाजूने किरण काढून 5 समान भाग (T1..T5) करा; T5 पासून C जोडून T3 वरून समांतर रेषा (C') काढा; मग C' मधून CA ला समांतर रेषा A' वर काढा.",
      semi: "Vertex B is common and BA' = (3/5)BA < BA ⇒ △A'BC' lies INSIDE △ABC! Make 5 equal arcs T₁..T₅ on lower ray, join T₅C, draw T₃C' ∥ T₅C, then C'A' ∥ CA!",
      en: "With common vertex B and AB:A'B = 5:3, BC' = (3/5)BC. Divide BC into 5 equal parts via lower ray T₁..T₅, locate C' at the 3rd mark, and draw C'A' ∥ CA.",
    },
    formulas: [
      {
        latex: "\\frac{BA'}{BA} = \\frac{BC'}{BC} = \\frac{3}{5} \\implies 5\\text{ parts},\\;\\text{pick } 3^{\\text{rd}}\\text{ part } C'",
      },
    ],
    note: {
      mr: "अधिक माहिती (पान ९३): जर बाजूची लांबी 11.6 / 3 सेमी सारखी मोजपट्टीने मोजता न येणारी असेल, तर 11.6 सेमी रेषाखंडाचे 3 समान भाग करून ती बाजू काढता येते!",
      semi: "p. 93 Note: Unmeasurable lengths like 11.6/3 cm are avoided cleanly by dividing 11.6 cm into 3 equal compass parts!",
      en: "p. 93 Note: If side = 11.6/3 cm isn't ruler-measurable, divide an 11.6 cm segment into 3 equal compass parts instead!",
    },
  },
  {
    id: "common-vertex-larger",
    linkedMode: "common-larger",
    title: {
      mr: "३. सामाईक शिरोबिंदू: मोठा त्रिकोण (5 : 7 रीत, पान ९५)",
      semi: "3. Common Vertex Larger Triangle (AB:A'B = 5:7)",
      en: "3. Case (ii-b): Common Vertex — Constructed △ Outside Given △",
    },
    body: {
      mr: "जर AB : A'B = 5 : 7 असेल तर BC' = (7/5) BC मोठा आहे! प्रथम △ABC काढून पाया BC चे 5 समान भाग करा व वाढवलेल्या किरण BC वर B पासून 7 व्या भागावर C' घ्या. C' मधून AC ला समांतर रेषा वाढवलेल्या किरण BA ला A' मध्ये छेदेल!",
      semi: "When AB:A'B = 5:7, BC' = (7/5)BC > BC ⇒ △A'BC' encloses △ABC! Divide BC into 5 equal parts, extend ray BC to the 7th part C', then draw C'A' ∥ CA meeting extended ray BA!",
      en: "Here BC/BC' = 5/7, so divide BC into 5 equal parts, mark C' at 7 equal parts along extended ray BC, and draw C'A' ∥ AC to intersect extended ray BA at A'.",
    },
    formulas: [
      {
        latex: "\\frac{BC}{BC'} = \\frac{5}{7} \\implies \\text{divide } BC\\text{ in }5,\\;\\text{mark } C'\\text{ at }7\\text{ parts}",
      },
    ],
  },
  {
    id: "bowtie-vertical-opposite",
    linkedMode: "bowtie-alt",
    title: {
      mr: "४. पान ९४ 'विचार करूया': विरुद्ध बाजूची बो-टाय (Fig. 4.6) रीत",
      semi: "4. p. 94 Let's Think: Opposite-Side Bowtie △A'BC'",
      en: "4. p. 94 Alternative: Constructing △A'BC' on Opposite Rays",
    },
    body: {
      mr: "आकृती 4.6 प्रमाणे B च्या विरुद्ध बाजूस किरण AB व CB वाढवून तिकडेही △A'BC' काढता येतो! बदल इतकाच: BC चे 5 समान भाग करून 3 भागाएवढे अंतर कंपासने विरुद्ध किरण BC वर B पासून घेऊन C' नाव द्या, तसेच ∠A'BC' = ∠ABC (विरुद्ध कोन) ठेवून A'B काढा!",
      semi: "In Fig. 4.6, △A'BC' sits opposite △ABC across vertex B! Changes needed: extend rays AB & CB past B, take 3/5 of BC on the opposite ray as C', and draw C'A' ∥ CA (or mark 3/5 of BA as A')!",
      en: "Fig. 4.6 constructs △A'BC' vertically opposite at B: extend rays AB & CB backward beyond B, mark BC' = (3/5)BC on opposite ray CB, and draw C'A' ∥ AC.",
    },
    formulas: [
      {
        latex: "\\angle A'BC' \\cong \\angle ABC\\;(\\text{vert. opp.}),\\quad C'\\text{ on opposite ray }CB",
      },
    ],
  },
];

export const CONST_M1_PROBLEMS: ConstM1Problem[] = [
  // ================= PRACTICE SET 4.1 (Page 96 Q1–Q4 ALL) =================
  {
    id: "ps41-q1",
    code: "4.1 • Q1",
    category: "ps41",
    marks: 3,
    presetMode: "no-common-vertex",
    prompt: {
      mr: "सरावसंच 4.1 (1): △ABC ~ △LMN. △ABC मध्ये AB = 5.5 सेमी, BC = 6 सेमी, CA = 4.5 सेमी आणि BC/MN = 5/4 तर △ABC व △LMN काढा.",
      semi: "Set 4.1 Q1: △ABC ~ △LMN; AB=5.5, BC=6, CA=4.5 cm, BC/MN = 5/4 → Construct both △s.",
      en: "Set 4.1 Q1: △ABC ~ △LMN; AB = 5.5 cm, BC = 6 cm, CA = 4.5 cm and BC/MN = 5/4. Construct △ABC & △LMN.",
    },
    statementLatex: "\\frac{AB}{LM} = \\frac{BC}{MN} = \\frac{CA}{LN} = \\frac{5}{4}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (प्रमाण समीकरण): सामाईक शिरोबिंदू नाही! समरूप त्रिकोणांच्या संगत बाजू प्रमाणात: 5.5/LM = 6/MN = 4.5/LN = 5/4.",
          semi: "Step 1 (Distinct vertices ⇒ set up proportion): 5.5/LM = 6/MN = 4.5/LN = 5/4.",
          en: "Vertices are distinct ⇒ equate corresponding ratios: 5.5/LM = 6/MN = 4.5/LN = 5/4.",
        },
        latex: "\\frac{5.5}{LM} = \\frac{6}{MN} = \\frac{4.5}{LN} = \\frac{5}{4}",
      },
      {
        hint: {
          mr: "पायरी २ (बाजूंची लांबी): सोडवून LM = 4.4 सेमी, MN = 4.8 सेमी आणि LN = 3.6 सेमी मिळतात!",
          semi: "Step 2 (Solve sides): LM = 4.4 cm, MN = 4.8 cm, and LN = 3.6 cm!",
          en: "Solving each ratio: LM = 4.4 cm, MN = 4.8 cm, and LN = 3.6 cm.",
        },
        latex: "LM = 4.4\\text{ cm},\\quad MN = 4.8\\text{ cm},\\quad LN = 3.6\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी ३ (रचना): (1) पाया BC = 6 सेमी काढून कंपासने AB = 5.5 व AC = 4.5 चाप मारून △ABC काढा. (2) स्वतंत्र पाया MN = 4.8 सेमी काढून LM = 4.4 व LN = 3.6 चाप मारून △LMN काढा!",
          semi: "Step 3 (Construct): Draw △ABC with SSS (6, 5.5, 4.5 cm) and separately draw △LMN with SSS (4.8, 4.4, 3.6 cm)!",
          en: "Construct △ABC using SSS (5.5, 6, 4.5 cm), then construct △LMN separately using SSS (4.4, 4.8, 3.6 cm).",
        },
        latex: "\\text{Draw } \\triangle ABC\\;(5.5,6,4.5)\\text{ and } \\triangle LMN\\;(4.4,4.8,3.6)",
      },
    ],
    answerLatex: "LM = 4.4\\text{ cm},\\; MN = 4.8\\text{ cm},\\; LN = 3.6\\text{ cm}",
  },
  {
    id: "ps41-q2",
    code: "4.1 • Q2",
    category: "ps41",
    marks: 3,
    presetMode: "common-larger",
    prompt: {
      mr: "सरावसंच 4.1 (2): △PQR ~ △LTR. △PQR मध्ये PQ = 4.2 सेमी, QR = 5.4 सेमी, PR = 4.8 सेमी आणि PQ/LT = 3/4 तर △PQR व △LTR काढा.",
      semi: "Set 4.1 Q2: △PQR ~ △LTR; PQ=4.2, QR=5.4, PR=4.8 cm, PQ/LT = 3/4 → Common vertex R! Construct both.",
      en: "Set 4.1 Q2: △PQR ~ △LTR; PQ = 4.2, QR = 5.4, PR = 4.8 cm and PQ/LT = 3/4. Construct △PQR & △LTR.",
    },
    statementLatex: "\\text{Common vertex } R:\\quad \\frac{PQ}{LT} = \\frac{RQ}{RT} = \\frac{PR}{LR} = \\frac{3}{4}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (सावधान! अक्षरक्रम तपासणी): △PQR ~ △LTR ⇒ बाजू PR व LR एका रेषेवर आणि QR व TR एका रेषेवर! प्रमाण 3/4 असल्याने △LTR मोठा (4 भाग, △PQR चे 3 भाग) आहे.",
          semi: "Step 1 (Check vertex order!): △PQR ~ △LTR ⇒ common vertex R! QR matches TR (4/3 × 5.4 = 7.2) & PR matches LR (4/3 × 4.8 = 6.4); LT = 5.6 cm!",
          en: "Common vertex is R with P↔L, Q↔T! Since PQ/LT = 3/4, △LTR is larger (4 parts vs 3): RT = 7.2, RL = 6.4, LT = 5.6 cm.",
        },
        latex: "\\frac{PR}{LR} = \\frac{QR}{TR} = \\frac{PQ}{LT} = \\frac{3}{4} \\quad(\\triangle LTR \\text{ has }4\\text{ parts})",
      },
      {
        hint: {
          mr: "पायरी २ (रचनेच्या पायऱ्या): प्रथम △PQR (QR=5.4, PQ=4.2, PR=4.8) काढा. R मधून खाली किरण काढून त्यावर 4 समान भाग R₁, R₂, R₃, R₄ करा; R₃Q जोडा (3 भाग) व R₄ मधून R₃Q ला समांतर रेषा काढून वाढवलेल्या किरण RQ वर बिंदू T घ्या; T मधून QP ला समांतर रेषा किरण RP ला L मध्ये छेदेल!",
          semi: "Step 2 (Construct): Draw △PQR; draw ray from R with 4 equal arcs R₁..R₄; join R₃Q (3 parts), draw R₄T ∥ R₃Q to meet extended ray RQ at T, then draw TL ∥ QP to meet ray RP at L!",
          en: "Construct △PQR (SSS). Draw an acute ray from R with 4 equal arcs R₁..R₄; join R₃Q, draw R₄T ∥ R₃Q meeting extended ray RQ at T, and draw TL ∥ QP meeting extended ray RP at L.",
        },
        latex: "R_3Q \\parallel R_4T,\\quad TL \\parallel QP \\implies \\triangle LTR \\sim \\triangle PQR",
      },
    ],
    answerLatex: "\\text{Common vertex } R:\\; R\\text{-}Q\\text{-}T\\;(3:4),\\; R\\text{-}P\\text{-}L\\;(LT=5.6,\\;RT=7.2,\\;RL=6.4)",
  },
  {
    id: "ps41-q3",
    code: "4.1 • Q3",
    category: "ps41",
    marks: 3,
    presetMode: "no-common-vertex",
    prompt: {
      mr: "सरावसंच 4.1 (3): △RST ~ △XYZ. △RST मध्ये RS = 4.5 सेमी, ∠RST = 40°, ST = 5.7 सेमी आणि RS/XY = 3/5 तर △RST व △XYZ काढा.",
      semi: "Set 4.1 Q3: △RST ~ △XYZ; RS=4.5, ∠RST=40°, ST=5.7, RS/XY = 3/5 → Construct both △s.",
      en: "Set 4.1 Q3: △RST ~ △XYZ; RS = 4.5 cm, ∠RST = 40°, ST = 5.7 cm, RS/XY = 3/5. Construct △RST & △XYZ.",
    },
    statementLatex: "\\frac{RS}{XY} = \\frac{ST}{YZ} = \\frac{3}{5},\\qquad \\angle XYZ = \\angle RST = 40^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १ (बाजू व कोन गणना): कोणताही शिरोबिंदू सामाईक नाही. 4.5/XY = 5.7/YZ = 3/5 ⇒ XY = 7.5 सेमी, YZ = 9.5 सेमी आणि संगत कोन ∠Y = ∠S = 40°!",
          semi: "Step 1: Distinct vertices (SAS)! XY = (4.5×5)/3 = 7.5 cm, YZ = (5.7×5)/3 = 9.5 cm, and ∠Y = ∠S = 40°!",
          en: "Distinct vertices ⇒ XY = 4.5×5/3 = 7.5 cm, YZ = 5.7×5/3 = 9.5 cm, and corresponding angle ∠XYZ = ∠RST = 40°.",
        },
        latex: "XY = 7.5\\text{ cm},\\quad YZ = 9.5\\text{ cm},\\quad \\angle Y = 40^\\circ",
      },
      {
        hint: {
          mr: "पायरी २ (SAS रचना): प्रथम ST = 5.7, ∠S = 40°, RS = 4.5 घेऊन △RST काढा. नंतर स्वतंत्रपणे YZ = 9.5, ∠Y = 40°, XY = 7.5 घेऊन △XYZ काढा!",
          semi: "Step 2: Construct △RST (SAS: 4.5, 40°, 5.7) and separately construct △XYZ (SAS: 7.5, 40°, 9.5)!",
          en: "Draw △RST via SAS (4.5 cm, 40°, 5.7 cm), and independently draw △XYZ via SAS (7.5 cm, 40°, 9.5 cm).",
        },
        latex: "\\text{SAS triangles: } \\triangle RST\\;(4.5, 40^\\circ, 5.7)\\;\\&\\; \\triangle XYZ\\;(7.5, 40^\\circ, 9.5)",
      },
    ],
    answerLatex: "XY = 7.5\\text{ cm},\\; \\angle Y = 40^\\circ,\\; YZ = 9.5\\text{ cm}",
  },
  {
    id: "ps41-q4",
    code: "4.1 • Q4",
    category: "ps41",
    marks: 4,
    presetMode: "common-smaller",
    prompt: {
      mr: "सरावसंच 4.1 (4): △AMT ~ △AHE. △AMT मध्ये AM = 6.3 सेमी, ∠TAM = 50°, AT = 5.6 सेमी आणि AM/AH = 7/5 तर △AHE काढा.",
      semi: "Set 4.1 Q4: △AMT ~ △AHE; AM=6.3, ∠TAM=50°, AT=5.6, AM/AH = 7/5 → Common vertex A! Construct △AHE.",
      en: "Set 4.1 Q4: △AMT ~ △AHE; AM = 6.3 cm, ∠TAM = 50°, AT = 5.6 cm and AM/AH = 7/5. Construct △AHE.",
    },
    statementLatex: "\\text{Common vertex } A,\\qquad \\frac{AH}{AM} = \\frac{AE}{AT} = \\frac{5}{7} < 1",
    steps: [
      {
        hint: {
          mr: "पायरी १: A शिरोबिंदू सामाईक आहे व AM : AH = 7 : 5 ⇒ △AHE हा △AMT च्या आत (लहान) येईल! प्रथम SAS ने AM = 6.3 सेमी, ∠A = 50°, AT = 5.6 सेमी घेऊन △AMT काढा.",
          semi: "Step 1: Common vertex A with AM:AH = 7:5 ⇒ △AHE lies INSIDE △AMT! First draw △AMT (AM=6.3, ∠A=50°, AT=5.6).",
          en: "Common vertex A with AM:AH = 7:5 ⇒ △AHE is smaller. First construct △AMT using SAS (AM = 6.3, ∠A = 50°, AT = 5.6).",
        },
        latex: "AH = \\frac{5}{7}\\times 6.3 = 4.5\\text{ cm},\\qquad AE = \\frac{5}{7}\\times 5.6 = 4.0\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २ (७ समान भाग रीत): बिंदू A पासून खालच्या किरणावर A₁..A₇ असे ७ समान भाग करून A₇M जोडा. A₅ मधून A₇M ला समांतर रेषा काढल्यास AM वर H बिंदू मिळेल; H मधून MT ला समांतर रेषा AT ला E मध्ये छेदेल!",
          semi: "Step 2: Draw lower ray from A with 7 equal arcs A₁..A₇; join A₇M; draw A₅H ∥ A₇M to locate H on AM, then HE ∥ MT meeting AT at E!",
          en: "Mark 7 equal arcs A₁..A₇ on lower ray from A; join A₇M; draw A₅H ∥ A₇M (H on AM) and HE ∥ MT (E on AT) ⇒ △AHE.",
        },
        latex: "A_5H \\parallel A_7M,\\quad HE \\parallel MT \\implies \\triangle AHE \\sim \\triangle AMT",
      },
    ],
    answerLatex: "\\text{Inside } \\triangle AMT\\text{ via } 7\\text{ parts, } H\\text{ at } 5^{\\text{th}}\\; (AH=4.5,\\;AE=4.0)",
  },

  // ================= SOLVED EXAMPLES 1–3 (Pages 92–95 ALL) =================
  {
    id: "ex-41-1",
    code: "p.92 Ex.1",
    category: "examples",
    marks: 3,
    presetMode: "no-common-vertex",
    prompt: {
      mr: "सोडवलेले उदा. (1) (पान 92–93, Fig. 4.1–4.2): △ABC ~ △PQR, AB=5.4, BC=4.2, AC=6.0 व AB:PQ = 3:2 तर △ABC आणि △PQR काढा.",
      semi: "Solved Ex. 1 (p. 92, Fig. 4.2): AB=5.4, BC=4.2, AC=6.0 cm, AB:PQ = 3:2 → Construct △ABC & △PQR.",
      en: "Solved Ex. 1 (p. 92–93): △ABC ~ △PQR, AB = 5.4, BC = 4.2, AC = 6.0 cm, AB:PQ = 3:2. Construct both.",
    },
    statementLatex: "\\frac{5.4}{PQ} = \\frac{4.2}{QR} = \\frac{6.0}{PR} = \\frac{3}{2}",
    steps: [
      {
        hint: {
          mr: "पायरी १: संगत बाजू एकाच प्रमाणात ⇒ PQ = 5.4 × (2/3) = 3.6 सेमी, QR = 4.2 × (2/3) = 2.8 सेमी, PR = 6.0 × (2/3) = 4.0 सेमी!",
          semi: "Step 1: Solving proportions: PQ = 3.6 cm, QR = 2.8 cm, PR = 4.0 cm!",
          en: "Using AB/PQ = BC/QR = AC/PR = 3/2: PQ = 3.6 cm, QR = 2.8 cm, PR = 4.0 cm.",
        },
        latex: "PQ = 3.6\\text{ cm},\\quad QR = 2.8\\text{ cm},\\quad PR = 4.0\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: मोजपट्टी व कंपासच्या साहाय्याने △ABC (5.4, 4.2, 6.0) आणि स्वतंत्र △PQR (3.6, 2.8, 4.0) हे दोन्ही त्रिकोण काढा.",
          semi: "Step 2: Construct △ABC (5.4, 4.2, 6.0) and △PQR (3.6, 2.8, 4.0) independently by SSS arcs.",
          en: "Construct △ABC with sides 5.4, 4.2, 6.0 cm and separately construct △PQR with sides 3.6, 2.8, 4.0 cm.",
        },
        latex: "\\triangle ABC\\;(5.4, 4.2, 6.0)\\;\\&\\; \\triangle PQR\\;(3.6, 2.8, 4.0)",
      },
    ],
    answerLatex: "PQ = 3.6\\text{ cm},\\; QR = 2.8\\text{ cm},\\; PR = 4.0\\text{ cm}",
  },
  {
    id: "ex-41-2",
    code: "p.93 Ex.2",
    category: "examples",
    marks: 3,
    presetMode: "common-smaller",
    prompt: {
      mr: "सोडवलेले उदा. (2) (पान 93–94, Fig. 4.3–4.5): कोणताही △ABC काढा आणि समरूप △A'BC' असा काढा की AB : A'B = 5 : 3.",
      semi: "Solved Ex. 2 (p. 93–94, Fig. 4.5): Construct any △ABC and similar △A'BC' with AB : A'B = 5 : 3.",
      en: "Solved Ex. 2 (p. 93–94): Construct any △ABC & △A'BC' similar to it such that AB : A'B = 5 : 3.",
    },
    statementLatex: "\\frac{BA'}{BA} = \\frac{BC'}{BC} = \\frac{3}{5} \\implies BC' = \\frac{3}{5} BC",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC काढा. रेषा BC च्या A विरुद्ध बाजूस B मधून किरण काढून T₁..T₅ असे ५ समान भाग करा व T₅C जोडा.",
          semi: "Step 1: Construct △ABC. On lower ray BT₁..T₅ mark 5 equal parts and join T₅C.",
          en: "Construct any △ABC. Draw lower ray from B with 5 equal parts T₁..T₅ and join seg T₅C.",
        },
        latex: "BT_1 = T_1T_2 = T_2T_3 = T_3T_4 = T_4T_5",
      },
      {
        hint: {
          mr: "पायरी २: T₃ मधून T₅C ला समांतर रेषा BC वर C' मध्ये काढा (BC' = 3/5 BC); नंतर C' मधून CA ला समांतर रेषा AB वर A' मध्ये काढा ⇒ इष्ट △A'BC'!",
          semi: "Step 2: Draw T₃C' ∥ T₅C to get 3rd part C' on BC, then draw C'A' ∥ CA meeting AB at A'!",
          en: "Through T₃ draw parallel to T₅C cutting BC at C' (3rd part), then draw C'A' ∥ CA meeting AB at A'.",
        },
        latex: "T_3C' \\parallel T_5C,\\quad C'A' \\parallel CA \\implies \\triangle A'BC'",
      },
    ],
    answerLatex: "\\text{Inside } \\triangle ABC:\\; 5\\text{ parts on ray } BT_5,\\; 3^{\\text{rd}}\\text{ part } C'",
  },
  {
    id: "ex-41-3",
    code: "p.95 Ex.3",
    category: "examples",
    marks: 3,
    presetMode: "common-larger",
    prompt: {
      mr: "सोडवलेले उदा. (3) (पान 95, Fig. 4.7–4.8): कोणताही △ABC काढा आणि समरूप △A'BC' असा काढा की AB : A'B = 5 : 7.",
      semi: "Solved Ex. 3 (p. 95, Fig. 4.8): Construct △A'BC' similar to △ABC with AB : A'B = 5 : 7.",
      en: "Solved Ex. 3 (p. 95): Construct △A'BC' ~ △ABC such that AB : A'B = 5 : 7.",
    },
    statementLatex: "\\frac{BC}{BC'} = \\frac{5}{7} \\implies BC' = \\frac{7}{5} BC > BC",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC काढा. पाया BC चे ५ समान भाग करून वाढवलेल्या किरण BC वर B पासून ७ समान भागांएवढ्या अंतरावर C' घ्या.",
          semi: "Step 1: Construct △ABC, divide BC into 5 equal parts, and locate C' at 7 equal parts from B on extended ray BC.",
          en: "Draw △ABC, divide seg BC into 5 equal parts, and mark C' at 7 equal parts from B along ray BC.",
        },
        latex: "BC = 5\\text{ parts},\\qquad BC' = 7\\text{ parts on ray } BC",
      },
      {
        hint: {
          mr: "पायरी २: C' मधून बाजू AC ला समांतर रेषा काढा; ती वाढवलेल्या किरण BA ला A' मध्ये छेदेल ⇒ इष्ट मोठा △A'BC' तयार!",
          semi: "Step 2: Draw line through C' ∥ AC to cut extended ray BA at A' ⇒ required larger △A'BC'!",
          en: "Draw a line through C' parallel to AC to intersect extended ray BA at A' ⇒ required △A'BC'.",
        },
        latex: "C'A' \\parallel CA\\text{ (meeting ray } BA\\text{ at } A')",
      },
    ],
    answerLatex: "\\text{Larger } \\triangle A'BC':\\; 5\\text{ parts on } BC,\\; C'\\text{ at } 7^{\\text{th}}\\text{ part}",
  },
];

export const CONST_M1_QUIZ: TrigQuizQuestion[] = [
  {
    id: "con1-q1",
    question: {
      mr: "[बोर्ड संकीर्ण 4 Q1(3)] जर △ABC ~ △PQR आणि AB / PQ = 7 / 5 तर ...........",
      semi: "[Official PS 4 Q1(3)] If △ABC ~ △PQR and AB / PQ = 7 / 5, then:",
      en: "[Official PS 4 Q1(3)] If △ABC ~ △PQR and AB / PQ = 7 / 5, then:",
    },
    options: [
      { label: "△ABC मोठा असेल (△ABC is bigger)", correct: true },
      { label: "△PQR मोठा असेल (△PQR is bigger)", correct: false },
      { label: "दोन्ही त्रिकोण समान (Equal)", correct: false },
      { label: "निश्चित सांगता येत नाही (Can't decide)", correct: false },
    ],
    explanation: {
      mr: "AB / PQ = 7 / 5 ⇒ AB > PQ असल्याने △ABC च्या सर्व बाजू △PQR पेक्षा मोठ्या आहेत!",
      semi: "AB : PQ = 7 : 5 (> 1) ⇒ AB > PQ, so △ABC is bigger!",
      en: "Since AB / PQ = 7 / 5 > 1, AB > PQ ⇒ △ABC is bigger.",
    },
    explanationLatex: "\\frac{AB}{PQ} = \\frac{7}{5} > 1 \\implies \\triangle ABC\\text{ is bigger}",
  },
  {
    id: "con1-q2",
    question: {
      mr: "[सरावसंच 4.1 Q1 आधारित] △ABC ~ △LMN, BC = 6 सेमी आणि BC/MN = 5/4 तर बाजू MN ची लांबी किती?",
      semi: "[Set 4.1 Q1 Check] △ABC ~ △LMN, BC = 6 cm, BC/MN = 5/4 → Find MN:",
      en: "[Set 4.1 Q1 Check] If △ABC ~ △LMN, BC = 6 cm and BC/MN = 5/4, find side MN:",
    },
    options: [
      { label: "7.5 सेमी (cm)", correct: false },
      { label: "4.8 सेमी (cm)", correct: true },
      { label: "4.4 सेमी (cm)", correct: false },
      { label: "3.6 सेमी (cm)", correct: false },
    ],
    explanation: {
      mr: "6 / MN = 5 / 4 ⇒ MN = (6 × 4) / 5 = 24 / 5 = 4.8 सेमी!",
      semi: "MN = (6 × 4) / 5 = 24 / 5 = 4.8 cm!",
      en: "6 / MN = 5 / 4 ⇒ MN = 24 / 5 = 4.8 cm.",
    },
    explanationLatex: "MN = \\frac{6 \\times 4}{5} = 4.8\\text{ cm}",
  },
  {
    id: "con1-q3",
    question: {
      mr: "[पान 95 उदा. 3 आधारित] सामाईक शिरोबिंदू B असताना AB : A'B = 5 : 7 असा △A'BC' काढताना रेख BC चे किती समान भाग करावेत व C' कुठे घ्यावा?",
      semi: "[Solved Ex. 3 p. 95 Check] For △A'BC' ~ △ABC (common B) with AB : A'B = 5 : 7, divide BC into how many parts?",
      en: "[Solved Ex. 3 p. 95 Check] To construct △A'BC' ~ △ABC (common vertex B) with AB:A'B = 5:7, BC is divided into:",
    },
    options: [
      { label: "7 भाग, 5 वा भाग C'", correct: false },
      { label: "5 भाग, वाढलेल्या किरणावर 7 वा भाग C'", correct: true },
      { label: "12 भाग, 7 वा भाग C'", correct: false },
      { label: "5 भाग, आत 3 रा भाग C'", correct: false },
    ],
    explanation: {
      mr: "BC ची लांबी 5 भाग आहे; त्यामुळे BC चे 5 समान भाग करून वाढवलेल्या किरण BC वर 7 व्या भागावर C' घ्यावा लागतो!",
      semi: "BC corresponds to 5 ⇒ divide BC into 5 equal parts and mark C' at 7th part on extended ray BC!",
      en: "Since BC : BC' = 5 : 7, divide seg BC into 5 equal parts and extend ray BC to the 7th part for C'.",
    },
    explanationLatex: "\\frac{BC}{BC'} = \\frac{5}{7} \\implies BC\\text{ in 5 parts, } C'\\text{ at }7",
  },
  {
    id: "con1-q4",
    question: {
      mr: "[सरावसंच 4.1 Q4 आधारित] △AMT ~ △AHE मध्ये AM = 6.3 सेमी व AM / AH = 7 / 5 तर AH ची लांबी किती?",
      semi: "[Set 4.1 Q4 Check] △AMT ~ △AHE, AM = 6.3 cm, AM / AH = 7 / 5 → Find AH:",
      en: "[Set 4.1 Q4 Check] In △AMT ~ △AHE, AM = 6.3 cm and AM / AH = 7 / 5. Find AH:",
    },
    options: [
      { label: "4.5 सेमी (cm)", correct: true },
      { label: "4.0 सेमी (cm)", correct: false },
      { label: "8.8 सेमी (cm)", correct: false },
      { label: "5.0 सेमी (cm)", correct: false },
    ],
    explanation: {
      mr: "6.3 / AH = 7 / 5 ⇒ AH = (6.3 × 5) / 7 = 0.9 × 5 = 4.5 सेमी!",
      semi: "AH = (6.3 × 5) / 7 = 0.9 × 5 = 4.5 cm!",
      en: "AH = (6.3 × 5) / 7 = 0.9 × 5 = 4.5 cm.",
    },
    explanationLatex: "AH = \\frac{6.3 \\times 5}{7} = 4.5\\text{ cm}",
  },
  {
    id: "con1-q5",
    question: {
      mr: "[सरावसंच 4.1 Q3 आधारित] △RST ~ △XYZ मध्ये ∠RST = 40° व RS/XY = 3/5 तर संगत कोन ∠XYZ चे माप किती?",
      semi: "[Set 4.1 Q3 Check] △RST ~ △XYZ with ∠RST = 40° and RS/XY = 3/5 → What is ∠XYZ?",
      en: "[Set 4.1 Q3 Check] If △RST ~ △XYZ, ∠RST = 40° and scale ratio = 3/5, what is ∠XYZ?",
    },
    options: [
      { label: "24°", correct: false },
      { label: "66.7°", correct: false },
      { label: "40°", correct: true },
      { label: "50°", correct: false },
    ],
    explanation: {
      mr: "समरूप त्रिकोणांचे संगत कोन नेहमी एकरूप (समान) असतात — प्रमाण फक्त बाजूंना लागू होते, कोनांना नाही! म्हणून ∠XYZ = 40°.",
      semi: "Corresponding angles of similar triangles are ALWAYS equal (ratios only scale sides)! So ∠XYZ = 40°!",
      en: "Scale factor only scales sides, NEVER angles! Corresponding angles are congruent ⇒ ∠XYZ = 40°.",
    },
    explanationLatex: "\\angle XYZ \\cong \\angle RST = 40^\\circ",
  },
  {
    id: "con1-q6",
    question: {
      mr: "[पान 94 आकृती 4.6 आधारित] बो-टाय पद्धतीने △A'BC' ~ △ABC काढण्यासाठी कोनाची कोणती जोडी वापरली जाते?",
      semi: "[Text p. 94 Fig. 4.6 Check] In opposite-side bowtie △A'BC', which angle pair at common vertex B makes it work?",
      en: "[Text p. 94 Fig. 4.6 Check] Constructing △A'BC' opposite △ABC at vertex B relies on:",
    },
    options: [
      { label: "पूरक कोन (180° − ∠B)", correct: false },
      { label: "विरुद्ध कोन (∠A'BC' ≅ ∠ABC)", correct: true },
      { label: "कोटीकोन (90° − ∠B)", correct: false },
      { label: "केंद्रीय कोन (2∠B)", correct: false },
    ],
    explanation: {
      mr: "किरण AB व CB B च्या पलीकडे वाढवल्यावर विरुद्ध कोन ∠A'BC' ≅ ∠ABC समान राहतो व B-A-A' एकरेषीय राहतात!",
      semi: "Extending sides past B keeps vertically opposite ∠A'BC' ≅ ∠ABC equal!",
      en: "Extending AB & CB backward beyond B forms vertically opposite congruent angles ∠A'BC' ≅ ∠ABC.",
    },
    explanationLatex: "\\angle A'BC' \\cong \\angle ABC\\;(\\text{Vertically Opposite})",
  },
];
