import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type SimilarityTestMode = "aa" | "sas" | "sss" | "trap";

export interface TestsProblem {
  id: string;
  code: string;
  category: "ps13" | "examples";
  marks: 2 | 3 | 4;
  presetMode: SimilarityTestMode;
  presetScale: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const SIMILARITY_M3_CONCEPTS: (ConceptStep & {
  linkedMode?: SimilarityTestMode;
})[] = [
  {
    id: "aaa-aa-test",
    linkedMode: "aa",
    title: {
      mr: "पायरी १: कोकोको (AAA) व कोको (AA) कसोटी",
      semi: "Step 1: AAA & AA Test + Correspondence (Pages 16–18)",
      en: "Step 1: AAA & AA Test of Similarity (Pages 16–18)",
    },
    body: {
      mr: "जर एका त्रिकोणाचे दोन कोन दुसऱ्या त्रिकोणाच्या दोन संगत कोनांशी एकरूप असतील, तर तिसरा कोन आपोआप समान असतो — म्हणून कोको (AA) कसोटी पुरेशी ठरते! तसेच △ABC ~ △DEF लिहिताना शिरोबिंदूंची 'एकास एक संगती' (ABC ↔ DEF) अचूक असणे आवश्यक आहे.",
      semi: "फक्त 2 संगत कोन (Angles) एकरूप असतील तर तिसरा कोन आपोआप equal होतो — यालाच AA Test (कोको कसोटी) म्हणतात! (गुणाकार नव्हे, Vertex Correspondence ABC ↔ PQR जपावी!).",
      en: "If two angles of one triangle are congruent to two corresponding angles of another, the third pair matches automatically — this is the AA Test. Always preserve vertex order (ABC ↔ PQR).",
    },
    formulas: [
      {
        latex:
          "\\angle A \\cong \\angle P,\\; \\angle B \\cong \\angle Q \\implies \\triangle ABC \\sim \\triangle PQR \\;\\text{(AA Test)}",
      },
      {
        latex:
          "\\text{Reflexivity: } \\triangle ABC \\sim \\triangle ABC \\;\\mid\\; \\text{Symmetry} \\;\\mid\\; \\text{Transitivity}",
      },
    ],
    note: {
      mr: "कोको कसोटी ही बोर्डातील सर्वात जास्त वापरली जाणारी कसोटी आहे (Set 1.3 मधील Q1, Q3, Q4, Q6, Q7, Q9!).",
      semi: "Exam Favorite: Practice 1.3 चे जवळपास 70% प्रश्न AA Test ने सुटतात!",
      en: "High Yield: AA Test solves Q1, Q3, Q4, Q6, Q7, and Q9 in Practice Set 1.3!",
    },
  },
  {
    id: "sas-test",
    linkedMode: "sas",
    title: {
      mr: "पायरी २: बाकोबा (SAS) कसोटी व 'समाविष्ट कोन' सापळा!",
      semi: "Step 2: SAS Test & Included Angle Trap (Ex. 3, Page 19)",
      en: "Step 2: SAS Test & Included Angle Trap (Pages 18–19)",
    },
    body: {
      mr: "संगत बाजूंच्या दोन जोड्या एकाच प्रमाणात असतील आणि त्या दोन बाजूंनी समाविष्ट केलेला (मधला) कोन एकरूप असेल, तरच बाकोबा (SAS) कसोटी लागू होते! जर कोन बाजूंच्या मध्ये नसेल (जसे उदा. 3 आकृती 1.52), तर त्रिकोण समरूप म्हणता येत नाहीत!",
      semi: "SAS Test मध्ये दिलेला Angle हा नेहमी प्रमाणात असलेल्या दोन बाजूंच्या 'मध्ये' (Included) हवा! कोन बाहेरचा असल्यास (Trap mode पहा) त्रिकोण Similar नसतात!",
      en: "For SAS Similarity, two pairs of sides are proportional AND the INCLUDED angle between those two sides must be congruent. If the angle isn't between them (Ex. 3), SAS fails!",
    },
    formulas: [
      {
        latex:
          "\\frac{KL}{RS} = \\frac{LM}{ST} \\;\\text{ and }\\; \\angle KLM \\cong \\angle RST \\implies \\triangle KLM \\sim \\triangle RST",
      },
    ],
  },
  {
    id: "sss-test",
    linkedMode: "sss",
    title: {
      mr: "पायरी ३: बाबाबा (SSS) कसोटी (तिन्ही बाजूंचे गुणोत्तर समान)",
      semi: "Step 3: SSS Test & Reading Ratios in Order (Page 18)",
      en: "Step 3: SSS Test of Similarity (Page 18)",
    },
    body: {
      mr: "एका त्रिकोणाच्या तिन्ही बाजू दुसऱ्या त्रिकोणाच्या संगत तिन्ही बाजूंशी एकाच प्रमाणात (k पट) असतील, तर कोणताही कोन न देता ते त्रिकोण बाबाबा (SSS) कसोटीनुसार समरूप असतात!",
      semi: "तिन्ही बाजूंचे ratio समान (e.g. 6/3 = 8/4 = 10/5 = 2) असल्यास कोण न पाहताही SSS Test ने त्रिकोण समरूप ठरतात!",
      en: "When all three corresponding side pairs share the exact same scale ratio (k), triangles are similar by the SSS Test without checking any angles.",
    },
    formulas: [
      {
        latex:
          "\\frac{PQ}{YZ} = \\frac{QR}{XY} = \\frac{PR}{XZ} \\implies \\triangle PQR \\sim \\triangle ZYX \\;\\text{(SSS)}",
      },
    ],
  },
  {
    id: "similarity-tricks",
    linkedMode: "trap",
    title: {
      mr: "पायरी ४: ट्रॅपिझियम, सावली व वर्तुळाकार गुणोत्तर ट्रिक्स",
      semi: "Step 4: Board Word-Problem Patterns (Poles, Trapezium & Q9)",
      en: "Step 4: Set 1.3 Board Patterns (Poles, Trapezium & CA² = CB·CD)",
    },
    body: {
      mr: "सरावसंच 1.3 मध्ये ३ पॅटर्न वारंवार येतात: (१) एकाच वेळी पडणाऱ्या सावल्या (Q3), (२) समलंब चौकोन कर्ण (Q5, Q6: व्युत्क्रम + विरुद्ध कोन), आणि (३) एका त्रिकोणात लहान व मोठा त्रिकोण समरूप दाखवणे (Q4, Q9).",
      semi: "Set 1.3 ट्रिक्स: Trapezium मध्ये नेहमी 'Alternate + Vertically Opposite Angles' ने AA लावा; आणि Q9 साठी सामाईक कोन ∠C ओळखा!",
      en: "Three recurring SSC patterns: (1) Equal-time Sun Shadows (Q3), (2) Trapezium Diagonals via Alternate + Opposite ∠s (Q5–Q6), and (3) Shared Triangle Angle (Q4, Q9).",
    },
    formulas: [
      {
        latex:
          "\\triangle BAC \\sim \\triangle ADC \\implies \\frac{CA}{CD} = \\frac{CB}{CA} \\implies CA^2 = CB \\times CD",
      },
    ],
  },
];

export const SIMILARITY_P13_PROBLEMS: TestsProblem[] = [
  // ================= PRACTICE SET 1.3 (Q1–Q9) =================
  {
    id: "ps13-q1",
    code: "1.3 • Q1",
    category: "ps13",
    marks: 2,
    presetMode: "aa",
    presetScale: 1.5,
    prompt: {
      mr: "सरावसंच 1.3 (1): आकृती 1.55 मध्ये ∠ABC = 75°, ∠EDC = 75° तर कोणते दोन त्रिकोण कोणत्या कसोटीने समरूप आहेत? एकास एक संगती लिहा.",
      semi: "Practice Set 1.3 Q1 (Fig. 1.55): ∠ABC = 75°, ∠EDC = 75° → Similar triangles, Test & Correspondence लिहा.",
      en: "In Fig. 1.55, ∠ABC = 75°, ∠EDC = 75°. State which triangles are similar, by which test, and write one-to-one correspondence.",
    },
    statementLatex: "\\angle ABC = 75^\\circ,\\; \\angle EDC = 75^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC आणि △EDC मध्ये ∠ABC ≅ ∠EDC (प्रत्येकी 75°) आणि ∠ACB ≅ ∠ECD (सामाईक कोन C).",
          semi: "Step 1: Compare △ABC आणि △EDC: ∠B = ∠D = 75° आणि ∠C हा Common Angle आहे!",
          en: "In △ABC and △EDC: ∠ABC ≅ ∠EDC (75° each) and ∠ACB ≅ ∠ECD (common angle).",
        },
        latex: "\\angle ABC \\cong \\angle EDC,\\; \\angle C \\cong \\angle C \\;\\text{(common)}",
      },
      {
        hint: {
          mr: "पायरी २: कोको (AA) कसोटीनुसार △ABC ~ △EDC (संगती: ABC ↔ EDC).",
          semi: "Step 2: AA Test नुसार △ABC ~ △EDC (Correspondence: ABC ↔ EDC).",
          en: "By AA test of similarity: △ABC ~ △EDC (correspondence ABC ↔ EDC).",
        },
        latex: "\\triangle ABC \\sim \\triangle EDC \\;\\text{(AA test, } ABC \\leftrightarrow EDC\\text{)}",
      },
    ],
    answerLatex: "\\triangle ABC \\sim \\triangle EDC \\;\\text{by AA test (} ABC \\leftrightarrow EDC\\text{)}",
  },
  {
    id: "ps13-q2",
    code: "1.3 • Q2",
    category: "ps13",
    marks: 2,
    presetMode: "sss",
    presetScale: 2.0,
    prompt: {
      mr: "सरावसंच 1.3 (2): आकृती 1.56 मधील △PQR (6, 8, 10) व △LMN (3, 4, 5) समरूप आहेत का? कोणत्या कसोटीनुसार?",
      semi: "Practice Set 1.3 Q2 (Fig. 1.56): Sides (6, 8, 10) व (3, 4, 5) समरूप आहेत का? Test सांगा.",
      en: "Are triangles in Fig. 1.56 (PQR: 6, 8, 10 and LMN: 3, 4, 5) similar? If yes, by which test?",
    },
    statementLatex:
      "\\frac{PQ}{LM} = \\frac{6}{3},\\; \\frac{QR}{MN} = \\frac{8}{4},\\; \\frac{PR}{LN} = \\frac{10}{5}",
    steps: [
      {
        hint: {
          mr: "पायरी १: तिन्ही संगत बाजूंची गुणोत्तरे काढा.",
          semi: "Step 1: तीनही ratios = 2/1 येत आहेत!",
          en: "Compute all three side ratios: 6/3 = 2/1, 8/4 = 2/1, 10/5 = 2/1.",
        },
        latex: "\\frac{PQ}{LM} = \\frac{QR}{MN} = \\frac{PR}{LN} = \\frac{2}{1}",
      },
      {
        hint: {
          mr: "पायरी २: तिन्ही बाजू एकाच प्रमाणात असल्याने बाबाबा (SSS) कसोटीने △PQR ~ △LMN!",
          semi: "Step 2: SSS Test of similarity नुसार △PQR ~ △LMN.",
          en: "Hence by SSS test of similarity, △PQR ~ △LMN.",
        },
        latex: "\\triangle PQR \\sim \\triangle LMN \\;\\text{(SSS test)}",
      },
    ],
    answerLatex: "\\text{Yes, } \\triangle PQR \\sim \\triangle LMN \\text{ by SSS test}",
  },
  {
    id: "ps13-q3",
    code: "1.3 • Q3",
    category: "ps13",
    marks: 3,
    presetMode: "aa",
    presetScale: 2.0,
    prompt: {
      mr: "सरावसंच 1.3 (3): 8 मी व 4 मी उंचीचे दोन खांब उभे आहेत. लहान खांबाची सावली 6 मी पडते, तर त्याच वेळी मोठ्या खांबाची सावली x किती?",
      semi: "Practice Set 1.3 Q3 (Fig. 1.57): 4m pole shadow = 6m ⇒ 8m pole shadow x = ?",
      en: "Poles of height 8 m and 4 m are perpendicular to ground. Smaller pole's shadow is 6 m; find larger pole's shadow at same time.",
    },
    statementLatex: "PR = 4\\text{ m},\\; QR = 6\\text{ m},\\; AC = 8\\text{ m},\\; BC = x",
    steps: [
      {
        hint: {
          mr: "पायरी १: दोन्ही खांब जमिनीशी 90° कोन करतात आणि एकाच वेळी सूर्यकिरणांनी समान कोन बनतात ⇒ △PRQ ~ △ACB (AA कसोटी).",
          semi: "Step 1: एकाच वेळी सावल्यांचे त्रिकोण △PRQ ~ △ACB (AA Test ने समरूप!).",
          en: "Vertical poles form 90° angles & sun rays make equal angles at the same time ⇒ △PRQ ~ △ACB (AA test).",
        },
        latex: "\\frac{PR}{AC} = \\frac{QR}{BC} \\implies \\frac{4}{8} = \\frac{6}{x}",
      },
      {
        hint: {
          mr: "पायरी २: 4x = 48 ⇒ x = 12 मीटर!",
          semi: "Step 2: x = (6 × 8) / 4 = 12 m!",
          en: "4x = 48 ⇒ x = 12 m.",
        },
        latex: "x = \\frac{6 \\times 8}{4} = 12\\text{ m}",
      },
    ],
    answerLatex: "\\text{Shadow } = 12\\text{ m}",
  },
  {
    id: "ps13-q4",
    code: "1.3 • Q4",
    category: "ps13",
    marks: 3,
    presetMode: "aa",
    presetScale: 1.5,
    prompt: {
      mr: "सरावसंच 1.3 (4): △ABC मध्ये AP ⊥ BC, BQ ⊥ AC तर △CPA ~ △CQB दाखवा. AP=7, BQ=8, BC=12 तर AC काढा.",
      semi: "Practice Set 1.3 Q4 (Fig. 1.58): △CPA ~ △CQB दाखवा; AP=7, BQ=8, BC=12 → AC = ?",
      en: "In △ABC, AP ⊥ BC, BQ ⊥ AC. Prove △CPA ~ △CQB. If AP = 7, BQ = 8, BC = 12, find AC.",
    },
    statementLatex: "AP = 7,\\; BQ = 8,\\; BC = 12",
    steps: [
      {
        hint: {
          mr: "पायरी १: △CPA व △CQB मध्ये ∠CPA = ∠CQB = 90° आणि ∠ACP ≅ ∠BCQ (सामाईक कोन C) ⇒ AA कसोटीने समरूप.",
          semi: "Step 1: 90° angles + Common ∠C ⇒ △CPA ~ △CQB (AA Test).",
          en: "∠CPA ≅ ∠CQB (90°) and ∠C is common ⇒ △CPA ~ △CQB (AA test).",
        },
        latex: "\\triangle CPA \\sim \\triangle CQB \\implies \\frac{AP}{BQ} = \\frac{AC}{BC}",
      },
      {
        hint: {
          mr: "पायरी २: 7/8 = AC/12 ⇒ AC = (7 × 12)/8 = 21/2 = 10.5.",
          semi: "Step 2: AC = 84 / 8 = 10.5!",
          en: "AC = (7 × 12) / 8 = 21 / 2 = 10.5.",
        },
        latex: "AC = \\frac{7 \\times 12}{8} = 10.5",
      },
    ],
    answerLatex: "\\triangle CPA \\sim \\triangle CQB,\\; AC = 10.5",
  },
  {
    id: "ps13-q5",
    code: "1.3 • Q5",
    category: "ps13",
    marks: 3,
    presetMode: "sas",
    presetScale: 1.8,
    prompt: {
      mr: "सरावसंच 1.3 (5): समलंब चौकोन PQRS मध्ये PQ || SR, AR = 5AP, AS = 5AQ तर सिद्ध करा SR = 5PQ.",
      semi: "Practice Set 1.3 Q5 (Fig. 1.59): Trapezium PQRS, AR = 5AP, AS = 5AQ ⇒ Prove SR = 5PQ.",
      en: "In trapezium PQRS, PQ || SR, AR = 5AP and AS = 5AQ. Prove that SR = 5PQ.",
    },
    statementLatex: "\\frac{AR}{AP} = \\frac{5}{1},\\; \\frac{AS}{AQ} = \\frac{5}{1}",
    steps: [
      {
        hint: {
          mr: "पायरी १: △PAQ व △RAS मध्ये AQ/AS = AP/AR = 1/5 व ∠PAQ ≅ ∠RAS (परस्पर विरुद्ध कोन) ⇒ SAS कसोटी!",
          semi: "Step 1: △PAQ व △RAS मध्ये 2 बाजू 1/5 प्रमाणात व Opposite Angles समान ⇒ SAS Test ने समरूप.",
          en: "In △PAQ & △RAS: AP/AR = AQ/AS = 1/5 and ∠PAQ ≅ ∠RAS (opposite angles) ⇒ SAS test.",
        },
        latex: "\\triangle PAQ \\sim \\triangle RAS \\;\\text{(SAS Test)}",
      },
      {
        hint: {
          mr: "पायरी २: समरूप त्रिकोणांच्या संगत बाजू प्रमाणात ⇒ PQ/SR = 1/5 ⇒ SR = 5PQ.",
          semi: "Step 2: PQ/SR = AP/AR = 1/5 ⇒ SR = 5PQ!",
          en: "Corresponding sides in ratio ⇒ PQ/SR = 1/5 ⇒ SR = 5PQ.",
        },
        latex: "\\frac{PQ}{SR} = \\frac{1}{5} \\implies SR = 5\\,PQ",
      },
    ],
    answerLatex: "SR = 5\\,PQ \\;\\text{(Proved)}",
  },
  {
    id: "ps13-q6",
    code: "1.3 • Q6",
    category: "ps13",
    marks: 3,
    presetMode: "aa",
    presetScale: 1.8,
    prompt: {
      mr: "सरावसंच 1.3 (6): समलंब चौकोन ABCD मध्ये AB || DC, कर्ण O मध्ये छेदतात. AB = 20, DC = 6, OB = 15 तर OD काढा.",
      semi: "Practice Set 1.3 Q6 (Fig. 1.60): AB || DC, AB = 20, DC = 6, OB = 15 → OD = ?",
      en: "In trapezium ABCD, AB || DC, diagonals meet at O. If AB = 20, DC = 6, OB = 15, find OD.",
    },
    statementLatex: "AB \\parallel DC,\\; AB = 20,\\; DC = 6,\\; OB = 15",
    steps: [
      {
        hint: {
          mr: "पायरी १: △COD व △AOB मध्ये ∠CDO ≅ ∠ABO (व्युत्क्रम कोन) आणि ∠COD ≅ ∠AOB (विरुद्ध कोन) ⇒ AA कसोटी.",
          semi: "Step 1: Alternate + Opposite angles ने △COD ~ △AOB (AA Test)!",
          en: "By alternate interior ∠s and opposite ∠s, △COD ~ △AOB (AA test).",
        },
        latex: "\\triangle COD \\sim \\triangle AOB \\implies \\frac{OD}{OB} = \\frac{CD}{AB}",
      },
      {
        hint: {
          mr: "पायरी २: OD/15 = 6/20 ⇒ OD = (6 × 15)/20 = 90/20 = 4.5.",
          semi: "Step 2: OD = 90 / 20 = 4.5!",
          en: "OD = (6 × 15) / 20 = 4.5.",
        },
        latex: "OD = \\frac{6 \\times 15}{20} = 4.5",
      },
    ],
    answerLatex: "OD = 4.5",
  },
  {
    id: "ps13-q7",
    code: "1.3 • Q7",
    category: "ps13",
    marks: 3,
    presetMode: "aa",
    presetScale: 1.5,
    prompt: {
      mr: "सरावसंच 1.3 (7): □ABCD समांतरभुज चौकोन, BC वर E बिंदू, DE रेषा किरण AB ला T मध्ये छेदते. सिद्ध करा DE × BE = CE × TE.",
      semi: "Practice Set 1.3 Q7 (Fig. 1.61): Parallelogram ABCD वरून सिद्ध करा DE × BE = CE × TE.",
      en: "ABCD is a parallelogram; E is on BC; line DE meets ray AB at T. Prove DE × BE = CE × TE.",
    },
    statementLatex: "CD \\parallel AT,\\; \\text{Prove } DE \\times BE = CE \\times TE",
    steps: [
      {
        hint: {
          mr: "पायरी १: △DCE व △TBE मध्ये ∠DEC ≅ ∠TEB (विरुद्ध कोन) व CD || AT असल्याने ∠CDE ≅ ∠BTE (व्युत्क्रम कोन).",
          semi: "Step 1: Opposite ∠s + Alternate ∠s (CD || AT) ने △DCE ~ △TBE (AA Test)!",
          en: "In △DCE & △TBE: ∠DEC ≅ ∠TEB (opposite) & ∠CDE ≅ ∠BTE (alternate, since CD || AT) ⇒ AA test.",
        },
        latex: "\\triangle DCE \\sim \\triangle TBE \\implies \\frac{DE}{TE} = \\frac{CE}{BE}",
      },
      {
        hint: {
          mr: "पायरी २: तिरकस गुणाकार करून DE × BE = CE × TE मिळते!",
          semi: "Step 2: Cross-multiply ⇒ DE × BE = CE × TE!",
          en: "Cross-multiplying yields DE × BE = CE × TE.",
        },
        latex: "DE \\times BE = CE \\times TE",
      },
    ],
    answerLatex: "DE \\times BE = CE \\times TE \\;\\text{(Proved by AA)}",
  },
  {
    id: "ps13-q8",
    code: "1.3 • Q8",
    category: "ps13",
    marks: 2,
    presetMode: "sas",
    presetScale: 1.5,
    prompt: {
      mr: "सरावसंच 1.3 (8): आकृती 1.62 मध्ये AC व BD हे P बिंदूत छेदतात आणि AP/CP = BP/DP तर सिद्ध करा △ABP ~ △CDP.",
      semi: "Practice Set 1.3 Q8 (Fig. 1.62): AP/CP = BP/DP वरून △ABP ~ △CDP सिद्ध करा.",
      en: "In Fig. 1.62, seg AC and seg BD intersect at P such that AP/CP = BP/DP. Prove △ABP ~ △CDP.",
    },
    statementLatex: "\\frac{AP}{CP} = \\frac{BP}{DP}",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABP व △CDP मध्ये AP/CP = BP/DP (पक्ष) आणि समाविष्ट परस्पर विरुद्ध कोन ∠APB ≅ ∠CPD.",
          semi: "Step 1: Proportional sides + Included Opposite Angles ∠APB ≅ ∠CPD ⇒ SAS Test!",
          en: "AP/CP = BP/DP (given) & included vertically opposite ∠APB ≅ ∠CPD ⇒ △ABP ~ △CDP by SAS test.",
        },
        latex: "\\angle APB \\cong \\angle CPD \\implies \\triangle ABP \\sim \\triangle CDP \\;\\text{(SAS)}",
      },
    ],
    answerLatex: "\\triangle ABP \\sim \\triangle CDP \\;\\text{(by SAS test)}",
  },
  {
    id: "ps13-q9",
    code: "1.3 • Q9",
    category: "ps13",
    marks: 3,
    presetMode: "aa",
    presetScale: 1.6,
    prompt: {
      mr: "सरावसंच 1.3 (9): आकृती 1.63 मध्ये △ABC च्या BC वर D असा आहे की ∠BAC = ∠ADC, तर सिद्ध करा CA² = CB × CD.",
      semi: "Practice Set 1.3 Q9 (Fig. 1.63): ∠BAC = ∠ADC वरून सिद्ध करा CA² = CB × CD.",
      en: "In Fig. 1.63, point D on BC is such that ∠BAC = ∠ADC. Prove that CA² = CB × CD.",
    },
    statementLatex: "\\angle BAC = \\angle ADC,\\; \\text{Prove } CA^2 = CB \\times CD",
    steps: [
      {
        hint: {
          mr: "पायरी १: △BAC आणि △ADC मध्ये ∠BAC ≅ ∠ADC (पक्ष) आणि ∠BCA ≅ ∠ACD (सामाईक कोन C) ⇒ AA कसोटी.",
          semi: "Step 1: Compare △BAC आणि △ADC: Given ∠BAC = ∠ADC + Common ∠C ⇒ AA Test!",
          en: "In △BAC & △ADC: ∠BAC ≅ ∠ADC (given) and ∠C is common ⇒ △BAC ~ △ADC (AA test).",
        },
        latex: "\\triangle BAC \\sim \\triangle ADC \\implies \\frac{CA}{CD} = \\frac{CB}{CA}",
      },
      {
        hint: {
          mr: "पायरी २: तिरकस गुणाकार केल्यावर CA² = CB × CD सिद्ध होते!",
          semi: "Step 2: Cross-multiply ⇒ CA² = CB × CD!",
          en: "Cross-multiplying gives CA² = CB × CD.",
        },
        latex: "CA^2 = CB \\times CD",
      },
    ],
    answerLatex: "CA^2 = CB \\times CD \\;\\text{(Proved by AA)}",
  },

  // ================= SOLVED EXAMPLES (Pages 18–20) =================
  {
    id: "ex-13-1",
    code: "Ex. 1 (AA)",
    category: "examples",
    marks: 2,
    presetMode: "aa",
    presetScale: 1.5,
    prompt: {
      mr: "उदा. (1) पान 18: △XYZ (∠Y=100°, ∠Z=30°) व △LMN (∠M=100°, ∠N=30°) समरूप आहेत का?",
      semi: "Solved Ex. 1 (Page 18): Check if △XYZ ~ △LMN with ∠Y=∠M=100°, ∠Z=∠N=30°.",
      en: "In △XYZ, ∠Y=100°, ∠Z=30°; in △LMN, ∠M=100°, ∠N=30°. Are they similar?",
    },
    statementLatex: "\\angle Y \\cong \\angle M = 100^\\circ,\\; \\angle Z \\cong \\angle N = 30^\\circ",
    steps: [
      {
        hint: {
          mr: "दोन संगत कोन समान ⇒ कोको (AA) कसोटीनुसार △XYZ ~ △LMN!",
          semi: "Two angles equal ⇒ Yes, △XYZ ~ △LMN by AA test.",
          en: "Yes, △XYZ ~ △LMN by AA test.",
        },
        latex: "\\triangle XYZ \\sim \\triangle LMN \\;\\text{(AA test)}",
      },
    ],
    answerLatex: "\\text{Yes, } \\triangle XYZ \\sim \\triangle LMN \\text{ (AA test)}",
  },
  {
    id: "ex-13-2",
    code: "Ex. 2 (SAS)",
    category: "examples",
    marks: 2,
    presetMode: "sas",
    presetScale: 2.0,
    prompt: {
      mr: "उदा. (2) पान 19 (Fig. 1.51): △PMN व △UVW मध्ये PM=6, MN=10, UV=3, VW=5 आणि ∠M ≅ ∠V तर हे त्रिकोण कोणत्या कसोटीने समरूप आहेत?",
      semi: "Solved Ex. 2 (Page 19): PM=6, MN=10, UV=3, VW=5, ∠M≅∠V → Which test proves similarity?",
      en: "Are triangles in Fig. 1.51 similar (PM=6, MN=10, UV=3, VW=5, ∠M ≅ ∠V)? If yes, by which test?",
    },
    statementLatex: "\\frac{PM}{UV} = \\frac{6}{3} = 2,\\; \\frac{MN}{VW} = \\frac{10}{5} = 2,\\; \\angle M \\cong \\angle V",
    steps: [
      {
        hint: {
          mr: "पायरी १: संगत बाजूंचे गुणोत्तर समान (2/1) आहे आणि त्या दोन बाजूंनी समाविष्ट केलेला कोन ∠M ≅ ∠V आहे.",
          semi: "Step 1: Two side pairs share ratio 2:1 AND included angle ∠M ≅ ∠V!",
          en: "Two pairs of sides have ratio 2:1 and included angles ∠M ≅ ∠V.",
        },
        latex: "\\frac{PM}{UV} = \\frac{MN}{VW} = \\frac{2}{1} \\;\\text{ and }\\; \\angle M \\cong \\angle V",
      },
      {
        hint: {
          mr: "पायरी २: बाकोबा (SAS) कसोटीनुसार △PMN ~ △UVW!",
          semi: "Step 2: By SAS Test of similarity, △PMN ~ △UVW!",
          en: "By SAS test of similarity, △PMN ~ △UVW.",
        },
        latex: "\\triangle PMN \\sim \\triangle UVW \\;(\\text{SAS test})",
      },
    ],
    answerLatex: "\\triangle PMN \\sim \\triangle UVW \\;\\text{(SAS Test)}",
  },
  {
    id: "ex-13-3",
    code: "Ex. 3 (Trap!)",
    category: "examples",
    marks: 2,
    presetMode: "trap",
    presetScale: 1.5,
    prompt: {
      mr: "उदा. (3) पान 19 (महत्त्वाचा सापळा!): आकृती 1.52 मध्ये XY/MN = 2/3, YZ/NP = 2/3 व ∠Z ≅ ∠P तर त्रिकोण समरूप आहेत का?",
      semi: "Solved Ex. 3 (Page 19 Trap!): XY/MN = YZ/NP = 2/3 आणि ∠Z ≅ ∠P → Similar आहेत का?",
      en: "In Fig. 1.52, XY/MN = 14/21 = 2/3, YZ/NP = 20/30 = 2/3 and ∠Z ≅ ∠P. Are they similar?",
    },
    statementLatex: "\\frac{XY}{MN} = \\frac{YZ}{NP} = \\frac{2}{3},\\; \\angle Z \\cong \\angle P",
    steps: [
      {
        hint: {
          mr: "सावधान! ∠Z व ∠P हे प्रमाणात असलेल्या बाजूंनी समाविष्ट केलेले कोन नाहीत (∠Y व ∠N हवे होते!).",
          semi: "Trap Check: ∠Z व ∠P हे XY–YZ व MN–NP मधील Included angles नाहीत! म्हणून समरूप नाहीत.",
          en: "∠Z and ∠P are NOT the angles included between proportional sides (∠Y & ∠N are)! Hence not guaranteed similar.",
        },
        latex: "\\text{Cannot be said to be similar (angle not included)}",
      },
    ],
    answerLatex: "\\text{Not similar (Not included angles)}",
  },
  {
    id: "ex-13-4",
    code: "Ex. 4 (Act.)",
    category: "examples",
    marks: 2,
    presetMode: "aa",
    presetScale: 1.4,
    prompt: {
      mr: "उदा. (4 - कृती) पान 20: आकृती 1.53 मध्ये BP ⊥ AC, CQ ⊥ AB तर △APB ~ △AQC दाखवण्याची कृती पूर्ण करा.",
      semi: "Solved Ex. 4 (Activity, Page 20): BP ⊥ AC, CQ ⊥ AB → Blanks भरा.",
      en: "Complete Solved Ex. 4 Activity: BP ⊥ AC, CQ ⊥ AB ⇒ prove △APB ~ △AQC.",
    },
    statementLatex: "\\angle APB = \\boxed{90}^\\circ,\\; \\angle AQC = \\boxed{90}^\\circ,\\; \\angle PAB \\cong \\angle QAC",
    steps: [
      {
        hint: {
          mr: "रिकाम्या जागा: 90°, 90°, आणि 'सामाईक कोन' (Common angle) ⇒ AA कसोटी!",
          semi: "Blanks: 90, 90, Common angle ⇒ △APB ~ △AQC (AA test).",
          en: "Blanks: 90°, 90°, common angle ⇒ △APB ~ △AQC by AA test.",
        },
        latex: "\\triangle APB \\sim \\triangle AQC \\;\\text{(AA test)}",
      },
    ],
    answerLatex: "\\text{Blanks: } 90,\\; 90,\\; \\text{Common angle}",
  },
  {
    id: "ex-13-5",
    code: "Ex. 5 (2AB)",
    category: "examples",
    marks: 3,
    presetMode: "sas",
    presetScale: 2.0,
    prompt: {
      mr: "उदा. (5) पान 20: चौकोन ABCD चे कर्ण Q मध्ये छेदतात. 2QA = QC, 2QB = QD तर सिद्ध करा CD = 2AB.",
      semi: "Solved Ex. 5 (Page 20): 2QA = QC, 2QB = QD ⇒ Prove CD = 2AB.",
      en: "Diagonals of ABCD meet at Q. If 2QA = QC and 2QB = QD, prove DC = 2AB.",
    },
    statementLatex: "\\frac{QA}{QC} = \\frac{QB}{QD} = \\frac{1}{2}",
    steps: [
      {
        hint: {
          mr: "पायरी १: △AQB ~ △CQD (SAS कसोटी: 1/2 गुणोत्तर + विरुद्ध कोन ∠AQB ≅ ∠DQC).",
          semi: "Step 1: QA/QC = QB/QD = 1/2 आणि Opposite ∠s ⇒ SAS Test ने △AQB ~ △CQD!",
          en: "QA/QC = QB/QD = 1/2 and opposite ∠AQB ≅ ∠DQC ⇒ △AQB ~ △CQD (SAS test).",
        },
        latex: "\\frac{AB}{CD} = \\frac{AQ}{CQ} = \\frac{1}{2} \\implies 2AB = CD",
      },
    ],
    answerLatex: "CD = 2AB \\;\\text{(SAS Test)}",
  },
];

export const SIMILARITY_M3_QUIZ: TrigQuizQuestion[] = [
  {
    id: "sim3-q1",
    question: {
      mr: "जर △ABC व △PQR मध्ये AB/QR = BC/PR = CA/PQ तर अचूक समरूपता कोणती? (संकीर्ण 1 Q1(1))",
      semi: "Problem Set 1 Q1(1): AB/QR = BC/PR = CA/PQ ⇒ कोणते विधान सत्य आहे?",
      en: "Problem Set 1 Q1(1): If AB/QR = BC/PR = CA/PQ, which similarity statement holds?",
    },
    options: [
      { label: "△PQR ~ △CAB", correct: true },
      { label: "△PQR ~ △ABC", correct: false },
      { label: "△CBA ~ △PQR", correct: false },
      { label: "△BCA ~ △PQR", correct: false },
    ],
    explanation: {
      mr: "A↔Q, B↔R, C↔P (कारण B हे PR व QR मध्ये तर R हे PR व QR मध्ये कॉमन!). म्हणून P↔C, Q↔A, R↔B ⇒ △PQR ~ △CAB.",
      semi: "B↔R आणि C↔P आणि A↔Q संगती जुळवा ⇒ △PQR ~ △CAB!",
      en: "Matching vertices: P↔C, Q↔A, R↔B ⇒ △PQR ~ △CAB.",
    },
    explanationLatex: "P\\leftrightarrow C,\\; Q\\leftrightarrow A,\\; R\\leftrightarrow B \\implies \\triangle PQR \\sim \\triangle CAB",
  },
  {
    id: "sim3-q2",
    question: {
      mr: "△DEF व △PQR मध्ये ∠D ≅ ∠Q व ∠R ≅ ∠E तर खालीलपैकी 'असत्य' (False) विधान कोणते? (संकीर्ण 1 Q1(2))",
      semi: "Problem Set 1 Q1(2): ∠D≅∠Q, ∠R≅∠E (⇒ △DEF ~ △QRP). कोणते विधान FALSE आहे?",
      en: "Problem Set 1 Q1(2): In △DEF & △PQR, ∠D≅∠Q and ∠R≅∠E. Which statement is FALSE?",
    },
    options: [
      { label: "DE/QR = DF/PQ", latex: "\\frac{DE}{QR} = \\frac{DF}{PQ}", correct: false },
      { label: "EF/PR = DF/PQ", latex: "\\frac{EF}{PR} = \\frac{DF}{PQ}", correct: false },
      { label: "DE/PQ = EF/RP", latex: "\\frac{DE}{PQ} = \\frac{EF}{RP}", correct: true },
      { label: "EF/RP = DE/QR", latex: "\\frac{EF}{RP} = \\frac{DE}{QR}", correct: false },
    ],
    explanation: {
      mr: "D↔Q, E↔R, F↔P संगतीनुसार DE/QR = EF/RP = DF/QP हे तिन्ही गुणोत्तर सत्य आहेत; परंतु DE/PQ = EF/RP मध्ये DE ला QR ऐवजी PQ घेतल्याने ते असत्य आहे!",
      semi: "D↔Q, E↔R, F↔P ⇒ DE/QR = EF/RP = DF/PQ हे ३ खरे आहेत; पण DE/PQ = EF/RP हे FALSE आहे!",
      en: "From D↔Q, E↔R, F↔P: DE/QR = EF/RP = DF/QP holds, making DE/PQ = EF/RP false!",
    },
    explanationLatex: "\\triangle DEF \\sim \\triangle QRP \\implies \\frac{DE}{QR} = \\frac{EF}{RP} = \\frac{DF}{QP}",
  },
  {
    id: "sim3-q3",
    question: {
      mr: "△ABC व △DEF मध्ये ∠B=∠E, ∠F=∠C आणि AB = 3DE असल्यास सत्य विधान कोणते? (संकीर्ण 1 Q1(3))",
      semi: "Problem Set 1 Q1(3): ∠B=∠E, ∠F=∠C, AB = 3DE ⇒ कोणते विधान सत्य?",
      en: "Problem Set 1 Q1(3): In △ABC & △DEF, ∠B=∠E, ∠F=∠C and AB = 3DE. Which statement is true?",
    },
    options: [
      { label: "Similar, but not congruent", correct: true },
      { label: "Neither congruent nor similar", correct: false },
      { label: "Congruent & similar", correct: false },
      { label: "None of these", correct: false },
    ],
    explanation: {
      mr: "AA कसोटीने ते समरूप (Similar) आहेत, परंतु AB = 3DE (असमान बाजू) असल्याने एकरूप (Congruent) नाहीत!",
      semi: "AA Test ने Similar आहेत, पण AB ≠ DE मुळे Congruent नाहीत!",
      en: "Similar by AA test, but not congruent because AB = 3DE (sides unequal).",
    },
    explanationLatex: "\\triangle ABC \\sim \\triangle DEF \\;(\\text{AA}),\\; AB \\neq DE",
  },
  {
    id: "sim3-q4",
    question: {
      mr: "4 मी खांबाची सावली 6 मी पडते, तर त्याच वेळी 8 मी खांबाची सावली किती मी असेल?",
      semi: "Set 1.3 Q3: 4m pole shadow 6m ⇒ 8m pole shadow?",
      en: "A 4 m pole casts a 6 m shadow. At the same time, an 8 m pole casts a shadow of:",
    },
    options: [
      { label: "12 m", correct: true },
      { label: "3 m", correct: false },
      { label: "10 m", correct: false },
      { label: "16 m", correct: false },
    ],
    explanation: {
      mr: "4/8 = 6/x ⇒ x = 12 मीटर!",
      semi: "Triangles similar (AA test) ⇒ 4/8 = 6/x ⇒ x = 12 m!",
      en: "4/8 = 6/x ⇒ x = 12 m.",
    },
    explanationLatex: "\\frac{4}{8} = \\frac{6}{x} \\implies x = 12\\text{ m}",
  },
  {
    id: "sim3-q5",
    question: {
      mr: "समलंब चौकोन ABCD मध्ये AB || DC, AB = 20, DC = 6, OB = 15 तर OD किती?",
      semi: "Set 1.3 Q6: AB=20, DC=6, OB=15 → OD = ?",
      en: "In trapezium ABCD (AB || DC), diagonals meet at O. AB=20, DC=6, OB=15. Find OD:",
    },
    options: [
      { label: "4.5", correct: true },
      { label: "5.5", correct: false },
      { label: "50", correct: false },
      { label: "9", correct: false },
    ],
    explanation: {
      mr: "OD/15 = 6/20 ⇒ OD = 90/20 = 4.5!",
      semi: "OD/OB = DC/AB ⇒ OD/15 = 6/20 ⇒ OD = 4.5!",
      en: "OD/15 = 6/20 ⇒ OD = 4.5.",
    },
    explanationLatex: "OD = \\frac{6 \\times 15}{20} = 4.5",
  },
  {
    id: "sim3-q6",
    question: {
      mr: "△XYZ मध्ये XY/MN = YZ/NP = 2/3 आणि ∠Z ≅ ∠P (जे समाविष्ट कोन नाहीत) असल्यास ते त्रिकोण समरूप आहेत का?",
      semi: "Solved Ex. 3 Check: बाजू प्रमाणात पण Angle included नसल्यास कोणती कसोटी लागते?",
      en: "If XY/MN = YZ/NP = 2/3 and non-included angles ∠Z ≅ ∠P, are the triangles guaranteed similar?",
    },
    options: [
      { label: "No (Included angle needed)", correct: true },
      { label: "Yes, by SAS test", correct: false },
      { label: "Yes, by AA test", correct: false },
      { label: "Yes, by SSS test", correct: false },
    ],
    explanation: {
      mr: "बाकोबा (SAS) कसोटीसाठी प्रमाणातील दोन बाजूंनी समाविष्ट केलेलाच (मधला) कोन एकरूप असावा लागतो!",
      semi: "SAS साठी कोन बाजूंच्या मध्ये (Included) असणे बंधनकारक आहे!",
      en: "SAS test requires the congruent angle to be the included angle between the proportional sides.",
    },
    explanationLatex: "\\text{Included angles } \\angle Y \\;\\&\\; \\angle N \\text{ needed for SAS!}",
  },
];
