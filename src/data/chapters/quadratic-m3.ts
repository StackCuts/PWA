import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep, TrigQuizQuestion } from "@/data/chapters/trigonometry";

export type Alg2M3Mode =
  | "formula-machine"
  | "parabola-line"
  | "discriminant-wave"
  | "vieta-frame";

export interface Alg2M3Problem {
  id: string;
  code: string;
  category: "set24" | "set25a" | "set25b";
  marks: number;
  presetMode: Alg2M3Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: {
    hint: LocalizedText;
    latex: string;
  }[];
  answerLatex: string;
}

export const ALG2_M3_CONCEPTS: (ConceptStep & {
  linkedMode?: Alg2M3Mode;
})[] = [
  {
    id: "quadratic-formula-method",
    linkedMode: "formula-machine",
    title: {
      mr: "१. वर्गसमीकरण सोडवण्याचे सूत्र: x = (-b ± √(b² − 4ac)) / 2a (पान ३९–४१)",
      semi: "1. Quadratic Formula Derivation & Solving Step-by-Step (pp. 39–41)",
      en: "1. Deriving & Applying the Quadratic Formula",
    },
    body: {
      mr: "ax² + bx + c = 0 ला a ने भागून व पूर्ण वर्ग पद्धत वापरून व्यापक सूत्र मिळते: x = (-b ± √(b² − 4ac)) / 2a. येथे -b/(2a) हा परवलयाचा मध्य अक्ष असून ±√Δ/(2a) हे त्या मध्यापासून दोन्ही मुळांचे समान अंतर दर्शवते! प्रथम नेहमी Δ = b² − 4ac काढा आणि मग सूत्रात ठेवा.",
      semi: "Dividing ax²+bx+c=0 by a and completing the square yields x = (-b ± √(b² − 4ac)) / (2a). Geometrically, -b/(2a) is the parabola symmetry axis and ±√Δ/(2a) steps left/right to the two roots!",
      en: "Compare with ax² + bx + c = 0, compute Δ = b² − 4ac first, then substitute into x = (-b ± √Δ)/(2a).",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} \\\\ m^2-14m+13=0 \\\\ \\implies m = \\frac{14 \\pm \\sqrt{144}}{2} = 13, 1\\end{gathered}",
      },
    ],
  },
  {
    id: "parabola-line-p42",
    linkedMode: "parabola-line",
    title: {
      mr: "२. आलेख दृष्टिकोन: y = x² आणि y = 2x + 3 चा छेदनबिंदू (पान ४२)",
      semi: "2. Graphical Connection: Intersecting y = x² & y = 2x + 3 (p. 42)",
      en: "2. Solving x² = 2x + 3 Visually via Parabola-Line Intersection",
    },
    body: {
      mr: "समीकरण x² − 2x − 3 = 0 म्हणजेच x² = 2x + 3! जेव्हा आपण एकाच आलेखावर y = x² चा परवलय आणि y = 2x + 3 ही रेषा काढतो, तेव्हा हे दोन्ही आलेख (-1, 1) व (3, 9) बिंदूंत छेदतात. या छेदनबिंदूंचे x-निर्देशक (-1 व 3) हीच समीकरणाची मुळे असतात!",
      semi: "Rewriting x² − 2x − 3 = 0 as x² = 2x + 3 means finding where parabola y = x² crosses line y = 2x + 3: at (-1, 1) and (3, 9), giving exact roots x = -1 and x = 3!",
      en: "The x-coordinates of intersections between y = x² and y = 2x + 3 are the roots of x² − 2x − 3 = 0.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}x^2 - 2x - 3 = 0 \\iff x^2 = 2x + 3 \\\\ \\text{Crosses at }(-1,1),\\;(3,9) \\implies x = -1,\\;3\\end{gathered}",
      },
    ],
  },
  {
    id: "discriminant-nature",
    linkedMode: "discriminant-wave",
    title: {
      mr: "३. विवेचक Δ = b² − 4ac वरून मुळांचे स्वरूप ठरवणे (पान ४४–४५)",
      semi: "3. Discriminant Δ = b² − 4ac & Three Cases of Roots (pp. 44–45)",
      en: "3. Nature of Roots via Discriminant Δ",
    },
    body: {
      mr: "b² − 4ac ला विवेचक (Discriminant, Δ) म्हणतात. जर Δ > 0 असेल तर परवलय X-अक्षाला दोन बिंदूंत छेदतो (मुळे वास्तव व असमान); जर Δ = 0 असेल तर परवलय X-अक्षाला एकाच बिंदूत स्पर्श करतो (मुळे वास्तव व समान = -b/2a); जर Δ < 0 असेल तर परवलय X-अक्षापासून दूर तरंगतो (मुळे वास्तव नाहीत)!",
      semi: "Δ = b² − 4ac decides root nature: Δ > 0 cuts X-axis twice (Real & Unequal); Δ = 0 kisses X-axis at 1 point (Real & Equal); Δ < 0 floats off X-axis (Not Real)!",
      en: "Check the sign of Δ = b² − 4ac to classify roots as real & unequal (>0), real & equal (=0), or not real (<0).",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}\\Delta = b^2 - 4ac \\\\ \\Delta > 0:\\text{ Real \\& Unequal} \\\\ \\Delta = 0:\\text{ Real \\& Equal} \\\\ \\Delta < 0:\\text{ Not Real}\\end{gathered}",
      },
    ],
  },
  {
    id: "vieta-relations-framing",
    linkedMode: "vieta-frame",
    title: {
      mr: "४. मुळे व सहगुणक संबंध (α+β, αβ) आणि दिलेली मुळे घेऊन समीकरण तयार करणे (पान ४६–४९)",
      semi: "4. Vieta Sum α+β = -b/a, Product αβ = c/a & Framing Equation (pp. 46–49)",
      en: "4. Root–Coefficient Relations & Forming Quadratic Equations",
    },
    body: {
      mr: "जर α व β ही ax² + bx + c = 0 ची मुळे असतील, तर α + β = -b/a आणि α·β = c/a! यावरून α² + β² = (α+β)² − 2αβ व α³ + β³ = (α+β)³ − 3αβ(α+β) काढता येतात. तसेच α, β दिली असता समीकरण x² − (α+β)x + αβ = 0 असते.",
      semi: "For roots α and β: Sum α+β = -b/a and Product αβ = c/a. Conversely, given roots α and β, the quadratic is x² − (α+β)x + αβ = 0! Helpful identities: α²+β² = (α+β)²−2αβ.",
      en: "Use α+β = -b/a, αβ = c/a, and x² − (α+β)x + αβ = 0 to link coefficients and roots.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}\\alpha + \\beta = -\\frac{b}{a},\\qquad \\alpha\\beta = \\frac{c}{a} \\\\ x^2 - (\\alpha+\\beta)x + \\alpha\\beta = 0\\end{gathered}",
      },
    ],
  },
];

export const ALG2_M3_PROBLEMS: Alg2M3Problem[] = [
  // ================= SET 2.4 COMPLETE (Q1, Q2(1–6), Q3 + Activity) =================
  {
    id: "ps24-q1",
    code: "2.4 • Q1(1–3)",
    category: "set24",
    marks: 2,
    presetMode: "formula-machine",
    prompt: {
      mr: "सरावसंच 2.4 Q1: सामान्य रूपाशी तुलना करून a, b, c काढा — x²−7x+5=0, 2m²=5m−5, y²=7y.",
      semi: "Set 2.4 Q1(1)–(3): Compare with ax²+bx+c=0 and write values of a, b, c.",
      en: "Set 2.4 Q1(1)–(3): Rewrite in standard form and extract a, b, c.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;x^2-7x+5=0 \\\\ (2)\\;2m^2=5m-5 \\\\ (3)\\;y^2=7y\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) आधीच सामान्य रूपात आहे ⇒ a=1, b=-7, c=5. (2) डावीकडे आणा: 2m² − 5m + 5 = 0 ⇒ a=2, b=-5, c=5.",
          semi: "(1) Already standard ⇒ (1, -7, 5). (2) Move RHS to LHS: 2m² − 5m + 5 = 0 ⇒ (2, -5, 5).",
          en: "(1) (1, -7, 5); (2) 2m² − 5m + 5 = 0 gives (2, -5, 5).",
        },
        latex:
          "\\begin{gathered}(1)\\;a=1,\\;b=-7,\\;c=5 \\\\ (2)\\;2m^2-5m+5=0 \\implies (2,-5,5)\\end{gathered}",
      },
      {
        hint: {
          mr: "(3) y² − 7y + 0 = 0 (अचर पद गहाळ ⇒ c = 0!) म्हणून a=1, b=-7, c=0.",
          semi: "(3) y² − 7y + 0 = 0 (missing constant ⇒ c = 0!) ⇒ a=1, b=-7, c=0.",
          en: "(3) y² − 7y + 0 = 0 gives a=1, b=-7, c=0.",
        },
        latex: "y^2-7y+0=0 \\implies a=1,\\;b=-7,\\;c=0",
      },
    ],
    answerLatex:
      "\\begin{gathered}(1)(1,-7,5)\\quad (2)(2,-5,5) \\\\ (3)(1,-7,0)\\end{gathered}",
  },
  {
    id: "ps24-q2-1to3",
    code: "2.4 • Q2(1–3)",
    category: "set24",
    marks: 3,
    presetMode: "formula-machine",
    prompt: {
      mr: "सरावसंच 2.4 Q2(1)–(3) सूत्राने सोडवा: x²+6x+5=0, x²−3x−2=0, 3m²+2m−7=0.",
      semi: "Set 2.4 Q2(1)–(3): Solve using Quadratic Formula — (1) x²+6x+5=0, (2) x²−3x−2=0, (3) 3m²+2m−7=0.",
      en: "Set 2.4 Q2(1)–(3): Compute Δ and apply the quadratic formula.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;x^2+6x+5=0 \\\\ (2)\\;x^2-3x-2=0 \\\\ (3)\\;3m^2+2m-7=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) Δ = 36 − 20 = 16 ⇒ x = (-6 ± 4)/2 = -1, -5. (2) Δ = 9 + 8 = 17 ⇒ x = (3 ± √17)/2.",
          semi: "(1) Δ = 36−20 = 16 ⇒ (-6±4)/2 = -1, -5. (2) Δ = 9+8 = 17 ⇒ x = (3±√17)/2.",
          en: "(1) -1, -5; (2) (3 ± √17)/2.",
        },
        latex:
          "\\begin{gathered}(1)\\;x=\\tfrac{-6\\pm 4}{2}=-1,-5 \\\\ (2)\\;x=\\tfrac{3\\pm\\sqrt{17}}{2}\\end{gathered}",
      },
      {
        hint: {
          mr: "(3) a=3, b=2, c=-7 ⇒ Δ = 2² − 4(3)(-7) = 4 + 84 = 88 = 4×22! म्हणून m = (-2 ± 2√22)/6 = (-1 ± √22)/3.",
          semi: "(3) Δ = 4 + 84 = 88 ⇒ √88 = 2√22! Simplify ÷2: m = (-1 ± √22)/3!",
          en: "(3) Δ = 88 gives (-2 ± 2√22)/6 = (-1 ± √22)/3.",
        },
        latex:
          "\\begin{gathered}\\Delta = 4 + 84 = 88 \\\\ m = \\tfrac{-2\\pm 2\\sqrt{22}}{6} = \\tfrac{-1\\pm\\sqrt{22}}{3}\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(1)\\;-1,-5 \\quad (2)\\;\\tfrac{3\\pm\\sqrt{17}}{2} \\\\ (3)\\;\\tfrac{-1\\pm\\sqrt{22}}{3}\\end{gathered}",
  },
  {
    id: "ps24-q2-4to6",
    code: "2.4 • Q2(4–6)",
    category: "set24",
    marks: 3,
    presetMode: "formula-machine",
    prompt: {
      mr: "सरावसंच 2.4 Q2(4)–(6) सूत्राने सोडवा: 5m²−4m−2=0, y²+(1/3)y=2, 5x²+13x+8=0.",
      semi: "Set 2.4 Q2(4)–(6): Solve using formula — 5m²−4m−2=0, y²+(1/3)y=2, 5x²+13x+8=0.",
      en: "Set 2.4 Q2(4)–(6): Clear fraction in (5) first, then solve all three with formula.",
    },
    statementLatex:
      "\\begin{gathered}(4)\\;5m^2-4m-2=0 \\\\ (5)\\;y^2+\\tfrac{1}{3}y=2 \\\\ (6)\\;5x^2+13x+8=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(4) Δ = 16 + 40 = 56 = 4×14 ⇒ m = (4 ± 2√14)/10 = (2 ± √14)/5! (5) 3 ने गुणून 3y² + y − 6 = 0 ⇒ Δ = 1 + 72 = 73 ⇒ y = (-1 ± √73)/6.",
          semi: "(4) Δ=56 ⇒ √56=2√14 ⇒ (2±√14)/5. (5) ×3 ⇒ 3y²+y−6=0 ⇒ Δ=73 ⇒ (-1±√73)/6.",
          en: "(4) (2 ± √14)/5; (5) multiply by 3 for 3y²+y−6=0 ⇒ (-1 ± √73)/6.",
        },
        latex:
          "\\begin{gathered}(4)\\;m=\\tfrac{2\\pm\\sqrt{14}}{5} \\\\ (5)\\;3y^2+y-6=0 \\implies \\tfrac{-1\\pm\\sqrt{73}}{6}\\end{gathered}",
      },
      {
        hint: {
          mr: "(6) Δ = 13² − 4(5)(8) = 169 − 160 = 9 ⇒ x = (-13 ± 3)/10 = -1 किंवा -8/5!",
          semi: "(6) Δ = 169 − 160 = 9 ⇒ (-13 ± 3)/10 = -1 or -8/5!",
          en: "(6) Δ = 9 gives roots -1 and -8/5.",
        },
        latex: "x=\\tfrac{-13\\pm 3}{10} \\implies -1,\\;-\\tfrac{8}{5}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(4)\\;\\tfrac{2\\pm\\sqrt{14}}{5} \\quad (5)\\;\\tfrac{-1\\pm\\sqrt{73}}{6} \\\\ (6)\\;-1,\\;-\\tfrac{8}{5}\\end{gathered}",
  },
  {
    id: "ps24-q3-and-act",
    code: "2.4 • Q3 & p.43 Act.",
    category: "set24",
    marks: 3,
    presetMode: "parabola-line",
    prompt: {
      mr: "सरावसंच 2.4 Q3 (ओघतक्ता): x² + 2√3 x + 3 = 0 सोडवा, व p.43 कृती 2x² + 13x + 15 = 0 तीनही पद्धतींनी तपासा.",
      semi: "Set 2.4 Q3 Flowchart: Solve x² + 2√3 x + 3 = 0 & p.43 Activity 2x² + 13x + 15 = 0.",
      en: "Follow the Q3 flowchart for x² + 2√3 x + 3 = 0 and solve p.43 Activity.",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q3: }x^2 + 2\\sqrt{3}x + 3 = 0 \\\\ \\text{p.43 Act: }2x^2 + 13x + 15 = 0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q3: a=1, b=2√3, c=3 ⇒ b² − 4ac = (2√3)² − 4(1)(3) = 12 − 12 = 0! म्हणून x = (-2√3 ± 0)/2 = -√3, -√3 (समान मुळे!).",
          semi: "Q3: Δ = (2√3)² − 4(1)(3) = 12 − 12 = 0 ⇒ Both roots equal: -√3, -√3!",
          en: "Q3 has Δ = 0, giving equal roots -√3 and -√3.",
        },
        latex:
          "\\begin{gathered}\\Delta = 12 - 12 = 0 \\\\ x = \\tfrac{-2\\sqrt{3}\\pm 0}{2} = -\\sqrt{3},\\;-\\sqrt{3}\\end{gathered}",
      },
      {
        hint: {
          mr: "p.43 कृती 2x² + 13x + 15 = 0: अवयव (2x+3)(x+5)=0, किंवा सूत्र Δ=169−120=49 ⇒ (-13±7)/4 ⇒ तिन्ही पद्धतींनी समान मुळे -3/2 व -5 ✓!",
          semi: "p.43: (2x+3)(x+5)=0 OR Formula (-13±7)/4 ⇒ All 3 methods yield identical roots -3/2 and -5 ✓!",
          en: "All three methods produce roots -3/2 and -5 for 2x² + 13x + 15 = 0.",
        },
        latex: "(2x+3)(x+5)=0 \\implies -\\tfrac{3}{2},\\;-5",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q3: }-\\sqrt{3},\\;-\\sqrt{3} \\\\ \\text{p.43: }-\\tfrac{3}{2},\\;-5\\end{gathered}",
  },

  // ================= SET 2.5 (Q1–Q4) =================
  {
    id: "ps25-q1-act",
    code: "2.5 • Q1 Act.",
    category: "set25a",
    marks: 3,
    presetMode: "vieta-frame",
    prompt: {
      mr: "सरावसंच 2.5 Q1 कृती: (1) b²−4ac = 5 व -5 साठी मुळांचे स्वरूप; (2) α+β = -7, αβ = 5 वरून समीकरण; (3) 2x²−4x−3=0 साठी α+β व αβ.",
      semi: "Set 2.5 Q1(1)–(3) Activities: Nature from Δ = 5/-5, Framing from -7 & 5, Vieta for 2x²−4x−3=0.",
      en: "Complete all three Practice Set 2.5 Q1 activity boxes.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;\\Delta=5,\\;-5 \\\\ (2)\\;\\alpha+\\beta=-7,\\;\\alpha\\beta=5 \\\\ (3)\\;2x^2-4x-3=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) Δ = 5 (>0) ⇒ वास्तव व असमान (Real & Unequal); Δ = -5 (<0) ⇒ वास्तव नाहीत (Not Real). (2) x² − (-7)x + 5 = 0 ⇒ x² + 7x + 5 = 0!",
          semi: "(1) Δ=5 ⇒ Real & Unequal; Δ=-5 ⇒ Not Real. (2) x² − (-7)x + 5 = 0 ⇒ x² + 7x + 5 = 0!",
          en: "(1) Real & unequal / Not real; (2) x² + 7x + 5 = 0.",
        },
        latex:
          "\\begin{gathered}(1)\\;>0:\\text{Unequal},\\;<0:\\text{Not Real} \\\\ (2)\\;x^2+7x+5=0\\end{gathered}",
      },
      {
        hint: {
          mr: "(3) 2x²−4x−3=0 मध्ये a=2, b=-4, c=-3 ⇒ α+β = -(-4)/2 = 2 आणि αβ = -3/2.",
          semi: "(3) a=2, b=-4, c=-3 ⇒ α+β = -(-4)/2 = 2 and αβ = -3/2!",
          en: "(3) Sum = 2 and Product = -3/2.",
        },
        latex: "\\alpha+\\beta = 2,\\qquad \\alpha\\beta = -\\frac{3}{2}",
      },
    ],
    answerLatex: "\\text{All 3 Q1 activity boxes completed}",
  },
  {
    id: "ps25-q2-q3",
    code: "2.5 • Q2 & Q3",
    category: "set25a",
    marks: 3,
    presetMode: "discriminant-wave",
    prompt: {
      mr: "सरावसंच 2.5 Q2 (विवेचक काढा) व Q3 (मुळांचे स्वरूप ठरवा): सर्व ६ उपप्रश्न (करणी √2 सहित).",
      semi: "Set 2.5 Q2(1–3) & Q3(1–3): Find Δ = b²−4ac and determine nature of roots.",
      en: "Compute discriminants in Q2 and classify nature of roots in Q3.",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q2(1) }x^2+7x-1=0 \\\\ \\text{Q2(2) }2y^2-5y+10=0 \\\\ \\text{Q2(3) }\\sqrt{2}x^2+4x+2\\sqrt{2}=0 \\\\ \\text{Q3(1) }x^2-4x+4=0 \\\\ \\text{Q3(2) }2y^2-7y+2=0 \\\\ \\text{Q3(3) }m^2+2m+9=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q2(1) 49−4(1)(-1) = 53; Q2(2) 25−80 = -55; Q2(3) 4² − 4(√2)(2√2) = 16 − 16 = 0!",
          semi: "Q2: (1) 49+4 = 53; (2) 25−80 = -55; (3) 16 − 4(4) = 0!",
          en: "Q2 Δ values: 53, -55, and 0.",
        },
        latex:
          "\\begin{gathered}\\text{Q2: }(1)\\;53,\\quad (2)\\;-55 \\\\ (3)\\;16-16=0\\end{gathered}",
      },
      {
        hint: {
          mr: "Q3(1) Δ = 16−16 = 0 (वास्तव व समान); Q3(2) Δ = 49−16 = 33 > 0 (वास्तव व असमान); Q3(3) Δ = 4−36 = -32 < 0 (वास्तव नाहीत).",
          semi: "Q3: (1) Δ=0 ⇒ Real & Equal; (2) Δ=33>0 ⇒ Real & Unequal; (3) Δ=-32<0 ⇒ Not Real!",
          en: "Q3: (1) Real & equal; (2) Real & unequal; (3) Not real.",
        },
        latex:
          "\\begin{gathered}(1)\\;\\Delta=0\\;(\\text{Real \\& Equal}) \\\\ (2)\\;\\Delta=33\\;(\\text{Real \\& Unequal}) \\\\ (3)\\;\\Delta=-32\\;(\\text{Not Real})\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q2: }53,\\;-55,\\;0 \\\\ \\text{Q3: Real \\& Equal, Real \\& Unequal, Not Real}\\end{gathered}",
  },
  {
    id: "ps25-q4",
    code: "2.5 • Q4(1–4)",
    category: "set25a",
    marks: 3,
    presetMode: "vieta-frame",
    prompt: {
      mr: "सरावसंच 2.5 Q4(1)–(4): मुळे दिली असता वर्गसमीकरण तयार करा — (0,4), (3,-10), (1/2, -1/2), (2−√5, 2+√5).",
      semi: "Set 2.5 Q4(1)–(4): Form quadratic equations from roots: (0,4), (3,-10), (1/2,-1/2), (2−√5, 2+√5).",
      en: "Frame x² − (α+β)x + αβ = 0 for all 4 given root pairs.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;0,4 \\quad (2)\\;3,-10 \\\\ (3)\\;\\tfrac{1}{2},-\\tfrac{1}{2} \\quad (4)\\;2-\\sqrt{5},\\;2+\\sqrt{5}\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) बेरीज=4, गुण=0 ⇒ x²−4x=0. (2) बेरीज=-7, गुण=-30 ⇒ x²+7x−30=0. (3) बेरीज=0, गुण=-1/4 ⇒ x²−1/4=0 (किंवा 4x²−1=0).",
          semi: "(1) x²−4x=0. (2) Sum=-7, Prod=-30 ⇒ x²+7x−30=0. (3) Sum=0, Prod=-1/4 ⇒ x²−1/4=0.",
          en: "(1) x²−4x=0; (2) x²+7x−30=0; (3) x²−1/4=0.",
        },
        latex:
          "\\begin{gathered}(1)\\;x^2-4x=0 \\\\ (2)\\;x^2+7x-30=0 \\\\ (3)\\;x^2-\\tfrac{1}{4}=0\\end{gathered}",
      },
      {
        hint: {
          mr: "(4) α+β = (2−√5)+(2+√5) = 4; αβ = 2² − (√5)² = 4 − 5 = -1 ⇒ x² − 4x − 1 = 0!",
          semi: "(4) Sum = 4; Product = 4 − 5 = -1 ⇒ x² − 4x − 1 = 0!",
          en: "(4) Sum = 4, Product = 4 − 5 = -1 gives x² − 4x − 1 = 0.",
        },
        latex:
          "\\begin{gathered}\\alpha+\\beta=4,\\quad \\alpha\\beta=4-5=-1 \\\\ x^2-4x-1=0\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(1)\\;x^2-4x=0 \\\\ (2)\\;x^2+7x-30=0 \\\\ (3)\\;x^2-\\tfrac{1}{4}=0 \\\\ (4)\\;x^2-4x-1=0\\end{gathered}",
  },

  // ================= SET 2.5 STARRED (Q5–Q7★) + KEY EXS =================
  {
    id: "ps25-q5-q6",
    code: "2.5 • Q5 & Q6",
    category: "set25b",
    marks: 3,
    presetMode: "vieta-frame",
    prompt: {
      mr: "सरावसंच 2.5 Q5 (बेरीज = 2×गुणाकार) व Q6 (y² − 2y − 7 = 0 साठी α²+β², α³+β³ काढा).",
      semi: "Set 2.5 Q5 & Q6: Solve x²−4kx+k+3=0 (Sum=2·Prod) & find α²+β², α³+β³ for y²−2y−7=0.",
      en: "Solve higher-order Vieta identities in Q5 and Q6.",
    },
    statementLatex:
      "\\begin{gathered}\\text{Q5: }x^2-4kx+k+3=0\\;(\\alpha+\\beta=2\\alpha\\beta) \\\\ \\text{Q6: }y^2-2y-7=0\\implies \\alpha^2+\\beta^2,\\;\\alpha^3+\\beta^3\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q5: α+β = 4k आणि αβ = k+3! अटीनुसार 4k = 2(k+3) ⇒ 4k = 2k + 6 ⇒ 2k = 6 ⇒ k = 3!",
          semi: "Q5: α+β = 4k, αβ = k+3! Given 4k = 2(k+3) ⇒ 2k = 6 ⇒ k = 3!",
          en: "Q5: 4k = 2k + 6 gives k = 3.",
        },
        latex: "4k = 2(k+3) \\implies 2k = 6 \\implies k = 3",
      },
      {
        hint: {
          mr: "Q6: α+β = 2, αβ = -7! म्हणून α²+β² = 2² − 2(-7) = 4 + 14 = 18; आणि α³+β³ = 2³ − 3(-7)(2) = 8 + 42 = 50!",
          semi: "Q6: α+β = 2, αβ = -7 ⇒ α²+β² = 4 + 14 = 18; α³+β³ = 8 + 42 = 50!",
          en: "Q6: α²+β² = 18 and α³+β³ = 50.",
        },
        latex:
          "\\begin{gathered}\\alpha^2+\\beta^2 = 2^2-2(-7) = 18 \\\\ \\alpha^3+\\beta^3 = 2^3-3(-7)(2) = 50\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}\\text{Q5: }k = 3 \\\\ \\text{Q6: }18\\text{ and }50\\end{gathered}",
  },
  {
    id: "ps25-q7-star",
    code: "2.5 • Q7(1–2)★",
    category: "set25b",
    marks: 3,
    presetMode: "discriminant-wave",
    prompt: {
      mr: "सरावसंच 2.5 Q7★ (वास्तव व समान मुळे ⇒ Δ = 0): (1) 3y² + ky + 12 = 0 व (2) kx(x − 2) + 6 = 0 साठी k काढा.",
      semi: "Set 2.5 Q7(1)–(2)★ (Real & Equal Roots ⇒ Δ = 0): Find k for 3y²+ky+12=0 & kx(x−2)+6=0.",
      en: "Set 2.5 Q7★: Find k given real and equal roots, watching the a ≠ 0 rule in (2)!",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;3y^2 + ky + 12 = 0 \\\\ (2)\\;kx(x - 2) + 6 = 0\\;(\\Delta = 0)\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) Δ = k² − 4(3)(12) = k² − 144 = 0 ⇒ k² = 144 ⇒ k = 12 किंवा -12 (दोन्ही शक्य!).",
          semi: "(1) Δ = k² − 144 = 0 ⇒ k = 12 or -12!",
          en: "(1) k² = 144 gives k = ±12.",
        },
        latex: "k^2 - 144 = 0 \\implies k = 12\\text{ or }-12",
      },
      {
        hint: {
          mr: "(2) kx² − 2kx + 6 = 0 ⇒ Δ = (-2k)² − 4(k)(6) = 4k² − 24k = 4k(k − 6) = 0 ⇒ k = 0 किंवा 6! सावधान: k = 0 घेतल्यास वर्गसमीकरण उरत नाही (a ≠ 0), म्हणून k = 6!",
          semi: "(2) 4k(k − 6) = 0 ⇒ k = 0 or 6! Reject k = 0 because x² coeff a = k ≠ 0 ⇒ k = 6 ONLY!",
          en: "(2) Reject k = 0 (equation would lose x² term); hence k = 6.",
        },
        latex:
          "\\begin{gathered}4k^2 - 24k = 4k(k-6) = 0 \\\\ k \\neq 0 \\implies k = 6\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(1)\\;k = 12,\\;-12 \\\\ (2)\\;k = 6\\;(k \\neq 0)\\end{gathered}",
  },
  {
    id: "alg2-m3-p47-ex",
    code: "p.47–48 Exs",
    category: "set25b",
    marks: 3,
    presetMode: "vieta-frame",
    prompt: {
      mr: "पान ४७ उदाहरण (2): x² − 13x + k = 0 च्या मुळांतील फरक 7 आहे तर k काढा; व पान ४८ कृती I–II.",
      semi: "p.47 Ex(2): Difference between roots of x² − 13x + k = 0 is 7, find k & p.48 Framing Ex.",
      en: "Solve the classic root-difference example (p.47) and negative-roots example (p.48).",
    },
    statementLatex:
      "\\begin{gathered}x^2 - 13x + k = 0\\;(\\alpha - \\beta = 7) \\\\ \\text{Roots }-3,-7 \\implies \\text{Eq?}\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "α + β = 13 व α − β = 7 ⇒ बेरीज 2α = 20 ⇒ α = 10, β = 3! म्हणून k = α·β = 10 × 3 = 30.",
          semi: "α + β = 13 and α − β = 7 ⇒ 2α = 20 ⇒ α = 10, β = 3! Thus k = αβ = 30.",
          en: "Solving α+β=13 and α−β=7 gives α=10, β=3, so k = 30.",
        },
        latex:
          "\\begin{gathered}\\alpha+\\beta=13,\\;\\alpha-\\beta=7 \\\\ \\alpha=10,\\;\\beta=3 \\implies k = 30\\end{gathered}",
      },
      {
        hint: {
          mr: "पान ४८: मुळे -3, -7 ⇒ बेरीज = -10, गुणाकार = +21 ⇒ x² − (-10)x + 21 = 0 ⇒ x² + 10x + 21 = 0.",
          semi: "p.48: Roots -3, -7 ⇒ Sum = -10, Prod = 21 ⇒ x² + 10x + 21 = 0!",
          en: "With sum -10 and product 21, the equation is x² + 10x + 21 = 0.",
        },
        latex: "\\begin{gathered}x^2 - (-10)x + 21 = 0 \\\\ \\implies x^2 + 10x + 21 = 0\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}k = 30 \\\\ x^2 + 10x + 21 = 0\\end{gathered}",
  },
];

export const ALG2_M3_QUIZ: TrigQuizQuestion[] = [
  {
    id: "alg2-m3-q1",
    question: {
      mr: "[संकीर्ण 2 Q1(3) पान ५३] x² + kx + k = 0 ची मुळे वास्तव व समान असतील, तर k ची किंमत कोणती?",
      semi: "[PS 2 Q1(3) p.53] Roots of x² + kx + k = 0 are real and equal; find k:",
      en: "[Problem Set 2 Q1(3)] If roots of x² + kx + k = 0 are real & equal, k is:",
    },
    options: [
      { label: "0", correct: false },
      { label: "4", correct: false },
      { label: "0 or 4", correct: true },
      { label: "2", correct: false },
    ],
    explanation: {
      mr: "येथे a = 1 (k वर अवलंबून नाही!). म्हणून Δ = k² − 4k = k(k − 4) = 0 ⇒ k = 0 आणि k = 4 दोन्हीही वैध आहेत!",
      semi: "Here a = 1 (independent of k!), so k = 0 does NOT break degree 2! Δ = k(k − 4) = 0 ⇒ k = 0 or 4!",
      en: "Unlike kx²..., here a=1, so both k=0 and k=4 keep x² intact.",
    },
    explanationLatex: "k^2 - 4(1)(k) = 0 \\implies k(k-4)=0 \\implies k=0\\text{ or }4",
  },
  {
    id: "alg2-m3-q2",
    question: {
      mr: "[संकीर्ण 2 Q1(4) पान ५३] √2 x² − 5x + √2 = 0 साठी विवेचकाची (Δ) किंमत किती?",
      semi: "[PS 2 Q1(4) p.53] For √2 x² − 5x + √2 = 0, find the value of the discriminant:",
      en: "[Problem Set 2 Q1(4)] Discriminant of √2 x² − 5x + √2 = 0 is:",
    },
    options: [
      { label: "-5", correct: false },
      { label: "17", correct: true },
      { label: "√2", correct: false },
      { label: "2√2 − 5", correct: false },
    ],
    explanation: {
      mr: "a = √2, b = -5, c = √2 ⇒ Δ = (-5)² − 4(√2)(√2) = 25 − 4(2) = 25 − 8 = 17!",
      semi: "Δ = (-5)² − 4(√2)(√2) = 25 − 8 = 17!",
      en: "25 − 4×2 = 17.",
    },
    explanationLatex: "\\Delta = (-5)^2 - 4(\\sqrt{2})(\\sqrt{2}) = 25 - 8 = 17",
  },
  {
    id: "alg2-m3-q3",
    question: {
      mr: "[संकीर्ण 2 Q1(5) पान ५३] खालीलपैकी कोणत्या वर्गसमीकरणाची मुळे 3 व 5 आहेत?",
      semi: "[PS 2 Q1(5) p.53] Which of the following quadratic equations has roots 3 and 5?",
      en: "[Problem Set 2 Q1(5)] Equation with roots 3 and 5 is:",
    },
    options: [
      { label: "x² − 15x + 8 = 0", correct: false },
      { label: "x² − 8x + 15 = 0", correct: true },
      { label: "x² + 3x + 5 = 0", correct: false },
      { label: "x² + 8x − 15 = 0", correct: false },
    ],
    explanation: {
      mr: "बेरीज α+β = 3 + 5 = 8 आणि गुणाकार αβ = 3 × 5 = 15 ⇒ x² − 8x + 15 = 0!",
      semi: "Sum = 3+5 = 8, Product = 3×5 = 15 ⇒ x² − 8x + 15 = 0!",
      en: "x² − (Sum)x + Product = x² − 8x + 15 = 0.",
    },
    explanationLatex: "x^2 - (3+5)x + (3\\cdot 5) = x^2 - 8x + 15 = 0",
  },
  {
    id: "alg2-m3-q4",
    question: {
      mr: "[संकीर्ण 2 Q1(6) पान ५३] खालीलपैकी कोणत्या समीकरणाच्या मुळांची बेरीज -5 आहे?",
      semi: "[PS 2 Q1(6) p.53] Which equation has sum of roots equal to -5?",
      en: "[Problem Set 2 Q1(6)] Find the equation having sum of its roots = -5:",
    },
    options: [
      { label: "3x² − 15x + 3 = 0", correct: false },
      { label: "x² − 5x + 3 = 0", correct: false },
      { label: "x² + 3x − 5 = 0", correct: false },
      { label: "3x² + 15x + 3 = 0", correct: true },
    ],
    explanation: {
      mr: "3x² + 15x + 3 = 0 मध्ये α + β = -b/a = -15/3 = -5! (पर्याय A व B मध्ये बेरीज +5 येते.)",
      semi: "For 3x² + 15x + 3 = 0, α+β = -b/a = -15/3 = -5!",
      en: "-b/a = -15/3 = -5 for 3x² + 15x + 3 = 0.",
    },
    explanationLatex: "\\alpha+\\beta = -\\frac{b}{a} = -\\frac{15}{3} = -5",
  },
  {
    id: "alg2-m3-q5",
    question: {
      mr: "[संकीर्ण 2 Q1(7) पान ५३] √5 m² − √5 m + √5 = 0 ला कोणते विधान लागू पडते?",
      semi: "[PS 2 Q1(7) p.53] Which statement is true for √5 m² − √5 m + √5 = 0?",
      en: "[Problem Set 2 Q1(7)] Nature of roots of √5 m² − √5 m + √5 = 0:",
    },
    options: [
      { label: "Real and unequal roots", correct: false },
      { label: "Real and equal roots", correct: false },
      { label: "Roots are not real", correct: true },
      { label: "Three roots", correct: false },
    ],
    explanation: {
      mr: "Δ = (-√5)² − 4(√5)(√5) = 5 − 20 = -15 < 0 ⇒ मुळे वास्तव संख्या नाहीत!",
      semi: "Δ = 5 − 4(5) = 5 − 20 = -15 < 0 ⇒ Roots are NOT real!",
      en: "Δ = 5 − 20 = -15 < 0 means no real roots.",
    },
    explanationLatex: "\\Delta = (-\\sqrt{5})^2 - 4(\\sqrt{5})(\\sqrt{5}) = 5 - 20 = -15 < 0",
  },
  {
    id: "alg2-m3-q6",
    question: {
      mr: "[सरावसंच 2.5 Q7(2)] kx(x − 2) + 6 = 0 ची मुळे वास्तव व समान असल्यास k काढा:",
      semi: "[Set 2.5 Q7(2)] If kx(x − 2) + 6 = 0 has real & equal roots, k must be:",
      en: "[Set 2.5 Q7(2)] Value of k when kx(x − 2) + 6 = 0 has equal roots:",
    },
    options: [
      { label: "0 or 6", correct: false },
      { label: "6 only (k ≠ 0)", correct: true },
      { label: "0 only", correct: false },
      { label: "-6", correct: false },
    ],
    explanation: {
      mr: "kx² − 2kx + 6 = 0 मध्ये k = 0 घेतल्यास वर्गसमीकरण राहत नाही (0 = 6 असत्य!); म्हणून k = 6 ही एकच किंमत योग्य!",
      semi: "4k(k − 6) = 0 gives k = 0 or 6, but k = 0 makes a = 0 (not quadratic) ⇒ k = 6 only!",
      en: "k = 0 breaks a ≠ 0 and produces 6 = 0, so only k = 6 is valid.",
    },
    explanationLatex: "4k(k-6)=0,\\; a=k\\neq 0 \\implies k=6",
  },
];
