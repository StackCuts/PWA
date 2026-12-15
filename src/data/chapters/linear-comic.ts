import type { LocalizedText } from "@/lib/i18n";

export interface ComicSpeechBubble {
  speaker: string;
  align: "left" | "right";
  tone: "blue" | "emerald" | "amber";
  text: LocalizedText;
}

export interface ComicWorkedStep {
  hint: LocalizedText;
  latex: string;
}

export interface ComicWorkedExample {
  title: LocalizedText;
  steps: ComicWorkedStep[];
}

export interface ComicMissionOption {
  id: string;
  label: string;
  correct: boolean;
  feedback: LocalizedText;
}

export interface ComicMissionSpec {
  badge: LocalizedText;
  prompt: LocalizedText;
  equationLatex?: string;
  options: ComicMissionOption[];
}

export interface ComicPageSpec {
  id: string;
  pageNumber: number;
  topicShort: string;
  bookRef: string;
  tag: LocalizedText;
  backdrop: "scene" | "chalkboard" | "notebook";
  sceneImage?: string;
  sceneAlt?: string;
  cutoutImage?: string;
  cutoutAlt?: string;
  cutoutSide?: "left" | "right";
  caption: LocalizedText;
  bubbles: ComicSpeechBubble[];
  workedExample?: ComicWorkedExample;
  examTrap?: LocalizedText;
  mission?: ComicMissionSpec;
  labLink?: {
    label: LocalizedText;
    href: string;
  };
}

export interface ChapterComicDeck {
  chapterId: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  pages: ComicPageSpec[];
  summaryDecisionRows?: {
    situation: LocalizedText;
    method: LocalizedText;
    href: string;
  }[];
  nextLinks: {
    label: LocalizedText;
    href: string;
    primary?: boolean;
  }[];
}

export const ALG1_COMIC_DECK: ChapterComicDeck = {
  chapterId: "linear-equations",
  title: {
    mr: "कॉमिक लेक्चर: दोन चलांतील रेषीय समीकरणे",
    semi: "Comic Lecture: Linear Equations (Ch. 1)",
    en: "Comic Lecture: Linear Equations in 2 Variables",
  },
  subtitle: {
    mr: "Balbharati पान १–२९ • संपूर्ण धडा सोप्या कथेतून + 3D जोड",
    semi: "Balbharati pp. 1–29 • Complete Chapter Story + 3D Bridge",
    en: "Balbharati pp. 1–29 • Full Chapter Lecture + 3D Bridge",
  },
  pages: [
    {
      id: "alg1-p1",
      pageNumber: 1,
      topicShort: "1.1 Intro",
      bookRef: "pp. 1–2 • General Form",
      tag: {
        mr: "पान १ • ओळख व सामान्यरूप",
        semi: "Page 1 • Story Hook & General Form",
        en: "Page 1 • Story & General Form",
      },
      backdrop: "scene",
      sceneImage: "/comics/alg1/canteen-scene.webp",
      sceneAlt: "School canteen snack counter with vada pav and lassi",
      bubbles: [
        {
          speaker: "आरव (Aarav)",
          align: "left",
          tone: "blue",
          text: {
            mr: "मी ३ वडापाव आणि २ लस्सी घेतल्या, बिल ₹११० झालं! सईचे २ वडापाव व ३ लस्सीचे बिल ₹११५ झालं. दोन्ही किमती न विचारता कशा काढू?",
            semi: "माझ्या 3 Vada Pav + 2 Lassi चे बिल ₹110, तर सईचे 2 Vada Pav + 3 Lassi ₹115 झाले! 1-1 वस्तूची किंमत कशी शोधायची?",
            en: "My 3 Vada Pav + 2 Lassi cost ₹110, and Sai's 2 + 3 cost ₹115! How do we find each price?",
          },
        },
        {
          speaker: "सई (Sai)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "येथे दोन अनोळखी किमती आहेत (वडापाव = x, लस्सी = y). जेव्हा २ चलांचा घातांक १ असतो, तेव्हा ते रेषीय समीकरण ax + by + c = 0 बनते!",
            semi: "दोन Unknown किमती x आणि y आहेत! जेव्हा दोन्ही Variables चा Degree = 1 आणि a, b एकाच वेळी 0 नसतात, तेव्हा Linear Equation बनते!",
            en: "Two unknowns mean variables x and y! Standard form is ax + by + c = 0 with degree 1 and a, b not both zero.",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पुस्तक नियम (पान १ Activity सारणी)",
          semi: "Textbook Rule (p. 1 Activity Table)",
          en: "Textbook Check: Is it Linear in Two Variables? (p. 1)",
        },
        steps: [
          {
            hint: {
              mr: "वैध सामान्यरूप (दोन्ही चलांचा घातांक 1)",
              semi: "Valid Linear: 2 variables, both degree = 1",
              en: "Valid Linear Equation: degree of both x and y is 1",
            },
            latex: "3x + 2y = 110 \\implies 3x + 2y - 110 = 0 \\;(\\checkmark)",
          },
          {
            hint: {
              mr: "अवैध: x² (घातांक २) किंवा 4xy (दोन्ही चलांचा गुणाकार ⇒ घातांक २) किंवा 4/x (घातांक -1)",
              semi: "NOT Linear: x² (degree 2), 4xy (degree 1+1=2), or 4/x (denominator)",
              en: "Not Linear: 3x^2 - 7y = 13,\\; 4xy - 5y = 8,\\; \\frac{4}{x} + \\frac{5}{y} = 4 \\;(\\times)",
            },
            latex: "0x + 6y - 3 = 0 \\;(\\times\\; a=0),\\qquad 4xy - 5y = 8 \\;(\\times\\; \\text{deg } 2)",
          },
        ],
      },
      caption: {
        mr: "लक्षात ठेवा: रेषीय समीकरणामध्ये कोणतेही चल वर्गात (x²), गुणाकारात (xy) किंवा छेदात (1/x) नसावे.",
        semi: "Rule: कोणतेही variable square (x²), product (xy) किंवा denominator (1/x) मध्ये नसावे!",
        en: "Key Rule: Variables must never appear as squares (x²), products (xy), or denominators (1/x).",
      },
      mission: {
        badge: {
          mr: "चेक १ • पान १ नियम तपासा",
          semi: "Quick Check 1 • p. 1 Activity",
          en: "Quick Check 1 • p. 1 Activity",
        },
        prompt: {
          mr: "यापैकी कोणते समीकरण दोन चलांतील रेषीय समीकरण (Linear) आहे?",
          semi: "खालीलपैकी कोणते Linear Equation in 2 Variables आहे?",
          en: "Which of these is a Linear Equation in Two Variables?",
        },
        options: [
          {
            id: "p1-a",
            label: "4m + 3n = 12",
            correct: true,
            feedback: {
              mr: "बरोबर! m आणि n दोन्ही चल आहेत व प्रत्येकाचा घातांक १ आहे.",
              semi: "अचूक! m आणि n चे coefficients non-zero (4, 3) आहेत आणि दोघांचा degree = 1 आहे.",
              en: "Correct! Both variables m and n have degree 1 and non-zero coefficients.",
            },
          },
          {
            id: "p1-b",
            label: "3x² − 7y = 13",
            correct: false,
            feedback: {
              mr: "येथे x चा घातांक २ आहे — म्हणून हे रेषीय (Linear) नाही.",
              semi: "चूक! x² मुळे याची कोटी (degree) 2 होते, 1 नाही.",
              en: "No — x² makes the degree 2 instead of 1.",
            },
          },
          {
            id: "p1-c",
            label: "4xy − 5y = 8",
            correct: false,
            feedback: {
              mr: "4xy मध्ये x व y चा गुणाकार झाल्याने एकूण कोटी १+१ = २ होते!",
              semi: "सावधान! 4xy टर्मची degree 1+1 = 2 असते (Board Trap!).",
              en: "Careful! Product term 4xy has degree 1 + 1 = 2.",
            },
          },
        ],
      },
    },
    {
      id: "alg1-p2",
      pageNumber: 2,
      topicShort: "1.1 Solve",
      bookRef: "pp. 2–4 • Elimination & Swap",
      tag: {
        mr: "पान २ • निरसन व अदलाबदल (1.1)",
        semi: "Page 2 • Elimination & Swap Trick (1.1)",
        en: "Page 2 • Elimination & Swap Trick (1.1)",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/alg1/aarav-thinking.png",
      cutoutAlt: "Aarav examining simultaneous equations elimination steps",
      cutoutSide: "left",
      bubbles: [
        {
          speaker: "आरव (Aarav)",
          align: "left",
          tone: "blue",
          text: {
            mr: "सहगुणक समान नसतील तर चल कसे कापायचे? आणि 99x + 101y = 499 सारख्या मोठ्या संख्या आल्या तर गुणाकार खूप मोठा होईल ना?",
            semi: "जर coefficients match नसतील तर x किंवा y कसा cut करायचा? आणि 15x + 17y सारखे मोठे आकडे आले तर?",
            en: "How do I eliminate a variable if coefficients don't match, or if they look huge like 15x + 17y?",
          },
        },
        {
          speaker: "सई (Sai)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "दोन मार्ग! १) एका समीकरणाला गुणून विरुद्ध चिन्हाची जोडी बनवा (+3y व −3y). २) सहगुणकांची अदलाबदल (a, b → b, a) असल्यास फक्त एकदा बेरीज व एकदा वजाबाकी करा!",
            semi: "सोपं! १) गुणाकार करून एक शून्य-जोडी (+3y, −3y) बनवा. २) Swap असल्यास कधीही मोठा गुणाकार करू नका — फक्त 1× Add आणि 1× Subtract करा!",
            en: "Two textbook tools: (1) Multiply one equation to make opposite pairs (+3y & −3y). (2) If coefficients swap, simply Add once & Subtract once!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पुस्तकातील उदाहरणे (पान २ Ex. 1 व पान ३ Ex. 3)",
          semi: "Textbook Examples (p. 2 Elimination & p. 3 Swapped)",
          en: "Balbharati Examples (Elimination p. 2 & Swapped Trick p. 3)",
        },
        steps: [
          {
            hint: {
              mr: "पद्धत अ (Ex. 1, p. 2): समी. (II) ला ३ ने गुणून +3y व −3y रद्द करा",
              semi: "Method A (p. 2): Multiply Eq. (II) by 3 to cancel −3y & +3y",
              en: "Method A (p. 2): 5x − 3y = 8 (I), 3x + y = 2 (II) ⇒ Multiply (II) × 3",
            },
            latex: "(5x - 3y) + (9x + 3y) = 8 + 6 \\implies 14x = 14 \\implies x = 1,\\; y = -1",
          },
          {
            hint: {
              mr: "पद्धत ब (Ex. 3, p. 3): 15x+17y=21 व 17x+15y=11 ⇒ बेरीज व वजाबाकी!",
              semi: "Method B (Swapped, p. 3): Add both & Subtract both → tiny equations!",
              en: "Method B (Swapped p. 3): Add ⇒ 32x+32y=32 (x+y=1); Sub ⇒ −2x+2y=10 (−x+y=5)",
            },
            latex: "(x + y) + (-x + y) = 1 + 5 \\implies 2y = 6 \\implies y = 3,\\; x = -2",
          },
        ],
      },
      examTrap: {
        mr: "बोर्ड सावधानता: चिन्हे सारखी (+3y व +3y) असतील तर वजाबाकी करा; चिन्हे विरुद्ध (−3y व +3y) असतील तर बेरीज करा!",
        semi: "Exam Trap: Same signs (+ & +) ⇒ Subtract! Opposite signs (+ & −) ⇒ Add!",
        en: "Exam Trap: Same signs subtract; opposite signs add. Never miss flipping every sign when subtracting!",
      },
      caption: {
        mr: "निरसन (Method I) व अदलाबदल युक्ती वापरून आपली कॅन्टीन समीकरणे (3x+2y=110, 2x+3y=115) आता सहज सुटतील!",
        semi: "आता 3D तराजू (Balance Beam) वर हेच टप्पे प्रत्यक्ष फिरवून पहा!",
        en: "Practice all 8 sums of Set 1.1 visually on our 3D Balance Scale!",
      },
      labLink: {
        label: {
          mr: "3D Balance Lab (M1) मध्ये पहा →",
          semi: "Visualize in 3D Balance Lab (M1) →",
          en: "Visualize in 3D Balance Lab (M1) →",
        },
        href: "/books/algebra/linear-equations/elimination-basics/",
      },
    },
    {
      id: "alg1-p3",
      pageNumber: 3,
      topicShort: "1.2 Graph",
      bookRef: "pp. 5–10 • Graphical Method",
      tag: {
        mr: "पान ३ • आलेख पद्धती (1.2)",
        semi: "Page 3 • Graphical Method (1.2)",
        en: "Page 3 • Graphical Method (1.2)",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/alg1/sai-idea.png",
      cutoutAlt: "Sai explaining ordered pairs and line intersection on XY plane",
      cutoutSide: "right",
      bubbles: [
        {
          speaker: "आरव (Aarav)",
          align: "left",
          tone: "blue",
          text: {
            mr: "रेषा काढायला २ बिंदू पुरेसे असतात, मग बोर्डाची सारणी ४ बिंदू का मांडते? आणि दोन रेषा न छेदल्यास काय होते?",
            semi: "Line काढायला 2 points पुरेसे असतात ना? मग Textbook मध्ये 4 ordered pairs का शोधतात?",
            en: "Two points make a line, so why does Balbharati ask for 4 ordered pairs? And what if lines never meet?",
          },
        },
        {
          speaker: "सई (Sai)",
          align: "right",
          tone: "amber",
          text: {
            mr: "जर ४ पैकी १ बिंदू चुकला तर इतर ३ सरळ रेषेत असलेले बिंदू चूक लगेच पकडून देतात! आणि छेदनबिंदू (x₀, y₀) हीच दोन्ही समीकरणांची उकल असते.",
            semi: "4 पैकी 3 बिंदू एका सरळ रेषेत येतात, त्यामुळे १ चुकलेला बिंदू लगेच सापडतो! जिथे दोन रेषा भेटतात (x, y) — तेच उत्तर!",
            en: "With 4 points, 3 collinear points expose any calculation error immediately! Where the two lines cross is the exact solution.",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पुस्तक आलेख सारांश (पान ७–१०)",
          semi: "Balbharati Graphical Summary (pp. 7–10)",
          en: "Graph Method & 3 Line Cases (pp. 7–10)",
        },
        steps: [
          {
            hint: {
              mr: "उदा. x + y = 4 व 2x − y = 2 (p. 7) — x साठी सोपे पूर्णांक निवडा!",
              semi: "Ex. (p. 7): x + y = 4 & 2x − y = 2 ⇒ Intersect at common point (2, 2)",
              en: "Plot 4 integer pairs each ⇒ x+y=4 and 2x−y=2 intersect at (2, 2)",
            },
            latex: "x + y = 4 \\;\\cap\\; 2x - y = 2 = \\{(2, 2)\\} \\implies x = 2,\\; y = 2",
          },
          {
            hint: {
              mr: "रेषांचे ३ प्रकार (पान ९–१०): छेदणाऱ्या (१ उकल), एकरूपी (असंख्य), समांतर (उकल नाही)",
              semi: "3 Cases (pp. 9–10): Intersecting (1 Sol) | Coincident (∞) | Parallel (0 Sol)",
              en: "3 Ratio Rules (pp. 9–10): Unique vs Coincident vs Parallel lines",
            },
            latex: "\\frac{a_1}{a_2}\\neq\\frac{b_1}{b_2}\\;(\\text{Unique}),\\quad =\\frac{c_1}{c_2}\\;(\\text{Coincident}),\\quad \\neq\\frac{c_1}{c_2}\\;(\\text{Parallel})",
          },
        ],
      },
      examTrap: {
        mr: "ग्राफ पेपर सावधानता: नेहमी पूर्णांक (Integer) क्रमित जोड्या निवडा (उदा. 4/3 टाळा) आणि दोन्ही रेषांवर समीकरण व Scale लिहा!",
        semi: "Exam Trap: अपूर्णांक (e.g. 4/3) टाळा! नेहमी clean integers निवडा आणि Graph वर Scale लिहा.",
        en: "Exam Trap: Pick values giving whole integers (avoid fractions like 4/3) and always write Scale on the graph.",
      },
      caption: {
        mr: "अक्षांना समांतर रेषा: y = b म्हणजे X-अक्षाला समांतर, तर x = a म्हणजे Y-अक्षाला समांतर (p. 6).",
        semi: "y = b (∥ X-axis) आणि x = a (∥ Y-axis) चे 3D क्रॉसिंग लगेच तपासा!",
        en: "Remember p. 6: y = b is parallel to X-axis and x = a is parallel to Y-axis.",
      },
      labLink: {
        label: {
          mr: "3D XY आलेख (M2) मध्ये पहा →",
          semi: "Plot & Rotate in 3D Graph (M2) →",
          en: "Plot & Rotate in 3D Graph (M2) →",
        },
        href: "/books/algebra/linear-equations/graphical-method/",
      },
    },
    {
      id: "alg1-p4",
      pageNumber: 4,
      topicShort: "1.3 Cramer",
      bookRef: "pp. 10–15 • Cramer's Rule",
      tag: {
        mr: "पान ४ • निश्चयक व क्रेमर पद्धती (1.3)",
        semi: "Page 4 • Determinants & Cramer (1.3)",
        en: "Page 4 • Determinants & Cramer's Rule (1.3)",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/alg1/aarav-thinking.png",
      cutoutAlt: "Aarav learning 2x2 determinant columns D Dx Dy",
      cutoutSide: "left",
      bubbles: [
        {
          speaker: "आरव (Aarav)",
          align: "left",
          tone: "blue",
          text: {
            mr: "D, Dx आणि Dy मध्ये कोणता स्तंभ कुठे ठेवायचा हे नेहमी गोंधळते! सोपी खूण सांगशील का?",
            semi: "D, Dx, Dy लिहिताना कोणता column कोणाच्या जागी घ्यायचा ते कधीकधी विसरायला होते!",
            en: "I keep mixing up which column goes into D, Dx, and Dy! Is there a foolproof trick?",
          },
        },
        {
          speaker: "सई (Sai)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "फक्त (a, b, c) क्रम लक्षात ठेव! आधी समीकरण ax + by = c रूपात लिहा: D मध्ये (a, b) घ्या; Dx साठी a च्या जागी c ठेवा; Dy साठी b च्या जागी c ठेवा!",
            semi: "100% सोपी खूण: आधी ax + by = c रूप बनवा! D = [a, b], Dx = [c, b] (a गायब, c आला!), Dy = [a, c] (b गायब, c आला!).",
            en: "Easy! First align as ax + by = c. Columns are (a, b, c): D uses (a, b); Dx swaps c in place of a; Dy swaps c in place of b!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पुस्तकातील क्रेमर उदाहरण (पान १३–१४)",
          semi: "Textbook Cramer Method (pp. 10–14)",
          en: "Cramer's Rule Step-by-Step (pp. 10–14)",
        },
        steps: [
          {
            hint: {
              mr: "पायरी १: 5x + 3y = −11 आणि 2x + 4y = −10 मध्ये (a₁,a₂)=(5,2), (b₁,b₂)=(3,4), (c₁,c₂)=(−11,−10)",
              semi: "Step 1 (Set 1.3 Q3): Align ax+by=c ⇒ D = (5×4) − (3×2) = 20 − 6 = 14",
              en: "For 5x+3y=−11 & 2x+4y=−10: compute D = |5 3; 2 4| = 20 − 6 = 14",
            },
            latex: "D = \\begin{vmatrix} 5 & 3 \\\\ 2 & 4 \\end{vmatrix} = 20 - 6 = 14,\\quad D_x = \\begin{vmatrix} -11 & 3 \\\\ -10 & 4 \\end{vmatrix} = -44 - (-30) = -14",
          },
          {
            hint: {
              mr: "पायरी २: Dy काढा आणि x = Dx/D, y = Dy/D सूत्रात ठेवा (जर D ≠ 0)",
              semi: "Step 2: Dy = (5×−10) − (−11×2) = −28 ⇒ Divide by D",
              en: "Step 2: Dy = −50 − (−22) = −28 ⇒ x = −14/14 = −1, y = −28/14 = −2",
            },
            latex: "D_y = \\begin{vmatrix} 5 & -11 \\\\ 2 & -10 \\end{vmatrix} = -28 \\implies x = \\frac{-14}{14} = -1,\\; y = \\frac{-28}{14} = -2",
          },
        ],
      },
      examTrap: {
        mr: "मोठी बोर्ड चूक (p. 14): y + 2x − 19 = 0 सारखे समीकरण थेट वापरू नका — आधी x पुढे, y मागे व स्थिरपद बरोबर चिन्हापलीकडे (2x + y = 19) न्या!",
        semi: "Board Trap (p. 14): y + 2x = 19 उलट दिलेले असते! आधी नेहमी ax + by = c (x आधी, y नंतर, c RHS ला) मांडून घ्या.",
        en: "Board Trap: Equations like y + 2x − 19 = 0 scramble x, y, and c. Always rewrite strictly as ax + by = c first!",
      },
      mission: {
        badge: {
          mr: "चेक २ • निश्चयक किंमत काढा",
          semi: "Quick Check 2 • Set 1.3 Q2",
          en: "Quick Check 2 • Determinant Value",
        },
        prompt: {
          mr: "खालील निश्चयकाची किंमत (ad − bc) किती येईल?",
          semi: "ह्या 2×2 Determinant ची किंमत (ad − bc) काढा:",
          en: "Evaluate this 2×2 determinant using ad − bc:",
        },
        equationLatex: "D = \\begin{vmatrix} -1 & 7 \\\\ 2 & 4 \\end{vmatrix}",
        options: [
          {
            id: "p4-a",
            label: "−18",
            correct: true,
            feedback: {
              mr: "एकदम बरोबर! (−1)(4) − (7)(2) = −4 − 14 = −18.",
              semi: "बरोबर! (−1×4) − (7×2) = −4 − 14 = −18.",
              en: "Exact! (−1)(4) − (7)(2) = −4 − 14 = −18.",
            },
          },
          {
            id: "p4-b",
            label: "+10",
            correct: false,
            feedback: {
              mr: "चिन्ह चुकले: (−1)(4) = −4 होते, +4 नाही! पुन्हा (−4 − 14) करा.",
              semi: "Sign mistake! (−1)×4 = −4 होते, म्हणून −4 − 14 = −18 येते.",
              en: "Watch the negative sign: (−1)×4 = −4, so −4 − 14 = −18.",
            },
          },
          {
            id: "p4-c",
            label: "−10",
            correct: false,
            feedback: {
              mr: "−4 आणि −14 ची बेरीज होते: −4 − 14 = −18!",
              semi: "Both terms are negative: −4 − 14 = −18.",
              en: "Both products subtract: −4 − 14 = −18.",
            },
          },
        ],
      },
      caption: {
        mr: "टीप: जर D = 0 असेल तर क्रेमर पद्धत लागू होत नाही (रेषा समांतर किंवा एकरूपी असतात).",
        semi: "जर D = 0 तर रेषा Parallel किंवा Coincident असतात (M3 3D मध्ये पहा!).",
        en: "Note: If D = 0, lines are either parallel or coincident (no unique solution).",
      },
      labLink: {
        label: {
          mr: "3D क्रेमर स्तंभ (M3) पहा →",
          semi: "Spin 3D Cramer Columns (M3) →",
          en: "Spin 3D Cramer Columns (M3) →",
        },
        href: "/books/algebra/linear-equations/cramer-determinants/",
      },
    },
    {
      id: "alg1-p5",
      pageNumber: 5,
      topicShort: "1.4 Switch",
      bookRef: "pp. 16–19 • Reducible Equations",
      tag: {
        mr: "पान ५ • रेषीय रूपांतरण (1.4)",
        semi: "Page 5 • Reducible Equations (1.4)",
        en: "Page 5 • Reducible to Linear Form (1.4)",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/alg1/sai-idea.png",
      cutoutAlt: "Sai showing 1/x = m substitution method",
      cutoutSide: "right",
      bubbles: [
        {
          speaker: "आरव (Aarav)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पान १ वर आपण शिकलो की 4/x + 5/y = 7 हे रेषीय समीकरण नाही! मग सरावसंच 1.4 मध्ये अशी समीकरणे कशी सोडवायची?",
            semi: "4/x + 5/y = 7 मध्ये तर x, y खाली (denominator) आहेत! मग हे कसे सोडवायचे?",
            en: "We learned 4/x + 5/y = 7 is NOT linear! How do we solve Set 1.4 equations then?",
          },
        },
        {
          speaker: "सई (Sai)",
          align: "right",
          tone: "amber",
          text: {
            mr: "छान प्रश्न! 4/x म्हणजे 4 × (1/x)! म्हणून 1/x = m आणि 1/y = n मानूया — लगेच साधे रेषीय समीकरण 4m + 5n = 7 तयार होते! शेवटी x = 1/m उलटायला विसरू नको!",
            semi: "Smart trick: 1/x = m आणि 1/y = n माना! समीकरण लगेच सरळ 4m + 5n = 7 होते. शेवटी m, n ला उलटे करून x, y काढायचे!",
            en: "Substitute 1/x = m and 1/y = n! Instantly it turns into 4m + 5n = 7. Just remember to invert m and n at the end to get x and y!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पुस्तकातील रूपांतरण उदाहरण (पान १७ Ex. 1)",
          semi: "Textbook Substitution Flow (p. 17 Ex. 1)",
          en: "3-Step Substitution Blueprint (p. 17 Ex. 1)",
        },
        steps: [
          {
            hint: {
              mr: "पायरी १ (Substitution): 4/x + 5/y = 7 व 3/x + 4/y = 5 मध्ये 1/x = m, 1/y = n मानून",
              semi: "Step 1: Let 1/x = m and 1/y = n (x ≠ 0, y ≠ 0)",
              en: "Step 1: Substitute m = 1/x, n = 1/y into 4/x + 5/y = 7 & 3/x + 4/y = 5",
            },
            latex: "4m + 5n = 7 \\;(I),\\qquad 3m + 4n = 5 \\;(II)",
          },
          {
            hint: {
              mr: "पायरी २ (Solve m, n): m चे सहगुणक 12 करून सोडवल्यास n = −1, m = 3 मिळते",
              semi: "Step 2: Solve for (m, n) ⇒ n = −1 and m = 3",
              en: "Step 2: Eliminate m (multiply by 3 & 4) ⇒ n = −1, m = 3",
            },
            latex: "(12m+16n)-(12m+15n) = 20-21 \\implies n = -1,\\; m = 3",
          },
          {
            hint: {
              mr: "पायरी ३ (Back-Substitute): आता 1/x = 3 आणि 1/y = −1 उलटवून खरे उत्तर काढा!",
              semi: "Step 3 (Must Invert!): m = 1/x = 3 ⇒ x = 1/3; y = −1",
              en: "Step 3 (Invert Back!): 1/x = 3 ⇒ x = 1/3, and 1/y = −1 ⇒ y = −1",
            },
            latex: "\\frac{1}{x} = 3 \\implies x = \\frac{1}{3},\\qquad \\frac{1}{y} = -1 \\implies y = -1",
          },
        ],
      },
      examTrap: {
        mr: "सर्वात जास्त गुण कापणारी चूक: विद्यार्थी (m, n) काढूनच उत्तर थांबवतात — त्यावर १ पूर्ण गुण कटतो! शेवटी x, y काढायलाच हवेत.",
        semi: "Exam Trap: (m, n) वरच थांबू नका! शेवटी Resubstitute करून (x, y) नक्की काढा.",
        en: "Biggest Set 1.4 Trap: Stopping at (m, n) loses the final answer mark! Always back-substitute to find (x, y).",
      },
      caption: {
        mr: "टीप: सेट 1.4 Q1(3) व Q1(4) मध्ये 1/(x−y) = m आणि 1/(x+y) = n मानल्यावर शेवटी पुन्हा x−y व x+y ही जोडसमीकरणे सोडवावी लागतात.",
        semi: "जर छेदात (x−y) असेल, तर m, n नंतर पुन्हा एक छोटा x+y / x−y स्टेप येतो (M4 मध्ये पहा!).",
        en: "When denominators have (x−y) and (x+y), resubstitution gives one tiny final linear pair!",
      },
    },
    {
      id: "alg1-p6",
      pageNumber: 6,
      topicShort: "1.5 Words",
      bookRef: "pp. 20–26 • Word Problems",
      tag: {
        mr: "पान ६ • शाब्दिक उदाहरणे व मिशन (1.5)",
        semi: "Page 6 • Word Models & Mission (1.5)",
        en: "Page 6 • Word Problems & Mission (1.5)",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/alg1/aarav-thinking.png",
      cutoutAlt: "Aarav solving word problem equations",
      cutoutSide: "left",
      bubbles: [
        {
          speaker: "आरव (Aarav)",
          align: "left",
          tone: "blue",
          text: {
            mr: "४ गुणांचे शाब्दिक प्रश्न (नाव वेग, २ अंकी संख्या, आयत) वाचून समीकरणे बनवताना भीती वाटते!",
            semi: "Set 1.5 चे 4-Mark Word Problems वाचून equations कशी बनवायची ते पटकन कळत नाही!",
            en: "4-mark word problems about boats, 2-digit numbers, and rectangles look scary! How do I set them up?",
          },
        },
        {
          speaker: "सई (Sai)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "संपूर्ण सरावसंच 1.5 फक्त ३ ठरलेल्या साच्यांवर आधारित आहे! खालील ३ फॉर्म्युला कोड लक्षात ठेव — समीकरण आपोआप बनेल!",
            semi: "Set 1.5 चे जवळपास सर्व प्रश्न फक्त या 3 fixed templates वर येतात — एकदा पाहिले की 4/4 marks पक्के!",
            en: "Almost every Set 1.5 board question uses one of these 3 fixed textbook templates!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पुस्तकातील ३ हुकमी बोर्ड मॉडेल्स (pp. 20–26)",
          semi: "3 High-Probability Set 1.5 Models (pp. 20–26)",
          en: "3 Must-Know Textbook Models (pp. 20–26)",
        },
        steps: [
          {
            hint: {
              mr: "१) नाव व प्रवाह (p. 23 Ex. 3): प्रवाहाच्या दिशेने वेग (x+y), विरुद्ध दिशेने (x−y)",
              semi: "1) River Boat (p. 23): Downstream = x + y, Upstream = x − y; Time = Dist/Speed",
              en: "1) Boat (p. 23): Downstream speed = (x+y), Upstream = (x−y), Total Time = d₁/(x+y) + d₂/(x−y)",
            },
            latex: "\\text{Downstream} = x + y,\\quad \\text{Upstream} = x - y,\\quad T = \\frac{\\text{Distance}}{\\text{Speed}}",
          },
          {
            hint: {
              mr: "२) दोन अंकी संख्या (p. 21): दशक अंक y व एकक अंक x ⇒ संख्या = 10y + x; अदलाबदल = 10x + y",
              semi: "2) 2-Digit Number (p. 21): Tens = y, Units = x ⇒ Original = 10y+x, Reversed = 10x+y",
              en: "2) Digits (p. 21): Number = 10y + x; Swapped digits = 10x + y",
            },
            latex: "\\text{Number} = 10y + x,\\qquad \\text{Reversed} = 10x + y",
          },
          {
            hint: {
              mr: "३) आयत (Set 1.5 Q2): समोरासमोरील बाजू समान ⇒ लांबी₁ = लांबी₂, रुंदी₁ = रुंदी₂",
              semi: "3) Rectangle (Set 1.5 Q2): Opp. lengths equal & opp. breadths equal ⇒ find P, Area",
              en: "3) Rectangle (Q2): Equate opposite sides first, then find Perimeter 2(L+B) & Area L×B",
            },
            latex: "2x + y + 8 = 4x - y,\\quad 2y = x + 4 \\implies P = 2(L+B),\\; A = L \\times B",
          },
        ],
      },
      mission: {
        badge: {
          mr: "मिशन #2 • पान १ चे कॅन्टीन बिल सोडवा!",
          semi: "Final Mission • Crack Page 1 Canteen Bill!",
          en: "Final Mission • Solve the Page 1 Story!",
        },
        prompt: {
          mr: "पान १ वरच्या आरव (3x + 2y = 110) आणि सई (2x + 3y = 115) च्या समीकरणातून १ वडापाव (x) व १ लस्सी (y) किंमत निवडा:",
          semi: "Page 1 ची कथा पूर्ण करा: 3x + 2y = 110 आणि 2x + 3y = 115 वरून (x, y) ओळखा:",
          en: "Finish the Page 1 Canteen Story: Solve 3x + 2y = 110 & 2x + 3y = 115 for (x, y):",
        },
        equationLatex: "x + y = 45,\\qquad x - y = -5",
        options: [
          {
            id: "p6-a",
            label: "Vada Pav x = ₹20, Lassi y = ₹25",
            correct: true,
            feedback: {
              mr: "अचूक! 3(20)+2(25) = ₹110 आणि 2(20)+3(25) = ₹115. तुम्ही कॅन्टीन मिशन जिंकले!",
              semi: "बरोबर! 3(20)+2(25)=₹110 आणि 2(20)+3(25)=₹115. Final Mission Complete!",
              en: "Bullseye! 3(20)+2(25) = ₹110 and 2(20)+3(25) = ₹115. Story solved!",
            },
          },
          {
            id: "p6-b",
            label: "Vada Pav x = ₹25, Lassi y = ₹20",
            correct: false,
            feedback: {
              mr: "जवळपास! पण 3(25)+2(20) = ₹115 होते (आरवचे बिल ₹110 होते). उलटे चेक करा!",
              semi: "थोडे चुकले: 3(25)+2(20) = ₹115 होते, पण आरवचे बिल ₹110 होते!",
              en: "Swapped! 3(25)+2(20) = ₹115, not ₹110. Check 2x = 40!",
            },
          },
          {
            id: "p6-c",
            label: "Vada Pav x = ₹30, Lassi y = ₹15",
            correct: false,
            feedback: {
              mr: "तपासा: 30 − 15 = +15 येते, −5 नाही! पुन्हा बेरीज (x+y)+(x−y) करा.",
              semi: "Check: 30 − 15 = +15 येते, −5 नाही.",
              en: "Not quite: 30 − 15 = +15 instead of −5.",
            },
          },
        ],
      },
      caption: {
        mr: "प्रवाह व रस्ता गती मॉडेल 3D मध्ये पाहण्यासाठी खालील M4 बोट सिम्युलेशन उघडा!",
        semi: "नदीतील नाव (x ± y) आणि हायवे प्रश्न 3D अ‍ॅनिमेशनमध्ये प्रत्यक्ष पहा!",
        en: "See the river boat (x ± y) & highway chase animated live in M4 3D Lab!",
      },
      labLink: {
        label: {
          mr: "3D नाव व रूपांतरण (M4) पहा →",
          semi: "Launch 3D Boat & Word Sim (M4) →",
          en: "Launch 3D Boat & Word Sim (M4) →",
        },
        href: "/books/algebra/linear-equations/reducible-applications/",
      },
    },
    {
      id: "alg1-p7",
      pageNumber: 7,
      topicShort: "Summary",
      bookRef: "Complete Ch. 1 • Method Selector",
      tag: {
        mr: "पान ७ • अध्याय १ पूर्ण व निर्णय तक्ता 🎉",
        semi: "Page 7 • Complete Chapter Selector 🎉",
        en: "Page 7 • Full Chapter Selector 🎉",
      },
      backdrop: "scene",
      sceneImage: "/comics/alg1/victory-scene.webp",
      sceneAlt: "Aarav and Sai celebrating completing Linear Equations Chapter 1",
      bubbles: [
        {
          speaker: "आरव & सई",
          align: "left",
          tone: "emerald",
          text: {
            mr: "शाब्बास! सरावसंच 1.1 ते 1.5 पर्यंत संपूर्ण प्रकरण १ तुम्ही कॉमिकमधून समजावून घेतले आहे. आता खालील तक्त्यावरून हव्या त्या 3D लॅबमध्ये जाऊन सराव पक्का करा!",
            semi: "व्वा! Set 1.1 पासून Set 1.5 पर्यंत पूर्ण Chapter 1 समजावून झाले! आता 3D Labs मध्ये प्रॅक्टिस करून 100% मार्क्स पक्के करा!",
            en: "Awesome! You covered all of Sets 1.1–1.5! Use the cheat table below to jump straight into any 3D Lab!",
          },
        },
      ],
      caption: {
        mr: "तुमचा कॉमिक लेक्चर टप्पा पूर्ण झाला! आता प्रत्यक्ष 3D मॉडेल्स फिरवून संपूर्ण स्वाध्याय सोडवा.",
        semi: "Comic Lecture Complete! आता 3D मॉड्यूल्स व 60s Game खेळायला सज्ज!",
        en: "Comic Lecture Complete! Explore the 3D Visualizers & complete Practice Sets 1.1–1.5.",
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "साधे सहगुणक किंवा +3y / −3y जोडी",
        semi: "Clean matching coefficients (+3y, −3y)",
        en: "Easy matching coefficients (+3y, −3y)",
      },
      method: {
        mr: "निरसन (1.1) • M1 3D तराजू",
        semi: "Elimination (1.1) • M1 3D Balance",
        en: "Elimination (1.1) • M1 3D Balance",
      },
      href: "/books/algebra/linear-equations/elimination-basics/",
    },
    {
      situation: {
        mr: "अदलाबदल (15x + 17y, 17x + 15y)",
        semi: "Swapped coeffs (15x+17y, 17x+15y)",
        en: "Swapped coeffs (ax+by, bx+ay)",
      },
      method: {
        mr: "एकदा बेरीज व वजाबाकी • M1",
        semi: "Add once & Subtract once • M1",
        en: "Add + Subtract shortcut • M1",
      },
      href: "/books/algebra/linear-equations/elimination-basics/",
    },
    {
      situation: {
        mr: "आलेख पद्धतीने सोडवायला सांगितले असल्यास",
        semi: "Asked to solve Graphically (4 points)",
        en: "Graphical solution requested",
      },
      method: {
        mr: "आलेख छेदन (1.2) • M2 3D आलेख",
        semi: "XY Intersection (1.2) • M2 3D Graph",
        en: "Intersection (1.2) • M2 3D Graph",
      },
      href: "/books/algebra/linear-equations/graphical-method/",
    },
    {
      situation: {
        mr: "निश्चयक / क्रेमर पद्धत विचारल्यास",
        semi: "Asked Determinant / Cramer's Rule",
        en: "Cramer's Rule / Determinants",
      },
      method: {
        mr: "D, Dx, Dy स्तंभ (1.3) • M3 3D",
        semi: "D, Dx, Dy Columns (1.3) • M3 3D",
        en: "D, Dx, Dy Columns (1.3) • M3 3D",
      },
      href: "/books/algebra/linear-equations/cramer-determinants/",
    },
    {
      situation: {
        mr: "छेदात x, y (4/x) किंवा नाव / वय / आयत प्रश्न",
        semi: "Variables in denominator (4/x) or Word sums",
        en: "1/x denominators or Word Problems",
      },
      method: {
        mr: "1/x=m व उपयोजन (1.4–1.5) • M4 3D",
        semi: "Substitution & Boat 3D (1.4–1.5) • M4",
        en: "Substitution & Boat 3D (1.4–1.5) • M4",
      },
      href: "/books/algebra/linear-equations/reducible-applications/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: 3D Balance Lab →",
        semi: "M1: 3D Balance Lab →",
        en: "M1: 3D Balance Lab →",
      },
      href: "/books/algebra/linear-equations/elimination-basics/",
      primary: true,
    },
    {
      label: {
        mr: "M2: 3D आलेख Lab →",
        semi: "M2: 3D Graph Lab →",
        en: "M2: 3D Graph Lab →",
      },
      href: "/books/algebra/linear-equations/graphical-method/",
    },
    {
      label: {
        mr: "M3: 3D क्रेमर Lab →",
        semi: "M3: 3D Cramer Lab →",
        en: "M3: 3D Cramer Lab →",
      },
      href: "/books/algebra/linear-equations/cramer-determinants/",
    },
    {
      label: {
        mr: "M4: 3D नाव व रूपांतरण →",
        semi: "M4: 3D Applications →",
        en: "M4: 3D Applications →",
      },
      href: "/books/algebra/linear-equations/reducible-applications/",
    },
  ],
};
