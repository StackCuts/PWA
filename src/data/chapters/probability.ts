import type { LocalizedText } from "@/lib/i18n";

export interface ProbConceptStep {
  id: string;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
  linkedMode?: ProbM1Mode;
}

export interface ProbQuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface AlgCh5ModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  href: string;
  isReady: boolean;
}

export type ProbM1Mode =
  | "chit-box"
  | "coin-die"
  | "cards-52"
  | "ps51-compare";

export interface ProbM1Problem {
  id: string;
  code: string;
  category: "set51" | "examples";
  marks: 1 | 2 | 3;
  presetMode: ProbM1Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALGEBRA_CH5_STORY_SLIDES: {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  line: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
}[] = [
  {
    id: "alg5-story-1",
    tag: {
      mr: "प्रसंग १ • वर्गातील चिठ्ठ्या व यादृच्छिक प्रयोग (पान ११३–११६)",
      semi: "Scene 1 • Classroom Chits, Coins, Dice & 52 Cards",
      en: "Scene 1 • Random Experiment, Outcomes & Equally Likely",
    },
    title: {
      mr: "रांगेत पहिली अरुणा असो वा शेवटची झरीना — ‘तुळस’ चिठ्ठी मिळण्याची शक्यता समान!",
      semi: "Aruna Picks 1st, Zarina Picks Last — Same Fair 1/N Chance!",
      en: "Fair Experiments Have Equally Likely Outcomes",
    },
    line: {
      mr: "नाणेफेक (H, T), समतोल फासा (1–6) व पिसलेले 52 पत्ते (12 चित्रयुक्त पत्ते) यांतील सर्व निष्पत्ती आधी माहीत असतात, पण अचूक भाकीत करता येत नाही.",
      semi: "In fair experiments (Coin H/T, Unbiased Die 1–6, 52 Playing Cards with 12 Face Cards), all outcomes are known in advance and equally likely.",
      en: "Every outcome of an unbiased coin, die, or shuffled 52-card deck is equally likely.",
    },
    ctaLabel: {
      mr: "M1: यादृच्छिक प्रयोग (5.1)",
      semi: "Launch M1: Random Experiment 3D",
      en: "Start M1: Random Experiment",
    },
    ctaHref: "/books/algebra/probability/random-experiment/",
  },
  {
    id: "alg5-story-2",
    tag: {
      mr: "प्रसंग २ • नमुना अवकाश S किंवा Ω (पान ११६–११८)",
      semi: "Scene 2 • Sample Space S / Ω & Standard Tables",
      en: "Scene 2 • Sample Space & Finite Sample Points n(S)",
    },
    title: {
      mr: "सर्व संभाव्य निष्पत्तींचा संच म्हणजे नमुना अवकाश ‘S’ (किंवा ‘Ω’ ओमेगा)!",
      semi: "Set of All Possible Outcomes = Sample Space S with Count n(S)!",
      en: "Sample Space S Captures Every Possible Sample Point",
    },
    line: {
      mr: "एक नाणे दोनदा फेका वा दोन नाणी एकाच वेळी — S सारखाच {HH, HT, TH, TT}! दोन फास्यांसाठी n(S) = 36, तर ६-रंगी तबकडीसाठी n(S) = 6.",
      semi: "1 coin twice ≡ 2 coins together (n=4). Two dice give 6×6 = 36 ordered pairs; Coin + Die gives 2×6 = 12 outcomes!",
      en: "Tossing 1 coin twice equals 2 coins at once; rolling 2 dice creates 36 sample points.",
    },
    ctaLabel: {
      mr: "M2: नमुना अवकाश (5.2)",
      semi: "Launch M2: Sample Space 3D",
      en: "Start M2: Sample Space",
    },
    ctaHref: "/books/algebra/probability/sample-space/",
  },
  {
    id: "alg5-story-3",
    tag: {
      mr: "प्रसंग ३ • घटना A ⊆ S व ६ प्रकार (पान ११८–१२२)",
      semi: "Scene 3 • Events as Subsets & 6 Event Types",
      en: "Scene 3 • Favourable Outcomes & Practice Set 5.3",
    },
    title: {
      mr: "अपेक्षित अटी पूर्ण करणाऱ्या निष्पत्तींचा उपसंच म्हणजे ‘घटना A’!",
      semi: "An Event A Is a Subset of S Satisfying a Given Condition!",
      en: "Filter Sample Space S Into Favourable Subset A",
    },
    line: {
      mr: "निश्चित घटना, अशक्य घटना (∅), एकघटकी घटना, पूरक घटना, परस्पर अपवर्जी व सर्वसमावेशी घटना यांचे संच व n(A) मोजणे सोपे होते.",
      semi: "From committees (3B+2G) to two-dice sums, list every element of event A to count n(A) accurately.",
      en: "Events can be certain, impossible (∅), elementary, complementary, mutually exclusive, or exhaustive.",
    },
    ctaLabel: {
      mr: "M3: घटना व संच (5.3)",
      semi: "Launch M3: Events & Sets 3D",
      en: "Start M3: Events & Sets",
    },
    ctaHref: "/books/algebra/probability/events-sets/",
  },
  {
    id: "alg5-story-4",
    tag: {
      mr: "प्रसंग ४ • संभाव्यता P(A) = n(A)/n(S) व संकीर्ण ५ (पान १२२–१२८)",
      semi: "Scene 4 • P(A) Formula, 0 ≤ P(E) ≤ 1 & PS 5",
      en: "Scene 4 • Probability of an Event & Problem Set 5",
    },
    title: {
      mr: "कोणत्याही घटनेची संभाव्यता नेहमी 0 ते 1 (किंवा 0% ते 100%) दरम्यान असते!",
      semi: "0 ≤ P(E) ≤ 1 Always! Cannot Exceed 1 or Drop Below 0!",
      en: "Express Probability as Fraction n(A)/n(S) or Percentage",
    },
    line: {
      mr: "पिशवीतील चेंडू, चॉकलेट्स, बास्केटबॉल तुलना ते 77m × 50m बागेतील 14m व्यासाचे तळे (P = 154/3850 = 1/25) — सर्व उदाहरणे एकाच सूत्राने!",
      semi: "From 4 balls in a bag to a towel falling into a circular lake in a rectangular garden (154/3850 = 1/25).",
      en: "Every probability problem reduces cleanly to counting n(A) and n(S) cleanly.",
    },
    ctaLabel: {
      mr: "M4: संभाव्यता व संकीर्ण ५",
      semi: "Launch M4: P(A), 5.4 & PS 5",
      en: "Start M4: Probability & PS 5",
    },
    ctaHref: "/books/algebra/probability/probability-ps5/",
  },
];

export const ALGEBRA_CH5_MODULES: AlgCh5ModuleMeta[] = [
  {
    id: "random-experiment",
    number: 1,
    title: {
      mr: "यादृच्छिक प्रयोग, निष्पत्ती व 52 पत्ते (5.1)",
      semi: "Random Experiment, Outcomes & 52 Cards (5.1)",
      en: "Random Experiment, Outcomes & Practice Set 5.1",
    },
    subtitle: {
      mr: "तुळस चिठ्ठी प्रयोग, नाणे व समतोल/असमतोल फासा, पत्त्यांचा वृक्ष व सरावसंच 5.1",
      semi: "Chit Box, Coin & Fair/Biased Die, 52-Card Tree & Practice Set 5.1",
      en: "Chits, Coin/Die Activities, 52 Playing Cards, Equally Likely & PS 5.1",
    },
    pagesRef: "Pages 113–116 • PS 5.1",
    href: "/books/algebra/probability/random-experiment/",
    isReady: true,
  },
  {
    id: "sample-space",
    number: 2,
    title: {
      mr: "नमुना अवकाश S / Ω व सरावसंच 5.2",
      semi: "Sample Space S / Ω & Practice Set 5.2",
      en: "Sample Space S / Ω, Tables & Practice Set 5.2",
    },
    subtitle: {
      mr: "१–३ नाणी, १–२ फासे (36), 6-रंगी तबकडी, मार्च 2019 कॅलेंडर व रस्ता सुरक्षा समिती",
      semi: "Coins, 6×6 Dice Grid, Spinner, March 2019 Calendar & Committee (5.2)",
      en: "7 Standard Sample Spaces, Coin+Die (12), 6-Colour Spinner & PS 5.2",
    },
    pagesRef: "Pages 116–118 • PS 5.2",
    href: "/books/algebra/probability/sample-space/",
    isReady: true,
  },
  {
    id: "events-sets",
    number: 3,
    title: {
      mr: "घटना (A ⊆ S), ६ प्रकार व सरावसंच 5.3",
      semi: "Events, Subsets, 6 Event Types & PS 5.3",
      en: "Events, Favourable Outcomes & Practice Set 5.3",
    },
    subtitle: {
      mr: "निश्चित, अशक्य, एकघटकी, पूरक, अपवर्जी घटना; उदा. 1–4 व सरावसंच 5.3",
      semi: "Subset Filtering, 6 Event Types, Solved Ex. 1–4 & PS 5.3 Q1(1–6)",
      en: "Events as Subsets of S, Solved Ex. (1)–(4) & Practice Set 5.3",
    },
    pagesRef: "Pages 118–122 • PS 5.3",
    href: "/books/algebra/probability/events-sets/",
    isReady: true,
  },
  {
    id: "probability-ps5",
    number: 4,
    title: {
      mr: "घटनेची संभाव्यता P(A), 5.4 व संकीर्ण ५",
      semi: "Probability P(A), PS 5.4 & Complete PS 5",
      en: "Probability Formula, PS 5.4 & Problem Set 5",
    },
    subtitle: {
      mr: "P(A)=n(A)/n(S), 0≤P(E)≤1, बागेतील तळे (Q9), Q15★–Q16★ व सर्व संकीर्ण ५",
      semi: "0 ≤ P(E) ≤ 1, PS 5.4 (Q1–Q5) & Full Problem Set 5 (Q1–Q17★)",
      en: "Fraction & Percentage P(A), PS 5.4 & Complete Problem Set 5 (Q1–Q17)",
    },
    pagesRef: "Pages 122–128 • PS 5.4 & PS 5",
    href: "/books/algebra/probability/probability-ps5/",
    isReady: true,
  },
];

export const PROB_M1_CONCEPTS: ProbConceptStep[] = [
  {
    id: "prob-m1-c1",
    linkedMode: "chit-box",
    title: {
      mr: "१. शक्यता परिचय व वर्गातील चिठ्ठ्यांचा संवाद (पान ११३)",
      semi: "1. Daily Possibility Words & Classroom Chits Story (p. 113)",
      en: "1. Introduction, Daily Predictions & Chits Activity (p. 113)",
    },
    formula:
      "\\begin{gathered} \\text{Words: Probable, may be,} \\\\ \\text{impossible, sure, nearly} \\\\ \\text{Aruna (1st)} = \\text{Zarina (Last)} \\\\ = \\frac{1}{N}\\; (\\text{Equal}) \\end{gathered}",
    explanation: {
      mr: "वर्गात विद्यार्थिसंख्येएवढ्या वेगवेगळ्या वनस्पतींच्या चिठ्ठ्या खोक्यात आहेत. पहिली असलेली अरुणा व शेवटची झरीना दोघींना ‘तुळस’ चिठ्ठी मिळण्याची शक्यता कमी वाटते; पण सर्व चिठ्ठ्या उघडेपर्यंत कुणाचीही समान शक्यता (1/N) असते. रोजच्या संभाषणात आपण संभवतः, बहुतेक, अशक्य, निश्चित, जवळपास, 50-50 हे शब्द वापरतो (उदा. पाऊस, महागाई, भारतीय क्रिकेट संघ, प्रथम श्रेणी, पोलिओ डोस ही भविष्यातील विधाने).",
      semi: "Every student picks 1 folded plant-name chit from the box. Neither Aruna (1st) nor Zarina (last) has a disadvantage — all positions share equal chance 1/N! Daily possibility words: Probable (संभवतः), may be (बहुतेक), impossible (अशक्य), sure (निश्चित), nearly (जवळपास), 50-50; textbook predictions: rain, inflation, Indian cricket team, first class, polio vaccine.",
      en: "Words like probable, may be, impossible, sure, nearly, and 50-50 express likelihood (rain, inflation, cricket, first class, polio vaccine). Even though Aruna stands 1st and Zarina stands last, picking blindly from sealed chits gives every position the same chance.",
    },
  },
  {
    id: "prob-m1-c2",
    linkedMode: "coin-die",
    title: {
      mr: "२. यादृच्छिक प्रयोग, कृती १–३ व निष्पत्ती (पान ११४–११५)",
      semi: "2. Random Experiment, Activities 1–3 & Outcome (pp. 114–115)",
      en: "2. Random Experiment, Activities 1–3 & Outcome (pp. 114–115)",
    },
    formula:
      "\\begin{gathered} \\text{1 Coin: } \\{H, T\\} \\; (2\\text{ outcomes}) \\\\ \\text{2 Tosses: } \\{HH, HT, TH, TT\\} \\; (4) \\\\ \\text{1 Die: } \\{1, 2, 3, 4, 5, 6\\} \\; (6) \\\\ \\text{Cards 1..50: } 50\\text{ outcomes} \\end{gathered}",
    explanation: {
      mr: "ज्या प्रयोगात सर्व संभाव्य फलिते अगोदर माहीत असतात, पण कोणत्याही फलिताबद्दल निश्चित भाकीत करता येत नाही व सर्व फलिते समान शक्यतेची असतात, त्याला ‘यादृच्छिक प्रयोग’ म्हणतात. त्याच्या प्रत्येक फलिताला ‘निष्पत्ती’ म्हणतात. कृती १–३: एक नाणे (H छाप, T काटा), दोनदा नाणे (HH, HT, TH, TT), फासा (1 ते 6 टिंबे), तसेच 1 ते 50 कार्डांमधून एक कार्ड काढणे (50 निष्पत्ती).",
      semi: "A Random Experiment has all possible results known in advance, cannot be predicted with certainty, and gives equal possibility to every outcome. Activities 1–3: Cricket coin toss (H/T), tossing twice (HH, HT, TH, TT), throwing a 6-dot die (1–6), and cards 1 to 50.",
      en: "An experiment whose possible outcomes are all known beforehand, with no outcome predictable with certainty and all equally likely, is a Random Experiment. Each result (coin H/T, die 1–6, cards 1–50) is an Outcome.",
    },
  },
  {
    id: "prob-m1-c3",
    linkedMode: "cards-52",
    title: {
      mr: "३. ५२ पत्त्यांचा कॅट व समसंभाव्य निष्पत्ती (पान ११५–११६)",
      semi: "3. 52 Playing Cards Tree & Equally Likely (Fair vs Biased)",
      en: "3. 52 Playing Cards Deck & Equally Likely Outcomes (pp. 115–116)",
    },
    formula:
      "\\begin{gathered} 52 = 26\\text{ Red} + 26\\text{ Black} \\\\ \\text{Red: } 13\\heartsuit + 13\\diamondsuit \\\\ \\text{Black: } 13\\clubsuit + 13\\spadesuit \\\\ \\text{Face (K, Q, J)} = 4+4+4 = 12 \\\\ \\text{Fair (Unbiased)} \\neq \\text{Biased} \\end{gathered}",
    explanation: {
      mr: "पत्त्यांच्या कॅटमध्ये 52 पत्ते: 26 लाल (13 बदाम ♥, 13 चौकट ♦) आणि 26 काळे (13 किलवर ♣, 13 इस्पिक ♠). प्रत्येक संचात राजा (King), राणी (Queen), गुलाम (Jack), 10..2 आणि एक्का (Ace) असे 13 पत्ते असतात. राजा, राणी, गुलाम हे 12 ‘चित्रयुक्त पत्ते’ (Face Cards) असतात (एक्का यात येत नाही!). दिलेल्या निष्पत्तींपैकी कोणतीही प्राधान्य क्रमाने नसेल तर त्या ‘समसंभाव्य’ (Equally Likely) असतात — सर्व बाबी समतोल (fair/unbiased) मानल्या जातात.",
      semi: "52 cards split into 26 Red (13 Heart/बदाम ♥ + 13 Diamond/चौकट ♦) & 26 Black (13 Club/किलवर ♣ + 13 Spade/इस्पिक ♠). Each suit has K, Q, J, 10–2, Ace. King + Queen + Jack = 12 Face Cards (चित्रयुक्त पत्ते; Ace is NOT a face card!). Fair (समतोल) outcomes have equal chance, unlike a biased (असमतोल) weighted die.",
      en: "A standard 52-card pack contains 4 suits of 13 cards each (Heart, Diamond are 26 red; Club, Spade are 26 black). Only King, Queen, and Jack are face cards (12 total). Unbiased experiments ensure equally likely outcomes.",
    },
  },
  {
    id: "prob-m1-c4",
    linkedMode: "ps51-compare",
    title: {
      mr: "४. ‘विचार करूया’ व अचूक मोजणी नियम (पान ११६)",
      semi: "4. Let's Think & Inclusive Counting Rule (p. 116)",
      en: "4. Let's Think Comparison & Counting Possibilities (p. 116)",
    },
    formula:
      "\\begin{gathered} \\text{Coin (H): } \\frac{1}{2} = 50\\% \\\\ \\text{Die (1): } \\frac{1}{6} \\approx 16.7\\% \\\\ \\Rightarrow \\text{Coin H} > \\text{Die 1} \\\\ \\text{10 to 20: } 20 - 10 + 1 = 11 \\end{gathered}",
    explanation: {
      mr: "फासा टाकून 1 मिळण्याची शक्यता 6 पैकी 1 (16.7%), तर नाणे फेकून छाप (H) मिळण्याची शक्यता 2 पैकी 1 (50%) आहे — म्हणून नाणेफेक प्रयोगात अपेक्षित निष्पत्तीची शक्यता जास्त आहे! तसेच 10 पासून 20 पर्यंत दोन्ही संख्या धरून मोजल्यास एकूण 20 − 10 + 1 = 11 कार्डे होतात (10 नव्हे!).",
      semi: "Let's Think (p. 116): Getting Head on a coin (1/2) beats getting 1 on a die (1/6). Caution for PS 5.1 Q1(4): Inclusive count from 10 to 20 is 20 − 10 + 1 = 11 possibilities!",
      en: "Getting Head on a coin is 1 out of 2 (50%), more likely than rolling 1 on a die (1 out of 6). When counting cards numbered from a to b inclusive, add 1: 20 − 10 + 1 = 11.",
    },
  },
];

export const PROB_M1_PROBLEMS: ProbM1Problem[] = [
  {
    id: "ps51-q1-1",
    code: "PS 5.1 Q1(1)",
    category: "set51",
    marks: 1,
    presetMode: "ps51-compare",
    prompt: {
      mr: "वनिताला महाराष्ट्रातील अजिंठा, महाबळेश्वर, लोणार सरोवर, ताडोबा अभयारण्य, आंबोली, रायगड, माथेरान, आनंदवन या ठिकाणांची माहिती आहे. मे महिन्याच्या सुट्टीत ती त्यांतील एका ठिकाणी जाणार आहे, तर किती शक्यता आहेत?",
      semi: "Vanita knows 8 sites in Maharashtra (Ajintha, Mahabaleshwar, Lonar Sarovar, Tadoba wildlife sanctuary, Amboli, Raigad, Matheran, Anandavan) and plans to visit one in her summer vacation. How many possibilities are there?",
      en: "Vanita knows Ajintha, Mahabaleshwar, Lonar Sarovar, Tadoba wildlife sanctuary, Amboli, Raigad, Matheran, Anandavan. She will visit one in summer vacation. How many possibilities?",
    },
    statementLatex:
      "\\begin{gathered} \\text{Visit 1 site out of} \\\\ \\text{8 Maharashtra places} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "दिलेल्या सर्व पर्यटन स्थळांची यादी क्रमाने मोजा.",
          semi: "Count every Maharashtra site listed in the question:",
          en: "List and count each named site:",
        },
        latex:
          "\\begin{gathered} 1.\\text{ Ajintha, } 2.\\text{ Mahabaleshwar,} \\\\ 3.\\text{ Lonar Sarovar, } 4.\\text{ Tadoba,} \\\\ 5.\\text{ Amboli, } 6.\\text{ Raigad,} \\\\ 7.\\text{ Matheran, } 8.\\text{ Anandavan} \\end{gathered}",
      },
      {
        hint: {
          mr: "ती यांतील कोणतेही एक ठिकाण निवडू शकते, म्हणून एकूण ८ शक्यता आहेत.",
          semi: "She can choose any 1 of these 8 sites:",
          en: "Total distinct sites = 8:",
        },
        latex: "\\text{Total possibilities} = 8",
      },
    ],
    answerLatex: "8\\text{ possibilities}",
  },
  {
    id: "ps51-q1-2",
    code: "PS 5.1 Q1(2)",
    category: "set51",
    marks: 1,
    presetMode: "ps51-compare",
    prompt: {
      mr: "एका आठवड्यातील वार यादृच्छिक पद्धतीने निवडायचा आहे. किती शक्यता आहेत?",
      semi: "Any day of a week is to be selected randomly. How many possibilities are there?",
      en: "Any day of a week is to be selected randomly. How many possibilities?",
    },
    statementLatex:
      "\\begin{gathered} \\text{Select 1 day from} \\\\ \\text{a week randomly} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "एका आठवड्याचे सात वार असतात: सोमवार, मंगळवार, बुधवार, गुरुवार, शुक्रवार, शनिवार, रविवार.",
          semi: "List the days in one week:",
          en: "Count all days in a week:",
        },
        latex:
          "\\begin{gathered} \\{\\text{Mon, Tue, Wed, Thu,} \\\\ \\text{Fri, Sat, Sun}\\} \\end{gathered}",
      },
      {
        hint: {
          mr: "या ७ पैकी कोणताही एक वार निवडता येतो.",
          semi: "Any 1 of these 7 days can be selected:",
          en: "Total possible days = 7:",
        },
        latex: "\\text{Total possibilities} = 7",
      },
    ],
    answerLatex: "7\\text{ possibilities}",
  },
  {
    id: "ps51-q1-3",
    code: "PS 5.1 Q1(3)",
    category: "set51",
    marks: 1,
    presetMode: "cards-52",
    prompt: {
      mr: "पत्त्यांच्या कॅटमधून एक पत्ता यादृच्छिक पद्धतीने निवडायचा आहे. किती शक्यता आहेत?",
      semi: "Select one card from the pack of 52 cards randomly. How many possibilities are there?",
      en: "Select one card from the pack of 52 cards. How many possibilities?",
    },
    statementLatex:
      "\\begin{gathered} \\text{Select 1 card from a} \\\\ \\text{pack of 52 cards} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "पत्त्यांच्या कॅटमध्ये ४ संच (बदाम, चौकट, किलवर, इस्पिक) असतात व प्रत्येकात १३ पत्ते असतात.",
          semi: "4 suits × 13 cards per suit:",
          en: "4 suits with 13 cards each:",
        },
        latex: "4 \\times 13 = 52\\text{ cards}",
      },
      {
        hint: {
          mr: "या ५२ पत्त्यांपैकी कोणताही एक पत्ता येऊ शकतो.",
          semi: "Any 1 of the 52 cards can be drawn:",
          en: "Total possible cards = 52:",
        },
        latex: "\\text{Total possibilities} = 52",
      },
    ],
    answerLatex: "52\\text{ possibilities}",
  },
  {
    id: "ps51-q1-4",
    code: "PS 5.1 Q1(4)",
    category: "set51",
    marks: 2,
    presetMode: "ps51-compare",
    prompt: {
      mr: "प्रत्येक कार्डावर एक संख्या याप्रमाणे 10 पासून 20 पर्यंतच्या संख्या लिहिल्या आहेत. त्यांतून एक कार्ड यादृच्छिक पद्धतीने निवडायचे आहे. किती शक्यता आहेत?",
      semi: "One number from 10 to 20 is written on each card. Select one card randomly. How many possibilities are there?",
      en: "One number from 10 to 20 is written on each card. Select one card randomly. How many possibilities?",
    },
    statementLatex:
      "\\begin{gathered} \\text{Cards numbered } 10\\text{ to } 20 \\\\ \\text{(both inclusive)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "10 आणि 20 या दोन्ही टोकाच्या संख्यांसह सर्व कार्डे लिहा.",
          semi: "Write all numbers from 10 through 20 (both inclusive):",
          en: "List every card number including 10 and 20:",
        },
        latex:
          "\\begin{gathered} \\{10, 11, 12, 13, 14, 15, \\\\ 16, 17, 18, 19, 20\\} \\end{gathered}",
      },
      {
        hint: {
          mr: "सावधान: 20 − 10 = 10 नव्हे! दोन्ही संख्या समाविष्ट असल्याने (20 − 10) + 1 = 11 शक्यता आहेत.",
          semi: "Beware common mistake (20 − 10 = 10): inclusive count = 20 − 10 + 1:",
          en: "Include both endpoints: (20 − 10) + 1:",
        },
        latex: "20 - 10 + 1 = 11",
      },
    ],
    answerLatex: "11\\text{ possibilities}",
  },
  {
    id: "ex51-act1-2",
    code: "Activities 1–3 (p.114)",
    category: "examples",
    marks: 2,
    presetMode: "coin-die",
    prompt: {
      mr: "पान ११४ कृती १–३: (अ) एक नाणे फेकल्यास किती शक्यता? (ब) तेच नाणे दोनदा फेकल्यास कोणत्या शक्यता? (क) फासा एकदा टाकल्यास वरच्या पृष्ठभागावरील टिंबांच्या किती शक्यता?",
      semi: "Textbook p. 114 Activities 1–3: Possibilities for (a) 1 coin once, (b) 1 coin twice, (c) throwing a die once.",
      en: "Page 114 Activities 1–3: Possible results for 1 coin, 2 tosses of a coin, and throwing a die once.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Activities 1, 2, 3} \\\\ \\text{(Coin \\& Die, p. 114)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "कृती १ (एक नाणे एकदा): छाप (H) किंवा काटा (T) अशा २ शक्यता.",
          semi: "Activity 1 (Toss a coin once): Head (H) or Tail (T):",
          en: "Activity 1 (Coin once): 2 possibilities:",
        },
        latex: "\\{H, T\\} \\Rightarrow 2\\text{ outcomes}",
      },
      {
        hint: {
          mr: "कृती २ (नाणे दोनदा फेकणे): HH, HT, TH, TT अशा ४ शक्यता.",
          semi: "Activity 2 (Toss same coin twice):",
          en: "Activity 2 (Coin twice): 4 possibilities:",
        },
        latex: "\\{HH, HT, TH, TT\\} \\Rightarrow 4",
      },
      {
        hint: {
          mr: "कृती ३ (फासा एकदा टाकणे): 1, 2, 3, 4, 5 किंवा 6 टिंबे — एकूण ६ शक्यता.",
          semi: "Activity 3 (Throw a die once — dots on upper face):",
          en: "Activity 3 (Die once): 6 possibilities:",
        },
        latex: "\\{1, 2, 3, 4, 5, 6\\} \\Rightarrow 6",
      },
    ],
    answerLatex: "2,\\; 4,\\; 6\\text{ outcomes}",
  },
  {
    id: "ex51-cards-tree",
    code: "Outcome Ex.4 (p.115)",
    category: "examples",
    marks: 3,
    presetMode: "cards-52",
    prompt: {
      mr: "पान ११५ उदाहरण (४): योग्य रीतीने पिसलेल्या ५२ पत्त्यांच्या कॅटचे वर्गीकरण सांगा (लाल, काळे, ४ संच व चित्रयुक्त पत्ते).",
      semi: "Textbook p. 115 Outcome Ex. (4): Complete breakdown of 52 well-shuffled playing cards by colour, suit, and face cards.",
      en: "Page 115 Ex. (4): Classification of a well-shuffled pack of 52 playing cards.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Pack of 52 Well-Shuffled} \\\\ \\text{Playing Cards} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "एकूण ५२ पत्ते = २६ लाल पत्ते (१३ बदाम ♥ + १३ चौकट ♦) + २६ काळे पत्ते (१३ किलवर ♣ + १३ इस्पिक ♠).",
          semi: "Split 52 cards by colour & 4 suits:",
          en: "Divide 52 cards into Red & Black suits:",
        },
        latex:
          "\\begin{gathered} 52 = 26\\text{ Red} + 26\\text{ Black} \\\\ \\text{Red} = 13\\text{ Heart} + 13\\text{ Diamond} \\\\ \\text{Black} = 13\\text{ Club} + 13\\text{ Spade} \\end{gathered}",
      },
      {
        hint: {
          mr: "प्रत्येक संचात १३ पत्ते: राजा (K), राणी (Q), गुलाम (J), 10, 9, 8, 7, 6, 5, 4, 3, 2, एक्का (A).",
          semi: "13 cards in every suit:",
          en: "13 cards per suit:",
        },
        latex:
          "\\begin{gathered} \\text{K, Q, J, 10, 9, 8, 7,} \\\\ \\text{6, 5, 4, 3, 2, Ace} \\end{gathered}",
      },
      {
        hint: {
          mr: "राजा (4) + राणी (4) + गुलाम (4) = एकूण 12 चित्रयुक्त पत्ते (Face Cards). एक्का चित्रयुक्त नाही!",
          semi: "Face Cards (चित्रयुक्त पत्ते) = King + Queen + Jack only:",
          en: "Total Face Cards = 4 Kings + 4 Queens + 4 Jacks:",
        },
        latex: "\\text{Face Cards} = 4 + 4 + 4 = 12",
      },
    ],
    answerLatex: "26\\text{ Red},\\; 26\\text{ Black},\\; 12\\text{ Face Cards}",
  },
  {
    id: "ex51-think",
    code: "Let's Think (p.116)",
    category: "examples",
    marks: 2,
    presetMode: "ps51-compare",
    prompt: {
      mr: "पान ११६ विचार करूया: खालीलपैकी कोणत्या प्रयोगात अपेक्षित निष्पत्ती मिळण्याची शक्यता जास्त आहे? (1) एक फासा टाकून 1 मिळणे. (2) एक नाणे फेकून छाप (Head) मिळणे.",
      semi: "Textbook p. 116 Let's Think: In which experiment is the possibility of expected outcome more? (1) Getting 1 when a die is thrown. (2) Getting Head by tossing a coin.",
      en: "Page 116 Let's Think: Compare the chance of (1) getting 1 on a die vs (2) getting Head on a coin.",
    },
    statementLatex:
      "\\text{Compare: } \\text{Die (1)} \\;\\text{vs}\\; \\text{Coin (Head)}",
    steps: [
      {
        hint: {
          mr: "(1) फासा टाकल्यास ६ समसंभाव्य निष्पत्ती {1, 2, 3, 4, 5, 6} पैकी फक्त 1 ही एकच अपेक्षित निष्पत्ती आहे.",
          semi: "(1) Die has 6 equally likely faces, only 1 is '1':",
          en: "(1) Out of 6 die faces, 1 face matches:",
        },
        latex: "\\text{Die getting 1: } \\frac{1}{6} \\approx 16.7\\%",
      },
      {
        hint: {
          mr: "(2) नाणे फेकल्यास २ समसंभाव्य निष्पत्ती {H, T} पैकी H (छाप) ही एक अपेक्षित निष्पत्ती आहे.",
          semi: "(2) Coin has 2 equally likely faces, 1 is Head:",
          en: "(2) Out of 2 coin sides, 1 is Head:",
        },
        latex: "\\text{Coin getting H: } \\frac{1}{2} = 50\\%",
      },
      {
        hint: {
          mr: "1/2 > 1/6 असल्यामुळे नाणे फेकून छाप मिळण्याची शक्यता जास्त आहे.",
          semi: "Compare 1/2 and 1/6:",
          en: "Compare the two fractions:",
        },
        latex:
          "\\begin{gathered} \\frac{1}{2} > \\frac{1}{6} \\\\ \\Rightarrow \\text{Coin Head more likely} \\end{gathered}",
      },
    ],
    answerLatex: "(2)\\text{ Getting Head on a coin}",
  },
];

export const PROB_M1_QUIZ: ProbQuizQuestion[] = [
  {
    id: "prob-m1-q1",
    question: {
      mr: "१० पासून २० पर्यंतच्या संख्या लिहिलेल्या कार्डांमधून एक कार्ड काढल्यास किती शक्यता आहेत? (सरावसंच 5.1)",
      semi: "PS 5.1 Q1(4): One number from 10 to 20 is written on each card. How many possibilities?",
      en: "PS 5.1 Q1(4): Cards numbered 10 to 20. Total possibilities when selecting 1 card:",
    },
    options: [
      { mr: "10 शक्यता", semi: "10", en: "10" },
      { mr: "11 शक्यता", semi: "11", en: "11" },
      { mr: "9 शक्यता", semi: "9", en: "9" },
      { mr: "20 शक्यता", semi: "20", en: "20" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 अशा एकूण (20 − 10 + 1) = 11 शक्यता आहेत!",
      semi: "Both 10 and 20 are included: 20 − 10 + 1 = 11 cards!",
      en: "Including both 10 and 20 gives 11 cards.",
    },
  },
  {
    id: "prob-m1-q2",
    question: {
      mr: "योग्य रीतीने पिसलेल्या ५२ पत्त्यांच्या कॅटमध्ये एकूण ‘चित्रयुक्त पत्ते’ (Face Cards) किती असतात?",
      semi: "How many total Face Cards (चित्रयुक्त पत्ते) exist in a standard 52-card pack?",
      en: "Total number of Face Cards in a standard 52-card deck:",
    },
    options: [
      { mr: "4 पत्ते", semi: "4 cards", en: "4 cards" },
      { mr: "12 पत्ते (राजा, राणी, गुलाम)", semi: "12 cards (King, Queen, Jack)", en: "12 cards (K, Q, J)" },
      { mr: "16 पत्ते (एक्का धरून)", semi: "16 cards (with Aces)", en: "16 cards (with Aces)" },
      { mr: "26 पत्ते", semi: "26 cards", en: "26 cards" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "राजा (4), राणी (4) आणि गुलाम (4) असे एकूण 12 चित्रयुक्त पत्ते असतात; एक्का (Ace) चित्रयुक्त मानला जात नाही.",
      semi: "4 Kings + 4 Queens + 4 Jacks = 12 Face Cards. Aces are NOT face cards.",
      en: "Only Kings, Queens, and Jacks are face cards: 4 × 3 = 12.",
    },
  },
  {
    id: "prob-m1-q3",
    question: {
      mr: "खालीलपैकी कोणत्या प्रयोगात अपेक्षित निष्पत्ती मिळण्याची शक्यता जास्त आहे? (पान ११६ विचार करूया)",
      semi: "Let's Think (p. 116): Which outcome has a higher possibility?",
      en: "Let's Think (p. 116): Which expected outcome is more likely?",
    },
    options: [
      { mr: "फासा टाकून 1 मिळणे (1/6)", semi: "Getting 1 on a die (1/6)", en: "Getting 1 on a die (1/6)" },
      { mr: "नाणे फेकून छाप (Head) मिळणे (1/2)", semi: "Getting Head on a coin (1/2)", en: "Getting Head on a coin (1/2)" },
      { mr: "दोन्ही समान आहेत", semi: "Both are equal", en: "Both equal" },
      { mr: "ठरवता येत नाही", semi: "Cannot decide", en: "Cannot be determined" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "नाणे फेकताना २ पैकी १ (50%) संधी असते, तर फासा टाकताना ६ पैकी १ (16.7%) संधी असते.",
      semi: "1/2 (50%) is greater than 1/6 (16.7%), so Coin Head is more likely.",
      en: "Coin Head (1/2) has higher possibility than Die 1 (1/6).",
    },
  },
  {
    id: "prob-m1-q4",
    question: {
      mr: "जर फाशावरील एक विशिष्ट अंक वारंवार वरच्या पृष्ठभागावर येत असेल, तर त्या फाशाला काय म्हणतात?",
      semi: "If a die is formed so that one particular face comes up most often, the die is called:",
      en: "If one number on a die appears far more often than others, the die is:",
    },
    options: [
      { mr: "समतोल (Unbiased) फासा", semi: "Fair / Unbiased die", en: "Unbiased / Fair" },
      { mr: "असमतोल (Biased) फासा", semi: "Biased die (असमतोल)", en: "Biased" },
      { mr: "सांत नमुना फासा", semi: "Finite sample die", en: "Finite die" },
      { mr: "निश्चित घटना", semi: "Certain event", en: "Certain event" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "विशिष्ट अंक वारंवार येत असल्यास निष्पत्ती समसंभाव्य नसतात व तो फासा ‘असमतोल’ (Biased) असतो.",
      semi: "A weighted die favouring one face is Biased (असमतोल) — its outcomes are NOT equally likely.",
      en: "Such a die is biased, so outcomes are not equally likely.",
    },
  },
  {
    id: "prob-m1-q5",
    question: {
      mr: "वनिताला मे महिन्याच्या सुट्टीत महाराष्ट्रातील अजिंठा, महाबळेश्वर, लोणार सरोवर, ताडोबा, आंबोली, रायगड, माथेरान, आनंदवन यांपैकी एका ठिकाणी जायचे आहे. किती शक्यता आहेत?",
      semi: "PS 5.1 Q1(1): How many summer vacation destinations does Vanita have to choose from?",
      en: "PS 5.1 Q1(1): Number of possibilities for Vanita's Maharashtra visit:",
    },
    options: [
      { mr: "6 शक्यता", semi: "6", en: "6" },
      { mr: "7 शक्यता", semi: "7", en: "7" },
      { mr: "8 शक्यता", semi: "8", en: "8" },
      { mr: "9 शक्यता", semi: "9", en: "9" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "यादीत अजिंठा ते आनंदवन अशी एकूण ८ प्रेक्षणीय ठिकाणे आहेत.",
      semi: "Counting Ajintha through Anandavan gives 8 Maharashtra sites.",
      en: "There are 8 listed tourist sites in Maharashtra.",
    },
  },
];
