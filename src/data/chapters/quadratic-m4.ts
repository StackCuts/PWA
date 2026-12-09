import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "@/data/chapters/trigonometry";

export type Alg2M4Mode =
  | "kandachal"
  | "train-speed"
  | "trapezium"
  | "dual-taps";

export interface Alg2M4Problem {
  id: string;
  code: string;
  category: "set26a" | "set26b" | "ps2";
  marks: number;
  presetMode: Alg2M4Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: {
    hint: LocalizedText;
    latex: string;
  }[];
  answerLatex: string;
}

export const ALG2_M4_CONCEPTS: (ConceptStep & {
  linkedMode?: Alg2M4Mode;
})[] = [
  {
    id: "geom-pyth-word",
    linkedMode: "kandachal",
    title: {
      mr: "१. भूमिती व पायथागोरसची शाब्दिक उदाहरणे (कांदाचाळ पान ५०)",
      semi: "1. Geometry & Pythagoras Word Equations (Kandachal p. 50)",
      en: "1. Translating Rectangular & Right-Triangle Geometry into Quadratics",
    },
    body: {
      mr: "शाब्दिक उदाहरणात लहान बाजू x मानून उरलेल्या बाजू x मध्ये लिहा (उदा. तिवसा कांदाचाळ: रुंदी x, लांबी x+7, कर्ण x+8). पायथागोरस प्रमेयाने x² + (x+7)² = (x+8)² मांडल्यावर x² − 2x − 15 = 0 मिळते; लांबी ऋण नसल्याने x = -3 नाकारून x = 5 मी (लांबी 12 मी) ठरते!",
      semi: "Assign breadth = x, length = x+7, diagonal = x+8. Applying Pythagoras gives x² + (x+7)² = (x+8)² ⇒ x² − 2x − 15 = 0 ⇒ x = 5 (reject -3 since length > 0!).",
      en: "Model sides in one variable x, apply area or Pythagoras, solve, and discard impossible negative values.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}x^2 + (x+7)^2 = (x+8)^2 \\\\ \\implies x^2 - 2x - 15 = 0 \\\\ x = 5\\;\\text{m},\\;\\text{Len} = 12\\;\\text{m}\\;(x\\neq -3)\\end{gathered}",
      },
    ],
  },
  {
    id: "speed-time-models",
    linkedMode: "train-speed",
    title: {
      mr: "२. वेग, अंतर व वेळेतील फरक — आगगाडी व बोट (पान ५१, 2.6 Q7★)",
      semi: "2. Speed–Distance–Time Models: 360 km Train & River Boat (p. 51)",
      en: "2. Setting Up Time-Difference Equations for Uniform Speed & Streams",
    },
    body: {
      mr: "वेग वाढवल्यास वेळ कमी लागते! म्हणून नेहमी 'मोठा वेळ − लहान वेळ = फरक' अशी मांडणी करा: 360/x − 360/(x+5) = 48/60 तास (मिनिटांचे तासांत रूपांतर विसरू नका!). प्रवाहाच्या उदाहरणात प्रवाहाबरोबर वेग (12+x) तर विरुद्ध (12−x) घ्या.",
      semi: "Convert minutes to hours (48 min = 48/60 = 4/5 hr)! Always write Slower Time − Faster Time = Time Saved: 360/x − 360/(x+5) = 4/5 ⇒ x² + 5x − 2250 = 0 ⇒ x = 45 km/h.",
      en: "Write Slower Time − Faster Time = Δt in matching hours; downstream speed is b + w and upstream is b − w.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}\\frac{360}{x} - \\frac{360}{x+5} = \\frac{48}{60} \\\\ \\implies x^2 + 5x - 2250 = 0 \\\\ x = 45\\;\\text{km/h}\\;(x\\neq -50)\\end{gathered}",
      },
    ],
  },
  {
    id: "work-rate-trapezium",
    linkedMode: "dual-taps",
    title: {
      mr: "३. काम-दर (नळ व मजूर) आणि समलंब चौकोन क्षेत्रफळ (2.6 Q8★, Q10★, PS2 Q15★)",
      semi: "3. Work-Rate Fractions (1/x + 1/(x+k)) & Trapezium Area Formula",
      en: "3. Combined Work Rates & Trapezium Area Quadratics",
    },
    body: {
      mr: "जर एकट्याला पूर्ण काम/टाकी भरण्यास x तास लागतात, तर 1 तासाचे काम = 1/x! म्हणून दोन नळ मिळून 2 तासांत टाकी भरत असतील तर 1/x + 1/(x+3) = 1/2. तसेच समलंब चौकोनात A(□ABCD) = ½ × (समांतर बाजूंची बेरीज) × उंची वापरून 33 = ½(x + 2x+1)(x−4) मांडा.",
      semi: "If one tap takes x hrs alone, its 1-hour rate is 1/x! Together filling in 2 hrs means 1/x + 1/(x+3) = 1/2. For Trapezium ABCD, Area = ½(AB + CD) × height.",
      en: "Add per-hour (or per-day) reciprocals 1/x + 1/y = 1/T_together for shared work problems.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}\\frac{1}{x} + \\frac{1}{x+3} = \\frac{1}{2} \\\\ \\text{Area} = \\tfrac{1}{2}(AB+CD)\\times h\\end{gathered}",
      },
    ],
  },
  {
    id: "domain-discard-rules",
    linkedMode: "trapezium",
    title: {
      mr: "४. अयोग्य मुळे नाकारणे व स्टार प्रश्न तपासणी (a ≠ 0, ऋण लांबी/वय/संख्या)",
      semi: "4. Checking Real-World Domains & Quadratic Validity (a ≠ 0)",
      en: "4. Filtering Valid Solutions & Problem Set 2 Star Mastery",
    },
    body: {
      mr: "उकल आल्यानंतर मूळ अटी तपासा: (१) वय, लांबी, वेग, विद्यार्थी किंवा नैसर्गिक संख्या कधीही ऋण वा अपूर्णांक असू शकत नाहीत (उदा. x = -10/3 नाकारणे); (२) समलंब चौकोनात उंची (x − 4) > 0 असणे आवश्यक आहे; (३) (m − 12)x²... सारख्या प्रश्नात m = 12 ला x² नष्ट होत असल्याने ते उत्तर बाद होते!",
      semi: "Verify every answer against physical & algebraic bounds: reject negative length/speed/students, ensure height (x−4) > 0, and reject m = 12 in (m−12)x² + ... = 0!",
      en: "Always substitute back into word constraints and ensure leading coefficient stays non-zero.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}\\text{Length, Age, Speed} > 0 \\\\ (m-12)x^2+\\dots=0 \\implies m \\neq 12\\end{gathered}",
      },
    ],
  },
];

export const ALG2_M4_PROBLEMS: Alg2M4Problem[] = [
  // ================= TEXTBOOK EXS + SET 2.6 Q1–Q5 =================
  {
    id: "ex-kandachal-train",
    code: "pp.50–51 Ex(1–2)",
    category: "set26a",
    marks: 4,
    presetMode: "kandachal",
    prompt: {
      mr: "पान ५०–५१ सोडवलेली उदा.: (1) तिवसा कांदाचाळ (लांबी x+7, कर्ण x+8); (2) 360 किमी आगगाडी (वेग +5 ⇒ 48 मिनिटे कमी).",
      semi: "Pages 50–51 Textbook Ex(1)–(2): Kandachal Onion Storehouse & 360 km Train Speed.",
      en: "Solve both classic textbook application examples (Kandachal & Train Speed).",
    },
    statementLatex:
      "\\begin{gathered}\\text{Ex(1): }x^2+(x+7)^2=(x+8)^2 \\\\ \\text{Ex(2): }\\tfrac{360}{x}-\\tfrac{360}{x+5}=\\tfrac{48}{60}\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Ex(1): 2x²+14x+49 = x²+16x+64 ⇒ x²−2x−15=0 ⇒ (x−5)(x+3)=0 ⇒ रुंदी x = 5 मी, लांबी 12 मी!",
          semi: "Ex(1): x²−2x−15=0 ⇒ (x−5)(x+3)=0 ⇒ Breadth 5m, Length 12m (x ≠ -3)!",
          en: "Ex(1) solves to x = 5m (Breadth), Length = 12m.",
        },
        latex: "(x-5)(x+3)=0 \\implies x=5,\\;\\text{Len}=12\\;\\text{m}",
      },
      {
        hint: {
          mr: "Ex(2): 360 ने भागून 5/[x(x+5)] = 1/450 ⇒ x²+5x−2250=0 ⇒ (x+50)(x−45)=0 ⇒ सुरुवातीचा वेग 45 किमी/तास!",
          semi: "Ex(2): x²+5x−2250=0 ⇒ (x+50)(x−45)=0 ⇒ Initial speed = 45 km/h (x ≠ -50)!",
          en: "Ex(2) yields (x+50)(x−45)=0, so initial train speed is 45 km/h.",
        },
        latex: "(x+50)(x-45)=0 \\implies x=45\\;\\text{km/h}",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Ex(1): }5\\;\\text{m},\\;12\\;\\text{m} \\\\ \\text{Ex(2): }45\\;\\text{km/h}\\end{gathered}",
  },
  {
    id: "ps26-q1-q2",
    code: "2.6 • Q1 & Q2",
    category: "set26a",
    marks: 3,
    presetMode: "kandachal",
    prompt: {
      mr: "सरावसंच 2.6 Q1 (प्रगतीचे आजचे वय) व Q2 (दोन क्रमागत सम नैसर्गिक संख्यांच्या वर्गांची बेरीज 244).",
      semi: "Set 2.6 Q1 (Pragati's present age) & Q2 (2 consecutive natural even numbers sum of squares = 244).",
      en: "Solve Set 2.6 Q1 (Ages) and Q2 (Consecutive even natural numbers).",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q1: }(x-2)(x+3)=84 \\\\ \\text{Q2: }x^2+(x+2)^2=244\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q1: x²+x−6=84 ⇒ x²+x−90=0 ⇒ (x+10)(x−9)=0 ⇒ वय ऋण नसते, म्हणून प्रगतीचे वय = 9 वर्षे!",
          semi: "Q1: x²+x−90=0 ⇒ (x+10)(x−9)=0 ⇒ Pragati = 9 years (x ≠ -10)!",
          en: "Q1 gives x = 9 years.",
        },
        latex: "x^2+x-90=0 \\implies (x+10)(x-9)=0 \\implies x=9",
      },
      {
        hint: {
          mr: "Q2: 2x²+4x+4=244 ⇒ ÷2: x²+2x−120=0 ⇒ (x+12)(x−10)=0 ⇒ सम संख्या = 10 व 12!",
          semi: "Q2: x²+2x−120=0 ⇒ (x+12)(x−10)=0 ⇒ Even numbers = 10 & 12 (reject -12)!",
          en: "Q2 gives consecutive natural even numbers 10 and 12.",
        },
        latex: "x^2+2x-120=0 \\implies x=10,\\;x+2=12",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q1: }9\\text{ years} \\\\ \\text{Q2: }10\\text{ and }12\\end{gathered}",
  },
  {
    id: "ps26-q3-act",
    code: "2.6 • Q3 Act.",
    category: "set26a",
    marks: 3,
    presetMode: "kandachal",
    prompt: {
      mr: "सरावसंच 2.6 Q3 (प्रवाहआकृती): मधुसूदन यांच्या संत्र्याबागेत 150 झाडे; आडव्या रांगेतील झाडे उभ्यापेक्षा 5 अधिक.",
      semi: "Set 2.6 Q3 Flowchart: 150 orange trees; row has 5 more trees than column x.",
      en: "Complete the Set 2.6 Q3 orchard flowchart to find row and column tree counts.",
    },
    statementLatex: "x(x + 5) = 150",
    steps: [
      {
        hint: {
          mr: "उभ्या रांगेत = x, आडव्या रांगेत = [x + 5], एकूण झाडे = [x(x + 5) = 150] ⇒ x² + 5x − 150 = 0!",
          semi: "Col = x, Row = [x + 5], Total = [x(x+5) = 150] ⇒ Frame: x² + 5x − 150 = 0!",
          en: "Framing total trees gives x² + 5x − 150 = 0.",
        },
        latex:
          "\\begin{gathered}\\text{Row} = x+5 \\\\ x^2 + 5x - 150 = 0\\end{gathered}",
      },
      {
        hint: {
          mr: "(x + 15)(x − 10) = 0 ⇒ x = 10 (झाडांची संख्या ऋण नसते). उभ्या रांगेत = 10, आडव्या रांगेत = 15!",
          semi: "(x+15)(x−10)=0 ⇒ x = 10 trees per column, 15 trees per row!",
          en: "Col = 10 trees, Row = 15 trees.",
        },
        latex: "(x+15)(x-10)=0 \\implies \\text{Col}=10,\\;\\text{Row}=15",
      },
    ],
    answerLatex: "\\text{Column: }10,\\qquad \\text{Row: }15",
  },
  {
    id: "ps26-q4-q5",
    code: "2.6 • Q4 & Q5",
    category: "set26a",
    marks: 3,
    presetMode: "dual-taps",
    prompt: {
      mr: "सरावसंच 2.6 Q4 (विवेक व किशोरची वये) व Q5 (सुयशचे पहिल्या व दुसऱ्या चाचणीतील गुण).",
      semi: "Set 2.6 Q4 (Vivek is 5 yrs older than Kishor; sum of reciprocals = 1/6) & Q5 (Suyash marks).",
      en: "Solve Set 2.6 Q4 (Reciprocal ages) and Q5 (Test marks).",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q4: }\\tfrac{1}{x}+\\tfrac{1}{x+5}=\\tfrac{1}{6} \\\\ \\text{Q5: }5(x+10)=x^2\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q4: (2x+5)/[x(x+5)] = 1/6 ⇒ x²+5x = 12x+30 ⇒ x²−7x−30=0 ⇒ (x−10)(x+3)=0 ⇒ किशोर = 10, विवेक = 15 वर्षे!",
          semi: "Q4: x²−7x−30=0 ⇒ (x−10)(x+3)=0 ⇒ Kishor = 10 yrs, Vivek = 15 yrs!",
          en: "Q4 gives Kishor = 10, Vivek = 15 years.",
        },
        latex: "x^2-7x-30=0 \\implies x=10,\\;x+5=15",
      },
      {
        hint: {
          mr: "Q5: x² − 5x − 50 = 0 ⇒ (x−10)(x+5)=0 ⇒ गुण ऋण नसतात म्हणून पहिल्या चाचणीत 10 गुण!",
          semi: "Q5: x² − 5x − 50 = 0 ⇒ (x−10)(x+5)=0 ⇒ Suyash scored 10 marks in first test!",
          en: "Q5 gives 10 marks in the first test.",
        },
        latex: "x^2-5x-50=0 \\implies (x-10)(x+5)=0 \\implies x=10",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q4: Kishor }10,\\;\\text{Vivek }15 \\\\ \\text{Q5: }10\\text{ marks}\\end{gathered}",
  },

  // ================= SET 2.6 STARRED Q6★–Q10★ =================
  {
    id: "ps26-q6-q7",
    code: "2.6 • Q6★ & Q7★",
    category: "set26b",
    marks: 4,
    presetMode: "train-speed",
    prompt: {
      mr: "सरावसंच 2.6 Q6★ (श्री. कासम मडकी व्यवसाय) व Q7★ (प्रतीक बोट: प्रवाहाचा वेग काढा).",
      semi: "Set 2.6 Q6★ (Mr. Kasam earthen pots, total ₹ 600) & Q7★ (Pratik boat 36 km upstream + return = 8 h).",
      en: "Solve starred Set 2.6 Q6★ (Production cost) and Q7★ (Stream speed).",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q6: }x(10x+40)=600 \\\\ \\text{Q7: }\\tfrac{36}{12-x}+\\tfrac{36}{12+x}=8\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q6: 10x²+40x−600=0 ÷10 ⇒ x²+4x−60=0 ⇒ (x+10)(x−6)=0 ⇒ दररोज 6 भांडी; प्रत्येकाचे मूल्य = 10(6)+40 = ₹ 100!",
          semi: "Q6: x²+4x−60=0 ⇒ (x+10)(x−6)=0 ⇒ 6 pots/day; cost = 10(6)+40 = ₹ 100 each!",
          en: "Q6 gives 6 pots/day at ₹ 100 per pot.",
        },
        latex: "x^2+4x-60=0 \\implies x=6,\\;\\text{Cost}=100",
      },
      {
        hint: {
          mr: "Q7: 36(12+x + 12−x)/(144−x²) = 8 ⇒ 36(24)/8 = 144 − x² ⇒ 108 = 144 − x² ⇒ x² = 36 ⇒ प्रवाह वेग x = 6 किमी/तास!",
          semi: "Q7: 36(24)/(144−x²) = 8 ⇒ 144 − x² = 108 ⇒ x² = 36 ⇒ Water current = 6 km/h!",
          en: "Q7 yields x² = 36, so water current speed is 6 km/h.",
        },
        latex: "144 - x^2 = 108 \\implies x^2 = 36 \\implies x = 6\\;\\text{km/h}",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q6: }6\\text{ pots},\\;\\text{Rs. }100 \\\\ \\text{Q7: }6\\;\\text{km/h}\\end{gathered}",
  },
  {
    id: "ps26-q8-q9",
    code: "2.6 • Q8★ & Q9★",
    category: "set26b",
    marks: 4,
    presetMode: "dual-taps",
    prompt: {
      mr: "सरावसंच 2.6 Q8★ (पिंटू व निशू काम) व Q9★ (भाज्य 460, भागाकार 5x+6, बाकी 1).",
      semi: "Set 2.6 Q8★ (Pintu takes 6 days more than Nishu; together 4 days) & Q9★ (460 = x(5x+6)+1).",
      en: "Solve starred Set 2.6 Q8★ (Work days) and Q9★ (Euclid division relation).",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q8: }\\tfrac{1}{x}+\\tfrac{1}{x+6}=\\tfrac{1}{4} \\\\ \\text{Q9: }460 = x(5x+6) + 1\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q8: (2x+6)/[x(x+6)] = 1/4 ⇒ x²+6x = 8x+24 ⇒ x²−2x−24=0 ⇒ (x−6)(x+4)=0 ⇒ निशू 6 दिवस व पिंटू 12 दिवस!",
          semi: "Q8: x²−2x−24=0 ⇒ (x−6)(x+4)=0 ⇒ Nishu = 6 days, Pintu = 12 days!",
          en: "Q8 gives Nishu = 6 days and Pintu = 12 days.",
        },
        latex: "x^2-2x-24=0 \\implies \\text{Nishu}=6,\\;\\text{Pintu}=12",
      },
      {
        hint: {
          mr: "Q9: 5x²+6x−459=0 (459×5=2295 = 51×45) ⇒ 5x²+51x−45x−459=0 ⇒ (5x+51)(x−9)=0 ⇒ भाजक 9, भागाकार = 5(9)+6 = 51!",
          semi: "Q9: 5x²+6x−459=0 ⇒ (5x+51)(x−9)=0 ⇒ Natural divisor = 9, Quotient = 51!",
          en: "Q9 solves to divisor = 9 and quotient = 51.",
        },
        latex: "(5x+51)(x-9)=0 \\implies x=9,\\;q=51",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q8: Nishu }6\\text{ d, Pintu }12\\text{ d} \\\\ \\text{Q9: Divisor }9,\\;\\text{Quot }51\\end{gathered}",
  },
  {
    id: "ps26-q10-trap",
    code: "2.6 • Q10★ Trap.",
    category: "set26b",
    marks: 4,
    presetMode: "trapezium",
    prompt: {
      mr: "सरावसंच 2.6 Q10★ (पान ५२–५३ कृती): समलंब □ABCD मध्ये AB || CD व क्षेत्रफळ 33 चौसेमी; सर्व बाजू काढा.",
      semi: "Set 2.6 Q10★ (pp. 52–53 Activity): Trapezium ABCD has Area = 33 cm²; fill boxes to find all sides.",
      en: "Complete the Set 2.6 Q10★ trapezium activity to find AB, CD, AD, BC.",
    },
    statementLatex:
      "\\begin{gathered}AB=x,\\;CD=2x+1 \\\\ h=x-4,\\;AD=BC=x-2 \\\\ \\text{Area}(\\square ABCD) = 33\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "33 = ½(x + 2x + 1)(x − 4) ⇒ [66] = (3x + 1)[x − 4] ⇒ 3x² − 11x − 70 = 0!",
          semi: "66 = (3x+1)(x−4) = 3x² − 11x − 4 ⇒ 3x² − [11x] − [70] = 0!",
          en: "Doubling 33 gives 66 = (3x+1)(x−4) ⇒ 3x² − 11x − 70 = 0.",
        },
        latex:
          "\\begin{gathered}66 = (3x+1)(x-4) \\\\ 3x^2 - 11x - 70 = 0\\end{gathered}",
      },
      {
        hint: {
          mr: "3x(x − 7) + 10(x − 7) = 0 ⇒ (3x + 10)(x − 7) = 0 ⇒ x = -10/3 (नाकारू) किंवा x = [7]! म्हणून AB = 7, CD = 15, AD = BC = 5 सेमी!",
          semi: "(3x+10)(x−7)=0 ⇒ x = 7 cm! AB = 7 cm, CD = 2(7)+1 = 15 cm, AD = BC = 7−2 = 5 cm!",
          en: "x = 7 cm yields AB = 7 cm, CD = 15 cm, and AD = BC = 5 cm.",
        },
        latex:
          "\\begin{gathered}(3x+10)(x-7)=0 \\implies x=7 \\\\ AB=7,\\;CD=15,\\;AD=BC=5\\end{gathered}",
      },
    ],
    answerLatex: "AB=7\\text{ cm},\\;CD=15\\text{ cm},\\;AD=BC=5\\text{ cm}",
  },

  // ================= PROBLEM SET 2 (Q2–Q15★, p. 54) =================
  {
    id: "ps2-q2-to-q4",
    code: "PS2 • Q2–Q4",
    category: "ps2",
    marks: 3,
    presetMode: "kandachal",
    prompt: {
      mr: "संकीर्ण 2 Q2 (वर्गसमीकरण ओळखा), Q3 (विवेचक काढा, करणी √5 सहित) व Q4 (मूळ -2 ⇒ k काढा).",
      semi: "PS 2 Q2(1–3), Q3(1–3) & Q4: Quadratic test, Discriminant Δ (with √5) & Root -2 in 2x²+kx−2=0.",
      en: "Solve Problem Set 2 Q2, Q3, and Q4 (page 54).",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q2(1) }m^2+2m+11=0 \\\\ \\text{Q2(2) }x^2-2x+5=x^2 \\\\ \\text{Q2(3) }(x+2)^2=2x^2 \\\\ \\text{Q3(1) }2y^2-y+2=0 \\\\ \\text{Q3(2) }5m^2-m=0 \\\\ \\text{Q3(3) }\\sqrt{5}x^2-x-\\sqrt{5}=0 \\\\ \\text{Q4: }2x^2+kx-2=0\\;(\\text{root }-2)\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q2: (1) आहे ✓; (2) x² रद्द ⇒ -2x+5=0 नाही ✗; (3) x²−4x−4=0 आहे ✓! Q3: (1) 1−16=-15; (2) 1−0=1; (3) (-1)²−4(√5)(-√5) = 1+20 = 21!",
          semi: "Q2: (1),(3) YES; (2) NO. Q3 Δ: (1) -15; (2) 1; (3) 1 + 4(5) = 21!",
          en: "Q2: (1),(3) Yes, (2) No; Q3 Δ: -15, 1, 21.",
        },
        latex:
          "\\begin{gathered}\\text{Q2: }(1),(3)\\;\\checkmark,\\;(2)\\;\\times \\\\ \\text{Q3: }-15,\\;1,\\;21\\end{gathered}",
      },
      {
        hint: {
          mr: "Q4: x = -2 ठेवू: 2(-2)² + k(-2) − 2 = 0 ⇒ 8 − 2k − 2 = 0 ⇒ 6 = 2k ⇒ k = 3!",
          semi: "Q4: 2(4) − 2k − 2 = 0 ⇒ 2k = 6 ⇒ k = 3!",
          en: "Q4: Substituting x = -2 gives 6 − 2k = 0 ⇒ k = 3.",
        },
        latex: "8 - 2k - 2 = 0 \\implies 2k = 6 \\implies k = 3",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q2: }(1),(3)\\quad \\text{Q3: }-15,1,21 \\\\ \\text{Q4: }k = 3\\end{gathered}",
  },
  {
    id: "ps2-q5-q6",
    code: "PS2 • Q5 & Q6",
    category: "ps2",
    marks: 3,
    presetMode: "trapezium",
    prompt: {
      mr: "संकीर्ण 2 Q5 (मुळे दिली असता समीकरण तयार करा) व Q6 (मुळांचे स्वरूप ठरवा: 3x²−5x+7=0, √3x²+√2x−2√3=0, m²−2m+1=0).",
      semi: "PS 2 Q5(1–3) (Form equations from roots) & Q6(1–3) (Nature of roots).",
      en: "Solve Problem Set 2 Q5 and Q6.",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q5: }(10,-10),\\;(1\\pm 3\\sqrt{5}),\\;(0,7) \\\\ \\text{Q6: }(1)\\;3x^2-5x+7=0 \\\\ (2)\\;\\sqrt{3}x^2+\\sqrt{2}x-2\\sqrt{3}=0,\\;(3)\\;m^2-2m+1=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q5: (1) x²−100=0; (2) बेरीज=2, गुण=1−45=-44 ⇒ x²−2x−44=0; (3) x²−7x=0!",
          semi: "Q5: (1) x²−100=0; (2) Sum=2, Prod=-44 ⇒ x²−2x−44=0; (3) x²−7x=0!",
          en: "Q5: x²−100=0; x²−2x−44=0; x²−7x=0.",
        },
        latex:
          "\\begin{gathered}(1)\\;x^2-100=0,\\quad (3)\\;x^2-7x=0 \\\\ (2)\\;x^2-2x-44=0\\end{gathered}",
      },
      {
        hint: {
          mr: "Q6: (1) Δ=25−84=-59<0 (वास्तव नाहीत); (2) Δ=2−4(√3)(-2√3)=26>0 (वास्तव व असमान); (3) Δ=4−4=0 (वास्तव व समान)!",
          semi: "Q6: (1) Δ=-59 (Not Real); (2) Δ=2+24=26 (Real & Unequal); (3) Δ=0 (Real & Equal)!",
          en: "Q6: (1) Not real; (2) Real & unequal; (3) Real & equal.",
        },
        latex:
          "\\begin{gathered}(1)\\;\\Delta=-59\\;(\\text{Not Real}) \\\\ (2)\\;\\Delta=26\\;(\\text{Unequal}),\\;(3)\\;\\Delta=0\\;(\\text{Equal})\\end{gathered}",
      },
    ],
    answerLatex: "\\text{Q5 \\& Q6 complete}",
  },
  {
    id: "ps2-q7-all",
    code: "PS2 • Q7(1–6)",
    category: "ps2",
    marks: 4,
    presetMode: "train-speed",
    prompt: {
      mr: "संकीर्ण 2 Q7(1)–(6) सोडवा: 1/(x+5)=1/x², x²−3x/10−1/10=0, (2x+3)²=25, m²+5m+5=0, 5m²+2m+1=0, x²−4x−3=0.",
      semi: "PS 2 Q7(1)–(6): Solve all 6 quadratics including 1/(x+5)=1/x² and non-real check.",
      en: "Solve all 6 quadratic equations in Problem Set 2 Q7.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;\\tfrac{1}{x+5}=\\tfrac{1}{x^2} \\\\ (2)\\;x^2-\\tfrac{3x}{10}-\\tfrac{1}{10}=0 \\\\ (3)\\;(2x+3)^2=25 \\\\ (4)\\;m^2+5m+5=0 \\\\ (5)\\;5m^2+2m+1=0 \\\\ (6)\\;x^2-4x-3=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) x²−x−5=0 ⇒ Δ = (-1)²−4(1)(-5) = 21 ⇒ x = (1±√21)/2; (2) ×10 ने गुणून 10x²−3x−1=0 ⇒ (5x+1)(2x−1)=0 ⇒ -1/5, 1/2!",
          semi: "(1) x²−x−5=0, Δ=21 ⇒ (1±√21)/2; (2) 10x²−3x−1=0 ⇒ (5x+1)(2x−1)=0 ⇒ -1/5, 1/2!",
          en: "(1) x²−x−5=0 (Δ=21) ⇒ (1±√21)/2; (2) 10x²−3x−1=0 ⇒ -1/5, 1/2.",
        },
        latex:
          "\\begin{gathered}(1)\\;\\Delta=21 \\implies \\tfrac{1\\pm\\sqrt{21}}{2} \\\\ (2)\\;(5x+1)(2x-1)=0 \\implies -\\tfrac{1}{5},\\tfrac{1}{2}\\end{gathered}",
      },
      {
        hint: {
          mr: "(3) दोन्ही बाजूंचे वर्गमूळ घेऊन 2x+3 = ±5 ⇒ 2x = 2 किंवा -8 ⇒ x = 1, -4; (4) Δ = 25−20 = 5 ⇒ m = (-5±√5)/2!",
          semi: "(3) Square root both sides: 2x+3 = ±5 ⇒ x = 1, -4; (4) Δ = 5 ⇒ m = (-5±√5)/2!",
          en: "(3) 2x+3 = ±5 ⇒ x = 1, -4; (4) Δ = 5 ⇒ (-5±√5)/2.",
        },
        latex:
          "\\begin{gathered}(3)\\;2x+3=\\pm 5 \\implies 1,-4 \\\\ (4)\\;\\Delta=5 \\implies \\tfrac{-5\\pm\\sqrt{5}}{2}\\end{gathered}",
      },
      {
        hint: {
          mr: "(5) Δ = 4−20 = -16 < 0 ⇒ मुळे वास्तव नाहीत!; (6) Δ = 16+12 = 28 ⇒ x = (4±√28)/2 = (4±2√7)/2 = 2±√7!",
          semi: "(5) Δ = -16 < 0 ⇒ Roots are NOT real!; (6) Δ = 28 ⇒ (4±2√7)/2 = 2 ± √7!",
          en: "(5) Δ = -16 < 0 ⇒ Roots are not real; (6) Δ = 28 ⇒ (4±2√7)/2 = 2 ± √7.",
        },
        latex:
          "\\begin{gathered}(5)\\;\\Delta=-16<0\\;(\\text{Not Real}) \\\\ (6)\\;x=\\tfrac{4\\pm 2\\sqrt{7}}{2}=2\\pm\\sqrt{7}\\end{gathered}",
      },
    ],
    answerLatex: "\\text{All 6 sub-questions Q7(1–6) solved!}",
  },
  {
    id: "ps2-q8-to-q10",
    code: "PS2 • Q8★–Q10★",
    category: "ps2",
    marks: 4,
    presetMode: "kandachal",
    prompt: {
      mr: "संकीर्ण 2 स्टार Q8★ ((m−12)x²+2(m−12)x+2=0 समान मुळे), Q9★ (α+β=5, α³+β³=35) व Q10★ (2x²+2(p+q)x+p²+q²=0).",
      semi: "PS 2 Starred Q8★–Q10★: Equal roots m=14 (reject 12), Cubic roots sum & (p±q)² equation.",
      en: "Master the conceptual star problems Q8★, Q9★, and Q10★.",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q8}\\star:\\;(m-12)x^2+2(m-12)x+2=0 \\\\ \\text{Q9}\\star:\\;\\alpha+\\beta=5,\\;\\alpha^3+\\beta^3=35 \\\\ \\text{Q10}\\star:\\;2x^2+2(p+q)x+p^2+q^2=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q8: 4(m−12)² − 8(m−12) = 0 ⇒ 4(m−12)(m−14)=0! m=12 वर x² पद 0 होते (अयोग्य), म्हणून m = 14! Q9: 35 = 125 − 15αβ ⇒ αβ = 6 ⇒ x² − 5x + 6 = 0.",
          semi: "Q8: 4(m−12)(m−14)=0 ⇒ m = 14 (reject m=12 since a ≠ 0!). Q9: 15αβ = 90 ⇒ αβ = 6 ⇒ x² − 5x + 6 = 0.",
          en: "Q8: m = 14 (reject 12); Q9: αβ = 6 ⇒ x² − 5x + 6 = 0.",
        },
        latex:
          "\\begin{gathered}\\text{Q8: }m=14\\;(m\\neq 12) \\\\ \\text{Q9: }x^2-5x+6=0\\end{gathered}",
      },
      {
        hint: {
          mr: "Q10: मूळ समी. α+β = -(p+q), αβ = (p²+q²)/2. नवी मुळे: r₁ = (α+β)² = (p+q)² आणि r₂ = (α−β)² = (α+β)²−4αβ = -(p−q)²! बेरीज = 4pq, गुण = -(p²−q²)².",
          semi: "Q10: Original α+β=-(p+q), αβ=(p²+q²)/2. New roots r₁=(p+q)² & r₂=(α+β)²−4αβ=-(p−q)²! Sum=4pq, Prod=-(p²−q²)² ⇒ x² − 4pqx − (p²−q²)² = 0.",
          en: "Q10: α+β = -(p+q), αβ = (p²+q²)/2 ⇒ New roots r₁=(p+q)², r₂=-(p−q)² ⇒ Sum = 4pq, Product = -(p²−q²)².",
        },
        latex: "\\begin{gathered}r_1=(p+q)^2,\\; r_2=-(p-q)^2 \\\\ x^2 - 4pqx - (p^2-q^2)^2 = 0\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q8: }m=14 \\quad \\text{Q9: }x^2-5x+6=0 \\\\ \\text{Q10: }x^2-4pqx-(p^2-q^2)^2=0\\end{gathered}",
  },
  {
    id: "ps2-q11-to-q13",
    code: "PS2 • Q11★–Q13★",
    category: "ps2",
    marks: 4,
    presetMode: "train-speed",
    prompt: {
      mr: "संकीर्ण 2 स्टार Q11★ (मुकुंद व सागर रक्कम), Q12★ (वर्गांतील फरक 120), Q13★ (रंजना 540 संत्री वाटप).",
      semi: "PS 2 Starred Q11★ (Mukund & Sagar ₹15,000), Q12★ (Squares diff 120) & Q13★ (540 oranges).",
      en: "Solve starred word problems Q11★, Q12★, and Q13★.",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q11}\\star:\\;x(x+50)=15000 \\\\ \\text{Q12}\\star:\\;x^2-2x=120 \\\\ \\text{Q13}\\star:\\;\\tfrac{540}{x}-\\tfrac{540}{x+30}=3\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q11: x²+50x−15000=0 ⇒ (x+150)(x−100)=0 ⇒ सागर ₹100, मुकुंद ₹150! Q12: x²−2x−120=0 ⇒ x = 12 (x=-10 वर y²=-20 अशक्य) ⇒ लहान संख्या = ±√24 (= ±2√6).",
          semi: "Q11: Sagar ₹100, Mukund ₹150. Q12: x=12 (reject -10 as y²≥0) ⇒ smaller = ±√24 (= ±2√6)!",
          en: "Q11: ₹100, ₹150; Q12: 12 and ±√24 (= ±2√6).",
        },
        latex:
          "\\begin{gathered}\\text{Q11: }\\text{Rs. }100,\\;150 \\\\ \\text{Q12: }12\\text{ and }\\pm\\sqrt{24}\\;(=\\pm 2\\sqrt{6})\\end{gathered}",
      },
      {
        hint: {
          mr: "Q13: 540(30)/[x(x+30)] = 3 ⇒ x²+30x−5400=0 ⇒ (x+90)(x−60)=0 ⇒ विद्यार्थी संख्या = 60!",
          semi: "Q13: x²+30x−5400=0 ⇒ (x+90)(x−60)=0 ⇒ 60 students!",
          en: "Q13 solves to 60 students.",
        },
        latex: "x^2+30x-5400=0 \\implies x=60\\;\\text{students}",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q11: }100,150 \\quad \\text{Q12: }12,\\pm\\sqrt{24}\\;(=\\pm 2\\sqrt{6}) \\\\ \\text{Q13: }60\\text{ students}\\end{gathered}",
  },
  {
    id: "ps2-q14-q15",
    code: "PS2 • Q14★ & Q15★",
    category: "ps2",
    marks: 4,
    presetMode: "dual-taps",
    prompt: {
      mr: "संकीर्ण 2 स्टार Q14★ (दिनेश शेत व तळे: लांबी 2x+10, तळे x/3) व Q15★ (दोन नळ टाकी 2 तासांत भरतात).",
      semi: "PS 2 Starred Q14★ (Mr. Dinesh farm & square pond) & Q15★ (Two water taps fill tank in 2 hrs).",
      en: "Master the final two Problem Set 2 star challenges Q14★ and Q15★.",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q14}\\star:\\;x(2x+10)=20\\left(\\tfrac{x}{3}\\right)^2 \\\\ \\text{Q15}\\star:\\;\\tfrac{1}{x}+\\tfrac{1}{x+3}=\\tfrac{1}{2}\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q14: 18x²+90x = 20x² ⇒ 2x²−90x=0 ⇒ 2x(x−45)=0 ⇒ रुंदी x = 45 मी (x≠0), लांबी = 100 मी, तळ्याची बाजू = 45/3 = 15 मी!",
          semi: "Q14: 2x² − 90x = 0 ⇒ x = 45 m breadth, Length = 2(45)+10 = 100 m, Pond side = 15 m!",
          en: "Q14 gives farm 100 m × 45 m and square pond side 15 m.",
        },
        latex:
          "\\begin{gathered}2x(x-45)=0 \\implies x=45\\;\\text{m} \\\\ \\text{Len}=100\\;\\text{m},\\;\\text{Pond}=15\\;\\text{m}\\end{gathered}",
      },
      {
        hint: {
          mr: "Q15: (2x+3)/[x(x+3)] = 1/2 ⇒ x²+3x = 4x+6 ⇒ x²−x−6=0 ⇒ (x−3)(x+2)=0 ⇒ मोठा नळ = 3 तास, लहान नळ = 6 तास!",
          semi: "Q15: x² − x − 6 = 0 ⇒ (x−3)(x+2)=0 ⇒ Larger tap = 3 hrs, Smaller tap = 6 hrs!",
          en: "Q15 solves to 3 hours (larger tap) and 6 hours (smaller tap).",
        },
        latex:
          "\\begin{gathered}x^2-x-6=0 \\implies x=3 \\\\ \\text{Larger: }3\\;\\text{h},\\;\\text{Smaller: }6\\;\\text{h}\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q14: }100\\text{ m},\\;45\\text{ m},\\;15\\text{ m} \\\\ \\text{Q15: }3\\text{ hrs},\\;6\\text{ hrs}\\end{gathered}",
  },
];

export const ALG2_M4_QUIZ: TrigQuizQuestion[] = [
  {
    id: "alg2-m4-q1",
    question: {
      mr: "[संकीर्ण 2 Q8★ पान ५४] जर (m − 12)x² + 2(m − 12)x + 2 = 0 ची मुळे वास्तव व समान असतील, तर m = किती?",
      semi: "[PS 2 Q8★ p.54] If (m − 12)x² + 2(m − 12)x + 2 = 0 has real & equal roots, find m:",
      en: "[Problem Set 2 Q8★] Find m when (m − 12)x² + 2(m − 12)x + 2 = 0 has equal roots:",
    },
    options: [
      { label: "m = 12 or 14", correct: false },
      { label: "m = 14 only", correct: true },
      { label: "m = 12 only", correct: false },
      { label: "m = 2", correct: false },
    ],
    explanation: {
      mr: "Δ = 4(m−12)(m−14) = 0 देते m = 12 किंवा 14; पण m = 12 ठेवल्यास x² पद 0 होऊन 2 = 0 मिळते — म्हणून केवळ m = 14 योग्य!",
      semi: "4(m−12)(m−14)=0 gives 12 or 14, but m=12 violates a ≠ 0 (gives 2=0!) ⇒ m = 14 only!",
      en: "Reject m = 12 because a = m − 12 cannot be zero.",
    },
    explanationLatex: "4(m-12)(m-14)=0,\\;m\\neq 12 \\implies m=14",
  },
  {
    id: "alg2-m4-q2",
    question: {
      mr: "[पान ५१ उदा. 2] 360 किमी अंतरासाठी वेग 5 किमी/तास वाढवल्यास 48 मिनिटे कमी लागतात; तर सुरुवातीचा वेग किती?",
      semi: "[p.51 Ex.2] Increasing train speed by 5 km/h over 360 km saves 48 minutes. Initial speed =",
      en: "[p.51 Train Ex.2] Initial speed of the 360 km train is:",
    },
    options: [
      { label: "40 km/h", correct: false },
      { label: "45 km/h", correct: true },
      { label: "50 km/h", correct: false },
      { label: "36 km/h", correct: false },
    ],
    explanation: {
      mr: "360/45 − 360/50 = 8 − 7.2 = 0.8 तास = 48 मिनिटे ✓! (x² + 5x − 2250 = 0 ⇒ x = 45).",
      semi: "360/45 − 360/50 = 8 − 7.2 = 0.8 hr = 48 min! (From (x+50)(x−45)=0 ⇒ 45 km/h).",
      en: "45 km/h vs 50 km/h saves 48 minutes.",
    },
    explanationLatex: "\\frac{360}{45} - \\frac{360}{50} = \\frac{4}{5}\\text{ h} = 48\\text{ min}",
  },
  {
    id: "alg2-m4-q3",
    question: {
      mr: "[संकीर्ण 2 Q15★ पान ५४] दोन्ही नळ मिळून टाकी 2 तासांत भरतात; लहान नळाला मोठ्यापेक्षा 3 तास अधिक लागतात तर मोठ्या नळाचा वेळ?",
      semi: "[PS 2 Q15★] Both taps fill tank in 2 hrs; smaller takes 3 hrs longer. Time for larger tap alone?",
      en: "[Problem Set 2 Q15★] Time taken by the larger tap alone is:",
    },
    options: [
      { label: "2 hours", correct: false },
      { label: "3 hours", correct: true },
      { label: "6 hours", correct: false },
      { label: "4 hours", correct: false },
    ],
    explanation: {
      mr: "1/x + 1/(x+3) = 1/2 ⇒ x² − x − 6 = 0 ⇒ x = 3 तास (मोठा नळ) व x+3 = 6 तास (लहान नळ)!",
      semi: "1/3 + 1/6 = 1/2 ⇒ Larger tap = 3 hours, Smaller tap = 6 hours!",
      en: "Solving x² − x − 6 = 0 gives x = 3 hours.",
    },
    explanationLatex: "\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}",
  },
  {
    id: "alg2-m4-q4",
    question: {
      mr: "[सरावसंच 2.6 Q10★] समलंब □ABCD चे क्षेत्रफळ 33 चौसेमी, AB = x, CD = 2x+1, उंची x−4 असेल तर x = ?",
      semi: "[Set 2.6 Q10★] In Trapezium ABCD (Area = 33 cm²), AB = x, CD = 2x+1, h = x−4 ⇒ x =",
      en: "[Set 2.6 Q10★] Value of x in the 33 cm² trapezium is:",
    },
    options: [
      { label: "5 cm", correct: false },
      { label: "6 cm", correct: false },
      { label: "7 cm", correct: true },
      { label: "10 cm", correct: false },
    ],
    explanation: {
      mr: "½(7 + 15)(7 − 4) = ½ × 22 × 3 = 33 चौसेमी ✓! म्हणून x = 7 सेमी.",
      semi: "x = 7 gives ½(7 + 15)(3) = 33 cm²! (From (3x+10)(x−7)=0).",
      en: "x = 7 cm satisfies 3x² − 11x − 70 = 0.",
    },
    explanationLatex: "\\frac{1}{2}(7 + 15)(3) = 33",
  },
  {
    id: "alg2-m4-q5",
    question: {
      mr: "[सरावसंच 2.6 Q7★] संथ पाण्यात बोटीचा वेग 12 किमी/तास; प्रवाहाविरुद्ध 36 किमी जाऊन परत येण्यास 8 तास लागल्यास प्रवाहाचा वेग?",
      semi: "[Set 2.6 Q7★] Boat speed 12 km/h travels 36 km upstream & back in 8 hrs. Water current speed?",
      en: "[Set 2.6 Q7★] Speed of water current is:",
    },
    options: [
      { label: "4 km/h", correct: false },
      { label: "6 km/h", correct: true },
      { label: "8 km/h", correct: false },
      { label: "3 km/h", correct: false },
    ],
    explanation: {
      mr: "36/(12−6) + 36/(12+6) = 36/6 + 36/18 = 6 + 2 = 8 तास ✓!",
      semi: "36/(12−6) + 36/(12+6) = 6 + 2 = 8 hours ⇒ current = 6 km/h!",
      en: "Solving 144 − x² = 108 gives x = 6 km/h.",
    },
    explanationLatex: "\\frac{36}{12-6} + \\frac{36}{12+6} = 6 + 2 = 8",
  },
  {
    id: "alg2-m4-q6",
    question: {
      mr: "[संकीर्ण 2 Q13★ पान ५४] रंजनाकडे 540 संत्री आहेत; 30 विद्यार्थी जास्त असते तर प्रत्येकाला 3 संत्री कमी मिळाली असती, तर विद्यार्थी संख्या?",
      semi: "[PS 2 Q13★] 540 oranges shared among x students; if 30 more students joined, each gets 3 less. Find x:",
      en: "[Problem Set 2 Q13★] Number of students sharing 540 oranges is:",
    },
    options: [
      { label: "45", correct: false },
      { label: "60", correct: true },
      { label: "90", correct: false },
      { label: "30", correct: false },
    ],
    explanation: {
      mr: "540/60 = 9 आणि 540/90 = 6 ⇒ फरक 9 − 6 = 3 संत्री ✓! म्हणून 60 विद्यार्थी.",
      semi: "540/60 − 540/90 = 9 − 6 = 3 oranges less ⇒ x = 60 students!",
      en: "Solving x² + 30x − 5400 = 0 gives x = 60.",
    },
    explanationLatex: "\\frac{540}{60} - \\frac{540}{90} = 9 - 6 = 3",
  },
];
