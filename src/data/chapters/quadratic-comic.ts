import type { ChapterComicDeck } from "@/lib/comic-types";

export const ALG2_COMIC_DECK: ChapterComicDeck = {
  chapterId: "quadratic-equations",
  coverBadge: "Sets 2.1–2.6 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: वर्गसमीकरणे (Quadratic Equations)",
    semi: "Comic Lecture: Quadratic Equations (Ch. 2)",
    en: "Comic Lecture: Quadratic Equations",
  },
  subtitle: {
    mr: "Balbharati पान ३०–५४ • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 30–54 • Full Chapter Story with Mayur & Sia + 3D Bridge",
    en: "Balbharati pp. 30–54 • Complete Chapter Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या प्रश्नाला कोणती पद्धत व 3D लॅब वापरायची? (Ch. 2)",
    semi: "Method Selector (1-Glance Ch. 2 Cheat Map)",
    en: "Which Method & 3D Lab to Pick? (Ch. 2)",
  },
  completedLabel: {
    mr: "प्रकरण २ कॉमिक लेक्चर पूर्ण झाले!",
    semi: "Ch. 2 Comic Lecture Completed!",
    en: "Ch. 2 Comic Lecture Completed!",
  },
  pages: [
    {
      id: "alg2-p1",
      pageNumber: 1,
      topicShort: "2.1 Intro",
      bookRef: "pp. 30–34 • Standard Form",
      tag: {
        mr: "पान १ • बागेचा भूखंड व सामान्यरूप",
        semi: "Page 1 • Garden Plot Hook & Standard Form",
        en: "Page 1 • Garden Plot & Standard Form",
      },
      backdrop: "scene",
      sceneImage: "/comics/alg2/garden-plot-scene.webp",
      sceneAlt: "Mayur with glasses and Sia measuring a rectangular community garden plot",
      caption: {
        mr: "प्रकरण १ मधील रेषीय समीकरणांत चलाचा घातांक १ होता. पण क्षेत्रफळ = लांबी × रुंदी काढताना x गुणोत्तरात गेल्यावर कोटी २ चे वर्गसमीकरण तयार होते!",
        semi: "In Ch. 1 every variable had degree 1. Multiplying length × breadth turns the problem into degree 2: a quadratic equation!",
        en: "Multiplying two linear expressions (length × breadth) raises the highest exponent to 2 — creating a quadratic equation.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, आपल्या २०० चौ.मी. बागेची लांबी रुंदीपेक्षा १० मीटर जास्त आहे. रुंदी x मानली तर समीकरण कोणते बनेल?",
            semi: "Mayur, this 200 m² plot's length is 10 m more than its breadth x. Linear equations won't solve x(x + 10) = 200!",
            en: "Mayur, this 200 m² plot has length 10 m more than breadth x. Multiplying gives x(x + 10) = 200!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "अरे, x(x + 10) = 200 म्हणजे x² + 10x − 200 = 0! एका चलाचा कमाल घातांक २, सर्व घातांक पूर्ण संख्या आणि a ≠ 0 — हेच आपले सामान्यरूप ax² + bx + c = 0!",
            semi: "Right! x(x + 10) = 200 gives x² + 10x − 200 = 0. One variable, whole-number indices, max degree 2, and a ≠ 0!",
            en: "Yes! x(x + 10) = 200 expands to x² + 10x − 200 = 0 — standard form ax² + bx + c = 0 with a ≠ 0.",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "उदाहरण (पान ३१–३२) • सामान्यरूप व a, b, c ठरवणे",
          semi: "Blackboard (pp. 31–32) • Rewriting to ax² + bx + c = 0",
          en: "Worked Example (pp. 31–32) • Standard Form & Coefficients",
        },
        steps: [
          {
            hint: {
              mr: "१) सर्व पदे डावीकडे आणून उतरत्या घातांकात मांडा (उदा. 2y = 10 − y²):",
              semi: "1) Move every term to LHS in descending powers (e.g. 2y = 10 − y²):",
              en: "1) Shift all terms to LHS in descending powers (e.g. 2y = 10 − y²):",
            },
            latex: String.raw`y^2 + 2y - 10 = 0 \implies a = 1,\; b = 2,\; c = -10`,
          },
          {
            hint: {
              mr: "२) कंस असेल तर आधी गुणाकार करा: (l + 2)(l − 5) = 0:",
              semi: "2) Expand brackets before judging degree: (l + 2)(l − 5) = 0:",
              en: "2) Always expand brackets first: (l + 2)(l − 5) = 0:",
            },
            latex: String.raw`l^2 - 3l - 10 = 0 \quad (\text{Max index } = 2 \implies \text{Quadratic!})`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: y² + 1/y = 2 ला थेट वर्गसमीकरण म्हणू नका! y ने गुणल्यावर y³ − 2y + 1 = 0 मिळते (कोटी ३). पण x + 1/x = −2 मधून x² + 2x + 1 = 0 मिळते — म्हणून आधी छेद घालवून तपासा!",
        semi: "Exam Trap: Clear denominators first! y² + 1/y = 2 becomes cubic (y³ − 2y + 1 = 0, NOT quadratic), whereas x + 1/x = −2 becomes x² + 2x + 1 = 0 (IS quadratic)!",
        en: "Exam Trap: Clear fractions before testing degree: y² + 1/y = 2 becomes cubic (not quadratic), while x + 1/x = −2 becomes x² + 2x + 1 = 0!",
      },
      labLink: {
        label: {
          mr: "3D लॅब: बागेचे क्षेत्रफळ, डिग्री चेक व मूळ तपासणी (M1)",
          semi: "3D Lab: Garden Plot, Degree Validator & Root Probe (M1)",
          en: "Open 3D Lab: Garden Plot & Degree Checker (M1)",
        },
        href: "/books/algebra/quadratic-equations/standard-roots/",
      },
    },
    {
      id: "alg2-p2",
      pageNumber: 2,
      topicShort: "2.2 Factoring",
      bookRef: "pp. 35–37 • Factorisation",
      tag: {
        mr: "पान २ • अवयव पद्धत (Factorisation)",
        semi: "Page 2 • Method 1: Splitting the Middle Term",
        en: "Page 2 • Method 1: Factorisation",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.png",
      cutoutAlt: "Mayur wearing glasses explaining factorisation",
      cutoutSide: "left",
      caption: {
        mr: "प्रत्येक किंमत भरून मूळ शोधायला खूप वेळ जातो (पान ३५). वर्ग बहुपदीचे दोन रेषीय अवयव पाडले की शून्य गुणाकाराचा नियम वापरून ताबडतोब मुळे मिळतात!",
        semi: "Guessing random x values takes forever. Factorise ax² + bx + c into two linear brackets — if A × B = 0, then A = 0 or B = 0!",
        en: "Instead of trial-and-error substitution, split the middle term bx into p + q where p × q = a × c to get two linear factors.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "ट्रिक सोपी आहे: आधी a × c काढा, आणि तिचे असे दोन भाग पाडा ज्यांची बेरीज मधले पद b येईल. चिन्हाकडे बारीक लक्ष ठेवा!",
            semi: "Easy rule: compute product a × c first, then pick two factors whose sum equals middle coefficient b!",
            en: "Rule: multiply a × c first, then choose two factors of ac that add up to b.",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "amber",
          text: {
            mr: "आणि जर c नसेल (उदा. 7m² = 21m) तर मधले पद फोडायची गरजच नाही — थेट सामायिक (common) घ्या!",
            semi: "And when c = 0 (like 7m² = 21m), don't split terms — just move all to LHS and factor out common m!",
            en: "And if constant c = 0 (like 7m² = 21m), move everything to LHS and pull out the common term!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "बोर्ड उदाहरण (सरावसंच २.२) • a ≠ 1 असताना अवयव पाडणे",
          semi: "Blackboard (Set 2.2 Q3) • Splitting Middle Term with a ≠ 1",
          en: "Worked Example (Set 2.2 Q3) • Factoring 2y² + 27y + 13 = 0",
        },
        steps: [
          {
            hint: {
              mr: "येथे a × c = 2 × 13 = 26 आणि बेरीज b = 27 हवी → अवयव +26 आणि +1:",
              semi: "Product a × c = 2 × 13 = 26, and sum must be +27 → split as +26y + 1y:",
              en: "Find factors of a × c = 26 adding to +27 → 26 and 1:",
            },
            latex: String.raw`2y^2 + 26y + y + 13 = 0 \implies 2y(y + 13) + 1(y + 13) = 0`,
          },
          {
            hint: {
              mr: "प्रत्येक कंस शून्याबरोबर ठेवून दोन्ही मुळे मिळवा:",
              semi: "Set each linear factor to zero:",
              en: "Equate each factor to zero:",
            },
            latex: String.raw`(y + 13)(2y + 1) = 0 \implies y = -13 \;\text{ or }\; y = -\frac{1}{2}`,
          },
        ],
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • लपलेले मूळ वाचवा!",
          semi: "Quick Check 1 • Spot the Vanishing Root Trap!",
          en: "Quick Check 1 • Don't Lose a Root!",
        },
        prompt: {
          mr: "7m² = 21m सोडवताना दोन्ही बाजूंना m ने का भागू नये? योग्य मुळे निवडा:",
          semi: "Why shouldn't you cancel m from both sides of 7m² = 21m? What are the true roots?",
          en: "For 7m² = 21m (Set 2.2 Q11), what are the exact roots?",
        },
        equationLatex: String.raw`7m^2 = 21m`,
        options: [
          {
            id: "a",
            label: "m = 3 only (dividing by m gives 7m = 21)",
            correct: false,
            feedback: {
              mr: "चूक! m = 0 असू शकते, आणि शून्याने भागता येत नाही — m = 0 हे दुसरे मूळ गायब होईल!",
              semi: "Trap hit! Cancelling variable m drops the root m = 0!",
              en: "Oops! Dividing by variable m illegally assumes m ≠ 0 and loses the root m = 0.",
            },
          },
          {
            id: "b",
            label: "m = 0 or m = 3  ⇒  7m(m − 3) = 0",
            correct: true,
            feedback: {
              mr: "बरोबर! 7m² − 21m = 0 मधून 7m सामायिक घेतल्यास 0 आणि 3 दोन्ही अचूक मुळे मिळतात.",
              semi: "Spot on! Shifting LHS gives 7m(m − 3) = 0, keeping both m = 0 and m = 3!",
              en: "Correct! 7m(m − 3) = 0 preserves both m = 0 and m = 3.",
            },
          },
          {
            id: "c",
            label: "m = −3 or m = 0",
            correct: false,
            feedback: {
              mr: "चिन्ह तपासा: 21m डावीकडे आल्यावर -21m होते, त्यामुळे m − 3 = 0 मधून +3 मिळते.",
              semi: "Check sign: moving 21m left gives 7m² − 21m = 0, so m = +3.",
              en: "Check the sign: m − 3 = 0 yields +3, not −3.",
            },
          },
        ],
      },
    },
    {
      id: "alg2-p3",
      pageNumber: 3,
      topicShort: "2.3 Square",
      bookRef: "pp. 37–39 • Completing Square",
      tag: {
        mr: "पान ३ • पूर्ण वर्ग पद्धत (Completing Square)",
        semi: "Page 3 • Why Add (b/2)²? Geometric Secret",
        en: "Page 3 • Completing the Square Geometry",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.png",
      cutoutAlt: "Sia pointing upward with an eureka idea",
      cutoutSide: "right",
      caption: {
        mr: "पान ३७ वरील शिक्षकांचा प्रश्न: x² + 10x + 2 = 0 चे 2 चे साधे अवयव पडत नाहीत ज्यांची बेरीज 10 येईल! तेव्हा मधल्या पदावरून एक अपूर्ण चौरस पूर्ण करावा लागतो.",
        semi: "Balbharati p. 37 asks: no integer factors of 2 add up to 10 in x² + 10x + 2 = 0! Geometry comes to the rescue by adding the missing corner tile (b/2)².",
        en: "When factors aren't integers (like x² + 10x + 2 = 0 on p. 37), add the missing square corner tile (coeff of x / 2)² to form (x + p)².",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "बघ मयूर! x² चौरसाच्या दोन बाजूंना प्रत्येकी (b/2) जाडीच्या दोन पट्ट्या लावल्या की कोपऱ्यात नेहमी (b/2)² आकाराचा रिकामा चौकोन उरतो — तेच तिसरे पद!",
            semi: "Look! Around an x × x square, two x × (b/2) strips leave one empty corner square of size (b/2)² — that's the exact third term we add!",
            en: "Aha! Two strips of width b/2 around an x × x square always leave one missing corner tile of area (b/2)²!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पण एक अट पक्की लक्षात ठेवा: जर x² चा सहगुणक a ≠ 1 असेल (उदा. 5x² − 4x − 3 = 0), तर आधी संपूर्ण समीकरणाला a ने भागून x² एकटा करा!",
            semi: "Vital rule before adding the corner tile: if coefficient a ≠ 1, divide the entire equation by a first so the leading term is 1x²!",
            en: "Important: if a ≠ 1, always divide the whole equation by a first before taking (coeff of x / 2)²!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ३८ सोडवलेले उदाहरण १ • 5x² − 4x − 3 = 0 पूर्ण वर्ग पद्धतीने",
          semi: "Textbook p. 38 Ex (1) • Divide by a First, Then Add (b/2)²",
          en: "Textbook p. 38 Ex (1) • Completing the Square for 5x² − 4x − 3 = 0",
        },
        steps: [
          {
            hint: {
              mr: "पायरी १) संपूर्ण समीकरणाला 5 ने भागून x² चा सहगुणक 1 करा:",
              semi: "Step 1) Divide every term by a = 5 so leading coeff becomes 1:",
              en: "Step 1) Divide by 5 to make coefficient of x² equal to 1:",
            },
            latex: String.raw`x^2 - \frac{4}{5}x - \frac{3}{5} = 0 \implies k = \left(\frac{1}{2}\cdot\frac{4}{5}\right)^2 = \left(\frac{2}{5}\right)^2 = \frac{4}{25}`,
          },
          {
            hint: {
              mr: "पायरी २) 4/25 मिळवा व वजा करा → दोन वर्गांची वजाबाकी (a² − b²):",
              semi: "Step 2) Add & subtract 4/25 to form (x − 2/5)² = 19/25:",
              en: "Step 2) Add & subtract 4/25, then take square roots:",
            },
            latex: String.raw`\left(x - \frac{2}{5}\right)^2 = \frac{4}{25} + \frac{3}{5} = \frac{19}{25} \implies x = \frac{2 \pm \sqrt{19}}{5}`,
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: (x)² + पट्ट्या + कोपऱ्याची (b/2)² वीट 3D मध्ये पहा (M2)",
          semi: "3D Lab: Watch the (b/2)² Corner Tile Snap Into 3D (M2)",
          en: "Open 3D Lab: Completing-the-Square Tiles (M2)",
        },
        href: "/books/algebra/quadratic-equations/factorisation-square/",
      },
    },
    {
      id: "alg2-p4",
      pageNumber: 4,
      topicShort: "2.4 Formula",
      bookRef: "pp. 39–43 • Quadratic Formula",
      tag: {
        mr: "पान ४ • वर्गसमीकरण सूत्र व आलेखाचा अर्थ",
        semi: "Page 4 • The Master Formula & Parabola Intersection",
        en: "Page 4 • Universal Quadratic Formula & Graph",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.png",
      cutoutAlt: "Mayur explaining the universal quadratic formula",
      cutoutSide: "left",
      caption: {
        mr: "दर वेळी पूर्ण वर्ग बनवायची कसरत का करायची? सामान्य समीकरण ax² + bx + c = 0 वर एकदाच पूर्ण वर्ग लावला (पान ३९–४०) की आपल्याला मिळते एकच मास्टर की — वर्गसमीकरण सूत्र!",
        semi: "Why repeat completing-the-square every time? Applying it once to ax² + bx + c = 0 (pp. 39–40) gives the universal Quadratic Formula — and p. 42 shows roots are where parabola y = x² meets line y = 2x + 3!",
        en: "Completing the square once on ax² + bx + c = 0 derives the Quadratic Formula — matching where parabola y = x² crosses line y = −bx − c / 2x+3!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि पान ४२ वरची गंमत पाहिली का? x² − 2x − 3 = 0 ची मुळे (-1 आणि 3) म्हणजेच y = x² चा पॅराबोला आणि y = 2x + 3 ची रेषा ज्या x-निर्देशांकांवर छेदतात तेच बिंदू!",
            semi: "And look at p. 42! The roots of x² − 2x − 3 = 0 (−1 and 3) are literally the x-coordinates where parabola y = x² intersects line y = 2x + 3!",
            en: "Plus p. 42 shows geometrically that roots (−1, 3) are where parabola y = x² meets line y = 2x + 3!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "म्हणजे अवयव पडोत किंवा न पडोत, फक्त आधी a, b, c काढून b² − 4ac मोजायचे आणि मग (-b ± √Δ)/(2a) मध्ये ठेवायचे!",
            semi: "So whether factors are rational or surds, just list a, b, c, compute b² − 4ac first, and substitute into the formula!",
            en: "So for any equation, compute a, b, c and b² − 4ac cleanly before plugging into (-b ± √Δ) / (2a)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ४१ उदाहरण २ • x² + 10x + 2 = 0 सूत्राने सोडवा",
          semi: "Textbook p. 41 Ex (2) • Solving x² + 10x + 2 = 0 by Formula",
          en: "Textbook p. 41 Ex (2) • Formula Method on x² + 10x + 2 = 0",
        },
        steps: [
          {
            hint: {
              mr: "पायरी १) a = 1, b = 10, c = 2 वरून आधी b² − 4ac काढा:",
              semi: "Step 1) Identify a = 1, b = 10, c = 2 and calculate b² − 4ac:",
              en: "Step 1) Find a, b, c and evaluate b² − 4ac:",
            },
            latex: String.raw`b^2 - 4ac = (10)^2 - 4(1)(2) = 100 - 8 = 92`,
          },
          {
            hint: {
              mr: "पायरी २) √92 = √(4 × 23) = 2√23 ठेवून अंश व छेदातून 2 सामायिक काढा:",
              semi: "Step 2) Simplify √92 = 2√23 and cancel common factor 2:",
              en: "Step 2) Substitute into formula and cancel factor 2:",
            },
            latex: String.raw`x = \frac{-10 \pm \sqrt{92}}{2(1)} = \frac{-10 \pm 2\sqrt{23}}{2} = -5 \pm \sqrt{23}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: छेदातला 2a हा संपूर्ण (-b ± √Δ) च्या खाली असतो, फक्त √ च्या खाली नाही! तसेच b ऋण असल्यास b² ला कंस लावा: (-5)² = +25 (चुकून -25 लिहू नका).",
        semi: "Exam Trap: The fraction bar 2a must sit under ALL of (-b ± √Δ), NOT just under √Δ! Also bracket negative b: (-5)² = +25.",
        en: "Exam Trap: Divide BOTH −b and ±√Δ by 2a, and always wrap negative b in parentheses: (-5)² = +25.",
      },
    },
    {
      id: "alg2-p5",
      pageNumber: 5,
      topicShort: "Δ Nature",
      bookRef: "pp. 44–45 • Discriminant Δ",
      tag: {
        mr: "पान ५ • विवेचक Δ = b² − 4ac व मुळांचे स्वरूप",
        semi: "Page 5 • Discriminant Δ Predicts Parabola Crossings",
        en: "Page 5 • Discriminant Δ & Nature of Roots",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.png",
      cutoutAlt: "Sia explaining the 3 cases of discriminant Δ",
      cutoutSide: "right",
      caption: {
        mr: "संपूर्ण समीकरण न सोडवता मुळे कशी असतील हे ओळखायचे असेल तर वर्गमूळाच्या आतला भाग Δ = b² − 4ac पुरेसा असतो! 3D मध्ये पॅराबोला X-अक्षाला २ वेळा छेदतो, १ वेळा स्पर्श करतो, की वर हवेत राहतो हे Δ च ठरवतो.",
        semi: "Even without solving for x, Δ = b² − 4ac inside the square root reveals everything: 2 X-axis crossings (Δ > 0), 1 tangent kiss (Δ = 0), or floating curve with no real roots (Δ < 0)!",
        en: "Without solving the equation, Δ = b² − 4ac determines whether roots are Real & Unequal (>0), Real & Equal (=0), or Not Real (<0).",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "तिन्ही नियम चुटकीत लक्षात ठेवा: Δ = 0 ⇒ समान व वास्तव मुळे (Double Root); Δ > 0 ⇒ भिन्न व वास्तव मुळे; आणि Δ < 0 ⇒ वर्गमूळात ऋण संख्या म्हणून वास्तव मुळे नाहीत!",
            semi: "3 golden cases: Δ = 0 ⇒ Real & Equal roots; Δ > 0 ⇒ Real & Unequal; Δ < 0 ⇒ negative inside √, so Not Real!",
            en: "Remember: Δ > 0 gives Real & Unequal roots; Δ = 0 gives Real & Equal roots; Δ < 0 means Not Real roots.",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "amber",
          text: {
            mr: "बोर्डाचा आवडता ३ मार्कांचा प्रश्न: 'मुळे समान व वास्तव आहेत, तर k काढा!' लगेच Δ = b² − 4ac = 0 मांडून उत्तर काढायचे!",
            semi: "And whenever a Board question says 'roots are real and equal, find k' (Set 2.5 Q7), immediately set b² − 4ac = 0!",
            en: "Board favourite: whenever a problem says 'real and equal roots, find k', set Δ = b² − 4ac = 0!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "बोर्ड उदाहरण (सरावसंच २.५ Q7) • समान मुळांसाठी k काढा: 3y² + ky + 12 = 0",
          semi: "Blackboard (Set 2.5 Q7) • Finding ±k When Roots Are Equal",
          en: "Worked Example (Set 2.5 Q7) • Equal Roots Condition",
        },
        steps: [
          {
            hint: {
              mr: "a = 3, b = k, c = 12 ठेवून मुळे समान असल्याने Δ = 0 माना:",
              semi: "With a = 3, b = k, c = 12, real & equal roots require Δ = 0:",
              en: "Given real & equal roots, set Δ = b² − 4ac = 0:",
            },
            latex: String.raw`k^2 - 4(3)(12) = 0 \implies k^2 = 144`,
          },
          {
            hint: {
              mr: "दोन्ही बाजूंचे वर्गमूळ घेताना धन व ऋण दोन्ही चिन्हे विसरू नका!",
              semi: "Take square roots — don't drop the negative root!",
              en: "Take ± square root (never write only +12!):",
            },
            latex: String.raw`k = \pm 12 \quad (k = 12 \;\text{ or }\; k = -12)`,
          },
        ],
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • पान ४५ उदाहरण २(i)",
          semi: "Quick Check 2 • Balbharati p. 45 Nature Check",
          en: "Quick Check 2 • Predict the Roots Using Δ",
        },
        prompt: {
          mr: "2x² − 5x + 7 = 0 साठी विवेचक Δ किती व मुळांचे स्वरूप काय असेल?",
          semi: "For 2x² − 5x + 7 = 0 (p. 45 Ex 2), what is Δ and what is the nature of roots?",
          en: "Compute Δ = b² − 4ac for 2x² − 5x + 7 = 0 and pick the nature of roots:",
        },
        equationLatex: String.raw`2x^2 - 5x + 7 = 0`,
        options: [
          {
            id: "a",
            label: "Δ = 81 > 0 ⇒ Real & Unequal",
            correct: false,
            feedback: {
              mr: "सावधान! c = +7 आहे (-7 नाही), त्यामुळे (-5)² − 4(2)(7) = 25 − 56 होते!",
              semi: "Watch the sign! c is +7, not −7, so (-5)² − 4(2)(7) subtracts 56!",
              en: "Sign check! c = +7, so you subtract 4(2)(7) = 56 from 25.",
            },
          },
          {
            id: "b",
            label: "Δ = −31 < 0 ⇒ Not Real",
            correct: true,
            feedback: {
              mr: "अचूक! Δ = 25 − 56 = −31 < 0; पॅराबोला X-अक्षाच्या वर राहील, वास्तव मुळे नाहीत.",
              semi: "Correct! Δ = 25 − 56 = −31 < 0, so the parabola stays above the X-axis (no real roots).",
              en: "Spot on! Δ = −31 < 0 means the equation has no real roots.",
            },
          },
          {
            id: "c",
            label: "Δ = 0 ⇒ Real & Equal",
            correct: false,
            feedback: {
              mr: "पुन्हा मोजा: 25 − 56 शून्य नाही तर −31 येते.",
              semi: "Recheck: 25 − 56 = −31, not 0.",
              en: "Recheck arithmetic: 25 − 56 equals −31.",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: विवेचक Δ स्लायडर फिरवून पॅराबोला पाहून घ्या (M3)",
          semi: "3D Lab: Slide Δ to Watch the Parabola Shift Live (M3)",
          en: "Open 3D Lab: Live Discriminant & Intersection Graph (M3)",
        },
        href: "/books/algebra/quadratic-equations/formula-discriminant/",
      },
    },
    {
      id: "alg2-p6",
      pageNumber: 6,
      topicShort: "2.5 Vieta",
      bookRef: "pp. 46–49 • Roots α, β & Framing",
      tag: {
        mr: "पान ६ • मुळे व सहगुणक संबंध (α, β शॉर्टकट)",
        semi: "Page 6 • Vieta Shortcuts & Reverse-Building Equations",
        en: "Page 6 • Roots–Coefficient Relations (α, β)",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.png",
      cutoutAlt: "Mayur explaining Vieta relations alpha and beta",
      cutoutSide: "left",
      caption: {
        mr: "वर्गसमीकरणाची दोन मुळे α आणि β असतील (पान ४६), तर त्यांची बेरीज करताना +√Δ आणि −√Δ आपोआप कट होतात! म्हणून न सोडवताच α + β = −b/a व αβ = c/a मिळते.",
        semi: "Adding the two quadratic formula roots (p. 46) cancels ±√Δ cleanly! Multiplying them gives c/a — letting you find α+β, αβ, α²+β², or build equations backwards from given roots!",
        en: "From p. 46, α + β = −b/a and αβ = c/a without solving; conversely, roots α, β frame x² − (α+β)x + αβ = 0.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "दोनच जादूची सूत्रे: α + β = −b/a आणि αβ = c/a. आणि उलट जर मुळे दिली तर: x² − (बेरीज)x + (गुणाकार) = 0!",
            semi: "Two power formulas: α + β = −b/a and αβ = c/a. Going backwards from roots α, β: x² − (α+β)x + αβ = 0!",
            en: "Forward: α + β = −b/a, αβ = c/a. Reverse builder: x² − (α + β)x + αβ = 0!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि α² + β² किंवा α³ + β³ विचारल्यास मुळे काढायची गरजच नाही — थेट (α + β)² − 2αβ किंवा (α + β)³ − 3αβ(α + β) वापरा!",
            semi: "And for α² + β² or α³ + β³ (p. 47 Ex 3), never solve roots! Rewrite cleanly using (α + β) and αβ!",
            en: "For α² + β² or α³ + β³, just plug α + β and αβ into algebraic identities — zero root solving!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ४७ उदाहरण २ • x² − 13x + k = 0 च्या मुळांतील फरक 7, तर k काढा",
          semi: "Textbook p. 47 Ex (2) • Difference of Roots = 7 ⇒ Find k",
          en: "Textbook p. 47 Ex (2) • Solving Unknown k via α + β & α − β",
        },
        steps: [
          {
            hint: {
              mr: "पायरी १) दिलेल्या समीकरणावरून α + β काढा व दिलेला फरक α − β = 7 वापरा:",
              semi: "Step 1) Find α + β = −b/a and pair with given α − β = 7:",
              en: "Step 1) Solve simultaneous equations α + β = 13 and α − β = 7:",
            },
            latex: String.raw`\alpha + \beta = 13,\quad \alpha - \beta = 7 \implies 2\alpha = 20 \implies \alpha = 10,\; \beta = 3`,
          },
          {
            hint: {
              mr: "पायरी २) आता गुणाकार αβ = c/a = k/1 लावा:",
              semi: "Step 2) Apply αβ = c/a to extract k instantly:",
              en: "Step 2) Multiply roots to get k = c/a:",
            },
            latex: String.raw`\alpha\beta = \frac{k}{1} \implies 10 \times 3 = k \implies k = 30`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: समीकरण बनवताना मधले चिन्ह ऋण असते: x² − (α+β)x + αβ = 0! (अनेक मुले चुकून + चिन्ह लिहितात). तसेच 2x² + 6x − 5 = 0 मध्ये a = 2 ने भागायला विसरू नका: α + β = -6/2 = -3.",
        semi: "Exam Trap: Remember the MINUS sign in x² − (α+β)x + αβ = 0! And when a ≠ 1 (e.g. 2x² + 6x − 5 = 0), divide by a: α + β = −6/2 = −3.",
        en: "Exam Trap: Don't flip the minus sign in x² − (α+β)x + αβ = 0, and remember to divide by a in −b/a and c/a!",
      },
    },
    {
      id: "alg2-p7",
      pageNumber: 7,
      topicShort: "2.6 & Final",
      bookRef: "pp. 50–54 • Word Models",
      tag: {
        mr: "पान ७ • व्यावहारिक उदाहरणे व शून्य/ऋण मूळ नाकारणे",
        semi: "Page 7 • Real-Life Word Problems & Method Cheat Map",
        en: "Page 7 • Word Models, Root Rejection & Summary",
      },
      backdrop: "scene",
      sceneImage: "/comics/alg2/victory-parabola-scene.webp",
      sceneAlt: "Mayur and Sia celebrating beside a 3D hologram parabola, express train, and garden plot",
      caption: {
        mr: "सरावसंच २.६ आणि संकीर्ण २ मधील सर्व शाब्दिक उदाहरणे (कांदाचाळ पायथागोरस, ट्रेनचा वेग, वय, नळांचा वेग) गणितातून दोन उत्तरे देतात — पण व्यवहाराशी जुळणारेच उत्तर निवडावे लागते!",
        semi: "Word models (pp. 50–54) turn area/Pythagoras, train speeds, ages, and dual water taps into quadratic equations — always convert units (min → hr) and reject impossible negative roots!",
        en: "Translate geometry, train speed, age, and work problems into quadratics, align units carefully, and reject non-physical negative roots.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "कांदाचाळ (पान ५०: x, x+7, x+8) असो वा प्रगतीचे वय — गणितात x = 5 आणि x = -12 अशी दोन्ही मुळे येतात. पण रुंदी/वेग/वय कधी ऋण नसते म्हणून -12 नाकारायचे!",
            semi: "Whether it's the Tivasa onion storehouse (x, x+7, x+8) or ages, solving gives two roots like x = 5 or x = −12 — write 'breadth/speed cannot be negative, hence x = −12 is unacceptable'!",
            en: "Quadratics always yield two roots, so explicitly write why negative length, speed, or age is rejected!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "amber",
          text: {
            mr: "शाब्बास! प्रकरण २ संपूर्ण तयार झाले. आता खालील तक्त्यातून कोणत्याही प्रश्नाची योग्य पद्धत निवडा आणि M1–M4 3D लॅब्स व परीक्षा नोट्स पक्क्या करा!",
            semi: "Chapter 2 unlocked! Use the Method Map below to pick the fastest tool in exams and explore M1–M4 in 3D!",
            en: "Ch. 2 Lecture complete! Check the Method Cheat Map below, jump into any 3D Lab (M1–M4), and test yourself in the Challenge Arena!",
          },
        },
      ],
      mission: {
        badge: {
          mr: "अंतिम मिशन • पान ५१ ट्रेन वेगाचा सापळा!",
          semi: "Final Check • Textbook p. 51 Train Speed Unit Trap",
          en: "Final Check • Textbook p. 51 Train Unit Check",
        },
        prompt: {
          mr: "एका ट्रेनचा ३६० किमी प्रवासाचा वेग ५ किमी/तास वाढवल्यास ४८ मिनिटे कमी लागतात. समीकरण मांडताना ४८ मिनिटांचे काय करावे?",
          semi: "Train speed (x km/h) rises by 5 km/h over 360 km, saving 48 minutes. How do you write 48 minutes in 360/x − 360/(x+5) = ?",
          en: "In the 360 km train problem (p. 51 Ex 2, speed in km/h), how must 48 minutes be converted?",
        },
        equationLatex: String.raw`\frac{360}{x} - \frac{360}{x + 5} = \;?`,
        options: [
          {
            id: "a",
            label: "Put 48 directly on the RHS",
            correct: false,
            feedback: {
              mr: "चूक! वेग किमी/तासात आहे तर वेळही तासांत हवा — 48 मिनिटे तासात रूपांतरित करा!",
              semi: "Unit mismatch! Speed is in km/hour, so time CANNOT stay in minutes!",
              en: "Unit mismatch! Since speed is in km/hr, time must be in hours, not minutes.",
            },
          },
          {
            id: "b",
            label: "48 / 60 = 4 / 5 hours  (plus reject negative x = −50)",
            correct: true,
            feedback: {
              mr: "परफेक्ट! 48/60 = 4/5 तास ठेवल्यावर x = 45 किमी/तास मिळते आणि x = -50 नाकारले जाते!",
              semi: "Exact! Converting 48/60 = 4/5 hr yields x² + 5x − 2250 = 0 ⇒ x = 45 km/hr (rejecting −50)!",
              en: "Perfect! 48/60 = 4/5 hours yields x = 45 km/hr (and x = −50 is rejected).",
            },
          },
          {
            id: "c",
            label: "60 / 48 hours",
            correct: false,
            feedback: {
              mr: "उलटे झाले! मिनिटांचे तास करण्यासाठी 60 ने भागायचे असते (48 ÷ 60).",
              semi: "Inverted! Divide minutes by 60 to convert to hours (48/60).",
              en: "Flipped fraction! Minutes to hours is 48 ÷ 60.",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: कांदाचाळ, ट्रेन, समलंब चौकोन व नळांची उदाहरणे (M4)",
          semi: "3D Lab: Storehouse, Train, Trapezium & Dual Taps (M4)",
          en: "Open 3D Lab: Word Applications & PS 2 (M4)",
        },
        href: "/books/algebra/quadratic-equations/applications-ps2/",
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "सोपे पूर्णांक अवयव पडतात (2.2)",
        semi: "Clean ac factor pair exists (Set 2.2)",
        en: "Simple integer factors of a×c exist (2.2)",
      },
      method: {
        mr: "अवयव पद्धत (Factorisation) → M2",
        semi: "Split Middle Term → M2",
        en: "Factorisation (fastest!) → M2",
      },
      href: "/books/algebra/quadratic-equations/factorisation-square/",
    },
    {
      situation: {
        mr: "प्रश्नात विचारले असल्यास / पूर्ण वर्ग (2.3)",
        semi: "Explicitly asked: Completing Square (Set 2.3)",
        en: "Completing the Square (2.3)",
      },
      method: {
        mr: "a ने भागा, मग (b/2)² मिळवा → M2",
        semi: "Divide by a, add (b/2)² corner tile → M2",
        en: "Divide by a, add (b/2)² → M2",
      },
      href: "/books/algebra/quadratic-equations/factorisation-square/",
    },
    {
      situation: {
        mr: "मोठे आकडे किंवा करणी √ मुळे (2.4)",
        semi: "Surd roots / non-factorable (Set 2.4)",
        en: "Hard numbers or √ surd roots (2.4)",
      },
      method: {
        mr: "वर्गसमीकरण सूत्र (-b ± √Δ)/2a → M3",
        semi: "Quadratic Formula (-b ± √Δ)/2a → M3",
        en: "Quadratic Formula (-b ± √Δ)/2a → M3",
      },
      href: "/books/algebra/quadratic-equations/formula-discriminant/",
    },
    {
      situation: {
        mr: "मुळांचे स्वरूप, k काढणे किंवा α, β (2.5)",
        semi: "Nature of roots, unknown k, or α, β (Set 2.5)",
        en: "Nature of roots, find k, or α, β (2.5)",
      },
      method: {
        mr: "विवेचक Δ व α+β = -b/a, αβ = c/a → M3",
        semi: "Discriminant Δ & Vieta Relations → M3",
        en: "Discriminant Δ & Vieta Rules → M3",
      },
      href: "/books/algebra/quadratic-equations/formula-discriminant/",
    },
    {
      situation: {
        mr: "ट्रेन, वय, क्षेत्रफळ, नळ शाब्दिक प्रश्न (2.6)",
        semi: "Train, Age, Geometry, Taps Models (Set 2.6)",
        en: "Word Problems & Root Rejection (2.6 & PS 2)",
      },
      method: {
        mr: "एकके तपासा व ऋण मूळ नाकारा → M4",
        semi: "Match units & reject negative root → M4",
        en: "Align units & reject negative roots → M4",
      },
      href: "/books/algebra/quadratic-equations/applications-ps2/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: ओळख व मुळे तपासा",
        semi: "M1: Standard Form & Roots",
        en: "M1: Standard & Roots",
      },
      href: "/books/algebra/quadratic-equations/standard-roots/",
      primary: true,
    },
    {
      label: {
        mr: "M2: अवयव व पूर्ण वर्ग 3D",
        semi: "M2: Factoring & Square",
        en: "M2: Factor & Square",
      },
      href: "/books/algebra/quadratic-equations/factorisation-square/",
    },
    {
      label: {
        mr: "M3: सूत्र, Δ व α, β 3D",
        semi: "M3: Formula, Δ & Vieta",
        en: "M3: Formula & Vieta",
      },
      href: "/books/algebra/quadratic-equations/formula-discriminant/",
    },
    {
      label: {
        mr: "M4: शाब्दिक उदाहरणे व PS 2",
        semi: "M4: Applications & PS 2",
        en: "M4: Word Apps & PS 2",
      },
      href: "/books/algebra/quadratic-equations/applications-ps2/",
    },
  ],
};
