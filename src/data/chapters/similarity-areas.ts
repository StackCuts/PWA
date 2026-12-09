import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type SimilarityScaleAreaMode =
  | "sides-square"
  | "altitude-square"
  | "set14-q7"
  | "ps1-trapezium";

export interface SimilarAreasProblem {
  id: string;
  code: string;
  category: "ps14" | "ps1" | "examples";
  marks: 2 | 3 | 4;
  presetMode: SimilarityScaleAreaMode;
  presetK: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const SIMILARITY_M4_CONCEPTS: (ConceptStep & {
  linkedMode?: SimilarityScaleAreaMode;
})[] = [
  {
    id: "theorem-ratio-squares",
    linkedMode: "sides-square",
    title: {
      mr: "पायरी १: समरूप त्रिकोणांच्या क्षेत्रफळांचे प्रमेय (पान 23)",
      semi: "Step 1: Theorem of Areas of Similar Triangles (Page 23)",
      en: "Step 1: Areas of Similar Triangles Theorem (Page 23)",
    },
    body: {
      mr: "जेव्हा दोन त्रिकोण समरूप असतात, तेव्हा त्यांच्या क्षेत्रफळांचे गुणोत्तर हे त्यांच्या संगत बाजूंच्या वर्गांच्या गुणोत्तराएवढे असते! 3D मॉडेलमध्ये पहा: बाजू k पट केली असता क्षेत्रफळ k² पट वाढते (उदा. k = 3 ⇒ 3² = 9 लहान त्रिकोण!).",
      semi: "दोन्ही त्रिकोण Similar असतील तर Areas चे ratio हे Corresponding Sides च्या Squares च्या ratio इतके असते! 3D टायल्स पहा: Side k=3 पट केल्यास 3² = 9 त्रिकोण आत बसतात!",
      en: "When two triangles are similar, the ratio of their areas equals the ratio of squares of their corresponding sides (A₁/A₂ = k²). See the 3D tiling: scaling sides by k=3 fits 3² = 9 unit triangles inside!",
    },
    formulas: [
      {
        latex:
          "\\triangle ABC \\sim \\triangle PQR \\implies \\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2} = \\frac{BC^2}{QR^2} = \\frac{AC^2}{PR^2}",
      },
      {
        latex:
          "\\text{Proof: } \\frac{BC \\cdot AD}{QR \\cdot PS} = \\frac{BC}{QR} \\times \\frac{AB}{PQ} = \\frac{BC^2}{QR^2}",
      },
    ],
    note: {
      mr: "हे प्रमेय बोर्डाच्या परीक्षेत ३ गुणांसाठी (3 Marks Proof) वारंवार विचारले जाते!",
      semi: "Board Proof Alert: हा Theorem 3 Marks साठी थेट सिद्ध करायला येतो!",
      en: "High-Yield Proof: Frequently asked as a 3-Mark theorem proof in SSC Board exams.",
    },
  },
  {
    id: "altitudes-medians-rule",
    linkedMode: "altitude-square",
    title: {
      mr: "पायरी २: उंची (Altitudes) व मध्यगांसाठीही वर्ग नियम!",
      semi: "Step 2: Square Rule Holds for Altitudes & Medians Too!",
      en: "Step 2: Extension to Corresponding Altitudes & Medians",
    },
    body: {
      mr: "फक्त बाजूच नव्हे, तर समरूप त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर हे त्यांच्या संगत उंची (AD, PS) किंवा मध्यगांच्या वर्गांच्या गुणोत्तराएवढेही असते (संकीर्ण १ Q6 मध्ये थेट वापर!).",
      semi: "जर बाजूंच्या ऐवजी उंची (Altitudes h₁, h₂) किंवा Medians दिल्या असतील, तरीही Area Ratio = h₁² / h₂² हेच सूत्र लागते!",
      en: "Because corresponding altitudes share the same scale ratio k as the sides, area ratios also equal the ratio of squares of corresponding altitudes (or medians).",
    },
    formulas: [
      {
        latex:
          "\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{h_1^2}{h_2^2} = \\frac{m_1^2}{m_2^2}",
      },
    ],
  },
  {
    id: "activity-set14-q7",
    linkedMode: "set14-q7",
    title: {
      mr: "पायरी ३: क्षेत्रफळ वजाबाकी ट्रिक (सरावसंच 1.4 Q7 कृती)",
      semi: "Step 3: Nested Triangle Minus Sub-Triangle (Set 1.4 Q7)",
      en: "Step 3: Finding Inscribed Quadrilateral Area by Subtraction",
    },
    body: {
      mr: "जेव्हा △FDE मध्ये PQ || DE असते, तेव्हा DP = x व PF = 2x धरून DF = 3x मिळते. मोठ्या △FDE च्या क्षेत्रफळातून लहान △FPQ चे क्षेत्रफळ वजा केले की चौकोन DPQE चे क्षेत्रफळ मिळते!",
      semi: "PF = 2x आणि DP = x ⇒ मोठी बाजू DF = 3x! म्हणून △FDE : △FPQ = 9 : 4. शेवटी A(□DPQE) = A(△FDE) − A(△FPQ) करा!",
      en: "With PF = 2x and DP = x, full side DF = 3x. Since △FDE ~ △FPQ, A(△FDE) = (9/4)·A(△FPQ), then subtract A(△FPQ) to get A(□DPQE) = 25 units.",
    },
    formulas: [
      {
        latex:
          "\\frac{A(\\triangle FDE)}{A(\\triangle FPQ)} = \\frac{DF^2}{PF^2} = \\frac{(3x)^2}{(2x)^2} = \\frac{9}{4}",
      },
      {
        latex: "A(\\square DPQE) = 45 - 20 = 25\\text{ sq.units}",
      },
    ],
  },
  {
    id: "trapezium-master-trick",
    linkedMode: "ps1-trapezium",
    title: {
      mr: "पायरी ४: समलंब चौकोन (Trapezium) व संकीर्ण प्रश्नसंग्रह ट्रिक्स",
      semi: "Step 4: Trapezium Diagonals & Problem Set 1 (Q2–Q13★)",
      en: "Step 4: Trapezium Similarity & Board Star Problems",
    },
    body: {
      mr: "समलंब चौकोन ABCD मध्ये AB || CD असेल तर कर्ण छेदल्यावर △APB ~ △CPD (AA कसोटी) मिळतात आणि त्यावरून एकतर बाजूंचे गुणोत्तर (Q11) किंवा क्षेत्रफळ गुणोत्तर (उदा. 3: AB²/CD²) मिळते!",
      semi: "Trapezium मध्ये AB || CD वरून Alternate Angles + Vertically Opposite Angles वापरून AA कसोटी लावा; लगेच गुणोत्तर व क्षेत्रफळ सुटते!",
      en: "In trapezium ABCD with AB || CD, diagonals form △APB ~ △CPD (AA test), unlocking both ratio proofs (PS 1 Q11) and squared-side area proofs (Ex. 3).",
    },
    formulas: [
      {
        latex:
          "\\triangle APB \\sim \\triangle CPD \\;(\\text{AA}) \\implies \\frac{A(\\triangle APB)}{A(\\triangle CPD)} = \\frac{AB^2}{CD^2}",
      },
    ],
  },
];

export const SIMILARITY_M4_PROBLEMS: SimilarAreasProblem[] = [
  // ================= PRACTICE SET 1.4 (Q1–Q7, Page 25) =================
  {
    id: "ps14-q1",
    code: "1.4 • Q1",
    category: "ps14",
    marks: 2,
    presetMode: "sides-square",
    presetK: 3,
    prompt: {
      mr: "सरावसंच 1.4 (1): दोन समरूप त्रिकोणांच्या संगत बाजूंचे गुणोत्तर 3 : 5 आहे, तर त्यांच्या क्षेत्रफळांचे गुणोत्तर काढा.",
      semi: "Set 1.4 Q1: Ratio of corresponding sides is 3 : 5 → Find ratio of areas.",
      en: "Ratio of corresponding sides of similar triangles is 3 : 5; find the ratio of their areas.",
    },
    statementLatex: "\\frac{s_1}{s_2} = \\frac{3}{5},\\quad \\triangle_1 \\sim \\triangle_2",
    steps: [
      {
        hint: {
          mr: "पायरी १: समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयानुसार A₁/A₂ = s₁²/s₂².",
          semi: "Step 1: By theorem of areas of similar triangles, A₁/A₂ = s₁²/s₂².",
          en: "By the theorem of areas of similar triangles: A₁/A₂ = s₁²/s₂².",
        },
        latex: "\\frac{A_1}{A_2} = \\frac{3^2}{5^2} = \\frac{9}{25}",
      },
    ],
    answerLatex: "\\text{Ratio of areas} = 9 : 25",
  },
  {
    id: "ps14-q2",
    code: "1.4 • Q2 Act.",
    category: "ps14",
    marks: 2,
    presetMode: "sides-square",
    presetK: 3,
    prompt: {
      mr: "सरावसंच 1.4 (2) कृती: जर △ABC ~ △PQR आणि AB : PQ = 2 : 3 तर चौकटी भरा.",
      semi: "Set 1.4 Q2 Activity: △ABC ~ △PQR, AB : PQ = 2 : 3 ⇒ Fill boxes.",
      en: "If △ABC ~ △PQR and AB : PQ = 2 : 3, fill in the blanks.",
    },
    statementLatex: "\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{\\square} = \\frac{2^2}{3^2} = \\square",
    steps: [
      {
        hint: {
          mr: "पायरी १: संगत बाजू PQ चा वर्ग (PQ²) लिहा आणि 2²/3² = 4/9 मिळवा.",
          semi: "Step 1: First box = PQ², final box = 4/9.",
          en: "Denominator square is PQ² and 2²/3² simplifies to 4/9.",
        },
        latex: "\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{\\boxed{PQ^2}} = \\frac{2^2}{3^2} = \\boxed{\\frac{4}{9}}",
      },
    ],
    answerLatex: "\\boxed{PQ^2},\\; \\boxed{\\frac{4}{9}}",
  },
  {
    id: "ps14-q3",
    code: "1.4 • Q3 Act.",
    category: "ps14",
    marks: 2,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "सरावसंच 1.4 (3) कृती: △ABC ~ △PQR, A(△ABC) = 80, A(△PQR) = 125 तर चौकटी भरा.",
      semi: "Set 1.4 Q3 Activity: A(△ABC)=80, A(△PQR)=125 ⇒ Find AB/PQ.",
      en: "If △ABC ~ △PQR, A(△ABC)=80, A(△PQR)=125, fill in the blanks for AB/PQ.",
    },
    statementLatex: "\\frac{A(\\triangle ABC)}{A(\\triangle \\square)} = \\frac{80}{125} \\implies \\frac{AB}{PQ} = \\square",
    steps: [
      {
        hint: {
          mr: "पायरी १: 80/125 ला 5 ने भाग देऊन 16/25 मिळते (पहिली चौकट PQR).",
          semi: "Step 1: First box = PQR; 80/125 = 16/25.",
          en: "First blank is PQR; simplifying 80/125 by 5 gives 16/25.",
        },
        latex: "\\frac{A(\\triangle ABC)}{A(\\triangle \\boxed{PQR})} = \\frac{80}{125} = \\frac{16}{25}",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही बाजूंचे वर्गमूळ घेऊन AB/PQ = 4/5 मिळते.",
          semi: "Step 2: Square root ⇒ AB/PQ = 4/5!",
          en: "Taking square roots gives AB/PQ = 4/5.",
        },
        latex: "\\frac{AB^2}{PQ^2} = \\frac{16}{25} \\implies \\frac{AB}{PQ} = \\boxed{\\frac{4}{5}}",
      },
    ],
    answerLatex: "\\boxed{A(\\triangle PQR)},\\; \\boxed{\\frac{16}{25}},\\; \\boxed{\\frac{4}{5}}",
  },
  {
    id: "ps14-q4",
    code: "1.4 • Q4",
    category: "ps14",
    marks: 2,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "सरावसंच 1.4 (4): △LMN ~ △PQR, 9 × A(△PQR) = 16 × A(△LMN). जर QR = 20 तर MN काढा.",
      semi: "Set 1.4 Q4: 9·A(△PQR) = 16·A(△LMN), QR = 20 → Find MN.",
      en: "△LMN ~ △PQR, 9 × A(△PQR) = 16 × A(△LMN). If QR = 20, find MN.",
    },
    statementLatex: "9 \\cdot A(\\triangle PQR) = 16 \\cdot A(\\triangle LMN),\\; QR = 20",
    steps: [
      {
        hint: {
          mr: "पायरी १: गुणोत्तर रूपात मांडा: A(△LMN)/A(△PQR) = 9/16.",
          semi: "Step 1: Rearrange ratio: A(△LMN)/A(△PQR) = 9/16.",
          en: "Rearranging: A(△LMN) / A(△PQR) = 9/16.",
        },
        latex: "\\frac{A(\\triangle LMN)}{A(\\triangle PQR)} = \\frac{9}{16} = \\frac{MN^2}{QR^2}",
      },
      {
        hint: {
          mr: "पायरी २: वर्गमूळ घ्या: MN/QR = 3/4 ⇒ MN/20 = 3/4 ⇒ MN = 15.",
          semi: "Step 2: Take square root: MN/20 = 3/4 ⇒ MN = 15.",
          en: "Taking square roots: MN/20 = 3/4 ⇒ MN = 15.",
        },
        latex: "\\frac{MN}{20} = \\frac{3}{4} \\implies MN = \\frac{3 \\times 20}{4} = 15",
      },
    ],
    answerLatex: "MN = 15",
  },
  {
    id: "ps14-q5",
    code: "1.4 • Q5",
    category: "ps14",
    marks: 2,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "सरावसंच 1.4 (5): दोन समरूप त्रिकोणांची क्षेत्रफळे 225 चौसेमी व 81 चौसेमी आहेत. लहान त्रिकोणाची बाजू 12 सेमी तर मोठ्याची संगत बाजू काढा.",
      semi: "Set 1.4 Q5: Areas = 225 & 81 sq.cm, smaller side = 12 cm → Bigger side?",
      en: "Areas of two similar triangles are 225 sq.cm and 81 sq.cm. If a side of the smaller is 12 cm, find corresponding side of the bigger triangle.",
    },
    statementLatex: "\\frac{A_1}{A_2} = \\frac{225}{81},\\; s_2 = 12\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: A₁/A₂ = s₁²/s₂² वरून 225/81 = s₁²/12².",
          semi: "Step 1: Set 225/81 = s₁²/12².",
          en: "Apply theorem: 225/81 = s₁²/12².",
        },
        latex: "\\frac{225}{81} = \\frac{s_1^2}{12^2}",
      },
      {
        hint: {
          mr: "पायरी २: वर्गमूळ घ्या: 15/9 = s₁/12 ⇒ s₁ = (15×12)/9 = 20 सेमी.",
          semi: "Step 2: Square root: 15/9 = s₁/12 ⇒ s₁ = 20 cm.",
          en: "Square root: 15/9 = s₁/12 ⇒ s₁ = (5/3)×12 = 20 cm.",
        },
        latex: "\\frac{15}{9} = \\frac{s_1}{12} \\implies s_1 = \\frac{5 \\times 12}{3} = 20\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Bigger side} = 20\\text{ cm}",
  },
  {
    id: "ps14-q6",
    code: "1.4 • Q6",
    category: "ps14",
    marks: 2,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "सरावसंच 1.4 (6): △ABC व △DEF समभुज त्रिकोण आहेत. A(△ABC) : A(△DEF) = 1 : 2 आणि AB = 4 तर DE काढा.",
      semi: "Set 1.4 Q6: Equilateral triangles, Areas 1 : 2, AB = 4 → Find DE.",
      en: "△ABC and △DEF are equilateral triangles. A(△ABC) : A(△DEF) = 1 : 2 and AB = 4; find DE.",
    },
    statementLatex: "A(\\triangle ABC):A(\\triangle DEF)=1:2,\\; AB=4",
    steps: [
      {
        hint: {
          mr: "पायरी १: सर्व समभुज त्रिकोण (प्रत्येक कोन 60°) AAA ने समरूप असतात!",
          semi: "Step 1: All equilateral triangles are similar (each angle 60°).",
          en: "All equilateral triangles are similar (all angles 60°, AAA test).",
        },
        latex: "\\frac{A(\\triangle ABC)}{A(\\triangle DEF)} = \\frac{AB^2}{DE^2} \\implies \\frac{1}{2} = \\frac{4^2}{DE^2}",
      },
      {
        hint: {
          mr: "पायरी २: DE² = 16 × 2 = 32 ⇒ DE = 4√2.",
          semi: "Step 2: DE² = 32 ⇒ DE = 4√2.",
          en: "DE² = 32 ⇒ DE = √32 = 4√2.",
        },
        latex: "DE^2 = 32 \\implies DE = 4\\sqrt{2}",
      },
    ],
    answerLatex: "DE = 4\\sqrt{2}",
  },
  {
    id: "ps14-q7",
    code: "1.4 • Q7★ Act.",
    category: "ps14",
    marks: 3,
    presetMode: "set14-q7",
    presetK: 3,
    prompt: {
      mr: "सरावसंच 1.4 (7) कृती (Fig. 1.66): PQ || DE, A(△PQF) = 20 एकक, PF = 2DP तर A(□DPQE) काढा.",
      semi: "Set 1.4 Q7 Activity (Fig. 1.66): PQ || DE, A(△PQF)=20, PF = 2DP → Find A(□DPQE).",
      en: "In Fig. 1.66, seg PQ || seg DE, A(△PQF) = 20 units, PF = 2 DP. Complete activity to find A(□DPQE).",
    },
    statementLatex: "DP = x,\\; PF = 2x,\\; A(\\triangle PQF) = 20",
    steps: [
      {
        hint: {
          mr: "पायरी १: DF = DP + PF = x + 2x = 3x. △FDE ~ △FPQ (संगत कोन ∠FPQ, ∠FQP ⇒ AA कसोटी).",
          semi: "Step 1: DF = DP + PF = x + 2x = 3x; △FDE ~ △FPQ (AA test via ∠FPQ, ∠FQP).",
          en: "DF = DP + PF = x + 2x = 3x. △FDE ~ △FPQ by AA test (corr. angles ∠FPQ, ∠FQP).",
        },
        latex: "DF = x + 2x = 3x,\\quad \\frac{A(\\triangle FDE)}{A(\\triangle FPQ)} = \\frac{DF^2}{PF^2} = \\frac{9}{4}",
      },
      {
        hint: {
          mr: "पायरी २: A(△FDE) = (9/4) × 20 = 45; म्हणून A(□DPQE) = 45 − 20 = 25!",
          semi: "Step 2: A(△FDE) = (9/4)×20 = 45; A(□DPQE) = 45 − 20 = 25!",
          en: "A(△FDE) = (9/4)×20 = 45 sq.units ⇒ A(□DPQE) = 45 − 20 = 25 sq.units.",
        },
        latex: "A(\\square DPQE) = 45 - 20 = 25\\text{ sq.units}",
      },
    ],
    answerLatex: "A(\\square DPQE) = 25\\text{ sq.units}",
  },

  // ================= PROBLEM SET 1 (Q2–Q13★, Pages 27–29) =================
  {
    id: "ps1-q2",
    code: "PS1 • Q2",
    category: "ps1",
    marks: 3,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q2: △ABC मध्ये B-D-C आणि BD = 7, BC = 20 तर (1) A(△ABD)/A(△ADC), (2) A(△ABD)/A(△ABC), (3) A(△ADC)/A(△ABC) काढा.",
      semi: "Problem Set 1 Q2: B-D-C, BD=7, BC=20 → Find all 3 area ratios.",
      en: "In △ABC, B-D-C and BD = 7, BC = 20. Find (1) A(△ABD)/A(△ADC), (2) A(△ABD)/A(△ABC), (3) A(△ADC)/A(△ABC).",
    },
    statementLatex: "DC = BC - BD = 20 - 7 = 13",
    steps: [
      {
        hint: {
          mr: "पायरी १: या तीनही त्रिकोणांचा शिरोबिंदू A सामाईक व पाया एकाच BC रेषेवर असल्याने त्यांची उंची समान आहे!",
          semi: "Step 1: Common vertex A & collinear bases ⇒ Equal Heights ⇒ Ratio = Bases ratio!",
          en: "Common vertex A on line B-D-C ⇒ all three triangles have equal height ⇒ area ratio = base ratio.",
        },
        latex: "(1)\\; \\frac{A(\\triangle ABD)}{A(\\triangle ADC)} = \\frac{BD}{DC} = \\frac{7}{13}",
      },
      {
        hint: {
          mr: "पायरी २: उरलेली दोन्ही गुणोत्तरे BD/BC = 7/20 आणि DC/BC = 13/20.",
          semi: "Step 2: Remaining two ratios: 7/20 and 13/20.",
          en: "And using BC = 20: BD/BC = 7/20, DC/BC = 13/20.",
        },
        latex: "(2)\\; \\frac{7}{20},\\qquad (3)\\; \\frac{13}{20}",
      },
    ],
    answerLatex: "\\frac{7}{13},\\; \\frac{7}{20},\\; \\frac{13}{20}",
  },
  {
    id: "ps1-q3",
    code: "PS1 • Q3",
    category: "ps1",
    marks: 2,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q3: समान उंचीच्या दोन त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर 2 : 3 आहे. लहान पाया 6 सेमी तर मोठा पाया किती?",
      semi: "Problem Set 1 Q3: Equal heights, area ratio 2 : 3, small base 6 cm → Bigger base?",
      en: "Ratio of areas of two triangles with equal heights is 2 : 3. If base of the smaller is 6 cm, find base of the bigger triangle.",
    },
    statementLatex: "\\frac{A_1}{A_2} = \\frac{2}{3} = \\frac{b_1}{b_2},\\; b_1 = 6\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: समान उंची असल्याने क्षेत्रफळ गुणोत्तर = पायांचे गुणोत्तर: 2/3 = 6/b₂.",
          semi: "Step 1: Equal heights ⇒ b₁/b₂ = 2/3 ⇒ 6/b₂ = 2/3.",
          en: "Equal heights ⇒ area ratio equals base ratio: 2/3 = 6/b₂.",
        },
        latex: "\\frac{2}{3} = \\frac{6}{b_2} \\implies b_2 = \\frac{18}{2} = 9\\text{ cm}",
      },
    ],
    answerLatex: "b_2 = 9\\text{ cm}",
  },
  {
    id: "ps1-q4",
    code: "PS1 • Q4",
    category: "ps1",
    marks: 2,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q4 (Fig. 1.73): ∠ABC = ∠DCB = 90°, AB = 6, DC = 8 तर A(△ABC)/A(△DCB) काढा.",
      semi: "Problem Set 1 Q4 (Fig. 1.73): Common base BC, AB = 6, DC = 8 → Find Area Ratio.",
      en: "In Fig. 1.73, ∠ABC = ∠DCB = 90°, AB = 6, DC = 8. Find A(△ABC)/A(△DCB).",
    },
    statementLatex: "\\text{Common base } BC,\\; h_1 = AB = 6,\\; h_2 = DC = 8",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC व △DCB यांचा पाया BC समान असल्याने A₁/A₂ = AB/DC = 6/8 = 3/4.",
          semi: "Step 1: Common base BC ⇒ Ratio = AB/DC = 6/8 = 3/4.",
          en: "Triangles share base BC ⇒ A(△ABC)/A(△DCB) = AB/DC = 6/8 = 3/4.",
        },
        latex: "\\frac{A(\\triangle ABC)}{A(\\triangle DCB)} = \\frac{6}{8} = \\frac{3}{4}",
      },
    ],
    answerLatex: "\\frac{A(\\triangle ABC)}{A(\\triangle DCB)} = \\frac{3}{4}",
  },
  {
    id: "ps1-q5",
    code: "PS1 • Q5",
    category: "ps1",
    marks: 2,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q5 (Fig. 1.74): PM = 10 सेमी, A(△PQS) = 100 चौसेमी, A(△QRS) = 110 चौसेमी तर NR काढा.",
      semi: "Problem Set 1 Q5 (Fig. 1.74): Common base QS, PM=10, Areas 100 & 110 → Find NR.",
      en: "In Fig. 1.74, PM = 10 cm, A(△PQS) = 100 sq.cm, A(△QRS) = 110 sq.cm. Find NR.",
    },
    statementLatex: "\\text{Common base } QS,\\; PM = 10\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: △PQS व △QRS चा पाया QS समान आहे, म्हणून A(△PQS)/A(△QRS) = PM/NR.",
          semi: "Step 1: Equal base QS ⇒ 100/110 = 10/NR.",
          en: "Common base QS ⇒ A(△PQS)/A(△QRS) = PM/NR.",
        },
        latex: "\\frac{100}{110} = \\frac{10}{NR} \\implies NR = \\frac{10 \\times 110}{100} = 11\\text{ cm}",
      },
    ],
    answerLatex: "NR = 11\\text{ cm}",
  },
  {
    id: "ps1-q6",
    code: "PS1 • Q6",
    category: "ps1",
    marks: 2,
    presetMode: "altitude-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q6: △MNT ~ △QRS. T मधून काढलेल्या शिरोलंबाची लांबी 5 व S मधून काढलेल्या शिरोलंबाची लांबी 9 आहे तर A(△MNT)/A(△QRS) काढा.",
      semi: "Problem Set 1 Q6: △MNT ~ △QRS, Altitudes 5 and 9 → Find Area Ratio.",
      en: "△MNT ~ △QRS. Length of altitude from T is 5 and from S is 9. Find A(△MNT)/A(△QRS).",
    },
    statementLatex: "\\triangle MNT \\sim \\triangle QRS,\\; h_1 = 5,\\; h_2 = 9",
    steps: [
      {
        hint: {
          mr: "पायरी १: समरूप त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर संगत उंचींच्या वर्गांच्या प्रमाणात असते!",
          semi: "Step 1: Area ratio = ratio of squares of corresponding altitudes = 5²/9²!",
          en: "Ratio of areas of similar triangles equals squares of their corresponding altitudes.",
        },
        latex: "\\frac{A(\\triangle MNT)}{A(\\triangle QRS)} = \\frac{5^2}{9^2} = \\frac{25}{81}",
      },
    ],
    answerLatex: "\\frac{A(\\triangle MNT)}{A(\\triangle QRS)} = \\frac{25}{81}",
  },
  {
    id: "ps1-q7",
    code: "PS1 • Q7",
    category: "ps1",
    marks: 2,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q7 (Fig. 1.75): A-D-C, B-E-C, DE || AB. AD = 5, DC = 3, BC = 6.4 तर BE (x) काढा.",
      semi: "Problem Set 1 Q7 (Fig. 1.75): DE || AB, AD=5, DC=3, BC=6.4 → Find BE.",
      en: "In Fig. 1.75, DE || side AB. If AD = 5, DC = 3, BC = 6.4, find BE.",
    },
    statementLatex: "\\text{Let } BE = x \\implies EC = 6.4 - x",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC मध्ये DE || AB म्हणून BPT नुसार AD/DC = BE/EC.",
          semi: "Step 1: By BPT: AD/DC = BE/EC ⇒ 5/3 = x/(6.4 − x).",
          en: "By BPT in △ABC: AD/DC = BE/EC ⇒ 5/3 = x / (6.4 − x).",
        },
        latex: "\\frac{5}{3} = \\frac{x}{6.4 - x} \\implies 3x = 32 - 5x",
      },
      {
        hint: {
          mr: "पायरी २: 8x = 32 ⇒ BE = 4.",
          semi: "Step 2: 8x = 32 ⇒ x = 4.",
          en: "8x = 32 ⇒ x = BE = 4.",
        },
        latex: "8x = 32 \\implies BE = 4",
      },
    ],
    answerLatex: "BE = 4",
  },
  {
    id: "ps1-q8",
    code: "PS1 • Q8",
    category: "ps1",
    marks: 3,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q8 (Fig. 1.76): PA, QB, RC, SD हे AD वर लंब आहेत. AB = 60, BC = 70, CD = 80, PS = 280 तर PQ, QR व RS काढा.",
      semi: "Problem Set 1 Q8: Perpendiculars (3+ Parallels): AB=60, BC=70, CD=80, PS=280 → PQ, QR, RS.",
      en: "In Fig. 1.76, PA, QB, RC, SD ⊥ AD. AB=60, BC=70, CD=80, PS=280. Find PQ, QR and RS.",
    },
    statementLatex: "PA \\parallel QB \\parallel RC \\parallel SD,\\; AD = 60 + 70 + 80 = 210",
    steps: [
      {
        hint: {
          mr: "पायरी १: चार समांतर रेषांच्या अंतरछेद गुणधर्मानुसार PQ : QR : RS = AB : BC : CD = 60 : 70 : 80 = 6 : 7 : 8.",
          semi: "Step 1: Parallel lines intercept property: PQ/AB = QR/BC = RS/CD = PS/AD = 280/210 = 4/3!",
          en: "By parallel line intercepts: PQ/AB = QR/BC = RS/CD = PS/AD = 280/210 = 4/3.",
        },
        latex: "\\frac{PQ}{60} = \\frac{QR}{70} = \\frac{RS}{80} = \\frac{280}{210} = \\frac{4}{3}",
      },
      {
        hint: {
          mr: "पायरी २: आता प्रत्येक अंतरास 4/3 ने गुणा: PQ = 80, QR = 280/3, RS = 320/3.",
          semi: "Step 2: Multiply each by 4/3: PQ = 80, QR = 280/3 (93.33), RS = 320/3 (106.67).",
          en: "PQ = 60×(4/3) = 80, QR = 70×(4/3) = 280/3, RS = 80×(4/3) = 320/3.",
        },
        latex: "PQ = 80,\\; QR = \\frac{280}{3},\\; RS = \\frac{320}{3}",
      },
    ],
    answerLatex: "PQ = 80,\\; QR = \\frac{280}{3},\\; RS = \\frac{320}{3}",
  },
  {
    id: "ps1-q9",
    code: "PS1 • Q9 Act.",
    category: "ps1",
    marks: 3,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q9 कृती (Fig. 1.77): △PQR मध्ये PM मध्यगा, MX व MY हे अनुक्रमे ∠PMQ व ∠PMR चे दुभाजक आहेत. सिद्ध करा XY || QR.",
      semi: "Problem Set 1 Q9 Activity: Median PM + Angle Bisectors MX, MY ⇒ Prove XY || QR.",
      en: "In △PQR, PM is median. Bisectors of ∠PMQ & ∠PMR meet PQ, PR at X, Y. Complete proof XY || QR.",
    },
    statementLatex: "\\frac{MP}{MQ} = \\frac{PX}{XQ},\\; \\frac{MP}{MR} = \\frac{PY}{YR},\\; MQ = MR",
    steps: [
      {
        hint: {
          mr: "पायरी १: △PMQ मध्ये कोनदुभाजक प्रमेय: MP/MQ = PX/XQ; आणि △PMR मध्ये MP/MR = PY/YR.",
          semi: "Step 1: Angle Bisector Theorem in both sub-triangles gives PX/XQ and PY/YR.",
          en: "By Angle Bisector Theorem: MP/MQ = PX/XQ and MP/MR = PY/YR.",
        },
        latex: "\\frac{MP}{MQ} = \\frac{PX}{XQ} \\;(I),\\qquad \\frac{MP}{MR} = \\frac{PY}{YR} \\;(II)",
      },
      {
        hint: {
          mr: "पायरी २: MQ = MR (मध्यबिंदू M) म्हणून PX/XQ = PY/YR ⇒ BPT व्यत्यासाने XY || QR!",
          semi: "Step 2: Since MQ = MR, PX/XQ = PY/YR ⇒ XY || QR by Converse of BPT!",
          en: "Since MQ = MR, PX/XQ = PY/YR ⇒ XY || QR by converse of BPT.",
        },
        latex: "\\frac{PX}{XQ} = \\frac{PY}{YR} \\implies \\text{seg } XY \\parallel \\text{side } QR",
      },
    ],
    answerLatex: "\\text{Proved: seg } XY \\parallel \\text{side } QR",
  },
  {
    id: "ps1-q10",
    code: "PS1 • Q10★",
    category: "ps1",
    marks: 3,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q10★ (Fig. 1.78): △ABC च्या ∠B व ∠C चे दुभाजक X मध्ये छेदतात. रेषा AX ही BC ला Y मध्ये छेदते. AB = 5, AC = 4, BC = 6 तर AX/XY काढा.",
      semi: "Problem Set 1 Q10★ (HOTS): Bisectors of ∠B & ∠C meet at X on AY. AB=5, AC=4, BC=6 → AX/XY.",
      en: "Bisectors of ∠B and ∠C intersect at X; line AX meets BC at Y. If AB=5, AC=4, BC=6, find AX/XY.",
    },
    statementLatex: "AB = 5,\\; AC = 4,\\; BC = 6,\\quad BY + YC = BC = 6",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABY मध्ये किरण BX दुभाजक म्हणून AX/XY = AB/BY; तसेच △ACY मध्ये CX दुभाजक म्हणून AX/XY = AC/YC.",
          semi: "Step 1: Apply Angle Bisector Theorem twice: AX/XY = AB/BY and AX/XY = AC/YC!",
          en: "By Angle Bisector Theorem in △ABY and △ACY: AX/XY = AB/BY = AC/YC.",
        },
        latex: "\\frac{AX}{XY} = \\frac{AB}{BY} = \\frac{AC}{YC}",
      },
      {
        hint: {
          mr: "पायरी २: समान गुणोत्तरांच्या प्रमेयावरून: AX/XY = (AB + AC)/(BY + YC) = (5 + 4)/6 = 9/6 = 3/2!",
          semi: "Step 2: By Theorem on Equal Ratios: (AB+AC)/(BY+YC) = (5+4)/6 = 9/6 = 3/2!",
          en: "By theorem on equal ratios: AX/XY = (AB + AC)/(BY + YC) = (5 + 4)/6 = 9/6 = 3/2.",
        },
        latex: "\\frac{AX}{XY} = \\frac{AB + AC}{BY + YC} = \\frac{5 + 4}{6} = \\frac{9}{6} = \\frac{3}{2}",
      },
    ],
    answerLatex: "\\frac{AX}{XY} = \\frac{3}{2}",
  },
  {
    id: "ps1-q11",
    code: "PS1 • Q11",
    category: "ps1",
    marks: 3,
    presetMode: "ps1-trapezium",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q11 (Fig. 1.79): □ABCD मध्ये AD || BC. कर्ण AC व BD बिंदू P मध्ये छेदतात तर दाखवा AP/PD = PC/BP.",
      semi: "Problem Set 1 Q11: ABCD with AD || BC, diagonals meet at P ⇒ Show AP/PD = PC/BP.",
      en: "In □ABCD, seg AD || seg BC. Diagonals AC and BD intersect at P. Show that AP/PD = PC/BP.",
    },
    statementLatex: "\\text{seg } AD \\parallel \\text{seg } BC \\;(\\text{AA Similarity})",
    steps: [
      {
        hint: {
          mr: "पायरी १: △APD व △CPB मध्ये ∠PAD ≅ ∠PCB (व्युत्क्रम कोन) आणि ∠APD ≅ ∠CPB (विरुद्ध कोन) ⇒ AA कसोटीने समरूप.",
          semi: "Step 1: Alternate + Vertically Opposite angles ⇒ △APD ~ △CPB (AA test).",
          en: "In △APD and △CPB: alternate ∠PAD ≅ ∠PCB & opposite ∠APD ≅ ∠CPB ⇒ △APD ~ △CPB (AA test).",
        },
        latex: "\\triangle APD \\sim \\triangle CPB \\implies \\frac{AP}{PC} = \\frac{PD}{BP}",
      },
      {
        hint: {
          mr: "पायरी २: एकांतर क्रियेने (Alternendo) AP/PD = PC/BP सिद्ध!",
          semi: "Step 2: By Alternendo: AP/PD = PC/BP!",
          en: "By alternendo: AP/PD = PC/BP.",
        },
        latex: "\\frac{AP}{PD} = \\frac{PC}{BP} \\;(\\text{Alternendo})",
      },
    ],
    answerLatex: "\\text{Proved: } \\frac{AP}{PD} = \\frac{PC}{BP}",
  },
  {
    id: "ps1-q12",
    code: "PS1 • Q12 Act.",
    category: "ps1",
    marks: 3,
    presetMode: "set14-q7",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q12 कृती (Fig. 1.80): XY || AC, 2AX = 3BX आणि XY = 9 तर कृती पूर्ण करून AC काढा.",
      semi: "Problem Set 1 Q12 Activity: XY || AC, 2AX = 3BX, XY = 9 → Find AC.",
      en: "In Fig. 1.80, XY || seg AC, 2AX = 3BX and XY = 9. Complete activity to find AC.",
    },
    statementLatex: "\\frac{AX}{BX} = \\frac{3}{2},\\; XY = 9",
    steps: [
      {
        hint: {
          mr: "पायरी १: योग क्रियेने (Componendo): (AX+BX)/BX = (3+2)/2 = 5/2 ⇒ AB/BX = 5/2.",
          semi: "Step 1: Componendo ⇒ AB/BX = (3+2)/2 = 5/2.",
          en: "By componendo: (AX+BX)/BX = (3+2)/2 ⇒ AB/BX = 5/2.",
        },
        latex: "\\frac{AB}{BX} = \\frac{5}{2} \\;(I)",
      },
      {
        hint: {
          mr: "पायरी २: △BCA ~ △BYX (AA कसोटी) ⇒ BA/BX = AC/XY ⇒ 5/2 = AC/9 ⇒ AC = 22.5 (टीप: पुस्तकातील उत्तरसूचीत पान १६४ वर 5/3 व 15 हा छपाई दोष आहे; गणिताने 5/2 वरून 22.5 हेच अचूक उत्तर येते).",
          semi: "Step 2: △BCA ~ △BYX (AA) ⇒ 5/2 = AC/9 ⇒ AC = 45/2 = 22.5! (Note: Balbharati p.164 key misprints 5/3 ⇒ 15; mathematically (3+2)/2 = 5/2 gives 22.5).",
          en: "△BCA ~ △BYX (AA test) ⇒ 5/2 = AC/9 ⇒ AC = 22.5 (Note: back-of-book p.164 misprints 5/3 ⇒ 15).",
        },
        latex: "\\frac{5}{2} = \\frac{AC}{9} \\implies AC = 22.5",
      },
    ],
    answerLatex: "AC = 22.5\\;(\\text{Book key misprint: } 15)",
  },
  {
    id: "ps1-q13",
    code: "PS1 • Q13★",
    category: "ps1",
    marks: 4,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "संकीर्ण 1 Q13★ (Fig. 1.81): △ABC मध्ये ∠A = 90° असून चौरस DEFG चे शिरोबिंदू बाजूवर आहेत. सिद्ध करा DE² = BD × EC.",
      semi: "Problem Set 1 Q13★ (4 Marks HOTS): Square DEFG inside right △ABC (∠A=90°) ⇒ Prove DE² = BD × EC.",
      en: "In Fig. 1.81, vertices of square DEFG lie on sides of △ABC with ∠A = 90°. Prove that DE² = BD × EC.",
    },
    statementLatex: "\\square DEFG \\text{ is a square } \\implies GD = FE = DE,\\; \\angle A = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC मध्ये ∠A = 90° असल्याने ∠B + ∠C = 90°. तसेच काटकोन △GDB मध्ये ∠B + ∠BGD = 90° ⇒ ∠BGD = ∠C.",
          semi: "Step 1: Both ∠B+∠C=90° and ∠B+∠BGD=90° give ∠BGD = ∠C!",
          en: "In right △ABC, ∠B + ∠C = 90°; in right △GBD, ∠B + ∠BGD = 90° ⇒ ∠BGD ≅ ∠C.",
        },
        latex: "\\angle GBD + \\angle BGD = 90^\\circ = \\angle B + \\angle C \\implies \\angle BGD \\cong \\angle C",
      },
      {
        hint: {
          mr: "पायरी २: △GBD ~ △CFE (AA कसोटी: प्रत्येकी 90° कोन + ∠BGD≅∠C) ⇒ GD/EC = BD/FE; आणि GD = FE = DE ⇒ DE² = BD × EC!",
          semi: "Step 2: △GBD ~ △CFE (AA) ⇒ GD/EC = BD/FE; sub GD=FE=DE ⇒ DE² = BD × EC!",
          en: "△GBD ~ △CFE (AA test) ⇒ GD/EC = BD/FE. Since GD = FE = DE, DE² = BD × EC.",
        },
        latex: "\\frac{GD}{EC} = \\frac{BD}{FE} \\implies \\frac{DE}{EC} = \\frac{BD}{DE} \\implies DE^2 = BD \\times EC",
      },
    ],
    answerLatex: "\\text{Proved: } DE^2 = BD \\times EC",
  },

  // ================= SOLVED EXAMPLES (Pages 24) =================
  {
    id: "m4-ex1",
    code: "Ex. 1 (p.24)",
    category: "examples",
    marks: 2,
    presetMode: "sides-square",
    presetK: 2,
    prompt: {
      mr: "उदा. (1) पान 24: △ABC ~ △PQR, A(△ABC) = 16, A(△PQR) = 25 तर गुणोत्तर AB/PQ काढा.",
      semi: "Solved Ex. 1 (Page 24): A(△ABC)=16, A(△PQR)=25 → Find AB/PQ.",
      en: "△ABC ~ △PQR, A(△ABC) = 16, A(△PQR) = 25; find AB/PQ.",
    },
    statementLatex: "\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{16}{25} = \\frac{AB^2}{PQ^2}",
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गमूळ घ्या ⇒ AB/PQ = 4/5.",
          semi: "Step 1: Taking square roots ⇒ AB/PQ = 4/5.",
          en: "Taking square roots on both sides ⇒ AB/PQ = 4/5.",
        },
        latex: "\\frac{AB}{PQ} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}",
      },
    ],
    answerLatex: "\\frac{AB}{PQ} = \\frac{4}{5}",
  },
  {
    id: "m4-ex2",
    code: "Ex. 2 (p.24)",
    category: "examples",
    marks: 2,
    presetMode: "sides-square",
    presetK: 3,
    prompt: {
      mr: "उदा. (2) पान 24: दोन समरूप त्रिकोणांच्या संगत बाजूंचे गुणोत्तर 2 : 5 आहे. लहान त्रिकोणाचे क्षेत्रफळ 64 चौसेमी तर मोठ्याचे क्षेत्रफळ काढा.",
      semi: "Solved Ex. 2 (Page 24): Side ratio 2:5, small area 64 → Big area?",
      en: "Side ratio of two similar triangles is 2 : 5; smaller area is 64 sq.cm. Find bigger area.",
    },
    statementLatex: "\\frac{64}{A_2} = \\frac{2^2}{5^2} = \\frac{4}{25}",
    steps: [
      {
        hint: {
          mr: "पायरी १: तिरकस गुणाकार: 4 × A₂ = 64 × 25 ⇒ A₂ = 16 × 25 = 400 चौसेमी.",
          semi: "Step 1: A₂ = (64 × 25) / 4 = 400 sq.cm.",
          en: "A₂ = (64 × 25) / 4 = 400 sq.cm.",
        },
        latex: "A_2 = \\frac{64 \\times 25}{4} = 400\\text{ sq.cm}",
      },
    ],
    answerLatex: "A(\\text{bigger } \\triangle) = 400\\text{ sq.cm}",
  },
  {
    id: "m4-ex3",
    code: "Ex. 3 (p.24)",
    category: "examples",
    marks: 3,
    presetMode: "ps1-trapezium",
    presetK: 2,
    prompt: {
      mr: "उदा. (3) पान 24 (Fig. 1.65): समलंब चौकोन ABCD मध्ये AB || CD, कर्ण P मध्ये छेदतात तर सिद्ध करा A(△APB)/A(△CPD) = AB²/CD².",
      semi: "Solved Ex. 3 (Page 24): Trapezium ABCD (AB || CD) ⇒ Prove A(△APB)/A(△CPD) = AB²/CD².",
      en: "In trapezium ABCD, AB || CD, diagonals intersect at P. Prove A(△APB)/A(△CPD) = AB²/CD².",
    },
    statementLatex: "AB \\parallel CD \\implies \\triangle APB \\sim \\triangle CPD",
    steps: [
      {
        hint: {
          mr: "पायरी १: व्युत्क्रम व विरुद्ध कोनांमुळे △APB ~ △CPD (AA कसोटी).",
          semi: "Step 1: Alternate + opposite angles ⇒ △APB ~ △CPD (AA test).",
          en: "By alternate and opposite angles: △APB ~ △CPD (AA test).",
        },
        latex: "\\angle PAB \\cong \\angle PCD,\\; \\angle APB \\cong \\angle CPD \\implies \\triangle APB \\sim \\triangle CPD",
      },
      {
        hint: {
          mr: "पायरी २: समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयावरून A(△APB)/A(△CPD) = AB²/CD².",
          semi: "Step 2: Apply theorem of areas of similar triangles.",
          en: "By theorem of areas of similar triangles, A(△APB)/A(△CPD) = AB²/CD².",
        },
        latex: "\\frac{A(\\triangle APB)}{A(\\triangle CPD)} = \\frac{AB^2}{CD^2}",
      },
    ],
    answerLatex: "\\frac{A(\\triangle APB)}{A(\\triangle CPD)} = \\frac{AB^2}{CD^2}",
  },
];

export const SIMILARITY_M4_QUIZ: TrigQuizQuestion[] = [
  {
    id: "sim4-q1",
    question: {
      mr: "△ABC व △DEF समभुज त्रिकोण असून A(△ABC) : A(△DEF) = 1 : 2 व AB = 4 असल्यास DE ची लांबी किती? (संकीर्ण 1 Q1(4))",
      semi: "Problem Set 1 Q1(4): Equilateral △s, Areas 1:2, AB = 4 ⇒ DE = ?",
      en: "Problem Set 1 Q1(4): △ABC & △DEF equilateral, Area ratio 1:2, AB = 4 ⇒ DE = ?",
    },
    options: [
      { label: "2√2", correct: false },
      { label: "4", correct: false },
      { label: "8", correct: false },
      { label: "4√2", correct: true },
    ],
    explanation: {
      mr: "1/2 = 4²/DE² ⇒ DE² = 32 ⇒ DE = 4√2!",
      semi: "1/2 = 16/DE² ⇒ DE² = 32 ⇒ DE = 4√2!",
      en: "1/2 = 4²/DE² ⇒ DE² = 32 ⇒ DE = 4√2.",
    },
    explanationLatex: "DE^2 = 16 \\times 2 = 32 \\implies DE = 4\\sqrt{2}",
  },
  {
    id: "sim4-q2",
    question: {
      mr: "आकृती 1.71 मध्ये XY || BC असल्यास खालीलपैकी सत्य विधान कोणते? (संकीर्ण 1 Q1(5))",
      semi: "Problem Set 1 Q1(5): XY || BC in △ABC ⇒ कोणते विधान सत्य?",
      en: "Problem Set 1 Q1(5): In △ABC, seg XY || seg BC. Which statement is true?",
    },
    options: [
      { label: "AB/AC = AX/AY", latex: "\\frac{AB}{AC} = \\frac{AX}{AY}", correct: true },
      { label: "AX/XB = AY/AC", latex: "\\frac{AX}{XB} = \\frac{AY}{AC}", correct: false },
      { label: "AX/YC = AY/XB", latex: "\\frac{AX}{YC} = \\frac{AY}{XB}", correct: false },
      { label: "AB/YC = AC/XB", latex: "\\frac{AB}{YC} = \\frac{AC}{XB}", correct: false },
    ],
    explanation: {
      mr: "△AXY ~ △ABC (AA कसोटी) म्हणून AB/AX = AC/AY ⇒ एकांतराने AB/AC = AX/AY सत्य आहे!",
      semi: "BPT ने AB/AC = AX/AY सत्य आहे!",
      en: "Since △ABC ~ △AXY (or via BPT + alternendo), AB/AC = AX/AY is true.",
    },
    explanationLatex: "\\frac{AB}{AX} = \\frac{AC}{AY} \\implies \\frac{AB}{AC} = \\frac{AX}{AY}",
  },
  {
    id: "sim4-q3",
    question: {
      mr: "दोन समरूप त्रिकोणांच्या बाजूंचे गुणोत्तर 3 : 5 तर त्यांच्या क्षेत्रफळांचे गुणोत्तर किती?",
      semi: "Set 1.4 Q1: Side ratio 3 : 5 ⇒ Area ratio?",
      en: "If corresponding sides of similar triangles are in ratio 3 : 5, ratio of their areas is:",
    },
    options: [
      { label: "9 : 25", correct: true },
      { label: "3 : 5", correct: false },
      { label: "6 : 10", correct: false },
      { label: "25 : 9", correct: false },
    ],
    explanation: {
      mr: "3² : 5² = 9 : 25!",
      semi: "Sides squared: 3²/5² = 9/25!",
      en: "(3/5)² = 9/25.",
    },
    explanationLatex: "\\frac{3^2}{5^2} = \\frac{9}{25}",
  },
  {
    id: "sim4-q4",
    question: {
      mr: "9·A(△PQR) = 16·A(△LMN) व QR = 20 असल्यास MN किती? (सरावसंच 1.4 Q4)",
      semi: "Set 1.4 Q4: 9·A(PQR) = 16·A(LMN), QR = 20 ⇒ MN = ?",
      en: "9·A(△PQR) = 16·A(△LMN) and QR = 20 ⇒ MN = ?",
    },
    options: [
      { label: "15", correct: true },
      { label: "12", correct: false },
      { label: "16", correct: false },
      { label: "26.7", correct: false },
    ],
    explanation: {
      mr: "A(LMN)/A(PQR) = 9/16 ⇒ MN/20 = 3/4 ⇒ MN = 15!",
      semi: "MN/20 = √(9/16) = 3/4 ⇒ MN = 15!",
      en: "MN/QR = √(9/16) = 3/4 ⇒ MN = (3/4)×20 = 15.",
    },
    explanationLatex: "MN = \\frac{3}{4} \\times 20 = 15",
  },
  {
    id: "sim4-q5",
    question: {
      mr: "समान उंचीच्या त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर 2 : 3 व लहान पाया 6 सेमी तर मोठा पाया किती?",
      semi: "PS1 Q3: Equal height areas 2:3, small base 6 ⇒ Big base = ?",
      en: "Equal-height triangles have area ratio 2 : 3; smaller base is 6 cm. Bigger base is:",
    },
    options: [
      { label: "9 cm", correct: true },
      { label: "4 cm", correct: false },
      { label: "12 cm", correct: false },
      { label: "13.5 cm", correct: false },
    ],
    explanation: {
      mr: "समान उंची ⇒ वर्ग होत नाही! 2/3 = 6/b₂ ⇒ b₂ = 9 सेमी.",
      semi: "Equal height मध्ये square होत नाही! 2/3 = 6/x ⇒ x = 9 cm!",
      en: "Equal height (not necessarily similar!) ⇒ 2/3 = 6/b₂ ⇒ b₂ = 9 cm.",
    },
    explanationLatex: "\\frac{2}{3} = \\frac{6}{b_2} \\implies b_2 = 9\\text{ cm}",
  },
  {
    id: "sim4-q6",
    question: {
      mr: "△FDE मध्ये A(△PQF) = 20, PF = 2DP (PQ || DE) तर A(□DPQE) किती? (सरावसंच 1.4 Q7)",
      semi: "Set 1.4 Q7: PF = 2x, DP = x, A(△PQF) = 20 ⇒ A(□DPQE) = ?",
      en: "In Set 1.4 Q7, PF = 2 DP, PQ || DE, A(△PQF) = 20 ⇒ A(□DPQE) = ?",
    },
    options: [
      { label: "25 sq.units", correct: true },
      { label: "45 sq.units", correct: false },
      { label: "40 sq.units", correct: false },
      { label: "15 sq.units", correct: false },
    ],
    explanation: {
      mr: "A(△FDE) = (9/4)×20 = 45; त्यातून △FPQ = 20 वजा केल्यास 45 − 20 = 25!",
      semi: "A(△FDE) = 45, म्हणून चौकोन = 45 − 20 = 25!",
      en: "A(△FDE) = (9/4)×20 = 45; A(□DPQE) = 45 − 20 = 25 sq.units.",
    },
    explanationLatex: "45 - 20 = 25\\text{ sq.units}",
  },
];
