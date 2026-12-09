import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type AppSceneId = "broken-tree" | "two-buildings" | "kite-flight";

export type Module4Category = "ps62" | "prob6-sums" | "prob6-proofs";

export interface Module4Problem {
  id: string;
  code: string;
  category: Module4Category;
  marks: 2 | 3 | 4;
  scene: AppSceneId;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const MODULE4_CONCEPTS: (ConceptStep & {
  linkedScene: AppSceneId;
})[] = [
  {
    id: "broken-tree-rule",
    linkedScene: "broken-tree",
    title: {
      mr: "प्रकार १: वादळामुळे मोडलेले झाड (उदा. ५ व सरावसंच 6.2 Q5)",
      semi: "Type 1: Storm-Broken Tree (Total Height = x + y)",
      en: "Type 1: Storm-Broken Tree (Solved Ex. 5 & Q5)",
    },
    body: {
      mr: "झाड C या ठिकाणी मोडल्यास उभा भाग BC = x आणि वाकून जमिनीला टेकलेला कर्ण CD = y होतो. म्हणून झाडाची मूळ उंची म्हणजे दोन्ही तुकड्यांची बेरीज (x + y) काढावी लागते!",
      semi: "झाड मध्येच तुटल्यावर उरलेली उंची BC = x असते आणि तुटलेला वरचा भाग AC हा कर्ण CD = y बनतो. म्हणून झाडाची total height = x + y असते!",
      en: "When a tree snaps at C, the standing trunk BC = x and the slanted fallen top CD = y form a right triangle. Total original height = x + y!",
    },
    formulas: [
      {
        latex:
          "\\tan\\theta = \\frac{x}{BD} \\;\\;(\\text{Find } x) \\quad,\\quad \\cos\\theta = \\frac{BD}{y} \\;\\;(\\text{Find Hypotenuse } y)",
      },
      {
        latex: "\\text{Original Tree Height } AB = x + y",
      },
    ],
    note: {
      mr: "वरच्या 3D दृश्यात तुटलेला भाग (पिवळा-नारंगी) आणि तुटक रेषेतील मूळ उभा भाग (C → A) दोन्ही पहा!",
      semi: "3D मध्ये dotted वरची रेषा पहा — तुटलेला भाग CD ची लांबी मूळ वरच्या भागाइतकीच (AC = CD = y) असते!",
      en: "Look at the dashed upright extension in 3D: the fallen slanted branch CD equals the original top segment AC!",
    },
  },
  {
    id: "two-buildings-rule",
    linkedScene: "two-buildings",
    title: {
      mr: "प्रकार २: समोरासमोरील दोन इमारती / खांब (सरावसंच 6.2 Q3, Q4)",
      semi: "Type 2: Two Buildings / Poles (Rectangle + Triangle)",
      en: "Type 2: Two Buildings / Poles Across a Road",
    },
    body: {
      mr: "लहान इमारतीच्या छतावरून मोठ्या इमारतीवर आडवा लंब टाकला की खाली एक आयत (उंची h₁ आणि रुंदी = रस्ता) तयार होतो, आणि वरच्या भागासाठी फक्त ΔECA या काटकोन त्रिकोणात उरलेली उंची (h₂ − h₁) काढतात.",
      semi: "दोन buildings समोर असतील तर खाली rectangle बनतो (height h₁) आणि वर उरलेल्या Δ मध्ये (h₂ − h₁) वर tan θ किंवा sin θ लावावे लागते!",
      en: "Drawing a horizontal segment from the shorter roof creates a rectangle below (height h₁) and a right triangle above for the height difference (h₂ − h₁).",
    },
    formulas: [
      {
        latex:
          "\\text{Building 2 Height} = h_1 + (\\text{Road Width} \\times \\tan\\theta)",
      },
      {
        latex:
          "\\text{Two Poles + Wire: } \\sin\\theta = \\frac{h_2 - h_1}{\\text{Wire Length}}",
      },
    ],
  },
  {
    id: "hypotenuse-kite-plane",
    linkedScene: "kite-flight",
    title: {
      mr: "प्रकार ३: पतंग, अग्निशामक शिडी व विमान (कर्ण / Hypotenuse)",
      semi: "Type 3: Kite String, Fire Ladder & Airplane (Use sin θ)",
      en: "Type 3: Kite, Fire Ladder & Airplane (sin θ Problems)",
    },
    body: {
      mr: "जमिनीवरून पतंगाची उंची (संमुख बाजू) आणि दोऱ्याची लांबी (कर्ण AC) किंवा विमानाचे अंतर व उंची यांचा संबंध असल्यास tan θ ऐवजी sin θ = संमुख / कर्ण वापरतात.",
      semi: "जेव्हा पतंगाचा दोरा, शिडी (ladder), किंवा विमानाचा मार्ग हा तिरपा Hypotenuse असतो, तेव्हा tan θ नाही तर sin θ वापरा!",
      en: "Whenever a problem gives or asks for a slanted kite string, ladder, or flight path (Hypotenuse) paired with vertical height, use sin θ!",
    },
    formulas: [
      {
        latex:
          "\\sin\\theta = \\frac{\\text{Vertical Height } AB}{\\text{String / Ladder / Path } AC}",
      },
      {
        latex:
          "\\text{Plane Distance } = \\text{Speed} \\times \\text{Time} \\quad,\\quad 200\\text{ km/h} = \\frac{500}{9}\\text{ m/s}",
      },
    ],
  },
  {
    id: "exam-checklist",
    linkedScene: "broken-tree",
    title: {
      mr: "प्रकार ४: बोर्ड परीक्षा ४-गुण चेकलिस्ट (सरावसंच 6.2 व संकीर्ण 6)",
      semi: "Step 4: SSC Board 4-Mark Checklist (Ex. 4, 6.2 & Problem Set 6)",
      en: "Step 4: SSC 4-Mark Answer Presentation Checklist",
    },
    body: {
      mr: "बोर्ड परीक्षेत पूर्ण ४ गुण मिळण्यासाठी: (१) आधी नामनिर्देशित कच्ची आकृती काढा, (२) काटकोन त्रिकोणाचे नाव लिहून मानलेल्या चलांचा उल्लेख करा, (३) दिलेली √3 = 1.73 किंमत ठेवा, आणि (४) शेवटी एककासह (m) पूर्ण वाक्यात उत्तर लिहा.",
      semi: "Board मध्ये full marks साठी ४ गोष्टी आवश्यक: (1) Clean labelled figure, (2) 'Let height = h' वर्णन, (3) √3 = 1.73 असल्यासच किंमत टाकणे, (4) शेवटी unit (m) सह वाक्यात उत्तर!",
      en: "For full Board marks: (1) Draw a labelled diagram, (2) State variables & alternate angles clearly, (3) Substitute √3 = 1.73 only when given, and (4) End with units (m) in a sentence.",
    },
    formulas: [
      {
        latex:
          "\\frac{1}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3} \\quad,\\quad \\text{Ex. 4 Eagle Height } = 14\\text{ m}",
      },
    ],
    note: {
      mr: "आता 'सरावसंच 6.2 व संकीर्ण 6' टॅबमध्ये जाऊन प्रकरणातील सर्व उरलेले शब्द-प्रश्न आणि सिद्धता स्वतः सोडवून पहा!",
      semi: "आता शेजारच्या Tab मध्ये सरावसंच 6.2 व संकीर्ण प्रश्नसंग्रह 6 चे सर्व प्रश्न पायरी-पायरीने सोडवून पहा!",
      en: "Switch to the 'Sets 6.2 & 6' tab next to step through every remaining textbook problem & proof!",
    },
  },
];

export const MODULE4_PROBLEMS: Module4Problem[] = [
  // ============== SOLVED EX 5 + PRACTICE SET 6.2 (Q1 - Q6) ==============
  {
    id: "ex5-broken-tree",
    code: "Ex. 5 (Broken Tree)",
    category: "ps62",
    marks: 4,
    scene: "broken-tree",
    prompt: {
      mr: "सोडवलेले उदा. (५) पेज 136: वादळामुळे मोडलेल्या झाडाचा शेंडा बुंध्यापासून 10 मी अंतरावर जमिनीशी 30° चा कोन करतो, तर झाडाची उंची किती?",
      semi: "Solved Ex. (5) Page 136: मोडलेल्या झाडाचा शेंडा 10 m वर 30° कोन करतो. झाडाची उंची काढा.",
      en: "Solved Ex. (5) Page 136: A broken tree's top touches ground 10 m from base at 30°. Find tree height.",
    },
    statementLatex: "BD = 10\\text{ m} \\;,\\quad \\theta = 30^\\circ \\implies \\text{Height } (x + y) = ?",
    steps: [
      {
        hint: {
          mr: "उभा भाग BC = x, मोडलेला कर्ण CD = CA = y मानून tan 30° ने x काढा:",
          semi: "△CDB मध्ये tan 30° = x / 10 लावा:",
          en: "In △CDB, let BC = x and CA = CD = y. Find x using tan 30°:",
        },
        latex:
          "\\tan 30^\\circ = \\frac{x}{10} \\implies \\frac{1}{\\sqrt{3}} = \\frac{x}{10} \\implies x = \\frac{10}{\\sqrt{3}}\\text{ m}",
      },
      {
        hint: {
          mr: "आता cos 30° = 10 / y (किंवा 30°-60°-90° नुसार कर्ण = 2x) वापरून y काढा:",
          semi: "कर्ण y = 20 / √3 मिळवा:",
          en: "Using 30°-60°-90° (or sin 30° = x / y), hypotenuse y = 2x:",
        },
        latex: "y = \\frac{20}{\\sqrt{3}}\\text{ m}",
      },
      {
        hint: {
          mr: "झाडाची मूळ उंची = x + y:",
          semi: "बेरीज करून छेदाचे परिमेयीकरण करा:",
          en: "Add x + y and rationalize:",
        },
        latex:
          "x + y = \\frac{10}{\\sqrt{3}} + \\frac{20}{\\sqrt{3}} = \\frac{30}{\\sqrt{3}} = 10\\sqrt{3}\\text{ m}",
      },
    ],
    answerLatex: "\\text{Tree Height } = 10\\sqrt{3}\\text{ m}",
  },
  {
    id: "ps62-q1",
    code: "6.2 • Q1",
    category: "ps62",
    marks: 2,
    scene: "two-buildings",
    prompt: {
      mr: "एक व्यक्ती चर्चपासून 80 मी अंतरावर उभी आहे. चर्चच्या छताकडे पाहताना 45° मापाचा उन्नत कोन होतो, तर चर्चची उंची किती?",
      semi: "चर्चपासून 80 m अंतरावरून छताचा Angle of Elevation 45° होतो, तर चर्चची उंची काढा.",
      en: "A person standing 80 m from a church sees its top at an angle of elevation of 45°. Find the height of the church.",
    },
    statementLatex: "BC = 80\\text{ m} \\;,\\quad \\theta = 45^\\circ \\implies \\text{Height } AB = ?",
    steps: [
      {
        hint: {
          mr: "काटकोन △ABC मध्ये AB = चर्चची उंची, BC = 80 मी, ∠ACB = 45°:",
          semi: "△ABC मध्ये tan 45° = AB / BC मांडा:",
          en: "In right △ABC, AB = church height, BC = 80 m, ∠ACB = 45°:",
        },
        latex: "\\tan 45^\\circ = \\frac{AB}{BC}",
      },
      {
        hint: {
          mr: "सारणीतून tan 45° = 1 आणि BC = 80 ठेवा:",
          semi: "tan 45° = 1 ठेवून AB काढा:",
          en: "Substitute tan 45° = 1 and BC = 80:",
        },
        latex: "1 = \\frac{AB}{80} \\implies AB = 80\\text{ m}",
      },
    ],
    answerLatex: "\\text{Height of the church } = 80\\text{ m}",
  },
  {
    id: "ps62-q2",
    code: "6.2 • Q2",
    category: "ps62",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "दीपगृहावरून जहाजाकडे पाहताना 60° मापाचा अवनत कोन होतो. दीपगृहाची उंची 90 मी असल्यास जहाज दीपगृहापासून किती दूर आहे? (√3 = 1.73)",
      semi: "90 m उंच दीपगृहावरून जहाजाचा Depression 60° होतो, तर जहाज किती अंतरावर आहे? (√3 = 1.73)",
      en: "From the top of a 90 m lighthouse, angle of depression to a ship is 60°. Find the ship's distance from the lighthouse. (√3 = 1.73)",
    },
    statementLatex: "AB = 90\\text{ m} \\;,\\quad \\theta = 60^\\circ \\implies \\text{Distance } BC = ?",
    steps: [
      {
        hint: {
          mr: "व्युत्क्रम कोनानुसार ∠ACB = ∠MAC = 60° आणि tan 60° = AB / BC:",
          semi: "Alternate angle ने ∠ACB = 60°, म्हणून tan 60° = 90 / BC:",
          en: "By alternate angles, ∠ACB = 60°. In △ABC, tan 60° = AB / BC:",
        },
        latex: "\\tan 60^\\circ = \\frac{90}{BC} \\implies \\sqrt{3} = \\frac{90}{BC}",
      },
      {
        hint: {
          mr: "BC = 90 / √3 चे परिमेयीकरण (rationalize) करा:",
          semi: "अंश व छेदाला √3 ने गुणा:",
          en: "Solve for BC and rationalize denominator:",
        },
        latex:
          "BC = \\frac{90}{\\sqrt{3}} = \\frac{90\\sqrt{3}}{3} = 30\\sqrt{3}",
      },
      {
        hint: {
          mr: "√3 = 1.73 ठेवून गुणाकार करा:",
          semi: "√3 = 1.73 ठेवा:",
          en: "Substitute √3 = 1.73:",
        },
        latex: "BC = 30 \\times 1.73 = 51.90\\text{ m}",
      },
    ],
    answerLatex: "\\text{Distance of ship } = 51.90\\text{ m}",
  },
  {
    id: "ps62-q3",
    code: "6.2 • Q3",
    category: "ps62",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "12 मी रुंदीच्या रस्त्याच्या दुतर्फा दोन इमारती आहेत. 10 मी उंच इमारतीच्या छतावरून दुसरीच्या छताचा उन्नत कोन 60° होतो, तर दुसऱ्या इमारतीची उंची किती?",
      semi: "12 m रस्त्यासमोर दोन buildings आहेत. 10 m उंच इमारतीवरून दुसरीच्या छताचा elevation 60° आहे. दुसरीची उंची काढा.",
      en: "Two buildings face across a 12 m road. From the 10 m tall first building's top, elevation to the second's top is 60°. Find height of the second building.",
    },
    statementLatex:
      "\\text{Road } = 12\\text{ m} \\;,\\; h_1 = 10\\text{ m} \\;,\\; \\theta = 60^\\circ",
    steps: [
      {
        hint: {
          mr: "पहिल्या इमारतीच्या छतावरून लहान इमारतीच्या उंचीइतका (10 मी) आयत तयार होतो. वरच्या त्रिकोणात पाया = 12 मी:",
          semi: "खाली 10 m चा rectangle व वरच्या right triangle मध्ये base = 12 m:",
          en: "The lower rectangle has height 10 m; in the upper right triangle, horizontal base = 12 m:",
        },
        latex: "\\tan 60^\\circ = \\frac{\\text{Extra Height } EC}{12}",
      },
      {
        hint: {
          mr: "tan 60° = √3 ठेवून वरची अतिरिक्त उंची EC काढा:",
          semi: "EC = 12√3 काढा:",
          en: "Compute extra height EC = 12√3:",
        },
        latex: "EC = 12\\sqrt{3}\\text{ m}",
      },
      {
        hint: {
          mr: "दुसऱ्या इमारतीची एकूण उंची = 10 + 12√3 (किंवा √3 = 1.73 ठेवल्यास 30.76 मी):",
          semi: "Total height = 10 + 12√3 m:",
          en: "Add 10 m base height:",
        },
        latex: "\\text{Total Height} = (10 + 12\\sqrt{3})\\text{ m} \\approx 30.76\\text{ m}",
      },
    ],
    answerLatex: "(10 + 12\\sqrt{3})\\text{ m}",
  },
  {
    id: "ps62-q4",
    code: "6.2 • Q4",
    category: "ps62",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "18 मी व 7 मी उंचीचे खांब जमिनीवर उभे आहेत. त्यांच्या वरच्या टोकांना जोडणाऱ्या तारेची लांबी 22 मी आहे, तर तारेने क्षितिज समांतर पातळीशी केलेला कोन काढा.",
      semi: "18 m व 7 m खांबांच्या टोकांना 22 m लांबीची तार जोडली आहे. तारेने horizontal शी केलेला कोन θ काढा.",
      en: "Two poles of heights 18 m and 7 m have a 22 m wire fastened at their tops. Find the angle made by the wire with the horizontal.",
    },
    statementLatex: "h_1 = 7\\text{ m} \\;,\\; h_2 = 18\\text{ m} \\;,\\; \\text{Wire } = 22\\text{ m} \\implies \\theta = ?",
    steps: [
      {
        hint: {
          mr: "वरच्या काटकोन त्रिकोणाची उभी बाजू = दोन्ही खांबांतील उंचीचा फरक:",
          semi: "खांबांच्या उंचीतील फरक काढा:",
          en: "Find vertical height difference between the tops:",
        },
        latex: "\\text{Opposite} = 18 - 7 = 11\\text{ m}",
      },
      {
        hint: {
          mr: "तार हा कर्ण (22 मी) असल्याने sin θ वापरा:",
          semi: "Wire हा Hypotenuse (22 m) असल्याने sin θ = Opp / Hyp लावा:",
          en: "Since the wire is the hypotenuse (22 m), apply sin θ:",
        },
        latex: "\\sin\\theta = \\frac{11}{22} = \\frac{1}{2}",
      },
      {
        hint: {
          mr: "सारणीवरून sin 30° = 1/2 असते, म्हणून θ = 30°:",
          semi: "sin 30° = 1/2 म्हणून कोन 30° येतो:",
          en: "From the trigonometric table, sin 30° = 1/2:",
        },
        latex: "\\theta = 30^\\circ",
      },
    ],
    answerLatex: "\\theta = 30^\\circ",
  },
  {
    id: "ps62-q5",
    code: "6.2 • Q5",
    category: "ps62",
    marks: 4,
    scene: "broken-tree",
    prompt: {
      mr: "वादळामुळे एक झाड मोडले आणि शेंडा बुंध्यापासून 20 मी अंतरावर जमिनीला टेकला व जमिनीशी 60° चा कोन करतो. झाडाची उंची काढा.",
      semi: "वादळात मोडलेल्या झाडाचा शेंडा बुंध्यापासून 20 m वर टेकला आणि angle 60° केला. झाडाची total height काढा.",
      en: "A storm broke a tree and the treetop rested 20 m from its base making 60° with the horizontal. Find the height of the tree.",
    },
    statementLatex: "BD = 20\\text{ m} \\;,\\quad \\theta = 60^\\circ \\implies \\text{Height } (x + y) = ?",
    steps: [
      {
        hint: {
          mr: "उभा भाग BC = x आणि तुटलेला भाग CD = AC = y मानू. प्रथम tan 60° वापरून x काढा:",
          semi: "Standing part = x आणि broken part = y मानू; आधी tan 60° ने x काढा:",
          en: "Let standing part BC = x and broken top CA = CD = y. First find x using tan 60°:",
        },
        latex: "\\tan 60^\\circ = \\frac{x}{20} \\implies \\sqrt{3} = \\frac{x}{20} \\implies x = 20\\sqrt{3}\\text{ m}",
      },
      {
        hint: {
          mr: "आता तुटलेला कर्ण y काढण्यासाठी cos 60° = BD / CD वापरा:",
          semi: "आता cos 60° वापरून कर्ण y काढा:",
          en: "Now find slanted broken part y using cos 60° = 20 / y:",
        },
        latex: "\\cos 60^\\circ = \\frac{20}{y} \\implies \\frac{1}{2} = \\frac{20}{y} \\implies y = 40\\text{ m}",
      },
      {
        hint: {
          mr: "झाडाची मूळ उंची = x + y:",
          semi: "दोन्ही भागांची बेरीज (x + y) करा:",
          en: "Total original height = x + y:",
        },
        latex: "x + y = (20\\sqrt{3} + 40)\\text{ m} \\approx 74.60\\text{ m}",
      },
    ],
    answerLatex: "(20\\sqrt{3} + 40)\\text{ m}",
  },
  {
    id: "ps62-q6",
    code: "6.2 • Q6",
    category: "ps62",
    marks: 3,
    scene: "kite-flight",
    prompt: {
      mr: "एक पतंग जमिनीपासून 60 मी लंब उंचीवर उडत असून दोरा जमिनीशी 60° चा कोन करतो. दोरा सरळ गृहीत धरून दोऱ्याची लांबी काढा. (√3 = 1.73)",
      semi: "पतंग 60 m उंचीवर आहे आणि दोरा जमिनीशी 60° कोन करतो. दोऱ्याची लांबी काढा. (√3 = 1.73)",
      en: "A kite is flying at 60 m height and its taut string makes 60° with the ground. Find the length of the string. (√3 = 1.73)",
    },
    statementLatex: "AB = 60\\text{ m} \\;,\\quad \\theta = 60^\\circ \\implies \\text{String } AC = ?",
    steps: [
      {
        hint: {
          mr: "उंची AB (संमुख) आणि दोरा AC (कर्ण) दिल्यामुळे sin 60° वापरा:",
          semi: "Opp = 60 m व Hyp = AC असल्याने sin 60° लावा:",
          en: "Relating Opposite (60 m) and Hypotenuse (string AC), apply sin 60°:",
        },
        latex: "\\sin 60^\\circ = \\frac{60}{AC} \\implies \\frac{\\sqrt{3}}{2} = \\frac{60}{AC}",
      },
      {
        hint: {
          mr: "AC ची किंमत काढून छेदाचे परिमेयीकरण करा:",
          semi: "AC = 120 / √3 ला √3 ने गुणून सोपे रूप द्या:",
          en: "Solve for AC and rationalize denominator:",
        },
        latex: "AC = \\frac{120}{\\sqrt{3}} = \\frac{120\\sqrt{3}}{3} = 40\\sqrt{3}",
      },
      {
        hint: {
          mr: "√3 = 1.73 ठेवून गुणाकार करा:",
          semi: "40 × 1.73 करा:",
          en: "Substitute √3 = 1.73:",
        },
        latex: "AC = 40 \\times 1.73 = 69.20\\text{ m}",
      },
    ],
    answerLatex: "\\text{String Length } AC = 69.20\\text{ m}",
  },

  // ============== PROBLEM SET 6: SUMS (Q2-Q4, Q6-Q10*) ==============
  {
    id: "prob6-q2",
    code: "Set 6 • Q2",
    category: "prob6-sums",
    marks: 2,
    scene: "kite-flight",
    prompt: {
      mr: "संकीर्ण 6 (२): जर sin θ = 11/61, तर नित्यसमानतेचा उपयोग करून cos θ ची किंमत काढा.",
      semi: "Problem Set 6 (2): जर sin θ = 11/61, तर identity वापरून cos θ काढा.",
      en: "Problem Set 6 (2): If sin θ = 11/61, find cos θ using trigonometric identity.",
    },
    statementLatex: "\\sin\\theta = \\frac{11}{61} \\implies \\cos\\theta = ?",
    steps: [
      {
        hint: {
          mr: "sin²θ + cos²θ = 1 नित्यसमानतेत sin θ = 11/61 ठेवा:",
          semi: "sin²θ + cos²θ = 1 वापरा (61² = 3721, 11² = 121):",
          en: "Use sin²θ + cos²θ = 1 (note 61² = 3721, 11² = 121):",
        },
        latex:
          "\\cos^2\\theta = 1 - \\left(\\frac{11}{61}\\right)^2 = 1 - \\frac{121}{3721} = \\frac{3600}{3721}",
      },
      {
        hint: {
          mr: "दोन्ही बाजूंचे वर्गमूळ घ्या (√3600 = 60):",
          semi: "Square root घेऊन cos θ काढा:",
          en: "Take square root of both sides:",
        },
        latex: "\\cos\\theta = \\frac{60}{61}",
      },
    ],
    answerLatex: "\\cos\\theta = \\frac{60}{61}",
  },
  {
    id: "prob6-q3",
    code: "Set 6 • Q3",
    category: "prob6-sums",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "संकीर्ण 6 (३): जर tan θ = 2, तर इतर सर्व त्रिकोणमितीय गुणोत्तरांच्या किमती काढा.",
      semi: "Problem Set 6 (3): जर tan θ = 2, तर उरलेली सर्व 5 ratios काढा.",
      en: "Problem Set 6 (3): If tan θ = 2, find the values of all other trigonometric ratios.",
    },
    statementLatex: "\\tan\\theta = 2 \\implies \\cot, \\sec, \\cos, \\sin, \\operatorname{cosec} = ?",
    steps: [
      {
        hint: {
          mr: "1 + tan²θ = sec²θ वरून sec θ आणि व्यस्ताने cos θ, cot θ काढा:",
          semi: "cot = 1/tan आणि 1 + tan²θ = sec²θ वापरा:",
          en: "Find cot θ = 1/tan θ and use 1 + tan²θ = sec²θ:",
        },
        latex:
          "\\cot\\theta = \\frac{1}{2} \\;,\\quad \\sec^2\\theta = 1 + 2^2 = 5 \\implies \\sec\\theta = \\sqrt{5} \\;,\\quad \\cos\\theta = \\frac{1}{\\sqrt{5}}",
      },
      {
        hint: {
          mr: "sin θ = tan θ × cos θ आणि cosec θ = 1 / sin θ काढा:",
          semi: "sin θ व cosec θ मिळवा:",
          en: "Compute sin θ = tan θ · cos θ and cosec θ = 1 / sin θ:",
        },
        latex:
          "\\sin\\theta = 2 \\times \\frac{1}{\\sqrt{5}} = \\frac{2}{\\sqrt{5}} \\;,\\quad \\operatorname{cosec}\\theta = \\frac{\\sqrt{5}}{2}",
      },
    ],
    answerLatex:
      "\\sin=\\frac{2}{\\sqrt{5}},\\; \\cos=\\frac{1}{\\sqrt{5}},\\; \\operatorname{cosec}=\\frac{\\sqrt{5}}{2},\\; \\sec=\\sqrt{5},\\; \\cot=\\frac{1}{2}",
  },
  {
    id: "prob6-q4",
    code: "Set 6 • Q4",
    category: "prob6-sums",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "संकीर्ण 6 (४): जर sec θ = 13/12, तर इतर त्रिकोणमितीय गुणोत्तरांच्या किमती काढा.",
      semi: "Problem Set 6 (4): जर sec θ = 13/12, तर उरलेली सर्व ratios काढा.",
      en: "Problem Set 6 (4): If sec θ = 13/12, find the values of all other trigonometric ratios.",
    },
    statementLatex: "\\sec\\theta = \\frac{13}{12}",
    steps: [
      {
        hint: {
          mr: "cos θ = 1 / sec θ आणि 1 + tan²θ = sec²θ ने tan θ काढा:",
          semi: "cos θ = 12/13 आणि tan²θ = sec²θ − 1 वापरा:",
          en: "Find cos θ = 1/sec θ and tan θ from 1 + tan²θ = sec²θ:",
        },
        latex:
          "\\cos\\theta = \\frac{12}{13} \\;,\\quad \\tan^2\\theta = \\left(\\frac{13}{12}\\right)^2 - 1 = \\frac{25}{144} \\implies \\tan\\theta = \\frac{5}{12}",
      },
      {
        hint: {
          mr: "उरलेली cot θ, sin θ आणि cosec θ काढा:",
          semi: "cot, sin आणि cosec च्या किमती लिहा:",
          en: "Compute cot θ, sin θ, and cosec θ:",
        },
        latex:
          "\\cot\\theta = \\frac{12}{5} \\;,\\quad \\sin\\theta = \\sqrt{1 - \\frac{144}{169}} = \\frac{5}{13} \\;,\\quad \\operatorname{cosec}\\theta = \\frac{13}{5}",
      },
    ],
    answerLatex:
      "\\sin=\\frac{5}{13},\\; \\cos=\\frac{12}{13},\\; \\tan=\\frac{5}{12},\\; \\operatorname{cosec}=\\frac{13}{5},\\; \\cot=\\frac{12}{5}",
  },
  {
    id: "prob6-q6",
    code: "Set 6 • Q6",
    category: "prob6-sums",
    marks: 2,
    scene: "two-buildings",
    prompt: {
      mr: "संकीर्ण 6 (६): एक मुलगा इमारतीपासून 48 मीटर अंतरावर उभा आहे व वरचा उन्नत कोन 30° होतो, तर इमारतीची उंची किती?",
      semi: "Problem Set 6 (6): इमारतीपासून 48 m अंतरावर उन्नत कोन 30° होतो. इमारतीची उंची काढा.",
      en: "Problem Set 6 (6): A boy 48 m from a building observes its top at 30° elevation. Find building height.",
    },
    statementLatex: "BC = 48\\text{ m} \\;,\\quad \\theta = 30^\\circ \\implies \\text{Height } = ?",
    steps: [
      {
        hint: {
          mr: "tan 30° = Height / 48 लावा:",
          semi: "tan 30° = 1/√3 ठेवून सोपे रूप द्या:",
          en: "Apply tan 30° = Height / 48:",
        },
        latex:
          "\\frac{1}{\\sqrt{3}} = \\frac{h}{48} \\implies h = \\frac{48}{\\sqrt{3}} = \\frac{48\\sqrt{3}}{3} = 16\\sqrt{3}\\text{ m}",
      },
    ],
    answerLatex: "\\text{Height } = 16\\sqrt{3}\\text{ m}",
  },
  {
    id: "prob6-q7",
    code: "Set 6 • Q7",
    category: "prob6-sums",
    marks: 2,
    scene: "two-buildings",
    prompt: {
      mr: "संकीर्ण 6 (७): 100 मी उंच दीपगृहावरून जहाजाकडे पाहताना 30° मापाचा अवनत कोन होतो, तर जहाज किती दूर आहे?",
      semi: "Problem Set 6 (7): 100 m दीपगृहावरून जहाजाचा Depression 30° होतो. अंतर काढा.",
      en: "Problem Set 6 (7): From a 100 m lighthouse top, depression to a ship is 30°. How far is the ship?",
    },
    statementLatex: "AB = 100\\text{ m} \\;,\\quad \\theta = 30^\\circ \\implies BC = ?",
    steps: [
      {
        hint: {
          mr: "व्युत्क्रम कोनाने ∠ACB = 30°, आणि tan 30° = 100 / BC (टीप: प्रश्नात अवनत कोन 30° असल्याने अचूक उत्तर 100√3 मी येते; पाठ्यपुस्तक उत्तरसूची पृ. १६७ वर छपाईतील चुकीमुळे 100√3 / 3 असे 60° चे उत्तर छापले आहे):",
          semi: "Alternate angle ने 30° आणि tan 30° = 100 / BC (Note: Textbook key p. 167 misprints 100√3 / 3 using 60°, whereas 30° yields 100√3 m):",
          en: "By alternate angles, ∠ACB = 30°; tan 30° = 100 / BC (Note: Textbook key p. 167 misprints 100√3 / 3 as if 60° were given; for 30° it is 100√3 m):",
        },
        latex: "\\frac{1}{\\sqrt{3}} = \\frac{100}{BC} \\implies BC = 100\\sqrt{3}\\text{ m}",
      },
    ],
    answerLatex: "\\text{Distance } = 100\\sqrt{3}\\text{ m}\\;\\text{(Key p. 167 misprint: }\\frac{100\\sqrt{3}}{3}\\text{)}",
  },
  {
    id: "prob6-q8",
    code: "Set 6 • Q8",
    category: "prob6-sums",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "संकीर्ण 6 (८): 15 मी रुंद रस्त्यावर समोरासमोर दोन इमारती आहेत. 12 मी उंच इमारतीच्या छतावरून दुसरीच्या छताचा उन्नत कोन 30° होतो, तर तिची उंची किती?",
      semi: "Problem Set 6 (8): 15 m रस्ता, पहिली इमारत 12 m व elevation 30°. दुसरीची उंची काढा.",
      en: "Problem Set 6 (8): Two buildings face across a 15 m road. From the 12 m first building's top, elevation to the second's top is 30°. Find the second building's height.",
    },
    statementLatex: "\\text{Road } = 15\\text{ m} \\;,\\; h_1 = 12\\text{ m} \\;,\\; \\theta = 30^\\circ",
    steps: [
      {
        hint: {
          mr: "वरच्या काटकोन त्रिकोणातून अतिरिक्त उंची काढा:",
          semi: "tan 30° = Extra Height / 15:",
          en: "Find extra height above 12 m using tan 30°:",
        },
        latex:
          "\\text{Extra} = 15\\tan 30^\\circ = \\frac{15}{\\sqrt{3}} = 5\\sqrt{3}\\text{ m}",
      },
      {
        hint: {
          mr: "दुसऱ्या इमारतीची एकूण उंची = 12 + 5√3 (टीप: उन्नत कोन 30° असल्याने अचूक उत्तर (12 + 5√3) मी; उत्तरसूची पृ. १६७ वर छपाईतील चुकीमुळे (12 + 15√3) दिले आहे):",
          semi: "12 मी मिळवून एकूण उंची लिहा (Note: Textbook key p. 167 misprints (12 + 15√3) using tan 60°, whereas 30° gives (12 + 5√3) m):",
          en: "Add first building's 12 m height (Note: Textbook key p. 167 misprints (12 + 15√3) using tan 60°, whereas 30° accurately yields (12 + 5√3) m):",
        },
        latex: "\\text{Height} = (12 + 5\\sqrt{3})\\text{ m}",
      },
    ],
    answerLatex: "(12 + 5\\sqrt{3})\\text{ m}\\;\\text{(Key p. 167 misprint: }12+15\\sqrt{3}\\text{)}",
  },
  {
    id: "prob6-q9",
    code: "Set 6 • Q9",
    category: "prob6-sums",
    marks: 3,
    scene: "kite-flight",
    prompt: {
      mr: "संकीर्ण 6 (९): अग्निशामक वाहनावरील 20 मी लांबीची शिडी 70° कोनात उचलली. वाहनावरील टोक जमिनीपासून 2 मी उंच आहे, तर शिडीचे वरचे टोक जमिनीपासून किती उंचीवर पोहोचेल? (sin 70° = 0.94)",
      semi: "Problem Set 6 (9): 2 m उंच प्लॅटफॉर्मवरून 20 m शिडी 70° कोनात लावली आहे. जमिनीपासून एकूण उंची काढा. (sin 70° = 0.94)",
      en: "Problem Set 6 (9): A 20 m fire brigade ladder on a 2 m platform elevates at 70°. Find max height reached from ground. (sin 70° = 0.94)",
    },
    statementLatex: "\\text{Ladder } = 20\\text{ m} \\;,\\; \\theta = 70^\\circ \\;,\\; \\text{Platform } = 2\\text{ m}",
    steps: [
      {
        hint: {
          mr: "शिडी हा 20 मी लांबीचा कर्ण आहे. प्लॅटफॉर्मच्या वरची उंची sin 70° ने काढा:",
          semi: "sin 70° = Height above platform / 20:",
          en: "Ladder (20 m) is hypotenuse. Height above platform:",
        },
        latex:
          "\\sin 70^\\circ = \\frac{h}{20} \\implies h = 20 \\times 0.94 = 18.8\\text{ m}",
      },
      {
        hint: {
          mr: "जमिनीपासून एकूण उंची काढण्यासाठी प्लॅटफॉर्मची 2 मी उंची मिळवा:",
          semi: "2 m प्लॅटफॉर्मची उंची add करा:",
          en: "Add 2 m platform height from ground:",
        },
        latex: "\\text{Total Height} = 18.8 + 2 = 20.80\\text{ m}",
      },
    ],
    answerLatex: "\\text{Max Height } = 20.80\\text{ m}",
  },
  {
    id: "prob6-q10",
    code: "Set 6 • Q10★",
    category: "prob6-sums",
    marks: 4,
    scene: "kite-flight",
    prompt: {
      mr: "संकीर्ण 6 (१०★): आकाशात विमान उतरवताना अवनत कोन 20° होता, वेग ताशी 200 किमी होता व 54 सेकंदांत विमान जमिनीवर उतरले, तर उतरताना विमान किती उंचीवर होते? (sin 20° = 0.342)",
      semi: "Problem Set 6 (10★ Challenge): 200 km/hr वेगाने 54 sec मध्ये 20° depression ने विमान उतरले. सुरुवातीची उंची काढा. (sin 20° = 0.342)",
      en: "Problem Set 6 (10★ HOTS): A plane at 200 km/hr lands in 54 s at 20° depression. Find starting height. (sin 20° = 0.342)",
    },
    statementLatex:
      "\\text{Speed } = 200\\text{ km/h} \\;,\\; t = 54\\text{ s} \\;,\\; \\theta = 20^\\circ \\implies \\text{Height } = ?",
    steps: [
      {
        hint: {
          mr: "प्रथम वेग मीटर/सेकंद (m/s) मध्ये बदलून विमानाने कापलेले अंतर (कर्ण AC) काढा:",
          semi: "Speed m/s मध्ये convert करा (× 5/18) आणि Distance = Speed × Time काढा:",
          en: "Convert speed to m/s (multiply by 5/18) and find hypotenuse distance AC:",
        },
        latex:
          "v = 200 \\times \\frac{5}{18} = \\frac{500}{9}\\text{ m/s} \\implies AC = \\frac{500}{9} \\times 54 = 3000\\text{ m}",
      },
      {
        hint: {
          mr: "व्युत्क्रम कोनाने जमिनीशी कोन 20°. आता sin 20° = उंची / 3000 लावा:",
          semi: "sin 20° = 0.342 ठेवून उंची काढा:",
          en: "Apply sin 20° = Height / 3000 with sin 20° = 0.342:",
        },
        latex:
          "\\sin 20^\\circ = \\frac{h}{3000} \\implies h = 3000 \\times 0.342 = 1026\\text{ m}",
      },
    ],
    answerLatex: "\\text{Height } = 1026\\text{ m } (1.026\\text{ km})",
  },

  // ============== PROBLEM SET 6: Q5 PROOFS (1 - 10) ==============
  {
    id: "prob6-p1",
    code: "Set 6 • 5(1)",
    category: "prob6-proofs",
    marks: 2,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: sec θ (1 − sin θ)(sec θ + tan θ) = 1",
      semi: "Prove: sec θ (1 − sin θ)(sec θ + tan θ) = 1",
      en: "Prove that: sec θ (1 − sin θ)(sec θ + tan θ) = 1",
    },
    statementLatex: "\\sec\\theta(1 - \\sin\\theta)(\\sec\\theta + \\tan\\theta) = 1",
    steps: [
      {
        hint: {
          mr: "सर्व पदे sin θ व cos θ मध्ये लिहा:",
          semi: "sec = 1/cos आणि tan = sin/cos ठेवा:",
          en: "Rewrite sec θ and tan θ into sin θ and cos θ:",
        },
        latex:
          "\\text{LHS} = \\frac{1 - \\sin\\theta}{\\cos\\theta} \\cdot \\frac{1 + \\sin\\theta}{\\cos\\theta} = \\frac{1 - \\sin^2\\theta}{\\cos^2\\theta}",
      },
      {
        hint: {
          mr: "1 − sin²θ = cos²θ ठेवून रद्द करा:",
          semi: "cos²θ / cos²θ = 1:",
          en: "Use 1 − sin²θ = cos²θ:",
        },
        latex: "= \\frac{\\cos^2\\theta}{\\cos^2\\theta} = 1 = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
  {
    id: "prob6-p2",
    code: "Set 6 • 5(2)",
    category: "prob6-proofs",
    marks: 2,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: (sec θ + tan θ)(1 − sin θ) = cos θ",
      semi: "Prove: (sec θ + tan θ)(1 − sin θ) = cos θ",
      en: "Prove that: (sec θ + tan θ)(1 − sin θ) = cos θ",
    },
    statementLatex: "(\\sec\\theta + \\tan\\theta)(1 - \\sin\\theta) = \\cos\\theta",
    steps: [
      {
        hint: {
          mr: "sec θ + tan θ = (1 + sin θ) / cos θ लिहा:",
          semi: "sin व cos मध्ये बदलून (1 − sin θ)(1 + sin θ) करा:",
          en: "Convert sec θ + tan θ into (1 + sin θ)/cos θ:",
        },
        latex:
          "\\text{LHS} = \\frac{1 + \\sin\\theta}{\\cos\\theta}(1 - \\sin\\theta) = \\frac{1 - \\sin^2\\theta}{\\cos\\theta}",
      },
      {
        hint: {
          mr: "1 − sin²θ = cos²θ ठेवा:",
          semi: "एक cos θ रद्द करा:",
          en: "Substitute 1 − sin²θ = cos²θ and simplify:",
        },
        latex: "= \\frac{\\cos^2\\theta}{\\cos\\theta} = \\cos\\theta = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
  {
    id: "prob6-p3",
    code: "Set 6 • 5(3)",
    category: "prob6-proofs",
    marks: 2,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: sec²θ + cosec²θ = sec²θ × cosec²θ",
      semi: "Prove: sec²θ + cosec²θ = sec²θ × cosec²θ",
      en: "Prove that: sec²θ + cosec²θ = sec²θ × cosec²θ",
    },
    statementLatex: "\\sec^2\\theta + \\operatorname{cosec}^2\\theta = \\sec^2\\theta \\times \\operatorname{cosec}^2\\theta",
    steps: [
      {
        hint: {
          mr: "sin व cos मध्ये बदला आणि LCM घ्या:",
          semi: "1/cos²θ + 1/sin²θ लिहा:",
          en: "Convert to 1/cos²θ + 1/sin²θ and combine:",
        },
        latex:
          "\\text{LHS} = \\frac{1}{\\cos^2\\theta} + \\frac{1}{\\sin^2\\theta} = \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\cos^2\\theta\\sin^2\\theta}",
      },
      {
        hint: {
          mr: "sin²θ + cos²θ = 1 ठेवून वेगळे करा:",
          semi: "1 ठेवून sec²θ × cosec²θ लिहा:",
          en: "Replace numerator with 1:",
        },
        latex:
          "= \\frac{1}{\\cos^2\\theta\\sin^2\\theta} = \\sec^2\\theta \\times \\operatorname{cosec}^2\\theta",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
  {
    id: "prob6-p4",
    code: "Set 6 • 5(4)",
    category: "prob6-proofs",
    marks: 2,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: cot²θ − tan²θ = cosec²θ − sec²θ",
      semi: "Prove: cot²θ − tan²θ = cosec²θ − sec²θ",
      en: "Prove that: cot²θ − tan²θ = cosec²θ − sec²θ",
    },
    statementLatex: "\\cot^2\\theta - \\tan^2\\theta = \\operatorname{cosec}^2\\theta - \\sec^2\\theta",
    steps: [
      {
        hint: {
          mr: "cot²θ = cosec²θ − 1 आणि tan²θ = sec²θ − 1 ठेवा:",
          semi: "दोन्ही identities मधून cot² व tan² ठेवा:",
          en: "Substitute cot²θ = cosec²θ − 1 and tan²θ = sec²θ − 1:",
        },
        latex:
          "\\text{LHS} = (\\operatorname{cosec}^2\\theta - 1) - (\\sec^2\\theta - 1)",
      },
      {
        hint: {
          mr: "−1 व +1 रद्द होतील:",
          semi: "Brackets उघडा:",
          en: "Expand and cancel 1:",
        },
        latex:
          "= \\operatorname{cosec}^2\\theta - 1 - \\sec^2\\theta + 1 = \\operatorname{cosec}^2\\theta - \\sec^2\\theta",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
  {
    id: "prob6-p5",
    code: "Set 6 • 5(5)",
    category: "prob6-proofs",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: tan⁴θ + tan²θ = sec⁴θ − sec²θ",
      semi: "Prove: tan⁴θ + tan²θ = sec⁴θ − sec²θ",
      en: "Prove that: tan⁴θ + tan²θ = sec⁴θ − sec²θ",
    },
    statementLatex: "\\tan^4\\theta + \\tan^2\\theta = \\sec^4\\theta - \\sec^2\\theta",
    steps: [
      {
        hint: {
          mr: "LHS मधून tan²θ सामाईक (common) काढा:",
          semi: "tan²θ common काढून 1 + tan²θ = sec²θ ठेवा:",
          en: "Factor out tan²θ and apply tan²θ + 1 = sec²θ:",
        },
        latex:
          "\\text{LHS} = \\tan^2\\theta(\\tan^2\\theta + 1) = (\\sec^2\\theta - 1)\\sec^2\\theta",
      },
      {
        hint: {
          mr: "कंसात sec²θ ने गुणा:",
          semi: "Bracket multiply करा:",
          en: "Multiply through:",
        },
        latex: "= \\sec^4\\theta - \\sec^2\\theta = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
  {
    id: "prob6-p6",
    code: "Set 6 • 5(6)",
    category: "prob6-proofs",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: 1/(1 − sin θ) + 1/(1 + sin θ) = 2 sec²θ",
      semi: "Prove: 1/(1 − sin θ) + 1/(1 + sin θ) = 2 sec²θ",
      en: "Prove that: 1/(1 − sin θ) + 1/(1 + sin θ) = 2 sec²θ",
    },
    statementLatex: "\\frac{1}{1 - \\sin\\theta} + \\frac{1}{1 + \\sin\\theta} = 2\\sec^2\\theta",
    steps: [
      {
        hint: {
          mr: "तिरकस गुणाकार करून छेद एक करा:",
          semi: "Cross multiply करून LCM घ्या:",
          en: "Cross-multiply to take common denominator:",
        },
        latex:
          "\\text{LHS} = \\frac{(1 + \\sin\\theta) + (1 - \\sin\\theta)}{(1 - \\sin\\theta)(1 + \\sin\\theta)} = \\frac{2}{1 - \\sin^2\\theta}",
      },
      {
        hint: {
          mr: "1 − sin²θ = cos²θ ठेवा:",
          semi: "छेदात cos²θ ठेवून 2 sec²θ लिहा:",
          en: "Substitute 1 − sin²θ = cos²θ:",
        },
        latex: "= \\frac{2}{\\cos^2\\theta} = 2\\sec^2\\theta = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
  {
    id: "prob6-p7",
    code: "Set 6 • 5(7)",
    category: "prob6-proofs",
    marks: 4,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: sec⁶x − tan⁶x = 1 + 3 sec²x × tan²x",
      semi: "Prove: sec⁶x − tan⁶x = 1 + 3 sec²x tan²x",
      en: "Prove that: sec⁶x − tan⁶x = 1 + 3 sec²x tan²x",
    },
    statementLatex: "\\sec^6 x - \\tan^6 x = 1 + 3\\sec^2 x \\tan^2 x",
    steps: [
      {
        hint: {
          mr: "(a − b)³ = a³ − b³ − 3ab(a − b) वरून a³ − b³ = (a − b)³ + 3ab(a − b) वापरा:",
          semi: "a = sec²x, b = tan²x मानून a³ − b³ सूत्र वापरा:",
          en: "Use identity a³ − b³ = (a − b)³ + 3ab(a − b) with a = sec²x, b = tan²x:",
        },
        latex:
          "\\text{LHS} = (\\sec^2 x)^3 - (\\tan^2 x)^3 = (\\sec^2 x - \\tan^2 x)^3 + 3\\sec^2 x \\tan^2 x (\\sec^2 x - \\tan^2 x)",
      },
      {
        hint: {
          mr: "sec²x − tan²x = 1 ठेवा:",
          semi: "1 ठेवून सिद्ध करा:",
          en: "Substitute sec²x − tan²x = 1:",
        },
        latex: "= (1)^3 + 3\\sec^2 x \\tan^2 x (1) = 1 + 3\\sec^2 x \\tan^2 x",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
  {
    id: "prob6-p8",
    code: "Set 6 • 5(8)",
    category: "prob6-proofs",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: tan θ / (sec θ + 1) = (sec θ − 1) / tan θ",
      semi: "Prove: tan θ / (sec θ + 1) = (sec θ − 1) / tan θ",
      en: "Prove that: tan θ / (sec θ + 1) = (sec θ − 1) / tan θ",
    },
    statementLatex: "\\frac{\\tan\\theta}{\\sec\\theta + 1} = \\frac{\\sec\\theta - 1}{\\tan\\theta}",
    steps: [
      {
        hint: {
          mr: "अंश व छेदाला (sec θ − 1) ने गुणा:",
          semi: "(sec θ − 1) ने multiply करा:",
          en: "Multiply numerator and denominator by (sec θ − 1):",
        },
        latex:
          "\\text{LHS} = \\frac{\\tan\\theta(\\sec\\theta - 1)}{(\\sec\\theta + 1)(\\sec\\theta - 1)} = \\frac{\\tan\\theta(\\sec\\theta - 1)}{\\sec^2\\theta - 1}",
      },
      {
        hint: {
          mr: "sec²θ − 1 = tan²θ ठेवून एक tan θ रद्द करा:",
          semi: "छेदात tan²θ ठेवा:",
          en: "Replace sec²θ − 1 with tan²θ and cancel tan θ:",
        },
        latex:
          "= \\frac{\\tan\\theta(\\sec\\theta - 1)}{\\tan^2\\theta} = \\frac{\\sec\\theta - 1}{\\tan\\theta} = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
  {
    id: "prob6-p9",
    code: "Set 6 • 5(9)",
    category: "prob6-proofs",
    marks: 3,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: (tan³θ − 1) / (tan θ − 1) = sec²θ + tan θ",
      semi: "Prove: (tan³θ − 1) / (tan θ − 1) = sec²θ + tan θ",
      en: "Prove that: (tan³θ − 1) / (tan θ − 1) = sec²θ + tan θ",
    },
    statementLatex: "\\frac{\\tan^3\\theta - 1}{\\tan\\theta - 1} = \\sec^2\\theta + \\tan\\theta",
    steps: [
      {
        hint: {
          mr: "a³ − b³ = (a − b)(a² + ab + b²) ने अंशाचे अवयव पाडा:",
          semi: "tan³θ − 1 ला (tan θ − 1)(tan²θ + tan θ + 1) लिहा:",
          en: "Factor numerator using a³ − b³ = (a − b)(a² + ab + b²):",
        },
        latex:
          "\\text{LHS} = \\frac{(\\tan\\theta - 1)(\\tan^2\\theta + \\tan\\theta + 1)}{\\tan\\theta - 1} = \\tan^2\\theta + 1 + \\tan\\theta",
      },
      {
        hint: {
          mr: "tan²θ + 1 = sec²θ ठेवा:",
          semi: "1 + tan²θ = sec²θ वापरा:",
          en: "Replace tan²θ + 1 with sec²θ:",
        },
        latex: "= \\sec^2\\theta + \\tan\\theta = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
  {
    id: "prob6-p10",
    code: "Set 6 • 5(10)",
    category: "prob6-proofs",
    marks: 4,
    scene: "two-buildings",
    prompt: {
      mr: "सिद्ध करा: (sin θ − cos θ + 1) / (sin θ + cos θ − 1) = 1 / (sec θ − tan θ)",
      semi: "Prove: (sin θ − cos θ + 1) / (sin θ + cos θ − 1) = 1 / (sec θ − tan θ)",
      en: "Prove that: (sin θ − cos θ + 1) / (sin θ + cos θ − 1) = 1 / (sec θ − tan θ)",
    },
    statementLatex:
      "\\frac{\\sin\\theta - \\cos\\theta + 1}{\\sin\\theta + \\cos\\theta - 1} = \\frac{1}{\\sec\\theta - \\tan\\theta}",
    steps: [
      {
        hint: {
          mr: "अंश व छेदाच्या प्रत्येक पदाला cos θ ने भागा:",
          semi: "Numerator व denominator ला cos θ ने divide करा:",
          en: "Divide both numerator and denominator by cos θ:",
        },
        latex:
          "\\text{LHS} = \\frac{\\tan\\theta - 1 + \\sec\\theta}{\\tan\\theta + 1 - \\sec\\theta} = \\frac{\\tan\\theta + \\sec\\theta - 1}{\\tan\\theta - \\sec\\theta + 1}",
      },
      {
        hint: {
          mr: "अंशातील 1 च्या जागी sec²θ − tan²θ = (sec θ − tan θ)(sec θ + tan θ) ठेवा:",
          semi: "अंशात 1 = sec²θ − tan²θ ठेवून (tan θ + sec θ) common काढा:",
          en: "In numerator replace 1 with (sec²θ − tan²θ) and factor out (sec θ + tan θ):",
        },
        latex:
          "= \\frac{(\\tan\\theta + \\sec\\theta)[1 - (\\sec\\theta - \\tan\\theta)]}{\\tan\\theta - \\sec\\theta + 1} = \\sec\\theta + \\tan\\theta",
      },
      {
        hint: {
          mr: "(sec θ − tan θ) ने अंश-छेद गुणून RHS मिळवा:",
          semi: "sec²θ − tan²θ = 1 वापरून व्यस्त रूप लिहा:",
          en: "Multiply and divide by (sec θ − tan θ):",
        },
        latex:
          "= \\frac{\\sec^2\\theta - \\tan^2\\theta}{\\sec\\theta - \\tan\\theta} = \\frac{1}{\\sec\\theta - \\tan\\theta} = \\text{RHS}",
      },
    ],
    answerLatex: "\\text{LHS} = \\text{RHS}",
  },
];

export const MODULE4_QUIZ: TrigQuizQuestion[] = [
  {
    id: "m4-q1",
    question: {
      mr: "सरावसंच 6.2 (1): चर्चपासून 80 मी अंतरावर उन्नत कोन 45° आहे, तर चर्चची उंची किती?",
      semi: "Practice Set 6.2 (1): Distance = 80 m व Elevation = 45° असल्यास चर्चची उंची किती?",
      en: "Practice Set 6.2 (1): If distance from church = 80 m and elevation = 45°, find church height.",
    },
    options: [
      { label: "40 m", correct: false },
      { label: "80 m", correct: true },
      { label: "80√3 m", latex: "80\\sqrt{3}\\text{ m}", correct: false },
      { label: "160 m", correct: false },
    ],
    explanation: {
      mr: "tan 45° = 1 असल्याने Height = 80 × tan 45° = 80 मी.",
      semi: "tan 45° = 1 असल्याने Height = Distance = 80 m.",
      en: "Since tan 45° = 1, Height = 80 × 1 = 80 m.",
    },
    explanationLatex: "\\text{Height} = 80\\tan 45^\\circ = 80\\text{ m}",
  },
  {
    id: "m4-q2",
    code: "6.2 Q2",
    question: {
      mr: "सरावसंच 6.2 (2): 90 मी उंच दीपगृहावरून जहाजाचा अवनत कोन 60° होतो, तर जहाज किती दूर आहे? (√3 = 1.73)",
      semi: "Practice Set 6.2 (2): 90 m lighthouse, depression = 60° → जहाजाचे अंतर किती?",
      en: "Practice Set 6.2 (2): From a 90 m lighthouse, ship depression = 60°. Find distance. (√3 = 1.73)",
    },
    options: [
      { label: "30 m", correct: false },
      { label: "51.90 m", correct: true },
      { label: "155.7 m", correct: false },
      { label: "45 m", correct: false },
    ],
    explanation: {
      mr: "BC = 90 / tan 60° = 90 / √3 = 30√3 = 30 × 1.73 = 51.90 मी.",
      semi: "BC = 90 / √3 = 30√3 = 30 × 1.73 = 51.90 m.",
      en: "BC = 90 / tan 60° = 30√3 = 30 × 1.73 = 51.90 m.",
    },
    explanationLatex: "BC = \\frac{90}{\\sqrt{3}} = 30\\sqrt{3} = 51.90\\text{ m}",
  } as TrigQuizQuestion & { code?: string },
  {
    id: "m4-q3",
    question: {
      mr: "सरावसंच 6.2 (4): 18 मी व 7 मी उंच खांबांमधील तार 22 मी लांब आहे, तर तारेने क्षितिजाशी किती अंशाचा कोन केला?",
      semi: "Practice Set 6.2 (4): 18 m & 7 m poles, 22 m wire → angle θ = ?",
      en: "Practice Set 6.2 (4): Poles 18 m & 7 m with 22 m wire top-to-top. Angle with horizontal?",
    },
    options: [
      { label: "60°", correct: false },
      { label: "45°", correct: false },
      { label: "30°", correct: true },
      { label: "90°", correct: false },
    ],
    explanation: {
      mr: "उंचीतील फरक = 18 − 7 = 11 मी. sin θ = 11/22 = 1/2 ⇒ θ = 30°.",
      semi: "Height diff = 11 m, Hyp = 22 m ⇒ sin θ = 11/22 = 1/2 ⇒ θ = 30°.",
      en: "Height difference = 11 m, Wire = 22 m ⇒ sin θ = 1/2 ⇒ θ = 30°.",
    },
    explanationLatex: "\\sin\\theta = \\frac{18 - 7}{22} = \\frac{1}{2} \\implies \\theta = 30^\\circ",
  },
  {
    id: "m4-q4",
    question: {
      mr: "सरावसंच 6.2 (6): पतंग 60 मी उंच उडतो व दोरा जमिनीशी 60° कोन करतो. दोऱ्याची लांबी किती? (√3 = 1.73)",
      semi: "Practice Set 6.2 (6): Kite height = 60 m, angle = 60° → String length?",
      en: "Practice Set 6.2 (6): Kite at 60 m height, string makes 60° with ground. String length?",
    },
    options: [
      { label: "69.20 m", correct: true },
      { label: "34.60 m", correct: false },
      { label: "103.8 m", correct: false },
      { label: "120 m", correct: false },
    ],
    explanation: {
      mr: "sin 60° = 60 / AC ⇒ AC = 120 / √3 = 40√3 = 40 × 1.73 = 69.20 मी.",
      semi: "AC = 120/√3 = 40√3 = 40 × 1.73 = 69.20 m.",
      en: "sin 60° = 60 / AC gives AC = 40√3 = 40 × 1.73 = 69.20 m.",
    },
    explanationLatex: "AC = \\frac{60}{\\sin 60^\\circ} = 40\\sqrt{3} = 69.20\\text{ m}",
  },
  {
    id: "m4-q5",
    question: {
      mr: "संकीर्ण 6 (9): 2 मी उंच प्लॅटफॉर्मवर 20 मी शिडी 70° कोनात लावली (sin 70° = 0.94). ती जमिनीपासून किती उंच पोहोचेल?",
      semi: "Problem Set 6 (9): 2 m platform + 20 m ladder at 70° (sin 70° = 0.94). Total height?",
      en: "Problem Set 6 (9): 20 m ladder on a 2 m platform at 70° (sin 70° = 0.94). Height from ground?",
    },
    options: [
      { label: "18.8 m", correct: false },
      { label: "20.8 m", correct: true },
      { label: "16.8 m", correct: false },
      { label: "22 m", correct: false },
    ],
    explanation: {
      mr: "शिडीची उंची = 20 × 0.94 = 18.8 मी + प्लॅटफॉर्म 2 मी = 20.8 मी!",
      semi: "20 × 0.94 = 18.8 m मध्ये प्लॅटफॉर्मची 2 m उंची मिळवा = 20.8 m!",
      en: "Ladder reach = 20 × 0.94 = 18.8 m, plus 2 m platform = 20.8 m.",
    },
    explanationLatex: "h = (20 \\times 0.94) + 2 = 18.8 + 2 = 20.8\\text{ m}",
  },
  {
    id: "m4-q6",
    question: {
      mr: "संकीर्ण 6 (10★): 200 km/hr वेगाने 54 सेकंदांत 20° अवनत कोनात उतरणारे विमान सुरुवातीला किती उंच होते? (sin 20° = 0.342)",
      semi: "Problem Set 6 (10★): 200 km/h speed, 54 s, angle 20° (sin 20° = 0.342) → Height?",
      en: "Problem Set 6 (10★): Plane at 200 km/h lands in 54 s at 20° depression (sin 20° = 0.342). Height?",
    },
    options: [
      { label: "684 m", correct: false },
      { label: "1026 m", correct: true },
      { label: "1500 m", correct: false },
      { label: "3000 m", correct: false },
    ],
    explanation: {
      mr: "अंतर AC = (500/9) × 54 = 3000 मी. उंची = 3000 × 0.342 = 1026 मी!",
      semi: "Hypotenuse AC = 3000 m आणि Height = 3000 × 0.342 = 1026 m!",
      en: "Distance = (500/9) × 54 = 3000 m; Height = 3000 × 0.342 = 1026 m.",
    },
    explanationLatex: "h = 3000 \\times 0.342 = 1026\\text{ m}",
  },
];
