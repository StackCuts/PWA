import type { LocalizedText } from "@/lib/i18n";
import type { StatsQuizQuestion, StatsTableData } from "@/data/chapters/statistics";

export type StatsM3Mode =
  | "histogram_krink"
  | "polygon_with_bars"
  | "polygon_direct"
  | "polygon_reader";

export interface StatsM3ConceptStep {
  id: string;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
  linkedMode?: StatsM3Mode;
}

export interface StatsM3Problem {
  id: string;
  code: string;
  category: "set64" | "set65" | "examples";
  marks: 3 | 4;
  presetMode: StatsM3Mode;
  presetIdx: number;
  prompt: LocalizedText;
  statementLatex: string;
  tableData?: StatsTableData;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const STATS_M3_CONCEPTS: StatsM3ConceptStep[] = [
  {
    id: "stats-m3-c1",
    title: {
      mr: "१. आयतालेख (Histogram) व अक्षसंकोच खूण (Krink Mark ~)",
      semi: "1. Continuous Histogram Bars & Krink Mark (~) on X-Axis",
      en: "1. Histograms & Krink Mark Origin Contraction (pp. 152–153)",
    },
    formula:
      "\\begin{gathered} \\text{Extended Continuous} \\\\ \\text{Krink } (\\sim) \\text{ from } 0 \\to L_1 \\\\ \\text{Contiguous bars, width } h \\end{gathered}",
    explanation: {
      mr: "आयतालेख काढण्यासाठी सर्व वर्ग प्रथम सलग (Extended continuous ±0.5) करणे गरजेचे आहे. जर पहिला वर्ग शून्यापासून दूर असेल (उदा. 7.5 किंवा 135), तर आरंभबिंदू (0) व पहिल्या वर्गादरम्यान 'अक्षसंकोच खूण (~)' देतात — म्हणजे त्या दरम्यान कोणतीही निरीक्षणे नाहीत.",
      semi: "Make discrete classes continuous (±0.5) first so rectangles touch side-by-side. Whenever the first interval starts far from 0 (e.g., 7.5 or 135), draw a Krink mark (~) near the origin to fold unused axis space cleanly.",
      en: "Use continuous intervals along X-axis and a Krink mark (~) whenever the first boundary starts away from zero.",
    },
    linkedMode: "histogram_krink",
  },
  {
    id: "stats-m3-c2",
    title: {
      mr: "२. आयतालेखावरून वारंवारता बहुभुज (Polygon With Histogram)",
      semi: "2. Frequency Polygon Drawn With a Histogram (Fig. 6.2)",
      en: "2. Drawing Frequency Polygons Using Histogram Bars (p. 154)",
    },
    formula:
      "\\begin{gathered} \\text{Top midpoint of every bar} \\\\ +\\; 2\\text{ zero-height flanking bins} \\\\ \\Rightarrow \\text{Closed polygonal loop} \\end{gathered}",
    explanation: {
      mr: "आयतालेखातील प्रत्येक स्तंभाच्या वरच्या बाजूचा मध्यबिंदू खूण करा. त्याआधी एक व शेवटी एक शून्य उंचीचा कल्पित वर्ग घेऊन त्यांचे मध्यबिंदू X-अक्षावर घ्या. हे सर्व बिंदू क्रमाने रेषाखंडांनी जोडल्यास बंदिस्त 'वारंवारता बहुभुज' मिळतो!",
      semi: "Mark the top-center midpoint of each bar, then extend to two imagined zero-height bars (preceding first & succeeding last) on the X-axis. Joining them sequentially creates the closed Frequency Polygon.",
      en: "Connect upper bar midpoints sequentially and anchor both ends down to zero-height flanking class marks on the X-axis.",
    },
    linkedMode: "polygon_with_bars",
  },
  {
    id: "stats-m3-c3",
    title: {
      mr: "३. आयतालेखाशिवाय बहुभुज — (वर्गमध्य xᵢ, वारंवारता fᵢ) निर्देशक",
      semi: "3. Direct Polygon Without Bars: Plotting Coordinates (xᵢ, fᵢ)",
      en: "3. Plotting (Class Mark, Frequency) Coordinates Directly (p. 154)",
    },
    formula:
      "\\begin{gathered} \\text{Plot } (x_i, f_i) \\text{ directly} \\\\ \\text{Left zero: } (x_1 - h,\\; 0) \\\\ \\text{Right zero: } (x_n + h,\\; 0) \\end{gathered}",
    explanation: {
      mr: "आयतालेख न काढता प्रत्येक वर्गाचा वर्गमध्य xᵢ व वारंवारता fᵢ यांचा निर्देशक (xᵢ, fᵢ) थेट आलेख कागदावर स्थापन करतात. उदा. 8–9 (सलग 7.5–9.5) साठी (8.5, 20). सुरुवातीला व शेवटी 0 वारंवारतेचे दोघा बाजूंचे वर्गमध्य (6.5, 0) व (18.5, 0) जोडतात.",
      semi: "Skip bars completely: prepare a coordinate column (xᵢ, fᵢ), prepend a zero-frequency class (x₁−h, 0), append (xₙ+h, 0), plot all points, and join cleanly with straight segments.",
      en: "Plot (xᵢ, fᵢ) points directly including flanking zero-frequency class marks on the X-axis.",
    },
    linkedMode: "polygon_direct",
  },
  {
    id: "stats-m3-c4",
    title: {
      mr: "४. दिलेला वारंवारता बहुभुज वाचणे (Fig 6.4 & Fig 6.6 Reader)",
      semi: "4. Reading a Given Frequency Polygon (xᵢ ↔ Class Limits)",
      en: "4. Interpreting Coordinates From a Frequency Polygon (pp. 155–157)",
    },
    formula:
      "\\begin{gathered} \\text{Point } (x_i, f_i) \\\\ x_i:\\text{Class Mark},\\; f_i:\\text{Freq} \\\\ \\text{Limits} = x_i \\pm \\frac{h}{2} \\end{gathered}",
    explanation: {
      mr: "बहुभुजावरील (x, y) बिंदूमध्ये x हा वर्गमध्य असतो तर y ही त्या वर्गाची वारंवारता असते! वर्ग रुंदी h असल्यास वर्ग मर्यादा x − h/2 ते x + h/2 मिळतात. ज्या बिंदूंचा y = 0 आहे त्या वर्गांची वारंवारता शून्य असते.",
      semi: "Each vertex (x, y) on a frequency polygon gives Class Mark x and Frequency y! Recover class boundaries via x ± h/2. Vertices touching the X-axis (y = 0) identify the flanking zero-frequency classes.",
      en: "Read class mark from X and frequency from Y; recover class bounds using x ± h/2.",
    },
    linkedMode: "polygon_reader",
  },
];

export const STATS_M3_PROBLEMS: StatsM3Problem[] = [
  // ========= PRACTICE SET 6.4 (Q1–Q4, p. 153) =========
  {
    id: "ps64-q1",
    code: "PS 6.4 Q1",
    category: "set64",
    marks: 3,
    presetMode: "histogram_krink",
    presetIdx: 1,
    prompt: {
      mr: "सरावसंच 6.4 (१): विद्यार्थ्यांची उंची (सेमी) व विद्यार्थी संख्येचा आयतालेख काढा.",
      semi: "Practice Set 6.4 Q1: Heights of students (cm) and number of students. Draw a Histogram.",
      en: "PS 6.4 Q1: Draw a histogram for heights of 40 students.",
    },
    statementLatex:
      "\\begin{gathered} 135\\text{-}140(4),\\; 140\\text{-}145(12) \\\\ 145\\text{-}150(16),\\; 150\\text{-}155(8) \\end{gathered}",
    tableData: {
      headers: ["Height (cm)", "Continuous?", "Students fᵢ", "Bar Height"],
      rows: [
        ["135–140", "Already continuous", 4, "4 units"],
        ["140–145", "Already continuous", 12, "12 units"],
        ["145–150", "Already continuous", 16, "16 units (Max)"],
        ["150–155", "Already continuous", 8, "8 units"],
      ],
      totals: ["Krink (~)", "0 to 135", "Scale X: 1cm=5cm", "Scale Y: 1cm=2"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्ग आधीच सलग आहेत (135–140, 140–145...). पहिला वर्ग 135 पासून सुरू होत असल्याने X-अक्षावर शून्याजवळ अक्षसंकोच खूण (~) द्या.",
          semi: "Step 1: Classes are already continuous! Since 135 starts far from 0, place a Krink mark (~) near origin on X-axis.",
          en: "Step 1: Add Krink (~) between 0 and 135 on X-axis.",
        },
        latex:
          "\\begin{gathered} \\text{X-axis: } 1\\text{ cm} = 5\\text{ cm height} \\\\ \\text{Y-axis: } 1\\text{ cm} = 2\\text{ students} \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: प्रत्येक वर्गावर वारंवारतेइतक्या उंचीचे लगतचे आयत काढा (कमाल उंची 145–150 वर 16).",
          semi: "Step 2: Draw contiguous rectangles at bases 135–140 (4), 140–145 (12), 145–150 (16), 150–155 (8).",
          en: "Step 2: Erect touching bars of heights 4, 12, 16, and 8.",
        },
        latex:
          "\\begin{gathered} \\text{Heights: } 4,\\; 12,\\; 16,\\; 8 \\\\ \\text{Krink } (\\sim) \\text{ before } 135 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Histogram with Krink } (\\sim) \\\\ \\text{Classes: } [135\\text{-}155] \\end{gathered}",
  },
  {
    id: "ps64-q2",
    code: "PS 6.4 Q2",
    category: "set64",
    marks: 4,
    presetMode: "histogram_krink",
    presetIdx: 2,
    prompt: {
      mr: "सरावसंच 6.4 (२): ज्वारीचे एकरी उत्पन्न (क्विंटल) व शेतकरी संख्येचा आयतालेख काढा (खंडित वर्ग सलग करून).",
      semi: "Practice Set 6.4 Q2: Yield of jowar per acre (quintal) and farmers. Make classes continuous (±0.5) and draw Histogram.",
      en: "PS 6.4 Q2: Make jowar yield classes continuous (±0.5) and draw a Histogram.",
    },
    statementLatex:
      "\\begin{gathered} 2\\text{-}3(30),\\; 4\\text{-}5(50),\\; 6\\text{-}7(55) \\\\ 8\\text{-}9(40),\\; 10\\text{-}11(20) \\end{gathered}",
    tableData: {
      headers: ["Given Yield", "Continuous Class", "Farmers fᵢ"],
      rows: [
        ["2–3", "1.5–3.5", 30],
        ["4–5", "3.5–5.5", 50],
        ["6–7", "5.5–7.5", 55],
        ["8–9", "7.5–9.5", 40],
        ["10–11", "9.5–11.5", 20],
      ],
      totals: ["Krink (~)", "0 to 1.5", "Y: 1cm = 10 farmers"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्ग खंडित (3 आणि 4 मध्ये 1 चे अंतर) आहेत, म्हणून ±0.5 ने सलग वर्ग 1.5–3.5, 3.5–5.5... तयार करा.",
          semi: "Step 1: Inclusive gap is 1 ⇒ convert classes by ±0.5 to 1.5–3.5, 3.5–5.5, 5.5–7.5, 7.5–9.5, 9.5–11.5.",
          en: "Step 1: Extend limits by ±0.5 so boundaries touch.",
        },
        latex:
          "\\begin{gathered} 1.5\\text{-}3.5,\\; 3.5\\text{-}5.5,\\; 5.5\\text{-}7.5 \\\\ 7.5\\text{-}9.5,\\; 9.5\\text{-}11.5 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: X-अक्षावर Krink (~) देऊन 1.5 ते 11.5 पर्यंत 30, 50, 55, 40, 20 उंचीचे स्तंभ काढा.",
          semi: "Step 2: Draw Krink (~) before 1.5; erect contiguous bars of heights 30, 50, 55, 40, 20.",
          en: "Step 2: Draw bars with Krink mark (~) on X-axis.",
        },
        latex:
          "\\begin{gathered} \\text{X: } 1\\text{ cm}=2\\text{ qtl} \\\\ \\text{Y: } 1\\text{ cm}=10\\text{ farmers} \\\\ \\text{Krink } (\\sim): 0 \\text{ to } 1.5 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Continuous } [1.5\\text{-}11.5] \\\\ \\text{with Krink } (\\sim) \\end{gathered}",
  },
  {
    id: "ps64-q3",
    code: "PS 6.4 Q3",
    category: "set64",
    marks: 3,
    presetMode: "histogram_krink",
    presetIdx: 3,
    prompt: {
      mr: "सरावसंच 6.4 (३): 210 कुटुंबांची वार्षिक गुंतवणूक (हजार रुपये) आयतालेखाद्वारे दर्शवा.",
      semi: "Practice Set 6.4 Q3: Annual investment (Thousand ₹) of 210 families. Present as a Histogram.",
      en: "PS 6.4 Q3: Draw a histogram for annual investments of 210 families.",
    },
    statementLatex:
      "\\begin{gathered} 10\\text{-}15(30),\\; 15\\text{-}20(50),\\; 20\\text{-}25(60) \\\\ 25\\text{-}30(55),\\; 30\\text{-}35(15) \\end{gathered}",
    tableData: {
      headers: ["Investment (₹k)", "Continuous?", "Families fᵢ"],
      rows: [
        ["10–15", "Yes", 30],
        ["15–20", "Yes", 50],
        ["20–25", "Yes", 60],
        ["25–30", "Yes", 55],
        ["30–35", "Yes", 15],
      ],
      totals: ["Total = 210", "Krink 0 to 10", "Scale Y: 1cm = 10"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्ग आधीच सलग आहेत; पहिला वर्ग 10 असल्याने X-अक्षावर 0 ते 10 दरम्यान अक्षसंकोच खूण (~) द्या.",
          semi: "Step 1: Classes are continuous; place Krink (~) between 0 and 10 on X-axis.",
          en: "Step 1: Mark X-axis with Krink (~) before 10.",
        },
        latex:
          "\\begin{gathered} \\text{X: } 1\\text{ cm} = \\text{Rs. } 5\\text{k} \\\\ \\text{Y: } 1\\text{ cm} = 10\\text{ families} \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: स्तंभांची उंची 30, 50, 60 (कमाल), 55 आणि 15 काढा.",
          semi: "Step 2: Erect bars for 10–15 (30), 15–20 (50), 20–25 (60), 25–30 (55), 30–35 (15).",
          en: "Step 2: Draw all 5 continuous bars.",
        },
        latex: "\\begin{gathered} \\text{Peak bar: } 20\\text{-}25 \\text{ (60 families)} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Histogram } [10\\text{-}35] \\\\ \\text{with Krink } (\\sim) \\end{gathered}",
  },
  {
    id: "ps64-q4",
    code: "PS 6.4 Q4",
    category: "set64",
    marks: 3,
    presetMode: "histogram_krink",
    presetIdx: 4,
    prompt: {
      mr: "सरावसंच 6.4 (४): परीक्षेच्या तयारीसाठी विद्यार्थ्यांनी दिलेला वेळ (मिनिटांत) आयतालेखाद्वारे दर्शवा.",
      semi: "Practice Set 6.4 Q4: Time allotted (minutes) for exam preparation by students. Draw Histogram.",
      en: "PS 6.4 Q4: Draw a histogram for exam study time (60–160 mins).",
    },
    statementLatex:
      "\\begin{gathered} 60\\text{-}80(14),\\; 80\\text{-}100(20),\\; 100\\text{-}120(24) \\\\ 120\\text{-}140(22),\\; 140\\text{-}160(16) \\end{gathered}",
    tableData: {
      headers: ["Time (min)", "Continuous?", "Students fᵢ"],
      rows: [
        ["60–80", "Yes", 14],
        ["80–100", "Yes", 20],
        ["100–120", "Yes", 24],
        ["120–140", "Yes", 22],
        ["140–160", "Yes", 16],
      ],
      totals: ["Krink 0 to 60", "X: 1cm=20 min", "Y: 1cm=4"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: सलग वर्ग 60 पासून सुरू होत असल्याने X-अक्षावर 0 ते 60 मध्ये Krink (~) खूण द्या.",
          semi: "Step 1: Add Krink (~) between 0 and 60 on X-axis; Scale X: 1cm = 20 min, Y: 1cm = 4 students.",
          en: "Step 1: Place Krink (~) before 60.",
        },
        latex:
          "\\begin{gathered} \\text{X: } 1\\text{ cm}=20\\text{ min} \\\\ \\text{Y: } 1\\text{ cm}=4\\text{ students} \\\\ \\text{Krink } (\\sim) \\text{ before } 60 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: सर्व ५ वर्गांवर 14, 20, 24, 22, 16 उंचीचे आयत काढा.",
          semi: "Step 2: Draw touching rectangles of heights 14, 20, 24, 22, 16.",
          en: "Step 2: Draw contiguous bars.",
        },
        latex:
          "\\begin{gathered} \\text{Peak: } 100\\text{-}120 \\\\ \\text{(24 students)} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Histogram } [60\\text{-}160] \\\\ \\text{with Krink } (\\sim) \\end{gathered}",
  },

  // ========= PRACTICE SET 6.5 (Q1–Q3, p. 157) =========
  {
    id: "ps65-q1",
    code: "PS 6.5 Q1",
    category: "set65",
    marks: 4,
    presetMode: "polygon_reader",
    presetIdx: 1,
    prompt: {
      mr: "सरावसंच 6.5 (१) — आकृती 6.6 वाचन: दिलेल्या वारंवारता बहुभुजावरून (Marks vs Students) सर्व ५ उपप्रश्नांची उत्तरे द्या.",
      semi: "Practice Set 6.5 Q1 (Fig. 6.6): Observe the Frequency Polygon (Marks vs Students; Marathi scale 1cm=10 marks, 1cm=10 students) and answer all 5 questions.",
      en: "PS 6.5 Q1 (Fig. 6.6): Read the given frequency polygon and answer parts (1)–(5).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Points: } (25,0),(35,20),(45,40) \\\\ (55,50),(65,60),(75,35),(85,15),(95,0) \\end{gathered}",
    tableData: {
      headers: ["Marks Class", "Class Mark xᵢ", "Students fᵢ", "Vertex (xᵢ, fᵢ)"],
      rows: [
        ["20–30", 25, 0, "(25, 0)"],
        ["30–40", 35, 20, "(35, 20)"],
        ["40–50", 45, 40, "(45, 40)"],
        ["50–60", 55, 50, "(55, 50)"],
        ["60–70", 65, 60, "(65, 60) Max"],
        ["70–80", 75, 35, "(75, 35)"],
        ["80–90", 85, 15, "(85, 15)"],
        ["90–100", 95, 0, "(95, 0)"],
      ],
      totals: ["Sub-Q (1)..(5)", "Width h = 10", "Peak = 60", "Zeroes: 20-30, 90-100"],
    },
    steps: [
      {
        hint: {
          mr: "(1) सर्वाधिक विद्यार्थी असलेला वर्ग आणि (2) शून्य वारंवारतेचे वर्ग:",
          semi: "(1) Max students class: vertex (65, 60) ⇒ class 60–70. (2) Zero freq vertices (25,0) & (95,0) ⇒ 20–30 and 90–100.",
          en: "(1) Max students in 60–70; (2) Zero frequency in 20–30 and 90–100.",
        },
        latex:
          "\\begin{gathered} \\text{(1) Peak } (65, 60) \\Rightarrow 60\\text{-}70 \\\\ \\text{(2) Zero: } 20\\text{-}30 \\text{ and } 90\\text{-}100 \\end{gathered}",
      },
      {
        hint: {
          mr: "(3) 50 विद्यार्थ्यांच्या वर्गाचा वर्गमध्य, (4) 85 वर्गमध्याच्या मर्यादा, (5) 80–90 मधील विद्यार्थी:",
          semi: "(3) At y=50, x=55. (4) Around x=85 (h=10): Lower=80, Upper=90. (5) At class 80–90 (x=85): y=15 students.",
          en: "(3) Mark 55; (4) Limits 80 and 90; (5) 15 students.",
        },
        latex:
          "\\begin{gathered} \\text{(3) Class mark } = 55 \\\\ \\text{(4) } L=80,\\; U=90 \\\\ \\text{(5) } 80\\text{-}90 \\Rightarrow 15\\text{ students} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{(1) } 60\\text{-}70 \\quad \\text{(2) } 20\\text{-}30,\\; 90\\text{-}100 \\\\ \\text{(3) } 55 \\quad \\text{(4) } 80,\\; 90 \\quad \\text{(5) } 15 \\end{gathered}",
  },
  {
    id: "ps65-q2",
    code: "PS 6.5 Q2",
    category: "set65",
    marks: 3,
    presetMode: "polygon_direct",
    presetIdx: 1,
    prompt: {
      mr: "सरावसंच 6.5 (२): कुटुंबांची वीज बिले (रुपये) व कुटुंब संख्येचा वारंवारता बहुभुज काढा.",
      semi: "Practice Set 6.5 Q2: Electricity bill (₹) vs number of families. Prepare (xᵢ, fᵢ) coordinate table and draw Frequency Polygon.",
      en: "PS 6.5 Q2: Plot a frequency polygon for electricity bills of families.",
    },
    statementLatex:
      "\\begin{gathered} 0\\text{-}200(240),\\; 200\\text{-}400(300) \\\\ 400\\text{-}600(450),\\; 600\\text{-}800(350) \\\\ 800\\text{-}1000(160) \\end{gathered}",
    tableData: {
      headers: ["Bill (₹)", "Class Mark xᵢ", "Families fᵢ", "Coordinate"],
      rows: [
        ["−200–0 (flank)", -100, 0, "(−100, 0)"],
        ["0–200", 100, 240, "(100, 240)"],
        ["200–400", 300, 300, "(300, 300)"],
        ["400–600", 500, 450, "(500, 450)"],
        ["600–800", 700, 350, "(700, 350)"],
        ["800–1000", 900, 160, "(900, 160)"],
        ["1000–1200 (flank)", 1100, 0, "(1100, 0)"],
      ],
      totals: ["Scale X: 1cm=200", "Scale Y: 1cm=50", "Peak: (500,450)", "7 Points"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: प्रत्येक वर्गाचा वर्गमध्य (100, 300, 500, 700, 900) व दोन्ही टोकांना शून्य-वारंवारता बिंदू (−100, 0) व (1100, 0) घ्या.",
          semi: "Step 1: Compute xᵢ = 100..900 and add flanking zero-frequency marks (−100, 0) & (1100, 0).",
          en: "Step 1: List coordinates including (−100, 0) and (1100, 0).",
        },
        latex:
          "\\begin{gathered} (-100,0),(100,240),(300,300) \\\\ (500,450),(700,350),(900,160),(1100,0) \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: आलेखावर बिंदू स्थापन करून क्रमाने रेषाखंडांनी बंदिस्त बहुभुज जोडा.",
          semi: "Step 2: Plot points with X: 1cm=₹200, Y: 1cm=50 families and join sequentially.",
          en: "Step 2: Join all 7 points cleanly.",
        },
        latex:
          "\\begin{gathered} \\text{Closed polygon peaked} \\\\ \\text{at } (500, 450) \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Polygon vertices:} \\\\ (-100,0)\\ldots(500,450)\\ldots(1100,0) \\end{gathered}",
  },
  {
    id: "ps65-q3",
    code: "PS 6.5 Q3",
    category: "set65",
    marks: 3,
    presetMode: "polygon_direct",
    presetIdx: 2,
    prompt: {
      mr: "सरावसंच 6.5 (३): विद्यार्थ्यांच्या निकालाची टक्केवारी व विद्यार्थी संख्येचा वारंवारता बहुभुज काढा.",
      semi: "Practice Set 6.5 Q3: Result percentages and student counts. Find coordinates (xᵢ, fᵢ) and draw Frequency Polygon.",
      en: "PS 6.5 Q3: Draw a frequency polygon for student exam result percentages.",
    },
    statementLatex:
      "\\begin{gathered} 30\\text{-}40(7),\\; 40\\text{-}50(33),\\; 50\\text{-}60(45) \\\\ 60\\text{-}70(65),\\; 70\\text{-}80(47) \\\\ 80\\text{-}90(18),\\; 90\\text{-}100(5) \\end{gathered}",
    tableData: {
      headers: ["Result %", "Class Mark xᵢ", "Students fᵢ", "Coordinate"],
      rows: [
        ["20–30 (flank)", 25, 0, "(25, 0)"],
        ["30–40", 35, 7, "(35, 7)"],
        ["40–50", 45, 33, "(45, 33)"],
        ["50–60", 55, 45, "(55, 45)"],
        ["60–70", 65, 65, "(65, 65)"],
        ["70–80", 75, 47, "(75, 47)"],
        ["80–90", 85, 18, "(85, 18)"],
        ["90–100", 95, 5, "(95, 5)"],
        ["100–110 (flank)", 105, 0, "(105, 0)"],
      ],
      totals: ["Krink 0 to 25", "X: 1cm=10%", "Y: 1cm=10", "Peak: (65,65)"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गमध्य 35..95 आणि दोन्ही बाजूचे शून्य बिंदू (25, 0) व (105, 0) घ्या (X-अक्षावर 25 आधी Krink ~ खूण).",
          semi: "Step 1: List coordinates (25,0), (35,7)...(95,5), (105,0); put Krink (~) before 25.",
          en: "Step 1: Prepare full coordinate list with Krink (~).",
        },
        latex:
          "\\begin{gathered} (25,0),(35,7),(45,33),(55,45) \\\\ (65,65),(75,47),(85,18),(95,5),(105,0) \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: सर्व बिंदू जोडून बंदिस्त वारंवारता बहुभुज पूर्ण करा.",
          semi: "Step 2: Plot and join sequentially; peak occurs at (65, 65).",
          en: "Step 2: Connect segments cleanly.",
        },
        latex:
          "\\begin{gathered} \\text{Peak } (65, 65), \\\\ \\text{closed at } (25,0)\\text{ and }(105,0) \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Closed polygon:} \\\\ (25,0)\\ldots(65,65)\\ldots(105,0) \\end{gathered}",
  },

  // ========= SOLVED EXAMPLES (pp. 152–156) =========
  {
    id: "ex64-nav",
    code: "NAV Ex. (p.152–154)",
    category: "examples",
    marks: 4,
    presetMode: "polygon_with_bars",
    presetIdx: 0,
    prompt: {
      mr: "पान १५२–१५४: म्युच्युअल फंड्सच्या NAV सारणीवरून (खंडित वर्ग 8–9 ते 16–17) आयतालेख व दोन्ही पद्धतींनी वारंवारता बहुभुज काढा.",
      semi: "Textbook NAV Example (pp. 152–154): Draw Continuous Histogram (Fig. 6.1) + Polygon With Bars (Fig. 6.2) + Direct Polygon (Fig. 6.3).",
      en: "Textbook NAV Ex. (pp. 152–154): Convert NAV classes and build Histogram + Frequency Polygon.",
    },
    statementLatex:
      "\\begin{gathered} 8\\text{-}9(20),\\; 10\\text{-}11(40),\\; 12\\text{-}13(30) \\\\ 14\\text{-}15(25),\\; 16\\text{-}17(15) \\end{gathered}",
    tableData: {
      headers: ["Given", "Continuous", "Class Mark xᵢ", "fᵢ", "Point (xᵢ, fᵢ)"],
      rows: [
        ["6–7 (flank)", "5.5–7.5", 6.5, 0, "(6.5, 0)"],
        ["8–9", "7.5–9.5", 8.5, 20, "(8.5, 20)"],
        ["10–11", "9.5–11.5", 10.5, 40, "(10.5, 40)"],
        ["12–13", "11.5–13.5", 12.5, 30, "(12.5, 30)"],
        ["14–15", "13.5–15.5", 14.5, 25, "(14.5, 25)"],
        ["16–17", "15.5–17.5", 16.5, 15, "(16.5, 15)"],
        ["18–19 (flank)", "17.5–19.5", 18.5, 0, "(18.5, 0)"],
      ],
      totals: ["Scale X: 1cm=₹2", "Scale Y: 1cm=5", "Krink (~)", "7 Points"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्ग ±0.5 ने सलग करून 7.5–9.5 ते 15.5–17.5 स्तंभ Krink (~) सह काढा.",
          semi: "Step 1: Extend limits ±0.5 (7.5–9.5..15.5–17.5) and erect histogram bars with Krink (~).",
          en: "Step 1: Draw extended continuous bars.",
        },
        latex:
          "\\begin{gathered} \\text{Extended: } 7.5\\text{-}9.5\\ldots 15.5\\text{-}17.5 \\\\ \\text{Krink } (\\sim) \\text{ before } 6.5 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: स्तंभांचे वरचे मध्यबिंदू व टोकाचे शून्य (6.5,0) आणि (18.5,0) जोडून बहुभुज पूर्ण करा.",
          semi: "Step 2: Join bar top midpoints (8.5,20)..(16.5,15) and close at (6.5,0) & (18.5,0).",
          en: "Step 2: Connect midpoints and flanking zeroes.",
        },
        latex:
          "\\begin{gathered} (6.5,0) \\to (10.5,40) \\to (18.5,0) \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Closed NAV Polygon:} \\\\ (6.5,0)\\ldots(10.5,40)\\ldots(18.5,0) \\end{gathered}",
  },
  {
    id: "ex65-fig64",
    code: "Solved Ex.1 (Fig.6.4)",
    category: "examples",
    marks: 4,
    presetMode: "polygon_reader",
    presetIdx: 0,
    prompt: {
      mr: "पान १५५–१५६ सो. उदा. (1): आकृती 6.4 मधील वारंवारता बहुभुजावरून सर्व ५ प्रश्नांची उत्तरे लिहा.",
      semi: "Solved Ex. 1 (p. 155, Fig. 6.4): Answer all 5 questions by reading coordinates from the Frequency Polygon.",
      en: "Solved Ex. 1 (Fig. 6.4): Read frequencies and classes from given vertices.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Points: } (5,0),(15,8),(25,14),(35,20) \\\\ (45,16),(55,10),(65,0) \\end{gathered}",
    tableData: {
      headers: ["Class", "Class Mark xᵢ", "Frequency fᵢ", "Point"],
      rows: [
        ["0–10", 5, 0, "(5, 0)"],
        ["10–20", 15, 8, "(15, 8)"],
        ["20–30", 25, 14, "(25, 14)"],
        ["30–40", 35, 20, "(35, 20) Max"],
        ["40–50", 45, 16, "(45, 16)"],
        ["50–60", 55, 10, "(55, 10)"],
        ["60–70", 65, 0, "(65, 0)"],
      ],
      totals: ["(1) 50-60: 10", "(2) f=14: 20-30", "(3) x=55: 50-60", "(4) Max: 30-40"],
    },
    steps: [
      {
        hint: {
          mr: "(1) 50–60 चा वर्गमध्य 55 असल्याने (55, 10) वरून वारंवारता = 10. (2) y=14 साठी x=25 ⇒ वर्ग 20–30.",
          semi: "(1) Class 50–60 has mark 55 ⇒ freq = 10. (2) Freq 14 has x = 25 ⇒ class 20–30. (3) Mark 55 ⇒ 50–60.",
          en: "(1) 10; (2) 20–30; (3) 50–60.",
        },
        latex:
          "\\begin{gathered} \\text{(1) } (55, 10) \\Rightarrow 10 \\\\ \\text{(2) } (25, 14) \\Rightarrow 20\\text{-}30 \\\\ \\text{(3) } 55 \\Rightarrow 50\\text{-}60 \\end{gathered}",
      },
      {
        hint: {
          mr: "(4) कमाल y=20 साठी वर्ग 30–40. (5) y=0 बिंदू (5,0) व (65,0) ⇒ वर्ग 0–10 व 60–70.",
          semi: "(4) Maximum y = 20 at x = 35 ⇒ 30–40. (5) Zero-frequency classes at (5,0) & (65,0) ⇒ 0–10 and 60–70.",
          en: "(4) 30–40; (5) 0–10 and 60–70.",
        },
        latex:
          "\\begin{gathered} \\text{(4) Max: } 30\\text{-}40 \\\\ \\text{(5) Zero: } 0\\text{-}10,\\; 60\\text{-}70 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{(1) } 10 \\quad \\text{(2) } 20\\text{-}30 \\quad \\text{(3) } 50\\text{-}60 \\\\ \\text{(4) } 30\\text{-}40 \\quad \\text{(5) } 0\\text{-}10,\\; 60\\text{-}70 \\end{gathered}",
  },
  {
    id: "ex65-weights",
    code: "Solved Ex.2 (p.156)",
    category: "examples",
    marks: 3,
    presetMode: "polygon_direct",
    presetIdx: 3,
    prompt: {
      mr: "पान १५६ सो. उदा. (2) — आकृती 6.5: मुलांचे वजन (kg) व मुलांची संख्या यांचा वारंवारता बहुभुज काढा.",
      semi: "Solved Ex. 2 (p. 156, Fig. 6.5): Weights of children (kg) and number of children. Find coordinates and plot Frequency Polygon.",
      en: "Solved Ex. 2 (p. 156): Plot frequency polygon for weights of children.",
    },
    statementLatex:
      "\\begin{gathered} 18\\text{-}19(4),\\; 19\\text{-}20(13),\\; 20\\text{-}21(15) \\\\ 21\\text{-}22(19),\\; 22\\text{-}23(17),\\; 23\\text{-}24(6) \\end{gathered}",
    tableData: {
      headers: ["Weight (kg)", "Class Mark xᵢ", "Children fᵢ", "Coordinate"],
      rows: [
        ["17–18 (flank)", 17.5, 0, "(17.5, 0)"],
        ["18–19", 18.5, 4, "(18.5, 4)"],
        ["19–20", 19.5, 13, "(19.5, 13)"],
        ["20–21", 20.5, 15, "(20.5, 15)"],
        ["21–22", 21.5, 19, "(21.5, 19)"],
        ["22–23", 22.5, 17, "(22.5, 17)"],
        ["23–24", 23.5, 6, "(23.5, 6)"],
        ["24–25 (flank)", 24.5, 0, "(24.5, 0)"],
      ],
      totals: ["Scale X: 2cm=1kg", "Scale Y: 1cm=4", "Krink (~)", "Peak: (21.5,19)"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गमध्य 18.5, 19.5, ..., 23.5 व दोन्ही टोकाचे शून्य (17.5, 0) आणि (24.5, 0) लिहा.",
          semi: "Step 1: List coordinates (18.5,4)..(23.5,6) and close with (17.5,0) & (24.5,0).",
          en: "Step 1: Prepare 8 coordinate points.",
        },
        latex:
          "\\begin{gathered} (17.5,0),(18.5,4),(19.5,13),(20.5,15) \\\\ (21.5,19),(22.5,17),(23.5,6),(24.5,0) \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: Krink (~) देऊन सर्व बिंदू सरळ रेषांनी जोडा.",
          semi: "Step 2: Draw Krink (~) before 17.5 and join points sequentially.",
          en: "Step 2: Plot closed polygon.",
        },
        latex: "\\begin{gathered} \\text{Peak at } (21.5, 19)\\text{ kg} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Closed polygon:} \\\\ (17.5,0)\\ldots(21.5,19)\\ldots(24.5,0) \\end{gathered}",
  },
];

export const STATS_M3_QUIZ: StatsQuizQuestion[] = [
  {
    id: "st-m3-q1",
    question: {
      mr: "आयतालेख काढताना X-अक्षावर आरंभबिंदू (0) व पहिल्या वर्गादरम्यान असलेली नागमोडी खूण (~) काय दर्शवते?",
      semi: "What does the Krink mark (~) between origin 0 and the first histogram class signify?",
      en: "Why is a Krink mark (~) placed between 0 and the first interval on the X-axis?",
    },
    options: [
      { mr: "त्या दरम्यान निरीक्षणे नाहीत", semi: "No observations exist up to first class", en: "No observations before first class" },
      { mr: "बहुलक मूल्य शून्य आहे", semi: "Mode equals zero", en: "Mode is zero" },
      { mr: "वर्ग सलग नाहीत", semi: "Classes are discontinuous", en: "Classes are not continuous" },
      { mr: "एकूण वारंवारता १०० आहे", semi: "Total frequency is 100", en: "N equals 100" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "अक्षसंकोच खूण (Krink mark ~) दर्शवते की आरंभबिंदू 0 ते पहिल्या वर्गापर्यंत कोणतीही निरीक्षणे नाहीत.",
      semi: "It contracts empty space between 0 and the first class because no observations occur there.",
      en: "Krink (~) indicates no observations before the first class boundary.",
    },
  },
  {
    id: "st-m3-q2",
    question: {
      mr: "PS 6.4 Q2 मध्ये ज्वारीचे उत्पन्न 2–3, 4–5, 6–7 असेल तर आयतालेखासाठी सलग वर्ग कसे बनवाल?",
      semi: "For PS 6.4 Q2 (2–3, 4–5, 6–7), what are the continuous boundaries for the histogram?",
      en: "Extended continuous class intervals for 2–3, 4–5, 6–7 are:",
    },
    options: [
      { mr: "1.5–3.5, 3.5–5.5, 5.5–7.5", semi: "1.5–3.5, 3.5–5.5, 5.5–7.5", en: "1.5–3.5, 3.5–5.5, 5.5–7.5" },
      { mr: "2–4, 4–6, 6–8", semi: "2–4, 4–6, 6–8", en: "2–4, 4–6, 6–8" },
      { mr: "1–3, 3–5, 5–7", semi: "1–3, 3–5, 5–7", en: "1–3, 3–5, 5–7" },
      { mr: "2.5–3.5, 4.5–5.5", semi: "2.5–3.5, 4.5–5.5", en: "2.5–3.5, 4.5–5.5" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "3 व 4 मधील अंतर 1 असल्याने ±0.5 करून 1.5–3.5, 3.5–5.5, 5.5–7.5 हे सलग वर्ग मिळतात.",
      semi: "Apply ±0.5 to every limit: 1.5–3.5, 3.5–5.5, 5.5–7.5!",
      en: "Subtract 0.5 and add 0.5: 1.5–3.5, 3.5–5.5, 5.5–7.5.",
    },
  },
  {
    id: "st-m3-q3",
    question: {
      mr: "Misc-6 Q1(6): 4–6 या वर्गात 8 विद्यार्थी असल्यास वारंवारता बहुभुजावरील बिंदूचे निर्देशक कोणते?",
      semi: "Misc-6 Q1(6): If class 4–6 has 8 students, what is its Frequency Polygon coordinate?",
      en: "Coordinates on a frequency polygon for class 4–6 with frequency 8:",
    },
    options: [
      { mr: "(4, 8)", semi: "(4, 8)", en: "(4, 8)" },
      { mr: "(3, 5)", semi: "(3, 5)", en: "(3, 5)" },
      { mr: "(5, 8)", semi: "(5, 8)", en: "(5, 8)" },
      { mr: "(8, 4)", semi: "(8, 4)", en: "(8, 4)" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "वर्ग 4–6 चा वर्गमध्य (4+6)/2 = 5 व वारंवारता = 8 ⇒ निर्देशक (5, 8)!",
      semi: "Plot (Class Mark, Frequency) = ((4+6)/2, 8) = (5, 8)!",
      en: "Class mark is 5 and frequency is 8, giving (5, 8).",
    },
  },
  {
    id: "st-m3-q4",
    question: {
      mr: "आकृती 6.6 (PS 6.5 Q1) मध्ये जर बिंदू (85, 15) असेल व वर्ग रुंदी 10 असेल, तर तो वर्ग कोणता?",
      semi: "In Fig 6.6 (PS 6.5 Q1), if vertex is (85, 15) and class width h = 10, what is the class?",
      en: "If a polygon vertex is (85, 15) with class width 10, the class interval is:",
    },
    options: [
      { mr: "80–90", semi: "80–90", en: "80–90" },
      { mr: "85–95", semi: "85–95", en: "85–95" },
      { mr: "75–85", semi: "75–85", en: "75–85" },
      { mr: "80–85", semi: "80–85", en: "80–85" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "वर्गमध्य 85 व रुंदी 10 ⇒ खालची मर्यादा = 85 − 5 = 80, वरची मर्यादा = 85 + 5 = 90!",
      semi: "Class bounds = 85 ± 10/2 = 80–90!",
      en: "85 ± 5 gives 80–90.",
    },
  },
  {
    id: "st-m3-q5",
    question: {
      mr: "आकृती 6.3 (NAV बहुभुज) मध्ये 8–9 पासून 16–17 पर्यंतचे वर्ग असल्यास दोन बाजूंचे शून्य-वारंवारता बिंदू कोणते?",
      semi: "In the NAV polygon (classes 7.5–9.5..15.5–17.5, width 2), what are the flanking zero-frequency points?",
      en: "Flanking zero-frequency vertices for marks 8.5, 10.5, ..., 16.5:",
    },
    options: [
      { mr: "(6.5, 0) व (18.5, 0)", semi: "(6.5, 0) & (18.5, 0)", en: "(6.5, 0) and (18.5, 0)" },
      { mr: "(0, 0) व (20, 0)", semi: "(0, 0) & (20, 0)", en: "(0, 0) and (20, 0)" },
      { mr: "(7.5, 0) व (17.5, 0)", semi: "(7.5, 0) & (17.5, 0)", en: "(7.5, 0) and (17.5, 0)" },
      { mr: "(5.5, 0) व (19.5, 0)", semi: "(5.5, 0) & (19.5, 0)", en: "(5.5, 0) and (19.5, 0)" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "प्रथम वर्गमध्य 8.5 − 2 = 6.5 व अंतिम वर्गमध्य 16.5 + 2 = 18.5; दोन्हीची वारंवारता 0 ⇒ (6.5, 0) व (18.5, 0).",
      semi: "Step 1 class width below first mark (8.5 − 2 = 6.5) and above last mark (16.5 + 2 = 18.5)!",
      en: "8.5 − 2 = 6.5 and 16.5 + 2 = 18.5.",
    },
  },
];
