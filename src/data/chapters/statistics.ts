import type { LocalizedText } from "@/lib/i18n";

export interface StatsConceptStep {
  id: string;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
  linkedMode?: StatsM1Mode;
}

export interface StatsQuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface AlgCh6ModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  href: string;
  isReady: boolean;
}

export type StatsM1Mode = "direct" | "assumed" | "step" | "clubbing";

export interface StatsTableData {
  headers: string[];
  rows: (string | number)[][];
  totals: (string | number)[];
}

export interface StatsM1Problem {
  id: string;
  code: string;
  category: "set61" | "examples";
  marks: 2 | 3 | 4;
  presetMode: StatsM1Mode;
  presetDataset: number;
  prompt: LocalizedText;
  statementLatex: string;
  tableData?: StatsTableData;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALGEBRA_CH6_STORY_SLIDES: {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  line: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
}[] = [
  {
    id: "alg6-story-1",
    tag: {
      mr: "प्रसंग १ • वर्गीकृत मध्य आणि ३ पद्धती (पान १२९–१३८)",
      semi: "Scene 1 • Grouped Mean: Direct, Assumed & Step Deviation",
      en: "Scene 1 • Three Smart Ways to Find Grouped Mean",
    },
    title: {
      mr: "हजारो आकडे असले तरी ‘गृहीतमध्य A’ आणि ‘g’ ने तोंडी गणित शिका!",
      semi: "Shift Zero to Assumed Mean (A) & Shrink by GCD (g) — Same Mean!",
      en: "Any Assumed Mean A or Step Divisor g Gives the Exact Same Mean",
    },
    line: {
      mr: "सरळ पद्धत (∑xᵢfᵢ / N), गृहीतमध्य (A + d̄) आणि मध्य प्रमाण विचलन (A + ūg) या तिन्ही पद्धतींनी समान अचूक मध्य मिळतो. लहान वारंवारतेचे लगतचे वर्ग एकत्रही करता येतात.",
      semi: "Compare Direct (∑xᵢfᵢ/N), Assumed Mean (A + d̄), and Step Deviation (A + ūg) on one 3D balance beam, plus low-frequency class clubbing (p. 137).",
      en: "Direct, Assumed Mean, and Step Deviation methods simplify grouped means while keeping the fulcrum fixed.",
    },
    ctaLabel: {
      mr: "M1: वर्गीकृत मध्य (6.1)",
      semi: "Launch M1: Grouped Mean 3D",
      en: "Start M1: Grouped Mean",
    },
    ctaHref: "/books/algebra/statistics/grouped-mean/",
  },
  {
    id: "alg6-story-2",
    tag: {
      mr: "प्रसंग २ • हॉटेल दर, मध्यक व बहुलक (पान १३९–१५१)",
      semi: "Scene 2 • Why Median Beats Outliers & Mode Finds Peak Class",
      en: "Scene 2 • Median Interpolation & Modal Class (PS 6.2 & 6.3)",
    },
    title: {
      mr: "₹40–₹100 च्या हॉटेल यादीत एक ₹500 चं हॉटेल आलं की सरासरी फसते — तेव्हा मध्यकच खरा!",
      semi: "One ₹500 Luxury Hotel Pulls Mean to ₹113, While Median Stays True at ₹70–80!",
      en: "Median Resists Extreme Values; Mode Spotlights the Most Frequent Class",
    },
    line: {
      mr: "खंडित वर्ग सलग करणे (±0.5), संचयी वारंवारता (cf), आणि बहुलक L + [(f₁−f₀)/(2f₁−f₀−f₂)]×h यांच्या सहाय्याने सरावसंच 6.2 व 6.3 सोडवा.",
      semi: "Convert inclusive classes (±0.5), slice cumulative frequencies at N/2 for Median, and locate the peak f₁ bracket for Mode.",
      en: "Master continuous boundaries, cumulative frequency tables, Median, Mode, and Nightingale's visual impact.",
    },
    ctaLabel: {
      mr: "M2: मध्यक व बहुलक (6.2–6.3)",
      semi: "Launch M2: Median & Mode 3D",
      en: "Start M2: Median & Mode",
    },
    ctaHref: "/books/algebra/statistics/median-mode/",
  },
  {
    id: "alg6-story-3",
    tag: {
      mr: "प्रसंग ३ • आयतालेख, अक्षसंकोच (~) व वारंवारता बहुभुज (पान १५२–१५७)",
      semi: "Scene 3 • Continuous Histogram, Krink (~) & Frequency Polygon",
      en: "Scene 3 • Histograms & Frequency Polygons (PS 6.4 & 6.5)",
    },
    title: {
      mr: "शून्यापासून दूर सुरू होणारे वर्ग ‘अक्षसंकोच (~)’ खुणेने आलेखावर अचूक बसवा!",
      semi: "Use the Krink Mark (~) When Classes Start Far From 0 — Connect Midpoints for Polygons!",
      en: "Visualize Continuous Bars and Zero-Flanked Midpoint Polygons",
    },
    line: {
      mr: "आयतालेखावरून किंवा थेट (वर्गमध्य, वारंवारता) बिंदूंवरून वारंवारता बहुभुज काढणे आणि दिलेला बहुभुज वाचणे (PS 6.4, 6.5).",
      semi: "Build histograms cleanly and plot frequency polygons with zero-height flanking classes both with and without bars.",
      en: "Construct and interpret histograms and frequency polygons step-by-step.",
    },
    ctaLabel: {
      mr: "M3: आयतालेख व बहुभुज (6.4–6.5)",
      semi: "Launch M3: Histogram & Polygon 3D",
      en: "Start M3: Graphs & Polygon",
    },
    ctaHref: "/books/algebra/statistics/histogram-polygon/",
  },
  {
    id: "alg6-story-4",
    tag: {
      mr: "प्रसंग ४ • वृत्तालेख 360° व संकीर्ण प्रश्नसंग्रह ६ (पान १५८–१६८)",
      semi: "Scene 4 • 3D Protractor Pie Diagram (θ) & Complete PS 6",
      en: "Scene 4 • Pie Diagrams & Complete Miscellaneous Problems 6",
    },
    title: {
      mr: "घटकाचा केंद्रीय कोन θ = (घटकातील प्राप्तांक / एकूण प्राप्तांक) × 360°!",
      semi: "Every Pie Slice Central Angle Sums Back to Exact 360°!",
      en: "Convert Frequencies to Central Angles and Solve Every Problem Set 6 Item",
    },
    line: {
      mr: "कौटुंबिक खर्च, कामगार वर्गीकरण, वीजवापर ते आवडते खेळ — सरावसंच 6.6 व संपूर्ण संकीर्ण प्रश्नसंग्रह ६ (Q1–Q18) एकाच ठिकाणी.",
      semi: "Read sector values inversely via (θ/360°)×Total, construct clockwise pie charts, and master all Misc-6 Q1–Q18.",
      en: "Construct and decode pie charts (PS 6.6) plus all 18 Miscellaneous Problems - 6.",
    },
    ctaLabel: {
      mr: "M4: वृत्तालेख व संकीर्ण ६",
      semi: "Launch M4: Pie & Misc-6 3D",
      en: "Start M4: Pie & Misc-6",
    },
    ctaHref: "/books/algebra/statistics/pie-misc-6/",
  },
];

export const ALGEBRA_CH6_MODULES: AlgCh6ModuleMeta[] = [
  {
    id: "grouped-mean",
    number: 1,
    title: {
      mr: "वर्गीकृत सामग्रीचा मध्य (PS 6.1)",
      semi: "Mean of Grouped Data (Direct, Assumed & Step Deviation)",
      en: "Grouped Mean & Practice Set 6.1",
    },
    subtitle: {
      mr: "गाल्टन परिचय, प्रत्यक्ष/गृहीतमध्य/विचलन पद्धत व वर्ग एकत्रीकरण + 6.1",
      semi: "Direct, Assumed Mean A, Step Deviation g, Clubbing & PS 6.1 Q1–Q6",
      en: "Galton, 3 Mean Methods, Class Clubbing & PS 6.1 Q1–Q6",
    },
    pagesRef: "pp. 129–138",
    href: "/books/algebra/statistics/grouped-mean/",
    isReady: true,
  },
  {
    id: "median-mode",
    number: 2,
    title: {
      mr: "मध्यक, बहुलक व परस्पर तुलना (PS 6.2 & 6.3)",
      semi: "Median, Mode & Choosing Central Tendency (PS 6.2 & 6.3)",
      en: "Median, Mode & Practice Sets 6.2–6.3",
    },
    subtitle: {
      mr: "हॉटेल दर, सलग वर्ग ±0.5, संचयी cf, बहुलक व फ्लॉरेन्स नाइटिंगेल",
      semi: "Hotel Skew, Continuous ±0.5, Median L+[(N/2-cf)/f]h, Mode & PS 6.2–6.3",
      en: "Continuous Classes, Median, Mode, Nightingale & PS 6.2–6.3",
    },
    pagesRef: "pp. 139–151",
    href: "/books/algebra/statistics/median-mode/",
    isReady: true,
  },
  {
    id: "histogram-polygon",
    number: 3,
    title: {
      mr: "आयतालेख व वारंवारता बहुभुज (PS 6.4 & 6.5)",
      semi: "Histogram, Krink (~) & Frequency Polygon (PS 6.4 & 6.5)",
      en: "Histogram & Frequency Polygon (PS 6.4–6.5)",
    },
    subtitle: {
      mr: "अक्षसंकोच खूण, स्तंभांसह व स्तंभांशिवाय बहुभुज आणि आलेख वाचन",
      semi: "Krink Origin Shift, Midpoint Polygons, Graph Reading & PS 6.4–6.5",
      en: "Histograms, Krink Mark, Polygons & PS 6.4–6.5",
    },
    pagesRef: "pp. 152–157",
    href: "/books/algebra/statistics/histogram-polygon/",
    isReady: true,
  },
  {
    id: "pie-misc-6",
    number: 4,
    title: {
      mr: "वृत्तालेख व संपूर्ण संकीर्ण प्रश्नसंग्रह ६ (PS 6.6 & Q1–Q18)",
      semi: "Pie Diagram (θ) & Complete Miscellaneous Problems - 6",
      en: "Pie Diagrams (PS 6.6) & Misc. Problems 6 (Q1–Q18)",
    },
    subtitle: {
      mr: "केंद्रीय कोन सूत्र, वृत्तालेख वाचन/रेखाटन व संकीर्ण ६ मधील सर्व १८ उदाहरणे",
      semi: "Central Angle (Score/Total)×360°, PS 6.6 Q1–Q6 & Misc-6 Q1–Q18",
      en: "Pie Chart Construction, Inverse Counts, PS 6.6 & All Misc-6",
    },
    pagesRef: "pp. 158–168",
    href: "/books/algebra/statistics/pie-misc-6/",
    isReady: true,
  },
];

export const STATS_M1_CONCEPTS: StatsConceptStep[] = [
  {
    id: "stats-m1-c1",
    title: {
      mr: "१. केंद्रीय प्रवृत्ती, गाल्टन व प्रत्यक्ष पद्धत (Direct Method)",
      semi: "1. Central Tendency, Galton (1822–1911) & Direct Method",
      en: "1. Central Tendency, Francis Galton & Direct Method",
    },
    formula:
      "\\begin{gathered} x_i = \\frac{\\text{Lower} + \\text{Upper}}{2} \\\\ \\bar{X} = \\frac{\\sum x_i f_i}{\\sum f_i} = \\frac{\\sum x_i f_i}{N} \\end{gathered}",
    explanation: {
      mr: "सर फ्रान्सिस गाल्टन (1822–1911) यांनी मोठ्या सर्वेक्षणांतून बोटांच्या ठशांचे वर्गीकरण सांख्यिकीने सिद्ध केले. वर्गीकृत सारणीत प्रत्येक वर्गाचा मध्य (xᵢ) आणि वारंवारता (fᵢ) यांचा गुणाकार करून बेरजेला एकूण वारंवारता N ने भागल्यास मध्य मिळतो.",
      semi: "Francis Galton (1822–1911) pioneered large-scale survey statistics and proved fingerprint uniqueness. In Direct Method, represent each class by its class mark xᵢ = (L+U)/2, sum xᵢfᵢ, and divide by N = ∑fᵢ.",
      en: "Every class is weighted by its class mark xᵢ and frequency fᵢ; dividing ∑xᵢfᵢ by N yields the grouped Mean X̄.",
    },
    linkedMode: "direct",
  },
  {
    id: "stats-m1-c2",
    title: {
      mr: "२. गृहीतमध्य पद्धत (Assumed Mean Method — A)",
      semi: "2. Assumed Mean Method: Shift Zero to A (dᵢ = xᵢ − A)",
      en: "2. Assumed Mean Method (X̄ = A + d̄)",
    },
    formula:
      "\\begin{gathered} d_i = x_i - A \\\\ \\bar{d} = \\frac{\\sum f_i d_i}{\\sum f_i} \\\\ \\bar{X} = A + \\bar{d} \\end{gathered}",
    explanation: {
      mr: "xᵢ आणि fᵢ मोठे असतील तेव्हा मधल्या एका वर्गमध्याला गृहीतमध्य (A) मानतात. प्रत्येक वर्गाचे विचलन dᵢ = xᵢ − A काढून d̄ = ∑fᵢdᵢ / N मिळवतात. विशेष: कोणताही A मानला तरी मूळ मध्य X̄ बदलत नाही!",
      semi: "Pick a convenient middle class mark A (usually highest frequency). Subtract A from every xᵢ to get smaller deviations dᵢ = xᵢ − A. Notice in 3D: moving Flag A never shifts the true balance point X̄!",
      en: "Subtracting a chosen constant A simplifies multi-digit products; adding d̄ back recovers the exact same Mean X̄.",
    },
    linkedMode: "assumed",
  },
  {
    id: "stats-m1-c3",
    title: {
      mr: "३. मध्य प्रमाण विचलन पद्धत (Step Deviation Method — g)",
      semi: "3. Step Deviation Method: Shrink by GCD g (uᵢ = dᵢ / g)",
      en: "3. Step Deviation Method (X̄ = A + ū·g)",
    },
    formula:
      "\\begin{gathered} u_i = \\frac{x_i - A}{g} = \\frac{d_i}{g} \\\\ \\bar{u} = \\frac{\\sum f_i u_i}{\\sum f_i} \\\\ \\bar{X} = A + \\bar{u} \\cdot g \\end{gathered}",
    explanation: {
      mr: "जेव्हा सर्व विचलनांचा (dᵢ) म.सा.वि. (g) मोठा असतो (उदा. 400 किंवा 500), तेव्हा uᵢ = dᵢ / g केल्याने सर्व संख्या -2, -1, 0, +1, +2 अशा लहान पूर्णांकांत रूपांतरित होतात. शेवटी ū ला g ने गुणून A मध्ये मिळवतात.",
      semi: "When all deviations dᵢ share a common divisor (GCD) g, divide by g so uᵢ turns into tiny integers (-2, -1, 0, +1, +2). Compute ū = ∑fᵢuᵢ / ∑fᵢ and scale back via X̄ = A + ū·g!",
      en: "Dividing deviations by their GCD g converts thousands into single-digit steps uᵢ, making arithmetic effortless.",
    },
    linkedMode: "step",
  },
  {
    id: "stats-m1-c4",
    title: {
      mr: "४. कमी वारंवारतेचे लगतचे वर्ग एकत्र करणे (Class Clubbing — पान १३७)",
      semi: "4. Clubbing Low-Frequency Consecutive Classes (p. 137)",
      en: "4. Grouping Sparse Consecutive Classes & Unequal Widths",
    },
    formula:
      "\\begin{gathered} [0\\text{-}500](2) + [500\\text{-}1000](4) \\\\ \\Rightarrow [0\\text{-}1000],\\; x_1 = 500,\\; f_1 = 6 \\\\ \\bar{X} = A + \\bar{u} \\cdot g = 1390 \\end{gathered}",
    explanation: {
      mr: "पान १३७ उदा. (1): लगतच्या वर्गांमध्ये खूप कमी प्राप्तांक असल्यास (उदा. f = 2, 4 किंवा 1, 1) ते वर्ग एकत्र करून एक नवा वर्ग बनवतात. त्यामुळे वर्गांची रुंदी असमान होऊ शकते, पण g (dᵢ चा म.सा.वि. = 250) वापरून मध्य अचूक निघतो.",
      semi: "When adjacent outer classes have tiny frequencies (2 & 4, or 1 & 1), combine them into 0–1000 (f=6) and 2000–3000 (f=2). Even with unequal widths, GCD g of dᵢ gives exact X̄ = ₹1390!",
      en: "Adjacent sparse bins can be clubbed cleanly; take g as the GCD of all resulting deviations dᵢ.",
    },
    linkedMode: "clubbing",
  },
];

export const STATS_M1_PROBLEMS: StatsM1Problem[] = [
  // ========= SOLVED EXAMPLES & ACTIVITIES (pp. 130–137) =========
  {
    id: "ex61-workers",
    code: "Direct Ex. (p.130)",
    category: "examples",
    marks: 3,
    presetMode: "direct",
    presetDataset: 1,
    prompt: {
      mr: "पान १३०–१३१: 50 कामगारांना काम पूर्ण करण्यास लागणाऱ्या वेळेवरून (तास) मध्याची 'प्रत्यक्ष/सरळ पद्धतीने' गणना करा.",
      semi: "Textbook Direct Example (p. 130): Time (Hrs) for 50 workers to complete work. Find mean time by Direct Method.",
      en: "Textbook Ex. (p. 130): Find the mean work completion time for 50 workers by Direct Method.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Classes: } 15\\text{-}19,\\; 20\\text{-}24,\\; 25\\text{-}29 \\\\ 30\\text{-}34,\\; 35\\text{-}39 \\\\ f_i: 10,\\; 15,\\; 12,\\; 8,\\; 5 \\end{gathered}",
    tableData: {
      headers: ["Class (Hrs)", "xᵢ", "fᵢ", "xᵢ·fᵢ"],
      rows: [
        ["15–19", 17, 10, 170],
        ["20–24", 22, 15, 330],
        ["25–29", 27, 12, 324],
        ["30–34", 32, 8, 256],
        ["35–39", 37, 5, 185],
      ],
      totals: ["Total", "—", "N = 50", "∑xᵢfᵢ = 1265"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: प्रत्येक वर्गाचा वर्गमध्य xᵢ = (खालची मर्यादा + वरची मर्यादा)/2 काढा.",
          semi: "Step 1: Find class marks xᵢ = (Lower + Upper)/2 for each class.",
          en: "Step 1: Compute class mark xᵢ for each interval.",
        },
        latex:
          "\\begin{gathered} x_1 = \\frac{15+19}{2} = 17 \\\\ x_i = 17,\\; 22,\\; 27,\\; 32,\\; 37 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: प्रत्येक वर्गासाठी xᵢ·fᵢ चा गुणाकार व त्यांची बेरीज काढा.",
          semi: "Step 2: Multiply xᵢ × fᵢ for every row and sum them.",
          en: "Step 2: Sum all products xᵢfᵢ and total frequencies.",
        },
        latex:
          "\\begin{gathered} \\sum f_i = 10+15+12+8+5 = 50 \\\\ \\sum x_i f_i = 170+330+324+256+185 \\\\ \\sum x_i f_i = 1265 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी ३: सरळ पद्धतीचे सूत्र वापरून मध्य X̄ काढा.",
          semi: "Step 3: Apply Mean formula X̄ = ∑xᵢfᵢ / N.",
          en: "Step 3: Divide ∑xᵢfᵢ by N.",
        },
        latex:
          "\\begin{gathered} \\bar{X} = \\frac{\\sum x_i f_i}{N} \\\\ = \\frac{1265}{50} = 25.3 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = 25.3\\text{ hrs (Approx)}",
  },
  {
    id: "ex61-marks",
    code: "Solved Ex.1 (p.131)",
    category: "examples",
    marks: 3,
    presetMode: "direct",
    presetDataset: 0,
    prompt: {
      mr: "पान १३१ सो. उदा. (1): एका चाचणीत 50 विद्यार्थ्यांना मिळालेल्या गुणांच्या टक्केवारीचा मध्य काढा.",
      semi: "Solved Ex. 1 (p. 131): Percentage of marks of 50 students in a test. Find Mean percentage.",
      en: "Solved Ex. 1 (p. 131): Find mean percentage of marks for 50 students.",
    },
    statementLatex:
      "\\begin{gathered} 0\\text{-}20(3),\\; 20\\text{-}40(7),\\; 40\\text{-}60(15) \\\\ 60\\text{-}80(20),\\; 80\\text{-}100(5) \\end{gathered}",
    tableData: {
      headers: ["Marks %", "xᵢ", "fᵢ", "xᵢ·fᵢ"],
      rows: [
        ["0–20", 10, 3, 30],
        ["20–40", 30, 7, 210],
        ["40–60", 50, 15, 750],
        ["60–80", 70, 20, 1400],
        ["80–100", 90, 5, 450],
      ],
      totals: ["Total", "—", "N = 50", "∑xᵢfᵢ = 2840"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गमध्य xᵢ = 10, 30, 50, 70, 90 आणि xᵢ·fᵢ काढा.",
          semi: "Step 1: List class marks xᵢ = 10, 30, 50, 70, 90 and xᵢfᵢ.",
          en: "Step 1: Compute xᵢ and xᵢfᵢ products.",
        },
        latex:
          "\\begin{gathered} \\sum f_i = 50 \\\\ \\sum x_i f_i = 30+210+750+1400+450 \\\\ = 2840 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: मध्याच्या सूत्रात किमती ठेवा.",
          semi: "Step 2: Substitute into Mean formula.",
          en: "Step 2: Compute X̄.",
        },
        latex:
          "\\begin{gathered} \\bar{X} = \\frac{2840}{50} = 56.8 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = 56.8\\%",
  },
  {
    id: "ex61-temp",
    code: "Solved Ex.2 (p.132)",
    category: "examples",
    marks: 3,
    presetMode: "direct",
    presetDataset: 0,
    prompt: {
      mr: "पान १३२ सो. उदा. (2): मागील उन्हाळ्यात 30 शहरांच्या कमाल तापमानाचा (°C) मध्य काढा.",
      semi: "Solved Ex. 2 (p. 132): Maximum temperatures (°C) of 30 towns in summer. Find Mean.",
      en: "Solved Ex. 2 (p. 132): Find mean max temperature across 30 towns.",
    },
    statementLatex:
      "\\begin{gathered} 24\\text{-}28(4),\\; 28\\text{-}32(5),\\; 32\\text{-}36(7) \\\\ 36\\text{-}40(8),\\; 40\\text{-}44(6) \\end{gathered}",
    tableData: {
      headers: ["Temp (°C)", "xᵢ", "fᵢ", "xᵢ·fᵢ"],
      rows: [
        ["24–28", 26, 4, 104],
        ["28–32", 30, 5, 150],
        ["32–36", 34, 7, 238],
        ["36–40", 38, 8, 304],
        ["40–44", 42, 6, 252],
      ],
      totals: ["Total", "—", "N = 30", "∑xᵢfᵢ = 1048"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गमध्य xᵢ = 26, 30, 34, 38, 42 आणि xᵢfᵢ ची बेरीज काढा.",
          semi: "Step 1: Compute ∑xᵢfᵢ from class marks 26..42.",
          en: "Step 1: Sum frequencies and xᵢfᵢ products.",
        },
        latex:
          "\\begin{gathered} \\sum f_i = 30 \\\\ \\sum x_i f_i = 104+150+238+304+252 \\\\ = 1048 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: 1048 ला 30 ने भागून कमाल तापमानाचा मध्य काढा.",
          semi: "Step 2: Divide 1048 by 30 (textbook rounds to 34.9 °C).",
          en: "Step 2: Calculate X̄ = 1048 / 30.",
        },
        latex:
          "\\begin{gathered} \\bar{X} = \\frac{1048}{30} = 34.93 \\approx 34.9 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} \\approx 34.9^\\circ\\text{C}",
  },
  {
    id: "ex61-vendors",
    code: "Assumed Ex. (p.133)",
    category: "examples",
    marks: 3,
    presetMode: "assumed",
    presetDataset: 2,
    prompt: {
      mr: "पान १३३–१३४: 100 भाजी विक्रेत्यांच्या दैनिक विक्रीचा मध्य 'गृहीतमध्य' पद्धतीने काढा.",
      semi: "Textbook Assumed Mean Ex. (p. 133): Daily sale of 100 vegetable vendors. Find mean by Assumed Mean Method.",
      en: "Assumed Mean Ex. (p. 133): Find mean daily sale of 100 vendors.",
    },
    statementLatex:
      "\\begin{gathered} 1000\\text{-}1500(15),\\; 1500\\text{-}2000(20) \\\\ 2000\\text{-}2500(35),\\; 2500\\text{-}3000(30) \\end{gathered}",
    tableData: {
      headers: ["Sale (₹)", "xᵢ", "dᵢ=xᵢ−2250", "fᵢ", "fᵢdᵢ"],
      rows: [
        ["1000–1500", 1250, -1000, 15, -15000],
        ["1500–2000", 1750, -500, 20, -10000],
        ["2000–2500", "2250 (A)", 0, 35, 0],
        ["2500–3000", 2750, 500, 30, 15000],
      ],
      totals: ["Total", "—", "—", "100", "−10000"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: सर्वाधिक वारंवारता (35) असलेल्या वर्गाचा वर्गमध्य A = 2250 माना.",
          semi: "Step 1: Choose A = 2250 (class mark of highest frequency 35).",
          en: "Step 1: Set Assumed Mean A = 2250 and compute dᵢ = xᵢ − A.",
        },
        latex:
          "\\begin{gathered} A = 2250 \\\\ d_i = -1000,\\; -500,\\; 0,\\; 500 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: d̄ = ∑fᵢdᵢ / N आणि X̄ = A + d̄ काढा.",
          semi: "Step 2: Compute d̄ = −10000 / 100 and X̄ = A + d̄.",
          en: "Step 2: Compute mean deviation and true Mean.",
        },
        latex:
          "\\begin{gathered} \\bar{d} = \\frac{-10000}{100} = -100 \\\\ \\bar{X} = 2250 + (-100) = 2150 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = \\text{Rs. } 2150",
  },
  {
    id: "ex61-wages",
    code: "Solved Ex.1 (p.134)",
    category: "examples",
    marks: 3,
    presetMode: "assumed",
    presetDataset: 1,
    prompt: {
      mr: "पान १३४–१३५ सो. उदा. (1): एका व्यापारी कंपनीतील 50 कामगारांच्या रोजच्या मजुरीचा मध्य गृहीतमध्य पद्धतीने काढा.",
      semi: "Solved Ex. 1 (p. 134): Daily wages of 50 workers in a trading company. Find mean by Assumed Mean Method.",
      en: "Solved Ex. 1 (p. 134): Daily wages of 50 workers using Assumed Mean.",
    },
    statementLatex:
      "\\begin{gathered} 200\\text{-}240(5),\\; 240\\text{-}280(10),\\; 280\\text{-}320(15) \\\\ 320\\text{-}360(12),\\; 360\\text{-}400(8) \\end{gathered}",
    tableData: {
      headers: ["Wage (₹)", "xᵢ", "dᵢ=xᵢ−300", "fᵢ", "fᵢdᵢ"],
      rows: [
        ["200–240", 220, -80, 5, -400],
        ["240–280", 260, -40, 10, -400],
        ["280–320", "300 (A)", 0, 15, 0],
        ["320–360", 340, 40, 12, 480],
        ["360–400", 380, 80, 8, 640],
      ],
      totals: ["Total", "—", "—", "50", "320"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: A = 300 मानून dᵢ = xᵢ − 300 व ∑fᵢdᵢ काढा.",
          semi: "Step 1: Choose A = 300; compute deviations and fᵢdᵢ sum.",
          en: "Step 1: Find ∑fᵢdᵢ with A = 300.",
        },
        latex:
          "\\begin{gathered} A = 300,\\; \\sum f_i = 50 \\\\ \\sum f_i d_i = -400-400+0+480+640 \\\\ = 320 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: d̄ = 320/50 = 6.4, म्हणून X̄ = A + d̄.",
          semi: "Step 2: Calculate d̄ = 6.4 and X̄ = 300 + 6.4.",
          en: "Step 2: Compute d̄ and X̄.",
        },
        latex:
          "\\begin{gathered} \\bar{d} = \\frac{320}{50} = 6.4 \\\\ \\bar{X} = 300 + 6.4 = 306.40 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = \\text{Rs. } 306.40",
  },
  {
    id: "ex61-insurance",
    code: "Step Dev Ex. (p.135)",
    category: "examples",
    marks: 4,
    presetMode: "step",
    presetDataset: 2,
    prompt: {
      mr: "पान १३५–१३६: 100 कुटुंबांनी आरोग्य विम्यात गुंतवलेल्या रकमेचा मध्य 'मध्य प्रमाण विचलन' पद्धतीने काढा.",
      semi: "Textbook Step Deviation Ex. (p. 135): Health insurance invested by 100 families. Find mean by Step Deviation.",
      en: "Step Deviation Ex. (p. 135): Health insurance of 100 families.",
    },
    statementLatex:
      "\\begin{gathered} 800\\text{-}1200(3),\\; 1200\\text{-}1600(15),\\; 1600\\text{-}2000(20) \\\\ 2000\\text{-}2400(25),\\; 2400\\text{-}2800(30),\\; 2800\\text{-}3200(7) \\end{gathered}",
    tableData: {
      headers: ["Ins (₹)", "xᵢ", "dᵢ", "uᵢ=dᵢ/400", "fᵢ", "fᵢuᵢ"],
      rows: [
        ["800–1200", 1000, -1200, -3, 3, -9],
        ["1200–1600", 1400, -800, -2, 15, -30],
        ["1600–2000", 1800, -400, -1, 20, -20],
        ["2000–2400", "2200 (A)", 0, 0, 25, 0],
        ["2400–2800", 2600, 400, 1, 30, 30],
        ["2800–3200", 3000, 800, 2, 7, 14],
      ],
      totals: ["Total", "—", "—", "—", "100", "−15"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: A = 2200 आणि सर्व dᵢ चा म.सा.वि. g = 400 घेऊन uᵢ = dᵢ/400 काढा.",
          semi: "Step 1: Choose A = 2200 and GCD g = 400; form uᵢ = dᵢ/400.",
          en: "Step 1: Set A = 2200, g = 400 and compute uᵢ.",
        },
        latex:
          "\\begin{gathered} A = 2200,\\; g = 400 \\\\ u_i = -3,\\; -2,\\; -1,\\; 0,\\; 1,\\; 2 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: ū = ∑fᵢuᵢ / ∑fᵢ = −15 / 100 = −0.15 काढा.",
          semi: "Step 2: Sum fᵢuᵢ = −15 and find ū = −15/100.",
          en: "Step 2: Compute ū.",
        },
        latex:
          "\\begin{gathered} \\sum f_i u_i = -9-30-20+0+30+14 = -15 \\\\ \\bar{u} = \\frac{-15}{100} = -0.15 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी ३: X̄ = A + ū·g = 2200 + (−0.15)(400).",
          semi: "Step 3: Scale back via X̄ = A + ū·g.",
          en: "Step 3: Compute final Mean.",
        },
        latex:
          "\\begin{gathered} \\bar{X} = 2200 + (-0.15)(400) \\\\ = 2200 - 60 = 2140 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = \\text{Rs. } 2140",
  },
  {
    id: "ex61-flood-club",
    code: "Clubbing Ex. (p.137)",
    category: "examples",
    marks: 4,
    presetMode: "clubbing",
    presetDataset: 0,
    prompt: {
      mr: "पान १३७ सो. उदा. (1) + कृती: 50 विद्यार्थ्यांनी पूरग्रस्तांसाठी जमा केलेल्या निधीचा मध्य वर्ग एकत्र करून काढा (तसेच A = 1750 ने पडताळा).",
      semi: "Solved Ex. 1 & Activity (p. 137): Funds collected by 50 students. Club low-frequency outer classes, find Mean (and verify with A = 1750).",
      en: "Clubbing Classes Ex. (p. 137): Group consecutive low-frequency bins and verify X̄ = Rs. 1390.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Raw: } 0\\text{-}500(2),\\; 500\\text{-}1000(4),\\; 1000\\text{-}1500(24) \\\\ 1500\\text{-}2000(18),\\; 2000\\text{-}2500(1),\\; 2500\\text{-}3000(1) \\end{gathered}",
    tableData: {
      headers: ["Clubbed (₹)", "xᵢ", "dᵢ=xᵢ−1250", "uᵢ=dᵢ/250", "fᵢ", "fᵢuᵢ"],
      rows: [
        ["0–1000", 500, -750, -3, 6, -18],
        ["1000–1500", "1250 (A)", 0, 0, 24, 0],
        ["1500–2000", 1750, 500, 2, 18, 36],
        ["2000–3000", 2500, 1250, 5, 2, 10],
      ],
      totals: ["Total", "—", "—", "—", "50", "28"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: (0–500 व 500–1000) आणि (2000–2500 व 2500–3000) एकत्र करून अनुक्रमे f=6 व f=2 मिळवा.",
          semi: "Step 1: Club low-frequency classes: 0–1000 (2+4=6) and 2000–3000 (1+1=2).",
          en: "Step 1: Merge outer low-frequency classes.",
        },
        latex:
          "\\begin{gathered} [0\\text{-}1000]: f=6,\\; x_1=500 \\\\ [2000\\text{-}3000]: f=2,\\; x_4=2500 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: A = 1250 मानून सर्व dᵢ (−750, 0, 500, 1250) चा म.सा.वि. g = 250 घ्या.",
          semi: "Step 2: Set A = 1250; GCD of {−750, 0, 500, 1250} is g = 250.",
          en: "Step 2: Take A = 1250, g = 250 and compute ū.",
        },
        latex:
          "\\begin{gathered} \\bar{u} = \\frac{28}{50} = 0.56 \\\\ \\bar{X} = 1250 + (0.56)(250) \\\\ = 1250 + 140 = 1390 \\end{gathered}",
      },
      {
        hint: {
          mr: "पडताळा (कृती ३): A = 1750 घेतल्यास dᵢ = −1250, −500, 0, 750; uᵢ = −5, −2, 0, 3; ∑fᵢuᵢ = −72.",
          semi: "Activity Check (A = 1750): uᵢ = −5, −2, 0, 3 ⇒ ∑fᵢuᵢ = −30−48+0+6 = −72.",
          en: "Activity Check with A = 1750 gives identical Mean.",
        },
        latex:
          "\\begin{gathered} \\bar{u} = \\frac{-72}{50} = -1.44 \\\\ \\bar{X} = 1750 + (-1.44)(250) \\\\ = 1750 - 360 = 1390 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = \\text{Rs. } 1390",
  },

  // ========= PRACTICE SET 6.1 (Q1–Q6, p. 138) =========
  {
    id: "ps61-q1",
    code: "PS 6.1 Q1",
    category: "set61",
    marks: 3,
    presetMode: "direct",
    presetDataset: 0,
    prompt: {
      mr: "सरावसंच 6.1 (१): 50 विद्यार्थ्यांनी रोज अभ्यासासाठी व्यतीत केलेले तास व विद्यार्थी संख्या दिली आहे. अभ्यासासाठी दिलेल्या वेळेचा मध्य 'सरळ पद्धतीने' काढा.",
      semi: "Practice Set 6.1 Q1: Daily study time (hrs) of 50 students. Find mean time by Direct Method.",
      en: "PS 6.1 Q1: Find the mean daily study time of 50 students by Direct Method.",
    },
    statementLatex:
      "\\begin{gathered} 0\\text{-}2(7),\\; 2\\text{-}4(18),\\; 4\\text{-}6(12) \\\\ 6\\text{-}8(10),\\; 8\\text{-}10(3) \\end{gathered}",
    tableData: {
      headers: ["Time (Hrs)", "xᵢ", "fᵢ", "xᵢ·fᵢ"],
      rows: [
        ["0–2", 1, 7, 7],
        ["2–4", 3, 18, 54],
        ["4–6", 5, 12, 60],
        ["6–8", 7, 10, 70],
        ["8–10", 9, 3, 27],
      ],
      totals: ["Total", "—", "N = 50", "∑xᵢfᵢ = 218"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गमध्य xᵢ = 1, 3, 5, 7, 9 काढून प्रत्येक वर्गासाठी xᵢ·fᵢ लिहा.",
          semi: "Step 1: Compute class marks xᵢ = 1, 3, 5, 7, 9 and xᵢ·fᵢ products.",
          en: "Step 1: List class marks xᵢ and compute xᵢfᵢ.",
        },
        latex:
          "\\begin{gathered} \\sum f_i = 7+18+12+10+3 = 50 \\\\ \\sum x_i f_i = 7+54+60+70+27 \\\\ = 218 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: सरळ पद्धतीच्या सूत्रात किमती ठेवा.",
          semi: "Step 2: Apply X̄ = ∑xᵢfᵢ / ∑fᵢ = 218 / 50.",
          en: "Step 2: Divide 218 by 50.",
        },
        latex:
          "\\begin{gathered} \\bar{X} = \\frac{\\sum x_i f_i}{\\sum f_i} \\\\ = \\frac{218}{50} = 4.36 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = 4.36\\text{ hrs}",
  },
  {
    id: "ps61-q2",
    code: "PS 6.1 Q2",
    category: "set61",
    marks: 3,
    presetMode: "assumed",
    presetDataset: 0,
    prompt: {
      mr: "सरावसंच 6.1 (२): टोलनाक्यावर जमा होणारा कर (रुपये) व वाहनसंख्या दिली आहे. जमा होणाऱ्या कराचे 'गृहीतमध्य' पद्धतीने मध्य काढा.",
      semi: "Practice Set 6.1 Q2: Toll paid (Rupees) and number of vehicles. Find mean toll by Assumed Mean Method.",
      en: "PS 6.1 Q2: Find the mean toll paid by vehicles using Assumed Mean Method.",
    },
    statementLatex:
      "\\begin{gathered} 300\\text{-}400(80),\\; 400\\text{-}500(110),\\; 500\\text{-}600(120) \\\\ 600\\text{-}700(70),\\; 700\\text{-}800(40) \\end{gathered}",
    tableData: {
      headers: ["Toll (₹)", "xᵢ", "dᵢ=xᵢ−550", "fᵢ", "fᵢdᵢ"],
      rows: [
        ["300–400", 350, -200, 80, -16000],
        ["400–500", 450, -100, 110, -11000],
        ["500–600", "550 (A)", 0, 120, 0],
        ["600–700", 650, 100, 70, 7000],
        ["700–800", 750, 200, 40, 8000],
      ],
      totals: ["Total", "—", "—", "420", "−12000"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: सर्वाधिक वारंवारता (120) असलेला वर्गमध्य A = 550 मानून dᵢ = xᵢ − 550 काढा.",
          semi: "Step 1: Take Assumed Mean A = 550 (max freq 120) and compute dᵢ.",
          en: "Step 1: Let A = 550; compute ∑fᵢ and ∑fᵢdᵢ.",
        },
        latex:
          "\\begin{gathered} \\sum f_i = 420 \\\\ \\sum f_i d_i = -27000 + 15000 \\\\ = -12000 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: d̄ = ∑fᵢdᵢ / ∑fᵢ आणि X̄ = A + d̄ काढा.",
          semi: "Step 2: Calculate d̄ = −12000/420 = −28.57 and X̄ = 550 − 28.57.",
          en: "Step 2: Find d̄ and add to A.",
        },
        latex:
          "\\begin{gathered} \\bar{d} = \\frac{-12000}{420} = -\\frac{200}{7} \\approx -28.57 \\\\ \\bar{X} = 550 - 28.57 = 521.43 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} \\approx \\text{Rs. } 521.43",
  },
  {
    id: "ps61-q3",
    code: "PS 6.1 Q3",
    category: "set61",
    marks: 3,
    presetMode: "direct",
    presetDataset: 0,
    prompt: {
      mr: "सरावसंच 6.1 (३): दूध विक्री केंद्रावरून 50 ग्राहकांना वितरित केलेल्या दुधाची सारणी दिली आहे. दुधाचा मध्य 'सरळ पद्धतीने' काढा.",
      semi: "Practice Set 6.1 Q3: Milk sold (Litre) to 50 customers. Find mean milk sold by Direct Method.",
      en: "PS 6.1 Q3: Find the mean milk sold to 50 customers by Direct Method.",
    },
    statementLatex:
      "\\begin{gathered} 1\\text{-}2(17),\\; 2\\text{-}3(13),\\; 3\\text{-}4(10) \\\\ 4\\text{-}5(7),\\; 5\\text{-}6(3) \\end{gathered}",
    tableData: {
      headers: ["Milk (L)", "xᵢ", "fᵢ", "xᵢ·fᵢ"],
      rows: [
        ["1–2", 1.5, 17, 25.5],
        ["2–3", 2.5, 13, 32.5],
        ["3–4", 3.5, 10, 35.0],
        ["4–5", 4.5, 7, 31.5],
        ["5–6", 5.5, 3, 16.5],
      ],
      totals: ["Total", "—", "N = 50", "∑xᵢfᵢ = 141.0"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गमध्य xᵢ = 1.5, 2.5, 3.5, 4.5, 5.5 आणि xᵢfᵢ ची बेरीज काढा.",
          semi: "Step 1: Compute decimal class marks 1.5..5.5 and multiply by fᵢ.",
          en: "Step 1: Sum xᵢfᵢ products.",
        },
        latex:
          "\\begin{gathered} \\sum f_i = 50 \\\\ \\sum x_i f_i = 25.5+32.5+35+31.5+16.5 \\\\ = 141 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: X̄ = 141 / 50 काढा.",
          semi: "Step 2: Divide ∑xᵢfᵢ = 141 by N = 50.",
          en: "Step 2: Compute Mean = 141/50.",
        },
        latex:
          "\\begin{gathered} \\bar{X} = \\frac{141}{50} = 2.82 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = 2.82\\text{ litres}",
  },
  {
    id: "ps61-q4",
    code: "PS 6.1 Q4",
    category: "set61",
    marks: 3,
    presetMode: "assumed",
    presetDataset: 1,
    prompt: {
      mr: "सरावसंच 6.1 (४): बागाईतदारांच्या संत्र्यांच्या उत्पन्नाची सारणी दिली आहे. उत्पन्नाचा मध्य 'गृहीतमध्य' पद्धतीने काढा.",
      semi: "Practice Set 6.1 Q4: Orange production (Thousand ₹) of farm owners. Find mean by Assumed Mean Method.",
      en: "PS 6.1 Q4: Find mean orange production (in thousand rupees) by Assumed Mean Method.",
    },
    statementLatex:
      "\\begin{gathered} 25\\text{-}30(20),\\; 30\\text{-}35(25),\\; 35\\text{-}40(15) \\\\ 40\\text{-}45(10),\\; 45\\text{-}50(10) \\end{gathered}",
    tableData: {
      headers: ["Prod (₹ k)", "xᵢ", "dᵢ=xᵢ−37.5", "fᵢ", "fᵢdᵢ"],
      rows: [
        ["25–30", 27.5, -10, 20, -200],
        ["30–35", 32.5, -5, 25, -125],
        ["35–40", "37.5 (A)", 0, 15, 0],
        ["40–45", 42.5, 5, 10, 50],
        ["45–50", 47.5, 10, 10, 100],
      ],
      totals: ["Total", "—", "—", "80", "−175"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: मधला वर्गमध्य A = 37.5 मानून dᵢ = xᵢ − 37.5 काढा (टीप: A = 32.5 नेही तेच उत्तर येते).",
          semi: "Step 1: Choose A = 37.5 (or A = 32.5 — both yield identical X̄!). Compute ∑fᵢdᵢ.",
          en: "Step 1: Let A = 37.5; find ∑fᵢ = 80 and ∑fᵢdᵢ = −175.",
        },
        latex:
          "\\begin{gathered} \\sum f_i = 80 \\\\ \\sum f_i d_i = -200-125+0+50+100 \\\\ = -175 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: d̄ = −175 / 80 = −2.1875; X̄ = 37.5 − 2.1875 = 35.3125 हजार रुपये.",
          semi: "Step 2: Compute d̄ = −2.1875 and X̄ = 35.3125 thousand ₹ = ₹35,312.50.",
          en: "Step 2: Find X̄ = 35.3125 thousand rupees.",
        },
        latex:
          "\\begin{gathered} \\bar{d} = \\frac{-175}{80} = -2.1875 \\\\ \\bar{X} = 37.5 - 2.1875 = 35.3125 \\\\ \\text{In Rs: } 35.3125 \\times 1000 = 35312.50 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = 35.3125\\text{k} = \\text{Rs. } 35,312.50\\;(\\approx 35,310)",
  },
  {
    id: "ps61-q5",
    code: "PS 6.1 Q5",
    category: "set61",
    marks: 4,
    presetMode: "step",
    presetDataset: 0,
    prompt: {
      mr: "सरावसंच 6.1 (५): 120 कर्मचाऱ्यांकडून दुष्काळग्रस्तांसाठी जमा केलेल्या निधीचा मध्य 'मध्य प्रमाण विचलन' पद्धतीने काढा.",
      semi: "Practice Set 6.1 Q5: Drought relief funds collected by 120 workers. Find mean by Step Deviation Method.",
      en: "PS 6.1 Q5: Find mean drought relief fund by 120 workers using Step Deviation Method.",
    },
    statementLatex:
      "\\begin{gathered} 0\\text{-}500(35),\\; 500\\text{-}1000(28),\\; 1000\\text{-}1500(32) \\\\ 1500\\text{-}2000(15),\\; 2000\\text{-}2500(10) \\end{gathered}",
    tableData: {
      headers: ["Fund (₹)", "xᵢ", "dᵢ", "uᵢ=dᵢ/500", "fᵢ", "fᵢuᵢ"],
      rows: [
        ["0–500", 250, -1000, -2, 35, -70],
        ["500–1000", 750, -500, -1, 28, -28],
        ["1000–1500", "1250 (A)", 0, 0, 32, 0],
        ["1500–2000", 1750, 500, 1, 15, 15],
        ["2000–2500", 2250, 1000, 2, 10, 20],
      ],
      totals: ["Total", "—", "—", "—", "120", "−63"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: A = 1250 आणि g = 500 (म.सा.वि.) घेऊन uᵢ = dᵢ/500 व fᵢuᵢ काढा.",
          semi: "Step 1: Set A = 1250 and g = 500; compute uᵢ and ∑fᵢuᵢ.",
          en: "Step 1: Compute ∑fᵢuᵢ with A = 1250 and g = 500.",
        },
        latex:
          "\\begin{gathered} \\sum f_i = 120 \\\\ \\sum f_i u_i = -70-28+0+15+20 \\\\ = -63 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: ū = −63/120 = −0.525; X̄ = 1250 + (−0.525)(500) = 987.50.",
          semi: "Step 2: Calculate ū = −0.525 and X̄ = 1250 − 262.5 = ₹987.50.",
          en: "Step 2: Apply X̄ = A + ū·g.",
        },
        latex:
          "\\begin{gathered} \\bar{u} = \\frac{-63}{120} = -0.525 \\\\ \\bar{X} = 1250 + (-0.525)(500) \\\\ = 1250 - 262.5 = 987.50 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = \\text{Rs. } 987.50",
  },
  {
    id: "ps61-q6",
    code: "PS 6.1 Q6",
    category: "set61",
    marks: 4,
    presetMode: "step",
    presetDataset: 1,
    prompt: {
      mr: "सरावसंच 6.1 (६): 150 कामगारांच्या साप्ताहिक पगाराचा मध्य 'मध्य प्रमाण विचलन' पद्धतीने काढा.",
      semi: "Practice Set 6.1 Q6: Weekly wages (Rupees) of 150 factory workers. Find mean by Step Deviation Method.",
      en: "PS 6.1 Q6: Find mean weekly wages of 150 workers using Step Deviation Method.",
    },
    statementLatex:
      "\\begin{gathered} 1000\\text{-}2000(25),\\; 2000\\text{-}3000(45) \\\\ 3000\\text{-}4000(50),\\; 4000\\text{-}5000(30) \\end{gathered}",
    tableData: {
      headers: ["Wages (₹)", "xᵢ", "dᵢ=xᵢ−3500", "uᵢ=dᵢ/1000", "fᵢ", "fᵢuᵢ"],
      rows: [
        ["1000–2000", 1500, -2000, -2, 25, -50],
        ["2000–3000", 2500, -1000, -1, 45, -45],
        ["3000–4000", "3500 (A)", 0, 0, 50, 0],
        ["4000–5000", 4500, 1000, 1, 30, 30],
      ],
      totals: ["Total", "—", "—", "—", "150", "−65"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: सर्वाधिक वारंवारता (50) चा वर्गमध्य A = 3500 व g = 1000 घ्या (A = 2500 नेही तेच उत्तर येते).",
          semi: "Step 1: Pick A = 3500 (highest freq 50) and g = 1000; compute ∑fᵢuᵢ.",
          en: "Step 1: Let A = 3500 and g = 1000.",
        },
        latex:
          "\\begin{gathered} \\sum f_i = 150 \\\\ \\sum f_i u_i = -50-45+0+30 = -65 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: ū = −65/150 = −13/30; X̄ = 3500 + (−13/30)(1000).",
          semi: "Step 2: Multiply ū = −13/30 by g = 1000 and add to 3500.",
          en: "Step 2: Compute final Mean.",
        },
        latex:
          "\\begin{gathered} \\bar{u} = \\frac{-65}{150} = -\\frac{13}{30} \\\\ \\bar{X} = 3500 - \\frac{1300}{3} \\\\ = 3500 - 433.33 = 3066.67 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} \\approx \\text{Rs. } 3066.67",
  },
];

export const STATS_M1_QUIZ: StatsQuizQuestion[] = [
  {
    id: "st-m1-q1",
    question: {
      mr: "25–35 या वर्गाचा वर्गमध्य (xᵢ) किती असतो?",
      semi: "What is the class mark (xᵢ) of class interval 25–35?",
      en: "What is the class mark xᵢ of the interval 25–35?",
    },
    options: [
      { mr: "25", semi: "25", en: "25" },
      { mr: "30", semi: "30", en: "30" },
      { mr: "35", semi: "35", en: "35" },
      { mr: "10", semi: "10", en: "10" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "वर्गमध्य = (खालची मर्यादा + वरची मर्यादा) / 2 = (25 + 35)/2 = 30.",
      semi: "Class mark = (25 + 35) / 2 = 60 / 2 = 30.",
      en: "Average of lower limit 25 and upper limit 35 equals 30.",
    },
  },
  {
    id: "st-m1-q2",
    question: {
      mr: "जर गृहीतमध्य A = 2250, ∑fᵢdᵢ = −10000 आणि N = 100 असेल, तर मध्य (X̄) किती?",
      semi: "If A = 2250, ∑fᵢdᵢ = −10000 and N = 100, what is the Mean X̄?",
      en: "Given A = 2250, ∑fᵢdᵢ = −10000 and N = 100, find X̄:",
    },
    options: [
      { mr: "2350", semi: "2350", en: "2350" },
      { mr: "2150", semi: "2150", en: "2150" },
      { mr: "2240", semi: "2240", en: "2240" },
      { mr: "−100", semi: "−100", en: "−100" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "d̄ = −10000 / 100 = −100, म्हणून X̄ = A + d̄ = 2250 + (−100) = 2150.",
      semi: "d̄ = −10000 / 100 = −100 ⇒ X̄ = 2250 − 100 = 2150.",
      en: "X̄ = A + d̄ = 2250 − 100 = 2150.",
    },
  },
  {
    id: "st-m1-q3",
    question: {
      mr: "मध्य प्रमाण विचलन पद्धतीत dᵢ = 250, −500, 0, 750 असल्यास योग्य g (म.सा.वि.) किती घ्याल?",
      semi: "In Step Deviation Method, if dᵢ values are −500, 0, 250, 750, what is g?",
      en: "For dᵢ values −500, 0, 250, 750, choose g as:",
    },
    options: [
      { mr: "500", semi: "500", en: "500" },
      { mr: "250", semi: "250", en: "250" },
      { mr: "1000", semi: "1000", en: "1000" },
      { mr: "750", semi: "750", en: "750" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "500, 250 व 750 या तिन्ही संख्यांना पूर्ण भाग जाणारी मोठ्यात मोठी संख्या (GCD) 250 आहे.",
      semi: "The greatest common divisor of −500, 250, and 750 is 250.",
      en: "GCD(500, 250, 750) = 250.",
    },
  },
  {
    id: "st-m1-q4",
    question: {
      mr: "जर एकाच सारणीत गृहीतमध्य A बदलून दुसरा वर्गमध्य घेतला, तर अंतिम मध्य (X̄)...",
      semi: "If you pick a different Assumed Mean A for the same table, the final Mean X̄...",
      en: "Changing Assumed Mean A on the same grouped table makes the final Mean X̄:",
    },
    options: [
      { mr: "बदलतो", semi: "Changes", en: "Change" },
      { mr: "नेहमी सारखाच राहतो", semi: "Remains Exactly Same", en: "Stay Exactly Same" },
      { mr: "दुप्पट होतो", semi: "Doubles", en: "Double" },
      { mr: "शून्य होतो", semi: "Becomes Zero", en: "Become Zero" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "कोणतीही संख्या गृहीतमध्य A मानली तरी A + d̄ हा मूळ मध्य नेहमी सारखाच राहतो.",
      semi: "A only shifts the origin temporarily; X̄ = A + d̄ always lands on the exact same balance point!",
      en: "The choice of A cancels out; true Mean X̄ stays unchanged.",
    },
  },
  {
    id: "st-m1-q5",
    question: {
      mr: "X̄ = 2140, A = 2200 आणि g = 400 असल्यास ū ची किंमत किती असेल?",
      semi: "If X̄ = 2140, A = 2200, and g = 400, what was ū?",
      en: "If X̄ = 2140, A = 2200, and g = 400, find ū:",
    },
    options: [
      { mr: "0.15", semi: "0.15", en: "0.15" },
      { mr: "−0.15", semi: "−0.15", en: "−0.15" },
      { mr: "−0.60", semi: "−0.60", en: "−0.60" },
      { mr: "−15", semi: "−15", en: "−15" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "2140 = 2200 + ū(400) ⇒ ū(400) = −60 ⇒ ū = −60/400 = −0.15.",
      semi: "X̄ − A = ū·g ⇒ −60 = 400ū ⇒ ū = −0.15.",
      en: "ū = (2140 − 2200)/400 = −0.15.",
    },
  },
];
