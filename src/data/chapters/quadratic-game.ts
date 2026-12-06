import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const ALG_CH2_GAME_DECK: ChapterGameDeck = {
  chapterId: "quadratic-equations",
  chapterTitle: {
    mr: "बीजगणित प्रकरण २: वर्गसमीकरणे",
    semi: "Algebra Ch. 2: Quadratic Equations",
    en: "Algebra Ch. 2: Quadratic Equations",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत सामान्यरूप, विवेचक Δ व मुळे-सहगुणक वेगवान सोडवा!",
    semi: "Sprint Through Standard Form, Roots, Δ & Vieta Relations in 60s!",
    en: "Beat the 60s Clock on Quadratics, Roots & Discriminant!",
  },
  matchSubtitle: {
    mr: "वर्गसमीकरणे, विवेचक Δ, मुळांची बेरीज व गुणाकार जुळवा.",
    semi: "Match Quadratic Equations, Discriminant Δ & (α+β, αβ).",
    en: "Pair Quadratic Rules with Exact Discriminants & Formulae.",
  },
  sprintCards: [
    {
      id: "alg2-sp-1",
      prompt: {
        mr: "x² + mx − 5 = 0 चे एक मूळ 2 असल्यास m = ?",
        semi: "If x = 2 is a root of x² + mx − 5 = 0, find m:",
        en: "One root of x² + mx − 5 = 0 is 2 ⇒ m = ?",
      },
      options: [
        { label: "1/2", correct: true },
        { label: "-1/2", correct: false },
        { label: "2", correct: false },
        { label: "-2", correct: false },
      ],
      hint: {
        mr: "4 + 2m − 5 = 0 ⇒ 2m = 1 ⇒ m = 1/2!",
        semi: "2² + 2m − 5 = 0 ⇒ 2m = 1 ⇒ m = 1/2!",
        en: "4 + 2m − 5 = 0 gives m = 1/2.",
      },
    },
    {
      id: "alg2-sp-2",
      prompt: {
        mr: "खालीलपैकी कोणते वर्गसमीकरण नाही?",
        semi: "Which of these is NOT quadratic?",
        en: "Spot the non-quadratic equation:",
      },
      options: [
        { label: "x² = 4x", correct: false },
        { label: "x² + 4x = 11 + x²", correct: true },
        { label: "x(x + 5) = 2", correct: false },
        { label: "5x² = 90", correct: false },
      ],
      hint: {
        mr: "दोन्ही बाजूंचे x² रद्द झाल्याने फक्त 4x − 11 = 0 उरते!",
        semi: "x² cancels out leaving linear 4x − 11 = 0!",
        en: "x² cancels leaving degree 1.",
      },
    },
    {
      id: "alg2-sp-3",
      prompt: {
        mr: "√2 x² − 5x + √2 = 0 साठी विवेचक (b² − 4ac) = ?",
        semi: "Find discriminant Δ for √2 x² − 5x + √2 = 0:",
        en: "Discriminant b² − 4ac of √2 x² − 5x + √2 = 0:",
      },
      options: [
        { label: "-5", correct: false },
        { label: "17", correct: true },
        { label: "√2", correct: false },
        { label: "25", correct: false },
      ],
      hint: {
        mr: "(-5)² − 4(√2)(√2) = 25 − 8 = 17!",
        semi: "25 − 4×2 = 25 − 8 = 17!",
        en: "(-5)² − 4(2) = 17.",
      },
    },
    {
      id: "alg2-sp-4",
      prompt: {
        mr: "मुळे 3 व 5 असणारे वर्गसमीकरण कोणते?",
        semi: "Quadratic equation with roots 3 and 5 is:",
        en: "Equation whose roots are 3 and 5:",
      },
      options: [
        { label: "x² − 15x + 8 = 0", correct: false },
        { label: "x² − 8x + 15 = 0", correct: true },
        { label: "x² + 8x − 15 = 0", correct: false },
        { label: "x² + 3x + 5 = 0", correct: false },
      ],
      hint: {
        mr: "x² − (3+5)x + (3×5) = 0 ⇒ x² − 8x + 15 = 0!",
        semi: "x² − (sum)x + product = x² − 8x + 15 = 0!",
        en: "Sum = 8, Product = 15 ⇒ x² − 8x + 15 = 0.",
      },
    },
    {
      id: "alg2-sp-5",
      prompt: {
        mr: "कोणत्या समीकरणाच्या मुळांची बेरीज -5 आहे?",
        semi: "Which equation has sum of roots α + β = -5?",
        en: "Find the equation with sum of roots = -5:",
      },
      options: [
        { label: "3x² − 15x + 3 = 0", correct: false },
        { label: "x² − 5x + 3 = 0", correct: false },
        { label: "x² + 3x − 5 = 0", correct: false },
        { label: "3x² + 15x + 3 = 0", correct: true },
      ],
      hint: {
        mr: "α + β = -b/a = -15 / 3 = -5!",
        semi: "-b/a = -15/3 = -5 for 3x² + 15x + 3 = 0!",
        en: "α + β = -15/3 = -5.",
      },
    },
    {
      id: "alg2-sp-6",
      prompt: {
        mr: "x² + kx + k = 0 ची मुळे वास्तव व समान असल्यास k = ?",
        semi: "If roots of x² + kx + k = 0 are real and equal, k =",
        en: "Real and equal roots for x² + kx + k = 0 give:",
      },
      options: [
        { label: "0 only", correct: false },
        { label: "4 only", correct: false },
        { label: "0 or 4", correct: true },
        { label: "2", correct: false },
      ],
      hint: {
        mr: "Δ = k² − 4k = 0 ⇒ k(k − 4) = 0 ⇒ k = 0 किंवा 4!",
        semi: "k² − 4k = 0 ⇒ k(k − 4) = 0 ⇒ k = 0 or 4!",
        en: "k(k − 4) = 0 gives k = 0 or 4.",
      },
    },
    {
      id: "alg2-sp-7",
      prompt: {
        mr: "√5 m² − √5 m + √5 = 0 च्या मुळांचे स्वरूप कोणते?",
        semi: "Nature of roots for √5 m² − √5 m + √5 = 0:",
        en: "Roots of √5 m² − √5 m + √5 = 0 are:",
      },
      options: [
        { label: "Real and unequal", correct: false },
        { label: "Real and equal", correct: false },
        { label: "Not real (Δ < 0)", correct: true },
        { label: "Three roots", correct: false },
      ],
      hint: {
        mr: "Δ = (-√5)² − 4(√5)(√5) = 5 − 20 = -15 < 0 ⇒ मुळे वास्तव नाहीत!",
        semi: "Δ = 5 − 20 = -15 < 0 ⇒ Roots are NOT real!",
        en: "Δ = -15 < 0 means not real.",
      },
    },
    {
      id: "alg2-sp-8",
      prompt: {
        mr: "x² − 4 = 0 चे सामान्य रूप ax² + bx + c = 0 मधील (a, b, c) = ?",
        semi: "In x² − 4 = 0, standard coefficients (a, b, c) =",
        en: "For x² − 4 = 0, (a, b, c) equals:",
      },
      options: [
        { label: "(1, -4, 0)", correct: false },
        { label: "(1, 0, -4)", correct: true },
        { label: "(1, 0, 4)", correct: false },
        { label: "(0, 1, -4)", correct: false },
      ],
      hint: {
        mr: "x² + 0x − 4 = 0 म्हणून b = 0, c = -4!",
        semi: "Rewrite as 1x² + 0x − 4 = 0 ⇒ (1, 0, -4)!",
        en: "Missing x-term has coefficient b = 0.",
      },
    },
    {
      id: "alg2-sp-9",
      prompt: {
        mr: "2x² − 4x − 3 = 0 साठी α × β = ?",
        semi: "Product of roots α × β for 2x² − 4x − 3 = 0:",
        en: "For 2x² − 4x − 3 = 0, αβ =",
      },
      options: [
        { label: "-3", correct: false },
        { label: "2", correct: false },
        { label: "-3/2", correct: true },
        { label: "3/2", correct: false },
      ],
      hint: {
        mr: "α × β = c / a = -3 / 2!",
        semi: "Product αβ = c/a = -3/2!",
        en: "αβ = c/a = -3/2.",
      },
    },
    {
      id: "alg2-sp-10",
      prompt: {
        mr: "x² + 10x + k पूर्ण वर्ग होण्यासाठी k ची किंमत किती?",
        semi: "Find k to make x² + 10x + k a complete square:",
        en: "Term k completing the square of x² + 10x is:",
      },
      options: [
        { label: "5", correct: false },
        { label: "10", correct: false },
        { label: "25", correct: true },
        { label: "100", correct: false },
      ],
      hint: {
        mr: "(b/2)² = (10/2)² = 5² = 25!",
        semi: "Half of 10 squared = (5)² = 25!",
        en: "(10/2)² = 25.",
      },
    },
    {
      id: "alg2-sp-11",
      prompt: {
        mr: "x² + 5x − 6 = 0 साठी कोणते मूल्य मूळ आहे?",
        semi: "Which value satisfies x² + 5x − 6 = 0?",
        en: "Root of x² + 5x − 6 = 0 is:",
      },
      options: [
        { label: "x = -6", correct: true },
        { label: "x = 2", correct: false },
        { label: "x = 6", correct: false },
        { label: "x = -2", correct: false },
      ],
      hint: {
        mr: "(-6)² + 5(-6) − 6 = 36 − 30 − 6 = 0!",
        semi: "36 − 30 − 6 = 0 at x = -6!",
        en: "At x = -6, 36 − 30 − 6 = 0.",
      },
    },
    {
      id: "alg2-sp-12",
      prompt: {
        mr: "kx² − 10x + 3 = 0 चे मूळ x = 3 असल्यास k = ?",
        semi: "If x = 3 is a root of kx² − 10x + 3 = 0, k =",
        en: "Given root x = 3 of kx² − 10x + 3 = 0, find k:",
      },
      options: [
        { label: "3", correct: true },
        { label: "-3", correct: false },
        { label: "9", correct: false },
        { label: "1/3", correct: false },
      ],
      hint: {
        mr: "9k − 30 + 3 = 0 ⇒ 9k = 27 ⇒ k = 3!",
        semi: "9k − 27 = 0 ⇒ k = 3!",
        en: "9k = 27 gives k = 3.",
      },
    },
  ],
  matchRounds: [
    {
      id: "alg2-mr1",
      title: {
        mr: "राउंड १: विवेचक आणि पूर्ण वर्ग",
        semi: "Round 1: Discriminant & Square",
        en: "Round 1: Discriminant & Square",
      },
      pairs: [
        { id: "alg2-mp-1", left: "\\Delta = b^2 - 4ac = 0", leftIsLatex: true, rightLatex: "\\text{Real \\& Equal Roots}" },
        { id: "alg2-mp-2", left: "\\Delta > 0", leftIsLatex: true, rightLatex: "\\text{Real \\& Unequal}" },
        { id: "alg2-mp-3", left: "\\Delta < 0", leftIsLatex: true, rightLatex: "\\text{Not Real Roots}" },
        { id: "alg2-mp-4", left: "\\text{Complete Square}", leftIsLatex: true, rightLatex: "\\left(\\frac{b}{2}\\right)^2" },
      ],
    },
    {
      id: "alg2-mr2",
      title: {
        mr: "राउंड २: मुळे आणि सूत्र पद्धत",
        semi: "Round 2: Roots & Formula",
        en: "Round 2: Roots & Formula",
      },
      pairs: [
        { id: "alg2-mp-5", left: "\\alpha + \\beta", leftIsLatex: true, rightLatex: "-\\frac{b}{a}" },
        { id: "alg2-mp-6", left: "\\alpha \\times \\beta", leftIsLatex: true, rightLatex: "\\frac{c}{a}" },
        { id: "alg2-mp-7", left: "\\text{From Roots }\\alpha,\\beta", leftIsLatex: true, rightLatex: "x^2-(\\alpha+\\beta)x+\\alpha\\beta=0" },
        { id: "alg2-mp-8", left: "\\text{Quadratic Formula}", leftIsLatex: true, rightLatex: "\\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}" },
      ],
    },
    {
      id: "alg2-mr3",
      title: {
        mr: "राउंड ३: सामान्य रूप व a, b, c",
        semi: "Round 3: Standard Form & a, b, c",
        en: "Round 3: Standard Form & a, b, c",
      },
      pairs: [
        { id: "alg2-mp-9", left: "x(x+10)=200", leftIsLatex: true, rightLatex: "x^2+10x-200=0" },
        { id: "alg2-mp-10", left: "(x-1)^2=2x+3", leftIsLatex: true, rightLatex: "x^2-4x-2=0" },
        { id: "alg2-mp-11", left: "y^2=2y-7", leftIsLatex: true, rightLatex: "(a,b,c)=(1,-2,7)" },
        { id: "alg2-mp-12", left: "x^2+2x=0", leftIsLatex: true, rightLatex: "(a,b,c)=(1,2,0)" },
      ],
    },
  ],
};
