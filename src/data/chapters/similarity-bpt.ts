import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type SimilarityBptMode = "bpt" | "bisector" | "parallels";

export interface BptProblem {
  id: string;
  code: string;
  category: "ps12" | "examples";
  marks: 2 | 3 | 4;
  presetMode: SimilarityBptMode;
  presetSplit: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const SIMILARITY_M2_CONCEPTS: (ConceptStep & {
  linkedMode?: SimilarityBptMode;
})[] = [
  {
    id: "bpt-theorem",
    linkedMode: "bpt",
    title: {
      mr: "पायरी १: प्रमाणाचे मूलभूत प्रमेय (Basic Proportionality Theorem)",
      semi: "Step 1: BPT & Converse of BPT (प्रमाणाचे मूलभूत प्रमेय)",
      en: "Step 1: Basic Proportionality Theorem & Converse (Pages 7–8)",
    },
    body: {
      mr: "त्रिकोणाच्या एका बाजूला समांतर असणारी रेषा त्याच्या उरलेल्या बाजूंना भिन्न बिंदूंत छेदत असेल, तर ती रेषा त्या बाजूंना एकाच प्रमाणात विभागते! व्यत्यास (Converse): गुणोत्तर समान असल्यास रेषा तिसऱ्या बाजूला समांतर असते.",
      semi: "Triangle च्या एका बाजूला parallel रेषा (l || BC) उरलेल्या दोन बाजूंना सारख्या ratio मध्ये (AP/PB = AQ/QC) कापते! आणि उलट: जर AP/PB = AQ/QC तर रेषा समांतर (Converse of BPT).",
      en: "If a line parallel to one side of a triangle intersects the other two sides in distinct points, it divides them in the same ratio (BPT). Conversely, equal ratios prove the line is parallel!",
    },
    formulas: [
      {
        latex:
          "PQ \\parallel BC \\implies \\frac{AP}{PB} = \\frac{AQ}{QC} \\quad\\text{(BPT)}",
      },
      {
        latex:
          "\\frac{AP}{PB} = \\frac{AQ}{QC} \\implies PQ \\parallel BC \\quad\\text{(Converse)}",
      },
    ],
    note: {
      mr: "बोर्ड प्रमेय सिद्धता (३–४ गुण): रचना PC व BQ काढा → A(△PQB) = A(△PQC) (समांतर रेषांमध्ये समान पाया PQ).",
      semi: "Board Proof Tip: रचना PC व BQ करा → △PQB व △PQC चा पाया PQ समान व ते समांतर रेषांमध्ये असल्याने त्यांची क्षेत्रफळे समान!",
      en: "Proof idea: Join PC & BQ; △PQB and △PQC lie on common base PQ between PQ || BC, so their areas are equal!",
    },
  },
  {
    id: "angle-bisector",
    linkedMode: "bisector",
    title: {
      mr: "पायरी २: त्रिकोणाच्या कोनदुभाजकाचे प्रमेय (Angle Bisector)",
      semi: "Step 2: Angle Bisector Theorem & Converse (Pages 8–10)",
      en: "Step 2: Property of an Angle Bisector of a Triangle (Pages 8–10)",
    },
    body: {
      mr: "त्रिकोणाच्या कोनाचा दुभाजक त्या कोनासमोरील बाजूला उरलेल्या बाजूंच्या लांबींच्या गुणोत्तरात विभागतो! उदाहरणार्थ △ABC च्या ∠C चा दुभाजक CE असेल, तर CA/CB = AE/EB.",
      semi: "Angle चा bisector समोरील बाजूला शेजारच्या दोन बाजूंच्या ratio मध्ये divide करतो! जसे ∠B चा दुभाजक BD ⇒ AB/BC = AD/DC.",
      en: "The bisector of an angle of a triangle divides the side opposite to the angle in the ratio of the remaining two sides (and vice versa for Converse).",
    },
    formulas: [
      {
        latex:
          "\\text{Ray CE bisects } \\angle ACB \\implies \\frac{AE}{EB} = \\frac{CA}{CB}",
      },
    ],
    note: {
      mr: "काळजी घ्या: अंशात डावी बाजू (CA) घेतल्यास समोरील भागातही डावा भाग (AE) च अंशात ठेवा!",
      semi: "Golden Order Rule: CA अंशात घेतल्यास समोरचे AE ही अंशातच ठेवा!",
      en: "Keep matching sides together: CA pairs with adjacent segment AE; CB pairs with EB.",
    },
  },
  {
    id: "three-parallels",
    linkedMode: "parallels",
    title: {
      mr: "पायरी ३: तीन समांतर रेषा व छेदिकांचा गुणधर्म",
      semi: "Step 3: Property of Three Parallel Lines & Transversals",
      en: "Step 3: Intercepts Made by Three Parallel Lines (Page 10)",
    },
    body: {
      mr: "तीन समांतर रेषांनी (l || m || n) एका छेदिकेवर केलेल्या आंतरछेदांचे गुणोत्तर (AB/BC) हे त्या रेषांनी दुसऱ्या कोणत्याही छेदिकेवर केलेल्या आंतरछेदांच्या गुणोत्तराएवढे (PQ/QR) असते!",
      semi: "जेव्हा ३ (किंवा अधिक) parallel रेषा दोन transversals ला कापतात, तेव्हा दोन्ही रेषांवरील intercepts चा ratio नेहमी समान असतो: AB / BC = PQ / QR.",
      en: "The ratio of intercepts made on one transversal by three parallel lines equals the ratio of corresponding intercepts on any other transversal.",
    },
    formulas: [
      {
        latex:
          "l \\parallel m \\parallel n \\implies \\frac{AB}{BC} = \\frac{PQ}{QR}",
      },
    ],
  },
  {
    id: "remember-page11",
    linkedMode: "bpt",
    title: {
      mr: "पायरी ४: 'हे लक्षात ठेवूया' (पान ११) ची ४ सोनेरी सूत्रे",
      semi: "Step 4: 'Remember This' Page 11 Quick Exam Checklist",
      en: "Step 4: Page 11 Four Golden Summary Rules",
    },
    body: {
      mr: "सरावसंच 1.2 सोडवण्यापूर्वी त्रिकोण कोणत्याही कोपऱ्याकडे झुकलेला असला तरी समांतर बाजू व कोनदुभाजक ओळखण्याची सवय ठेवा (आकृती 1.25–1.28).",
      semi: "चित्र उलटे किंवा बाजूला असले (e.g. Fig. 1.25 PQ || AC) तरी Vertex B पासून गुणोत्तर घ्या: BP/PA = BQ/QC!",
      en: "Even if the triangle is rotated (like Fig. 1.25 where PQ || AC), always start measuring BPT ratios from the opposite vertex (B)!",
    },
    formulas: [
      {
        latex:
          "\\text{In } \\triangle ABC,\\; PQ \\parallel AC \\implies \\frac{BP}{PA} = \\frac{BQ}{QC}",
      },
    ],
  },
];

export const SIMILARITY_P12_PROBLEMS: BptProblem[] = [
  // ================= PRACTICE SET 1.2 (Q1–Q11★) =================
  {
    id: "ps12-q1",
    code: "1.2 • Q1 (1–3)",
    category: "ps12",
    marks: 4,
    presetMode: "bisector",
    presetSplit: 58,
    prompt: {
      mr: "सरावसंच 1.2 (1): खालील ३ आकृत्यांवरून कोणत्या आकृतीत किरण PM हा ∠QPR चा दुभाजक आहे ते ओळखा.",
      semi: "Practice Set 1.2 Q1 (1), (2), (3): Ray PM ∠QPR चा bisector आहे का ते तपासा.",
      en: "In Figs. 1.33, 1.34 & 1.35, identify in which figures ray PM is the bisector of ∠QPR.",
    },
    statementLatex:
      "\\text{Test Converse of Angle Bisector: Check if } \\frac{PQ}{PR} = \\frac{QM}{MR}",
    steps: [
      {
        hint: {
          mr: "(1) आकृती 1.33: PQ=7, PR=3, QM=3.5, MR=1.5.",
          semi: "(1) PQ/PR = 7/3 आणि QM/MR = 3.5/1.5 = 7/3 ⇒ समान! म्हणून आहे (Yes).",
          en: "(1) PQ/PR = 7/3; QM/MR = 3.5/1.5 = 7/3 ⇒ Equal! YES, ray PM bisects ∠QPR.",
        },
        latex:
          "\\text{(1) } \\frac{PQ}{PR} = \\frac{7}{3},\\; \\frac{QM}{MR} = \\frac{3.5}{1.5} = \\frac{7}{3} \\implies \\text{Yes}",
      },
      {
        hint: {
          mr: "(2) आकृती 1.34: PR=7, PQ=10, RM=6, MQ=8.",
          semi: "(2) PR/PQ = 7/10, तर RM/MQ = 6/8 = 3/4 ≠ 7/10 ⇒ नाही (No).",
          en: "(2) PR/PQ = 7/10, while RM/MQ = 6/8 = 3/4 ≠ 7/10 ⇒ NO, not a bisector.",
        },
        latex:
          "\\text{(2) } \\frac{PR}{PQ} = \\frac{7}{10} \\neq \\frac{3}{4} = \\frac{RM}{MQ} \\implies \\text{No}",
      },
      {
        hint: {
          mr: "(3) आकृती 1.35: PQ=9, PR=10, QM=3.6, MR=4.",
          semi: "(3) PQ/PR = 9/10 आणि QM/MR = 3.6/4 = 9/10 ⇒ समान! म्हणून आहे (Yes).",
          en: "(3) PQ/PR = 9/10 and QM/MR = 3.6/4 = 9/10 ⇒ Equal! YES, ray PM bisects ∠QPR.",
        },
        latex:
          "\\text{(3) } \\frac{PQ}{PR} = \\frac{9}{10},\\; \\frac{QM}{MR} = \\frac{3.6}{4} = \\frac{9}{10} \\implies \\text{Yes}",
      },
    ],
    answerLatex: "\\text{(1) Yes, (2) No, (3) Yes}",
  },
  {
    id: "ps12-q2",
    code: "1.2 • Q2",
    category: "ps12",
    marks: 3,
    presetMode: "bpt",
    presetSplit: 60,
    prompt: {
      mr: "सरावसंच 1.2 (2): △PQR मध्ये PM = 15, PQ = 25, PR = 20, NR = 8, तर रेषा NM ही बाजू RQ ला समांतर आहे का?",
      semi: "Practice Set 1.2 Q2: PM = 15, PQ = 25, PR = 20, NR = 8 → Is line NM || RQ?",
      en: "In △PQR, PM = 15, PQ = 25, PR = 20, NR = 8. State whether line NM is parallel to side RQ.",
    },
    statementLatex: "MQ = PQ - PM = 10,\\; PN = PR - NR = 12",
    steps: [
      {
        hint: {
          mr: "पायरी १: आधी उरलेले भाग MQ व PN काढा.",
          semi: "Step 1: MQ = 25 − 15 = 10 आणि PN = 20 − 8 = 12.",
          en: "Find remaining parts: MQ = 25 − 15 = 10 and PN = 20 − 8 = 12.",
        },
        latex: "\\frac{PN}{NR} = \\frac{12}{8} = \\frac{3}{2} \\quad;\\quad \\frac{PM}{MQ} = \\frac{15}{10} = \\frac{3}{2}",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही गुणोत्तरे समान (3/2) म्हणून प्रमाणाच्या मूलभूत प्रमेयाच्या व्यत्यासानुसार रेषा NM || बाजू RQ!",
          semi: "Step 2: Both ratios equal 3/2 ⇒ By Converse of BPT, line NM || side RQ!",
          en: "Since PN/NR = PM/MQ, by Converse of BPT, line NM || side RQ.",
        },
        latex: "\\frac{PN}{NR} = \\frac{PM}{MQ} \\implies \\text{line } NM \\parallel \\text{side } RQ",
      },
    ],
    answerLatex: "\\text{Yes, line } NM \\parallel \\text{side } RQ \\text{ (Converse of BPT)}",
  },
  {
    id: "ps12-q3",
    code: "1.2 • Q3",
    category: "ps12",
    marks: 2,
    presetMode: "bisector",
    presetSplit: 42,
    prompt: {
      mr: "सरावसंच 1.2 (3): △MNP च्या ∠N चा NQ हा दुभाजक आहे. MN = 5, PN = 7, MQ = 2.5 तर QP काढा.",
      semi: "Practice Set 1.2 Q3: NQ bisects ∠N, MN = 5, PN = 7, MQ = 2.5 → QP = ?",
      en: "In △MNP, NQ bisects ∠N. If MN = 5, PN = 7, MQ = 2.5, find QP.",
    },
    statementLatex: "\\frac{MN}{PN} = \\frac{MQ}{QP} \\;\\text{ (Angle bisector theorem)}",
    steps: [
      {
        hint: {
          mr: "पायरी १: कोनदुभाजकाच्या प्रमेयात किंमती ठेवा.",
          semi: "Step 1: 5 / 7 = 2.5 / QP मांडा.",
          en: "Substitute MN = 5, PN = 7, MQ = 2.5 into the ratio.",
        },
        latex: "\\frac{5}{7} = \\frac{2.5}{QP} \\implies QP = \\frac{2.5 \\times 7}{5}",
      },
      {
        hint: {
          mr: "पायरी २: 2.5 / 5 = 0.5 ⇒ 0.5 × 7 = 3.5.",
          semi: "Step 2: QP = 17.5 / 5 = 3.5!",
          en: "QP = 17.5 / 5 = 3.5.",
        },
        latex: "QP = 3.5",
      },
    ],
    answerLatex: "QP = 3.5",
  },
  {
    id: "ps12-q4",
    code: "1.2 • Q4",
    category: "ps12",
    marks: 2,
    presetMode: "bpt",
    presetSplit: 48,
    prompt: {
      mr: "सरावसंच 1.2 (4): आकृती 1.38 मध्ये ∠APQ = 60°, ∠ABC = 60° तर सिद्ध करा AP/PB = AQ/QC.",
      semi: "Practice Set 1.2 Q4 (Fig. 1.38): ∠APQ = ∠B = 60° वरून AP/PB = AQ/QC दाखवा.",
      en: "Using angles ∠APQ = 60° and ∠ABC = 60° in Fig. 1.38, prove that AP/PB = AQ/QC.",
    },
    statementLatex: "\\angle APQ = 60^\\circ,\\; \\angle ABC = 60^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: ∠APQ ≅ ∠ABC (प्रत्येकी 60°) — हे संगत कोन (Corresponding angles) आहेत!",
          semi: "Step 1: ∠APQ ≅ ∠ABC (60° each) ⇒ Corresponding Angles Test ने PQ || BC!",
          en: "∠APQ ≅ ∠ABC = 60° ⇒ by Corresponding Angles Test, seg PQ || seg BC.",
        },
        latex: "\\angle APQ \\cong \\angle ABC \\implies \\text{seg } PQ \\parallel \\text{seg } BC",
      },
      {
        hint: {
          mr: "पायरी २: म्हणून △ABC मध्ये प्रमाणाच्या मूलभूत प्रमेयानुसार (BPT) AP/PB = AQ/QC.",
          semi: "Step 2: BPT नुसार AP/PB = AQ/QC सिद्ध झाले!",
          en: "Now in △ABC, by Basic Proportionality Theorem (BPT): AP/PB = AQ/QC.",
        },
        latex: "\\frac{AP}{PB} = \\frac{AQ}{QC} \\quad \\text{(BPT)}",
      },
    ],
    answerLatex: "\\frac{AP}{PB} = \\frac{AQ}{QC}\\; \\text{(Corresponding } \\angle\\text{s + BPT)}",
  },
  {
    id: "ps12-q5",
    code: "1.2 • Q5",
    category: "ps12",
    marks: 2,
    presetMode: "parallels",
    presetSplit: 55,
    prompt: {
      mr: "सरावसंच 1.2 (5): समलंब चौकोन ABCD मध्ये AB || PQ || DC, AP = 15, PD = 12, QC = 14 तर BQ काढा.",
      semi: "Practice Set 1.2 Q5: Trapezium ABCD, AB || PQ || DC; AP=15, PD=12, QC=14 → BQ = ?",
      en: "In trapezium ABCD, AB || PQ || DC. If AP = 15, PD = 12, QC = 14, find BQ.",
    },
    statementLatex: "\\frac{AP}{PD} = \\frac{BQ}{QC} \\;\\text{ (3 parallel lines property)}",
    steps: [
      {
        hint: {
          mr: "पायरी १: तीन समांतर रेषा व त्यांच्या छेदिकांचा गुणधर्म वापरा.",
          semi: "Step 1: 15 / 12 = BQ / 14.",
          en: "Apply property of three parallel lines and their transversals.",
        },
        latex: "\\frac{15}{12} = \\frac{BQ}{14} \\implies BQ = \\frac{15 \\times 14}{12}",
      },
      {
        hint: {
          mr: "पायरी २: 15/12 = 5/4 ⇒ (5 × 14)/4 = 35/2 = 17.5.",
          semi: "Step 2: BQ = 35 / 2 = 17.5!",
          en: "BQ = (5 × 7) / 2 = 17.5.",
        },
        latex: "BQ = \\frac{35}{2} = 17.5",
      },
    ],
    answerLatex: "BQ = 17.5",
  },
  {
    id: "ps12-q6",
    code: "1.2 • Q6",
    category: "ps12",
    marks: 2,
    presetMode: "bisector",
    presetSplit: 38,
    prompt: {
      mr: "सरावसंच 1.2 (6): आकृती 1.40 मध्ये NQ हा ∠N चा दुभाजक, MN = 25, NP = 40, MQ = 14, तर QP काढा.",
      semi: "Practice Set 1.2 Q6 (Fig. 1.40): MN = 25, NP = 40, MQ = 14 → QP = ?",
      en: "Using Fig. 1.40 (MN = 25, NP = 40, MQ = 14, NQ bisects ∠N), find QP.",
    },
    statementLatex: "\\frac{MN}{NP} = \\frac{MQ}{QP}",
    steps: [
      {
        hint: {
          mr: "पायरी १: कोनदुभाजकाच्या प्रमेयानुसार 25 / 40 = 14 / QP.",
          semi: "Step 1: 25/40 = 5/8 = 14 / QP.",
          en: "By Angle Bisector Theorem: 25/40 = 14/QP ⇒ 5/8 = 14/QP.",
        },
        latex: "\\frac{5}{8} = \\frac{14}{QP} \\implies QP = \\frac{14 \\times 8}{5}",
      },
      {
        hint: {
          mr: "पायरी २: 112 / 5 = 22.4.",
          semi: "Step 2: QP = 112 / 5 = 22.4!",
          en: "QP = 112 / 5 = 22.4.",
        },
        latex: "QP = 22.4",
      },
    ],
    answerLatex: "QP = 22.4",
  },
  {
    id: "ps12-q7",
    code: "1.2 • Q7",
    category: "ps12",
    marks: 3,
    presetMode: "parallels",
    presetSplit: 66,
    prompt: {
      mr: "सरावसंच 1.2 (7): आकृती 1.41 मध्ये AB || CD || FE, BD = 8, DF = 4, AC = 12, तर x व AE काढा.",
      semi: "Practice Set 1.2 Q7 (Fig. 1.41): AB || CD || FE, BD=8, DF=4, AC=12 → x आणि AE काढा.",
      en: "In Fig. 1.41, AB || CD || FE (BD = 8, DF = 4, AC = 12, CE = x). Find x and AE.",
    },
    statementLatex: "AB \\parallel CD \\parallel FE \\implies \\frac{BD}{DF} = \\frac{AC}{CE}",
    steps: [
      {
        hint: {
          mr: "पायरी १: तीन समांतर रेषांच्या गुणधर्माने 8/4 = 12/x सोडवा.",
          semi: "Step 1: 8/4 = 12/x ⇒ 2 = 12/x ⇒ x = 6.",
          en: "8/4 = 12/x ⇒ 2 = 12/x ⇒ x = 6.",
        },
        latex: "\\frac{8}{4} = \\frac{12}{x} \\implies x = 6",
      },
      {
        hint: {
          mr: "पायरी २: AE = AC + CE = 12 + x = 12 + 6 = 18.",
          semi: "Step 2: AE = 12 + 6 = 18!",
          en: "AE = AC + CE = 12 + 6 = 18.",
        },
        latex: "AE = 12 + 6 = 18",
      },
    ],
    answerLatex: "x = 6,\\; AE = 18",
  },
  {
    id: "ps12-q8",
    code: "1.2 • Q8",
    category: "ps12",
    marks: 2,
    presetMode: "bisector",
    presetSplit: 37,
    prompt: {
      mr: "सरावसंच 1.2 (8): △LMN मध्ये किरण MT हा ∠LMN चा दुभाजक, LM = 6, MN = 10, TN = 8, तर LT काढा.",
      semi: "Practice Set 1.2 Q8: MT bisects ∠LMN; LM=6, MN=10, TN=8 → LT = ?",
      en: "In △LMN, ray MT bisects ∠LMN. If LM = 6, MN = 10, TN = 8, find LT.",
    },
    statementLatex: "\\frac{LM}{MN} = \\frac{LT}{TN}",
    steps: [
      {
        hint: {
          mr: "पायरी १: कोनदुभाजक प्रमेय: 6 / 10 = LT / 8.",
          semi: "Step 1: LT = (6 × 8) / 10 = 48 / 10.",
          en: "6/10 = LT/8 ⇒ LT = 48/10 = 4.8.",
        },
        latex: "LT = \\frac{6 \\times 8}{10} = 4.8",
      },
    ],
    answerLatex: "LT = 4.8",
  },
  {
    id: "ps12-q9",
    code: "1.2 • Q9",
    category: "ps12",
    marks: 3,
    presetMode: "bisector",
    presetSplit: 44,
    prompt: {
      mr: "सरावसंच 1.2 (9): △ABC मध्ये BD हा ∠ABC चा दुभाजक आहे. AB = x, BC = x+5, AD = x−2, DC = x+2, तर x काढा.",
      semi: "Practice Set 1.2 Q9: AB = x, BC = x+5, AD = x−2, DC = x+2 ⇒ Find x.",
      en: "In △ABC, seg BD bisects ∠ABC. If AB = x, BC = x+5, AD = x−2, DC = x+2, find x.",
    },
    statementLatex: "\\frac{AB}{BC} = \\frac{AD}{DC} \\implies \\frac{x}{x+5} = \\frac{x-2}{x+2}",
    steps: [
      {
        hint: {
          mr: "पायरी १: तिरकस गुणाकार करा: x(x+2) = (x+5)(x−2).",
          semi: "Step 1: Cross-multiply: x² + 2x = x² + 3x − 10.",
          en: "Cross multiply: x(x + 2) = (x + 5)(x − 2) ⇒ x² + 2x = x² + 3x − 10.",
        },
        latex: "x^2 + 2x = x^2 + 3x - 10",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही बाजूंचे x² रद्द करा ⇒ 2x − 3x = −10 ⇒ x = 10!",
          semi: "Step 2: x² cancel ⇒ 10 = 3x − 2x ⇒ x = 10!",
          en: "Subtract x² from both sides ⇒ 10 = x.",
        },
        latex: "x = 10",
      },
    ],
    answerLatex: "x = 10",
  },
  {
    id: "ps12-q10",
    code: "1.2 • Q10 (Act.)",
    category: "ps12",
    marks: 3,
    presetMode: "bpt",
    presetSplit: 50,
    prompt: {
      mr: "सरावसंच 1.2 (10 - कृती): आकृती 1.44 मध्ये PQ || DE आणि QR || EF तर रेख PR || रेख DF साठी चौकटी भरा.",
      semi: "Practice Set 1.2 Q10 (Activity, Fig. 1.44): PQ || DE आणि QR || EF ⇒ PR || DF सिद्ध करा.",
      en: "Complete Activity 10 (Fig. 1.44): Given PQ || DE and QR || EF, fill blanks to prove PR || DF.",
    },
    statementLatex: "\\text{In } \\triangle XDE, PQ \\parallel DE \\;\\text{ and in } \\triangle XEF, QR \\parallel EF",
    steps: [
      {
        hint: {
          mr: "रिकाम्या जागा (I): In △XDE, PQ || DE (पक्ष / given) ⇒ XP/PD = XQ/QE (BPT).",
          semi: "Blanks (I): Given; PD; XQ.",
          en: "In △XDE, PQ || DE (given) ⇒ XP/PD = XQ/QE ... (I) (BPT).",
        },
        latex: "\\frac{XP}{\\boxed{PD}} = \\frac{\\boxed{XQ}}{QE} \\quad \\text{...... (I)}",
      },
      {
        hint: {
          mr: "रिकाम्या जागा (II): In △XEF, QR || EF (given) ⇒ XQ/QE = XR/RF (BPT) ⇒ XP/PD = XR/RF ⇒ PR || DF.",
          semi: "Blanks (II): Given; XQ/QE = XR/RF (BPT) ⇒ XP/PD = XR/RF ⇒ PR || DF (Converse of BPT).",
          en: "XQ/QE = XR/RF (BPT) ⇒ XP/PD = XR/RF (from I & II) ⇒ PR || DF.",
        },
        latex: "\\frac{\\boxed{XQ}}{\\boxed{QE}} = \\frac{\\boxed{XR}}{\\boxed{RF}} \\implies \\frac{\\boxed{XP}}{\\boxed{PD}} = \\frac{\\boxed{XR}}{\\boxed{RF}} \\implies PR \\parallel DF",
      },
    ],
    answerLatex: "PD, XQ;\\; \\frac{XQ}{QE}=\\frac{XR}{RF}\\; (\\text{BPT}) \\implies PR \\parallel DF",
  },
  {
    id: "ps12-q11",
    code: "1.2 • Q11★",
    category: "ps12",
    marks: 4,
    presetMode: "bpt",
    presetSplit: 45,
    prompt: {
      mr: "सरावसंच 1.2 (11★): △ABC मध्ये AB = AC, ∠B व ∠C चे दुभाजक AC व AB ला अनुक्रमे D व E मध्ये छेदतात. तर सिद्ध करा ED || BC.",
      semi: "Practice Set 1.2 Q11★: AB = AC, BD & CE angle bisectors आहेत ⇒ Prove ED || BC.",
      en: "In △ABC, ray BD bisects ∠ABC and ray CE bisects ∠ACB. If AB ≅ AC, prove that ED || BC.",
    },
    statementLatex: "AB = AC,\\; BD \\text{ bisects } \\angle ABC,\\; CE \\text{ bisects } \\angle ACB",
    steps: [
      {
        hint: {
          mr: "पायरी १: कोनदुभाजकाचे प्रमेय दोन्ही कोनांसाठी लावा.",
          semi: "Step 1: AB/BC = AD/DC आणि AC/BC = AE/EB.",
          en: "Apply Angle Bisector Theorem to both BD and CE.",
        },
        latex: "\\frac{AB}{BC} = \\frac{AD}{DC} \\;\\;\\text{and}\\;\\; \\frac{AC}{BC} = \\frac{AE}{EB}",
      },
      {
        hint: {
          mr: "पायरी २: परंतु AB = AC दिलेले आहे ⇒ दोन्ही डाव्या बाजू समान ⇒ AE/EB = AD/DC ⇒ BPT च्या व्यत्यासाने ED || BC!",
          semi: "Step 2: Since AB = AC ⇒ AE/EB = AD/DC ⇒ By Converse of BPT, ED || BC!",
          en: "Since AB = AC ⇒ AB/BC = AC/BC ⇒ AE/EB = AD/DC ⇒ By Converse of BPT, seg ED || BC.",
        },
        latex: "\\frac{AE}{EB} = \\frac{AD}{DC} \\implies \\text{seg } ED \\parallel \\text{seg } BC",
      },
    ],
    answerLatex: "\\text{seg } ED \\parallel \\text{seg } BC \\;\\text{(Converse of BPT)}",
  },

  // ================= SOLVED EXAMPLES & ACTIVITIES (Pages 12–13) =================
  {
    id: "ex-12-1",
    code: "Ex. 1 (BPT)",
    category: "examples",
    marks: 2,
    presetMode: "bpt",
    presetSplit: 35,
    prompt: {
      mr: "उदा. (1) पान 12: △ABC मध्ये DE || BC, DB = 5.4 सेमी, AD = 1.8 सेमी, EC = 7.2 सेमी, तर AE काढा.",
      semi: "Solved Ex. 1 (Page 12): DE || BC, DB=5.4, AD=1.8, EC=7.2 → AE = ?",
      en: "In △ABC, DE || BC. If DB = 5.4 cm, AD = 1.8 cm, EC = 7.2 cm, find AE.",
    },
    statementLatex: "\\frac{AD}{DB} = \\frac{AE}{EC} \\;\\text{ (BPT)}",
    steps: [
      {
        hint: {
          mr: "पायरी १: 1.8 / 5.4 = AE / 7.2 ⇒ AE = (1.8 × 7.2) / 5.4.",
          semi: "Step 1: 1.8/5.4 = 1/3 ⇒ AE = 7.2 / 3 = 2.4 cm.",
          en: "Substitute into BPT ratio and solve for AE.",
        },
        latex: "AE = \\frac{1.8 \\times 7.2}{5.4} = 2.4\\text{ cm}",
      },
    ],
    answerLatex: "AE = 2.4\\text{ cm}",
  },
  {
    id: "ex-12-2",
    code: "Ex. 2 (SQ=16)",
    category: "examples",
    marks: 2,
    presetMode: "bisector",
    presetSplit: 43,
    prompt: {
      mr: "उदा. (2) पान 12: △PQR मध्ये RS हा ∠R चा दुभाजक, PR = 15, RQ = 20, PS = 12 तर SQ काढा.",
      semi: "Solved Ex. 2 (Page 12): RS bisects ∠R, PR=15, RQ=20, PS=12 → SQ = ?",
      en: "In △PQR, seg RS bisects ∠R. If PR = 15, RQ = 20, PS = 12, find SQ.",
    },
    statementLatex: "\\frac{PR}{RQ} = \\frac{PS}{SQ} \\implies \\frac{15}{20} = \\frac{12}{SQ}",
    steps: [
      {
        hint: {
          mr: "पायरी १: SQ = (12 × 20) / 15 = 240 / 15 = 16.",
          semi: "Step 1: 3/4 = 12/SQ ⇒ SQ = 16!",
          en: "Solve for SQ using cross multiplication.",
        },
        latex: "SQ = \\frac{12 \\times 20}{15} = 16",
      },
    ],
    answerLatex: "SQ = 16",
  },
  {
    id: "act-p12",
    code: "Page 12 Act.",
    category: "examples",
    marks: 2,
    presetMode: "parallels",
    presetSplit: 38,
    prompt: {
      mr: "पान १२ कृती (आकृती 1.31): AB || CD || EF, AC = 5.4, CE = 9, BD = 7.5 तर DF साठी चौकटी भरा.",
      semi: "Page 12 Activity (Fig. 1.31): AB || CD || EF, AC=5.4, CE=9, BD=7.5 → DF काढा.",
      en: "Page 12 Activity: AB || CD || EF, AC = 5.4, CE = 9, BD = 7.5. Fill blanks to find DF.",
    },
    statementLatex: "\\frac{AC}{CE} = \\frac{BD}{DF} \\;\\text{ (3 parallel lines property)}",
    steps: [
      {
        hint: {
          mr: "रिकाम्या जागा: CE, BD; गुणधर्म = तीन समांतर रेषा व छेदिका; 5.4 / 9 = 7.5 / DF.",
          semi: "Blanks: CE, BD (Property of 3 parallel lines & transversals) ⇒ DF = (7.5 × 9) / 5.4.",
          en: "AC/CE = BD/DF ⇒ 5.4/9 = 7.5/DF ⇒ DF = 12.5.",
        },
        latex: "DF = \\frac{7.5 \\times 9}{5.4} = 12.5",
      },
    ],
    answerLatex: "\\text{Blanks: } CE,\\; BD,\\; 7.5,\\; DF = 12.5",
  },
  {
    id: "act-p13",
    code: "Page 13 Act.",
    category: "examples",
    marks: 3,
    presetMode: "bpt",
    presetSplit: 50,
    prompt: {
      mr: "पान १३ कृती (आकृती 1.32): BD हा ∠ABC चा दुभाजक व DE || BC तर सिद्ध करा AB/BC = AE/EB.",
      semi: "Page 13 Activity (Fig. 1.32): Angle bisector BD + Parallel DE || BC वापरून चौकटी भरा.",
      en: "Page 13 Activity: Ray BD bisects ∠ABC and DE || BC. Complete proof that AB/BC = AE/EB.",
    },
    statementLatex: "\\frac{AB}{BC} = \\frac{AD}{DC}\\text{ (I)} \\;\\text{ and }\\; \\frac{AE}{EB} = \\frac{AD}{DC}\\text{ (II)}",
    steps: [
      {
        hint: {
          mr: "पायरी १: विधान (II) चे कारण = 'प्रमाणाचे मूलभूत प्रमेय' (BPT).",
          semi: "Blank (II): Basic proportionality theorem; मग (I) व (II) वरून AB/BC = AE/EB.",
          en: "Reason for (II): Basic proportionality theorem; from (I) & (II): AB/BC = AE/EB.",
        },
        latex: "\\frac{AB}{\\boxed{BC}} = \\frac{\\boxed{AE}}{EB} \\quad \\text{(from I and II)}",
      },
    ],
    answerLatex: "\\text{BPT},\\; BC,\\; AE",
  },
];

export const SIMILARITY_M2_QUIZ: TrigQuizQuestion[] = [
  {
    id: "sim2-q1",
    question: {
      mr: "△ABC मध्ये रेख XY || बाजू BC असल्यास कोणते विधान सत्य आहे? (संकीर्ण 1 Q1(5))",
      semi: "Problem Set 1 Q1(5): In Fig. 1.71, seg XY || seg BC ⇒ कोणते ratio सत्य आहे?",
      en: "Problem Set 1 Q1(5): If seg XY || seg BC in △ABC, which statement is true?",
    },
    options: [
      { label: "AB/AC = AX/AY", latex: "\\frac{AB}{AC} = \\frac{AX}{AY}", correct: true },
      { label: "AX/XB = AY/AC", latex: "\\frac{AX}{XB} = \\frac{AY}{AC}", correct: false },
      { label: "AX/YC = AY/XB", latex: "\\frac{AX}{YC} = \\frac{AY}{XB}", correct: false },
      { label: "AB/YC = AC/XB", latex: "\\frac{AB}{YC} = \\frac{AC}{XB}", correct: false },
    ],
    explanation: {
      mr: "BPT ने AX/XB = AY/YC → व्यस्त व योगक्रियेने AB/AX = AC/AY → एकांतर क्रियेने AB/AC = AX/AY!",
      semi: "BPT वरून संपूर्ण बाजूंचा ratio: AB/AX = AC/AY ⇒ AB/AC = AX/AY!",
      en: "By BPT & componendo: AB/AX = AC/AY ⇒ alternating terms gives AB/AC = AX/AY.",
    },
    explanationLatex: "\\frac{AX}{XB} = \\frac{AY}{YC} \\implies \\frac{AB}{AC} = \\frac{AX}{AY}",
  },
  {
    id: "sim2-q2",
    question: {
      mr: "△ABC मध्ये DE || BC, AD = 1.8, DB = 5.4, EC = 7.2 तर AE किती?",
      semi: "DE || BC, AD = 1.8, DB = 5.4, EC = 7.2 → AE = ?",
      en: "In △ABC, DE || BC. If AD = 1.8, DB = 5.4, EC = 7.2, find AE:",
    },
    options: [
      { label: "2.4 cm", correct: true },
      { label: "3.6 cm", correct: false },
      { label: "1.8 cm", correct: false },
      { label: "4.8 cm", correct: false },
    ],
    explanation: {
      mr: "1.8/5.4 = 1/3 = AE/7.2 ⇒ AE = 7.2 / 3 = 2.4 सेमी!",
      semi: "1/3 = AE / 7.2 ⇒ AE = 2.4 cm!",
      en: "AD/DB = 1.8/5.4 = 1/3 ⇒ AE = 7.2 / 3 = 2.4 cm.",
    },
    explanationLatex: "AE = \\frac{1.8 \\times 7.2}{5.4} = 2.4\\text{ cm}",
  },
  {
    id: "sim2-q3",
    question: {
      mr: "△PQR मध्ये PQ=9, PR=10, QM=3.6, MR=4 तर किरण PM हा ∠QPR चा दुभाजक आहे का?",
      semi: "PQ=9, PR=10, QM=3.6, MR=4 → Is ray PM the bisector of ∠QPR?",
      en: "If PQ = 9, PR = 10, QM = 3.6, MR = 4 in △PQR, is ray PM bisector of ∠QPR?",
    },
    options: [
      { label: "Yes (कोनदुभाजक व्यत्यास)", correct: true },
      { label: "No (गुणोत्तर असमान)", correct: false },
      { label: "फक्त PQ = PR असल्यास", correct: false },
      { label: "माहिती अपुरी", correct: false },
    ],
    explanation: {
      mr: "PQ/PR = 9/10 आणि QM/MR = 3.6/4 = 9/10 ⇒ दोन्ही समान! म्हणून होय (Yes).",
      semi: "3.6/4 = 36/40 = 9/10 = PQ/PR ⇒ Yes!",
      en: "Both ratios equal 9/10, so by converse of angle bisector theorem, Yes!",
    },
    explanationLatex: "\\frac{9}{10} = \\frac{3.6}{4} = \\frac{9}{10} \\implies \\text{Yes}",
  },
  {
    id: "sim2-q4",
    question: {
      mr: "△ABC मध्ये BD हा ∠ABC चा दुभाजक व AB = x, BC = x+5, AD = x−2, DC = x+2 असल्यास x:",
      semi: "Practice 1.2 Q9: x / (x+5) = (x−2) / (x+2) ⇒ x = ?",
      en: "In △ABC, BD bisects ∠B with AB=x, BC=x+5, AD=x−2, DC=x+2. Value of x is:",
    },
    options: [
      { label: "x = 10", correct: true },
      { label: "x = 8", correct: false },
      { label: "x = 12", correct: false },
      { label: "x = 5", correct: false },
    ],
    explanation: {
      mr: "x²+2x = x²+3x−10 ⇒ x = 10!",
      semi: "x² cancel होते आणि 3x − 2x = 10 ⇒ x = 10!",
      en: "x(x+2) = (x+5)(x−2) ⇒ x² + 2x = x² + 3x − 10 ⇒ x = 10.",
    },
    explanationLatex: "x^2 + 2x = x^2 + 3x - 10 \\implies x = 10",
  },
  {
    id: "sim2-q5",
    question: {
      mr: "तीन समांतर रेषांवर AB=8, BC=4 आणि PQ=12 असल्यास QR व PR किती?",
      semi: "AB || CD || EF (1.2 Q7): AB=8, BC=4, PQ=12 ⇒ QR किती?",
      en: "Three parallel lines cut transversals such that BD=8, DF=4, AC=12. Find CE:",
    },
    options: [
      { label: "6", correct: true },
      { label: "8", correct: false },
      { label: "18", correct: false },
      { label: "24", correct: false },
    ],
    explanation: {
      mr: "8/4 = 12/CE ⇒ 2 = 12/CE ⇒ CE = 6 (आणि संपूर्ण AE = 18)!",
      semi: "BD/DF = AC/CE ⇒ 8/4 = 12/CE ⇒ CE = 6!",
      en: "8/4 = 12/CE ⇒ CE = 6.",
    },
    explanationLatex: "\\frac{8}{4} = \\frac{12}{CE} \\implies CE = 6",
  },
  {
    id: "sim2-q6",
    question: {
      mr: "△PQR मध्ये PM=15, PQ=25, PR=20, NR=8 असल्यास रेषा NM ही बाजू RQ ला समांतर आहे का?",
      semi: "Set 1.2 Q2: PM=15, PQ=25, PR=20, NR=8 → Is NM || RQ?",
      en: "In △PQR, PM=15, PQ=25, PR=20, NR=8. Is line NM || side RQ?",
    },
    options: [
      { label: "Yes (Converse of BPT)", correct: true },
      { label: "No (Not proportional)", correct: false },
      { label: "फक्त 90° असल्यास", correct: false },
      { label: "सांगता येत नाही", correct: false },
    ],
    explanation: {
      mr: "MQ=10, PN=12 ⇒ PM/MQ = 15/10 = 3/2 आणि PN/NR = 12/8 = 3/2! समान म्हणून होय.",
      semi: "15/10 = 3/2 आणि 12/8 = 3/2 ⇒ Converse of BPT ने NM || RQ!",
      en: "PM/MQ = 15/10 = 3/2 and PN/NR = 12/8 = 3/2 ⇒ Yes, NM || RQ.",
    },
    explanationLatex: "\\frac{15}{10} = \\frac{12}{8} = \\frac{3}{2} \\implies NM \\parallel RQ",
  },
];
