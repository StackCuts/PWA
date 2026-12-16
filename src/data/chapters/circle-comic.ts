import type { ChapterComicDeck } from "@/lib/comic-types";

export const GEOM3_COMIC_DECK: ChapterComicDeck = {
  chapterId: "circle",
  coverBadge: "Sets 3.1–3.5 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: वर्तुळ (Circle)",
    semi: "Comic Lecture: Circle (Ch. 3)",
    en: "Comic Lecture: Circle",
  },
  subtitle: {
    mr: "Balbharati पान ४७–९० • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 47–90 • Tangents, Touching Circles, Cyclic & Chords",
    en: "Balbharati pp. 47–90 • Complete Circle Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या आकृतीला कोणते प्रमेय व 3D लॅब वापरायची? (Ch. 3)",
    semi: "Theorem Selector (1-Glance Ch. 3 Cheat Map)",
    en: "Which Circle Theorem & 3D Lab to Pick? (Ch. 3)",
  },
  completedLabel: {
    mr: "प्रकरण ३ वर्तुळ कॉमिक लेक्चर पूर्ण — आता M1 ते M4 3D लॅब्स उघडा!",
    semi: "Ch. 3 Comic Lecture Completed — Explore M1–M4 3D Labs!",
    en: "Ch. 3 Comic Lecture Completed — Ready for M1–M4 3D Labs!",
  },
  pages: [
    {
      id: "geom3-p1",
      pageNumber: 1,
      topicShort: "Tangents 90°",
      bookRef: "pp. 48–55 • Tangent & Segment Theorems",
      tag: {
        mr: "पान १ • स्पर्शिका प्रमेय (⊥ 90°) व स्पर्शिकाखंड (DA = DB)",
        semi: "Page 1 • Tangent Theorem (90°) & Tangent Segments (DA = DB)",
        en: "Page 1 • Tangent Theorem & Tangent Segment Theorem",
      },
      backdrop: "scene",
      sceneImage: "/comics/geom3/tangent-park-scene.webp",
      sceneAlt: "Mayur marking 90 degree radius-tangent angle at point A on giant circular clock sculpture with equal rods DA = DB and Sia holding R+r / R-r sketchbook",
      caption: {
        mr: "१ किंवा २ बिंदूंतून असंख्य वर्तुळे जातात, पण ३ नैकरेषीय बिंदूंतून एक व एकच वर्तुळ जाते (एकरेषीय ३ बिंदूंतून ०)! स्पर्शिका स्पर्शबिंदूवरील त्रिज्येला नेहमी 90° लंब असते, आणि बाह्य बिंदूपासूनचे दोन स्पर्शिकाखंड समान (DA = DB) असतात.",
        semi: "Infinite circles pass through 1 or 2 points; a UNIQUE circle passes through 3 non-collinear points (0 through 3 collinear). Every tangent makes 90° with radius at point of contact, and two tangent segments from an external point are equal (DA = DB)!",
        en: "A tangent is always perpendicular (90°) to the radius at the contact point, and tangent segments drawn from an exterior point are always congruent (DA = DB).",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहा सिया! या भव्य घड्याळावर जमिनीला स्पर्श करणारी काठी DA त्रिज्येशी तंतोतंत 90° बनवते — आणि वर B ला स्पर्श करणारी दुसरी काठी DB सुद्धा लांबीला बरोबर DA इतकीच (DA = DB) भरते!",
            semi: "Look Sia! At contact peg A, ground tangent rod DA makes an exact 90° with the vertical radius — AND the upper rod DB touching rim B equals DA in length (DA = DB)!",
            en: "Look Sia! At A, the tangent meets the vertical radius at 90°, and by Hypotenuse-Side congruence, tangent segments DA and DB are equal!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि याच्याच जोडीला 'दोन समांतर स्पर्शिकांमधील अंतर' (पान ५४ उदा. २, PS 3.1 Q4) लक्षात ठेव: दोन्ही लंब त्रिज्या मिळून सरळ व्यास 2r बनतात!",
            semi: "Don't forget p. 54 Ex (2) & PS 3.1 Q4 too: two parallel tangents stand directly across the circle's centre, so distance between them ALWAYS equals Diameter = 2r!",
            en: "And remember parallel tangents (p. 54 Ex 2): the distance between any two parallel tangents equals the full diameter 2r!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ५५ सरावसंच 3.1 Q2 • त्रिज्या 5 cm व OR = 10 cm असताना स्पर्शिकाखंड व कोन",
          semi: "Textbook p. 55 PS 3.1 Q2 • Tangent Length & 30°-60° Angle Check",
          en: "Textbook p. 55 PS 3.1 Q2 • Solving Tangent Length and Angle ∠MRN",
        },
        steps: [
          {
            hint: {
              mr: "काटकोन △OMR मध्ये ∠OMR = 90° (स्पर्शिका प्रमेय), OM = 5 व कर्ण OR = 10; पायथागोरस लावा:",
              semi: "Since ∠OMR = 90° (Tangent Theorem), find RM = RN by Pythagoras:",
              en: "Use Pythagoras in right △OMR (OM = 5, OR = 10):",
            },
            latex: String.raw`RM = RN = \sqrt{10^2 - 5^2} = \sqrt{75} = 5\sqrt{3}\text{ cm}`,
          },
          {
            hint: {
              mr: "OM = 5 = ½ OR असल्याने 30°-60°-90° व्यत्यासावरून ∠MRO = 30°; सममितीने ∠MRN दुप्पट:",
              semi: "Since OM = ½ OR, ∠MRO = 30° (Converse of 30-60-90), so full ∠MRN = 2 × 30°:",
              en: "Since OM = ½ OR, find ∠MRO and ∠MRN:",
            },
            latex: String.raw`\angle MRO = 30^\circ \implies \angle MRN = 30^\circ + 30^\circ = 60^\circ`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: स्पर्शिका प्रमेयाचा प्रश्न 'त्रिज्या (r)' विचारतोय की 'व्यास (2r)' विचारतोय हे दोनदा वाचा! तसेच केंद्रबिंदूपासूनच्या अंतराचा वर्ग हा 'कर्ण' असतो (केंद्र-बाह्य बिंदू = कर्ण, त्रिज्या व स्पर्शिका = काटकोन बाजू).",
        semi: "Exam Trap (Set 3 Q1(4)): Read whether the question asks for RADIUS (r) or DIAMETER (2r)! And always remember: distance from centre to external point is the HYPOTENUSE, never a leg!",
        en: "Exam Trap: Double-check if radius (r) or diameter (2r) is asked, and remember centre-to-external-point distance is always the hypotenuse!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: स्पर्शिका 90°, DA=DB व सरावसंच 3.1",
          semi: "Open M1 3D: Tangents, DA=DB & PS 3.1",
          en: "Open M1 3D: Tangents Lab (Set 3.1)",
        },
        href: "/books/geometry/circle/tangents-touching/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • संकीर्ण ३ Q1(4)",
          semi: "Quick Check 1 • Problem Set 3 Q1(4)",
          en: "Quick Check 1 • Problem Set 3 Q1(4)",
        },
        prompt: {
          mr: "वर्तुळाच्या केंद्रापासून 12.5 cm अंतरावरील बिंदूतून काढलेल्या स्पर्शिकाखंडाची लांबी 12 cm आहे, तर वर्तुळाचा व्यास (Diameter) किती?",
          semi: "Tangent segment from a point 12.5 cm from the centre is 12 cm long (Set 3 Q1(4)). Find the circle's DIAMETER!",
          en: "A tangent segment from a point 12.5 cm from the centre measures 12 cm. Find the diameter.",
        },
        equationLatex: String.raw`r = \sqrt{12.5^2 - 12^2} = \sqrt{156.25 - 144} = \sqrt{12.25}, \qquad d = 2r`,
        options: [
          {
            id: "a",
            label: "7 cm",
            correct: true,
            feedback: {
              mr: "अचूक! √12.25 = 3.5 cm ही त्रिज्या मिळाली — प्रश्नात 'व्यास' विचारला आहे म्हणून 2 × 3.5 = 7 cm!",
              semi: "Spot on! r = √12.25 = 3.5 cm, and Diameter = 2r = 7 cm (you avoided the 3.5 cm radius trap!)",
              en: "Exact! Radius r = 3.5 cm, so Diameter d = 2 × 3.5 = 7 cm!",
            },
          },
          {
            id: "b",
            label: "3.5 cm",
            correct: false,
            feedback: {
              mr: "सापळ्यात अडकलात! 3.5 cm ही त्रिज्या (Radius) आहे — प्रश्नात व्यास (Diameter = 2 × 3.5 = 7 cm) विचारलाय!",
              semi: "Trap! 3.5 cm is the RADIUS — the question asked for DIAMETER = 2 × 3.5 = 7 cm!",
              en: "3.5 cm is only the radius! Double it for diameter = 7 cm.",
            },
          },
          {
            id: "c",
            label: "25 cm",
            correct: false,
            feedback: {
              mr: "12.5 ही कर्ण लांबी (d(O, P)) आहे! 12.5² − 12² = 12.25 ⇒ r = 3.5 ⇒ व्यास = 7 cm.",
              semi: "12.5 is distance from centre (hypotenuse), not radius! Solve √(12.5² − 12²) = 3.5 → d = 7 cm.",
              en: "Distance 12.5 is the hypotenuse: r = √(12.5² − 12²) = 3.5 ⇒ Diameter = 7 cm.",
            },
          },
        ],
      },
    },
    {
      id: "geom3-p2",
      pageNumber: 2,
      topicShort: "Touching 3.2",
      bookRef: "pp. 56–58 • Touching Circles & PS 3.2",
      tag: {
        mr: "पान २ • स्पर्शवर्तुळे (R + r / |R − r|) व सामाईक स्पर्शिका (PS 3.2 Q5★)",
        semi: "Page 2 • Touching Circles (R ± r) & Common Tangent (Q5★)",
        en: "Page 2 • Touching Circles & Direct Common Tangent",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia illustrating external vs internal touching circles",
      cutoutSide: "right",
      caption: {
        mr: "स्पर्श करणाऱ्या दोन वर्तुळांचा स्पर्शबिंदू नेहमी दोन्ही केंद्रे जोडणाऱ्या रेषेवर असतो! बाह्यस्पर्शी वर्तुळांच्या केंद्रांमधील अंतर = R + r (३ सामाईक स्पर्शिका), तर अंतर्स्पर्शी अंतर = |R − r| (१ सामाईक स्पर्शिका).",
        semi: "Point of contact always lies on the line of centres! External touch ⇒ centre distance = R + r (3 common tangents). Internal touch ⇒ centre distance = |R − r| (1 common tangent).",
        en: "Point of contact lies collinearly between centres: distance = R + r (3 common tangents) externally, or |R − r| (1 common tangent) internally.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "माझ्या स्केचबुकमध्ये पहा — बाह्यस्पर्शी वर्तुळे दोन्ही बाजूला असतात म्हणून मध्ये १ + वर-खाली २ अशा ३ सामाईक स्पर्शिका येतात, तर अंतर्स्पर्शीमध्ये फक्त १!",
            semi: "Count common tangents visually: Externally touching circles allow 3 (1 between + 2 outer), while internally touching circles touch inside so only 1 tangent fits!",
            en: "Two touching circles have 3 common tangents if touching externally, and only 1 if touching internally!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि PS 3.2 Q5★ (दोन बाह्यस्पर्शी वर्तुळे, त्रिज्या 4 cm व 6 cm, सामाईक स्पर्शिका CD काढायची) हा तर बोर्डाचा फेवरिट! लहान केंद्र A मधून मोठ्या त्रिज्येवर लंब काढताच आयत + काटकोन त्रिकोण तयार होतो!",
            semi: "And PS 3.2 Q5★ (finding common tangent CD between touching radii 4 and 6 cm) turns into 1 rectangle + 1 right triangle the instant you draw AP ⊥ BD (forming BP = 6 − 4 = 2 and Hyp AB = 6 + 4 = 10)!",
            en: "In PS 3.2 Q5★, drop a perpendicular from centre A to BD to split the trapezium into a rectangle (CD = AP) and a right triangle (Hyp R+r, leg R−r)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ५८ सरावसंच 3.2 Q5★ • स्पर्शवर्तुळांच्या सामाईक स्पर्शिकाखंड CD ची लांबी",
          semi: "Textbook p. 58 PS 3.2 Q5★ • Direct Common Tangent Length CD",
          en: "Textbook p. 58 PS 3.2 Q5★ • Solving Common Tangent seg CD",
        },
        steps: [
          {
            hint: {
              mr: "त्रिज्या AC = 4, BD = 6 बाह्यस्पर्शी ⇒ केंद्र अंतर AB = 4 + 6 = 10 cm; लंब AP ⊥ BD काढता BP = 6 − 4 = 2 cm:",
              semi: "External touch ⇒ AB = 4 + 6 = 10 cm; draw AP ⊥ BD so rectangle ACDP gives BP = 6 − 4 = 2 cm:",
              en: "Find Hyp AB = R + r = 10 and vertical leg BP = R − r = 2:",
            },
            latex: String.raw`AB = 6 + 4 = 10\text{ cm}, \qquad BP = 6 - 4 = 2\text{ cm}`,
          },
          {
            hint: {
              mr: "काटकोन △APB वर पायथागोरस लावून AP (= CD) काढा:",
              semi: "Apply Pythagoras to right △APB (CD = AP opposite in rectangle ACDP):",
              en: "Compute CD = AP:",
            },
            latex: String.raw`CD = AP = \sqrt{10^2 - 2^2} = \sqrt{96} = \sqrt{16 \times 6} = 4\sqrt{6}\text{ cm}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा (संकीर्ण ३ Q1(1)): प्रश्नात फक्त 'स्पर्श करतात' लिहिले असेल (बाह्य की आंतर स्पष्ट नसेल), तर दोन्ही उत्तरे (R + r आणि R − r) येऊ शकतात! तसेच PS 3.2 Q1 मध्ये अंतर नेहमी धन (मोठी − लहान = 4.8 − 3.5 = 1.3 cm) घ्या.",
        semi: "Exam Trap (Set 3 Q1(1)): If a question says two circles 'touch each other' WITHOUT specifying externally or internally, BOTH R + r AND |R − r| are possible!",
        en: "Exam Trap: When 'touching externally/internally' is NOT specified, include BOTH R + r and |R − r|! Distances are always non-negative.",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: स्पर्शवर्तुळे व सरावसंच 3.2 (सर्व ५ प्रश्न)",
          semi: "Open M1 3D: Touching Circles R±r & PS 3.2",
          en: "Open M1 3D: Touching Circles (Set 3.2)",
        },
        href: "/books/geometry/circle/tangents-touching/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • संकीर्ण ३ Q1(1)",
          semi: "Quick Check 2 • Problem Set 3 Q1(1)",
          en: "Quick Check 2 • Ambiguous Touching Case",
        },
        prompt: {
          mr: "5.5 cm व 3.3 cm त्रिज्या असलेली दोन वर्तुळे परस्परांना स्पर्श करतात, तर त्यांच्या केंद्रांमधील अंतर किती असेल?",
          semi: "Two circles of radii 5.5 cm and 3.3 cm touch each other (Set 3 Q1(1)). What is the distance between their centres?",
          en: "Circles of radii 5.5 cm and 3.3 cm touch each other. Find the distance between centres.",
        },
        equationLatex: String.raw`d_{\text{ext}} = 5.5 + 3.3,\qquad d_{\text{int}} = 5.5 - 3.3`,
        options: [
          {
            id: "a",
            label: "8.8 cm or 2.2 cm",
            correct: true,
            feedback: {
              mr: "परफेक्ट! बाह्यस्पर्शी (5.5+3.3 = 8.8 cm) किंवा अंतर्स्पर्शी (5.5−3.3 = 2.2 cm) दोन्ही शक्य आहेत!",
              semi: "Spot on! Since external vs internal wasn't specified, BOTH 8.8 cm and 2.2 cm are valid!",
              en: "Exact! Both external touch (8.8 cm) and internal touch (2.2 cm) qualify!",
            },
          },
          {
            id: "b",
            label: "Only 8.8 cm",
            correct: false,
            feedback: {
              mr: "प्रश्नात 'बाह्यस्पर्शी' लिहिलेले नाही — अंतर्स्पर्शी असल्यास अंतर 5.5 − 3.3 = 2.2 cm देखील असू शकते!",
              semi: "Careful! 'Externally' wasn't mentioned — internal touch gives 2.2 cm too ⇒ 8.8 cm or 2.2 cm!",
              en: "It could be internal touch too! So both 8.8 cm and 2.2 cm apply.",
            },
          },
          {
            id: "c",
            label: "4.4 cm",
            correct: false,
            feedback: {
              mr: "सरासरी नाही, त्रिज्यांची बेरीज (8.8) किंवा वजाबाकी (2.2) करायची असते!",
              semi: "Never average radii! Use sum (R+r = 8.8) or difference (R−r = 2.2).",
              en: "Use R + r = 8.8 cm or R − r = 2.2 cm (never average).",
            },
          },
        ],
      },
    },
    {
      id: "geom3-p3",
      pageNumber: 3,
      topicShort: "Arcs & Chords",
      bookRef: "pp. 59–64 • Arc Measures & PS 3.3",
      tag: {
        mr: "पान ३ • वर्तुळकंस माप, एकरूपता व जीवा-कंस प्रमेये (3.3)",
        semi: "Page 3 • Arc Congruence, Measures & Chord Theorems (3.3)",
        en: "Page 3 • Arcs, Congruence Rules & Set 3.3",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur warning about concentric arcs having equal angle but unequal radii",
      cutoutSide: "left",
      caption: {
        mr: "लघुकंसाचे माप त्याच्या केंद्रीय कोनाइतके (θ) तर विशालकंसाचे 360° − θ असते. समकेंद्री (Concentric) वर्तुळात दोन कंसांचे अंशमाप समान असूनही ते एकरूप नसतात — दोन कंस एकरूप असण्यासाठी त्रिज्या आणि माप दोन्ही समान लागतात!",
        semi: "m(minor arc) = central angle θ; m(major arc) = 360° − θ. Warning (p. 60): two arcs are congruent ONLY when BOTH their measures AND radii are equal! In the same circle: congruent chords ⇔ congruent arcs.",
        en: "Minor arc measure equals its central angle θ. Two arcs are congruent ONLY if both radii AND measures match! Within equal/same circles, congruent chords ↔ congruent arcs.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "म्हणजे पान ६० वर ४०° च्या समकेंद्री आकृतीमध्ये आतील छोटा कंस AB व बाहेरील मोठा कंस DE दोन्हींचे माप समान असूनही ते एकमेकांवर तंतोतंत का बसत नाहीत — कारण त्यांची त्रिज्या वेगळी आहे!",
            semi: "Aha! On p. 60 Fig. 3.31, concentric arcs AB and DE have the SAME degree measure yet different curve lengths because their radii differ — so equal measure alone does NOT make arcs congruent!",
            en: "That explains Fig. 3.31 (p. 60): concentric arcs can share the exact same degree measure without being congruent because their radii differ!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "बरोब्बर! आणि पान ६१ 'कंसांच्या मापांची बेरीज' (m(arc ABC) + m(arc CDE) = m(arc ACE)) लावताना नेहमी खात्री कर की दोन्ही कंसांमध्ये फक्त एकच बिंदू (C) सामाईक आहे!",
            semi: "Exactly! And for Arc Addition (p. 61), verify both arcs overlap at ONLY ONE common endpoint — never add overlapping arcs!",
            en: "Yes! Also for Arc Addition (p. 61), check that the two arcs share strictly one endpoint and don't overlap!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ६३ सरावसंच 3.3 Q1 • केंद्र C असलेल्या वर्तुळात m(arc DE) व m(arc DEF)",
          semi: "Textbook p. 63 PS 3.3 Q1 • Using Central Angle & 360° Circle Sum",
          en: "Textbook p. 63 PS 3.3 Q1 • Solving Minor Arc Sums Cleanly",
        },
        steps: [
          {
            hint: {
              mr: "केंद्रीय कोन ∠ECF = 70° ⇒ लघुकंस m(arc EF) = 70°, आणि दिलेले m(arc DGF) = 200°:",
              semi: "Central angle ∠ECF = 70° immediately gives minor arc m(arc EF) = 70°:",
              en: "Find m(arc EF) from central angle ∠ECF:",
            },
            latex: String.raw`m(\text{arc }EF) = m\angle ECF = 70^\circ, \qquad m(\text{arc }DGF) = 200^\circ`,
          },
          {
            hint: {
              mr: "पूर्ण वर्तुळ = 360° असल्याने प्रथम DE काढा, मग कंस बेरजेने DEF काढा:",
              semi: "Subtract from 360° to find arc DE, then add arc EF for arc DEF:",
              en: "Find m(arc DE) from 360° and add m(arc EF):",
            },
            latex: String.raw`\begin{gathered} m(\text{arc }DE) = 360^\circ - (200^\circ + 70^\circ) = 90^\circ \\ m(\text{arc }DEF) = 90^\circ + 70^\circ = 160^\circ \end{gathered}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 3.3 Q2★ व Set 3 Q1(9)★ मध्ये समान कंस सिद्ध करताना कधी विशालकंसाचे माप विचारतात — जसे समभुज △QRS मध्ये एक कंस = 360°/3 = 120°, पण ३-अक्षरी 'कंस QRS' = 120° + 120° = 240° येतो!",
        semi: "Exam Trap (PS 3.3 Q2★): In equilateral △QRS on a circle, each side arc is 120°, so watch 3-letter arcs carefully: m(arc QRS) = m(arc QR) + m(arc RS) = 240° (NOT 120°)!",
        en: "Exam Trap: Watch 2-letter vs 3-letter arc names! Around an equilateral triangle, m(arc QR) = 120°, whereas m(arc QRS) = 240°!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: वर्तुळकंस, एकरूप जीवा व PS 3.3",
          semi: "Open M2 3D: Arc Congruence & Set 3.3",
          en: "Open M2 3D: Arcs & Set 3.3",
        },
        href: "/books/geometry/circle/arcs-inscribed/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ३ • संकीर्ण ३ Q1(9)★",
          semi: "Quick Check 3 • Problem Set 3 Q1(9)★",
          en: "Quick Check 3 • Equal Arcs Triangle Type",
        },
        prompt: {
          mr: "एका वर्तुळावर A, B, C बिंदू असे आहेत की m(arc AB) = m(arc BC) = 120° (फक्त B सामाईक बिंदू), तर △ABC हा कोणत्या प्रकारचा त्रिकोण आहे?",
          semi: "Points A, B, C lie on a circle with m(arc AB) = m(arc BC) = 120° (only B common). Which type of triangle is △ABC?",
          en: "Points A, B, C lie on a circle with m(arc AB) = m(arc BC) = 120°. Classify △ABC.",
        },
        equationLatex: String.raw`m(\text{arc }AC) = 360^\circ - (120^\circ + 120^\circ) = 120^\circ \implies \text{3 equal arcs!}`,
        options: [
          {
            id: "a",
            label: "Equilateral triangle (समभुज)",
            correct: true,
            feedback: {
              mr: "उत्कृष्ट! m(arc AB) = m(arc BC) = m(arc AC) = 120° ⇒ एकाच वर्तुळाच्या तिन्ही संगत जीवा AB = BC = AC ⇒ समभुज त्रिकोण!",
              semi: "Spot on! All 3 arcs measure 120° ⇒ corresponding chords AB, BC, AC are equal ⇒ Equilateral triangle!",
              en: "Exact! Three equal 120° arcs in the same circle force three equal chords ⇒ Equilateral!",
            },
          },
          {
            id: "b",
            label: "Isosceles triangle (समद्विभुज)",
            correct: false,
            feedback: {
              mr: "तिसरा कंस AC = 360° − 240° = 120° सुद्धा समान आहे! म्हणून दोन नव्हे तर तिन्ही बाजू समान (समभुज).",
              semi: "Check the 3rd arc: m(arc AC) = 360° − 240° = 120° too! So all 3 chords are congruent ⇒ Equilateral!",
              en: "Third arc AC is also 120° (360° − 240°), making all three sides equal ⇒ Equilateral.",
            },
          },
          {
            id: "c",
            label: "Right-angled triangle (काटकोन)",
            correct: false,
            feedback: {
              mr: "कोणताही कंस 180° (अर्धवर्तुळ) नाही — तिन्ही बाजू समान असल्याने प्रत्येक कोन 60° (समभुज त्रिकोण) आहे!",
              semi: "No arc is a 180° semicircle! Each vertex intercepts a 120° arc, so every angle is 60° (Equilateral).",
              en: "All three angles intercept 120° arcs, making each angle 60° (Equilateral).",
            },
          },
        ],
      },
    },
    {
      id: "geom3-p4",
      pageNumber: 4,
      topicShort: "Inscribed ∠",
      bookRef: "pp. 64–70 • Inscribed Angle & Arc Trap",
      tag: {
        mr: "पान ४ • अंतर्लिखित कोन (½ कंस) व अर्धवर्तुळ कोन = 90°",
        semi: "Page 4 • Inscribed Angle Theorem & Set 3 Q1(6) Trap",
        en: "Page 4 • Inscribed Angles & Intercepted Arcs",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia explaining Inscribed Angle = 1/2 intercepted arc",
      cutoutSide: "right",
      caption: {
        mr: "अंतर्लिखित कोनाचे माप त्याने अंतर्खंडित केलेल्या कंसाच्या निम्मे असते (∠BAC = ½ m(arc BDC))! याचे दोन सोपे उपप्रमेये: (१) एकाच कंसात अंतर्लिखित सर्व कोन एकरूप असतात, आणि (२) अर्धवर्तुळात अंतर्लिखित कोन 90° काटकोन असतो.",
        semi: "Inscribed Angle = ½ intercepted arc! Two instant corollaries rule exams: (1) Angles inscribed in the SAME arc are equal, and (2) Angle inscribed in a SEMICIRCLE is ALWAYS 90°!",
        en: "Measure of an inscribed angle is half its intercepted arc. Corollaries: angles in the same arc are congruent, and angle inscribed in a semicircle = 90°!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "सर्वात धोकादायक शब्द-खेळ पकडा: '∠ACB हा कंस ACB मध्ये अंतर्लिखित आहे' असे म्हटले की 'कंस ACB' हा कोनाच्या पाठीमागचा कंस असतो — तर कोनाने 'अंतर्खंडित' केलेला कंस समोरचा 'कंस AB' असतो!",
            semi: "Watch the #1 wording trap (Set 3 Q1(6)): '∠ACB is inscribed IN arc ACB' vs 'arc AB INTERCEPTED by ∠ACB'! Vertex C sits ON arc ACB, while it intercepts OPPOSITE arc AB!",
            en: "Never confuse the arc a vertex sits IN (arc ACB) with the OPPOSITE arc it intercepts (arc AB)!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान ७३ PS 3.4 Q4 व Set 3 Q1(10) मध्ये अर्धवर्तुळ प्रमेयाचे दोन कमाल नियम आहेत: व्यासासमोरचा कोन-शिरोबिंदू वर्तुळाबाहेर (Exterior) असेल तर लघुकोन (< 90°), आणि वर्तुळाच्या आत (Interior) असेल तर विशालकोन (> 90°) होतो!",
            semi: "And check that semicircle bonus (PS 3.4 Q4 & Set 3 Q1(10)): On diameter RS, vertex on circle = 90°, vertex OUTSIDE circle = ACUTE (< 90°), vertex INSIDE circle = OBTUSE (> 90°)!",
            en: "On a diameter: vertex ON the circle = 90°, OUTSIDE = acute (< 90°), and INSIDE = obtuse (> 90°)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ७० उदाहरण (१) • समद्विभुज वर्तुळजीवा LM ≅ LN वरून सर्व कंस",
          semi: "Textbook p. 70 Ex (1) • Equal Chords + Inscribed Angle ∠L = 35°",
          en: "Textbook p. 70 Ex (1) • Finding Arcs When Chord LM ≅ Chord LN",
        },
        steps: [
          {
            hint: {
              mr: "∠L = 35° ने कंस MN अंतर्खंडित केला आहे ⇒ कंसाचे माप कोनाच्या दुप्पट:",
              semi: "Inscribed ∠L = 35° intercepts opposite arc MN ⇒ double it:",
              en: "Apply Inscribed Angle Theorem for m(arc MN):",
            },
            latex: String.raw`m(\text{arc }MN) = 2 \times \angle L = 2 \times 35^\circ = 70^\circ`,
          },
          {
            hint: {
              mr: "उरलेला कंस MLN = 360° − 70° = 290°, आणि जीवा LM ≅ LN असल्याने दोन्ही कंस निम्मे होतात:",
              semi: "Remaining arc MLN = 290°; congruent chords split it into 2 equal arcs:",
              en: "Split remaining 290° equally between arc LM and arc LN:",
            },
            latex: String.raw`m(\text{arc }MLN) = 360^\circ - 70^\circ = 290^\circ \implies m(\text{arc }LN) = \frac{290^\circ}{2} = 145^\circ`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: अंतर्लिखित कोनावरून कंस काढताना २ ने गुणा (2 × ∠), आणि कंसावरून कोन काढताना २ ने भागा (½ arc)! Set 3 Q1(6) मध्ये आधी m(arc AB) = 2 × 65° = 130° काढून नंतर 360° मधून वजा केल्याशिवाय m(arc ACB) मिळत नाही.",
        semi: "Exam Trap: Don't confuse '× 2' (angle → intercepted arc) with '÷ 2' (arc → angle)! And in Set 3 Q1(6), m(arc ACB) means 360° − m(arc AB), NOT m(arc AB)!",
        en: "Exam Trap: Intercepted arc = 2 × inscribed angle, and when an MCQ asks for the arc the angle is inscribed IN (arc ACB), subtract 2θ from 360°!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: अंतर्लिखित कोन व वर्तुळ प्रयोग (3.3–3.4)",
          semi: "Open M2 3D: Inscribed Angle Visualizer",
          en: "Open M2 3D: Inscribed Angles Lab",
        },
        href: "/books/geometry/circle/arcs-inscribed/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ४ • संकीर्ण ३ Q1(6)★",
          semi: "Quick Check 4 • Problem Set 3 Q1(6)",
          en: "Quick Check 4 • Set 3 Q1(6) Wording Trap",
        },
        prompt: {
          mr: "∠ACB हा केंद्र O असलेल्या वर्तुळाच्या 'कंस ACB' मध्ये अंतर्लिखित आहे. जर ∠ACB = 65°, तर m(arc ACB) = किती?",
          semi: "∠ACB is inscribed IN arc ACB. If ∠ACB = 65° (Set 3 Q1(6)), what is m(arc ACB)?",
          en: "∠ACB is inscribed in arc ACB of a circle. If ∠ACB = 65°, find m(arc ACB).",
        },
        equationLatex: String.raw`m(\text{arc }AB) = 2 \times 65^\circ = 130^\circ, \qquad m(\text{arc }ACB) = 360^\circ - m(\text{arc }AB)`,
        options: [
          {
            id: "a",
            label: "230°",
            correct: true,
            feedback: {
              mr: "अफलातून! समोरचा अंतर्खंडित कंस AB = 130°, म्हणून ज्या कंसात ∠ACB वसलेला आहे तो कंस ACB = 360° − 130° = 230°!",
              semi: "Brilliant! You beat the Board's sneakiest MCQ: opposite arc AB = 130° ⇒ m(arc ACB) = 360° − 130° = 230°!",
              en: "Exact! Intercepted arc AB = 130°, so the enclosing arc ACB = 360° − 130° = 230°!",
            },
          },
          {
            id: "b",
            label: "130°",
            correct: false,
            feedback: {
              mr: "हाच तो बोर्डाचा मुख्य सापळा! 130° हा समोरचा 'कंस AB' आहे — प्रश्नात 'कंस ACB' विचारलेला आहे (360° − 130° = 230°)!",
              semi: "Caught in the exact trap! 130° is opposite arc AB; the question asks for arc ACB = 360° − 130° = 230°!",
              en: "130° is intercepted arc AB! Arc ACB contains C on the other side: 360° − 130° = 230°.",
            },
          },
          {
            id: "c",
            label: "295°",
            correct: false,
            feedback: {
              mr: "65° हा कोन आहे, कंस नाही — आधी कंस AB = 2 × 65° = 130° काढा, मग 360° − 130° = 230°.",
              semi: "Double 65° first to get arc AB = 130°, then 360° − 130° = 230° (not 360° − 65°).",
              en: "Double 65° first for arc AB = 130°, then subtract from 360° to get 230°.",
            },
          },
        ],
      },
    },
    {
      id: "geom3-p5",
      pageNumber: 5,
      topicShort: "Cyclic Quad",
      bookRef: "pp. 68–74 • Cyclic 180° & PS 3.4",
      tag: {
        mr: "पान ५ • चक्रीय चौकोन प्रमेय (180°), बाह्यकोन व एकवृत्तीय बिंदू",
        semi: "Page 5 • Cyclic Quadrilateral 180° Proof & Exterior Angle",
        en: "Page 5 • Cyclic Quadrilateral & Concyclic Theorems",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur explaining cyclic opposite angles = 180 and exterior angle equality",
      cutoutSide: "left",
      caption: {
        mr: "चौकोनाचे चारही शिरोबिंदू एकाच वर्तुळावर असतील तर तो 'चक्रीय चौकोन' (Cyclic Quad) होतो! बोर्डाचे आवडते ३-मार्की प्रमेय: चक्रीय चौकोनाचे संमुख कोन परस्परांचे पूरक (∠A + ∠C = 180°) असतात, आणि त्याचा बाह्यकोन संलग्न कोनाच्या संमुख कोनाशी एकरूप असतो.",
        semi: "Cyclic Quadrilateral (Board 3-mark proof, p. 68): Opposite angles sum to ½[m(arc ABC) + m(arc ADC)] = ½ × 360° = 180°! Corollary: Exterior angle = opposite interior angle. Converse: if one pair of opposite angles sums to 180°, the quad is cyclic!",
        en: "Opposite angles of a cyclic quadrilateral are supplementary (180°), and any exterior angle equals its remote interior opposite angle.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान ७० व ७४ (PS 3.4 Q6) चे प्रमेय पहा — त्रिकोणातील दोन शिरोलंबामुळे ∠WZP = 90° व ∠WTP = 90° मिळतात, म्हणून संमुख कोनांची बेरीज 180° ⇒ □WZPT चक्रीय, तर ∠XZY = ∠XTY = 90° ⇒ X, Z, T, Y एकवृत्तीय!",
            semi: "Look how cleanly PS 3.4 Q6 splits BOTH concyclic theorems: opposite 90° + 90° = 180° proves □WZPT cyclic, while same-side 90° = 90° on segment XY proves X, Z, T, Y concyclic!",
            en: "PS 3.4 Q6 uses both tests together: 90°+90° = 180° makes □WZPT cyclic, and equal 90° angles on the same side of XY make X, Z, T, Y concyclic!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "छान लिंक सिया! आणि प्रत्येक आयत (Rectangle) चक्रीय का असतो (PS 3.4 Q5)? कारण त्याचे संमुख कोन 90° + 90° = 180° असतात — चक्रीय चौकोनाच्या व्यत्यासावरून!",
            semi: "And that's why ANY rectangle is automatically cyclic (PS 3.4 Q5): opposite angles are 90° + 90° = 180°, triggering Converse of Cyclic Quad immediately!",
            en: "Yes! Every rectangle is cyclic because opposite angles sum to 90° + 90° = 180°!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ७३ सरावसंच 3.4 Q3 • चक्रीय □MRPN चे संमुख कोन समीकरण",
          semi: "Textbook p. 73 PS 3.4 Q3 • Solving Opposite Cyclic Angles Algebraically",
          en: "Textbook p. 73 PS 3.4 Q3 • Cyclic □MRPN Angle Equation",
        },
        steps: [
          {
            hint: {
              mr: "चक्रीय □MRPN मध्ये M–R–P–N क्रमामुळे ∠R व ∠N संमुख कोन आहेत; त्यांची बेरीज 180° करा:",
              semi: "Opposite angles ∠R = (5x − 13)° and ∠N = (4x + 4)° sum to 180°:",
              en: "Set ∠R + ∠N = 180° in cyclic □MRPN:",
            },
            latex: String.raw`(5x - 13) + (4x + 4) = 180 \implies 9x - 9 = 180 \implies 9x = 189 \implies x = 21`,
          },
          {
            hint: {
              mr: "x = 21 दोन्ही कोनांत ठेवा व बेरीज 180° होते का तपासा:",
              semi: "Substitute x = 21 into both expressions and verify 92° + 88° = 180°:",
              en: "Evaluate ∠R and ∠N:",
            },
            latex: String.raw`\angle R = 5(21) - 13 = 92^\circ, \qquad \angle N = 4(21) + 4 = 88^\circ`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 3.4 Q2 मध्ये चक्रीय □PQRS मधील संमुख कोन ∠PSR = 110° वरून ∠PQR = 70° काढल्यानंतर m(arc PQR) विचारतात — काळजीपूर्वक पहा की ∠PSR हा कंस PQR चा समोरचा कोन असल्याने m(arc PQR) = 2 × 110° = 220° होतो (70° चा दुप्पट 140° नाही)!",
        semi: "Exam Trap (PS 3.4 Q2): After finding ∠PQR = 70° from ∠PSR = 110°, remember ∠PSR (110°) is the angle intercepting arc PQR — so m(arc PQR) = 2 × 110° = 220°!",
        en: "Exam Trap: In PS 3.4 Q2, m(arc PQR) equals 2 × ∠PSR = 220° (not 2 × ∠PQR)!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: चक्रीय चौकोन सिद्धता व सरावसंच 3.4",
          semi: "Open M2 3D: Cyclic Quad Proof & PS 3.4",
          en: "Open M2 3D: Cyclic Quad Lab (Set 3.4)",
        },
        href: "/books/geometry/circle/arcs-inscribed/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ५ • संकीर्ण ३ Q1(8)",
          semi: "Quick Check 5 • Problem Set 3 Q1(8)",
          en: "Quick Check 5 • Set 3 Q1(8) Linear Relation",
        },
        prompt: {
          mr: "चक्रीय □ABCD मध्ये ∠A ची दुप्पट ही ∠C च्या तिप्पटीइतकी (2·∠A = 3·∠C) आहे, तर ∠C चे माप किती?",
          semi: "In cyclic □ABCD, twice ∠A equals thrice ∠C (2·∠A = 3·∠C). Find ∠C!",
          en: "In cyclic □ABCD, 2·∠A = 3·∠C. What is the measure of ∠C?",
        },
        equationLatex: String.raw`\angle A + \angle C = 180^\circ, \qquad \angle A = \frac{3}{2}\angle C`,
        options: [
          {
            id: "a",
            label: "72°",
            correct: true,
            feedback: {
              mr: "अचूक! (3/2)∠C + ∠C = 180° ⇒ (5/2)∠C = 180° ⇒ ∠C = 360/5 = 72° (आणि ∠A = 108°)!",
              semi: "Spot on! (3/2)∠C + ∠C = 180° ⇒ (5/2)∠C = 180° ⇒ ∠C = 72° (while ∠A = 108°)!",
              en: "Exact! (5/2)∠C = 180° gives ∠C = 72° and ∠A = 108°!",
            },
          },
          {
            id: "b",
            label: "108°",
            correct: false,
            feedback: {
              mr: "108° हे ∠A चे माप आहे! 2·∠A = 3·∠C मध्ये मोठा कोन ∠A (108°) तर विचारलेला कोन ∠C लहान (72°) आहे.",
              semi: "Watch which angle is asked! Since 2·∠A = 3·∠C, ∠A is larger (108°) while asked ∠C = 72°!",
              en: "108° is ∠A! Notice 2·∠A = 3·∠C makes ∠C smaller = 72°.",
            },
          },
          {
            id: "c",
            label: "36°",
            correct: false,
            feedback: {
              mr: "36° ही x ची किंमत (2x + 3x = 180 ⇒ x = 36) आली — पण ∠C = 2x = 72°!",
              semi: "36° is the unit factor (5x = 180 → x = 36), so ∠C = 2x = 72°!",
              en: "Since 5k = 180 gives k = 36, ∠C = 2k = 72°!",
            },
          },
        ],
      },
    },
    {
      id: "geom3-p6",
      pageNumber: 6,
      topicShort: "Chord Angles",
      bookRef: "pp. 71–76 • Inside/Outside & Alt Segment",
      tag: {
        mr: "पान ६ • आतली बेरीज (+), बाहेरची वजाबाकी (−) व स्पर्शिका-छेदिका कोन",
        semi: "Page 6 • Inside (+) vs Outside (−) Arcs & Alternate Segment",
        en: "Page 6 • Chord Angle Sum/Diff & Alternate Segment Theorem",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia contrasting internal half-sum vs external half-difference formulas",
      cutoutSide: "right",
      caption: {
        mr: "तीन सुवर्ण नियम एकाच नजरेत: (१) जीवा वर्तुळाच्या आत छेदल्यास कोन = ½(दोनही कंसांची बेरीज '+'); (२) रेषा वर्तुळाबाहेर छेदल्यास कोन = ½(मोठा कंस − लहान कंस); (३) स्पर्शिका-छेदिका कोन प्रमेय: स्पर्शिका व जीवा यांतील कोन समोरील पर्यायी कंसातल्या कोनाइतका असतो (∠ABC = ∠ATB)!",
        semi: "3 angle rules in 1 glance: (1) Chords cross INSIDE → ½(arc₁ + arc₂); (2) Secants meet OUTSIDE → ½(big arc − small arc); (3) Tangent-Chord Angle = ½(intercepted arc) = Angle in Alternate Segment!",
        en: "Chords meeting INSIDE sum half-arcs; secants meeting OUTSIDE subtract half-arcs; Tangent-Secant Angle equals ½ its intercepted arc (alternate segment theorem).",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आत '+' आणि बाहेर '−' हे लक्षात ठेवण्याचा बेस्ट जुगाड: वर्तुळाच्या आत दोन मोठे कंस कोनात अडकतात म्हणून बेरीज (½ sum), पण वर्तुळाबाहेर कोन छोटा होत जातो म्हणून फरक (½ diff)!",
            semi: "Never confuse + vs − again: INSIDE intersection makes a wide angle from BOTH arcs (½ SUM +), while stretching rays OUTSIDE narrows the angle (½ DIFFERENCE −)!",
            en: "Think geometry: vertex INSIDE combines both arcs (½ +), while vertex pulled OUTSIDE shrinks the angle (½ −)!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान ८७ संकीर्ण ३ प्रश्न १३ मध्ये 'स्पर्शिका-छेदिका कोन प्रमेय' थेट वापरलेय! एकाच बाजूचा स्पर्शिका-जीवा कोन हा नेहमी विरुद्ध कंसातील अंतर्लिखित कोनाएवढा (∠AQP = ∠ATQ = ∠ASQ) असतो!",
            semi: "Right! And in Alternate Segment Theorem (p. 76 Fig. 3.65 & Set 3 Q13), always look INSIDE the intercepted arc to find the angle looking back at that same chord!",
            en: "Yes! In Alternate Segment Theorem, the tangent-chord angle equals the inscribed angle standing on that chord in the opposite arc!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ७४ सरावसंच 3.4 Q8 • आत छेदणाऱ्या जीवांवरून विरुद्ध कंस DC काढणे",
          semi: "Textbook p. 74 PS 3.4 Q8 • Reverse Solve Using Inside Half-Sum",
          en: "Textbook p. 74 PS 3.4 Q8 • Finding Unknown Arc DC",
        },
        steps: [
          {
            hint: {
              mr: "जीवा AC व DE वर्तुळाच्या आत B मध्ये छेदतात (∠ABE = 108°, m(arc AE) = 95°); बेरजेचे सूत्र लावा:",
              semi: "Chords cross inside at B ⇒ ∠ABE = ½ [m(arc AE) + m(arc DC)]:",
              en: "Apply internal intersection half-sum formula:",
            },
            latex: String.raw`108^\circ = \frac{1}{2}\big[95^\circ + m(\text{arc }DC)\big]`,
          },
          {
            hint: {
              mr: "दोन्ही बाजूंस २ ने गुणून 95° वजा करा:",
              semi: "Multiply by 2 first (216°), then subtract 95°:",
              en: "Solve for m(arc DC):",
            },
            latex: String.raw`216^\circ = 95^\circ + m(\text{arc }DC) \implies m(\text{arc }DC) = 121^\circ`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: आत छेदणाऱ्या जीवांमध्ये चुकून कोन हा कंसाच्या समोरचा न घेता शेजारचा रेषीय कोन घेतला जातो! नेहमी कोन ∠ABE च्या आत येणारा कंस AE व त्याच्या विरुद्ध कोन ∠CBD मधला कंस DC यांचीच जोडी घ्या.",
        semi: "Exam Trap: Pair the angle strictly with the TWO arcs caught inside IT and its VERTICALLY OPPOSITE angle (never adjacent supplementary arcs)! And in outside subtraction, always divide by 2 at the end.",
        en: "Exam Trap: Match the interior angle with the arcs inside itself and its vertically opposite angle — never mix adjacent arcs!",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: स्पर्शिका-छेदिका कोन व जीवा प्रयोग (3.5)",
          semi: "Open M3 3D: Alternate Segment & Chord Angles",
          en: "Open M3 3D: Tangent-Secant Angles Lab",
        },
        href: "/books/geometry/circle/tangent-secant-chords/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ६ • सरावसंच 3.4 Q7",
          semi: "Quick Check 6 • PS 3.4 Q7",
          en: "Quick Check 6 • External Intersection Angle",
        },
        prompt: {
          mr: "वर्तुळाबाहेरील बिंदू M मध्ये दोन छेदिका छेदतात. जर m(arc NS) = 125° व m(arc EF) = 37°, तर ∠NMS = किती?",
          semi: "Secants meet outside at M with m(arc NS) = 125° and m(arc EF) = 37° (PS 3.4 Q7). Find ∠NMS!",
          en: "Two secants meet externally at M. Given m(arc NS) = 125° and m(arc EF) = 37°, find ∠NMS.",
        },
        equationLatex: String.raw`\angle NMS = \frac{1}{2}\big[125^\circ - 37^\circ\big] = \;?`,
        options: [
          {
            id: "a",
            label: "44°",
            correct: true,
            feedback: {
              mr: "अचूक! ½(125° − 37°) = ½(88°) = 44° (PS 3.4 Q7 चे नेमके उत्तर)!",
              semi: "Spot on! ½(125° − 37°) = ½(88°) = 44°!",
              en: "Exact! ½(125° − 37°) = 88° / 2 = 44°!",
            },
          },
          {
            id: "b",
            label: "81°",
            correct: false,
            feedback: {
              mr: "बाहेर छेदणाऱ्या रेषांमध्ये '+' नाही तर '−' वापरतात! ½(125 − 37) = 44°.",
              semi: "Remember vertex M is OUTSIDE the circle ⇒ subtract (−), don't add (+): 44°!",
              en: "External vertex uses DIFFERENCE (−), not sum (+): ½(125° − 37°) = 44°.",
            },
          },
          {
            id: "c",
            label: "88°",
            correct: false,
            feedback: {
              mr: "१२५ − ३७ = ८८ काढून तुम्ही ½ करायला विसरलात! ८८ ÷ २ = ४४°.",
              semi: "Don't forget the ½ factor! 88° ÷ 2 = 44°.",
              en: "You forgot to multiply by ½! 88° / 2 = 44°.",
            },
          },
        ],
      },
    },
    {
      id: "geom3-p7",
      pageNumber: 7,
      topicShort: "Segments 3.5",
      bookRef: "pp. 77–90 • AE·EB=CE·ED, ET²=EA·EB & Set 3",
      tag: {
        mr: "पान ७ • जीवा छेदन (AE·EB), स्पर्शिकाखंड वर्ग (ET² = EA·EB) व संकीर्ण ३",
        semi: "Page 7 • Chord Division, ET² = EA·EB (3.5) & Problem Set 3",
        en: "Page 7 • Intersecting Segments & Set 3 HOTS",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur showing full outer segment EA times EB rule",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia reviewing PS 3.5 tangent secant segment theorem",
      caption: {
        mr: "दोन्ही जीवा आत किंवा बाहेर छेदोत: AE × EB = CE × ED लागू होते! आणि एक स्पर्शिका व एक छेदिका बाहेर E मध्ये भेटल्यास: स्पर्शिकाखंडाचा वर्ग ET² = बाहेरील भाग × संपूर्ण छेदिका (EA × EB). लक्षात ठेवा: बाहेरून छेदताना नेहमी 'संपूर्ण लांबी E पासून' मोजायची असते!",
        semi: "Power-of-a-Point laws (pp. 77–82): Internal or external intersecting chords ALWAYS follow AE × EB = CE × ED, while Tangent + Secant follows ET² = EA × EB — measured strictly from the external vertex E (short part × FULL segment)!",
        en: "Intersecting chords (inside or outside) satisfy AE × EB = CE × ED, while Tangent-Secant satisfies ET² = EA × EB — both external factors ALWAYS start at outer point E!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "सर्व विद्यार्थी ज्या चुकीमुळे मार्क घालवतात ती पक्की लक्षात ठेवा: बाहेर छेदताना सुद्धा दोन्ही अंतर 'बाहेरच्या बिंदू E पासून' (EA × EB) घ्यायची असतात — जीवेचा मधला तुकडा AB थेट गुणायचा नाही!",
            semi: "Warning! When secant E-A-B cuts outside, NEVER write EA × AB! BOTH distances start at external vertex E: EA × EB (short outside piece × WHOLE secant)!",
            en: "Watch the golden rule for external secants: BOTH segments start at external vertex E (EA × EB, NEVER outer piece × inner chord)!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि संकीर्ण ३ मधील Q1(3)/Q5: 'समांतरभुज चौकोन वर्तुळाला स्पर्श करत असेल तर तो नेहमी समभुज (Rhombus) असतो' — कारण चारही बाजूंची बेरीज AB + CD = AD + BC आणि समोरासमोरच्या बाजू समान ⇒ AB = BC!",
            semi: "Bonus Set 3 Q1(3) & Q5 gem: When a parallelogram circumscribes a circle, equal tangent pairs give AB + CD = AD + BC ⇒ 2AB = 2BC ⇒ it MUST be a RHOMBUS!",
            en: "And remember Set 3 Q1(3) & Q5: any parallelogram circumscribing a circle satisfies AB + CD = AD + BC, forcing all 4 sides equal → Rhombus!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ८० उदाहरण (१) व (२) • ET² = EA·EB व आतल्या जीवांचे वर्ग समीकरण",
          semi: "Textbook p. 80 Ex (1) & (2) • Tangent-Secant + Quadratic Chord Split",
          en: "Textbook p. 80 Ex (1) & (2) • Solving Segments with PS² = PQ·PR",
        },
        steps: [
          {
            hint: {
              mr: "उदा. (१) मध्ये PS स्पर्शिका व P-Q-R छेदिका आहे (PQ = 3.6, QR = 6.4); प्रथम संपूर्ण PR काढा:",
              semi: "Ex (1): First ADD to get FULL secant PR = PQ + QR = 3.6 + 6.4 = 10, then solve PS²:",
              en: "Add PQ + QR for full PR = 10, then compute PS:",
            },
            latex: String.raw`PR = 3.6 + 6.4 = 10 \implies PS^2 = PQ \times PR = 3.6 \times 10 = 36 \implies PS = 6`,
          },
          {
            hint: {
              mr: "उदा. (२) मध्ये आत छेदणाऱ्या जीवांत पूर्ण MN = 11, PR = 6, PS = 4 असल्यास PN = x व PM = 11 − x घ्या:",
              semi: "Ex (2): Inside chord MN = 11 split at P (PR=6, PS=4) gives x(11−x) = 24:",
              en: "Split chord MN = 11 as x and 11 − x:",
            },
            latex: String.raw`x(11 - x) = 6 \times 4 \implies x^2 - 11x + 24 = 0 \implies PN = 3 \text{ or } 8`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा (PS 3.5 Q1 व Set 3 Q18): विचारलेला भाग 'जीवा RS' आहे की 'संपूर्ण छेदिका PS' आहे ते पहा! जसे PS 3.5 Q1 मध्ये PQ² = PR × PS वरून PS = 18 मिळते, पण उत्तर RS = PS − PR = 18 − 8 = 10 लिहावे लागते.",
        semi: "Exam Trap (PS 3.5 Q1 & Q3): Tangent-Secant ALWAYS solves the FULL secant PS = 18 first — don't stop at 18 when the question asks for the inner CHORD RS (= PS − PR = 10)!",
        en: "Exam Trap: Subtract the external segment from the full secant when the inner chord segment (RS = PS − PR) is asked!",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: संकीर्ण प्रश्नसंग्रह ३ (Q1–Q25★)",
          semi: "Open M4 3D: Complete Problem Set 3 (Q1–25★)",
          en: "Open M4 3D: Problem Set 3 Full Archive",
        },
        href: "/books/geometry/circle/problem-set-3/",
      },
      mission: {
        badge: {
          mr: "फायनल चेक • सरावसंच 3.5 Q1",
          semi: "Final Check • PS 3.5 Q1",
          en: "Final Check • Practice Set 3.5 Q1",
        },
        prompt: {
          mr: "किरण PQ वर्तुळाला Q मध्ये स्पर्श करतो व छेदिका P-R-S मधून जाते. जर PQ = 12 व PR = 8, तर जीवा RS ची लांबी किती?",
          semi: "Ray PQ touches circle at Q; secant cuts at R and S (P-R-S). Given PQ = 12 and PR = 8 (PS 3.5 Q1). Find chord RS!",
          en: "Tangent PQ = 12 and outer secant PR = 8 (P-R-S). Find chord segment RS.",
        },
        equationLatex: String.raw`PQ^2 = PR \times PS \implies 12^2 = 8 \times PS, \qquad RS = PS - PR`,
        options: [
          {
            id: "a",
            label: "RS = 10",
            correct: true,
            feedback: {
              mr: "शाब्बास! 144 = 8 × PS ⇒ संपूर्ण PS = 18, आणि आतील जीवा RS = 18 − 8 = 10!",
              semi: "Spot on! Full PS = 144/8 = 18, and subtracting PR = 8 leaves chord RS = 10!",
              en: "Exact! Full secant PS = 18, so chord RS = 18 − 8 = 10!",
            },
          },
          {
            id: "b",
            label: "RS = 18",
            correct: false,
            feedback: {
              mr: "18 ही संपूर्ण छेदिका PS आहे! आतील जीवा RS काढायला PR = 8 वजा करा (18 − 8 = 10).",
              semi: "Trap! 18 is the WHOLE secant PS — subtract outer PR = 8 to get chord RS = 10!",
              en: "18 is full secant PS! Subtract PR = 8 to find RS = 10.",
            },
          },
          {
            id: "c",
            label: "RS = 14",
            correct: false,
            feedback: {
              mr: "जवळ आहात पण चूक: 144 ÷ 8 = 18 असते, आणि 18 − 8 = 10!",
              semi: "Check arithmetic: 12² / 8 = 144 / 8 = 18 ⇒ 18 − 8 = 10.",
              en: "144 / 8 = 18, then 18 − 8 = 10.",
            },
          },
        ],
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "स्पर्शिका ⊥ त्रिज्या, DA = DB व स्पर्शवर्तुळे R±r (3.1–3.2)",
        semi: "Tangents 90°, DA = DB & Touching Circles R±r (3.1–3.2)",
        en: "Tangent Theorems & Touching Circles (Sets 3.1–3.2)",
      },
      method: {
        mr: "पायथागोरस (OR=Hyp) व बाह्य R+r / आंतर |R−r| → M1",
        semi: "Right Δ (d=Hyp) & d_ext=R+r, d_int=|R−r| → M1",
        en: "Use 90° Pythagoras & R ± r distances → M1 3D",
      },
      href: "/books/geometry/circle/tangents-touching/",
    },
    {
      situation: {
        mr: "कंस बेरीज, अंतर्लिखित कोन (½ कंस) व चक्रीय १८०° (3.3–3.4)",
        semi: "Arc Congruence, Inscribed ½ Arc & Cyclic 180° (3.3–3.4)",
        en: "Arcs, Inscribed Angles & Cyclic Quad (Sets 3.3–3.4)",
      },
      method: {
        mr: "अर्धवर्तुळ 90°, संमुख 180° व कंस = 2× कोन → M2 3D",
        semi: "Semicircle=90°, Opp Sum=180°, Arc=2×∠ → M2",
        en: "Match ½ arc & cyclic 180° opposite sum → M2 3D",
      },
      href: "/books/geometry/circle/arcs-inscribed/",
    },
    {
      situation: {
        mr: "आत/बाहेर छेदणाऱ्या जीवा व स्पर्शिका-छेदिका (3.5)",
        semi: "Chord Division AE·EB = CE·ED & ET² = EA·EB (3.5)",
        en: "Alternate Segment, Chords & Tangent-Secant (Set 3.5)",
      },
      method: {
        mr: "आत +, बाहेर − (कोन); E पासून पूर्ण छेदिका → M3 3D",
        semi: "Angles (+ in / − out); Segments from outer E → M3",
        en: "Angle sum/diff & EA·EB = ET² → M3 3D",
      },
      href: "/books/geometry/circle/tangent-secant-chords/",
    },
    {
      situation: {
        mr: "स्पर्श-समांतरभुज (Rhombus) व संकीर्ण ३ स्टार ★ (Q1–25★)",
        semi: "Circumscribed Parallelogram & Set 3 HOTS (Q1–25★)",
        en: "Complete Problem Set 3 MCQs & Star HOTS (Q1–25★)",
      },
      method: {
        mr: "अतिशय फसवे MCQ सापळे (230°, 7 cm, 8.8/2.2) → M4",
        semi: "Board MCQ traps (7 cm, 230°, 8.8 or 2.2) → M4",
        en: "Practice Set 3 25★ Master Archive → M4",
      },
      href: "/books/geometry/circle/problem-set-3/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: स्पर्शिका व स्पर्शवर्तुळे (3.1–3.2)",
        semi: "M1: Tangents & Touching (3.1–3.2)",
        en: "M1: Tangents & Touching",
      },
      href: "/books/geometry/circle/tangents-touching/",
      primary: true,
    },
    {
      label: {
        mr: "M2: कंस व चक्रीय चौकोन (3.3–3.4)",
        semi: "M2: Arcs, Inscribed & Cyclic",
        en: "M2: Arcs & Cyclic Quad",
      },
      href: "/books/geometry/circle/arcs-inscribed/",
    },
    {
      label: {
        mr: "M3: जीवा व ET²=EA·EB (3.5)",
        semi: "M3: Tangent-Secant & Chords",
        en: "M3: Chords & Secants (3.5)",
      },
      href: "/books/geometry/circle/tangent-secant-chords/",
    },
    {
      label: {
        mr: "M4: संकीर्ण ३ (Q1–Q25★)",
        semi: "M4: Problem Set 3 (1–25★)",
        en: "M4: Problem Set 3",
      },
      href: "/books/geometry/circle/problem-set-3/",
    },
  ],
};
