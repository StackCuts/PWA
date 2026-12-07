import type { LocalizedText } from "@/lib/i18n";

export interface Alg3ConceptStep {
  id: string;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
}

export interface Alg3QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface AlgCh3ModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  href: string;
  isReady: boolean;
}

export type Alg3M1Mode =
  | "pattern-blocks"
  | "step-staircase"
  | "ap-vs-gp"
  | "arifa-pranav";

export interface Alg3M1Problem {
  id: string;
  code: string;
  category: "set31" | "examples";
  marks: 1 | 2 | 3;
  presetMode: Alg3M1Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALGEBRA_CH3_STORY_SLIDES: {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  line: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
}[] = [
  {
    id: "alg3-story-1",
    tag: {
      mr: "प्रसंग १ • कवायतीचा क्रम व फरक d (पान ५५–५८)",
      semi: "Scene 1 • Sequences & Common Difference d",
      en: "Scene 1 • Number Patterns & Constant Step d",
    },
    title: {
      mr: "दर पावलावर ठराविक वाढ किंवा घट म्हणजेच अंकगणिती श्रेढी!",
      semi: "Equal Step Addition (+d) Builds an Arithmetic Progression!",
      en: "Constant Difference Between Consecutive Terms = A.P.",
    },
    line: {
      mr: "जर प्रत्येक दोन क्रमागत पदांमधील फरक d = tₙ₊₁ − tₙ स्थिर (धन, ऋण किंवा 0) असेल, तर त्या क्रमिकेला अंकगणिती श्रेढी (A.P.) म्हणतात.",
      semi: "When tₙ₊₁ − tₙ = d stays constant (+ve Ascending, −ve Descending, or 0 Flat), the sequence is an Arithmetic Progression!",
      en: "An A.P. starts at a and moves by equal step d: a, a + d, a + 2d, a + 3d, ...",
    },
    ctaLabel: {
      mr: "M1: क्रमिका व सरावसंच 3.1",
      semi: "Launch M1 Sequence Lab",
      en: "Start M1 Sequence & A.P.",
    },
    ctaHref: "/books/algebra/arithmetic-progression/sequence-basics/",
  },
  {
    id: "alg3-story-2",
    tag: {
      mr: "प्रसंग २ • गाऊसची झटकन बेरीज व n वे पद",
      semi: "Scene 2 • nth Term tn & Gauss Pairing Sn",
      en: "Scene 2 • Jump Formula tn & Gauss Sum Sn",
    },
    title: {
      mr: "100 वे पद व 1 ते 100 ची बेरीज क्षणात काढणारी दोन महासूत्रे!",
      semi: "Jump to Any Term tn & Pair Opposites Like Carl Gauss!",
      en: "Formulae for tn and Sum of First n Terms (Sn)",
    },
    line: {
      mr: "tₙ = a + (n−1)d ने शंभरावे पद थेट मिळते, तर गाऊस क्लृप्तीने Sₙ = (n/2)[2a + (n−1)d] = (n/2)[t₁ + tₙ] ने संपूर्ण मालिकेची बेरीज निघते.",
      semi: "Use tₙ = a + (n−1)d for direct term jumps, and Gauss's 101 × 100 / 2 pairing rule for Sₙ!",
      en: "Jump n − 1 steps of d for tₙ, or fold the staircase in reverse to double-pair into n × (t₁ + tₙ).",
    },
    ctaLabel: {
      mr: "प्रकरण ३ गेम खेळा",
      semi: "Play 60s Challenge",
      en: "Play Ch. 3 Challenge",
    },
    ctaHref: "#challenge",
  },
  {
    id: "alg3-story-3",
    tag: {
      mr: "प्रसंग ३ • नाट्यगृह, वलयाकार रस्ता व हप्ते (3.4)",
      semi: "Scene 3 • Auditorium Rows, Semicircle Spiral & Loans",
      en: "Scene 3 • Real-World Applications & Problem Set 3",
    },
    title: {
      mr: "सरावसंच 3.4 व संकीर्ण ३ मधील सर्व प्रॅक्टिकल उदाहरणे!",
      semi: "3D Sloped Auditorium, 13-Semicircle Spiral (143 cm) & PS 3!",
      en: "Apply tn and Sn to auditorium seats, loan EMIs, trees & spirals.",
    },
    line: {
      mr: "लीप वर्ष 2016 ची 366 दिवसांची बचत, सभागृहाच्या 27 रांगा, 13 अर्धवर्तुळांचा वक्र आणि स्टार सिद्धता एकाच ठिकाणी सराव करा.",
      semi: "Explore Sanika's leap-year savings (366 days), 27 auditorium rows, Kargil temperature & star proofs.",
      en: "Solve Set 3.4 applications and all Problem Set 3 star proofs step by step.",
    },
    ctaLabel: {
      mr: "सूत्र तक्ता पहा",
      semi: "View Formula Sheet",
      en: "Open Formula Sheet",
    },
    ctaHref: "#formulas",
  },
];

export const ALGEBRA_CH3_MODULES: AlgCh3ModuleMeta[] = [
  {
    id: "sequence-basics",
    number: 1,
    title: {
      mr: "क्रमिका, A.P. व सामान्य फरक d (3.1)",
      semi: "Sequence, A.P. Check & Common Diff d (3.1)",
      en: "Sequences, A.P. Identification & Set 3.1",
    },
    subtitle: {
      mr: "आकृतीबंध (1,3,5,7), a व d ओळख, A.P. विरुद्ध G.P. व सरावसंच 3.1",
      semi: "3D Step Staircase, Arifa-Pranav Ledger, Activities & Set 3.1 (Q1–Q3)",
      en: "3D Pattern Blocks, Staircase Steps d, Examples (1–2) & Practice Set 3.1",
    },
    pagesRef: "Pages 55–62",
    href: "/books/algebra/arithmetic-progression/sequence-basics/",
    isReady: true,
  },
  {
    id: "nth-term",
    number: 2,
    title: {
      mr: "अंकगणिती श्रेढीचे n वे पद tₙ (3.2)",
      semi: "nth Term Formula tₙ & Divisibility (3.2)",
      en: "nth Term of an A.P. & Practice Set 3.2",
    },
    subtitle: {
      mr: "tₙ = a+(n−1)d ब्लॉक मॉडेल, विभाज्यता संख्या व सरावसंच 3.2 (Q1–Q10)",
      semi: "Base a + (n−1) d-Bricks 3D Tower, Kabir Height & Set 3.2 (Q1–Q10)",
      en: "Visual (n−1)d Blocks, Jump Line, Examples (1–5) & Set 3.2 (Q1–Q10)",
    },
    pagesRef: "Pages 62–66",
    href: "/books/algebra/arithmetic-progression/nth-term/",
    isReady: true,
  },
  {
    id: "sum-of-terms",
    number: 3,
    title: {
      mr: "पहिल्या n पदांची बेरीज Sₙ व गाऊस (3.3)",
      semi: "Gauss Sum Sₙ, Odd/Even Patterns & Set 3.3",
      en: "Sum of First n Terms (Sn) & Practice Set 3.3",
    },
    subtitle: {
      mr: "गाऊस लॉक 2Sₙ, विषम-सम टाइल्स, कृती Q5 व स्टार प्रश्न (Q6★–Q9★)",
      semi: "3D Gauss Inverted Staircase Lock, Odd n² Tiles & Set 3.3 (Q1–Q9★)",
      en: "Gauss 3D Doubling Proof, Examples (1–4) & All Set 3.3 (Q1–Q9★)",
    },
    pagesRef: "Pages 67–73",
    href: "/books/algebra/arithmetic-progression/sum-of-terms/",
    isReady: true,
  },
  {
    id: "applications-ps3",
    number: 4,
    title: {
      mr: "उपयोजन व संकीर्ण प्रश्नसंग्रह ३ (3.4 & PS3)",
      semi: "Applications (3.4) & Complete Problem Set 3",
      en: "A.P. Applications (3.4) & Problem Set 3",
    },
    subtitle: {
      mr: "13 अर्धवर्तुळ वक्र, 27 रांगा नाट्यगृह, सरावसंच 3.4 व संकीर्ण ३ (Q1–Q14)",
      semi: "3D Semicircle Spiral, Auditorium Tier, Set 3.4 & PS 3 (Q1–Q14★)",
      en: "Spiral Track, Tiered Theatre, Set 3.4 (Q1–Q6) & Problem Set 3 (Q1–Q14★)",
    },
    pagesRef: "Pages 73–80",
    href: "/books/algebra/arithmetic-progression/applications-ps3/",
    isReady: true,
  },
];

export const ALG3_M1_CONCEPTS: (Alg3ConceptStep & { linkedMode: Alg3M1Mode })[] = [
  {
    id: "alg3-m1-c1",
    linkedMode: "pattern-blocks",
    title: {
      mr: "१. क्रमिका (Sequence) व आकृतीबंध (पान ५५–५६)",
      semi: "1. Sequence & Visual Growth Patterns (pp. 55–56)",
      en: "1. What is a Sequence & Pattern Rules",
    },
    formula: "t_1, t_2, t_3, \\dots, t_n \\quad \\{t_n\\}",
    explanation: {
      mr: "नैसर्गिक संख्यांप्रमाणे विशिष्ट क्रमाने मांडलेल्या संख्यांच्या समूहाला क्रमिका म्हणतात. वर्तुळ पॅटर्न (1, 3, 5, 7, ...) मध्ये दर वेळी +2, तर त्रिकोण पॅटर्न (5, 8, 11, ...) मध्ये दर वेळी +3 नवीन चिन्हे वाढतात!",
      semi: "A sequence arranges numbers in a definite order at positions t₁, t₂, t₃, ... In textbook dot-patterns, circles add +2 L-tokens per stage (1,3,5,7...) while triangles add +3 U-tokens (5,8,11...).",
      en: "Every number in an ordered sequence sits at index 1, 2, 3, ..., n. Slide Terms Count above to watch each new +2 or +3 shell lock into place!",
    },
  },
  {
    id: "alg3-m1-c2",
    linkedMode: "step-staircase",
    title: {
      mr: "२. अंकगणिती श्रेढी (A.P.) व सामान्य फरक d (पान ५८)",
      semi: "2. Arithmetic Progression & Constant Difference d",
      en: "2. Defining an A.P. and Signs of d",
    },
    formula:
      "\\begin{gathered} d = t_{n+1} - t_n = \\text{constant} \\\\ a,\\ a+d,\\ a+2d,\\ \\dots \\end{gathered}",
    explanation: {
      mr: "दोन क्रमागत पदांमधील फरक (tₙ₊₁ − tₙ) सर्वत्र स्थिर असेल, तर ती क्रमिका अंकगणिती श्रेढी (A.P.) असते. हा फरक d हा धन (+ve पायरी चढणारी), ऋण (−ve उतरणारी) किंवा शून्य (सपाट) असू शकतो.",
      semi: "If (tₙ₊₁ − tₙ) is identical at every step, it is the common difference d. Adjust sliders a and d above to switch between Ascending (d > 0), Descending (d < 0), and Constant (d = 0) staircases.",
      en: "With first term a and common difference d, the A.P. is a, a+d, a+2d, a+3d, ... Notice d can be positive, negative, or zero.",
    },
  },
  {
    id: "alg3-m1-c3",
    linkedMode: "ap-vs-gp",
    title: {
      mr: "३. A.P. विरुद्ध G.P. (पान ५७ व तारा-मीरा पान ६७)",
      semi: "3. A.P. (+d) vs Geometric G.P. (×r) vs Non-A.P.",
      en: "3. Recognizing True A.P. vs Non-A.P. Sequences",
    },
    formula:
      "\\begin{gathered} \\text{A.P.: } t_{n+1}-t_n=d \\\\ \\text{G.P.: } \\frac{t_{n+1}}{t_n}=r \\end{gathered}",
    explanation: {
      mr: "1, 1, 2, 2, 3, 3 मध्ये फरक कधी 0 तर कधी 1 येतो — त्यामुळे ही A.P. नाही! तर पान ५७ (4, 16, 64; ×4) आणि पान ६७ मधील मीराचा पगार (10, 20, 40, 80...; ×2) या भूमिती श्रेढी (G.P.) आहेत.",
      semi: "Check ALL pairs! 1, 1, 2, 2, 3, 3 gives gaps 0, 1, 0 (NOT A.P.). Meanwhile 4, 16, 64 (p.57, ×4) & Meera's salary 10, 20, 40, 80... (p.67, ×2 vs Tara's +100 A.P.) are G.P.s, while 1³, 2³, 3³ is neither!",
      en: "Switch datasets in the 3D comparison stage to spot constant risers (cyan bridges = A.P.) versus uneven red jump gaps (Not an A.P.).",
    },
  },
  {
    id: "alg3-m1-c4",
    linkedMode: "arifa-pranav",
    title: {
      mr: "४. सांत व अनंत श्रेढी — अरिफा व प्रणव (पान ५८–५९)",
      semi: "4. Finite vs Infinite A.P. — Arifa & Pranav",
      en: "4. Real Examples & Finite/Infinite A.P.",
    },
    formula:
      "\\begin{gathered} \\text{Arifa: } +100\\ (d>0) \\\\ \\text{Pranav: } -1000\\ (d<0) \\end{gathered}",
    explanation: {
      mr: "अरिफाची मासिक एकूण बचत (100, 200, ..., 1200) आणि प्रणवची उरलेली कर्ज रक्कम (10000, 9000, ..., 0) मर्यादित असल्याने त्या सांत (Finite) A.P. आहेत; तर 5 चा पाढा (5, 10, 15, ...) ही अनंत (Infinite) A.P. आहे.",
      semi: "Slide Month 1–12 above: Arifa's savings climb (+₹100/mo, finite 12 terms) & Pranav's loan shrinks (−₹1000/mo to ₹0, finite 11 terms); multiples of 5 (5, 10, 15, ...) form an Infinite A.P.!",
      en: "A bounded number of terms forms a Finite A.P. (Arifa & Pranav); endless sequences like multiples of 5 form an Infinite A.P.",
    },
  },
];

export const ALG3_M1_PROBLEMS: Alg3M1Problem[] = [
  // ── Practice Set 3.1 (Page 61–62) ──
  {
    id: "ps31-q1-1to4",
    code: "3.1 • Q1(1–4)",
    category: "set31",
    marks: 3,
    presetMode: "step-staircase",
    prompt: {
      mr: "सरावसंच 3.1 प्रश्न 1 (1 ते 4): कोणती क्रमिका A.P. आहे? असल्यास सामान्य फरक d काढा.",
      semi: "Set 3.1 Q1(1–4): Check which sequences are A.P. & find common difference d.",
      en: "Practice Set 3.1 Q1(1–4): Identify A.P. and find common difference d.",
    },
    statementLatex:
      "\\begin{gathered} (1)\\ 2, 4, 6, 8, \\dots \\\\ (2)\\ 2, \\frac{5}{2}, 3, \\frac{7}{2}, \\dots \\\\ (3)\\ -10, -6, -2, 2, \\dots \\\\ (4)\\ 0.3, 0.33, 0.333, \\dots \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) 2, 4, 6, 8 मध्ये 4−2 = 2, 6−4 = 2, 8−6 = 2 स्थिर ⇒ A.P. आहे, d = 2.",
          semi: "(1) 4−2=2, 6−4=2, 8−6=2 (constant) ⇒ A.P. with d = 2.",
          en: "(1) Every difference equals 2 ⇒ A.P., d = 2.",
        },
        latex:
          "\\begin{gathered} (1)\\ d = t_2-t_1 = t_3-t_2 = 2 \\\\ \\implies \\text{A.P. } (d=2) \\end{gathered}",
      },
      {
        hint: {
          mr: "(2) 5/2−2 = 1/2, 3−5/2 = 1/2, 7/2−3 = 1/2 ⇒ A.P., d = 1/2. (टीप: इंग्लिश पुस्तकात 7/2 ऐवजी 7/3 अशी छपाईची चूक आहे.)",
          semi: "(2) 5/2−2 = 1/2, 3−5/2 = 1/2, 7/2−3 = 1/2 ⇒ A.P., d = 1/2 (English book prints typo 7/3; with 7/3 it wouldn't be A.P.).",
          en: "(2) Using 7/2 (Marathi/corrected edition), constant d = 1/2 ⇒ A.P. (English print typo 7/3).",
        },
        latex: "(2)\\ \\frac{5}{2}-2 = 3-\\frac{5}{2} = \\frac{7}{2}-3 = \\frac{1}{2}",
      },
      {
        hint: {
          mr: "(3) −6 − (−10) = 4, −2 − (−6) = 4, 2 − (−2) = 4 ⇒ A.P., d = 4. (4) 0.33 − 0.3 = 0.03 पण 0.333 − 0.33 = 0.003 (≠ 0.03) ⇒ A.P. नाही!",
          semi: "(3) −6−(−10)=4, −2−(−6)=4, 2−(−2)=4 ⇒ A.P., d=4. (4) 0.33−0.3=0.03 vs 0.333−0.33=0.003 (unequal) ⇒ NOT A.P.!",
          en: "(3) Constant difference +4 ⇒ A.P., d = 4. (4) 0.33 − 0.3 = 0.03 ≠ 0.333 − 0.33 = 0.003 ⇒ NOT A.P.",
        },
        latex:
          "\\begin{gathered} (3)\\ -6 - (-10) = 4 \\\\ \\implies \\text{A.P. } (d = 4) \\\\ (4)\\ 0.33 - 0.3 \\neq t_3 - t_2 \\\\ \\implies \\text{Not an A.P.} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (1)\\ \\text{A.P. } d=2,\\quad (2)\\ \\text{A.P. } d=\\frac{1}{2} \\\\ (3)\\ \\text{A.P. } d=4,\\quad (4)\\ \\text{Not A.P.} \\end{gathered}",
  },
  {
    id: "ps31-q1-5to8",
    code: "3.1 • Q1(5–8)",
    category: "set31",
    marks: 3,
    presetMode: "step-staircase",
    prompt: {
      mr: "सरावसंच 3.1 प्रश्न 1 (5 ते 8): कोणती क्रमिका A.P. आहे व d किती?",
      semi: "Set 3.1 Q1(5–8): Verify A.P. & find common difference (negatives, fractions, surds).",
      en: "Practice Set 3.1 Q1(5–8): Identify A.P. and find common difference d.",
    },
    statementLatex:
      "\\begin{gathered} (5)\\ 0, -4, -8, -12, \\dots \\\\ (6)\\ -\\frac{1}{5}, -\\frac{1}{5}, -\\frac{1}{5}, \\dots \\\\ (7)\\ 3,\\ 3+\\sqrt{2},\\ 3+2\\sqrt{2},\\ 3+3\\sqrt{2}, \\dots \\\\ (8)\\ 127, 132, 137, \\dots \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(5) −4−0 = −4, −8−(−4) = −4, −12−(−8) = −4 स्थिर ⇒ A.P., d = −4.",
          semi: "(5) −4−0 = −4, −8−(−4) = −4, −12−(−8) = −4 ⇒ A.P. with d = −4.",
          en: "(5) Constant difference d = −4 ⇒ A.P.",
        },
        latex:
          "\\begin{gathered} (5)\\ t_2-t_1 = t_3-t_2 = -4 \\\\ \\implies \\text{A.P. } (d = -4) \\end{gathered}",
      },
      {
        hint: {
          mr: "(6) सर्व पदे समान (−1/5) ⇒ प्रत्येक फरक −1/5 − (−1/5) = 0 स्थिर ⇒ शून्य फरकाची A.P. (d = 0).",
          semi: "(6) Every term equals −1/5 ⇒ difference = −1/5 − (−1/5) = 0 ⇒ Constant A.P. (d = 0).",
          en: "(6) Constant sequence has common difference d = 0 ⇒ A.P.",
        },
        latex: "(6)\\ -\\frac{1}{5} - \\left(-\\frac{1}{5}\\right) = 0 \\implies \\text{A.P. } (d = 0)",
      },
      {
        hint: {
          mr: "(7) (3+√2)−3 = √2, (3+2√2)−(3+√2) = √2 ⇒ A.P., d = √2. (8) 132−127 = 5, 137−132 = 5 ⇒ A.P., d = 5.",
          semi: "(7) Each step adds √2 ⇒ A.P. with d = √2. (8) 132 − 127 = 5, 137 − 132 = 5 ⇒ A.P. with d = 5.",
          en: "(7) Step difference = √2 ⇒ A.P. (8) Difference = 5 ⇒ A.P.",
        },
        latex:
          "\\begin{gathered} (7)\\ (3+\\sqrt{2})-3 = \\sqrt{2} \\implies \\text{A.P.} \\\\ (8)\\ 132-127 = 5 \\implies \\text{A.P.} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (5)\\ d=-4,\\quad (6)\\ d=0 \\\\ (7)\\ d=\\sqrt{2},\\quad (8)\\ d=5 \\end{gathered}",
  },
  {
    id: "ps31-q2-all",
    code: "3.1 • Q2(1–6)",
    category: "set31",
    marks: 3,
    presetMode: "step-staircase",
    prompt: {
      mr: "सरावसंच 3.1 प्रश्न 2 (1 ते 6): पहिले पद a व सामान्य फरक d वरून अंकगणिती श्रेढी लिहा.",
      semi: "Set 3.1 Q2(1–6): Write first 4 terms of the A.P. from given a and d.",
      en: "Practice Set 3.1 Q2(1–6): Construct A.P. from first term a and difference d.",
    },
    statementLatex:
      "\\begin{gathered} (1)\\ a=10,\\ d=5 \\\\ (2)\\ a=-3,\\ d=0 \\\\ (3)\\ a=-7,\\ d=\\frac{1}{2} \\\\ (4)\\ a=-1.25,\\ d=3 \\\\ (5)\\ a=6,\\ d=-3 \\\\ (6)\\ a=-19,\\ d=-4 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "सूत्र: t₁ = a, t₂ = t₁ + d, t₃ = t₂ + d, t₄ = t₃ + d. (1) 10, 15, 20, 25; (2) −3, −3, −3, −3.",
          semi: "Use t₁=a, tₖ₊₁ = tₖ + d. (1) 10, 15, 20, 25; (2) −3, −3, −3, −3.",
          en: "Keep adding d repeatedly to get terms (1) and (2).",
        },
        latex:
          "\\begin{gathered} (1)\\ 10,\\ 15,\\ 20,\\ 25, \\dots \\\\ (2)\\ -3,\\ -3,\\ -3,\\ -3, \\dots \\end{gathered}",
      },
      {
        hint: {
          mr: "(3) t₁=−7, t₂=−7+1/2=−13/2 (−6.5), t₃=−6, t₄=−11/2 (−5.5). (4) t₁=−1.25, t₂=1.75, t₃=4.75, t₄=7.75.",
          semi: "(3) −7 + 1/2 = −13/2, −6, −11/2. (4) −1.25, 1.75, 4.75, 7.75.",
          en: "Add fractional d = 1/2 in (3) and d = 3 in (4).",
        },
        latex:
          "\\begin{gathered} (3)\\ -7,\\ -\\frac{13}{2},\\ -6,\\ -\\frac{11}{2}, \\dots \\\\ (4)\\ -1.25,\\ 1.75,\\ 4.75,\\ 7.75, \\dots \\end{gathered}",
      },
      {
        hint: {
          mr: "(5) a=6, d=−3 ⇒ 6, 3, 0, −3. (6) a=−19, d=−4 ⇒ −19, −23, −27, −31.",
          semi: "(5) Subtract 3 each time: 6, 3, 0, −3. (6) Subtract 4: −19, −23, −27, −31.",
          en: "Subtracting negative d gives descending sequences in (5) and (6).",
        },
        latex:
          "\\begin{gathered} (5)\\ 6,\\ 3,\\ 0,\\ -3, \\dots \\\\ (6)\\ -19,\\ -23,\\ -27,\\ -31, \\dots \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (1)\\ 10, 15, 20, 25 \\\\ (2)\\ -3, -3, -3, -3 \\\\ (3)\\ -7, -\\frac{13}{2}, -6, -\\frac{11}{2} \\\\ (4)\\ -1.25, 1.75, 4.75, 7.75 \\\\ (5)\\ 6, 3, 0, -3 \\\\ (6)\\ -19, -23, -27, -31 \\end{gathered}",
  },
  {
    id: "ps31-q3-all",
    code: "3.1 • Q3(1–4)",
    category: "set31",
    marks: 2,
    presetMode: "step-staircase",
    prompt: {
      mr: "सरावसंच 3.1 प्रश्न 3 (1 ते 4): प्रत्येक अंकगणिती श्रेढीसाठी पहिले पद a आणि सामान्य फरक d काढा.",
      semi: "Set 3.1 Q3(1–4): Find first term a and common difference d for each A.P.",
      en: "Practice Set 3.1 Q3(1–4): Identify a and d for all 4 A.P.s.",
    },
    statementLatex:
      "\\begin{gathered} (1)\\ 5, 1, -3, -7, \\dots \\\\ (2)\\ 0.6, 0.9, 1.2, 1.5, \\dots \\\\ (3)\\ 127, 135, 143, 151, \\dots \\\\ (4)\\ \\frac{1}{4}, \\frac{3}{4}, \\frac{5}{4}, \\frac{7}{4}, \\dots \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) a = t₁ = 5; d = 1 − 5 = −4. (2) a = 0.6; d = 0.9 − 0.6 = 0.3.",
          semi: "(1) a = 5, d = 1 − 5 = −4. (2) a = 0.6, d = 0.9 − 0.6 = 0.3.",
          en: "First term is t₁ and d = t₂ − t₁.",
        },
        latex:
          "\\begin{gathered} (1)\\ a = 5,\\quad d = 1 - 5 = -4 \\\\ (2)\\ a = 0.6,\\quad d = 0.9 - 0.6 = 0.3 \\end{gathered}",
      },
      {
        hint: {
          mr: "(3) a = 127; d = 135 − 127 = 8. (4) a = 1/4; d = 3/4 − 1/4 = 2/4 = 1/2.",
          semi: "(3) a = 127, d = 135 − 127 = 8. (4) a = 1/4, d = 3/4 − 1/4 = 2/4 = 1/2.",
          en: "Simplify 2/4 = 1/2 for part (4).",
        },
        latex:
          "\\begin{gathered} (3)\\ a = 127,\\quad d = 135 - 127 = 8 \\\\ (4)\\ a = \\frac{1}{4},\\quad d = \\frac{3}{4} - \\frac{1}{4} = \\frac{1}{2} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (1)\\ a=5,\\ d=-4 \\qquad (2)\\ a=0.6,\\ d=0.3 \\\\ (3)\\ a=127,\\ d=8 \\qquad (4)\\ a=\\frac{1}{4},\\ d=\\frac{1}{2} \\end{gathered}",
  },

  // ── Textbook Examples & Activities (Pages 55–61) ──
  {
    id: "ex31-patterns-act",
    code: "p.55–57 • Act.",
    category: "examples",
    marks: 2,
    presetMode: "pattern-blocks",
    prompt: {
      mr: "पान ५५–५७ कृती: वर्तुळ पॅटर्न (1,3,5,7), त्रिकोण पॅटर्न (5,8,11) व कृती I–II चौकटी पूर्ण करा.",
      semi: "pp. 55–57 Patterns & Activity I–II: Complete L-Circles, U-Triangles & Step Boxes.",
      en: "pp. 55–57 Textbook Patterns & Activities I–II Solutions.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Circles: } 1, 3, 5, 7, \\dots \\\\ \\text{Triangles: } 5, 8, 11, \\dots \\\\ \\text{Act. I (2): } 7, 7, 7, \\dots \\\\ \\text{Act. I (3): } -2, -6, -10, \\dots \\\\ \\text{Act. II (1–6): } +d,\\ \\times 4,\\ n^3 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "वर्तुळ संख्या (+2 वाढ): 1, 3, 5, 7, [9], [11], [13]. त्रिकोण संख्या (+3 वाढ): 5, 8, 11, [14], [17], [20], [23].",
          semi: "Circles (+2): 9, 11, 13. Triangles (+3): 14, 17, 20, 23.",
          en: "Next circle counts: 9, 11, 13. Next triangle counts: 14, 17, 20, 23.",
        },
        latex:
          "\\begin{gathered} \\text{Circles: } 1, 3, 5, 7, 9, 11, 13 \\\\ \\text{Triangles: } 5, 8, 11, 14, 17, 20, 23 \\end{gathered}",
      },
      {
        hint: {
          mr: "कृती I (p.56): (1) t₁=9, t₂=15, t₃=21; (2) t₁=7, t₂=7, t₃=7; (3) t₁=−2, t₂=−6, t₃=−10.",
          semi: "Act. I (p.56): (1) t₁=9, t₂=15, t₃=21; (2) t₁=7, t₂=7, t₃=7; (3) t₁=−2, t₂=−6, t₃=−10.",
          en: "Activity I labels terms t₁, t₂, t₃ for all three sequences.",
        },
        latex:
          "\\begin{gathered} \\text{Act. I(2): } t_1=7,\\ t_2=7,\\ t_3=7 \\\\ \\text{Act. I(3): } t_1=-2,\\ t_2=-6,\\ t_3=-10 \\end{gathered}",
      },
      {
        hint: {
          mr: "कृती II (p.57): (1) 13, 16 (A.P. +3); (2) 30, 36 (A.P. +6); (3) 3, 3 (A.P. +0); (4) 256, 1024 (G.P. ×4); (5) −3, −3.5 (A.P. −0.5); (6) 4³=64, 5³=125 (नाही).",
          semi: "Act. II (p.57): (1) 13,16 (+3); (2) 30,36 (+6); (3) 3,3 (+0); (4) 256,1024 (G.P.×4); (5) −3, −3.5 (−0.5); (6) 4³=64, 5³=125 (neither).",
          en: "Act. II: (1),(2),(3),(5) are A.P. (+3,+6,0,−0.5); (4) is G.P. (256, 1024); (6) cubes 4³,5³ is neither.",
        },
        latex:
          "\\begin{gathered} \\text{(1) }13,16 \\quad \\text{(2) }30,36 \\quad \\text{(3) }3,3 \\\\ \\text{(4) }256,1024\\ (\\times 4) \\\\ \\text{(5) }-3,\\ -3.5 \\quad \\text{(6) }4^3, 5^3 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Patterns \\& Activities I–II Complete}",
  },
  {
    id: "ex31-intro-aps",
    code: "p.57–59 • Intro",
    category: "examples",
    marks: 2,
    presetMode: "step-staircase",
    prompt: {
      mr: "पान ५७–५९ परिचय उदाहरणे व कृती: पुढील तीन पदे लिहा + सांत व अनंत श्रेढीचे एक उदाहरण द्या.",
      semi: "pp. 57–59 Intro Sequences & Activity: Write next 3 terms (−ve, +ve, 0 diff) + Finite/Infinite A.P.",
      en: "pp. 57–59 Intro Sequences (100,70...; −7,−4...; 4,4...) & Finite/Infinite Activity.",
    },
    statementLatex:
      "\\begin{gathered} (1)\\ 100, 70, 40, 10, \\dots \\\\ (2)\\ -7, -4, -1, 2, \\dots \\\\ (3)\\ 4, 4, 4, \\dots \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) d = −30 (ऋण) ⇒ 10+(−30)=−20, −50, −80. (2) d = +3 (धन) ⇒ 5, 8, 11. (3) d = 0 ⇒ 4, 4, 4.",
          semi: "(1) d = −30 ⇒ next 3: −20, −50, −80. (2) d = +3 ⇒ 5, 8, 11. (3) d = 0 ⇒ 4, 4, 4.",
          en: "Next 3 terms highlight negative, positive, and zero common differences.",
        },
        latex:
          "\\begin{gathered} (1)\\ -20, -50, -80\\ (d=-30) \\\\ (2)\\ 5, 8, 11\\ (d=+3) \\\\ (3)\\ 4, 4, 4\\ (d=0) \\end{gathered}",
      },
      {
        hint: {
          mr: "पान ५९ कृती: सांत A.P. (Finite): 10, 20, 30, 40 (किंवा अरिफा/प्रणव उदा.); अनंत A.P. (Infinite): 5 ने विभाज्य संख्या 5, 10, 15, ...",
          semi: "p.59 Activity: Finite A.P. e.g. 10, 20, 30, 40 (or Arifa/Pranav); Infinite A.P. e.g. 5, 10, 15, 20, ... (table of 5).",
          en: "Finite ends after bounded terms; Infinite continues forever.",
        },
        latex:
          "\\begin{gathered} \\text{Finite: } 10, 20, 30, 40 \\\\ \\text{Infinite: } 5, 10, 15, 20, \\dots \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (1)\\ -20,-50,-80 \\\\ (2)\\ 5,8,11 \\qquad (3)\\ 4,4,4 \\end{gathered}",
  },
  {
    id: "ex31-solved1",
    code: "p.59 • Ex.(1)",
    category: "examples",
    marks: 3,
    presetMode: "ap-vs-gp",
    prompt: {
      mr: "सोडवलेले उदा. (1) (पान ५९–६०): A.P. ओळखा आणि पुढील दोन पदे काढा.",
      semi: "Solved Ex.(1) (pp. 59–60): Identify A.P. & find the next two terms for (i)–(iv).",
      en: "Textbook Solved Example (1): Check A.P. and write next 2 terms.",
    },
    statementLatex:
      "\\begin{gathered} \\text{(i) } 5, 12, 19, 26, \\dots \\\\ \\text{(ii) } 2, -2, -6, -10, \\dots \\\\ \\text{(iii) } 1, 1, 2, 2, 3, 3, \\dots \\\\ \\text{(iv) } \\frac{3}{2}, \\frac{1}{2}, -\\frac{1}{2}, -\\frac{3}{2}, \\dots \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(i) d = 7 स्थिर ⇒ A.P., पुढील दोन पदे 26+7 = 33 व 33+7 = 40. (ii) d = −4 स्थिर ⇒ A.P., पुढील दोन पदे −14 व −18.",
          semi: "(i) d = 7 ⇒ A.P., next terms 33, 40. (ii) d = −4 ⇒ A.P., next −14, −18.",
          en: "Verify t₂−t₁ = 12−5 = 7 = t₃−t₂ for (i), and d = −2−2 = −4 for (ii).",
        },
        latex:
          "\\begin{gathered} \\text{(i) } t_2-t_1 = 12-5 = 7 \\\\ t_3-t_2 = 19-12 = 7 \\implies 33, 40 \\\\ \\text{(ii) } d = -4 \\implies -14, -18 \\end{gathered}",
      },
      {
        hint: {
          mr: "(iii) t₂−t₁ = 0 पण t₃−t₂ = 1 (0 ≠ 1) ⇒ फरक स्थिर नाही ⇒ A.P. नाही! (iv) d = −1 स्थिर ⇒ A.P., पुढील पदे −3/2 − 1 = −5/2 आणि −7/2.",
          semi: "(iii) 1−1=0 ≠ 2−1=1 ⇒ NOT an A.P. (iv) d = −1 ⇒ next two terms are −5/2 and −7/2.",
          en: "(iii) fails constant difference test (0 ≠ 1); (iv) steps by −1 to −5/2, −7/2.",
        },
        latex:
          "\\begin{gathered} \\text{(iii) } t_3-t_2 \\neq t_2-t_1 \\implies \\text{Not A.P.} \\\\ \\text{(iv) } d=-1 \\implies -\\frac{5}{2},\\ -\\frac{7}{2} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{(i) } 33, 40 \\qquad \\text{(ii) } -14, -18 \\\\ \\text{(iii) Not A.P.} \\qquad \\text{(iv) } -\\frac{5}{2}, -\\frac{7}{2} \\end{gathered}",
  },
  {
    id: "ex31-solved2",
    code: "p.61 • Ex.(2)",
    category: "examples",
    marks: 2,
    presetMode: "arifa-pranav",
    prompt: {
      mr: "सोडवलेले उदा. (2) (पान ६१) + अरिफा व प्रणव उदा. (पान ५८–५९): पहिली चार पदे व सांत A.P. लिहा.",
      semi: "Solved Ex.(2) (p.61) + Arifa & Pranav Finite A.P.s (pp. 58–59).",
      en: "Textbook Ex.(2) (i–iv): Find first 4 terms from a, d + Arifa & Pranav.",
    },
    statementLatex:
      "\\begin{gathered} \\text{(i) } a=-3,\\ d=4 \\\\ \\text{(ii) } a=200,\\ d=7 \\\\ \\text{(iii) } a=-1,\\ d=-\\frac{1}{2} \\\\ \\text{(iv) } a=8,\\ d=-5 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(i) −3, −3+4=1, 5, 9. (ii) 200, 207, 214, 221.",
          semi: "(i) −3, 1, 5, 9. (ii) 200, 207, 214, 221.",
          en: "Generate first 4 terms using tₖ = tₖ₋₁ + d.",
        },
        latex:
          "\\begin{gathered} \\text{(i) } -3, 1, 5, 9, \\dots \\\\ \\text{(ii) } 200, 207, 214, 221, \\dots \\end{gathered}",
      },
      {
        hint: {
          mr: "(iii) −1, −3/2, −2, −5/2. (iv) 8, 3, −2, −7. तसेच अरिफा (100..1200, d=100) व प्रणव (10000..0, d=−1000) या सांत A.P. आहेत.",
          semi: "(iii) −1, −3/2, −2, −5/2. (iv) 8, 3, −2, −7. Arifa (d=+100) & Pranav (d=−1000) are Finite A.P.s.",
          en: "Both decreasing and fractional A.P.s computed directly.",
        },
        latex:
          "\\begin{gathered} \\text{(iii) } -1, -\\frac{3}{2}, -2, -\\frac{5}{2}, \\dots \\\\ \\text{(iv) } 8, 3, -2, -7, \\dots \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{(i) } -3, 1, 5, 9 \\\\ \\text{(ii) } 200, 207, 214, 221 \\\\ \\text{(iii) } -1, -\\frac{3}{2}, -2, -\\frac{5}{2} \\\\ \\text{(iv) } 8, 3, -2, -7 \\end{gathered}",
  },
];

export const ALG3_M1_QUIZ: Alg3QuizQuestion[] = [
  {
    id: "alg3-m1-q1",
    question: {
      mr: "-10, -6, -2, 2, ... या अंकगणिती श्रेढीचा सामान्य फरक d किती?",
      semi: "Find common difference d of A.P. −10, −6, −2, 2, ...",
      en: "What is the common difference d of −10, −6, −2, 2, ...?",
    },
    options: [
      { mr: "-16", semi: "-16", en: "-16" },
      { mr: "4", semi: "4", en: "4" },
      { mr: "-4", semi: "-4", en: "-4" },
      { mr: "6", semi: "6", en: "6" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "d = t₂ − t₁ = −6 − (−10) = −6 + 10 = 4.",
      semi: "d = t₂ − t₁ = −6 − (−10) = +4!",
      en: "Subtracting −10 from −6 gives −6 + 10 = 4.",
    },
  },
  {
    id: "alg3-m1-q2",
    question: {
      mr: "खालीलपैकी कोणती क्रमिका अंकगणिती श्रेढी (A.P.) नाही?",
      semi: "Which sequence is NOT an Arithmetic Progression?",
      en: "Identify the sequence that is NOT an A.P.:",
    },
    options: [
      { mr: "0, -4, -8, -12, ...", semi: "0, -4, -8, -12, ...", en: "0, -4, -8, -12, ..." },
      { mr: "-1/5, -1/5, -1/5, ...", semi: "-1/5, -1/5, -1/5, ...", en: "-1/5, -1/5, -1/5, ..." },
      { mr: "1, 1, 2, 2, 3, 3, ...", semi: "1, 1, 2, 2, 3, 3, ...", en: "1, 1, 2, 2, 3, 3, ..." },
      { mr: "3, 3+√2, 3+2√2, ...", semi: "3, 3+√2, 3+2√2, ...", en: "3, 3+√2, 3+2√2, ..." },
    ],
    correctIndex: 2,
    explanation: {
      mr: "1, 1, 2, 2, 3, 3 मध्ये t₂−t₁ = 0 आणि t₃−t₂ = 1 असल्याने फरक स्थिर नाही.",
      semi: "In 1, 1, 2, 2, 3, 3, differences alternate between 0 and 1, so it is NOT constant!",
      en: "t₂ − t₁ = 0 while t₃ − t₂ = 1, so consecutive differences are not equal.",
    },
  },
  {
    id: "alg3-m1-q3",
    question: {
      mr: "जर a = -7 आणि d = 1/2 तर अंकगणिती श्रेढीतील चौथे पद कोणते?",
      semi: "If a = −7 and d = 1/2, what is the 4th term t₄?",
      en: "Find the 4th term of an A.P. with a = −7 and d = 1/2:",
    },
    options: [
      { mr: "-13/2", semi: "-13/2", en: "-13/2" },
      { mr: "-6", semi: "-6", en: "-6" },
      { mr: "-11/2", semi: "-11/2", en: "-11/2" },
      { mr: "-5", semi: "-5", en: "-5" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "−7, −13/2, −6, −11/2! म्हणून चौथे पद = −11/2.",
      semi: "Terms: −7, −13/2, −6, −11/2. So t₄ = −11/2.",
      en: "−7 + 3 × (1/2) = −7 + 1.5 = −5.5 = −11/2.",
    },
  },
  {
    id: "alg3-m1-q4",
    question: {
      mr: "1/4, 3/4, 5/4, 7/4, ... साठी a आणि d अनुक्रमे किती?",
      semi: "For 1/4, 3/4, 5/4, 7/4, ..., find (a, d):",
      en: "What are a and d for 1/4, 3/4, 5/4, 7/4, ...?",
    },
    options: [
      { mr: "a = 1/4, d = 1/2", semi: "a = 1/4, d = 1/2", en: "a = 1/4, d = 1/2" },
      { mr: "a = 1/4, d = 1/4", semi: "a = 1/4, d = 1/4", en: "a = 1/4, d = 1/4" },
      { mr: "a = 1/2, d = 1/4", semi: "a = 1/2, d = 1/4", en: "a = 1/2, d = 1/4" },
      { mr: "a = 1/4, d = 1", semi: "a = 1/4, d = 1", en: "a = 1/4, d = 1" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "a = 1/4 आणि d = 3/4 − 1/4 = 2/4 = 1/2.",
      semi: "First term a = 1/4; d = 3/4 − 1/4 = 2/4 = 1/2!",
      en: "d simplifies from 2/4 down to 1/2.",
    },
  },
];
