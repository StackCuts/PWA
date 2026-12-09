import type { LocalizedText } from "@/lib/i18n";
import type { Alg3ConceptStep, Alg3QuizQuestion } from "./arithmetic-progression";

export type Alg3M4Mode =
  | "spiral-semicircles"
  | "auditorium-trees"
  | "loan-kargil"
  | "ps3-proofs";

export interface Alg3M4Problem {
  id: string;
  code: string;
  category: "set34" | "ps3" | "examples";
  marks: 2 | 3 | 4;
  presetMode: Alg3M4Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALG3_M4_CONCEPTS: (Alg3ConceptStep & { linkedMode: Alg3M4Mode })[] = [
  {
    id: "alg3-m4-c1",
    linkedMode: "spiral-semicircles",
    title: {
      mr: "१. 13 अर्धवर्तुळांचा वलयाकार वक्र व एकूण लांबी (पान ७६ उदा. ४)",
      semi: "1. 13-Semicircle Spiral Track = 143 cm (p. 76 Ex. 4)",
      en: "1. Semicircular Spiral Curve & Geometric A.P.",
    },
    formula:
      "\\begin{gathered} P_k = \\pi r_k \\\\ S_{13} = \\frac{13}{2}\\left[\\pi + 6\\pi\\right] = 143\\text{ cm} \\end{gathered}",
    explanation: {
      mr: "केंद्रे A व B आलटून-पालटून घेऊन 0.5, 1.0, 1.5, ... सेमी त्रिज्यांची अर्धवर्तुळे काढल्यास परिघ π/2, π, 3π/2, ... या अंकगणिती श्रेढीत मिळतात. 3D स्लायडर 1 ते 13 सरकवून वक्राची लांबी 143 सेमी कशी बनते ते पहा!",
      semi: "Alternating centers A and B with radii 0.5, 1.0, 1.5... creates arc lengths π/2, π, 3π/2... Slide k from 1 to 13 above to watch the spiral track grow cleanly to 143 cm!",
      en: "Each semicircle has arc length π·rₖ, forming an A.P. with a = d = π/2 whose 13-term sum is 143 cm.",
    },
  },
  {
    id: "alg3-m4-c2",
    linkedMode: "auditorium-trees",
    title: {
      mr: "२. नाट्यगृहाच्या 27 रांगा व 25 ओळी वृक्षारोपण (सरावसंच 3.4 Q4, Q6)",
      semi: "2. 27-Row Tiered Auditorium & Triangular Tree Plantation",
      en: "2. Sloped Auditorium Rows & Triangular Forest Grid",
    },
    formula:
      "\\begin{gathered} t_{15} = 20 + 14(2) = 48 \\\\ S_{27} = 1242\\text{ seats} \\\\ S_{25} = 1+2+\\dots+25 = 325\\text{ trees} \\end{gathered}",
    explanation: {
      mr: "नाट्यगृहात पहिल्या रांगेत 20 आणि प्रत्येक पुढील रांगेत +2 खुर्च्या आहेत (a=20, d=2). तर वृक्षारोपणात पहिल्या ओळीत 1, दुसऱ्यात 2 अशा 25 ओळी आहेत — दोन्ही प्रश्न Sₙ सूत्राने क्षणात सुटतात!",
      semi: "Toggle Auditorium (20, 22, 24... seats per tier → t₁₅ = 48, total 1,242 seats) vs Tree Plantation (1, 2, 3...25 trees → 325 trees) in 3D!",
      en: "Model stadium tiers and triangular rows directly with a, d, tₙ, and Sₙ.",
    },
  },
  {
    id: "alg3-m4-c3",
    linkedMode: "loan-kargil",
    title: {
      mr: "३. हप्तेफेड (वर्गसमीकरण निवारण) व कारगिल तापमान (Ex.2, 3.4 Q2, Q5)",
      semi: "3. Loan Repayments (Discard Fraction n) & Kargil Temp",
      en: "3. Loan Installment Rejections & Weekday Temperatures",
    },
    formula:
      "\\begin{gathered} \\text{Loan } S_n=3,25,000 \\implies n=20\\ (\\neq \\tfrac{65}{3}) \\\\ \\text{Kargil: } -20,\\ -25,\\ -30,\\ -35,\\ -40,\\ -45^\\circ\\text{C} \\end{gathered}",
    explanation: {
      mr: "कर्जफेडीच्या उदाहरणांत Sₙ वरून मिळणाऱ्या वर्गसमीकरणात n हा नेहमी नैसर्गिक संख्या असतो — म्हणून अजय शर्मासाठी 65/3 रद्द करून n = 20 महिने घेतला! तर कारगिलमध्ये Mon + Sat = Tue + Sat + 5 ⇒ d = −5°C!",
      semi: "In loan payoffs, n must be a natural number (reject 21⅔ months → keep n=20!). In Kargil, Sat cancels from Mon+Sat = Tue+Sat+5, revealing d = −5°C!",
      en: "Verify positive-integer n constraints in loan repayments and cancel identical weekday terms in Kargil's A.P.",
    },
  },
  {
    id: "alg3-m4-c4",
    linkedMode: "ps3-proofs",
    title: {
      mr: "४. संकीर्ण ३ महत्वाचे क्रॉसिंग व स्टार सिद्धता (PS3 Q5, Q10–Q13★)",
      semi: "4. Two Crossing A.P.s (t16 = −21) & Star Identities (Q11★–Q13★)",
      en: "4. Crossing Progressions & Zero-Sum Star Theorems",
    },
    formula:
      "\\begin{gathered} 9,7,5,\\dots\\ \\cap\\ 24,21,18,\\dots \\implies n=16 \\\\ S_p = S_q \\implies S_{p+q} = 0 \\\\ m\\,t_m = n\\,t_n \\implies t_{m+n} = 0 \\end{gathered}",
    explanation: {
      mr: "दोन वेगवेगळ्या श्रेढी (d = −2 आणि d = −3) एका विशिष्ट n = 16 वर −21 या एकाच किमतीत छेदतात! तसेच स्टार सिद्धतांमध्ये (p−q) वा (m−n) सामाईक काढून भागाकार केल्यास S(p+q) = 0 व t(m+n) = 0 सिद्ध होते.",
      semi: "Watch two descending A.P. lines intersect sharply at n = 16, y = −21 (PS3 Q5), and remember the (p−q) / (m−n) factoring step that cracks Q12★ and Q13★!",
      en: "Find where two linear A.P. sequences cross, and prove PS3 Q11★–Q13★ cleanly by factoring (p−q) or (m−n).",
    },
  },
];

export const ALG3_M4_PROBLEMS: Alg3M4Problem[] = [
  // ── Practice Set 3.4 (Page 78, Q1–Q6) ──
  {
    id: "ps34-q1-q2",
    code: "3.4 • Q1 & Q2",
    category: "set34",
    marks: 4,
    presetMode: "loan-kargil",
    prompt: {
      mr: "सरावसंच 3.4 प्रश्न 1 व 2: (1) सानिका 1 जाने. 2016 पासून ₹10, ₹11, ₹12... बचत करते तर 31 डिसें. 2016 पर्यंत बचत; (2) ₹8000 कर्ज + ₹1360 व्याज 12 हप्त्यांत (फरक −40) तर पहिला व शेवटचा हप्ता.",
      semi: "Set 3.4 Q1 & Q2: (1) Sanika's 2016 Leap Year daily savings; (2) ₹8000 loan + ₹1360 interest in 12 steps (d = −40).",
      en: "Practice Set 3.4 Q1 & Q2: Leap-year daily saving & declining instalments.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q1 (2016 Leap): } 10, 11, 12, \\dots \\\\ (n=366) \\\\ \\text{Q2: } S_{12}=9360,\\ d=-40 \\\\ a=?,\\ t_{12}=? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q1: 2016 हे लीप वर्ष असल्याने एकूण दिवस n = 366! येथे a = 10, d = 1.",
          semi: "Q1: Crucial exam trap — 2016 is a LEAP YEAR, so n = 366 days (a = 10, d = 1)!",
          en: "Q1: Year 2016 has 366 days.",
        },
        latex:
          "\\begin{gathered} S_{366} = \\frac{366}{2}[2(10) + 365] \\\\ = 183\\times 385 = 70,455 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q2: एकूण परतफेड S₁₂ = 8000 + 1360 = ₹9360, n = 12, d = −40.",
          semi: "Q2: Total paid S₁₂ = 9360, d = −40 ⇒ 9360 = 6[2a + 11(−40)] ⇒ 1560 = 2a − 440.",
          en: "Q2: Solve S₁₂ = 9360 for initial instalment a.",
        },
        latex:
          "\\begin{gathered} 9360 = \\frac{12}{2}[2a - 440] \\\\ 1560 = 2a - 440 \\implies a = 1000 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q2 शेवटचा हप्ता t₁₂ = a + 11d = 1000 + 11(−40) = 1000 − 440 = ₹560.",
          semi: "Q2 Last instalment t₁₂ = 1000 − 440 = ₹560.",
          en: "Q2: First = ₹1000, last = ₹560.",
        },
        latex: "t_{12} = 1000 + 11(-40) = 560",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q1: Rs. } 70,455 \\\\ \\text{Q2: First Rs. } 1000,\\ \\text{Last Rs. } 560 \\end{gathered}",
  },
  {
    id: "ps34-q3-q4",
    code: "3.4 • Q3 & Q4",
    category: "set34",
    marks: 4,
    presetMode: "auditorium-trees",
    prompt: {
      mr: "सरावसंच 3.4 प्रश्न 3 व 4: (3) सचिनची गुंतवणूक 5000, 7000, 9000... 12 वर्षांत एकूण; (4) नाट्यगृहात 27 रांगा (20, 22, 24... खुर्च्या) तर 15 व्या रांगेतील व एकूण खुर्च्या.",
      semi: "Set 3.4 Q3 & Q4: (3) Sachin NSC 12-year total; (4) 27-row Auditorium (t₁₅ & total S₂₇ seats).",
      en: "Practice Set 3.4 Q3 & Q4: Investment sum & tiered auditorium.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q3: } 5000, 7000, 9000, \\dots \\\\ (n=12,\\ S_{12}=?) \\\\ \\text{Q4: } 20, 22, 24, \\dots \\\\ (n=27 \\implies t_{15}=?,\\ S_{27}=?) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q3: a = 5000, d = 2000, n = 12 ⇒ S₁₂ = 6[10,000 + 11×2000] = 6 × 32,000 = ₹1,92,000.",
          semi: "Q3: S₁₂ = 6[10,000 + 22,000] = 6 × 32,000 = ₹1,92,000.",
          en: "Q3: 12-year investment totals ₹1,92,000.",
        },
        latex:
          "\\begin{gathered} \\text{Q3: } S_{12} = \\frac{12}{2}[10000 + 22000] \\\\ = 1,92,000 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q4: a = 20, d = 2 ⇒ 15 व्या रांगेत t₁₅ = 20 + 14(2) = 48 खुर्च्या.",
          semi: "Q4: 15th row seats t₁₅ = 20 + 14(2) = 48 seats.",
          en: "Q4: t₁₅ = 48 seats.",
        },
        latex: "t_{15} = 20 + 14(2) = 48",
      },
      {
        hint: {
          mr: "Q4 एकूण खुर्च्या S₂₇ = (27/2)[2(20) + 26(2)] = (27/2) × 92 = 27 × 46 = 1242 खुर्च्या.",
          semi: "Q4: S₂₇ = (27/2)[40 + 52] = 27 × 46 = 1,242 seats.",
          en: "Q4: Total auditorium seats = 1,242.",
        },
        latex: "S_{27} = \\frac{27}{2}[40 + 52] = 27\\times 46 = 1242",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q3: Rs. } 1,92,000 \\\\ \\text{Q4: } t_{15}=48,\\ S_{27}=1242 \\end{gathered}",
  },
  {
    id: "ps34-q5-q6",
    code: "3.4 • Q5 & Q6",
    category: "set34",
    marks: 4,
    presetMode: "auditorium-trees",
    prompt: {
      mr: "सरावसंच 3.4 प्रश्न 5 व 6: (5) कारगिल सोमवार ते शनिवार तापमान (बुधवार −30°C); (6) त्रिकोणाकृती भूखंडावर 25 ओळींत 1, 2, 3, ... प्रमाणे एकूण झाडे.",
      semi: "Set 3.4 Q5 & Q6: (5) Kargil Mon–Sat temperatures (Wed = −30°C); (6) 25-row triangular tree plantation.",
      en: "Practice Set 3.4 Q5 & Q6: Kargil weekday temperatures & 25-row plantation.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q5: Mon+Sat} = \\text{Tue+Sat}+5^\\circ\\text{C} \\\\ \\text{Wed} = -30^\\circ\\text{C} \\\\ \\text{Q6: } 1, 2, 3, \\dots, 25 \\implies S_{25} = ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q5: पदे a, a+d, a+2d (बुध), a+3d, a+4d, a+5d मानू. अटीनुसार a + (a+5d) = (a+d) + (a+5d) + 5 ⇒ (a+5d) रद्द होऊन a = a + d + 5 ⇒ d = −5°C!",
          semi: "Q5: Let Mon..Sat be a, a+d, a+2d (Wed), ..., a+5d. Notice Sat (a+5d) cancels! a = (a + d) + 5 ⇒ d = −5°C!",
          en: "Q5: Cancelling Saturday on both sides immediately gives d = −5°C.",
        },
        latex: "a + t_6 = (a+d) + t_6 + 5 \\implies d = -5^\\circ\\text{C}",
      },
      {
        hint: {
          mr: "Q5: बुधवार t₃ = a + 2d = −30 ⇒ a − 10 = −30 ⇒ a = −20°C (सोम). बाकी दिवस: −25°, (−30°), −35°, −40°, −45°C.",
          semi: "Q5: Wed = a + 2(−5) = −30 ⇒ Mon a = −20°C. Full week: −20°C, −25°C, (−30°C), −35°C, −40°C, −45°C.",
          en: "Q5 gives Mon = −20°C down to Sat = −45°C.",
        },
        latex:
          "\\begin{gathered} \\text{Mon, Tue, Wed:} \\\\ -20^\\circ, -25^\\circ, (-30^\\circ) \\\\ \\text{Thu, Fri, Sat:} \\\\ -35^\\circ, -40^\\circ, -45^\\circ\\text{C} \\end{gathered}",
      },
      {
        hint: {
          mr: "Q6: 1 + 2 + ... + 25 = 25(25 + 1)/2 = 25 × 13 = 325 झाडे.",
          semi: "Q6: Triangular sum S₂₅ = 25 × 26 / 2 = 25 × 13 = 325 trees.",
          en: "Q6: Total trees planted = 325.",
        },
        latex: "\\text{Q6: } S_{25} = \\frac{25\\times 26}{2} = 325\\text{ trees}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q5: } -20^\\circ, -25^\\circ, -30^\\circ, -35^\\circ, -40^\\circ, -45^\\circ\\text{C} \\\\ \\text{Q6: } 325\\text{ trees} \\end{gathered}",
  },

  // ── Problem Set 3 (Pages 78–80) ──
  {
    id: "ps3-q1-mcqs",
    code: "PS3 • Q1(1–10)",
    category: "ps3",
    marks: 4,
    presetMode: "ps3-proofs",
    prompt: {
      mr: "संकीर्ण प्रश्नसंग्रह ३ प्रश्न 1 (1 ते 10 MCQ): सर्व 10 बहुपर्यायी प्रश्नांची अचूक उत्तरे व कारणे पहा.",
      semi: "Problem Set 3 Q1 (1–10 MCQs): Complete answer key with 1-line proofs.",
      en: "Problem Set 3 Q1 (1–10 MCQs): All 10 official textbook MCQs.",
    },
    statementLatex:
      "\\begin{gathered} (1)\\ -10,-6,-2,2\\dots\\Rightarrow d=4\\text{ (B)} \\\\ (2)\\ a=-2,d=-2:\\ -2,-4,-6,-8\\text{ (C)} \\\\ (3)\\ 1+2+\\dots+30 = 465\\text{ (B)} \\\\ (4)\\ t_7=4,d=-4\\Rightarrow a=28\\text{ (D)} \\\\ (5)\\ a=3.5,d=0\\Rightarrow t_n=3.5\\text{ (B)} \\\\ (6)\\ a=-3,d=7\\Rightarrow t_{21}=137\\text{ (C)} \\\\ (7)\\ d=5\\Rightarrow t_{18}-t_{13}=25\\text{ (C)} \\\\ (8)\\ 3+6+9+12+15 = 45\\text{ (A)} \\\\ (9)\\ a=15,d=-5\\Rightarrow S_{10}=-75\\text{ (A)} \\\\ (10)\\ a=1,l=20,S_n=399\\Rightarrow n=38\\text{ (B)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) −6−(−10)=4 ⇒ (B). (2) a=−2, d=−2 ⇒ −2, −4, −6, −8 ⇒ (C). (3) 30×31/2 = 465 ⇒ (B). (4) 4 = a+6(−4) ⇒ a=28 ⇒ (D). (5) d=0 ⇒ 3.5 ⇒ (B).",
          semi: "(1) B (−6−(−10)=4), (2) C (−2,−4,−6,−8), (3) B (465), (4) D (28), (5) B (3.5).",
          en: "Verify MCQs (1) through (5).",
        },
        latex: "(1)\\text{B},\\ (2)\\text{C},\\ (3)\\text{B},\\ (4)\\text{D},\\ (5)\\text{B}",
      },
      {
        hint: {
          mr: "(6) −3+20(7)=137 ⇒ (C). (7) t₁₈−t₁₃ = 5d = 25 ⇒ (C). (8) 3+6+9+12+15=45 ⇒ (A). (9) 5[30−45]=−75 ⇒ (A). (10) 399=(n/2)(1+20) ⇒ n=38 ⇒ (B).",
          semi: "(6) C (137), (7) C (5d=25), (8) A (45), (9) A (−75), (10) B (n=38).",
          en: "Verify MCQs (6) through (10).",
        },
        latex: "(6)\\text{C},\\ (7)\\text{C},\\ (8)\\text{A},\\ (9)\\text{A},\\ (10)\\text{B}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{1B, 2C, 3B, 4D, 5B} \\\\ \\text{6C, 7C, 8A, 9A, 10B} \\end{gathered}",
  },
  {
    id: "ps3-q2-q3-q4",
    code: "PS3 • Q2–Q4",
    category: "ps3",
    marks: 4,
    presetMode: "ps3-proofs",
    prompt: {
      mr: "संकीर्ण प्रश्नसंग्रह ३ प्रश्न 2, 3 व 4: (2) शेवटून चौथे पद; (3) t₁₀=46 व t₅+t₇=52 वरून A.P.; (4) t₄=−15, t₉=−30 वरून S₁₀.",
      semi: "PS 3 Q2–Q4: (2) 4th from end in −11..49; (3) t₁₀=46, t₅+t₇=52 ⇒ A.P.; (4) t₄=−15, t₉=−30 ⇒ S₁₀.",
      en: "Problem Set 3 Q2, Q3 & Q4 Solutions.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q2: } -11, -8, -5, \\dots, 49 \\\\ \\text{Q3: } t_{10}=46,\\ t_5+t_7=52 \\\\ \\text{Q4: } t_4=-15,\\ t_9=-30 \\implies S_{10}=? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q2: उलट श्रेढी 49, 46, 43, ... (a = 49, d = −3) ⇒ शेवटून 4थे पद = 49 + 3(−3) = 40.",
          semi: "Q2: Reversed A.P. 49, 46, 43... (d = −3) ⇒ 4th term = 49 + 3(−3) = 40!",
          en: "Q2 gives 40.",
        },
        latex: "\\text{Q2: } 49 + 3(-3) = 40",
      },
      {
        hint: {
          mr: "Q3: a+9d=46 आणि (a+4d)+(a+6d)=52 ⇒ 2a+10d=52 ⇒ a+5d=26. म्हणून 4d = 20 ⇒ d=5, a=1 ⇒ श्रेढी 1, 6, 11, 16, ...",
          semi: "Q3: a+9d=46 and a+5d=26 ⇒ 4d=20 ⇒ d=5, a=1 ⇒ A.P. is 1, 6, 11, 16, ...",
          en: "Q3: A.P. is 1, 6, 11, 16, ...",
        },
        latex: "\\text{Q3: } 4d = 20 \\implies d=5,\\ a=1 \\implies 1, 6, 11, 16, \\dots",
      },
      {
        hint: {
          mr: "Q4: a+3d=−15 आणि a+8d=−30 ⇒ 5d=−15 ⇒ d=−3, a=−6. म्हणून S₁₀ = 5[2(−6) + 9(−3)] = 5(−39) = −195.",
          semi: "Q4: 5d = −15 ⇒ d = −3, a = −6. Then S₁₀ = 5[−12 − 27] = −195.",
          en: "Q4: S₁₀ = −195.",
        },
        latex: "\\text{Q4: } S_{10} = 5[-12 - 27] = -195",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q2: } 40 \\qquad \\text{Q3: } 1, 6, 11, \\dots \\\\ \\text{Q4: } -195 \\end{gathered}",
  },
  {
    id: "ps3-q5-q6-q7",
    code: "PS3 • Q5–Q7",
    category: "ps3",
    marks: 4,
    presetMode: "ps3-proofs",
    prompt: {
      mr: "संकीर्ण प्रश्नसंग्रह ३ प्रश्न 5, 6 व 7: (5) 9,7,5... व 24,21,18... समान n वे पद; (6) t₃+t₈=7 व t₇+t₁₄=−3 तर t₁₀; (7) a=−5, l=45, Sₙ=120 तर n व d.",
      semi: "PS 3 Q5–Q7: (5) Equal nth term of two A.P.s; (6) t₁₀ from paired sums; (7) n and d from a=−5, l=45, Sₙ=120.",
      en: "Problem Set 3 Q5, Q6 & Q7 Solutions.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q5: } 9,7,5,\\dots \\text{ vs } 24,21,18,\\dots \\\\ \\text{Q6: } t_3+t_8=7,\\ t_7+t_{14}=-3 \\implies t_{10}=? \\\\ \\text{Q7: } a=-5,\\ t_n=45,\\ S_n=120 \\implies n=?,\\ d=? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q5: 9 + (n−1)(−2) = 24 + (n−1)(−3) ⇒ 11 − 2n = 27 − 3n ⇒ n = 16, आणि समान पद t₁₆ = 11 − 32 = −21.",
          semi: "Q5: 11 − 2n = 27 − 3n ⇒ n = 16, common term t₁₆ = −21.",
          en: "Q5: n = 16 and t₁₆ = −21.",
        },
        latex: "\\text{Q5: } 11-2n = 27-3n \\implies n=16,\\ t_{16}=-21",
      },
      {
        hint: {
          mr: "Q6: 2a+9d=7 व 2a+19d=−3 ⇒ 10d=−10 ⇒ d=−1, a=8 ⇒ t₁₀ = 8 + 9(−1) = −1.",
          semi: "Q6: 10d = −10 ⇒ d = −1, a = 8 ⇒ t₁₀ = −1.",
          en: "Q6: t₁₀ = −1.",
        },
        latex: "\\text{Q6: } 10d=-10 \\implies d=-1,\\ a=8 \\implies t_{10}=-1",
      },
      {
        hint: {
          mr: "Q7: 120 = (n/2)(−5 + 45) = 20n ⇒ n = 6. आता 45 = −5 + 5d ⇒ 5d = 50 ⇒ d = 10.",
          semi: "Q7: 120 = (n/2)(40) ⇒ n = 6; then 45 = −5 + 5d ⇒ d = 10.",
          en: "Q7: n = 6 and d = 10.",
        },
        latex: "\\text{Q7: } n = 6,\\quad d = 10",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q5: } n=16,\\ t_{16}=-21 \\\\ \\text{Q6: } t_{10}=-1 \\qquad \\text{Q7: } n=6,\\ d=10 \\end{gathered}",
  },
  {
    id: "ps3-q8-q9-q10",
    code: "PS3 • Q8–Q10",
    category: "ps3",
    marks: 4,
    presetMode: "ps3-proofs",
    prompt: {
      mr: "संकीर्ण ३ प्रश्न 8, 9 व 10: (8) 1 ते n बेरीज 36 तर n; (9) 207 चे तीन A.P. भाग (लहान गुणाकार 4623); (10) 37 पदांपैकी मधल्या 3 ची बेरीज 225, शेवटच्या 3 ची 429.",
      semi: "PS 3 Q8–Q10: (8) Sum 1..n=36; (9) Split 207 into 3 A.P. parts (prod 4623); (10) 37 terms middle/last triples.",
      en: "Problem Set 3 Q8, Q9 & Q10 Solutions.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q8: } \\frac{n(n+1)}{2} = 36 \\\\ \\text{Q9: } (a-d)a=4623,\\ 3a=207 \\\\ \\text{Q10 (}n=37\\text{): } t_{18}+t_{19}+t_{20}=225 \\\\ t_{35}+t_{36}+t_{37}=429 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q8: n(n+1) = 72 = 8×9 ⇒ n = 8. Q9: 3a = 207 ⇒ a = 69. लहान भाग 69−d व 69 ⇒ 69(69−d) = 4623 ⇒ 69−d = 67 ⇒ d = 2 ⇒ भाग: 67, 69, 71.",
          semi: "Q8: n=8. Q9: 3a=207 ⇒ a=69; 69(69−d)=4623 ⇒ 69−d=67 ⇒ d=2 ⇒ parts 67, 69, 71!",
          en: "Q8 yields n=8; Q9 yields 67, 69, 71.",
        },
        latex:
          "\\begin{gathered} \\text{Q8: } n=8 \\\\ \\text{Q9: } a=69,\\ 69-d = \\frac{4623}{69} = 67 \\\\ \\implies 67, 69, 71 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q10: 37 पदांचे मधले पद t₁₉ = 225/3 = 75 (a+18d=75). शेवटच्या 3 चे मधले पद t₃₆ = 429/3 = 143 (a+35d=143). वजा करून 17d = 68 ⇒ d = 4, a = 3.",
          semi: "Q10: Middle triple centers at t₁₉ = 225/3 = 75; last triple centers at t₃₆ = 429/3 = 143! Subtract: 17d = 68 ⇒ d = 4, a = 75 − 72 = 3.",
          en: "Q10: t₁₉ = 75 and t₃₆ = 143 give d = 4, a = 3.",
        },
        latex:
          "\\begin{gathered} \\text{Q10: } 17d = 143 - 75 = 68 \\\\ d = 4,\\ a = 3,\\ t_{37}=147 \\implies 3, 7, 11, \\dots, 147 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q8: } n=8 \\qquad \\text{Q9: } 67, 69, 71 \\\\ \\text{Q10: } 3, 7, 11, \\dots, 147 \\end{gathered}",
  },
  {
    id: "ps3-q11-q13-star",
    code: "PS3 • Q11★–Q13★",
    category: "ps3",
    marks: 4,
    presetMode: "ps3-proofs",
    prompt: {
      mr: "संकीर्ण ३ स्टार सिद्धता (Q11★, Q12★, Q13★): (11★) पहिले पद a, दुसरे b, शेवटचे c बेरीज सिद्धता; (12★) S(p)=S(q) ⇒ S(p+q)=0; (13★) m·tₘ = n·tₙ ⇒ t(m+n)=0.",
      semi: "PS 3 Star Proofs (Q11★, Q12★, Q13★): Algebraic A.P. Identities (Board 4-Mark HOTS).",
      en: "Problem Set 3 Star Proofs Q11★, Q12★ & Q13★.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q11}\\star:\\ S_n = \\frac{(a+c)(b+c-2a)}{2(b-a)} \\\\ \\text{Q12}\\star:\\ S_p = S_q \\implies S_{p+q}=0 \\\\ \\text{Q13}\\star:\\ m\\,t_m = n\\,t_n \\implies t_{m+n}=0 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q11★: d = b−a, tₙ = c ⇒ n−1 = (c−a)/(b−a) ⇒ n = (b+c−2a)/(b−a). मग Sₙ = (n/2)(a+c) सूत्रांत किंमत ठेवा.",
          semi: "Q11★: d = b−a ⇒ n = (c−a)/(b−a) + 1 = (b+c−2a)/(b−a). Multiply by (a+c)/2!",
          en: "Q11★ follows directly by expressing n in terms of a, b, c.",
        },
        latex:
          "\\begin{gathered} n = \\frac{c-a}{b-a}+1 = \\frac{b+c-2a}{b-a} \\\\ S_n = \\frac{n}{2}(a+c) \\\\ S_n = \\frac{(a+c)(b+c-2a)}{2(b-a)} \\end{gathered}",
      },
      {
        hint: {
          mr: "Q12★: S(p) − S(q) = 0 ⇒ 2a(p−q) + d[p(p−1) − q(q−1)] = 0 ⇒ (p−q)[2a + (p+q−1)d] = 0. कारण p≠q, म्हणून 2a+(p+q−1)d = 0 ⇒ S(p+q) = 0.",
          semi: "Q12★: Factor out (p−q) ≠ 0 ⇒ 2a + (p+q−1)d = 0 ⇒ S(p+q) = ((p+q)/2)·0 = 0!",
          en: "Q12★: Divide by (p − q) to obtain the bracket of S(p+q) = 0.",
        },
        latex:
          "\\begin{gathered} 2a(p-q) + d(p-q)(p+q-1) = 0 \\\\ \\implies 2a+(p+q-1)d = 0 \\\\ \\implies S_{p+q} = 0 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q13★: m[a+(m−1)d] = n[a+(n−1)d] ⇒ (m−n)[a+(m+n−1)d] = 0. कारण m≠n, म्हणून a+(m+n−1)d = t(m+n) = 0.",
          semi: "Q13★: Factor (m−n) ≠ 0 ⇒ a + (m+n−1)d = 0 ⇒ t(m+n) = 0!",
          en: "Q13★: Cancelling (m − n) directly leaves t(m+n) = 0.",
        },
        latex:
          "\\begin{gathered} a(m-n) + d(m-n)(m+n-1) = 0 \\\\ \\implies a+(m+n-1)d = 0 \\\\ \\implies t_{m+n} = 0 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Q11}\\star,\\ \\text{Q12}\\star,\\ \\text{Q13}\\star\\ \\text{Proved!}",
  },
  {
    id: "ps3-q14-act",
    code: "PS3 • Q14 Act.",
    category: "ps3",
    marks: 3,
    presetMode: "loan-kargil",
    prompt: {
      mr: "संकीर्ण प्रश्नसंग्रह ३ प्रश्न 14 (कृती): ₹1000 रकमेवर 10% सरळव्याजाने दरवर्षी मिळणारे व्याज A.P. ठरवून 20 वर्षांनंतरचे व्याज काढा.",
      semi: "PS 3 Q14 (Activity): Simple Interest on ₹1000 at 10% p.a. over 20 years.",
      en: "Problem Set 3 Q14 Simple Interest Activity.",
    },
    statementLatex:
      "\\begin{gathered} \\text{SI} = \\frac{P\\times R\\times N}{100} \\quad (P=1000,\\ R=10\\%) \\\\ t_1, t_2, t_3, \\dots \\implies t_{20} = ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "1 वर्षानंतर = [100], 2 वर्षांनंतर = [200], 3 वर्षांनंतर = [1000×10×3]/100 = 300; तसेच 4,5,6 वर्षांनंतर 400, [500], [600].",
          semi: "Fill boxes: Yr 1 = [100], Yr 2 = [200], Yr 3 = [1000×10×3]/100 = 300; Yr 5 = [500], Yr 6 = [600].",
          en: "Annual cumulative simple interests form 100, 200, 300, ...",
        },
        latex:
          "\\begin{gathered} \\text{SI (1..6 yrs):} \\\\ 100, 200, 300, 400, 500, 600 \\\\ \\implies a=100,\\ d=100 \\end{gathered}",
      },
      {
        hint: {
          mr: "यावरून d = [100], a = [100] ⇒ t₂₀ = [100] + (20−1)×[100] = [2000].",
          semi: "With d = [100], a = [100]: t₂₀ = 100 + 19(100) = 2000!",
          en: "Interest after 20 years = ₹2000.",
        },
        latex: "t_{20} = 100 + (20-1)\\times 100 = 2000",
      },
    ],
    answerLatex: "\\text{Interest after 20 years} = \\text{Rs. } 2000",
  },

  // ── Textbook Solved Applications (Pages 73–77) ──
  {
    id: "ex34-mixer-ajay-anwar",
    code: "p.73–75 • Ex.(1–3)",
    category: "examples",
    marks: 4,
    presetMode: "loan-kargil",
    prompt: {
      mr: "सोडवलेली उदा. (1–3) (पान ७३–७५): (1) मिक्सर कंपनी; (2) अजय शर्मा ₹3,25,000 कर्जफेड (20 महिने); (3) अन्वरची बचत (17 वा महिना, ₹10,200).",
      semi: "Solved Ex.(1–3) (pp.73–75): Mixer company, Ajay Sharma ₹3.25L loan (n=20) & Anwar savings.",
      en: "Textbook Ex. (1)–(3) Solutions (pp. 73–75).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(1): } t_3=600,\\ t_7=700 \\\\ \\implies a=?,\\ t_{10}=?,\\ S_7=? \\\\ \\text{Ex.(2): } a=30500,\\ d=-1500 \\\\ S_n=3,25,000 \\implies n=? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Ex.(1): t₃ = a+2d = 600 व t₇ = a+6d = 700 ⇒ वजा करून 4d = 100 ⇒ d = 25, a = 550; t₁₀ = 550+9(25) = 775 मिक्सर; S₇ = (7/2)[1100+150] = 4375 मिक्सर.",
          semi: "Ex.(1): a+2d=600 & a+6d=700 ⇒ subtract: 4d=100 ⇒ d=25, a=550; t₁₀ = 775 mixers; S₇ = (7/2)(1250) = 4,375 mixers.",
          en: "Ex.(1): Solve simultaneous equations to find a = 550, t₁₀ = 775, and S₇ = 4375.",
        },
        latex:
          "\\begin{gathered} a+2d=600,\\quad a+6d=700 \\\\ \\implies 4d=100 \\implies d=25,\\ a=550 \\\\ t_{10}=775,\\quad S_7=4375 \\end{gathered}",
      },
      {
        hint: {
          mr: "Ex.(2): 3n² − 125n + 1300 = 0 ⇒ (n−20)(3n−65) = 0 ⇒ n = 20 (कारण 65/3 नैसर्गिक संख्या नाही!).",
          semi: "Ex.(2): (n−20)(3n−65) = 0 ⇒ n = 20 months (reject 65/3).",
          en: "Ex.(2): Loan is cleared in 20 months.",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(2): } (n-20)(3n-65)=0 \\\\ \\implies n=20 \\end{gathered}",
      },
      {
        hint: {
          mr: "Ex.(3): 200, 250, 300... ⇒ 1000 = 200 + (n−1)50 ⇒ n = 17 वा महिना; एकूण बचत S₁₇ = (17/2)(400+800) = ₹10,200.",
          semi: "Ex.(3): ₹1000 in 17th month; S₁₇ = 17 × 600 = ₹10,200.",
          en: "Ex.(3): Month 17 and ₹10,200 total.",
        },
        latex: "\\text{Ex.(3): } n = 17,\\quad S_{17} = 10,200",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.(1): } a=550,\\ t_{10}=775,\\ S_7=4375 \\\\ \\text{Ex.(2): } 20\\text{ mo} \\qquad \\text{Ex.(3): } n=17,\\ \\text{Rs. } 10,200 \\end{gathered}",
  },
  {
    id: "ex34-spiral-villages-salary",
    code: "p.76–77 • Ex.(4–6)",
    category: "examples",
    marks: 4,
    presetMode: "spiral-semicircles",
    prompt: {
      mr: "सोडवलेली उदा. (4–6) (पान ७६–७७): (4) 13 अर्धवर्तुळांचा वक्र = 143 सेमी; (5) 2020 साली साक्षर = 8000; (6) श्रीमती शेख 8 व्या वर्षी पगार ₹2,50,000.",
      semi: "Solved Ex.(4–6) (pp.76–77): 13-Semicircle Spiral (143 cm), Village Literacy (8000) & Shaikh Salary (8th yr).",
      en: "Textbook Ex. (4)–(6): Spiral Length, Population & Salary.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(4): } r_k = 0.5, 1, 1.5, \\dots \\\\ (13\\text{ semicircles}) \\\\ \\text{Ex.(5): } 2010..2020\\ (n=11) \\\\ a=4000,\\ d=400 \\\\ \\text{Ex.(6): } a=1,80,000,\\ d=10,000 \\\\ t_n=2,50,000 \\implies n=? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Ex.(4): अर्धपरिघ Pₖ = πrₖ ⇒ π/2, π, 3π/2, ... म्हणून a = d = π/2 ⇒ S₁₃ = (13/2)[π + 6π] = (13/2) × 7 × (22/7) = 143 सेमी!",
          semi: "Ex.(4): S₁₃ = (13/2)[2(π/2) + 12(π/2)] = (13/2) × 7π = 13 × 11 = 143 cm!",
          en: "Ex.(4): Sum of 13 semicircle arc lengths = 143 cm.",
        },
        latex: "S_{13} = \\frac{13}{2}\\times 7\\times \\frac{22}{7} = 143\\text{ cm}",
      },
      {
        hint: {
          mr: "Ex.(5): 2010 ते 2020 म्हणजे n = 11 ⇒ t₁₁ = 4000 + 10×400 = 8000 साक्षर लोक. Ex.(6): 2,50,000 = 1,80,000 + (n−1)10,000 ⇒ n = 8 वे वर्ष.",
          semi: "Ex.(5): n = 11 ⇒ 8,000 literate people. Ex.(6): (n−1)×10,000 = 70,000 ⇒ 8th year.",
          en: "Ex.(5) gives 8,000; Ex.(6) gives 8th year.",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(5): } t_{11} = 4000 + 4000 = 8000 \\\\ \\text{Ex.(6): } n - 1 = 7 \\implies n = 8^{\\text{th}}\\text{ year} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.(4): } 143\\text{ cm} \\qquad \\text{Ex.(5): } 8000 \\\\ \\text{Ex.(6): } 8^{\\text{th}}\\text{ year} \\end{gathered}",
  },
];

export const ALG3_M4_QUIZ: Alg3QuizQuestion[] = [
  {
    id: "alg3-m4-q1",
    question: {
      mr: "2016 या वर्षी 1 जानेवारीला ₹10, दुसऱ्या दिवशी ₹11... याप्रमाणे 31 डिसेंबर 2016 पर्यंत सानिकाची एकूण बचत किती?",
      semi: "Sanika saves ₹10, ₹11, ₹12... daily from 1 Jan to 31 Dec 2016. Find total saving:",
      en: "Set 3.4 Q1: Total savings in year 2016 starting ₹10/day (+₹1 daily):",
    },
    options: [
      { mr: "₹70,070", semi: "₹70,070", en: "₹70,070" },
      { mr: "₹70,455", semi: "₹70,455", en: "₹70,455" },
      { mr: "₹69,950", semi: "₹69,950", en: "₹69,950" },
      { mr: "₹71,200", semi: "₹71,200", en: "₹71,200" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "2016 हे लीप वर्ष असल्याने n = 366 ⇒ S₃₆₆ = 183 × (20 + 365) = ₹70,455.",
      semi: "2016 is a Leap Year (366 days)! S₃₆₆ = 183 × 385 = ₹70,455!",
      en: "With n = 366, (366/2)(20 + 365) = ₹70,455.",
    },
  },
  {
    id: "alg3-m4-q2",
    question: {
      mr: "0.5 सेमी, 1 सेमी, 1.5 सेमी... या क्रमाने 13 अर्धवर्तुळांनी तयार होणाऱ्या वक्राची एकूण लांबी किती?",
      semi: "Find total spiral length of 13 semicircles of radii 0.5, 1, 1.5... cm (π = 22/7):",
      en: "Textbook Ex. 4: Total length of 13 semicircles spiral:",
    },
    options: [
      { mr: "130 सेमी", semi: "130 cm", en: "130 cm" },
      { mr: "154 सेमी", semi: "154 cm", en: "154 cm" },
      { mr: "143 सेमी", semi: "143 cm", en: "143 cm" },
      { mr: "121 सेमी", semi: "121 cm", en: "121 cm" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "S₁₃ = (13/2) × 7 × (22/7) = 13 × 11 = 143 सेमी.",
      semi: "S₁₃ = (13/2) × 7π = 13 × 11 = 143 cm!",
      en: "(13/2) × 7 × (22/7) = 143 cm.",
    },
  },
  {
    id: "alg3-m4-q3",
    question: {
      mr: "9, 7, 5, ... आणि 24, 21, 18, ... या दोन्ही श्रेढींचे कितवे पद समान असेल?",
      semi: "For which n are nth terms of 9, 7, 5, ... and 24, 21, 18, ... equal?",
      en: "PS3 Q5: Value of n where 9, 7, 5... and 24, 21, 18... share the same term:",
    },
    options: [
      { mr: "n = 16 (पद = -21)", semi: "n = 16 (term = −21)", en: "n = 16 (term = −21)" },
      { mr: "n = 15 (पद = -19)", semi: "n = 15 (term = −19)", en: "n = 15 (term = −19)" },
      { mr: "n = 14 (पद = -17)", semi: "n = 14 (term = −17)", en: "n = 14 (term = −17)" },
      { mr: "n = 12 (पद = -13)", semi: "n = 12 (term = −13)", en: "n = 12 (term = −13)" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "11 − 2n = 27 − 3n ⇒ n = 16 व t₁₆ = 11 − 32 = −21.",
      semi: "11 − 2n = 27 − 3n ⇒ n = 16, where both equal −21!",
      en: "Both progressions pass through −21 at n = 16.",
    },
  },
  {
    id: "alg3-m4-q4",
    question: {
      mr: "एका A.P. साठी m·tₘ = n·tₙ (m ≠ n) असेल, तर t(m+n) = ?",
      semi: "If m times mth term equals n times nth term (m ≠ n), find (m+n)th term:",
      en: "PS3 Q13★: If m·tₘ = n·tₙ (m ≠ n), what is t(m+n)?",
    },
    options: [
      { mr: "m + n", semi: "m + n", en: "m + n" },
      { mr: "1", semi: "1", en: "1" },
      { mr: "m − n", semi: "m − n", en: "m − n" },
      { mr: "0", semi: "0", en: "0" },
    ],
    correctIndex: 3,
    explanation: {
      mr: "(m − n)[a + (m + n − 1)d] = 0 ⇒ a + (m + n − 1)d = t(m+n) = 0.",
      semi: "Factoring (m−n) ≠ 0 proves t(m+n) = 0 always!",
      en: "t(m+n) = 0 directly.",
    },
  },
];
