import type { LocalizedText } from "@/lib/i18n";
import type { StatsQuizQuestion, StatsTableData } from "@/data/chapters/statistics";

export type StatsM2Mode =
  | "hotel_skew"
  | "continuous_gap"
  | "median_staircase"
  | "mode_peak";

export interface StatsM2ConceptStep {
  id: string;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
  linkedMode?: StatsM2Mode;
}

export interface StatsM2Problem {
  id: string;
  code: string;
  category: "set62" | "set63" | "examples";
  marks: 3 | 4;
  presetMode: StatsM2Mode;
  presetSample: number;
  prompt: LocalizedText;
  statementLatex: string;
  tableData?: StatsTableData;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const STATS_M2_CONCEPTS: StatsM2ConceptStep[] = [
  {
    id: "stats-m2-c1",
    title: {
      mr: "१. हॉटेल दर व मध्यक (Outliers & Median Formula)",
      semi: "1. Why Median Beats Outliers (p. 139) & Grouped Formula",
      en: "1. Outlier Resistance & Grouped Median Formula",
    },
    formula:
      "\\begin{gathered} \\text{Median Class contains } \\frac{N}{2}\\text{-th score} \\\\ \\text{Median} = L + \\left[\\frac{\\frac{N}{2} - cf}{f}\\right] \\times h \\end{gathered}",
    explanation: {
      mr: "₹40 ते ₹100 दरम्यानच्या हॉटेलांमध्ये एक ₹500 चे हॉटेल आल्यास मध्य ₹113 वर जातो; पण मध्यक ₹70–₹80 असा खऱ्या मध्यम पातळीवर राहतो! वर्गीकृत सारणीत 'पेक्षा कमी संचयी वारंवारता' (cf) काढून N/2 ज्या वर्गात येतो तो मध्यक वर्ग ठरतो.",
      semi: "Among 10 hotel rates (₹40..₹100 + one ₹500 VIP suite), Mean jumps to ₹113 while Median remains faithful near ₹70–80! For grouped tables, build 'Less than' cumulative frequency (cf), locate N/2, and interpolate linearly inside that median class.",
      en: "Use Median when extreme values skew the Mean. Build 'less than' cf, locate N/2, and interpolate from L using cf, f, and width h.",
    },
    linkedMode: "hotel_skew",
  },
  {
    id: "stats-m2-c2",
    title: {
      mr: "२. सलग वर्ग (±0.5) व 'पेक्षा कमी' सारणी रूपांतरण",
      semi: "2. Continuous Classes (±0.5) & 'Less Than' Table Conversion",
      en: "2. Continuous Class Boundaries (±0.5) & Cumulative Tables",
    },
    formula:
      "\\begin{gathered} L_{\\text{cont}} = L - 0.5,\\quad U_{\\text{cont}} = U + 0.5 \\\\ \\text{Class Mark unchanged: } \\frac{5.5+10.5}{2} = 8 \\end{gathered}",
    explanation: {
      mr: "जर वर्ग खंडित असतील (उदा. 6–10, 11–15), तर 10.4 सारखे प्राप्तांक रिकाम्या जागेत अडकतात. खालच्या मर्यादेतून 0.5 वजा करून व वरच्या मर्यादेत 0.5 मिळवून वर्ग सलग (5.5–10.5) करतात — यात वर्गमध्य बदलत नाही! 'पेक्षा कमी' सारणीत fᵢ काढण्यासाठी मागचा cf वजा करतात.",
      semi: "Discrete gaps (10 to 11) miss values like 10.4. Subtract 0.5 from lower limits and add 0.5 to upper limits so bars touch seamlessly without changing class marks! For 'Less than' tables, subtract consecutive cf values to recover each class frequency fᵢ.",
      en: "Convert inclusive intervals using ±0.5 so boundaries touch flush; recover fᵢ from cumulative 'less than' totals by subtraction.",
    },
    linkedMode: "continuous_gap",
  },
  {
    id: "stats-m2-c3",
    title: {
      mr: "३. बहुलक सूत्र आणि f₀, f₁, f₂ ओळख (Mode Formula)",
      semi: "3. Grouped Mode Formula & Cross-Line Geometry (f₀, f₁, f₂)",
      en: "3. Mode of Grouped Data (p. 146)",
    },
    formula:
      "\\begin{gathered} \\text{Mode} = L + \\left[\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right] \\times h \\\\ f_1: \\text{Modal class},\\; f_0: \\text{before},\\; f_2: \\text{after} \\end{gathered}",
    explanation: {
      mr: "सर्वाधिक वारंवारता असलेला सलग वर्ग म्हणजे 'बहुलक वर्ग' (वारंवारता f₁). त्याच्या आधीचा वर्ग f₀ व नंतरचा वर्ग f₂ असतो. 3D मॉडेलमध्ये f₁ च्या शिखरावरून शेजारच्या स्तंभांना जोडणाऱ्या तिरप्या रेषांचा छेदनबिंदू तंतोतंत बहुलक दाखवतो!",
      semi: "First ensure classes are continuous! The tallest bar (max frequency) is the modal class (L, f₁), flanked by f₀ (left) and f₂ (right). Geometrically, diagonal cross-lines connecting neighboring tops drop straight onto the exact Mode!",
      en: "Ensure continuous classes first; locate maximum frequency f₁ and interpolate between flanking frequencies f₀ and f₂.",
    },
    linkedMode: "mode_peak",
  },
  {
    id: "stats-m2-c4",
    title: {
      mr: "४. मध्य, मध्यक व बहुलक केव्हा निवडावा? + सादरीकरण वृक्ष (पान १५०–१५१)",
      semi: "4. Choosing Mean vs Median vs Mode + Data Presentation Tree",
      en: "4. Selecting Central Tendency & Data Presentation Methods",
    },
    formula:
      "\\begin{gathered} \\text{Compare 5 divisions} \\Rightarrow \\text{Mean} \\\\ \\text{Split class in 2 halves} \\Rightarrow \\text{Median} \\\\ \\text{Most demanded chalk colour} \\Rightarrow \\text{Mode} \\end{gathered}",
    explanation: {
      mr: "दहावीच्या ५ तुकड्यांची कामगिरी तुलना → मध्य; वर्गाचे २ समान गट → मध्यक; बचत गटाच्या सर्वाधिक मागणीचा खडू रंग → बहुलक! फ्लॉरेन्स नाइटिंगेल (1820–1910) यांनी क्रिमियन युद्धात स्वच्छतेअभावी होणारे मृत्यू आलेख व वृत्तालेखातून सिद्ध केले. माहिती सादरीकरण: सारणी, चित्ररूप (स्तंभ/वृत्तालेख) व आलेख पद्धती (आयतालेख, बहुभुज).",
      semi: "Let's remember (p. 150): Compare class divisions → Mean; Split into 2 equal groups → Median; Most demanded item/colour → Mode! Pioneer Florence Nightingale (1820–1910) used statistical graphs & pie charts in the Crimean War to reform hospital sanitation.",
      en: "Choose Mean for overall averages, Median for midpoint splits/outliers, and Mode for peak demand; Nightingale proved visual data saves lives.",
    },
    linkedMode: "median_staircase",
  },
];

export const STATS_M2_PROBLEMS: StatsM2Problem[] = [
  // ========= SOLVED EXAMPLES (pp. 140–148) =========
  {
    id: "ex62-marks",
    code: "Median Ex. (p.140)",
    category: "examples",
    marks: 3,
    presetMode: "median_staircase",
    presetSample: 0,
    prompt: {
      mr: "पान १४०–१४१: सराव परीक्षेत 100 विद्यार्थ्यांना मिळालेल्या गुणांचे मध्यक काढा.",
      semi: "Solved Ex. (p. 140): Marks of 100 students in a practice exam. Find Median marks.",
      en: "Textbook Ex. (p. 140): Find median marks of 100 students.",
    },
    statementLatex:
      "\\begin{gathered} 0\\text{-}20(4),\\; 20\\text{-}40(20),\\; 40\\text{-}60(30) \\\\ 60\\text{-}80(40),\\; 80\\text{-}100(6) \\end{gathered}",
    tableData: {
      headers: ["Marks", "fᵢ", "cf (Less than)"],
      rows: [
        ["0–20", 4, 4],
        ["20–40", 20, "24 (cf)"],
        ["40–60", "30 (f)", 54],
        ["60–80", 40, 94],
        ["80–100", 6, 100],
      ],
      totals: ["Total", "N = 100", "N/2 = 50"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: N = 100 ⇒ N/2 = 50 वा प्राप्तांक cf = 54 म्हणजेच 40–60 या मध्यक वर्गात येतो.",
          semi: "Step 1: N/2 = 50 lies in class 40–60 (since cf=24 < 50 ≤ 54). So L = 40, cf = 24, f = 30, h = 20.",
          en: "Step 1: Locate median class 40–60 containing N/2 = 50th score.",
        },
        latex:
          "\\begin{gathered} L = 40,\\; h = 20 \\\\ cf = 24,\\; f = 30,\\; \\frac{N}{2} = 50 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: मध्यक सूत्रात किमती ठेवून गणना करा.",
          semi: "Step 2: Apply Median formula L + [(N/2 − cf)/f] × h.",
          en: "Step 2: Interpolate median score.",
        },
        latex:
          "\\begin{gathered} \\text{Median} = 40 + \\frac{50 - 24}{30} \\times 20 \\\\ = 40 + \\frac{26 \\times 20}{30} = 40 + 17\\frac{1}{3} \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Median} = 57\\frac{1}{3} \\approx 57.33\\text{ marks}",
  },
  {
    id: "ex62-buses",
    code: "Solved Ex.1 (p.143)",
    category: "examples",
    marks: 4,
    presetMode: "continuous_gap",
    presetSample: 1,
    prompt: {
      mr: "पान १४३ सो. उदा. (1): 60 सार्वजनिक बसगाड्यांनी एका दिवसात कापलेल्या अंतराचे मध्यक काढा (वर्ग सलग करून).",
      semi: "Solved Ex. 1 (p. 143): Daily distance travelled (Km) by 60 public transport buses. Make classes continuous and find Median.",
      en: "Solved Ex. 1 (p. 143): Find median distance travelled by 60 buses.",
    },
    statementLatex:
      "\\begin{gathered} 200\\text{-}209(4),\\; 210\\text{-}219(14),\\; 220\\text{-}229(26) \\\\ 230\\text{-}239(10),\\; 240\\text{-}249(6) \\end{gathered}",
    tableData: {
      headers: ["Given", "Continuous", "fᵢ", "cf"],
      rows: [
        ["200–209", "199.5–209.5", 4, 4],
        ["210–219", "209.5–219.5", 14, "18 (cf)"],
        ["220–229", "219.5–229.5", "26 (f)", 44],
        ["230–239", "229.5–239.5", 10, 54],
        ["240–249", "239.5–249.5", 6, 60],
      ],
      totals: ["Total", "h = 10", "N = 60", "N/2 = 30"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गांमधील अंतर 1 असल्याने खालच्या मर्यादेतून 0.5 वजा करून वरच्या मर्यादेत 0.5 मिळवून वर्ग सलग करा.",
          semi: "Step 1: Make classes continuous (±0.5). N/2 = 30 lies in 219.5–229.5.",
          en: "Step 1: Convert to continuous intervals; identify median class 219.5–229.5.",
        },
        latex:
          "\\begin{gathered} L = 219.5,\\; h = 10 \\\\ cf = 18,\\; f = 26,\\; \\frac{N}{2} = 30 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: मध्यक सूत्रात किमती ठेवा.",
          semi: "Step 2: Compute 219.5 + [(30 − 18)/26] × 10.",
          en: "Step 2: Calculate final Median.",
        },
        latex:
          "\\begin{gathered} \\text{Median} = 219.5 + \\frac{12}{26}\\times 10 \\\\ = 219.5 + 4.62 = 224.12 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Median} = 224.12\\text{ Km}",
  },
  {
    id: "ex62-museum",
    code: "Solved Ex.2 (p.144)",
    category: "examples",
    marks: 4,
    presetMode: "median_staircase",
    presetSample: 2,
    prompt: {
      mr: "पान १४४ सो. उदा. (2): संग्रहालयास भेट देणाऱ्या व्यक्तींचे वय 'पेक्षा कमी' सारणीतून दिले आहे. वयाचे मध्यक काढा.",
      semi: "Solved Ex. 2 (p. 144): 'Less than' age distribution of museum visitors. Recover class frequencies and find Median age.",
      en: "Solved Ex. 2 (p. 144): Find median age from a 'Less than' cumulative table.",
    },
    statementLatex:
      "\\begin{gathered} <10(3),\\; <20(10),\\; <30(22) \\\\ <40(40),\\; <50(54),\\; <60(71) \\end{gathered}",
    tableData: {
      headers: ["Age", "Class", "fᵢ", "cf"],
      rows: [
        ["< 10", "0–10", 3, 3],
        ["< 20", "10–20", "10−3 = 7", 10],
        ["< 30", "20–30", "22−10 = 12", "22 (cf)"],
        ["< 40", "30–40", "40−22 = 18 (f)", 40],
        ["< 50", "40–50", "54−40 = 14", 54],
        ["< 60", "50–60", "71−54 = 17", 71],
      ],
      totals: ["Total", "h = 10", "N = 71", "N/2 = 35.5"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वय ऋण नसते म्हणून पहिला वर्ग 0–10 घेतला; प्रत्येक वर्गाची वारंवारता मागचा cf वजा करून काढा.",
          semi: "Step 1: Construct 0–10..50–60 classes. N/2 = 35.5 lies in median class 30–40.",
          en: "Step 1: Unpack fᵢ from cumulative counts; locate 30–40.",
        },
        latex:
          "\\begin{gathered} \\frac{N}{2} = \\frac{71}{2} = 35.5 \\\\ L = 30,\\; cf = 22,\\; f = 18,\\; h = 10 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: मध्यक सूत्राने वय काढा.",
          semi: "Step 2: 30 + [(35.5 − 22)/18] × 10 = 30 + 7.5 = 37.5.",
          en: "Step 2: Compute final Median age.",
        },
        latex:
          "\\begin{gathered} \\text{Median} = 30 + \\frac{13.5}{18}\\times 10 \\\\ = 30 + 7.5 = 37.5 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Median Age} = 37.5\\text{ years}",
  },
  {
    id: "ex63-children",
    code: "Mode Ex.1 (p.147)",
    category: "examples",
    marks: 3,
    presetMode: "mode_peak",
    presetSample: 0,
    prompt: {
      mr: "पान १४७ सो. उदा. (1): मैदानावर खेळणाऱ्या मुलांच्या वयोगटाचे बहुलक काढा.",
      semi: "Solved Mode Ex. 1 (p. 147): Ages of children playing on a ground. Find the Mode.",
      en: "Solved Mode Ex. 1 (p. 147): Find the modal age of playing children.",
    },
    statementLatex:
      "\\begin{gathered} 6\\text{-}8(43),\\; 8\\text{-}10(58),\\; 10\\text{-}12(70) \\\\ 12\\text{-}14(42),\\; 14\\text{-}16(27) \\end{gathered}",
    tableData: {
      headers: ["Age (Yrs)", "No. of Children fᵢ", "Role"],
      rows: [
        ["6–8", 43, "—"],
        ["8–10", 58, "f₀ (preceding)"],
        ["10–12", 70, "f₁ (Modal Class)"],
        ["12–14", 42, "f₂ (succeeding)"],
        ["14–16", 27, "—"],
      ],
      totals: ["L = 10", "h = 2", "Max f₁ = 70"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: सर्वाधिक वारंवारता 70 असल्याने बहुलक वर्ग 10–12 (L = 10, h = 2, f₁ = 70, f₀ = 58, f₂ = 42).",
          semi: "Step 1: Max frequency is 70 in 10–12 ⇒ L=10, h=2, f₁=70, f₀=58, f₂=42.",
          en: "Step 1: Identify modal class 10–12 and f₀, f₁, f₂.",
        },
        latex:
          "\\begin{gathered} L = 10,\\; h = 2 \\\\ f_1 = 70,\\; f_0 = 58,\\; f_2 = 42 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: बहुलक सूत्रात किमती ठेवा.",
          semi: "Step 2: Substitute into Mode = L + [(f₁−f₀)/(2f₁−f₀−f₂)] × h.",
          en: "Step 2: Evaluate Mode.",
        },
        latex:
          "\\begin{gathered} \\text{Mode} = 10 + \\frac{70 - 58}{140 - 58 - 42} \\times 2 \\\\ = 10 + \\frac{12}{40} \\times 2 = 10.6 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Mode} = 10.6\\text{ years}",
  },
  {
    id: "ex63-petrol",
    code: "Mode Ex.2 (p.148)",
    category: "examples",
    marks: 3,
    presetMode: "mode_peak",
    presetSample: 0,
    prompt: {
      mr: "पान १४८ सो. उदा. (2): वाहनांमध्ये भरलेल्या पेट्रोलच्या प्रमाणाचे बहुलक काढा (खंडित वर्ग सलग करून).",
      semi: "Solved Mode Ex. 2 (p. 148): Volume of petrol filled in vehicles (discrete classes). Make classes continuous and find Mode.",
      en: "Solved Mode Ex. 2 (p. 148): Make classes continuous and find modal petrol volume.",
    },
    statementLatex:
      "\\begin{gathered} 1\\text{-}3(33),\\; 4\\text{-}6(40),\\; 7\\text{-}9(27) \\\\ 10\\text{-}12(18),\\; 13\\text{-}15(12) \\end{gathered}",
    tableData: {
      headers: ["Class", "Continuous", "fᵢ", "Role"],
      rows: [
        ["1–3", "0.5–3.5", 33, "f₀"],
        ["4–6", "3.5–6.5", 40, "f₁ (Modal)"],
        ["7–9", "6.5–9.5", 27, "f₂"],
        ["10–12", "9.5–12.5", 18, "—"],
        ["13–15", "12.5–15.5", 12, "—"],
      ],
      totals: ["L = 3.5", "h = 3", "Max f₁ = 40", "—"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्ग सलग (±0.5) केल्यावर बहुलक वर्ग 3.5–6.5, L = 3.5 आणि h = 3 मिळतो.",
          semi: "Step 1: Convert to continuous (±0.5) ⇒ modal class is 3.5–6.5, so L = 3.5 and h = 3 (NOT 4!).",
          en: "Step 1: Use continuous lower limit L = 3.5 and width h = 3.",
        },
        latex:
          "\\begin{gathered} L = 3.5,\\; h = 3 \\\\ f_1 = 40,\\; f_0 = 33,\\; f_2 = 27 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: बहुलक सूत्राने गणना करा.",
          semi: "Step 2: Mode = 3.5 + [(40−33)/(80−33−27)] × 3 = 3.5 + 21/20.",
          en: "Step 2: Compute Mode.",
        },
        latex:
          "\\begin{gathered} \\text{Mode} = 3.5 + \\frac{7}{20} \\times 3 \\\\ = 3.5 + 1.05 = 4.55 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Mode} = 4.55\\text{ litres}",
  },

  // ========= PRACTICE SET 6.2 (Q1–Q4, pp. 145–146) =========
  {
    id: "ps62-q1",
    code: "PS 6.2 Q1",
    category: "set62",
    marks: 3,
    presetMode: "median_staircase",
    presetSample: 0,
    prompt: {
      mr: "सरावसंच 6.2 (१): एका सॉफ्टवेअर कंपनीतील कर्मचाऱ्यांच्या दैनंदिन कामाच्या तासांचे मध्यक काढा.",
      semi: "Practice Set 6.2 Q1: Daily working hours of workers in a software company. Find the Median.",
      en: "PS 6.2 Q1: Find the median daily working hours in a software company.",
    },
    statementLatex:
      "\\begin{gathered} 8\\text{-}10(150),\\; 10\\text{-}12(500) \\\\ 12\\text{-}14(300),\\; 14\\text{-}16(50) \\end{gathered}",
    tableData: {
      headers: ["Hours", "Workers fᵢ", "cf (< Upper)"],
      rows: [
        ["8–10", 150, "150 (cf)"],
        ["10–12", "500 (f)", 650],
        ["12–14", 300, 950],
        ["14–16", 50, 1000],
      ],
      totals: ["Total", "N = 1000", "N/2 = 500"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: N/2 = 500 वा प्राप्तांक cf = 650 (वर्ग 10–12) मध्ये येतो.",
          semi: "Step 1: N = 1000 ⇒ N/2 = 500 falls in 10–12 (cf=150, f=500, h=2, L=10).",
          en: "Step 1: Median class is 10–12.",
        },
        latex:
          "\\begin{gathered} L = 10,\\; h = 2 \\\\ cf = 150,\\; f = 500,\\; \\frac{N}{2} = 500 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: मध्यक सूत्रात किमती ठेवा.",
          semi: "Step 2: Compute 10 + [(500 − 150)/500] × 2.",
          en: "Step 2: Compute final Median.",
        },
        latex:
          "\\begin{gathered} \\text{Median} = 10 + \\frac{350}{500} \\times 2 \\\\ = 10 + 1.4 = 11.4 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Median} = 11.4\\text{ hrs}",
  },
  {
    id: "ps62-q2",
    code: "PS 6.2 Q2",
    category: "set62",
    marks: 3,
    presetMode: "median_staircase",
    presetSample: 0,
    prompt: {
      mr: "सरावसंच 6.2 (२): आमराईतील आंब्याची झाडे व प्रत्येक झाडापासून मिळालेल्या आंब्यांच्या संख्येचे मध्यक काढा.",
      semi: "Practice Set 6.2 Q2: Mango yield per tree and number of trees in a grove. Find the Median.",
      en: "PS 6.2 Q2: Find the median yield of mangoes per tree.",
    },
    statementLatex:
      "\\begin{gathered} 50\\text{-}100(33),\\; 100\\text{-}150(30),\\; 150\\text{-}200(90) \\\\ 200\\text{-}250(80),\\; 250\\text{-}300(17) \\end{gathered}",
    tableData: {
      headers: ["Mangoes", "Trees fᵢ", "cf (< Upper)"],
      rows: [
        ["50–100", 33, 33],
        ["100–150", 30, "63 (cf)"],
        ["150–200", "90 (f)", 153],
        ["200–250", 80, 233],
        ["250–300", 17, 250],
      ],
      totals: ["Total", "N = 250", "N/2 = 125"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: N/2 = 125 वा प्राप्तांक 150–200 (cf ≤ 153) वर्गात येतो.",
          semi: "Step 1: N/2 = 125 lies in 150–200 ⇒ L = 150, cf = 63, f = 90, h = 50.",
          en: "Step 1: Locate median class 150–200.",
        },
        latex:
          "\\begin{gathered} L = 150,\\; h = 50 \\\\ cf = 63,\\; f = 90,\\; \\frac{N}{2} = 125 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: मध्यक गणना करा.",
          semi: "Step 2: 150 + [(125 − 63)/90] × 50 = 150 + 310/9 = 184.44.",
          en: "Step 2: Compute final Median.",
        },
        latex:
          "\\begin{gathered} \\text{Median} = 150 + \\frac{62}{90} \\times 50 \\\\ = 150 + 34.44 \\approx 184.44 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Median} \\approx 184.44\\text{ mangoes}",
  },
  {
    id: "ps62-q3",
    code: "PS 6.2 Q3",
    category: "set62",
    marks: 4,
    presetMode: "continuous_gap",
    presetSample: 1,
    prompt: {
      mr: "सरावसंच 6.2 (३): मुंबई-पुणे द्रुतगती महामार्गावरील वाहनांच्या वेगाचे मध्यक काढा (मराठी आवृत्तीप्रमाणे अचूक सलग वर्ग ±0.5 करून).",
      semi: "Practice Set 6.2 Q3: Speeds of vehicles on Mumbai-Pune Expressway. (Note: English edition prints 64-69/79-84/84-89 typo vs Marathi 65-69/80-84/85-89; standardize via ±0.5.)",
      en: "PS 6.2 Q3: Find median speed after making classes continuous (±0.5).",
    },
    statementLatex:
      "\\begin{gathered} 60\\text{-}64(10),\\; 65\\text{-}69(34),\\; 70\\text{-}74(55) \\\\ 75\\text{-}79(85),\\; 80\\text{-}84(10),\\; 85\\text{-}89(6) \\end{gathered}",
    tableData: {
      headers: ["Speed", "Continuous", "fᵢ", "cf"],
      rows: [
        ["60–64", "59.5–64.5", 10, 10],
        ["65–69", "64.5–69.5", 34, 44],
        ["70–74", "69.5–74.5", 55, "99 (cf)"],
        ["75–79", "74.5–79.5", "85 (f)", 184],
        ["80–84", "79.5–84.5", 10, 194],
        ["85–89", "84.5–89.5", 6, 200],
      ],
      totals: ["Total", "h = 5", "N = 200", "N/2 = 100"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: खंडित वर्ग ±0.5 ने सलग करा. N/2 = 100 वा प्राप्तांक 74.5–79.5 वर्गात (cf = 184) येतो.",
          semi: "Step 1: Make classes continuous (±0.5). N/2 = 100 just exceeds cf = 99 ⇒ median class is 74.5–79.5!",
          en: "Step 1: Continuous median class is 74.5–79.5 (L = 74.5, cf = 99, f = 85, h = 5).",
        },
        latex:
          "\\begin{gathered} L = 74.5,\\; h = 5 \\\\ cf = 99,\\; f = 85,\\; \\frac{N}{2} = 100 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: मध्यक = 74.5 + [(100 − 99)/85] × 5.",
          semi: "Step 2: 74.5 + (1/85) × 5 = 74.5 + 1/17 ≈ 74.56.",
          en: "Step 2: Calculate final Median.",
        },
        latex:
          "\\begin{gathered} \\text{Median} = 74.5 + \\frac{100 - 99}{85} \\times 5 \\\\ = 74.5 + \\frac{5}{85} \\approx 74.56 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Median} \\approx 74.56\\text{ Km/hr}",
  },
  {
    id: "ps62-q4",
    code: "PS 6.2 Q4",
    category: "set62",
    marks: 3,
    presetMode: "median_staircase",
    presetSample: 2,
    prompt: {
      mr: "सरावसंच 6.2 (४): विविध कारखान्यांतील विजेच्या बल्बच्या उत्पादनाचे (हजारांत) मध्यक काढा.",
      semi: "Practice Set 6.2 Q4: Production of electric bulbs (in thousands) across factories. Find the Median.",
      en: "PS 6.2 Q4: Find median electric bulb production across 105 factories.",
    },
    statementLatex:
      "\\begin{gathered} 30\\text{-}40(12),\\; 40\\text{-}50(35),\\; 50\\text{-}60(20),\\; 60\\text{-}70(15) \\\\ 70\\text{-}80(8),\\; 80\\text{-}90(7),\\; 90\\text{-}100(8) \\end{gathered}",
    tableData: {
      headers: ["Bulbs (k)", "Factories fᵢ", "cf (< Upper)"],
      rows: [
        ["30–40", 12, 12],
        ["40–50", 35, "47 (cf)"],
        ["50–60", "20 (f)", 67],
        ["60–70", 15, 82],
        ["70–80", 8, 90],
        ["80–90", 7, 97],
        ["90–100", 8, 105],
      ],
      totals: ["Total", "N = 105", "N/2 = 52.5"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: N = 105 ⇒ N/2 = 52.5 हा प्राप्तांक 50–60 या मध्यक वर्गात (cf = 47, f = 20, h = 10) येतो.",
          semi: "Step 1: N/2 = 52.5 falls in 50–60 ⇒ L = 50, cf = 47, f = 20, h = 10.",
          en: "Step 1: Median class is 50–60.",
        },
        latex:
          "\\begin{gathered} L = 50,\\; h = 10 \\\\ cf = 47,\\; f = 20,\\; \\frac{N}{2} = 52.5 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: मध्यक काढा (उत्तर हजार बल्बमध्ये आहे).",
          semi: "Step 2: 50 + (5.5/20) × 10 = 52.75 thousand bulbs (= 52,750).",
          en: "Step 2: Compute final Median.",
        },
        latex:
          "\\begin{gathered} \\text{Median} = 50 + \\frac{52.5 - 47}{20} \\times 10 \\\\ = 50 + 2.75 = 52.75\\text{k} \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Median} = 52.75\\text{k} = 52,750\\text{ bulbs}",
  },

  // ========= PRACTICE SET 6.3 (Q1–Q4, p. 149) =========
  {
    id: "ps63-q1",
    code: "PS 6.3 Q1",
    category: "set63",
    marks: 3,
    presetMode: "mode_peak",
    presetSample: 1,
    prompt: {
      mr: "सरावसंच 6.3 (१): संकलित दुधातील स्निग्धांशाच्या (%) प्रमाणाचे बहुलक काढा.",
      semi: "Practice Set 6.3 Q1: Fat content (%) in milk collected at a centre. Find the Mode.",
      en: "PS 6.3 Q1: Find the modal percentage of fat content in milk.",
    },
    statementLatex:
      "\\begin{gathered} 2\\text{-}3(30),\\; 3\\text{-}4(70),\\; 4\\text{-}5(80) \\\\ 5\\text{-}6(60),\\; 6\\text{-}7(20) \\end{gathered}",
    tableData: {
      headers: ["Fat (%)", "Milk (L) fᵢ", "Role"],
      rows: [
        ["2–3", 30, "—"],
        ["3–4", 70, "f₀"],
        ["4–5", 80, "f₁ (Modal Class)"],
        ["5–6", 60, "f₂"],
        ["6–7", 20, "—"],
      ],
      totals: ["L = 4", "h = 1", "Max f₁ = 80"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: सर्वाधिक वारंवारता 80 आहे ⇒ बहुलक वर्ग 4–5 (L=4, h=1, f₁=80, f₀=70, f₂=60).",
          semi: "Step 1: Modal class 4–5 (max freq 80) ⇒ L = 4, h = 1, f₁ = 80, f₀ = 70, f₂ = 60.",
          en: "Step 1: Identify modal parameters.",
        },
        latex:
          "\\begin{gathered} L = 4,\\; h = 1 \\\\ f_1 = 80,\\; f_0 = 70,\\; f_2 = 60 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: बहुलक सूत्राने गणना करा.",
          semi: "Step 2: 4 + [(80−70)/(160−70−60)] × 1 = 4 + 10/30 = 4.33%.",
          en: "Step 2: Evaluate Mode.",
        },
        latex:
          "\\begin{gathered} \\text{Mode} = 4 + \\frac{80 - 70}{160 - 70 - 60} \\times 1 \\\\ = 4 + \\frac{10}{30} = 4.33\\% \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Mode} \\approx 4.33\\%",
  },
  {
    id: "ps63-q2",
    code: "PS 6.3 Q2",
    category: "set63",
    marks: 3,
    presetMode: "mode_peak",
    presetSample: 2,
    prompt: {
      mr: "सरावसंच 6.3 (२): काही कुटुंबांच्या मासिक वीजवापराचे (युनिट) बहुलक काढा.",
      semi: "Practice Set 6.3 Q2: Monthly electricity used (Units) by families. Find the Mode.",
      en: "PS 6.3 Q2: Find the mode for monthly electricity consumption.",
    },
    statementLatex:
      "\\begin{gathered} 0\\text{-}20(13),\\; 20\\text{-}40(50),\\; 40\\text{-}60(70) \\\\ 60\\text{-}80(100),\\; 80\\text{-}100(80),\\; 100\\text{-}120(17) \\end{gathered}",
    tableData: {
      headers: ["Units", "Families fᵢ", "Role"],
      rows: [
        ["0–20", 13, "—"],
        ["20–40", 50, "—"],
        ["40–60", 70, "f₀"],
        ["60–80", 100, "f₁ (Modal)"],
        ["80–100", 80, "f₂"],
        ["100–120", 17, "—"],
      ],
      totals: ["L = 60", "h = 20", "Max f₁ = 100"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: सर्वाधिक वारंवारता 100 असल्याने बहुलक वर्ग 60–80 (L=60, h=20).",
          semi: "Step 1: Modal class 60–80 ⇒ L = 60, h = 20, f₁ = 100, f₀ = 70, f₂ = 80.",
          en: "Step 1: Set modal parameters.",
        },
        latex:
          "\\begin{gathered} L = 60,\\; h = 20 \\\\ f_1 = 100,\\; f_0 = 70,\\; f_2 = 80 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: बहुलक काढा.",
          semi: "Step 2: 60 + [(100−70)/(200−70−80)] × 20 = 60 + (30/50)×20 = 72.",
          en: "Step 2: Calculate final Mode.",
        },
        latex:
          "\\begin{gathered} \\text{Mode} = 60 + \\frac{30}{50} \\times 20 \\\\ = 60 + 12 = 72 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Mode} = 72\\text{ units}",
  },
  {
    id: "ps63-q3",
    code: "PS 6.3 Q3",
    category: "set63",
    marks: 3,
    presetMode: "mode_peak",
    presetSample: 0,
    prompt: {
      mr: "सरावसंच 6.3 (३): चहाच्या 100 हॉटेलांना पुरवलेल्या दुधाचे (लिटर) बहुलक काढा.",
      semi: "Practice Set 6.3 Q3: Supply of milk (Litre) to 100 hotels. Find the Mode.",
      en: "PS 6.3 Q3: Find the modal milk supply to 100 hotels.",
    },
    statementLatex:
      "\\begin{gathered} 1\\text{-}3(7),\\; 3\\text{-}5(5),\\; 5\\text{-}7(15) \\\\ 7\\text{-}9(20),\\; 9\\text{-}11(35),\\; 11\\text{-}13(18) \\end{gathered}",
    tableData: {
      headers: ["Milk (L)", "Hotels fᵢ", "Role"],
      rows: [
        ["1–3", 7, "—"],
        ["3–5", 5, "—"],
        ["5–7", 15, "—"],
        ["7–9", 20, "f₀"],
        ["9–11", 35, "f₁ (Modal)"],
        ["11–13", 18, "f₂"],
      ],
      totals: ["L = 9", "h = 2", "Max f₁ = 35"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: सर्वाधिक वारंवारता 35 असलेला वर्ग 9–11 (L=9, h=2, f₁=35, f₀=20, f₂=18).",
          semi: "Step 1: Modal class 9–11 ⇒ L = 9, h = 2, f₁ = 35, f₀ = 20, f₂ = 18.",
          en: "Step 1: Set modal parameters.",
        },
        latex:
          "\\begin{gathered} L = 9,\\; h = 2 \\\\ f_1 = 35,\\; f_0 = 20,\\; f_2 = 18 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: सूत्राने गणना करा.",
          semi: "Step 2: 9 + [(35−20)/(70−20−18)] × 2 = 9 + (15/32)×2 = 9 + 0.9375.",
          en: "Step 2: Evaluate Mode.",
        },
        latex:
          "\\begin{gathered} \\text{Mode} = 9 + \\frac{15}{32} \\times 2 \\\\ = 9 + 0.9375 = 9.9375 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Mode} = 9.9375 \\approx 9.94\\text{ litres}",
  },
  {
    id: "ps63-q4",
    code: "PS 6.3 Q4",
    category: "set63",
    marks: 4,
    presetMode: "mode_peak",
    presetSample: 0,
    prompt: {
      mr: "सरावसंच 6.3 (४): एका आठवड्यात उपचार घेणाऱ्या 200 रुग्णांच्या वयाचे बहुलक काढा (टीप: '5 पेक्षा कमी' आणि खंडित वर्ग सलग करून).",
      semi: "Practice Set 6.3 Q4: Ages of 200 patients ('Less than 5, 5–9, 10–14...'). Standardize to continuous classes and find Mode!",
      en: "PS 6.3 Q4: Convert open/inclusive classes to continuous boundaries and find modal age.",
    },
    statementLatex:
      "\\begin{gathered} <5(38),\\; 5\\text{-}9(32),\\; 10\\text{-}14(50) \\\\ 15\\text{-}19(36),\\; 20\\text{-}24(24),\\; 25\\text{-}29(20) \\end{gathered}",
    tableData: {
      headers: ["Given Age", "Continuous", "Patients fᵢ", "Role"],
      rows: [
        ["Less than 5", "0–4.5", 38, "—"],
        ["5–9", "4.5–9.5", 32, "f₀"],
        ["10–14", "9.5–14.5", 50, "f₁ (Modal)"],
        ["15–19", "14.5–19.5", 36, "f₂"],
        ["20–24", "19.5–24.5", 24, "—"],
        ["25–29", "24.5–29.5", 20, "—"],
      ],
      totals: ["Total = 200", "h = 5", "L = 9.5", "Max f₁ = 50"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: 5–9 व 10–14 या वर्गांना सलग (±0.5) केल्यास 4.5–9.5 आणि 9.5–14.5 वर्ग मिळतात; सर्वाधिक रुग्ण 50 असल्याने बहुलक वर्ग 9.5–14.5.",
          semi: "Step 1: Make classes continuous (±0.5) ⇒ modal class 10–14 becomes 9.5–14.5! Thus L = 9.5, h = 5, f₁ = 50, f₀ = 32, f₂ = 36.",
          en: "Step 1: Convert inclusive classes; modal class is 9.5–14.5.",
        },
        latex:
          "\\begin{gathered} L = 9.5,\\; h = 5 \\\\ f_1 = 50,\\; f_0 = 32,\\; f_2 = 36 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: बहुलक सूत्रात किमती ठेवा.",
          semi: "Step 2: 9.5 + [(50−32)/(100−32−36)] × 5 = 9.5 + (18/32)×5 = 9.5 + 2.8125.",
          en: "Step 2: Calculate final Mode.",
        },
        latex:
          "\\begin{gathered} \\text{Mode} = 9.5 + \\frac{18}{32} \\times 5 \\\\ = 9.5 + 2.8125 = 12.3125 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Mode} = 12.3125 \\approx 12.31\\text{ years}",
  },
];

export const STATS_M2_QUIZ: StatsQuizQuestion[] = [
  {
    id: "st-m2-q1",
    question: {
      mr: "हॉटेलच्या जेवणाच्या दरांमध्ये ₹40–₹100 सोबत एक ₹500 चे हॉटेल असल्यास मध्य व मध्यकापैकी कोणता आकडा खरा मध्यम दर दर्शवेल?",
      semi: "In hotel prices ₹40..₹100 plus one ₹500 outlier, which measure gives a realistic middle budget?",
      en: "Why did students pick Median over Mean in the hotel meal prices example (p. 139)?",
    },
    options: [
      { mr: "मध्य (₹113)", semi: "Mean (₹113)", en: "Mean (₹113)" },
      { mr: "मध्यक (₹70–₹80)", semi: "Median (₹70–₹80)", en: "Median (₹70–₹80)" },
      { mr: "दोन्ही सारखेच", semi: "Both are identical", en: "Both are equal" },
      { mr: "एकही नाही", semi: "Neither", en: "Neither" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "₹500 सारख्या एका मोठ्या अपवादाने मध्य (₹113) वर ओढला जातो, तर मध्यक मधल्या हॉटेलांचे (₹70–₹80) खरे प्रतिनिधित्व करतो.",
      semi: "Outliers pull Mean up to ₹113, whereas Median stays anchored on the genuine center rates ₹70–80.",
      en: "Median ignores extreme outliers.",
    },
  },
  {
    id: "st-m2-q2",
    question: {
      mr: "200–209 आणि 210–219 हे वर्ग सलग (Continuous) केल्यास पहिला वर्ग कोणता बनेल?",
      semi: "When inclusive classes 200–209 and 210–219 are made continuous, 200–209 becomes:",
      en: "Continuous boundary of 200–209 (followed by 210–219):",
    },
    options: [
      { mr: "199.5–209.5", semi: "199.5–209.5", en: "199.5–209.5" },
      { mr: "200–210", semi: "200–210", en: "200–210" },
      { mr: "200.5–209.5", semi: "200.5–209.5", en: "200.5–209.5" },
      { mr: "199–210", semi: "199–210", en: "199–210" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "खालच्या मर्यादेतून 0.5 वजा (200 − 0.5 = 199.5) व वरच्या मर्यादेत 0.5 मिळवल्यास (209 + 0.5 = 209.5) सलग वर्ग मिळतो.",
      semi: "Subtract 0.5 from lower limit and add 0.5 to upper limit: 199.5–209.5!",
      en: "Lower − 0.5 to Upper + 0.5 gives 199.5–209.5.",
    },
  },
  {
    id: "st-m2-q3",
    question: {
      mr: "मध्यक सूत्रात 'cf' म्हणजे कशाची संचयी वारंवारता असते?",
      semi: "In the Median formula, what does 'cf' represent?",
      en: "In Median = L + [(N/2 − cf)/f] × h, 'cf' stands for:",
    },
    options: [
      { mr: "मध्यक वर्गाची", semi: "Cumulative freq of median class", en: "cf of median class" },
      { mr: "मध्यक वर्गाच्या आधीच्या वर्गाची", semi: "Cumulative freq of class preceding median class", en: "cf of class preceding median class" },
      { mr: "शेवटच्या वर्गाची", semi: "Total frequency N", en: "Total N" },
      { mr: "बहुलक वर्गाची", semi: "Frequency of modal class", en: "Modal frequency" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "cf म्हणजे नेहमी मध्यक वर्गाच्या अगोदरच्या वर्गाची 'पेक्षा कमी संचयी वारंवारता' असते.",
      semi: "cf is always the cumulative frequency of the class strictly preceding the median class!",
      en: "cf is the cumulative frequency just prior to the median class.",
    },
  },
  {
    id: "st-m2-q4",
    question: {
      mr: "बचत गटाला तयार केलेल्या खडूंपैकी कोणत्या रंगाला सर्वाधिक मागणी आहे हे ठरवण्यासाठी काय काढाल? (पान १५०)",
      semi: "To know which colour of chalk has maximum demand (p. 150), a bachat group uses:",
      en: "Which measure helps a producer find the most demanded chalk colour (p. 150)?",
    },
    options: [
      { mr: "मध्य (Mean)", semi: "Mean", en: "Mean" },
      { mr: "मध्यक (Median)", semi: "Median", en: "Median" },
      { mr: "बहुलक (Mode)", semi: "Mode", en: "Mode" },
      { mr: "संचयी वारंवारता", semi: "Cumulative frequency", en: "Cumulative frequency" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "सर्वाधिक मागणी असलेला/पुनरावृत्ती होणारा रंग शोधण्यासाठी बहुलक (Mode) वापरतात.",
      semi: "Maximum demand or most popular item is determined by Mode!",
      en: "Mode captures the most frequent/demanded category.",
    },
  },
  {
    id: "st-m2-q5",
    question: {
      mr: "PS 6.3 Q4 मध्ये वर्ग 10–14 ची वारंवारता सर्वाधिक (50) असल्यास सलग बहुलक वर्गाची खालची मर्यादा L किती?",
      semi: "In PS 6.3 Q4 (classes <5, 5–9, 10–14, 15–19...), what is L for modal class 10–14?",
      en: "For inclusive modal class 10–14 in PS 6.3 Q4, continuous lower limit L equals:",
    },
    options: [
      { mr: "10", semi: "10", en: "10" },
      { mr: "9.5", semi: "9.5", en: "9.5" },
      { mr: "14.5", semi: "14.5", en: "14.5" },
      { mr: "9", semi: "9", en: "9" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "9–10 मध्ये 1 चा फरक असल्याने 10 − 0.5 = 9.5 ही सलग खालची मर्यादा L घेणे आवश्यक आहे.",
      semi: "Make 10–14 continuous first: 9.5–14.5, so L = 9.5!",
      en: "Continuous class 9.5–14.5 gives L = 9.5.",
    },
  },
];
