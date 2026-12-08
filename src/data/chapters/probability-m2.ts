import type { LocalizedText } from "@/lib/i18n";
import type { ProbQuizQuestion } from "@/data/chapters/probability";

export type ProbM2Mode =
  | "dice-grid"
  | "coin-tree"
  | "colour-spinner"
  | "calendar-committee";

export interface ProbM2ConceptStep {
  id: string;
  linkedMode: ProbM2Mode;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
}

export interface ProbM2Problem {
  id: string;
  code: string;
  category: "set52" | "table";
  marks: 2 | 3;
  presetMode: ProbM2Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const PROB_M2_CONCEPTS: ProbM2ConceptStep[] = [
  {
    id: "prob-m2-c1",
    linkedMode: "coin-tree",
    title: {
      mr: "१. नमुना अवकाश (S किंवा Ω) व नमुना घटक (पान ११६–११७)",
      semi: "1. Sample Space (S / Ω), Sample Points & n(S) (pp. 116–117)",
      en: "1. Sample Space S / Ω, Sample Point & Finite n(S) (pp. 116–117)",
    },
    formula:
      "\\begin{gathered} S\\text{ or }\\Omega = \\{\\text{All outcomes}\\} \\\\ \\text{Coins: } 1\\Rightarrow 2,\\; 2\\Rightarrow 4,\\; 3\\Rightarrow 8 \\\\ \\text{Cards 1..25: } n(S)=25 \\end{gathered}",
    explanation: {
      mr: "यादृच्छिक प्रयोगात शक्य असणाऱ्या सर्व निष्पत्तींच्या संचाला ‘नमुना अवकाश’ (Sample Space) म्हणतात. हा ‘S’ किंवा ‘Ω’ (ओमेगा) ने संचाच्या स्वरूपात दर्शवतात. त्यातील प्रत्येक घटकाला ‘नमुना घटक’ व एकूण घटकांच्या संख्येला n(S) म्हणतात. n(S) सांत असल्यास तो ‘सांत नमुना अवकाश’ असतो (उदा. 2 नाणी: 4, 1 फासा: 6, 1–25 कार्डे: 25).",
      semi: "The set of all possible outcomes of a random experiment is the Sample Space, denoted S or Ω (Omega). Each element is a sample point and total count is n(S). Textbook table blanks (p.117): 2 coins ⇒ n(S)=4, 1 die ⇒ n(S)=6, 1–25 cards ⇒ n(S)=25.",
      en: "Sample Space S (or Ω) lists every possible outcome as a set. Its size is n(S). When n(S) is finite, it is a finite sample space.",
    },
  },
  {
    id: "prob-m2-c2",
    linkedMode: "dice-grid",
    title: {
      mr: "२. ‘हे लक्षात ठेवूया’ व दोन फास्यांचा 6×6 नमुना अवकाश (पान ११७)",
      semi: "2. Let's Remember! Equivalence & 2 Dice 6×6 Grid (n = 36)",
      en: "2. Let's Remember & Two Dice 6×6 Sample Space (p. 117)",
    },
    formula:
      "\\begin{gathered} \\text{1 Coin Twice} \\equiv \\text{2 Together (4)} \\\\ \\text{1 Die Twice} \\equiv \\text{2 Together (36)} \\\\ \\text{1 Coin + 1 Die: } 2 \\times 6 = 12 \\end{gathered}",
    explanation: {
      mr: "(i) एक नाणे दोनदा फेकणे किंवा दोन नाणी एकाच वेळी फेकणे या दोन्ही प्रयोगांचा नमुना अवकाश सारखाच {HH, HT, TH, TT} असतो (तीन नाण्यांसाठीही तसेच: 8). (ii) एक फासा दोनदा फेकणे किंवा दोन फासे एकाच वेळी फेकणे यांचाही नमुना अवकाश सारखाच n(S) = 36 असतो!",
      semi: "(i) Sample space for 1 coin tossed twice equals 2 coins tossed simultaneously (same for 3 coins!). (ii) Rolling 1 die twice equals rolling 2 dice together: 6 × 6 = 36 pairs (1,1)…(6,6). Coin + Die = 12 points.",
      en: "Sequential repetitions of a fair coin or die produce the exact same sample space as simultaneous throws: n(S) = 4, 8 for 2/3 coins and n(S) = 36 for 2 dice.",
    },
  },
  {
    id: "prob-m2-c3",
    linkedMode: "colour-spinner",
    title: {
      mr: "३. सहा रंगांची तबकडी व समतोल कोन (सरावसंच 5.2 Q2)",
      semi: "3. Six-Colour Spinning Arrow Disc (PS 5.2 Q2)",
      en: "3. Colour Spinner Disc Experiment (PS 5.2 Q2)",
    },
    formula:
      "\\begin{gathered} S = \\{\\text{Red, Orange, Yellow,} \\\\ \\text{Blue, Green, Purple}\\} \\\\ n(S) = 6 \\end{gathered}",
    explanation: {
      mr: "तबकडीवर लाल (Red), केशरी (Orange), पिवळा (Yellow), निळा (Blue), हिरवा (Green) व जांभळा (Purple) असे 6 समान भाग आहेत. बाण फिरवल्यावर या 6 पैकी कोणत्याही एका रंगावर स्थिरावतो, म्हणून n(S) = 6.",
      semi: "The circular disc has 6 equal sectors clockwise: Red, Orange, Yellow, Blue, Green, Purple. Rotating the arrow gives n(S) = 6 colour outcomes.",
      en: "The spinning arrow can land on any of the 6 equal coloured sectors, giving n(S) = 6.",
    },
  },
  {
    id: "prob-m2-c4",
    linkedMode: "calendar-committee",
    title: {
      mr: "४. मार्च 2019 कॅलेंडर व रस्ता सुरक्षा समिती (सरावसंच 5.2 Q3–Q4)",
      semi: "4. March 2019 Calendar & Road Safety Committee (PS 5.2 Q3–Q4)",
      en: "4. Calendar Days & 2B+2G Committee Pairs (PS 5.2 Q3–Q4)",
    },
    formula:
      "\\begin{gathered} \\text{Mar 2019 (}\\div 5\\text{): } 5,10,15,20,25,30 \\\\ \\Rightarrow \\text{Tue, Sun, Fri, Wed, Mon, Sat} \\\\ \\text{2B+2G Pairs} \\Rightarrow n(S) = 6 \\end{gathered}",
    explanation: {
      mr: "मार्च 2019 मध्ये १ तारखेला शुक्रवार असल्याने 5 च्या पटीतील तारखा (5, 10, 15, 20, 25, 30) अनुक्रमे मंगळवार, रविवार, शुक्रवार, बुधवार, सोमवार, शनिवार येतात (n(S) = 6). तसेच 2 मुले (B1, B2) व 2 मुली (G1, G2) यांतून दोघांची समिती B1B2, G1G2, B1G1, B1G2, B2G1, B2G2 अशा 6 प्रकारे बनते.",
      semi: "In March 2019 (1st = Friday), multiples of 5 (5,10,15,20,25,30) fall on Tue, Sun, Fri, Wed, Mon, Sat ⇒ n(S)=6. For the Road Safety Committee of 2 from B1,B2 and G1,G2: 1 (2 boys) + 1 (2 girls) + 4 (1B,1G) = 6 pairs!",
      en: "Carefully list weekdays (not just numbers!) in Q3 and unordered 2-person pairs in Q4: both give n(S) = 6.",
    },
  },
];

export const PROB_M2_PROBLEMS: ProbM2Problem[] = [
  {
    id: "ps52-q1-1",
    code: "PS 5.2 Q1(1)",
    category: "set52",
    marks: 2,
    presetMode: "dice-grid",
    prompt: {
      mr: "एक फासा व एक नाणे एकाच वेळी फेकणे या प्रयोगासाठी नमुना अवकाश ‘S’ व नमुना घटकांची संख्या n(S) लिहा.",
      semi: "One coin and one die are thrown simultaneously. Write the sample space 'S' and number of sample points n(S).",
      en: "One coin and one die are thrown simultaneously. Write S and n(S).",
    },
    statementLatex:
      "\\begin{gathered} \\text{1 Coin } \\{H, T\\} \\\\ +\\; \\text{1 Die } \\{1..6\\} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "नाण्यावर छाप (H) असताना फाशावर 1..6 व काटा (T) असताना 1..6 अशी जोडी बनवा:",
          semi: "Pair each coin face (H, T) with each die number (1 to 6):",
          en: "Combine H and T with numbers 1 to 6:",
        },
        latex:
          "\\begin{gathered} S = \\{H1, H2, H3, H4, H5, H6, \\\\ T1, T2, T3, T4, T5, T6\\} \\end{gathered}",
      },
      {
        hint: {
          mr: "S मधील एकूण घटक मोजा (6 + 6 = 12):",
          semi: "Count all sample points in S:",
          en: "Total sample points in S:",
        },
        latex: "n(S) = 2 \\times 6 = 12",
      },
    ],
    answerLatex: "S = \\{H1..H6, T1..T6\\},\\; n(S) = 12",
  },
  {
    id: "ps52-q1-2",
    code: "PS 5.2 Q1(2)",
    category: "set52",
    marks: 2,
    presetMode: "coin-tree",
    prompt: {
      mr: "2, 3, 5 या अंकांपासून, अंकांची पुनरावृत्ती न करता, दोन अंकी संख्या तयार करणे या प्रयोगासाठी S व n(S) लिहा.",
      semi: "Two digit numbers are formed using digits 2, 3 and 5 without repeating a digit. Write S and n(S).",
      en: "Form 2-digit numbers from digits 2, 3, 5 without repetition. Write S and n(S).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Digits: } \\{2, 3, 5\\} \\\\ (\\text{No Repetition}) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "दशक स्थानी 2, 3 किंवा 5 घेऊन उरलेल्या अंकांमधून एकक स्थान भरा (22, 33, 55 चालणार नाहीत):",
          semi: "Fix tens digit (2, 3, or 5) and pick a different units digit:",
          en: "Pair each tens digit with the remaining 2 digits:",
        },
        latex:
          "\\begin{gathered} \\text{Tens 2: } 23, 25 \\;|\\; \\text{Tens 3: } 32, 35 \\\\ \\text{Tens 5: } 52, 53 \\end{gathered}",
      },
      {
        hint: {
          mr: "नमुना अवकाश S संच स्वरूपात व n(S) लिहा:",
          semi: "Write S and count n(S):",
          en: "Sample space S and count n(S):",
        },
        latex:
          "\\begin{gathered} S = \\{23, 25, 32, 35, 52, 53\\} \\\\ n(S) = 6 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} S = \\{23, 25, 32, 35, 52, 53\\} \\\\ n(S) = 6 \\end{gathered}",
  },
  {
    id: "ps52-q2",
    code: "PS 5.2 Q2",
    category: "set52",
    marks: 2,
    presetMode: "colour-spinner",
    prompt: {
      mr: "सहा रंगांच्या तबकडीवरील बाण फिरवल्यावर तो कोणत्या रंगावर स्थिर होतो हे पाहणे (S व n(S) लिहा).",
      semi: "The arrow is rotated and it stops randomly on the 6-colour disc (Red, Orange, Yellow, Blue, Green, Purple). Find S and n(S).",
      en: "The arrow rotates on the 6-colour disc. Write sample space S and n(S).",
    },
    statementLatex:
      "\\text{6-Colour Disc Spinner}",
    steps: [
      {
        hint: {
          mr: "तबकडीवरील सर्व सहा रंग संचात लिहा (लाल, केशरी, पिवळा, निळा, हिरवा, जांभळा):",
          semi: "List all 6 colour sectors on the disc:",
          en: "Write the 6 disc colours:",
        },
        latex:
          "\\begin{gathered} S = \\{\\text{Red, Orange, Yellow,} \\\\ \\text{Blue, Green, Purple}\\} \\end{gathered}",
      },
      {
        hint: {
          mr: "सहा पैकी कोणत्याही एका रंगावर बाण थांबेल, म्हणून n(S) = 6:",
          semi: "Count total colour outcomes:",
          en: "Total outcomes n(S):",
        },
        latex: "n(S) = 6",
      },
    ],
    answerLatex: "n(S) = 6\\text{ colours}",
  },
  {
    id: "ps52-q3",
    code: "PS 5.2 Q3",
    category: "set52",
    marks: 3,
    presetMode: "calendar-committee",
    prompt: {
      mr: "वर्ष 2019 च्या मार्च महिन्यातील 5 च्या पटीत येणाऱ्या तारखेचा वार मिळवणे (कॅलेंडरनुसार १ मार्च २०१९ = शुक्रवार).",
      semi: "In the month of March 2019, find the days on which the date is a multiple of 5 (see textbook calendar: 1st March = Friday).",
      en: "In March 2019 (1st = Friday), write sample space S for the days whose date is a multiple of 5.",
    },
    statementLatex:
      "\\begin{gathered} \\text{March 2019: Dates } \\div 5 \\\\ (\\text{1 Mar = Friday}) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "मार्च महिन्यातील (३१ दिवस) 5 च्या पटीतील तारखा ओळखा:",
          semi: "Dates in March (1 to 31) that are multiples of 5:",
          en: "Multiples of 5 from 1 to 31:",
        },
        latex: "\\{5, 10, 15, 20, 25, 30\\}",
      },
      {
        hint: {
          mr: "कॅलेंडरवरून प्रत्येक तारखेचा वार काढा (1=Fri ⇒ 3=Sun, 4=Mon, 5=Tue):",
          semi: "Read exact weekday for each date from March 2019 grid:",
          en: "Match each date with its day of week:",
        },
        latex:
          "\\begin{gathered} 5\\rightarrow\\text{Tue},\\; 10\\rightarrow\\text{Sun},\\; 15\\rightarrow\\text{Fri} \\\\ 20\\rightarrow\\text{Wed},\\; 25\\rightarrow\\text{Mon},\\; 30\\rightarrow\\text{Sat} \\end{gathered}",
      },
      {
        hint: {
          mr: "संचाच्या स्वरूपात वार (Sample Space of days) व n(S) लिहा:",
          semi: "Write S of days and n(S):",
          en: "Final set S and count n(S):",
        },
        latex:
          "\\begin{gathered} S = \\{\\text{Tue, Sun, Fri,} \\\\ \\text{Wed, Mon, Sat}\\} \\\\ n(S) = 6 \\end{gathered}",
      },
    ],
    answerLatex: "n(S) = 6\\text{ days}",
  },
  {
    id: "ps52-q4",
    code: "PS 5.2 Q4 (Activity)",
    category: "set52",
    marks: 3,
    presetMode: "calendar-committee",
    prompt: {
      mr: "दोन मुलगे (B1, B2) व दोन मुली (G1, G2) यांतून दोघांची एक ‘रस्ता सुरक्षा समिती’ बनवायची आहे — कृती पूर्ण करा.",
      semi: "Form a 'Road safety committee' of 2 from 2 boys (B1, B2) and 2 girls (G1, G2). Complete the textbook activity boxes.",
      en: "Form a Road Safety Committee of 2 from B1, B2 and G1, G2. Fill the activity boxes to write S.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Boys: } \\{B_1, B_2\\},\\; \\text{Girls: } \\{G_1, G_2\\} \\\\ \\Rightarrow \\text{Pick Committee of 2} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(a) दोन मुलांची समिती व (b) दोन मुलींची समिती रिकाम्या चौकटी भरा:",
          semi: "(a) Committee of 2 boys & (b) Committee of 2 girls:",
          en: "Fill boxes (a) and (b):",
        },
        latex:
          "\\begin{gathered} (a)\\; \\text{2 Boys} = [B_1B_2] \\\\ (b)\\; \\text{2 Girls} = [G_1G_2] \\end{gathered}",
      },
      {
        hint: {
          mr: "(c) एक मुलगा व एक मुलगी यांमधून ४ जोड्या (B1G1 दिले आहे, उरलेल्या ३ चौकटी भरा):",
          semi: "(c) 1 boy and 1 girl (4 pairs total):",
          en: "Fill all 4 boxes in (c):",
        },
        latex:
          "[B_1G_1],\\; [B_1G_2],\\; [B_2G_1],\\; [B_2G_2]",
      },
      {
        hint: {
          mr: "सर्व ६ नमुना घटक संच S मध्ये एकत्र लिहा:",
          semi: "Combine all 6 elements into Sample Space S:",
          en: "Complete Sample Space S and n(S):",
        },
        latex:
          "\\begin{gathered} S = \\{B_1B_2, G_1G_2, B_1G_1, \\\\ B_1G_2, B_2G_1, B_2G_2\\},\\; n(S) = 6 \\end{gathered}",
      },
    ],
    answerLatex: "n(S) = 6\\text{ committees}",
  },
  {
    id: "tab-p117-coins",
    code: "Table 1–3 (p.117)",
    category: "table",
    marks: 2,
    presetMode: "coin-tree",
    prompt: {
      mr: "पान ११७ सारणी (अ.क्र. 1–3 व 6): 1 नाणे, 2 नाणी (रिकामी चौकट!), 3 नाणी आणि 1 ते 25 कार्डांसाठी नमुना अवकाश व n(S).",
      semi: "Textbook p. 117 Table Rows 1–3 & 6: Coin sample spaces (incl. blank n(S) box for 2 coins) and 1–25 numbered cards.",
      en: "Page 117 Standard Table: 1–3 coins and 1–25 cards sample spaces with textbook blanks filled.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Standard Table} \\\\ \\text{Rows 1, 2, 3, 6 (p. 117)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "१ व २ नाणी (सारणी क्र. 2 मधील रिकामी चौकट: n(S) = 4):",
          semi: "1 Coin & 2 Coins (Row 2 blank box filled = 4):",
          en: "1 Coin & 2 Coins (with Row 2 blank):",
        },
        latex:
          "\\begin{gathered} \\text{1 Coin: } \\{H, T\\},\\; n(S)=2 \\\\ \\text{2 Coins: } \\{HH,HT,TH,TT\\} \\\\ n(S)=[4] \\end{gathered}",
      },
      {
        hint: {
          mr: "३ नाणी (सारणी क्र. 3) व 1 ते 25 कार्डे (सारणी क्र. 6 मधील रिकामी चौकट: n(S) = 25):",
          semi: "3 Coins (full set S, n=8) & Cards 1 to 25 (Row 6 blank box = 25):",
          en: "3 Coins & 1–25 Cards:",
        },
        latex:
          "\\begin{gathered} \\text{3 Coins: } \\{HHH,HHT,HTH,THH, \\\\ HTT,THT,TTH,TTT\\},\\; n=8 \\\\ \\text{1..25: } \\{1,2,\\dots,25\\},\\; n=[25] \\end{gathered}",
      },
    ],
    answerLatex: "2,\\; 4,\\; 8,\\; 25",
  },
  {
    id: "tab-p117-dice",
    code: "Table 4–5 & 7 (p.117)",
    category: "table",
    marks: 2,
    presetMode: "dice-grid",
    prompt: {
      mr: "पान ११७ सारणी (अ.क्र. 4–5 व 7): एक फासा (रिकामी चौकट!), दोन फासे (36 जोड्या) व 52 पत्त्यांचा नमुना अवकाश.",
      semi: "Textbook p. 117 Table Rows 4–5 & 7: 1 die (blank box = 6), 2 dice (36 ordered pairs), and 52 playing cards.",
      en: "Page 117 Table Rows 4, 5 & 7: 1 die, 2 dice (6×6 grid), and 52 cards.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Standard Table} \\\\ \\text{Rows 4, 5, 7 (p. 117)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "एक फासा (सारणी क्र. 4 मधील रिकामी चौकट: n(S) = 6):",
          semi: "Row 4 — Throwing 1 die (blank box = 6):",
          en: "Row 4 (One die):",
        },
        latex:
          "\\begin{gathered} S = \\{1, 2, 3, 4, 5, 6\\} \\\\ n(S) = [6] \\end{gathered}",
      },
      {
        hint: {
          mr: "दोन फासे (सारणी क्र. 5): (1,1) ते (6,6) अशा 36 जोड्या; आणि ५२ पत्ते (क्र. 7: चौकट, इस्पिक, बदाम, किलवर — एक्का, 2..10, गुलाम, राणी, राजा):",
          semi: "Row 5 (Two dice) & Row 7 (52 Cards: Diamond, Spade, Heart, Club — Ace, 2..10, Jack, Queen, King):",
          en: "Rows 5 & 7:",
        },
        latex:
          "\\begin{gathered} \\text{2 Dice: } (1,1)\\dots(6,6) \\Rightarrow 36 \\\\ \\text{52 Cards: } 4\\times 13 \\Rightarrow 52 \\end{gathered}",
      },
    ],
    answerLatex: "6,\\; 36,\\; 52",
  },
];

export const PROB_M2_QUIZ: ProbQuizQuestion[] = [
  {
    id: "prob-m2-q1",
    question: {
      mr: "एक फासा व एक नाणे एकाच वेळी फेकले असता नमुना अवकाशात किती नमुना घटक n(S) असतील? (सरावसंच 5.2)",
      semi: "PS 5.2 Q1(1): When 1 coin and 1 die are thrown simultaneously, what is n(S)?",
      en: "PS 5.2 Q1(1): Number of sample points n(S) for 1 coin + 1 die thrown together:",
    },
    options: [
      { mr: "8", semi: "8", en: "8" },
      { mr: "12", semi: "12", en: "12" },
      { mr: "18", semi: "18", en: "18" },
      { mr: "36", semi: "36", en: "36" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "{H1..H6, T1..T6} ⇒ 2 × 6 = 12 नमुना घटक.",
      semi: "2 coin sides × 6 die faces = 12 sample points.",
      en: "There are 6 with Head + 6 with Tail = 12.",
    },
  },
  {
    id: "prob-m2-q2",
    question: {
      mr: "2, 3, 5 या अंकांपासून पुनरावृत्ती न करता किती दोन अंकी संख्या तयार होतात?",
      semi: "PS 5.2 Q1(2): How many 2-digit numbers can be formed using digits 2, 3, 5 without repetition?",
      en: "PS 5.2 Q1(2): Count of 2-digit numbers from {2, 3, 5} without repetition:",
    },
    options: [
      { mr: "3", semi: "3", en: "3" },
      { mr: "6", semi: "6", en: "6" },
      { mr: "9", semi: "9", en: "9" },
      { mr: "12", semi: "12", en: "12" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "S = {23, 25, 32, 35, 52, 53}, म्हणून n(S) = 6 (पुनरावृत्ती नाही).",
      semi: "S = {23, 25, 32, 35, 52, 53} ⇒ n(S) = 6.",
      en: "Six numbers: 23, 25, 32, 35, 52, 53.",
    },
  },
  {
    id: "prob-m2-q3",
    question: {
      mr: "मार्च 2019 मध्ये १ तारखेला शुक्रवार आहे, तर 5 च्या पटीतील तारखांना अनुक्रमे कोणते वार येतील? (सरावसंच 5.2 Q3)",
      semi: "PS 5.2 Q3: Given 1st March 2019 = Friday, how many days fall on dates multiple of 5, and what is 5th March?",
      en: "PS 5.2 Q3: In March 2019 (1 Mar = Fri), how many days are multiples of 5 and which day is March 5?",
    },
    options: [
      { mr: "5 दिवस, 5 मार्च = सोमवार", semi: "5 days, 5th = Mon", en: "5 days, 5th = Mon" },
      { mr: "6 दिवस, 5 मार्च = मंगळवार", semi: "6 days, 5th = Tuesday", en: "6 days, 5th = Tuesday" },
      { mr: "6 दिवस, 5 मार्च = बुधवार", semi: "6 days, 5th = Wednesday", en: "6 days, 5th = Wednesday" },
      { mr: "7 दिवस, 5 मार्च = गुरुवार", semi: "7 days, 5th = Thursday", en: "7 days, 5th = Thursday" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "5, 10, 15, 20, 25, 30 अशा 6 तारखा; 1=Fri, 2=Sat, 3=Sun, 4=Mon, म्हणून 5=मंगळवार (Tue)!",
      semi: "Dates 5, 10, 15, 20, 25, 30 give 6 days; counting from 1=Fri lands 5th on Tuesday!",
      en: "6 multiples of 5 in 1–31; 1 Mar = Fri ⇒ 5 Mar = Tuesday.",
    },
  },
  {
    id: "prob-m2-q4",
    question: {
      mr: "2 मुले (B1, B2) व 2 मुली (G1, G2) यांतून दोघांची रस्ता सुरक्षा समिती बनवायची असल्यास ‘एक मुलगा व एक मुलगी’ असणाऱ्या किती जोड्या? (PS 5.2 Q4)",
      semi: "PS 5.2 Q4(c): Out of 2 boys & 2 girls, how many committees have 1 boy and 1 girl?",
      en: "PS 5.2 Q4(c): Number of 1-boy + 1-girl committees from B1,B2 and G1,G2:",
    },
    options: [
      { mr: "2", semi: "2", en: "2" },
      { mr: "4 (B1G1, B1G2, B2G1, B2G2)", semi: "4 (B1G1, B1G2, B2G1, B2G2)", en: "4" },
      { mr: "6", semi: "6", en: "6" },
      { mr: "1", semi: "1", en: "1" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "एकूण n(S) = 6 समित्यांपैकी 4 समित्यांत (B1G1, B1G2, B2G1, B2G2) एक मुलगा व एक मुलगी असते.",
      semi: "2 boys × 2 girls = 4 mixed pairs (plus B1B2 and G1G2 makes total 6).",
      en: "4 mixed pairs out of 6 total committees.",
    },
  },
  {
    id: "prob-m2-q5",
    question: {
      mr: "नमुना अवकाश दर्शवण्यासाठी कोणते ग्रीक अक्षर वापरतात आणि एक फासा दोनदा टाकल्यास n(S) किती?",
      semi: "Which Greek letter also denotes Sample Space, and what is n(S) for rolling 1 die twice?",
      en: "Greek symbol for Sample Space & n(S) for 1 die rolled twice:",
    },
    options: [
      { mr: "α (Alpha), n(S) = 12", semi: "α, 12", en: "α, 12" },
      { mr: "Ω (Omega), n(S) = 36", semi: "Ω (Omega), n(S) = 36", en: "Ω (Omega), 36" },
      { mr: "Δ (Delta), n(S) = 6", semi: "Δ, 6", en: "Δ, 6" },
      { mr: "Σ (Sigma), n(S) = 18", semi: "Σ, 18", en: "Σ, 18" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "नमुना अवकाश S किंवा Ω (ओमेगा) ने दर्शवतात; 1 फासा दोनदा ≡ 2 फासे एकाच वेळी ⇒ n(S) = 36.",
      semi: "Denoted by S or Ω (Omega). 1 die twice has same sample space as 2 dice: 36!",
      en: "Ω (Omega) denotes sample space; 1 die rolled twice has 36 outcomes.",
    },
  },
];
