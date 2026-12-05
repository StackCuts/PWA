import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type CircleM3Mode =
  | "tangent-secant-angle"
  | "internal-chords"
  | "external-chords"
  | "tangent-secant-segment";

export interface CircleM3Problem {
  id: string;
  code: string;
  category: "ps35" | "examples";
  marks: 2 | 3 | 4;
  presetMode: CircleM3Mode;
  presetParam: number;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const CIRCLE_M3_CONCEPTS: (ConceptStep & {
  linkedMode?: CircleM3Mode;
})[] = [
  {
    id: "tangent-secant-angle-theorem",
    linkedMode: "tangent-secant-angle",
    title: {
      mr: "१. स्पर्शिका-छेदिका कोनाचे प्रमेय व पर्यायी विधान (पान ७५–७७)",
      semi: "1. Angle Between Tangent & Secant + Converse (pp. 75–77)",
      en: "1. Theorem of Angle Between Tangent & Secant (pp. 75–77)",
    },
    body: {
      mr: "शिरोबिंदू वर्तुळावर असलेल्या कोनाची एक भुजा स्पर्शिका व दुसरी भुजा वृत्तछेदिका असेल, तर त्या कोनाचे माप अंतर्खंडित केलेल्या कंसाच्या निम्मे असते: ∠ABC = ½ m(कंस ADB). पर्यायी विधान: हा कोन विरुद्ध कंसातील अंतर्लिखित कोनाएवढा (∠ATB) असतो. व्यत्यासाने रेषा स्पर्शिका सिद्ध होते.",
      semi: "Tangent-Secant Angle = ½ intercepted arc = ∠ATB (inscribed in alternate arc)! Converse: if angle between chord & line equals ½ intercepted arc, the line IS a tangent!",
      en: "If vertex B lies on the circle with tangent BC and secant BA, then ∠ABC = ½ m(arc ADB) = ∠ATB (angle in opposite arc). Converse proves a line is tangent to the circle.",
    },
    formulas: [
      {
        latex: "\\angle ABC = \\frac{1}{2}\\,m(\\text{arc } ADB) = \\angle ATB \\quad(\\text{Alternate Segment})",
      },
      {
        latex: "\\text{Converse: } \\angle PQR = \\frac{1}{2}\\,m(\\text{arc } PSQ) \\implies \\text{line } TR\\text{ is tangent}",
      },
    ],
    note: {
      mr: "पान ७६ रिकाम्या जागा (Case iii): किरण BE हा BC चा विरुद्ध किरण; ∠ABE = ½ m(कंस AFB) ⇒ 180° − ∠ABC = ½[360° − m(कंस ADB)] ⇒ ∠ABC = ½ m(कंस ADB)!",
      semi: "p. 76 Proof blanks: opposite ray BE, m(arc AFB), 180° − ∠ABC, 360° − m(arc ADB), −½ m(arc ADB)!",
      en: "p. 76 (Case iii blanks): ray BE opposite BC; ∠ABE = ½ m(arc AFB); 180° − ∠ABC = ½[360° − m(arc ADB)] ⇒ ∠ABC = ½ m(arc ADB).",
    },
  },
  {
    id: "internal-division-chords",
    linkedMode: "internal-chords",
    title: {
      mr: "२. जीवांच्या अंतर्छेदनाचे प्रमेय (पान ७७–७८)",
      semi: "2. Theorem of Internal Division of Chords (pp. 77–78)",
      en: "2. Theorem of Internal Division of Chords (pp. 77–78)",
    },
    body: {
      mr: "एकाच वर्तुळाच्या दोन जीवा AB आणि CD वर्तुळाच्या अंतर्भागात E मध्ये छेदतात, तेव्हा एका जीवेच्या दोन भागांच्या लांबींचा गुणाकार दुसऱ्या जीवेच्या भागांच्या गुणाकाराएवढा असतो: AE × EB = CE × ED. (अधिक माहिती: या भागांनी होणाऱ्या दोन्ही आयतांची क्षेत्रफळे समान असतात!)",
      semi: "Chords AB & CD intersect INSIDE at E ⇒ AE × EB = CE × ED! Proved by △CAE ~ △BDE (AA test). Fun fact: rectangles AE×EB and CE×ED have equal area!",
      en: "When two chords AB and CD intersect inside the circle at E, AE × EB = CE × ED (proved via AA similarity △CAE ~ △BDE; opposite angles + same-arc inscribed angles).",
    },
    formulas: [
      {
        latex: "AE \\times EB = CE \\times ED \\qquad(\\triangle CAE \\sim \\triangle BDE,\\;\\text{AA test})",
      },
    ],
  },
  {
    id: "external-division-chords",
    linkedMode: "external-chords",
    title: {
      mr: "३. जीवांच्या बाह्यछेदनाचे प्रमेय (पान ७८)",
      semi: "3. Theorem of External Division of Chords (p. 78)",
      en: "3. Theorem of External Division of Chords (p. 78)",
    },
    body: {
      mr: "जीवा AB आणि CD यांना सामावणाऱ्या वृत्तछेदिका वर्तुळाच्या बाहेर बिंदू E मध्ये छेदत असतील तर पूर्ण लांबी × बाहेरील भाग समान असतो: AE × EB = CE × ED! (सावधान: AE म्हणजे पूर्ण छेदिका = AB + BE; फक्त AB × BE करू नका!)",
      semi: "Secants containing AB & CD intersect OUTSIDE at E ⇒ AE × EB = CE × ED! Careful: always measure BOTH segments from exterior point E (Full secant EA × outer EB)!",
      en: "If secants containing chords AB and CD intersect outside at E, then AE × EB = CE × ED (always measure both lengths from external point E!).",
    },
    formulas: [
      {
        latex: "AE \\times EB = CE \\times ED \\qquad(\\triangle ADE \\sim \\triangle CBE,\\;\\text{AA test})",
      },
    ],
    note: {
      mr: "पान ७८ रिकाम्या जागा: ∠AED ≅ ∠CEB (सामाईक कोन); ∠DAE ≅ ∠BCE (एकाच कंसात अंतर्लिखित कोन) ⇒ △ADE ~ △CBE (कोको) ⇒ AE/CE = DE/BE ⇒ AE × EB = CE × ED!",
      semi: "p. 78 Blanks: ∠CEB, angles inscribed in same arc, △CBE (AA test), AE/CE = DE/BE ⇒ AE × EB = CE × ED!",
      en: "p. 78 Proof blanks: ∠AED ≅ ∠CEB; ∠DAE ≅ ∠BCE (same arc) ⇒ △ADE ~ △CBE (AA) ⇒ AE/CE = DE/BE ⇒ AE × EB = CE × ED.",
    },
  },
  {
    id: "tangent-secant-segments",
    linkedMode: "tangent-secant-segment",
    title: {
      mr: "४. स्पर्शिका-छेदिका रेषाखंडांचे प्रमेय (पान ७९)",
      semi: "4. Tangent Secant Segments Theorem (EA·EB = ET², p. 79)",
      en: "4. Tangent Secant Segments Theorem (p. 79)",
    },
    body: {
      mr: "बाह्यबिंदू E मधून काढलेली वृत्तछेदिका वर्तुळास A व B मध्ये छेदते आणि स्पर्शिका T मध्ये स्पर्श करते, तर EA × EB = ET²! सिद्धता: △EAT ~ △ETB (सामाईक ∠AET + स्पर्शिका-छेदिका प्रमेयाने ∠ETA ≅ ∠EBT).",
      semi: "Secant E–A–B & tangent ET from external point E ⇒ EA × EB = ET²! Proved by △EAT ~ △ETB (AA test: common ∠E and ∠ETA ≅ ∠EBT).",
      en: "From exterior point E, secant intersects circle at A, B and tangent touches at T ⇒ EA × EB = ET² (AA similarity △EAT ~ △ETB via tangent-secant theorem).",
    },
    formulas: [
      {
        latex: "EA \\times EB = ET^2 \\qquad(\\triangle EAT \\sim \\triangle ETB)",
      },
    ],
  },
];

export const CIRCLE_M3_PROBLEMS: CircleM3Problem[] = [
  // ================= PRACTICE SET 3.5 (p. 82 Q1–Q5 ALL) =================
  {
    id: "ps35-q1",
    code: "3.5 • Q1",
    category: "ps35",
    marks: 2,
    presetMode: "tangent-secant-segment",
    presetParam: 8,
    prompt: {
      mr: "सरावसंच 3.5 (1) (Fig. 3.77): किरण PQ वर्तुळास Q मध्ये स्पर्श करतो. PQ = 12, PR = 8 तर PS आणि RS काढा.",
      semi: "Set 3.5 Q1 (Fig. 3.77): Ray PQ touches at Q. PQ = 12, PR = 8 → Find PS and RS.",
      en: "Set 3.5 Q1 (Fig. 3.77): Ray PQ touches circle at Q. If PQ = 12, PR = 8, find PS and RS.",
    },
    statementLatex: "PQ = 12,\\;\\; PR = 8,\\;\\; P\\text{-}R\\text{-}S",
    steps: [
      {
        hint: {
          mr: "पायरी १: स्पर्शिका-छेदिका रेषाखंडांच्या प्रमेयाने PQ² = PR × PS ⇒ 12² = 8 × PS ⇒ PS = 144 / 8 = 18!",
          semi: "Step 1: Tangent-secant segments theorem: PQ² = PR × PS ⇒ 144 = 8 × PS ⇒ PS = 18!",
          en: "By tangent secant segments theorem: PQ² = PR × PS ⇒ 12² = 8 × PS ⇒ PS = 144 / 8 = 18.",
        },
        latex: "12^2 = 8 \\times PS \\implies PS = \\frac{144}{8} = 18",
      },
      {
        hint: {
          mr: "पायरी २: P-R-S दरम्यानता वापरून RS = PS − PR = 18 − 8 = 10!",
          semi: "Step 2: Since P–R–S, RS = PS − PR = 18 − 8 = 10!",
          en: "Since P–R–S, RS = PS − PR = 18 − 8 = 10.",
        },
        latex: "RS = 18 - 8 = 10",
      },
    ],
    answerLatex: "PS = 18,\\qquad RS = 10",
  },
  {
    id: "ps35-q2",
    code: "3.5 • Q2",
    category: "ps35",
    marks: 3,
    presetMode: "internal-chords",
    presetParam: 8,
    prompt: {
      mr: "सरावसंच 3.5 (2) (Fig. 3.78): जीवा MN व जीवा RS बिंदू D मध्ये छेदतात. (1) RD = 15, DS = 4, MD = 8 तर DN काढा; (2) RS = 18, MD = 9, DN = 8 तर DS काढा.",
      semi: "Set 3.5 Q2 (Fig. 3.78): Chords MN & RS meet at D. (1) RD=15, DS=4, MD=8 → DN; (2) RS=18, MD=9, DN=8 → DS.",
      en: "Set 3.5 Q2 (Fig. 3.78): Chords MN and RS intersect at D. (1) RD=15, DS=4, MD=8, find DN. (2) RS=18, MD=9, DN=8, find DS.",
    },
    statementLatex: "MD \\times DN = RD \\times DS",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1)]: जीवा अंतर्छेदन प्रमेयाने 8 × DN = 15 × 4 = 60 ⇒ DN = 60 / 8 = 7.5!",
          semi: "Step 1 (1): Internal division ⇒ 8 × DN = 15 × 4 = 60 ⇒ DN = 7.5!",
          en: "(1) Internal division of chords: 8 × DN = 15 × 4 ⇒ DN = 60 / 8 = 7.5.",
        },
        latex: "(1)\\; DN = \\frac{15 \\times 4}{8} = 7.5",
      },
      {
        hint: {
          mr: "पायरी २ [(2)]: DS = x मानू ⇒ DR = 18 − x. सूत्र: x(18 − x) = 9 × 8 = 72 ⇒ x² − 18x + 72 = 0 ⇒ (x − 6)(x − 12) = 0 ⇒ DS = 6 किंवा 12!",
          semi: "Step 2 (2): Let DS = x ⇒ DR = 18−x. x(18−x) = 72 ⇒ x² − 18x + 72 = 0 ⇒ DS = 6 or 12!",
          en: "(2) Let DS = x, so DR = 18 − x. Then x(18 − x) = 9 × 8 = 72 ⇒ x² − 18x + 72 = 0 ⇒ DS = 6 or 12.",
        },
        latex: "(2)\\; (x - 6)(x - 12) = 0 \\implies DS = 6 \\text{ or } 12",
      },
    ],
    answerLatex: "(1)\\; DN = 7.5 \\qquad (2)\\; DS = 6 \\text{ or } 12",
  },
  {
    id: "ps35-q3",
    code: "3.5 • Q3",
    category: "ps35",
    marks: 3,
    presetMode: "tangent-secant-segment",
    presetParam: 8,
    prompt: {
      mr: "सरावसंच 3.5 (3) (Fig. 3.79): बिंदू O वर्तुळकेंद्र व B स्पर्शबिंदू आहे. रेख OE ⊥ रेख AD, AB = 12, AC = 8 तर (1) AD (2) DC (3) DE काढा.",
      semi: "Set 3.5 Q3 (Fig. 3.79): Centre O, tangent at B, OE ⊥ AD, AB = 12, AC = 8 → Find (1) AD (2) DC (3) DE.",
      en: "Set 3.5 Q3 (Fig. 3.79): O is centre, B is point of contact, seg OE ⊥ seg AD, AB = 12, AC = 8. Find (1) AD (2) DC (3) DE.",
    },
    statementLatex: "AB = 12,\\;\\; AC = 8,\\;\\; OE \\perp \\text{chord } DC",
    steps: [
      {
        hint: {
          mr: "पायरी १ [(1) व (2)]: स्पर्शिका-छेदिका प्रमेय: AB² = AC × AD ⇒ 12² = 8 × AD ⇒ (1) AD = 18! पुढे A-C-D असल्याने (2) DC = AD − AC = 18 − 8 = 10!",
          semi: "Step 1 (1 & 2): AB² = AC × AD ⇒ 144 = 8 × AD ⇒ AD = 18; then DC = 18 − 8 = 10!",
          en: "(1) By tangent-secant theorem: 12² = 8 × AD ⇒ AD = 18. (2) Since A–C–D, DC = 18 − 8 = 10.",
        },
        latex: "AD = 18,\\qquad DC = 18 - 8 = 10",
      },
      {
        hint: {
          mr: "पायरी २ [(3)]: वर्तुळकेंद्र O मधून जीवा DC वर काढलेला लंब (OE ⊥ DC) जीवेस दुभागतो ⇒ DE = ½ DC = ½ × 10 = 5!",
          semi: "Step 2 (3): Perpendicular from centre O bisects chord DC ⇒ DE = ½ DC = 5!",
          en: "(3) Perpendicular from centre O to chord DC bisects it ⇒ DE = ½ DC = ½ × 10 = 5.",
        },
        latex: "DE = \\frac{1}{2}(10) = 5",
      },
    ],
    answerLatex: "AD = 18,\\;\\; DC = 10,\\;\\; DE = 5",
  },
  {
    id: "ps35-q4",
    code: "3.5 • Q4",
    category: "ps35",
    marks: 3,
    presetMode: "external-chords",
    presetParam: 6,
    prompt: {
      mr: "सरावसंच 3.5 (4) (Fig. 3.80): बाह्यबिंदू P मध्ये दोन छेदिका भेटतात. PQ = 6, QR = 10, PS = 8 तर TS काढा.",
      semi: "Set 3.5 Q4 (Fig. 3.80): PQ = 6, QR = 10, PS = 8 → Find TS.",
      en: "Set 3.5 Q4 (Fig. 3.80): Two secants meet outside at P. If PQ = 6, QR = 10, PS = 8, find TS.",
    },
    statementLatex: "PQ = 6,\\;\\; QR = 10,\\;\\; PS = 8",
    steps: [
      {
        hint: {
          mr: "पायरी १: प्रथम पूर्ण लांबी PR = PQ + QR = 6 + 10 = 16. बाह्यछेदन प्रमेय: PQ × PR = PS × PT ⇒ 6 × 16 = 8 × PT ⇒ PT = 96 / 8 = 12!",
          semi: "Step 1: PR = 6 + 10 = 16. External chords theorem: 6 × 16 = 8 × PT ⇒ PT = 12!",
          en: "First PR = PQ + QR = 6 + 10 = 16. By external division of chords: PQ × PR = PS × PT ⇒ 6 × 16 = 8 × PT ⇒ PT = 12.",
        },
        latex: "6 \\times 16 = 8 \\times PT \\implies PT = 12",
      },
      {
        hint: {
          mr: "पायरी २: P-S-T दरम्यानता वापरून TS = PT − PS = 12 − 8 = 4!",
          semi: "Step 2: Since P–S–T, TS = PT − PS = 12 − 8 = 4!",
          en: "Since P–S–T, TS = PT − PS = 12 − 8 = 4.",
        },
        latex: "TS = 12 - 8 = 4",
      },
    ],
    answerLatex: "TS = 4",
  },
  {
    id: "ps35-q5",
    code: "3.5 • Q5",
    category: "ps35",
    marks: 4,
    presetMode: "tangent-secant-segment",
    presetParam: 5,
    prompt: {
      mr: "सरावसंच 3.5 (5) (Fig. 3.81): रेख EF व्यास, रेख DF स्पर्शिकाखंड व त्रिज्या r आहे तर सिद्ध करा DE × GE = 4r².",
      semi: "Set 3.5 Q5 (Fig. 3.81): Diameter EF, tangent DF, radius r → Prove DE × GE = 4r².",
      en: "Set 3.5 Q5 (Fig. 3.81): seg EF is a diameter, seg DF is a tangent segment, radius is r. Prove DE × GE = 4r².",
    },
    statementLatex: "EF = 2r,\\;\\; \\angle DFE = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: स्पर्शिका प्रमेयाने ∠DFE = 90° व व्यास EF = 2r. पायथागोरस प्रमेयाने DF² = DE² − EF² = DE² − 4r². तसेच स्पर्शिका-छेदिका प्रमेयाने DF² = DG × DE.",
          semi: "Step 1: Tangent theorem gives ∠DFE = 90° & EF = 2r. Pythagoras: DF² = DE² − 4r². Also tangent-secant: DF² = DG × DE.",
          en: "By tangent theorem, ∠DFE = 90° and EF = 2r. Pythagoras in △DFE: DF² = DE² − 4r². Also by tangent-secant theorem: DF² = DG × DE.",
        },
        latex: "DE^2 - 4r^2 = DG \\times DE",
      },
      {
        hint: {
          mr: "पायरी २: पुनर्रचना करून 4r² = DE² − DE × DG = DE(DE − DG) = DE × GE! (किंवा रेख GF काढून △DFE ~ △FGE ⇒ DE × GE = EF² = 4r²)",
          semi: "Step 2: Rearrange: 4r² = DE(DE − DG) = DE × GE! (Alt: △DFE ~ △FGE ⇒ DE × GE = 4r²)",
          en: "Rearranging: 4r² = DE² − DE·DG = DE(DE − DG) = DE × GE! (Alternate: draw GF ⇒ △DFE ~ △FGE ⇒ DE/2r = 2r/GE).",
        },
        latex: "DE \\times (DE - DG) = 4r^2 \\implies DE \\times GE = 4r^2",
      },
    ],
    answerLatex: "\\text{Proved: } DE \\times GE = 4r^2",
  },

  // ================= SOLVED EXAMPLES 1–4 (Pages 80–81 ALL) =================
  {
    id: "ex-35-1",
    code: "p.80 Ex.1",
    category: "examples",
    marks: 2,
    presetMode: "tangent-secant-segment",
    presetParam: 3.6,
    prompt: {
      mr: "सोडवलेले उदा. (1) (पान 80, Fig. 3.73): स्पर्शिकाखंड PS व छेदिका PR मध्ये PQ = 3.6, QR = 6.4 तर PS काढा.",
      semi: "Solved Ex. 1 (p. 80, Fig. 3.73): Tangent PS, secant PR; PQ = 3.6, QR = 6.4 → Find PS.",
      en: "Solved Ex. 1 (p. 80, Fig. 3.73): seg PS is tangent, PR is secant. PQ = 3.6, QR = 6.4. Find PS.",
    },
    statementLatex: "PQ = 3.6,\\;\\; QR = 6.4",
    steps: [
      {
        hint: {
          mr: "पायरी १: प्रथमतः PR = PQ + QR = 3.6 + 6.4 = 10. स्पर्शिका-छेदिका रेषाखंडांचे प्रमेय: PS² = PQ × PR = 3.6 × 10 = 36.",
          semi: "Step 1: PR = 3.6 + 6.4 = 10. Tangent-secant segments: PS² = 3.6 × 10 = 36.",
          en: "PR = PQ + QR = 3.6 + 6.4 = 10. By tangent secant segments theorem: PS² = PQ × PR = 3.6 × 10 = 36.",
        },
        latex: "PS^2 = 3.6 \\times (3.6 + 6.4) = 3.6 \\times 10 = 36",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही बाजूंचे वर्गमूळ घेऊन PS = √36 = 6!",
          semi: "Step 2: Taking square root ⇒ PS = √36 = 6!",
          en: "Taking square roots: PS = √36 = 6.",
        },
        latex: "PS = 6",
      },
    ],
    answerLatex: "PS = 6",
  },
  {
    id: "ex-35-2",
    code: "p.80 Ex.2",
    category: "examples",
    marks: 3,
    presetMode: "internal-chords",
    presetParam: 3,
    prompt: {
      mr: "सोडवलेले उदा. (2) (पान 80, Fig. 3.74): जीवा MN व जीवा RS P मध्ये छेदतात. PR = 6, PS = 4, MN = 11 तर PN काढा.",
      semi: "Solved Ex. 2 (p. 80, Fig. 3.74): PR = 6, PS = 4, MN = 11 → Find PN.",
      en: "Solved Ex. 2 (p. 80, Fig. 3.74): Chords MN and RS intersect at P. PR = 6, PS = 4, MN = 11. Find PN.",
    },
    statementLatex: "PN \\times PM = PR \\times PS,\\;\\; MN = 11",
    steps: [
      {
        hint: {
          mr: "पायरी १: PN = x मानल्यास PM = 11 − x. जीवा अंतर्छेदन प्रमेयाने x(11 − x) = 6 × 4 = 24 ⇒ x² − 11x + 24 = 0.",
          semi: "Step 1: Let PN = x ⇒ PM = 11 − x. x(11 − x) = 24 ⇒ x² − 11x + 24 = 0.",
          en: "Let PN = x, so PM = 11 − x. By internal division: x(11 − x) = 6 × 4 = 24 ⇒ x² − 11x + 24 = 0.",
        },
        latex: "x(11 - x) = 24 \\implies x^2 - 11x + 24 = 0",
      },
      {
        hint: {
          mr: "पायरी २: अवयव पाडून (x − 3)(x − 8) = 0 ⇒ PN = 3 किंवा PN = 8!",
          semi: "Step 2: Factoring: (x − 3)(x − 8) = 0 ⇒ PN = 3 or PN = 8!",
          en: "Factoring: (x − 3)(x − 8) = 0 ⇒ x = 3 or x = 8 ⇒ PN = 3 or PN = 8.",
        },
        latex: "(x - 3)(x - 8) = 0 \\implies PN = 3 \\text{ or } 8",
      },
    ],
    answerLatex: "PN = 3 \\text{ or } PN = 8",
  },
  {
    id: "ex-35-3",
    code: "p.81 Ex.3",
    category: "examples",
    marks: 3,
    presetMode: "tangent-secant-segment",
    presetParam: 7,
    prompt: {
      mr: "सोडवलेले उदा. (3) (पान 81, Fig. 3.75): X, Y मध्ये छेदणाऱ्या दोन वर्तुळांच्या सामाईक छेदिकेवरील M बिंदूतून काढलेल्या स्पर्शिका PM व QM आहेत तर दाखवा PM ≅ QM.",
      semi: "Solved Ex. 3 (p. 81, Fig. 3.75): Prove tangents PM ≅ QM from M on common secant line XY.",
      en: "Solved Ex. 3 (p. 81, Fig. 3.75): Two circles intersect at X, Y. Tangents from M on line XY touch at P, Q. Prove seg PM ≅ seg QM.",
    },
    statementLatex: "\\text{Line } MX\\text{ is common secant through } Y",
    steps: [
      {
        hint: {
          mr: "पायरी १: रेषा MX ही दोन्ही वर्तुळांची सामाईक छेदिका आहे. स्पर्शिका-छेदिका प्रमेयाने पहिल्या वर्तुळासाठी PM² = MY × MX (I) व दुसऱ्या वर्तुळासाठी QM² = MY × MX (II).",
          semi: "Step 1 (Blanks): Line MX is common secant ⇒ PM² = MY×MX (I) and QM² = MY×MX (II).",
          en: "Line MX is a common secant of both circles ⇒ PM² = MY × MX (I) and QM² = MY × MX (II).",
        },
        latex: "PM^2 = MY \\times MX,\\qquad QM^2 = MY \\times MX",
      },
      {
        hint: {
          mr: "पायरी २: समीकरण (I) व (II) वरून PM² = QM² ⇒ PM = QM ⇒ रेख PM ≅ रेख QM सिद्ध!",
          semi: "Step 2: From (I) & (II): PM² = QM² ⇒ PM = QM ⇒ seg PM ≅ seg QM ✓",
          en: "From (I) and (II), PM² = QM² ⇒ PM = QM ⇒ seg PM ≅ seg QM.",
        },
        latex: "PM^2 = QM^2 \\implies \\text{seg } PM \\cong \\text{seg } QM",
      },
    ],
    answerLatex: "\\text{Proved: seg } PM \\cong \\text{seg } QM",
  },
  {
    id: "ex-35-4",
    code: "p.81 Ex.4",
    category: "examples",
    marks: 4,
    presetMode: "internal-chords",
    presetParam: 4,
    prompt: {
      mr: "सोडवलेले उदा. (4) (पान 81, Fig. 3.76): व्यास PQ (केंद्र O), वर्तुळावरील बिंदू R व रेख RS ⊥ PQ तर दाखवा SR हा PS व SQ चा भूमितीमध्य आहे (SR² = PS × SQ).",
      semi: "Solved Ex. 4 (p. 81, Fig. 3.76): Diameter PQ, RS ⊥ PQ → Prove SR² = PS × SQ using Chords Theorem.",
      en: "Solved Ex. 4 (p. 81, Fig. 3.76): Diameter PQ, RS ⊥ PQ. Prove SR is geometric mean of PS & SQ (SR² = PS × SQ).",
    },
    statementLatex: "RS \\perp PQ,\\;\\; \\text{extend } RS\\text{ to meet circle at } T",
    steps: [
      {
        hint: {
          mr: "पायरी १: किरण RS काढा तो वर्तुळास T मध्ये छेदेल. केंद्र O पासून जीवा RT वर OS ⊥ RT असल्याने RS = TS!",
          semi: "Step 1: Extend ray RS to T. Since OS ⊥ chord RT from centre, RS = TS!",
          en: "Draw ray RS to intersect circle at T. Perpendicular OS from centre bisects chord RT ⇒ RS = TS.",
        },
        latex: "RS = TS \\quad(\\text{perpendicular from centre } O)",
      },
      {
        hint: {
          mr: "पायरी २: जीवा अंतर्छेदन प्रमेयाने RS × TS = PS × SQ. TS = RS ठेवल्यास SR² = PS × SQ सिद्ध!",
          semi: "Step 2: Chords theorem: RS × TS = PS × SQ. Substitute TS = RS ⇒ SR² = PS × SQ ✓",
          en: "By internal chords theorem: RS × TS = PS × SQ. Substituting TS = RS gives SR² = PS × SQ.",
        },
        latex: "RS \\times RS = PS \\times SQ \\implies SR^2 = PS \\times SQ",
      },
    ],
    answerLatex: "\\text{Proved: } SR^2 = PS \\times SQ",
  },
];

// 6 OFFICIAL BOARD MCQs FOR MODULE 3 (PS 3 Q1(7) & Practice Set 3.5)
export const CIRCLE_M3_QUIZ: TrigQuizQuestion[] = [
  {
    id: "cir3-q1",
    question: {
      mr: "एका वर्तुळाच्या जीवा AB आणि CD परस्परांना वर्तुळाच्या अंतर्भागात बिंदू E मध्ये छेदतात. जर AE = 5.6, EB = 10, CE = 8 तर ED = किती? (संकीर्ण 3 Q1(7))",
      semi: "PS 3 Q1(7): Chords AB & CD meet inside at E. AE = 5.6, EB = 10, CE = 8 → ED =",
      en: "PS 3 Q1(7): Chords AB and CD intersect inside at E. If AE = 5.6, EB = 10, CE = 8, find ED:",
    },
    options: [
      { label: "7", correct: true },
      { label: "8", correct: false },
      { label: "11.2", correct: false },
      { label: "9", correct: false },
    ],
    explanation: {
      mr: "जीवांच्या अंतर्छेदनाचे प्रमेय: AE × EB = CE × ED ⇒ 5.6 × 10 = 8 × ED ⇒ ED = 56 / 8 = 7!",
      semi: "Internal chords theorem: 5.6 × 10 = 8 × ED ⇒ ED = 56 / 8 = 7!",
      en: "By internal division of chords: 5.6 × 10 = 8 × ED ⇒ 56 = 8 × ED ⇒ ED = 7.",
    },
    explanationLatex: "5.6 \\times 10 = 8 \\times ED \\implies ED = \\frac{56}{8} = 7",
  },
  {
    id: "cir3-q2",
    question: {
      mr: "स्पर्शिका PQ = 12 व छेदिका P–R–S मध्ये PR = 8 असेल, तर रेख RS ची लांबी किती? (सरावसंच 3.5 Q1)",
      semi: "Set 3.5 Q1 Check: Tangent PQ = 12, outer secant PR = 8 → RS =",
      en: "Tangent PQ = 12 and secant P–R–S has PR = 8. What is RS?",
    },
    options: [
      { label: "18", correct: false },
      { label: "10", correct: true },
      { label: "8", correct: false },
      { label: "14", correct: false },
    ],
    explanation: {
      mr: "PQ² = PR × PS ⇒ 144 = 8 × PS ⇒ PS = 18. आता RS = PS − PR = 18 − 8 = 10!",
      semi: "144 = 8 × PS ⇒ PS = 18. Careful: RS = 18 − 8 = 10!",
      en: "PQ² = PR × PS gives PS = 144/8 = 18, so chord part RS = 18 − 8 = 10.",
    },
    explanationLatex: "PS = \\frac{12^2}{8} = 18 \\implies RS = 18 - 8 = 10",
  },
  {
    id: "cir3-q3",
    question: {
      mr: "स्पर्शिका BC व जीवा AB मधील कोनाने अंतर्खंडित केलेल्या कंस ADB चे माप 136° असेल तर ∠ABC व विरुद्ध कंसातील ∠ATB किती? (पान 76)",
      semi: "Tangent-Secant Angle: Intercepted arc ADB = 136° → ∠ABC and alternate ∠ATB =",
      en: "If arc ADB intercepted by tangent BC & chord AB is 136°, find ∠ABC (and ∠ATB):",
    },
    options: [
      { label: "136°", correct: false },
      { label: "68°", correct: true },
      { label: "44°", correct: false },
      { label: "272°", correct: false },
    ],
    explanation: {
      mr: "स्पर्शिका-छेदिका कोनाच्या प्रमेयाने ∠ABC = ½ m(कंस ADB) = ½(136°) = 68° = ∠ATB!",
      semi: "Tangent-secant theorem: ∠ABC = ½(136°) = 68° = ∠ATB!",
      en: "By tangent-secant theorem: ∠ABC = ½ m(arc ADB) = ½(136°) = 68° = ∠ATB.",
    },
    explanationLatex: "\\angle ABC = \\angle ATB = \\frac{1}{2}(136^\\circ) = 68^\\circ",
  },
  {
    id: "cir3-q4",
    question: {
      mr: "बाह्यबिंदू P मध्ये छेदणाऱ्या छेदिकांसाठी PQ = 6, QR = 10, PS = 8 तर जीवा TS = किती? (सरावसंच 3.5 Q4)",
      semi: "Set 3.5 Q4: External secants P–Q–R & P–S–T with PQ = 6, QR = 10, PS = 8 → TS =",
      en: "Secants P–Q–R and P–S–T meet at P. If PQ = 6, QR = 10, PS = 8, find TS:",
    },
    options: [
      { label: "12", correct: false },
      { label: "7.5", correct: false },
      { label: "4", correct: true },
      { label: "6", correct: false },
    ],
    explanation: {
      mr: "PR = 6 + 10 = 16. बाह्यछेदनाने PQ × PR = PS × PT ⇒ 6 × 16 = 8 × PT ⇒ PT = 12 ⇒ TS = 12 − 8 = 4!",
      semi: "PR = 16 ⇒ 6×16 = 8×PT ⇒ PT = 12 ⇒ TS = 12 − 8 = 4!",
      en: "PR = 16 ⇒ 6 × 16 = 8 × PT ⇒ PT = 12 ⇒ TS = PT − PS = 12 − 8 = 4.",
    },
    explanationLatex: "PT = \\frac{6 \\times 16}{8} = 12 \\implies TS = 12 - 8 = 4",
  },
  {
    id: "cir3-q5",
    question: {
      mr: "स्पर्शिकाखंड AB = 12, छेदिका A–C–E–D मध्ये AC = 8 व केंद्रापासून OE ⊥ जीवा AD असेल तर DE किती? (सरावसंच 3.5 Q3)",
      semi: "Set 3.5 Q3: Tangent AB = 12, AC = 8, OE ⊥ chord DC → Find DE:",
      en: "Tangent AB = 12, secant A–C–E–D has AC = 8, and OE ⊥ DC. Find DE:",
    },
    options: [
      { label: "5", correct: true },
      { label: "10", correct: false },
      { label: "18", correct: false },
      { label: "9", correct: false },
    ],
    explanation: {
      mr: "12² = 8 × AD ⇒ AD = 18 ⇒ DC = 18 − 8 = 10. केंद्राचा लंब जीवेस दुभागतो ⇒ DE = ½(10) = 5!",
      semi: "AD = 144/8 = 18 ⇒ DC = 10. OE ⊥ DC bisects chord ⇒ DE = 5!",
      en: "AD = 144/8 = 18 ⇒ DC = 10 ⇒ DE = ½ DC = 5.",
    },
    explanationLatex: "AD = 18,\\; DC = 10 \\implies DE = \\frac{10}{2} = 5",
  },
  {
    id: "cir3-q6",
    question: {
      mr: "X व Y मध्ये छेदणाऱ्या दोन वर्तुळांच्या सामाईक रेषा XY वरील M बिंदूतून काढलेल्या स्पर्शिका PM व QM आहेत. जर PM = 9 सेमी तर QM = किती? (पान 81 उदा. 3)",
      semi: "p. 81 Ex. 3: Two circles cut at X, Y; tangents from M on line XY are PM & QM. If PM = 9, QM =",
      en: "Two circles intersect at X, Y; tangents from M on line XY touch at P, Q. If PM = 9 cm, find QM:",
    },
    options: [
      { label: "4.5 सेमी (cm)", correct: false },
      { label: "9 सेमी (cm)", correct: true },
      { label: "18 सेमी (cm)", correct: false },
      { label: "81 सेमी (cm)", correct: false },
    ],
    explanation: {
      mr: "PM² = MY × MX = QM² ⇒ नेहमी PM = QM = 9 सेमी!",
      semi: "PM² = MY × MX = QM² ⇒ seg PM ≅ seg QM = 9 cm!",
      en: "Both share secant M–Y–X, so PM² = MY × MX = QM² ⇒ QM = PM = 9 cm.",
    },
    explanationLatex: "PM^2 = MY \\cdot MX = QM^2 \\implies QM = PM = 9",
  },
];
