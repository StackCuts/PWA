import type { LocalizedText } from "@/lib/i18n";
import type { ProbQuizQuestion } from "@/data/chapters/probability";

export type ProbM3Mode =
  | "subset-tray"
  | "dice-events"
  | "committee-network"
  | "event-types";

export interface ProbM3ConceptStep {
  id: string;
  linkedMode: ProbM3Mode;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
}

export interface ProbM3Problem {
  id: string;
  code: string;
  category: "set53" | "examples";
  marks: 3 | 4;
  presetMode: ProbM3Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const PROB_M3_CONCEPTS: ProbM3ConceptStep[] = [
  {
    id: "prob-m3-c1",
    linkedMode: "subset-tray",
    title: {
      mr: "१. घटना (Event A ⊆ S) व अपेक्षित निष्पत्ती (पान ११८)",
      semi: "1. Event (A ⊆ S), Favourable Outcomes & n(A) (p. 118)",
      en: "1. Event as Subset of Sample Space & Count n(A) (p. 118)",
    },
    formula:
      "\\begin{gathered} A \\subseteq S \\;(\\text{Subset of S}) \\\\ \\text{2 Coins: } S = \\{HH,HT,TH,TT\\} \\\\ \\text{At least 1 T: } \\{TT,TH,HT\\} \\\\ \\Rightarrow n(A) = 3 \\end{gathered}",
    explanation: {
      mr: "विशिष्ट अट पूर्ण करणाऱ्या निष्पत्तीला ‘अपेक्षित निष्पत्ती’ (Favourable Outcome) म्हणतात आणि अपेक्षित निष्पत्तींच्या संचाला ‘घटना’ (Event) म्हणतात. घटना हा नमुना अवकाश S चा उपसंच (A ⊆ S) असतो व A, B, C, D सारख्या मोठ्या अक्षरांनी दर्शवतात. घटनेतील घटकांची संख्या n(A) ने लिहितात.",
      semi: "Outcomes satisfying a given condition are favourable outcomes; their set is an Event (always a subset A ⊆ S). Denoted by capital letters A, B, C, D... with element count n(A). E.g. for 2 coins, getting at least 1 tail gives A = {TT, TH, HT}, n(A) = 3.",
      en: "An Event is the set of favourable outcomes satisfying a condition, so every event A is a subset of S and n(A) counts its elements.",
    },
  },
  {
    id: "prob-m3-c2",
    linkedMode: "event-types",
    title: {
      mr: "२. अधिक माहितीसाठी: घटनेचे ६ प्रकार (पान ११८)",
      semi: "2. For More Information: 6 Types of Events (p. 118)",
      en: "2. Six Types of Events (p. 118)",
    },
    formula:
      "\\begin{gathered} \\text{(i) Certain (} S\\text{) } \\;|\\; \\text{(ii) Impossible (} \\emptyset\\text{)} \\\\ \\text{(iii) Simple (} n=1\\text{)} \\;|\\; \\text{(iv) Complement } A' \\\\ \\text{(v) Mut. Excl.: } A\\cap B=\\emptyset \\\\ \\text{(vi) Exhaustive: } A\\cup B=S \\end{gathered}",
    explanation: {
      mr: "पान ११८ वर दिलेले ६ प्रकार: (i) निश्चित घटना (Certain/Sure — नेहमी घडते), (ii) अशक्य घटना (Impossible — संच ∅, उदा. दोन फाशांवरील बेरीज 25), (iii) एकघटकी घटना (Simple/Elementary — फक्त 1 घटक), (iv) पूरक घटना (Complement A'), (v) परस्पर अपवर्जी घटना (Mutually Exclusive — सम व विषम), (vi) सर्वसमावेशी घटना (Exhaustive — मिळून पूर्ण S बनतो).",
      semi: "Textbook p. 118 Types: (i) Certain/Sure, (ii) Impossible (∅), (iii) Simple/Elementary (1 outcome), (iv) Complement (A'), (v) Mutually exclusive (no common outcome), (vi) Exhaustive (together cover all of S).",
      en: "Six event types: Certain (all of S), Impossible (empty set ∅), Simple (1 point), Complement (not A), Mutually exclusive (disjoint), and Exhaustive (union equals S).",
    },
  },
  {
    id: "prob-m3-c3",
    linkedMode: "dice-events",
    title: {
      mr: "३. दोन फास्यांवरील घटना: बेरीज, पटीतील संख्या व ∅ (पान १२०–१२१)",
      semi: "3. Filtering 6×6 Two-Dice Pairs for Events (Solved Ex. 4 & PS 5.3)",
      en: "3. Counting Two-Dice Events on the 6×6 Grid",
    },
    formula:
      "\\begin{gathered} n(S) = 36 \\;|\\; \\text{Sum Range: } 2\\text{ to } 12 \\\\ \\text{Prime Sum (2,3,5,7,11)}: n=15 \\\\ \\text{Sum}=25: G=\\emptyset \\Rightarrow n(G)=0 \\end{gathered}",
    explanation: {
      mr: "दोन फाशांवरील अंकांची बेरीज किमान 2 (1+1) व कमाल 12 (6+6) असते; म्हणून बेरीज 25 येणे अशक्य (∅, n=0)! बेरीज मूळ संख्या (2,3,5,7,11) असणारे 15 घटक, बेरीज 5 च्या पटीत (5,10) असणारे 7 घटक, तर बेरीज 6 च्या पटीत (6,12) असणारे 6 घटक असतात.",
      semi: "On 2 dice (n(S)=36), sums range only from 2 to 12! Sum = 25 is impossible (n=0). Prime sums (2,3,5,7,11) give 15 pairs; multiples of 5 give 7 pairs; multiples of 6 give 6 pairs; d1 < d2 gives 15 pairs.",
      en: "Use the 6×6 grid systematically row by row: check sums (min 2, max 12) and inequalities (d1 < d2) to count n(E) without missing any pair.",
    },
  },
  {
    id: "prob-m3-c4",
    linkedMode: "committee-network",
    title: {
      mr: "४. ‘किमान’ (At Least) vs ‘कमाल’ (At Most) समिती नियम (पान १२०)",
      semi: "4. 'At Least 1' vs 'At Most 1' in 3B+2G Committees",
      en: "4. Committee Events: At Least vs At Most Conditions",
    },
    formula:
      "\\begin{gathered} \\text{3M + 2W (pick 2)} \\Rightarrow n(S)=10 \\\\ \\text{At least 1W (} \\ge 1\\text{)}: 1W\\text{ or } 2W = 7 \\\\ \\text{At most 1G (} \\le 1\\text{)}: 0G\\text{ or } 1G = 9 \\end{gathered}",
    explanation: {
      mr: "३ मुलगे/पुरुष व २ मुली/स्त्रिया यांतून दोघांची समिती बनवताना एकूण n(S) = 10 जोड्या मिळतात. ‘कमीत कमी एक स्त्री/मुलगी’ म्हणजे १ किंवा २ (n = 6 + 1 = 7), तर ‘जास्तीत जास्त एक मुलगी’ म्हणजे ० किंवा १ मुलगी (फक्त G1G2 वगळून बाकी सर्व n = 9)!",
      semi: "Picking 2 from 3M+2W gives n(S) = 10 pairs: 3 (both M) + 6 (1M,1W) + 1 (both W). 'At least 1 woman' means ≥1 (6+1 = 7). 'At most 1 girl' means 0 or 1 girl (3+6 = 9)!",
      en: "Translate 'at least one' as ≥ 1 (includes 1 or 2) and 'at most one' as ≤ 1 (includes 0 or 1) when forming committee subsets.",
    },
  },
];

export const PROB_M3_PROBLEMS: ProbM3Problem[] = [
  {
    id: "ps53-q1-1",
    code: "PS 5.3 Q1(1)",
    category: "set53",
    marks: 3,
    presetMode: "event-types",
    prompt: {
      mr: "एक फासा टाकला असता S, n(S) व घटना A (सम संख्या), B (विषम संख्या), C (मूळ संख्या) लिहा.",
      semi: "PS 5.3 Q1(1): One die is rolled. Event A: Even; Event B: Odd; Event C: Prime number on upper face.",
      en: "One die is rolled. Write S, n(S), and events A (even), B (odd), C (prime).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Roll 1 Fair Die } \\{1..6\\} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "नमुना अवकाश S व n(S):",
          semi: "Sample space S and n(S):",
          en: "Sample space S and count n(S):",
        },
        latex: "S = \\{1, 2, 3, 4, 5, 6\\},\\; n(S) = 6",
      },
      {
        hint: {
          mr: "घटना A (सम) व घटना B (विषम):",
          semi: "Event A (even) and Event B (odd):",
          en: "Events A (even) and B (odd):",
        },
        latex:
          "\\begin{gathered} A = \\{2, 4, 6\\},\\; n(A) = 3 \\\\ B = \\{1, 3, 5\\},\\; n(B) = 3 \\end{gathered}",
      },
      {
        hint: {
          mr: "घटना C (मूळ संख्या — लक्षात ठेवा 1 ही मूळ संख्या नाही!):",
          semi: "Event C (prime numbers — note 1 is neither prime nor composite!):",
          en: "Event C (primes — exclude 1):",
        },
        latex: "C = \\{2, 3, 5\\},\\; n(C) = 3",
      },
    ],
    answerLatex: "n(S)=6;\\; n(A)=3,\\; n(B)=3,\\; n(C)=3",
  },
  {
    id: "ps53-q1-2",
    code: "PS 5.3 Q1(2)",
    category: "set53",
    marks: 4,
    presetMode: "dice-events",
    prompt: {
      mr: "दोन फासे एकाच वेळी टाकले असता S व घटना A (बेरीज 6 च्या पटीत), B (बेरीज किमान 10), C (दोन्ही फाशांवरील अंक समान) लिहा.",
      semi: "PS 5.3 Q1(2): Two dice rolled simultaneously. A: Sum multiple of 6; B: Sum minimum 10; C: Same digit on both upper faces.",
      en: "Two dice rolled simultaneously. Write A (sum multiple of 6), B (sum min 10), C (doublets).",
    },
    statementLatex:
      "\\begin{gathered} \\text{2 Dice: } S = \\{(1,1)\\dots(6,6)\\} \\\\ n(S) = 36 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "घटना A: अंकांची बेरीज 6 च्या पटीत म्हणजे 6 किंवा 12:",
          semi: "Event A (sum is 6 or 12):",
          en: "Event A (sum multiple of 6):",
        },
        latex:
          "\\begin{gathered} A = \\{(1,5),(2,4),(3,3), \\\\ (4,2),(5,1),(6,6)\\},\\; n(A) = 6 \\end{gathered}",
      },
      {
        hint: {
          mr: "घटना B: बेरीज कमीत कमी 10 म्हणजे 10, 11 किंवा 12:",
          semi: "Event B (sum >= 10, i.e. 10, 11, or 12):",
          en: "Event B (sum minimum 10):",
        },
        latex:
          "\\begin{gathered} B = \\{(4,6),(5,5),(5,6), \\\\ (6,4),(6,5),(6,6)\\},\\; n(B) = 6 \\end{gathered}",
      },
      {
        hint: {
          mr: "घटना C: दोन्ही फाशांवर समान अंक:",
          semi: "Event C (same digit on both faces):",
          en: "Event C (same digit on both):",
        },
        latex:
          "\\begin{gathered} C = \\{(1,1),(2,2),(3,3), \\\\ (4,4),(5,5),(6,6)\\},\\; n(C) = 6 \\end{gathered}",
      },
    ],
    answerLatex: "n(S)=36;\\; n(A)=6,\\; n(B)=6,\\; n(C)=6",
  },
  {
    id: "ps53-q1-3",
    code: "PS 5.3 Q1(3)",
    category: "set53",
    marks: 3,
    presetMode: "subset-tray",
    prompt: {
      mr: "तीन नाणी एकाच वेळी फेकली असता S व घटना A (कमीत कमी दोन छाप), B (एकही छाप न मिळणे), C (दुसऱ्या नाण्यावर छाप मिळणे) लिहा.",
      semi: "PS 5.3 Q1(3): Three coins tossed simultaneously. A: At least 2 heads; B: No head; C: Head on second coin.",
      en: "Three coins tossed simultaneously. Find A (≥ 2 heads), B (no head), C (head on 2nd coin).",
    },
    statementLatex:
      "\\begin{gathered} S = \\{HHH, HHT, HTH, THH, \\\\ HTT, THT, TTH, TTT\\},\\; n(S)=8 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "घटना A: कमीत कमी दोन छाप (2H किंवा 3H):",
          semi: "Event A (at least two heads):",
          en: "Event A (2 or 3 heads):",
        },
        latex:
          "\\begin{gathered} A = \\{HHH, HHT, HTH, THH\\} \\\\ n(A) = 4 \\end{gathered}",
      },
      {
        hint: {
          mr: "घटना B: एकही छाप नाही (सर्व काटे):",
          semi: "Event B (no head):",
          en: "Event B (no head):",
        },
        latex: "B = \\{TTT\\},\\; n(B) = 1",
      },
      {
        hint: {
          mr: "घटना C: मधल्या म्हणजे दुसऱ्या नाण्यावर H असलेले घटक (_H_):",
          semi: "Event C (middle / 2nd coin is H):",
          en: "Event C (2nd letter is H):",
        },
        latex:
          "\\begin{gathered} C = \\{HHH, HHT, THH, THT\\} \\\\ n(C) = 4 \\end{gathered}",
      },
    ],
    answerLatex: "n(S)=8;\\; n(A)=4,\\; n(B)=1,\\; n(C)=4",
  },
  {
    id: "ps53-q1-4",
    code: "PS 5.3 Q1(4)",
    category: "set53",
    marks: 4,
    presetMode: "subset-tray",
    prompt: {
      mr: "0, 1, 2, 3, 4, 5 या अंकांपासून पुनरावृत्ती न करता दोन अंकी संख्या तयार केल्या आहेत: A (सम संख्या), B (3 ने भाग जाणारी), C (50 पेक्षा मोठी).",
      semi: "PS 5.3 Q1(4): Two-digit numbers from 0, 1, 2, 3, 4, 5 without repetition. A: Even; B: Divisible by 3; C: > 50.",
      en: "Form 2-digit numbers from {0,1,2,3,4,5} without repetition. Find S, A (even), B (div by 3), C (> 50).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Digits } \\{0,1,2,3,4,5\\} \\\\ (\\text{No Repeat, Tens}\\neq 0) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "दशक स्थानी 0 येऊ शकत नाही (01, 02.. दोन अंकी नसतात), म्हणून 5 × 5 = 25 संख्या:",
          semi: "Leading digit cannot be 0, so S has 5 × 5 = 25 numbers:",
          en: "Write all 25 valid 2-digit numbers:",
        },
        latex:
          "\\begin{gathered} S = \\{10,12,13,14,15, 20,21,23, \\\\ 24,25, 30,31,32,34,35, 40,41, \\\\ 42,43,45, 50,51,52,53,54\\} \\\\ n(S) = 25 \\end{gathered}",
      },
      {
        hint: {
          mr: "घटना A (सम संख्या — एकक स्थानी 0, 2 किंवा 4):",
          semi: "Event A (even — ends in 0, 2, or 4):",
          en: "Event A (even numbers):",
        },
        latex:
          "\\begin{gathered} A = \\{10,12,14, 20,24, 30,32, \\\\ 34, 40,42, 50,52,54\\},\\; n(A) = 13 \\end{gathered}",
      },
      {
        hint: {
          mr: "घटना B (3 ने भाग जाणारी) व घटना C (50 पेक्षा मोठी — 50 नाही!):",
          semi: "Event B (divisible by 3) & Event C (> 50, strictly greater):",
          en: "Events B and C:",
        },
        latex:
          "\\begin{gathered} B = \\{12,15,21,24,30,42,45,51,54\\} \\\\ n(B)=9 \\;|\\; C = \\{51,52,53,54\\},\\; n(C) = 4 \\end{gathered}",
      },
    ],
    answerLatex: "n(S)=25;\\; n(A)=13,\\; n(B)=9,\\; n(C)=4",
  },
  {
    id: "ps53-q1-5",
    code: "PS 5.3 Q1(5)",
    category: "set53",
    marks: 3,
    presetMode: "committee-network",
    prompt: {
      mr: "तीन पुरुष (M1,M2,M3) व दोन स्त्रिया (W1,W2) यांतून दोघांची ‘पर्यावरण समिती’ बनवायची आहे: A (कमीत कमी एक स्त्री), B (एक पुरुष व एक स्त्री), C (एकही स्त्री नसावी).",
      semi: "PS 5.3 Q1(5): Environment committee of 2 from 3 men (M1,M2,M3) & 2 women (W1,W2). A: At least 1 woman; B: 1M,1W; C: No woman.",
      en: "Environment committee of 2 from 3 men and 2 women. Write S and events A, B, C.",
    },
    statementLatex:
      "\\text{Men: } M_1,M_2,M_3 \\;|\\; \\text{Women: } W_1,W_2",
    steps: [
      {
        hint: {
          mr: "दोघांच्या सर्व १० समित्या (नमुना अवकाश S):",
          semi: "All 10 possible 2-person pairs in S:",
          en: "List all 10 committees in S:",
        },
        latex:
          "\\begin{gathered} S = \\{M_1M_2, M_1M_3, M_2M_3, \\\\ M_1W_1, M_1W_2, M_2W_1, M_2W_2, \\\\ M_3W_1, M_3W_2, W_1W_2\\},\\; n(S)=10 \\end{gathered}",
      },
      {
        hint: {
          mr: "घटना A (कमीत कमी १ स्त्री) व घटना B (१ पुरुष व १ स्त्री — सर्व ६ जोड्या):",
          semi: "Event A (at least 1 woman) and Event B (all 6 1M+1W pairs):",
          en: "Events A (7) and B (all 6 pairs):",
        },
        latex:
          "\\begin{gathered} A = \\{M_1W_1,M_1W_2,M_2W_1,M_2W_2, \\\\ M_3W_1,M_3W_2,W_1W_2\\},\\; n(A)=7 \\\\ B = \\{M_1W_1,M_1W_2,M_2W_1, \\\\ M_2W_2,M_3W_1,M_3W_2\\},\\; n(B)=6 \\end{gathered}",
      },
      {
        hint: {
          mr: "घटना C (एकही स्त्री नाही — फक्त पुरुष):",
          semi: "Event C (no woman member — men only):",
          en: "Event C (men only):",
        },
        latex: "C = \\{M_1M_2, M_1M_3, M_2M_3\\},\\; n(C) = 3",
      },
    ],
    answerLatex: "n(S)=10;\\; n(A)=7,\\; n(B)=6,\\; n(C)=3",
  },
  {
    id: "ps53-q1-6",
    code: "PS 5.3 Q1(6)",
    category: "set53",
    marks: 3,
    presetMode: "subset-tray",
    prompt: {
      mr: "एक नाणे व एक फासा एकाच वेळी फेकले: A (छाप आणि विषम संख्या), B (H किंवा T आणि सम संख्या), C (फाशावरील संख्या 7 पेक्षा मोठी व नाण्यावर काटा).",
      semi: "PS 5.3 Q1(6): 1 coin & 1 die thrown simultaneously. A: Head & odd; B: H or T & even; C: Die > 7 & Tail.",
      en: "1 coin + 1 die thrown together. Find A (H & odd), B (H/T & even), C (> 7 & T).",
    },
    statementLatex:
      "\\begin{gathered} S = \\{H1,H2,H3,H4,H5,H6, \\\\ T1,T2,T3,T4,T5,T6\\},\\; n(S) = 12 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "घटना A (H व विषम) आणि घटना B (H किंवा T व सम संख्या):",
          semi: "Event A (H & odd) and Event B (H or T & even):",
          en: "Events A and B:",
        },
        latex:
          "\\begin{gathered} A = \\{H1, H3, H5\\},\\; n(A) = 3 \\\\ B = \\{H2, H4, H6, \\\\ T2, T4, T6\\},\\; n(B) = 6 \\end{gathered}",
      },
      {
        hint: {
          mr: "घटना C: फाशावर 7 पेक्षा मोठी संख्या अशक्य असल्याने C हा रिक्त संच ∅ आहे!",
          semi: "Event C: Die faces are only 1–6, never > 7 ⇒ Impossible Event!",
          en: "Event C is empty (impossible):",
        },
        latex: "C = \\{\\;\\} = \\emptyset,\\; n(C) = 0",
      },
    ],
    answerLatex: "n(S)=12;\\; n(A)=3,\\; n(B)=6,\\; n(C)=0",
  },
  {
    id: "ex53-1-2",
    code: "Solved Ex. 1 & 2 (p.119)",
    category: "examples",
    marks: 3,
    presetMode: "subset-tray",
    prompt: {
      mr: "पान ११९ उदा. (1) दोन नाणी (A: किमान १ छाप, B: एकच छाप, C: कमाल १ काटा, D: एकही छाप नाही) व उदा. (2) 1 ते 50 कार्डे (6 ने भाग, पूर्ण वर्ग).",
      semi: "Solved Ex. (1) Two coins A–D (note: Eng textbook Q(i) says 'tail' by typo while solution solves 'at least 1 head' matching Marathi!) & Ex. (2) 1–50 cards.",
      en: "Solved Ex. (1) Two coins (A–D) and Ex. (2) 1–50 numbered cards.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Solved Ex. 1 (2 Coins)} \\\\ \\text{\\& Ex. 2 (Cards 1..50)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "उदा. (1): S={HH,HT,TH,TT}, n(S)=4 ⇒ A(किमान 1 छाप)={HH,HT,TH} (3), B(एकच छाप)={HT,TH} (2), C(कमाल 1 काटा)={HH,HT,TH} (3), D(एकही छाप नाही)={TT} (1):",
          semi: "Ex. (1) S={HH,HT,TH,TT}, n(S)=4 ⇒ A(≥1H)=3, B(only 1H)=2, C(≤1T)=3, D(no H)=1:",
          en: "Ex. (1) S={HH,HT,TH,TT}: A(≥1 head), B(only 1 head), C(≤1 tail), D(no head):",
        },
        latex:
          "\\begin{gathered} A=\\{HH,HT,TH\\}(3),\\; B=\\{HT,TH\\}(2) \\\\ C=\\{HH,HT,TH\\}(3),\\; D=\\{TT\\}(1) \\end{gathered}",
      },
      {
        hint: {
          mr: "उदा. (2): S={1..50}, n(S)=50 ⇒ A (6 ने भाग): 6 ते 48 (8), B (पूर्ण वर्ग): 1 ते 49 (7):",
          semi: "Ex. (2) S={1..50}, n=50: A (div by 6) & B (complete squares):",
          en: "Ex. (2) S={1..50}: A (divisible by 6) & B (squares):",
        },
        latex:
          "\\begin{gathered} A = \\{6,12,18,24,30,36,42,48\\} \\\\ n(A)=8 \\;|\\; B = \\{1,4,9,16,25,36,49\\},\\; n(B)=7 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Ex.1: }3,2,3,1 \\;|\\; \\text{Ex.2: }8,7",
  },
  {
    id: "ex53-3-4",
    code: "Solved Ex. 3 & 4 (p.120)",
    category: "examples",
    marks: 4,
    presetMode: "dice-events",
    prompt: {
      mr: "पान १२० उदा. (3) स्वच्छता समिती (3 मुले + 2 मुली, A–D) व उदा. (4) दोन फासे: E (बेरीज मूळ संख्या), F (बेरीज 5 च्या पटीत), G (बेरीज 25), H (पहिला < दुसरा).",
      semi: "Solved Ex. (3) Sanitation committee (3B+2G, A:≥1G, B:1B1G, C:Boys only, D:≤1G) & Ex. (4) Two dice events E (prime sum), F (mult of 5), G (sum 25), H (d1 < d2).",
      en: "Solved Ex. (3) Sanitation committee (3B+2G: A ≥1 girl, B 1B+1G, C boys only, D ≤1 girl) and Ex. (4) Two dice events E, F, G, H.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Solved Ex. 3 (n=10)} \\\\ \\text{\\& Ex. 4 (n=36)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "उदा. (3) S={B1B2,B1B3,B2B3, B1G1..B3G2, G1G2} (10): A(किमान 1G)=7, B(1B1G)=6, C(फक्त मुले)=3, D(कमाल 1G)=9:",
          semi: "Ex. (3) S (10 pairs from B1,B2,B3,G1,G2): A(≥1G)=7, B(1B1G)=6, C(boys only)=3, D(≤1G)=9:",
          en: "Ex. (3) Sets A (7 pairs), B (6 mixed), C ({B1B2,B1B3,B2B3}), D (all except G1G2):",
        },
        latex:
          "\\begin{gathered} C = \\{B_1B_2, B_1B_3, B_2B_3\\} \\\\ n(A)=7,n(B)=6,n(C)=3,n(D)=9 \\end{gathered}",
      },
      {
        hint: {
          mr: "उदा. (4) दोन फासे: E (बेरीज 2,3,5,7,11) ⇒ 15; F (बेरीज 5,10) ⇒ 7:",
          semi: "Ex. (4)(i)–(ii) E (prime sum 2,3,5,7,11) & F (multiple of 5: 5,10):",
          en: "Ex. (4) Explicit sets E (15 pairs) and F (7 pairs):",
        },
        latex:
          "\\begin{gathered} E=\\{(1,1),(1,2),(1,4),(1,6),(2,1), \\\\ (2,3),(2,5),(3,2),(3,4),(4,1),(4,3), \\\\ (5,2),(5,6),(6,1),(6,5)\\},\\; n(E)=15 \\\\ F=\\{(1,4),(2,3),(3,2),(4,1), \\\\ (4,6),(5,5),(6,4)\\},\\; n(F)=7 \\end{gathered}",
      },
      {
        hint: {
          mr: "उदा. (4)(iii)–(iv): G (बेरीज 25) = ∅ (0); H (पहिला < दुसरा: (1,2)..(1,6),(2,3)..(2,6),(3,4)..(3,6),(4,5),(4,6),(5,6)) ⇒ 15:",
          semi: "Ex. (4)(iii)–(iv) G (sum 25 = ∅) & H (d1 < d2: 5+4+3+2+1 = 15 pairs):",
          en: "Ex. (4) Empty set G = ∅ and ordered pairs H (d1 < d2):",
        },
        latex:
          "\\begin{gathered} G = \\emptyset \\Rightarrow n(G) = 0 \\\\ H = \\{(1,2)\\dots(1,6),(2,3)\\dots(2,6), \\\\ (3,4),(3,5),(3,6),(4,5),(4,6),(5,6)\\} \\\\ n(H) = 15 \\end{gathered}",
      },
    ],
    answerLatex: "n(E)=15,\\; n(F)=7,\\; n(G)=0,\\; n(H)=15",
  },
];

export const PROB_M3_QUIZ: ProbQuizQuestion[] = [
  {
    id: "prob-m3-q1",
    question: {
      mr: "0, 1, 2, 3, 4, 5 या अंकांपासून पुनरावृत्ती न करता तयार होणाऱ्या दोन अंकी संख्यांच्या नमुना अवकाशात n(S) किती? (5.3 Q1(4))",
      semi: "PS 5.3 Q1(4): Two-digit numbers formed using 0, 1, 2, 3, 4, 5 without repetition — what is n(S)?",
      en: "PS 5.3 Q1(4): Count n(S) of 2-digit numbers from {0..5} without repetition:",
    },
    options: [
      { mr: "30", semi: "30", en: "30" },
      { mr: "25", semi: "25", en: "25" },
      { mr: "20", semi: "20", en: "20" },
      { mr: "36", semi: "36", en: "36" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "दशक स्थानी 0 येत नसल्याने ५ पर्याय (1..5), व एकक स्थानी उरलेले ५ पर्याय ⇒ 5 × 5 = 25.",
      semi: "Tens digit has 5 choices (1–5), units has 5 remaining choices ⇒ 5 × 5 = 25!",
      en: "Leading digit cannot be 0, giving 5 × 5 = 25 numbers.",
    },
  },
  {
    id: "prob-m3-q2",
    question: {
      mr: "त्याच 25 संख्यांमधून ‘50 पेक्षा मोठी संख्या’ (Event C) चे किती घटक n(C) मिळतात?",
      semi: "PS 5.3 Q1(4) Event C: How many of those 25 numbers are strictly greater than 50?",
      en: "PS 5.3 Q1(4) Event C: Count of numbers > 50:",
    },
    options: [
      { mr: "5 (50 धरून)", semi: "5 (incl. 50)", en: "5" },
      { mr: "4 {51, 52, 53, 54}", semi: "4 {51, 52, 53, 54}", en: "4" },
      { mr: "6", semi: "6", en: "6" },
      { mr: "3", semi: "3", en: "3" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "‘50 पेक्षा मोठी’ मध्ये 50 येत नाही आणि 55 पुनरावृत्तीमुळे नाही, म्हणून {51, 52, 53, 54} ⇒ n(C) = 4.",
      semi: "50 is not > 50 and 55 repeats 5, leaving {51, 52, 53, 54} ⇒ 4!",
      en: "Only 51, 52, 53, 54 are strictly greater than 50 without repeating digits.",
    },
  },
  {
    id: "prob-m3-q3",
    question: {
      mr: "दोन फासे फेकले असता अंकांची बेरीज 25 येणारी घटना कोणत्या प्रकारची आहे? (उदा. 4(iii))",
      semi: "Solved Ex. 4(iii): Rolling two dice and getting sum = 25 is what kind of event?",
      en: "Solved Ex. 4(iii): Getting sum = 25 on two dice is:",
    },
    options: [
      { mr: "निश्चित घटना (n=1)", semi: "Certain event", en: "Certain event" },
      { mr: "अशक्य घटना (∅, n=0)", semi: "Impossible event (∅, n=0)", en: "Impossible event (∅)" },
      { mr: "एकघटकी घटना (n=1)", semi: "Simple event", en: "Simple event" },
      { mr: "सर्वसमावेशी घटना", semi: "Exhaustive event", en: "Exhaustive event" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "दोन फास्यांची कमाल बेरीज 6 + 6 = 12 असते; 25 अशक्य असल्याने G = ∅ व n(G) = 0.",
      semi: "Max sum of 2 dice is 12, so sum = 25 has 0 outcomes (∅ — Impossible Event).",
      en: "Two dice sum at most to 12, so G = ∅ (Impossible Event).",
    },
  },
  {
    id: "prob-m3-q4",
    question: {
      mr: "3 पुरुष व 2 स्त्रियांमधून दोघांची पर्यावरण समिती बनवताना ‘कमीत कमी एक स्त्री’ या घटनेत किती घटक n(A)?",
      semi: "PS 5.3 Q1(5) Event A: Picking 2 from 3 men & 2 women — how many pairs have at least 1 woman?",
      en: "PS 5.3 Q1(5) Event A: Count of committees with ≥ 1 woman out of 3M + 2W:",
    },
    options: [
      { mr: "6", semi: "6", en: "6" },
      { mr: "7", semi: "7", en: "7" },
      { mr: "9", semi: "9", en: "9" },
      { mr: "3", semi: "3", en: "3" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "1 पुरुष + 1 स्त्री (6) आणि दोन्ही स्त्रिया W1W2 (1) मिळून 6 + 1 = 7 समित्या!",
      semi: "6 (1 man, 1 woman) + 1 (both women W1W2) = 7 committees!",
      en: "Total 10 minus 3 men-only pairs leaves 7.",
    },
  },
  {
    id: "prob-m3-q5",
    question: {
      mr: "तीन नाणी एकाच वेळी फेकली असता ‘दुसऱ्या नाण्यावर छाप मिळणे’ (Event C) चे n(C) किती? (5.3 Q1(3))",
      semi: "PS 5.3 Q1(3) Event C: Three coins tossed — how many outcomes have Head on the 2nd coin?",
      en: "PS 5.3 Q1(3) Event C: Count of outcomes with Head on the second coin:",
    },
    options: [
      { mr: "1", semi: "1", en: "1" },
      { mr: "3", semi: "3", en: "3" },
      { mr: "4 {HHH, HHT, THH, THT}", semi: "4 {HHH, HHT, THH, THT}", en: "4" },
      { mr: "6", semi: "6", en: "6" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "दुसऱ्या स्थानी H असलेले घटक: {HHH, HHT, THH, THT} ⇒ n(C) = 4.",
      semi: "Outcomes with 2nd position = H are {HHH, HHT, THH, THT}, so n(C) = 4.",
      en: "Four outcomes have H in the middle slot.",
    },
  },
];
