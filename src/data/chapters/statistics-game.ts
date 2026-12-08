import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const ALG_CH6_GAME_DECK: ChapterGameDeck = {
  chapterId: "statistics",
  chapterTitle: {
    mr: "बीजगणित प्रकरण ६: सांख्यिकी",
    semi: "Algebra Ch. 6: Statistics",
    en: "Algebra Ch. 6: Statistics",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत मध्य, मध्यक, बहुलक, अक्षसंकोच व वृत्तालेख कोन वेगाने सोडवा!",
    semi: "Sprint Through Mean, Median, Mode, Krink & Pie Angles in 60s!",
    en: "Beat the 60s Clock on Central Tendency, Graphs & Pie Charts!",
  },
  matchSubtitle: {
    mr: "सांख्यिकी सूत्रे, संज्ञा व केंद्रीय कोन जोड्या जुळवा.",
    semi: "Match Statistics Formulas, Terms & Exact Values.",
    en: "Pair Statistics Formulas with Their Correct Expressions.",
  },
  sprintCards: [
    {
      id: "alg6-sp-1",
      prompt: {
        mr: "10–20 या वर्गाचा वर्गमध्य (xᵢ) किती असतो?",
        semi: "What is the class mark (xᵢ) of class 10–20?",
        en: "Class mark of interval 10–20:",
      },
      options: [
        { label: "10", correct: false },
        { label: "15", correct: true },
        { label: "20", correct: false },
        { label: "30", correct: false },
      ],
      hint: {
        mr: "(10 + 20) / 2 = 30 / 2 = 15!",
        semi: "(Lower + Upper) / 2 = (10 + 20) / 2 = 15!",
        en: "(10 + 20)/2 = 15.",
      },
    },
    {
      id: "alg6-sp-2",
      prompt: {
        mr: "PS 6.1 Q1: जर ∑xᵢfᵢ = 218 आणि N = 50 असेल, तर मध्य (X̄) किती?",
        semi: "PS 6.1 Q1: If ∑xᵢfᵢ = 218 and N = 50, find Mean X̄:",
        en: "PS 6.1 Q1: Mean X̄ when ∑xᵢfᵢ = 218 and N = 50:",
      },
      options: [
        { label: "4.36", correct: true },
        { label: "4.18", correct: false },
        { label: "5.22", correct: false },
        { label: "3.92", correct: false },
      ],
      hint: {
        mr: "X̄ = 218 / 50 = 436 / 100 = 4.36!",
        semi: "218 / 50 = 4.36 hrs!",
        en: "218 / 50 = 4.36.",
      },
    },
    {
      id: "alg6-sp-3",
      prompt: {
        mr: "मध्य प्रमाण विचलन पद्धतीत uᵢ म्हणजे काय?",
        semi: "In Step Deviation Method, what equals uᵢ?",
        en: "Formula for step deviation uᵢ:",
      },
      options: [
        { label: "(xᵢ − A) / g", correct: true },
        { label: "(xᵢ + A) / g", correct: false },
        { label: "g / (xᵢ − A)", correct: false },
        { label: "xᵢ · g − A", correct: false },
      ],
      hint: {
        mr: "dᵢ = xᵢ − A आणि uᵢ = dᵢ / g = (xᵢ − A)/g!",
        semi: "uᵢ = dᵢ / g = (xᵢ − A) / g!",
        en: "uᵢ = (xᵢ − A) / g.",
      },
    },
    {
      id: "alg6-sp-4",
      prompt: {
        mr: "बोटांच्या ठशांचे वर्गीकरण सांख्यिकीने सिद्ध करणारे शास्त्रज्ञ कोण? (पान १२९)",
        semi: "Who proved fingerprint uniqueness using statistics? (p. 129)",
        en: "Scientist famous for fingerprint statistics (p. 129):",
      },
      options: [
        { label: "Francis Galton", correct: true },
        { label: "Pythagoras", correct: false },
        { label: "Euclid", correct: false },
        { label: "Pascal", correct: false },
      ],
      hint: {
        mr: "सर फ्रान्सिस गाल्टन (1822–1911) — न्यायव्यवस्थेतही ही पद्धत मान्य झाली!",
        semi: "Francis Galton (1822–1911)!",
        en: "Francis Galton (1822–1911).",
      },
    },
    {
      id: "alg6-sp-5",
      prompt: {
        mr: "Misc-6: जर वर्गमध्य xᵢ = 250, 750, 1250, 1750, 2250 असतील, तर सर्वोत्तम व सोपे गृहीतमध्य (A) कोणते घ्यावे?",
        semi: "Misc-6: If xᵢ = 250, 750, 1250, 1750, 2250, best Assumed Mean A is:",
        en: "Best convenient Assumed Mean A for symmetric marks 250..2250:",
      },
      options: [
        { label: "1250", correct: true },
        { label: "250", correct: false },
        { label: "500", correct: false },
        { label: "0", correct: false },
      ],
      hint: {
        mr: "मधला वर्गमध्य 1250 मानल्यास dᵢ सममित (−1000, −500, 0, +500, +1000) होतात!",
        semi: "Center mark 1250 gives balanced deviations −1000..+1000!",
        en: "Middle mark 1250 balances negative and positive deviations.",
      },
    },
    {
      id: "alg6-sp-6",
      prompt: {
        mr: "जर खंडित वर्ग 10–19 व 20–29 असतील, तर 10–19 ची सलग (Continuous) वरची मर्यादा किती?",
        semi: "For inclusive classes 10–19 and 20–29, continuous upper limit of 10–19 is:",
        en: "Continuous upper boundary of 10–19 (next class 20–29):",
      },
      options: [
        { label: "19.5", correct: true },
        { label: "19", correct: false },
        { label: "20", correct: false },
        { label: "18.5", correct: false },
      ],
      hint: {
        mr: "अंतर (20−19)/2 = 0.5 वरच्या मर्यादेत मिळवतात ⇒ 19 + 0.5 = 19.5!",
        semi: "Add 0.5 to upper limit: 19 + 0.5 = 19.5!",
        en: "19 + 0.5 = 19.5.",
      },
    },
    {
      id: "alg6-sp-7",
      prompt: {
        mr: "आयतालेख काढताना X-अक्षावर पहिला वर्ग शून्यापासून दूर असेल तर कोणती खूण वापरतात?",
        semi: "Which mark on X-axis shows the first interval starts far from origin 0?",
        en: "Mark drawn near origin when first histogram class doesn't start at 0:",
      },
      options: [
        { label: "Krink mark (~)", correct: true },
        { label: "Sigma (∑)", correct: false },
        { label: "Theta (θ)", correct: false },
        { label: "Delta (Δ)", correct: false },
      ],
      hint: {
        mr: "X-अक्षावर शून्याजवळ अक्षसंकोच खूण (Krink mark ~) काढतात!",
        semi: "Draw a Krink mark / अक्षसंकोच (~) near 0 on X-axis!",
        en: "Krink mark (~) shows axis contraction.",
      },
    },
    {
      id: "alg6-sp-8",
      prompt: {
        mr: "वृत्तालेखातील सर्व घटकांच्या केंद्रीय कोनांची एकूण बेरीज किती असते?",
        semi: "What is the sum of central angles of ALL sectors in a Pie Diagram?",
        en: "Total sum of all central angles in a Pie Chart:",
      },
      options: [
        { label: "180°", correct: false },
        { label: "360°", correct: true },
        { label: "90°", correct: false },
        { label: "100°", correct: false },
      ],
      hint: {
        mr: "वर्तुळाच्या केंद्राशी होणारे सर्व कोन मिळून नेहमी 360° पूर्ण वर्तुळ बनते!",
        semi: "A complete circle around center always equals 360°!",
        en: "Always sums to 360°.",
      },
    },
    {
      id: "alg6-sp-9",
      prompt: {
        mr: "एकूण 360 प्राप्तांकांपैकी एका घटकाचे प्राप्तांक 90 असल्यास वृत्तालेखाचा केंद्रीय कोन θ किती?",
        semi: "If a component has 90 out of 360 total scores, its Pie central angle θ is:",
        en: "Central angle θ for score 90 out of total 360:",
      },
      options: [
        { label: "45°", correct: false },
        { label: "90°", correct: true },
        { label: "120°", correct: false },
        { label: "60°", correct: false },
      ],
      hint: {
        mr: "θ = (90 / 360) × 360° = 90°!",
        semi: "θ = (90/360) × 360° = 90°!",
        en: "(90/360) × 360° = 90°.",
      },
    },
    {
      id: "alg6-sp-10",
      prompt: {
        mr: "सरावसंच 6.1 Q3: दुधाच्या पिशव्यांचा मध्य ∑xᵢfᵢ = 141 आणि N = 50 असल्यास X̄ = ?",
        semi: "PS 6.1 Q3: If ∑xᵢfᵢ = 141 and N = 50, what is mean milk sold?",
        en: "PS 6.1 Q3: ∑xᵢfᵢ = 141, N = 50 ⇒ X̄ =",
      },
      options: [
        { label: "2.82 L", correct: true },
        { label: "2.41 L", correct: false },
        { label: "3.12 L", correct: false },
        { label: "1.95 L", correct: false },
      ],
      hint: {
        mr: "141 / 50 = 282 / 100 = 2.82 लिटर!",
        semi: "141 / 50 = 2.82 litres!",
        en: "141 / 50 = 2.82.",
      },
    },
    {
      id: "alg6-sp-11",
      prompt: {
        mr: "बहुलक काढताना कोणत्या वर्गाची वारंवारता f₁ घेतात?",
        semi: "While computing Mode, which class gets frequency f₁?",
        en: "In the Mode formula, frequency f₁ belongs to:",
      },
      options: [
        { label: "Max frequency class", correct: true },
        { label: "First class", correct: false },
        { label: "Last class", correct: false },
        { label: "Smallest frequency", correct: false },
      ],
      hint: {
        mr: "सर्वाधिक वारंवारता असलेला वर्ग हा बहुलक वर्ग (f₁) असतो; त्याच्या आधीची f₀ व नंतरची f₂!",
        semi: "Modal class has maximum frequency f₁ (before: f₀, after: f₂)!",
        en: "Modal class has maximum frequency f₁.",
      },
    },
    {
      id: "alg6-sp-12",
      prompt: {
        mr: "जर वारंवारता बहुभुज काढायचा असेल तर दोन टोकांचे वर्गमध्य (0 वारंवारता) का जोडतात?",
        semi: "Why plot two extra zero-frequency class marks on both ends of a Frequency Polygon?",
        en: "Purpose of flanking zero-frequency points in a Frequency Polygon:",
      },
      options: [
        { label: "To close polygon on X-axis", correct: true },
        { label: "To increase Mean", correct: false },
        { label: "To shift Krink mark", correct: false },
        { label: "To make 360°", correct: false },
      ],
      hint: {
        mr: "बहुभुज ही बंदिस्त आकृती असल्यामुळे सुरुवातीला व शेवटी X-अक्षावर शून्य वारंवारतेला जोडतात!",
        semi: "A polygon is a closed figure anchored back down to the X-axis at zero frequency!",
        en: "Closes the polygon cleanly onto the X-axis.",
      },
    },
  ],
  matchRounds: [
    {
      id: "alg6-mr-1",
      title: {
        mr: "राउंड १: वर्गीकृत मध्याची तिन्ही सूत्रे",
        semi: "Round 1: Three Grouped Mean Methods",
        en: "Round 1: Grouped Mean Formulas",
      },
      pairs: [
        { id: "p6-m1-a", left: "\\text{Direct Mean } \\bar{X}", leftIsLatex: true, rightLatex: "\\frac{\\sum x_i f_i}{\\sum f_i}" },
        { id: "p6-m1-b", left: "\\text{Assumed Mean } \\bar{X}", leftIsLatex: true, rightLatex: "A + \\bar{d}" },
        { id: "p6-m1-c", left: "\\text{Step Deviation } \\bar{X}", leftIsLatex: true, rightLatex: "A + \\bar{u}\\,g" },
        { id: "p6-m1-d", left: "\\text{Class Mark } x_i", leftIsLatex: true, rightLatex: "\\frac{L + U}{2}" },
      ],
    },
    {
      id: "alg6-mr-2",
      title: {
        mr: "राउंड २: मध्यक व बहुलक सूत्रे",
        semi: "Round 2: Median & Mode Symbols",
        en: "Round 2: Median & Mode Formulas",
      },
      pairs: [
        { id: "p6-m2-a", left: "\\text{Median}", leftIsLatex: true, rightLatex: "L + \\frac{N/2 - cf}{f} h" },
        { id: "p6-m2-b", left: "\\text{Mode}", leftIsLatex: true, rightLatex: "L + \\frac{f_1-f_0}{2f_1-f_0-f_2} h" },
        { id: "p6-m2-c", left: "\\text{f}_0\\text{ in Mode}", leftIsLatex: true, rightLatex: "\\text{Preceding class freq}" },
        { id: "p6-m2-d", left: "\\text{cf in Median}", leftIsLatex: true, rightLatex: "\\text{Prior cumulative freq}" },
      ],
    },
    {
      id: "alg6-mr-3",
      title: {
        mr: "राउंड ३: आलेख व वृत्तालेख नियम",
        semi: "Round 3: Histogram, Polygon & Pie Rules",
        en: "Round 3: Graph & Pie Chart Rules",
      },
      pairs: [
        { id: "p6-m3-a", left: "\\text{Central Angle } \\theta", leftIsLatex: true, rightLatex: "\\frac{\\text{Score}}{\\text{Total}}\\times 360^\\circ" },
        { id: "p6-m3-b", left: "\\text{Sum of } \\theta_i", leftIsLatex: true, rightLatex: "360^\\circ" },
        { id: "p6-m3-c", left: "\\text{Polygon Point}", leftIsLatex: true, rightLatex: "(x_i, f_i)" },
        { id: "p6-m3-d", left: "\\text{Krink Mark } (\\sim)", leftIsLatex: true, rightLatex: "\\text{Non-zero start axis}" },
      ],
    },
  ],
};
