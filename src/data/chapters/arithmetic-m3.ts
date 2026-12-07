import type { LocalizedText } from "@/lib/i18n";
import type { Alg3ConceptStep, Alg3QuizQuestion } from "./arithmetic-progression";

export type Alg3M3Mode =
  | "gauss-pairing"
  | "odd-even-tiles"
  | "activity-flow"
  | "consecutive-sym";

export interface Alg3M3Problem {
  id: string;
  code: string;
  category: "set33" | "examples";
  marks: 2 | 3 | 4;
  presetMode: Alg3M3Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALG3_M3_CONCEPTS: (Alg3ConceptStep & { linkedMode: Alg3M3Mode })[] = [
  {
    id: "alg3-m3-c1",
    linkedMode: "gauss-pairing",
    title: {
      mr: "१. कार्ल गाऊस यांची झटकन बेरीज व Sₙ चे सूत्र (पान ६८–७०)",
      semi: "1. Gauss Reversed Staircase Lock (2·Sₙ = n(t₁ + tₙ))",
      en: "1. Carl Gauss Doubling Trick & Derivation of Sₙ",
    },
    formula:
      "\\begin{gathered} S_n = \\frac{n}{2}\\left[2a + (n-1)d\\right] \\\\ S_n = \\frac{n}{2}\\left[t_1 + t_n\\right] \\end{gathered}",
    explanation: {
      mr: "1+2+...+100 मध्ये उलट क्रम (100+99+...+1) जोडल्यास प्रत्येक जोडीची बेरीज 101 येते — 100 वेळा! म्हणजेच दुप्पट पायऱ्या जोडून आयत तयार होतो. म्हणून 2Sₙ = n(t₁ + tₙ) ⇒ Sₙ = (n/2)[2a + (n−1)d]!",
      semi: "Place an inverted copy of the staircase on top of itself! Every column locks to exact equal height (t₁ + tₙ), forming a solid n × (t₁ + tₙ) block of 2·Sₙ! Slide Fold % to 100% to lock it!",
      en: "Reversing and adding the A.P. pairs each term into identical totals (2a + (n−1)d). Dividing by 2 yields Sₙ.",
    },
  },
  {
    id: "alg3-m3-c2",
    linkedMode: "odd-even-tiles",
    title: {
      mr: "२. पहिल्या n नैसर्गिक, सम आणि विषम संख्यांची बेरीज (पान ७०–७१)",
      semi: "2. Special Sums: Natural n(n+1)/2, Even n(n+1), Odd n²",
      en: "2. Sum of First n Natural, Even & Odd Numbers",
    },
    formula:
      "\\begin{gathered} 1+2+\\dots+n = \\frac{n(n+1)}{2} \\\\ 2+4+\\dots+2n = n(n+1) \\\\ 1+3+5+\\dots+(2n-1) = n^2 \\end{gathered}",
    explanation: {
      mr: "पहिल्या n विषम संख्या (1, 3, 5, 7, ...) एकामागोमाग जोडल्यास थेट n × n चा परिपूर्ण चौरस तयार होतो, म्हणून बेरीज n² येते! सम संख्यांचा आयत n × (n+1) बनतो.",
      semi: "Switch between Odd Tiles (each new L-layer 1, 3, 5, 7... completes an exact n×n square = n²!) and Even Tiles (builds an n × (n+1) rectangle!).",
      en: "Adding odd gnomons forms squares of area n², while adding even layers builds n × (n+1) rectangles.",
    },
  },
  {
    id: "alg3-m3-c3",
    linkedMode: "activity-flow",
    title: {
      mr: "३. द्वि-चरण पॅटर्न: आधी tₙ ने n काढा, मग Sₙ (Ex. 4 व 3.3 Q5)",
      semi: "3. Two-Step Board Pattern: Find n via tₙ, Then Compute Sₙ",
      en: "3. Finding Term Count n Before Summing (Ex. 4 & Set 3.3 Q5)",
    },
    formula:
      "\\begin{gathered} t_n = a+(n-1)d \\implies n \\\\ S_n = \\frac{n}{2}[t_1 + t_n] \\end{gathered}",
    explanation: {
      mr: "‘1 ते 140 मधील 4 ने विभाज्य’ किंवा ‘1 ते 150 मधील विषम’ संख्यांची बेरीज विचारल्यास आधी शेवटच्या पदावरून (136 किंवा 149) एकूण संख्या n काढावी लागते, आणि मगच Sₙ वापरतात.",
      semi: "When only first & last terms are known (like 4, 8, ..., 136 between 1 and 140), step 1 finds n = 34 using tₙ, then step 2 pairs (4 + 136) into S₃₄ = 2380!",
      en: "Always determine n from tₙ first when counting multiples in an interval, then evaluate Sₙ.",
    },
  },
  {
    id: "alg3-m3-c4",
    linkedMode: "consecutive-sym",
    title: {
      mr: "४. सममित पदे व मधल्या पदाचा शॉर्टकट (3.3 Q6★–Q9★)",
      semi: "4. Symmetric Terms (a−d, a, a+d) & Middle Term Shortcut",
      en: "4. Consecutive Terms Choice & Middle-Term Symmetry",
    },
    formula:
      "\\begin{gathered} (a-d) + a + (a+d) = 3a \\\\ S_{55} = 55\\,t_{28} \\end{gathered}",
    explanation: {
      mr: "3 क्रमागत पदे a−d, a, a+d मानल्यास बेरजेत (−d) आणि (+d) परस्परांना रद्द करतात, त्यामुळे थेट a मिळतो! तसेच 55 पदांच्या बेरजेत 28 वे पद हे अगदी मध्यभागी असल्याने t₂₈ = S₅₅ / 55 = 60 येते!",
      semi: "Look at the 3D balance beam: (a − d) and (a + d) cancel d cleanly! That same symmetry makes S₅₅ = 55 × (middle term t₂₈) ⇒ t₂₈ = 3300/55 = 60!",
      en: "Choosing symmetric terms cancels d immediately in sums; for odd n, Sₙ equals n times the middle term.",
    },
  },
];

export const ALG3_M3_PROBLEMS: Alg3M3Problem[] = [
  // ── Practice Set 3.3 (Pages 72–73) ──
  {
    id: "ps33-q1-q2",
    code: "3.3 • Q1 & Q2",
    category: "set33",
    marks: 3,
    presetMode: "odd-even-tiles",
    prompt: {
      mr: "सरावसंच 3.3 प्रश्न 1 व 2: (1) a=6, d=3 तर S₂₇ कृती पूर्ण करा. (2) पहिल्या 123 सम नैसर्गिक संख्यांची बेरीज काढा.",
      semi: "Set 3.3 Q1 & Q2: Complete S₂₇ activity boxes (a=6, d=3) and find sum of first 123 even numbers.",
      en: "Practice Set 3.3 Q1 & Q2: S₂₇ activity & first 123 even natural numbers.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q1: } a=6,\\ d=3 \\implies S_{27} = ? \\\\ \\text{Q2: } 2 + 4 + 6 + \\dots \\ (123\\text{ terms}) = ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q1 चौकटी: Sₙ = (n/2)[2a + (n−1)d]; S₂₇ = (27/2)[12 + (27−1)×3] = (27/2) × [90] = 27 × 45 = 1215.",
          semi: "Q1 boxes: [2a], [3], [90], [1215]. Since 12 + 26×3 = 12 + 78 = 90 and 90/2 = 45, 27×45 = 1215.",
          en: "Q1 boxes evaluate step by step to 1215.",
        },
        latex:
          "\\begin{gathered} S_{27} = \\frac{27}{2}[2(6) + (27-1)(3)] \\\\ = \\frac{27}{2}\\times 90 = 27\\times 45 = 1215 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q2: पहिल्या 123 सम नैसर्गिक संख्या (a=2, d=2, n=123). सूत्र Sₙ = n(n+1) = 123 × 124 = 15,252.",
          semi: "Q2: Using first n even sum = n(n+1) [or (123/2)(4 + 122×2)]: 123 × 124 = 15,252.",
          en: "Q2: S₁₂₃ = 123 × 124 = 15,252.",
        },
        latex:
          "\\begin{gathered} \\text{Q2: } S_{123} = 123(123+1) \\\\ = 123\\times 124 = 15,252 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Q1: } S_{27} = 1215 \\qquad | \\qquad \\text{Q2: } 15,252",
  },
  {
    id: "ps33-q3-q4",
    code: "3.3 • Q3 & Q4",
    category: "set33",
    marks: 4,
    presetMode: "gauss-pairing",
    prompt: {
      mr: "सरावसंच 3.3 प्रश्न 3 व 4: (3) 1 व 350 मधील सर्व सम संख्यांची बेरीज; (4) t₁₉ = 52 आणि t₃₈ = 128 तर पहिल्या 56 पदांची बेरीज काढा.",
      semi: "Set 3.3 Q3 & Q4: (3) Sum of all even numbers between 1 and 350; (4) t₁₉=52, t₃₈=128 ⇒ S₅₆.",
      en: "Practice Set 3.3 Q3 & Q4: Even integers in (1, 350) & S₅₆ from two terms.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q3: } 2, 4, 6, \\dots, 348 \\quad (S_n=?) \\\\ \\text{Q4: } t_{19} = 52,\\ t_{38} = 128 \\implies S_{56} = ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q3: 1 व 350 मधील (between) सम संख्या 2, 4, ..., 348 आहेत. a=2, d=2, tₙ=348 ⇒ 348 = 2n ⇒ n = 174.",
          semi: "Q3: Between 1 and 350 means strictly 2 to 348! Here 348 = 2n ⇒ n = 174.",
          en: "Q3: 174 even integers between 1 and 350.",
        },
        latex:
          "\\begin{gathered} S_{174} = \\frac{174}{2}[2 + 348] \\\\ = 87 \\times 350 = 30,450 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q4: a + 18d = 52 (I) आणि a + 37d = 128 (II) ⇒ 19d = 76 ⇒ d = 4, a = −20. दोन्ही समीकरणे जोडल्यास 2a + 55d = 180 थेट मिळते!",
          semi: "Q4: a+18d=52 & a+37d=128 ⇒ 19d=76 ⇒ d=4, a=−20. Adding equations directly gives 2a + 55d = 180!",
          en: "Q4: Note 19 + 38 − 1 = 56, so adding t₁₉ and t₃₈ directly gives 2a + 55d = 180!",
        },
        latex:
          "\\begin{gathered} (a+18d) + (a+37d) = 52 + 128 \\\\ \\implies 2a + 55d = 180 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q4: आता S₅₆ = (56/2)[2a + 55d] = 28 × 180 = 5,040.",
          semi: "Q4: S₅₆ = (56/2)(180) = 28 × 180 = 5,040.",
          en: "Q4: Substitute 2a + 55d = 180 into S₅₆.",
        },
        latex: "S_{56} = \\frac{56}{2}[180] = 28 \\times 180 = 5040",
      },
    ],
    answerLatex: "\\text{Q3: } 30,450 \\qquad | \\qquad \\text{Q4: } S_{56} = 5040",
  },
  {
    id: "ps33-q5-act",
    code: "3.3 • Q5 Act.",
    category: "set33",
    marks: 3,
    presetMode: "activity-flow",
    prompt: {
      mr: "सरावसंच 3.3 प्रश्न 5 (कृती फ्लोचार्ट): 1 व 140 दरम्यान 4 ने भाग जाणाऱ्या नैसर्गिक संख्यांची बेरीज काढा.",
      semi: "Set 3.3 Q5 (Activity): Sum of natural numbers between 1 & 140 divisible by 4.",
      en: "Practice Set 3.3 Q5 Flowchart: Numbers between 1 and 140 divisible by 4.",
    },
    statementLatex: "4, 8, 12, \\dots, 136 \\implies n = ?,\\quad S_n = ?",
    steps: [
      {
        hint: {
          mr: "येथे a = [4], d = [4], tₙ = [136]. यावरून tₙ = a + (n−1)d वापरून 136 = 4 + (n−1)×4 ⇒ 4n = 136 ⇒ n = [34].",
          semi: "Fill boxes: n=[34], a=[4], d=[4], tₙ=[136] ⇒ 136 = [4] + (n−1)×[4] ⇒ n = [34].",
          en: "Solving 4n = 136 yields n = 34.",
        },
        latex:
          "\\begin{gathered} 136 = 4 + (n-1)\\times 4 \\\\ \\implies 4n = 136 \\implies n = 34 \\end{gathered}",
      },
      {
        hint: {
          mr: "आता S₃₄ = (34/2)[2(4) + (34−1)(4)] = 17 × [8 + 132] = 17 × 140 = 2380.",
          semi: "S₃₄ = (34/2)[8 + 132] = 17 × 140 = [2380].",
          en: "17 × 140 = 2380.",
        },
        latex: "S_{34} = \\frac{34}{2}[8 + 132] = 17\\times 140 = 2380",
      },
    ],
    answerLatex: "n = 34,\\qquad S_{34} = 2380",
  },
  {
    id: "ps33-q6-q9-star",
    code: "3.3 • Q6★ & Q9★",
    category: "set33",
    marks: 4,
    presetMode: "consecutive-sym",
    prompt: {
      mr: "सरावसंच 3.3 प्रश्न 6★ व 9★: (6★) पहिल्या 55 पदांची बेरीज 3300 तर 28 वे पद काढा. (9★) t₉ = 0 तर t₂₉ = 2 × t₁₉ दाखवा.",
      semi: "Set 3.3 Q6★ & Q9★: (6★) S₅₅ = 3300 ⇒ find t₂₈; (9★) If t₉ = 0, prove t₂₉ = 2·t₁₉.",
      en: "Practice Set 3.3 Star Q6★ & Q9★ Proofs.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q6}\\star:\\ S_{55} = 3300 \\implies t_{28} = ? \\\\ \\text{Q9}\\star:\\ t_9 = 0 \\implies \\text{Prove } t_{29} = 2\\,t_{19} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q6★: S₅₅ = (55/2)[2a + 54d] = 55(a + 27d). परंतु t₂₈ = a + (28−1)d = a + 27d! म्हणून 55 × t₂₈ = 3300 ⇒ t₂₈ = 60.",
          semi: "Q6★: 3300 = (55/2)·2(a + 27d) = 55(a + 27d) = 55·t₂₈ ⇒ t₂₈ = 3300/55 = 60!",
          en: "Q6★: Factor 2 from the bracket to recognize a + 27d = t₂₈.",
        },
        latex:
          "\\begin{gathered} \\text{Q6}\\star:\\ 3300 = 55(a+27d) = 55\\,t_{28} \\\\ \\implies t_{28} = 60 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q9★: t₉ = 0 ⇒ a + 8d = 0 ⇒ a = −8d. आता t₁₉ = a + 18d = −8d + 18d = 10d.",
          semi: "Q9★: t₉ = a + 8d = 0 ⇒ a = −8d. Then t₁₉ = −8d + 18d = 10d.",
          en: "Q9★: Express a = −8d and substitute into t₁₉ and t₂₉.",
        },
        latex: "a = -8d \\implies t_{19} = -8d + 18d = 10d",
      },
      {
        hint: {
          mr: "Q9★: तसेच t₂₉ = a + 28d = −8d + 28d = 20d = 2 × (10d) = 2 × t₁₉! सिद्ध झाले.",
          semi: "Q9★: t₂₉ = −8d + 28d = 20d = 2(10d) = 2·t₁₉. Hence proved!",
          en: "Q9★: 20d = 2 × 10d proves t₂₉ = 2·t₁₉.",
        },
        latex:
          "\\begin{gathered} t_{29} = -8d + 28d = 20d \\\\ = 2(10d) = 2\\,t_{19} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q6}\\star:\\ t_{28} = 60 \\\\ \\text{Q9}\\star:\\ t_{29} = 2\\,t_{19}\\ \\text{(Proved)} \\end{gathered}",
  },
  {
    id: "ps33-q7-q8-star",
    code: "3.3 • Q7★ & Q8★",
    category: "set33",
    marks: 4,
    presetMode: "consecutive-sym",
    prompt: {
      mr: "सरावसंच 3.3 प्रश्न 7★ व 8★: (7★) तीन क्रमागत पदांची बेरीज 27 व गुणाकार 504; (8★) चार क्रमागत पदांची बेरीज 12 व 3ऱ्या+4थ्या पदांची बेरीज 14.",
      semi: "Set 3.3 Q7★ & Q8★: (7★) 3 consecutive sum 27, product 504; (8★) 4 consecutive sum 12, t₃+t₄=14.",
      en: "Practice Set 3.3 Star Q7★ & Q8★ Consecutive Terms.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q7}\\star:\\ (a-d)+a+(a+d)=27 \\\\ (a-d)a(a+d)=504 \\\\ \\text{Q8}\\star:\\ (a-d)+a+(a+d)+(a+2d)=12 \\\\ (a+d)+(a+2d)=14 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q7★: 3a = 27 ⇒ a = 9. गुणाकारात 9(81 − d²) = 504 ⇒ 81 − d² = 56 ⇒ d² = 25 ⇒ d = ±5. पदे: 4, 9, 14 (किंवा 14, 9, 4).",
          semi: "Q7★: 3a = 27 ⇒ a = 9. Then 9(81−d²) = 504 ⇒ 81−d² = 56 ⇒ d² = 25 ⇒ d = ±5. Terms: 4, 9, 14 (or 14, 9, 4).",
          en: "Q7★ gives a = 9 and d = ±5.",
        },
        latex:
          "\\begin{gathered} \\text{Q7}\\star:\\ a=9,\\ 81-d^2=56 \\\\ \\implies d=\\pm 5 \\implies 4, 9, 14 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q8★: चार पदांची बेरीज 4a + 2d = 12 ⇒ 2a + d = 6 (I). तिसरे + चौथे पद: 2a + 3d = 14 (II).",
          semi: "Q8★: Sum of 4 = 4a + 2d = 12 ⇒ 2a + d = 6 (I); 3rd + 4th = 2a + 3d = 14 (II).",
          en: "Q8★ forms two linear equations in a and d.",
        },
        latex:
          "\\begin{gathered} 2a + d = 6,\\quad 2a + 3d = 14 \\\\ \\implies 2d = 8 \\implies d = 4,\\ a = 1 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q8★: पदे a−d, a, a+d, a+2d = 1−4, 1, 1+4, 1+8 = −3, 1, 5, 9.",
          semi: "Q8★: Terms are −3, 1, 5, 9 (check: sum = 12, 5+9 = 14 ✓).",
          en: "Q8★ four consecutive terms are −3, 1, 5, 9.",
        },
        latex: "\\text{Q8}\\star:\\ 1-4,\\ 1,\\ 1+4,\\ 1+8 = -3,\\ 1,\\ 5,\\ 9",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q7}\\star:\\ 4, 9, 14\\ (\\text{or }14, 9, 4) \\\\ \\text{Q8}\\star:\\ -3, 1, 5, 9 \\end{gathered}",
  },

  // ── Textbook Examples (Pages 67–71) ──
  {
    id: "ex33-gauss-wise",
    code: "p.67–69 • Gauss",
    category: "examples",
    marks: 3,
    presetMode: "gauss-pairing",
    prompt: {
      mr: "पान ६७–६९: चतुर शिक्षिका (तारा ₹7,800 vs मीरा ₹40,950, गुणोत्तर r = 2; r < 1 असल्यास पदे घटतात), गाऊस 1..100 बेरीज व 14, 16, 18, ... पहिल्या 100 पदांची बेरीज.",
      semi: "pp. 67–69 Wise Teacher (Tara ₹7,800 vs Meera ₹40,950 G.P. r=2; r<1 decreases!), Gauss 1..100 = 5050, & S₁₀₀ of 14,16,18... = 11,300.",
      en: "Textbook pp. 67–69: Wise Teacher (Tara ₹7,800 vs Meera ₹40,950), Gauss Addition & S₁₀₀.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Tara: } S_{12}=\\text{Rs.\\ }7800 \\\\ \\text{Meera (}r=2\\text{): } S_{12}=\\text{Rs.\\ }40950 \\\\ 1+2+\\dots+100 = 5050 \\\\ 14, 16, 18, \\dots \\implies S_{100} = ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "ताराचा 12 महिन्यांचा पगार ₹100+200+...+1200 = ₹7,800 (A.P.). मीराचा G.P. पगार (r = tₙ₊₁/tₙ = 2 > 1) 10+20+...+20480 = ₹40,950! टीप: गुणोत्तर श्रेणीत r < 1 (tₙ₊₁/tₙ < 1) असल्यास पदे घटतात.",
          semi: "12-month totals: Tara (A.P., d=100) = ₹7,800 vs Meera (G.P., r = tₙ₊₁/tₙ = 2) = ₹40,950! Note: if r < 1 in G.P., terms decrease.",
          en: "Tara earns ₹7,800 over 12 months while Meera earns ₹40,950 (G.P. with r=2; for r<1 terms decrease).",
        },
        latex:
          "\\begin{gathered} \\text{Gauss: } 2S = 100\\times 101 = 10100 \\\\ \\implies S = 5050 \\end{gathered}",
      },
      {
        hint: {
          mr: "14, 16, 18, ... मध्ये a = 14, d = 2, n = 100 ⇒ S₁₀₀ = 50[28 + 198] = 50 × 226 = 11,300.",
          semi: "For 14,16,18...: S₁₀₀ = (100/2)[28 + 99(2)] = 50 × 226 = 11,300.",
          en: "S₁₀₀ = 11,300.",
        },
        latex:
          "\\begin{gathered} S_{100} = \\frac{100}{2}[2(14) + 99(2)] \\\\ = 50\\times 226 = 11,300 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Meera: Rs.\\ }40,950 \\\\ S_{100} = 11,300 \\end{gathered}",
  },
  {
    id: "ex33-solved-1to3",
    code: "p.70 • Ex.(1–3)",
    category: "examples",
    marks: 3,
    presetMode: "odd-even-tiles",
    prompt: {
      mr: "सोडवलेली उदा. (1–3) (पान ७०): पहिल्या n नैसर्गिक, पहिल्या n सम नैसर्गिक व पहिल्या n विषम नैसर्गिक संख्यांच्या बेरजेची सूत्रे काढा.",
      semi: "Solved Ex.(1–3) (p.70): Derive sums of first n natural, first n even, and first n odd natural numbers.",
      en: "Textbook Ex. (1)–(3): Classic Series Sum Identities.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(1): } 1+2+\\dots+n = ? \\\\ \\text{Ex.(2): } 2+4+\\dots+2n = ? \\\\ \\text{Ex.(3): } 1+3+\\dots+(2n-1) = ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Ex.(1): a = 1, d = 1 ⇒ Sₙ = (n/2)[2(1) + (n−1)1] = n(n + 1)/2.",
          semi: "Ex.(1): With a=1, d=1, Sₙ = (n/2)[2 + n − 1] = n(n+1)/2.",
          en: "Ex.(1): Sum of first n natural numbers is n(n+1)/2.",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(1): } S_n = \\frac{n}{2}[1 + n] \\\\ = \\frac{n(n+1)}{2} \\end{gathered}",
      },
      {
        hint: {
          mr: "Ex.(2): a = 2, d = 2, tₙ = 2n ⇒ Sₙ = (n/2)[2 + 2n] = n(n + 1).",
          semi: "Ex.(2): With a=2, tₙ=2n, Sₙ = (n/2)[2 + 2n] = n(n+1).",
          en: "Ex.(2): Sum of first n even numbers is n(n+1).",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(2): } S_n = \\frac{n}{2}[2 + 2n] \\\\ = n(n+1) \\end{gathered}",
      },
      {
        hint: {
          mr: "Ex.(3): a = 1, d = 2, tₙ = 2n − 1 ⇒ Sₙ = (n/2)[1 + 2n − 1] = (n/2)(2n) = n².",
          semi: "Ex.(3): With a=1, tₙ=2n−1, Sₙ = (n/2)[2n] = n² (completes n×n square tiles!).",
          en: "Ex.(3): Sum of first n odd numbers equals n².",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(3): } S_n = \\frac{n}{2}[1 + (2n-1)] \\\\ = \\frac{n}{2}(2n) = n^2 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Nat: } \\frac{n(n+1)}{2},\\ \\text{Even: } n(n+1) \\\\ \\text{Odd: } n^2 \\end{gathered}",
  },
  {
    id: "ex33-solved-4",
    code: "p.71 • Ex.(4)",
    category: "examples",
    marks: 3,
    presetMode: "activity-flow",
    prompt: {
      mr: "सोडवलेले उदा. (4) (पान ७१): 1 ते 150 मधील सर्व विषम संख्यांची बेरीज — तिन्ही रीतींनी (Method I, II व III) सोडवा.",
      semi: "Solved Ex.(4) (p.71): Sum of all odd numbers from 1 to 150 by Methods I, II & III.",
      en: "Textbook Ex. (4): Sum of Odd Numbers from 1 to 150 (Methods I, II & III).",
    },
    statementLatex:
      "1 + 3 + 5 + \\dots + 149 = ?",
    steps: [
      {
        hint: {
          mr: "पायरी 1: 1 ते 150 मधील विषम संख्या 1, 3, 5, ..., 149. येथे a=1, d=2, tₙ=149 ⇒ 149 = 1 + (n−1)2 ⇒ n = 75.",
          semi: "Step 1: Odd numbers from 1 to 150 are 1, 3, ..., 149 ⇒ 149 = 1 + (n−1)2 ⇒ n = 75.",
          en: "Step 1: Find n = 75 using tₙ = 149.",
        },
        latex:
          "\\begin{gathered} 149 = 1 + (n-1)2 \\\\ \\implies 2n = 150 \\implies n = 75 \\end{gathered}",
      },
      {
        hint: {
          mr: "रीत I (Sₙ = n/2[2a+(n−1)d]): S₇₅ = (75/2)[2 + 74×2] = (75/2) × 150 = 75 × 75 = 5625.",
          semi: "Method I (standard Sₙ): S₇₅ = (75/2)[2 + 74×2] = (75/2) × 150 = 75 × 75 = 5625.",
          en: "Method I uses Sₙ = (n/2)[2a + (n−1)d].",
        },
        latex:
          "\\begin{gathered} \\text{I: } S_{75} = \\frac{75}{2}[2 + 74\\times 2] \\\\ = \\frac{75}{2}\\times 150 = 5625 \\end{gathered}",
      },
      {
        hint: {
          mr: "रीत II व III: रीत II मध्ये (75/2)[t₁ + tₙ] = (75/2)[1 + 149] = 5625; रीत III मध्ये पहिल्या n विषम संख्यांची बेरीज n² = 75² = 5625!",
          semi: "Method II: (75/2)[1 + 149] = 5625; Method III (first n odd numbers = n²): 75² = 5625!",
          en: "Method II uses (n/2)[t₁ + tₙ] and Method III uses n² = 75².",
        },
        latex:
          "\\begin{gathered} \\text{II: } \\frac{75}{2}[1 + 149] = 5625 \\\\ \\text{III: } n^2 = 75^2 = 5625 \\end{gathered}",
      },
    ],
    answerLatex: "S_{75} = 5625",
  },
];

export const ALG3_M3_QUIZ: Alg3QuizQuestion[] = [
  {
    id: "alg3-m3-q1",
    question: {
      mr: "पहिल्या 30 नैसर्गिक संख्यांची बेरीज (1 + 2 + ... + 30) किती?",
      semi: "What is the sum of the first 30 natural numbers?",
      en: "Compute 1 + 2 + 3 + ... + 30:",
    },
    options: [
      { mr: "464", semi: "464", en: "464" },
      { mr: "465", semi: "465", en: "465" },
      { mr: "462", semi: "462", en: "462" },
      { mr: "450", semi: "450", en: "450" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "n(n+1)/2 = (30 × 31)/2 = 15 × 31 = 465.",
      semi: "30 × 31 / 2 = 15 × 31 = 465!",
      en: "Using n(n+1)/2 for n=30 gives 465.",
    },
  },
  {
    id: "alg3-m3-q2",
    question: {
      mr: "जर S₅₅ = 3300 तर अंकगणिती श्रेढीचे 28 वे पद (t₂₈) किती?",
      semi: "If S₅₅ = 3300 in an A.P., find the 28th term t₂₈:",
      en: "Set 3.3 Q6★: Given S₅₅ = 3300, find t₂₈:",
    },
    options: [
      { mr: "60", semi: "60", en: "60" },
      { mr: "55", semi: "55", en: "55" },
      { mr: "120", semi: "120", en: "120" },
      { mr: "30", semi: "30", en: "30" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "S₅₅ = (55/2)[2a + 54d] = 55(a + 27d) = 55 · t₂₈ ⇒ t₂₈ = 3300/55 = 60.",
      semi: "55 × t₂₈ = 3300 ⇒ t₂₈ = 60!",
      en: "t₂₈ = 3300 / 55 = 60.",
    },
  },
  {
    id: "alg3-m3-q3",
    question: {
      mr: "1 व 350 यांमधील सर्व सम संख्यांची बेरीज किती?",
      semi: "Find sum of all even numbers between 1 and 350:",
      en: "Set 3.3 Q3: Sum of all even numbers between 1 and 350:",
    },
    options: [
      { mr: "30,800", semi: "30,800", en: "30,800" },
      { mr: "30,100", semi: "30,100", en: "30,100" },
      { mr: "30,450", semi: "30,450", en: "30,450" },
      { mr: "15,252", semi: "15,252", en: "15,252" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "2, 4, ..., 348 म्हणजे एकूण n = 174 पदे ⇒ 174 × 175 = 30,450.",
      semi: "Even numbers strictly between 1 & 350 are 2..348 (n = 174) ⇒ 174 × 175 = 30,450!",
      en: "S₁₇₄ = (174/2)(2 + 348) = 87 × 350 = 30,450.",
    },
  },
  {
    id: "alg3-m3-q4",
    question: {
      mr: "तीन क्रमागत पदांची बेरीज 27 आणि गुणाकार 504 आहे तर मधले पद कोणते?",
      semi: "Sum of 3 consecutive A.P. terms is 27 and product is 504. What is the middle term?",
      en: "If 3 consecutive A.P. terms sum to 27, find the middle term a:",
    },
    options: [
      { mr: "7", semi: "7", en: "7" },
      { mr: "9", semi: "9", en: "9" },
      { mr: "11", semi: "11", en: "11" },
      { mr: "14", semi: "14", en: "14" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "(a−d) + a + (a+d) = 3a = 27 ⇒ मधले पद a = 9 (तीन पदे: 4, 9, 14).",
      semi: "3a = 27 ⇒ middle term a = 9 (terms are 4, 9, 14)!",
      en: "Symmetric choice gives 3a = 27 ⇒ a = 9.",
    },
  },
];
