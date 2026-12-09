import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "./trigonometry";

export type PythagorasM4Mode =
  | "equilateral-13"
  | "trapezium-15"
  | "centroid-21"
  | "median-rights";

export interface PythagorasM4Problem {
  id: string;
  code: string;
  category: "q2_6" | "q7_13" | "q14_18";
  marks: 2 | 3 | 4;
  presetMode: PythagorasM4Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const PYTHAGORAS_M4_CONCEPTS: (ConceptStep & {
  linkedMode?: PythagorasM4Mode;
})[] = [
  {
    id: "eq-one-third-trick",
    linkedMode: "equilateral-13",
    title: {
      mr: "पायरी १: समभुज त्रिकोणातील 1/3 पाया ट्रिक (Q7★, Q16★, Q8)",
      semi: "Step 1: Equilateral Triangle 1/3 Base Partition Trick (Q7★ & Q16★)",
      en: "Step 1: Equilateral Triangle 1/3rd Base Partition (Q7★ & Q16★)",
    },
    body: {
      mr: "समभुज त्रिकोण △PQR मध्ये QS = (1/3)QR असल्यास मध्य बिंदूवर उंची PT काढा! मग QT = (1/2)QR आणि लहान अंतर ST = QT − QS = (1/2 − 1/3)QR = QR/6! आता △PST मध्ये पायथागोरस लावून 9PS² = 7PQ² थेट मिळते.",
      semi: "Altitude PT काढल्यावर QT = ½ QR आणि QS = ⅓ QR ⇒ लहान अंतर ST = QR/6 व PT = (√3/2)QR! शेवटी PS² = (3/4 + 1/36)PQ² = (7/9)PQ²!",
      en: "Draw altitude PT to midpoint T (QT = QR/2). Then offset ST = QR/2 − QR/3 = QR/6 and PT = (√3/2)QR. By Pythagoras, PS² = (3/4 + 1/36)PQ² = (7/9)PQ²!",
    },
    formulas: [
      {
        latex: "ST = \\frac{QR}{2} - \\frac{QR}{3} = \\frac{QR}{6},\\qquad PT = \\frac{\\sqrt{3}}{2}QR",
      },
      {
        latex: "PS^2 = \\frac{3}{4}PQ^2 + \\frac{1}{36}PQ^2 = \\frac{28}{36}PQ^2 \\implies 9PS^2 = 7PQ^2",
      },
    ],
    note: {
      mr: "बोर्ड परीक्षेत 4 Marks साठी हा प्रश्न (Q7★ किंवा Q16★) वारंवार येतो!",
      semi: "4 Marks HOTS Alert: Q7★ (Numerical AB=6 → 2√7) आणि Q16★ (Proof 9PS² = 7PQ²) एकाच पद्धतीचे आहेत!",
      en: "High-Yield 4-Mark HOTS: Both Q7★ and Q16★ use this exact QR/6 offset method.",
    },
  },
  {
    id: "trapezium-area-15",
    linkedMode: "trapezium-15",
    title: {
      mr: "पायरी २: समलंब चौकोन ABCD व कर्ण 90° ट्रिक (Q15, आकृती 2.34)",
      semi: "Step 2: Trapezium Area Trick — Right Diagonals (Q15)",
      en: "Step 2: Trapezium Area from Right-Angled Diagonals (Q15)",
    },
    body: {
      mr: "AD=BC=15, AB=25 व ∠ADB=∠ACB=90° असल्यास काटकोन △ADB मध्ये BD = √(25²−15²) = 20! क्षेत्रफळाच्या बरोबरीने उंची DM = (15×20)/25 = 12. पुढे AM=BN=9 काढून DC = 25−18 = 7 आणि क्षेत्रफळ = ½(25+7)×12 = 192!",
      semi: "4 पायऱ्या: (1) कर्ण BD = 20, (2) उंची h = (15×20)/25 = 12, (3) AM = BN = 9 ⇒ DC = 7, (4) A(□ABCD) = ½(25+7)×12 = 192!",
      en: "In right △ADB, BD = 20. Equating triangle areas gives height h = (15×20)/25 = 12. Then AM = BN = √(15²−12²) = 9 ⇒ DC = 25−18 = 7 ⇒ Area = ½(25+7)×12 = 192.",
    },
    formulas: [
      {
        latex: "BD = 20 \\implies h = \\frac{15 \\times 20}{25} = 12 \\implies DC = 25 - 2(9) = 7",
      },
      {
        latex: "A(\\square ABCD) = \\frac{1}{2}(25 + 7) \\times 12 = 192\\text{ sq.units}",
      },
    ],
  },
  {
    id: "centroid-parallelogram",
    linkedMode: "centroid-21",
    title: {
      mr: "पायरी ३: मध्यगासंपात (Centroid 2:1) व समांतरभुज चौकोन (Q9, Q12, Q14★)",
      semi: "Step 3: Centroid 2:1 Division & Parallelogram Law (Q9, Q12, Q14★)",
      en: "Step 3: Centroid Division (2:1) & Parallelogram Law",
    },
    body: {
      mr: "समद्विभुज त्रिकोणात (बाजू 13, पाया 10) शिरोलंब AD हीच मध्यगा असते (BD=5 ⇒ AD=12). मध्यगासंपात बिंदू G प्रत्येक मध्यगेस 2:1 प्रमाणात विभागतो ⇒ AG = (2/3)×12 = 8 सेमी! तसेच समांतरभुज चौकोनात AC²+BD² = AB²+BC²+CD²+DA².",
      semi: "Centroid G नेहमी मध्यगेला 2:1 ratio मध्ये वाटतो (Vertex पासून ⅔ पट!). जसे Q14★: AD = 12 ⇒ AG = (2/3)×12 = 8 cm!",
      en: "In an isosceles triangle (13, 13, 10), median = altitude = 12 cm. Centroid G divides it 2:1 from apex ⇒ AG = (2/3)×12 = 8 cm.",
    },
    formulas: [
      {
        latex: "AD = \\sqrt{13^2 - 5^2} = 12,\\qquad AG = \\frac{2}{3}AD = 8\\text{ cm}",
      },
      {
        latex: "AC^2 + BD^2 = AB^2 + BC^2 + CD^2 + DA^2\\;(\\text{Parallelogram})",
      },
    ],
  },
  {
    id: "right-medians-45",
    linkedMode: "median-rights",
    title: {
      mr: "पायरी ४: काटकोन त्रिकोणातील दोन मध्यगा व असमान लंब (Q11★, Q13)",
      semi: "Step 4: Two Medians in Right △ (Q11★) & DB = 3CD (Q13)",
      en: "Step 4: Medians of Right Triangle (Q11★) & Ratio Segment (Q13)",
    },
    body: {
      mr: "∠A = 90° असताना दोन मध्यगा BL व CM असल्यास: BL² = AB² + (AC/2)² व CM² = AC² + (AB/2)² ⇒ 4(BL²+CM²) = 5(AB²+AC²) = 5BC²! आणि Q13 मध्ये DB = 3CD वरून BC = 4CD घेऊन AB²−AC² = BD²−CD² लावा!",
      semi: "Q11★ मध्ये 4BL² = 4AB² + AC² व 4CM² = 4AC² + AB² यांची बेरीज करा ⇒ 4(BL²+CM²) = 5BC²!",
      en: "For right △ABC with medians BL, CM: 4BL² = 4AB² + AC² and 4CM² = 4AC² + AB². Adding gives 4(BL²+CM²) = 5(AB²+AC²) = 5BC².",
    },
    formulas: [
      {
        latex: "4(BL^2 + CM^2) = 5BC^2\\;\\text{(Q11}\\star\\text{)}\\qquad;\\qquad 2AB^2 = 2AC^2 + BC^2\\;\\text{(Q13)}",
      },
    ],
  },
];

export const PYTHAGORAS_M4_PROBLEMS: PythagorasM4Problem[] = [
  // ================= CATEGORY 1: Q2(1–6) & Q3–Q6 =================
  {
    id: "ps2-q2-1",
    code: "Q2 (1)",
    category: "q2_6",
    marks: 2,
    presetMode: "equilateral-13",
    prompt: {
      mr: "संकीर्ण 2 Q2(1): एका समभुज त्रिकोणाची बाजू 2a आहे, तर त्याची उंची काढा.",
      semi: "PS 2 Q2(1): Find height of equilateral triangle having side 2a.",
      en: "Find the height of an equilateral triangle having side 2a.",
    },
    statementLatex: "\\text{Equilateral }\\triangle:\\; \\text{side} = 2a,\\; \\angle = 60^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: उंची h ही 60° समोरील बाजू (किंवा पायथागोरस √((2a)²−a²)) = (√3/2)×2a = √3 a.",
          semi: "Step 1: Height = (√3/2) × side = (√3/2) × 2a = √3 a!",
          en: "Height = (√3/2) × side = (√3/2) × 2a = √3 a (or √(4a² − a²) = √3 a).",
        },
        latex: "h = \\frac{\\sqrt{3}}{2}(2a) = \\sqrt{3}\\,a",
      },
    ],
    answerLatex: "\\text{Height} = \\sqrt{3}\\,a",
  },
  {
    id: "ps2-q2-2",
    code: "Q2 (2)",
    category: "q2_6",
    marks: 2,
    presetMode: "centroid-21",
    prompt: {
      mr: "संकीर्ण 2 Q2(2): 7 सेमी, 24 सेमी, 25 सेमी बाजू असलेला त्रिकोण काटकोन त्रिकोण होईल का? सकारण लिहा.",
      semi: "PS 2 Q2(2): Do sides 7 cm, 24 cm, 25 cm form a right triangle? Give reason.",
      en: "Do sides 7 cm, 24 cm, 25 cm form a right-angled triangle? Give reason.",
    },
    statementLatex: "7^2 = 49,\\; 24^2 = 576,\\; 25^2 = 625",
    steps: [
      {
        hint: {
          mr: "पायरी १: 7² + 24² = 49 + 576 = 625 = 25² ⇒ पायथागोरसच्या प्रमेयाच्या व्यत्यासानुसार हा काटकोन त्रिकोण आहे!",
          semi: "Step 1: 7² + 24² = 625 = 25² ⇒ Yes, by Converse of Pythagoras Theorem!",
          en: "49 + 576 = 625 = 25². By converse of Pythagoras theorem, yes, it forms a right triangle.",
        },
        latex: "7^2 + 24^2 = 25^2 \\implies \\text{Yes, right-angled triangle}",
      },
    ],
    answerLatex: "\\text{Yes (by Converse of Pythagoras)}",
  },
  {
    id: "ps2-q2-3",
    code: "Q2 (3)",
    category: "q2_6",
    marks: 2,
    presetMode: "median-rights",
    prompt: {
      mr: "संकीर्ण 2 Q2(3): आयताच्या बाजू 11 सेमी व 60 सेमी असतील, तर कर्णाची लांबी काढा.",
      semi: "PS 2 Q2(3): Diagonal of rectangle with sides 11 cm and 60 cm?",
      en: "Find the length of a diagonal of a rectangle having sides 11 cm and 60 cm.",
    },
    statementLatex: "d^2 = 11^2 + 60^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: d = √(121 + 3600) = √3721 = 61 सेमी!",
          semi: "Step 1: d = √(121 + 3600) = √3721 = 61 cm!",
          en: "d² = 121 + 3600 = 3721 ⇒ d = √3721 = 61 cm.",
        },
        latex: "d = \\sqrt{3721} = 61\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Diagonal} = 61\\text{ cm}",
  },
  {
    id: "ps2-q2-4",
    code: "Q2 (4)",
    category: "q2_6",
    marks: 2,
    presetMode: "median-rights",
    prompt: {
      mr: "संकीर्ण 2 Q2(4): काटकोन करणाऱ्या बाजू 9 सेमी व 12 सेमी तर कर्ण काढा.",
      semi: "PS 2 Q2(4): Right legs 9 cm and 12 cm → Hypotenuse?",
      en: "Find the hypotenuse of a right triangle if remaining sides are 9 cm and 12 cm.",
    },
    statementLatex: "h^2 = 9^2 + 12^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: h = √(81 + 144) = √225 = 15 सेमी!",
          semi: "Step 1: h = √225 = 15 cm!",
          en: "h = √(81 + 144) = √225 = 15 cm.",
        },
        latex: "h = \\sqrt{225} = 15\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Hypotenuse} = 15\\text{ cm}",
  },
  {
    id: "ps2-q2-5",
    code: "Q2 (5)",
    category: "q2_6",
    marks: 2,
    presetMode: "median-rights",
    prompt: {
      mr: "संकीर्ण 2 Q2(5): समद्विभुज काटकोन त्रिकोणाची बाजू x आहे, तर कर्णाची लांबी काढा.",
      semi: "PS 2 Q2(5): Side of isosceles right triangle is x → Find hypotenuse.",
      en: "A side of an isosceles right-angled triangle is x. Find its hypotenuse.",
    },
    statementLatex: "\\text{Legs} = x,\\; x",
    steps: [
      {
        hint: {
          mr: "पायरी १: कर्ण² = x² + x² = 2x² ⇒ कर्ण = √2 x (किंवा x√2).",
          semi: "Step 1: Hyp = √(x² + x²) = √2·x!",
          en: "Hyp = √(x² + x²) = √(2x²) = √2 x.",
        },
        latex: "\\text{Hyp} = \\sqrt{x^2 + x^2} = \\sqrt{2}\\,x",
      },
    ],
    answerLatex: "\\text{Hypotenuse} = x\\sqrt{2}",
  },
  {
    id: "ps2-q2-6",
    code: "Q2 (6)",
    category: "q2_6",
    marks: 2,
    presetMode: "median-rights",
    prompt: {
      mr: "संकीर्ण 2 Q2(6): △PQR मध्ये PQ = √8, QR = √5, PR = √3 तर हा काटकोन त्रिकोण आहे का व कोणता कोन 90°?",
      semi: "PS 2 Q2(6): PQ=√8, QR=√5, PR=√3 → Is it right-angled & which ∠ = 90°?",
      en: "In △PQR, PQ = √8, QR = √5, PR = √3. Is △PQR a right triangle? Which angle is 90°?",
    },
    statementLatex: "PQ^2 = 8,\\; QR^2 = 5,\\; PR^2 = 3",
    steps: [
      {
        hint: {
          mr: "पायरी १: QR² + PR² = 5 + 3 = 8 = PQ²! म्हणून काटकोन त्रिकोण आहे आणि सर्वात मोठी बाजू PQ समोरील कोन ∠R = 90°!",
          semi: "Step 1: QR² + PR² = 8 = PQ² ⇒ Right triangle with ∠R = 90°!",
          en: "QR² + PR² = 5 + 3 = 8 = PQ². Yes, by converse of Pythagoras; opposite to largest side PQ is ∠R = 90°.",
        },
        latex: "QR^2 + PR^2 = PQ^2 \\implies \\angle R = 90^\\circ",
      },
    ],
    answerLatex: "\\text{Yes, } \\angle PRQ \\;(\\angle R = 90^\\circ)",
  },
  {
    id: "ps2-q3",
    code: "Q3",
    category: "q2_6",
    marks: 2,
    presetMode: "median-rights",
    prompt: {
      mr: "संकीर्ण 2 Q3: △RST मध्ये ∠S = 90°, ∠T = 30°, RT = 12 सेमी तर RS व ST काढा.",
      semi: "PS 2 Q3: In △RST, ∠S = 90°, ∠T = 30°, RT = 12 cm → Find RS and ST.",
      en: "In △RST, ∠S = 90°, ∠T = 30°, RT = 12 cm. Find RS and ST.",
    },
    statementLatex: "\\triangle RST: 30^\\circ-60^\\circ-90^\\circ,\\; RT = 12\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: 30° समोरील RS = ½ × 12 = 6 सेमी आणि 60° समोरील ST = (√3/2) × 12 = 6√3 सेमी.",
          semi: "Step 1: RS = ½(12) = 6 cm; ST = (√3/2)(12) = 6√3 cm.",
          en: "By 30°-60°-90° theorem: RS = ½ × 12 = 6 cm; ST = (√3/2) × 12 = 6√3 cm.",
        },
        latex: "RS = 6\\text{ cm},\\qquad ST = 6\\sqrt{3}\\text{ cm}",
      },
    ],
    answerLatex: "RS = 6\\text{ cm},\\; ST = 6\\sqrt{3}\\text{ cm}",
  },
  {
    id: "ps2-q4",
    code: "Q4",
    category: "q2_6",
    marks: 3,
    presetMode: "median-rights",
    prompt: {
      mr: "संकीर्ण 2 Q4: आयताचे क्षेत्रफळ 192 चौसेमी असून लांबी 16 सेमी आहे, तर कर्णाची लांबी काढा.",
      semi: "PS 2 Q4: Rectangle area = 192 sq.cm, length = 16 cm → Diagonal?",
      en: "Find the diagonal of a rectangle whose length is 16 cm and area is 192 sq.cm.",
    },
    statementLatex: "\\text{Area} = l \\times b \\implies 192 = 16 \\times b",
    steps: [
      {
        hint: {
          mr: "पायरी १: रुंदी b = 192 / 16 = 12 सेमी.",
          semi: "Step 1: Breadth b = 192 / 16 = 12 cm.",
          en: "Breadth b = 192 / 16 = 12 cm.",
        },
        latex: "b = \\frac{192}{16} = 12\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: कर्ण = √(16² + 12²) = √(256 + 144) = √400 = 20 सेमी!",
          semi: "Step 2: Diagonal = √(256 + 144) = √400 = 20 cm!",
          en: "Diagonal = √(16² + 12²) = √400 = 20 cm.",
        },
        latex: "d = \\sqrt{16^2 + 12^2} = \\sqrt{400} = 20\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Diagonal} = 20\\text{ cm}",
  },
  {
    id: "ps2-q5",
    code: "Q5★",
    category: "q2_6",
    marks: 3,
    presetMode: "equilateral-13",
    prompt: {
      mr: "संकीर्ण 2 Q5★: एका समभुज त्रिकोणाची उंची √3 सेमी आहे, तर बाजूची लांबी व परिमिती काढा.",
      semi: "PS 2 Q5★: Height of equilateral triangle is √3 cm → Find side & perimeter.",
      en: "Find length of the side and perimeter of an equilateral triangle whose height is √3 cm.",
    },
    statementLatex: "\\text{Height } h = \\frac{\\sqrt{3}}{2}\\times \\text{side} = \\sqrt{3}",
    steps: [
      {
        hint: {
          mr: "पायरी १: (√3/2) × बाजू = √3 ⇒ बाजू = 2 सेमी; परिमिती = 3 × 2 = 6 सेमी!",
          semi: "Step 1: Side = 2 cm ⇒ Perimeter = 3 × 2 = 6 cm!",
          en: "(√3/2)s = √3 ⇒ s = 2 cm ⇒ Perimeter = 3 × 2 = 6 cm.",
        },
        latex: "\\text{Side} = 2\\text{ cm},\\qquad \\text{Perimeter} = 3 \\times 2 = 6\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Side} = 2\\text{ cm},\\; \\text{Perimeter} = 6\\text{ cm}",
  },
  {
    id: "ps2-q6",
    code: "Q6",
    category: "q2_6",
    marks: 2,
    presetMode: "centroid-21",
    prompt: {
      mr: "संकीर्ण 2 Q6: △ABC मध्ये AP मध्यगा आहे. BC = 18, AB² + AC² = 260 तर AP काढा.",
      semi: "PS 2 Q6: AP is median of △ABC, BC = 18, AB² + AC² = 260 → Find AP.",
      en: "In △ABC, seg AP is a median. If BC = 18 and AB² + AC² = 260, find AP.",
    },
    statementLatex: "BP = \\frac{18}{2} = 9,\\; AB^2 + AC^2 = 2AP^2 + 2BP^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: 260 = 2AP² + 2(9²) ⇒ 260 = 2AP² + 162 ⇒ 2AP² = 98 ⇒ AP² = 49 ⇒ AP = 7.",
          semi: "Step 1: 260 − 162 = 98 = 2AP² ⇒ AP² = 49 ⇒ AP = 7!",
          en: "260 = 2AP² + 2(81) ⇒ 2AP² = 98 ⇒ AP² = 49 ⇒ AP = 7.",
        },
        latex: "2AP^2 = 260 - 162 = 98 \\implies AP = \\sqrt{49} = 7",
      },
    ],
    answerLatex: "AP = 7",
  },

  // ================= CATEGORY 2: Q7★–Q13 =================
  {
    id: "ps2-q7",
    code: "Q7★",
    category: "q7_13",
    marks: 4,
    presetMode: "equilateral-13",
    prompt: {
      mr: "संकीर्ण 2 Q7★: △ABC समभुज त्रिकोण आहे. BC वर P असा आहे की PC = (1/3)BC. जर AB = 6 सेमी तर AP काढा.",
      semi: "PS 2 Q7★ (4 Marks): Equilateral △ABC, AB = 6 cm, PC = (1/3)BC → Find AP.",
      en: "△ABC is equilateral. Point P is on base BC such that PC = (1/3)BC. If AB = 6 cm, find AP.",
    },
    statementLatex: "BC = 6,\\; PC = \\frac{6}{3} = 2;\\;\\text{Draw } AD \\perp BC \\implies DC = 3",
    steps: [
      {
        hint: {
          mr: "पायरी १: समभुज △ABC ची उंची AD = (√3/2)×6 = 3√3 सेमी आणि मध्यबिंदू D मुळे DC = 3 सेमी; म्हणून PD = DC − PC = 3 − 2 = 1 सेमी!",
          semi: "Step 1: AD = 3√3 cm, DC = 3 cm ⇒ Offset PD = DC − PC = 3 − 2 = 1 cm!",
          en: "Draw AD ⊥ BC: DC = 3 cm, AD = 3√3 cm, and PD = DC − PC = 3 − 2 = 1 cm.",
        },
        latex: "AD = 3\\sqrt{3}\\text{ cm},\\qquad PD = 3 - 2 = 1\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: △ADP मध्ये AP² = AD² + PD² = (3√3)² + 1² = 27 + 1 = 28 ⇒ AP = 2√7 सेमी!",
          semi: "Step 2: AP = √(27 + 1) = √28 = 2√7 cm!",
          en: "In right △ADP: AP² = (3√3)² + 1² = 28 ⇒ AP = √28 = 2√7 cm.",
        },
        latex: "AP = \\sqrt{27 + 1} = \\sqrt{28} = 2\\sqrt{7}\\text{ cm}",
      },
    ],
    answerLatex: "AP = 2\\sqrt{7}\\text{ cm}",
  },
  {
    id: "ps2-q8",
    code: "Q8",
    category: "q7_13",
    marks: 3,
    presetMode: "equilateral-13",
    prompt: {
      mr: "संकीर्ण 2 Q8 (Fig. 2.31): M-Q-R-N आणि आकृतीतील समान खुणा (a) वरून सिद्ध करा PM = PN = √3 × a.",
      semi: "PS 2 Q8 (Fig. 2.31): Equilateral centre △PQR + wings MQ=RN=a ⇒ Prove PM = PN = √3 a.",
      en: "From Fig. 2.31 (M-Q-R-N, PQ=PR=QR=MQ=RN=a, PS ⊥ MN), prove PM = PN = √3 × a.",
    },
    statementLatex: "PQ=QR=PR=MQ=RN=a \\implies PS \\perp MN,\\; QS = SR = \\frac{a}{2}",
    steps: [
      {
        hint: {
          mr: "पायरी १: समभुज △PQR ची उंची PS = (√3/2)a आणि MS = MQ + QS = a + a/2 = 3a/2!",
          semi: "Step 1: PS = (√3/2)a and MS = a + a/2 = 3a/2.",
          en: "Altitude PS = (√3/2)a; total base MS = a + a/2 = 3a/2.",
        },
        latex: "PM^2 = PS^2 + MS^2 = \\frac{3a^2}{4} + \\frac{9a^2}{4} = \\frac{12a^2}{4} = 3a^2",
      },
      {
        hint: {
          mr: "पायरी २: PM = √3 a आणि सममितीने NS = 3a/2 ⇒ PN = √3 a सिद्ध!",
          semi: "Step 2: PM = √3 a and similarly PN = √3 a!",
          en: "Taking square roots: PM = √3 a (and by symmetry, PN = √3 a).",
        },
        latex: "PM = PN = \\sqrt{3}\\times a",
      },
    ],
    answerLatex: "\\text{Proved: } PM = PN = \\sqrt{3}a",
  },
  {
    id: "ps2-q9",
    code: "Q9",
    category: "q7_13",
    marks: 3,
    presetMode: "centroid-21",
    prompt: {
      mr: "संकीर्ण 2 Q9: सिद्ध करा: समांतरभुज चौकोनाच्या कर्णांच्या वर्गांची बेरीज ही त्या चौकोनाच्या बाजूंच्या वर्गांच्या बेरजेबरोबर असते.",
      semi: "PS 2 Q9: Prove sum of squares of diagonals of a parallelogram equals sum of squares of its sides.",
      en: "Prove that the sum of the squares of the diagonals of a parallelogram equals the sum of the squares of its sides.",
    },
    statementLatex: "\\text{In } \\square ABCD,\\; \\text{diagonals bisect at } M \\;\\&\\; AB=CD,\\; BC=AD",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABC मध्ये BM मध्यगा (AM = MC = AC/2): AB² + BC² = 2BM² + 2AM².",
          semi: "Step 1: Apollonius in △ABC with median BM: AB² + BC² = 2(BD/2)² + 2(AC/2)².",
          en: "By Apollonius in △ABC (median BM): AB² + BC² = ½ BD² + ½ AC².",
        },
        latex: "AB^2 + BC^2 = \\frac{BD^2}{2} + \\frac{AC^2}{2}",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही बाजूंस 2 ने गुणून CD=AB व DA=BC ठेवल्यास AC² + BD² = AB² + BC² + CD² + DA² सिद्ध!",
          semi: "Step 2: Multiply by 2 and use opposite sides equal ⇒ AC² + BD² = ∑4 Sides²!",
          en: "Multiplying by 2 (with AB=CD, BC=DA): AC² + BD² = AB² + BC² + CD² + DA².",
        },
        latex: "AC^2 + BD^2 = AB^2 + BC^2 + CD^2 + DA^2",
      },
    ],
    answerLatex: "\\text{Proved: } AC^2 + BD^2 = \\sum \\text{Sides}^2",
  },
  {
    id: "ps2-q10",
    code: "Q10",
    category: "q7_13",
    marks: 3,
    presetMode: "median-rights",
    prompt: {
      mr: "संकीर्ण 2 Q10: प्रणाली आणि प्रसाद एकाच ठिकाणावरून पूर्व व उत्तर दिशेला सारख्या वेगाने निघाले. २ तासांनंतर अंतर 15√2 किमी असेल तर ताशी वेग काढा.",
      semi: "PS 2 Q10: East & North equal speed v, after 2 hrs distance = 15√2 km → Speed?",
      en: "Pranali and Prasad walked East and North at the same speed. After 2 hrs they were 15√2 km apart. Find speed/hr.",
    },
    statementLatex: "\\text{In } 2\\text{ hrs, each walks } 2v\\text{ km at } 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: (2v)² + (2v)² = (15√2)² ⇒ 8v² = 450 (किंवा 2×(2v)² = 2×225 ⇒ 2v = 15).",
          semi: "Step 1: (2v)² + (2v)² = (15√2)² ⇒ 2(2v)² = 2(15²) ⇒ 2v = 15.",
          en: "By Pythagoras: (2v)² + (2v)² = (15√2)² ⇒ 2(2v)² = 2 × 225 ⇒ 2v = 15.",
        },
        latex: "2(2v)^2 = (15\\sqrt{2})^2 \\implies 2v = 15 \\implies v = 7.5\\text{ km/hr}",
      },
    ],
    answerLatex: "\\text{Speed} = 7.5\\text{ km/hr}",
  },
  {
    id: "ps2-q11",
    code: "Q11★",
    category: "q7_13",
    marks: 4,
    presetMode: "median-rights",
    prompt: {
      mr: "संकीर्ण 2 Q11★ (Fig. 2.32): △ABC मध्ये ∠BAC = 90°, रेख BL व CM मध्यगा आहेत तर सिद्ध करा 4(BL² + CM²) = 5 BC².",
      semi: "PS 2 Q11★ (4 Marks HOTS): ∠BAC = 90°, medians BL & CM ⇒ Prove 4(BL² + CM²) = 5 BC².",
      en: "In Fig. 2.32, ∠BAC = 90° and seg BL, seg CM are medians of △ABC. Prove 4(BL² + CM²) = 5 BC².",
    },
    statementLatex: "AL = \\frac{AC}{2},\\; AM = \\frac{AB}{2},\\; \\angle A = 90^\\circ",
    steps: [
      {
        hint: {
          mr: "पायरी १: △BAL व △CAM मध्ये पायथागोरस: BL² = AB² + (AC/2)² आणि CM² = AC² + (AB/2)².",
          semi: "Step 1: In right △BAL and △CAM: BL² = AB² + ¼AC² and CM² = AC² + ¼AB².",
          en: "In right △BAL: BL² = AB² + AL² = AB² + ¼AC². In right △CAM: CM² = AC² + ¼AB².",
        },
        latex: "4BL^2 = 4AB^2 + AC^2,\\qquad 4CM^2 = 4AC^2 + AB^2",
      },
      {
        hint: {
          mr: "पायरी २: दोन्हीची बेरीज करून AB² + AC² = BC² ठेवल्यास 4(BL² + CM²) = 5(AB²+AC²) = 5BC² सिद्ध!",
          semi: "Step 2: Add both equations and substitute AB² + AC² = BC² ⇒ 4(BL² + CM²) = 5 BC²!",
          en: "Adding: 4(BL² + CM²) = 5(AB² + AC²) = 5BC².",
        },
        latex: "4(BL^2 + CM^2) = 5(AB^2 + AC^2) = 5BC^2",
      },
    ],
    answerLatex: "\\text{Proved: } 4(BL^2 + CM^2) = 5BC^2",
  },
  {
    id: "ps2-q12",
    code: "Q12",
    category: "q7_13",
    marks: 3,
    presetMode: "centroid-21",
    prompt: {
      mr: "संकीर्ण 2 Q12: समांतरभुज चौकोनाच्या लगतच्या दोन बाजूंच्या वर्गांची बेरीज 130 चौसेमी व एक कर्ण 14 सेमी तर दुसरा कर्ण काढा.",
      semi: "PS 2 Q12: Sum of squares of adjacent sides of parallelogram = 130, d₁ = 14 → Find d₂.",
      en: "Sum of squares of adjacent sides of a parallelogram is 130 sq.cm; one diagonal is 14 cm. Find the other diagonal.",
    },
    statementLatex: "AB^2 + BC^2 = 130,\\; d_1 = 14 \\implies \\text{half } d_1 = 7",
    steps: [
      {
        hint: {
          mr: "पायरी १: 2(AB² + BC²) = d₁² + d₂² वरून 2(130) = 14² + d₂² ⇒ 260 = 196 + d₂²!",
          semi: "Step 1: Parallelogram diagonal law: 2(130) = 14² + d₂² ⇒ 260 = 196 + d₂².",
          en: "By parallelogram property: 2(AB²+BC²) = d₁²+d₂² ⇒ 260 = 196 + d₂².",
        },
        latex: "d_2^2 = 260 - 196 = 64 \\implies d_2 = 8\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Other diagonal} = 8\\text{ cm}",
  },
  {
    id: "ps2-q13",
    code: "Q13",
    category: "q7_13",
    marks: 3,
    presetMode: "centroid-21",
    prompt: {
      mr: "संकीर्ण 2 Q13 (Fig. 2.33): △ABC मध्ये AD ⊥ BC आणि DB = 3CD तर सिद्ध करा 2AB² = 2AC² + BC².",
      semi: "PS 2 Q13 (Fig. 2.33): AD ⊥ BC, DB = 3CD ⇒ Prove 2AB² = 2AC² + BC².",
      en: "In Fig. 2.33, AD ⊥ BC and DB = 3CD. Prove that 2AB² = 2AC² + BC².",
    },
    statementLatex: "BC = CD + 3CD = 4CD \\implies CD = \\frac{BC}{4},\\; DB = \\frac{3BC}{4}",
    steps: [
      {
        hint: {
          mr: "पायरी १: पायथागोरसने AB² − AC² = BD² − CD² = (3BC/4)² − (BC/4)² = (9−1)/16 BC² = ½ BC².",
          semi: "Step 1: AB² − AC² = BD² − CD² = (9/16 − 1/16)BC² = ½ BC².",
          en: "Subtracting right triangles: AB² − AC² = DB² − CD² = (9/16 − 1/16)BC² = ½ BC².",
        },
        latex: "AB^2 - AC^2 = \\frac{8}{16}BC^2 = \\frac{1}{2}BC^2",
      },
      {
        hint: {
          mr: "पायरी २: 2 ने गुणून 2AB² − 2AC² = BC² ⇒ 2AB² = 2AC² + BC² सिद्ध!",
          semi: "Step 2: Multiply by 2 ⇒ 2AB² = 2AC² + BC²!",
          en: "Multiply by 2: 2AB² = 2AC² + BC².",
        },
        latex: "2AB^2 = 2AC^2 + BC^2",
      },
    ],
    answerLatex: "\\text{Proved: } 2AB^2 = 2AC^2 + BC^2",
  },

  // ================= CATEGORY 3: Q14★–Q18 =================
  {
    id: "ps2-q14",
    code: "Q14★",
    category: "q14_18",
    marks: 3,
    presetMode: "centroid-21",
    prompt: {
      mr: "संकीर्ण 2 Q14★: समद्विभुज त्रिकोणात एकरूप बाजू 13 सेमी व पाया 10 सेमी तर मध्यगासंपातापासून (Centroid) पायासमोरच्या शिरोबिंदूपर्यंतचे अंतर काढा.",
      semi: "PS 2 Q14★ (HOTS): Isosceles sides 13 cm, base 10 cm → Distance from vertex to centroid?",
      en: "In an isosceles triangle with congruent sides 13 cm and base 10 cm, find the distance between apex and centroid.",
    },
    statementLatex: "\\text{Altitude/Median } AD: BD = \\frac{10}{2} = 5\\text{ cm},\\; AB = 13\\text{ cm}",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ABD मध्ये उंची (मध्यगा) AD = √(13² − 5²) = √144 = 12 सेमी.",
          semi: "Step 1: Altitude/Median AD = √(13² − 5²) = 12 cm.",
          en: "In right △ABD: AD = √(13² − 5²) = 12 cm (median = altitude in isosceles △).",
        },
        latex: "AD = \\sqrt{169 - 25} = 12\\text{ cm}",
      },
      {
        hint: {
          mr: "पायरी २: मध्यगासंपात बिंदू G मध्यगेस 2:1 प्रमाणात विभागतो ⇒ AG = (2/3) × 12 = 8 सेमी!",
          semi: "Step 2: Centroid G divides median 2:1 from apex ⇒ AG = (2/3) × 12 = 8 cm!",
          en: "Centroid G divides AD in 2:1 from apex ⇒ AG = (2/3) × 12 = 8 cm.",
        },
        latex: "AG = \\frac{2}{3} \\times 12 = 8\\text{ cm}",
      },
    ],
    answerLatex: "\\text{Distance } AG = 8\\text{ cm}",
  },
  {
    id: "ps2-q15",
    code: "Q15",
    category: "q14_18",
    marks: 4,
    presetMode: "trapezium-15",
    prompt: {
      mr: "संकीर्ण 2 Q15 (Fig. 2.34): समलंब चौकोन ABCD मध्ये AB || DC, BD ⊥ AD, AC ⊥ BC. जर AD = 15, BC = 15, AB = 25 तर A(□ABCD) काढा.",
      semi: "PS 2 Q15 (4 Marks): Trapezium ABCD, AD=BC=15, AB=25, BD⊥AD, AC⊥BC → Area?",
      en: "In trapezium ABCD (AB || DC), BD ⊥ AD, AC ⊥ BC, AD = 15, BC = 15, AB = 25. Find A(□ABCD).",
    },
    statementLatex: "\\triangle ADB: \\angle D = 90^\\circ,\\; AD = 15,\\; AB = 25",
    steps: [
      {
        hint: {
          mr: "पायरी १: △ADB मध्ये कर्ण AB = 25, AD = 15 ⇒ BD = √(625 − 225) = 20. तसेच क्षेत्रफळावरून उंची DM = (15×20)/25 = 12!",
          semi: "Step 1: BD = 20; equating area ½·AD·BD = ½·AB·DM gives height DM = (15×20)/25 = 12!",
          en: "In right △ADB: BD = √(25²−15²) = 20. Area equality ½(15)(20) = ½(25)(h) ⇒ h = 12.",
        },
        latex: "BD = 20,\\qquad h = \\frac{15 \\times 20}{25} = 12",
      },
      {
        hint: {
          mr: "पायरी २: दोन्ही बाजूंस AM = BN = √(15² − 12²) = 9 ⇒ वरची बाजू DC = 25 − 9 − 9 = 7! म्हणून क्षेत्रफळ = ½(25+7)×12 = 192!",
          semi: "Step 2: AM = BN = √(225−144) = 9 ⇒ DC = 25−18 = 7 ⇒ Area = ½(25+7)×12 = 192 sq.units!",
          en: "AM = BN = √(15²−12²) = 9 ⇒ DC = 25 − 18 = 7 ⇒ Area = ½(25 + 7) × 12 = 192 sq.units.",
        },
        latex: "DC = 7 \\implies A(\\square ABCD) = \\frac{1}{2}(25 + 7)\\times 12 = 192\\text{ sq.units}",
      },
    ],
    answerLatex: "A(\\square ABCD) = 192\\text{ sq.units}",
  },
  {
    id: "ps2-q16",
    code: "Q16★",
    category: "q14_18",
    marks: 4,
    presetMode: "equilateral-13",
    prompt: {
      mr: "संकीर्ण 2 Q16★ (Fig. 2.35): समभुज △PQR मध्ये QS = (1/3)QR तर सिद्ध करा 9 PS² = 7 PQ².",
      semi: "PS 2 Q16★ (4 Marks HOTS): Equilateral △PQR, QS = (1/3)QR ⇒ Prove 9 PS² = 7 PQ².",
      en: "In Fig. 2.35, △PQR is equilateral and QS = (1/3)QR. Prove that 9 PS² = 7 PQ².",
    },
    statementLatex: "\\text{Draw } PT \\perp QR \\implies QT = \\frac{1}{2}QR,\\; PT = \\frac{\\sqrt{3}}{2}QR",
    steps: [
      {
        hint: {
          mr: "पायरी १: ST = QT − QS = (1/2)QR − (1/3)QR = (1/6)QR.",
          semi: "Step 1: ST = QT − QS = ½QR − ⅓QR = QR/6.",
          en: "ST = QT − QS = (1/2 − 1/3)QR = QR/6.",
        },
        latex: "ST = \\frac{QR}{6},\\qquad PT = \\frac{\\sqrt{3}}{2}QR",
      },
      {
        hint: {
          mr: "पायरी २: △PST मध्ये PS² = PT² + ST² = (3/4 + 1/36)PQ² = (28/36)PQ² = (7/9)PQ² ⇒ 9PS² = 7PQ² सिद्ध!",
          semi: "Step 2: PS² = (3/4 + 1/36)PQ² = (7/9)PQ² ⇒ 9PS² = 7PQ²!",
          en: "PS² = (3/4 + 1/36)PQ² = (28/36)PQ² = (7/9)PQ² ⇒ 9 PS² = 7 PQ².",
        },
        latex: "PS^2 = \\frac{27+1}{36}PQ^2 = \\frac{7}{9}PQ^2 \\implies 9PS^2 = 7PQ^2",
      },
    ],
    answerLatex: "\\text{Proved: } 9PS^2 = 7PQ^2",
  },
  {
    id: "ps2-q17",
    code: "Q17★",
    category: "q14_18",
    marks: 3,
    presetMode: "centroid-21",
    prompt: {
      mr: "संकीर्ण 2 Q17★: रेख PM ही △PQR ची मध्यगा आहे. PQ = 40, PR = 42, PM = 29 तर QR काढा.",
      semi: "PS 2 Q17★ (HOTS): Median PM = 29, PQ = 40, PR = 42 → Find QR.",
      en: "Seg PM is median of △PQR. If PQ = 40, PR = 42, PM = 29, find QR.",
    },
    statementLatex: "PQ^2 + PR^2 = 2PM^2 + 2QM^2",
    steps: [
      {
        hint: {
          mr: "पायरी १: 40² + 42² = 2(29²) + 2QM² ⇒ 1600 + 1764 = 1682 + 2QM² ⇒ 2QM² = 1682.",
          semi: "Step 1: 3364 = 1682 + 2QM² ⇒ 2QM² = 1682 ⇒ QM² = 841.",
          en: "1600 + 1764 = 2(841) + 2QM² ⇒ 3364 − 1682 = 2QM² ⇒ QM² = 841.",
        },
        latex: "QM = \\sqrt{841} = 29 \\implies QR = 2 \\times 29 = 58",
      },
    ],
    answerLatex: "QR = 58",
  },
  {
    id: "ps2-q18",
    code: "Q18",
    category: "q14_18",
    marks: 3,
    presetMode: "centroid-21",
    prompt: {
      mr: "संकीर्ण 2 Q18: रेख AM ही △ABC ची मध्यगा आहे. AB = 22, AC = 34, BC = 24 तर AM काढा.",
      semi: "PS 2 Q18: Median AM, AB = 22, AC = 34, BC = 24 → Find AM.",
      en: "Seg AM is median of △ABC. If AB = 22, AC = 34, BC = 24, find AM.",
    },
    statementLatex: "BM = \\frac{24}{2} = 12,\\; 22^2 + 34^2 = 2AM^2 + 2(12^2)",
    steps: [
      {
        hint: {
          mr: "पायरी १: 484 + 1156 = 1640 = 2AM² + 288 ⇒ 2AM² = 1352 ⇒ AM² = 676 ⇒ AM = 26!",
          semi: "Step 1: 1640 − 288 = 1352 = 2AM² ⇒ AM² = 676 ⇒ AM = 26!",
          en: "484 + 1156 = 2AM² + 288 ⇒ 2AM² = 1352 ⇒ AM² = 676 ⇒ AM = 26.",
        },
        latex: "AM^2 = \\frac{1352}{2} = 676 \\implies AM = 26",
      },
    ],
    answerLatex: "AM = 26",
  },
];

// ALL 8 OFFICIAL PROBLEM SET 2 MCQs (Pages 43–44)
export const PYTHAGORAS_M4_QUIZ: TrigQuizQuestion[] = [
  {
    id: "pyth4-q1",
    question: {
      mr: "खालीलपैकी कोणते पायथागोरसचे त्रिकुट आहे? (संकीर्ण २ Q1(1))",
      semi: "PS 2 Q1(1): Which of the following is the Pythagorean triplet?",
      en: "PS 2 Q1(1): Out of the following which is the Pythagorean triplet?",
    },
    options: [
      { label: "(1, 5, 10)", correct: false },
      { label: "(3, 4, 5)", correct: true },
      { label: "(2, 2, 2)", correct: false },
      { label: "(5, 5, 2)", correct: false },
    ],
    explanation: {
      mr: "3² + 4² = 9 + 16 = 25 = 5²!",
      semi: "3² + 4² = 25 = 5²!",
      en: "3² + 4² = 9 + 16 = 25 = 5².",
    },
    explanationLatex: "3^2 + 4^2 = 25 = 5^2",
  },
  {
    id: "pyth4-q2",
    question: {
      mr: "काटकोन त्रिकोणात काटकोन करणाऱ्या बाजूंच्या वर्गांची बेरीज 169 असेल तर कर्णाची लांबी किती? (Q1(2))",
      semi: "PS 2 Q1(2): Sum of squares of right legs = 169 → Hypotenuse?",
      en: "PS 2 Q1(2): Sum of squares of right-angle legs is 169. Length of hypotenuse:",
    },
    options: [
      { label: "15", correct: false },
      { label: "13", correct: true },
      { label: "5", correct: false },
      { label: "12", correct: false },
    ],
    explanation: {
      mr: "√169 = 13!",
      semi: "Hypotenuse = √169 = 13!",
      en: "Hypotenuse = √169 = 13.",
    },
    explanationLatex: "\\sqrt{169} = 13",
  },
  {
    id: "pyth4-q3",
    question: {
      mr: "खालीलपैकी कोणत्या तारखेतील संख्या हे पायथागोरसचे त्रिकुट आहे? (Q1(3))",
      semi: "PS 2 Q1(3): Out of these dates, which is a Pythagorean triplet?",
      en: "PS 2 Q1(3): Out of the dates given below which constitutes a Pythagorean triplet?",
    },
    options: [
      { label: "15/08/17", correct: true },
      { label: "16/08/16", correct: false },
      { label: "3/5/17", correct: false },
      { label: "4/9/15", correct: false },
    ],
    explanation: {
      mr: "8² + 15² = 64 + 225 = 289 = 17²!",
      semi: "(8, 15, 17): 64 + 225 = 289 = 17²!",
      en: "8² + 15² = 64 + 225 = 289 = 17².",
    },
    explanationLatex: "8^2 + 15^2 = 17^2",
  },
  {
    id: "pyth4-q4",
    question: {
      mr: "a, b, c बाजू असलेल्या त्रिकोणात a² + b² = c² असेल तर तो कोणत्या प्रकारचा त्रिकोण? (Q1(4))",
      semi: "PS 2 Q1(4): If a² + b² = c², name the type of triangle:",
      en: "PS 2 Q1(4): If a, b, c are sides and a² + b² = c², name type of triangle:",
    },
    options: [
      { label: "Obtuse angled", correct: false },
      { label: "Acute angled", correct: false },
      { label: "Right angled", correct: true },
      { label: "Equilateral", correct: false },
    ],
    explanation: {
      mr: "पायथागोरस प्रमेयाच्या व्यत्यासावरून तो काटकोन त्रिकोण आहे!",
      semi: "Converse of Pythagoras ⇒ Right angled triangle!",
      en: "Right-angled triangle (by Converse of Pythagoras Theorem).",
    },
    explanationLatex: "a^2 + b^2 = c^2 \\implies \\text{Right-angled triangle}",
  },
  {
    id: "pyth4-q5",
    question: {
      mr: "एका चौरसाचा कर्ण 10√2 सेमी असल्यास त्याची परिमिती किती असेल? (Q1(5))",
      semi: "PS 2 Q1(5): Diagonal of a square is 10√2 cm → Perimeter?",
      en: "PS 2 Q1(5): Find perimeter of a square if its diagonal is 10√2 cm:",
    },
    options: [
      { label: "10 cm", correct: false },
      { label: "40√2 cm", correct: false },
      { label: "20 cm", correct: false },
      { label: "40 cm", correct: true },
    ],
    explanation: {
      mr: "बाजू = 10 सेमी ⇒ परिमिती = 4 × 10 = 40 सेमी!",
      semi: "Side = 10 cm ⇒ Perimeter = 40 cm!",
      en: "Side = 10 cm ⇒ Perimeter = 4 × 10 = 40 cm.",
    },
    explanationLatex: "4 \\times \\frac{10\\sqrt{2}}{\\sqrt{2}} = 40\\text{ cm}",
  },
  {
    id: "pyth4-q6",
    question: {
      mr: "कर्णावरील शिरोलंबामुळे कर्णाचे 4 सेमी व 9 सेमी असे भाग होतात तर शिरोलंबाची लांबी किती? (Q1(6))",
      semi: "PS 2 Q1(6): Altitude divides hypotenuse into 4 cm and 9 cm → Length of altitude?",
      en: "PS 2 Q1(6): Altitude on hypotenuse divides it into 4 cm and 9 cm. Altitude =",
    },
    options: [
      { label: "9 cm", correct: false },
      { label: "4 cm", correct: false },
      { label: "6 cm", correct: true },
      { label: "2√6 cm", latex: "2\\sqrt{6}\\text{ cm}", correct: false },
    ],
    explanation: {
      mr: "भूमितीमध्य √(4×9) = √36 = 6 सेमी!",
      semi: "Geometric mean = √(4 × 9) = 6 cm!",
      en: "h = √(4 × 9) = 6 cm.",
    },
    explanationLatex: "\\sqrt{4 \\times 9} = 6\\text{ cm}",
  },
  {
    id: "pyth4-q7",
    question: {
      mr: "काटकोन करणाऱ्या बाजू 24 सेमी व 18 सेमी असतील तर कर्णाची लांबी किती असेल? (Q1(7))",
      semi: "PS 2 Q1(7): Height 24 cm and base 18 cm → Hypotenuse?",
      en: "PS 2 Q1(7): Height and base of a right triangle are 24 cm and 18 cm. Hypotenuse =",
    },
    options: [
      { label: "24 cm", correct: false },
      { label: "30 cm", correct: true },
      { label: "15 cm", correct: false },
      { label: "18 cm", correct: false },
    ],
    explanation: {
      mr: "√(24² + 18²) = √900 = 30 सेमी!",
      semi: "√(576 + 324) = √900 = 30 cm!",
      en: "√(24² + 18²) = √900 = 30 cm.",
    },
    explanationLatex: "\\sqrt{24^2 + 18^2} = 30\\text{ cm}",
  },
  {
    id: "pyth4-q8",
    question: {
      mr: "△ABC मध्ये AB = 6√3, AC = 12, BC = 6 सेमी तर ∠A चे माप किती? (Q1(8))",
      semi: "PS 2 Q1(8): AB = 6√3, AC = 12, BC = 6 → ∠A = ?",
      en: "PS 2 Q1(8): In △ABC, AB = 6√3 cm, AC = 12 cm, BC = 6 cm. Measure of ∠A:",
    },
    options: [
      { label: "30°", correct: true },
      { label: "60°", correct: false },
      { label: "90°", correct: false },
      { label: "45°", correct: false },
    ],
    explanation: {
      mr: "∠B = 90° व BC = ½ AC (6 = ½ × 12) म्हणून BC समोरील कोन ∠A = 30°!",
      semi: "BC = ½ AC ⇒ Converse of 30°-60°-90° gives ∠A = 30°!",
      en: "∠B = 90° and BC = ½ AC ⇒ opposite angle ∠A = 30°.",
    },
    explanationLatex: "BC = \\frac{1}{2}AC \\implies \\angle A = 30^\\circ",
  },
];
