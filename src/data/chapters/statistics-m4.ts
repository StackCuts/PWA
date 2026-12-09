import type { LocalizedText } from "@/lib/i18n";
import type { StatsQuizQuestion, StatsTableData } from "@/data/chapters/statistics";

export type StatsM4Mode =
  | "angle_builder"
  | "reverse_reader"
  | "percent_to_angle"
  | "check_360";

export interface StatsM4ConceptStep {
  id: string;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
  linkedMode?: StatsM4Mode;
}

export interface StatsM4Problem {
  id: string;
  code: string;
  category: "set66" | "misc6" | "examples";
  marks: 1 | 2 | 3 | 4;
  presetMode: StatsM4Mode;
  presetIdx: number;
  prompt: LocalizedText;
  statementLatex: string;
  tableData?: StatsTableData;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const STATS_M4_CONCEPTS: StatsM4ConceptStep[] = [
  {
    id: "stats-m4-c1",
    title: {
      mr: "१. वृत्तालेखाचा केंद्रीय कोन (θ) सूत्र",
      semi: "1. Central Angle Formula θ = (Component / Total) × 360°",
      en: "1. Converting Scores to Central Angles in a Pie Diagram",
    },
    formula:
      "\\begin{gathered} \\theta = \\frac{\\text{Part}}{\\text{Total}} \\times 360^\\circ \\\\ \\sum \\theta_i = 360^\\circ \\end{gathered}",
    explanation: {
      mr: "संपूर्ण वर्तुळ 360° चे असते. दिलेल्या माहितीतील प्रत्येक घटकाचा वाटा त्याच्या प्राप्तांकाच्या प्रमाणात असतो: केंद्रीय कोन θ = (घटकातील प्राप्तांक / एकूण प्राप्तांक) × 360°. सर्व केंद्रीय कोनांची बेरीज नेहमी 360° भरते.",
      semi: "A full circle spans 360°. Every component takes a sector proportional to its count: θ = (Component Score / Total Scores) × 360°. Always check that ∑θᵢ = 360° before drawing!",
      en: "Compute each component's central angle proportionally out of 360°, and verify that all angles sum to 360°.",
    },
    linkedMode: "angle_builder",
  },
  {
    id: "stats-m4-c2",
    title: {
      mr: "२. वृत्तालेख वाचन व कोनावरून संख्या शोधणे (Inverse Formula)",
      semi: "2. Decoding Sector Angles Back Into Exact Counts (θ ↔ Score)",
      en: "2. Reading Pie Diagrams & Finding Unknown Totals (p. 160)",
    },
    formula:
      "\\begin{gathered} \\text{Score} = \\frac{\\theta}{360^\\circ} \\times \\text{Total} \\\\ \\text{Total} = \\frac{\\text{Score} \\times 360^\\circ}{\\theta} \\end{gathered}",
    explanation: {
      mr: "दिलेल्या वृत्तालेखावरून एकूण संख्या किंवा एका घटकाची संख्या काढायची असल्यास उलटे सूत्र वापरा: घटकातील संख्या = (θ / 360°) × एकूण संख्या. तसंच दोन क्षेत्रांतील फरक काढण्यासाठी सरळ त्यांच्या कोनांचा फरक (θ₁ − θ₂) वापरता येतो!",
      semi: "Given any sector angle θ and component count, recover Total = (Score × 360°)/θ, or find any other sector via (θ/360°) × Total. For differences between two categories, simply use Δθ = θ₁ − θ₂!",
      en: "Invert the central-angle ratio to compute missing totals or specific sector counts.",
    },
    linkedMode: "reverse_reader",
  },
  {
    id: "stats-m4-c3",
    title: {
      mr: "३. टक्केवारी (%) ते केंद्रीय कोन (°) आणि घड्याळाच्या दिशेने रेखाटन",
      semi: "3. Percent to Angle (1% = 3.6°) & Clockwise Protractor Drawing",
      en: "3. Percentage Pie Charts & Clockwise Construction (pp. 162–163)",
    },
    formula:
      "\\begin{gathered} 100\\% \\equiv 360^\\circ \\Rightarrow 1\\% = 3.6^\\circ \\\\ \\theta = p\\% \\times 3.6^\\circ \\end{gathered}",
    explanation: {
      mr: "जेव्हा सारणीत टक्केवारी दिलेली असते, तेव्हा एकूण 100 असते — म्हणजे प्रत्येक 1% = 3.6°! वृत्तालेख काढताना योग्य त्रिज्येचे वर्तुळ काढून एक त्रिज्या जोडा आणि कोनमापकाने घड्याळाच्या काट्याच्या दिशेने एकामागोमाग एक सर्व सेक्टर काढा.",
      semi: "When data is given in percentages (Total = 100%), multiply each % directly by 3.6° (e.g., 40% ⇒ 144°, 25% ⇒ 90°). Draw a baseline radius and step clockwise sector by sector with a protractor.",
      en: "Convert percentages via θ = % × 3.6°, then lay sectors sequentially clockwise around the center.",
    },
    linkedMode: "percent_to_angle",
  },
  {
    id: "stats-m4-c4",
    title: {
      mr: "४. ३६०° पूर्ण वर्तुळ तपासणी व संपूर्ण प्रकरण ६ उजळणी",
      semi: "4. 360° Verification Seal & Complete Ch. 6 Formula Synthesis",
      en: "4. Full-Circle Check & Chapter 6 Summary",
    },
    formula:
      "\\begin{gathered} \\theta_1+\\theta_2+\\dots+\\theta_k = 360^\\circ \\\\ \\bar{X}=A+\\bar{u}g,\\; \\text{Med},\\; \\text{Mode} \\end{gathered}",
    explanation: {
      mr: "शेवटची पाकळी मोजताच वर्तुळ बरोबर 360° वर बंद झाले पाहिजे! संकीर्ण प्रश्नसंग्रह ६ मध्ये मध्य, मध्यक, बहुलक, आयतालेख, वारंवारता बहुभुज आणि वृत्तालेख या सर्वांचा एकत्रित सराव समाविष्ट आहे.",
      semi: "Stepping clockwise through every sector closes cleanly at 360° with zero gap or overlap. Miscellaneous Problems 6 combines Mean, Median, Mode, Histograms, Polygons, and Pie Charts.",
      en: "Use the clockwise sweep to confirm exact 360° closure, unifying all Ch. 6 methods.",
    },
    linkedMode: "check_360",
  },
];

export const STATS_M4_PROBLEMS: StatsM4Problem[] = [
  // ========= SOLVED EXAMPLES (pp. 159–162) =========
  {
    id: "ex66-games",
    code: "Read Pie (p.159–160)",
    category: "examples",
    marks: 3,
    presetMode: "reverse_reader",
    presetIdx: 0,
    prompt: {
      mr: "पान १५९–१६० उदा.: (1) आकृती 6.9: 120 विद्यार्थ्यांचे आवडते खेळ (Cricket 37%, Hockey 25%, Tennis 15%, Kho-kho 13%, Kabaddi 10%) वाचून सर्वाधिक खेळ व टक्केवारी लिहा. (2) आकृती 6.11: कुशल कामगार (Production 90° = 4500).",
      semi: "Textbook Reading Pie Examples (pp. 159–160): (1) Fig 6.9 Games (Cricket 37%, Hockey 25%, Tennis 15%, Kho-kho 13%, Kabaddi 10%), (2) Fig 6.11 Skilled Workers (Production 90° = 4500) — find Total, Construction (72°), Agri (24°), & Difference.",
      en: "Pie Reading Examples (pp. 159–160): Decode Fig. 6.9 Percentages and Fig. 6.11 Skilled Workers.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Fig 6.9: Cricket }37\\%,\\; \\text{Kho }13\\% \\\\ \\text{Fig 6.11: Prod } 90^\\circ,\\; \\text{Const } 72^\\circ \\\\ \\text{Hotel } 36^\\circ,\\; \\text{Agri } 24^\\circ \\\\ \\text{Oth } 138^\\circ \\end{gathered}",
    tableData: {
      headers: ["Sector (Fig 6.11)", "Angle θ", "Fraction θ/360", "Workers (Total 18000)"],
      rows: [
        ["Production", "90°", "1/4", "4500 (Given)"],
        ["Construction", "72°", "1/5", "3600"],
        ["Agriculture", "24°", "1/15", "1200"],
        ["Hotel", "36°", "1/10", "1800"],
        ["Others", "138°", "23/60", "6900"],
      ],
      totals: ["Total", "360°", "1", "18,000 Workers"],
    },
    steps: [
      {
        hint: {
          mr: "आकृती 6.9 (पृष्ठ १५९): (a) सर्वाधिक आवडणारा खेळ = क्रिकेट (37%), (b) खो-खो आवडणारे = 13%, (c) कबड्डी आवडणारे = 10%.",
          semi: "Fig. 6.9 (p. 159): Most liked game = Cricket (37%); Kho-kho = 13%; Kabaddi = 10%.",
          en: "Fig. 6.9: Cricket is most liked (37%); Kho-kho is 13%; Kabaddi is 10%.",
        },
        latex:
          "\\begin{gathered} \\text{Most liked: Cricket } (37\\%) \\\\ \\text{Kho-kho: } 13\\%,\\; \\text{Kabaddi: } 10\\% \\end{gathered}",
      },
      {
        hint: {
          mr: "आकृती 6.11 (पृष्ठ १६०): (i) Production 90° = 4500 वरून एकूण कामगार x = 18,000.",
          semi: "Fig. 6.11 (i): 90 = (4500/x) × 360 ⇒ x = 4500 × 4 = 18,000 total skilled workers.",
          en: "Fig. 6.11 (i): Find total skilled workers x = 18,000.",
        },
        latex:
          "\\begin{gathered} 90^\\circ = \\frac{4500}{x} \\times 360^\\circ \\\\ \\Rightarrow x = \\frac{4500 \\times 360}{90} = 18000 \\end{gathered}",
      },
      {
        hint: {
          mr: "(ii)–(iv) Construction (72°), Agriculture (24°) आणि Production − Construction (90° − 72° = 18°) काढा:",
          semi: "(ii) Construction = (72/360)×18000 = 3600. (iii) Agri = (24/360)×18000 = 1200. (iv) Diff (18°) = 900.",
          en: "(ii) 3600; (iii) 1200; (iv) Difference = 900.",
        },
        latex:
          "\\begin{gathered} \\text{Const} = \\frac{72}{360}\\times 18000 = 3600 \\\\ \\text{Agri} = \\frac{24}{360}\\times 18000 = 1200 \\\\ \\text{Diff} = \\frac{18}{360}\\times 18000 = 900 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Fig 6.9: Cricket, } 13\\%,\\; 10\\% \\\\ \\text{Total}=18000,\\; \\text{Const}=3600 \\\\ \\text{Agri}=1200,\\; \\text{Diff}=900 \\end{gathered}",
  },
  {
    id: "ex66-bicycles",
    code: "Draw Ex.1–2 (p.162)",
    category: "examples",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "पान १६२ सो. उदा. (1) व (2): (1) 36 सायकलींच्या रंगांचे केंद्रीय कोन आणि (2) शहरातील 60,000 युनिट वीज पुरवठ्याचे केंद्रीय कोन काढा.",
      semi: "Solved Ex. 1 & 2 (p. 162): Central angles for 36 Bicycle Colours (White 10, Black 9, Blue 6, Grey 7, Red 4) and 60k Electricity Supply.",
      en: "Solved Ex. 1 & 2 (p. 162): Compute central angles for bicycle colors and town power supply.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.1 (N=36): } \\theta = \\frac{\\text{Count}}{36}\\times 360^\\circ \\\\ \\text{Ex.2 (N=60): } \\theta = \\frac{\\text{Unit}}{60}\\times 360^\\circ \\end{gathered}",
    tableData: {
      headers: ["Ex.1 Colour", "Count", "Angle θ", "Ex.2 Supply (k)", "Angle θ"],
      rows: [
        ["White", 10, "100°", "Factories (24)", "144°"],
        ["Black", 9, "90°", "Houses (14)", "84°"],
        ["Blue", 6, "60°", "Roads (7)", "42°"],
        ["Grey", 7, "70°", "Shops (5)", "30°"],
        ["Red", 4, "40°", "Offices (6) + Oth (4)", "36° + 24°"],
      ],
      totals: ["Total = 36", "Sum", "360°", "Total = 60", "360°"],
    },
    steps: [
      {
        hint: {
          mr: "उदा. (1): एकूण 36 सायकली असल्याने प्रत्येक संख्येला (360°/36 = 10°) ने गुणल्यास कोन मिळतात.",
          semi: "Ex. 1 (N=36): Multiplier is 360°/36 = 10° per bicycle ⇒ 100°, 90°, 60°, 70°, 40°.",
          en: "Ex. 1: Multiply each count by 10°.",
        },
        latex:
          "\\begin{gathered} 100^\\circ+90^\\circ+60^\\circ+70^\\circ+40^\\circ \\\\ = 360^\\circ \\end{gathered}",
      },
      {
        hint: {
          mr: "उदा. (2): एकूण 60 युनिट्स असल्याने प्रत्येक घटकाला (360°/60 = 6°) ने गुणल्यास 144°, 84°, 42°, 30°, 36°, 24° मिळतात.",
          semi: "Ex. 2 (N=60): Multiplier is 360°/60 = 6° per unit ⇒ 144°, 84°, 42°, 30°, 36°, 24° (drawn clockwise).",
          en: "Ex. 2: Multiply each unit count by 6°.",
        },
        latex:
          "\\begin{gathered} 144^\\circ+84^\\circ+42^\\circ+30^\\circ+36^\\circ+24^\\circ \\\\ = 360^\\circ \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Both central angle sums} \\\\ \\text{equal exact } 360^\\circ \\end{gathered}",
  },
  {
    id: "ex66-activity",
    code: "Activity (p.163)",
    category: "examples",
    marks: 2,
    presetMode: "percent_to_angle",
    presetIdx: 0,
    prompt: {
      mr: "पान १६३ कृती: एका कुटुंबाचा मासिक खर्चाचा तक्ता पूर्ण करून सर्व केंद्रीय कोन काढा (अन्न 40%, कपडे 20%, घरभाडे 15%, शिक्षण 20%, किरकोळ 5%).",
      semi: "Textbook Activity (p. 163): Complete the monthly family expenditure table (Food 40%, Clothing 20%, Rent 15%, Education 20%, Expenditure 5%) and find angles.",
      en: "Activity (p. 163): Fill central angles from percentage expenditure table.",
    },
    statementLatex:
      "\\begin{gathered} \\theta = \\frac{\\%}{100} \\times 360^\\circ \\end{gathered}",
    tableData: {
      headers: ["Item", "Expenditure %", "Calculation", "Central Angle"],
      rows: [
        ["Food", "40%", "(40/100)×360°", "144°"],
        ["Clothing", "20%", "(20/100)×360°", "72°"],
        ["House rent", "15%", "(15/100)×360°", "54°"],
        ["Education", "20%", "(20/100)×360°", "72°"],
        ["Other Exp.", "5%", "(5/100)×360°", "18°"],
      ],
      totals: ["Total", "100%", "Sum", "360°"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: प्रत्येक टक्केवारीला 360°/100 = 3.6° ने गुणा.",
          semi: "Step 1: Multiply every percentage by 3.6°: Food 144°, Clothing 72°, Rent 54°, Education 72°, Exp 18°.",
          en: "Step 1: Compute each sector angle.",
        },
        latex:
          "\\begin{gathered} 40\\times 3.6 = 144^\\circ,\\; 20\\times 3.6 = 72^\\circ \\\\ 15\\times 3.6 = 54^\\circ,\\; 5\\times 3.6 = 18^\\circ \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} 144^\\circ,\\; 72^\\circ,\\; 54^\\circ \\\\ 72^\\circ,\\; 18^\\circ \\;(\\sum=360^\\circ) \\end{gathered}",
  },

  // ========= PRACTICE SET 6.6 (Q1–Q6, pp. 163–164) =========
  {
    id: "ps66-q1",
    code: "PS 6.6 Q1",
    category: "set66",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 2,
    prompt: {
      mr: "सरावसंच 6.6 (१): रक्तदान शिबिरातील विविध वयोगटाच्या 200 रक्तदात्यांची माहिती वृत्तालेखाने दाखवा.",
      semi: "Practice Set 6.6 Q1: Blood donors by age group (80, 60, 35, 25; Total 200). Find central angles for Pie Diagram.",
      en: "PS 6.6 Q1: Draw a pie diagram for 200 blood donors across 4 age groups.",
    },
    statementLatex:
      "\\begin{gathered} 20\\text{-}25(80),\\; 25\\text{-}30(60) \\\\ 30\\text{-}35(35),\\; 35\\text{-}40(25) \\end{gathered}",
    tableData: {
      headers: ["Age Group (Yrs)", "Persons", "Calculation", "Central Angle"],
      rows: [
        ["20–25", 80, "(80/200)×360°", "144°"],
        ["25–30", 60, "(60/200)×360°", "108°"],
        ["30–35", 35, "(35/200)×360°", "63°"],
        ["35–40", 25, "(25/200)×360°", "45°"],
      ],
      totals: ["Total", "200", "Sum", "360°"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: एकूण रक्तदाते = 80+60+35+25 = 200. प्रत्येक संख्येस (360°/200 = 1.8°) ने गुणा.",
          semi: "Step 1: Total = 200. Each person equals 1.8° ⇒ angles are 144°, 108°, 63°, 45°.",
          en: "Step 1: Compute θ for each age group.",
        },
        latex:
          "\\begin{gathered} 80 \\times 1.8 = 144^\\circ,\\; 60 \\times 1.8 = 108^\\circ \\\\ 35 \\times 1.8 = 63^\\circ,\\; 25 \\times 1.8 = 45^\\circ \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी २: बेरीज तपासणी 144°+108°+63°+45° = 360°; आता हे सेक्टर घड्याळाच्या दिशेने काढा.",
          semi: "Step 2: Sum = 360°; construct sectors clockwise inside circle.",
          en: "Step 2: Check 360° sum and draw.",
        },
        latex:
          "\\begin{gathered} 144^\\circ + 108^\\circ + 63^\\circ + 45^\\circ \\\\ = 360^\\circ \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} 144^\\circ,\\; 108^\\circ \\\\ 63^\\circ,\\; 45^\\circ \\end{gathered}",
  },
  {
    id: "ps66-q2",
    code: "PS 6.6 Q2",
    category: "set66",
    marks: 3,
    presetMode: "check_360",
    presetIdx: 0,
    prompt: {
      mr: "सरावसंच 6.6 (२): एका विद्यार्थ्यास ६ विषयांत मिळालेल्या गुणांचा (एकूण 400) वृत्तालेख काढा.",
      semi: "Practice Set 6.6 Q2: Marks obtained across 6 subjects (Eng 50, Mar 70, Sci 80, Math 90, Soc 60, Hin 50). Find central angles.",
      en: "PS 6.6 Q2: Compute central angles for student marks out of 400 total.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Eng } 50,\\; \\text{Mar } 70,\\; \\text{Sci } 80 \\\\ \\text{Math } 90,\\; \\text{Soc } 60,\\; \\text{Hin } 50 \\end{gathered}",
    tableData: {
      headers: ["Subject", "Marks", "Calculation", "Central Angle"],
      rows: [
        ["English", 50, "(50/400)×360°", "45°"],
        ["Marathi", 70, "(70/400)×360°", "63°"],
        ["Science", 80, "(80/400)×360°", "72°"],
        ["Mathematics", 90, "(90/400)×360°", "81°"],
        ["Social Sci.", 60, "(60/400)×360°", "54°"],
        ["Hindi", 50, "(50/400)×360°", "45°"],
      ],
      totals: ["Total", "400", "Sum", "360°"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: एकूण गुण = 400. म्हणून गुणोत्तर 360°/400 = 0.9° ने प्रत्येक विषयाच्या गुणांना गुणा.",
          semi: "Step 1: Total = 400 ⇒ multiplier 0.9°/mark gives 45°, 63°, 72°, 81°, 54°, 45°.",
          en: "Step 1: Multiply each subject score by 360/400 = 0.9°.",
        },
        latex:
          "\\begin{gathered} 45^\\circ, 63^\\circ, 72^\\circ \\\\ 81^\\circ, 54^\\circ, 45^\\circ \\\\ \\text{Sum} = 360^\\circ \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} 45^\\circ,\\; 63^\\circ,\\; 72^\\circ \\\\ 81^\\circ,\\; 54^\\circ,\\; 45^\\circ \\end{gathered}",
  },
  {
    id: "ps66-q3",
    code: "PS 6.6 Q3",
    category: "set66",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 3,
    prompt: {
      mr: "सरावसंच 6.6 (३): वृक्षारोपणात इयत्ता ५वी ते १०वी च्या विद्यार्थ्यांनी लावलेल्या झाडांचा (एकूण 360) वृत्तालेख काढा.",
      semi: "Practice Set 6.6 Q3: Trees planted by Std 5th–10th (40, 50, 75, 50, 70, 75). Draw Pie Diagram.",
      en: "PS 6.6 Q3: Compute central angles for trees planted by classes 5th to 10th.",
    },
    statementLatex:
      "\\begin{gathered} 40,\\; 50,\\; 75,\\; 50,\\; 70,\\; 75 \\\\ (\\text{Total } = 360) \\end{gathered}",
    tableData: {
      headers: ["Standard", "Trees", "Calculation", "Central Angle"],
      rows: [
        ["5th", 40, "(40/360)×360°", "40°"],
        ["6th", 50, "(50/360)×360°", "50°"],
        ["7th", 75, "(75/360)×360°", "75°"],
        ["8th", 50, "(50/360)×360°", "50°"],
        ["9th", 70, "(70/360)×360°", "70°"],
        ["10th", 75, "(75/360)×360°", "75°"],
      ],
      totals: ["Total", "360", "1 Tree = 1°", "360°"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: एकूण झाडे 360 असल्याने 1 झाड = बरोबर 1° केंद्रीय कोन!",
          semi: "Step 1: Total = 360 ⇒ each tree directly equals 1°: 40°, 50°, 75°, 50°, 70°, 75°!",
          en: "Step 1: Since Total = 360, angle equals tree count in degrees.",
        },
        latex:
          "\\begin{gathered} 40^\\circ + 50^\\circ + 75^\\circ \\\\ + 50^\\circ + 70^\\circ + 75^\\circ = 360^\\circ \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} 40^\\circ,\\; 50^\\circ,\\; 75^\\circ \\\\ 50^\\circ,\\; 70^\\circ,\\; 75^\\circ \\end{gathered}",
  },
  {
    id: "ps66-q4",
    code: "PS 6.6 Q4",
    category: "set66",
    marks: 3,
    presetMode: "percent_to_angle",
    presetIdx: 1,
    prompt: {
      mr: "सरावसंच 6.6 (४): फळविक्रेत्याकडे असलेल्या विविध फळांच्या मागणीच्या टक्केवारीचा (आंबा 30%, मोसंबी 15%, सफरचंद 25%, चिकू 20%, संत्री 10%) वृत्तालेख काढा.",
      semi: "Practice Set 6.6 Q4: Fruit demand percentages (Mango 30%, Sweet lime 15%, Apples 25%, Cheeku 20%, Oranges 10%). Find central angles.",
      en: "PS 6.6 Q4: Convert fruit demand percentages into central angles.",
    },
    statementLatex:
      "\\begin{gathered} 30\\%,\\; 15\\%,\\; 25\\% \\\\ 20\\%,\\; 10\\% \\end{gathered}",
    tableData: {
      headers: ["Fruit", "Demand %", "Calculation", "Central Angle"],
      rows: [
        ["Mango", "30%", "(30/100)×360°", "108°"],
        ["Sweet lime", "15%", "(15/100)×360°", "54°"],
        ["Apples", "25%", "(25/100)×360°", "90°"],
        ["Cheeku", "20%", "(20/100)×360°", "72°"],
        ["Oranges", "10%", "(10/100)×360°", "36°"],
      ],
      totals: ["Total", "100%", "1% = 3.6°", "360°"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: प्रत्येक टक्केवारीला 3.6° ने गुणा: आंबा 108°, मोसंबी 54°, सफरचंद 90°, चिकू 72°, संत्री 36°.",
          semi: "Step 1: Multiply each % by 3.6° ⇒ 108°, 54°, 90°, 72°, 36° (sum = 360°).",
          en: "Step 1: Convert each % using θ = % × 3.6°.",
        },
        latex:
          "\\begin{gathered} 108^\\circ + 54^\\circ + 90^\\circ + 72^\\circ + 36^\\circ \\\\ = 360^\\circ \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} 108^\\circ,\\; 54^\\circ,\\; 90^\\circ \\\\ 72^\\circ,\\; 36^\\circ \\end{gathered}",
  },
  {
    id: "ps66-q5",
    code: "PS 6.6 Q5",
    category: "set66",
    marks: 3,
    presetMode: "reverse_reader",
    presetIdx: 1,
    prompt: {
      mr: "सरावसंच 6.6 (५) — आकृती 6.13: एकूण व्यावसायिक 10,000 असल्यास (1) बांधकाम, (2) प्रशासन कामगार संख्या व (3) उत्पादन क्षेत्र टक्केवारी काढा.",
      semi: "Practice Set 6.6 Q5 (Fig. 6.13): Total workers = 10,000 (Construction 72°, Admin 36°, Production 90°, Hotels 72°, Food 48°, Agri 24°, Electricity 18°). Answer (1)–(3).",
      en: "PS 6.6 Q5 (Fig. 6.13): Compute sector counts and percentage out of 10,000 town workers.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Total} = 10000,\\; \\text{Const}=72^\\circ \\\\ \\text{Admin}=36^\\circ,\\; \\text{Prod}=90^\\circ \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) बांधकाम क्षेत्र (72°) = 2000 व्यावसायिक; (2) प्रशासन क्षेत्र (36°) = 1000 व्यावसायिक.",
          semi: "(1) Construction (72°) = (72/360) × 10000 = 2000 workers. (2) Administration (36°) = (36/360) × 10000 = 1000 workers.",
          en: "(1) Construction = 2000 workers; (2) Administration = 1000 workers.",
        },
        latex:
          "\\begin{gathered} \\text{Const} = \\frac{72}{360}\\times 10000 = 2000 \\\\ \\text{Admin} = \\frac{36}{360}\\times 10000 = 1000 \\end{gathered}",
      },
      {
        hint: {
          mr: "(3) उत्पादन क्षेत्र (90°) ची टक्केवारी = (90°/360°) × 100 = 25%.",
          semi: "(3) Production % = (90/360) × 100% = 25%.",
          en: "(3) Production percentage = 25%.",
        },
        latex: "\\begin{gathered} \\text{Prod } \\% = \\frac{90}{360}\\times 100 = 25\\% \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (1)\\; 2000 \\quad (2)\\; 1000 \\\\ (3)\\; 25\\% \\end{gathered}",
  },
  {
    id: "ps66-q6",
    code: "PS 6.6 Q6",
    category: "set66",
    marks: 4,
    presetMode: "reverse_reader",
    presetIdx: 2,
    prompt: {
      mr: "सरावसंच 6.6 (६) — आकृती 6.14: शेअर्समधील गुंतवणूक (60°) ₹2000 असल्यास (1) एकूण गुंतवणूक, (2) बँक ठेव (90°), (3) स्थावर मालमत्ता (120°) व म्युच्युअल फंड (60°) यांतील फरक, (4) पोस्ट (30°) काढा.",
      semi: "Practice Set 6.6 Q6 (Fig. 6.14): Annual investments (Shares 60° = ₹2000, Post 30°, Bank 90°, Mutual Fund 60°, Immovable Property 120°). Answer (1)–(4).",
      en: "PS 6.6 Q6 (Fig. 6.14): Decode all 4 investment amounts from Shares = ₹2000 (60°).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Shares }(60^\\circ) = \\text{Rs. } 2000 \\\\ \\text{Post } 30^\\circ,\\; \\text{Bank } 90^\\circ \\\\ \\text{MF } 60^\\circ,\\; \\text{Prop } 120^\\circ \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) 60° म्हणजे ₹2000 ⇒ एकूण गुंतवणूक x = (2000 × 360)/60 = ₹12,000.",
          semi: "(1) Total = (2000 × 360)/60 = ₹12,000. (2) Bank (90°) = (90/360) × 12000 = ₹3000.",
          en: "(1) Total = Rs. 12,000; (2) Bank = Rs. 3000.",
        },
        latex:
          "\\begin{gathered} \\text{Total} = \\frac{2000 \\times 360}{60} = 12000 \\\\ \\text{Bank} = \\frac{90}{360} \\times 12000 = 3000 \\end{gathered}",
      },
      {
        hint: {
          mr: "(3) स्थावर मालमत्ता (120°) − म्युच्युअल फंड (60°) = 60° = ₹2000. (4) पोस्ट (30°) = ₹1000.",
          semi: "(3) Property (120°) − Mutual Fund (60°) = 60° ⇒ ₹2000. (4) Post (30°) = (30/360)×12000 = ₹1000.",
          en: "(3) Difference = Rs. 2000; (4) Post = Rs. 1000.",
        },
        latex:
          "\\begin{gathered} \\text{Diff}(60^\\circ) = \\frac{60}{360}\\times 12000 = 2000 \\\\ \\text{Post}(30^\\circ) = \\frac{30}{360}\\times 12000 = 1000 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{(1) Rs. } 12000 \\quad \\text{(2) Rs. } 3000 \\\\ \\text{(3) Rs. } 2000 \\quad \\text{(4) Rs. } 1000 \\end{gathered}",
  },

  // ========= MISCELLANEOUS PROBLEMS - 6 (ALL 18 ITEMS: Q1..Q18, pp. 164–168) =========
  {
    id: "misc6-q1",
    code: "Misc Q1 (1–6)",
    category: "misc6",
    marks: 4,
    presetMode: "check_360",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ प्रश्न १ (१ ते ६) सर्व ६ बहुपर्यायी प्रश्न: (1) O- रक्तगट 40%, (2) सिमेंट ₹45000 = 75°, (3) संचयी वारंवारता उपयोग, (4) uᵢ सूत्र, (5) कार इंधन मध्यक वर्ग, (6) 4–6 बहुभुज बिंदू.",
      semi: "Miscellaneous Problems 6 Q1 (1–6) All 6 Board MCQs with complete step verification.",
      en: "Misc-6 Q1 (1–6): Complete reasoning & answers for all 6 MCQs.",
    },
    statementLatex:
      "\\begin{gathered} \\text{MCQs: (1) } 40\\% \\text{ (2) } 75^\\circ=45000 \\\\ \\text{(3) } cf\\text{ use} \\quad \\text{(4) } u_i \\\\ \\text{(5) Median} \\quad \\text{(6) }(x_i,f_i) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) 40% ⇒ (40/100)×360° = 144° (D). (2) 75° = 45,000 ⇒ Total = 45000×360/75 = 2,16,000 (A). (3) cf वापरतात मध्यक काढण्यासाठी (B).",
          semi: "(1) 40% × 3.6° = 144° (D). (2) (45000×360)/75 = ₹2,16,000 (A). (3) cf finds Median (B).",
          en: "(1) D (144°); (2) A (2,16,000); (3) B (Median).",
        },
        latex:
          "\\begin{gathered} \\text{(1) D: } 144^\\circ,\\quad \\text{(2) A: } 2,16,000 \\\\ \\text{(3) B: Median} \\end{gathered}",
      },
      {
        hint: {
          mr: "(4) uᵢ = (xᵢ − A)/g (C). (5) 12–14(11), 14–16(12), 16–18(20), 18–20(7) ⇒ N=50, N/2=25 cf 43 मध्ये (16–18) (C). (6) 4–6 चा xᵢ=5, f=8 ⇒ (5, 8) (C).",
          semi: "(4) uᵢ = (xᵢ−A)/g (C). (5) N=50 ⇒ 25th lies in 16–18 (C). (6) Midpoint 5, freq 8 ⇒ (5, 8) (C).",
          en: "(4) C; (5) C (16–18); (6) C (5, 8).",
        },
        latex:
          "\\begin{gathered} \\text{(4) C: } \\frac{x_i-A}{g},\\quad \\text{(5) C: } 16\\text{-}18 \\\\ \\text{(6) C: } (5, 8) \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{(1) D} \\;\\text{(2) A} \\;\\text{(3) B} \\\\ \\text{(4) C} \\;\\text{(5) C} \\;\\text{(6) C} \\end{gathered}",
  },
  {
    id: "misc6-q2",
    code: "Misc Q2",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (२): द्राक्षांच्या हंगामातील शेतकऱ्यांच्या उत्पन्नाचा (हजार रुपये) मध्य काढा.",
      semi: "Misc-6 Q2: Income of farmers in a grape season (Thousand ₹). Find Mean income.",
      en: "Misc-6 Q2: Find mean farmer income (20–80 thousand ₹).",
    },
    statementLatex:
      "\\begin{gathered} 20\\text{-}30(10),\\; 30\\text{-}40(11),\\; 40\\text{-}50(15) \\\\ 50\\text{-}60(16),\\; 60\\text{-}70(18),\\; 70\\text{-}80(14) \\end{gathered}",
    tableData: {
      headers: ["Income (₹k)", "xᵢ", "uᵢ=(xᵢ−45)/10", "fᵢ", "fᵢuᵢ"],
      rows: [
        ["20–30", 25, -2, 10, -20],
        ["30–40", 35, -1, 11, -11],
        ["40–50", "45 (A)", 0, 15, 0],
        ["50–60", 55, 1, 16, 16],
        ["60–70", 65, 2, 18, 36],
        ["70–80", 75, 3, 14, 42],
      ],
      totals: ["Total", "g = 10", "—", "84", "+63"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: A = 45, g = 10 मानल्यास N = 84 व ∑fᵢuᵢ = 63 मिळतात.",
          semi: "Step 1: Let A = 45, g = 10 ⇒ N = 84, ∑fᵢuᵢ = 63.",
          en: "Step 1: Compute ∑fᵢuᵢ = 63 and N = 84.",
        },
        latex:
          "\\begin{gathered} \\bar{u} = \\frac{63}{84} = \\frac{3}{4} = 0.75 \\\\ \\bar{X} = 45 + 0.75(10) = 52.5 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\bar{X} = 52.5\\text{ thousand} \\\\ = \\text{Rs. } 52,500 \\end{gathered}",
  },
  {
    id: "misc6-q3",
    code: "Misc Q3",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (३): शेततळ्यांसाठी बँकेने मंजूर केलेल्या कर्जाचा (हजार रुपये) मध्य काढा.",
      semi: "Misc-6 Q3: Loans sanctioned for farm ponds (Thousand ₹). Find Mean loan.",
      en: "Misc-6 Q3: Find mean farm pond loan.",
    },
    statementLatex:
      "\\begin{gathered} 40\\text{-}50(13),\\; 50\\text{-}60(20),\\; 60\\text{-}70(24) \\\\ 70\\text{-}80(36),\\; 80\\text{-}90(7) \\end{gathered}",
    tableData: {
      headers: ["Loan (₹k)", "xᵢ", "uᵢ=(xᵢ−65)/10", "fᵢ", "fᵢuᵢ"],
      rows: [
        ["40–50", 45, -2, 13, -26],
        ["50–60", 55, -1, 20, -20],
        ["60–70", "65 (A)", 0, 24, 0],
        ["70–80", 75, 1, 36, 36],
        ["80–90", 85, 2, 7, 14],
      ],
      totals: ["Total", "g = 10", "—", "100", "+4"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: A = 65, g = 10 घेतल्यास N = 100 आणि ∑fᵢuᵢ = 4.",
          semi: "Step 1: Take A = 65, g = 10 ⇒ ū = 4/100 = 0.04; X̄ = 65 + 0.4 = 65.4 thousand.",
          en: "Step 1: Compute ū and Mean.",
        },
        latex:
          "\\begin{gathered} \\bar{u} = \\frac{4}{100} = 0.04 \\\\ \\bar{X} = 65 + 0.04(10) = 65.4 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = 65.4\\text{k} = \\text{Rs. } 65,400",
  },
  {
    id: "misc6-q4",
    code: "Misc Q4",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (४): कारखान्यातील 120 कामगारांच्या साप्ताहिक मजुरीचा (रुपये) मध्य काढा.",
      semi: "Misc-6 Q4: Weekly wages (₹) of 120 factory workers. Find Mean weekly wage.",
      en: "Misc-6 Q4: Find mean weekly wage of 120 workers.",
    },
    statementLatex:
      "\\begin{gathered} 0\\text{-}2000(15),\\; 2000\\text{-}4000(35) \\\\ 4000\\text{-}6000(50),\\; 6000\\text{-}8000(20) \\end{gathered}",
    tableData: {
      headers: ["Wages (₹)", "xᵢ", "uᵢ=(xᵢ−5000)/2000", "fᵢ", "fᵢuᵢ"],
      rows: [
        ["0–2000", 1000, -2, 15, -30],
        ["2000–4000", 3000, -1, 35, -35],
        ["4000–6000", "5000 (A)", 0, 50, 0],
        ["6000–8000", 7000, 1, 20, 20],
      ],
      totals: ["Total", "g = 2000", "—", "120", "−45"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: A = 5000, g = 2000 मानून ū = −45/120 = −3/8 = −0.375.",
          semi: "Step 1: Let A = 5000, g = 2000 ⇒ ū = −0.375; X̄ = 5000 − 750 = ₹4250.",
          en: "Step 1: Evaluate X̄ = 5000 + (−0.375)(2000).",
        },
        latex:
          "\\begin{gathered} \\bar{u} = \\frac{-45}{120} = -0.375 \\\\ \\bar{X} = 5000 - 0.375(2000) \\\\ = 5000 - 750 = 4250 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = \\text{Rs. } 4250",
  },
  {
    id: "misc6-q5",
    code: "Misc Q5",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (५): 50 पूरग्रस्त कुटुंबांना दिलेल्या मदतीच्या रकमेचा (हजार रुपये) मध्य काढा.",
      semi: "Misc-6 Q5: Amount of aid (Thousand ₹) given to 50 flood-affected families. Find Mean.",
      en: "Misc-6 Q5: Find mean flood relief aid across 50 families.",
    },
    statementLatex:
      "\\begin{gathered} 50\\text{-}60(7),\\; 60\\text{-}70(13),\\; 70\\text{-}80(20) \\\\ 80\\text{-}90(6),\\; 90\\text{-}100(4) \\end{gathered}",
    tableData: {
      headers: ["Aid (₹k)", "xᵢ", "uᵢ=(xᵢ−75)/10", "fᵢ", "fᵢuᵢ"],
      rows: [
        ["50–60", 55, -2, 7, -14],
        ["60–70", 65, -1, 13, -13],
        ["70–80", "75 (A)", 0, 20, 0],
        ["80–90", 85, 1, 6, 6],
        ["90–100", 95, 2, 4, 8],
      ],
      totals: ["Total", "g = 10", "—", "50", "−13"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: A = 75, g = 10 ⇒ ū = −13/50 = −0.26.",
          semi: "Step 1: ū = −0.26 ⇒ X̄ = 75 − 2.6 = 72.4 thousand ₹ = ₹72,400.",
          en: "Step 1: Compute final Mean.",
        },
        latex:
          "\\begin{gathered} \\bar{u} = \\frac{-13}{50} = -0.26 \\\\ \\bar{X} = 75 - 2.6 = 72.4 \\end{gathered}",
      },
    ],
    answerLatex: "\\bar{X} = 72.4\\text{k} = \\text{Rs. } 72,400",
  },
  {
    id: "misc6-q6",
    code: "Misc Q6",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (६): 250 एस.टी. बसेसने एका दिवसात कापलेल्या अंतराचे (km) मध्यक काढा.",
      semi: "Misc-6 Q6: Distances covered by 250 public transport buses in a day. Find Median.",
      en: "Misc-6 Q6: Find median distance travelled by 250 buses.",
    },
    statementLatex:
      "\\begin{gathered} 200\\text{-}210(40),\\; 210\\text{-}220(60) \\\\ 220\\text{-}230(80),\\; 230\\text{-}240(50) \\\\ 240\\text{-}250(20) \\end{gathered}",
    tableData: {
      headers: ["Dist (km)", "Buses fᵢ", "cf (< Upper)"],
      rows: [
        ["200–210", 40, 40],
        ["210–220", 60, "100 (cf)"],
        ["220–230", "80 (f)", 180],
        ["230–240", 50, 230],
        ["240–250", 20, 250],
      ],
      totals: ["Total", "N = 250", "N/2 = 125"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: N/2 = 125 हा वर्ग 220–230 (L=220, cf=100, f=80, h=10) मध्ये आहे.",
          semi: "Step 1: N/2 = 125 lies in 220–230 ⇒ L=220, cf=100, f=80, h=10.",
          en: "Step 1: Compute Median.",
        },
        latex:
          "\\begin{gathered} \\text{Median} = 220 + \\frac{125 - 100}{80} \\times 10 \\\\ = 220 + 3.125 = 223.125 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Median} = 223.125 \\approx 223.13\\text{ km}",
  },
  {
    id: "misc6-q7",
    code: "Misc Q7",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (७): वस्तूंच्या किमती ('20 पेक्षा कमी', 20–40...) आणि मागणीवरून वस्तूंच्या किमतीचे मध्यक काढा.",
      semi: "Misc-6 Q7: Article prices (Less than 20, 20–40, 40–60, 60–80, 80–100) and counts (140, 100, 80, 60, 20). Find Median price.",
      en: "Misc-6 Q7: Find median price across 400 demanded articles.",
    },
    statementLatex:
      "\\begin{gathered} <20(140),\\; 20\\text{-}40(100),\\; 40\\text{-}60(80) \\\\ 60\\text{-}80(60),\\; 80\\text{-}100(20) \\end{gathered}",
    tableData: {
      headers: ["Price (₹)", "Articles fᵢ", "cf (< Upper)"],
      rows: [
        ["0–20 (< 20)", 140, "140 (cf)"],
        ["20–40", "100 (f)", 240],
        ["40–60", 80, 320],
        ["60–80", 60, 380],
        ["80–100", 20, 400],
      ],
      totals: ["Total", "N = 400", "N/2 = 200"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: येथे पहिल्या वर्गात थेट वस्तूंची संख्या 140 दिली आहे (संचयी नाही!); एकूण N=400 ⇒ N/2=200 हा वर्ग 20–40 मध्ये आहे.",
          semi: "Step 1: Note fᵢ are given directly (N = 400 ⇒ N/2 = 200 falls in 20–40 with L=20, cf=140, f=100, h=20).",
          en: "Step 1: Locate median class 20–40 and interpolate.",
        },
        latex:
          "\\begin{gathered} \\text{Median} = 20 + \\frac{200 - 140}{100} \\times 20 \\\\ = 20 + 12 = 32 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Median} = \\text{Rs. } 32",
  },
  {
    id: "misc6-q8",
    code: "Misc Q8",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (८): मिठाईच्या मागणीचे वजन (ग्रॅम) व ग्राहक संख्येवरून मिठाईच्या मागणीचे बहुलक काढा.",
      semi: "Misc-6 Q8: Demand for sweet weight (grams) and customers. Find the Mode.",
      en: "Misc-6 Q8: Find the modal sweet weight demanded.",
    },
    statementLatex:
      "\\begin{gathered} 0\\text{-}250(10),\\; 250\\text{-}500(60) \\\\ 500\\text{-}750(25),\\; 750\\text{-}1000(20) \\\\ 1000\\text{-}1250(15) \\end{gathered}",
    tableData: {
      headers: ["Weight (g)", "Customers fᵢ", "Role"],
      rows: [
        ["0–250", 10, "f₀"],
        ["250–500", 60, "f₁ (Modal Class)"],
        ["500–750", 25, "f₂"],
        ["750–1000", 20, "—"],
        ["1000–1250", 15, "—"],
      ],
      totals: ["L = 250", "h = 250", "Max f₁ = 60"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: बहुलक वर्ग 250–500 ⇒ L=250, h=250, f₁=60, f₀=10, f₂=25.",
          semi: "Step 1: Mode = 250 + [(60−10)/(120−10−25)] × 250 = 250 + (50/85)×250 = 397.06 g.",
          en: "Step 1: Evaluate Mode.",
        },
        latex:
          "\\begin{gathered} \\text{Mode} = 250 + \\frac{50}{85} \\times 250 \\\\ = 250 + 147.06 = 397.06 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Mode} \\approx 397.06\\text{ grams}",
  },
  {
    id: "misc6-q9",
    code: "Misc Q9",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (९): वीज वापर (युनिट 50–170) व कुटुंब संख्येचा आयतालेख काढा.",
      semi: "Misc-6 Q9: Electricity usage (Units 50–170) vs families. Draw a Histogram.",
      en: "Misc-6 Q9: Draw a histogram for monthly electricity usage.",
    },
    statementLatex:
      "\\begin{gathered} 50\\text{-}70(150),\\; 70\\text{-}90(400) \\\\ 90\\text{-}110(460),\\; 110\\text{-}130(540) \\\\ 130\\text{-}150(600),\\; 150\\text{-}170(350) \\end{gathered}",
    tableData: {
      headers: ["Electricity (Units)", "Continuous?", "Families fᵢ", "Scale & Note"],
      rows: [
        ["50–70", "Yes", 150, "Krink (~) 0 to 50"],
        ["70–90", "Yes", 400, "X: 1 cm = 20 Units"],
        ["90–110", "Yes", 460, "Y: 1 cm = 100 Families"],
        ["110–130", "Yes", 540, "Contiguous Bar"],
        ["130–150", "Yes", 600, "Tallest Peak Bar"],
        ["150–170", "Yes", 350, "Contiguous Bar"],
      ],
      totals: ["Total", "6 Bins", "2500", "Peak: 130–150 (600)"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्ग आधीच सलग आहेत; X-अक्षावर 0 ते 50 दरम्यान अक्षसंकोच खूण (~) द्या आणि प्रमाण X: 1cm = 20 युनिट, Y: 1cm = 100 कुटुंबे घ्या.",
          semi: "Step 1: Classes 50–170 are continuous; mark Krink (~) before 50. Scale X: 1cm=20 units, Y: 1cm=100 families.",
          en: "Step 1: Draw Krink (~) before 50 and erect continuous bars.",
        },
        latex:
          "\\begin{gathered} \\text{Krink } (\\sim): 0 \\text{ to } 50 \\\\ \\text{Peak bar: } 130\\text{-}150 \\text{ (600)} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Histogram } [50\\text{-}170] \\\\ \\text{with Krink } (\\sim) \\end{gathered}",
  },
  {
    id: "misc6-q10",
    code: "Misc Q10",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (१०): हातमाग कारखान्यात मजुरांना साडी विणण्यासाठी लागणारे दिवस (8–20) वारंवारता बहुभुजाने दाखवा.",
      semi: "Misc-6 Q10: Handloom workers weaving time (days 8–20). Find (xᵢ, fᵢ) coordinates and draw Frequency Polygon.",
      en: "Misc-6 Q10: Plot a frequency polygon for saree weaving days.",
    },
    statementLatex:
      "\\begin{gathered} 8\\text{-}10(5),\\; 10\\text{-}12(16),\\; 12\\text{-}14(30) \\\\ 14\\text{-}16(40),\\; 16\\text{-}18(35),\\; 18\\text{-}20(14) \\end{gathered}",
    tableData: {
      headers: ["Days", "Class Mark xᵢ", "Workers fᵢ", "Point (xᵢ, fᵢ)"],
      rows: [
        ["6–8 (flank)", 7, 0, "(7, 0)"],
        ["8–10", 9, 5, "(9, 5)"],
        ["10–12", 11, 16, "(11, 16)"],
        ["12–14", 13, 30, "(13, 30)"],
        ["14–16", 15, 40, "(15, 40)"],
        ["16–18", 17, 35, "(17, 35)"],
        ["18–20", 19, 14, "(19, 14)"],
        ["20–22 (flank)", 21, 0, "(21, 0)"],
      ],
      totals: ["Krink 0 to 7", "X: 1cm=2d", "Total=140", "Peak: (15, 40)"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गमध्य 9 ते 19 आणि दोन्ही बाजूंचे शून्य बिंदू (7, 0) व (21, 0) स्थापन करून बंदिस्त बहुभुज काढा.",
          semi: "Step 1: Compute xᵢ = 9..19 and close both ends at zero-frequency points (7, 0) & (21, 0) with Krink (~).",
          en: "Step 1: Plot all 8 vertices from (7, 0) to (21, 0).",
        },
        latex:
          "\\begin{gathered} (7,0),(9,5),(11,16),(13,30) \\\\ (15,40),(17,35),(19,14),(21,0) \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Closed polygon } (7,0) \\\\ \\text{to } (21,0),\\; \\text{Peak } (15,40) \\end{gathered}",
  },
  {
    id: "misc6-q11",
    code: "Misc Q11",
    category: "misc6",
    marks: 4,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (११): विद्यार्थ्यांना विज्ञानाचा प्रयोग करण्यासाठी लागलेला वेळ (20–32 मिनिटे) आयतालेख व वारंवारता बहुभुजाने दाखवा.",
      semi: "Misc-6 Q11: Time required for science experiment (20–32 min). Show BOTH Histogram and Frequency Polygon.",
      en: "Misc-6 Q11: Draw both a histogram and a frequency polygon.",
    },
    statementLatex:
      "\\begin{gathered} 20\\text{-}22(8),\\; 22\\text{-}24(16),\\; 24\\text{-}26(22) \\\\ 26\\text{-}28(18),\\; 28\\text{-}30(14),\\; 30\\text{-}32(12) \\end{gathered}",
    tableData: {
      headers: ["Time (min)", "Class Mark xᵢ", "Students fᵢ", "Point (xᵢ, fᵢ)"],
      rows: [
        ["18–20 (flank)", 19, 0, "(19, 0)"],
        ["20–22", 21, 8, "(21, 8)"],
        ["22–24", 23, 16, "(23, 16)"],
        ["24–26", 25, 22, "(25, 22)"],
        ["26–28", 27, 18, "(27, 18)"],
        ["28–30", 29, 14, "(29, 14)"],
        ["30–32", 31, 12, "(31, 12)"],
        ["32–34 (flank)", 33, 0, "(33, 0)"],
      ],
      totals: ["Krink 0 to 19", "X: 1cm=2m", "Total=90", "Peak: (25, 22)"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: 20–32 वर्गांवर 8, 16, 22, 18, 14, 12 उंचीचा आयतालेख Krink (~) सह काढा; नंतर स्तंभांचे वरचे मध्यबिंदू व (19,0), (33,0) जोडून बहुभुज पूर्ण करा.",
          semi: "Step 1: Draw continuous histogram bars (heights 8..12) with Krink (~), join bar top midpoints, and close at (19,0) & (33,0).",
          en: "Step 1: Draw histogram first, then connect midpoints + zero flanks.",
        },
        latex:
          "\\begin{gathered} (19,0),(21,8),(23,16),(25,22) \\\\ (27,18),(29,14),(31,12),(33,0) \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Histogram + Polygon} \\\\ (19,0)\\to(25,22)\\to(33,0) \\end{gathered}",
  },
  {
    id: "misc6-q12",
    code: "Misc Q12",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (१२): रक्तदात्यांचे वय (खंडित वर्ग 20–24, 25–29, ..., 45–49) या सारणीवरून वारंवारता बहुभुज काढा.",
      semi: "Misc-6 Q12: Age of blood donors (discrete classes 20–24..45–49). Convert via ±0.5 and draw Frequency Polygon.",
      en: "Misc-6 Q12: Plot frequency polygon for blood donor ages.",
    },
    statementLatex:
      "\\begin{gathered} 20\\text{-}24(38),\\; 25\\text{-}29(46),\\; 30\\text{-}34(35) \\\\ 35\\text{-}39(24),\\; 40\\text{-}44(15),\\; 45\\text{-}49(12) \\end{gathered}",
    tableData: {
      headers: ["Given Age", "Continuous ±0.5", "Mark xᵢ", "Donors fᵢ", "Point (xᵢ, fᵢ)"],
      rows: [
        ["15–19 (flank)", "14.5–19.5", 17, 0, "(17, 0)"],
        ["20–24", "19.5–24.5", 22, 38, "(22, 38)"],
        ["25–29", "24.5–29.5", 27, 46, "(27, 46)"],
        ["30–34", "29.5–34.5", 32, 35, "(32, 35)"],
        ["35–39", "34.5–39.5", 37, 24, "(37, 24)"],
        ["40–44", "39.5–44.5", 42, 15, "(42, 15)"],
        ["45–49", "44.5–49.5", 47, 12, "(47, 12)"],
        ["50–54 (flank)", "49.5–54.5", 52, 0, "(52, 0)"],
      ],
      totals: ["Krink 0 to 17", "Width h=5", "Total=170", "Peak: (27,46)", "—"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्ग सलग (±0.5) केल्यावर वर्गमध्य 22, 27, 32, 37, 42, 47 आणि शून्य बिंदू (17,0) व (52,0) मिळतात.",
          semi: "Step 1: Continuous marks are 22..47 with flanking zero vertices (17, 0) and (52, 0) and Krink (~).",
          en: "Step 1: Compute continuous marks and plot polygon.",
        },
        latex:
          "\\begin{gathered} (17,0),(22,38),(27,46),(32,35) \\\\ (37,24),(42,15),(47,12),(52,0) \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Polygon } (17,0)\\text{ to }(52,0) \\\\ \\text{Peak } (27, 46) \\end{gathered}",
  },
  {
    id: "misc6-q13",
    code: "Misc Q13",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 0,
    prompt: {
      mr: "संकीर्ण ६ (१३): 150 गावांमधील सरासरी पावसाची (0–100 सेमी) माहिती वारंवारता बहुभुजाने दाखवा.",
      semi: "Misc-6 Q13: Average rainfall (cm) across 150 towns (0–20..80–100). Draw Frequency Polygon.",
      en: "Misc-6 Q13: Plot frequency polygon for average rainfall in 150 towns.",
    },
    statementLatex:
      "\\begin{gathered} 0\\text{-}20(14),\\; 20\\text{-}40(12),\\; 40\\text{-}60(36) \\\\ 60\\text{-}80(48),\\; 80\\text{-}100(40) \\end{gathered}",
    tableData: {
      headers: ["Rainfall (cm)", "Class Mark xᵢ", "Towns fᵢ", "Point (xᵢ, fᵢ)"],
      rows: [
        ["−20–0 (flank)", -10, 0, "(−10, 0)"],
        ["0–20", 10, 14, "(10, 14)"],
        ["20–40", 30, 12, "(30, 12)"],
        ["40–60", 50, 36, "(50, 36)"],
        ["60–80", 70, 48, "(70, 48)"],
        ["80–100", 90, 40, "(90, 40)"],
        ["100–120 (flank)", 110, 0, "(110, 0)"],
      ],
      totals: ["Total", "Width h = 20", "N = 150", "Peak: (70, 48)"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्गमध्य 10, 30, 50, 70, 90 असून दोन्ही टोकाचे शून्य बिंदू (−10, 0) व (110, 0) जोडून बहुभुज पूर्ण करा.",
          semi: "Step 1: Plot (−10,0), (10,14), (30,12), (50,36), (70,48), (90,40), (110,0) sequentially.",
          en: "Step 1: Plot 7 vertices and join segments.",
        },
        latex:
          "\\begin{gathered} (-10,0),(10,14),(30,12),(50,36) \\\\ (70,48),(90,40),(110,0) \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Polygon } (-10,0)\\text{ to }(110,0) \\\\ \\text{Peak } (70, 48) \\end{gathered}",
  },
  {
    id: "misc6-q14",
    code: "Misc Q14",
    category: "misc6",
    marks: 3,
    presetMode: "percent_to_angle",
    presetIdx: 2,
    prompt: {
      mr: "संकीर्ण ६ (१४) — आकृती 6.15: सिग्नलवरून जाणाऱ्या वाहनांच्या टक्केवारीवरून (1) प्रत्येक वाहनाचा केंद्रीय कोन काढा, (2) दुचाकी (40%) 1200 असल्यास एकूण वाहने किती?",
      semi: "Misc-6 Q14 (Fig. 6.15): Signal traffic percentages (Two-wheelers 40%, Cars 30%, Tempos 12%, Buses 8%, Auto-rikshaws 10%). Find all central angles & total if two-wheelers = 1200.",
      en: "Misc-6 Q14 (Fig. 6.15): Find central angles and total vehicle count.",
    },
    statementLatex:
      "\\begin{gathered} \\text{2W } 40\\%,\\; \\text{Cars } 30\\%,\\; \\text{Tempo } 12\\% \\\\ \\text{Buses } 8\\%,\\; \\text{Auto } 10\\% \\end{gathered}",
    tableData: {
      headers: ["Vehicle", "Share %", "Calculation", "Central Angle"],
      rows: [
        ["Two-wheelers", "40%", "40 × 3.6°", "144°"],
        ["Cars", "30%", "30 × 3.6°", "108°"],
        ["Tempos", "12%", "12 × 3.6°", "43.2°"],
        ["Buses", "8%", "8 × 3.6°", "28.8°"],
        ["Auto-rikshaws", "10%", "10 × 3.6°", "36°"],
      ],
      totals: ["Total", "100%", "144° = 1200", "360° (3000 Total)"],
    },
    steps: [
      {
        hint: {
          mr: "(1) प्रत्येक टक्केवारीला 3.6° ने गुणल्यास कोन 144°, 108°, 43.2° (≈43°), 28.8° (≈29°), 36° मिळतात.",
          semi: "(1) Central angles = 144°, 108°, 43.2° (≈ 43°), 28.8° (≈ 29°), 36° (sum = 360°).",
          en: "(1) Multiply percentages by 3.6°.",
        },
        latex:
          "\\begin{gathered} 144^\\circ,\\; 108^\\circ,\\; 43.2^\\circ\\;(\\approx 43^\\circ) \\\\ 28.8^\\circ\\;(\\approx 29^\\circ),\\; 36^\\circ \\\\ \\text{Sum} = 360^\\circ \\end{gathered}",
      },
      {
        hint: {
          mr: "(2) 40% म्हणजे 1200 वाहने ⇒ एकूण वाहने = (1200 × 100)/40 = 3000.",
          semi: "(2) Total vehicles = (1200 × 360)/144 = 3000 vehicles.",
          en: "(2) Total = 3000 vehicles.",
        },
        latex:
          "\\begin{gathered} x = \\frac{1200 \\times 360}{144} = 3000 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (1)\\; 144^\\circ,108^\\circ,43^\\circ\\;(43.2^\\circ) \\\\ 29^\\circ\\;(28.8^\\circ),36^\\circ \\quad (2)\\; 3000 \\end{gathered}",
  },
  {
    id: "misc6-q15",
    code: "Misc Q15",
    category: "misc6",
    marks: 3,
    presetMode: "percent_to_angle",
    presetIdx: 3,
    prompt: {
      mr: "संकीर्ण ६ (१५): ध्वनिप्रदूषण निर्माण करणारे घटक (बांधकाम 10%, रहदारी 50%, विमान 9%, उद्योग 20%, रेल्वे 11%) वृत्तालेखाने दाखवा.",
      semi: "Misc-6 Q15: Causes of noise pollution (Construction 10%, Traffic 50%, Aircraft 9%, Industry 20%, Trains 11%). Find central angles.",
      en: "Misc-6 Q15: Compute pie diagram central angles for noise pollution causes.",
    },
    statementLatex:
      "\\begin{gathered} 10\\%,\\; 50\\%,\\; 9\\%,\\; 20\\%,\\; 11\\% \\end{gathered}",
    tableData: {
      headers: ["Cause", "Share %", "Calculation", "Central Angle"],
      rows: [
        ["Construction", "10%", "10 × 3.6°", "36°"],
        ["Traffic", "50%", "50 × 3.6°", "180°"],
        ["Aircraft take-offs", "9%", "9 × 3.6°", "32.4°"],
        ["Industry", "20%", "20 × 3.6°", "72°"],
        ["Trains", "11%", "11 × 3.6°", "39.6°"],
      ],
      totals: ["Total", "100%", "Sum", "360°"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: प्रत्येक टक्केवारीला 3.6° ने गुणा (रहदारी 50% म्हणजे बरोबर 180° अर्धवर्तुळ!).",
          semi: "Step 1: Multiply each % by 3.6° ⇒ 36°, 180°, 32.4°, 72°, 39.6°.",
          en: "Step 1: Compute central angles and check sum = 360°.",
        },
        latex:
          "\\begin{gathered} 36^\\circ + 180^\\circ + 32.4^\\circ \\\\ + 72^\\circ + 39.6^\\circ = 360^\\circ \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} 36^\\circ,\\; 180^\\circ,\\; 32.4^\\circ \\\\ 72^\\circ,\\; 39.6^\\circ \\end{gathered}",
  },
  {
    id: "misc6-q16",
    code: "Misc Q16",
    category: "misc6",
    marks: 3,
    presetMode: "reverse_reader",
    presetIdx: 3,
    prompt: {
      mr: "संकीर्ण ६ (१६) — आकृती 6.16: एकूण विद्यार्थी 1000 असल्यास (1) क्रिकेट (81°), (2) फुटबॉल (63°) व (3) अन्य खेळ (72°) आवडणारे विद्यार्थी किती?",
      semi: "Misc-6 Q16 (Fig. 6.16): Total students = 1000 (Cricket 81°, Football 63°, Hockey 54°, Other 72°, Kho-kho 45°, Kabaddi 45°). Answer (1)–(3).",
      en: "Misc-6 Q16 (Fig. 6.16): Calculate student counts for Cricket, Football, and Other games.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Total} = 1000 \\\\ \\text{Cricket } 81^\\circ,\\; \\text{Football } 63^\\circ \\\\ \\text{Other } 72^\\circ \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "सूत्राने गणना करा: संख्या = (θ / 360°) × 1000.",
          semi: "Compute Count = (θ/360) × 1000 for 81°, 63°, and 72°.",
          en: "Calculate each student count.",
        },
        latex:
          "\\begin{gathered} \\text{Cricket} = \\frac{81}{360}\\times 1000 = 225 \\\\ \\text{Football} = \\frac{63}{360}\\times 1000 = 175 \\\\ \\text{Other} = \\frac{72}{360}\\times 1000 = 200 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} (1)\\; 225 \\quad (2)\\; 175 \\\\ (3)\\; 200 \\end{gathered}",
  },
  {
    id: "misc6-q17",
    code: "Misc Q17",
    category: "misc6",
    marks: 3,
    presetMode: "angle_builder",
    presetIdx: 4,
    prompt: {
      mr: "संकीर्ण ६ (१७): 180 स्त्रियांच्या तपासणीत 50 कमी हिमोग्लोबिन, 10 मोतीबिंदू, 25 श्वसनविकार आणि उरलेल्या निरोगी होत्या. वृत्तालेख काढा.",
      semi: "Misc-6 Q17: Health check-up of 180 women: 50 low Hb, 10 cataract, 25 respiratory, remaining healthy (180−85 = 95). Find central angles.",
      en: "Misc-6 Q17: Compute central angles for health survey of 180 women.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Total} = 180,\\; \\text{Hb } 50 \\\\ \\text{Cat } 10,\\; \\text{Resp } 25 \\\\ \\text{Healthy} = 180 - 85 = 95 \\end{gathered}",
    tableData: {
      headers: ["Category", "Women", "Calculation", "Central Angle"],
      rows: [
        ["Low Haemoglobin", 50, "(50/180)×360°", "100°"],
        ["Cataract", 10, "(10/180)×360°", "20°"],
        ["Respiratory", 25, "(25/180)×360°", "50°"],
        ["Healthy (Remaining)", 95, "(95/180)×360°", "190°"],
      ],
      totals: ["Total", "180", "1 Woman = 2°", "360°"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: निरोगी स्त्रिया = 180 − (50+10+25) = 95; एकूण 180 असल्याने 1 स्त्री = 2°!",
          semi: "Step 1: Healthy = 95. Since Total = 180, every woman equals 360°/180 = 2° ⇒ 100°, 20°, 50°, 190°.",
          en: "Step 1: Find healthy count = 95 and double each count to degrees.",
        },
        latex:
          "\\begin{gathered} 100^\\circ + 20^\\circ \\\\ + 50^\\circ + 190^\\circ = 360^\\circ \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} 100^\\circ,\\; 20^\\circ \\\\ 50^\\circ,\\; 190^\\circ \\end{gathered}",
  },
  {
    id: "misc6-q18",
    code: "Misc Q18",
    category: "misc6",
    marks: 3,
    presetMode: "check_360",
    presetIdx: 1,
    prompt: {
      mr: "संकीर्ण ६ (१८): 120 झाडांच्या वृक्षारोपण प्रकल्पाचा (करंज 20, बेहडा 28, अर्जुन 24, बकुळ 22, कडुनिंब 26) वृत्तालेख काढा.",
      semi: "Misc-6 Q18: Plantation of 120 trees (Karanj 20, Behada 28, Arjun 24, Bakul 22, Kadunimb 26). Find central angles.",
      en: "Misc-6 Q18: Compute central angles for 120 planted trees.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Karanj } 20,\\; \\text{Behada } 28 \\\\ \\text{Arjun } 24,\\; \\text{Bakul } 22 \\\\ \\text{Kadunimb } 26 \\;(\\text{Total } = 120) \\end{gathered}",
    tableData: {
      headers: ["Tree Name", "No. of Trees", "Calculation", "Central Angle"],
      rows: [
        ["Karanj", 20, "(20/120)×360°", "60°"],
        ["Behada", 28, "(28/120)×360°", "84°"],
        ["Arjun", 24, "(24/120)×360°", "72°"],
        ["Bakul", 22, "(22/120)×360°", "66°"],
        ["Kadunimb", 26, "(26/120)×360°", "78°"],
      ],
      totals: ["Total", "120", "1 Tree = 3°", "360°"],
    },
    steps: [
      {
        hint: {
          mr: "पायरी १: एकूण 120 झाडे असल्याने 1 झाड = 360°/120 = 3° ⇒ 60°, 84°, 72°, 66°, 78°.",
          semi: "Step 1: Since Total = 120, multiplier is 3°/tree ⇒ 60°, 84°, 72°, 66°, 78° (sum = 360°).",
          en: "Step 1: Multiply each tree count by 3°.",
        },
        latex:
          "\\begin{gathered} 60^\\circ + 84^\\circ + 72^\\circ \\\\ + 66^\\circ + 78^\\circ = 360^\\circ \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} 60^\\circ,\\; 84^\\circ,\\; 72^\\circ \\\\ 66^\\circ,\\; 78^\\circ \\end{gathered}",
  },
];

export const STATS_M4_QUIZ: StatsQuizQuestion[] = [
  {
    id: "st-m4-q1",
    question: {
      mr: "वृत्तालेखात 1% घटकासाठी किती अंशांचा केंद्रीय कोन असतो?",
      semi: "In a Pie Diagram, 1% of the data corresponds to how many degrees?",
      en: "In a Pie Diagram, every 1% equals a central angle of:",
    },
    options: [
      { mr: "3.6°", semi: "3.6°", en: "3.6°" },
      { mr: "36°", semi: "36°", en: "36°" },
      { mr: "1.8°", semi: "1.8°", en: "1.8°" },
      { mr: "10°", semi: "10°", en: "10°" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "100% = 360° असल्यामुळे 1% = 360° / 100 = 3.6°!",
      semi: "100% = 360° ⇒ 1% = 360° / 100 = 3.6°!",
      en: "360° / 100 = 3.6°.",
    },
  },
  {
    id: "st-m4-q2",
    question: {
      mr: "सिमेंट खर्च ₹45,000 हा 75° केंद्रीय कोनाने दाखवल्यास बांधकामाचा एकूण खर्च किती? (Misc-6 Q1(2))",
      semi: "Misc-6 Q1(2): Cement spend ₹45,000 has central angle 75°. What is total expenditure?",
      en: "If ₹45,000 is represented by 75°, total construction cost is:",
    },
    options: [
      { mr: "₹2,16,000", semi: "₹2,16,000", en: "₹2,16,000" },
      { mr: "₹3,60,000", semi: "₹3,60,000", en: "₹3,60,000" },
      { mr: "₹4,50,000", semi: "₹4,50,000", en: "₹4,50,000" },
      { mr: "₹7,50,000", semi: "₹7,50,000", en: "₹7,50,000" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "Total = (45,000 × 360) / 75 = 600 × 360 = ₹2,16,000!",
      semi: "Total = (45000 × 360) / 75 = ₹2,16,000!",
      en: "(45,000 × 360)/75 = 2,16,000.",
    },
  },
  {
    id: "st-m4-q3",
    question: {
      mr: "PS 6.6 Q3 मध्ये एकूण 360 झाडे लावली असतील तर इयत्ता ७वीच्या 75 झाडांसाठी केंद्रीय कोन किती?",
      semi: "In PS 6.6 Q3 (total 360 trees), what is the central angle for 75 trees planted by 7th std?",
      en: "Central angle for 75 trees out of 360 total:",
    },
    options: [
      { mr: "75°", semi: "75°", en: "75°" },
      { mr: "37.5°", semi: "37.5°", en: "37.5°" },
      { mr: "150°", semi: "150°", en: "150°" },
      { mr: "72°", semi: "72°", en: "72°" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "(75 / 360) × 360° = 75°!",
      semi: "(75 / 360) × 360° = 75° directly!",
      en: "(75/360) × 360° = 75°.",
    },
  },
  {
    id: "st-m4-q4",
    question: {
      mr: "जर एका वृत्तालेखात स्थावर मालमत्ता 120° व म्युच्युअल फंड 60° असून एकूण गुंतवणूक ₹12,000 असेल, तर फरक किती? (PS 6.6 Q6)",
      semi: "PS 6.6 Q6: Property (120°) vs Mutual Fund (60°) out of ₹12,000 total. Difference equals:",
      en: "Difference between 120° and 60° out of ₹12,000:",
    },
    options: [
      { mr: "₹1,000", semi: "₹1,000", en: "₹1,000" },
      { mr: "₹2,000", semi: "₹2,000", en: "₹2,000" },
      { mr: "₹3,000", semi: "₹3,000", en: "₹3,000" },
      { mr: "₹4,000", semi: "₹4,000", en: "₹4,000" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "कोनांतील फरक = 120° − 60° = 60° ⇒ (60/360) × 12,000 = ₹2,000!",
      semi: "Δθ = 60° ⇒ (60/360) × 12,000 = ₹2,000!",
      en: "60° is 1/6 of ₹12,000 = ₹2,000.",
    },
  },
  {
    id: "st-m4-q5",
    question: {
      mr: "180 स्त्रियांच्या आरोग्य तपासणीत 50 कमी Hb, 10 मोतीबिंदू व 25 श्वसनविकार असतील तर निरोगी स्त्रियांचा केंद्रीय कोन किती? (Misc Q17)",
      semi: "Misc-6 Q17: Out of 180 women, 50 low Hb + 10 cataract + 25 respiratory = 85. What is central angle of Healthy women?",
      en: "Central angle for remaining healthy women out of 180 (given 50+10+25):",
    },
    options: [
      { mr: "95°", semi: "95°", en: "95°" },
      { mr: "190°", semi: "190°", en: "190°" },
      { mr: "170°", semi: "170°", en: "170°" },
      { mr: "180°", semi: "180°", en: "180°" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "निरोगी स्त्रिया = 180 − 85 = 95 ⇒ (95 / 180) × 360° = 190°!",
      semi: "Healthy = 95 out of 180 ⇒ (95/180) × 360° = 190°!",
      en: "95 × 2° = 190°.",
    },
  },
];
