import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const ALG_CH5_GAME_DECK: ChapterGameDeck = {
  chapterId: "probability",
  chapterTitle: {
    mr: "बीजगणित प्रकरण ५: संभाव्यता",
    semi: "Algebra Ch. 5: Probability",
    en: "Algebra Ch. 5: Probability",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत पत्ते, नमुना अवकाश, नाणी-फासे व P(A) वेगाने सोडवा!",
    semi: "Sprint Through Cards, Sample Spaces, Dice & P(A) in 60s!",
    en: "Beat the 60s Clock on Random Experiments, Events & Probability!",
  },
  matchSubtitle: {
    mr: "संभाव्यता सूत्रे, 52 पत्ते नियम व मानक नमुना अवकाश जुळवा.",
    semi: "Match Probability Rules, Suit Counts & Standard n(S) Values.",
    en: "Pair Probability Concepts with Exact Textbook Numbers.",
  },
  sprintCards: [
    {
      id: "alg5-sp-1",
      prompt: {
        mr: "खालील पर्यायांपैकी कोणती संख्या संभाव्यता असू शकणार नाही? (संकीर्ण ५)",
        semi: "PS 5 Q1(1): Which number CANNOT represent a probability?",
        en: "PS 5 MCQ (1): Which number cannot represent a probability?",
      },
      options: [
        { label: "2/3", correct: false },
        { label: "1.5", correct: true },
        { label: "15%", correct: false },
        { label: "0.7", correct: false },
      ],
      hint: {
        mr: "संभाव्यता नेहमी 0 ते 1 (0% ते 100%) दरम्यान असते — 1.5 > 1 शक्य नाही!",
        semi: "0 ≤ P(E) ≤ 1 always, so 1.5 (> 1) cannot be a probability!",
        en: "Probability never exceeds 1 (or 100%).",
      },
    },
    {
      id: "alg5-sp-2",
      prompt: {
        mr: "52 पत्त्यांच्या कॅटमध्ये एकूण किती ‘चित्रयुक्त पत्ते’ (Face Cards) असतात?",
        semi: "How many Face Cards (चित्रयुक्त पत्ते) are in a 52-card pack?",
        en: "Total Face Cards in a standard 52-card pack:",
      },
      options: [
        { label: "4", correct: false },
        { label: "12", correct: true },
        { label: "13", correct: false },
        { label: "16", correct: false },
      ],
      hint: {
        mr: "प्रत्येक संचात राजा, राणी, गुलाम असे ३ × ४ = १२ चित्रयुक्त पत्ते असतात (एक्का नाही!).",
        semi: "4 Kings + 4 Queens + 4 Jacks = 12 Face Cards!",
        en: "King, Queen, Jack across 4 suits = 12.",
      },
    },
    {
      id: "alg5-sp-3",
      prompt: {
        mr: "10 पासून 20 पर्यंत संख्या लिहिलेल्या कार्डांमधून 1 कार्ड निवडल्यास किती शक्यता? (5.1)",
        semi: "PS 5.1 Q1(4): One card from cards numbered 10 to 20 — possibilities?",
        en: "PS 5.1 Q1(4): Cards numbered 10 to 20 have how many outcomes?",
      },
      options: [
        { label: "10", correct: false },
        { label: "11", correct: true },
        { label: "9", correct: false },
        { label: "12", correct: false },
      ],
      hint: {
        mr: "10 आणि 20 दोन्ही धरून मोजा: 20 − 10 + 1 = 11!",
        semi: "Inclusive count: 20 − 10 + 1 = 11 cards!",
        en: "Include both 10 and 20 ⇒ 11.",
      },
    },
    {
      id: "alg5-sp-4",
      prompt: {
        mr: "एक फासा व एक नाणे एकाच वेळी फेकल्यास नमुना अवकाशात किती घटक n(S)? (5.2)",
        semi: "PS 5.2 Q1(1): One coin and one die thrown together ⇒ n(S) = ?",
        en: "PS 5.2 Q1(1): 1 coin and 1 die simultaneously ⇒ n(S):",
      },
      options: [
        { label: "8", correct: false },
        { label: "12", correct: true },
        { label: "18", correct: false },
        { label: "36", correct: false },
      ],
      hint: {
        mr: "{H1..H6, T1..T6} ⇒ 2 × 6 = 12 घटक!",
        semi: "2 coin sides × 6 die faces = 12 sample points!",
        en: "2 × 6 = 12.",
      },
    },
    {
      id: "alg5-sp-5",
      prompt: {
        mr: "एक फासा फेकला असता वरच्या पृष्ठभागावर 3 पेक्षा कमी संख्या येण्याची संभाव्यता? (PS 5)",
        semi: "PS 5 Q1(2): Probability of getting a number < 3 when a die is rolled:",
        en: "PS 5 MCQ (2): Die rolled ⇒ P(number less than 3):",
      },
      options: [
        { label: "1/6", correct: false },
        { label: "1/3", correct: true },
        { label: "1/2", correct: false },
        { label: "0", correct: false },
      ],
      hint: {
        mr: "3 पेक्षा लहान फक्त {1, 2} ⇒ 2/6 = 1/3!",
        semi: "Outcomes < 3 are {1, 2} ⇒ 2/6 = 1/3!",
        en: "{1, 2} out of 6 ⇒ 2/6 = 1/3.",
      },
    },
    {
      id: "alg5-sp-6",
      prompt: {
        mr: "1 ते 100 मधून निवडलेली संख्या मूळ संख्या (Prime) असण्याची संभाव्यता किती? (PS 5)",
        semi: "PS 5 Q1(3): P(number from 1 to 100 is a prime number) =",
        en: "PS 5 MCQ (3): Probability a number from 1 to 100 is prime:",
      },
      options: [
        { label: "1/5", correct: false },
        { label: "6/25", correct: false },
        { label: "1/4", correct: true },
        { label: "13/50", correct: false },
      ],
      hint: {
        mr: "1 ते 100 मध्ये एकूण 25 मूळ संख्या असतात ⇒ 25/100 = 1/4!",
        semi: "There are exactly 25 primes from 1 to 100 ⇒ 25/100 = 1/4!",
        en: "25 primes out of 100 = 1/4.",
      },
    },
    {
      id: "alg5-sp-7",
      prompt: {
        mr: "जर n(A) = 2 आणि P(A) = 1/5, तर नमुना घटकांची संख्या n(S) = ? (PS 5)",
        semi: "PS 5 Q1(5): If n(A) = 2 and P(A) = 1/5, then n(S) = ?",
        en: "PS 5 MCQ (5): n(A) = 2, P(A) = 1/5 ⇒ n(S) =",
      },
      options: [
        { label: "10", correct: true },
        { label: "5/2", correct: false },
        { label: "2/5", correct: false },
        { label: "1/3", correct: false },
      ],
      hint: {
        mr: "1/5 = 2/n(S) ⇒ n(S) = 2 × 5 = 10!",
        semi: "P(A) = n(A)/n(S) ⇒ 1/5 = 2/n(S) ⇒ n(S) = 10!",
        en: "n(S) = 2 ÷ (1/5) = 10.",
      },
    },
    {
      id: "alg5-sp-8",
      prompt: {
        mr: "वर्गात 40 विद्यार्थी व 1 ‘तुळस’ चिठ्ठी — शेवटच्या विद्यार्थिनीला ती चिठ्ठी मिळण्याची संभाव्यता? (प. १२५)",
        semi: "40 students pick 1 chit each (1 Basil chit). Chance for the LAST student?",
        en: "Chit story (p. 125): Chance that the LAST student picks 'Basil' out of 40:",
      },
      options: [
        { label: "1/40", correct: true },
        { label: "1/20", correct: false },
        { label: "39/40", correct: false },
        { label: "0", correct: false },
      ],
      hint: {
        mr: "पहिले, मधले किंवा शेवटचे — प्रत्येक विद्यार्थ्यास समान संभाव्यता 1/40 असते!",
        semi: "First, middle, or last — every student has exact probability 1/40!",
        en: "Every position shares equal 1/40 probability.",
      },
    },
    {
      id: "alg5-sp-9",
      prompt: {
        mr: "तीन नाणी एकाच वेळी फेकली असता नमुना अवकाशात एकूण किती घटक असतात?",
        semi: "Three coins tossed simultaneously: what is n(S)?",
        en: "Total sample points n(S) when tossing 3 coins simultaneously:",
      },
      options: [
        { label: "4", correct: false },
        { label: "6", correct: false },
        { label: "8", correct: true },
        { label: "12", correct: false },
      ],
      hint: {
        mr: "2 × 2 × 2 = 8 घटक: {HHH, HHT, HTH, THH, HTT, THT, TTH, TTT}.",
        semi: "2³ = 8 outcomes!",
        en: "2³ = 8 outcomes.",
      },
    },
    {
      id: "alg5-sp-10",
      prompt: {
        mr: "बास्केटबॉलमध्ये जॉन (4/5), वसीम (0.83) व आकाश (58%) यांपैकी सर्वाधिक संभाव्यता कोणाची? (PS 5 Q2)",
        semi: "PS 5 Q2: Success chances John (4/5), Vasim (0.83), Akash (58%). Greatest?",
        en: "PS 5 Q2: Greatest probability among 4/5 (John), 0.83 (Vasim), 58% (Akash):",
      },
      options: [
        { label: "John (4/5)", correct: false },
        { label: "Vasim (0.83)", correct: true },
        { label: "Akash (58%)", correct: false },
        { label: "All equal", correct: false },
      ],
      hint: {
        mr: "जॉन 4/5 = 0.80 (80%), वसीम 0.83 (83%), आकाश 0.58 (58%) ⇒ वसीम सर्वाधिक!",
        semi: "John = 0.80, Vasim = 0.83, Akash = 0.58 ⇒ Vasim!",
        en: "0.83 > 0.80 > 0.58 ⇒ Vasim.",
      },
    },
    {
      id: "alg5-sp-11",
      prompt: {
        mr: "1 ते 40 संख्या लिहिलेल्या कार्डांमधून एक कार्ड काढल्यास ते 5 च्या पटीतील असण्याची संभाव्यता? (PS 5 Q1(4))",
        semi: "PS 5 Q1(4): Cards numbered 1 to 40. P(multiple of 5) = ?",
        en: "PS 5 MCQ (4): Cards 1 to 40 ⇒ Probability of a multiple of 5:",
      },
      options: [
        { label: "1/5", correct: true },
        { label: "3/5", correct: false },
        { label: "4/5", correct: false },
        { label: "1/3", correct: false },
      ],
      hint: {
        mr: "1 ते 40 मध्ये 5 च्या पटीतील 8 संख्या (5,10..40) ⇒ 8/40 = 1/5!",
        semi: "8 multiples of 5 out of 40 ⇒ 8/40 = 1/5!",
        en: "8/40 = 1/5.",
      },
    },
    {
      id: "alg5-sp-12",
      prompt: {
        mr: "77 मी × 50 मी बागेत 14 मी व्यासाचे तळे आहे; टॉवेल तळ्यात पडण्याची संभाव्यता? (PS 5 Q9)",
        semi: "PS 5 Q9: 77m × 50m garden with 14m diameter circular lake. P(towel in lake) =",
        en: "PS 5 Q9: 77m × 50m garden, 14m-diameter lake ⇒ P(towel in lake):",
      },
      options: [
        { label: "1/25", correct: true },
        { label: "1/50", correct: false },
        { label: "2/25", correct: false },
        { label: "1/14", correct: false },
      ],
      hint: {
        mr: "तळे 154 m² / बाग 3850 m² = 1/25 (4%)!",
        semi: "Area(Lake) 154 / Area(Garden) 3850 = 1/25!",
        en: "154 / 3850 = 1/25.",
      },
    },
  ],
  matchRounds: [
    {
      id: "alg5-mr-1",
      title: {
        mr: "राउंड १: पत्ते व मूलभूत संभाव्यता",
        semi: "Round 1: 52 Playing Cards & Basic Outcomes",
        en: "Round 1: Playing Cards & Core Terms",
      },
      pairs: [
        { id: "p5-m1-a", left: "\\text{Total Red Cards}", leftIsLatex: true, rightLatex: "26\\text{ (Heart+Diamond)}" },
        { id: "p5-m1-b", left: "\\text{Face Cards}", leftIsLatex: true, rightLatex: "12\\text{ (K, Q, J)}" },
        { id: "p5-m1-c", left: "\\text{Cards per Suit}", leftIsLatex: true, rightLatex: "13" },
        { id: "p5-m1-d", left: "\\text{Total Aces}", leftIsLatex: true, rightLatex: "4" },
      ],
    },
    {
      id: "alg5-mr-2",
      title: {
        mr: "राउंड २: मानक नमुना अवकाश n(S)",
        semi: "Round 2: Standard Sample Space Counts n(S)",
        en: "Round 2: Standard Sample Space Sizes",
      },
      pairs: [
        { id: "p5-m2-a", left: "\\text{2 Coins}", leftIsLatex: true, rightLatex: "n(S) = 4" },
        { id: "p5-m2-b", left: "\\text{3 Coins}", leftIsLatex: true, rightLatex: "n(S) = 8" },
        { id: "p5-m2-c", left: "\\text{1 Coin + 1 Die}", leftIsLatex: true, rightLatex: "n(S) = 12" },
        { id: "p5-m2-d", left: "\\text{2 Dice}", leftIsLatex: true, rightLatex: "n(S) = 36" },
      ],
    },
    {
      id: "alg5-mr-3",
      title: {
        mr: "राउंड ३: सूत्र व संभाव्यतेची मर्यादा",
        semi: "Round 3: Probability Formula & Bounds",
        en: "Round 3: Formula, Impossible & Certain Events",
      },
      pairs: [
        { id: "p5-m3-a", left: "P(A)", leftIsLatex: true, rightLatex: "\\frac{n(A)}{n(S)}" },
        { id: "p5-m3-b", left: "\\text{Bounds of } P(E)", leftIsLatex: true, rightLatex: "0 \\le P(E) \\le 1" },
        { id: "p5-m3-c", left: "\\text{Impossible Event}", leftIsLatex: true, rightLatex: "P(\\emptyset) = 0" },
        { id: "p5-m3-d", left: "\\text{Sure Event}", leftIsLatex: true, rightLatex: "P(S) = 1" },
      ],
    },
  ],
};
