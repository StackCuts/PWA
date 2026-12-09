import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type SegmentMode = "minor" | "major" | "hexagon";

export interface SegmentProblem {
  id: string;
  code: string;
  category: "ps74" | "examples" | "set7";
  marks: 2 | 3 | 4;
  presetMode: SegmentMode;
  presetTheta: number;
  presetRadius: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const MENSURATION_M4_CONCEPTS: (ConceptStep & {
  presetMode?: SegmentMode;
  presetTheta?: number;
})[] = [
  {
    id: "segment-basics",
    presetMode: "minor",
    presetTheta: 90,
    title: {
      mr: "पायरी १: वर्तुळखंड (Minor, Major व अर्धवर्तुळखंड)",
      semi: "Step 1: Segment of a Circle (जीवा आणि कंस यांच्यातील भाग)",
      en: "Step 1: Minor, Major & Semicircular Segment (Page 156)",
    },
    body: {
      mr: "वर्तुळाची जीवा (Chord) आणि तिचा संगत वर्तुळकंस यांनी बंदिस्त केलेला भाग म्हणजे 'वर्तुळखंड' (Segment)! लघुकंसामुळे लघुवर्तुळखंड (Minor Segment) आणि विशालकंसामुळे विशालवर्तुळखंड (Major Segment) तयार होतो.",
      semi: "Circle ची chord (जीवा) आणि arc यांनी बंद केलेल्या भागाला Segment म्हणतात! व्यासामुळे (Diameter) दोन समान 'Semicircular Segments' तयार होतात.",
      en: "A Segment of a circle is the region bounded by a chord and its corresponding arc. A diameter divides the circle into two equal Semicircular Segments.",
    },
    formulas: [
      {
        latex:
          "A(\\text{Major Segment}) = A(\\text{Circle}) - A(\\text{Minor Segment})",
      },
    ],
    note: {
      mr: "लक्षात ठेवा: पाकळी (Sector) मध्ये २ त्रिज्या + कंस असतो, तर वर्तुळखंडा (Segment) मध्ये १ जीवा + कंस असतो!",
      semi: "Farq ओळखा: Sector = 2 Radii + Arc (Pizza slice), तर Segment = Chord + Arc (Cap)!",
      en: "Tip: Sector is bounded by 2 radii + arc; Segment is bounded by a chord + arc.",
    },
  },
  {
    id: "segment-formula",
    presetMode: "minor",
    presetTheta: 60,
    title: {
      mr: "पायरी २: वर्तुळखंडाचे क्षेत्रफळ = पाकळी − त्रिकोण",
      semi: "Step 2: Area of Segment = Area(Sector) − Area(Triangle)",
      en: "Step 2: Segment Area Formula Proof (Pages 156–157)",
    },
    body: {
      mr: "लघुवर्तुळखंड PXQ चे क्षेत्रफळ काढण्यासाठी प्रथम वर्तुळपाकळी O-PXQ चे क्षेत्रफळ काढा व त्यातून △OPQ चे क्षेत्रफळ वजा करा! θ ≤ 90° साठी sin θ वापरून एका सूत्रात उत्तर येते.",
      semi: "लघुपाकळीतून (Sector) मधला त्रिकोण △OPQ (½ r² sin θ) कापून काढला की उरलेला भाग म्हणजे Minor Segment! (सूचना: sin θ वाले सूत्र θ ≤ 90° साठीच वापरा).",
      en: "Drop perpendicular PT on radius OQ: height PT = r·sin θ, so Area(△OPQ) = ½ r² sin θ. Subtract it from Sector Area (for θ ≤ 90°).",
    },
    formulas: [
      {
        latex:
          "A(\\text{seg } PXQ) = \\frac{\\theta}{360}\\pi r^2 - \\frac{1}{2}r^2\\sin\\theta",
      },
      {
        latex:
          "A(\\text{seg } PXQ) = r^2\\left[\\frac{\\pi\\theta}{360} - \\frac{\\sin\\theta}{2}\\right] \\quad (\\theta \\le 90^\\circ)",
      },
    ],
  },
  {
    id: "major-and-hexagon",
    presetMode: "hexagon",
    presetTheta: 60,
    title: {
      mr: "पायरी ३: विशालवर्तुळखंड व सुषम षट्कोन (Regular Hexagon)",
      semi: "Step 3: Major Segment & Inscribed Hexagon (Solved Ex. 2 & 3)",
      en: "Step 3: Major Segment & Inscribed Regular Hexagon (Pages 158–159)",
    },
    body: {
      mr: "वर्तुळात अंतर्लिखित केलेल्या सुषम षट्कोनाची (Regular Hexagon) प्रत्येक बाजू वर्तुळाच्या त्रिज्येइतकीच (side = r) असते! वर्तुळ आणि षट्कोन यांमधील ६ बाहेरील कडेचे तुकडे काढण्यासाठी A(Circle) − 6 × (√3/4 × r²) करा.",
      semi: "जेव्हा Circle मध्ये Regular Hexagon बसवलेला असतो, तेव्हा षट्कोनाची बाजू = Radius (r) असते आणि त्यात 6 Equilateral Triangles असतात! Circle मधून Hexagon वजा करा.",
      en: "A regular hexagon inscribed in a circle has side = radius r (made of 6 equilateral triangles). Region between circle & hexagon = πr² − 6 × (√3/4)r².",
    },
    formulas: [
      {
        latex:
          "A(\\text{Regular Hexagon}) = 6 \\times \\frac{\\sqrt{3}}{4} (\\text{side})^2",
      },
      {
        latex:
          "\\text{Between Circle \\& Hexagon} = \\pi r^2 - \\frac{3\\sqrt{3}}{2}r^2",
      },
    ],
    note: {
      mr: "बोर्डाचे महत्वाचे मूल्य: sin 30° = ½, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1.",
      semi: "Exam Values: sin 30° = 0.5, sin 60° = √3/2 (≈ 0.865), sin 90° = 1.",
      en: "Standard acute sine values: sin 30° = 1/2, sin 60° = √3/2, sin 90° = 1.",
    },
  },
  {
    id: "set7-board-strategy",
    presetMode: "major",
    presetTheta: 90,
    title: {
      mr: "पायरी ४: संकीर्ण प्रश्नसंग्रह 7 मधील बोर्डाचे खास प्रकार",
      semi: "Step 4: Problem Set 7 Board Tricks (Hollow Solids & Activities)",
      en: "Step 4: Problem Set 7 Mastery (Q1–Q12 Strategy, Pages 160–163)",
    },
    body: {
      mr: "संकीर्ण 7 मध्ये (1) पोकळ नळीचे घनफळ π(R² − r²)h (Q3★), (2) पोकळ गोलाचे घनफळ 4/3 π(R³ − r³) (Q6), आणि (3) चौरस/आतल्या स्पर्शित वर्तुळांच्या कृती (Q11, Q12) खूप विचारल्या जातात!",
      semi: "Problem Set 7 हा संपूर्ण Chapter चा सार आहे: Hollow Tube (R² − r²), Hollow Sphere (R³ − r³), आणि Q11–Q12 च्या Activity blanks तंतोतंत भरा!",
      en: "Master three exam favorites in Set 7: Hollow cylinder volume π(R² − r²)h, Hollow sphere mass density, and guided Activity questions Q11 & Q12.",
    },
    formulas: [
      {
        latex:
          "V_{\\text{hollow cylinder}} = \\pi (R^2 - r^2) h \\;\\mid\\; V_{\\text{hollow sphere}} = \\frac{4}{3}\\pi (R^3 - r^3)",
      },
      {
        latex: "\\text{Mass} = \\text{Volume} \\times \\text{Density}",
      },
    ],
  },
];

export const MENSURATION_P74_AND_SET7_PROBLEMS: SegmentProblem[] = [
  // ================= PRACTICE SET 7.4 (Q1–Q5) =================
  {
    id: "ps74-q1",
    code: "7.4 • Q1",
    category: "ps74",
    marks: 3,
    presetMode: "minor",
    presetTheta: 90,
    presetRadius: 10,
    prompt: {
      mr: "सरावसंच 7.4 (1): आकृती 7.43 मध्ये A केंद्र असून ∠ABC = 45° व AC = 7√2 सेमी आहे. वर्तुळखंड BXC चे क्षेत्रफळ काढा.",
      semi: "Practice 7.4 Q1: Fig. 7.43 मध्ये centre A आहे, ∠ABC = 45° आणि AC = 7√2 cm. Segment BXC चा Area काढा.",
      en: "In Fig. 7.43, A is the centre of the circle. ∠ABC = 45° and AC = 7√2 cm. Find the area of segment BXC.",
    },
    statementLatex:
      "\\text{Centre } A,\\; r = AB = AC = 7\\sqrt{2}\\text{ cm},\\; \\angle ABC = 45^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: एकाच वर्तुळाच्या त्रिज्या समान (AB = AC) म्हणून समद्विभुज △ABC मध्ये ∠ACB = 45° → ∠BAC = 90°.",
          semi: "Step 1: Radii AB = AC = 7√2 cm → ∠ACB = ∠ABC = 45°, so central angle θ = ∠BAC = 90°!",
          en: "AB = AC (radii) ⇒ ∠ACB = 45° ⇒ θ = ∠BAC = 180° − 90° = 90°.",
        },
        latex:
          "\\theta = \\angle BAC = 90^\\circ,\\; r^2 = (7\\sqrt{2})^2 = 98\\text{ cm}^2",
      },
      {
        hint: {
          mr: "पायरी २: काटकोन △ABC चे क्षेत्रफळ व वर्तुळपाकळी A-BXC चे क्षेत्रफळ काढा (π = 22/7 ने 28 व π = 3.14 ने 27.93; टीप: उत्तरसूची पृ. १६८ वर छपाईतील चुकीमुळे 3.92 छापले आहे).",
          semi: "Step 2: Sector A(A-BXC) = 77 cm² (π = 22/7) / 76.93 cm² (π = 3.14), △ABC = 49 cm² (Note: Key p. 168 misprints 3.92).",
          en: "A(A-BXC) = 77 cm² (π=22/7) or 76.93 cm² (π=3.14); A(△ABC) = 49 cm² (Note: Textbook key p. 168 misprints 3.92).",
        },
        latex:
          "A(\\text{seg } BXC) = 77 - 49 = 28\\text{ cm}^2 \\;\\; (\\text{or } 76.93 - 49 = 27.93\\text{ cm}^2)",
      },
    ],
    answerLatex:
      "28\\text{ cm}^2\\;(\\pi=\\tfrac{22}{7}) \\;/\\; 27.93\\text{ cm}^2\\;(\\pi=3.14)\\;\\text{(Key p. 168 misprints }3.92\\text{)}",
  },
  {
    id: "ps74-q2",
    code: "7.4 • Q2",
    category: "ps74",
    marks: 3,
    presetMode: "minor",
    presetTheta: 60,
    presetRadius: 10,
    prompt: {
      mr: "सरावसंच 7.4 (2): आकृती 7.44 मध्ये O केंद्र आहे, m(कंस PQR) = 60°, OP = 10 सेमी. छायांकित वर्तुळखंडाचे क्षेत्रफळ काढा. (π = 3.14, √3 = 1.73)",
      semi: "Practice 7.4 Q2: Centre O, m(arc PQR) = 60°, OP = 10 cm. Shaded segment PQR चा Area काढा.",
      en: "In Fig. 7.44, O is centre, m(arc PQR) = 60°, OP = 10 cm. Find area of shaded segment. (π = 3.14, √3 = 1.73)",
    },
    statementLatex:
      "r = OP = 10\\text{ cm},\\; \\theta = 60^\\circ,\\; \\pi = 3.14,\\; \\sqrt{3} = 1.73",
    steps: [
      {
        hint: {
          mr: "पायरी १: सूत्र वापरा A = r² [πθ/360 − sin θ / 2], येथे sin 60° = √3/2 = 1.73/2.",
          semi: "Step 1: Direct Formula A = r²[πθ/360 − sin 60°/2]. लक्षात ठेवा: (sin 60°)/2 = √3/4.",
          en: "Substitute r = 10, θ = 60°, sin 60° = √3/2 in the segment formula.",
        },
        latex:
          "A = 10^2\\left[\\frac{3.14 \\times 60}{360} - \\frac{\\sqrt{3}/2}{2}\\right] = 100\\left[\\frac{3.14}{6} - \\frac{1.73}{4}\\right]",
      },
      {
        hint: {
          mr: "पायरी २: छेद 12 समान करून वजाबाकी करा.",
          semi: "Step 2: LCM = 12 घ्या: (6.28 − 5.19)/12 = 1.09/12 × 100.",
          en: "Common denominator 12: 100 × (6.28 − 5.19) / 12 = 109 / 12.",
        },
        latex:
          "A = 100\\left[\\frac{6.28 - 5.19}{12}\\right] = \\frac{109}{12} \\approx 9.08\\text{ cm}^2",
      },
    ],
    answerLatex: "A(\\text{shaded segment}) \\approx 9.08\\text{ cm}^2",
  },
  {
    id: "ps74-q3",
    code: "7.4 • Q3",
    category: "ps74",
    marks: 3,
    presetMode: "minor",
    presetTheta: 30,
    presetRadius: 8,
    prompt: {
      mr: "सरावसंच 7.4 (3): आकृती 7.45 मध्ये A केंद्र, ∠PAR = 30°, AP = 7.5 सेमी, तर वर्तुळखंड PQR चे क्षेत्रफळ काढा. (π = 3.14)",
      semi: "Practice 7.4 Q3: Centre A, ∠PAR = 30°, AP = 7.5 cm. Segment PQR चा Area काढा. (π = 3.14)",
      en: "In Fig. 7.45, A is centre, ∠PAR = 30°, AP = 7.5 cm. Find the area of segment PQR. (π = 3.14)",
    },
    statementLatex: "r = AP = 7.5\\text{ cm},\\; \\theta = 30^\\circ,\\; \\pi = 3.14",
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्तुळखंड सूत्रात r = 7.5 व θ = 30° ठेवा (sin 30° = 1/2).",
          semi: "Step 1: A = (7.5)² [ (3.14×30)/360 − sin 30°/2 ].",
          en: "Apply segment formula with r = 7.5 and sin 30° = 1/2.",
        },
        latex:
          "A = 56.25\\left[\\frac{3.14}{12} - \\frac{1}{4}\\right] = 56.25\\left[\\frac{3.14 - 3}{12}\\right]",
      },
      {
        hint: {
          mr: "पायरी २: 56.25 × 0.14 / 12 सोपे करा.",
          semi: "Step 2: 56.25 × 0.14 = 7.875 → 7.875 ÷ 12.",
          en: "56.25 × 0.14 / 12 = 7.875 / 12 = 0.65625 ≈ 0.66 cm².",
        },
        latex: "A = \\frac{7.875}{12} = 0.65625 \\approx 0.66\\text{ cm}^2",
      },
    ],
    answerLatex: "A(\\text{seg } PQR) = 0.65625 \\approx 0.66\\text{ cm}^2",
  },
  {
    id: "ps74-q4",
    code: "7.4 • Q4",
    category: "ps74",
    marks: 3,
    presetMode: "minor",
    presetTheta: 90,
    presetRadius: 20,
    prompt: {
      mr: "सरावसंच 7.4 (4): आकृती 7.46 मध्ये O केंद्र, ∠POQ = 90°, छायांकित भागाचे क्षेत्रफळ 114 चौसेमी असल्यास वर्तुळाची त्रिज्या काढा. (π = 3.14)",
      semi: "Practice 7.4 Q4: Centre O, ∠POQ = 90°, Shaded segment = 114 cm² असल्यास Radius r काढा.",
      en: "In Fig. 7.46, O is centre, PQ is a chord, ∠POQ = 90°. If shaded segment area is 114 cm², find radius r. (π = 3.14)",
    },
    statementLatex:
      "\\theta = 90^\\circ,\\; A(\\text{seg}) = 114\\text{ cm}^2,\\; \\pi = 3.14",
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्तुळखंड सूत्रात दिलेले मूल्ये ठेवा (sin 90° = 1).",
          semi: "Step 1: 114 = r² [ (3.14×90)/360 − sin 90°/2 ].",
          en: "Substitute 114 and sin 90° = 1 into A = r²[πθ/360 − sinθ/2].",
        },
        latex:
          "114 = r^2\\left[\\frac{3.14}{4} - \\frac{1}{2}\\right] = r^2\\left[\\frac{3.14 - 2}{4}\\right]",
      },
      {
        hint: {
          mr: "पायरी २: 3.14 − 2 = 1.14! दोन्ही बाजूंनी 1.14 ने भाग जातो (114 / 1.14 = 100).",
          semi: "Step 2: 114 = r² × (1.14 / 4) → r² = (114 × 4) / 1.14 = 400!",
          en: "r² = (114 × 4) / 1.14 = 100 × 4 = 400 ⇒ r = 20 cm.",
        },
        latex: "r^2 = \\frac{114 \\times 4}{1.14} = 400 \\implies r = 20\\text{ cm}",
      },
    ],
    answerLatex: "r = 20\\text{ cm}",
  },
  {
    id: "ps74-q5",
    code: "7.4 • Q5",
    category: "ps74",
    marks: 4,
    presetMode: "major",
    presetTheta: 60,
    presetRadius: 15,
    prompt: {
      mr: "सरावसंच 7.4 (5): 15 सेमी त्रिज्येच्या वर्तुळातील जीवा PQ केंद्राशी 60° कोन करते, तर लघु व विशाल वर्तुळखंडांचे क्षेत्रफळ काढा. (π = 3.14, √3 = 1.73)",
      semi: "Practice 7.4 Q5: r = 15 cm आणि chord PQ ने centre शी 60° केला. Minor व Major दोन्ही Segment काढा.",
      en: "Chord PQ of a circle (r = 15 cm) subtends 60° at centre. Find areas of minor and major segments. (π = 3.14, √3 = 1.73)",
    },
    statementLatex:
      "r = 15\\text{ cm},\\; \\theta = 60^\\circ,\\; \\pi = 3.14,\\; \\sqrt{3} = 1.73",
    steps: [
      {
        hint: {
          mr: "पायरी १: आधी लघुवर्तुळखंड काढा: r² [3.14/6 − 1.73/4].",
          semi: "Step 1: Minor Segment = 15² [6.28 − 5.19]/12 = 225 × 1.09 / 12.",
          en: "Minor segment = 225 × (1.09 / 12) = 20.4375 ≈ 20.44 cm².",
        },
        latex:
          "A(\\text{Minor seg}) = 225 \\times \\frac{1.09}{12} = 20.4375 \\approx 20.44\\text{ cm}^2",
      },
      {
        hint: {
          mr: "पायरी २: पूर्ण वर्तुळाचे क्षेत्रफळ πr² = 3.14 × 225 = 706.5 चौसेमी. त्यातून लघुवर्तुळखंड वजा करा.",
          semi: "Step 2: Major Segment = A(Circle) − A(Minor Seg) = 706.5 − 20.44.",
          en: "A(Circle) = 3.14 × 225 = 706.5 cm² ⇒ Major = 706.5 − 20.44 = 686.06 cm².",
        },
        latex:
          "A(\\text{Major seg}) = 706.5 - 20.44 = 686.06\\text{ cm}^2",
      },
    ],
    answerLatex:
      "\\text{Minor} \\approx 20.44\\text{ cm}^2,\\; \\text{Major} \\approx 686.06\\text{ cm}^2\\;(\\text{Key p. 168: }20.43,\\;686.07)",
  },

  // ================= SOLVED EXAMPLES (Pages 157–159) =================
  {
    id: "ex-4-1",
    code: "Ex. 1 (30°)",
    category: "examples",
    marks: 3,
    presetMode: "minor",
    presetTheta: 30,
    presetRadius: 12,
    prompt: {
      mr: "उदा. (1): आकृती 7.40 मध्ये ∠AOB = 30°, OA = 12 सेमी. वर्तुळखंड AXB चे क्षेत्रफळ काढा. (π = 3.14)",
      semi: "Solved Ex. 1 (Page 157): ∠AOB = 30°, OA = 12 cm → Minor Segment AXB.",
      en: "In Fig. 7.40, ∠AOB = 30°, OA = 12 cm. Find area of segment AXB. (π = 3.14)",
    },
    statementLatex: "r = 12\\text{ cm},\\; \\theta = 30^\\circ,\\; \\pi = 3.14",
    steps: [
      {
        hint: {
          mr: "पायरी १: पाकळी O-AXB व त्रिकोण OAB चे क्षेत्रफळ वेगळे काढा.",
          semi: "Step 1: Sector = (30/360)×3.14×144 = 37.68 cm²; Triangle = ½×144×sin 30° = 36 cm².",
          en: "A(O-AXB) = 37.68 cm² and A(△OAB) = ½ × 12² × ½ = 36 cm².",
        },
        latex:
          "A(\\text{Sector}) = 37.68\\text{ cm}^2,\\; A(\\triangle OAB) = 36\\text{ cm}^2",
      },
      {
        hint: {
          mr: "पायरी २: पाकळीतून त्रिकोण वजा करा (किंवा Method II: 12 × 0.14 = 1.68).",
          semi: "Step 2: 37.68 − 36 = 1.68 cm².",
          en: "A(segment AXB) = 37.68 − 36 = 1.68 cm².",
        },
        latex: "A(\\text{seg } AXB) = 37.68 - 36 = 1.68\\text{ cm}^2",
      },
    ],
    answerLatex: "1.68\\text{ cm}^2",
  },
  {
    id: "ex-4-2",
    code: "Ex. 2 (90°)",
    category: "examples",
    marks: 3,
    presetMode: "major",
    presetTheta: 90,
    presetRadius: 10,
    prompt: {
      mr: "उदा. (2): P केंद्र व 10 सेमी त्रिज्येच्या वर्तुळातील जीवा AB केंद्राशी काटकोन करते. लघु व विशाल वर्तुळखंड काढा.",
      semi: "Solved Ex. 2 (Page 158): r = 10 cm, θ = 90° → Minor & Major Segments.",
      en: "Circle with centre P has r = 10 cm, chord AB subtends 90°. Find minor and major segments. (π = 3.14)",
    },
    statementLatex: "r = 10\\text{ cm},\\; \\theta = 90^\\circ,\\; \\pi = 3.14",
    steps: [
      {
        hint: {
          mr: "पायरी १: पाकळी = ¼ × 314 = 78.5; काटकोन △APB = ½ × 10 × 10 = 50.",
          semi: "Step 1: Minor Seg = Sector (78.5) − △APB (50) = 28.5 cm².",
          en: "A(P-AXB) = 78.5 cm²; A(△APB) = 50 cm² ⇒ Minor = 28.5 cm².",
        },
        latex: "A(\\text{Minor seg}) = 78.5 - 50 = 28.5\\text{ cm}^2",
      },
      {
        hint: {
          mr: "पायरी २: विशाल वर्तुळखंड = 314 − 28.5.",
          semi: "Step 2: Major Segment = A(Circle) − Minor = 314 − 28.5 = 285.5 cm².",
          en: "A(Major seg) = 314 − 28.5 = 285.5 cm².",
        },
        latex: "A(\\text{Major seg}) = 314 - 28.5 = 285.5\\text{ cm}^2",
      },
    ],
    answerLatex:
      "\\text{Minor} = 28.5\\text{ cm}^2,\\; \\text{Major} = 285.5\\text{ cm}^2",
  },
  {
    id: "ex-4-3",
    code: "Ex. 3 (Hexagon)",
    category: "examples",
    marks: 4,
    presetMode: "hexagon",
    presetTheta: 60,
    presetRadius: 14,
    prompt: {
      mr: "उदा. (3): 14 सेमी त्रिज्येच्या वर्तुळात सुषम षट्कोन अंतर्लिखित केला आहे. वर्तुळ व षट्कोन यांमधील भागाचे क्षेत्रफळ काढा. (π = 22/7, √3 = 1.732)",
      semi: "Solved Ex. 3 (Page 159): Regular Hexagon inscribed in r = 14 cm circle. मधला shaded area काढा.",
      en: "A regular hexagon is inscribed in a circle of radius 14 cm. Find area between circle & hexagon. (π = 22/7, √3 = 1.732)",
    },
    statementLatex:
      "r = \\text{side of hexagon} = 14\\text{ cm},\\; \\pi = \\frac{22}{7},\\; \\sqrt{3} = 1.732",
    steps: [
      {
        hint: {
          mr: "पायरी १: वर्तुळातील सुषम षट्कोनाची बाजू = वर्तुळाची त्रिज्या = 14 सेमी! षट्कोनाचे क्षेत्रफळ = 6 × (√3/4) × 14².",
          semi: "Step 1: A(Hexagon) = 6 × (1.732 / 4) × 196 = 294 × 1.732 = 509.208 cm².",
          en: "A(Hexagon) = 6 × (√3/4) × 14² = 294 × 1.732 = 509.208 cm².",
        },
        latex: "A(\\text{Hexagon}) = 6 \\times \\frac{\\sqrt{3}}{4} \\times 196 = 509.208\\text{ cm}^2",
      },
      {
        hint: {
          mr: "पायरी २: वर्तुळाचे क्षेत्रफळ (22/7 × 14 × 14 = 616) मधून षट्कोन वजा करा.",
          semi: "Step 2: A(Circle) = 616 cm² → Shaded = 616 − 509.208.",
          en: "A(Circle) = 616 cm²; Required region = 616 − 509.208 = 106.792 cm².",
        },
        latex: "\\text{Region} = 616 - 509.208 = 106.792\\text{ cm}^2",
      },
    ],
    answerLatex: "106.792\\text{ cm}^2",
  },

  // ================= PROBLEM SET 7 (Q2–Q12) =================
  {
    id: "set7-q2",
    code: "Set 7 • Q2",
    category: "set7",
    marks: 3,
    presetMode: "minor",
    presetTheta: 90,
    presetRadius: 20,
    prompt: {
      mr: "संकीर्ण 7 (2): शंकूछेद आकाराच्या धुण्याच्या टबाची उंची 21 सेमी व वरच्या व खालच्या त्रिज्या 20 व 15 सेमी आहेत. टबाची धारकता काढा. (π = 22/7)",
      semi: "Problem Set 7 Q2: Frustum washing tub: h = 21 cm, r₁ = 20 cm, r₂ = 15 cm. Capacity (in Litres) काढा.",
      en: "A washing tub (frustum of cone) has height 21 cm, top/bottom radii 20 cm and 15 cm. Find its capacity. (π = 22/7)",
    },
    statementLatex: "h = 21\\text{ cm},\\; r_1 = 20\\text{ cm},\\; r_2 = 15\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: शंकूछेदाचे घनफळ V = 1/3 π h (r₁² + r₂² + r₁r₂).",
          semi: "Step 1: V = 1/3 × (22/7) × 21 × (400 + 225 + 300) = 22 × 925.",
          en: "V = (1/3) × (22/7) × 21 × (20² + 15² + 20×15) = 22 × 925.",
        },
        latex: "V = 22 \\times 925 = 20350\\text{ cm}^3",
      },
      {
        hint: {
          mr: "पायरी २: 1000 घसेमी = 1 लीटर ने भागा.",
          semi: "Step 2: 20350 ÷ 1000 = 20.35 Litres.",
          en: "Capacity in Litres = 20350 / 1000 = 20.35 litres.",
        },
        latex: "\\text{Capacity} = 20.35\\text{ litres}",
      },
    ],
    answerLatex: "20.35\\text{ litres}\\; (20,350\\text{ cm}^3)",
  },
  {
    id: "set7-q3",
    code: "Set 7 • Q3★",
    category: "set7",
    marks: 4,
    presetMode: "major",
    presetTheta: 90,
    presetRadius: 30,
    prompt: {
      mr: "संकीर्ण 7 (3★): 1 सेमी त्रिज्येचे काही प्लास्टिक गोळे वितळवून नळी बनवली. नळीची जाडी 2 सेमी, लांबी 90 सेमी व बाह्य त्रिज्या 30 सेमी असल्यास किती गोळे वितळवले?",
      semi: "Problem Set 7 Q3★: 1 cm plastic balls वितळवून hollow tube (thickness 2, length 90, outer R = 30) बनवली. किती balls लागले?",
      en: "Plastic balls (r = 1 cm) were melted into a tube of thickness 2 cm, length 90 cm and outer radius 30 cm. How many balls?",
    },
    statementLatex:
      "R = 30\\text{ cm},\\; \\text{thickness} = 2\\text{ cm} \\implies r_{\\text{in}} = 28\\text{ cm},\\; h = 90\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: पोकळ नळीचे घनफळ = π(R² − r_in²)h. येथे (30² − 28²) = (30+28)(30−28) = 58 × 2 = 116.",
          semi: "Step 1: V_tube = π(30² − 28²) × 90 = π × 116 × 90 = 10440π cm³.",
          en: "Inner radius = 30 − 2 = 28 cm. V(tube) = π(30² − 28²) × 90 = 10440π cm³.",
        },
        latex:
          "V_{\\text{tube}} = \\pi(30^2 - 28^2)\\times 90 = \\pi(58)(2)(90) = 10440\\pi\\text{ cm}^3",
      },
      {
        hint: {
          mr: "पायरी २: गोळ्यांचे एकूण घनफळ ÷ एका गोळ्याचे घनफळ (4/3 π × 1³).",
          semi: "Step 2: n = (10440π) ÷ (4π/3) = 10440 × 3 / 4 = 2610 × 3 = 7830.",
          en: "Number of balls = 10440π / (4/3 π) = 2610 × 3 = 7830.",
        },
        latex: "n = \\frac{10440\\pi}{\\frac{4}{3}\\pi(1)^3} = 2610 \\times 3 = 7830",
      },
    ],
    answerLatex: "7830\\text{ plastic balls}",
  },
  {
    id: "set7-q4",
    code: "Set 7 • Q4",
    category: "set7",
    marks: 3,
    presetMode: "minor",
    presetTheta: 60,
    presetRadius: 11,
    prompt: {
      mr: "संकीर्ण 7 (4): 16 × 11 × 10 सेमी धातूची इष्टिकाचिती वितळवून 2 मिमी जाडीची व 2 सेमी व्यासाची किती नाणी बनतील?",
      semi: "Problem Set 7 Q4: 16×11×10 cm cuboid वितळवून 2 mm thick आणि 2 cm diameter ची किती coins बनतील?",
      en: "A 16 cm × 11 cm × 10 cm metal cuboid is melted into coins of thickness 2 mm and diameter 2 cm. Find count.",
    },
    statementLatex:
      "V_{\\text{cuboid}} = 16\\times 11\\times 10,\\; r = 1\\text{ cm},\\; h = 2\\text{ mm} = 0.2\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: व्यास 2 सेमी → r = 1 सेमी आणि जाडी 2 मिमी = 0.2 सेमी (2/10).",
          semi: "Step 1: एका coin चा cylinder volume = (22/7) × 1² × 0.2.",
          en: "Convert 2 mm = 0.2 cm. V(coin) = πr²h = (22/7) × 1 × (2/10).",
        },
        latex:
          "n = \\frac{16 \\times 11 \\times 10}{\\frac{22}{7} \\times 1^2 \\times \\frac{2}{10}}",
      },
      {
        hint: {
          mr: "पायरी २: अंशात 7 व 10 ने गुणा आणि सोपे करा.",
          semi: "Step 2: n = (1760 × 70) / 44 = 40 × 70 = 2800 coins!",
          en: "n = (16 × 11 × 10 × 7 × 10) / (22 × 2) = 2800.",
        },
        latex: "n = \\frac{1760 \\times 7 \\times 10}{22 \\times 2} = 2800\\text{ coins}",
      },
    ],
    answerLatex: "2800\\text{ coins}",
  },
  {
    id: "set7-q5",
    code: "Set 7 • Q5",
    category: "set7",
    marks: 3,
    presetMode: "minor",
    presetTheta: 90,
    presetRadius: 12,
    prompt: {
      mr: "संकीर्ण 7 (5): रोलरचा व्यास 120 सेमी व लांबी 84 सेमी आहे. सपाटीकरणासाठी 200 फेऱ्या लागतात, तर ₹10 प्रति चौमी दराने किती खर्च येईल?",
      semi: "Problem Set 7 Q5: Roller d = 120 cm (r = 0.6 m), L = 84 cm (0.84 m), 200 rotations. ₹10/m² ने एकूण खर्च काढा.",
      en: "Roller has diameter 120 cm and length 84 cm. 200 rotations level a ground. Find cost at ₹10 per sq.m.",
    },
    statementLatex:
      "r = 60\\text{ cm} = 0.6\\text{ m},\\; h = 84\\text{ cm} = 0.84\\text{ m},\\; \\text{Rotations} = 200",
    steps: [
      {
        hint: {
          mr: "पायरी १: 1 फेरीत वक्रपृष्ठफळ (2πrh) इतकी जमीन सपाट होते. मीटरमध्ये रुपांतर करा.",
          semi: "Step 1: 200 rotations area = 200 × 2 × (22/7) × 0.6 × 0.84.",
          en: "Area in 200 rotations = 200 × 2πrh = 200 × 2 × (22/7) × 0.6 × 0.84 m².",
        },
        latex:
          "\\text{Area} = 200 \\times 2 \\times \\frac{22}{7} \\times 0.6 \\times 0.84 = 633.6\\text{ m}^2",
      },
      {
        hint: {
          mr: "पायरी २: एकूण खर्च = 633.6 × ₹10.",
          semi: "Step 2: Cost = 633.6 × 10 = ₹6336.",
          en: "Expenditure = 633.6 × ₹10 = ₹6336.",
        },
        latex: "\\text{Expenditure} = 633.6 \\times 10 = \\text{Rs. } 6336",
      },
    ],
    answerLatex: "\\text{Rs. } 6336",
  },
  {
    id: "set7-q6",
    code: "Set 7 • Q6",
    category: "set7",
    marks: 4,
    presetMode: "major",
    presetTheta: 120,
    presetRadius: 6,
    prompt: {
      mr: "संकीर्ण 7 (6): पोकळ धातूच्या गोलाचा व्यास 12 सेमी व जाडी 0.01 मी आहे. घनता 8.88 ग्रॅम/घसेमी असल्यास बाह्य पृष्ठफळ व वस्तुमान काढा. (π = 3.14)",
      semi: "Problem Set 7 Q6: Hollow sphere d = 12 cm (R = 6), thickness = 0.01 m (1 cm → r = 5), density = 8.88 g/cm³. Outer SA & Mass काढा.",
      en: "Diameter and thickness of a hollow metal sphere are 12 cm and 0.01 m. Density = 8.88 g/cm³. Find outer SA & mass.",
    },
    statementLatex:
      "R = 6\\text{ cm},\\; t = 0.01\\text{ m} = 1\\text{ cm} \\implies r = 5\\text{ cm},\\; \\rho = 8.88\\text{ g/cm}^3",
    steps: [
      {
        hint: {
          mr: "पायरी १: बाह्य पृष्ठफळ = 4πR² = 4 × 3.14 × 36.",
          semi: "Step 1: Outer Surface Area = 4 × 3.14 × 36 = 452.16 cm².",
          en: "Outer Surface Area = 4πR² = 4 × 3.14 × 36 = 452.16 cm².",
        },
        latex: "\\text{Outer SA} = 4 \\times 3.14 \\times 36 = 452.16\\text{ cm}^2",
      },
      {
        hint: {
          mr: "पायरी २: धातूचे घनफळ = 4/3 π(R³ − r³) = 4/3 × 3.14 × (216 − 125) = 4/3 × 3.14 × 91 ≈ 380.99 घसेमी. वस्तुमान = V × 8.88.",
          semi: "Step 2: V = 4/3 × 3.14 × 91 ≈ 380.9867 cm³; Mass = 380.9867 × 8.88 ≈ 3383.16 g (3.38 kg).",
          en: "V = (4/3)(3.14)(91) ≈ 380.99 cm³; Mass = V × 8.88 ≈ 3383.16 g.",
        },
        latex:
          "V = \\frac{4}{3}(3.14)(91) \\approx 380.99\\text{ cm}^3,\\; \\text{Mass} \\approx 3383.16\\text{ g}",
      },
    ],
    answerLatex:
      "\\text{Outer SA} = 452.16\\text{ cm}^2,\\; \\text{Mass} \\approx 3383.16\\text{ g}\\;(\\text{Key p. 168: }3385.94\\text{ g using }\\pi=\\tfrac{22}{7})",
  },
  {
    id: "set7-q7",
    code: "Set 7 • Q7",
    category: "set7",
    marks: 3,
    presetMode: "minor",
    presetTheta: 90,
    presetRadius: 14,
    prompt: {
      mr: "संकीर्ण 7 (7): 28 सेमी व्यास व 20 सेमी उंचीची वृत्तचिती आकाराची बादली वाळूने भरली आहे. वाळू जमिनीवर ओतून 14 सेमी उंचीचा शंकू बनल्यास तळाचे क्षेत्रफळ काढा.",
      semi: "Problem Set 7 Q7: Cylinder bucket (d = 28, H = 20) मधली वाळू जमिनीवर ओतून 14 cm उंचीचा Cone बनला. Base area B काढा.",
      en: "A cylindrical bucket (d = 28 cm, H = 20 cm) full of sand is poured into a cone of height 14 cm. Find base area of cone.",
    },
    statementLatex: "r = 14\\text{ cm},\\; H = 20\\text{ cm},\\; h_{\\text{cone}} = 14\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: वृत्तचितीतील वाळूचे घनफळ = शंकूचे घनफळ = 1/3 × तळाचे क्षेत्रफळ B × उंची h.",
          semi: "Step 1: π r² H = (1/3) × Base Area (B) × h_cone.",
          en: "V(cylinder) = V(cone) ⇒ πr²H = (1/3) × Base Area × h.",
        },
        latex:
          "\\frac{22}{7} \\times 14 \\times 14 \\times 20 = \\frac{1}{3} \\times B \\times 14",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही बाजूंनी 14 रद्द करा आणि B काढा.",
          semi: "Step 2: 22 × 2 × 14 × 20 = (14/3) B → B = 3 × 22 × 2 × 20 = 2640 cm².",
          en: "B = 3 × (22/7) × 14 × 20 = 3 × 44 × 20 = 2640 cm².",
        },
        latex: "B = 3 \\times 44 \\times 20 = 2640\\text{ cm}^2",
      },
    ],
    answerLatex: "\\text{Base area} = 2640\\text{ cm}^2",
  },
  {
    id: "set7-q8",
    code: "Set 7 • Q8",
    category: "set7",
    marks: 3,
    presetMode: "minor",
    presetTheta: 90,
    presetRadius: 9,
    prompt: {
      mr: "संकीर्ण 7 (8): 9 सेमी त्रिज्येचा गोल वितळवून 4 मिमी व्यासाची तार बनवली, तर तारेची लांबी काढा.",
      semi: "Problem Set 7 Q8: 9 cm radius चा sphere वितळवून 4 mm diameter ची wire बनवली. Wire length (मीटर मध्ये) काढा.",
      en: "A metallic sphere of radius 9 cm is melted into a wire of diameter 4 mm. Find the length of the wire.",
    },
    statementLatex:
      "R = 9\\text{ cm},\\; d_{\\text{wire}} = 4\\text{ mm} \\implies r_w = 2\\text{ mm} = 0.2\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: गोलाचे घनफळ = वृत्तचिती तारेचे घनफळ.",
          semi: "Step 1: 4/3 π R³ = π r_w² L → दोन्हीकडचे π रद्द करा.",
          en: "4/3 π(9)³ = π(0.2)² L ⇒ L = (4 × 729) / (3 × 0.04).",
        },
        latex:
          "\\frac{4}{3} \\times 9^3 = (0.2)^2 \\times L \\implies 972 = 0.04\\,L",
      },
      {
        hint: {
          mr: "पायरी २: L = 972 ÷ 0.04 सेमी → 100 ने भागून मीटर करा.",
          semi: "Step 2: L = 24300 cm = 243 metres!",
          en: "L = 97200 / 4 = 24300 cm = 243 m.",
        },
        latex: "L = 24300\\text{ cm} = 243\\text{ m}",
      },
    ],
    answerLatex: "243\\text{ m}",
  },
  {
    id: "set7-q9",
    code: "Set 7 • Q9",
    category: "set7",
    marks: 3,
    presetMode: "minor",
    presetTheta: 150,
    presetRadius: 6,
    prompt: {
      mr: "संकीर्ण 7 (9): 6 सेमी त्रिज्येच्या वर्तुळातील वर्तुळपाकळीचे क्षेत्रफळ 15π चौसेमी असल्यास कंसाचे माप (θ) व कंसाची लांबी (l) काढा.",
      semi: "Problem Set 7 Q9: Sector r = 6 cm आणि A = 15π cm² आहे. Central angle θ आणि arc length l काढा.",
      en: "Area of a sector of radius 6 cm is 15π sq.cm. Find the measure of the arc and length of the arc.",
    },
    statementLatex: "r = 6\\text{ cm},\\; A = 15\\pi\\text{ cm}^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: θ/360 × πr² = 15π मधून θ काढा.",
          semi: "Step 1: θ/360 × 36 = 15 → θ/10 = 15 → θ = 150°!",
          en: "(θ/360) × π(6)² = 15π ⇒ θ = (15 × 360)/36 = 150°.",
        },
        latex: "\\theta = \\frac{15 \\times 360}{36} = 150^\\circ",
      },
      {
        hint: {
          mr: "पायरी २: शॉर्टकट A = lr/2 वापरून थेट l काढा.",
          semi: "Step 2: 15π = (l × 6)/2 = 3l → l = 5π ≈ 15.7 cm.",
          en: "A = lr/2 ⇒ 15π = 3l ⇒ l = 5π cm ≈ 15.7 cm.",
        },
        latex: "l = \\frac{2A}{r} = \\frac{30\\pi}{6} = 5\\pi \\approx 15.7\\text{ cm}",
      },
    ],
    answerLatex: "\\theta = 150^\\circ,\\; l = 5\\pi \\approx 15.7\\text{ cm}",
  },
  {
    id: "set7-q10",
    code: "Set 7 • Q10",
    category: "set7",
    marks: 4,
    presetMode: "minor",
    presetTheta: 120,
    presetRadius: 8,
    prompt: {
      mr: "संकीर्ण 7 (10): आकृती 7.47 मध्ये P केंद्र, PA = 8 सेमी व जीवा AB चे केंद्रापासून अंतर 4 सेमी आहे, तर छायांकित भागाचे क्षेत्रफळ काढा. (π = 3.14, √3 = 1.73)",
      semi: "Problem Set 7 Q10: Centre P, PA = 8 cm, chord AB चा distance PM = 4 cm. Shaded segment चा Area काढा.",
      en: "In Fig. 7.47, PA = 8 cm and distance of chord AB from centre P is 4 cm. Find area of shaded segment. (π = 3.14, √3 = 1.73)",
    },
    statementLatex: "r = PA = 8\\text{ cm},\\; PM \\perp AB,\\; PM = 4\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: काटकोन △PMA मध्ये PM = 4 = ½ PA (8) → 30°-60°-90° त्रिकोण! म्हणून ∠APM = 60° → ∠APB = 120°, आणि AM = 4√3 → AB = 8√3 सेमी.",
          semi: "Step 1: sin(∠PAM) = 4/8 = ½ ⇒ ∠PAM = 30°, ∠APM = 60°, so θ = ∠APB = 120°. Also AM = 4√3 ⇒ AB = 8√3.",
          en: "In △PMA, PM = ½ PA ⇒ ∠PAM = 30°, ∠APM = 60° ⇒ ∠APB = 120°, AB = 2 × 4√3 = 8√3 cm.",
        },
        latex:
          "\\theta = \\angle APB = 120^\\circ,\\; AB = 8\\sqrt{3}\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: पाकळी P-AXB = 120/360 × 3.14 × 64 = 66.99; △APB = ½ × 8√3 × 4 = 16√3 = 27.68. वजाबाकी करा!",
          semi: "Step 2: Sector = 66.99 cm² आणि △APB = ½ × base × height = 16 × 1.73 = 27.68 cm² → Shaded = 66.99 − 27.68.",
          en: "Sector = 66.99 cm²; △APB = ½(8√3)(4) = 27.68 cm² ⇒ Shaded = 39.31 cm².",
        },
        latex:
          "A(\\text{shaded}) = 66.99 - 27.68 = 39.31\\text{ cm}^2",
      },
    ],
    answerLatex: "39.31\\text{ cm}^2\\;(\\text{Key p. 168: }39.28\\text{ cm}^2\\text{ with }\\sqrt{3}=1.732)",
  },
  {
    id: "set7-q11",
    code: "Set 7 • Q11 (Act.)",
    category: "set7",
    marks: 3,
    presetMode: "major",
    presetTheta: 90,
    presetRadius: 20,
    prompt: {
      mr: "संकीर्ण 7 (11 - कृती): आकृती 7.48 मध्ये पाकळी A-PCQ मध्ये चौरस ABCD अंतर्लिखित आहे. पाकळी C-BXD ची त्रिज्या 20 सेमी असल्यास छायांकित भागासाठी कृती पूर्ण करा.",
      semi: "Problem Set 7 Q11 (Activity): Fig. 7.48 मधील चौरसाच्या आत व बाहेरच्या shaded regions साठी कृती पूर्ण करा.",
      en: "Complete the activity (Fig. 7.48): Square ABCD is inscribed in sector A-PCQ; radius of sector C-BXD is 20 cm.",
    },
    statementLatex:
      "\\text{Side of square } ABCD = 20\\text{ cm},\\; \\text{Diagonal } AC = 20\\sqrt{2}\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "रिकाम्या जागा (१): चौरस क्षेत्रफळ = 20² = 400; आतील छायांकित = 400 − 314 = 86 चौसेमी.",
          semi: "Fill Blanks (Part 1): Side = 20 → Square = 400 → Inside Shaded = 400 − 314 = 86.",
          en: "Square side = 20, Area = 20² = 400; Inside shaded = 400 − 314 = 86 cm².",
        },
        latex:
          "A(\\square ABCD) = 20^2 = 400 \\implies \\text{Inside} = 400 - 314 = 86\\text{ cm}^2",
      },
      {
        hint: {
          mr: "रिकाम्या जागा (२): बाहेरील छायांकित = पाकळी A-PCQ (628) − चौरस (400) = 228 चौसेमी; एकूण = 86 + 228 = 314!",
          semi: "Fill Blanks (Part 2): Outside = 90/360 × 3.14 × (20√2)² − 20² = 628 − 400 = 228 → Total = 314 cm².",
          en: "Outside shaded = 628 − 400 = 228 cm² ⇒ Total shaded = 86 + 228 = 314 cm².",
        },
        latex:
          "\\text{Outside} = 628 - 400 = 228\\text{ cm}^2 \\implies \\text{Total} = 86 + 228 = 314\\text{ cm}^2",
      },
    ],
    answerLatex: "\\text{Blanks: } 20,\\; 400,\\; 86,\\; 628 - 400 = 228\\text{ cm}^2",
  },
  {
    id: "set7-q12",
    code: "Set 7 • Q12 (Act.)",
    category: "set7",
    marks: 3,
    presetMode: "minor",
    presetTheta: 90,
    presetRadius: 25,
    prompt: {
      mr: "संकीर्ण 7 (12 - कृती): आकृती 7.49 मध्ये केंद्र O व P असलेली दोन वर्तुळे A मध्ये आतून स्पर्श करतात. BQ = 9, DE = 5 असल्यास R आणि r काढण्याची कृती पूर्ण करा.",
      semi: "Problem Set 7 Q12 (Activity): Internally touching circles (O, P), BQ = 9, DE = 5. जीवांच्या आंतरछेदन गुणधर्माने R व r काढा.",
      en: "Complete the activity (Fig. 7.49): Circles (O, P) touch internally at A; BQ = 9, DE = 5. Find radii R and r.",
    },
    statementLatex: "OA = OB = OD = R,\\; PA = PQ = r,\\; BQ = 9,\\; DE = 5",
    steps: [
      {
        hint: {
          mr: "रिकाम्या जागा (१): OQ = R − 9, OE = R − 5. जीवांच्या आंतरछेदन प्रमेयानुसार OQ × OA = OE × OF.",
          semi: "Fill Blanks (Part 1): OQ = R − 9, OE = R − 5 → (R − 9) × R = (R − 5) × (R − 5).",
          en: "OQ = R − 9, OE = R − 5 ⇒ (R − 9)·R = (R − 5)·(R − 5).",
        },
        latex:
          "(R - 9)R = (R - 5)^2 \\implies R^2 - 9R = R^2 - 10R + 25 \\implies R = 25",
      },
      {
        hint: {
          mr: "रिकाम्या जागा (२): 2r = AB − BQ = 50 − 9 = 41 → r = 41/2 = 20.5!",
          semi: "Fill Blanks (Part 2): R = 25 → 2r = 50 − 9 = 41 → r = 41/2 = 20.5!",
          en: "R = 25; AQ = 2r = 50 − 9 = 41 ⇒ r = 41/2 = 20.5.",
        },
        latex: "R = 25,\\; r = \\frac{41}{2} = 20.5",
      },
    ],
    answerLatex: "R = 25,\\; r = 20.5",
  },
];

// Complete Official Problem Set 7 — Question 1 MCQs (1)–(8) (Pages 160–161)
export const MENSURATION_M4_QUIZ: TrigQuizQuestion[] = [
  {
    id: "ps7-mcq-1",
    question: {
      mr: "संकीर्ण 7 Q1(1): वर्तुळाचा परिघ व क्षेत्रफळ यांचे गुणोत्तर 2 : 7 असल्यास वर्तुळाचा परिघ किती?",
      semi: "Problem Set 7 Q1(1): Ratio of circumference and area of a circle = 2 : 7. Find Circumference.",
      en: "The ratio of circumference and area of a circle is 2 : 7. Find its circumference.",
    },
    options: [
      { label: "14π", latex: "14\\pi", correct: true },
      { label: "7/π", latex: "\\frac{7}{\\pi}", correct: false },
      { label: "7π", latex: "7\\pi", correct: false },
      { label: "14/π", latex: "\\frac{14}{\\pi}", correct: false },
    ],
    explanation: {
      mr: "(2πr)/(πr²) = 2/7 → 2/r = 2/7 → r = 7! म्हणून परिघ = 2π(7) = 14π.",
      semi: "2/r = 2/7 → r = 7! म्हणून Circumference = 2π × 7 = 14π.",
      en: "(2πr)/(πr²) = 2/r = 2/7 ⇒ r = 7 ⇒ Circumference = 2π(7) = 14π.",
    },
    explanationLatex: "r = 7 \\implies C = 2\\pi(7) = 14\\pi",
  },
  {
    id: "ps7-mcq-2",
    question: {
      mr: "संकीर्ण 7 Q1(2): वर्तुळकंसाचे माप 160° व लांबी 44 सेमी असल्यास परिघ किती?",
      semi: "Problem Set 7 Q1(2): Arc measure = 160° and length = 44 cm. Find circumference.",
      en: "If measure of an arc is 160° and its length is 44 cm, find the circumference.",
    },
    options: [
      { label: "66 cm", correct: false },
      { label: "44 cm", correct: false },
      { label: "160 cm", correct: false },
      { label: "99 cm", correct: true },
    ],
    explanation: {
      mr: "44 = (160/360) × परिघ = (4/9) × C → C = (44 × 9)/4 = 99 सेमी!",
      semi: "44 = (4/9) × C → C = 11 × 9 = 99 cm!",
      en: "l = (θ/360) × C ⇒ 44 = (4/9) × C ⇒ C = 99 cm.",
    },
    explanationLatex: "C = 44 \\times \\frac{360}{160} = 44 \\times \\frac{9}{4} = 99\\text{ cm}",
  },
  {
    id: "ps7-mcq-3",
    question: {
      mr: "संकीर्ण 7 Q1(3): त्रिज्या 7 सेमी व कंस 90° असलेल्या वर्तुळपाकळीची परिमिती किती?",
      semi: "Problem Set 7 Q1(3): Perimeter of sector (θ = 90°, r = 7 cm) काढा.",
      en: "Find the perimeter of a sector of a circle if its measure is 90° and radius is 7 cm.",
    },
    options: [
      { label: "44 cm", correct: false },
      { label: "25 cm", correct: true },
      { label: "36 cm", correct: false },
      { label: "56 cm", correct: false },
    ],
    explanation: {
      mr: "कंस l = (90/360) × 2 × (22/7) × 7 = 11 सेमी! परिमिती = l + 2r = 11 + 14 = 25 सेमी.",
      semi: "Arc l = ¼ × 44 = 11 cm; Perimeter = l + 2r = 11 + 14 = 25 cm!",
      en: "l = (90/360) × 2 × (22/7) × 7 = 11 cm; Perimeter = l + 2r = 11 + 14 = 25 cm.",
    },
    explanationLatex: "\\text{Perimeter} = 11 + 2(7) = 25\\text{ cm}",
  },
  {
    id: "ps7-mcq-4",
    question: {
      mr: "संकीर्ण 7 Q1(4): त्रिज्या 7 सेमी व उंची 24 सेमी असलेल्या शंकूचे वक्रपृष्ठफळ किती?",
      semi: "Problem Set 7 Q1(4): CSA of cone (r = 7 cm, h = 24 cm) काढा.",
      en: "Find the curved surface area of a cone of radius 7 cm and height 24 cm.",
    },
    options: [
      { label: "440 cm²", correct: false },
      { label: "550 cm²", correct: true },
      { label: "330 cm²", correct: false },
      { label: "110 cm²", correct: false },
    ],
    explanation: {
      mr: "पायथागोरस त्रिकूट (7, 24, 25) → l = 25 सेमी! CSA = (22/7) × 7 × 25 = 550 चौसेमी.",
      semi: "l = √(7² + 24²) = 25 cm → CSA = πrl = 22 × 25 = 550 cm².",
      en: "l = √(7² + 24²) = 25 cm; CSA = (22/7) × 7 × 25 = 550 cm².",
    },
    explanationLatex: "l = 25\\text{ cm} \\implies \\text{CSA} = \\frac{22}{7}(7)(25) = 550\\text{ cm}^2",
  },
  {
    id: "ps7-mcq-5",
    question: {
      mr: "संकीर्ण 7 Q1(5): वृत्तचितीचे वक्रपृष्ठफळ 440 चौसेमी व त्रिज्या 5 सेमी असल्यास उंची किती?",
      semi: "Problem Set 7 Q1(5): Cylinder CSA = 440 cm², r = 5 cm. Height h काढा.",
      en: "The curved surface area of a cylinder is 440 cm² and radius is 5 cm. Find its height.",
    },
    options: [
      { label: "44/π cm", latex: "\\frac{44}{\\pi}\\text{ cm}", correct: true },
      { label: "22π cm", latex: "22\\pi\\text{ cm}", correct: false },
      { label: "44π cm", latex: "44\\pi\\text{ cm}", correct: false },
      { label: "22/π cm", latex: "\\frac{22}{\\pi}\\text{ cm}", correct: false },
    ],
    explanation: {
      mr: "2πrh = 440 → 2π(5)h = 440 → 10πh = 440 → h = 44/π सेमी!",
      semi: "10πh = 440 → h = 44/π cm.",
      en: "2π(5)h = 440 ⇒ 10πh = 440 ⇒ h = 44/π cm.",
    },
    explanationLatex: "h = \\frac{440}{2\\pi(5)} = \\frac{44}{\\pi}\\text{ cm}",
  },
  {
    id: "ps7-mcq-6",
    question: {
      mr: "संकीर्ण 7 Q1(6): शंकू वितळवून समान त्रिज्येची 5 सेमी उंचीची वृत्तचिती बनवली, तर शंकूची उंची किती?",
      semi: "Problem Set 7 Q1(6): Cone melted into same-radius Cylinder (h = 5 cm). Cone height काढा.",
      en: "A cone melted and cast into a cylinder of same radius has cylinder height 5 cm. Find height of cone.",
    },
    options: [
      { label: "15 cm", correct: true },
      { label: "10 cm", correct: false },
      { label: "18 cm", correct: false },
      { label: "5 cm", correct: false },
    ],
    explanation: {
      mr: "1/3 πr² H_cone = πr²(5) → H_cone = 3 × 5 = 15 सेमी!",
      semi: "(1/3) H_cone = 5 → H_cone = 15 cm!",
      en: "(1/3)πr²H = πr²(5) ⇒ H = 15 cm.",
    },
    explanationLatex: "\\frac{1}{3}H_{\\text{cone}} = 5 \\implies H_{\\text{cone}} = 15\\text{ cm}",
  },
  {
    id: "ps7-mcq-7",
    question: {
      mr: "संकीर्ण 7 Q1(7): 0.01 सेमी बाजू असलेल्या घनाचे घनफळ किती?",
      semi: "Problem Set 7 Q1(7): Side = 0.01 cm असलेल्या cube चा Volume काढा.",
      en: "Find the volume of a cube of side 0.01 cm.",
    },
    options: [
      { label: "1 cm³", correct: false },
      { label: "0.001 cm³", correct: false },
      { label: "0.0001 cm³", correct: false },
      { label: "0.000001 cm³", correct: true },
    ],
    explanation: {
      mr: "(0.01)³ = (10⁻²)³ = 10⁻⁶ = 0.000001 घसेमी (६ दशांश स्थळे)!",
      semi: "(0.01)³ = 0.01 × 0.01 × 0.01 = 0.000001 cm³ (6 decimal places).",
      en: "(0.01)³ = (10⁻²)³ = 10⁻⁶ = 0.000001 cm³.",
    },
    explanationLatex: "(0.01)^3 = 0.000001\\text{ cm}^3",
  },
  {
    id: "ps7-mcq-8",
    question: {
      mr: "संकीर्ण 7 Q1(8): 1 घनमीटर (1 m³) घनफळ असलेल्या घनाची बाजू सेमी मध्ये किती?",
      semi: "Problem Set 7 Q1(8): Volume = 1 m³ असलेल्या cube ची side cm मध्ये काढा.",
      en: "Find the side (in cm) of a cube of volume 1 m³.",
    },
    options: [
      { label: "1 cm", correct: false },
      { label: "10 cm", correct: false },
      { label: "100 cm", correct: true },
      { label: "1000 cm", correct: false },
    ],
    explanation: {
      mr: "बाजू = 1 मीटर = 100 सेमी!",
      semi: "V = 1 m³ → Side = 1 m = 100 cm!",
      en: "Side = ∛(1 m³) = 1 m = 100 cm.",
    },
    explanationLatex: "\\text{Side} = 1\\text{ m} = 100\\text{ cm}",
  },
];
