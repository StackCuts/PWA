import type { ChapterExamNote } from "./types";

export const ALGEBRA_EXAM_NOTES: ChapterExamNote[] = [
  {
    chapterId: "linear-equations",
    bookId: "algebra",
    chapterNumber: 1,
    title: {
      mr: "दोन चलांतील रेषीय समीकरणे",
      semi: "Linear Equations in Two Variables",
      en: "Linear Equations in Two Variables",
    },
    weightageMarks: "12 Marks (with options)",
    examProbabilityLabel: {
      mr: "Cramer's Rule (3 गुण) व बेरीज-वजाबाकी प्रकार (2 गुण) जवळजवळ दरवर्षी येतात.",
      semi: "Cramer's Rule (3M) & ax+by / bx+ay Shortcut (2M) appear almost every year.",
      en: "Cramer's Rule (3M) & ax+by / bx+ay Shortcut (2M) appear almost every year.",
    },
    blueprintSummary: {
      mr: "Q.1 (1M): निश्चयक D किंमत / रेषीय समीकरण ओळखा • Q.2 (2M): x+y काढा / आलेख तक्ता • Q.3 (3M): क्रेमर्स रूल / कृती • Q.4/Q.5 (4M/3M): नाव, वय व २-अंकी संख्येची शाब्दिक उदाहरणे.",
      semi: "Q.1 (1M): Determinant D or degree check • Q.2 (2M): Find x+y / graph table • Q.3 (3M): Cramer's Rule activity/full sum • Q.4/5: Boat, Age & 2-digit number word problems.",
      en: "Q.1 (1M): Determinant D or degree check • Q.2 (2M): Find x+y or table • Q.3 (3M): Cramer's Rule • Q.4/5 (3–4M): Boat, Age & 2-digit word problems.",
    },
    formulasAndShortcuts: [
      {
        id: "lin-det",
        title: {
          mr: "निश्चयक (Determinant) व क्रेमर्स पद्धती",
          semi: "Determinant & Cramer's Rule (क्रेमर्स रूल)",
          en: "Determinant & Cramer's Rule",
        },
        latex:
          "D=\\begin{vmatrix}a_1 & b_1\\\\ a_2 & b_2\\end{vmatrix}=a_1b_2-a_2b_1,\\quad x=\\frac{D_x}{D},\\; y=\\frac{D_y}{D}",
        note: {
          mr: "Dx काढताना x चा स्तंभ लपवून (c1, c2) भरा; Dy काढताना y चा स्तंभ लपवून (c1, c2) भरा.",
          semi: "For Dx replace (a1,a2) column with (c1,c2); for Dy replace (b1,b2) with (c1,c2). Remember D ≠ 0.",
          en: "Replace x-column with constants (c1,c2) for Dx; replace y-column with (c1,c2) for Dy. Valid when D ≠ 0.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "lin-swap",
        title: {
          mr: "अदलाबदल सहगुणक शॉर्टकट (ax+by=c, bx+ay=d)",
          semi: "Swapped Coefficients Shortcut (बेरीज-वजाबाकी)",
          en: "Swapped Coefficients Add-Subtract Shortcut",
        },
        latex:
          "\\text{Step 1: }Eq(1)+Eq(2)\\Rightarrow x+y,\\quad \\text{Step 2: }Eq(1)-Eq(2)\\Rightarrow x-y",
        note: {
          mr: "जेव्हा x व y चे सहगुणक तिरपे समान असतात (उदा. 15x+17y व 17x+15y), तेव्हा एकदा बेरीज व एकदा वजाबाकी करा.",
          semi: "Whenever x and y coefficients are swapped, ALWAYS add once and subtract once to get simple x+y and x-y equations.",
          en: "When coefficients of x and y are swapped, always add the equations once and subtract once to simplify instantly.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "lin-word",
        title: {
          mr: "शाब्दिक उदाहरणे: बोट व २-अंकी संख्या",
          semi: "Word Problems: Boat Speed & Two-Digit Number",
          en: "Word Problem Formulas: Boat & Two-Digit Number",
        },
        latex:
          "\\text{Downstream}=x+y,\\;\\text{Upstream}=x-y\\;\\mid\\;\\text{Number}=10x+y,\\;\\text{Reversed}=10y+x",
        note: {
          mr: "प्रवाहाच्या दिशेने वेग (x+y) आणि विरुद्ध दिशेने वेग (x-y); वेळ = अंतर / वेग.",
          semi: "Boat in still water = x, stream = y (x > y). Time = Distance / Speed.",
          en: "Let still-water speed = x, stream = y (x > y). Original 2-digit number = 10x + y.",
        },
        tag: "Formula",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "lin-m1",
        wrong: {
          mr: "निश्चयक सोडवताना ad + bc करणे किंवा x = D / Dx लिहिणे.",
          semi: "Writing ad + bc instead of ad - bc, or flipping x = D / Dx.",
          en: "Adding bc instead of subtracting (ad - bc), or writing x = D / Dx.",
        },
        right: {
          mr: "नेहमी (a×d) - (b×c) आणि x = Dx/D, y = Dy/D लिहा. ऋण संख्या कंसात ठेवा.",
          semi: "Always use ad - bc and put negative numbers in brackets. Formula: x = Dx / D, y = Dy / D.",
          en: "Always compute ad - bc with negatives inside parentheses, and x = Dx / D, y = Dy / D.",
        },
      },
      {
        id: "lin-m2",
        wrong: {
          mr: "समीकरण ax + by = c स्वरूपात न आणता थेट c1, c2 उजवीकडे/डावीकडे गोंधळणे.",
          semi: "Applying Cramer's Rule without putting equations into ax + by = c form first.",
          en: "Taking constants before moving them to the RHS (ax + by = c).",
        },
        right: {
          mr: "क्रेमर्स रूलपूर्वी दोन्ही समीकरणे नेहमी ax + by = c (स्थिर पद बरोबर चिन्हाच्या उजवीकडे) मांडून घ्या.",
          semi: "First rewrite both equations strictly as a1x + b1y = c1 and a2x + b2y = c2 before reading a, b, c.",
          en: "Standardize both equations to ax + by = c (constant on RHS) before writing D, Dx, Dy.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "lin-ex1",
        marksLabel: {
          mr: "२ गुण • बोर्ड पॅटर्न (Add-Subtract)",
          semi: "2 Marks • Sure-Shot Shortcut Pattern",
          en: "2 Marks • Board Shortcut Pattern",
        },
        question: {
          mr: "जर 15x + 17y = 21 आणि 17x + 15y = 11, तर (x + y) आणि (x - y) वरून x व y काढा.",
          semi: "Solve: 15x + 17y = 21 and 17x + 15y = 11.",
          en: "Solve simultaneously: 15x + 17y = 21 and 17x + 15y = 11.",
        },
        questionLatex: "15x + 17y = 21,\\quad 17x + 15y = 11",
        steps: [
          {
            text: {
              mr: "दोन्ही समीकरणांची बेरीज करून ३२ ने भागू:",
              semi: "Add Eq (1) + Eq (2) and divide by 32:",
              en: "Add Eq (1) and Eq (2), then divide by 32:",
            },
            latex: "32x + 32y = 32 \\implies x + y = 1 \\quad \\text{--- (Eq 3)}",
          },
          {
            text: {
              mr: "समीकरण (2) मधून (1) वजा करून २ ने भागू:",
              semi: "Subtract Eq (1) from Eq (2) and divide by 2:",
              en: "Subtract Eq (1) from Eq (2) and divide by 2:",
            },
            latex: "2x - 2y = -10 \\implies x - y = -5 \\quad \\text{--- (Eq 4)}",
          },
          {
            text: {
              mr: "Eq (3) आणि Eq (4) यांची बेरीज करू:",
              semi: "Add Eq (3) and Eq (4) to get x, then find y:",
              en: "Add Eq (3) and Eq (4):",
            },
            latex: "2x = -4 \\implies x = -2,\\quad (-2)+y=1 \\implies y = 3",
          },
        ],
        finalAnswer: {
          mr: "(x, y) = (-2, 3) ही उकल आहे.",
          semi: "(x, y) = (-2, 3) is the solution.",
          en: "(x, y) = (-2, 3) is the solution.",
        },
      },
      {
        id: "lin-ex2",
        marksLabel: {
          mr: "३ गुण • क्रेमर्स पद्धती (Board Top Pick)",
          semi: "3 Marks • Cramer's Rule Board Favourite",
          en: "3 Marks • Cramer's Rule Board Pattern",
        },
        question: {
          mr: "क्रेमर्स पद्धतीने सोडवा: 3x - 4y = 10; 4x + 3y = 5.",
          semi: "Solve using Cramer's Rule: 3x - 4y = 10; 4x + 3y = 5.",
          en: "Solve by Cramer's Rule: 3x - 4y = 10 and 4x + 3y = 5.",
        },
        steps: [
          {
            text: {
              mr: "D, Dx आणि Dy काढा:",
              semi: "Compute determinants D, Dx, and Dy:",
              en: "Compute D, Dx, and Dy carefully:",
            },
            latex:
              "D=\\begin{vmatrix}3 & -4\\\\ 4 & 3\\end{vmatrix}=9-(-16)=25,\\; D_x=\\begin{vmatrix}10 & -4\\\\ 5 & 3\\end{vmatrix}=30-(-20)=50",
          },
          {
            text: {
              mr: "आता Dy काढा आणि भाग द्या:",
              semi: "Find Dy and apply Cramer's formula:",
              en: "Find Dy and solve for x and y:",
            },
            latex:
              "D_y=\\begin{vmatrix}3 & 10\\\\ 4 & 5\\end{vmatrix}=15-40=-25 \\implies x=\\frac{50}{25}=2,\\; y=\\frac{-25}{25}=-1",
          },
        ],
        finalAnswer: {
          mr: "(x, y) = (2, -1) ही उकल आहे.",
          semi: "(x, y) = (2, -1) is the solution.",
          en: "(x, y) = (2, -1) is the solution.",
        },
      },
    ],
    chapterHubHref: "/books/algebra/linear-equations/",
  },
  {
    chapterId: "quadratic-equations",
    bookId: "algebra",
    chapterNumber: 2,
    title: {
      mr: "वर्गसमीकरणे",
      semi: "Quadratic Equations",
      en: "Quadratic Equations",
    },
    weightageMarks: "12 Marks (with options)",
    examProbabilityLabel: {
      mr: "विवेचक Δ = b²-4ac वरून k काढणे (2–3 गुण) आणि सूत्राने उकल (3 गुण) अत्यंत महत्त्वाचे.",
      semi: "Finding k when roots are real & equal (Δ = 0) + Formula Method appear nearly every year.",
      en: "Finding k for Δ = 0 (real & equal roots) and Formula Method are high-probability exam staples.",
    },
    blueprintSummary: {
      mr: "Q.1: a, b, c किंमती / वर्गसमीकरण ओळखा • Q.2: अवयव पद्धत / Δ किंमत • Q.3: सूत्र पद्धत / α+β, αβ वरून वर्गसमीकरण तयार करणे • Q.4: ट्रेन/वेग/वयाची शाब्दिक उदाहरणे.",
      semi: "Q.1: Write a,b,c or check quadratic • Q.2: Factorisation / Δ • Q.3: Formula method & form eq from α,β • Q.4: Word problems (Train speed, Rectangular field).",
      en: "Q.1: Standard form & a,b,c • Q.2: Factorisation / Δ • Q.3: Formula method & α,β relations • Q.4: Speed/Time word problems.",
    },
    formulasAndShortcuts: [
      {
        id: "quad-formula",
        title: {
          mr: "वर्गसमीकरण सूत्र व विवेचक (Δ)",
          semi: "Quadratic Formula & Discriminant (Δ)",
          en: "Quadratic Formula & Discriminant (Δ)",
        },
        latex:
          "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a},\\qquad \\Delta = b^2 - 4ac",
        note: {
          mr: "Δ = 0 ⇒ मुळे वास्तव व समान; Δ > 0 ⇒ वास्तव व असमान; Δ < 0 ⇒ मुळे वास्तव नाहीत.",
          semi: "Δ = 0 → Real & equal; Δ > 0 → Real & unequal; Δ < 0 → Not real.",
          en: "Δ = 0: Real & equal; Δ > 0: Real & unequal; Δ < 0: Not real.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "quad-roots",
        title: {
          mr: "मुळे α, β संबंध व नवीन वर्गसमीकरण",
          semi: "Roots α, β & Forming Quadratic Equation",
          en: "Relation Between Roots & Forming Equations",
        },
        latex:
          "\\alpha+\\beta = -\\frac{b}{a},\\;\\alpha\\beta = \\frac{c}{a}\\;\\mid\\;x^2-(\\alpha+\\beta)x+\\alpha\\beta=0",
        note: {
          mr: "नेहमी उपयुक्त: α² + β² = (α+β)² - 2αβ आणि α³ + β³ = (α+β)³ - 3αβ(α+β).",
          semi: "Board favourite identities: α² + β² = (α+β)² - 2αβ and α³ + β³ = (α+β)³ - 3αβ(α+β).",
          en: "Key board identities: α² + β² = (α+β)² - 2αβ and α³ + β³ = (α+β)³ - 3αβ(α+β).",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "quad-m1",
        wrong: {
          mr: "x² - 5x = -6 मध्ये c = -6 घेणे.",
          semi: "Reading c = -6 in x² - 5x = -6 before shifting to LHS.",
          en: "Reading c = -6 before bringing all terms to the LHS.",
        },
        right: {
          mr: "नेहमी ax² + bx + c = 0 स्वरूपात आणा (x² - 5x + 6 = 0 ⇒ c = +6).",
          semi: "Rewrite as x² - 5x + 6 = 0 first; hence a = 1, b = -5, c = +6.",
          en: "Standardize to ax² + bx + c = 0 first: x² - 5x + 6 = 0 gives c = +6.",
        },
      },
      {
        id: "quad-m2",
        wrong: {
          mr: "मुळांची बेरीज α + β = b/a लिहिणे (वजा चिन्ह विसरणे).",
          semi: "Writing α + β = b/a (forgetting the minus sign).",
          en: "Forgetting the negative sign in α + β = -b/a.",
        },
        right: {
          mr: "बेरीज नेहमी ऋण (-b/a) असते आणि गुणाकार धन (c/a) असतो.",
          semi: "Sum of roots is -b/a (negative), Product is +c/a.",
          en: "Remember: Sum = -b/a and Product = +c/a.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "quad-ex1",
        marksLabel: {
          mr: "२ गुण • Δ = 0 (अत्यंत संभाव्य)",
          semi: "2 Marks • Sure-Shot Equal Roots Question",
          en: "2 Marks • Real & Equal Roots Pattern",
        },
        question: {
          mr: "जर x² + kx + 9 = 0 ची मुळे वास्तव व समान असतील, तर k ची किंमत काढा.",
          semi: "Find k if the roots of x² + kx + 9 = 0 are real and equal.",
          en: "Find the value of k if x² + kx + 9 = 0 has real and equal roots.",
        },
        steps: [
          {
            text: {
              mr: "ax² + bx + c = 0 शी तुलना करून a=1, b=k, c=9. मुळे वास्तव व समान असल्यास Δ = 0:",
              semi: "Comparing with ax² + bx + c = 0: a = 1, b = k, c = 9. Since roots are real & equal, Δ = 0:",
              en: "Compare with ax² + bx + c = 0: a = 1, b = k, c = 9. Since roots are real and equal, Δ = 0:",
            },
            latex: "b^2 - 4ac = 0 \\implies k^2 - 4(1)(9) = 0 \\implies k^2 = 36",
          },
        ],
        finalAnswer: {
          mr: "k = 6 किंवा k = -6 (दोन्ही ±6 लिहिणे आवश्यक!).",
          semi: "k = 6 or k = -6 (Always write both ±6!).",
          en: "k = 6 or k = -6 (Write both ± signs!).",
        },
      },
      {
        id: "quad-ex2",
        marksLabel: {
          mr: "३ गुण • α, β नित्यसमानता",
          semi: "3 Marks • α² + β² Board Pattern",
          en: "3 Marks • α² + β² Identity Pattern",
        },
        question: {
          mr: "जर x² - 5x + 6 = 0 ची मुळे α व β असतील, तर α² + β² काढा.",
          semi: "If α and β are roots of x² - 5x + 6 = 0, find α² + β².",
          en: "If α and β are roots of x² - 5x + 6 = 0, find α² + β².",
        },
        steps: [
          {
            text: {
              mr: "a=1, b=-5, c=6 वरून α+β आणि αβ काढा:",
              semi: "Find α+β = -b/a and αβ = c/a:",
              en: "Compute α+β and αβ:",
            },
            latex: "\\alpha+\\beta = -\\frac{-5}{1} = 5,\\qquad \\alpha\\beta = \\frac{6}{1} = 6",
          },
          {
            text: {
              mr: "नित्यसमानता वापरा:",
              semi: "Apply identity α² + β² = (α+β)² - 2αβ:",
              en: "Substitute in α² + β² = (α+β)² - 2αβ:",
            },
            latex: "\\alpha^2 + \\beta^2 = (5)^2 - 2(6) = 25 - 12 = 13",
          },
        ],
        finalAnswer: {
          mr: "α² + β² = 13.",
          semi: "α² + β² = 13.",
          en: "α² + β² = 13.",
        },
      },
    ],
    chapterHubHref: "/books/algebra/quadratic-equations/",
  },
  {
    chapterId: "arithmetic-progression",
    bookId: "algebra",
    chapterNumber: 3,
    title: {
      mr: "अंकगणिती श्रेढी",
      semi: "Arithmetic Progression (A.P.)",
      en: "Arithmetic Progression",
    },
    weightageMarks: "8 Marks (with options)",
    examProbabilityLabel: {
      mr: "tn (3.2), Sn बेरीज (3.3), 'किती संख्या 4/5 ने विभाज्य आहेत' आणि ३ सलग पदे बोर्डात नियमित येतात.",
      semi: "Divisible by 4/5 count (tn), Sn sum, and 3/4 consecutive A.P. terms are top board picks.",
      en: "Divisibility counts via tn, Sn sums, and consecutive terms in A.P. are frequent exam picks.",
    },
    blueprintSummary: {
      mr: "Q.1: क्रमिका A.P. आहे का / सामान्य फरक d काढा • Q.2: tn काढा • Q.3: तीन/चार सलग पदे किंवा Sn बेरीज • Q.4: बचत/कारगिल तापमान शाब्दिक उदाहरणे.",
      semi: "Q.1: Find d or check A.P. • Q.2: Find nth term tn • Q.3: Sn sum or 3 consecutive terms • Q.4: Savings / Installment word problems.",
      en: "Q.1: Common difference d • Q.2: nth term tn • Q.3: Sum Sn / consecutive terms • Q.4: Application problems.",
    },
    formulasAndShortcuts: [
      {
        id: "ap-tn",
        title: {
          mr: "सामान्य फरक (d) व n वे पद (tn)",
          semi: "Common Difference & nth Term (tn)",
          en: "Common Difference & nth Term (tn)",
        },
        latex: "d = t_{n+1} - t_n,\\qquad t_n = a + (n - 1)d",
        note: {
          mr: "पहिल्या तीन क्रमवार फरक समान (t2-t1 = t3-t2) असल्यास क्रमिका A.P. असते.",
          semi: "A sequence is an A.P. only if consecutive differences d remain constant throughout.",
          en: "A sequence is an A.P. if and only if t2 - t1 = t3 - t2 = d (constant).",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "ap-sn",
        title: {
          mr: "पहिल्या n पदांची बेरीज (Sn)",
          semi: "Sum of First n Terms (Sn)",
          en: "Sum of First n Terms (Sn)",
        },
        latex:
          "S_n = \\frac{n}{2}\\big[2a + (n-1)d\\big] = \\frac{n}{2}(t_1 + t_n)",
        note: {
          mr: "जर पहिले पद (t1) व शेवटचे पद (tn) माहित असेल तर दुसरे लहान सूत्र वापरा!",
          semi: "Use the shorter (t1 + tn)/2 formula whenever first and last terms are known.",
          en: "When first term t1 and last term tn are known, n/2(t1 + tn) saves calculation time.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "ap-terms",
        title: {
          mr: "सलग पदे मानण्याची शॉर्टकट पद्धत",
          semi: "Shortcut for Assumed Consecutive Terms",
          en: "Shortcut for Consecutive A.P. Terms",
        },
        latex:
          "3\\text{ terms: }(a-d),\\;a,\\;(a+d)\\;\\mid\\;4\\text{ terms: }(a-3d),\\;(a-d),\\;(a+d),\\;(a+3d)",
        note: {
          mr: "यामुळे बेरीज करताना +d व -d थेट कट होतात आणि a एका सेकंदात मिळतो.",
          semi: "Using symmetric terms cancels d immediately on adding, giving 'a' in one step.",
          en: "Symmetric terms cancel all d values when summed, giving 'a' immediately.",
        },
        tag: "Shortcut",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "ap-m1",
        wrong: {
          mr: "घटत्या A.P. मध्ये (उदा. 10, 7, 4) d = 10 - 7 = +3 घेणे.",
          semi: "Taking d = +3 in decreasing A.P. (10, 7, 4) by doing t1 - t2.",
          en: "Computing t1 - t2 instead of t2 - t1 in a decreasing A.P.",
        },
        right: {
          mr: "नेहमी पुढील पद - मागील पद करा: d = t2 - t1 = 7 - 10 = -3.",
          semi: "Always compute d = t2 - t1 = 7 - 10 = -3.",
          en: "Always subtract the previous term from the next: d = t2 - t1 = 7 - 10 = -3.",
        },
      },
      {
        id: "ap-m2",
        wrong: {
          mr: "'किती पदे आहेत' विचारल्यावर Sn वापरणे किंवा 'बेरीज किती' विचारल्यावर tn वापरणे.",
          semi: "Mixing up 'which term' (tn) with 'sum of n terms' (Sn).",
          en: "Confusing tn (specific term / count n) with Sn (sum of terms).",
        },
        right: {
          mr: "पदसंख्या / n वे पद = tn; एकूण बेरीज / एकंदर बचत = Sn.",
          semi: "Term value or count n → tn; Total / Sum → Sn.",
          en: "Term position/count → tn; Total sum → Sn.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "ap-ex1",
        marksLabel: {
          mr: "३ गुण • अति-संभाव्य (विभाज्य संख्या)",
          semi: "3 Marks • Sure-Shot Divisibility Count",
          en: "3 Marks • Divisibility Count Pattern",
        },
        question: {
          mr: "४ ने भाग जाणाऱ्या दोन अंकी नैसर्गिक संख्या किती आहेत?",
          semi: "How many two-digit natural numbers are divisible by 4?",
          en: "How many two-digit natural numbers are divisible by 4?",
        },
        steps: [
          {
            text: {
              mr: "४ ने विभाज्य दोन अंकी संख्या: 12, 16, 20, ..., 96 (येथे a = 12, d = 4, tn = 96):",
              semi: "List is 12, 16, ..., 96 → A.P. with a = 12, d = 4, tn = 96:",
              en: "Sequence is 12, 16, ..., 96 (a = 12, d = 4, tn = 96):",
            },
            latex: "96 = 12 + (n - 1)4 \\implies 84 = 4(n - 1) \\implies n - 1 = 21",
          },
        ],
        finalAnswer: {
          mr: "n = 22 (एकूण २२ दोन अंकी संख्या ४ ने विभाज्य आहेत).",
          semi: "n = 22 two-digit numbers are divisible by 4.",
          en: "There are 22 two-digit numbers divisible by 4.",
        },
      },
      {
        id: "ap-ex2",
        marksLabel: {
          mr: "२ गुण • Sn बेरीज सूत्र",
          semi: "2 Marks • Standard Sn Sum",
          en: "2 Marks • Standard Sn Pattern",
        },
        question: {
          mr: "2, 5, 8, ... या अंकगणिती श्रेढीतील पहिल्या २० पदांची बेरीज (S20) काढा.",
          semi: "Find S20 for the A.P. 2, 5, 8, ...",
          en: "Find the sum of first 20 terms of the A.P. 2, 5, 8, ...",
        },
        steps: [
          {
            text: {
              mr: "a = 2, d = 5 - 2 = 3, n = 20 सूत्रात ठेवू:",
              semi: "Substitute a = 2, d = 3, n = 20 in Sn formula:",
              en: "Here a = 2, d = 3, n = 20:",
            },
            latex: "S_{20} = \\frac{20}{2}[2(2) + (20-1)3] = 10[4 + 57] = 610",
          },
        ],
        finalAnswer: {
          mr: "S20 = 610.",
          semi: "S20 = 610.",
          en: "S20 = 610.",
        },
      },
    ],
    chapterHubHref: "/books/algebra/arithmetic-progression/",
  },
  {
    chapterId: "financial-planning",
    bookId: "algebra",
    chapterNumber: 4,
    title: {
      mr: "अर्थनियोजन",
      semi: "Financial Planning (GST & Shares)",
      en: "Financial Planning",
    },
    weightageMarks: "8 Marks (with options)",
    examProbabilityLabel: {
      mr: "GST Chain / ITC (2–3 गुण), शेअर्स RoR% (3 गुण) आणि दलाली + 18% GST हे निश्चित येणारे प्रकार आहेत.",
      semi: "Payable GST (Output - ITC), Share RoR%, and Brokerage + 18% GST are repeated in SSC papers.",
      en: "ITC Payable GST, Share Rate of Return (RoR), and Brokerage + 18% GST are frequent exam staples.",
    },
    blueprintSummary: {
      mr: "Q.1: CGST/SGST किंवा अधिमूल्य/अवमूल्य • Q.2: ITC काढणे / गुंतवणूक • Q.3: RoR% काढणे किंवा शेअर विक्री किंमत (दलालीसह).",
      semi: "Q.1: CGST=SGST / Premium-Discount • Q.2: Input Tax Credit / Investment • Q.3: Share RoR% or Buy/Sell Bill with GST.",
      en: "Q.1: CGST/SGST or Par/Premium • Q.2: ITC & Investment • Q.3: RoR% or GST Invoice / Brokerage.",
    },
    formulasAndShortcuts: [
      {
        id: "fin-gst",
        title: {
          mr: "CGST, SGST व देय GST (ITC)",
          semi: "CGST, SGST & Payable GST (ITC)",
          en: "CGST, SGST & Input Tax Credit (ITC)",
        },
        latex:
          "\\text{CGST}=\\text{SGST}=\\frac{\\text{GST}}{2},\\qquad \\text{Payable GST}=\\text{Output Tax}-\\text{ITC}",
        note: {
          mr: "खरेदी करताना भरलेला कर = ITC (Input Tax); विक्री करताना गोळा केलेला कर = Output Tax.",
          semi: "Tax paid on purchase = ITC; tax collected on sale = Output Tax.",
          en: "Tax paid at purchase = ITC; tax collected at sale = Output Tax.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "fin-shares",
        title: {
          mr: "शेअर्स गुंतवणूक, लाभांश व परताव्याचा दर (RoR)",
          semi: "Shares Investment, Dividend & Rate of Return (RoR)",
          en: "Shares, Dividend & Rate of Return (RoR)",
        },
        latex:
          "\\text{Invested}=N\\times\\text{MV},\\quad \\text{Div/share}=\\text{Rate}\\%\\times\\text{FV},\\quad \\text{RoR}=\\frac{\\text{Total Div}}{\\text{Invested}}\\times 100",
        note: {
          mr: "MV > FV ⇒ अधिमूल्य (Premium); MV < FV ⇒ अवमूल्य (Discount); MV = FV ⇒ सममूल्य (At Par).",
          semi: "MV > FV: At Premium; MV < FV: At Discount; MV = FV: At Par.",
          en: "MV > FV: Premium; MV < FV: Discount; MV = FV: At Par.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "fin-brok",
        title: {
          mr: "दलाली व त्यावरील 18% GST नियम",
          semi: "Brokerage & 18% GST Rule (Buy vs Sell)",
          en: "Brokerage + 18% GST (Buy vs Sell)",
        },
        latex:
          "\\text{Buy}=\\text{MV}+\\text{Brok}+18\\%\\text{ GST},\\quad \\text{Sell}=\\text{MV}-\\text{Brok}-18\\%\\text{ GST}",
        note: {
          mr: "लक्षात ठेवा: दलालीवर नेहमी १८% GST लागतो. खरेदीत बेरीज, विक्रीत वजाबाकी!",
          semi: "18% GST applies ONLY on Brokerage (not on MV). Add when buying, subtract when selling.",
          en: "18% GST is always charged on the Brokerage amount: add on Buy, subtract on Sell.",
        },
        tag: "Shortcut",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "fin-m1",
        wrong: {
          mr: "लाभांश (Dividend) बाजारभावावर (MV) मोजणे.",
          semi: "Calculating Dividend on Market Value (MV).",
          en: "Calculating Dividend on Market Value (MV) instead of FV.",
        },
        right: {
          mr: "लाभांश नेहमी दर्शनी किंमतीवर (Face Value - FV) मोजला जातो; गुंतवणूक MV वर असते!",
          semi: "Dividend is ALWAYS on Face Value (FV); Sum Invested is ALWAYS on Market Value (MV).",
          en: "Dividend is ALWAYS calculated on FV; Sum Invested uses MV.",
        },
      },
      {
        id: "fin-m2",
        wrong: {
          mr: "अंतिम उत्तरात GST मधून CGST व SGST अर्धा न दाखवणे.",
          semi: "Forgetting to split Payable GST into equal CGST and SGST when asked.",
          en: "Forgetting to state CGST = SGST = Payable GST / 2.",
        },
        right: {
          mr: "GST = ₹90 आल्यास शेवटी CGST = ₹45 आणि SGST = ₹45 स्वतंत्रपणे लिहा.",
          semi: "Always show CGST = SGST = Payable GST / 2 at the end of GST problems.",
          en: "Explicitly write CGST = SGST = Payable GST / 2 in the final answer.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "fin-ex1",
        marksLabel: {
          mr: "३ गुण • GST साखळी व ITC",
          semi: "3 Marks • ITC & Payable GST",
          en: "3 Marks • GST & ITC Board Pattern",
        },
        question: {
          mr: "एका व्यापाऱ्याने ₹2,000 करपात्र किंमतीचे घड्याळ 18% GST ने खरेदी केले व ₹2,500 करपात्र किंमतीला 18% GST ने विकले. ITC आणि देय GST काढा.",
          semi: "Dealer bought a watch for taxable value ₹2,000 (18% GST) and sold for ₹2,500 (18% GST). Find ITC and Payable GST.",
          en: "A dealer bought a watch for ₹2,000 taxable value (18% GST) and sold it for ₹2,500 (18% GST). Find ITC and Payable GST.",
        },
        steps: [
          {
            text: {
              mr: "ITC व Output Tax काढा:",
              semi: "Compute Input Tax (ITC) and Output Tax:",
              en: "Calculate ITC and Output Tax:",
            },
            latex:
              "\\text{ITC}=\\frac{18}{100}\\times 2000=\\text{₹}360,\\qquad \\text{Output Tax}=\\frac{18}{100}\\times 2500=\\text{₹}450",
          },
          {
            text: {
              mr: "देय GST = Output Tax - ITC:",
              semi: "Payable GST = Output Tax - ITC:",
              en: "Payable GST = Output Tax - ITC:",
            },
            latex: "\\text{Payable GST} = 450 - 360 = \\text{₹}90\\;(\\text{CGST}=\\text{₹}45,\\;\\text{SGST}=\\text{₹}45)",
          },
        ],
        finalAnswer: {
          mr: "ITC = ₹360, देय GST = ₹90 (CGST = ₹45, SGST = ₹45).",
          semi: "ITC = ₹360, Payable GST = ₹90 (CGST = ₹45, SGST = ₹45).",
          en: "ITC = ₹360, Payable GST = ₹90 (CGST = ₹45, SGST = ₹45).",
        },
      },
      {
        id: "fin-ex2",
        marksLabel: {
          mr: "३ गुण • शेअर्स परताव्याचा दर (RoR)",
          semi: "3 Marks • Share Rate of Return (RoR)",
          en: "3 Marks • Rate of Return Board Pattern",
        },
        question: {
          mr: "शांतीलाल यांनी FV ₹100 चे 150 शेअर्स MV ₹120 ने खरेदी केले. कंपनीने 7% लाभांश दिला, तर परताव्याचा दर (RoR) काढा.",
          semi: "Shri Shantilal bought 150 shares of FV ₹100 at MV ₹120. Company paid 7% dividend. Find Rate of Return.",
          en: "Shantilal bought 150 shares of FV ₹100 at MV ₹120. If dividend is 7%, find the Rate of Return.",
        },
        steps: [
          {
            text: {
              mr: "एकूण गुंतवणूक व एकूण लाभांश काढा:",
              semi: "Find Sum Invested (on MV) and Total Dividend (on FV):",
              en: "Compute Sum Invested and Total Dividend:",
            },
            latex:
              "\\text{Invested}=150\\times 120=\\text{₹}18,000,\\quad \\text{Div}=150\\times(7\\%\\text{ of }100)=\\text{₹}1,050",
          },
          {
            text: {
              mr: "RoR सूत्रात ठेवू:",
              semi: "Apply RoR formula:",
              en: "Compute RoR:",
            },
            latex:
              "\\text{RoR}=\\frac{1050}{18000}\\times 100=\\frac{35}{6}\\approx 5.83\\%",
          },
        ],
        finalAnswer: {
          mr: "परताव्याचा दर (RoR) = 5.83%.",
          semi: "Rate of Return = 5.83%.",
          en: "Rate of Return is 5.83%.",
        },
      },
    ],
    chapterHubHref: "/books/algebra/financial-planning/",
  },
  {
    chapterId: "probability",
    bookId: "algebra",
    chapterNumber: 5,
    title: {
      mr: "संभाव्यता",
      semi: "Probability",
      en: "Probability",
    },
    weightageMarks: "8 Marks (with options)",
    examProbabilityLabel: {
      mr: "२ फासे (n(S)=36), ५२ पत्ते आणि 'पुनरावृत्तीशिवाय २-अंकी संख्या' हे बोर्डात सर्वाधिक विचारले जातात.",
      semi: "Two Dice (n(S)=36), 52 Playing Cards, and 2-Digit Numbers without repetition are high-probability picks.",
      en: "Two Dice (n(S)=36), 52 Cards, and 2-digit numbers without repetition appear repeatedly.",
    },
    blueprintSummary: {
      mr: "Q.1: कोणती संभाव्यता असू शकत नाही (0 ते 1 नियम) / n(S) • Q.2: फासा, नाणे किंवा कार्ड्स • Q.3: २ फासे / २-अंकी संख्या / ३ नाणी कृती.",
      semi: "Q.1: Valid probability check (0 ≤ P ≤ 1) / n(S) • Q.2: 1 die / 2 coins • Q.3: 2 dice / 52 cards / 2-digit number activity.",
      en: "Q.1: Valid probability (0 to 1) & n(S) • Q.2: Coins/Dice • Q.3: 2 Dice, 52 Cards or 2-digit numbers.",
    },
    formulasAndShortcuts: [
      {
        id: "prob-basic",
        title: {
          mr: "संभाव्यतेचे सूत्र व मर्यादा नियम",
          semi: "Probability Formula & Bounds (0 to 1)",
          en: "Probability Formula & Bounds",
        },
        latex: "P(A)=\\frac{n(A)}{n(S)},\\quad 0 \\le P(A) \\le 1,\\quad P(\\bar{A}) = 1 - P(A)",
        note: {
          mr: "संभाव्यता कधीही ऋण (-) किंवा 1 (100%) पेक्षा मोठी नसते! Q.1 MCQ मध्ये नेहमी येतो.",
          semi: "Probability can NEVER be negative or > 1 (or > 100%). Classic Q.1 MCQ check!",
          en: "Probability is NEVER negative and NEVER greater than 1 (or 100%).",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "prob-space",
        title: {
          mr: "प्रमुख नमुना अवकाश n(S) तक्ता",
          semi: "Standard Sample Space Sizes n(S)",
          en: "Standard Sample Space Cheat List",
        },
        latex:
          "1\\text{ Coin}=2,\\;2\\text{ Coins}=4,\\;3\\text{ Coins}=8\\;\\mid\\;1\\text{ Die}=6,\\;2\\text{ Dice}=36\\;\\mid\\;\\text{Deck}=52",
        note: {
          mr: "पत्त्यांचा संच (52): 26 लाल (बदाम+चौकट) व 26 काळे (किलवर+इस्पिक); 12 चित्रयुक्त पत्ते (K, Q, J).",
          semi: "Deck (52): 26 Red + 26 Black; 13 per suit; 12 Face Cards (4K + 4Q + 4J); 4 Aces.",
          en: "52 Deck: 26 Red, 26 Black; 4 Suits × 13; 12 Face Cards (K, Q, J); 4 Aces.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "prob-m1",
        wrong: {
          mr: "{2,3,5,7,9} वरून पुनरावृत्तीशिवाय २-अंकी संख्यांमध्ये 22, 33, 55 मोजून n(S)=25 घेणे.",
          semi: "Including 22, 33, 55 when 'without repetition' is asked (taking n(S)=25 instead of 20).",
          en: "Counting repeated digits like 22, 33 when 'without repetition' is stated.",
        },
        right: {
          mr: "पुनरावृत्तीशिवाय (without repetition) ⇒ n(S) = 5 × 4 = 20; पुनरावृत्तीसह ⇒ 25.",
          semi: "Without repetition → 5 × 4 = 20 (NO 22,33,55,77,99). Always read the condition carefully!",
          en: "Without repetition gives 5 × 4 = 20 numbers; with repetition gives 25.",
        },
      },
      {
        id: "prob-m2",
        wrong: {
          mr: "अपूर्णांक (Fraction) संक्षिप्त न करता किंवा टक्केवारीत उलटा लिहिणे.",
          semi: "Leaving P(A) unsimplified like 16/20 or writing n(S)/n(A) upside down.",
          en: "Forgetting to reduce fractions (e.g., leaving 4/20 instead of 1/5).",
        },
        right: {
          mr: "नेहमी संक्षिप्त रूप द्या (उदा. 4/20 = 1/5) आणि n(A) ≤ n(S) तपासा.",
          semi: "Always reduce P(A) to lowest form and ensure numerator ≤ denominator.",
          en: "Always simplify fractions to lowest form and verify numerator ≤ denominator.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "prob-ex1",
        marksLabel: {
          mr: "३ गुण • २-अंकी संख्या (अत्यंत संभाव्य)",
          semi: "3 Marks • 2-Digit Numbers (Sure-Shot Pattern)",
          en: "3 Marks • 2-Digit Numbers Without Repetition",
        },
        question: {
          mr: "2, 3, 5, 7, 9 या अंकांपासून अंकांची पुनरावृत्ती न करता दोन अंकी संख्या तयार केल्या. ती संख्या विषम (A) आणि 5 च्या पटीत (B) असण्याची संभाव्यता काढा.",
          semi: "Two-digit numbers are formed from {2, 3, 5, 7, 9} without repetition. Find probability that it is odd (A) and a multiple of 5 (B).",
          en: "Two-digit numbers are formed from digits {2, 3, 5, 7, 9} without repetition. Find P(odd) and P(multiple of 5).",
        },
        steps: [
          {
            text: {
              mr: "नमुना अवकाश S लिहून n(S) = 20 काढा:",
              semi: "Sample space S has 20 two-digit numbers (excluding 22, 33, 55, 77, 99):",
              en: "Sample space has n(S) = 5 × 4 = 20:",
            },
            latex: "n(S) = 20",
          },
          {
            text: {
              mr: "विषम संख्या (एकक स्थानी 3,5,7,9 ⇒ 16) व 5 च्या पटीत {25,35,75,95}:",
              semi: "Odd endings {3,5,7,9} → 16 numbers; Multiples of 5: {25, 35, 75, 95} → 4:",
              en: "Odd numbers count n(A) = 16; Multiples of 5 count n(B) = 4:",
            },
            latex:
              "P(A) = \\frac{16}{20} = \\frac{4}{5},\\qquad P(B) = \\frac{4}{20} = \\frac{1}{5}",
          },
        ],
        finalAnswer: {
          mr: "P(A) = 4/5 आणि P(B) = 1/5.",
          semi: "P(A) = 4/5 and P(B) = 1/5.",
          en: "P(A) = 4/5 and P(B) = 1/5.",
        },
      },
      {
        id: "prob-ex2",
        marksLabel: {
          mr: "२ गुण • दोन नाणी",
          semi: "2 Marks • Two Coins Toss",
          en: "2 Marks • Two Coins Toss",
        },
        question: {
          mr: "दोन नाणी एकाच वेळी फेकली असता किमान एक छापा (H) मिळण्याची संभाव्यता काढा.",
          semi: "Two coins are tossed simultaneously. Find probability of getting at least one head.",
          en: "Two coins are tossed simultaneously. Find the probability of getting at least one head.",
        },
        steps: [
          {
            text: {
              mr: "S = {HH, HT, TH, TT} ⇒ n(S) = 4; किमान एक H ⇒ A = {HH, HT, TH}:",
              semi: "S = {HH, HT, TH, TT} → n(S)=4; Event A = {HH, HT, TH} → n(A)=3:",
              en: "S = {HH, HT, TH, TT}, n(S)=4; Event A = {HH, HT, TH}, n(A)=3:",
            },
            latex: "P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{4}",
          },
        ],
        finalAnswer: {
          mr: "किमान एक छापा मिळण्याची संभाव्यता 3/4 आहे.",
          semi: "Probability of at least one head is 3/4.",
          en: "The probability of getting at least one head is 3/4.",
        },
      },
    ],
    chapterHubHref: "/books/algebra/probability/",
  },
  {
    chapterId: "statistics",
    bookId: "algebra",
    chapterNumber: 6,
    title: {
      mr: "सांख्यिकी",
      semi: "Statistics (Mean, Median, Mode & Pie)",
      en: "Statistics",
    },
    weightageMarks: "12 Marks (with options)",
    examProbabilityLabel: {
      mr: "मध्यक (Median), बहुलक (Mode), मध्य (Mean) सारणी आणि वृत्तालेख (Pie Diagram) बोर्डात खात्रीने येतात.",
      semi: "Grouped Mean / Median / Mode table (3–4M) and Pie Diagram Central Angle (2–3M) are sure-shot picks.",
      en: "Grouped Mean/Median/Mode tables and Pie Diagram central angles are guaranteed exam picks.",
    },
    blueprintSummary: {
      mr: "Q.1: वर्ग मध्य xi / मध्यक वर्ग / केंद्रीय कोन θ • Q.2: वृत्तालेख सारणी किंवा बहुलक/मध्यक सूत्रात किंमती • Q.3/Q.4 (3–4M): मध्यक, बहुलक, प्रमाण विचलन पद्धतीने मध्य व आयतालेख/वृत्तालेख.",
      semi: "Q.1: Class mark xi / θ formula • Q.2: Pie table / Direct Mean • Q.3/Q.4 (3–4M): Step-Deviation Mean, Median, Mode, Histogram / Pie Chart.",
      en: "Q.1: Class mark & Pie angle • Q.2: Direct Mean / Pie table • Q.3/Q.4: Step-Deviation, Median, Mode, Histogram/Pie.",
    },
    formulasAndShortcuts: [
      {
        id: "stat-mean",
        title: {
          mr: "मध्य (Mean) — सरळ, गृहीत व प्रमाण विचलन",
          semi: "Mean (Direct, Assumed & Step-Deviation)",
          en: "Mean Formulas (Direct, Assumed & Step-Deviation)",
        },
        latex:
          "\\bar{x}=\\frac{\\sum f_i x_i}{N}\\;\\mid\\;\\bar{x}=A+\\frac{\\sum f_i d_i}{N}\\;\\mid\\;\\bar{x}=A+\\left(\\frac{\\sum f_i u_i}{N}\\right)g",
        note: {
          mr: "येथे d_i = x_i - A आणि u_i = (x_i - A)/g (g = वर्गांतर / GCD).",
          semi: "di = xi - A and ui = (xi - A) / g, where A = assumed mean and g = class width / GCD.",
          en: "Here di = xi - A and ui = (xi - A) / g.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "stat-med-mode",
        title: {
          mr: "मध्यक (Median) व बहुलक (Mode) सूत्रे",
          semi: "Grouped Median & Mode Formulas",
          en: "Grouped Median & Mode Formulas",
        },
        latex:
          "\\text{Median}=L+\\left[\\frac{\\frac{N}{2}-cf}{f}\\right]\\times h,\\qquad \\text{Mode}=L+\\left[\\frac{f_1-f_0}{2f_1-f_0-f_2}\\right]\\times h",
        note: {
          mr: "Median मध्ये cf = मध्यक वर्गाच्या वरच्या (आधीच्या) वर्गाची संचित वारंवारता!",
          semi: "In Median, cf is the cumulative frequency of the class PRECEDING the median class!",
          en: "In Median, cf is ALWAYS the cumulative frequency of the preceding class.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "stat-pie",
        title: {
          mr: "वृत्तालेख केंद्रीय कोन (Pie Diagram Angle)",
          semi: "Pie Diagram Central Angle Formula",
          en: "Pie Diagram Central Angle",
        },
        latex: "\\theta = \\frac{\\text{Number of scores in component}}{\\text{Total scores}} \\times 360^\\circ",
        note: {
          mr: "सर्व केंद्रीय कोनांची बेरीज नेहमी 360° येते का ते नक्की तपासा!",
          semi: "Always check that all calculated central angles add up to exactly 360°!",
          en: "Verify that the sum of all central angles equals 360°.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "stat-m1",
        wrong: {
          mr: "अखंडित वर्ग नसताना (उदा. 1–10, 11–20) थेट Median, Mode किंवा आयतालेख काढणे.",
          semi: "Applying Median/Mode/Histogram directly on discontinuous classes like 1–10, 11–20.",
          en: "Using Median, Mode, or Histogram on non-continuous classes without adjustment.",
        },
        right: {
          mr: "पहिले वर्ग अखंडित करा (खालची मर्यादा -0.5, वरची मर्यादा +0.5 ⇒ 0.5–10.5, 10.5–20.5) आणि L, h घ्या.",
          semi: "Make classes continuous first (-0.5 on lower, +0.5 on upper → 0.5–10.5) before reading L and h!",
          en: "Convert to continuous classes (-0.5 to lower, +0.5 to upper) before finding L and h.",
        },
      },
      {
        id: "stat-m2",
        wrong: {
          mr: "Median सूत्रात मध्यक वर्गाचीच cf वापरणे.",
          semi: "Using the median class's own cf instead of the preceding class's cf.",
          en: "Picking the median class's own cumulative frequency as cf.",
        },
        right: {
          mr: "cf नेहमी मध्यक वर्गाच्या वरच्या ओळीतील असते; वारंवारता f मध्यक वर्गाची असते.",
          semi: "f belongs to the median class; cf belongs to the class right ABOVE it.",
          en: "Use f of the median class, and cf of the class immediately above it.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "stat-ex1",
        marksLabel: {
          mr: "३ गुण • मध्यक सूत्र उपयोजन",
          semi: "3 Marks • Grouped Median Calculation",
          en: "3 Marks • Grouped Median Board Pattern",
        },
        question: {
          mr: "एका वितरणासाठी L = 20, N = 100, cf = 32, f = 30 आणि h = 10 असल्यास मध्यक (Median) काढा.",
          semi: "If L = 20, N = 100, cf = 32, f = 30 and h = 10, find the Median.",
          en: "Given L = 20, N = 100, cf = 32, f = 30, and h = 10, find the Median.",
        },
        steps: [
          {
            text: {
              mr: "N/2 = 100/2 = 50 काढा व मध्यक सूत्रात ठेवा:",
              semi: "Compute N/2 = 50 and substitute in Median formula:",
              en: "Find N/2 = 50 and apply the formula:",
            },
            latex:
              "\\text{Median} = 20 + \\left[\\frac{50 - 32}{30}\\right]\\times 10 = 20 + \\frac{18}{3} = 20 + 6 = 26",
          },
        ],
        finalAnswer: {
          mr: "मध्यक (Median) = 26.",
          semi: "Median = 26.",
          en: "Median = 26.",
        },
      },
      {
        id: "stat-ex2",
        marksLabel: {
          mr: "३ गुण • वृत्तालेख केंद्रीय कोन",
          semi: "3 Marks • Pie Diagram Central Angles",
          en: "3 Marks • Pie Diagram Angles",
        },
        question: {
          mr: "गणित, विज्ञान, मराठी व इंग्रजी या विषयांचे गुण अनुक्रमे 100, 90, 80 व 90 (एकूण 360) असल्यास प्रत्येक विषयाचा केंद्रीय कोन काढा.",
          semi: "Marks in Maths, Science, Marathi & English out of 360 total are 100, 90, 80, 90. Find central angles.",
          en: "Marks in 4 subjects totaling 360 are 100, 90, 80, and 90. Find each central angle.",
        },
        steps: [
          {
            text: {
              mr: "प्रत्येक विषयासाठी θ = (गुण / एकूण 360) × 360°:",
              semi: "Apply θ = (Marks / Total) × 360°:",
              en: "Compute each θ = (Score / 360) × 360°:",
            },
            latex:
              "\\text{Maths}=100^\\circ,\\;\\text{Sci}=90^\\circ,\\;\\text{Mar}=80^\\circ,\\;\\text{Eng}=90^\\circ\\;(\\text{Sum}=360^\\circ)",
          },
        ],
        finalAnswer: {
          mr: "केंद्रीय कोन: 100°, 90°, 80°, 90°.",
          semi: "Central angles: 100°, 90°, 80°, 90°.",
          en: "Central angles are 100°, 90°, 80°, and 90°.",
        },
      },
    ],
    chapterHubHref: "/books/algebra/statistics/",
  },
];
