import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, StorySlide, TrigQuizQuestion } from "./trigonometry";

export type SimilarityAreaMode =
  | "different"
  | "equal-height"
  | "equal-base"
  | "parallel-equal";

export interface SimilarityModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  isReady: boolean;
  href: string;
}

export interface SimilarityAreaProblem {
  id: string;
  code: string;
  category: "ps11" | "examples";
  marks: 1 | 2 | 3 | 4;
  presetMode: SimilarityAreaMode;
  presetB1: number;
  presetH1: number;
  presetB2: number;
  presetH2: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const SIMILARITY_STORY_SLIDES: StorySlide[] = [
  {
    id: "sun-shadow-story",
    badge: {
      mr: "कथा १ / ३",
      semi: "Story 1 / 3",
      en: "Story 1 / 3",
    },
    title: {
      mr: "मोठ्या खांबाची सावली न मोजता उंची कशी शोधायची?",
      semi: "Sun Shadow वरून उंच Tower किंवा खांबाची सावली कशी मोजायची?",
      en: "How did ancient Greeks measure tall pyramids using sun shadows?",
    },
    caption: {
      mr: "एकाच वेळी सूर्यप्रकाशामुळे लहान काठी व मोठ्या खांबाचे 'समरूप त्रिकोण' (Similar Triangles) तयार होतात — बाजूंचे गुणोत्तर समान राहते!",
      semi: "एकाच वेळी पडलेल्या सावल्यांचे Triangles 'Similar' (समरूप) असतात — म्हणून छोटा खांब मोजून मोठ्याची सावली (Set 1.3 Q3) निघते!",
      en: "At the exact same time, sunlight forms two Similar Right Triangles — matching side ratios let us find huge heights from tiny sticks!",
    },
    scene: "lighthouse",
  },
  {
    id: "ratio-areas-hook",
    badge: {
      mr: "कथा २ / ३",
      semi: "Story 2 / 3",
      en: "Story 2 / 3",
    },
    title: {
      mr: "दोन त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर: पाया व उंचीची जादू!",
      semi: "Ratio of Areas: Height Same तर Base पहा, Base Same तर Height पहा!",
      en: "Triangle Area Ratios: Why shared height or base simplifies everything!",
    },
    caption: {
      mr: "जर दोन त्रिकोण एकाच शिरोबिंदूतून निघाले किंवा समांतर रेषांमध्ये असतील, तर उंची समान राहते — थेट पायांच्या गुणोत्तरातून उत्तर येते!",
      semi: "समांतर रेषांमध्ये किंवा common vertex असलेले त्रिकोण यांची Height equal असते; तर common base असल्यास Area थेट Height च्या प्रमाणात असतो!",
      en: "Triangles sharing a vertex or sitting between parallel lines share equal heights, so area ratio reduces straight to b₁ / b₂!",
    },
    scene: "triangle",
  },
  {
    id: "scale-squares",
    badge: {
      mr: "कथा ३ / ३",
      semi: "Story 3 / 3",
      en: "Story 3 / 3",
    },
    title: {
      mr: "बाजू दुप्पट केली तर समरूप त्रिकोणाचे क्षेत्रफळ 'चौपट' (2²) होते!",
      semi: "Side दुप्पट (2×) केल्यास Similar Triangle चा Area चौपट (4×) होतो!",
      en: "Double a similar triangle's sides and its Area jumps 4× (square)!",
    },
    caption: {
      mr: "या प्रकरणात आपण क्षेत्रफळ गुणोत्तर, BPT (प्रमाणाचे मूलभूत प्रमेय), कोनदुभाजक, समरूपता कसोट्या व वर्गाचे प्रमेय (s₁²/s₂²) ३D मध्ये शिकू!",
      semi: "या धड्यात Ratio of Areas, BPT, Angle Bisector, Tests of Similarity आणि Areas Theorem सर्व 3D + Audio + Game सह शिकूया!",
      en: "Master Area Ratios, BPT, Angle Bisector, AA/SAS/SSS Tests, and Similar Area Squares — all with interactive 3D and Audio!",
    },
    scene: "sliders",
  },
];

export const SIMILARITY_MODULES: SimilarityModuleMeta[] = [
  {
    id: "areas-ratio",
    number: 1,
    title: {
      mr: "त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर व सरावसंच 1.1",
      semi: "Ratio of Areas of Triangles & Practice Set 1.1",
      en: "Ratio of Areas of Two Triangles & Set 1.1",
    },
    subtitle: {
      mr: "b₁h₁/b₂h₂, समान उंची/पाया अटी, कृती व सरावसंच 1.1 (५)",
      semi: "Equal Height/Base, Parallel Lines, Ex. 1–4 & Set 1.1 (5 Qs)",
      en: "Ratio Properties, Page 3 Activities, Ex. 1–4 & Set 1.1",
    },
    pagesRef: "Pages 1–6",
    isReady: true,
    href: "/books/geometry/similarity/areas-ratio/",
  },
  {
    id: "bpt-bisector",
    number: 2,
    title: {
      mr: "प्रमाणाचे मूलभूत प्रमेय (BPT), कोनदुभाजक व 1.2",
      semi: "BPT, Angle Bisector, 3 Parallel Lines & Set 1.2",
      en: "BPT, Angle Bisector Theorem, 3 Parallel Lines & Set 1.2",
    },
    subtitle: {
      mr: "BPT व्यत्यास, कोनदुभाजक प्रमेय, उदा. १–२ व सरावसंच 1.2 (११)",
      semi: "Interactive BPT Slider, Parallel Intercepts & Set 1.2 (11 Qs)",
      en: "BPT Proof, Angle Bisector, 3 Parallels & All 11 Qs of Set 1.2",
    },
    pagesRef: "Pages 7–15",
    isReady: true,
    href: "/books/geometry/similarity/bpt-bisector/",
  },
  {
    id: "tests",
    number: 3,
    title: {
      mr: "समरूपतेच्या कसोट्या (AAA, AA, SAS, SSS) व 1.3",
      semi: "Tests of Similarity (AA, SAS, SSS) & Practice Set 1.3",
      en: "Tests of Similarity of Triangles & Set 1.3",
    },
    subtitle: {
      mr: "एकास एक संगती, उदा. १–५ व सरावसंच 1.3 चे सर्व ९ प्रश्न",
      semi: "Scale Triangles, Included Angle Trap, Ex. 1–5 & Set 1.3 (9 Qs)",
      en: "AA, SAS & SSS Tests, Ex. 1–5 & All 9 Qs of Practice Set 1.3",
    },
    pagesRef: "Pages 16–22",
    isReady: true,
    href: "/books/geometry/similarity/tests/",
  },
  {
    id: "similar-areas-set1",
    number: 4,
    title: {
      mr: "समरूप त्रिकोणांच्या क्षेत्रफळांचे प्रमेय (1.4) व संकीर्ण 1",
      semi: "Areas of Similar Triangles (1.4) & Problem Set 1",
      en: "Areas of Similar Triangles Theorem (1.4) & Problem Set 1",
    },
    subtitle: {
      mr: "s₁²/s₂² प्रमेय, सरावसंच 1.4 (७) व संकीर्ण १ (Q1–Q13★)",
      semi: "Side² Ratio Proof, Set 1.4 (7) & Complete Problem Set 1 (Q1–Q13★)",
      en: "Ratio of Squares Theorem, Set 1.4 (7) & Problem Set 1 (Q1–13★)",
    },
    pagesRef: "Pages 23–29",
    isReady: true,
    href: "/books/geometry/similarity/similar-areas-set1/",
  },
];

export const SIMILARITY_M1_CONCEPTS: (ConceptStep & {
  linkedMode?: SimilarityAreaMode;
})[] = [
  {
    id: "general-ratio",
    linkedMode: "different",
    title: {
      mr: "पायरी १: दोन त्रिकोणांच्या क्षेत्रफळांचे मूलभूत गुणोत्तर",
      semi: "Step 1: General Ratio Formula (b₁ × h₁) / (b₂ × h₂)",
      en: "Step 1: Ratio of Areas of Any Two Triangles (Pages 1–2)",
    },
    body: {
      mr: "कोणत्याही दोन त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर हे त्यांच्या पाया व संगत उंची यांच्या गुणाकारांच्या गुणोत्तराएवढे असते! सूत्रातील ½ आणि ½ नेहमी रद्द होतात.",
      semi: "कोणत्याही दोन triangles च्या areas चा ratio म्हणजे त्यांच्या Base आणि Height च्या गुणाकारांचा ratio! (½ ÷ ½ नेहमी cancel होते).",
      en: "The ratio of the areas of any two triangles is equal to the ratio of the products of their bases and corresponding heights (the 1/2 factors cancel out).",
    },
    formulas: [
      {
        latex:
          "\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{b_1 \\times h_1}{b_2 \\times h_2}",
      },
    ],
    note: {
      mr: "पान ३ कृती (i): A(△ABC)/A(△APQ) = (BC × AR)/(PQ × AR) = BC / PQ.",
      semi: "Page 3 Activity (i): Common height AR cancel होऊन BC / PQ उरते!",
      en: "Page 3 Activity (i): A(△ABC)/A(△APQ) = (BC×AR)/(PQ×AR) = BC/PQ.",
    },
  },
  {
    id: "equal-height",
    linkedMode: "equal-height",
    title: {
      mr: "पायरी २ (अट १): उंची समान असल्यास (Common Vertex / समांतर रेषा)",
      semi: "Step 2 (Condition 1): Equal Heights ⇒ Area ∝ Base",
      en: "Step 2 (Condition 1): Equal Heights Property (Page 2)",
    },
    body: {
      mr: "जर दोन्ही त्रिकोणांची उंची समान असेल (जसे एकाच शिरोबिंदूतून निघणारे व एकाच रेषेवर पाया असणारे त्रिकोण, उदा. आकृती 1.10), तर उंची रद्द होते व क्षेत्रफळे त्यांच्या संगत पायांच्या प्रमाणात असतात.",
      semi: "जेव्हा दोन्ही triangles ची Height समान असते (Common Vertex + Collinear bases किंवा Parallel Lines मध्ये), तेव्हा h cancel होते आणि Area फक्त Bases (b₁ / b₂) वर अवलंबून असतो!",
      en: "Triangles with equal heights (for example sharing a common vertex with collinear bases) have areas proportional to their corresponding bases.",
    },
    formulas: [
      {
        latex:
          "\\text{If } h_1 = h_2 \\implies \\frac{A(\\triangle_1)}{A(\\triangle_2)} = \\frac{b_1}{b_2}",
      },
    ],
    note: {
      mr: "कृती (iii) पान ३: मध्यगा CM मुळे AM = MB (समान पाया व समान उंची) ⇒ A(△AMC)/A(△BMC) = 1!",
      semi: "Page 3 Activity (iii): Median CM मुळे दोन्ही भाग समान ⇒ Ratio = 1!",
      en: "Activity (iii): Median CM splits base AB equally (AM = MB), so ratio = 1.",
    },
  },
  {
    id: "equal-base",
    linkedMode: "equal-base",
    title: {
      mr: "पायरी ३ (अट २): पाया समान असल्यास (Common Base)",
      semi: "Step 3 (Condition 2): Equal Bases ⇒ Area ∝ Height",
      en: "Step 3 (Condition 2): Equal Bases Property (Page 2)",
    },
    body: {
      mr: "जर दोन्ही त्रिकोणांचा पाया समान लांबीचा असेल (जसे आकृती 1.5 मध्ये △ABC आणि △APB चा पाया AB समान आहे), तर पाया रद्द होतो व क्षेत्रफळे त्यांच्या संगत उंचींच्या प्रमाणात असतात.",
      semi: "जर दोन्ही triangles चा Base (पाया) समान असेल, तर b cancel होतो आणि Area त्यांच्या Heights (h₁ / h₂) च्या प्रमाणात असतो!",
      en: "Triangles having equal (or common) bases have areas proportional to their corresponding heights.",
    },
    formulas: [
      {
        latex:
          "\\text{If } b_1 = b_2 \\implies \\frac{A(\\triangle_1)}{A(\\triangle_2)} = \\frac{h_1}{h_2}",
      },
    ],
  },
  {
    id: "both-equal",
    linkedMode: "parallel-equal",
    title: {
      mr: "पायरी ४: पाया व उंची दोन्ही समान (समांतर रेषांमधील त्रिकोण!)",
      semi: "Step 4: Equal Base AND Equal Height ⇒ Areas Equal (1 : 1)",
      en: "Step 4: Both Equal Between Parallel Lines (Ex. 3 & 1.1 Q4)",
    },
    body: {
      mr: "दोन समांतर रेषांमधील अंतर सर्वत्र समान असते! त्यामुळे एकाच पायावर व दोन समांतर रेषांमध्ये काढलेल्या त्रिकोणांची क्षेत्रफळे तंतोतंत समान (1 : 1) असतात (उदा. 3 आणि सरावसंच 1.1 प्रश्न 4).",
      semi: "Parallel lines मधले distance नेहमी constant असते! म्हणून common base असलेल्या आणि 2 parallel lines मधील triangles चा Area 1:1 (Equal) असतो!",
      en: "Distance between parallel lines is constant everywhere. Thus triangles on the same base between two parallel lines have equal areas (ratio 1 : 1).",
    },
    formulas: [
      {
        latex:
          "b_1 = b_2 \\;\\text{ and }\\; h_1 = h_2 \\implies \\frac{A(\\triangle ABC)}{A(\\triangle DBC)} = \\frac{1}{1}",
      },
    ],
  },
];

export const SIMILARITY_P11_PROBLEMS: SimilarityAreaProblem[] = [
  // ================= PRACTICE SET 1.1 (Q1–Q5) =================
  {
    id: "ps11-q1",
    code: "1.1 • Q1",
    category: "ps11",
    marks: 2,
    presetMode: "different",
    presetB1: 9,
    presetH1: 5,
    presetB2: 10,
    presetH2: 6,
    prompt: {
      mr: "सरावसंच 1.1 (1): एका त्रिकोणाचा पाया 9 आणि उंची 5 आहे. दुसऱ्या त्रिकोणाचा पाया 10 आणि उंची 6 आहे, तर क्षेत्रफळांचे गुणोत्तर काढा.",
      semi: "Practice Set 1.1 Q1: b₁ = 9, h₁ = 5 आणि b₂ = 10, h₂ = 6 असल्यास Area ratio काढा.",
      en: "Base of a triangle is 9 and height is 5. Base of another triangle is 10 and height is 6. Find the ratio of areas.",
    },
    statementLatex: "b_1 = 9,\\; h_1 = 5 \\quad;\\quad b_2 = 10,\\; h_2 = 6",
    steps: [
      {
        hint: {
          mr: "पायरी १: दोन त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर = (b₁ × h₁) / (b₂ × h₂).",
          semi: "Step 1: Formula लावा — Ratio of areas = (b₁ × h₁) / (b₂ × h₂).",
          en: "Ratio of areas of two triangles = (b₁ × h₁) / (b₂ × h₂).",
        },
        latex: "\\frac{A_1}{A_2} = \\frac{9 \\times 5}{10 \\times 6} = \\frac{45}{60}",
      },
      {
        hint: {
          mr: "पायरी २: 15 ने संक्षिप्त रूप द्या (45 ÷ 15 = 3, 60 ÷ 15 = 4).",
          semi: "Step 2: 15 ने भाग द्या → 45/60 = 3/4.",
          en: "Simplify by dividing numerator and denominator by 15.",
        },
        latex: "\\frac{A_1}{A_2} = \\frac{3}{4} \\implies 3 : 4",
      },
    ],
    answerLatex: "\\frac{3}{4} \\;\\; (3 : 4)",
  },
  {
    id: "ps11-q2",
    code: "1.1 • Q2",
    category: "ps11",
    marks: 2,
    presetMode: "equal-base",
    presetB1: 8,
    presetH1: 4,
    presetB2: 8,
    presetH2: 8,
    prompt: {
      mr: "सरावसंच 1.1 (2): आकृती 1.13 मध्ये BC ⊥ AB, AD ⊥ AB, BC = 4, AD = 8, तर A(△ABC) / A(△ADB) काढा.",
      semi: "Practice Set 1.1 Q2 (Fig. 1.13): BC ⊥ AB, AD ⊥ AB, BC = 4, AD = 8 → A(△ABC)/A(△ADB).",
      en: "In Fig. 1.13, BC ⊥ AB, AD ⊥ AB, BC = 4, AD = 8. Find A(△ABC) / A(△ADB).",
    },
    statementLatex:
      "\\text{Common base } = AB,\\; h_1 = BC = 4,\\; h_2 = AD = 8",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC आणि △ADB यांचा रेख AB हा सामाईक पाया आहे (समान पायाच्या त्रिकोणांची क्षेत्रफळे उंचीच्या प्रमाणात असतात).",
          semi: "Step 1: दोन्ही triangles चा Common base AB आहे ⇒ Areas proportional to Heights!",
          en: "△ABC and △ADB have common base AB, so areas are proportional to heights.",
        },
        latex:
          "\\frac{A(\\triangle ABC)}{A(\\triangle ADB)} = \\frac{BC}{AD} = \\frac{4}{8}",
      },
      {
        hint: {
          mr: "पायरी २: 4/8 = 1/2.",
          semi: "Step 2: संक्षिप्त करा: 4/8 = 1/2.",
          en: "Simplify: 4/8 = 1/2.",
        },
        latex: "\\frac{A(\\triangle ABC)}{A(\\triangle ADB)} = \\frac{1}{2}",
      },
    ],
    answerLatex: "\\frac{1}{2}",
  },
  {
    id: "ps11-q3",
    code: "1.1 • Q3",
    category: "ps11",
    marks: 2,
    presetMode: "different",
    presetB1: 6,
    presetH1: 6,
    presetB2: 12,
    presetH2: 3,
    prompt: {
      mr: "सरावसंच 1.1 (3): आकृती 1.14 मध्ये रेख PS ⊥ रेख RQ, रेख QT ⊥ रेख PR. जर RQ = 6, PS = 6, PR = 12, तर QT काढा.",
      semi: "Practice Set 1.1 Q3 (Fig. 1.14): PS ⊥ RQ, QT ⊥ PR; RQ = 6, PS = 6, PR = 12 ⇒ QT काढा.",
      en: "In Fig. 1.14, seg PS ⊥ seg RQ and seg QT ⊥ seg PR. If RQ = 6, PS = 6, PR = 12, find QT.",
    },
    statementLatex:
      "A(\\triangle PQR) = \\frac{1}{2} \\times RQ \\times PS = \\frac{1}{2} \\times PR \\times QT",
    steps: [
      {
        hint: {
          mr: "पायरी १: एकाच त्रिकोण △PQR चे क्षेत्रफळ दोन प्रकारे मांडता येते: पाया RQ व उंची PS, किंवा पाया PR व उंची QT.",
          semi: "Step 1: Same triangle PQR साठी दोनदा Area formula मांडा (½ cancel होतो)!",
          en: "Express Area(△PQR) in two ways using (base RQ, height PS) and (base PR, height QT).",
        },
        latex:
          "\\frac{1}{2} \\times 6 \\times 6 = \\frac{1}{2} \\times 12 \\times QT",
      },
      {
        hint: {
          mr: "पायरी २: 36 = 12 × QT ⇒ QT = 36 / 12 = 3.",
          semi: "Step 2: 36 = 12 × QT ⇒ QT = 3.",
          en: "12 × QT = 36 ⇒ QT = 36 / 12 = 3.",
        },
        latex: "QT = \\frac{6 \\times 6}{12} = 3",
      },
    ],
    answerLatex: "QT = 3",
  },
  {
    id: "ps11-q4",
    code: "1.1 • Q4",
    category: "ps11",
    marks: 2,
    presetMode: "parallel-equal",
    presetB1: 8,
    presetH1: 5,
    presetB2: 8,
    presetH2: 5,
    prompt: {
      mr: "सरावसंच 1.1 (4): आकृती 1.15 मध्ये AP ⊥ BC, AD || BC, तर A(△ABC) : A(△BCD) काढा.",
      semi: "Practice Set 1.1 Q4 (Fig. 1.15): AP ⊥ BC व AD || BC असल्यास A(△ABC) : A(△BCD) काढा.",
      en: "In Fig. 1.15, AP ⊥ BC and AD || BC. Find A(△ABC) : A(△BCD).",
    },
    statementLatex: "\\text{Line } AD \\parallel BC,\\; \\text{Common Base} = BC",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC आणि △BCD हे दोन्ही BC या एकाच पायावर आणि AD व BC या दोन समांतर रेषांमध्ये आहेत.",
          semi: "Step 1: दोन्ही triangles चा Common base BC आहे आणि AD || BC मुळे Heights पण Equal आहेत!",
          en: "Both △ABC and △BCD have common base BC and lie between parallel lines AD || BC, so heights are equal.",
        },
        latex: "b_1 = b_2 = BC \\;\\text{ and }\\; h_1 = h_2 = AP",
      },
      {
        hint: {
          mr: "पायरी २: पाया व उंची दोन्ही समान ⇒ क्षेत्रफळे समान (1 : 1).",
          semi: "Step 2: A(△ABC) = A(△BCD) ⇒ Ratio = 1 : 1!",
          en: "Since both base and height are equal, A(△ABC) : A(△BCD) = 1 : 1.",
        },
        latex: "\\frac{A(\\triangle ABC)}{A(\\triangle BCD)} = \\frac{1}{1} \\implies 1 : 1",
      },
    ],
    answerLatex: "1 : 1",
  },
  {
    id: "ps11-q5",
    code: "1.1 • Q5",
    category: "ps11",
    marks: 4,
    presetMode: "equal-base",
    presetB1: 10,
    presetH1: 4,
    presetB2: 10,
    presetH2: 7,
    prompt: {
      mr: "सरावसंच 1.1 (5): आकृती 1.16 मध्ये PQ ⊥ BC, AD ⊥ BC तर खालील ४ गुणोत्तरे लिहा.",
      semi: "Practice Set 1.1 Q5 (Fig. 1.16): PQ ⊥ BC, AD ⊥ BC वरून (i)–(iv) ratios काढा.",
      en: "In Fig. 1.16, PQ ⊥ BC and AD ⊥ BC. Find the four ratios (i) to (iv).",
    },
    statementLatex: "PQ \\perp BC \\;\\text{ and }\\; AD \\perp BC",
    steps: [
      {
        hint: {
          mr: "(i) △PQB व △PBC चा शिरोबिंदू P सामाईक व पाया BC वर ⇒ समान उंची (PQ)! आणि (ii) △PBC व △ABC चा पाया BC समान!",
          semi: "(i) Equal Height PQ ⇒ BQ/BC; (ii) Common Base BC ⇒ PQ/AD.",
          en: "(i) Same height PQ ⇒ BQ/BC. (ii) Same base BC ⇒ PQ/AD.",
        },
        latex:
          "\\text{(i) } \\frac{A(\\triangle PQB)}{A(\\triangle PBC)} = \\frac{BQ}{BC} \\quad;\\quad \\text{(ii) } \\frac{A(\\triangle PBC)}{A(\\triangle ABC)} = \\frac{PQ}{AD}",
      },
      {
        hint: {
          mr: "(iii) △ABC व △ADC चा शिरोबिंदू A सामाईक ⇒ उंची AD समान! आणि (iv) वेगळा पाया व वेगळी उंची ⇒ गुणाकाराचे गुणोत्तर.",
          semi: "(iii) Equal Height AD ⇒ BC/DC; (iv) Different base & height ⇒ (DC × AD)/(QC × PQ).",
          en: "(iii) Same height AD ⇒ BC/DC. (iv) General ratio ⇒ (DC × AD)/(QC × PQ).",
        },
        latex:
          "\\text{(iii) } \\frac{A(\\triangle ABC)}{A(\\triangle ADC)} = \\frac{BC}{DC} \\quad;\\quad \\text{(iv) } \\frac{A(\\triangle ADC)}{A(\\triangle PQC)} = \\frac{DC \\times AD}{QC \\times PQ}",
      },
    ],
    answerLatex:
      "\\text{(i) }\\frac{BQ}{BC},\\; \\text{(ii) }\\frac{PQ}{AD},\\; \\text{(iii) }\\frac{BC}{DC},\\; \\text{(iv) }\\frac{DC\\cdot AD}{QC\\cdot PQ}",
  },

  // ================= SOLVED EXAMPLES & PAGE 3 ACTIVITIES =================
  {
    id: "act-p3",
    code: "Page 3 Act.",
    category: "examples",
    marks: 3,
    presetMode: "equal-height",
    presetB1: 9,
    presetH1: 6,
    presetB2: 4,
    presetH2: 6,
    prompt: {
      mr: "पान ३ कृती (i), (ii), (iii): आकृती 1.6, 1.7 व 1.8 मधील रिकाम्या चौकटी भरा.",
      semi: "Page 3 Activities (i)–(iii): Fig. 1.6, 1.7 आणि 1.8 (Median CM) साठी रिकाम्या जागा भरा.",
      en: "Complete Page 3 textbook Activities (i), (ii), and (iii) (Median CM in Fig. 1.8).",
    },
    statementLatex:
      "\\text{(i) } \\triangle ABC, \\triangle APQ \\;\\mid\\; \\text{(ii) } \\triangle LMN, \\triangle DMN \\;\\mid\\; \\text{(iii) Median } CM",
    steps: [
      {
        hint: {
          mr: "(i) दोन्ही त्रिकोणांची उंची AR समान ⇒ BC/PQ; (ii) पाया MN समान ⇒ LP/DQ.",
          semi: "(i) (BC × AR)/(PQ × AR) = BC/PQ; (ii) (MN × LP)/(MN × DQ) = LP/DQ.",
          en: "(i) (BC × AR)/(PQ × AR) = BC/PQ; (ii) (MN × LP)/(MN × DQ) = LP/DQ.",
        },
        latex:
          "\\text{(i) } \\frac{BC \\times AR}{PQ \\times AR} = \\frac{BC}{PQ} \\quad;\\quad \\text{(ii) } \\frac{MN \\times LP}{MN \\times DQ} = \\frac{LP}{DQ}",
      },
      {
        hint: {
          mr: "(iii) M हा मध्यबिंदू ⇒ AM = BM (पाया समान) आणि शिरोबिंदू C सामाईक (उंची समान) ⇒ गुणोत्तर = 1!",
          semi: "(iii) AM = MB आणि Height equal ⇒ Ratio = AM/BM = 1!",
          en: "(iii) M is midpoint so AM = MB, and common vertex C ⇒ A(△AMC)/A(△BMC) = 1.",
        },
        latex: "\\text{(iii) } \\frac{A(\\triangle AMC)}{A(\\triangle BMC)} = \\frac{AM}{BM} = \\frac{AM}{AM} = 1",
      },
    ],
    answerLatex:
      "\\text{(i) } \\frac{BC}{PQ},\\; \\text{(ii) } \\frac{LP}{DQ},\\; \\text{(iii) } 1",
  },
  {
    id: "ex-11-1",
    code: "Ex. 1 (4/6)",
    category: "examples",
    marks: 2,
    presetMode: "equal-base",
    presetB1: 8,
    presetH1: 4,
    presetB2: 8,
    presetH2: 6,
    prompt: {
      mr: "उदा. (1): आकृती 1.9 मध्ये AE ⊥ BC, DF ⊥ BC, AE = 4, DF = 6, तर A(△ABC) / A(△DBC) काढा.",
      semi: "Solved Ex. 1 (Page 3): Common base BC, AE = 4, DF = 6 → Ratio काढा.",
      en: "In Fig. 1.9, AE ⊥ BC, DF ⊥ BC, AE = 4, DF = 6. Find A(△ABC) / A(△DBC).",
    },
    statementLatex: "AE = 4,\\; DF = 6,\\; \\text{Common base} = BC",
    steps: [
      {
        hint: {
          mr: "पायरी १: पाया BC समान आहे म्हणून क्षेत्रफळे संगत उंचीच्या प्रमाणात असतात.",
          semi: "Step 1: Bases equal ⇒ A(△ABC) / A(△DBC) = AE / DF.",
          en: "Bases are equal (BC), hence areas are proportional to heights.",
        },
        latex: "\\frac{A(\\triangle ABC)}{A(\\triangle DBC)} = \\frac{AE}{DF} = \\frac{4}{6}",
      },
    ],
    answerLatex: "\\frac{2}{3}",
  },
  {
    id: "ex-11-2",
    code: "Ex. 2 (DC=6)",
    category: "examples",
    marks: 3,
    presetMode: "equal-height",
    presetB1: 9,
    presetH1: 5,
    presetB2: 6,
    presetH2: 5,
    prompt: {
      mr: "उदा. (2): △ABC च्या BC बाजूवर D बिंदू असा आहे की DC = 6, BC = 15. A(△ABD):A(△ABC) व A(△ABD):A(△ADC) काढा.",
      semi: "Solved Ex. 2 (Page 4): DC = 6, BC = 15 → BD काढा आणि दोन्ही ratios काढा.",
      en: "In △ABC, point D is on BC such that DC = 6, BC = 15. Find A(△ABD):A(△ABC) and A(△ABD):A(△ADC).",
    },
    statementLatex: "BC = 15,\\; DC = 6 \\implies BD = 15 - 6 = 9",
    steps: [
      {
        hint: {
          mr: "पायरी १: शिरोबिंदू A सामाईक व पाया एका रेषेत ⇒ तिन्ही त्रिकोणांची उंची समान!",
          semi: "Step 1: Common vertex A ⇒ Heights equal! Areas proportional to bases BD, DC, BC.",
          en: "Common vertex A & collinear bases ⇒ heights are equal, so areas ∝ bases.",
        },
        latex: "\\frac{A(\\triangle ABD)}{A(\\triangle ABC)} = \\frac{BD}{BC} = \\frac{9}{15} = \\frac{3}{5}",
      },
      {
        hint: {
          mr: "पायरी २: आता BD आणि DC चे गुणोत्तर घ्या.",
          semi: "Step 2: A(△ABD) / A(△ADC) = BD / DC = 9 / 6 = 3 / 2.",
          en: "A(△ABD) / A(△ADC) = BD / DC = 9 / 6 = 3 / 2.",
        },
        latex: "\\frac{A(\\triangle ABD)}{A(\\triangle ADC)} = \\frac{BD}{DC} = \\frac{9}{6} = \\frac{3}{2}",
      },
    ],
    answerLatex: "\\frac{3}{5} \\;\\text{ and }\\; \\frac{3}{2}",
  },
  {
    id: "ex-11-3",
    code: "Ex. 3 (∥ Pairs)",
    category: "examples",
    marks: 3,
    presetMode: "parallel-equal",
    presetB1: 8,
    presetH1: 5,
    presetB2: 8,
    presetH2: 5,
    prompt: {
      mr: "उदा. (3) पान 4 (Fig. 1.11): □ABCD समांतरभुज चौकोन असून P हा BC वरील बिंदू आहे. समान क्षेत्रफळ असलेल्या त्रिकोणांच्या दोन जोड्या लिहा.",
      semi: "Solved Ex. 3 (Page 4): Parallelogram ABCD, P on BC → Find 2 pairs of equal-area triangles.",
      en: "□ABCD is a parallelogram; P is any point on BC. Find two pairs of triangles with equal areas.",
    },
    statementLatex: "\\square ABCD \\text{ is parallelogram } \\implies AD \\parallel BC,\\; AB \\parallel DC",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC व △BDC हे BC || AD या दोन समांतर रेषांमधील असून त्यांचा पाया BC समान आहे ⇒ A(△ABC) = A(△BDC).",
          semi: "Step 1: △ABC व △BDC चा Common base BC असून समांतर रेषांमुळे उंची समान ⇒ A(△ABC) = A(△BDC).",
          en: "In △ABC & △BDC between AD || BC: common base BC & equal height ⇒ A(△ABC) = A(△BDC).",
        },
        latex: "A(\\triangle ABC) = A(\\triangle BDC) \\;(\\text{Common base } BC,\\; AD \\parallel BC)",
      },
      {
        hint: {
          mr: "पायरी २: तसेच △ABC व △ABD यांचा पाया AB समान व AB || DC मध्ये उंची समान ⇒ A(△ABC) = A(△ABD)!",
          semi: "Step 2: Common base AB व AB || DC मध्ये ⇒ A(△ABC) = A(△ABD)!",
          en: "Similarly, △ABC & △ABD share base AB between AB || DC ⇒ A(△ABC) = A(△ABD).",
        },
        latex: "A(\\triangle ABC) = A(\\triangle ABD) \\;(\\text{Common base } AB,\\; AB \\parallel DC)",
      },
    ],
    answerLatex: "A(\\triangle ABC)=A(\\triangle BDC) \\;\\&\\; A(\\triangle ABC)=A(\\triangle ABD)",
  },
  {
    id: "ex-11-4",
    code: "Ex. 4 (AC=16)",
    category: "examples",
    marks: 3,
    presetMode: "equal-height",
    presetB1: 7,
    presetH1: 5,
    presetB2: 9,
    presetH2: 5,
    prompt: {
      mr: "उदा. (4): आकृती 1.12 मध्ये AC = 16, DC = 9 व BP ⊥ AC तर (i) ABD:ABC, (ii) BDC:ABC, (iii) ABD:BDC काढा.",
      semi: "Solved Ex. 4 (Page 5): AC = 16, DC = 9, BP ⊥ AC → AD = 7 वरून ३ ratios काढा.",
      en: "In Fig. 1.12, AC = 16, DC = 9 and BP ⊥ AC. Find the 3 area ratios.",
    },
    statementLatex: "AC = 16,\\; DC = 9 \\implies AD = 16 - 9 = 7",
    steps: [
      {
        hint: {
          mr: "पायरी १: बिंदू B सामाईक शिरोबिंदू आणि बाजू AC वर P व D असल्याने उंची BP समान आहे.",
          semi: "Step 1: Common vertex B ⇒ सर्व त्रिकोणांची height समान (BP) ⇒ Areas proportional to bases!",
          en: "Common vertex B and collinear bases AD, DC, AC ⇒ equal heights.",
        },
        latex:
          "\\text{(i) } \\frac{AD}{AC} = \\frac{7}{16} \\quad;\\quad \\text{(ii) } \\frac{DC}{AC} = \\frac{9}{16} \\quad;\\quad \\text{(iii) } \\frac{AD}{DC} = \\frac{7}{9}",
      },
    ],
    answerLatex: "\\frac{7}{16},\\; \\frac{9}{16},\\; \\frac{7}{9}",
  },
];

export const SIMILARITY_M1_QUIZ: TrigQuizQuestion[] = [
  {
    id: "sim1-q1",
    question: {
      mr: "समान उंची असलेल्या दोन त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर 2 : 3 आहे. लहान त्रिकोणाचा पाया 6 सेमी असल्यास मोठ्याचा पाया किती?",
      semi: "Problem Set 1 Q3: Equal heights, Area ratio = 2 : 3, smaller base = 6 cm → Bigger base?",
      en: "Ratio of areas of two triangles with equal heights is 2 : 3. If base of smaller triangle is 6 cm, find base of bigger triangle.",
    },
    options: [
      { label: "9 cm", correct: true },
      { label: "4 cm", correct: false },
      { label: "12 cm", correct: false },
      { label: "8 cm", correct: false },
    ],
    explanation: {
      mr: "उंची समान म्हणून A₁/A₂ = b₁/b₂ ⇒ 2/3 = 6/b₂ ⇒ b₂ = 18/2 = 9 सेमी!",
      semi: "Equal heights ⇒ 2/3 = 6/b₂ ⇒ b₂ = 9 cm!",
      en: "For equal heights, A₁/A₂ = b₁/b₂ ⇒ 2/3 = 6/b₂ ⇒ b₂ = 9 cm.",
    },
    explanationLatex: "\\frac{2}{3} = \\frac{6}{b_2} \\implies b_2 = 9\\text{ cm}",
  },
  {
    id: "sim1-q2",
    question: {
      mr: "दोन त्रिकोणांचा पाया समान असून त्यांची उंची अनुक्रमे 6 सेमी आणि 8 सेमी आहे, तर क्षेत्रफळांचे गुणोत्तर किती?",
      semi: "Problem Set 1 Q4: Common base, h₁ = 6 व h₂ = 8 असल्यास Area ratio किती?",
      en: "Two triangles share a common base with heights 6 cm and 8 cm. Find the ratio of their areas.",
    },
    options: [
      { label: "3 : 4", latex: "\\frac{3}{4}", correct: true },
      { label: "4 : 3", latex: "\\frac{4}{3}", correct: false },
      { label: "9 : 16", latex: "\\frac{9}{16}", correct: false },
      { label: "1 : 1", latex: "1 : 1", correct: false },
    ],
    explanation: {
      mr: "पाया समान म्हणून क्षेत्रफळे उंचीच्या प्रमाणात: 6 / 8 = 3 / 4!",
      semi: "Equal base ⇒ Ratio = h₁ / h₂ = 6 / 8 = 3 / 4!",
      en: "Common base ⇒ A₁ / A₂ = h₁ / h₂ = 6 / 8 = 3 / 4.",
    },
    explanationLatex: "\\frac{A_1}{A_2} = \\frac{6}{8} = \\frac{3}{4}",
  },
  {
    id: "sim1-q3",
    question: {
      mr: "एकच पाया BC व दोन समांतर रेषांमधील △ABC व △BCD यांच्या क्षेत्रफळांचे गुणोत्तर किती?",
      semi: "Same base BC आणि parallel lines AD || BC मधील triangles चे area ratio:",
      en: "Two triangles on the same base BC between two parallel lines have area ratio:",
    },
    options: [
      { label: "1 : 1", correct: true },
      { label: "1 : 2", correct: false },
      { label: "2 : 1", correct: false },
      { label: "1 : 4", correct: false },
    ],
    explanation: {
      mr: "पाया समान आणि समांतर रेषांमुळे उंचीही समान ⇒ क्षेत्रफळे समान (1 : 1)!",
      semi: "Same base + same height ⇒ Equal areas (1 : 1)!",
      en: "Same base and equal heights between parallel lines ⇒ ratio is 1 : 1.",
    },
    explanationLatex: "\\frac{b \\times h}{b \\times h} = 1 : 1",
  },
  {
    id: "sim1-q4",
    question: {
      mr: "△ABC मध्ये CM ही मध्यगा (Median) असल्यास A(△AMC) : A(△BMC) किती?",
      semi: "Page 3 Activity: CM ही median असल्यास A(△AMC) : A(△BMC) =",
      en: "If seg CM is a median of △ABC, then A(△AMC) : A(△BMC) equals:",
    },
    options: [
      { label: "1 : 1", correct: true },
      { label: "1 : 2", correct: false },
      { label: "2 : 1", correct: false },
      { label: "1 : 4", correct: false },
    ],
    explanation: {
      mr: "मध्यगेमुळे AM = MB व दोन्हींची उंची समान ⇒ 1 : 1!",
      semi: "Median splits base equally (AM = MB) with equal height ⇒ 1 : 1!",
      en: "Median creates equal bases AM = MB with common vertex C ⇒ 1 : 1.",
    },
    explanationLatex: "\\frac{A(\\triangle AMC)}{A(\\triangle BMC)} = \\frac{AM}{BM} = 1 : 1",
  },
  {
    id: "sim1-q5",
    question: {
      mr: "एका त्रिकोणाचा पाया 9 व उंची 5, दुसऱ्याचा पाया 10 व उंची 6, तर गुणोत्तर:",
      semi: "Set 1.1 Q1: b₁ = 9, h₁ = 5 आणि b₂ = 10, h₂ = 6 → Area Ratio?",
      en: "Triangle 1 has b₁=9, h₁=5; Triangle 2 has b₂=10, h₂=6. Ratio of areas is:",
    },
    options: [
      { label: "3 : 4", correct: true },
      { label: "4 : 3", correct: false },
      { label: "9 : 10", correct: false },
      { label: "5 : 6", correct: false },
    ],
    explanation: {
      mr: "(9 × 5) / (10 × 6) = 45 / 60 = 3 / 4!",
      semi: "(9 × 5)/(10 × 6) = 45/60 = 3 : 4.",
      en: "(9 × 5) / (10 × 6) = 45 / 60 = 3 : 4.",
    },
    explanationLatex: "\\frac{9 \\times 5}{10 \\times 6} = \\frac{3}{4}",
  },
  {
    id: "sim1-q6",
    question: {
      mr: "पाया 10 सेमी, उंची 6 सेमी असताना त्रिकोणाची उंची बदलून दुप्पट (12) व पाया तसाच ठेवल्यास क्षेत्रफळ गुणोत्तर:",
      semi: "Problem Set 1 Q5 hint check: Equal height (10 cm), A(△PQS) = 100 व A(△QRS) = 110 असल्यास NR किती?",
      en: "Problem Set 1 Q5: On common base QS, PM = 10 cm, A(△PQS) = 100, A(△QRS) = 110. Find height NR.",
    },
    options: [
      { label: "11 cm", correct: true },
      { label: "10 cm", correct: false },
      { label: "12 cm", correct: false },
      { label: "9 cm", correct: false },
    ],
    explanation: {
      mr: "पाया QS समान ⇒ 100 / 110 = 10 / NR ⇒ NR = 11 सेमी!",
      semi: "Common base QS ⇒ 100/110 = PM/NR = 10/NR ⇒ NR = 11 cm!",
      en: "Common base QS ⇒ A(△PQS)/A(△QRS) = PM/NR ⇒ 100/110 = 10/NR ⇒ NR = 11 cm.",
    },
    explanationLatex: "\\frac{100}{110} = \\frac{10}{NR} \\implies NR = 11\\text{ cm}",
  },
];
