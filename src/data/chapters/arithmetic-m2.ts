import type { LocalizedText } from "@/lib/i18n";
import type { Alg3ConceptStep, Alg3QuizQuestion } from "./arithmetic-progression";

export type Alg3M2Mode =
  | "formula-blocks"
  | "jump-arcs"
  | "divisibility-grid"
  | "simultaneous-ap";

export interface Alg3M2Problem {
  id: string;
  code: string;
  category: "set32" | "examples";
  marks: 1 | 2 | 3 | 4;
  presetMode: Alg3M2Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALG3_M2_CONCEPTS: (Alg3ConceptStep & { linkedMode: Alg3M2Mode })[] = [
  {
    id: "alg3-m2-c1",
    linkedMode: "formula-blocks",
    title: {
      mr: "१. n वे पद सूत्र का? (a ला (n−1) वेळा d का जोडतात?)",
      semi: "1. Why tₙ = a + (n − 1)d and NOT nd? (p. 62)",
      en: "1. Structural Derivation of tₙ = a + (n − 1)d",
    },
    formula:
      "\\begin{gathered} t_1 = a,\\quad t_2 = a+d,\\quad t_3 = a+2d \\\\ t_n = a + (n-1)d \\end{gathered}",
    explanation: {
      mr: "पहिल्या पदात (t₁ = a) एकही d नसतो (0 × d). दुसऱ्या पदात 1 वेळा d, तिसऱ्या पदात 2 वेळा d — म्हणूनच n व्या पदापर्यंत पोहोचण्यासाठी पाया a वर फक्त (n−1) निळ्या d विटा चढवतात!",
      semi: "Notice pillar t₁ has 0 cyan d-bricks on top of base block a, t₂ has 1 d-brick, t₃ has 2 d-bricks... So the nth pillar stacks exactly (n − 1) d-bricks onto base a!",
      en: "Slide a, d, and n above to watch each term build as one indigo base block a plus exactly (n − 1) cyan d-bricks.",
    },
  },
  {
    id: "alg3-m2-c2",
    linkedMode: "jump-arcs",
    title: {
      mr: "२. n वे पद शोधणे व एखादी संख्या श्रेढीत आहे का ते तपासणे (पान ६३)",
      semi: "2. Direct Jump to t₁₀₀ & Membership Test (p. 63)",
      en: "2. Finding Distant Terms & Testing Membership",
    },
    formula:
      "\\begin{gathered} t_n = 5+(n-1)3 \\implies t_{100} = 302 \\\\ 61 \\implies n = \\frac{59}{3} \\notin \\mathbb{N} \\end{gathered}",
    explanation: {
      mr: "5, 8, 11, ... साठी t₁₀₀ = 5 + 99×3 = 302 क्षणात निघते. एखादी संख्या (जसे 61 किंवा 301) श्रेढीत आहे का हे तपासताना n ची किंमत धन पूर्णांक (Natural Number) आली तरच ती संख्या श्रेढीत असते!",
      semi: "For 5, 8, 11, ..., 92 lands cleanly at n = 30, whereas 61 gives n = 59/3 (not a whole counting number!). Also watch Kabir's height reach an impossible 210 cm at age 15 if human growth were an A.P.!",
      en: "A number belongs to the A.P. if and only if solving tₙ = value yields a positive integer n ∈ N.",
    },
  },
  {
    id: "alg3-m2-c3",
    linkedMode: "divisibility-grid",
    title: {
      mr: "३. ठरावीक संख्येने भाग जाणाऱ्या संख्या मोजणे (Ex. 4, 3.2 Q6, Q9)",
      semi: "3. Counting Numbers Divisible by k in Any Range",
      en: "3. Divisible Numbers Counter (2-Digit ÷ 4, 3-Digit ÷ 5)",
    },
    formula: "\\text{First } a,\\ \\text{Last } t_n \\implies n = \\frac{t_n - a}{d} + 1",
    explanation: {
      mr: "विभाज्य संख्या मोजताना नेहमी तीन गोष्टी निश्चित करा: पहिले पद a, शेवटचे पद tₙ व भाजक d. दोन अंकी ÷ 4 साठी 12..96 (n=22), तर तीन अंकी ÷ 5 साठी 100..995 (n=180)!",
      semi: "Identify the very first valid multiple a, the very last multiple tₙ, and step d = divisor. For 3-digit numbers divisible by 5: 100, 105, ..., 995 gives n = 180!",
      en: "Pin down start a and end tₙ inside the range, then solve tₙ = a + (n − 1)d for exact count n.",
    },
  },
  {
    id: "alg3-m2-c4",
    linkedMode: "simultaneous-ap",
    title: {
      mr: "४. दोन पदांवरून संपूर्ण A.P. व t₄₁ शोधणे (Ex. 5 & 3.2 Q7)",
      semi: "4. Two Known Terms Bridge Solver (p. 65 Ex. 5 & Q7)",
      en: "4. Solving a and d from Two Given Terms",
    },
    formula: "t_q - t_p = (q - p)d \\implies d = \\frac{t_q - t_p}{q - p}",
    explanation: {
      mr: "जर t₁₀ = 25 आणि t₁₈ = 41 दिले असतील, तर 18 − 10 = 8 पायऱ्यांत 41 − 25 = 16 वाढ ⇒ d = 2 आणि मागे येऊन a = 7 मिळतो. त्यानंतर कोणतेही t₃₈ वा t₄₁ पद त्वरित निघते!",
      semi: "Two distant pillars (like t₁₀ = 25 and t₁₈ = 41) are separated by (18 − 10) = 8 equal d-steps! Solve 8d = 16 ⇒ d = 2, trace back to a = 7, then jump forward to t₃₈ = 81.",
      en: "Form simultaneous equations tₚ = a + (p−1)d and t(q) = a + (q−1)d, subtract to get d, then find a.",
    },
  },
];

export const ALG3_M2_PROBLEMS: Alg3M2Problem[] = [
  // ── Practice Set 3.2 (Page 66) ──
  {
    id: "ps32-q1-all",
    code: "3.2 • Q1(1–4)",
    category: "set32",
    marks: 3,
    presetMode: "formula-blocks",
    prompt: {
      mr: "सरावसंच 3.2 प्रश्न 1 (1 ते 4): खाली दिलेल्या अंकगणिती श्रेढीवरून चौकटींत योग्य संख्या लिहा.",
      semi: "Set 3.2 Q1(1–4): Fill the textbook activity boxes correctly for all 4 A.P.s.",
      en: "Practice Set 3.2 Q1(1–4): Complete the activity boxes from the given A.P.s.",
    },
    statementLatex:
      "\\begin{gathered} (1)\\ 1, 8, 15, 22, \\dots \\\\ (2)\\ 3, 6, 9, 12, \\dots \\\\ (3)\\ -3, -8, -13, -18, \\dots \\\\ (4)\\ 70, 60, 50, 40, \\dots \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) a = [1], t₁ = [1], t₂ = [8], t₃ = [15]; t₂−t₁ = [8]−[1] = [7]; t₃−t₂ = [15]−[8] = [7]; d = [7].",
          semi: "(1) a=[1], t₁=[1], t₂=[8], t₃=[15]; t₂−t₁=[8]−[1]=[7]; t₃−t₂=[15]−[8]=[7]; d=[7].",
          en: "(1) t₁=1, t₂=8, t₃=15; t₂−t₁ = 8−1 = 7; t₃−t₂ = 15−8 = 7 ⇒ d = 7.",
        },
        latex:
          "\\begin{gathered} (1)\\ a=1,\\ t_1=1,\\ t_2=8,\\ t_3=15 \\\\ t_2-t_1 = 8-1 = 7 \\\\ t_3-t_2 = 15-8 = 7 \\implies d = 7 \\end{gathered}",
      },
      {
        hint: {
          mr: "(2) t₁=[3], t₂=[6], t₃=[9], t₄=[12]; t₂−t₁=[3], t₃−t₂=[3] ⇒ d=[3]. (3) इंग्लिश आवृत्तीत क्रम (t₃, t₂, t₄, t₁) असा आहे: t₁=[−3], t₂=[−8], t₃=[−13], t₄=[−18]; t₂−t₁=[−5], t₃−t₂=[−5] ⇒ a=[−3], d=[−5].",
          semi: "(2) 3,6,9,12; t₂−t₁=[3], t₃−t₂=[3] ⇒ d=[3]. (3) English book orders boxes t₃, t₂, t₄, t₁: t₃=−13, t₂=−8, t₄=−18, t₁=−3; t₂−t₁=[−5], t₃−t₂=[−5]; a=[−3], d=[−5].",
          en: "(2) t₁=3..t₄=12; t₂−t₁=3, t₃−t₂=3 ⇒ d=3. (3) Match shuffled box order (t₃,t₂,t₄,t₁) to (−13,−8,−18,−3); t₂−t₁=−5, t₃−t₂=−5 ⇒ a=−3, d=−5.",
        },
        latex:
          "\\begin{gathered} (2)\\ t_2-t_1=3,\\ t_3-t_2=3 \\implies d = 3 \\\\ (3)\\ t_2-t_1=-5,\\ t_3-t_2=-5 \\\\ a=-3,\\ d=-5 \\end{gathered}",
      },
      {
        hint: {
          mr: "(4) 70, 60, 50, 40, ... मध्ये t₁ = [70], t₂ = [60], t₃ = [50]; t₂−t₁ = 60−70 = −10, t₃−t₂ = 50−60 = −10 ⇒ a = [70], d = [−10].",
          semi: "(4) 70, 60, 50, 40, ... ⇒ t₁=[70], t₂=[60], t₃=[50]; t₂−t₁=−10, t₃−t₂=−10 ⇒ a=[70], d=[−10].",
          en: "(4) t₁=70, t₂=60, t₃=50; t₂−t₁ = −10 = t₃−t₂ ⇒ a = 70, d = −10.",
        },
        latex:
          "\\begin{gathered} (4)\\ t_1=70,\\ t_2=60,\\ t_3=50 \\\\ t_2-t_1 = -10 \\implies a=70,\\ d=-10 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (1)\\ d=7 \\qquad (2)\\ d=3 \\\\ (3)\\ a=-3,\\ d=-5 \\qquad (4)\\ a=70,\\ d=-10 \\end{gathered}",
  },
  {
    id: "ps32-q2-q3",
    code: "3.2 • Q2 & Q3",
    category: "set32",
    marks: 3,
    presetMode: "formula-blocks",
    prompt: {
      mr: "सरावसंच 3.2 प्रश्न 2 व 3: (2) −12, −5, 2, 9, ... ही A.P. असल्यास 20 वे पद काढा. (3) 12, 16, 20, 24, ... चे 24 वे पद काढा.",
      semi: "Set 3.2 Q2 & Q3: Verify A.P. & find t₂₀ for −12, −5, 2, ...; find t₂₄ for 12, 16, 20, ...",
      en: "Practice Set 3.2 Q2 & Q3: Compute 20th and 24th terms.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q2: } -12, -5, 2, 9, 16 \\\\ 23, 30, \\dots \\ (\\text{find } t_{20}) \\\\ \\text{Q3: } 12, 16, 20, 24, \\dots \\ (t_{24}=?) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q2: फरक −5−(−12)=7, 2−(−5)=7, 9−2=7 स्थिर आहे ⇒ A.P. आहे (a = −12, d = 7).",
          semi: "Q2: Differences (−5)−(−12)=7, 2−(−5)=7, 9−2=7 are constant ⇒ A.P. with a = −12, d = 7.",
          en: "Q2: Constant difference d = 7 confirms it is an A.P.",
        },
        latex:
          "\\begin{gathered} \\text{Q2: } t_2-t_1 = t_3-t_2 = 7 \\implies \\text{A.P.} \\\\ a = -12,\\ d = 7 \\\\ t_{20} = -12 + (20-1)\\times 7 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q2: t₂₀ = −12 + 19 × 7 = −12 + 133 = 121.",
          semi: "Q2: t₂₀ = −12 + 133 = 121.",
          en: "Q2 gives t₂₀ = 121.",
        },
        latex: "t_{20} = -12 + 133 = 121",
      },
      {
        hint: {
          mr: "Q3: 12, 16, 20, 24, ... मध्ये a = 12, d = 16−12 = 4 ⇒ t₂₄ = 12 + (24−1)×4 = 12 + 92 = 104.",
          semi: "Q3: a = 12, d = 4 ⇒ t₂₄ = 12 + 23 × 4 = 12 + 92 = 104.",
          en: "Q3: 12 + 23(4) = 104.",
        },
        latex: "\\text{Q3: } t_{24} = 12 + 23\\times 4 = 12 + 92 = 104",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q2: A.P., } t_{20} = 121 \\\\ \\text{Q3: } t_{24} = 104 \\end{gathered}",
  },
  {
    id: "ps32-q4-q5",
    code: "3.2 • Q4 & Q5",
    category: "set32",
    marks: 2,
    presetMode: "jump-arcs",
    prompt: {
      mr: "सरावसंच 3.2 प्रश्न 4 व 5: (4) 7, 13, 19, 25, ... चे 19 वे पद; (5) 9, 4, −1, −6, −11, ... चे 27 वे पद काढा.",
      semi: "Set 3.2 Q4 & Q5: Find t₁₉ of 7, 13, 19, ... and t₂₇ of 9, 4, −1, −6, ...",
      en: "Practice Set 3.2 Q4 & Q5: Compute t₁₉ and t₂₇.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q4: } 7, 13, 19, 25, \\dots \\ (t_{19}=?) \\\\ \\text{Q5: } 9, 4, -1, -6, -11, \\dots \\ (t_{27}=?) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q4: a = 7, d = 13 − 7 = 6, n = 19 ⇒ t₁₉ = 7 + (19−1)×6 = 7 + 18×6 = 7 + 108 = 115.",
          semi: "Q4: a = 7, d = 6 ⇒ t₁₉ = 7 + 18 × 6 = 7 + 108 = 115.",
          en: "Q4: t₁₉ = 115.",
        },
        latex: "t_{19} = 7 + (19-1)\\times 6 = 7 + 108 = 115",
      },
      {
        hint: {
          mr: "Q5: a = 9, d = 4 − 9 = −5, n = 27 ⇒ t₂₇ = 9 + (27−1)×(−5) = 9 − 130 = −121.",
          semi: "Q5: a = 9, d = −5 ⇒ t₂₇ = 9 + 26 × (−5) = 9 − 130 = −121.",
          en: "Q5: Decreasing step d = −5 gives t₂₇ = −121.",
        },
        latex: "t_{27} = 9 + 26\\times(-5) = 9 - 130 = -121",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q4: } t_{19} = 115 \\\\ \\text{Q5: } t_{27} = -121 \\end{gathered}",
  },
  {
    id: "ps32-q6-q9",
    code: "3.2 • Q6 & Q9",
    category: "set32",
    marks: 3,
    presetMode: "divisibility-grid",
    prompt: {
      mr: "सरावसंच 3.2 प्रश्न 6 व 9: (6) तीन अंकी नैसर्गिक संख्यासमूहात 5 ने भाग जाणाऱ्या किती संख्या आहेत? (9) 10 ते 250 मध्ये 4 ने विभाज्य किती संख्या?",
      semi: "Set 3.2 Q6 & Q9: Count (6) 3-digit natural numbers divisible by 5; (9) 10 to 250 divisible by 4.",
      en: "Practice Set 3.2 Q6 & Q9: Divisible number counts.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q6 (3-digit } \\div 5\\text{):} \\\\ 100, 105, 110, \\dots, 995 \\\\ \\text{Q9 (10 to 250 } \\div 4\\text{):} \\\\ 12, 16, 20, \\dots, 248 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q6: पहिली तीन अंकी 5 ने विभाज्य संख्या a = 100, शेवटची tₙ = 995, d = 5.",
          semi: "Q6: Smallest 3-digit multiple = 100, largest = 995, step d = 5.",
          en: "Q6 uses a = 100, d = 5, tₙ = 995.",
        },
        latex:
          "\\begin{gathered} 995 = 100 + (n-1)5 \\\\ 895 = 5(n-1) \\implies n = 180 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q9: 10 नंतर पहली 4 ने विभाज्य संख्या a = 12 व 250 आधीची शेवटची tₙ = 248 (250 ला 4 ने नि:शेष भाग जात नाही!), d = 4.",
          semi: "Q9: Note 10 and 250 are NOT divisible by 4! First is a = 12, last is tₙ = 248, step d = 4.",
          en: "Q9: First multiple after 10 is 12; last before 250 is 248.",
        },
        latex:
          "\\begin{gathered} 248 = 12 + (n-1)4 \\\\ 236 = 4(n-1) \\implies n = 60 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q6: } 180 \\text{ numbers} \\\\ \\text{Q9: } 60 \\text{ numbers} \\end{gathered}",
  },
  {
    id: "ps32-q7-q10",
    code: "3.2 • Q7 & Q10",
    category: "set32",
    marks: 3,
    presetMode: "simultaneous-ap",
    prompt: {
      mr: "सरावसंच 3.2 प्रश्न 7 व 10: (7) t₁₁ = 16 व t₂₁ = 29 तर t₄₁ काढा. (10) 17 वे पद 10 व्या पदापेक्षा 7 ने जास्त तर d काढा.",
      semi: "Set 3.2 Q7 & Q10: (7) t₁₁=16, t₂₁=29 ⇒ find t₄₁; (10) t₁₇ = t₁₀ + 7 ⇒ find d.",
      en: "Practice Set 3.2 Q7 & Q10: Solving via two terms and difference.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q7: } t_{11} = 16,\\ t_{21} = 29 \\implies t_{41} = ? \\\\ \\text{Q10: } t_{17} = t_{10} + 7 \\implies d = ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q7: t₁₁ = a + 10d = 16 (I) आणि t₂₁ = a + 20d = 29 (II). (II) − (I) करून 10d = 13 ⇒ d = 1.3 (13/10).",
          semi: "Q7: a + 10d = 16 and a + 20d = 29 ⇒ subtracting gives 10d = 13 ⇒ d = 1.3.",
          en: "Subtracting the two term equations solves d = 1.3.",
        },
        latex:
          "\\begin{gathered} 10d = 29 - 16 = 13 \\implies d = 1.3 \\\\ a = 16 - 10(1.3) = 3 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q7: आता t₄₁ = a + 40d = 3 + 40 × 1.3 = 3 + 52 = 55! (किंवा 29 + 20 × 1.3 = 55).",
          semi: "Q7: t₄₁ = 3 + 40 × 1.3 = 3 + 52 = 55.",
          en: "Substitute a = 3, d = 1.3 into t₄₁.",
        },
        latex: "t_{41} = 3 + 40(1.3) = 3 + 52 = 55",
      },
      {
        hint: {
          mr: "Q10: (a + 16d) = (a + 9d) + 7 ⇒ 16d − 9d = 7 ⇒ 7d = 7 ⇒ d = 1.",
          semi: "Q10: a + 16d = a + 9d + 7 ⇒ 7d = 7 ⇒ d = 1.",
          en: "Q10: 7d = 7 gives d = 1.",
        },
        latex:
          "\\begin{gathered} \\text{Q10: } (a+16d) - (a+9d) = 7 \\\\ 7d = 7 \\implies d = 1 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Q7: } t_{41} = 55 \\qquad | \\qquad \\text{Q10: } d = 1",
  },
  {
    id: "ps32-q8",
    code: "3.2 • Q8",
    category: "set32",
    marks: 2,
    presetMode: "jump-arcs",
    prompt: {
      mr: "सरावसंच 3.2 प्रश्न 8: 11, 8, 5, 2, ... या अंकगणिती श्रेढीत −151 ही संख्या कितवे पद असेल?",
      semi: "Set 3.2 Q8: In A.P. 11, 8, 5, 2, ..., which term is number −151?",
      en: "Practice Set 3.2 Q8: Find term index n of −151 in 11, 8, 5, 2, ...",
    },
    statementLatex:
      "\\begin{gathered} 11, 8, 5, 2, \\dots \\\\ \\text{If } t_n = -151,\\ \\text{find } n \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "येथे a = 11, d = 8 − 11 = −3 आणि tₙ = −151.",
          semi: "Here a = 11, d = 8 − 11 = −3, and tₙ = −151.",
          en: "Set up tₙ = a + (n − 1)d.",
        },
        latex: "-151 = 11 + (n-1)(-3)",
      },
      {
        hint: {
          mr: "−151 − 11 = −3(n−1) ⇒ −162 = −3(n−1) ⇒ n − 1 = 54 ⇒ n = 55.",
          semi: "−162 = −3(n−1) ⇒ n − 1 = 54 ⇒ n = 55.",
          en: "Dividing −162 by −3 gives n − 1 = 54.",
        },
        latex: "-162 = -3(n-1) \\implies n-1 = 54 \\implies n = 55",
      },
    ],
    answerLatex: "-151 \\text{ is the } 55^{\\text{th}} \\text{ term } (n = 55)",
  },

  // ── Textbook Examples & Let's Think (Pages 62–65) ──
  {
    id: "ex32-think-62-63",
    code: "p.62–63 • Think",
    category: "examples",
    marks: 3,
    presetMode: "jump-arcs",
    prompt: {
      mr: "पान ६२–६३ विचार करूया: (1) 5, 8, 11, 14, ... चे 100 वे पद व 92, 61 श्रेढीत आहेत का? (2) कबीरची वय 15 वयात उंची!",
      semi: "pp. 62–63 Let's Think: Check 92 & 61 in 5,8,11,14,..., find t₁₀₀, and Kabir's height at age 15.",
      en: "Textbook Let's Think (pp. 62–63): Membership checks & Kabir's height.",
    },
    statementLatex:
      "\\begin{gathered} 5, 8, 11, 14, \\dots \\\\ (t_{100}=?,\\ 92 \\in \\text{AP}?,\\ 61 \\in \\text{AP}?) \\\\ \\text{Kabir height: } 70, 80, 90, \\dots \\ (n=15) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "a=5, d=3 ⇒ t₁₀₀ = 5 + 99×3 = 302. जर tₙ = 92 ⇒ 92 = 3n + 2 ⇒ 3n = 90 ⇒ n = 30 (आहे ✓!).",
          semi: "t₁₀₀ = 5 + 99×3 = 302. For 92: 92 = 5 + 3(n−1) = 3n + 2 ⇒ n = 30 ∈ N (YES!).",
          en: "92 sits cleanly at the 30th term.",
        },
        latex: "t_{100} = 302,\\qquad 92 = 3n+2 \\implies n = 30\\ (\\text{Yes!})",
      },
      {
        hint: {
          mr: "जर tₙ = 61 ⇒ 61 = 3n + 2 ⇒ 3n = 59 ⇒ n = 59/3 (नैसर्गिक संख्या नाही ⇒ 61 श्रेढीत नाही!).",
          semi: "For 61: 61 = 3n + 2 ⇒ n = 59/3 ∉ N (61 is NOT in A.P.!).",
          en: "59/3 is not a natural number so 61 is not a term.",
        },
        latex: "61 = 3n+2 \\implies n = \\frac{59}{3} \\notin \\mathbb{N}\\ (\\text{Not in A.P.})",
      },
      {
        hint: {
          mr: "कबीरची उंची: a = 70 सेमी, d = 10 सेमी, n = 15 ⇒ t₁₅ = 70 + 14×10 = 210 सेमी (~7 फूट! त्यामुळे मीरामावशी थक्क झाली कारण मानवी उंची अनंत A.P. ने वाढत नाही!).",
          semi: "Kabir: a=70 cm, d=10 cm, n=15 ⇒ t₁₅ = 70 + 140 = 210 cm (~6 ft 11 in! Aunt Meera was shocked because growth is not an A.P.).",
          en: "If assumed as A.P., Kabir's 15-year height would be 210 cm!",
        },
        latex: "\\text{Kabir } t_{15} = 70 + (15-1)\\times 10 = 210\\text{ cm}",
      },
    ],
    answerLatex:
      "\\begin{gathered} t_{100}=302,\\quad 92\\text{ is } t_{30} \\\\ 61 \\notin \\text{A.P.},\\quad \\text{Kabir} = 210\\text{ cm} \\end{gathered}",
  },
  {
    id: "ex32-solved-1to3",
    code: "p.64 • Ex.(1–3)",
    category: "examples",
    marks: 3,
    presetMode: "formula-blocks",
    prompt: {
      mr: "सोडवलेली उदा. (1–3) (पान ६४): (1) 3, 8, 13, ... चे tₙ व t₃₀; (2) 2, 11, 20, ... चे कितवे पद 560; (3) 5, 11, 17, ... मध्ये 301 आहे का?",
      semi: "Solved Ex.(1–3) (p.64): tₙ & t₃₀ of 3,8,13...; term index of 560 in 2,11,20...; test 301.",
      en: "Textbook Ex. (1)–(3) Solutions (p. 64).",
    },
    statementLatex:
      "\\begin{gathered} \\text{(1) } 3, 8, 13, 18, \\dots \\ (t_n=?,\\ t_{30}=?) \\\\ \\text{(2) } 2, 11, 20, 29, \\dots \\ (t_n = 560) \\\\ \\text{(3) Is } 301 \\in \\{5, 11, 17, 23, \\dots\\}? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) a=3, d=5 ⇒ tₙ = 3 + (n−1)5 = 5n − 2. म्हणून t₃₀ = 5(30) − 2 = 148.",
          semi: "(1) tₙ = 3 + 5(n−1) = 5n − 2; hence t₃₀ = 150 − 2 = 148.",
          en: "Ex.(1): tₙ = 5n − 2 and t₃₀ = 148.",
        },
        latex: "(1)\\ t_n = 5n - 2 \\implies t_{30} = 148",
      },
      {
        hint: {
          mr: "(2) a=2, d=9, tₙ=560 ⇒ 560 = 2 + (n−1)9 = 9n − 7 ⇒ 9n = 567 ⇒ n = 63.",
          semi: "(2) 560 = 2 + 9(n−1) ⇒ 9n = 567 ⇒ n = 63rd term.",
          en: "Ex.(2): 567 / 9 = 63rd term.",
        },
        latex: "(2)\\ 560 = 9n - 7 \\implies 9n = 567 \\implies n = 63",
      },
      {
        hint: {
          mr: "(3) a=5, d=6 ⇒ 301 = 5 + (n−1)6 = 6n − 1 ⇒ 6n = 302 ⇒ n = 302/6 (पूर्णांक नाही ⇒ 301 नाही!).",
          semi: "(3) 301 = 6n − 1 ⇒ n = 302/6 (not a positive integer ⇒ 301 is NOT in sequence).",
          en: "Ex.(3): 302/6 is not an integer, so 301 is absent.",
        },
        latex: "(3)\\ 301 = 6n - 1 \\implies n = \\frac{302}{6} \\notin \\mathbb{N}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (1)\\ t_n=5n-2,\\ t_{30}=148 \\\\ (2)\\ n=63 \\qquad (3)\\ 301 \\notin \\text{A.P.} \\end{gathered}",
  },
  {
    id: "ex32-solved-4-5",
    code: "p.64–65 • Ex.(4–5)",
    category: "examples",
    marks: 4,
    presetMode: "simultaneous-ap",
    prompt: {
      mr: "सोडवलेली उदा. (4–5) (पान ६४–६५): (4) 4 ने भाग जाणाऱ्या दोन अंकी संख्या किती? (5) t₁₀ = 25 व t₁₈ = 41 तर t₃₈ व tₙ=99 साठी n काढा.",
      semi: "Solved Ex.(4–5) (pp.64–65): (4) 2-digit numbers ÷ 4; (5) t₁₀=25, t₁₈=41 ⇒ t₃₈ & n for 99.",
      en: "Textbook Ex. (4) & (5) Solutions (pp. 64–65).",
    },
    statementLatex:
      "\\begin{gathered} \\text{(4) } 12, 16, 20, \\dots, 96 \\ (n=?) \\\\ \\text{(5) } t_{10}=25,\\ t_{18}=41 \\\\ \\implies t_{38}=?,\\ n \\text{ for } t_n=99 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(4) a = 12, d = 4, tₙ = 96 ⇒ 96 = 12 + (n−1)4 = 4n + 8 ⇒ 4n = 88 ⇒ n = 22 संख्या.",
          semi: "(4) 96 = 12 + 4(n−1) ⇒ 4n = 88 ⇒ n = 22 two-digit numbers.",
          en: "Ex.(4) gives 22 two-digit multiples of 4.",
        },
        latex: "(4)\\ 96 = 12 + (n-1)4 \\implies 4n = 88 \\implies n = 22",
      },
      {
        hint: {
          mr: "(5) a + 9d = 25 (I) व a + 17d = 41 (II) ⇒ 8d = 16 ⇒ d = 2, म्हणून a = 25 − 18 = 7.",
          semi: "(5) a + 9d = 25, a + 17d = 41 ⇒ 8d = 16 ⇒ d = 2 ⇒ a = 7.",
          en: "Solve simultaneous equations for d = 2 and a = 7.",
        },
        latex: "(5)\\ 8d = 41 - 25 = 16 \\implies d = 2,\\quad a = 7",
      },
      {
        hint: {
          mr: "(5) t₃₈ = 7 + 37×2 = 7 + 74 = 81. तसेच 99 = 7 + (n−1)2 ⇒ 99 = 5 + 2n ⇒ 2n = 94 ⇒ n = 47 वे पद.",
          semi: "(5) t₃₈ = 7 + 37(2) = 81; and 99 = 7 + (n−1)2 ⇒ 99 = 5 + 2n ⇒ 2n = 94 ⇒ n = 47.",
          en: "Calculate t₃₈ = 81 and n = 47.",
        },
        latex:
          "\\begin{gathered} t_{38} = 81 \\\\ 99 = 7 + (n-1)2 \\implies 5 + 2n = 99 \\implies n = 47 \\end{gathered}",
      },
    ],
    answerLatex: "(4)\\ 22 \\quad | \\quad (5)\\ t_{38} = 81,\\ n = 47",
  },
];

export const ALG3_M2_QUIZ: Alg3QuizQuestion[] = [
  {
    id: "alg3-m2-q1",
    question: {
      mr: "9, 4, -1, -6, -11, ... या अंकगणिती श्रेढीचे 27 वे पद कोणते?",
      semi: "Find the 27th term of A.P. 9, 4, −1, −6, −11, ...",
      en: "What is t₂₇ for 9, 4, −1, −6, −11, ...?",
    },
    options: [
      { mr: "-121", semi: "-121", en: "-121" },
      { mr: "121", semi: "121", en: "121" },
      { mr: "-126", semi: "-126", en: "-126" },
      { mr: "-116", semi: "-116", en: "-116" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "a = 9, d = −5 ⇒ t₂₇ = 9 + 26×(−5) = 9 − 130 = −121.",
      semi: "t₂₇ = 9 + 26(−5) = 9 − 130 = −121!",
      en: "With a = 9 and d = −5, 9 − 130 = −121.",
    },
  },
  {
    id: "alg3-m2-q2",
    question: {
      mr: "तीन अंकी नैसर्गिक संख्यांपैकी 5 ने भाग जाणाऱ्या एकूण संख्या किती?",
      semi: "How many 3-digit natural numbers are divisible by 5?",
      en: "How many 3-digit numbers are divisible by 5?",
    },
    options: [
      { mr: "179", semi: "179", en: "179" },
      { mr: "180", semi: "180", en: "180" },
      { mr: "199", semi: "199", en: "199" },
      { mr: "185", semi: "185", en: "185" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "100, 105, ..., 995 ⇒ (995 − 100)/5 + 1 = 179 + 1 = 180.",
      semi: "995 = 100 + (n−1)5 ⇒ n − 1 = 179 ⇒ n = 180!",
      en: "(995 − 100)/5 + 1 = 180.",
    },
  },
  {
    id: "alg3-m2-q3",
    question: {
      mr: "एका A.P. चे 17 वे पद 10 व्या पदापेक्षा 7 ने जास्त आहे तर सामान्य फरक d = ?",
      semi: "In an A.P., 17th term is 7 more than 10th term. Find d:",
      en: "If t₁₇ − t₁₀ = 7, find the common difference d:",
    },
    options: [
      { mr: "7", semi: "7", en: "7" },
      { mr: "-1", semi: "-1", en: "-1" },
      { mr: "1", semi: "1", en: "1" },
      { mr: "10", semi: "10", en: "10" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "(a + 16d) − (a + 9d) = 7 ⇒ 7d = 7 ⇒ d = 1.",
      semi: "7 steps apart means 7d = 7 ⇒ d = 1!",
      en: "t₁₇ − t₁₀ = 7d = 7 gives d = 1.",
    },
  },
  {
    id: "alg3-m2-q4",
    question: {
      mr: "10 ते 250 मधील नैसर्गिक संख्यांपैकी 4 ने विभाज्य संख्या किती?",
      semi: "How many natural numbers from 10 to 250 are divisible by 4?",
      en: "Count numbers from 10 to 250 divisible by 4:",
    },
    options: [
      { mr: "62", semi: "62", en: "62" },
      { mr: "59", semi: "59", en: "59" },
      { mr: "61", semi: "61", en: "61" },
      { mr: "60", semi: "60", en: "60" },
    ],
    correctIndex: 3,
    explanation: {
      mr: "12, 16, ..., 248 ⇒ 248 = 12 + (n−1)4 ⇒ 236/4 + 1 = 59 + 1 = 60.",
      semi: "From 12 to 248: 236 = 4(n−1) ⇒ n = 60!",
      en: "First multiple 12, last 248 ⇒ (248−12)/4 + 1 = 60.",
    },
  },
];
