import type { LocalizedText } from "@/lib/i18n";
import type { ProbQuizQuestion } from "@/data/chapters/probability";

export type ProbM4Mode =
  | "jar-balls"
  | "garden-lake"
  | "spinner-special"
  | "prob-scale";

export interface ProbM4ConceptStep {
  id: string;
  linkedMode: ProbM4Mode;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
}

export interface ProbM4Problem {
  id: string;
  code: string;
  category: "set54" | "examples" | "ps5" | "ps5-star";
  marks: 1 | 2 | 3 | 4;
  presetMode: ProbM4Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const PROB_M4_CONCEPTS: ProbM4ConceptStep[] = [
  {
    id: "prob-m4-c1",
    linkedMode: "jar-balls",
    title: {
      mr: "१. घटनेची संभाव्यता P(A) व चार चेंडूंचा प्रयोग (पान १२२–१२३)",
      semi: "1. Probability Formula P(A) = n(A)/n(S) & Bag of 4 Balls (p. 122)",
      en: "1. Probability Formula P(A) = n(A)/n(S) (pp. 122–123)",
    },
    formula:
      "\\begin{gathered} P(A) = \\frac{n(A)}{n(S)} \\\\ \\text{3 White + 1 Black (4 Balls):} \\\\ P(\\text{White}) = \\frac{3}{4}\\; (75\\%) \\\\ P(\\text{Black}) = \\frac{1}{4}\\; (25\\%) \\end{gathered}",
    explanation: {
      mr: "गणिती भाषेत अपेक्षित घटनेची शक्यता दर्शवणाऱ्या संख्येला ‘संभाव्यता’ म्हणतात. ती अपूर्णांकाने किंवा शतमानात (Fraction or Percentage) दर्शवतात: P(A) = घटना A मधील घटकांची संख्या / नमुना अवकाशातील एकूण घटक = n(A)/n(S). पिशवीत ३ पांढरे व १ काळा चेंडू असल्यास पांढऱ्या चेंडूची संभाव्यता 3/4 तर काळ्याची 1/4 असते.",
      semi: "Probability expresses likelihood numerically as a fraction or percentage: P(A) = n(A) / n(S). In a bag of 3 white + 1 black balls (n(S)=4), P(white) = 3/4 (75%) and P(black) = 1/4 (25%).",
      en: "Probability P(A) equals the count of favourable outcomes n(A) divided by the total sample space count n(S), expressed as a fraction or percentage.",
    },
  },
  {
    id: "prob-m4-c2",
    linkedMode: "prob-scale",
    title: {
      mr: "२. संभाव्यतेची मर्यादा (0 ते 1) व ‘तुळस’ चिठ्ठीचा निष्कर्ष (पान १२५)",
      semi: "2. Bounds 0 ≤ P(E) ≤ 1 (0%–100%) & Chit Story Conclusion (p. 125)",
      en: "2. Probability Bounds 0 ≤ P(E) ≤ 1 & Equal 1/40 Chit Chance (p. 125)",
    },
    formula:
      "\\begin{gathered} 0 \\le P(E) \\le 1 \\\\ 0\\% \\le P(E) \\le 100\\% \\\\ P(\\text{Basil}) = \\frac{1}{40}\\; (\\text{All Equal}) \\\\ P(A) + P(\\text{not } A) = 1 \\end{gathered}",
    explanation: {
      mr: "कोणत्याही घटनेची संभाव्यता 0 ते 1 किंवा 0% ते 100% असते (1.5 किंवा ऋण संख्या संभाव्यता असू शकत नाही!). पाठाच्या सुरुवातीच्या प्रयोगात 40 विद्यार्थ्यांत 1 ‘तुळस’ चिठ्ठी असल्यास पहिली अरुणा, मधला विद्यार्थी किंवा शेवटची झरीना — प्रत्येकाला ती चिठ्ठी मिळण्याची संभाव्यता तंतोतंत 1/40 (समान!) असते.",
      semi: "For any event E, 0 ≤ P(E) ≤ 1 (0% to 100%). Revisiting p.113: out of 40 chits with 1 'Basil', the first student, middle student, and last student ALL share the exact same probability 1/40!",
      en: "Probability never falls below 0 or above 1. Every student in the 40-chit row (first, middle, or last) has identical 1/40 probability of drawing 'Basil'.",
    },
  },
  {
    id: "prob-m4-c3",
    linkedMode: "garden-lake",
    title: {
      mr: "३. क्षेत्रफळावर आधारित संभाव्यता: बागेतील तळे (संकीर्ण ५ Q9)",
      semi: "3. Geometric Probability: Towel Falling Into Lake (PS 5 Q9)",
      en: "3. Area-Based Probability: Garden & Circular Lake (PS 5 Q9)",
    },
    formula:
      "\\begin{gathered} \\text{Garden} = 77 \\times 50 = 3850\\text{ m}^2 \\\\ \\text{Lake } (r=7) = \\frac{22}{7}\\times 7^2 = 154\\text{ m}^2 \\\\ P(\\text{Lake}) = \\frac{154}{3850} = \\frac{1}{25} \\end{gathered}",
    explanation: {
      mr: "जेव्हा बिंदू किंवा वस्तू एखाद्या क्षेत्रफळावर यादृच्छिकपणे पडते, तेव्हा P(लक्ष्य क्षेत्र) = लक्ष्याचे क्षेत्रफळ / एकूण क्षेत्रफळ. 77m × 50m आयताकृती बागेत (3850 m²) 14m व्यासाचे (r = 7m) वर्तुळाकार तळे (154 m²) असल्यास टॉवेल तळ्यात पडण्याची संभाव्यता 154/3850 = 1/25 (4%) येते.",
      semi: "For continuous regions, P(Lake) = Area(Lake) / Area(Garden). Garden = 77×50 = 3850 m²; circular lake (d=14 ⇒ r=7 m) = (22/7)×7×7 = 154 m². So P = 154/3850 = 1/25!",
      en: "Ratio of target lake area (154 m²) to total rectangular garden area (3850 m²) gives exact probability 1/25.",
    },
  },
  {
    id: "prob-m4-c4",
    linkedMode: "spinner-special",
    title: {
      mr: "४. तारांकित प्रश्न Q15★ (पुनरावृत्तीसह) व Q16★ (गुणाकार शून्य) युक्त्या",
      semi: "4. Star Tricks: PS 5 Q15★ (With Repetition) & Q16★ (Zero Product)",
      en: "4. HOTS Strategies for Problem Set 5 Q15★ & Q16★",
    },
    formula:
      "\\begin{gathered} \\text{Q15}^\\star:\\; \\{0..4\\}\\text{ Repeat} \\Rightarrow 4\\times 5 = 20 \\\\ \\text{Q16}^\\star:\\; \\{0..5\\}^2 \\Rightarrow 36,\\; \\text{Zero}=11 \\\\ P(\\text{Product}=0) = \\frac{11}{36} \\end{gathered}",
    explanation: {
      mr: "Q15★ मध्ये 0,1,2,3,4 पासून पुनरावृत्ती करून (repetition allowed) २-अंकी संख्या बनवताना दशक स्थानी ४ पर्याय (1..4) व एकक स्थानी ५ पर्याय ⇒ n(S) = 20 (उदा. 11, 22, 33, 44 धरून!). Q16★ मध्ये 0..5 फासा दोनदा टाकल्यास किमान एका फाशावर 0 असल्यास गुणाकार 0 होतो: पहिला 0 (6 जोड्या) + दुसरा 0 (5 नवीन जोड्या) = 11 ⇒ 11/36!",
      semi: "Q15★ allows repeated digits from {0,1,2,3,4}: 4 tens × 5 units = 20 numbers (includes 11,20,22,33,40,44!). Q16★ rolls {0,1,2,3,4,5} twice (n=36): product = 0 whenever row 0 (6 pairs) OR col 0 (5 more) occurs ⇒ 11/36 (avoid double-counting (0,0)!).",
      en: "Be careful not to exclude repeats in Q15★ and not to double-count (0,0) in Q16★: 6 + 5 = 11 pairs give zero product.",
    },
  },
];

export const PROB_M4_PROBLEMS: ProbM4Problem[] = [
  // SOLVED EXAMPLES (pp. 123–124)
  {
    id: "ex54-1-2",
    code: "Solved Ex. 1 & 2 (p.123)",
    category: "examples",
    marks: 2,
    presetMode: "prob-scale",
    prompt: {
      mr: "पान १२३ उदा. (1) एक नाणे फेकल्यास छाप / काटा व उदा. (2) एक फासा टाकल्यास मूळ संख्या / सम संख्या मिळण्याची संभाव्यता काढा.",
      semi: "Solved Ex. (1) 1 Coin (P(Head), P(Tail)) & Ex. (2) 1 Die (P(Prime), P(Even)).",
      en: "Page 123 Solved Ex. (1) One coin & Ex. (2) One die probabilities.",
    },
    statementLatex:
      "\\text{Ex.1: } n(S)=2 \\;|\\; \\text{Ex.2: } n(S)=6",
    steps: [
      {
        hint: {
          mr: "उदा. (1): S={H,T}, A={H} ⇒ P(A)=1/2; B={T} ⇒ P(B)=1/2:",
          semi: "Ex. (1) One coin tossed:",
          en: "Ex. (1) Coin outcomes:",
        },
        latex: "P(A)=\\frac{1}{2},\\; P(B)=\\frac{1}{2}",
      },
      {
        hint: {
          mr: "उदा. (2): S={1..6}, A(मूळ)={2,3,5}, B(सम)={2,4,6}:",
          semi: "Ex. (2) One die rolled:",
          en: "Ex. (2) Prime and even:",
        },
        latex:
          "\\begin{gathered} P(A)=\\frac{3}{6}=\\frac{1}{2} \\;|\\; P(B)=\\frac{3}{6}=\\frac{1}{2} \\end{gathered}",
      },
    ],
    answerLatex: "\\frac{1}{2},\\; \\frac{1}{2},\\; \\frac{1}{2},\\; \\frac{1}{2}",
  },
  {
    id: "ex54-3-4",
    code: "Solved Ex. 3 & 4 (p.124)",
    category: "examples",
    marks: 3,
    presetMode: "jar-balls",
    prompt: {
      mr: "पान १२४ उदा. (3) 52 पत्ते: लाल व चित्रयुक्त पत्ता, आणि उदा. (4) 5 स्ट्रॉबेरी, 6 कॉफी व 2 पेपरमिंट चॉकलेट्समधून कॉफी व पेपरमिंट चॉकलेटची संभाव्यता.",
      semi: "Solved Ex. (3) 52 Cards (red card, face card) & Ex. (4) Chocolates (5 strawberry, 6 coffee, 2 peppermint).",
      en: "Page 124 Solved Ex. (3) 52 cards & Ex. (4) Box of 13 chocolates.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.3: } n(S)=52 \\\\ \\text{Ex.4: } n(S)=5+6+2=13 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "उदा. (3): लाल पत्ते = 26, चित्रयुक्त पत्ते = 12:",
          semi: "Ex. (3) Red cards = 26, Face cards = 12:",
          en: "Ex. (3) Card probabilities:",
        },
        latex:
          "\\begin{gathered} P(\\text{Red})=\\frac{26}{52}=\\frac{1}{2} \\\\ P(\\text{Face})=\\frac{12}{52}=\\frac{3}{13} \\end{gathered}",
      },
      {
        hint: {
          mr: "उदा. (4): एकूण चॉकलेट्स = 13; कॉफी = 6, पेपरमिंट = 2:",
          semi: "Ex. (4) 13 chocolates total:",
          en: "Ex. (4) Chocolate probabilities:",
        },
        latex:
          "\\begin{gathered} P(\\text{Coffee}) = \\frac{6}{13} \\\\ P(\\text{Peppermint}) = \\frac{2}{13} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.3: } \\frac{1}{2},\\; \\frac{3}{13} \\\\ \\text{Ex.4: } \\frac{6}{13},\\; \\frac{2}{13} \\end{gathered}",
  },

  // PRACTICE SET 5.4 (p. 125) — Q1 to Q5
  {
    id: "ps54-q1",
    code: "PS 5.4 Q1",
    category: "set54",
    marks: 2,
    presetMode: "prob-scale",
    prompt: {
      mr: "दोन नाणी फेकली असता खालील घटनांची संभाव्यता काढा: (1) कमीत कमी एक छाप मिळणे. (2) एकही छाप न मिळणे.",
      semi: "PS 5.4 Q1: If two coins are tossed, find the probability of (1) getting at least one head, (2) getting no head.",
      en: "Two coins tossed: find P(at least 1 head) and P(no head).",
    },
    statementLatex:
      "S = \\{HH, HT, TH, TT\\},\\; n(S) = 4",
    steps: [
      {
        hint: {
          mr: "(1) घटना A (कमीत कमी एक छाप) = {HH, HT, TH}, n(A) = 3:",
          semi: "(1) Event A (at least one head):",
          en: "(1) At least one head:",
        },
        latex: "P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{4}",
      },
      {
        hint: {
          mr: "(2) घटना B (एकही छाप नाही) = {TT}, n(B) = 1:",
          semi: "(2) Event B (no head):",
          en: "(2) No head:",
        },
        latex: "P(B) = \\frac{n(B)}{n(S)} = \\frac{1}{4}",
      },
    ],
    answerLatex: "(1)\\; \\frac{3}{4},\\quad (2)\\; \\frac{1}{4}",
  },
  {
    id: "ps54-q2",
    code: "PS 5.4 Q2",
    category: "set54",
    marks: 4,
    presetMode: "spinner-special",
    prompt: {
      mr: "दोन फासे एकाच वेळी टाकले असता संभाव्यता काढा: (1) बेरीज कमीत कमी 10. (2) बेरीज 33. (3) पहिल्या फाशावरील अंक दुसऱ्यापेक्षा मोठा.",
      semi: "PS 5.4 Q2: Two dice rolled simultaneously. Find P of (1) sum at least 10, (2) sum 33, (3) first die > second die.",
      en: "Two dice rolled: find P(sum ≥ 10), P(sum = 33), P(first > second).",
    },
    statementLatex:
      "\\begin{gathered} \\text{2 Dice: } S = \\{(1,1)\\dots(6,6)\\} \\\\ n(S) = 36 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) बेरीज कमीत कमी 10: A={(4,6),(5,5),(5,6),(6,4),(6,5),(6,6)} ⇒ n(A)=6:",
          semi: "(1) Sum ≥ 10 has 6 outcomes:",
          en: "(1) Sum at least 10:",
        },
        latex: "P(A) = \\frac{6}{36} = \\frac{1}{6}",
      },
      {
        hint: {
          mr: "(2) बेरीज 33: कमाल बेरीज 12 असल्याने B = ∅ ⇒ n(B)=0:",
          semi: "(2) Sum 33 is impossible:",
          en: "(2) Sum = 33:",
        },
        latex: "P(B) = \\frac{0}{36} = 0",
      },
      {
        hint: {
          mr: "(3) पहिला अंक > दुसरा अंक: (2,1),(3,1),(3,2)...(6,5) ⇒ n(C)=15:",
          semi: "(3) First digit > second digit (15 pairs):",
          en: "(3) First > second:",
        },
        latex: "P(C) = \\frac{15}{36} = \\frac{5}{12}",
      },
    ],
    answerLatex: "(1)\\; \\frac{1}{6},\\quad (2)\\; 0,\\quad (3)\\; \\frac{5}{12}",
  },
  {
    id: "ps54-q3",
    code: "PS 5.4 Q3",
    category: "set54",
    marks: 3,
    presetMode: "prob-scale",
    prompt: {
      mr: "एका पेटीत 1 ते 15 क्रमांकांची 15 तिकिटे आहेत. एक तिकीट काढल्यास (1) सम संख्या (2) 5 च्या पटीतील संख्या असण्याची संभाव्यता काढा.",
      semi: "PS 5.4 Q3: Box has 15 tickets numbered 1 to 15. Find P(even number) and P(multiple of 5).",
      en: "15 tickets (1 to 15): find P(even) and P(multiple of 5).",
    },
    statementLatex:
      "S = \\{1, 2, \\dots, 15\\},\\; n(S) = 15",
    steps: [
      {
        hint: {
          mr: "(1) सम संख्या: A={2, 4, 6, 8, 10, 12, 14} ⇒ n(A)=7:",
          semi: "(1) Even tickets A={2,4,6,8,10,12,14}:",
          en: "(1) Event A (even):",
        },
        latex: "P(A) = \\frac{7}{15}",
      },
      {
        hint: {
          mr: "(2) 5 च्या पटीतील संख्या: B={5, 10, 15} ⇒ n(B)=3:",
          semi: "(2) Multiples of 5 B={5, 10, 15}:",
          en: "(2) Event B (multiple of 5):",
        },
        latex: "P(B) = \\frac{3}{15} = \\frac{1}{5}",
      },
    ],
    answerLatex: "(1)\\; \\frac{7}{15},\\quad (2)\\; \\frac{1}{5}",
  },
  {
    id: "ps54-q4",
    code: "PS 5.4 Q4",
    category: "set54",
    marks: 3,
    presetMode: "prob-scale",
    prompt: {
      mr: "अंकांची पुनरावृत्ती न करता 2, 3, 5, 7, 9 या अंकांपासून दोन अंकी संख्या तयार केली, तर ती (1) विषम असेल (2) 5 च्या पटीत असेल याची संभाव्यता काढा.",
      semi: "PS 5.4 Q4: 2-digit number formed from 2, 3, 5, 7, 9 without repetition. Find P(odd number) and P(multiple of 5).",
      en: "2-digit numbers from {2,3,5,7,9} without repetition: find P(odd) and P(multiple of 5).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Digits } \\{2,3,5,7,9\\} \\\\ (\\text{No Repetition}) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "सर्व 20 दोन अंकी संख्या (S) व त्यांतील (1) 16 विषम संख्या (A — 32, 52, 72, 92 सोडून):",
          semi: "S (20 numbers) & Event A (16 odd numbers, all except 32, 52, 72, 92):",
          en: "Sample space S (20) & Event A (16 odd numbers):",
        },
        latex:
          "\\begin{gathered} S = \\{23,25,27,29, 32,35,37,39, \\\\ 52,53,57,59, 72,73,75,79, \\\\ 92,93,95,97\\},\\; n(S)=20 \\\\ n(A)=16 \\Rightarrow P(A)=\\frac{16}{20}=\\frac{4}{5} \\end{gathered}",
      },
      {
        hint: {
          mr: "(2) 5 च्या पटीतील संख्या (एकक स्थानी 5): B={25, 35, 75, 95} ⇒ n(B)=4:",
          semi: "(2) Multiples of 5 B={25, 35, 75, 95}:",
          en: "(2) Multiples of 5 B={25, 35, 75, 95}:",
        },
        latex:
          "\\begin{gathered} B = \\{25, 35, 75, 95\\},\\; n(B)=4 \\\\ P(B) = \\frac{4}{20} = \\frac{1}{5} \\end{gathered}",
      },
    ],
    answerLatex: "(1)\\; \\frac{4}{5},\\quad (2)\\; \\frac{1}{5}",
  },
  {
    id: "ps54-q5",
    code: "PS 5.4 Q5",
    category: "set54",
    marks: 2,
    presetMode: "prob-scale",
    prompt: {
      mr: "52 पत्त्यांच्या कॅटमधून एक पत्ता काढला तर (1) एक्का (Ace) मिळणे (2) इस्पिक (Spade) पत्ता मिळणे याची संभाव्यता काढा.",
      semi: "PS 5.4 Q5: Card drawn from 52 playing cards. Find P(an ace) and P(a spade).",
      en: "52 playing cards: find P(Ace) and P(Spade).",
    },
    statementLatex:
      "\\text{52 Cards Pack } \\Rightarrow n(S) = 52",
    steps: [
      {
        hint: {
          mr: "(1) एकूण एक्के 4 (4/52 = 1/13) आणि (2) इस्पिक पत्ते 13 (13/52 = 1/4):",
          semi: "(1) 4 Aces & (2) 13 Spades:",
          en: "(1) Aces & (2) Spades:",
        },
        latex:
          "\\begin{gathered} P(\\text{Ace}) = \\frac{4}{52} = \\frac{1}{13} \\\\ P(\\text{Spade}) = \\frac{13}{52} = \\frac{1}{4} \\end{gathered}",
      },
    ],
    answerLatex: "(1)\\; \\frac{1}{13},\\quad (2)\\; \\frac{1}{4}",
  },

  // PROBLEM SET 5 (pp. 126–128) — Q1 to Q17 (all covered!)
  {
    id: "ps5-q1",
    code: "PS 5 Q1 (MCQs 1–5)",
    category: "ps5",
    marks: 4,
    presetMode: "prob-scale",
    prompt: {
      mr: "संकीर्ण ५ Q1 बहुपर्यायी (1–5): (1) कोणती संभाव्यता नसेल? (2) फासा <3? (3) 1–100 मूळ संख्या? (4) 1–40 5 च्या पटीत? (5) n(A)=2, P(A)=1/5 ⇒ n(S)=?",
      semi: "PS 5 Q1 MCQs (1)–(5): (1) Not a prob; (2) Die < 3; (3) Primes in 1–100; (4) Mult of 5 in 1–40; (5) n(A)=2, P(A)=1/5 ⇒ n(S).",
      en: "Problem Set 5 Q1 MCQs (1) to (5) complete answers.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Problem Set 5 Q1} \\\\ \\text{MCQs (1)–(5), p. 126} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) पर्याय: A) 2/3, B) 1.5, C) 15%, D) 0.7 ⇒ 1.5 > 1 (B); (2) पर्याय: A) 1/6, B) 1/3, C) 1/2, D) 0 ⇒ {1,2}/6 = 1/3 (B):",
          semi: "(1) Options 2/3, 1.5, 15%, 0.7 ⇒ 1.5 > 1 (B); (2) {1,2}/6 = 1/3 (B):",
          en: "(1) 1.5 > 1 cannot be prob (B); (2) Die < 3 ⇒ 1/3 (B):",
        },
        latex: "(1)\\; \\text{(B) } 1.5 \\;|\\; (2)\\; \\text{(B) } \\frac{1}{3}",
      },
      {
        hint: {
          mr: "(3) पर्याय: A) 1/5, B) 6/25, C) 1/4, D) 13/50 ⇒ 25/100 = 1/4 (C); (4) पर्याय: A) 1/5, B) 3/5, C) 4/5, D) 1/3 ⇒ 8/40 = 1/5 (A):",
          semi: "(3) 25 primes/100 = 1/4 (C); (4) 8 mult of 5 / 40 = 1/5 (A):",
          en: "(3) 1/4 (C) and (4) 1/5 (A):",
        },
        latex: "(3)\\; \\text{(C) } \\frac{1}{4} \\;|\\; (4)\\; \\text{(A) } \\frac{1}{5}",
      },
      {
        hint: {
          mr: "(5) P(A) = n(A)/n(S) ⇒ 1/5 = 2/n(S) ⇒ n(S) = 10 (A):",
          semi: "(5) 1/5 = 2/n(S) ⇒ n(S) = 10 (A):",
          en: "(5) Solve for n(S):",
        },
        latex: "(5)\\; n(S) = 2 \\times 5 = 10\\; \\text{(A)}",
      },
    ],
    answerLatex: "(1) B,\\; (2) B,\\; (3) C,\\; (4) A,\\; (5) A",
  },
  {
    id: "ps5-q2-4",
    code: "PS 5 Q2–Q4",
    category: "ps5",
    marks: 3,
    presetMode: "prob-scale",
    prompt: {
      mr: "Q2 बास्केटबॉल: जॉन (4/5), वसीम (0.83), आकाश (58%) कोण श्रेष्ठ? | Q3 हॉकी संघ (6 बचाव, 4 आक्रमक, 1 गोलरक्षक): गोलरक्षक व बचाव कर्णधार? | Q4 26 इंग्रजी अक्षरांतून स्वर (Vowel) काढणे.",
      semi: "PS 5 Q2 Basketball (John 4/5, Vasim 0.83, Akash 58%); Q3 Hockey (6 def, 4 off, 1 goalee); Q4 26 Alphabet cards vowel.",
      en: "PS 5 Q2 (Basketball comparison), Q3 (Hockey captain), Q4 (Alphabet vowel card).",
    },
    statementLatex:
      "\\text{PS 5 Q2, Q3, Q4 (p. 126)}",
    steps: [
      {
        hint: {
          mr: "Q2 तुलना: जॉन 4/5 = 0.80, वसीम 0.83, आकाश 58% = 0.58 ⇒ वसीमची संभाव्यता सर्वाधिक!",
          semi: "Q2 Compare in decimals: John 0.80, Vasim 0.83, Akash 0.58:",
          en: "Q2 Compare John, Vasim, Akash:",
        },
        latex: "0.83 > 0.80 > 0.58 \\Rightarrow \\text{Vasim}",
      },
      {
        hint: {
          mr: "Q3 हॉकी संघ n(S)=6+4+1=11 ⇒ गोलरक्षक 1/11, बचाव 6/11; Q4 स्वर {a,e,i,o,u}=5 ⇒ 5/26:",
          semi: "Q3 Hockey (11 players) & Q4 26 Alphabet cards (5 vowels):",
          en: "Q3 Hockey & Q4 Vowels:",
        },
        latex:
          "\\begin{gathered} \\text{Q3: } P(\\text{Goalee})=\\frac{1}{11},\\; P(\\text{Def})=\\frac{6}{11} \\\\ \\text{Q4: } P(\\text{Vowel}) = \\frac{5}{26} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q2: Vasim};\\; \\text{Q3: }\\frac{1}{11}, \\frac{6}{11} \\\\ \\text{Q4: }\\frac{5}{26} \\end{gathered}",
  },
  {
    id: "ps5-q5-8",
    code: "PS 5 Q5–Q8",
    category: "ps5",
    marks: 4,
    presetMode: "jar-balls",
    prompt: {
      mr: "Q5 फुगे (2 लाल, 3 निळे, 4 हिरवे) | Q6 पेन (5 लाल, 8 निळे, 3 हिरवे: निळे?) | Q7 अक्षरांचा फासा {A,B,C,D,E,A} | Q8 1–30 तिकिटे (विषम व पूर्ण वर्ग).",
      semi: "PS 5 Q5 Balloons (2R,3B,4G); Q6 Pens (5R,8B,3G); Q7 Die {A,B,C,D,E,A}; Q8 30 Tickets (odd & square).",
      en: "PS 5 Q5 (Balloons), Q6 (Pens), Q7 (Letter Die), Q8 (30 Tickets).",
    },
    statementLatex:
      "\\text{PS 5 Q5–Q8 (pp. 126–127)}",
    steps: [
      {
        hint: {
          mr: "Q5 फुगे n(S)=2+3+4=9 ⇒ लाल 2/9, निळा 3/9=1/3, हिरवा 4/9; Q6 पेन n(S)=5+8+3=16 ⇒ निळा 8/16=1/2:",
          semi: "Q5 Balloons (2R+3B+4G=9) & Q6 Pens (5R+8B+3G=16):",
          en: "Q5 Balloons (9 total) and Q6 Pens (5+8+3=16 total):",
        },
        latex:
          "\\begin{gathered} \\text{Q5: } \\frac{2}{9},\\; \\frac{3}{9}=\\frac{1}{3},\\; \\frac{4}{9} \\\\ \\text{Q6: } n(S)=5+8+3=16 \\\\ P(\\text{Blue})=\\frac{8}{16}=\\frac{1}{2} \\end{gathered}",
      },
      {
        hint: {
          mr: "Q7 फासा {A,B,C,D,E,A} (n=6): A={A,A}(2), D={D}(1); Q8 1–30: विषम {1,3..29}(15), पूर्ण वर्ग {1,4,9,16,25}(5):",
          semi: "Q7 Die {A,B,C,D,E,A} (A={A,A}, B={D}) & Q8 1–30: Odd (15), Squares {1,4,9,16,25} (5):",
          en: "Q7 Letter die (A={A,A}, B={D}) & Q8 1–30: Odd (15), Squares {1,4,9,16,25} (5):",
        },
        latex:
          "\\begin{gathered} \\text{Q7: } P(A)=\\frac{2}{6}=\\frac{1}{3},\\; P(D)=\\frac{1}{6} \\\\ \\text{Q8: } P(\\text{Odd})=\\frac{15}{30}=\\frac{1}{2} \\\\ P(\\text{Sq})=\\frac{5}{30}=\\frac{1}{6} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q5: }\\frac{2}{9},\\frac{1}{3},\\frac{4}{9} \\;|\\; \\text{Q6: }\\frac{1}{2} \\\\ \\text{Q7: }\\frac{1}{3},\\frac{1}{6} \\;|\\; \\text{Q8: }\\frac{1}{2},\\frac{1}{6} \\end{gathered}",
  },
  {
    id: "ps5-q9",
    code: "PS 5 Q9 (Garden Lake)",
    category: "ps5",
    marks: 3,
    presetMode: "garden-lake",
    prompt: {
      mr: "एका बागेची लांबी 77 मी व रुंदी 50 मी असून बागेत 14 मीटर व्यासाचे वर्तुळाकार तळे आहे. वाऱ्याने इमारतीवरून पडलेला टॉवेल तळ्यात पडला असण्याची संभाव्यता काढा.",
      semi: "PS 5 Q9: Rectangular garden is 77 m × 50 m with a circular lake of diameter 14 m. A towel falls into the garden. Find P(it fell in the lake).",
      en: "77m × 50m garden contains a circular lake of diameter 14m. Find probability a towel falls in the lake.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Garden: } 77\\text{m}\\times 50\\text{m} \\\\ \\text{Lake } d = 14\\text{m}\\;(r = 7\\text{m}) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "आयताकृती बागेचे क्षेत्रफळ = लांबी × रुंदी:",
          semi: "Total area of the rectangular garden:",
          en: "Area of garden:",
        },
        latex: "\\text{Area(Garden)} = 77 \\times 50 = 3850\\text{ m}^2",
      },
      {
        hint: {
          mr: "तळ्याची त्रिज्या r = 14/2 = 7 मी ⇒ वर्तुळाकार तळ्याचे क्षेत्रफळ = πr²:",
          semi: "Lake radius r = 7 m ⇒ Area of circular lake:",
          en: "Area of circular lake:",
        },
        latex:
          "\\begin{gathered} \\text{Area(Lake)} = \\frac{22}{7} \\times 7 \\times 7 \\\\ = 154\\text{ m}^2 \\end{gathered}",
      },
      {
        hint: {
          mr: "संभाव्यता = तळ्याचे क्षेत्रफळ / बागेचे क्षेत्रफळ:",
          semi: "Probability towel fell into the lake:",
          en: "Divide lake area by garden area:",
        },
        latex:
          "P(\\text{Lake}) = \\frac{154}{3850} = \\frac{1}{25}",
      },
    ],
    answerLatex: "\\frac{1}{25}\\; (4\\%)",
  },
  {
    id: "ps5-q10-12",
    code: "PS 5 Q10–Q12",
    category: "ps5",
    marks: 4,
    presetMode: "spinner-special",
    prompt: {
      mr: "Q10 1–8 बाण तबकडी (8, विषम, >2, <9) | Q11 0–5 सहा कार्डे (नैसर्गिक, <1, पूर्ण संख्या, >5) | Q12 3 लाल, 3 पांढरे, 3 हिरवे चेंडू (लाल, लाल नसणे, लाल किंवा पांढरा).",
      semi: "PS 5 Q10 (1–8 Spinner); Q11 (Cards 0 to 5); Q12 (Balls 3R, 3W, 3G).",
      en: "PS 5 Q10 (Spinner 1–8), Q11 (Cards 0–5), Q12 (9 Balls).",
    },
    statementLatex:
      "\\begin{gathered} \\text{PS 5 Q10 (n=8), Q11 (n=6)} \\\\ \\text{\\& Q12 (n=9)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q10 (1..8): (1) {8}⇒1/8, (2) विषम {1,3,5,7}⇒4/8=1/2, (3) >2 {3..8}⇒6/8=3/4, (4) <9 {1..8}⇒8/8=1:",
          semi: "Q10 (1..8): (1) {8}, (2) Odd {1,3,5,7}, (3) >2 {3..8}, (4) <9 {1..8}:",
          en: "Q10 (1..8): (1) {8}, (2) Odd {1,3,5,7}, (3) >2 {3..8}, (4) <9 {1..8}:",
        },
        latex:
          "\\begin{gathered} (1)\\; \\frac{1}{8},\\quad (2)\\; \\frac{4}{8}=\\frac{1}{2} \\\\ (3)\\; \\frac{6}{8}=\\frac{3}{4},\\quad (4)\\; \\frac{8}{8}=1 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q11 (0..5): (1) नैसर्गिक {1..5}⇒5/6, (2) <1 {0}⇒1/6, (3) पूर्ण संख्या {0..5}⇒6/6=1, (4) >5 ∅⇒0/6=0:",
          semi: "Q11 (0..5): (1) Natural {1..5}, (2) <1 {0}, (3) Whole {0..5}, (4) >5 ∅ (0):",
          en: "Q11 (0..5): (1) Natural {1..5}, (2) <1 {0}, (3) Whole {0..5}, (4) >5 ∅:",
        },
        latex:
          "\\begin{gathered} (1)\\; \\frac{5}{6},\\quad (2)\\; \\frac{1}{6} \\\\ (3)\\; \\frac{6}{6}=1,\\quad (4)\\; \\frac{0}{6}=0 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q12 (3R,3W,3G = 9): (1) लाल=3/9=1/3, (2) लाल नाही (3W+3G)=6/9=2/3, (3) लाल किंवा पांढरा (3R+3W)=6/9=2/3:",
          semi: "Q12 (3R,3W,3G=9): (1) Red 3/9, (2) Not Red 6/9, (3) Red or White 6/9:",
          en: "Q12 (9 Balls): (1) Red 3/9, (2) Not Red 6/9, (3) Red or White 6/9:",
        },
        latex:
          "\\begin{gathered} (1)\\; \\frac{3}{9}=\\frac{1}{3},\\quad (2)\\; \\frac{6}{9}=\\frac{2}{3} \\\\ (3)\\; \\frac{6}{9}=\\frac{2}{3} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q10: } \\frac{1}{8},\\frac{1}{2},\\frac{3}{4},1 \\;|\\; \\text{Q11: } \\frac{5}{6},\\frac{1}{6},1,0 \\\\ \\text{Q12: } \\frac{1}{3},\\frac{2}{3},\\frac{2}{3} \\end{gathered}",
  },
  {
    id: "ps5-q13-14",
    code: "PS 5 Q13 & Q14",
    category: "ps5",
    marks: 3,
    presetMode: "prob-scale",
    prompt: {
      mr: "Q13 'mathematics' शब्दातील प्रत्येक अक्षराचे कार्ड पालथे ठेवून एक उचलल्यास ते 'm' असण्याची संभाव्यता? | Q14 शाळेतील 200 विद्यार्थ्यांपैकी 135 ना कबड्डी आवडते, तर आवडत नसण्याची संभाव्यता?",
      semi: "PS 5 Q13: Cards of letters in 'mathematics' — P(letter 'm'). Q14: Out of 200 students, 135 like Kabaddi — P(doesn't like Kabaddi).",
      en: "PS 5 Q13 ('mathematics' letter 'm') and Q14 (students not liking Kabaddi).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q13: 'mathematics' (11)} \\\\ \\text{Q14: 200 Students} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q13: 'mathematics' मध्ये 11 अक्षरे आहेत व 'm' २ वेळा येतो ⇒ 2/11:",
          semi: "Q13: S={m,a,t,h,e,m,a,t,i,c,s} (11), A={m,m} (2):",
          en: "Q13: S={m,a,t,h,e,m,a,t,i,c,s} (11), A={m,m} (2):",
        },
        latex:
          "\\begin{gathered} S=\\{m,a,t,h,e,m,a,t,i,c,s\\} \\\\ A=\\{m,m\\} \\Rightarrow P(A)=\\frac{2}{11} \\end{gathered}",
      },
      {
        hint: {
          mr: "Q14: कबड्डी न आवडणारे विद्यार्थी = 200 − 135 = 65:",
          semi: "Q14: Students not liking Kabaddi = 200 − 135 = 65:",
          en: "Q14 dislike Kabaddi:",
        },
        latex:
          "P(\\text{Dislike}) = \\frac{65}{200} = \\frac{13}{40}",
      },
    ],
    answerLatex: "\\text{Q13: }\\frac{2}{11},\\quad \\text{Q14: }\\frac{13}{40}",
  },
  {
    id: "ps5-q15-star",
    code: "PS 5 Q15★",
    category: "ps5-star",
    marks: 4,
    presetMode: "prob-scale",
    prompt: {
      mr: "★ 0, 1, 2, 3, 4 यांपैकी अंक घेऊन अंकांची पुनरावृत्ती करून (Repetition Allowed) दोन अंकी संख्या तयार केली, तर ती (1) मूळ (2) 4 च्या पटीत (3) 11 च्या पटीत असण्याची संभाव्यता काढा.",
      semi: "PS 5 Q15★: Two-digit numbers formed from 0, 1, 2, 3, 4 with repetition allowed. Find P(prime), P(multiple of 4), P(multiple of 11).",
      en: "Q15★: 2-digit numbers from {0,1,2,3,4} WITH repetition. Find P(prime), P(multiple of 4), P(multiple of 11).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Digits } \\{0,1,2,3,4\\} \\\\ (\\text{Repetition Allowed}) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "दशक स्थानी 0 नाही (1..4 ⇒ 4 पर्याय) व एकक स्थानी सर्व 5 पर्याय ⇒ n(S) = 20:",
          semi: "Write all 20 valid 2-digit numbers (4 tens × 5 units):",
          en: "Sample space S has 4 × 5 = 20 numbers:",
        },
        latex:
          "\\begin{gathered} S = \\{10,11,12,13,14,\\; 20,21,22, \\\\ 23,24,\\; 30,31,32,33,34, \\\\ 40,41,42,43,44\\},\\; n(S)=20 \\end{gathered}",
      },
      {
        hint: {
          mr: "(1) मूळ संख्या A = {11, 13, 23, 31, 41, 43} ⇒ n(A) = 6:",
          semi: "(1) Primes A = {11, 13, 23, 31, 41, 43}, n(A) = 6:",
          en: "(1) Primes A = {11, 13, 23, 31, 41, 43}, n(A) = 6:",
        },
        latex:
          "\\begin{gathered} A = \\{11,13,23,31,41,43\\} \\\\ P(A) = \\frac{6}{20} = \\frac{3}{10} \\end{gathered}",
      },
      {
        hint: {
          mr: "(2) 4 च्या पटीत B = {12, 20, 24, 32, 40, 44} (6) व (3) 11 च्या पटीत C = {11, 22, 33, 44} (4):",
          semi: "(2) Mult of 4 B = {12,20,24,32,40,44} (6) & (3) Mult of 11 C = {11,22,33,44} (4):",
          en: "(2) Mult of 4 B={12,20,24,32,40,44} & (3) Mult of 11 C={11,22,33,44}:",
        },
        latex:
          "\\begin{gathered} B=\\{12,20,24,32,40,44\\} \\\\ P(B) = \\frac{6}{20} = \\frac{3}{10} \\\\ C=\\{11,22,33,44\\},\\; P(C) = \\frac{4}{20} = \\frac{1}{5} \\end{gathered}",
      },
    ],
    answerLatex: "(1)\\; \\frac{3}{10},\\quad (2)\\; \\frac{3}{10},\\quad (3)\\; \\frac{1}{5}",
  },
  {
    id: "ps5-q16-star",
    code: "PS 5 Q16★",
    category: "ps5-star",
    marks: 3,
    presetMode: "spinner-special",
    prompt: {
      mr: "★ एका फाशाच्या पृष्ठभागावर 0, 1, 2, 3, 4, 5 या संख्या आहेत. हा फासा दोनदा फेकला, तर वरच्या पृष्ठांवर मिळालेल्या संख्यांचा गुणाकार शून्य असण्याची संभाव्यता काढा.",
      semi: "PS 5 Q16★: Faces of a die bear numbers 0, 1, 2, 3, 4, 5. Rolled twice — find probability that product of upper-face digits is zero.",
      en: "Q16★: Die numbered 0 to 5 rolled twice. Find P(product of digits on upper faces = 0).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Die } \\{0,1,2,3,4,5\\}\\text{ Twice} \\\\ \\Rightarrow n(S) = 36 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "दोन संख्यांचा गुणाकार शून्य येण्यासाठी किमान एक संख्या 0 हवी:",
          semi: "Product a × b = 0 iff at least one die shows 0:",
          en: "List all pairs with at least one 0 (do not double-count (0,0)!):",
        },
        latex:
          "\\begin{gathered} A = \\{(0,0),(0,1),(0,2),(0,3), \\\\ (0,4),(0,5),(1,0),(2,0), \\\\ (3,0),(4,0),(5,0)\\} \\end{gathered}",
      },
      {
        hint: {
          mr: "एकूण 6 + 5 = 11 घटक मिळतात (कारण (0,0) एकदाच मोजावा!):",
          semi: "Count n(A) = 11 out of 36:",
          en: "Calculate P(A):",
        },
        latex: "P(A) = \\frac{n(A)}{n(S)} = \\frac{11}{36}",
      },
    ],
    answerLatex: "P(\\text{Product}=0) = \\frac{11}{36}",
  },
  {
    id: "ps5-q17-act",
    code: "PS 5 Q17 (Activities I & II)",
    category: "ps5-star",
    marks: 3,
    presetMode: "prob-scale",
    prompt: {
      mr: "Q17 कृती I (वर्गातील चष्मा घालणारे vs न घालणारे विद्यार्थी — पूरक संभाव्यता) आणि कृती II (स्वतःचा नमुना अवकाश ठरवून सम संख्या मिळण्याची संभाव्यता).",
      semi: "PS 5 Q17 Activities I & II (p. 128): Class spectacles complement activity & Flowchart for event 'getting an even number'.",
      en: "Q17 Activities I (Spectacles complement rule) & II (Even number flowchart, p. 128).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Activity I (Complement)} \\\\ \\text{\\& Activity II (Flowchart)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "कृती I (नमुना उदा.: पट n(S)=40, चष्मा n(A)=8, नाही n(B)=32): नेहमी P(A) + P(B) = 1:",
          semi: "Activity I Sample Fill-in (n(S)=40, spectacles n(A)=8):",
          en: "Activity I Sample Completion:",
        },
        latex:
          "\\begin{gathered} P(A)=\\frac{8}{40}=\\frac{1}{5},\\; P(B)=\\frac{32}{40}=\\frac{4}{5} \\\\ P(A)+P(B)=\\frac{1}{5}+\\frac{4}{5}=1 \\end{gathered}",
      },
      {
        hint: {
          mr: "कृती II (उदा. 1 फासा): S={1,2,3,4,5,6}, n(S)=6; सम संख्या A={2,4,6}, n(A)=3:",
          semi: "Activity II (using 1 die, event = even number):",
          en: "Activity II Flowchart Completion:",
        },
        latex:
          "P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{6} = \\frac{1}{2}",
      },
    ],
    answerLatex: "P(A)+P(B)=1 \\;|\\; P(\\text{Even})=\\frac{1}{2}",
  },
];

export const PROB_M4_QUIZ: ProbQuizQuestion[] = [
  {
    id: "prob-m4-q1",
    question: {
      mr: "77 मी × 50 मी बागेत 14 मी व्यासाचे तळे आहे; टॉवेल तळ्यात पडण्याची संभाव्यता किती? (संकीर्ण ५ Q9)",
      semi: "PS 5 Q9: Garden is 77 m × 50 m and circular lake has diameter 14 m. P(towel falls in lake) =",
      en: "PS 5 Q9: Probability of towel falling into 14m-diameter lake in 77m × 50m garden:",
    },
    options: [
      { mr: "1/50", semi: "1/50", en: "1/50" },
      { mr: "1/25", semi: "1/25", en: "1/25" },
      { mr: "2/25", semi: "2/25", en: "2/25" },
      { mr: "1/14", semi: "1/14", en: "1/14" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "तळे = (22/7)×7×7 = 154 m²; बाग = 77×50 = 3850 m² ⇒ 154/3850 = 1/25!",
      semi: "Lake = 154 m², Garden = 3850 m² ⇒ 154/3850 = 1/25!",
      en: "154 / 3850 simplifies cleanly to 1/25.",
    },
  },
  {
    id: "prob-m4-q2",
    question: {
      mr: "0, 1, 2, 3, 4, 5 अंक असलेला फासा दोनदा फेकला तर गुणाकार शून्य असण्याची संभाव्यता? (Q16★)",
      semi: "PS 5 Q16★: A die numbered 0 to 5 is rolled twice. P(product of upper digits = 0) =",
      en: "PS 5 Q16★: Die {0..5} rolled twice ⇒ P(product is zero):",
    },
    options: [
      { mr: "12/36 = 1/3", semi: "12/36 = 1/3", en: "1/3" },
      { mr: "11/36", semi: "11/36", en: "11/36" },
      { mr: "6/36 = 1/6", semi: "6/36 = 1/6", en: "1/6" },
      { mr: "10/36 = 5/18", semi: "10/36", en: "5/18" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "पहिला 0 (6 जोड्या) + दुसरा 0 (5 नवीन जोड्या, कारण (0,0) आधीच मोजला!) = 11 ⇒ 11/36.",
      semi: "Row 0 (6 pairs) + Column 0 (5 new pairs, avoiding double-counting (0,0)) = 11/36!",
      en: "Total 11 outcomes out of 36 contain at least one 0.",
    },
  },
  {
    id: "prob-m4-q3",
    question: {
      mr: "0, 1, 2, 3, 4 पासून पुनरावृत्ती करून बनणाऱ्या दोन अंकी संख्यांपैकी ‘मूळ संख्या’ मिळण्याची संभाव्यता? (Q15★)",
      semi: "PS 5 Q15★: 2-digit numbers from {0,1,2,3,4} WITH repetition — what is P(prime)?",
      en: "PS 5 Q15★: P(prime) for 2-digit numbers from {0..4} with repetition:",
    },
    options: [
      { mr: "3/10 (6/20)", semi: "3/10 (6/20)", en: "3/10" },
      { mr: "1/4 (5/20)", semi: "1/4 (5/20)", en: "1/4" },
      { mr: "1/5 (4/20)", semi: "1/5 (4/20)", en: "1/5" },
      { mr: "7/20", semi: "7/20", en: "7/20" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "20 संख्यांमध्ये {11, 13, 23, 31, 41, 43} या 6 मूळ संख्या आहेत ⇒ 6/20 = 3/10.",
      semi: "Primes are {11, 13, 23, 31, 41, 43} = 6 out of 20 ⇒ 3/10.",
      en: "Six primes out of 20 gives 6/20 = 3/10.",
    },
  },
  {
    id: "prob-m4-q4",
    question: {
      mr: "‘mathematics’ या शब्दातील अक्षरांची कार्डे पालथी ठेवून एक कार्ड उचलल्यास ‘m’ अक्षर मिळण्याची संभाव्यता? (Q13)",
      semi: "PS 5 Q13: Cards bearing letters of 'mathematics' — P(drawing letter 'm') =",
      en: "PS 5 Q13: Probability of drawing letter 'm' from 'mathematics':",
    },
    options: [
      { mr: "1/11", semi: "1/11", en: "1/11" },
      { mr: "2/11", semi: "2/11", en: "2/11" },
      { mr: "2/10 = 1/5", semi: "1/5", en: "1/5" },
      { mr: "3/11", semi: "3/11", en: "3/11" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "'m-a-t-h-e-m-a-t-i-c-s' मध्ये एकूण 11 अक्षरे व 'm' दोनदा आहे ⇒ 2/11.",
      semi: "'mathematics' has 11 letters total with 2 'm' cards ⇒ 2/11.",
      en: "11 letters total, 2 'm's ⇒ 2/11.",
    },
  },
  {
    id: "prob-m4-q5",
    question: {
      mr: "200 विद्यार्थ्यांपैकी 135 विद्यार्थ्यांना कबड्डी आवडते, तर निवडलेल्या विद्यार्थ्याला कबड्डी आवडत नसण्याची संभाव्यता? (Q14)",
      semi: "PS 5 Q14: Out of 200 students, 135 like Kabaddi. P(selected student doesn't like Kabaddi) =",
      en: "PS 5 Q14: 135 of 200 like Kabaddi ⇒ P(does NOT like Kabaddi):",
    },
    options: [
      { mr: "27/40", semi: "27/40", en: "27/40" },
      { mr: "13/40", semi: "13/40", en: "13/40" },
      { mr: "1/3", semi: "1/3", en: "1/3" },
      { mr: "65/135", semi: "65/135", en: "65/135" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "आवडत नसलेले = 200 − 135 = 65 ⇒ 65/200 = 13/40.",
      semi: "Disliking = 200 − 135 = 65 ⇒ 65/200 = 13/40.",
      en: "65 / 200 reduces to 13 / 40.",
    },
  },
];
