import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type ConstM4Mode =
  | "ps4-q2-inside"
  | "ps4-q3-nocenter"
  | "ps4-q4-diameter"
  | "ps4-q5-arc100"
  | "ps4-q6-collinear"
  | "ps4-q7-q8-similar";

export interface ConstM4Problem {
  id: string;
  code: string;
  category: "circles" | "triangles";
  marks: 3 | 4;
  presetMode: ConstM4Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const CONST_M4_CONCEPTS: (ConceptStep & {
  linkedMode?: ConstM4Mode;
})[] = [
  {
    id: "ps4-q4-trap",
    linkedMode: "ps4-q4-diameter",
    title: {
      mr: "१. संकीर्ण ४ (Q4): व्यास 6.4 ⇒ r = 3.2 सेमी व M वर्तुळावर!",
      semi: "1. PS 4 Q4 Trap: Diameter 6.4 cm ⇒ r = 3.2 cm (Midpoint ON Circle!)",
      en: "1. PS 4 Q4 Insight: Diameter = 6.4 cm ⇒ Radius = 3.2 cm",
    },
    body: {
      mr: "अनेक विद्यार्थी घाईने 6.4 सेमी त्रिज्या घेतात — सावधान! 6.4 सेमी हा व्यास आहे म्हणून r = 6.4 / 2 = 3.2 सेमी. केंद्रापासून अंतर OR = 6.4 = 2r असल्याने लंबदुभाजक मध्यबिंदू M हा बरोबर मूळ वर्तुळाच्या कडेवर येतो!",
      semi: "Careful! Given diameter d = 6.4 cm ⇒ radius r = 3.2 cm (NOT 6.4!). Distance OR = 6.4 cm = 2r, so midpoint M of OR lands right ON the original circle's rim!",
      en: "Diameter = 6.4 cm gives radius r = 3.2 cm. Since point R is at distance d = 6.4 cm = 2r, the midpoint M of OR lies exactly ON the circle.",
    },
    formulas: [
      {
        latex: "r = \\frac{6.4}{2} = 3.2\\text{ cm},\\qquad OR = 6.4\\text{ cm} \\implies OM = 3.2\\text{ cm} = r",
      },
    ],
  },
  {
    id: "ps4-q6-trap",
    linkedMode: "ps4-q6-collinear",
    title: {
      mr: "२. संकीर्ण ४ (Q6): E-F-A एकरेषीय ⇒ EA = 3.4 + 4.1 = 7.5 सेमी!",
      semi: "2. PS 4 Q6 Board Trap: Collinear E-F-A ⇒ EA = 3.4 + 4.1 = 7.5 cm!",
      en: "2. PS 4 Q6 Key Rule: E–F–A Collinear Distance EA = r + FA",
    },
    body: {
      mr: "त्रिज्या EF = 3.4 सेमी आणि वर्तुळावरील बिंदू F पासून पुढे FA = 4.1 सेमी (E-F-A) आहे! त्यामुळे केंद्र E पासून बाह्यबिंदू A चे अंतर EA = 3.4 + 4.1 = 7.5 सेमी घेऊन रेख EA चा लंबदुभाजक काढावा लागतो (मध्यबिंदू M = 3.75 सेमी).",
      semi: "Don't place A at 4.1 cm from E! E-F-A is collinear (F on circle, EF = 3.4, FA = 4.1) ⇒ total EA = 3.4 + 4.1 = 7.5 cm! Bisect seg EA (M at 3.75 cm).",
      en: "Since E–F–A are collinear with F on the circle (EF = r = 3.4 cm) and FA = 4.1 cm, the external point distance from centre is EA = 3.4 + 4.1 = 7.5 cm.",
    },
    formulas: [
      {
        latex: "E\\text{-}F\\text{-}A \\implies EA = EF + FA = 3.4 + 4.1 = 7.5\\text{ cm}",
      },
    ],
  },
  {
    id: "ps4-q5-arc",
    linkedMode: "ps4-q5-arc100",
    title: {
      mr: "३. संकीर्ण ४ (Q5): लघुकंस AB = 100° ⇒ केंद्रीय कोन ∠APB = 100°!",
      semi: "3. PS 4 Q5: Minor Arc AB = 100° ⇒ Central ∠APB = 100° & Tangent ∠ = 80°",
      en: "3. PS 4 Q5: Constructing Tangents at Ends of a 100° Minor Arc",
    },
    body: {
      mr: "लघुकंस AB चे माप 100° म्हणजेच केंद्रीय कोन ∠APB = 100°! कोणमापकाने केंद्र P पाशी ∠APB = 100° काढा व किरण PA, PB पुढे वाढवून बिंदू A व B मध्ये लंब स्पर्शिका काढा. दोन्ही स्पर्शिका बाहेर 80° कोनात छेदतात.",
      semi: "Measure of minor arc AB equals central angle ∠APB = 100°! Draw circle (P), draw radii PA & PB at 100°, then draw lines ⊥ PA at A and ⊥ PB at B.",
      en: "A minor arc AB of 100° corresponds to central angle ∠APB = 100°. Draw radii PA and PB separated by 100°, then construct perpendicular tangents at A and B.",
    },
    formulas: [
      {
        latex: "m(\\text{arc } AB) = \\angle APB = 100^\\circ \\implies \\text{external angle} = 80^\\circ",
      },
    ],
  },
  {
    id: "ps4-q7-q8-checklist",
    linkedMode: "ps4-q7-q8-similar",
    title: {
      mr: "४. संकीर्ण ४ (Q7–Q8): सामाईक शिरोबिंदू क्रम तपासा!",
      semi: "4. PS 4 Q7 & Q8: Vertex Alignment Check (B in Q7, Y in Q8)",
      en: "4. PS 4 Q7 & Q8: Common-Vertex Scale Constructions Checklist",
    },
    body: {
      mr: "Q7 मध्ये △ABC ~ △LBN (सामाईक B, AC/LN = 4/7) म्हणजे △LBN मोठा (4 भाग BC चे, N सातव्या भागावर). Q8 मध्ये △XYZ ~ △PYQ (सामाईक Y, YZ/YQ = 6/5) म्हणजे △XYZ मोठा (5 भाग YQ चे, Z सहाव्या भागावर)!",
      semi: "Always check which vertex matches! Q7: △ABC ~ △LBN shares B (divide BC in 4, mark N at 7). Q8: △XYZ ~ △PYQ shares Y (divide YQ in 5, mark Z at 6)!",
      en: "Q7: △ABC ~ △LBN shares B with scale 4:7 (divide BC into 4 parts, N at 7th). Q8: △XYZ ~ △PYQ shares Y with scale 5:6 (divide YQ into 5 parts, Z at 6th).",
    },
    formulas: [
      {
        latex: "\\text{Q7: } \\frac{BC}{BN} = \\frac{4}{7},\\qquad \\text{Q8: } \\frac{YQ}{YZ} = \\frac{5}{6}",
      },
    ],
  },
];

export const CONST_M4_PROBLEMS: ConstM4Problem[] = [
  // ================= CIRCLES & TANGENTS (PS 4 Q2–Q6) =================
  {
    id: "ps4-q2",
    code: "PS4 • Q2",
    category: "circles",
    marks: 3,
    presetMode: "ps4-q2-inside",
    prompt: {
      mr: "संकीर्ण ४ (Q2): केंद्र O असलेले 3.5 सेमी त्रिज्येचे वर्तुळ काढा. वर्तुळ केंद्रापासून 5.7 सेमी अंतरावर बिंदू P घ्या. P बिंदूमधून वर्तुळाची स्पर्शिका काढा.",
      semi: "PS 4 Q2: Circle (centre O, radius 3.5 cm), point P at 5.7 cm from O → Draw tangents from P.",
      en: "Problem Set 4 Q2: Draw circle (centre O, r = 3.5 cm). Take P at 5.7 cm from centre. Draw tangents from P.",
    },
    statementLatex: "\\odot(O,\\; r = 3.5\\text{ cm}),\\qquad OP = 5.7\\text{ cm}\\;\\;(OM = 2.85 < 3.5)",
    steps: [
      {
        hint: {
          mr: "पायरी १: O केंद्र व 3.5 सेमी त्रिज्येचे वर्तुळ काढा; O पासून 5.7 सेमी अंतरावर P घेऊन रेख OP जोडा आणि त्याचा लंबदुभाजक काढून मध्यबिंदू M (2.85 सेमी) मिळवा.",
          semi: "Step 1: Draw circle (O, 3.5 cm), mark P at OP = 5.7 cm, and construct perpendicular bisector of OP to find midpoint M (2.85 cm).",
          en: "Construct circle (O, 3.5 cm), take P at 5.7 cm, and draw perpendicular bisector of seg OP to locate midpoint M (2.85 cm).",
        },
        latex: "\\perp\\text{ bisector of } OP \\implies M\\;(OM = 2.85\\text{ cm inside } \\odot)",
      },
      {
        hint: {
          mr: "पायरी २: केंद्र M व त्रिज्या OM घेऊन वर्तुळ कंस मूळ वर्तुळास A व B मध्ये छेदणारे काढा; रेषा PA व PB या अपेक्षित स्पर्शिका काढा! (PA = PB ≈ 4.5 सेमी)",
          semi: "Step 2: Draw arcs with centre M & radius OM cutting circle at A and B; draw tangent lines PA & PB (PA = PB ≈ 4.5 cm)!",
          en: "Draw arcs (centre M, radius OM) intersecting circle at A & B; join tangent lines PA and PB (length ≈ 4.5 cm).",
        },
        latex: "\\odot(M, OM) \\cap \\odot(O, 3.5) = \\{A, B\\},\\quad \\text{join } PA \\& PB",
      },
    ],
    answerLatex: "\\text{Tangents } PA \\& PB\\; (PA = PB = \\sqrt{5.7^2 - 3.5^2} \\approx 4.50\\text{ cm})",
  },
  {
    id: "ps4-q3",
    code: "PS4 • Q3",
    category: "circles",
    marks: 3,
    presetMode: "ps4-q3-nocenter",
    prompt: {
      mr: "संकीर्ण ४ (Q3): कोणतेही एक वर्तुळ काढा. त्यावर A हा बिंदू घेऊन त्यामधून वर्तुळाची स्पर्शिका वर्तुळकेंद्राचा उपयोग न करता काढा.",
      semi: "PS 4 Q3: Draw any circle, take point A on it, and construct tangent at A WITHOUT using the centre.",
      en: "Problem Set 4 Q3: Draw any circle. Take point A on it and construct tangent at A without using centre.",
    },
    statementLatex: "\\text{Point } A\\text{ on } \\odot,\\;\\; \\text{chord } AB,\\;\\; \\text{copy inscribed } \\angle ACB \\cong \\angle BAD",
    steps: [
      {
        hint: {
          mr: "पायरी १: कोणतेही वर्तुळ काढा व त्यावर A हा बिंदू घ्या. वर्तुळावर B व C बिंदू घेऊन जीवा AB व अंतर्लिखित ∠ACB काढा.",
          semi: "Step 1: Draw circle, pick A on it, take chords AB & AC forming inscribed angle ∠ACB.",
          en: "Draw any circle with point A on it; pick B & C on the circle to form chord AB and inscribed ∠ACB.",
        },
        latex: "\\text{Chord } AB,\\;\\; \\text{inscribed } \\angle ACB\\;(\\text{on opposite arc})",
      },
      {
        hint: {
          mr: "पायरी २: बिंदू C पाशी सोयीस्कर त्रिज्येचा कंस मारून तोच कंस A मधून जीवा AB वर छेदा; नंतर अंतर कॉपी करून ∠BAD ≅ ∠ACB (SSS ने) तयार करा ⇒ रेषा AD ही स्पर्शिका!",
          semi: "Step 2: Copy ∠ACB onto chord AB at vertex A using equal compass arcs (Converse of Tangent-Secant Theorem) ⇒ tangent AD!",
          en: "Copy ∠ACB at A onto chord AB via SSS compass arcs to get ∠BAD ≅ ∠ACB ⇒ line AD is the required tangent.",
        },
        latex: "\\angle BAD \\cong \\angle ACB \\implies \\text{line } AD\\text{ is tangent at } A",
      },
    ],
    answerLatex: "\\text{Tangent at } A \\text{ drawn without centre}",
  },
  {
    id: "ps4-q4",
    code: "PS4 • Q4",
    category: "circles",
    marks: 3,
    presetMode: "ps4-q2-inside",
    prompt: {
      mr: "संकीर्ण ४ (Q4): 6.4 सेमी व्यासाचे वर्तुळ काढा. वर्तुळकेंद्रापासून व्यासाएवढ्या अंतरावर बिंदू R घ्या. या बिंदूतून वर्तुळाच्या स्पर्शिका काढा.",
      semi: "PS 4 Q4: Draw circle of diameter 6.4 cm. Take R at distance = diameter from centre. Draw tangents from R.",
      en: "Problem Set 4 Q4: Draw circle (diameter = 6.4 cm). Take R at distance equal to diameter from centre & draw tangents.",
    },
    statementLatex: "\\text{Diameter} = 6.4\\text{ cm} \\implies r = 3.2\\text{ cm},\\qquad OR = 6.4\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (त्रिज्या गणना): व्यास = 6.4 सेमी ⇒ त्रिज्या r = 6.4 / 2 = 3.2 सेमी! केंद्र O घेऊन 3.2 सेमी त्रिज्येचे वर्तुळ काढा व OR = 6.4 सेमी अंतरावर R घ्या.",
          semi: "Step 1: Compute radius r = 6.4 / 2 = 3.2 cm! Draw circle (O, 3.2 cm), mark R at OR = 6.4 cm, and join seg OR.",
          en: "Calculate r = 6.4 / 2 = 3.2 cm; draw circle (O, r = 3.2 cm) and place exterior point R at distance OR = 6.4 cm.",
        },
        latex: "r = 3.2\\text{ cm},\\qquad OR = 6.4\\text{ cm} = 2r",
      },
      {
        hint: {
          mr: "पायरी २: रेख OR चा लंबदुभाजक काढा — मध्यबिंदू M हा केंद्रापासून 3.2 सेमी अंतरावर म्हणजे बरोबर वर्तुळावरच येईल! केंद्र M व त्रिज्या OM (= 3.2) चे कंस A व B मध्ये छेदवा.",
          semi: "Step 2: Perpendicular bisector of OR locates midpoint M right ON the circle (OM = 3.2 cm); arcs (M, OM) cut circle at A & B.",
          en: "Construct perpendicular bisector of OR (midpoint M lies on the circle at 3.2 cm); draw arcs (M, OM) cutting at A & B.",
        },
        latex: "OM = r = 3.2\\text{ cm}\\;(M\\text{ ON circle}),\\quad \\odot(M, 3.2) \\to \\{A, B\\}",
      },
      {
        hint: {
          mr: "पायरी ३: रेषा RA व रेषा RB काढा ⇒ या R बिंदूतून वर्तुळाला काढलेल्या दोन स्पर्शिका आहेत!",
          semi: "Step 3: Draw tangent lines RA and RB ⇒ required tangents from R (length 3.2√3 ≈ 5.54 cm)!",
          en: "Join lines RA and RB to obtain both tangents from R (tangent length ≈ 5.54 cm).",
        },
        latex: "\\text{Tangents } RA \\& RB,\\qquad RA = RB = 3.2\\sqrt{3} \\approx 5.54\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Tangents } RA \\& RB\\text{ from } R\\;(r=3.2,\\; OR=6.4,\\; M\\text{ on rim})",
  },
  {
    id: "ps4-q5",
    code: "PS4 • Q5",
    category: "circles",
    marks: 3,
    presetMode: "ps4-q3-nocenter",
    prompt: {
      mr: "संकीर्ण ४ (Q5): केंद्र P असलेले वर्तुळ काढा. 100° मापाचा एक लघुकंस AB काढा. बिंदू A व बिंदू B मधून वर्तुळाला स्पर्शिका काढा.",
      semi: "PS 4 Q5: Draw circle (centre P) & minor arc AB of 100°. Construct tangents at A and B.",
      en: "Problem Set 4 Q5: Draw circle with centre P. Draw minor arc AB of 100° measure. Draw tangents at A and B.",
    },
    statementLatex: "m(\\text{arc } AB) = 100^\\circ \\implies \\angle APB = 100^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: केंद्र P घेऊन सोयीस्कर त्रिज्येचे (उदा. 3 सेमी) वर्तुळ काढा. त्रिज्या PA काढून कोणमापकाने केंद्र P जवळ ∠APB = 100° असा B बिंदू वर्तुळावर घ्या.",
          semi: "Step 1: Draw circle (centre P, convenient radius), draw radius PA, and use protractor for ∠APB = 100° ⇒ m(arc AB) = 100°!",
          en: "Draw circle (P), draw radius PA, then measure ∠APB = 100° with protractor to fix B so m(arc AB) = 100°.",
        },
        latex: "\\angle APB = 100^\\circ \\implies m(\\text{arc } AB) = 100^\\circ",
      },
      {
        hint: {
          mr: "पायरी २: किरण PA व किरण PB वर्तुळाबाहेरपर्यंत वाढवा आणि बिंदू A व B मधून अनुक्रमे किरण PA व PB ला लंब रेषा काढा ⇒ या अपेक्षित स्पर्शिका आहेत!",
          semi: "Step 2: Extend rays PA & PB outward and construct perpendiculars at A and B ⇒ both tangents intersect outside at 80°!",
          en: "Extend rays PA & PB and construct perpendicular tangents at A and B (they meet at 180° − 100° = 80°).",
        },
        latex: "l_A \\perp PA,\\quad l_B \\perp PB\\quad (\\text{meet at } 80^\\circ)",
      },
    ],
    answerLatex: "\\text{Tangents at } A \\& B \\text{ via central } \\angle APB = 100^\\circ",
  },
  {
    id: "ps4-q6",
    code: "PS4 • Q6",
    category: "circles",
    marks: 3,
    presetMode: "ps4-q6-collinear",
    prompt: {
      mr: "संकीर्ण ४ (Q6): केंद्र E असलेले 3.4 सेमी त्रिज्येचे वर्तुळ काढा. वर्तुळावर F बिंदू घ्या. बिंदू A असा घ्या, की E-F-A आणि FA = 4.1 सेमी. बिंदू A मधून वर्तुळाला स्पर्शिका काढा.",
      semi: "PS 4 Q6: Circle (centre E, r = 3.4 cm), F on circle, E-F-A with FA = 4.1 cm → Tangents from A.",
      en: "Problem Set 4 Q6: Draw circle (E, r = 3.4 cm), F on circle, A such that E–F–A & FA = 4.1 cm. Draw tangents from A.",
    },
    statementLatex: "E\\text{-}F\\text{-}A \\implies EA = EF + FA = 3.4 + 4.1 = 7.5\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (अंतर गणना): E केंद्र व 3.4 सेमी त्रिज्येचे वर्तुळ काढा; त्यावर F घेऊन किरण EF पुढे वाढवा व F पासून 4.1 सेमी अंतरावर A घ्या ⇒ EA = 3.4 + 4.1 = 7.5 सेमी!",
          semi: "Step 1: Draw circle (E, 3.4 cm), mark F on circle, extend ray EF past F by 4.1 cm to place A (total EA = 7.5 cm!).",
          en: "Draw circle (E, 3.4 cm), take F on circle, extend ray EF by FA = 4.1 cm to A ⇒ total EA = 7.5 cm.",
        },
        latex: "\\odot(E, 3.4),\\quad F\\text{ on } \\odot,\\quad EA = 7.5\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: रेख EA चा लंबदुभाजक काढून मध्यबिंदू M मिळवा (EM = 7.5 / 2 = 3.75 सेमी वर्तुळाबाहेर!). केंद्र M व त्रिज्या EM ने मूळ वर्तुळाला B व C मध्ये छेदवा.",
          semi: "Step 2: Bisect seg EA to get midpoint M (EM = 3.75 cm, slightly outside!); arcs (centre M, radius EM) cut circle at B & C.",
          en: "Bisect seg EA to locate midpoint M (3.75 cm from E); draw arcs (M, EM) intersecting circle at B and C.",
        },
        latex: "EM = MA = 3.75\\text{ cm},\\qquad \\odot(M, EM) \\cap \\odot(E, 3.4) = \\{B, C\\}",
      },
      {
        hint: {
          mr: "पायरी ३: रेषा AB आणि रेषा AC काढा ⇒ या A बिंदूतून वर्तुळाच्या इष्ट स्पर्शिका आहेत!",
          semi: "Step 3: Join lines AB and AC ⇒ required tangents from A (length √(7.5² − 3.4²) ≈ 6.69 cm)!",
          en: "Draw lines AB and AC ⇒ required tangents from exterior point A (length ≈ 6.69 cm).",
        },
        latex: "\\text{Tangents } AB \\& AC\\quad (AB = AC \\approx 6.69\\text{ cm})",
      },
    ],
    answerLatex: "EA = 7.5\\text{ cm},\\;\\text{tangents } AB \\& AC\\text{ constructed}",
  },

  // ================= SIMILAR TRIANGLES (PS 4 Q7–Q8) =================
  {
    id: "ps4-q7",
    code: "PS4 • Q7",
    category: "triangles",
    marks: 4,
    presetMode: "ps4-q7-q8-similar",
    prompt: {
      mr: "संकीर्ण ४ (Q7): जर △ABC ~ △LBN, △ABC मध्ये AB = 5.1 सेमी, ∠B = 40°, BC = 4.8 सेमी, AC/LN = 4/7 तर △ABC व △LBN काढा.",
      semi: "PS 4 Q7: △ABC ~ △LBN; AB = 5.1 cm, ∠B = 40°, BC = 4.8 cm, AC/LN = 4/7 → Construct both.",
      en: "Problem Set 4 Q7: △ABC ~ △LBN; AB = 5.1 cm, ∠B = 40°, BC = 4.8 cm, AC/LN = 4/7. Construct both triangles.",
    },
    statementLatex: "\\text{Common vertex } B,\\qquad \\frac{BC}{BN} = \\frac{BA}{BL} = \\frac{AC}{LN} = \\frac{4}{7}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (रचना △ABC): प्रथम BC = 4.8 सेमी, ∠B = 40°, AB = 5.1 सेमी घेऊन SAS पद्धतीने △ABC काढा. येथे सामाईक शिरोबिंदू B आहे आणि △LBN मोठा (7 भाग > 4 भाग) आहे!",
          semi: "Step 1: Construct △ABC (BC = 4.8 cm, ∠B = 40°, AB = 5.1 cm). Common vertex B; △LBN is larger (7 parts vs 4)!",
          en: "Draw △ABC via SAS (4.8 cm, 40°, 5.1 cm). Since AC/LN = 4/7, △LBN shares vertex B and is larger.",
        },
        latex: "\\triangle ABC\\;(5.1, 40^\\circ, 4.8)\\text{ has }4\\text{ parts},\\; \\triangle LBN\\text{ has }7\\text{ parts}",
      },
      {
        hint: {
          mr: "पायरी २ (7 भाग व समांतर): B मधून खाली किरण काढून 7 समान भाग B₁..B₇ करा. B₄C जोडा व B₇ मधून B₄C ला समांतर रेषा वाढवलेल्या किरण BC वर बिंदू N मध्ये छेदवा.",
          semi: "Step 2: Draw lower ray from B with 7 equal arcs B₁..B₇; join B₄C; draw B₇N ∥ B₄C meeting extended ray BC at N.",
          en: "Mark 7 equal arcs B₁..B₇ on ray below BC; join B₄C; draw B₇N ∥ B₄C to intersect extended ray BC at N.",
        },
        latex: "B_4C \\parallel B_7N \\implies BN = \\frac{7}{4} BC\\;(8.4\\text{ cm})",
      },
      {
        hint: {
          mr: "पायरी ३: बिंदू N मधून बाजू CA ला समांतर रेषा काढा; ती वाढवलेल्या किरण BA ला L मध्ये छेदेल ⇒ मोठा △LBN तयार!",
          semi: "Step 3: Draw line through N ∥ CA meeting extended ray BA at L ⇒ required △LBN!",
          en: "Draw NL ∥ CA to intersect extended ray BA at L ⇒ △LBN ~ △ABC completed.",
        },
        latex: "NL \\parallel CA \\implies \\triangle LBN \\sim \\triangle ABC",
      },
    ],
    answerLatex: "\\text{Larger } \\triangle LBN\\text{ (}BN=8.4,\\; BL=8.925\\text{) encloses } \\triangle ABC",
  },
  {
    id: "ps4-q8",
    code: "PS4 • Q8",
    category: "triangles",
    marks: 4,
    presetMode: "ps4-q7-q8-similar",
    prompt: {
      mr: "संकीर्ण ४ (Q8): △PYQ असा काढा की PY = 6.3 सेमी, YQ = 7.2 सेमी, PQ = 5.8 सेमी. △XYZ हा △PYQ शी समरूप त्रिकोण असा काढा की YZ/YQ = 6/5.",
      semi: "PS 4 Q8: Draw △PYQ (PY=6.3, YQ=7.2, PQ=5.8 cm); construct △XYZ ~ △PYQ with YZ/YQ = 6/5.",
      en: "Problem Set 4 Q8: Construct △PYQ (PY=6.3, YQ=7.2, PQ=5.8 cm) and similar △XYZ such that YZ/YQ = 6/5.",
    },
    statementLatex: "\\triangle XYZ \\sim \\triangle PYQ,\\qquad \\frac{YZ}{YQ} = \\frac{XY}{PY} = \\frac{XZ}{PQ} = \\frac{6}{5}",
    steps: [
      {
        hint: {
          mr: "पायरी १ (सामाईक Y ओळखा!): अक्षरक्रमानुसार Y हा मधला बिंदू सामाईक आहे (Y-Q-Z आणि Y-P-X). प्रथम SSS ने पाया YQ = 7.2, PY = 6.3, PQ = 5.8 घेऊन △PYQ काढा.",
          semi: "Step 1: Notice common vertex is MIDDLE letter Y! Construct △PYQ by SSS (base YQ = 7.2, PY = 6.3, PQ = 5.8 cm).",
          en: "Middle letter Y is common (△XYZ ~ △PYQ)! Construct △PYQ via SSS (7.2, 6.3, 5.8 cm).",
        },
        latex: "\\text{Common vertex } Y\\;(\\text{middle letter}):\\; YQ\\text{ in 5 parts},\\; YZ\\text{ at 6}",
      },
      {
        hint: {
          mr: "पायरी २ (6 समान भाग रीत): Y मधून खाली किरण काढून 6 समान भाग Y₁..Y₆ करा. Y₅Q जोडा व Y₆ मधून Y₅Q ला समांतर रेषा वाढवलेल्या किरण YQ वर Z बिंदूत छेदवा.",
          semi: "Step 2: Mark 6 equal arcs Y₁..Y₆ on ray below YQ; join Y₅Q; draw Y₆Z ∥ Y₅Q to cut extended ray YQ at Z.",
          en: "Divide lower ray from Y into 6 equal arcs Y₁..Y₆; join Y₅Q and draw Y₆Z ∥ Y₅Q meeting extended ray YQ at Z.",
        },
        latex: "Y_5Q \\parallel Y_6Z \\implies YZ = \\frac{6}{5} YQ",
      },
      {
        hint: {
          mr: "पायरी ३: बिंदू Z मधून बाजू QP ला समांतर रेषा काढा; ती वाढवलेल्या किरण YP ला X मध्ये छेदेल ⇒ △XYZ हा इष्ट समरूप त्रिकोण!",
          semi: "Step 3: Draw ZX ∥ QP meeting extended ray YP at X ⇒ required △XYZ ~ △PYQ!",
          en: "Draw line through Z ∥ QP cutting extended ray YP at X ⇒ △XYZ ~ △PYQ.",
        },
        latex: "ZX \\parallel QP \\implies \\triangle XYZ \\sim \\triangle PYQ",
      },
    ],
    answerLatex: "\\text{Larger } \\triangle XYZ \\sim \\triangle PYQ\\text{ constructed at common vertex } Y",
  },
];

export const CONST_M4_QUIZ: TrigQuizQuestion[] = [
  // All 3 Official Board MCQs verbatim from Problem Set 4 Q1 (p. 99) + 3 PS 4 concept checks!
  {
    id: "con4-q1",
    question: {
      mr: "[बोर्ड संकीर्ण 4 Q1(1)] वर्तुळावरील दिलेल्या बिंदूतून वर्तुळाला काढता येणाऱ्या स्पर्शिकांची संख्या ............... असते.",
      semi: "[Official PS 4 Q1(1)] The number of tangents that can be drawn to a circle at a point on the circle is ...............",
      en: "[Official PS 4 Q1(1)] The number of tangents that can be drawn to a circle at a point on the circle is:",
    },
    options: [
      { label: "3", correct: false },
      { label: "2", correct: false },
      { label: "1", correct: true },
      { label: "0", correct: false },
    ],
    explanation: {
      mr: "त्रिज्येच्या बाह्यटोकाशी फक्त १ च लंब स्पर्शिका काढता येते!",
      semi: "Only 1 tangent passes through a given point ON the circle!",
      en: "Exactly 1 tangent can be drawn at any point on a circle.",
    },
    explanationLatex: "\\text{Point ON circle} \\implies 1\\text{ tangent}",
  },
  {
    id: "con4-q2",
    question: {
      mr: "[बोर्ड संकीर्ण 4 Q1(2)] वर्तुळाबाहेरील बिंदूतून वर्तुळाला जास्तीत जास्त ............... स्पर्शिका काढता येतात.",
      semi: "[Official PS 4 Q1(2)] The maximum number of tangents that can be drawn to a circle from a point outside it is ...............",
      en: "[Official PS 4 Q1(2)] The maximum number of tangents drawable to a circle from a point outside it is:",
    },
    options: [
      { label: "2", correct: true },
      { label: "1", correct: false },
      { label: "एक आणि एकच (one and only one)", correct: false },
      { label: "0", correct: false },
    ],
    explanation: {
      mr: "वर्तुळाबाहेरील कोणत्याही बिंदूतून वर्तुळाला जास्तीत जास्त २ (समान लांबीच्या) स्पर्शिका काढता येतात!",
      semi: "From an outside point, maximum 2 tangents can be drawn!",
      en: "At most 2 tangents can be drawn from a point exterior to the circle.",
    },
    explanationLatex: "\\text{Point OUTSIDE circle} \\implies \\text{max } 2\\text{ tangents}",
  },
  {
    id: "con4-q3",
    question: {
      mr: "[बोर्ड संकीर्ण 4 Q1(3)] जर △ABC ~ △PQR आणि AB / PQ = 7 / 5 तर ...............",
      semi: "[Official PS 4 Q1(3)] If △ABC ~ △PQR and AB / PQ = 7 / 5, then ...............",
      en: "[Official PS 4 Q1(3)] If △ABC ~ △PQR and AB / PQ = 7 / 5, then:",
    },
    options: [
      { label: "△ABC मोठा असेल (△ABC is bigger.)", correct: true },
      { label: "△PQR मोठा असेल (△PQR is bigger.)", correct: false },
      { label: "दोन्ही त्रिकोण समान असतील (Both triangles equal.)", correct: false },
      { label: "निश्चित सांगता येणार नाही (Can not be decided.)", correct: false },
    ],
    explanation: {
      mr: "AB / PQ = 7 / 5 > 1 ⇒ AB > PQ असल्याने △ABC मोठा असेल!",
      semi: "Since 7 / 5 > 1, AB > PQ ⇒ △ABC is bigger!",
      en: "Because 7/5 > 1, every side of △ABC exceeds △PQR ⇒ △ABC is bigger.",
    },
    explanationLatex: "\\frac{AB}{PQ} = \\frac{7}{5} > 1 \\implies \\triangle ABC\\text{ is bigger}",
  },
  {
    id: "con4-q4",
    question: {
      mr: "[संकीर्ण 4 Q4 आधारित] 6.4 सेमी व्यासाचे वर्तुळ व केंद्रापासून व्यासाएवढ्या अंतरावरील बिंदू R घेतल्यास मध्यबिंदू M कोठे येईल?",
      semi: "[PS 4 Q4 Check] For diameter = 6.4 cm and OR = diameter, where does midpoint M of seg OR lie?",
      en: "[PS 4 Q4 Check] In PS 4 Q4 (diameter 6.4 cm, OR = 6.4 cm), midpoint M of OR lies:",
    },
    options: [
      { label: "वर्तुळाच्या आत (Inside circle)", correct: false },
      { label: "बरोबर वर्तुळावर — कारण OM = r = 3.2 सेमी (On the circle)", correct: true },
      { label: "वर्तुळाच्या बाहेर (Outside circle)", correct: false },
      { label: "केंद्रावर (At centre O)", correct: false },
    ],
    explanation: {
      mr: "व्यास = 6.4 ⇒ r = 3.2 सेमी; आणि OR = 6.4 ⇒ मध्यबिंदू OM = 3.2 = त्रिज्या! त्यामुळे M बरोबर वर्तुळावर येतो.",
      semi: "r = 3.2 cm & OR = 6.4 cm ⇒ OM = 3.2 cm = r ⇒ M is right ON the circle!",
      en: "Radius r = 3.2 cm and OR = 6.4 cm gives OM = 3.2 cm = r, placing M right on the circle.",
    },
    explanationLatex: "r = 3.2,\\; OR = 6.4 \\implies OM = 3.2 = r\\;(M\\text{ ON circle})",
  },
  {
    id: "con4-q5",
    question: {
      mr: "[संकीर्ण 4 Q6 आधारित] त्रिज्या 3.4 सेमी, बिंदू F वर्तुळावर व E-F-A आणि FA = 4.1 सेमी असल्यास केंद्र E पासून A चे अंतर EA किती?",
      semi: "[PS 4 Q6 Check] Circle (E, r = 3.4 cm), F on circle, E-F-A & FA = 4.1 cm → Distance EA = ?",
      en: "[PS 4 Q6 Check] With E–F–A, EF = 3.4 cm, and FA = 4.1 cm, distance EA from centre is:",
    },
    options: [
      { label: "4.1 सेमी", correct: false },
      { label: "0.7 सेमी", correct: false },
      { label: "7.5 सेमी (3.4 + 4.1)", correct: true },
      { label: "6.8 सेमी", correct: false },
    ],
    explanation: {
      mr: "E-F-A एकरेषीय असल्याने EA = EF + FA = 3.4 + 4.1 = 7.5 सेमी!",
      semi: "Collinear E-F-A means EA = EF + FA = 3.4 + 4.1 = 7.5 cm!",
      en: "Because E–F–A are collinear with F between E and A, EA = 3.4 + 4.1 = 7.5 cm.",
    },
    explanationLatex: "EA = EF + FA = 3.4 + 4.1 = 7.5\\text{ cm}",
  },
  {
    id: "con4-q6",
    question: {
      mr: "[संकीर्ण 4 Q5 आधारित] 100° मापाच्या लघुकंस AB च्या अंत्यबिंदूंपाशी काढलेल्या स्पर्शिका परस्परांना किती अंशाच्या कोनात छेदतात?",
      semi: "[PS 4 Q5 Check] Tangents drawn at endpoints of a 100° minor arc intersect at what angle?",
      en: "[PS 4 Q5 Check] Two tangents at the endpoints of a 100° arc meet outside at angle:",
    },
    options: [
      { label: "100°", correct: false },
      { label: "90°", correct: false },
      { label: "80° (180° − 100°)", correct: true },
      { label: "50°", correct: false },
    ],
    explanation: {
      mr: "चतुर्भुज PAQB मध्ये ∠A = ∠B = 90° व ∠P = 100° असल्याने ∠Q = 180° − 100° = 80°!",
      semi: "In cyclic tangent quad PAQB, ∠P + ∠Q = 180° ⇒ ∠Q = 180° − 100° = 80°!",
      en: "Opposite angles of quad PAQB are supplementary (90° + 90° = 180°), so ∠AQB = 180° − 100° = 80°.",
    },
    explanationLatex: "\\angle AQB = 180^\\circ - 100^\\circ = 80^\\circ",
  },
];
