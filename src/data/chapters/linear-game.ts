import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const ALG_CH1_GAME_DECK: ChapterGameDeck = {
  chapterId: "linear-equations",
  chapterTitle: {
    mr: "बीजगणित प्रकरण १: रेषीय समीकरणे",
    semi: "Algebra Ch. 1: Linear Equations",
    en: "Algebra Ch. 1: Linear Equations",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत निश्चयक, सामान्यरूप व वेगवान उकल सोडवा!",
    semi: "Solve Determinants, Swapped Pairs & Cramer Values in 60s!",
    en: "Beat the 60s Clock on Equations, Graphs & Determinants!",
  },
  matchSubtitle: {
    mr: "समीकरणे, अटी व निश्चयक किंमती यांच्या अचूक जोड्या जुळवा.",
    semi: "Match Equations, Cramer Determinants & Graph Rules.",
    en: "Pair Linear Equations with Exact Values & Graph Properties.",
  },
  sprintCards: [
    {
      id: "alg1-sp-1",
      prompt: {
        mr: "4x + 5y = 19 साठी x = 1 असल्यास y = ?",
        semi: "If 4x + 5y = 19 and x = 1, find y:",
        en: "To plot 4x + 5y = 19, if x = 1 then y = ?",
      },
      options: [
        { label: "3", correct: true },
        { label: "4", correct: false },
        { label: "2", correct: false },
        { label: "-3", correct: false },
      ],
      hint: {
        mr: "4(1) + 5y = 19 ⇒ 5y = 15 ⇒ y = 3!",
        semi: "4 + 5y = 19 ⇒ 5y = 15 ⇒ y = 3!",
        en: "4 + 5y = 19 ⇒ y = 15/5 = 3.",
      },
    },
    {
      id: "alg1-sp-2",
      prompt: {
        mr: "Dx = 49, Dy = -63 आणि D = 7 असल्यास x = ?",
        semi: "If Dx = 49, Dy = -63, D = 7 then x = ?",
        en: "Given Dx = 49, Dy = -63, D = 7 ⇒ Find x:",
      },
      options: [
        { label: "-7", correct: false },
        { label: "7", correct: true },
        { label: "1/7", correct: false },
        { label: "-9", correct: false },
      ],
      hint: {
        mr: "क्रेमर सूत्र: x = Dx / D = 49 / 7 = 7!",
        semi: "Cramer's Rule: x = Dx / D = 49 / 7 = 7!",
        en: "x = Dx / D = 49 / 7 = 7.",
      },
    },
    {
      id: "alg1-sp-3",
      prompt: {
        mr: "निश्चयकाची किंमत काढा:",
        semi: "Evaluate 2×2 Determinant:",
        en: "Find determinant value:",
      },
      promptLatex: "\\begin{vmatrix} 5 & 3 \\\\ -7 & -4 \\end{vmatrix}",
      options: [
        { label: "-1", correct: false },
        { label: "-41", correct: false },
        { label: "41", correct: false },
        { label: "1", correct: true },
      ],
      hint: {
        mr: "ad − bc = 5(-4) − 3(-7) = -20 + 21 = 1!",
        semi: "5×(-4) − 3×(-7) = -20 + 21 = 1!",
        en: "-20 − (-21) = 1.",
      },
    },
    {
      id: "alg1-sp-4",
      prompt: {
        mr: "x + y = 3 ; 3x − 2y − 4 = 0 साठी D किती?",
        semi: "For x + y = 3 & 3x − 2y = 4, find Cramer's D:",
        en: "Determinant D for x + y = 3 ; 3x − 2y − 4 = 0 is:",
      },
      options: [
        { label: "5", correct: false },
        { label: "1", correct: false },
        { label: "-5", correct: true },
        { label: "-1", correct: false },
      ],
      hint: {
        mr: "D = (1)(-2) − (1)(3) = -2 − 3 = -5!",
        semi: "D = |1 1 / 3 -2| = -2 − 3 = -5!",
        en: "(1)(-2) − (1)(3) = -5.",
      },
    },
    {
      id: "alg1-sp-5",
      prompt: {
        mr: "ax+by=c व mx+ny=d मध्ये an ≠ bm असल्यास किती उकली?",
        semi: "If an ≠ bm in ax+by=c & mx+ny=d, how many solutions?",
        en: "If an ≠ bm, the two simultaneous equations have:",
      },
      options: [
        { label: "एकच उकल (Unique)", correct: true },
        { label: "उकल नाही (Parallel)", correct: false },
        { label: "असंख्य उकली", correct: false },
        { label: "दोन उकली", correct: false },
      ],
      hint: {
        mr: "an − bm = D ≠ 0 ⇒ छेदणाऱ्या रेषा ⇒ एकच उकल!",
        semi: "Determinant D = an − bm ≠ 0 ⇒ Only one unique solution!",
        en: "an ≠ bm implies D ≠ 0, giving a unique intersecting solution.",
      },
    },
    {
      id: "alg1-sp-6",
      prompt: {
        mr: "3x = 4y − 12 चे सामान्यरूप ax + by + c = 0 कोणते?",
        semi: "General form of 3x = 4y − 12:",
        en: "General form ax + by + c = 0 of 3x = 4y − 12:",
      },
      options: [
        { label: "3x - 4y + 12 = 0", correct: true },
        { label: "3x + 4y - 12 = 0", correct: false },
        { label: "3x - 4y - 12 = 0", correct: false },
        { label: "4x - 3y + 12 = 0", correct: false },
      ],
      hint: {
        mr: "3x − 4y + 12 = 0!",
        semi: "Transpose 4y − 12 to LHS: 3x − 4y + 12 = 0!",
        en: "3x − 4y + 12 = 0.",
      },
    },
    {
      id: "alg1-sp-7",
      prompt: {
        mr: "खालीलपैकी रेषीय नसलेले समीकरण कोणते?",
        semi: "Which of these is NOT linear in 2 variables?",
        en: "Spot the NON-linear equation:",
      },
      options: [
        { label: "4m + 3n = 12", correct: false },
        { label: "√2x - √5y = 16", correct: false },
        { label: "4xy - 5y - 8 = 0", correct: true },
        { label: "2x + y = 8", correct: false },
      ],
      hint: {
        mr: "4xy या पदाची कोटी 1 + 1 = 2 असल्यामुळे ते रेषीय नाही!",
        semi: "Term 4xy has degree 1 + 1 = 2 ⇒ NOT linear!",
        en: "4xy has degree 2, so it is not linear.",
      },
    },
    {
      id: "alg1-sp-8",
      prompt: {
        mr: "y = 2 या समीकरणाचा आलेख कसा असतो?",
        semi: "The graph of linear equation y = 2 is:",
        en: "Graph of y = 2 (0x + y = 2) is:",
      },
      options: [
        { label: "X-अक्षाला समांतर", correct: true },
        { label: "Y-अक्षाला समांतर", correct: false },
        { label: "आरंभबिंदूतून जाणारा", correct: false },
        { label: "x = 2 ला समांतर", correct: false },
      ],
      hint: {
        mr: "y नेहमी 2 स्थिर असल्याने रेषा X-अक्षाला समांतर असते!",
        semi: "y stays constant at 2 for all x ⇒ Parallel to X-axis!",
        en: "Parallel to X-axis.",
      },
    },
    {
      id: "alg1-sp-9",
      prompt: {
        mr: "99x + 101y = 499 आणि 101x + 99y = 501 ⇒ x + y = ?",
        semi: "Add 99x+101y=499 & 101x+99y=501 ⇒ (x + y) = ?",
        en: "Find (x + y) from 99x + 101y = 499 ; 101x + 99y = 501:",
      },
      options: [
        { label: "5", correct: true },
        { label: "1", correct: false },
        { label: "10", correct: false },
        { label: "200", correct: false },
      ],
      hint: {
        mr: "200(x + y) = 1000 ⇒ x + y = 5!",
        semi: "200x + 200y = 1000 ⇒ x + y = 5!",
        en: "200(x+y) = 1000 ⇒ x + y = 5.",
      },
    },
    {
      id: "alg1-sp-10",
      prompt: {
        mr: "5x + 3y = 9 व 2x − 3y = 12 ⇒ x = ?",
        semi: "Solve for x: 5x + 3y = 9 ; 2x − 3y = 12:",
        en: "In 5x + 3y = 9 and 2x − 3y = 12, x = ?",
      },
      options: [
        { label: "3", correct: true },
        { label: "-2", correct: false },
        { label: "7", correct: false },
        { label: "1", correct: false },
      ],
      hint: {
        mr: "बेरीज: 7x = 21 ⇒ x = 3!",
        semi: "Add both equations: 7x = 21 ⇒ x = 3!",
        en: "Adding gives 7x = 21 ⇒ x = 3.",
      },
    },
    {
      id: "alg1-sp-11",
      prompt: {
        mr: "x + y = 4 व 2x − y = 2 या रेषांचा छेदनबिंदू कोणता?",
        semi: "Intersection point of x + y = 4 and 2x − y = 2:",
        en: "Where do graphs of x + y = 4 and 2x − y = 2 intersect?",
      },
      options: [
        { label: "(2, 2)", correct: true },
        { label: "(3, 1)", correct: false },
        { label: "(1, 3)", correct: false },
        { label: "(4, 0)", correct: false },
      ],
      hint: {
        mr: "3x = 6 ⇒ x = 2; y = 4 − 2 = 2 ⇒ (2, 2)!",
        semi: "3x = 6 ⇒ x = 2, y = 2 ⇒ (2, 2)!",
        en: "Both lines pass through (2, 2).",
      },
    },
    {
      id: "alg1-sp-12",
      prompt: {
        mr: "प्रवाहाच्या विरुद्ध दिशेने वेग = ?",
        semi: "Upstream speed of boat (boat x, water y) is:",
        en: "Speed of boat upstream (still water x, stream y):",
      },
      options: [
        { label: "x + y", correct: false },
        { label: "x - y", correct: true },
        { label: "y - x", correct: false },
        { label: "x / y", correct: false },
      ],
      hint: {
        mr: "विरुद्ध दिशेने प्रवाहाचा वेग वजा होतो: (x − y) किमी/तास!",
        semi: "Stream opposes upstream motion ⇒ (x − y) km/hr!",
        en: "Upstream speed = (x − y) km/hr.",
      },
    },
  ],
  matchRounds: [
    {
      id: "alg1-mr1",
      title: {
        mr: "राउंड १: निश्चयक व क्रेमरची सूत्रे",
        semi: "Round 1: Determinants & Cramer Ratios",
        en: "Round 1: 2×2 Determinants & Cramer's Rule",
      },
      pairs: [
        {
          id: "alg1-mp-1",
          left: "Cramer Formula for x",
          rightLatex: "x = \\frac{D_x}{D}",
        },
        {
          id: "alg1-mp-2",
          left: "2×2 Determinant",
          rightLatex: "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc",
        },
        {
          id: "alg1-mp-4",
          left: "Unique Solution (an ≠ bm)",
          rightLatex: "D = a_1 b_2 - a_2 b_1 \\neq 0",
        },
        {
          id: "alg1-mp-11",
          left: "Cramer Formula for y",
          rightLatex: "y = \\frac{D_y}{D}",
        },
      ],
    },
    {
      id: "alg1-mr2",
      title: {
        mr: "राउंड २: आलेख रेषा व सहगुणक अटी",
        semi: "Round 2: Graph Lines & Coefficient Ratios",
        en: "Round 2: Graphing Axes & Line Ratios",
      },
      pairs: [
        {
          id: "alg1-mp-3",
          left: "Graph Parallel to X-axis",
          rightLatex: "y = b\\;(0x + y = b)",
        },
        {
          id: "alg1-mp-10",
          left: "Graph Parallel to Y-axis",
          rightLatex: "x = a\\;(x + 0y = a)",
        },
        {
          id: "alg1-mp-8",
          left: "Coincident Lines (Infinite)",
          rightLatex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}",
        },
        {
          id: "alg1-mp-12",
          left: "Parallel Lines (No Solution)",
          rightLatex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}",
        },
      ],
    },
    {
      id: "alg1-mr3",
      title: {
        mr: "राउंड ३: अदलाबदल, रूपांतरण व शाब्दिक सूत्रे",
        semi: "Round 3: Swapped Pairs, 1/x & Speed Models",
        en: "Round 3: Swapped Trick, Substitution & Word Models",
      },
      pairs: [
        {
          id: "alg1-mp-5",
          left: "Swapped Sum Step",
          rightLatex: "x + y = \\frac{p + q}{a + b}",
        },
        {
          id: "alg1-mp-6",
          left: "1/x Substitution",
          rightLatex: "m = \\frac{1}{x},\\; n = \\frac{1}{y}",
        },
        {
          id: "alg1-mp-7",
          left: "Downstream Boat Speed",
          rightLatex: "x + y\\text{ km/hr}",
        },
        {
          id: "alg1-mp-9",
          left: "2-Digit Number (Tens y, Units x)",
          rightLatex: "10y + x",
        },
      ],
    },
  ],
};
