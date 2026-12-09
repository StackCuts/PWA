import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, StorySlide, TrigQuizQuestion } from "./trigonometry";

export type SolidShapeId =
  | "cone"
  | "cylinder"
  | "sphere"
  | "hemisphere"
  | "cuboid"
  | "cube"
  | "tent";

export interface MensurationModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  isReady: boolean;
  href: string;
}

export interface MensurationProblem {
  id: string;
  code: string;
  category: "examples" | "ps71";
  marks: 2 | 3 | 4;
  shape: SolidShapeId;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const MENSURATION_STORY_SLIDES: StorySlide[] = [
  {
    id: "volume-hook",
    badge: {
      mr: "कथा १ / ३",
      semi: "Story 1 / 3",
      en: "Story 1 / 3",
    },
    title: {
      mr: "टाकीत किती लीटर पाणी मावेल किंवा तंबूला किती कापड लागेल?",
      semi: "Water Tank मधलं पाणी किंवा Circus Tent चं कापड कसं मोजायचं?",
      en: "How do we calculate water capacity or circus tent canvas?",
    },
    caption: {
      mr: "इष्टिकाचिती, वृत्तचिती, शंकू आणि गोल यांच्या पृष्ठफळ व घनफळ सूत्रांवरून दैनंदिन जीवनातील प्रत्येक 3D आकार मोजता येतो.",
      semi: "Cylinder, Cone आणि Sphere चे formulas वापरून आपण घरातली टाकी, तंबू आणि खेळणी सहज मोजू शकतो!",
      en: "Surface Area (surface cover) and Volume (inner capacity) let us measure tanks, tents, toys, and real-world containers.",
    },
    scene: "lighthouse",
  },
  {
    id: "recast-secret",
    badge: {
      mr: "कथा २ / ३",
      semi: "Story 2 / 3",
      en: "Story 2 / 3",
    },
    title: {
      mr: "वितळवून नवीन आकार बनवला तरी 'घनफळ' बदलत नाही!",
      semi: "Melt करून Shape बदलला तरी Total Volume नेहमी Same राहतो!",
      en: "When solids melt & recast, shape changes — Volume stays conserved!",
    },
    caption: {
      mr: "मोठा धातूचा गोल वितळवून लहान वृत्तचिती किंवा नाणी बनवली, तर एकूण घनफळ समान राहते — यावरून तंतोतंत संख्या निघते.",
      semi: "एक मोठा Sphere वितळवून अनेक Cylinders बनवले तरी दोघांचा Volume समानच असतो!",
      en: "Melting one big sphere into dozens of small cylinders preserves total volume, letting us find exact counts instantly.",
    },
    scene: "triangle",
  },
  {
    id: "cut-slice",
    badge: {
      mr: "कथा ३ / ३",
      semi: "Story 3 / 3",
      en: "Story 3 / 3",
    },
    title: {
      mr: "शंकू कापला तर शंकूछेद (बादली) आणि वर्तुळ कापले तर वर्तुळपाकळी!",
      semi: "Cone कापला की Frustum, आणि Circle कापला की Sector & Segment!",
      en: "Slice a Cone → Frustum; Slice a Circle → Sector & Segment!",
    },
    caption: {
      mr: "१० वीत आपण शंकूछेद (Frustum), वर्तुळपाकळी (Sector) व वर्तुळखंड (Segment) ही नवीन ३D व २D सूत्रे शिकणार आहोत.",
      semi: "Class 10 मध्ये 6 बेसिक shapes सोबत Frustum, Sector व Segment ही खास नवीन संकल्पना 3D मध्ये शिकूया.",
      en: "In Class 10, master combined solids alongside three brand-new stars: Frustum, Circular Sector, and Segment!",
    },
    scene: "sliders",
  },
];

export const MENSURATION_MODULES: MensurationModuleMeta[] = [
  {
    id: "solids",
    number: 1,
    title: {
      mr: "३D घनाकृती, संमिश्र आकार व सरावसंच 7.1",
      semi: "6 Solids, Combined Toys & Practice Set 7.1",
      en: "3D Solids, Combined Shapes & Practice Set 7.1",
    },
    subtitle: {
      mr: "9वी उजळणी, गोल-वृत्तचिती कृती, उदा. १–३ व सरावसंच 7.1 (१२)",
      semi: "6 Shapes Recap, Recasting, Ex. 1–3 & Set 7.1 (12 Qs)",
      en: "Cuboid to Hemisphere, Melting & All 12 Qs of Set 7.1",
    },
    pagesRef: "Pages 140–146",
    isReady: true,
    href: "/books/geometry/mensuration/solids/",
  },
  {
    id: "frustum",
    number: 2,
    title: {
      mr: "शंकूछेद (Frustum of a Cone) व सरावसंच 7.2",
      semi: "Frustum of a Cone (3D Slice) & Practice Set 7.2",
      en: "Frustum of a Cone (शंकूछेद) & Practice Set 7.2",
    },
    subtitle: {
      mr: "तिरकस उंची l, बादली धारकता व सरावसंच 7.2 चे ३ प्रश्न",
      semi: "Bucket Capacity, Slant Height l & Guided Practice 7.2",
      en: "Cut-Cone Derivation, Bucket Litres & Practice Set 7.2",
    },
    pagesRef: "Pages 146–149",
    isReady: true,
    href: "/books/geometry/mensuration/frustum/",
  },
  {
    id: "sector-arc",
    number: 3,
    title: {
      mr: "वर्तुळपाकळी व वर्तुळकंस (सरावसंच 7.3)",
      semi: "Sector Area & Arc Length (Practice Set 7.3)",
      en: "Sector of a Circle, Arc Length & Set 7.3",
    },
    subtitle: {
      mr: "लघु/विशाल पाकळी, A = lr/2 आणि सरावसंच 7.3 चे १३ प्रश्न",
      semi: "Sector Disc Explorer, Ex. 1–3 & All 13 Qs of Set 7.3",
      en: "Sector Area, Arc Length Shortcut & Practice Set 7.3",
    },
    pagesRef: "Pages 149–156",
    isReady: true,
    href: "/books/geometry/mensuration/sector-arc/",
  },
  {
    id: "segments-set7",
    number: 4,
    title: {
      mr: "वर्तुळखंड (7.4) व संकीर्ण प्रश्नसंग्रह 7",
      semi: "Circle Segments (7.4) & Complete Problem Set 7",
      en: "Segments (Set 7.4) & Problem Set 7",
    },
    subtitle: {
      mr: "sin θ सूत्र, षट्कोन उदा., सरावसंच 7.4 व संकीर्ण ७ (Q1–Q12)",
      semi: "Segment = Sector − Δ, Hexagon & Problem Set 7 (Q1–Q12)",
      en: "Area of Segment, Practice 7.4 & Problem Set 7 (Q1–12)",
    },
    pagesRef: "Pages 156–163",
    isReady: true,
    href: "/books/geometry/mensuration/segments-set7/",
  },
];

export const MENSURATION_M1_CONCEPTS: (ConceptStep & {
  linkedShape?: SolidShapeId;
})[] = [
  {
    id: "recap-6-solids",
    linkedShape: "cone",
    title: {
      mr: "पायरी १: इयत्ता ९ वी उजळणी — ६ त्रिमितीय आकृत्या",
      semi: "Step 1: Class 9 Recap — 6 Essential 3D Solids",
      en: "Step 1: Class 9 Recap — All 6 Solid Figures (Pages 140–141)",
    },
    body: {
      mr: "इष्टिकाचिती, घन, वृत्तचिती, शंकू, गोल आणि अर्धगोल यांची वक्रपृष्ठफळ (CSA), एकूण पृष्ठफळ (TSA) व घनफळ (Volume) सूत्रे पक्की करा. लक्षात ठेवा: 1 लीटर = 1000 घ.सेमी (1 मी³ = 1000 लीटर).",
      semi: "Cuboid, Cube, Cylinder, Cone, Sphere व Hemisphere चे CSA, TSA व Volume formulas तपासा. वरील 3D मॉडेलवर कोणताही shape निवडून slider बदलून पहा!",
      en: "Review Curved Surface Area (CSA), Total Surface Area (TSA), and Volume across all 6 basic solids. Also remember capacity: 1 litre = 1000 cm³ and 1 m³ = 1000 litres!",
    },
    formulas: [
      {
        latex:
          "\\text{Cylinder: } \\text{CSA}=2\\pi rh \\;\\mid\\; \\text{TSA}=2\\pi r(r+h) \\;\\mid\\; V=\\pi r^2 h",
      },
      {
        latex:
          "\\text{Cone: } l=\\sqrt{r^2+h^2} \\;\\mid\\; \\text{CSA}=\\pi rl \\;\\mid\\; V=\\frac{1}{3}\\pi r^2 h",
      },
      {
        latex:
          "\\text{Sphere: } \\text{SA}=4\\pi r^2,\\; V=\\frac{4}{3}\\pi r^3 \\;\\mid\\; \\text{Hemisphere TSA}=3\\pi r^2",
      },
    ],
    note: {
      mr: "उदा. (१): 30×20×20 सेमी तेलाचा डबा = 12,000 सेमी³ = 12 लीटर तेल!",
      semi: "Let's Recall Ex. (1): 20 × 20 × 30 cm Oil Can = 12,000 cm³ = 12 Litres!",
      en: "Recall Ex. (1): 20 cm × 20 cm × 30 cm oil can = 12,000 cm³ = 12 litres.",
    },
  },
  {
    id: "sphere-cylinder-activity",
    linkedShape: "sphere",
    title: {
      mr: "पायरी २: विचार करूया (आकृती 7.3) व गोलाचे घनफळ कृती",
      semi: "Step 2: Sphere-in-Cylinder Ratios & Water Activity (Page 142)",
      en: "Step 2: Sphere inside Cylinder Ratios & Volume Activity",
    },
    body: {
      mr: "r त्रिज्येचा गोल तितक्याच त्रिज्येच्या (h = 2r) वृत्तचितीच्या आत बसवला तर: (१) त्रिज्या गुणोत्तर = 1 : 1, (२) वक्रपृष्ठफळ गुणोत्तर = 4πr² : 4πr² = 1 : 1, (३) घनफळ गुणोत्तर = 2πr³ : (4/3)πr³ = 3 : 2.",
      semi: "एका Cylinder (radius r, height 2r) मध्ये बरोबर बसणारा Sphere असेल तर दोन्हीचे Curved Area समान (1:1) असतात, आणि Volume चे ratio नेहमी 3 : 2 असते!",
      en: "When a sphere of radius r fits snugly inside a cylinder (height 2r): (1) Radii ratio = 1 : 1, (2) Cylinder CSA : Sphere SA = 1 : 1, (3) Cylinder Vol : Sphere Vol = 3 : 2!",
    },
    formulas: [
      {
        latex:
          "V_{\\text{cylinder}} = \\pi r^2(2r) = 2\\pi r^3 \\quad,\\quad V_{\\text{sphere}} = V - \\frac{1}{3}V = \\frac{4}{3}\\pi r^3",
      },
      {
        latex:
          "\\frac{V_{\\text{cylinder}}}{V_{\\text{sphere}}} = \\frac{2\\pi r^3}{\\frac{4}{3}\\pi r^3} = \\frac{3}{2}",
      },
    ],
  },
  {
    id: "melting-recasting",
    linkedShape: "cylinder",
    title: {
      mr: "पायरी ३: वितळवून नवीन आकार बनवणे (Melting & Recasting)",
      semi: "Step 3: Volume Conservation Rule (Melting Solids)",
      en: "Step 3: Melting & Recasting (Volume Stays Constant)",
    },
    body: {
      mr: "जेव्हा एक मोठा घन पदार्थ वितळवून अनेक लहान आकार बनवले जातात, किंवा पाणी एका भांड्यातून दुसऱ्या भांड्यात ओतले जाते, तेव्हा π ची किंमत न ठेवता दोन्ही बाजूंचा π रद्द करा — आकडेमोड खूप सोपी होते!",
      semi: "जेव्हा एक shape वितळवून n छोटे shapes बनवतात, तेव्हा मोठा Volume = n × छोटा Volume लावा. इथे π आधीच cancel होत असल्याने calculation खूप fast होते!",
      en: "When one solid melts into n smaller solids, equate Total Volume = n × Small Volume. Always keep π symbolic so it cancels out cleanly before dividing!",
    },
    formulas: [
      {
        latex:
          "n = \\frac{\\text{Volume of Large Solid}}{\\text{Volume of 1 Small Solid}} = \\frac{\\frac{4}{3}\\pi r^3}{\\pi R^2 H}",
      },
      {
        latex:
          "\\text{Ex. 2: } r=30 \\to R=10, H=6 \\implies n = \\frac{\\frac{4}{3}(30)^3}{10^2 \\times 6} = 60\\text{ cylinders}",
      },
    ],
  },
  {
    id: "combined-solids",
    linkedShape: "tent",
    title: {
      mr: "पायरी ४: संमिश्र आकृतींचे पृष्ठफळ (तंबू व खेळणी)",
      semi: "Step 4: Combined Solids Surface Area Rule (No Double Counting!)",
      en: "Step 4: Combined Solids (Add Only Exposed Surfaces!)",
    },
    body: {
      mr: "दोन आकार एकमेकांवर चिकटवल्यास (उदा. सर्कसचा तंबू किंवा खेळणे) मधली जोडलेली वर्तुळे झाकली जातात! म्हणून एकूण पृष्ठफळासाठी फक्त बाहेरून दिसणारे वक्रपृष्ठफळ (CSA) मिळवा — घनफळात मात्र थेट दोन्हींची बेरीज करतात.",
      semi: "Combined solid चे Volume काढताना सरळ बेरीज (V₁ + V₂) करा. पण Surface Area काढताना आत लपलेला base मोजू नका — फक्त बाहेरची CSA जोडा!",
      en: "For combined toys or tents, Volumes simply add up (V₁ + V₂). But for Surface Area, NEVER include hidden joined bases — add only the exposed Curved Surface Areas!",
    },
    formulas: [
      {
        latex:
          "\\text{Tent Canvas} = 2\\pi rH + \\pi rl = \\pi r(2H + l)",
      },
      {
        latex:
          "\\text{Toy (Hemi + Cyl + Cone) SA} = 2\\pi r^2 + 2\\pi rH + \\pi rl",
      },
    ],
    note: {
      mr: "आता 'सरावसंच 7.1 व उदा.' टॅब उघडून सर्व 12 प्रश्न आणि 3 सोडवलेली उदाहरणे तपासा!",
      semi: "आता शेजारच्या Tab मध्ये Ex. 1–3 आणि सरावसंच 7.1 चे सर्व 12 प्रश्न सोडवून पहा!",
      en: "Open the 'Practice 7.1 + Ex.' tab to step through Solved Ex. 1–3 and all 12 problems of Set 7.1!",
    },
  },
];

export const MENSURATION_P71_PROBLEMS: MensurationProblem[] = [
  // ---------- SOLVED EXAMPLES 1-3 (Pages 143-144) ----------
  {
    id: "m1-ex1",
    code: "Ex. 1 (Tank)",
    category: "examples",
    marks: 3,
    shape: "cylinder",
    prompt: {
      mr: "सोडवलेले उदा. (१): वृत्तचिती आकाराच्या टाकीची त्रिज्या 2.8 मी व उंची 3.5 मी आहे. टाकीत किती लीटर पाणी मावेल व रोज 70 लीटरप्रमाणे ते किती व्यक्तींना पुरेल?",
      semi: "Solved Ex. (1): Tank r = 2.8 m, h = 3.5 m. पाण्याची धारकता (Litres) व 70 L/day ने किती व्यक्तींना पाणी पुरेल? (π = 22/7)",
      en: "Solved Ex. (1): Cylindrical water tank has r = 2.8 m, h = 3.5 m. Find water in litres and persons served at 70 L/person.",
    },
    statementLatex: "r = 2.8\\text{ m} \\;,\\; h = 3.5\\text{ m} \\;,\\; 1\\text{ m}^3 = 1000\\text{ L}",
    steps: [
      {
        hint: {
          mr: "वृत्तचिती टाकीचे घनफळ πr²h काढा (π = 22/7):",
          semi: "Cylinder volume काढा:",
          en: "Calculate tank volume V = πr²h:",
        },
        latex:
          "V = \\frac{22}{7} \\times 2.8 \\times 2.8 \\times 3.5 = 86.24\\text{ m}^3",
      },
      {
        hint: {
          mr: "1 मी³ = 1000 लीटर असल्याने 1000 ने गुणा व 70 ने भागा:",
          semi: "Litres मध्ये बदलून 70 ने divide करा:",
          en: "Convert m³ to litres (×1000) and divide by 70:",
        },
        latex:
          "\\text{Litres} = 86.24 \\times 1000 = 86,240\\text{ L} \\implies \\text{Persons} = \\frac{86240}{70} = 1232",
      },
    ],
    answerLatex: "86,240\\text{ Litres} \\;,\\quad 1232\\text{ persons}",
  },
  {
    id: "m1-ex2",
    code: "Ex. 2 (Melt)",
    category: "examples",
    marks: 3,
    shape: "sphere",
    prompt: {
      mr: "सोडवलेले उदा. (२): 30 सेमी त्रिज्येचा भरीव गोल वितळवून 10 सेमी त्रिज्या व 6 सेमी उंचीच्या किती वृत्तचिती तयार होतील?",
      semi: "Solved Ex. (2): 30 cm त्रिज्येचा Sphere वितळवून R = 10 cm, H = 6 cm चे किती Cylinders बनतील?",
      en: "Solved Ex. (2): How many solid cylinders (R = 10 cm, H = 6 cm) can be made by melting a sphere of radius 30 cm?",
    },
    statementLatex: "r_{\\text{sphere}} = 30\\text{ cm} \\implies R = 10\\text{ cm},\\; H = 6\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "n = गोलाचे घनफळ / एका वृत्तचितीचे घनफळ (π रद्द करा):",
          semi: "दोन्ही घनफळांचा भागाकार करा:",
          en: "Divide Sphere volume by Cylinder volume (cancel π):",
        },
        latex:
          "n = \\frac{\\frac{4}{3}\\pi r^3}{\\pi R^2 H} = \\frac{\\frac{4}{3} \\times 30 \\times 30 \\times 30}{10 \\times 10 \\times 6} = 60",
      },
    ],
    answerLatex: "n = 60\\text{ cylinders}",
  },
  {
    id: "m1-ex3",
    code: "Ex. 3 (Tent)",
    category: "examples",
    marks: 4,
    shape: "tent",
    prompt: {
      mr: "सोडवलेले उदा. (३): सर्कस तंबूचा खालचा भाग वृत्तचिती (उंची 15 मी) व वरचा शंकू आहे. तळाचा व्यास 48 मी व एकूण उंची 33 मी असल्यास लागणारे कापड व हवेचे घनफळ काढा.",
      semi: "Solved Ex. (3): Circus Tent (d = 48 m → r = 24 m, Cyl H = 15 m, Total = 33 m). Canvas Area व Air Volume काढा.",
      en: "Solved Ex. (3): Circus tent (diameter 48 m, cylinder height 15 m, total height 33 m). Find canvas area & air volume.",
    },
    statementLatex: "r = 24\\text{ m} \\;,\\; H = 15\\text{ m} \\;,\\; h_{\\text{cone}} = 33 - 15 = 18\\text{ m}",
    steps: [
      {
        hint: {
          mr: "शंकूची तिरकस उंची l = √(r² + h²) काढा:",
          semi: "पायथागोरसने slant height l काढा:",
          en: "Compute slant height l of conical top:",
        },
        latex: "l = \\sqrt{24^2 + 18^2} = \\sqrt{576 + 324} = \\sqrt{900} = 30\\text{ m}",
      },
      {
        hint: {
          mr: "कापड = वृत्तचिती CSA + शंकू CSA = πr(2H + l):",
          semi: "Canvas area = πr(2H + l):",
          en: "Canvas needed = Cylinder CSA + Cone CSA:",
        },
        latex:
          "\\text{Canvas} = \\frac{22}{7} \\times 24 (30 + 30) = \\frac{22}{7} \\times 24 \\times 60 = 4525.71\\text{ m}^2",
      },
      {
        hint: {
          mr: "हवेचे घनफळ = πr²H + (1/3)πr²h:",
          semi: "Total Volume = πr²(H + h/3):",
          en: "Volume of air inside tent:",
        },
        latex:
          "V = \\frac{22}{7} \\times 576 \\times \\left(15 + \\frac{18}{3}\\right) = \\frac{22}{7} \\times 576 \\times 21 = 38,016\\text{ m}^3",
      },
    ],
    answerLatex: "\\text{Canvas} = 4525.71\\text{ m}^2 \\;,\\quad V = 38,016\\text{ m}^3",
  },

  // ---------- PRACTICE SET 7.1 (Q1 - Q12, Pages 145-146) ----------
  {
    id: "ps71-q1",
    code: "7.1 • Q1",
    category: "ps71",
    marks: 2,
    shape: "cone",
    prompt: {
      mr: "एका शंकूच्या तळाची त्रिज्या 1.5 सेमी असून लंब उंची 5 सेमी आहे, तर त्या शंकूचे घनफळ काढा.",
      semi: "शंकूची radius = 1.5 cm व height = 5 cm असल्यास Volume काढा.",
      en: "Find the volume of a cone if radius = 1.5 cm and perpendicular height = 5 cm.",
    },
    statementLatex: "r = 1.5\\text{ cm} \\;,\\quad h = 5\\text{ cm} \\;,\\quad \\pi = 3.14",
    steps: [
      {
        hint: {
          mr: "शंकूचे घनफळ = (1/3)πr²h सूत्र वापरा:",
          semi: "Formula मध्ये किमती ठेवा:",
          en: "Apply cone volume formula:",
        },
        latex:
          "V = \\frac{1}{3} \\times \\frac{22}{7} \\times 1.5 \\times 1.5 \\times 5 = \\frac{165}{14} \\approx 11.79\\text{ cm}^3 \\;\\; (\\text{or } 11.78\\text{ cm}^3\\text{ if }\\pi=3.14)",
      },
    ],
    answerLatex: "V = 11.79\\text{ cm}^3\\;(\\pi=\\tfrac{22}{7}) \\;/\\; 11.78\\text{ cm}^3\\;(\\pi=3.14)",
  },
  {
    id: "ps71-q2",
    code: "7.1 • Q2",
    category: "ps71",
    marks: 2,
    shape: "sphere",
    prompt: {
      mr: "6 सेमी व्यास असलेल्या गोलाचे घनफळ काढा.",
      semi: "6 cm diameter असलेल्या Sphere चे Volume काढा.",
      en: "Find the volume of a sphere of diameter 6 cm.",
    },
    statementLatex: "d = 6\\text{ cm} \\implies r = 3\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "त्रिज्या r = 6/2 = 3 सेमी. आता V = (4/3)πr³ लावा:",
          semi: "r = 3 cm ठेवून V = (4/3)πr³ सोडवा:",
          en: "With r = 3 cm, compute V = (4/3)πr³:",
        },
        latex:
          "V = \\frac{4}{3} \\times 3.14 \\times 3^3 = 4 \\times 3.14 \\times 9 = 113.04\\text{ cm}^3",
      },
    ],
    answerLatex: "V = 113.04\\text{ cm}^3",
  },
  {
    id: "ps71-q3",
    code: "7.1 • Q3",
    category: "ps71",
    marks: 2,
    shape: "cylinder",
    prompt: {
      mr: "एका लंबवृत्तचितीच्या तळाची त्रिज्या 5 सेमी व उंची 40 सेमी असेल, तर तिचे एकूण पृष्ठफळ काढा.",
      semi: "Cylinder r = 5 cm, h = 40 cm असल्यास Total Surface Area काढा.",
      en: "Find the total surface area of a cylinder if radius = 5 cm and height = 40 cm.",
    },
    statementLatex: "r = 5\\text{ cm} \\;,\\quad h = 40\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "एकूण पृष्ठफळ = 2πr(r + h) वापरा:",
          semi: "TSA = 2πr(r + h) मध्ये किमती ठेवा:",
          en: "Substitute into TSA = 2πr(r + h):",
        },
        latex:
          "\\text{TSA} = 2 \\times 3.14 \\times 5 \\times (5 + 40) = 31.4 \\times 45 = 1413\\text{ cm}^2",
      },
    ],
    answerLatex: "\\text{TSA} = 1413\\text{ cm}^2",
  },
  {
    id: "ps71-q4",
    code: "7.1 • Q4",
    category: "ps71",
    marks: 2,
    shape: "sphere",
    prompt: {
      mr: "एका गोलाची त्रिज्या 7 सेमी असेल, तर त्याचे वक्रपृष्ठफळ काढा.",
      semi: "Sphere radius r = 7 cm असल्यास Surface Area काढा.",
      en: "Find the surface area of a sphere of radius 7 cm.",
    },
    statementLatex: "r = 7\\text{ cm} \\;,\\quad \\pi = \\frac{22}{7}",
    steps: [
      {
        hint: {
          mr: "गोलाचे पृष्ठफळ = 4πr² वापरा:",
          semi: "SA = 4 × (22/7) × 7²:",
          en: "Apply SA = 4πr²:",
        },
        latex:
          "\\text{SA} = 4 \\times \\frac{22}{7} \\times 7 \\times 7 = 88 \\times 7 = 616\\text{ cm}^2",
      },
    ],
    answerLatex: "\\text{SA} = 616\\text{ cm}^2",
  },
  {
    id: "ps71-q5",
    code: "7.1 • Q5",
    category: "ps71",
    marks: 3,
    shape: "cuboid",
    prompt: {
      mr: "धातूच्या एका इष्टिकाचितीची लांबी, रुंदी आणि उंची अनुक्रमे 44 सेमी, 21 सेमी आणि 12 सेमी आहे. ती वितळवून 24 सेमी उंचीचा शंकू तयार केला, तर शंकूची त्रिज्या काढा.",
      semi: "44×21×12 cm Cuboid वितळवून 24 cm उंचीचा Cone बनवला, तर त्याची radius काढा.",
      en: "A metal cuboid (44 × 21 × 12 cm) is melted into a cone of height 24 cm. Find the cone's base radius.",
    },
    statementLatex: "l\\cdot b\\cdot h = 44 \\times 21 \\times 12 \\;,\\quad h_{\\text{cone}} = 24\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "शंकूचे घनफळ = इष्टिकाचितीचे घनफळ:",
          semi: "Volume of Cone = Volume of Cuboid:",
          en: "Equate Volume of Cone = Volume of Cuboid:",
        },
        latex: "\\frac{1}{3} \\times \\frac{22}{7} \\times r^2 \\times 24 = 44 \\times 21 \\times 12",
      },
      {
        hint: {
          mr: "r² काढून वर्गमूळ घ्या:",
          semi: "Cancel करून r काढा:",
          en: "Simplify for r² and take square root:",
        },
        latex:
          "r^2 = \\frac{44 \\times 21 \\times 12 \\times 7}{22 \\times 8} = 2 \\times 21 \\times \\frac{3}{2} \\times 7 = 441 \\implies r = 21\\text{ cm}",
      },
    ],
    answerLatex: "r = 21\\text{ cm}",
  },
  {
    id: "ps71-q6",
    code: "7.1 • Q6",
    category: "ps71",
    marks: 3,
    shape: "cone",
    prompt: {
      mr: "आकृती 7.8 (शंक्वाकृती जग: r = 3.5, h = 10 सेमी) व आकृती 7.9 (वृत्तचिती भांडे: r = 7, h = 10 सेमी) पाहून भांड्यात किती जग भरून पाणी मावेल ते काढा.",
      semi: "Conical jug (r = 3.5, h = 10) ने Cylindrical pot (R = 7, H = 10) मध्ये किती जग पाणी मावेल?",
      en: "How many conical water jugs (r = 3.5 cm, h = 10 cm) can fill the cylindrical pot (R = 7 cm, H = 10 cm)?",
    },
    statementLatex: "n = \\frac{V_{\\text{pot}}}{V_{\\text{jug}}}",
    steps: [
      {
        hint: {
          mr: "वृत्तचितीच्या घनफळाला शंकूच्या घनफळाने भागा (π आणि 10 रद्द होतात):",
          semi: "दोन्ही घनफळांचा भागाकार करा:",
          en: "Divide cylinder volume by cone volume (π and 10 cancel cleanly):",
        },
        latex:
          "n = \\frac{\\pi R^2 H}{\\frac{1}{3}\\pi r^2 h} = \\frac{7 \\times 7 \\times 10}{\\frac{1}{3} \\times 3.5 \\times 3.5 \\times 10} = 3 \\times 2 \\times 2 = 12",
      },
    ],
    answerLatex: "12\\text{ jugs}",
  },
  {
    id: "ps71-q7",
    code: "7.1 • Q7",
    category: "ps71",
    marks: 3,
    shape: "tent",
    prompt: {
      mr: "वृत्तचितीवर समान तळाचा शंकू ठेवला आहे. वृत्तचितीची उंची 3 सेमी व तळाचे क्षेत्रफळ 100 चौसेमी आहे. एकूण घनफळ 500 घसेमी असल्यास संपूर्ण उंची काढा.",
      semi: "Cylinder (H = 3 cm, Base Area = 100 cm²) वर Cone ठेवला आहे. Total Vol = 500 cm³ तर एकूण उंची काढा.",
      en: "A cone stands on a cylinder of equal base (100 cm²). Cylinder height = 3 cm, total volume = 500 cm³. Find total height.",
    },
    statementLatex: "\\pi r^2 = 100\\text{ cm}^2 \\;,\\; H = 3\\text{ cm} \\;,\\; V_{\\text{total}} = 500\\text{ cm}^3",
    steps: [
      {
        hint: {
          mr: "एकूण घनफळ = वृत्तचिती + शंकू = πr²H + (1/3)πr²h:",
          semi: "Base area πr² = 100 वापरून आधी h काढा:",
          en: "Substitute πr² = 100 into Total Volume = πr²H + (1/3)πr²h:",
        },
        latex:
          "500 = (100 \\times 3) + \\frac{1}{3}(100)h \\implies 200 = \\frac{100}{3}h \\implies h = 6\\text{ cm}",
      },
      {
        hint: {
          mr: "संपूर्ण घनाकृतीची उंची = H + h:",
          semi: "दोन्ही उंची जोडा:",
          en: "Add cylinder height H + cone height h:",
        },
        latex: "\\text{Total Height} = 3 + 6 = 9\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Total Height} = 9\\text{ cm}",
  },
  {
    id: "ps71-q8",
    code: "7.1 • Q8",
    category: "ps71",
    marks: 4,
    shape: "tent",
    prompt: {
      mr: "आकृती 7.11 मध्ये अर्धगोल, वृत्तचिती व शंकूपासून बनलेल्या खेळण्याचे एकूण पृष्ठफळ काढा (r = 3, वृत्तचिती H = 40, शंकू h = 4 सेमी).",
      semi: "Fig. 7.11 Toy (Hemisphere + Cylinder + Cone): r = 3, Cyl H = 40, Cone h = 4 cm. Total Surface Area काढा.",
      en: "Find the total surface area of the rocket toy (Hemisphere r=3 + Cylinder H=40 + Cone h=4 cm).",
    },
    statementLatex: "r = 3\\text{ cm} \\;,\\; H = 40\\text{ cm} \\;,\\; h = 4\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "शंकूची तिरकस उंची l = √(3² + 4²) = 5 सेमी:",
          semi: "पायथागोरस त्रिकुट 3-4-5 ने l = 5 cm:",
          en: "Find cone slant height l = √(3² + 4²) = 5 cm:",
        },
        latex: "l = \\sqrt{3^2 + 4^2} = 5\\text{ cm}",
      },
      {
        hint: {
          mr: "तिन्ही बाह्य वक्रपृष्ठफळांची बेरीज (2πr² + 2πrH + πrl):",
          semi: "πr सामाईक काढून बेरीज करा (π = 22/7):",
          en: "Add exposed CSAs (Hemisphere + Cylinder + Cone):",
        },
        latex:
          "\\text{TSA} = \\pi r(2r + 2H + l) = \\pi \\times 3(6 + 80 + 5) = 273\\pi\\text{ cm}^2 = 858\\text{ cm}^2",
      },
    ],
    answerLatex: "\\text{TSA} = 273\\pi\\text{ cm}^2\\;(= 858\\text{ cm}^2)",
  },
  {
    id: "ps71-q9",
    code: "7.1 • Q9",
    category: "ps71",
    marks: 2,
    shape: "cylinder",
    prompt: {
      mr: "वृत्तचिती आकाराच्या 10 सेमी लांबीच्या वेष्टनात 7 मिमी त्रिज्या व 5 मिमी उंचीच्या किती चपट्या गोळ्या मावतील?",
      semi: "10 cm लांब wrapper मध्ये 7 mm radius व 5 mm जाडीच्या किती tablets मावतील?",
      en: "In a 10 cm long cylindrical wrapper (diameter 14 mm), how many tablets of radius 7 mm & thickness 5 mm fit?",
    },
    statementLatex: "H = 10\\text{ cm} = 100\\text{ mm} \\;,\\; r = 7\\text{ mm} \\;,\\; h = 5\\text{ mm}",
    steps: [
      {
        hint: {
          mr: "एकक समान करा (10 सेमी = 100 मिमी) आणि घनफळांचा भागाकार करा:",
          semi: "लांबी मिमी मध्ये बदलून divide करा:",
          en: "Convert 10 cm = 100 mm and divide wrapper volume by 1 tablet volume:",
        },
        latex:
          "n = \\frac{\\pi r^2 H}{\\pi r^2 h} = \\frac{100}{5} = 20\\text{ tablets}",
      },
    ],
    answerLatex: "n = 20\\text{ tablets}",
  },
  {
    id: "ps71-q10",
    code: "7.1 • Q10",
    category: "ps71",
    marks: 3,
    shape: "tent",
    prompt: {
      mr: "आकृती 7.13 मध्ये अर्धगोल व शंकू पासून बनलेल्या खेळण्याचे घनफळ व पृष्ठफळ काढा (r = 3 सेमी, शंकू उंची h = 4 सेमी, π = 3.14).",
      semi: "Hemisphere + Cone Toy (r = 3 cm, Cone h = 4 cm): Volume आणि Surface Area काढा (π = 3.14).",
      en: "Fig. 7.13 toy consists of a hemisphere (r=3) and cone (h=4 cm). Find volume & surface area. (π = 3.14)",
    },
    statementLatex: "r = 3\\text{ cm} \\;,\\; h = 4\\text{ cm} \\implies l = 5\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "खेळण्याचे घनफळ = अर्धगोल + शंकू = (2/3)πr³ + (1/3)πr²h:",
          semi: "Total Volume काढा:",
          en: "Total Volume = Hemisphere + Cone:",
        },
        latex:
          "V = \\frac{1}{3}\\pi r^2(2r + h) = \\frac{1}{3} \\times 3.14 \\times 9(6 + 4) = 94.20\\text{ cm}^3",
      },
      {
        hint: {
          mr: "पृष्ठफळ = अर्धगोल CSA + शंकू CSA = 2πr² + πrl:",
          semi: "Total Surface Area = πr(2r + l):",
          en: "Total Surface Area = πr(2r + l):",
        },
        latex:
          "\\text{SA} = 3.14 \\times 3(6 + 5) = 9.42 \\times 11 = 103.62\\text{ cm}^2",
      },
    ],
    answerLatex: "V = 94.20\\text{ cm}^3 \\;,\\quad \\text{SA} = 103.62\\text{ cm}^2",
  },
  {
    id: "ps71-q11",
    code: "7.1 • Q11",
    category: "ps71",
    marks: 3,
    shape: "sphere",
    prompt: {
      mr: "आकृती 7.14 मधील 42 सेमी व्यास असलेल्या बीच बॉलचे पृष्ठफळ व घनफळ काढा.",
      semi: "42 cm diameter असलेल्या Beach Ball चे Surface Area व Volume काढा.",
      en: "Find the surface area and volume of the beach ball of diameter 42 cm.",
    },
    statementLatex: "d = 42\\text{ cm} \\implies r = 21\\text{ cm} \\;,\\quad \\pi = 3.14\\;(\\text{or }\\tfrac{22}{7})",
    steps: [
      {
        hint: {
          mr: "पृष्ठफळ = 4πr² (उत्तरसूची पृ. १६८ नुसार π = 3.14):",
          semi: "SA = 4 × 3.14 × 21² (किंवा 22/7):",
          en: "Compute Surface Area = 4πr² (Key p. 168 uses π = 3.14):",
        },
        latex: "\\text{SA} = 4 \\times 3.14 \\times 21^2 = 5538.96\\text{ cm}^2 \\;\\; (\\text{or } 5544\\text{ cm}^2\\text{ with }\\tfrac{22}{7})",
      },
      {
        hint: {
          mr: "घनफळ = (4/3)πr³ (π = 3.14):",
          semi: "Volume = (4/3) × 3.14 × 21³:",
          en: "Compute Volume = (4/3)πr³:",
        },
        latex:
          "V = \\frac{4}{3} \\times 3.14 \\times 21^3 = 38,772.72\\text{ cm}^3 \\;\\; (\\text{or } 38,808\\text{ cm}^3\\text{ with }\\tfrac{22}{7})",
      },
    ],
    answerLatex: "\\text{SA} = 5538.96\\text{ cm}^2,\\; V = 38772.72\\text{ cm}^3\\;(\\text{or }5544,\\;38808\\text{ with }\\tfrac{22}{7})",
  },
  {
    id: "ps71-q12",
    code: "7.1 • Q12",
    category: "ps71",
    marks: 3,
    shape: "cylinder",
    prompt: {
      mr: "14 सेमी व्यास व 30 सेमी उंचीच्या वृत्तचिती ग्लासमधील पाण्यात 2 सेमी व्यासाची गोळी बुडवली आहे, तर फक्त पाण्याचे घनफळ काढा.",
      semi: "Cylindrical glass (d=14, h=30) मधून 2 cm diameter ची गोळी वजा करून पाण्याचे घनफळ काढा.",
      en: "A cylindrical glass (diameter 14 cm, water height 30 cm) has an immersed metal sphere (diameter 2 cm). Find water volume.",
    },
    statementLatex: "R = 7\\text{ cm},\\; H = 30\\text{ cm} \\;,\\; r_{\\text{ball}} = 1\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "एकूण पातळीतील घनफळ = πR²H आणि गोळीचे घनफळ = (4/3)πr³:",
          semi: "पाण्याचे घनफळ = Glass Volume − Sphere Volume:",
          en: "Water volume = Cylinder volume up to 30 cm − Sphere volume:",
        },
        latex:
          "V_{\\text{water}} = \\pi(7^2)(30) - \\frac{4}{3}\\pi(1)^3 = \\pi\\left(1470 - \\frac{4}{3}\\right) \\approx 1468.67\\pi\\text{ cm}^3 \\;(\\approx 4611.61\\text{ cm}^3)",
      },
    ],
    answerLatex: "V_{\\text{water}} = 1468.67\\pi\\text{ cm}^3\\;(\\approx 4611.61\\text{ cm}^3)",
  },
];

export const MENSURATION_M1_QUIZ: TrigQuizQuestion[] = [
  {
    id: "m71-q1",
    question: {
      mr: "संकीर्ण 7 (4): तळाची त्रिज्या 7 सेमी व उंची 24 सेमी असलेल्या शंकूचे वक्रपृष्ठफळ किती?",
      semi: "Problem Set 7 (4): Cone r = 7 cm, h = 24 cm → Curved Surface Area?",
      en: "Problem Set 7 (4): Find the curved surface area of a cone of radius 7 cm and height 24 cm.",
    },
    options: [
      { label: "440 cm²", correct: false },
      { label: "550 cm²", correct: true },
      { label: "330 cm²", correct: false },
      { label: "110 cm²", correct: false },
    ],
    explanation: {
      mr: "तिरकस उंची l = √(7² + 24²) = 25 सेमी. म्हणून वक्रपृष्ठफळ = πrl = (22/7) × 7 × 25 = 550 चौसेमी!",
      semi: "Pythagoras ने l = 25 cm. म्हणून CSA = πrl = (22/7) × 7 × 25 = 550 cm²!",
      en: "Slant height l = √(7² + 24²) = 25 cm. Thus CSA = (22/7) × 7 × 25 = 550 cm².",
    },
    explanationLatex:
      "l = \\sqrt{7^2 + 24^2} = 25 \\implies \\text{CSA} = \\frac{22}{7} \\times 7 \\times 25 = 550\\text{ cm}^2",
  },
  {
    id: "m71-q2",
    question: {
      mr: "संकीर्ण 7 (6): एक शंकू वितळवून त्याच त्रिज्येची 5 सेमी उंचीची वृत्तचिती बनवली, तर शंकूची उंची किती?",
      semi: "Problem Set 7 (6): Cone melted into same-radius Cylinder of height 5 cm. Cone height?",
      en: "Problem Set 7 (6): A cone melts into a cylinder of same radius & height 5 cm. Find the cone's height.",
    },
    options: [
      { label: "15 cm", correct: true },
      { label: "10 cm", correct: false },
      { label: "18 cm", correct: false },
      { label: "5 cm", correct: false },
    ],
    explanation: {
      mr: "(1/3)πr²h_cone = πr²(5) ⇒ h_cone = 3 × 5 = 15 सेमी!",
      semi: "समान तळ असताना शंकूची उंची वृत्तचितीच्या 3 पट (3 × 5 = 15 cm) असते!",
      en: "(1/3)πr²h_cone = πr²(5) ⇒ h_cone = 3 × 5 = 15 cm.",
    },
    explanationLatex:
      "\\frac{1}{3}\\pi r^2 h_{\\text{cone}} = \\pi r^2 (5) \\implies h_{\\text{cone}} = 15\\text{ cm}",
  },
  {
    id: "m71-q3",
    question: {
      mr: "संकीर्ण 7 (5): 5 सेमी त्रिज्येच्या वृत्तचितीचे वक्रपृष्ठफळ 440 सेमी² असल्यास तिची उंची किती?",
      semi: "Problem Set 7 (5): Cylinder CSA = 440 cm² व r = 5 cm → Height?",
      en: "Problem Set 7 (5): Curved surface area of a cylinder is 440 cm² and radius is 5 cm. Find height.",
    },
    options: [
      { label: "44/π cm", latex: "\\frac{44}{\\pi}\\text{ cm}", correct: true },
      { label: "22π cm", latex: "22\\pi\\text{ cm}", correct: false },
      { label: "44π cm", latex: "44\\pi\\text{ cm}", correct: false },
      { label: "22/π cm", latex: "\\frac{22}{\\pi}\\text{ cm}", correct: false },
    ],
    explanation: {
      mr: "2π(5)h = 440 ⇒ 10πh = 440 ⇒ h = 44/π सेमी!",
      semi: "2πrh = 440 मध्ये r = 5 ठेवल्यास 10πh = 440 ⇒ h = 44/π cm.",
      en: "2π(5)h = 440 gives 10πh = 440, so h = 44/π cm.",
    },
    explanationLatex: "2\\pi(5)h = 440 \\implies h = \\frac{44}{\\pi}\\text{ cm}",
  },
  {
    id: "m71-q4",
    question: {
      mr: "विचार करूया (आकृती 7.3): वृत्तचितीच्या आत बसलेल्या गोलाचे घनफळ व वृत्तचितीचे घनफळ यांचे गुणोत्तर (Cyl : Sphere) किती?",
      semi: "Fig. 7.3 Let's Think: Sphere inside snug Cylinder — Volume ratio (Cyl : Sphere)?",
      en: "Let's Think (Fig. 7.3): Ratio of Volume of Cylinder to Volume of snug inscribed Sphere?",
    },
    options: [
      { label: "1 : 1", correct: false },
      { label: "3 : 2", correct: true },
      { label: "2 : 1", correct: false },
      { label: "4 : 3", correct: false },
    ],
    explanation: {
      mr: "2πr³ : (4/3)πr³ = 6 : 4 = 3 : 2!",
      semi: "Cylinder Vol (2πr³) ÷ Sphere Vol (4/3 πr³) = 3 : 2!",
      en: "V_cyl : V_sphere = 2πr³ : (4/3)πr³ = 3 : 2.",
    },
    explanationLatex: "\\frac{2\\pi r^3}{\\frac{4}{3}\\pi r^3} = \\frac{3}{2}",
  },
  {
    id: "m71-q5",
    question: {
      mr: "संकीर्ण 7 (8): 1 घनमीटर (1 m³) घनफळ असलेल्या घनाच्या बाजूची लांबी किती सेमी असेल?",
      semi: "Problem Set 7 (8): Side of a cube of volume 1 m³ (in cm)?",
      en: "Problem Set 7 (8): Find the side of a cube of volume 1 m³.",
    },
    options: [
      { label: "1 cm", correct: false },
      { label: "10 cm", correct: false },
      { label: "100 cm", correct: true },
      { label: "1000 cm", correct: false },
    ],
    explanation: {
      mr: "1 मी³ घनाची बाजू = 1 मीटर = 100 सेमी!",
      semi: "Volume = 1 m³ ⇒ बाजू = 1 m = 100 cm.",
      en: "Side of a 1 m³ cube is 1 m = 100 cm.",
    },
    explanationLatex: "l^3 = 1\\text{ m}^3 \\implies l = 1\\text{ m} = 100\\text{ cm}",
  },
  {
    id: "m71-q6",
    question: {
      mr: "भरीव अर्धगोलाचे एकूण पृष्ठफळ (Solid Hemisphere TSA) किती असते?",
      semi: "What is the Total Surface Area of a solid hemisphere?",
      en: "Total Surface Area of a solid hemisphere of radius r:",
    },
    options: [
      { label: "2πr²", latex: "2\\pi r^2", correct: false },
      { label: "3πr²", latex: "3\\pi r^2", correct: true },
      { label: "4πr²", latex: "4\\pi r^2", correct: false },
      { label: "(2/3)πr³", latex: "\\frac{2}{3}\\pi r^3", correct: false },
    ],
    explanation: {
      mr: "वक्रपृष्ठफळ 2πr² + सपाट वर्तुळाकार पाया πr² = एकूण 3πr²!",
      semi: "Curved (2πr²) + Flat Base Circle (πr²) = 3πr².",
      en: "Curved surface (2πr²) + flat circular base (πr²) = 3πr².",
    },
    explanationLatex: "2\\pi r^2 + \\pi r^2 = 3\\pi r^2",
  },
];
