import type { LocalizedText } from "@/lib/i18n";
import type { ConceptStep } from "@/data/chapters/trigonometry";
import type { TrigQuizQuestion } from "@/data/chapters/trigonometry";

export type Alg2M2Mode =
  | "square-tile"
  | "split-middle"
  | "special-factors"
  | "divide-by-a";

export interface Alg2M2Problem {
  id: string;
  code: string;
  category: "set22a" | "set22b" | "set23";
  marks: number;
  presetMode: Alg2M2Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: {
    hint: LocalizedText;
    latex: string;
  }[];
  answerLatex: string;
}

export const ALG2_M2_CONCEPTS: (ConceptStep & {
  linkedMode?: Alg2M2Mode;
})[] = [
  {
    id: "split-mid-term",
    linkedMode: "split-middle",
    title: {
      mr: "१. अवयव पद्धती: मध्यपदाची फोड व शून्य-गुणनफल नियम (पान ३५)",
      semi: "1. Factorisation: Split bx into p + q where p × q = ac (p. 35)",
      en: "1. Factorising ax² + bx + c = 0 by Splitting the Middle Term",
    },
    body: {
      mr: "समीकरण x² − 4x − 5 = 0 चे (x − 5)(x + 1) = 0 असे रेषीय अवयव पाडल्यावर 'दोन संख्यांचा गुणाकार 0 असल्यास किमान एक संख्या 0 असते' या नियमाने x − 5 = 0 किंवा x + 1 = 0 ⇒ मुळे 5 व -1 मिळतात! असे दोन अवयव p, q शोधा की p + q = b आणि p × q = a·c.",
      semi: "Find two numbers p and q with sum p + q = b and product p × q = a·c. Split bx into px + qx, group pairs, factorise into linear brackets, and apply the Zero-Product Rule!",
      en: "Factor ax² + bx + c into two linear factors using p + q = b and pq = ac, then equate each factor to 0.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}p + q = b,\\qquad p \\times q = a \\cdot c \\\\ (x-5)(x+1)=0 \\implies x=5 \\text{ or } x=-1\\end{gathered}",
      },
    ],
  },
  {
    id: "special-surd-factors",
    linkedMode: "special-factors",
    title: {
      mr: "२. विशेष अवयव व करणी (√2, √3) रूपे — विभाजन सापळा टाळा! (पान ३६–३७)",
      semi: "2. Special Forms (3y² = 15y, x² = 3) & Surds √2, √3 (pp. 36–37)",
      en: "2. Zero-Constant Equations, Difference of Squares & Surd Quadratics",
    },
    body: {
      mr: "सावधान: 3y² = 15y मध्ये दोन्ही बाजूंना y ने भागू नका — अन्यथा y = 0 हे मूळ गहाळ होईल! त्याऐवजी 3y(y − 5) = 0 लिहून y = 0, 5 मिळवा. तर x² = k मध्ये k > 0 असल्यास (x+√k)(x−√k)=0 ⇒ ±√k मिळतात; तसेच करणी उदाहरणांत 6√3·(-√3) = -18 = 9×(-2) अशी फोड करा.",
      semi: "Never divide both sides by a variable in 3y² = 15y (that loses y = 0)! Pull 3y(y − 5) = 0 instead. Use a² − b² = (a+b)(a−b) for x² = 3 or m² = 11, giving ±√3 or ±√11.",
      en: "Never cancel a variable factor from both sides; bring all terms to LHS and factor or use difference of squares.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}3y^2 = 15y \\implies 3y(y-5)=0 \\;(y=0,5) \\\\ x^2 = 3 \\implies (x+\\sqrt{3})(x-\\sqrt{3})=0\\end{gathered}",
      },
    ],
  },
  {
    id: "completing-square-geo",
    linkedMode: "square-tile",
    title: {
      mr: "३. पूर्ण वर्ग पद्धती: x² + bx मध्ये (b/2)² का मिळवतात? (पान ३७–३८)",
      semi: "3. Completing the Square Geometry: Adding k = (b/2)² (pp. 37–38)",
      en: "3. Completing the Square Using k = (b/2)²",
    },
    body: {
      mr: "जेव्हा x² + 10x + 2 = 0 सारख्या समीकरणात अचर पदाचे सोपे अवयव पडत नाहीत, तेव्हा x² + bx ला पूर्ण वर्ग बनवण्यासाठी सहगुणक b च्या निम्म्याचा वर्ग k = (b/2)² (उदा. (10/2)² = 25) मिळवा व वजा करा. मग (x + 5)² − 23 = 0 तयार होऊन x + 5 = ±√23 मिळते!",
      semi: "When integer factorisation fails (e.g. x² + 10x + 2 = 0), match x² + bx + k = (x + b/2)², giving third term k = (b/2)² (here 5² = 25). Add & subtract 25 to get (x + 5)² = 23!",
      en: "For x² + bx + c = 0, complete the square by adding and subtracting (b/2)² to write (x + b/2)² = (b/2)² − c.",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}k = \\left(\\frac{b}{2}\\right)^2 \\implies x^2+bx+k = \\left(x+\\frac{b}{2}\\right)^2 \\\\ x^2+10x+2=0 \\implies (x+5)^2 = 23\\end{gathered}",
      },
    ],
  },
  {
    id: "divide-leading-a",
    linkedMode: "divide-by-a",
    title: {
      mr: "४. जेव्हा a ≠ 1 तेव्हा प्रथम a ने भागा! (5x² − 4x − 3 = 0, पान ३८)",
      semi: "4. Divide Entire Equation by Lead Coeff a First (p. 38)",
      en: "4. Completing the Square When Leading Coefficient a ≠ 1",
    },
    body: {
      mr: "जर ax² + bx + c = 0 मध्ये a ≠ 1 असेल (उदा. 5x² − 4x − 3 = 0 किंवा 9y² − 12y + 2 = 0), तर प्रथम संपूर्ण समीकरणाला a ने भागून x² चा सहगुणक 1 करा: x² − (4/5)x − 3/5 = 0. त्यानंतरच मधल्या सहगुणकाच्या निम्म्याचा वर्ग [(1/2)×(-4/5)]² = 4/25 मिळवा व वजा करा!",
      semi: "First divide every term by a to make x² coefficient 1 (e.g. ÷5 gives x² − (4/5)x − 3/5 = 0). Then compute third term k = (b_new / 2)² = (-2/5)² = 4/25 and solve!",
      en: "Always normalise ax² + bx + c = 0 to x² + (b/a)x + c/a = 0 by dividing by a before adding (b/2a)².",
    },
    formulas: [
      {
        latex:
          "\\begin{gathered}5x^2-4x-3=0 \\xrightarrow{\\div 5} x^2-\\tfrac{4}{5}x-\\tfrac{3}{5}=0 \\\\ \\left(x-\\tfrac{2}{5}\\right)^2 = \\tfrac{4}{25}+\\tfrac{3}{5} = \\tfrac{19}{25}\\end{gathered}",
      },
    ],
  },
];

export const ALG2_M2_PROBLEMS: Alg2M2Problem[] = [
  // ================= SET 2.2 Q1(1)-(6) =================
  {
    id: "ps22-q1-to-q3",
    code: "2.2 • Q1(1–3)",
    category: "set22a",
    marks: 2,
    presetMode: "split-middle",
    prompt: {
      mr: "सरावसंच 2.2 Q1(1)–(3): अवयव पद्धतीने सोडवा — x²−15x+54=0, x²+x−20=0, 2y²+27y+13=0.",
      semi: "Set 2.2 Q1(1)–(3): Solve by factorisation — (1) x²−15x+54=0, (2) x²+x−20=0, (3) 2y²+27y+13=0.",
      en: "Set 2.2 Q1(1)–(3): Factorise and find roots of all three quadratics.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;x^2-15x+54=0 \\\\ (2)\\;x^2+x-20=0 \\\\ (3)\\;2y^2+27y+13=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) +54 = (-9)×(-6) व बेरीज -15 ⇒ (x−9)(x−6)=0 ⇒ मुळे 9, 6. (2) -20 = 5×(-4) ⇒ (x+5)(x−4)=0 ⇒ मुळे -5, 4.",
          semi: "(1) 54 = (-9)(-6) ⇒ (x−9)(x−6)=0 ⇒ 9, 6. (2) -20 = 5(-4) ⇒ (x+5)(x−4)=0 ⇒ -5, 4.",
          en: "(1) (x−9)(x−6)=0 gives 9, 6; (2) (x+5)(x−4)=0 gives -5, 4.",
        },
        latex:
          "\\begin{gathered}(1)\\;(x-9)(x-6)=0 \\implies x=9,6 \\\\ (2)\\;(x+5)(x-4)=0 \\implies x=-5,4\\end{gathered}",
      },
      {
        hint: {
          mr: "(3) ac = 2×13 = 26 = 26×1! म्हणून 2y²+26y+1y+13=0 ⇒ 2y(y+13)+1(y+13)=0 ⇒ y = -1/2 किंवा -13.",
          semi: "(3) Product 2×13 = 26 = 26×1 ⇒ 2y(y+13)+1(y+13)=0 ⇒ (2y+1)(y+13)=0 ⇒ y = -1/2, -13.",
          en: "(3) (2y+1)(y+13)=0 gives -1/2 and -13.",
        },
        latex:
          "\\begin{gathered}2y^2+26y+y+13=0 \\\\ (2y+1)(y+13)=0 \\implies y=-\\tfrac{1}{2},-13\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(1)\\;9,6 \\quad (2)\\;-5,4 \\\\ (3)\\;-\\tfrac{1}{2},-13\\end{gathered}",
  },
  {
    id: "ps22-q4-to-q6",
    code: "2.2 • Q1(4–6)",
    category: "set22a",
    marks: 3,
    presetMode: "split-middle",
    prompt: {
      mr: "सरावसंच 2.2 Q1(4)–(6): सामान्यरूप करून सोडवा — 5m²=22m+15, 2x²−2x+1/2=0, 6x−2/x=1.",
      semi: "Set 2.2 Q1(4)–(6): Simplify & factorise — (4) 5m²=22m+15, (5) 2x²−2x+1/2=0, (6) 6x−2/x=1.",
      en: "Set 2.2 Q1(4)–(6): Clear fractions first where needed, then factorise.",
    },
    statementLatex:
      "\\begin{gathered}(4)\\;5m^2=22m+15 \\\\ (5)\\;2x^2-2x+\\tfrac{1}{2}=0 \\\\ (6)\\;6x-\\tfrac{2}{x}=1\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(4) 5m²−22m−15=0 (ac=-75=-25×3) ⇒ 5m(m−5)+3(m−5)=0 ⇒ m = 5, -3/5. (5) 2 ने गुणून 4x²−4x+1=0 ⇒ (2x−1)²=0 ⇒ x = 1/2, 1/2!",
          semi: "(4) 5m²−25m+3m−15=0 ⇒ (5m+3)(m−5)=0 ⇒ -3/5, 5. (5) ×2 ⇒ 4x²−4x+1=0 ⇒ (2x−1)²=0 ⇒ x=1/2, 1/2.",
          en: "(4) -3/5, 5; (5) multiply by 2 to get (2x−1)²=0 ⇒ 1/2, 1/2.",
        },
        latex:
          "\\begin{gathered}(4)\\;(5m+3)(m-5)=0 \\implies -\\tfrac{3}{5},5 \\\\ (5)\\;(2x-1)^2=0 \\implies \\tfrac{1}{2},\\tfrac{1}{2}\\end{gathered}",
      },
      {
        hint: {
          mr: "(6) x ने गुणून 6x² − x − 2 = 0 (ac = -12 = -4×3) ⇒ 6x²−4x+3x−2=0 ⇒ 2x(3x−2)+1(3x−2)=0 ⇒ x = 2/3, -1/2.",
          semi: "(6) ×x ⇒ 6x² − x − 2 = 0 ⇒ 2x(3x−2)+1(3x−2)=0 ⇒ (3x−2)(2x+1)=0 ⇒ x = 2/3, -1/2!",
          en: "(6) Clearing 1/x yields (3x−2)(2x+1)=0 ⇒ 2/3, -1/2.",
        },
        latex:
          "\\begin{gathered}6x^2-x-2=0 \\\\ (3x-2)(2x+1)=0 \\implies x=\\tfrac{2}{3},-\\tfrac{1}{2}\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(4)\\;-\\tfrac{3}{5},5 \\quad (5)\\;\\tfrac{1}{2},\\tfrac{1}{2} \\\\ (6)\\;\\tfrac{2}{3},-\\tfrac{1}{2}\\end{gathered}",
  },

  // ================= SET 2.2 Q1(7)-(12★) =================
  {
    id: "ps22-q7-act",
    code: "2.2 • Q1(7) Act.",
    category: "set22b",
    marks: 3,
    presetMode: "special-factors",
    prompt: {
      mr: "सरावसंच 2.2 (7) कृती: √2 x² + 7x + 5√2 = 0 चे अवयव पाडण्यासाठी चौकटी पूर्ण करा.",
      semi: "Set 2.2 Q1(7) Activity: Complete boxes to factorise √2 x² + 7x + 5√2 = 0.",
      en: "Set 2.2 Q1(7) Activity: Fill the activity boxes for √2 x² + 7x + 5√2 = 0.",
    },
    statementLatex: "\\sqrt{2}x^2 + 7x + 5\\sqrt{2} = 0",
    steps: [
      {
        hint: {
          mr: "येथे ac = √2 × 5√2 = 10 = 5 × 2 (बेरीज 5+2=7)! म्हणून √2 x² + [5x] + [2x] + 5√2 = 0 ⇒ x([√2 x + 5]) + √2([√2 x + 5]) = 0.",
          semi: "ac = √2×5√2 = 10 = 5×2! Split 7x = [5x] + [2x]: x([√2x + 5]) + √2([√2x + 5]) = 0.",
          en: "Notice √2·5√2 = 10 = 5×2, and 2 = √2·√2 so √2 factors out cleanly.",
        },
        latex:
          "\\begin{gathered}\\sqrt{2}x^2+[5x]+[2x]+5\\sqrt{2}=0 \\\\ x[\\sqrt{2}x+5]+\\sqrt{2}[\\sqrt{2}x+5]=0\\end{gathered}",
      },
      {
        hint: {
          mr: "([√2 x + 5])(x + √2) = 0 ⇒ [√2 x + 5] = 0 किंवा x + √2 = 0 ⇒ x = [-5/√2] किंवा x = -√2!",
          semi: "([√2x + 5])(x + √2) = 0 ⇒ √2x + 5 = 0 ⇒ x = [-5/√2] or x = -√2!",
          en: "(√2x + 5)(x + √2) = 0 gives roots -5/√2 and -√2.",
        },
        latex:
          "\\begin{gathered}[\\sqrt{2}x+5](x+\\sqrt{2})=0 \\\\ x=\\left[-\\tfrac{5}{\\sqrt{2}}\\right]\\text{ or }x=-\\sqrt{2}\\end{gathered}",
      },
    ],
    answerLatex: "-\\frac{5}{\\sqrt{2}},\\quad -\\sqrt{2}",
  },
  {
    id: "ps22-q8-q9",
    code: "2.2 • Q1(8–9)",
    category: "set22b",
    marks: 3,
    presetMode: "special-factors",
    prompt: {
      mr: "सरावसंच 2.2 Q1(8) करणी व Q1(9): 3x² − 2√6 x + 2 = 0 आणि 2m(m − 24) = 50 सोडवा.",
      semi: "Set 2.2 Q1(8)–(9): Solve 3x² − 2√6 x + 2 = 0 and 2m(m − 24) = 50.",
      en: "Set 2.2 Q1(8)–(9): Factorise the surd quadratic and expanded quadratic.",
    },
    statementLatex:
      "\\begin{gathered}(8)\\;3x^2 - 2\\sqrt{6}x + 2 = 0 \\\\ (9)\\;2m(m - 24) = 50\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(8) ac = 3×2 = 6 = (-√6)(-√6)! 3x² − √6 x − √6 x + 2 = 0 ⇒ √3x(√3x − √2) − √2(√3x − √2) = 0 ⇒ x = √(2/3), √(2/3).",
          semi: "(8) Split -2√6 x = -√6 x - √6 x ⇒ (√3x − √2)² = 0 ⇒ x = √(2/3), √(2/3)!",
          en: "(8) Recognising 3 = (√3)², 2 = (√2)², this is (√3x − √2)² = 0.",
        },
        latex:
          "\\begin{gathered}3x^2-\\sqrt{6}x-\\sqrt{6}x+2=0 \\\\ (\\sqrt{3}x-\\sqrt{2})^2=0 \\implies x=\\sqrt{\\tfrac{2}{3}},\\sqrt{\\tfrac{2}{3}}\\end{gathered}",
      },
      {
        hint: {
          mr: "(9) 2m² − 48m − 50 = 0 ⇒ 2 ने भागून m² − 24m − 25 = 0 ⇒ (m − 25)(m + 1) = 0 ⇒ m = 25, -1!",
          semi: "(9) 2m² − 48m − 50 = 0 ÷2 ⇒ m² − 24m − 25 = 0 ⇒ (m−25)(m+1)=0 ⇒ m = 25, -1!",
          en: "(9) Divide by 2 to get m² − 24m − 25 = 0 ⇒ roots 25 and -1.",
        },
        latex:
          "\\begin{gathered}m^2-24m-25=0 \\\\ (m-25)(m+1)=0 \\implies m=25,-1\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(8)\\;\\sqrt{\\tfrac{2}{3}},\\;\\sqrt{\\tfrac{2}{3}} \\\\ (9)\\;25,\\;-1\\end{gathered}",
  },
  {
    id: "ps22-q10-to-q12",
    code: "2.2 • Q1(10–12)",
    category: "set22b",
    marks: 2,
    presetMode: "special-factors",
    prompt: {
      mr: "सरावसंच 2.2 Q1(10)–(12): विशेष वर्गसमीकरणे सोडवा — 25m²=9, 7m²=21m, m²−11=0.",
      semi: "Set 2.2 Q1(10)–(12): Solve 25m² = 9, 7m² = 21m, and m² − 11 = 0.",
      en: "Set 2.2 Q1(10)–(12): Solve using difference of squares and common factor.",
    },
    statementLatex:
      "\\begin{gathered}(10)\\;25m^2=9 \\\\ (11)\\;7m^2=21m \\\\ (12)\\;m^2-11=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(10) 25m²−9 = (5m+3)(5m−3)=0 ⇒ -3/5, 3/5. (11) सावधान: m ने भागू नका! 7m(m−3)=0 ⇒ m = 0, 3.",
          semi: "(10) (5m+3)(5m−3)=0 ⇒ ±3/5. (11) Don't cancel m! 7m(m−3)=0 ⇒ 0, 3.",
          en: "(10) (5m+3)(5m−3)=0 ⇒ ±3/5; (11) 7m(m−3)=0 ⇒ 0, 3.",
        },
        latex:
          "\\begin{gathered}(10)\\;(5m+3)(5m-3)=0 \\implies \\pm\\tfrac{3}{5} \\\\ (11)\\;7m(m-3)=0 \\implies m=0,3\\end{gathered}",
      },
      {
        hint: {
          mr: "(12) m² − (√11)² = 0 ⇒ (m + √11)(m − √11) = 0 ⇒ m = -√11, √11!",
          semi: "(12) m² − (√11)² = (m+√11)(m−√11)=0 ⇒ m = ±√11!",
          en: "(12) Factor m² − 11 as (m+√11)(m−√11) = 0.",
        },
        latex: "(m+\\sqrt{11})(m-\\sqrt{11})=0 \\implies m=-\\sqrt{11},\\sqrt{11}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(10)\\;-\\tfrac{3}{5},\\tfrac{3}{5} \\quad (11)\\;0,3 \\\\ (12)\\;-\\sqrt{11},\\sqrt{11}\\end{gathered}",
  },

  // ================= SET 2.3 (COMPLETE Q1–Q6) + EXAMPLES =================
  {
    id: "ps23-q1-to-q3",
    code: "2.3 • Q1–Q3",
    category: "set23",
    marks: 3,
    presetMode: "square-tile",
    prompt: {
      mr: "सरावसंच 2.3 (1)–(3) पूर्ण वर्ग पद्धतीने सोडवा: x²+x−20=0, x²+2x−5=0, m²−5m=-3.",
      semi: "Set 2.3 Q1–Q3 (Completing Square): x²+x−20=0, x²+2x−5=0, m²−5m=-3.",
      en: "Set 2.3 Q1–Q3: Solve by completing the square.",
    },
    statementLatex:
      "\\begin{gathered}(1)\\;x^2+x-20=0 \\\\ (2)\\;x^2+2x-5=0 \\\\ (3)\\;m^2-5m=-3\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) तिसरे पद = (1/2)² = 1/4 ⇒ (x+1/2)² = 1/4 + 20 = 81/4 ⇒ x+1/2 = ±9/2 ⇒ x = 4, -5.",
          semi: "(1) Add k=(1/2)²=1/4 ⇒ (x+1/2)² = 81/4 ⇒ x = 4, -5.",
          en: "(1) (x + 1/2)² = 81/4 gives x = 4 and -5.",
        },
        latex:
          "\\begin{gathered}\\left(x+\\tfrac{1}{2}\\right)^2=\\tfrac{81}{4} \\\\ x=\\tfrac{9-1}{2}=4,\\;\\tfrac{-9-1}{2}=-5\\end{gathered}",
      },
      {
        hint: {
          mr: "(2) k = (2/2)² = 1 ⇒ (x+1)² = 1+5 = 6 ⇒ x = -1 ± √6. (3) k = (-5/2)² = 25/4 ⇒ (m−5/2)² = 25/4 − 3 = 13/4 ⇒ m = (5 ± √13)/2.",
          semi: "(2) Add k=1 ⇒ (x+1)²=6 ⇒ -1±√6. (3) Add k=25/4 ⇒ (m−5/2)²=13/4 ⇒ (5±√13)/2.",
          en: "(2) x = -1 ± √6; (3) (m − 5/2)² = 13/4 ⇒ (5 ± √13)/2.",
        },
        latex:
          "\\begin{gathered}(2)\\;(x+1)^2=6 \\implies -1\\pm\\sqrt{6} \\\\ (3)\\;\\left(m-\\tfrac{5}{2}\\right)^2=\\tfrac{13}{4} \\implies \\tfrac{5\\pm\\sqrt{13}}{2}\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(1)\\;4,-5 \\quad (2)\\;-1\\pm\\sqrt{6} \\\\ (3)\\;\\tfrac{5\\pm\\sqrt{13}}{2}\\end{gathered}",
  },
  {
    id: "ps23-q4-to-q6",
    code: "2.3 • Q4–Q6",
    category: "set23",
    marks: 3,
    presetMode: "divide-by-a",
    prompt: {
      mr: "सरावसंच 2.3 (4)–(6) प्रथम a ने भागून पूर्ण वर्ग पद्धत: 9y²−12y+2=0, 2y²+9y+10=0, 5x²=4x+7.",
      semi: "Set 2.3 Q4–Q6 (Divide by a first): 9y²−12y+2=0, 2y²+9y+10=0, 5x²=4x+7.",
      en: "Set 2.3 Q4–Q6: Divide by leading coefficient first, then complete the square.",
    },
    statementLatex:
      "\\begin{gathered}(4)\\;9y^2-12y+2=0 \\\\ (5)\\;2y^2+9y+10=0 \\\\ (6)\\;5x^2=4x+7\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(4) ÷9: y²−(4/3)y+2/9=0; k=(2/3)²=4/9 ⇒ (y−2/3)²=4/9−2/9=2/9 ⇒ y=(2±√2)/3.",
          semi: "(4) ÷9: y²−(4/3)y = -2/9; +4/9 ⇒ (y−2/3)²=2/9 ⇒ y=(2±√2)/3!",
          en: "(4) Divide by 9, add 4/9 to get (y − 2/3)² = 2/9.",
        },
        latex:
          "\\begin{gathered}\\left(y-\\tfrac{2}{3}\\right)^2=\\tfrac{2}{9} \\\\ y=\\tfrac{2+\\sqrt{2}}{3},\\;\\tfrac{2-\\sqrt{2}}{3}\\end{gathered}",
      },
      {
        hint: {
          mr: "(5) ÷2: y²+(9/2)y+5=0; k=(9/4)²=81/16 ⇒ (y+9/4)²=81/16−5=1/16 ⇒ y=-2, -5/2. (6) 5x²−4x−7=0 ÷5, k=4/25 ⇒ (x−2/5)²=39/25 ⇒ x=(2±√39)/5.",
          semi: "(5) ÷2, k=81/16 ⇒ (y+9/4)²=1/16 ⇒ -2, -5/2. (6) ÷5, k=4/25 ⇒ (x−2/5)²=39/25 ⇒ (2±√39)/5.",
          en: "(5) y = -2, -5/2; (6) x = (2 ± √39)/5.",
        },
        latex:
          "\\begin{gathered}(5)\\;\\left(y+\\tfrac{9}{4}\\right)^2=\\tfrac{1}{16} \\implies -2,-\\tfrac{5}{2} \\\\ (6)\\;\\left(x-\\tfrac{2}{5}\\right)^2=\\tfrac{39}{25} \\implies \\tfrac{2\\pm\\sqrt{39}}{5}\\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered}(4)\\;\\tfrac{2\\pm\\sqrt{2}}{3} \\quad (5)\\;-2,-\\tfrac{5}{2} \\\\ (6)\\;\\tfrac{2\\pm\\sqrt{39}}{5}\\end{gathered}",
  },
  {
    id: "alg2-m2-solved-pp35-39",
    code: "pp.35–39 Exs",
    category: "set23",
    marks: 3,
    presetMode: "split-middle",
    prompt: {
      mr: "पान ३५–३९ प्रमुख उदाहरणे: 6√3x²+7x=√3, 5x²−4x−3=0 आणि x²+8x−48=0 (दोन्ही रीती तुलना).",
      semi: "Pages 35–39 Key Textbook Exs: 6√3x²+7x=√3, 5x²−4x−3=0 & x²+8x−48=0 (Both Methods).",
      en: "Compare factorisation and completing-the-square on key textbook solved examples.",
    },
    statementLatex:
      "\\begin{gathered}\\text{p.36: }6\\sqrt{3}x^2+7x=\\sqrt{3} \\\\ \\text{p.38: }5x^2-4x-3=0 \\\\ \\text{p.39: }x^2+8x-48=0\\end{gathered}",
    steps: [
      {
        hint: {
          mr: "p.36: 6√3·(-√3)=-18 = 9×(-2) ⇒ (2x+√3)(3√3x−1)=0 ⇒ -√3/2, 1/(3√3). p.38: ÷5 व k=4/25 ⇒ (x−2/5)²=19/25 ⇒ (2±√19)/5.",
          semi: "p.36: (2x+√3)(3√3x−1)=0 ⇒ -√3/2, 1/(3√3). p.38: (x−2/5)²=19/25 ⇒ (2±√19)/5.",
          en: "p.36 gives -√3/2 and 1/(3√3); p.38 gives (2 ± √19)/5.",
        },
        latex:
          "\\begin{gathered}\\text{p.36: }-\\tfrac{\\sqrt{3}}{2},\\;\\tfrac{1}{3\\sqrt{3}} \\\\ \\text{p.38: }\\tfrac{2\\pm\\sqrt{19}}{5}\\end{gathered}",
      },
      {
        hint: {
          mr: "p.39 x²+8x−48=0 — रीत I (पूर्ण वर्ग): (x+4)²=64 ⇒ x=4, -12; रीत II (अवयव): (x+12)(x−4)=0 ⇒ -12, 4 (दोन्हीतून समान मुळे ✓!).",
          semi: "p.39 Both methods give same roots: Completing Square (x+4)²=64 OR Factor (x+12)(x−4)=0 ⇒ 4, -12!",
          en: "p.39 demonstrates that both methods give identical roots 4 and -12.",
        },
        latex: "(x+4)^2=64 \\iff (x+12)(x-4)=0 \\implies 4,-12",
      },
    ],
    answerLatex: "\\text{Roots verified by both methods!}",
  },
];

export const ALG2_M2_QUIZ: TrigQuizQuestion[] = [
  {
    id: "alg2-m2-q1",
    question: {
      mr: "x² + 10x + 2 = 0 चे पूर्ण वर्ग पद्धतीने रूपांतर करताना कोणते तिसरे पद (k) मिळवावे व वजा करावे?",
      semi: "In x² + 10x + 2 = 0, what third term k = (b/2)² must be added & subtracted?",
      en: "What third term completes the square for x² + 10x + 2 = 0?",
    },
    options: [
      { label: "5", correct: false },
      { label: "25", correct: true },
      { label: "10", correct: false },
      { label: "100", correct: false },
    ],
    explanation: {
      mr: "k = (b/2)² = (10/2)² = 5² = 25! म्हणून x² + 10x + 25 − 25 + 2 = (x+5)² − 23 = 0.",
      semi: "Third term k = (10/2)² = 25, converting x²+10x+2 into (x+5)² − 23 = 0!",
      en: "(10/2)² = 5² = 25.",
    },
    explanationLatex: "k = \\left(\\frac{10}{2}\\right)^2 = 5^2 = 25",
  },
  {
    id: "alg2-m2-q2",
    question: {
      mr: "[सरावसंच 2.2 Q11 सापळा] 7m² = 21m या वर्गसमीकरणाची मुळे कोणती?",
      semi: "[Set 2.2 Q11 Trap] What are ALL roots of 7m² = 21m?",
      en: "[Set 2.2 Q11] Solve 7m² = 21m completely:",
    },
    options: [
      { label: "Only m = 3", correct: false },
      { label: "m = 0 and m = 3", correct: true },
      { label: "m = 0 and m = -3", correct: false },
      { label: "m = 7 and m = 21", correct: false },
    ],
    explanation: {
      mr: "कधीही चला m ने भागू नका! 7m² − 21m = 0 ⇒ 7m(m − 3) = 0 ⇒ m = 0 किंवा m = 3.",
      semi: "Never divide both sides by m! Rewrite as 7m(m − 3) = 0 ⇒ m = 0 or m = 3!",
      en: "Factoring 7m(m − 3) = 0 preserves both roots 0 and 3.",
    },
    explanationLatex: "7m^2 - 21m = 0 \\implies 7m(m-3)=0 \\implies m=0,\\;3",
  },
  {
    id: "alg2-m2-q3",
    question: {
      mr: "[सरावसंच 2.3 Q4] 9y² − 12y + 2 = 0 ला प्रथम ९ ने भागल्यावर पूर्ण वर्ग करण्यासाठी कोणते पद मिळवावे?",
      semi: "[Set 2.3 Q4] After dividing 9y² − 12y + 2 = 0 by 9, which third term completes the square?",
      en: "After dividing 9y² − 12y + 2 = 0 by 9, what third term k completes the square?",
    },
    options: [
      { label: "4 / 9", correct: true },
      { label: "16 / 9", correct: false },
      { label: "36", correct: false },
      { label: "2 / 9", correct: false },
    ],
    explanation: {
      mr: "9 ने भागून y² − (4/3)y + 2/9 = 0 मिळते. तिसरे पद = [(1/2)×(-4/3)]² = (-2/3)² = 4/9!",
      semi: "Dividing by 9 gives b_new = -4/3 ⇒ k = (-4/6)² = (-2/3)² = 4/9!",
      en: "With y² − (4/3)y + 2/9 = 0, half of -4/3 is -2/3, squared gives 4/9.",
    },
    explanationLatex: "\\left(-\\frac{1}{2}\\cdot\\frac{4}{3}\\right)^2 = \\left(-\\frac{2}{3}\\right)^2 = \\frac{4}{9}",
  },
  {
    id: "alg2-m2-q4",
    question: {
      mr: "[पान ३६ उदा. 4] x² = 3 ची अवयव पद्धतीने मुळे कोणती?",
      semi: "[p.36 Ex.4] What are the roots of x² = 3?",
      en: "[p.36 Ex.4] Solve x² = 3:",
    },
    options: [
      { label: "Only 3", correct: false },
      { label: "√3 only", correct: false },
      { label: "-√3 and +√3", correct: true },
      { label: "-3 and +3", correct: false },
    ],
    explanation: {
      mr: "x² − (√3)² = 0 ⇒ (x + √3)(x − √3) = 0 ⇒ x = -√3 किंवा +√3!",
      semi: "Factor x² − (√3)² = (x+√3)(x−√3) = 0 ⇒ x = -√3 and +√3!",
      en: "Difference of squares gives two real surd roots ±√3.",
    },
    explanationLatex: "x^2 - (\\sqrt{3})^2 = (x+\\sqrt{3})(x-\\sqrt{3}) = 0",
  },
  {
    id: "alg2-m2-q5",
    question: {
      mr: "[सरावसंच 2.2 Q7] √2 x² + 7x + 5√2 = 0 मध्ये 7x ची कोणती फोड योग्य आहे?",
      semi: "[Set 2.2 Q7] For √2 x² + 7x + 5√2 = 0, how should 7x be split?",
      en: "[Set 2.2 Q7] Correct middle-term split for √2 x² + 7x + 5√2 = 0:",
    },
    options: [
      { label: "6x + x", correct: false },
      { label: "5x + 2x", correct: true },
      { label: "4x + 3x", correct: false },
      { label: "7x + 0", correct: false },
    ],
    explanation: {
      mr: "a·c = √2 × 5√2 = 5×2 = 10! आणि 5 + 2 = 7 व 5 × 2 = 10, म्हणून 5x + 2x ही अचूक फोड आहे.",
      semi: "Product a·c = √2 × 5√2 = 10; 5 + 2 = 7 and 5 × 2 = 10 ⇒ split 7x = 5x + 2x!",
      en: "Since a·c = 10 and b = 7, split 7x into 5x + 2x.",
    },
    explanationLatex: "\\sqrt{2}\\cdot 5\\sqrt{2} = 10 = 5 \\times 2,\\quad 5+2=7",
  },
  {
    id: "alg2-m2-q6",
    question: {
      mr: "[सरावसंच 2.2 Q1(6)] 6x − 2/x = 1 याचे सामान्य वर्गसमीकरण कोणते व मुळे कोणती?",
      semi: "[Set 2.2 Q1(6)] Clearing fractions in 6x − 2/x = 1 gives which factors & roots?",
      en: "[Set 2.2 Q1(6)] Solve 6x − 2/x = 1:",
    },
    options: [
      { label: "2/3 and -1/2", correct: true },
      { label: "-2/3 and 1/2", correct: false },
      { label: "3/2 and -2", correct: false },
      { label: "1/3 and -1", correct: false },
    ],
    explanation: {
      mr: "x ने गुणून 6x² − x − 2 = 0 ⇒ (3x − 2)(2x + 1) = 0 ⇒ x = 2/3 किंवा -1/2.",
      semi: "Multiply by x ⇒ 6x² − x − 2 = 0 ⇒ (3x − 2)(2x + 1) = 0 ⇒ x = 2/3, -1/2!",
      en: "6x² − x − 2 = (3x−2)(2x+1) = 0 gives roots 2/3 and -1/2.",
    },
    explanationLatex: "6x^2 - x - 2 = (3x-2)(2x+1) = 0",
  },
];
