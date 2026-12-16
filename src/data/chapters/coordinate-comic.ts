import type { ChapterComicDeck } from "@/lib/comic-types";

export const GEOM5_COMIC_DECK: ChapterComicDeck = {
  chapterId: "coordinate",
  coverBadge: "Sets 5.1–5.3 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: निर्देशक भूमिती (Co-ordinate)",
    semi: "Comic Lecture: Co-ordinate Geometry (Ch. 5)",
    en: "Comic Lecture: Co-ordinate Geometry",
  },
  subtitle: {
    mr: "Balbharati पान १००–१२३ • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 100–123 • Distance, Section, Centroid & Slope + 3D",
    en: "Balbharati pp. 100–123 • Complete Co-ordinate Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या प्रश्नाला कोणते सूत्र व 3D लॅब वापरायची? (Ch. 5)",
    semi: "Formula Selector (1-Glance Ch. 5 Cheat Map)",
    en: "Which Co-ordinate Formula & 3D Lab to Pick? (Ch. 5)",
  },
  completedLabel: {
    mr: "प्रकरण ५ निर्देशक भूमिती कॉमिक लेक्चर पूर्ण — आता M1 ते M4 3D लॅब्स उघडा!",
    semi: "Ch. 5 Comic Lecture Completed — Explore M1–M4 3D Labs!",
    en: "Ch. 5 Comic Lecture Completed — Ready for M1–M4 3D Labs!",
  },
  pages: [
    {
      id: "geom5-p1",
      pageNumber: 1,
      topicShort: "Distance 5.1",
      bookRef: "pp. 100–104 • Axes, Origin & d(P, Q)",
      tag: {
        mr: "पान १ • अक्षांचे गुणधर्म, आरंभबिंदू व अंतराचे सूत्र (5.1)",
        semi: "Page 1 • Axes Rules, Origin & Distance Formula (5.1)",
        en: "Page 1 • Axes Geometry & Distance Formula",
      },
      backdrop: "scene",
      sceneImage: "/comics/geom5/coord-grid-scene.webp",
      sceneAlt: "Mayur pointing to P and Sia inspecting XY coordinate whiteboard showing segment PQ, midpoint M, and dx/dy right triangle",
      caption: {
        mr: "XY-प्रतलातील कोणत्याही दोन बिंदूंमध्ये काटकोन त्रिकोण तयार होतो (बाजू dx = x₂ − x₁ आणि dy = y₂ − y₁)! म्हणून अंतराचे सूत्र d(P, Q) = √[(x₂−x₁)² + (y₂−y₁)²] मिळते, आणि आरंभबिंदू (0, 0) पासूनचे अंतर d(O, P) = √(x² + y²)!",
        semi: "Every slanted segment PQ on an XY grid forms a right triangle with legs dx = x₂−x₁ and dy = y₂−y₁! Pythagoras immediately gives d(P, Q) = √[(x₂−x₁)² + (y₂−y₁)²] and Origin distance d(O, P) = √(x² + y²)!",
        en: "Projecting segment PQ onto the X and Y axes builds a right triangle with legs dx and dy, giving d(P,Q) = √[(x₂−x₁)² + (y₂−y₁)²] and origin formula √(x² + y²).",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहा सिया! अंतर काढताना क्रम उलटला — म्हणजे (x₁−x₂)² घेतले — तरी उत्तर तंतोतंत तेच येते का? कारण वर्ग नेहमी वजाचे अधिक (+) करतो!",
            semi: "Look Sia: even if you swap points P and Q inside (x₁−x₂)² + (y₁−y₂)², squaring removes the minus sign, so the distance is ALWAYS positive and identical!",
            en: "Notice that swapping (x₂−x₁) with (x₁−x₂) never changes the distance because squaring turns any negative sign positive!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान १०१ चे 'समांतर रेषांचे' दोन शॉर्टकट पहा: Y-अक्षाला समांतर रेषेवरचे सर्व बिंदू समान x-निर्देशक (उदा. (1, 3) व (1, -3)) ठेवतात, तर X-अक्षाला समांतर बिंदू समान y-निर्देशक ठेवतात!",
            semi: "And memorize p. 101 axis rules: vertical lines (∥ Y-axis) keep the SAME x-coordinate (Set 5 Q1(1)), while horizontal lines (∥ X-axis) keep the SAME y-coordinate!",
            en: "Yes! Segments parallel to the Y-axis share the exact same x-coordinate, while segments parallel to the X-axis share the same y-coordinate!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १०४ उदाहरण (१) • बिंदू P(−1, 1) व Q(5, −7) मधील अंतर",
          semi: "Textbook p. 104 Ex (1) • Solving Distance with Negative Signs",
          en: "Textbook p. 104 Ex (1) • Using Distance Formula Safely",
        },
        steps: [
          {
            hint: {
              mr: "चिन्हांची काळजी घेत dx = x₂ − x₁ आणि dy = y₂ − y₁ काढा (वजा-वजा '+' होते!):",
              semi: "Watch the double-minus carefully: 5 − (−1) = 6 and −7 − 1 = −8:",
              en: "Compute differences x₂ − x₁ and y₂ − y₁ carefully:",
            },
            latex: String.raw`x_2 - x_1 = 5 - (-1) = 6, \qquad y_2 - y_1 = -7 - 1 = -8`,
          },
          {
            hint: {
              mr: "दोघांच्या वर्गांची बेरीज करून वर्गमूळ घ्या (6, 8, 10 त्रिकुट!):",
              semi: "Square both differences and take the positive square root:",
              en: "Compute d(P, Q):",
            },
            latex: String.raw`d(P, Q) = \sqrt{6^2 + (-8)^2} = \sqrt{36 + 64} = \sqrt{100} = 10`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: (−8)² लिहिताना कधी मुले चूकून −64 लिहितात किंवा (5 − 1)² = 16 घेतात! वजा संख्येचा वर्ग नेहमी धन (+64) असतो आणि x₂ − x₁ मध्ये कंस (5 − (−1) = 5 + 1) नक्की वापरा; तसेच अंतर कधीही ऋण (Negative) नसते (Set 5 Q1(3) = 5, −5 नाही!).",
        semi: "Exam Trap: (-8)² is ALWAYS POSITIVE (+64), never -64! Always bracket negative coordinates like [5 − (-1)], and remember distance from Origin (Set 5 Q1(3)) is ALWAYS positive (+5, never −5)!",
        en: "Exam Trap: Squaring a negative difference like (-8)² always yields +64, and distances are strictly non-negative!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: अंतराचे सूत्र व सरावसंच 5.1",
          semi: "Open M1 3D: Distance Plotter & PS 5.1",
          en: "Open M1 3D: Distance Formula Lab",
        },
        href: "/books/geometry/coordinate-geometry/distance-formula/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • संकीर्ण ५ Q1(1)",
          semi: "Quick Check 1 • Problem Set 5 Q1(1)",
          en: "Quick Check 1 • Line Parallel to Y-Axis",
        },
        prompt: {
          mr: "रेख AB हा Y-अक्षाला समांतर आहे आणि A चे निर्देशक (1, 3) आहेत, तर बिंदू B चे निर्देशक खालीलपैकी कोणते असू शकतात?",
          semi: "Seg AB is parallel to the Y-axis and point A is (1, 3) (Set 5 Q1(1)). Which coordinates could be point B?",
          en: "Seg AB ∥ Y-axis and A = (1, 3). Which coordinates could belong to point B?",
        },
        equationLatex: String.raw`\text{Seg }AB \parallel Y\text{-axis} \implies x_B = x_A = \;?`,
        options: [
          {
            id: "a",
            label: "(1, -3)",
            correct: true,
            feedback: {
              mr: "अचूक! Y-अक्षाला समांतर रेषेवरील प्रत्येक बिंदूचा x-निर्देशक सारखाच (1) असतो ⇒ (1, -3)!",
              semi: "Spot on! Vertical lines parallel to the Y-axis keep the exact same x-coordinate (1)!",
              en: "Exact! Every point on a line parallel to the Y-axis shares x = 1 → (1, -3)!",
            },
          },
          {
            id: "b",
            label: "(5, 3)",
            correct: false,
            feedback: {
              mr: "(5, 3) मध्ये y = 3 समान आहे म्हणजे ही रेषा 'X-अक्षाला' समांतर होईल, Y-अक्षाला नाही!",
              semi: "(5, 3) keeps y = 3 constant, which is parallel to the X-axis (horizontal), not the Y-axis!",
              en: "Same y = 3 makes AB parallel to the X-axis! Parallel to Y-axis keeps x = 1.",
            },
          },
          {
            id: "c",
            label: "(3, 1)",
            correct: false,
            feedback: {
              mr: "(1, 3) चे उलट (3, 1) केल्याने तिरकी रेषा बनते — समांतर रेषेत एक निर्देशक स्थिर (x = 1) लागतो!",
              semi: "Swapping (1, 3) to (3, 1) changes both x and y, making a slanted line instead of vertical!",
              en: "Swapping coordinates gives a slanted segment; vertical ∥ Y-axis needs same x = 1.",
            },
          },
        ],
      },
    },
    {
      id: "geom5-p2",
      pageNumber: 2,
      topicShort: "Locus & Quads",
      bookRef: "pp. 104–108 • Collinear, Y-Axis & Shapes",
      tag: {
        mr: "पान २ • एकरेषीयता, अक्षावरील समदूर बिंदू व चौकोन ओळखणे (5.1)",
        semi: "Page 2 • Equidistant Axis Locus & Quadrilateral Verification",
        en: "Page 2 • Equidistant Point Locus & Distance Geometry",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia checking equidistant point (0, y) on Y-axis",
      cutoutSide: "right",
      caption: {
        mr: "'X-अक्षावरील बिंदू' म्हणजे (x, 0) आणि 'Y-अक्षावरील बिंदू' म्हणजे (0, y) माना! समदूर (Equidistant) किंवा परिकेंद्र (Circumcentre) प्रश्नांत वर्गमूळ टाळण्यासाठी थेट वर्ग समीकरण PA² = PB² वापरतात; आणि चौकोनासाठी ४ बाजूंसोबत दोन कर्णसुद्धा तपासा!",
        semi: "Point on X-axis → (x, 0); on Y-axis → (0, y). For 'Equidistant' (PM = PN) or Circumcentre (PA = PB = PC), immediately SQUARE both sides (PM² = PN²) to kill all square roots! For Quadrilaterals: Rhombus = 4 equal sides; Square = 4 equal sides + 2 equal diagonals!",
        en: "Use (x, 0) on X-axis and (0, y) on Y-axis; always square distances (PM² = PN²) to eliminate roots! Note: Square requires equal sides AND equal diagonals.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, PS 5.1 Q7 आणि पान १०७ उदा. (८) मध्ये अंतर 5 किंवा 10 दिलेले असते तेव्हा शेवटी x किंवा y च्या नेहमी 'दोन' किमती का मिळतात?",
            semi: "Look at p. 107 Ex (8) & PS 5.1 Q7: why do equations like (1 − x)² = 36 give TWO valid coordinates (x = 7 AND x = −5)?",
            en: "Why does solving for an unknown coordinate at a fixed distance always produce TWO valid answers?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "कारण वर्तुळासारखेच बिंदू M(1, 15) पासून डावीकडे 6 पावले (1 − 6 = −5) आणि उजवीकडे 6 पावले (1 + 6 = 7) या दोन्ही ठिकाणी तंतोतंत 10 एकक अंतर मिळते! म्हणून ± चिन्ह कधीच विसरू नका.",
            semi: "Think visually! From M(1, 15) along height y = 7, you can step 6 units LEFT (−5, 7) OR 6 units RIGHT (7, 7) and land at exact distance 10! That's why ±√36 = ±6 gives BOTH answers!",
            en: "Just like cutting a circle horizontally, points both LEFT and RIGHT of M sit at distance 10 — so ALWAYS write ± when taking square roots!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १०६ उदाहरण (५) • M(−5, −2) व N(3, 2) पासून समदूर असलेला Y-अक्षावरील बिंदू",
          semi: "Textbook p. 106 Ex (5) • Point on Y-Axis Equidistant from M and N",
          en: "Textbook p. 106 Ex (5) • Equidistant Point on Y-Axis",
        },
        steps: [
          {
            hint: {
              mr: "Y-अक्षावरचा बिंदू P(0, y) माना (x = 0); PM = PN ⇒ PM² = PN² वरून वर्गमूळ टाळा:",
              semi: "Let Y-axis point be P(0, y). Set PM² = PN² directly:",
              en: "Set PM² = PN² for P(0, y):",
            },
            latex: String.raw`(0 - (-5))^2 + (y - (-2))^2 = (0 - 3)^2 + (y - 2)^2 \implies 25 + (y+2)^2 = 9 + (y-2)^2`,
          },
          {
            hint: {
              mr: "कंस विस्तार करून दोन्ही बाजूंनी y² रद्द करा व y मिळवा:",
              semi: "Expand squares (y² cancels on both sides cleanly!):",
              en: "Expand and cancel y² to solve for y:",
            },
            latex: String.raw`29 + 4y = 13 - 4y \implies 8y = -16 \implies y = -2 \implies P(0, -2)`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: चौकोन 'समांतरभुज (Parallelogram)' की 'आयत (Rectangle)' की 'समभुज (Rhombus)' हे ठरवताना फक्त ४ बाजू मोजून थांबू नका! आयतामध्येही समोरासमोरच्या बाजू समान असतात — पण आयतात दोन्ही कर्ण समान (AC = BD) असतात, समांतरभुजात कर्ण असमान!",
        semi: "Exam Trap (PS 5.1 Q5, Q6 & Set 5 Q11, Q12): Just checking 4 sides isn't enough! Rhombus vs Square and Parallelogram vs Rectangle ONLY separate when you ALSO compute both DIAGONALS (AC & BD)!",
        en: "Exam Trap: Always check BOTH diagonals (AC and BD) after checking the 4 sides to distinguish Square from Rhombus and Rectangle from Parallelogram!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: समदूर बिंदू, एकरेषीयता व PS 5.1 Q1–Q8",
          semi: "Open M1 3D: Quadrilaterals & PS 5.1 Solutions",
          en: "Open M1 3D: Distance Lab & PS 5.1",
        },
        href: "/books/geometry/coordinate-geometry/distance-formula/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • सरावसंच 5.1 Q7",
          semi: "Quick Check 2 • PS 5.1 Q7",
          en: "Quick Check 2 • Dual ± Root Trap",
        },
        prompt: {
          mr: "बिंदू L(x, 7) व M(1, 15) यांमधील अंतर 10 असल्यास, x ची योग्य किंमत कोणती?",
          semi: "Distance between L(x, 7) and M(1, 15) is 10 (PS 5.1 Q7). Find ALL possible values of x!",
          en: "If distance between L(x, 7) and M(1, 15) is 10, find x.",
        },
        equationLatex: String.raw`(1 - x)^2 + (15 - 7)^2 = 10^2 \implies (1 - x)^2 = 36`,
        options: [
          {
            id: "a",
            label: "x = 7 or x = -5",
            correct: true,
            feedback: {
              mr: "अचूक! 1 − x = ±6 घेतल्यास x = −5 (जेव्हा +6) व x = 7 (जेव्हा −6) अशी दोन्ही उत्तरे मिळतात!",
              semi: "Spot on! Taking ±√36 = ±6 gives BOTH x = −5 and x = 7!",
              en: "Exact! 1 − x = ±6 produces both x = −5 and x = 7!",
            },
          },
          {
            id: "b",
            label: "Only x = -5",
            correct: false,
            feedback: {
              mr: "अरेरे! तुम्ही फक्त +6 घेतलेत! वर्गमूळात −6 घेतल्यास दुसरे उत्तर x = 7 देखील बरोबर येते (7−1)² + 8² = 100!",
              semi: "You missed the negative root −6! Notice (7 − 1)² + 8² = 36 + 64 = 100 works too!",
              en: "Always include ±6! Both x = −5 and x = 7 satisfy the distance 10.",
            },
          },
          {
            id: "c",
            label: "x = 5 or x = -7",
            correct: false,
            feedback: {
              mr: "चिन्ह तपासूया: 1 − x = 6 ⇒ x = 1 − 6 = −5 आणि 1 − x = −6 ⇒ x = 1 + 6 = 7.",
              semi: "Check signs: x − 1 = ±6 gives 1 + 6 = 7 and 1 − 6 = −5!",
              en: "Solve x − 1 = ±6 carefully: x = 7 or x = −5.",
            },
          },
        ],
      },
    },
    {
      id: "geom5-p3",
      pageNumber: 3,
      topicShort: "Section & Mid",
      bookRef: "pp. 108–114 • m:n Ratio, Midpoint & Y-Axis Cut",
      tag: {
        mr: "पान ३ • रेषाखंड विभाजन (m:n), मध्यबिंदू व अक्ष विभाजन (5.2)",
        semi: "Page 3 • Section Formula (m:n), Midpoint & Axis Cuts",
        en: "Page 3 • Section Formula & Midpoint Formula",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur cross-multiplying m with x2 and n with x1 in section formula",
      cutoutSide: "left",
      caption: {
        mr: "जर बिंदू P रेषाखंड AB चे m : n गुणोत्तरात विभाजन करत असेल, तर P चे निर्देशक = ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)) असतात — येथे नेहमी 'तिरका गुणाकार' (m × B आणि n × A) होतो! तर m = n असताना साधे मध्यबिंदू सूत्र ((x₁+x₂)/2, (y₁+y₂)/2) मिळते.",
        semi: "Section Formula weights each end by the OPPOSITE ratio piece: P = ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n))! Setting m = n gives the Midpoint average ((x₁+x₂)/2, (y₁+y₂)/2). To find ratio m : n cleanly (Ex 3, Set 5 Q4), write ONLY x = (mx₂+nx₁)/(m+n)!",
        en: "Section Formula cross-multiplies opposite coordinates: (mx₂+nx₁)/(m+n). Equal halves give the Midpoint formula, and setting x=0 or y=0 finds axis division ratios cleanly!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "विभाजन सूत्र विसरू नये म्हणून माझा 'क्रॉस-बटरफ्लाय नियम': A ते P चा भाग 'm' हा उजव्या टोकाच्या B(x₂) शी गुणायचा, आणि P ते B चा भाग 'n' हा डाव्या टोकाच्या A(x₁) शी!",
            semi: "Never invert m and n! Imagine a butterfly cross: left segment ratio m multiplies the RIGHT endpoint (x₂, y₂), while right segment ratio n multiplies the LEFT endpoint (x₁, y₁)!",
            en: "Cross-multiply cleanly: left ratio part m multiplies right endpoint B(x₂, y₂), and right ratio part n multiplies left endpoint A(x₁, y₁)!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान १२२ संकीर्ण ५ प्रश्न ४ ('रेख AB चे Y-अक्षाने कोणत्या गुणोत्तरात विभाजन होते?') तर एका सेकंदात सुटतो! Y-अक्षावर प्रत्येक बिंदूचा x = 0 असतो — तेव्हढा x-अंश शून्य (mx₂ + nx₁ = 0) घेतला की थेट m : n मिळते!",
            semi: "Watch that Set 5 Q4 speed trick! Y-axis ALWAYS has x = 0! Just set numerator mx₂ + nx₁ = 0 and solve m : n in two lines — you don't even need y!",
            en: "In Set 5 Q4, any intersection with the Y-axis has x = 0, so setting mx₂ + nx₁ = 0 gives the ratio m : n in two lines!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १२२ संकीर्ण ५ Q4 • A(3, 8) व B(−9, 3) चे Y-अक्षाकडून विभाजन गुणोत्तर",
          semi: "Textbook p. 122 Set 5 Q4 • Ratio Where Y-Axis Cuts Segment AB",
          en: "Textbook p. 122 Set 5 Q4 • Fast Ratio Calculation Using x = 0",
        },
        steps: [
          {
            hint: {
              mr: "समजा Y-अक्षावरील बिंदू P(0, y) हा रेख AB चे m : n मध्ये विभाजन करतो; विभाजन सूत्रात x = 0 ठेवा:",
              semi: "Y-axis point has x = 0, so substitute x = 0, x₁ = 3, x₂ = −9 into Section Formula:",
              en: "Substitute x = 0 into the x-coordinate of Section Formula:",
            },
            latex: String.raw`0 = \frac{m(-9) + n(3)}{m + n} \implies -9m + 3n = 0`,
          },
          {
            hint: {
              mr: "पक्षांतर करून गुणोत्तर m / n काढा (जर X-अक्षाचे विभाजन विचारले तर y = 0 ठेवा!):",
              semi: "Rearrange 9m = 3n to get simplified ratio m : n = 1 : 3:",
              en: "Solve for simplified ratio m : n:",
            },
            latex: String.raw`9m = 3n \implies \frac{m}{n} = \frac{3}{9} = \frac{1}{3} \implies 1 : 3`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा (PS 5.2 Q5 & Set 5 Q4): जेव्हा 'Y-अक्ष' विभाजन विचारतात तेव्हा x = 0 घ्यायचा, आणि 'X-अक्ष' विचारतात तेव्हा y = 0! तसेच PS 5.2 Q4 ('P हे केंद्र व AB व्यास') मध्ये P हे मधले मध्यबिंदू आहे, टोक नाही — त्यामुळे −2 = (2 + x)/2 मांडा.",
        semi: "Exam Trap: X-axis cuts use y = 0, Y-axis cuts use x = 0! And in circle diameter problems (PS 5.2 Q4), remember centre P(−2, 0) is the MIDPOINT between A and B — don't average P and A to find B!",
        en: "Exam Trap: Don't mix up centre/midpoint with an endpoint in PS 5.2 Q4 — put P(-2, 0) on the LEFT of Midpoint Formula, not inside (x₁+x₂)/2!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: विभाजन स्लायडर व मध्यबिंदू सराव (5.2)",
          semi: "Open M2 3D: m:n Divider & PS 5.2 Solutions",
          en: "Open M2 3D: Section & Midpoint Lab",
        },
        href: "/books/geometry/coordinate-geometry/section-centroid/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ३ • सरावसंच 5.2 Q4",
          semi: "Quick Check 3 • PS 5.2 Q4",
          en: "Quick Check 3 • Reverse Midpoint (Circle Diameter)",
        },
        prompt: {
          mr: "P(−2, 0) हे वर्तुळाचे केंद्र असून रेख AB हा व्यास आहे. जर A चे निर्देशक (2, −3) असतील, तर बिंदू B चे निर्देशक किती?",
          semi: "Centre P(−2, 0) is the midpoint of diameter AB with A(2, −3) (PS 5.2 Q4). Find B(x, y)!",
          en: "Centre P(-2, 0) bisects diameter AB with A(2, -3). Find coordinates of B.",
        },
        equationLatex: String.raw`\frac{2 + x}{2} = -2, \qquad \frac{-3 + y}{2} = 0`,
        options: [
          {
            id: "a",
            label: "B(-6, 3)",
            correct: true,
            feedback: {
              mr: "अचूक! 2 + x = −4 ⇒ x = −6 आणि −3 + y = 0 ⇒ y = 3 ⇒ B(−6, 3)!",
              semi: "Spot on! 2 + x = −4 gives x = −6, and −3 + y = 0 gives y = 3 → B(−6, 3)!",
              en: "Exact! Solving (2+x)/2 = -2 and (-3+y)/2 = 0 gives B(-6, 3)!",
            },
          },
          {
            id: "b",
            label: "B(0, -1.5)",
            correct: false,
            feedback: {
              mr: "तुम्ही A आणि P चाच मध्यबिंदू काढलात! पण केंद्र P हे A आणि B च्या मध्ये आहे (P = Midpoint), B टोकाला आहे.",
              semi: "Trap! You averaged A and P — P is already the MIDPOINT! Double P and subtract A: 2(−2, 0) − (2, −3) = (−6, 3)!",
              en: "Don't take the midpoint of A and P! Use B = 2P − A = (-6, 3).",
            },
          },
          {
            id: "c",
            label: "B(-2, 3)",
            correct: false,
            feedback: {
              mr: "x काढताना 2 × (−2) = −4 होते, आणि −4 − 2 = −6 (फक्त −2 नाही)!",
              semi: "Careful on x: 2 × (−2) − 2 = −4 − 2 = −6 → B(−6, 3)!",
              en: "Check x: (2 + x)/2 = -2 gives 2 + x = -4 ⇒ x = -6.",
            },
          },
        ],
      },
    },
    {
      id: "geom5-p4",
      pageNumber: 4,
      topicShort: "Centroid & Split",
      bookRef: "pp. 111–117, 123 • Centroid G & 3/4/5 Parts",
      tag: {
        mr: "पान ४ • मध्यगासंपात बिंदू G व त्रिभाजन / ४-५ समान भाग (5.2)",
        semi: "Page 4 • Centroid Formula G & Equal-Parts Shortcuts (Q10–Q12)",
        en: "Page 4 • Centroid G, Trisection & Multi-Part Splits",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia finding triangle centroid G and equal divisions",
      cutoutSide: "right",
      caption: {
        mr: "त्रिकोणाचा मध्यगासंपात बिंदू G हा मध्यगेचे 2:1 विभाजन करतो, म्हणून G चे निर्देशक तिन्ही शिरोबिंदूंची सरासरी असते: G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)! तर '४ समान भाग' (PS 5.2 Q11) करायला विभाजन सूत्र न लावता ३ वेळा फक्त मध्यबिंदू सूत्र वापरा!",
        semi: "Centroid G divides every median in 2 : 1, simplifying to the pure 3-vertex average: G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)! Bonus speed hack: 'Divide into 4 equal parts' (Q11) needs ZERO m:n formula — just take 3 consecutive Midpoints (M of AB, then M of AM & MB)!",
        en: "Centroid G is the simple average of all three vertices ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3). Use 3 Midpoints for 4 equal parts (Q11), and 1:2 / 2:1 for trisection!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान १२३ संकीर्ण ५ प्रश्न १४★ ('जर D, E, F हे △ABC च्या बाजूंचे मध्यबिंदू असतील तर △ABC चा मध्यगासंपात G काढा') मध्ये ६ समीकरणे सोडवत बसण्यापेक्षा कोणती सोपी ट्रिक आहे?",
            semi: "Wait — what about Set 5 Q14★ where D(-7,6), E(8,5), F(2,-2) are side MIDPOINTS of △ABC? Do we really need 6 equations to find A, B, C before finding Centroid G?!",
            en: "In Set 5 Q14★, D, E, F are midpoints of the sides of △ABC — is there a faster way than solving 6 equations for A, B, C?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "सुवर्ण गुणधर्म सिया! कोणत्याही △ABC व त्याच्या मध्यबिंदूंपासून बनलेल्या △DEF चा मध्यगासंपात G हा नेहमी एकच असतो! कारण मध्यबिंदूंच्या निर्देशकांची बेरीज (x₁+x₂)/2 + ... ही सरळ x₁+x₂+x₃ देते — म्हणून थेट D, E, F वरूनच G काढा!",
            semi: "Golden Geometry shortcut! Centroid of △ABC and Centroid of its midpoint triangle △DEF are ALWAYS IDENTICAL! Average D, E, F directly: ((-7+8+2)/3, (6+5-2)/3) = (1, 3) in 10 seconds! (Verify both ways in full Board proof if 3–4M!)",
            en: "Magic property: Centroid of △ABC equals Centroid of midpoint △DEF! Just average D, E, F directly (still show midpoint equations neatly in 3–4M exam proofs!).",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ११६ सरावसंच 5.2 Q9 • मध्यगासंपात G(1, 5) वरून अज्ञात h व k",
          semi: "Textbook p. 116 PS 5.2 Q9 • Finding Unknown Vertex Values h & k",
          en: "Textbook p. 116 PS 5.2 Q9 • Reverse Centroid Calculation",
        },
        steps: [
          {
            hint: {
              mr: "A(h, −6), B(2, 3), C(−6, k) व G(1, 5) दिले आहे; मध्यगासंपात सूत्राचा x-भाग सोडवा:",
              semi: "Set x-average of A, B, C equal to G_x = 1:",
              en: "Apply Centroid Formula to find h:",
            },
            latex: String.raw`\frac{h + 2 + (-6)}{3} = 1 \implies h - 4 = 3 \implies h = 7`,
          },
          {
            hint: {
              mr: "आता y-सरासरी G_y = 5 शी बरोबर करून k मिळवा:",
              semi: "Set y-average equal to G_y = 5:",
              en: "Solve y-coordinate equation for k:",
            },
            latex: String.raw`\frac{-6 + 3 + k}{3} = 5 \implies k - 3 = 15 \implies k = 18`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 5.2 Q10 ('त्रिभाजन बिंदू') मध्ये फक्त १ बिंदू काढून थांबू नका — त्रिभाजनात नेहमी दोन बिंदू P (1:2) आणि Q (2:1) असतात! Q काढण्यासाठी १:२ लावून मिळालेल्या P आणि B चा सरळ 'मध्यबिंदू' काढा, खूप वेगवान होते.",
        semi: "Exam Trap: 'Points of Trisection' (Ex 4 p. 114, PS 5.2 Q10) ALWAYS asks for TWO points: P (1:2) and Q (2:1)! Pro tip: once you get P, Q is simply the MIDPOINT of P and B!",
        en: "Exam Trap: Trisection always yields TWO points (P at 1:2, Q at 2:1); after finding P, find Q fastest as the Midpoint of PB!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: मध्यगासंपात G व त्रिभाजन/५-भाग सराव",
          semi: "Open M2 3D: Centroid & Multi-Split Visualizer",
          en: "Open M2 3D: Centroid & Division Lab",
        },
        href: "/books/geometry/coordinate-geometry/section-centroid/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ४ • संकीर्ण ५ Q14★",
          semi: "Quick Check 4 • Problem Set 5 Q14★",
          en: "Quick Check 4 • Midpoint Triangle Centroid",
        },
        prompt: {
          mr: "जर D(−7, 6), E(8, 5), F(2, −2) हे △ABC च्या बाजूंचे मध्यबिंदू असतील, तर △ABC च्या मध्यगासंपात बिंदूचे (Centroid G) निर्देशक किती?",
          semi: "D(−7, 6), E(8, 5), F(2, −2) are midpoints of sides of △ABC (Set 5 Q14★). Find Centroid G of △ABC!",
          en: "D(-7, 6), E(8, 5), F(2, -2) are side midpoints of △ABC. Find Centroid G.",
        },
        equationLatex: String.raw`G_{\triangle ABC} = G_{\triangle DEF} = \left(\frac{-7 + 8 + 2}{3},\;\frac{6 + 5 - 2}{3}\right)`,
        options: [
          {
            id: "a",
            label: "(1, 3)",
            correct: true,
            feedback: {
              mr: "अफलातून! (-7+8+2)/3 = 3/3 = 1 आणि (6+5-2)/3 = 9/3 = 3 ⇒ G(1, 3)!",
              semi: "Spot on! Sum x = 3 → 3/3 = 1, sum y = 9 → 9/3 = 3 ⇒ Centroid G(1, 3)!",
              en: "Exact! Averaging D, E, F directly gives (3/3, 9/3) = (1, 3)!",
            },
          },
          {
            id: "b",
            label: "(3, 9)",
            correct: false,
            feedback: {
              mr: "तुम्ही बेरीज करून 3 ने भागायला विसरलात! (3/3, 9/3) = (1, 3) येते.",
              semi: "Don't forget dividing by 3! (3 ÷ 3, 9 ÷ 3) = (1, 3)!",
              en: "Divide sums by 3: (3/3, 9/3) = (1, 3).",
            },
          },
          {
            id: "c",
            label: "(1.5, 4.5)",
            correct: false,
            feedback: {
              mr: "त्रिकोणाचा मध्यगासंपात ३ बिंदूंचा असतो, म्हणून 2 ने नाही तर 3 ने भागा → (1, 3)!",
              semi: "Centroid divides sum by 3 (three vertices), not by 2 → (1, 3)!",
              en: "Divide by 3 (not 2) for Centroid: (1, 3).",
            },
          },
        ],
      },
    },
    {
      id: "geom5-p5",
      pageNumber: 5,
      topicShort: "Slope & tan θ",
      bookRef: "pp. 116–121 • Slope m = (y₂−y₁)/(x₂−x₁) = tan θ",
      tag: {
        mr: "पान ५ • रेषेचा चढ (Slope = tan θ), धन/ऋण कोन व अक्ष चढ (5.3)",
        semi: "Page 5 • Slope m = tan θ, Axis Rules & Unknown k",
        en: "Page 5 • Slope of a Line & Angle Relationship",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur checking matching y2-y1 and x2-x1 order in slope formula",
      cutoutSide: "left",
      caption: {
        mr: "एकाच सरळ रेषेवरील कोणत्याही दोन बिंदूंसाठी (y₂ − y₁) ÷ (x₂ − x₁) हा उतार स्थिर असतो — त्यालाच चढ (Slope, m) किंवा tan θ म्हणतात! X-अक्ष व आडव्या रेषांचा चढ 0 असतो, तर Y-अक्ष व उभ्या रेषांचा (90°, x₂ = x₁) चढ ठरविता येत नाही!",
        semi: "On any straight line, m = (y₂ − y₁)/(x₂ − x₁) = tan θ is constant everywhere! Acute θ → positive slope; Obtuse θ → negative slope; Horizontal lines (∥ X-axis) → slope 0; Vertical lines (∥ Y-axis, 90°) → slope CANNOT be determined (division by 0)!",
        en: "Slope m = (y₂−y₁)/(x₂−x₁) equals tan θ with the positive X-axis. Horizontal lines have slope 0; vertical lines (90°) have an undefined slope.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "अतिशय महत्त्वाची सावधगिरी: चढ काढताना नेहमी 'y चा फरक अंशस्थानी (वर)' आणि 'x चा फरक छेदस्थानी (खाली)' ठेवा — तसंच दोन्ही ठिकाणी क्रम (2 − 1) एकसारखाच ठेवा!",
            semi: "Top exam rule for Slope: ALWAYS put RISE (y₂ − y₁) on TOP and RUN (x₂ − x₁) on BOTTOM — and use the exact SAME point order (point 2 minus point 1) in both!",
            en: "Always keep y-change on TOP and x-change on BOTTOM, matching the subtraction order (y₂−y₁)/(x₂−x₁) strictly!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "पाहूया PS 5.3 Q2(6): T(0, -3) आणि S(0, 4) यामध्ये x₂ − x₁ = 0 − 0 = 0 मिळतो — म्हणजे ही Y-अक्षावरची उभी रेषा असल्याने हिचा चढ 'ठरविता येत नाही' (Not determined)!",
            semi: "Look at PS 5.3 Q2(6): T(0, −3) and S(0, 4) both have x = 0 ⇒ denominator x₂ − x₁ = 0 ⇒ Slope CANNOT be determined (just like θ = 90°, tan 90° undefined)!",
            en: "Look at PS 5.3 Q2(6) T(0, -3), S(0, 4): x₂ − x₁ = 0 makes denominator zero, so its slope cannot be determined!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १२० उदाहरण (३) • चढ m = 2/7 दिल्यावर अज्ञात k काढणे",
          semi: "Textbook p. 120 Ex (3) • Finding Unknown k When Slope = 2/7",
          en: "Textbook p. 120 Ex (3) • Solving k from Given Slope 2/7",
        },
        steps: [
          {
            hint: {
              mr: "P(k, 0) आणि Q(−3, −2) चा चढ सूत्रानुसार मांडून 2/7 शी बरोबर करा:",
              semi: "Set slope formula for P(k, 0) and Q(−3, −2) equal to 2/7:",
              en: "Equate slope(PQ) to 2/7:",
            },
            latex: String.raw`\frac{-2 - 0}{-3 - k} = \frac{2}{7} \implies \frac{-2}{-3 - k} = \frac{2}{7}`,
          },
          {
            hint: {
              mr: "तिरका गुणाकार करा (अथवा दोन्ही अंश −2 आणि 2 पाहून −3 − k = −7 घ्या):",
              semi: "Cross-multiply 2(−3 − k) = −14 cleanly to isolate k:",
              en: "Solve for k:",
            },
            latex: String.raw`-14 = 2(-3 - k) \implies -7 = -3 - k \implies k = 4`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: मुले चुकून सूत्र उलटे (x₂ − x₁) ÷ (y₂ − y₁) लिहितात किंवा वर y₂ − y₁ आणि खाली x₁ − x₂ घेतात, ज्यामुळे उत्तराचे +/− चिन्ह उलटे होते! नेहमी (y चा बदल ÷ x चा बदल) एकाच क्रमाने घ्या.",
        semi: "Exam Trap: Writing Δx / Δy upside down or mixing (y₂ − y₁) / (x₁ − x₂) flips the sign! And remember horizontal slope is 0 (a valid number), while vertical slope is 'Cannot be determined' (never write 0 for 90°!).",
        en: "Exam Trap: Never invert slope as Δx/Δy, never flip subtraction order between top and bottom, and never call 90° slope zero (it is undefined!).",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: रेषेचा चढ, tan θ व अक्ष सिम्युलेटर (5.3)",
          semi: "Open M3 3D: Interactive Slope & θ Explorer",
          en: "Open M3 3D: Slope of a Line Lab",
        },
        href: "/books/geometry/coordinate-geometry/slope-of-line/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ५ • संकीर्ण ५ Q1(4)",
          semi: "Quick Check 5 • Problem Set 5 Q1(4)",
          en: "Quick Check 5 • Slope From Angle 30°",
        },
        prompt: {
          mr: "एका रेषेने X-अक्षाच्या धन दिशेशी 30° चा कोन केला आहे, तर त्या रेषेचा चढ (Slope) किती?",
          semi: "A line makes angle 30° with the positive X-axis (Set 5 Q1(4)). What is its slope?",
          en: "Find the slope of a line making 30° with the positive direction of X-axis.",
        },
        equationLatex: String.raw`m = \tan 30^\circ = \;?`,
        options: [
          {
            id: "a",
            label: "1 / √3",
            correct: true,
            feedback: {
              mr: "बरोबर! m = tan 30° = 1/√3 (आणि 60° साठी √3, 45° साठी 1 असते)!",
              semi: "Spot on! m = tan 30° = 1/√3 (while 45° gives 1 and 60° gives √3)!",
              en: "Exact! Slope m = tan 30° = 1/√3!",
            },
          },
          {
            id: "b",
            label: "√3 / 2",
            correct: false,
            feedback: {
              mr: "√3/2 ही cos 30° (किंवा sin 60°) ची किंमत आहे! चढ सूत्र नेहमी m = tan θ असते → tan 30° = 1/√3.",
              semi: "√3/2 is cos 30° / sin 60°! Slope is ALWAYS tan θ → tan 30° = 1/√3.",
              en: "Slope uses tan θ, not sin or cos! tan 30° = 1/√3.",
            },
          },
          {
            id: "c",
            label: "√3",
            correct: false,
            feedback: {
              mr: "√3 हा 60° चा चढ (tan 60°) आहे! 30° साठी tan 30° = 1/√3 मिळतो.",
              semi: "√3 is tan 60°! For 30°, tan 30° = 1/√3.",
              en: "√3 is for 60°! tan 30° = 1/√3.",
            },
          },
        ],
      },
    },
    {
      id: "geom5-p6",
      pageNumber: 6,
      topicShort: "Slope Speed",
      bookRef: "pp. 120–122 • Parallel Slopes & Collinearity",
      tag: {
        mr: "पान ६ • समांतर रेषांचे चढ व एकरेषीयतेची १०-सेकंद कसोटी",
        semi: "Page 6 • Parallel Lines (m₁ = m₂) & Fast Collinearity",
        en: "Page 6 • Using Slope for Parallel Lines & Collinearity",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia proving collinearity and parallelograms fast via slope equality",
      cutoutSide: "right",
      caption: {
        mr: "जेव्हा प्रश्न 'बिंदू एकरेषीय (Collinear) आहेत का?' असा येतो आणि कोणतेही सूत्र सांगितलेले नसेल, तेव्हा ३ अंतरे + वर्गमूळे काढण्यापेक्षा चढ पद्धत वापरा! जर चढ(AB) = चढ(BC) असेल (आणि B सामाईक), तर A, B, C क्षणात एकरेषीय ठरतात; तसेच दोन समांतर रेषांचे चढ नेहमी समान (m₁ = m₂) असतात!",
        semi: "Want the fastest Collinearity check in Set 5 Q2 & PS 5.3 Q3? Compare Slope(AB) vs Slope(BC)! Equal slopes sharing B = COLLINEAR in 15 seconds (no messy square roots!). Similarly, lines are PARALLEL iff m₁ = m₂ (PS 5.3 Q8, Ex 4)!",
        en: "Equal slopes sharing a vertex prove Collinearity in seconds; equal slopes of two separate lines prove Parallelism (m₁ = m₂)!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "वाह मयूर! म्हणजे पान १२१ उदाहरण (४) मध्ये समांतरभुज चौकोन □ABCD दाखवताना ६ अंतरे मोजण्याऐवजी फक्त AB ∥ CD (m_AB = m_CD) आणि BC ∥ DA (m_BC = m_DA) दाखवून पूर्ण मार्क मिळतात ना?",
            semi: "Look at p. 121 Ex (4) & PS 5.3 Q5: to prove □ABCD is a parallelogram, checking m(AB) = m(CD) and m(BC) = m(DA) proves BOTH opposite pairs parallel in half the time!",
            en: "Yes! Proving a parallelogram via slopes (m_AB = m_CD and m_BC = m_DA) is twice as fast as computing four distance roots!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "हो, अगदी बरोबर! फक्त एक ओळ लक्षात ठेव: 'एकरेषीयता दाखवताना रेख PQ व रेख QR चा चढ समान आहे आणि बिंदू Q हा दोन्ही रेषांवर सामाईक आहे' — ही एक ओळ लिहिली तरच तर्क पूर्ण होतो!",
            semi: "And ALWAYS write that 1 crucial sentence in Collinearity proofs (p. 120 Ex 2): 'Slope(PQ) = Slope(QR) AND point Q is common to both lines ⇒ P, Q, R are collinear' (otherwise they'd just be parallel)!",
            en: "Always include 'Point Q is common to lines PQ and QR' when concluding collinearity from equal slopes!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १२२ सरावसंच 5.3 Q8 • समांतर रेषा PQ ∥ RS वरून अज्ञात k",
          semi: "Textbook p. 122 PS 5.3 Q8 • Solving k Using Parallel Line Slopes",
          en: "Textbook p. 122 PS 5.3 Q8 • Equal Slopes of Parallel Lines",
        },
        steps: [
          {
            hint: {
              mr: "P(2, 4), Q(3, 6) चा चढ व R(3, 1), S(5, k) चा चढ वेगवेगळा मांडा:",
              semi: "Compute Slope(PQ) and write Slope(RS) in terms of k:",
              en: "Find Slope(PQ) and express Slope(RS):",
            },
            latex: String.raw`m_{PQ} = \frac{6 - 4}{3 - 2} = \frac{2}{1} = 2, \qquad m_{RS} = \frac{k - 1}{5 - 3} = \frac{k - 1}{2}`,
          },
          {
            hint: {
              mr: "PQ ∥ RS दिलेले असल्याने दोन्ही चढ समान करा (m_PQ = m_RS):",
              semi: "Since PQ ∥ RS, equate their slopes and solve for k:",
              en: "Equate m_PQ = m_RS to solve for k:",
            },
            latex: String.raw`\frac{k - 1}{2} = 2 \implies k - 1 = 4 \implies k = 5`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 5.3 Q3(3) मध्ये L(2, 5), M(3, 3), N(5, 1) पाहून काही मुले वेगवान वजाबाकीने दोनही −2 मानतात! प्रत्यक्षात LM मध्ये −2/1 = −2, पण MN मध्ये (1 − 3)/(5 − 3) = −2/2 = −1 येतो! त्यामुळे L, M, N एकरेषीय नाहीत.",
        semi: "Exam Trap (PS 5.3 Q3(3)): Don't compare ONLY numerators! In L(2,5), M(3,3), N(5,1), dy is -2 for both, BUT dx is 1 vs 2 — giving slopes −2 and −1, so NOT collinear!",
        en: "Exam Trap: Always reduce the full fraction (y₂−y₁)/(x₂−x₁) cleanly before claiming equal slopes!",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: समांतर चढ व एकरेषीयता PS 5.3 सर्व प्रश्न",
          semi: "Open M3 3D: Parallel Slopes & PS 5.3",
          en: "Open M3 3D: Slope Speed Checks (Set 5.3)",
        },
        href: "/books/geometry/coordinate-geometry/slope-of-line/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ६ • सरावसंच 5.3 Q3(3)",
          semi: "Quick Check 6 • PS 5.3 Q3(3)",
          en: "Quick Check 6 • Collinearity Test via Slopes",
        },
        prompt: {
          mr: "दिलेले बिंदू L(2, 5), M(3, 3) आणि N(5, 1) हे एकरेषीय (Collinear) आहेत का? चढ तपासून सांगा.",
          semi: "Are points L(2, 5), M(3, 3), N(5, 1) collinear (PS 5.3 Q3(3))?",
          en: "Determine whether L(2, 5), M(3, 3), N(5, 1) are collinear.",
        },
        equationLatex: String.raw`m_{LM} = \frac{3 - 5}{3 - 2},\qquad m_{MN} = \frac{1 - 3}{5 - 3}`,
        options: [
          {
            id: "a",
            label: "Not collinear (−2 ≠ −1)",
            correct: true,
            feedback: {
              mr: "अचूक! m(LM) = −2 आणि m(MN) = −2/2 = −1 हे समान नाहीत, म्हणून बिंदू एकरेषीय नाहीत!",
              semi: "Spot on! Slope(LM) = −2 while Slope(MN) = −1 ⇒ −2 ≠ −1 ⇒ Not collinear!",
              en: "Exact! Slope(LM) = −2 and Slope(MN) = −1 are unequal, so not collinear!",
            },
          },
          {
            id: "b",
            label: "Collinear (both slopes = −2)",
            correct: false,
            feedback: {
              mr: "सापळा! MN च्या छेदात 5 − 3 = 2 आहे (1 नाही), म्हणून m(MN) = −2/2 = −1 येतो!",
              semi: "Watch the denominator of MN: 5 − 3 = 2 ⇒ −2/2 = −1 (not −2) ⇒ Not collinear!",
              en: "Slope(MN) = (1 − 3)/(5 − 3) = −2/2 = −1, NOT −2!",
            },
          },
          {
            id: "c",
            label: "Collinear (both slopes = −1)",
            correct: false,
            feedback: {
              mr: "LM चा चढ तपासा: (3 − 5)/(3 − 2) = −2/1 = −2 (म्हणून −2 ≠ −1).",
              semi: "Check Slope(LM): (3 − 5)/(3 − 2) = −2/1 = −2 (differs from −1) ⇒ Not collinear.",
              en: "Slope(LM) = −2/1 = −2 ≠ −1, so they are NOT collinear.",
            },
          },
        ],
      },
    },
    {
      id: "geom5-p7",
      pageNumber: 7,
      topicShort: "Set 5 Stars★",
      bookRef: "pp. 122–123 • 5 Parts (Q19★), Quads (Q18★, Q21★)",
      tag: {
        mr: "पान ७ • संकीर्ण ५ मधील स्टार प्रश्न (Q18★, Q19★, Q21★)",
        semi: "Page 7 • Problem Set 5 Star Questions (Q18★, Q19★, Q21★)",
        en: "Page 7 • Problem Set 5 Challenging Board Masterclass",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur walking 5 equal step intervals between Q(12,14) and S(4,18)",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia reviewing Set 5 Q18 parallelogram and Q21 three vertices",
      caption: {
        mr: "संकीर्ण ५ मधले ३ स्टार प्रश्न सर्वात जास्त गुण देतात: (१) Q19★ ('५ समान भाग' मध्ये A–P–Q–R–S–B असता Q(12,14) व S(4,18) मधला R हा मध्यबिंदू ⇒ समान पाऊल चालत एका मिनिटात A, P, R, B मिळतात!); (२) Q21★ (३ शिरोबिंदू A, B, C दिले तर तीन वेगळ्या क्रमाने D च्या ३ जोड्या मिळतात!).",
        semi: "Three Problem Set 5 HOTS tricks save huge time: (1) Q19★ (5 equal parts A–P–Q–R–S–B from Q(12,14) & S(4,18)): take Midpoint R = (8,16), spot uniform step (-4, +2), and step cleanly to A, P, B! (2) Q21★: without fixed vertex order, 4th vertex D has 3 valid pairs (A+C−B, A+B−C, B+C−A)!",
        en: "Master Set 5 HOTS: Q19★ uses uniform step intervals around midpoint R, Q21★ gives 3 possible D vertices when serial order isn't fixed, and Q18★ verifies □ABCD via both slopes & diagonals!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान १२३ Q21★ सारखा समांतरभुज चौकोनाचा चौथा शिरोबिंदू विचारलेला असला आणि क्रम पक्का (ABCD) दिलेला असेल, तर एकच थेट सूत्र काम करते: कर्णांचे मध्यबिंदू समान ⇒ D = (x_A + x_C − x_B, y_A + y_C − y_B)!",
            semi: "And whenever serial order □ABCD IS fixed (e.g. find D given A, B, C), diagonals bisect each other ⇒ D = A + C − B (since Midpoint AC = Midpoint BD) in 5 seconds!",
            en: "When vertex order ABCD is specified, Midpoint(AC) = Midpoint(BD) gives D = A + C − B directly!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पण Q21★ मध्ये फक्त 'समांतरभुज चौकोनाचे तीन शिरोबिंदू' म्हटले आहे (क्रम दिलेला नाही!) — म्हणून ३ शक्यता: D = A+C−B = (7, 6), D = A+B−C = (3, 6), आणि D = B+C−A = (-1, -10)! संकीर्ण ५ मधील सर्व ★ प्रश्न पूर्ण सरावासाठी M4 मध्ये आहेत.",
            semi: "Right! Whereas Q21★ omits order ('three vertices'), yielding all 3 solutions: (7, 6), (3, 6), and (-1, -10)! All complete step-by-step proofs sit ready in M4!",
            en: "Because Q21★ doesn't fix vertex order, pairing AC, AB, or BC as the opposite diagonal yields all 3 answers: (7, 6), (3, 6), and (-1, -10)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १२३ संकीर्ण ५ Q19★ • ५ समान भाग (A–P–Q–R–S–B) समान स्टेप रीत",
          semi: "Textbook p. 123 Set 5 Q19★ • Stepping Uniformly Across 5 Equal Parts",
          en: "Textbook p. 123 Set 5 Q19★ • Fast Midpoint-Step Method",
        },
        steps: [
          {
            hint: {
              mr: "Q(12, 14) आणि S(4, 18) च्या अगदी मध्ये R आहे (मध्यबिंदू सूत्र), म्हणून प्रत्येक पावलाचा फरक काढा:",
              semi: "R is midpoint of Q(12, 14) and S(4, 18); find uniform single-step change (Δx, Δy):",
              en: "Find midpoint R of QS and the constant 1-step vector Δ:",
            },
            latex: String.raw`R = \left(\frac{12+4}{2},\;\frac{14+18}{2}\right) = (8, 16) \implies \text{Step } Q\!\to\! R = (-4, +2)`,
          },
          {
            hint: {
              mr: "Q मधून मागे (−(−4, +2)) जात P व A, आणि S मधून पुढे (+(−4, +2)) जात B मिळवा:",
              semi: "Step backward from Q to get P & A, and 1 step forward from S to get B:",
              en: "Recover P, A, and B cleanly:",
            },
            latex: String.raw`P(16, 12),\qquad A(20, 10),\qquad B(4-4,\; 18+2) = (0, 20)`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा (Set 5 Q18★): A(−4, −2), B(−3, −7), C(3, −2), D(2, 3) मध्ये समोरासमोरच्या बाजूंचे चढ समान (AB ∥ CD आणि BC ∥ DA) येतात, पण बाजू समान नाहीत (√26 ≠ √61) आणि कर्ण असमान (7 ≠ 5√5) आहेत — म्हणून तो 'समांतरभुज चौकोन' आहे, समभुज किंवा आयत नाही!",
        semi: "Exam Trap (Set 5 Q18★): Opposite sides match (√26 and √61) and are parallel, BUT adjacent sides aren't equal and diagonals differ (7 ≠ 5√5) — so classify it strictly as a Parallelogram (not Rhombus or Rectangle)!",
        en: "Exam Trap: In Set 5 Q18★, adjacent sides differ (√26 vs √61) and diagonals differ (7 vs √125), making □ABCD specifically a Parallelogram!",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: संपूर्ण संकीर्ण प्रश्नसंग्रह ५ (Q1–Q22★)",
          semi: "Open M4 3D: Complete Problem Set 5 (Q1–22★)",
          en: "Open M4 3D: Problem Set 5 Full Archive",
        },
        href: "/books/geometry/coordinate-geometry/problem-set-5/",
      },
      mission: {
        badge: {
          mr: "फायनल चेक • संकीर्ण ५ Q18★",
          semi: "Final Check • Problem Set 5 Q18★",
          en: "Final Check • Classify □ABCD (Set 5 Q18★)",
        },
        prompt: {
          mr: "A(−4, −2), B(−3, −7), C(3, −2), D(2, 3) या बिंदूंना अनुक्रमे जोडल्यास तयार होणारा □ABCD हा कोणत्या प्रकारचा चौकोन आहे?",
          semi: "Points A(−4, −2), B(−3, −7), C(3, −2), D(2, 3) are joined in order (Set 5 Q18★). Identify □ABCD!",
          en: "Classify □ABCD with serial vertices A(-4,-2), B(-3,-7), C(3,-2), D(2,3).",
        },
        equationLatex: String.raw`AB = CD = \sqrt{26},\; BC = DA = \sqrt{61},\; AC = 7 \neq BD = 5\sqrt{5}`,
        options: [
          {
            id: "a",
            label: "Parallelogram (समांतरभुज चौकोन)",
            correct: true,
            feedback: {
              mr: "एकदम अचूक! समोरासमोरच्या बाजू समान (√26 व √61) व कर्ण असमान (7 ≠ 5√5) ⇒ समांतरभुज चौकोन!",
              semi: "Spot on! Equal opposite pairs (√26 & √61) with unequal diagonals (7 ≠ 5√5) ⇒ Parallelogram!",
              en: "Exact! Equal opposite sides with unequal adjacent sides and diagonals prove Parallelogram!",
            },
          },
          {
            id: "b",
            label: "Rhombus (समभुज चौकोन)",
            correct: false,
            feedback: {
              mr: "समभुज चौकोनाच्या सर्व ४ बाजू समान लागतात — येथे लगतच्या बाजू √26 ≠ √61 वेगळ्या आहेत!",
              semi: "Rhombus needs ALL 4 sides equal, whereas √26 ≠ √61 ⇒ Parallelogram!",
              en: "Adjacent sides are unequal (√26 ≠ √61), so it is a Parallelogram (not a Rhombus).",
            },
          },
          {
            id: "c",
            label: "Rectangle (आयत)",
            correct: false,
            feedback: {
              mr: "आयताचे दोन्ही कर्ण समान असावे लागतात, पण येथे AC = 7 आणि BD = 5√5 असमान आहेत ⇒ समांतरभुज!",
              semi: "A Rectangle MUST have equal diagonals (here AC = 7 ≠ BD = 5√5) ⇒ Parallelogram!",
              en: "Rectangles require equal diagonals; here AC = 7 ≠ BD = √125 ⇒ Parallelogram.",
            },
          },
        ],
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "दोन बिंदू अंतर, समदूर (x, 0)/(0, y), परिकेंद्र व चौकोन प्रकार (5.1)",
        semi: "Point Distance, Axis Locus & Side/Diagonal Shapes (5.1)",
        en: "Distance, Equidistant Locus & Shape Proof (Set 5.1)",
      },
      method: {
        mr: "√[(x₂−x₁)²+(y₂−y₁)²]; समदूरसाठी वर्ग करा → M1",
        semi: "√[(x₂−x₁)²+(y₂−y₁)²]; square PM²=PN² → M1",
        en: "Distance Formula (+ check diagonals!) → M1 3D",
      },
      href: "/books/geometry/coordinate-geometry/distance-formula/",
    },
    {
      situation: {
        mr: "m:n विभाजन, मध्यबिंदू, त्रिभाजन, ४–५ भाग व संपात G (5.2)",
        semi: "Section m:n, Midpoint, Trisection & Centroid G (5.2)",
        en: "Section Formula, Midpoint & Centroid G (Set 5.2)",
      },
      method: {
        mr: "(mx₂+nx₁)/(m+n), अक्ष कट x=0/y=0, (x₁+x₂+x₃)/3 → M2",
        semi: "Cross m:n weights, (x₁+x₂)/2 & G=(∑x)/3 → M2",
        en: "Section m:n, Midpoint & Centroid averages → M2 3D",
      },
      href: "/books/geometry/coordinate-geometry/section-centroid/",
    },
    {
      situation: {
        mr: "रेषेचा चढ tan θ, समांतर रेषा (m₁=m₂) व वेगवान एकरेषीयता (5.3)",
        semi: "Line Slope m=tan θ, Parallel Lines & Collinearity (5.3)",
        en: "Slope Formula, tan θ & Parallelism (Set 5.3)",
      },
      method: {
        mr: "m=(y₂−y₁)/(x₂−x₁); X-अक्ष=0, Y-अक्ष ठरविता येत नाही → M3",
        semi: "Rise/Run (Δy/Δx); m_X=0, m_Y undef, m_AB=m_CD → M3",
        en: "Δy/Δx (equal slopes = parallel/collinear) → M3 3D",
      },
      href: "/books/geometry/coordinate-geometry/slope-of-line/",
    },
    {
      situation: {
        mr: "संकीर्ण ५ स्टार ★ (Q14★ मध्यबिंदू, Q19★ ५ भाग, Q21★ ३ जोड्या)",
        semi: "Set 5 Stars★ (Q14★ Mid-Centroid, Q19★ Steps, Q21★)",
        en: "Problem Set 5 Board HOTS (Q1–Q22★)",
      },
      method: {
        mr: "समान पाऊल Δ, D = A+C−B (३ जोड्या!) → M4",
        semi: "G_DEF = G_ABC, uniform steps & D = A+C−B → M4",
        en: "Step-vectors & Midpoint Diagonals → M4 Archive",
      },
      href: "/books/geometry/coordinate-geometry/problem-set-5/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: अंतराचे सूत्र 3D (5.1)",
        semi: "M1: Distance Formula 3D (5.1)",
        en: "M1: Distance Formula",
      },
      href: "/books/geometry/coordinate-geometry/distance-formula/",
      primary: true,
    },
    {
      label: {
        mr: "M2: विभाजन व मध्यगासंपात G (5.2)",
        semi: "M2: Section & Centroid 3D",
        en: "M2: Section & Centroid",
      },
      href: "/books/geometry/coordinate-geometry/section-centroid/",
    },
    {
      label: {
        mr: "M3: रेषेचा चढ व समांतर (5.3)",
        semi: "M3: Slope & tan θ 3D (5.3)",
        en: "M3: Slope of a Line",
      },
      href: "/books/geometry/coordinate-geometry/slope-of-line/",
    },
    {
      label: {
        mr: "M4: संकीर्ण ५ (Q1–Q22★)",
        semi: "M4: Problem Set 5 (1–22★)",
        en: "M4: Problem Set 5",
      },
      href: "/books/geometry/coordinate-geometry/problem-set-5/",
    },
  ],
};
