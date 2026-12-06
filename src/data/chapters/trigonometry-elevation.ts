import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type ElevationMode = "elevation" | "depression";

export interface SolvedElevationExample {
  id: string;
  code: string;
  mode: ElevationMode;
  presetAngleDeg: number;
  presetBaseOrHeight: number;
  title: LocalizedText;
  statement: LocalizedText;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const MODULE3_CONCEPTS: (ConceptStep & {
  linkedMode?: ElevationMode;
})[] = [
  {
    id: "line-of-vision",
    linkedMode: "elevation",
    title: {
      mr: "पायरी १: दृष्टीरेषा (Line of Vision) आणि क्षितिजसमांतर रेषा",
      semi: "Step 1: Line of Vision & Horizontal Level",
      en: "Step 1: Line of Vision & Horizontal Level",
    },
    body: {
      mr: "निरीक्षक बिंदू A वरून वस्तू B कडे पाहत असेल तर रेषाखंड AB ला 'दृष्टीरेषा' म्हणतात. झाडे, इमारती व मनोरे जमिनीला लंब (90°) मानतात आणि निरीक्षकाची सामान्य दृष्टी जमिनीला समांतर (क्षितिजसमांतर) मानली जाते.",
      semi: "Observer बिंदू वरून object कडे पाहत असेल तर त्या सरळ रेषेला Line of Vision (दृष्टीरेषा) म्हणतात. Towers, trees जमिनीला perpendicular (90°) आणि eye level ही Horizontal असते.",
      en: "When an observer looks at an object, the straight line joining the eye to the object is the Line of Vision. Trees, towers, and buildings are treated as perpendicular (90°) to the ground.",
    },
    formulas: [
      {
        latex:
          "\\text{Vertical Object} \\perp \\text{Ground} \\quad (\\angle B = 90^\\circ)",
      },
      {
        latex:
          "\\text{Horizontal Ray } AM \\parallel \\text{Ground } BC",
      },
    ],
    note: {
      mr: "टीप: प्रश्नात दिलेली नसेल तर निरीक्षकाची स्वतःची उंची (height) विचारात घेत नाहीत.",
      semi: "Note: जोपर्यंत प्रश्नात height of observer वेगळी दिली नसेल, तोपर्यंत ती मोजत नाहीत.",
      en: "Note: Unless specified in the problem, the observer's own height is neglected.",
    },
  },
  {
    id: "angle-elevation",
    linkedMode: "elevation",
    title: {
      mr: "पायरी २: उन्नत कोन (Angle of Elevation) — वर पाहताना",
      semi: "Step 2: Angle of Elevation (Looking UP)",
      en: "Step 2: Angle of Elevation (Looking Above Horizontal)",
    },
    body: {
      mr: "निरीक्षण करायची वस्तू A ही क्षितिजसमांतर रेषेपेक्षा वरच्या पातळीवर असेल, तर दृष्टीरेषेने क्षितिजसमांतर रेषेशी केलेल्या कोनाला 'उन्नत कोन' म्हणतात.",
      semi: "जेव्हा object (झाडाचा शेंडा, मनोरा) horizontal line च्या वर असते, तेव्हा वर पाहताना तयार होणारा angle म्हणजे Angle of Elevation (उन्नत कोन).",
      en: "When the object lies above the horizontal line of sight, the angle between the horizontal line and the line of vision is the Angle of Elevation.",
    },
    formulas: [
      {
        latex:
          "\\tan\\theta = \\frac{\\text{Opposite (Height } AB)}{\\text{Adjacent (Distance } BC)}",
      },
      {
        latex:
          "\\text{Height } AB = BC \\times \\tan\\theta",
      },
    ],
  },
  {
    id: "angle-depression",
    linkedMode: "depression",
    title: {
      mr: "पायरी ३: अवनत कोन (Angle of Depression) व व्युत्क्रम कोन",
      semi: "Step 3: Angle of Depression & Alternate Angles (Z-Rule)",
      en: "Step 3: Angle of Depression & Alternate Angles",
    },
    body: {
      mr: "इमारतीच्या किंवा दीपगृहाच्या वरून खालील वस्तूकडे पाहताना क्षितिजसमांतर रेषा AM च्या खाली जो कोन ∠MAC होतो, तो अवनत कोन! क्षितिज रेषा AM ∥ जमीन BC असल्याने व्युत्क्रम कोनानुसार ∠MAC = ∠ACB = θ होते.",
      semi: "वरून खाली (जहाज / स्कूटरकडे) पाहताना horizontal ray AM च्या खाली बनणारा angle ∠MAC म्हणजे Angle of Depression! कारण AM ∥ BC, म्हणून Alternate Angle (व्युत्क्रम कोन) ने ∠ACB = ∠MAC = θ!",
      en: "Looking below the horizontal ray AM forms the Angle of Depression ∠MAC. Since AM ∥ BC, alternate interior angles make ∠ACB = ∠MAC = θ inside △ABC!",
    },
    formulas: [
      {
        latex:
          "AM \\parallel BC \\implies \\angle MAC = \\angle ACB = \\theta \\quad (\\text{Alternate Angles})",
      },
      {
        latex:
          "\\tan\\theta = \\frac{AB}{BC} \\implies \\text{Distance } BC = \\frac{AB}{\\tan\\theta}",
      },
    ],
    note: {
      mr: "महत्त्वाची काळजी: अवनत कोन हा उभ्या इमारतीशी नव्हे, तर नेहमी वरच्या क्षितिज रेषेशी (AM) मोजावा लागतो!",
      semi: "Common Mistake Alert: ∠BAC मध्ये θ ठेवू नका! Angle of depression नेहमी horizontal ray AM सोबत मोजतात (Z-आकार).",
      en: "Board Exam Alert: Never place the angle of depression next to vertical wall AB — always measure it from horizontal ray AM (the Z-shape)!",
    },
  },
  {
    id: "which-ratio",
    linkedMode: "depression",
    title: {
      mr: "पायरी ४: कोणते गुणोत्तर (sin / cos / tan) कधी वापरायचे?",
      semi: "Step 4: Choosing tan θ vs sin θ in Textbook Examples",
      en: "Step 4: Choosing the Right Ratio (Solved Ex. 1–4)",
    },
    body: {
      mr: "उंची (AB) आणि आडवे अंतर (BC) यात संबंध असल्यास नेहमी tan θ वापरा (उदा. १ ते ४). जर दोरीची लांबी किंवा शिडीसारखा तिरपा कर्ण (AC) दिला असेल, तरच sin θ किंवा cos θ वापरतात.",
      semi: "Height व ground distance दिल्यास नेहमी tan θ वापरा (Solved Ex. 1–4). पतंगाचा दोरा किंवा ladder (Hypotenuse) असेल तरच sin θ / cos θ लागते.",
      en: "Use tan θ whenever connecting vertical Height and horizontal Distance (Solved Ex. 1–4). Use sin θ or cos θ only when a slanted hypotenuse (kite string / ladder) is involved.",
    },
    formulas: [
      {
        latex:
          "\\sqrt{3} \\approx 1.73 \\quad,\\quad \\tan 30^\\circ = \\frac{1}{\\sqrt{3}} \\quad,\\quad \\tan 45^\\circ = 1 \\quad,\\quad \\tan 60^\\circ = \\sqrt{3}",
      },
      {
        latex:
          "\\text{2 Triangles (Ex. 3 \\& 4): } \\tan\\theta_1 = \\frac{h}{x},\\ \\tan\\theta_2 = \\frac{h}{x + d}",
      },
    ],
  },
];

export const MODULE3_SOLVED_EXAMPLES: SolvedElevationExample[] = [
  {
    id: "ex-1",
    code: "Solved Ex. 1 (Page 133)",
    mode: "elevation",
    presetAngleDeg: 60,
    presetBaseOrHeight: 10,
    title: {
      mr: "उदा. (१): झाडाची उंची (उन्नत कोन 60°)",
      semi: "Ex. (1): Height of a Tree (Elevation 60°)",
      en: "Ex. (1): Height of a Tree (Elevation 60°)",
    },
    statement: {
      mr: "एका झाडाच्या बुंध्यापासून 10 मी. अंतरावर असणाऱ्या निरीक्षकास झाडाच्या शेंड्याकडे पाहताना 60° मापाचा उन्नत कोन करावा लागतो, तर झाडाची उंची किती? (√3 = 1.73)",
      semi: "झाडाच्या बुंध्यापासून 10 m अंतरावरून शेंड्याचा Angle of Elevation 60° आहे. झाडाची उंची (AB) काढा. (√3 = 1.73)",
      en: "An observer at 10 m from a tree looks at its top at an angle of elevation of 60°. Find the height of the tree. (√3 = 1.73)",
    },
    steps: [
      {
        hint: {
          mr: "आकृती 6.9 मध्ये AB = झाडाची उंची, BC = 10 मी, ∠BCA = 60°:",
          semi: "△ABC मध्ये Opposite = AB आणि Adjacent = BC = 10 m:",
          en: "In right △ABC, AB = tree height, BC = 10 m, ∠BCA = 60°:",
        },
        latex: "\\tan 60^\\circ = \\frac{AB}{BC}",
      },
      {
        hint: {
          mr: "tan 60° = √3 आणि BC = 10 ठेवा:",
          semi: "tan 60° = √3 व BC = 10 ठेवून AB काढा:",
          en: "Substitute tan 60° = √3 and BC = 10:",
        },
        latex: "\\sqrt{3} = \\frac{AB}{10} \\implies AB = 10\\sqrt{3}",
      },
      {
        hint: {
          mr: "√3 = 1.73 ठेवून गुणाकार करा:",
          semi: "√3 = 1.73 ठेवा:",
          en: "Put √3 = 1.73 and multiply:",
        },
        latex: "AB = 10 \\times 1.73 = 17.3\\text{ m}",
      },
    ],
    answerLatex: "\\text{Height } AB = 17.3\\text{ m}",
  },
  {
    id: "ex-2",
    code: "Solved Ex. 2 (Page 134)",
    mode: "depression",
    presetAngleDeg: 30,
    presetBaseOrHeight: 40,
    title: {
      mr: "उदा. (२): इमारत आणि स्कूटरचे अंतर (अवनत कोन 30°)",
      semi: "Ex. (2): Building & Scooter Distance (Depression 30°)",
      en: "Ex. (2): Building & Scooter Distance (Depression 30°)",
    },
    statement: {
      mr: "40 मी उंच इमारतीच्या छतावरून स्कूटरकडे पाहताना 30° मापाचा अवनत कोन होतो, तर ती स्कूटर इमारतीपासून किती दूर उभी आहे? (√3 = 1.73)",
      semi: "40 m उंच इमारतीच्या छतावरून खाली स्कूटरकडे पाहताना Angle of Depression 30° होतो. स्कूटर इमारतीपासून किती दूर (BC) आहे?",
      en: "From the top of a 40 m building, a scooter parked on the ground makes an angle of depression of 30°. How far is the scooter from the building?",
    },
    steps: [
      {
        hint: {
          mr: "AM ∥ BC असल्याने व्युत्क्रम कोन ∠MAC = ∠ACB = 30°:",
          semi: "Alternate Angles ने ∠ACB = ∠MAC = 30° घ्या:",
          en: "Since horizontal AM ∥ ground BC, alternate angles give ∠ACB = 30°:",
        },
        latex: "\\angle MAC = \\angle ACB = 30^\\circ",
      },
      {
        hint: {
          mr: "काटकोन △ABC मध्ये tan 30° = AB / BC वापरा:",
          semi: "△ABC मध्ये tan 30° लावा (AB = 40 m, BC = x):",
          en: "In right △ABC, apply tan 30° = AB / BC:",
        },
        latex:
          "\\tan 30^\\circ = \\frac{40}{x} \\implies \\frac{1}{\\sqrt{3}} = \\frac{40}{x}",
      },
      {
        hint: {
          mr: "तिरकस गुणाकार करून √3 = 1.73 ठेवा:",
          semi: "Cross multiply करा आणि √3 = 1.73 ठेवा:",
          en: "Cross-multiply and put √3 = 1.73:",
        },
        latex: "x = 40\\sqrt{3} = 40 \\times 1.73 = 69.20\\text{ m}",
      },
    ],
    answerLatex: "\\text{Distance } BC = 69.20\\text{ m}",
  },
  {
    id: "ex-3",
    code: "Solved Ex. 3 (Page 134)",
    mode: "elevation",
    presetAngleDeg: 61,
    presetBaseOrHeight: 32,
    title: {
      mr: "उदा. (३): नदीची रुंदी आणि मनोऱ्याची उंची (61° व 35°)",
      semi: "Ex. (3): River Width & Tower Height (61° → 35°)",
      en: "Ex. (3): River Width & Tower Height (Two Triangles)",
    },
    statement: {
      mr: "नदीच्या एका काठावरून मनोऱ्याचा उन्नत कोन 61° होतो. त्याच रेषेत 50 मी मागे जाऊन पाहता उन्नत कोन 35° होतो, तर नदीची रुंदी (x) व मनोऱ्याची उंची (h) काढा. (tan 61° = 1.8, tan 35° = 0.7)",
      semi: "किनाऱ्यावरून tower चा elevation 61° व 50 m मागे गेल्यावर 35° होतो. River width (x) व tower height (h) काढा.",
      en: "A tower's top makes 61° elevation from one river bank, and 35° when moving 50 m back. Find tower height h and river width x.",
    },
    steps: [
      {
        hint: {
          mr: "पहिल्या त्रिकोण △ABC वरून h व x चे समीकरण (I):",
          semi: "△ABC मधून पहिले समीकरण मिळवा:",
          en: "From first triangle △ABC:",
        },
        latex:
          "\\tan 61^\\circ = \\frac{h}{x} \\implies 1.8 = \\frac{h}{x} \\implies 10h = 18x \\quad \\text{...(I)}",
      },
      {
        hint: {
          mr: "मोठ्या त्रिकोण △ABD वरून समीकरण (II) (पाया = x + 50):",
          semi: "मोठ्या △ABD (base = x + 50) मधून समीकरण (II):",
          en: "From larger triangle △ABD (base = x + 50):",
        },
        latex:
          "\\tan 35^\\circ = \\frac{h}{x + 50} \\implies 0.7 = \\frac{h}{x + 50} \\implies 10h = 7(x + 50) \\quad \\text{...(II)}",
      },
      {
        hint: {
          mr: "(I) व (II) ची तुलना करून x आणि h काढा:",
          semi: "दोन्ही equations समान मानून x व h सोडवा:",
          en: "Equate (I) and (II) to solve for x, then h:",
        },
        latex:
          "18x = 7x + 350 \\implies 11x = 350 \\implies x = 31.82\\text{ m},\\; h = 1.8x = 57.28\\text{ m}",
      },
    ],
    answerLatex: "\\text{Width } = 31.82\\text{ m} \\;,\\quad \\text{Height } = 57.28\\text{ m}",
  },
  {
    id: "ex-4",
    code: "Solved Ex. 4 (Page 135)",
    mode: "elevation",
    presetAngleDeg: 52,
    presetBaseOrHeight: 10,
    title: {
      mr: "उदा. (४): रोशनी, गच्ची (4 मी) व गरूड (61° व 52°)",
      semi: "Ex. (4): Roshani, 4 m Terrace & Eagle (61° & 52°)",
      en: "Ex. (4): Roshani's Terrace (4 m) & Eagle on Tree",
    },
    statement: {
      mr: "दारातून झाडाच्या शेंड्यावरील गरूडाचा उन्नत कोन 61° व 4 मी उंच गच्चीवरून 52° होता, तर गरूड जमिनीपासून किती उंचीवर होता? (tan 29° = 0.55, tan 38° = 0.78)",
      semi: "दारातून eagle चा elevation 61° व 4 m उंच गच्चीवरून 52° होता. Eagle जमिनीपासून किती उंच (RS) होता?",
      en: "Roshani sees an eagle on a treetop at 61° elevation from her door, and 52° from her 4 m terrace. Find the eagle's height (nearest integer).",
    },
    steps: [
      {
        hint: {
          mr: "PQ = 4 मी घर, SP = x मी अंतर व TR = y मी मानू. वरच्या कोनांसाठी पूरक कोन (90° − θ) काढा:",
          semi: "△RSP मध्ये ∠PRS = 90° − 61° = 29°, आणि △RTQ मध्ये ∠QRT = 90° − 52° = 38°:",
          en: "Let SP = TQ = x and TR = y (RS = y + 4). Find complementary top angles:",
        },
        latex:
          "\\tan 29^\\circ = \\frac{x}{y + 4} \\implies x = 0.55(y + 4) \\;\\;\\text{(I)} \\;\\;\\text{and}\\;\\; \\tan 38^\\circ = \\frac{x}{y} \\implies x = 0.78y \\;\\;\\text{(II)}",
      },
      {
        hint: {
          mr: "(I) व (II) समान मानून y काढा (100 ने गुणून दशांश काढा):",
          semi: "दोन्ही equations compare करून y सोडवा:",
          en: "Equate (I) and (II) and multiply by 100 to clear decimals:",
        },
        latex:
          "78y = 55(y + 4) \\implies 78y - 55y = 220 \\implies 23y = 220 \\implies y \\approx 9.57 \\approx 10\\text{ m}",
      },
      {
        hint: {
          mr: "गरूडाची जमिनीपासून एकूण उंची RS = y + 4:",
          semi: "गच्चीची 4 m उंची मिळवा:",
          en: "Add 4 m terrace height to get RS:",
        },
        latex: "RS = y + 4 = 10 + 4 = 14\\text{ m}",
      },
    ],
    answerLatex: "\\text{Eagle Height } RS = 14\\text{ m}",
  },
];

export const MODULE3_QUIZ: TrigQuizQuestion[] = [
  {
    id: "m3-q1",
    question: {
      mr: "संकीर्ण 6 (4): जेव्हा आपण क्षितिजसमांतर रेषेच्या वरच्या दिशेने पाहतो, तेव्हा ....... कोन होतो.",
      semi: "Problem Set 6 (4): Looking above the horizontal line forms an ....... angle.",
      en: "Problem Set 6 (4): When we see at a higher level from the horizontal line, the angle formed is .......",
    },
    options: [
      { label: "Angle of elevation (उन्नत कोन)", correct: true },
      { label: "Angle of depression (अवनत कोन)", correct: false },
      { label: "0°", correct: false },
      { label: "Straight angle (180°)", correct: false },
    ],
    explanation: {
      mr: "क्षितिजसमांतर रेषेच्या वर पाहताना तयार होणारा कोन नेहमी 'उन्नत कोन' (Angle of Elevation) असतो.",
      semi: "Horizontal line च्या वर पाहताना बनणारा angle म्हणजे Angle of Elevation (उन्नत कोन).",
      en: "Looking above the horizontal line always forms an angle of elevation.",
    },
    explanationLatex:
      "\\text{Above Horizontal} \\implies \\text{Angle of Elevation}",
  },
  {
    id: "m3-q2",
    question: {
      mr: "दीपगृहावरून जहाजाकडे पाहताना अवनत कोन 45° आहे. आकृतीतील △ABC मध्ये कोणता कोन 45° असेल?",
      semi: "दीपगृहावरून जहाजाचा अवनत कोन ∠MAC = 45° आहे. तर △ABC च्या आत कोणता कोन 45° असेल?",
      en: "From a lighthouse roof A, the angle of depression ∠MAC to a ship C is 45°. Which angle inside △ABC equals 45°?",
    },
    options: [
      { label: "∠ABC", correct: false },
      { label: "∠ACB", correct: true },
      { label: "∠BAC", correct: false },
      { label: "90°", correct: false },
    ],
    explanation: {
      mr: "क्षितिज रेषा AM ∥ जमीन BC असल्याने व्युत्क्रम कोनानुसार (Alternate Angles) ∠MAC = ∠ACB = 45°.",
      semi: "AM ∥ BC असल्याने Alternate Angle (व्युत्क्रम कोन) ने ∠ACB = ∠MAC = 45° असतो.",
      en: "Since horizontal ray AM ∥ ground BC, alternate interior angles give ∠ACB = ∠MAC = 45°.",
    },
    explanationLatex: "AM \\parallel BC \\implies \\angle ACB = \\angle MAC = 45^\\circ",
  },
  {
    id: "m3-q3",
    question: {
      mr: "उदा. (१): झाडापासून 10 मी अंतरावर उन्नत कोन 60° असल्यास झाडाची उंची किती? (√3 = 1.73)",
      semi: "Solved Ex. (1): Distance 10 m आणि Elevation 60° असल्यास झाडाची उंची किती? (√3 = 1.73)",
      en: "Solved Ex. (1): If distance = 10 m and elevation angle = 60°, find tree height. (√3 = 1.73)",
    },
    options: [
      { label: "10 m", correct: false },
      { label: "17.3 m", correct: true },
      { label: "5.77 m", correct: false },
      { label: "20 m", correct: false },
    ],
    explanation: {
      mr: "tan 60° = Height / 10 ⇒ Height = 10√3 = 10 × 1.73 = 17.3 मी.",
      semi: "Height = 10 × tan 60° = 10 × √3 = 10 × 1.73 = 17.3 m.",
      en: "Using tan 60° = Height / 10, Height = 10√3 = 10 × 1.73 = 17.3 m.",
    },
    explanationLatex: "\\text{Height} = 10\\tan 60^\\circ = 10 \\times 1.73 = 17.3\\text{ m}",
  },
  {
    id: "m3-q4",
    question: {
      mr: "उदा. (२): 40 मी उंच इमारतीवरून स्कूटरकडे पाहताना अवनत कोन 30° होतो, तर स्कूटरचे अंतर किती?",
      semi: "Solved Ex. (2): Building height = 40 m व Depression = 30° असल्यास स्कूटर किती दूर आहे?",
      en: "Solved Ex. (2): From a 40 m building top, depression to a scooter is 30°. Find the horizontal distance.",
    },
    options: [
      { label: "40 / √3 m", latex: "\\frac{40}{\\sqrt{3}}\\text{ m}", correct: false },
      { label: "40√3 m (69.2 m)", latex: "40\\sqrt{3}\\text{ m}", correct: true },
      { label: "40 m", correct: false },
      { label: "80 m", correct: false },
    ],
    explanation: {
      mr: "tan 30° = 40 / x ⇒ 1/√3 = 40 / x ⇒ x = 40√3 ≈ 69.20 मी.",
      semi: "tan 30° = 40 / x ठेवल्यास x = 40√3 = 69.20 m मिळते.",
      en: "tan 30° = 40 / x gives x = 40 / (1/√3) = 40√3 ≈ 69.20 m.",
    },
    explanationLatex: "x = \\frac{40}{\\tan 30^\\circ} = 40\\sqrt{3} \\approx 69.20\\text{ m}",
  },
  {
    id: "m3-q5",
    question: {
      mr: "जर निरीक्षकाचे इमारतीपासूनचे अंतर इमारतीच्या उंचीइतकेच असेल, तर उन्नत कोन किती अंश असतो?",
      semi: "जर Distance = Height असेल, तर Angle of Elevation किती असेल?",
      en: "If an observer's distance from a tower equals the tower's height, what is the angle of elevation?",
    },
    options: [
      { label: "30°", correct: false },
      { label: "45°", correct: true },
      { label: "60°", correct: false },
      { label: "90°", correct: false },
    ],
    explanation: {
      mr: "tan θ = Height / Distance = 1 होते, आणि सारणीत tan 45° = 1 आहे!",
      semi: "tan θ = Height / Distance = 1 ⇒ θ = 45°!",
      en: "When Height = Distance, tan θ = 1, so θ = 45°.",
    },
    explanationLatex: "\\tan\\theta = \\frac{h}{h} = 1 \\implies \\theta = 45^\\circ",
  },
  {
    id: "m3-q6",
    question: {
      mr: "निरीक्षक उंच झाडाच्या जवळ आला (अंतर कमी झाले), तर शिखराकडे पाहताना उन्नत कोन θ चे काय होते?",
      semi: "निरीक्षक इमारतीच्या जवळ चालत गेला, तर Angle of Elevation θ वाढतो की कमी होतो?",
      en: "As an observer walks closer toward the base of a tall tower, what happens to the angle of elevation θ?",
    },
    options: [
      { label: "वाढतो (Increases)", correct: true },
      { label: "कमी होतो (Decreases)", correct: false },
      { label: "बदलत नाही (Stays same)", correct: false },
      { label: "शून्य होतो (Becomes 0°)", correct: false },
    ],
    explanation: {
      mr: "उंची कायम असताना अंतर कमी झाले की मान जास्त वर करावी लागते — 3D मध्ये slider मागे-पुढे करून पहा, θ वाढतो!",
      semi: "इमारतीजवळ जाताना वर पाहण्यासाठी angle वाढतो (जसे Ex. 3 मध्ये 35° वरून जवळ आल्यावर 61° झाला).",
      en: "Moving closer forces you to tilt your head higher up — so θ increases (just like 35° increasing to 61° in Ex. 3).",
    },
    explanationLatex:
      "\\text{Distance } \\downarrow \\implies \\tan\\theta = \\frac{h}{d} \\uparrow \\implies \\theta \\uparrow",
  },
];
