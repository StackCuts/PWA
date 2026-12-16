import type { ChapterComicDeck } from "@/lib/comic-types";

export const GEOM6_COMIC_DECK: ChapterComicDeck = {
  chapterId: "trigonometry",
  coverBadge: "Sets 6.1–6.2 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: त्रिकोणमिती (Trigonometry)",
    semi: "Comic Lecture: Trigonometry (Ch. 6)",
    en: "Comic Lecture: Trigonometry",
  },
  subtitle: {
    mr: "Balbharati पान १२४–१३९ • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 124–139 • Ratios, Identities, Elevation & 3D",
    en: "Balbharati pp. 124–139 • Complete Trigonometry Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या प्रश्नाला कोणते सूत्र व 3D लॅब वापरायची? (Ch. 6)",
    semi: "Formula & Identity Selector (1-Glance Ch. 6 Map)",
    en: "Which Ratio, Identity & 3D Lab to Pick? (Ch. 6)",
  },
  completedLabel: {
    mr: "प्रकरण ६ त्रिकोणमिती कॉमिक लेक्चर पूर्ण — आता M1 ते M4 3D लॅब्स उघडा!",
    semi: "Ch. 6 Comic Lecture Completed — Explore M1–M4 3D Labs!",
    en: "Ch. 6 Comic Lecture Completed — Ready for M1–M4 3D Labs!",
  },
  pages: [
    {
      id: "geom6-p1",
      pageNumber: 1,
      topicShort: "6 Ratios",
      bookRef: "pp. 124–126 • Reciprocals & Quotient Rules",
      tag: {
        mr: "पान १ • ३ नवे व्यस्त गुणोत्तर: cosec, sec व cot (6.1)",
        semi: "Page 1 • 3 Reciprocal Ratios: cosec, sec & cot (6.1)",
        en: "Page 1 • The 6 Trigonometric Ratios & Reciprocals",
      },
      backdrop: "scene",
      sceneImage: "/comics/geom6/lighthouse-elevation-scene.webp",
      sceneAlt:
        "Mayur with rectangular black glasses looking at a coastal lighthouse through a clinometer at 60 degrees while Sia holds a right triangle notebook",
      caption: {
        mr: "इयत्ता ९ वी मध्ये आपण sin θ, cos θ आणि tan θ शिकलो! आता पान १२५ वर त्यांचे गुणाकार व्यस्त (Reciprocals) शिकूया: cosec θ = 1/sin θ (कर्ण/संमुख), sec θ = 1/cos θ (कर्ण/लगत) आणि cot θ = 1/tan θ = cos θ/sin θ!",
        semi: "Building on Std IX sin, cos, tan: Balbharati p. 125 introduces their 3 Reciprocals — cosec θ = 1/sin θ (Hyp/Opp), sec θ = 1/cos θ (Hyp/Adj) & cot θ = cos θ/sin θ = 1/tan θ!",
        en: "Every acute angle in a right triangle creates 3 primary ratios (sin, cos, tan) and 3 multiplicative inverses (cosec, sec, cot), meaning sin·cosec = cos·sec = tan·cot = 1.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहा सिया! आर्यभट्टांच्या 'आर्यभटीय' ग्रंथापासून (पान १२६) त्रिकोणमिती आकाशाची उंची मोजायला वापरली जाते! sin θ आणि cosec θ चा गुणाकार नेहमी 1 येतो कारण ते एकमेकांचे व्यस्त आहेत!",
            semi: "Look Sia: just like Aryabhata's Aryabhatiya (p. 126), trigonometry turns angle sightings into exact heights! Whenever you multiply sin·cosec, cos·sec, or tan·cot, the product is ALWAYS 1!",
            en: "Mayur notes from p. 126 that Indian mathematician Aryabhata pioneered sine tables in astronomy — and paired reciprocals sin·cosec, cos·sec, and tan·cot always multiply to 1!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि एक छोटा पण भन्नाट शॉर्टकट लक्षात ठेव: संकीर्ण प्रश्नसंग्रह 6.1 Q4 मध्ये sec θ आणि cosec θ दिले असतील, तर ताबडतोब 1/cos θ आणि 1/sin θ मध्ये बदला — क्षणार्धात tan θ मिळतो!",
            semi: "And remember this golden p. 129/PS 6.1 shortcut: whenever an equation mixes 5 sec θ = 12 cosec θ, rewrite them as 5/cos θ = 12/sin θ — cross-multiplying instantly gives tan θ = 12/5!",
            en: "Quick trick: whenever you see sec and cosec in a linear equation (like PS 6.1 Q4), rewrite them as 1/cos and 1/sin to uncover tan θ = sin θ / cos θ immediately!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच 6.1 Q4 • जर 5 sec θ − 12 cosec θ = 0 तर sec θ, cos θ, sin θ काढा",
          semi: "PS 6.1 Q4 • Given 5 sec θ − 12 cosec θ = 0, find sec, cos & sin",
          en: "Practice Set 6.1 Q4 • From 5 sec θ = 12 cosec θ to All Ratios",
        },
        steps: [
          {
            hint: {
              mr: "sec θ = 1/cos θ व cosec θ = 1/sin θ वापरून tan θ मिळवा:",
              semi: "Convert sec θ → 1/cos θ and cosec θ → 1/sin θ to get tan θ:",
              en: "Rewrite reciprocals in terms of sin θ and cos θ:",
            },
            latex: String.raw`\frac{5}{\cos\theta} = \frac{12}{\sin\theta} \implies \frac{\sin\theta}{\cos\theta} = \frac{12}{5} \implies \tan\theta = \frac{12}{5}`,
          },
          {
            hint: {
              mr: "पायथागोरस त्रिकुट (5, 12, 13) किंवा 1 + tan²θ = sec²θ वापरा:",
              semi: "Use 1 + tan²θ = sec²θ (5, 12, 13 triple!) and take reciprocals:",
              en: "Apply 1 + tan²θ = sec²θ, then flip for cos θ & multiply for sin θ:",
            },
            latex: String.raw`\begin{gathered} \sec\theta = \sqrt{1 + \left(\frac{12}{5}\right)^2} = \frac{13}{5} \\[4pt] \cos\theta = \frac{5}{13}, \qquad \sin\theta = \tan\theta\cdot\cos\theta = \frac{12}{13} \end{gathered}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: मुले घाईत Ex. 3 (5 sin θ − 12 cos θ = 0 → tan = 12/5) आणि PS 6.1 Q4 (5 sec θ − 12 cosec θ = 0) गोंधळतात! म्हणून sec=1/cos आणि cosec=1/sin नीट लिहून क्रॉस-गुणाकार करा: 5/cos = 12/sin ⇒ sin/cos = 12/5 (5/12 नाही!).",
        semi: "Exam Trap: Don't confuse Ex. 3 (5 sin θ = 12 cos θ) with PS 6.1 Q4 (5 sec θ = 12 cosec θ)! Wait — both give tan θ = 12/5 ONLY when you write 5/cos = 12/sin carefully instead of flipping to 5/12!",
        en: "Exam Trap: Always write sec θ = 1/cos θ and cosec θ = 1/sin θ explicitly before cross-multiplying so you don't accidentally invert tan θ to 5/12!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: ६ त्रिकोणमितीय गुणोत्तरे व सरावसंच 6.1",
          semi: "Open M1 3D: Interactive 6 Ratios & Triangle Lab",
          en: "Open M1 3D: Trigonometric Ratios Explorer",
        },
        href: "/books/geometry/trigonometry/ratios/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • सरावसंच 6.1 Q3",
          semi: "Quick Check 1 • Practice Set 6.1 Q3",
          en: "Quick Check 1 • Reciprocal & Pythagoras Triple",
        },
        prompt: {
          mr: "जर cot θ = 40/9 असेल, तर sin θ ची किंमत खालीलपैकी किती येईल?",
          semi: "Given cot θ = 40/9 (PS 6.1 Q3), what is the exact value of sin θ?",
          en: "If cot θ = 40/9 in a right triangle, what is sin θ?",
        },
        equationLatex: String.raw`\cot\theta = \frac{40}{9} \implies 1 + \cot^2\theta = \operatorname{cosec}^2\theta \implies \sin\theta = \;?`,
        options: [
          {
            id: "a",
            label: "9 / 41",
            correct: true,
            feedback: {
              mr: "अचूक! 9² + 40² = 81 + 1600 = 1681 = 41² ⇒ cosec θ = 41/9 आणि व्यस्त sin θ = 9/41!",
              semi: "Spot on! 9-40-41 Pythagoras triple gives cosec θ = 41/9, so its reciprocal sin θ = 9/41!",
              en: "Exact! √(9² + 40²) = 41 gives cosec θ = 41/9, and flipping gives sin θ = 9/41!",
            },
          },
          {
            id: "b",
            label: "40 / 41",
            correct: false,
            feedback: {
              mr: "40/41 ही cos θ ची किंमत आहे (लगत/कर्ण), कारण cot θ = लगत/संमुख = 40/9!",
              semi: "40/41 is cos θ (Adjacent/Hypotenuse)! Remember cot θ = Adj/Opp = 40/9, so Opp = 9!",
              en: "Watch Opp vs Adj: cot θ = Adj/Opp = 40/9 makes cos θ = 40/41, while sin θ = 9/41!",
            },
          },
          {
            id: "c",
            label: "41 / 9",
            correct: false,
            feedback: {
              mr: "41/9 ही cosec θ ची किंमत आहे; sin θ साठी व्यस्त 9/41 करा (आणि sin θ कधीही 1 पेक्षा मोठे नसते!).",
              semi: "41/9 is cosec θ (> 1)! Always invert to get sin θ = 9/41 (< 1)!",
              en: "41/9 is cosec θ! sin θ of an acute angle is always ≤ 1, so invert to 9/41!",
            },
          },
        ],
      },
    },
    {
      id: "geom6-p2",
      pageNumber: 2,
      topicShort: "Table & 3 Rules",
      bookRef: "pp. 127–128 • 0°–90° Table & 3 Fundamental Identities",
      tag: {
        mr: "पान २ • 0°–90° कोष्टक व ३ मुख्य नित्यसमानता",
        semi: "Page 2 • Standard Angle Table & 3 Fundamental Identities",
        en: "Page 2 • Angle Table (0°–90°) & 3 Identities",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur wearing black glasses explaining standard trigonometry table and Pythagorean identities",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia listening and deriving the 3 fundamental trigonometric identities",
      caption: {
        mr: "पान १२७ चे कोष्टक रट्टा मारू नका: फक्त sin ची ओळ (√0/2, √1/2, √2/2, √3/2, √4/2) लक्षात ठेवा! cos म्हणजे तिचा उलटा क्रम, tan = sin/cos, आणि पायथागोरस प्रमेय BC² + AB² = AC² ला तीनदा भागून ३ मुख्य नित्यसमानता मिळतात!",
        semi: "Never mug up p. 127's 30-cell table! Write sin as √0/2, √1/2, √2/2, √3/2, √4/2; reverse for cos; divide BC²+AB²=AC² by AC², sin², cos² to derive ALL 3 fundamental identities!",
        en: "Knowing just the sin row (0, 1/2, 1/√2, √3/2, 1) builds the whole p. 127 angle table, while dividing Pythagoras BC²+AB²=AC² creates all 3 fundamental identities on p. 128.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "काटकोन △ABC मध्ये BC² + AB² = AC² ला AC² ने भागल्यास sin²θ + cos²θ = 1 मिळते; sin²θ ने भागल्यास 1 + cot²θ = cosec²θ आणि cos²θ ने भागल्यास 1 + tan²θ = sec²θ तयार होते!",
            semi: "Divide BC²+AB²=AC² by AC² → sin²θ + cos²θ = 1; divide THAT by sin²θ → 1 + cot²θ = cosec²θ; divide by cos²θ → 1 + tan²θ = sec²θ! Zero memorization needed!",
            en: "Dividing sin²θ + cos²θ = 1 by sin²θ gives 1 + cot²θ = cosec²θ, and dividing by cos²θ gives 1 + tan²θ = sec²θ!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान १२७ चा 'अव्याख्येय (Not Defined)' नियम पहा: छेदात 0 येताच (tan 90°, sec 90°, cosec 0°, cot 0°) उत्तर अव्याख्येय होते! तसेच पान १३० Ex. 4 मध्ये cos θ = √3/2 वरून थेट θ = 30° ओळखून गणित जलद सोडवता येते!",
            semi: "And look at 'Not Defined' in p. 127: anytime denominator hits 0 (tan 90°, sec 90°, cosec 0°, cot 0°), it's Not Defined! Plus in p. 130 Ex. 4, spotting cos θ = √3/2 ⇒ θ = 30° saves huge algebra!",
            en: "Watch for 0 denominators (tan 90°, sec 90°, cosec 0°, cot 0° = Not Defined), and use standard angles (like cos 30° = √3/2) for Method II speed in Board exams!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १३० उदाहरण (४) • cos θ = √3/2 तर (1 − sec θ)/(1 + cosec θ) काढा",
          semi: "Textbook p. 130 Ex (4) • Fast Angle Method when cos θ = √3/2",
          en: "Textbook p. 130 Ex (4) • Standard Angle Lookup Shortcut",
        },
        steps: [
          {
            hint: {
              mr: "पद्धत II (जलद बोर्ड मार्ग): पान १२७ कोष्टकावरून θ ओळखा:",
              semi: "Method II: Match cos θ = √3/2 in the 0°–90° table ⇒ θ = 30°:",
              en: "Identify acute angle θ from standard table:",
            },
            latex: String.raw`\cos\theta = \frac{\sqrt{3}}{2} = \cos 30^\circ \implies \theta = 30^\circ \implies \sec 30^\circ = \frac{2}{\sqrt{3}}, \; \operatorname{cosec} 30^\circ = 2`,
          },
          {
            hint: {
              mr: "किंमती ठेवून सरळरूप द्या (लसावि √3 घ्या):",
              semi: "Substitute both values and simplify the fraction cleanly:",
              en: "Evaluate (1 − sec θ) / (1 + cosec θ):",
            },
            latex: String.raw`\frac{1 - \sec\theta}{1 + \operatorname{cosec}\theta} = \frac{1 - \frac{2}{\sqrt{3}}}{1 + 2} = \frac{\frac{\sqrt{3} - 2}{\sqrt{3}}}{3} = \frac{\sqrt{3} - 2}{3\sqrt{3}}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: θ ही ओळख नसलेले मोठे गुणोत्तर (उदा. 20/29 किंवा 11/61) दिल्यास फक्त नित्यसमानता किंवा त्रिकोण वापरा; पण √3/2, 1/√2, 1/2 किंवा 1 दिल्यास कोण θ (30°, 45°, 60°) ओळखणे वैध आणि सर्वात सोपे असते — आणि sec²θ − tan²θ = +1 असते (tan²θ − sec²θ = −1, +1 नाही!).",
        semi: "Exam Trap: Only use Angle Lookup for standard values (1/2, 1/√2, √3/2, 1)! Also keep the order sharp: sec²θ − tan²θ = +1 and cosec²θ − cot²θ = +1 — reversing them flips the sign to −1!",
        en: "Exam Trap: Remember sec²θ − tan²θ = +1 (not tan²θ − sec²θ)! Check which term has the bigger value (hypotenuse on top for sec/cosec ≥ 1)!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: नित्यसमानता व एकक वर्तुळ (Unit Circle)",
          semi: "Open M2 3D: Identities & Standard Table Lab",
          en: "Open M2 3D: Trigonometric Identities Lab",
        },
        href: "/books/geometry/trigonometry/identities/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • सरावसंच 6.1 Q5",
          semi: "Quick Check 2 • Practice Set 6.1 Q5",
          en: "Quick Check 2 • Table Value Evaluation",
        },
        prompt: {
          mr: "जर tan θ = 1 असेल, तर (sin θ + cos θ) / (sec θ + cosec θ) ची किंमत किती?",
          semi: "If tan θ = 1 (PS 6.1 Q5), find the exact value of (sin θ + cos θ) / (sec θ + cosec θ):",
          en: "Given tan θ = 1, evaluate (sin θ + cos θ) / (sec θ + cosec θ):",
        },
        equationLatex: String.raw`\tan\theta = 1 \implies \theta = 45^\circ \implies \frac{\sin 45^\circ + \cos 45^\circ}{\sec 45^\circ + \operatorname{cosec} 45^\circ} = \;?`,
        options: [
          {
            id: "a",
            label: "1 / 2",
            correct: true,
            feedback: {
              mr: "बरोबर! अंश (1/√2 + 1/√2) = 2/√2 = √2 आणि छेद (√2 + √2) = 2√2 ⇒ √2 / (2√2) = 1/2!",
              semi: "Spot on! Numerator = 2/√2 = √2 and Denominator = √2 + √2 = 2√2, so the ratio simplifies to √2 / (2√2) = 1/2!",
              en: "Exact! (1/√2 + 1/√2) / (√2 + √2) = √2 / (2√2) = 1/2!",
            },
          },
          {
            id: "b",
            label: "1 / √2",
            correct: false,
            feedback: {
              mr: "1/√2 ही फक्त sin 45° किंवा cos 45° ची किंमत आहे; छेदात 2√2 असल्यामुळे √2 पूर्णपणे कटते!",
              semi: "1/√2 is only sin 45°; dividing √2 by 2√2 cancels √2 cleanly to give 1/2!",
              en: "Check again: √2 cancels cleanly when dividing √2 by 2√2, leaving pure rational 1/2!",
            },
          },
          {
            id: "c",
            label: "2",
            correct: false,
            feedback: {
              mr: "अंश लहान (√2) आणि छेद मोठा (2√2) आहे — उलटा भागाकार केल्याने 2 येतो; योग्य उत्तर 1/2 आहे!",
              semi: "You inverted the fraction! Numerator is √2 and denominator is 2√2, so the ratio is 1/2 (not 2)!",
              en: "Inverted! Small numerator √2 over larger denominator 2√2 gives 1/2!",
            },
          },
        ],
      },
    },
    {
      id: "geom6-p3",
      pageNumber: 3,
      topicShort: "Proof Rules I",
      bookRef: "pp. 128–132 • Solving Identities & sin/cos Conversion",
      tag: {
        mr: "पान ३ • सिद्धतेची ३ सुवर्ण सूत्रे व सरावसंच 6.1 (Q1–Q7)",
        semi: "Page 3 • Golden Proof Rules & PS 6.1 Strategies",
        en: "Page 3 • Proving Identities: Algebra & sin/cos Method",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur solving a trigonometric identity proof on a grid notebook",
      cutoutSide: "left",
      caption: {
        mr: "सिद्ध करा (Prove That) प्रश्नांत गोंधळू नका! दोनच नियम लक्षात ठेवा: (१) sec, cosec, tan, cot मिसळलेले असतील तर सर्वांना sin θ आणि cos θ मध्ये रूपांतरित करा (PS 6.1 Q6(4), (5)), (२) चौरस किंवा चौथा घात दिसल्यास (a² − b²)(a² + b²) वापरा (PS 6.1 Q6(7), (11))!",
        semi: "Two Master Rules unlock almost every 'Prove That' sum in PS 6.1: (1) Convert mixed sec/cosec/tan/cot ratios into pure sin & cos, OR (2) Factor higher powers via a⁴−b⁴ = (a²−b²)(a²+b²)!",
        en: "Identity Proofs made systematic: (1) Switch mixed expressions into sin θ & cos θ when fractions don't match, and (2) Factor 4th/6th powers with a²−b² or a³−b³ first.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "पहा मयूर, PS 6.1 Q6(7) तर ३ ओळींचे आहे: sin⁴θ − cos⁴θ = (sin²θ − cos²θ)(sin²θ + cos²θ) = (sin²θ − cos²θ) × 1, आणि sin²θ = 1 − cos²θ ठेवल्यास लगेच 1 − 2cos²θ मिळते!",
            semi: "Look Mayur, PS 6.1 Q6(7) finishes in 3 lines: factor sin⁴θ−cos⁴θ into (sin²θ−cos²θ)(sin²θ+cos²θ), drop the (1), and replace sin²θ = 1−cos²θ → 1 − 2cos²θ!",
            en: "Sia spots how factoring (sin²θ−cos²θ)(sin²θ+cos²θ) turns PS 6.1 Q6(7) into 1 − 2cos²θ in seconds!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि पान १३१ चे Ex. (6) 'θ लोप करा (Eliminate θ)' तर अजून हुशार आहे: एक समीकरण जोडा, एक वजा करा — मग cot θ आणि cosec θ च्या किंमती cosec²θ − cot²θ = 1 मध्ये ठेवल्या की θ गायब!",
            semi: "And check p. 131 Ex. (6) 'Eliminate θ': add and subtract x = a cot θ − b cosec θ and y = a cot θ + b cosec θ to isolate cot θ and cosec θ, then plug into cosec²θ − cot²θ = 1!",
            en: "And to Eliminate θ (p. 131 Ex. 6), isolate two paired ratios like cosec θ and cot θ, then substitute them into cosec²θ − cot²θ = 1!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच 6.1 Q6(4) • सिद्ध करा: (sec θ − cos θ)(cot θ + tan θ) = tan θ · sec θ",
          semi: "PS 6.1 Q6(4) • Prove: (sec θ − cos θ)(cot θ + tan θ) = tan θ · sec θ",
          en: "Practice Set 6.1 Q6(4) • Pure sin/cos Conversion Proof",
        },
        steps: [
          {
            hint: {
              mr: "सर्व पदे sin θ व cos θ मध्ये लिहून छेद समान (लसावि) करा:",
              semi: "Convert LHS completely to sin θ & cos θ and take common denominators:",
              en: "Rewrite sec, cot, and tan in terms of sin and cos:",
            },
            latex: String.raw`\text{LHS} = \left(\frac{1}{\cos\theta} - \cos\theta\right)\left(\frac{\cos\theta}{\sin\theta} + \frac{\sin\theta}{\cos\theta}\right) = \left(\frac{1 - \cos^2\theta}{\cos\theta}\right)\left(\frac{\cos^2\theta + \sin^2\theta}{\sin\theta\cos\theta}\right)`,
          },
          {
            hint: {
              mr: "1 − cos²θ = sin²θ व cos²θ + sin²θ = 1 ठेवून एक sin θ कट करा:",
              semi: "Substitute 1 − cos²θ = sin²θ & sin²θ + cos²θ = 1, then cancel one sin θ:",
              en: "Apply sin²θ + cos²θ = 1 and split into RHS:",
            },
            latex: String.raw`= \frac{\sin^2\theta}{\cos\theta}\cdot\frac{1}{\sin\theta\cos\theta} = \frac{\sin\theta}{\cos\theta}\cdot\frac{1}{\cos\theta} = \tan\theta\cdot\sec\theta = \text{RHS}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 6.1 Q6(9) ('जर tan θ + 1/tan θ = 2 तर tan²θ + 1/tan²θ = 2 दाखवा') मध्ये दोन्ही बाजूंचा वर्ग करताना मुले मधले पद 2·tan θ·(1/tan θ) = +2 लिहायला विसरतात! (a+b)² = a² + 2ab + b² मुळे 4 − 2 = 2 येते; सरळ वर्ग करून 4 लिहू नका!",
        semi: "Exam Trap: In PS 6.1 Q6(9), squaring (tan θ + 1/tan θ)² = 2² gives tan²θ + 2 + 1/tan²θ = 4, so subtracting 2 leaves 2 (students who forget the 2ab middle term wrongly get 4)!",
        en: "Exam Trap: Don't drop the middle 2ab = 2 term when squaring tan θ + 1/tan θ = 2! Always write tan²θ + 2 + 1/tan²θ = 4 → tan²θ + 1/tan²θ = 2.",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: नित्यसमानता व सरावसंच 6.1 सिद्धता",
          semi: "Open M2 3D: Trigonometric Identity Proofs",
          en: "Open M2 3D: Identities & Proofs Lab",
        },
        href: "/books/geometry/trigonometry/identities/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ३ • संकीर्ण ६ Q5(7)",
          semi: "Quick Check 3 • Problem Set 6 Q5(7)",
          en: "Quick Check 3 • Sixth-Power Identity",
        },
        prompt: {
          mr: "a³ − b³ = (a−b)³ + 3ab(a−b) वापरून sec⁶x − tan⁶x ची बरोबर RHS कोणती?",
          semi: "Using a³ − b³ = (a − b)³ + 3ab(a − b) on (sec²x)³ − (tan²x)³ (Set 6 Q5(7)), what is sec⁶x − tan⁶x equal to?",
          en: "Set 6 Q5(7): Factoring (sec²x)³ − (tan²x)³ simplifies sec⁶x − tan⁶x to:",
        },
        equationLatex: String.raw`\sec^6 x - \tan^6 x = (\sec^2 x - \tan^2 x)^3 + 3\sec^2 x\tan^2 x(\sec^2 x - \tan^2 x) = \;?`,
        options: [
          {
            id: "a",
            label: "1 + 3 sec²x · tan²x",
            correct: true,
            feedback: {
              mr: "अप्रतिम! कारण sec²x − tan²x = 1 असल्यामुळे (1)³ + 3sec²x·tan²x·(1) = 1 + 3sec²x·tan²x मिळते!",
              semi: "Spot on! Since sec²x − tan²x = 1, the whole expression collapses cleanly to 1 + 3 sec²x · tan²x!",
              en: "Exact! Substituting sec²x − tan²x = 1 yields 1³ + 3 sec²x · tan²x · (1) = 1 + 3 sec²x · tan²x!",
            },
          },
          {
            id: "b",
            label: "1 − 3 sec²x · tan²x",
            correct: false,
            feedback: {
              mr: "चिन्ह तपासा! (a−b)³ = a³ − 3ab(a−b) − b³ असते, म्हणून पलीकडे आणताना a³ − b³ = (a−b)³ + 3ab(a−b) (अधिक चिन्ह!) येते!",
              semi: "Check the sign: a³ − b³ = (a − b)³ + 3ab(a − b) takes a PLUS sign (+3) because we move −3ab(a−b) to the other side!",
              en: "Sign check! Moving −3ab(a−b) to the opposite side gives +3 sec²x · tan²x!",
            },
          },
          {
            id: "c",
            label: "1",
            correct: false,
            feedback: {
              mr: "sec²x − tan²x = 1 असते, पण (sec²x) चा घन (⁶ वा घात) केल्यावर मधले 3ab(a−b) पद शिल्लक राहते!",
              semi: "Only sec²x − tan²x = 1! Cubing retains the extra +3 sec²x · tan²x middle term!",
              en: "Wait: sec²x − tan²x is 1, NOT sec⁶x − tan⁶x — don't drop +3 sec²x · tan²x!",
            },
          },
        ],
      },
    },
    {
      id: "geom6-p4",
      pageNumber: 4,
      topicShort: "Conjugates & ★",
      bookRef: "pp. 130, 132 & 138 • Conjugates & Equal Ratios Proof",
      tag: {
        mr: "पान ४ • करणी/युग्म पद (Conjugate) व 1 = sec²θ − tan²θ ट्रिक",
        semi: "Page 4 • Conjugate Rationalization & Set 6 Q5(8)–(10) Proofs",
        en: "Page 4 • Advanced Identities: Conjugates & Factor Tricks",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia snapping fingers with an idea about conjugate pairs and equal ratios in trigonometry",
      cutoutSide: "right",
      caption: {
        mr: "बोर्डाच्या कठीण ३–४ मार्कांच्या सिद्धता २ ट्रिक्सने सोप्या होतात: (१) वर्गमूळ किंवा अपूर्णांकात (1 ± sin θ) दिसताच (1 ∓ sin θ) ने अंश-छेद गुणा — छेद 1 − sin²θ = cos²θ बनतो! (२) PS 6.1 Q6(12) व Set 6 Q5(10) मध्ये 1 च्या जागी sec²θ − tan²θ ठेवून समान गुणोत्तरांचा सिद्धांत लावा!",
        semi: "Two Board 3-to-4 mark weapons: (1) Under roots or fractions with (1 ± sin θ), multiply top & bottom by its conjugate (1 ∓ sin θ) to form cos²θ; (2) In PS 6.1 Q6(12) & Set 6 Q5(8)/(10), swap 1 → sec²θ − tan²θ or use Equal Ratios!",
        en: "Conjugates (1 ∓ sin θ) turn 1 − sin²θ into cos²θ cleanly under square roots (PS 6.1 Q6(3)), while replacing 1 = sec²θ − tan²θ unlocks PS 6.1 Q6(12) & Set 6 Q5(10).",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "पहा मयूर! sec²θ − tan²θ = 1 असल्यामुळे (sec θ + tan θ) आणि (sec θ − tan θ) हे नेहमी एकमेकांचे व्यस्त असतात! म्हणून PS 6.1 Q6(6) मध्ये 1/(sec θ − tan θ) = sec θ + tan θ सरळ येते!",
            semi: "Look Mayur: because (sec θ + tan θ)(sec θ − tan θ) = sec²θ − tan²θ = 1, they are ALWAYS reciprocals! That proves PS 6.1 Q6(6) and Set 6 Q5(8) cleanly!",
            en: "Since (sec θ + tan θ)(sec θ − tan θ) = 1, any denominator of (sec θ − tan θ) immediately flips up as (sec θ + tan θ)!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि संकीर्ण ६ Q5(10) (अंश/छेदात sin−cos+1 / sin+cos−1) साठी: अंश व छेद दोघांना cos θ ने भागा — लगेच tan θ + sec θ − 1 आणि tan θ − sec θ + 1 तयार होऊन PS 6.1 Q6(12) सारखे ३ ओळीत सिद्ध होते!",
            semi: "And for Set 6 Q5(10) [(sin θ − cos θ + 1)/(sin θ + cos θ − 1)]: divide BOTH numerator & denominator by cos θ FIRST! It turns right into tan/sec form so you finish cleanly via 1 = sec²θ − tan²θ or PS 6.1 Q6(12)!",
            en: "Pro move for Set 6 Q5(10): divide numerator & denominator by cos θ so every sin, cos, 1 becomes tan, 1, sec — then match PS 6.1 Q6(12)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच 6.1 Q6(3) • सिद्ध करा: √[(1 − sin θ) / (1 + sin θ)] = sec θ − tan θ",
          semi: "PS 6.1 Q6(3) • Conjugate Multiplication Under a Square Root",
          en: "Practice Set 6.1 Q6(3) • Proving Square-Root Conjugate Identity",
        },
        steps: [
          {
            hint: {
              mr: "छेद (1 + sin θ) चे अनुबद्ध युग्म (1 − sin θ) ने वर्गमूळाच्या आत अंश व छेदाला गुणा:",
              semi: "Multiply numerator and denominator inside the root by conjugate (1 − sin θ):",
              en: "Rationalize inside the square root using (1 − sin θ):",
            },
            latex: String.raw`\text{LHS} = \sqrt{\frac{(1 - \sin\theta)(1 - \sin\theta)}{(1 + \sin\theta)(1 - \sin\theta)}} = \sqrt{\frac{(1 - \sin\theta)^2}{1 - \sin^2\theta}} = \sqrt{\frac{(1 - \sin\theta)^2}{\cos^2\theta}}`,
          },
          {
            hint: {
              mr: "वर्गमूळ काढून छेद cos θ दोन्ही पदांना वेगळा वाटा (0° ≤ θ < 90° साठी धन):",
              semi: "Take the positive square root and split over cos θ:",
              en: "Simplify square root and split the fraction:",
            },
            latex: String.raw`= \frac{1 - \sin\theta}{\cos\theta} = \frac{1}{\cos\theta} - \frac{\sin\theta}{\cos\theta} = \sec\theta - \tan\theta = \text{RHS}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 6.1 Q6(12) मध्ये tan θ / (sec θ − 1) ला थेट समान गुणोत्तरांच्या सिद्धांताने सिद्ध करताना पहिले समीकरण 'tan θ / (sec θ − 1) = (sec θ + 1) / tan θ' हे tan²θ = sec²θ − 1 वरून लिहायला विसरू नका! थेट RHS वरून उडी मारली तर १ गुण कमी होऊ शकतो.",
        semi: "Exam Trap: In PS 6.1 Q6(12), start by proving tan²θ = sec²θ − 1 ⇒ tan θ/(sec θ − 1) = (sec θ + 1)/tan θ BEFORE applying the Theorem on Equal Ratios (sum/difference of numerators & denominators)!",
        en: "Exam Trap: Always write the stepping-stone step tan θ/(sec θ − 1) = (sec θ + 1)/tan θ via tan²θ = (sec θ − 1)(sec θ + 1) before invoking Equal Ratios in PS 6.1 Q6(12)!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: प्रगत नित्यसमानता व सराव (6.1)",
          semi: "Open M2 3D: Identities & Conjugate Practice",
          en: "Open M2 3D: Identities Lab & Quiz",
        },
        href: "/books/geometry/trigonometry/identities/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ४ • सरावसंच 6.1 Q6(6)",
          semi: "Quick Check 4 • Practice Set 6.1 Q6(6)",
          en: "Quick Check 4 • Sec-Tan Conjugate Reciprocal",
        },
        prompt: {
          mr: "1 / (sec θ − tan θ) चा छेद परिमेय (संयुग्मीने गुणून) केल्यास कोणते उत्तर मिळते?",
          semi: "When you multiply top and bottom of 1 / (sec θ − tan θ) by its conjugate (sec θ + tan θ), what do you get?",
          en: "Simplify 1 / (sec θ − tan θ) using sec²θ − tan²θ = 1:",
        },
        equationLatex: String.raw`\frac{1}{\sec\theta - \tan\theta} \times \frac{\sec\theta + \tan\theta}{\sec\theta + \tan\theta} = \;?`,
        options: [
          {
            id: "a",
            label: "sec θ + tan θ",
            correct: true,
            feedback: {
              mr: "अचूक! छेद sec²θ − tan²θ = 1 होतो, त्यामुळे फक्त (sec θ + tan θ) शिल्लक राहते (PS 6.1 Q6(6))!",
              semi: "Spot on! The denominator becomes sec²θ − tan²θ = 1, leaving sec θ + tan θ cleanly!",
              en: "Exact! (sec²θ − tan²θ) = 1 in the denominator leaves just sec θ + tan θ!",
            },
          },
          {
            id: "b",
            label: "cosec θ + cot θ",
            correct: false,
            feedback: {
              mr: "cosec आणि cot वेगळी नित्यसमानता (cosec²θ − cot²θ = 1) बनवतात; येथे (sec, tan) जोडी आहे!",
              semi: "Careful: cosec² − cot² = 1 is a separate pair! Here we matched (sec θ − tan θ) with (sec θ + tan θ)!",
              en: "Different identity pair: (sec − tan) flips to (sec + tan), whereas (cosec − cot) flips to (cosec + cot)!",
            },
          },
          {
            id: "c",
            label: "sec θ − tan θ",
            correct: false,
            feedback: {
              mr: "व्यस्ताचे चिन्ह नेहमी उलटते: वजाचा व्यस्त अधिक (+) असतो!",
              semi: "The reciprocal flips the middle sign from minus to PLUS: sec θ + tan θ!",
              en: "Sign flips on conjugation: 1/(sec − tan) = sec + tan (not minus)!",
            },
          },
        ],
      },
    },
    {
      id: "geom6-p5",
      pageNumber: 5,
      topicShort: "Sight Lines",
      bookRef: "pp. 132–134 • Line of Vision, Elevation & Depression",
      tag: {
        mr: "पान ५ • दृष्टीरेषा, उन्नत कोन व अवनत कोन (6.2)",
        semi: "Page 5 • Line of Vision, Elevation vs Depression (6.2)",
        en: "Page 5 • Angle of Elevation & Angle of Depression",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur sketching horizontal line, angle of elevation, and alternate angle of depression",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia highlighting alternate angles formed between parallel horizontals and line of vision",
      caption: {
        mr: "पान १३३ चे ३ मुख्य शब्द: (१) दृष्टीरेषा (Line of Vision) म्हणजे डोळ्यापासून वस्तूकडे जाणारी रेषा; (२) क्षितिजसमांतर रेषेच्या वर पाहताना उन्नत कोन (Elevation); (३) खाली पाहताना अवनत कोन (Depression) — आणि दोन समांतर आडव्या रेषांमुळे अवनत कोन हा त्रिकोणाच्या आतील कोनाशी 'व्युत्क्रम कोन (Alternate Angles)' असतो!",
        semi: "Balbharati p. 133 Vocabulary: Look UP above the horizontal → Angle of Elevation; look DOWN below the horizontal → Angle of Depression. Because sky & ground horizontals are parallel, Depression equals the inside Triangle Angle by Alternate Angles!",
        en: "Elevation is ALWAYS measured UP from the horizontal (never from the vertical tower!), and Depression is measured DOWN from the top horizontal — transferring inside the triangle via Alternate Angles.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहा सिया! आपले कव्हर चित्रच बघा: दीपगृहाच्या माथ्यावरून बोटीकडे पाहताना वर आडव्या रेषेशी ∠MAC = 60° अवनत कोन बनतो — पण समांतर रेषांमुळे जमिनीवरचा कोन ∠ACB सुद्धा तंतोतंत 60° होतो (व्युत्क्रम कोन)!",
            semi: "Look at our cover scene, Sia! Looking DOWN from a lighthouse at 60° depression puts the angle OUTSIDE the triangle (between eye-level horizontal AM & sight-line AC), then Alternate Angles copy 60° inside to ∠ACB!",
            en: "Mayur highlights the #1 rule of p. 134: ALWAYS draw the top dashed horizontal AM first for Angle of Depression, then write ∠MAC = ∠ACB (Alternate Angles)!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि एक गणना सोपी करायची ट्रिक: जेव्हा छेदात √3 येतो (उदा. 90 / √3), तेव्हा लगेच 1.73 ने भागू नका! आधी √3 ने वर-खाली गुणून परिमेयीकरण करा: 90√3 / 3 = 30 × 1.73 = 51.90 m — एका सेकंदात उत्तर येते!",
            semi: "And my favorite calculation hack for PS 6.2 Q2: when you hit 90/√3, NEVER divide 90 by 1.73 longhand! Rationalize FIRST: (90√3)/3 = 30 × 1.73 = 51.9 m in 5 seconds!",
            en: "Calculation hack: whenever x = k/√3 appears, ALWAYS rationalize to (k/3)·√3 BEFORE substituting √3 ≈ 1.73 — multiplying by 1.73 is 10× faster than dividing by it!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच 6.2 Q2 • 90 m उंच दीपगृहावरून अवनत कोन 60° असल्यास जहाजाचे अंतर",
          semi: "PS 6.2 Q2 • Lighthouse 90 m High, Depression 60° → Ship Distance",
          en: "Practice Set 6.2 Q2 • Depression & Fast Rationalization",
        },
        steps: [
          {
            hint: {
              mr: "क्षितिजसमांतर रेषा AM ∥ BC असल्यामुळे व्युत्क्रम कोन ∠ACB = ∠MAC = 60°:",
              semi: "By Alternate Angles (top horizontal AM ∥ sea level BC), ∠ACB = 60°:",
              en: "Transfer Angle of Depression inside triangle ABC:",
            },
            latex: String.raw`\angle MAC = \angle ACB = 60^\circ, \qquad \tan 60^\circ = \frac{AB}{BC} \implies \sqrt{3} = \frac{90}{BC}`,
          },
          {
            hint: {
              mr: "आधी छेदाचे परिमेयीकरण (Rationalize) करा, मग √3 = 1.73 ठेवा:",
              semi: "Rationalize 90/√3 first, THEN substitute √3 = 1.73:",
              en: "Solve for ship distance BC cleanly:",
            },
            latex: String.raw`BC = \frac{90}{\sqrt{3}} = \frac{90\sqrt{3}}{3} = 30\sqrt{3} = 30 \times 1.73 = 51.9\text{ m}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: आकृतीत अवनत कोन 60° कधीही उभ्या दीपगृहाशी (∠BAC) दाखवू नका! तो नेहमी वरील 'आडव्या' रेषेशी (∠MAC) असतो. जर आडवी रेषा न काढता थेट ∠BAC = 60° घेतले, तर उत्तर 90√3 = 155.7 m असे पूर्णपणे चुकीचे येईल!",
        semi: "Exam Trap: Angle of Depression is NEVER made with the vertical tower (∠BAC)! Always draw the dashed horizontal ray AM at the top first so ∠MAC = 60° transfers to ∠ACB (not ∠BAC)!",
        en: "Exam Trap: Both elevation and depression are measured from a HORIZONTAL line — placing 60° against the vertical wall (∠BAC) flips tan to cot and ruins the answer!",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: उन्नत व अवनत कोन 3D सिम्युलेटर",
          semi: "Open M3 3D: Elevation & Depression Sightlines",
          en: "Open M3 3D: Elevation & Depression Lab",
        },
        href: "/books/geometry/trigonometry/elevation-depression/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ५ • संकीर्ण ६ Q7",
          semi: "Quick Check 5 • Problem Set 6 Q7",
          en: "Quick Check 5 • Angle of Depression from 100 m",
        },
        prompt: {
          mr: "100 m उंच दीपगृहावरून एका जहाजाकडे पाहताना 30° चा अवनत कोन होतो, तर जहाज दीपगृहापासून किती दूर आहे?",
          semi: "From the top of a 100 m lighthouse (Set 6 Q7), a ship makes an angle of depression of 30°. How far is the ship?",
          en: "Problem Set 6 Q7: Lighthouse = 100 m, depression = 30°. Distance to ship = ?",
        },
        equationLatex: String.raw`\tan 30^\circ = \frac{100}{x} \implies \frac{1}{\sqrt{3}} = \frac{100}{x} \implies x = \;?`,
        options: [
          {
            id: "a",
            label: "100√3 m (≈ 173 m)",
            correct: true,
            feedback: {
              mr: "अचूक! संकीर्ण ६ उत्तरसूचीनुसार अचूक अंतर 100√3 m (आणि √3=1.73 घेतल्यास 173 m) येते!",
              semi: "Spot on! tan 30° = 1/√3 = 100/x ⇒ x = 100√3 m (173 m, matching Balbharati Set 6 Q7 Answer Key)!",
              en: "Exact! x = 100√3 m (or 173 m with √3 ≈ 1.73, matching Balbharati Set 6 Q7)!",
            },
          },
          {
            id: "b",
            label: "100 / √3 m (≈ 57.67 m)",
            correct: false,
            feedback: {
              mr: "तिथे θ = 30° आहे (60° नाही!): 30° लहान कोन असल्यामुळे समोरच्या बाजू (100 m) पेक्षा आडवे अंतर मोठे (100√3 m) असणार!",
              semi: "30° is small, so the base MUST be wider than the 100 m height! With tan 30° = 1/√3, x = 100√3 m (not 100/√3)!",
              en: "Sanity check: at 30° (< 45°), horizontal distance is LARGER than height 100 m ⇒ 100√3 m!",
            },
          },
          {
            id: "c",
            label: "100 m",
            correct: false,
            feedback: {
              mr: "अंतर व उंची फक्त कोन 45° असताना समान असतात (जसे PS 6.2 Q1: 80 m चर्च); येथे कोन 30° आहे!",
              semi: "Distance equals height ONLY when angle = 45° (like PS 6.2 Q1)! Here 30° gives 100√3 m!",
              en: "Height = distance only at 45°! At 30°, x = 100√3 m.",
            },
          },
        ],
      },
    },
    {
      id: "geom6-p6",
      pageNumber: 6,
      topicShort: "Two-Triangle Word Sums",
      bookRef: "pp. 134–137 • Broken Tree, Two Buildings & Two Sightings",
      tag: {
        mr: "पान ६ • मोडलेले झाड, दोन इमारती व दुहेरी त्रिकोण (6.2)",
        semi: "Page 6 • Broken Tree, Two Buildings & Elimination Models",
        en: "Page 6 • Heights & Distances Word-Problem Blueprints",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur drawing broken tree, rectangle+triangle two buildings, and river two-triangle sketches",
      cutoutSide: "left",
      caption: {
        mr: "सरावसंच 6.2 व पान १३४–१३७ ची ३ खास मॉडेल्स: (१) वादळाने मोडलेले झाड — पूर्ण उंची = उभा भाग + वाकलेला कर्ण (BC + CD)! (२) दोन इमारती — लहान इमारतीच्या छतापासून समांतर रेषा काढून खाली 'आयत' आणि वर 'काटकोन त्रिकोण' बनतो! (३) नदी/गरुड (Ex. 3, Ex. 4) — दोन त्रिकोणांतून समान रेषा (h किंवा x) जोडून किंमत काढा!",
        semi: "3 High-Weightage Models in pp. 134–137 & PS 6.2: (1) Broken Tree: total height = standing leg BC + broken hypotenuse CD; (2) Two Buildings: split into a bottom Rectangle + top Right Triangle; (3) Two Sightings: write two tan equations & equate!",
        en: "Three word-problem blueprints: Broken Tree = Opp + Hyp; Two Buildings = h₁ (rectangle) + Δh (triangle); Two Sightings = solve 2-triangle system via shared variable.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "झाडाचे गणित (Ex. 5 व PS 6.2 Q5) आल्यावर लक्षात ठेव: जमिनीपासून झाडाची मूळ उंची म्हणजे तुटलेला वरचा भाग (CD = कर्ण!) अधिक उभा भाग (BC = संमुख)! दोन्ही काढा आणि त्यांची बेरीज करा!",
            semi: "In Broken-Tree questions (Ex. 5 & PS 6.2 Q5), the fallen upper trunk becomes the HYPOTENUSE! So original tree height = Vertical BC + Hypotenuse CD — never stop after finding only BC!",
            en: "Broken-tree rule: always add standing vertical leg (via tan θ) PLUS tilted broken trunk (hypotenuse via cos θ)!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान १३४ नदीच्या रुंदीचे Ex. 3 किंवा PS 6.2 Q3 (दोन इमारती 10 m व 12 m रस्ता): नेहमी उंचीतील फरकाचा Δh आधी काढा आणि मग लहान इमारतीची उंची (10 m) त्यात मिळवा!",
            semi: "And for Two Buildings (PS 6.2 Q3: 10 m tall, 12 m road, 60° or Set 6 Q8) or Poles (PS 6.2 Q4: 18 m & 7 m), first form the rectangle at the bottom so Δh is strictly in the top triangle!",
            en: "For two buildings or two poles, draw the horizontal line from the shorter top to isolate the height difference Δh cleanly!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच 6.2 Q5 • वादळाने मोडलेले झाड पायापासून 20 m वर 60° कोनात टेकले",
          semi: "PS 6.2 Q5 • Broken Tree Resting 20 m from Base at 60°",
          en: "Practice Set 6.2 Q5 • Finding Full Tree Height (Leg + Hypotenuse)",
        },
        steps: [
          {
            hint: {
              mr: "उभा भाग BC साठी tan 60° आणि तुटलेल्या कर्णासाठी (CD) cos 60° वापरा:",
              semi: "Find standing height BC with tan 60°, and broken slant CD with cos 60°:",
              en: "Find both BC (via tan 60°) and hypotenuse CD (via cos 60°):",
            },
            latex: String.raw`\tan 60^\circ = \frac{BC}{20} \implies BC = 20\sqrt{3}\text{ m}, \qquad \cos 60^\circ = \frac{20}{CD} \implies \frac{1}{2} = \frac{20}{CD} \implies CD = 40\text{ m}`,
          },
          {
            hint: {
              mr: "झाडाची एकूण उंची = BC + CD (जर √3 = 1.73 दिले असेल तर दशांशात काढा):",
              semi: "Add both pieces to recover original height (40 + 20√3 ≈ 74.6 m):",
              en: "Sum standing part and broken hypotenuse:",
            },
            latex: String.raw`\text{Total Height} = BC + CD = (20\sqrt{3} + 40)\text{ m} \approx 20(1.73) + 40 = 74.6\text{ m}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 6.2 Q6 ('पतंग 60 m उंचीवर 60° कोनात') किंवा Q4 ('18 m व 7 m खांब, 22 m तार') मध्ये दोरी/तार म्हणजे 'कर्ण (Hypotenuse)' असतो! मुले घाईत tan 60° लावून चूक करतात; जेथे दोरी, शिडी, तार किंवा तुटलेले झाड असते तिथे sin किंवा cos वापरा!",
        semi: "Exam Trap: Whenever a question gives or asks for a kite string (PS 6.2 Q6), wire (Q4), ladder (Set 6 Q9), or fallen tree trunk (Q5), that's the HYPOTENUSE — use sin θ or cos θ, NEVER tan θ!",
        en: "Exam Trap: Kite string, guy-wire, ladder, and broken tree top are always the HYPOTENUSE (sin/cos), not adjacent base (tan)!",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: उंची व अंतर (Heights & Distances 3D)",
          semi: "Open M4 3D: Two-Triangle & Word Problems",
          en: "Open M4 3D: Heights & Distances Applications",
        },
        href: "/books/geometry/trigonometry/applications/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ६ • सरावसंच 6.2 Q4",
          semi: "Quick Check 6 • Practice Set 6.2 Q4",
          en: "Quick Check 6 • Two Poles & Wire Angle",
        },
        prompt: {
          mr: "18 m व 7 m उंचीच्या दोन खांबांच्या टोकांना 22 m लांबीची ताणलेली तार बांधली आहे, तर तारेने क्षितिजसमांतर रेषेशी केलेला कोन किती?",
          semi: "Two poles of heights 18 m and 7 m have a 22 m wire fastened at their tops (PS 6.2 Q4). What angle does the wire make with the horizontal?",
          en: "PS 6.2 Q4: Pole heights = 18 m and 7 m; taut wire = 22 m. Angle with horizontal = ?",
        },
        equationLatex: String.raw`\Delta h = 18 - 7 = 11\text{ m}, \quad \text{Hyp} = 22\text{ m} \implies \sin\theta = \frac{11}{22} = \;?`,
        options: [
          {
            id: "a",
            label: "30°",
            correct: true,
            feedback: {
              mr: "बरोबर! उंचीतील फरक 11 m (संमुख) व तार 22 m (कर्ण) ⇒ sin θ = 11/22 = 1/2 ⇒ θ = 30°!",
              semi: "Spot on! Height difference 18 − 7 = 11 m (Opp) over wire 22 m (Hyp) gives sin θ = 1/2 ⇒ θ = 30°!",
              en: "Exact! Opp = 11 m, Hyp = 22 m ⇒ sin θ = 1/2 ⇒ θ = 30°!",
            },
          },
          {
            id: "b",
            label: "60°",
            correct: false,
            feedback: {
              mr: "उलट गुणोत्तर लावलेत! 1/2 ही cos 60° ची किंमत असते, पण येथे 11 ही 'संमुख' बाजू (लगत नाही!) असल्यामुळे sin θ = 1/2 ⇒ 30° येते!",
              semi: "Check sin vs cos: 11 m is the OPPOSITE vertical difference (not adjacent!), so sin θ = 1/2 gives 30° (not 60°)!",
              en: "11 m is vertical Opposite side ⇒ sin θ = 1/2 gives θ = 30° (whereas cos θ = 1/2 is 60°)!",
            },
          },
          {
            id: "c",
            label: "45°",
            correct: false,
            feedback: {
              mr: "sin 45° = 1/√2 असते, तर 11/22 = 1/2 हे sin 30° चे मूल्य आहे!",
              semi: "sin 45° is 1/√2; 11/22 = 1/2 corresponds strictly to sin 30°!",
              en: "11/22 = 1/2 matches sin 30°, not sin 45° = 1/√2!",
            },
          },
        ],
      },
    },
    {
      id: "geom6-p7",
      pageNumber: 7,
      topicShort: "Set 6 HOTS ★",
      bookRef: "pp. 138–139 • Problem Set 6 Q8–Q10★ + Full Check",
      tag: {
        mr: "पान ७ • संकीर्ण ६ HOTS (Q9, Q10★ विमान) व बोर्ड चेकलिस्ट",
        semi: "Page 7 • Problem Set 6 HOTS (Fire Van & Airplane Q10★)",
        en: "Page 7 • Problem Set 6 HOTS & Board Exam Final Check",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur converting km/hr to m/s for the airplane landing problem Q10 star",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia checking the 2 m platform height and unit conversions on the checklist",
      caption: {
        mr: "संकीर्ण प्रश्नसंग्रह ६ मधील शेवटचे २ स्टार प्रश्न (Q9 व Q10★) केवळ दोन बारीक सापळ्यांसाठी बोर्डात विचारतात: (१) अग्निशमन गाडी (Q9) मध्ये व्यासपीठाची 2 m उंची शेवटी मिळवायला विसरू नका! (२) विमान (Q10★) मध्ये '200 km/hr × 54 sec' चे एकक समान (m/s) करा — कर्ण अंतर 3000 m येते!",
        semi: "Two signature Board traps finish Problem Set 6 (p. 139): in Q9 (Fire Van), DON'T forget to add the +2 m platform height at the end; in Q10★ (Airplane), convert 200 km/hr to m/s FIRST before multiplying by 54 s!",
        en: "Final Board Traps (p. 139): remember the +2 m truck platform in Q9, and convert speed from km/hr to m/s (× 5/18) in Q10★ before finding hypotenuse distance.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "तसेच संकीर्ण ६ Q8 मध्ये (12 m व 15 m रस्ता, 30°) दुसऱ्या इमारतीची उंची 12 + 15/√3 = 12 + 5√3 m येते! आणि Balbharati उत्तरसूची √3 चे मूल्य न देता 12 + 5√3 m (आणि Q7 = 100√3 m) असेच ठेवते — जर प्रश्नात '√3 = 1.73' लिहिले असेल तरच गुणाकार करा!",
            semi: "Plus remember Balbharati's Ch. 6 Answer Key rule for Set 6 Q6–Q8: when a question does NOT print '(√3 = 1.73)', keep answers in exact surd form (Q6: 16√3 m, Q7: 100√3 m, Q8: 12 + 5√3 m)!",
            en: "Rule from Balbharati Answer Key: keep exact surd form (16√3, 100√3, 12+5√3) unless '(√3 = 1.73)' is printed in that specific problem!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि Q10★ ची सुंदर काटाकाटी पहा: 200 × (5/18) m/s × 54 s — 18 ने 54 ला बरोबर 3 चा भाग जातो ⇒ कर्ण (उतरण्याचा मार्ग) = 200 × 5 × 3 = 3000 m! मग उंची = 3000 × sin 20° = 3000 × 0.342 = 1026 m!",
            semi: "And watch how cleanly Set 6 Q10★ cancels: (200 × 5/18) × 54 = 200 × 5 × 3 = 3000 m (slant glide path = hypotenuse)! Then height = 3000 × 0.342 = 1026 m!",
            en: "Notice why Set 6 Q10★ picks 54 seconds: 54/18 = 3 cleanly, giving glide-path hypotenuse = 3000 m and altitude = 3000 × 0.342 = 1026 m!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "संकीर्ण ६ Q9 • 2 m उंच व्यासपीठावरील 20 m शिडीचा 70° कोन (sin 70° = 0.94)",
          semi: "Set 6 Q9 • Fire Van Ladder (20 m at 70°, Platform +2 m)",
          en: "Problem Set 6 Q9 • Ladder Height Including Van Platform",
        },
        steps: [
          {
            hint: {
              mr: "शिडीची लांबी = 20 m (कर्ण), कोन = 70° ⇒ व्यासपीठाच्या वरची उंची (y) काढा:",
              semi: "Find vertical rise y above the van platform using sin 70° = y / 20:",
              en: "Compute vertical rise above platform:",
            },
            latex: String.raw`\sin 70^\circ = \frac{y}{20} \implies y = 20 \times 0.94 = 18.8\text{ m}`,
          },
          {
            hint: {
              mr: "शेवटचे निर्णायक पाऊल: व्यासपीठाची 2 m उंची मिळवा:",
              semi: "Add the +2 m van platform height to measure from the ground:",
              en: "Add 2 m platform height from ground level:",
            },
            latex: String.raw`\text{Total Max Height} = 18.8 + 2 = 20.8\text{ m}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: Q9 मध्ये 18.8 m उत्तर काढूनच थांबू नका (+2 m विसरू नका → 20.8 m!), आणि Q10★ मध्ये वेग 200 km/hr × 54 थेट करू नका (तास व सेकंद एकत्र गुणता येत नाहीत — आधी 5/18 ने गुणून m/s करा, आणि उड्डाणपथ कर्ण असल्यामुळे tan 20° ऐवजी sin 20° वापरा!).",
        semi: "Exam Trap: Never stop at 18.8 m in Q9 (+2 m = 20.8 m), and in Q10★ never multiply 200 km/hr × 54 s directly! Convert 200 × (5/18) m/s first, and use sin 20° (not tan 20°) because the plane glides along the HYPOTENUSE!",
        en: "Exam Trap: Two classic omissions in Q9 & Q10★ — forgetting the +2 m platform, and mixing km/hr with seconds or using tan 20° instead of sin 20° along the slant descent!",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: संकीर्ण ६ आणि उंची-अंतर 3D सराव",
          semi: "Open M4 3D: Set 6 HOTS & Heights Visualizer",
          en: "Open M4 3D: Set 6 Word Problems Lab",
        },
        href: "/books/geometry/trigonometry/applications/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ७ • संकीर्ण ६ Q10★ (बोर्ड HOTS)",
          semi: "Quick Check 7 • Problem Set 6 Q10★",
          en: "Quick Check 7 • Landing Airplane Altitude",
        },
        prompt: {
          mr: "20° अवनत कोनात 200 km/hr वेगाने उतरणारे विमान 54 सेकंदांत जमिनीवर पोहोचते (sin 20° = 0.342), तर ते उतरताना जमिनीपासून किती उंचीवर होते?",
          semi: "A plane lands at 20° depression at 200 km/hr and touches ground in 54 s (sin 20° = 0.342). At what height did it start landing?",
          en: "Set 6 Q10★: 200 km/hr descent for 54 s at 20° depression (sin 20° = 0.342). Starting height = ?",
        },
        equationLatex: String.raw`d = \left(200 \times \frac{5}{18}\right)\times 54 = 3000\text{ m} \implies h = 3000 \times 0.342 = \;?`,
        options: [
          {
            id: "a",
            label: "1026 m (or 1.026 km)",
            correct: true,
            feedback: {
              mr: "अप्रतिम! अंतर = 3000 m (कर्ण), म्हणून उंची = 3000 × 0.342 = 1026 m (1.026 km)!",
              semi: "Spot on! Glide path distance = 3000 m, and 3000 × 0.342 = 1026 m (= 1.026 km)!",
              en: "Exact! Slant distance = 3000 m ⇒ altitude = 3000 × 0.342 = 1026 m!",
            },
          },
          {
            id: "b",
            label: "3000 m (3 km)",
            correct: false,
            feedback: {
              mr: "3000 m हे विमानाने कापलेले तिरपे अंतर (कर्ण) आहे; उंची काढण्यासाठी त्याला sin 20° = 0.342 ने गुणावे लागते → 1026 m!",
              semi: "3000 m is the SLANT distance flown by the plane! Multiply by sin 20° = 0.342 to get vertical height = 1026 m!",
              en: "3000 m is the slant hypotenuse! Vertical height = 3000 × sin 20° = 1026 m!",
            },
          },
          {
            id: "c",
            label: "3693.6 m",
            correct: false,
            feedback: {
              mr: "तिथे वेग km/hr ला सेकंदाशी 5/18 ने रूपांतर न करता गुणले किंवा 3.6 उलटे वापरले! 200 × (5/18) × 54 = 3000 m आणि 3000 × 0.342 = 1026 m!",
              semi: "Unit conversion slip! Convert 200 km/hr using ×(5/18) = 500/9 m/s, then × 54 s = 3000 m, and × 0.342 = 1026 m!",
              en: "Unit conversion check: always multiply km/hr by 5/18 to convert to m/s first ⇒ 3000 m × 0.342 = 1026 m!",
            },
          },
        ],
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "१ गुणोत्तर दिले आहे (sin, cos, tan, cot) किंवा 5 sec = 12 cosec (6.1 Q1–Q5)",
        semi: "1 Ratio Given or 5 sec θ = 12 cosec θ (PS 6.1 Q1–Q5)",
        en: "Find Remaining Ratios & Reciprocals (Set 6.1)",
      },
      method: {
        mr: "त्रिकुट / नित्यसमानता; sec=1/cos, cosec=1/sin → M1",
        semi: "Right-triangle triple or identity; flip sec/cosec → M1",
        en: "Reciprocals & Fundamental Identity → M1 3D",
      },
      href: "/books/geometry/trigonometry/ratios/",
    },
    {
      situation: {
        mr: "0°–90° कोष्टक, नित्यसमानता सिद्धता (6.1 Q6 व संकीर्ण ६ Q5)",
        semi: "0°–90° Table & All Identity Proofs (PS 6.1 Q6 & Set 6 Q5)",
        en: "Angle Table & Identity Proofs (PS 6.1 & Set 6)",
      },
      method: {
        mr: "sin/cos रूपांतर, (1∓sin) युग्म व 1=sec²−tan² → M2",
        semi: "Convert to sin/cos, conjugates & 1=sec²−tan² → M2",
        en: "sin/cos Conversion & Conjugate Pairs → M2 3D",
      },
      href: "/books/geometry/trigonometry/identities/",
    },
    {
      situation: {
        mr: "दृष्टीरेषा, उन्नत कोन व अवनत कोन (उदा. दीपगृह व जहाज)",
        semi: "Line of Vision, Elevation & Depression (Alternate Angles)",
        en: "Angle of Elevation & Depression Basics",
      },
      method: {
        mr: "आधी वर आडवी रेषा AM काढा; ∠MAC = ∠ACB (व्युत्क्रम) → M3",
        semi: "Draw horizontal AM first; alternate ∠MAC=∠ACB → M3",
        en: "Draw Horizontal First & Alternate Angles → M3 3D",
      },
      href: "/books/geometry/trigonometry/elevation-depression/",
    },
    {
      situation: {
        mr: "मोडलेले झाड, २ इमारती, नदीची रुंदी व विमान Q10★ (6.2 & Set 6)",
        semi: "Broken Tree, 2 Buildings, Fire Van Q9 & Plane Q10★",
        en: "Heights & Distances Word Problems (PS 6.2 & Set 6)",
      },
      method: {
        mr: "झाड=BC+CD, परिमेयीकरण √3, व वेग ×(5/18) m/s → M4",
        semi: "Tree=Leg+Hyp, rationalize /√3 & km/hr × 5/18 → M4",
        en: "Two-Triangle System, +Platform & m/s → M4 3D",
      },
      href: "/books/geometry/trigonometry/applications/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: ६ त्रिकोणमितीय गुणोत्तरे 3D (6.1)",
        semi: "M1: 6 Trig Ratios 3D (6.1)",
        en: "M1: Trigonometric Ratios",
      },
      href: "/books/geometry/trigonometry/ratios/",
      primary: true,
    },
    {
      label: {
        mr: "M2: नित्यसमानता व सिद्धता 3D (6.1)",
        semi: "M2: Identities & Proofs 3D (6.1)",
        en: "M2: Trigonometric Identities",
      },
      href: "/books/geometry/trigonometry/identities/",
    },
    {
      label: {
        mr: "M3: उन्नत व अवनत कोन 3D (6.2)",
        semi: "M3: Elevation & Depression 3D",
        en: "M3: Elevation & Depression",
      },
      href: "/books/geometry/trigonometry/elevation-depression/",
    },
    {
      label: {
        mr: "M4: उंची व अंतर शब्दोदाहरणे (Set 6)",
        semi: "M4: Heights & Distances (Set 6)",
        en: "M4: Applications & HOTS",
      },
      href: "/books/geometry/trigonometry/applications/",
    },
  ],
};
