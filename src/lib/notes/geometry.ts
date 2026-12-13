import type { ChapterExamNote } from "./types";

export const GEOMETRY_EXAM_NOTES: ChapterExamNote[] = [
  {
    chapterId: "similarity",
    bookId: "geometry",
    chapterNumber: 1,
    title: {
      mr: "समरूपता",
      semi: "Similarity",
      en: "Similarity",
    },
    weightageMarks: "10 Marks (with options)",
    examProbabilityLabel: {
      mr: "BPT प्रमेय सिद्धता (3 गुण), समरूप त्रिकोणांचे क्षेत्रफळ गुणोत्तर (1.4) आणि कोनदुभाजक प्रमेय सर्वाधिक येतात.",
      semi: "BPT Proof (3M), Areas of Similar Triangles (s1²/s2²), and Angle Bisector Property appear almost every year.",
      en: "BPT Proof (3M), Areas of Similar Triangles (s1²/s2²), and Angle Bisector Property are sure-shot exam picks.",
    },
    blueprintSummary: {
      mr: "Q.1: क्षेत्रफळ गुणोत्तर (पाया व उंची समान) • Q.2: BPT / कोनदुभाजक छोटे उदाहरणे • Q.3 (3M): BPT किंवा समरूप त्रिकोण क्षेत्रफळ प्रमेय सिद्धता + कृती • Q.4: समरूपतेचे प्रमेयाधारित कठीण प्रश्न.",
      semi: "Q.1: Area ratios (equal base/height) • Q.2: BPT / Angle Bisector numericals • Q.3 (3M): BPT or Similar Area Theorem Proof • Q.4: Multi-step HOTS.",
      en: "Q.1: Triangle area ratios • Q.2: BPT / Bisector numericals • Q.3 (3M): BPT / Similar Area Theorem Proof • Q.4: HOTS.",
    },
    formulasAndShortcuts: [
      {
        id: "sim-area",
        title: {
          mr: "दोन त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर (1.1)",
          semi: "Ratio of Areas of Two Triangles (1.1)",
          en: "Ratio of Areas of Two Triangles",
        },
        latex:
          "\\frac{A_1}{A_2}=\\frac{b_1\\times h_1}{b_2\\times h_2}\\;\\mid\\;h_1=h_2\\Rightarrow\\frac{b_1}{b_2}\\;\\mid\\;b_1=b_2\\Rightarrow\\frac{h_1}{h_2}",
        note: {
          mr: "दोन समांतर रेषांमधील त्रिकोणांची उंची समान असते ⇒ क्षेत्रफळांचे गुणोत्तर पायांच्या प्रमाणात!",
          semi: "Triangles between two parallel lines share equal height → Area ratio equals ratio of bases.",
          en: "Triangles between parallel lines have equal heights → Ratio of areas equals ratio of bases.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "sim-bpt",
        title: {
          mr: "BPT, कोनदुभाजक व तीन समांतर रेषा गुणधर्म (1.2)",
          semi: "BPT, Angle Bisector & 3 Parallel Lines (1.2)",
          en: "BPT, Angle Bisector & 3 Parallel Lines",
        },
        latex:
          "\\text{BPT: }\\frac{AP}{PB}=\\frac{AQ}{QC}\\;\\mid\\;\\text{Bisector: }\\frac{AB}{AC}=\\frac{BD}{DC}\\;\\mid\\;3\\parallel:\\frac{AB}{BC}=\\frac{PQ}{QR}",
        note: {
          mr: "प्रमाणाचा मूलभूत प्रमेय (BPT) व त्याचा व्यत्यास (Converse) दोन्हीवर बोर्डात प्रश्न येतात.",
          semi: "Both BPT and Converse of BPT (if AP/PB = AQ/QC then PQ ∥ BC) are high-probability.",
          en: "Remember both BPT and Converse of BPT for 2–3 mark board proofs/activities.",
        },
        tag: "Theorem",
        probability: "Sure-Shot",
      },
      {
        id: "sim-square",
        title: {
          mr: "समरूप त्रिकोणांच्या क्षेत्रफळांचे प्रमेय (1.4)",
          semi: "Areas of Similar Triangles (1.4)",
          en: "Theorem of Areas of Similar Triangles",
        },
        latex:
          "\\triangle ABC \\sim \\triangle PQR \\implies \\frac{A(\\triangle ABC)}{A(\\triangle PQR)}=\\frac{AB^2}{PQ^2}=\\frac{BC^2}{QR^2}=\\frac{AC^2}{PR^2}",
        note: {
          mr: "लक्षात ठेवा: क्षेत्रफळ गुणोत्तरात संगत बाजूंचे वर्ग (Square) घ्यायचे असतात!",
          semi: "Remember to SQUARE the corresponding side ratio when finding area ratios!",
          en: "Area ratio of similar triangles equals the SQUARE of the ratio of corresponding sides.",
        },
        tag: "Theorem",
        probability: "Sure-Shot",
      },
    ],
    theorems: [
      {
        id: "sim-thm-bpt",
        title: {
          mr: "प्रमाणाचा मूलभूत प्रमेय (Basic Proportionality Theorem - BPT)",
          semi: "Basic Proportionality Theorem (BPT)",
          en: "Basic Proportionality Theorem (BPT)",
        },
        marks: "3 Marks • Most Repeated Proof",
        statement: {
          mr: "त्रिकोणाच्या एका बाजूला समांतर असणारी रेषा इतर दोन बाजूंना भिन्न बिंदूत छेदत असेल, तर ती रेषा त्या बाजूंना एकाच प्रमाणात विभागते.",
          semi: "If a line parallel to a side of a triangle intersects the remaining sides in two distinct points, then the line divides those sides in the same proportion.",
          en: "If a line parallel to a side of a triangle intersects the remaining sides in two distinct points, it divides them in the same ratio.",
        },
        given: {
          mr: "△ABC मध्ये रेषा l || बाजू BC, रेषा l बाजू AB ला P मध्ये व AC ला Q मध्ये छेदते.",
          semi: "In △ABC, line l ∥ side BC intersects AB at P and AC at Q.",
          en: "In △ABC, line l ∥ BC intersects AB at P and AC at Q.",
        },
        toProve: {
          mr: "AP / PB = AQ / QC.",
          semi: "AP / PB = AQ / QC.",
          en: "AP / PB = AQ / QC.",
        },
        steps: [
          {
            mr: "रचना: रेख PC व रेख BQ काढा.",
            semi: "Construction: Draw seg PC and seg BQ.",
            en: "Construction: Join PC and BQ.",
          },
          {
            mr: "△APQ व △PQB ची उंची समान ⇒ A(△APQ)/A(△PQB) = AP/PB ... (i)",
            semi: "△APQ & △PQB have equal height → A(△APQ)/A(△PQB) = AP/PB ... (i)",
            en: "△APQ and △PQB share equal height → A(△APQ)/A(△PQB) = AP/PB ... (i)",
          },
          {
            mr: "△APQ व △PQC ची उंची समान ⇒ A(△APQ)/A(△PQC) = AQ/QC ... (ii)",
            semi: "△APQ & △PQC have equal height → A(△APQ)/A(△PQC) = AQ/QC ... (ii)",
            en: "△APQ and △PQC share equal height → A(△APQ)/A(△PQC) = AQ/QC ... (ii)",
          },
          {
            mr: "△PQB व △PQC समांतर रेषांमधील व समान पाया PQ वर आहेत ⇒ A(△PQB) = A(△PQC) ... (iii)",
            semi: "△PQB & △PQC have common base PQ between parallel lines PQ ∥ BC → A(△PQB) = A(△PQC) ... (iii)",
            en: "△PQB & △PQC lie on common base PQ between parallel lines → Equal areas ... (iii)",
          },
          {
            mr: "(i), (ii), (iii) वरून डावी बाजू समान ⇒ AP/PB = AQ/QC. सिद्ध!",
            semi: "From (i), (ii), (iii), LHS are equal → AP/PB = AQ/QC. Hence proved!",
            en: "From (i), (ii), and (iii), AP/PB = AQ/QC. Hence proved!",
          },
        ],
      },
    ],
    commonMistakes: [
      {
        id: "sim-m1",
        wrong: {
          mr: "समरूप त्रिकोणांची एकैक संगती चुकीच्या क्रमाने लिहिणे (उदा. △ABC ~ △RPQ ऐवजी △PQR लिहिणे).",
          semi: "Writing similarity correspondence in the wrong vertex order.",
          en: "Writing 1-to-1 correspondence of vertices in the wrong order.",
        },
        right: {
          mr: "समान कोनांनुसार बिंदूंचा अचूक क्रम तपासूनच △ABC ~ △PQR लिहा; नाहीतर बाजूंचे गुणोत्तर चुकते.",
          semi: "Match equal angles vertex-by-vertex (e.g., ∠A = ∠P → A ↔ P) before writing ratios.",
          en: "Always align equal angles vertex-by-vertex before forming side ratios.",
        },
      },
      {
        id: "sim-m2",
        wrong: {
          mr: "समरूप त्रिकोणांच्या क्षेत्रफळाच्या गुणोत्तरात बाजूंचा वर्ग न करता थेट AB/PQ घेणे.",
          semi: "Writing A1/A2 = AB/PQ without squaring the sides.",
          en: "Forgetting to square sides in Areas of Similar Triangles.",
        },
        right: {
          mr: "फक्त क्षेत्रफळ व पाया/उंचीच्या 1.1 नियमात वर्ग नसतो; 1.4 समरूपता नियमात नेहमी AB²/PQ² असते!",
          semi: "Only equal-height triangles use b1/b2; Similar triangles ALWAYS use AB²/PQ².",
          en: "Remember: Equal-height uses b1/b2, but Similar Triangles ALWAYS uses AB²/PQ².",
        },
      },
    ],
    solvedExamples: [
      {
        id: "sim-ex1",
        marksLabel: {
          mr: "२ गुण • 1.4 क्षेत्रफळ गुणोत्तर (बोर्ड पॅटर्न)",
          semi: "2 Marks • Similar Triangle Area Ratio",
          en: "2 Marks • Area of Similar Triangles",
        },
        question: {
          mr: "जर △ABC ~ △PQR, AB : PQ = 3 : 5 आणि A(△ABC) = 45 चौ.सेमी, तर A(△PQR) काढा.",
          semi: "If △ABC ~ △PQR, AB : PQ = 3 : 5 and A(△ABC) = 45 cm², find A(△PQR).",
          en: "If △ABC ~ △PQR, AB : PQ = 3 : 5 and A(△ABC) = 45 sq.cm, find A(△PQR).",
        },
        steps: [
          {
            text: {
              mr: "समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयानुसार:",
              semi: "By Theorem of Areas of Similar Triangles:",
              en: "By Theorem of Areas of Similar Triangles:",
            },
            latex:
              "\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2} \\implies \\frac{45}{A(\\triangle PQR)} = \\frac{3^2}{5^2} = \\frac{9}{25}",
          },
          {
            text: {
              mr: "तिरकस गुणाकार करू:",
              semi: "Cross-multiply to solve:",
              en: "Cross-multiply:",
            },
            latex: "A(\\triangle PQR) = \\frac{45 \\times 25}{9} = 5 \\times 25 = 125\\text{ sq.cm}",
          },
        ],
        finalAnswer: {
          mr: "A(△PQR) = 125 चौ.सेमी.",
          semi: "A(△PQR) = 125 sq.cm.",
          en: "A(△PQR) = 125 sq.cm.",
        },
      },
      {
        id: "sim-ex2",
        marksLabel: {
          mr: "२ गुण • BPT प्रत्यक्ष उदाहरण (1.2)",
          semi: "2 Marks • BPT Direct Numerical",
          en: "2 Marks • BPT Numerical Pattern",
        },
        question: {
          mr: "△ABC मध्ये रेषा DE || बाजू BC. जर AD = 1.8 सेमी, DB = 5.4 सेमी आणि EC = 7.2 सेमी, तर AE काढा.",
          semi: "In △ABC, line DE ∥ side BC. If AD = 1.8 cm, DB = 5.4 cm, EC = 7.2 cm, find AE.",
          en: "In △ABC, DE ∥ BC. If AD = 1.8 cm, DB = 5.4 cm and EC = 7.2 cm, find AE.",
        },
        steps: [
          {
            text: {
              mr: "प्रमाणाच्या मूलभूत प्रमेयानुसार (BPT):",
              semi: "By Basic Proportionality Theorem (BPT):",
              en: "By Basic Proportionality Theorem (BPT):",
            },
            latex:
              "\\frac{AD}{DB} = \\frac{AE}{EC} \\implies \\frac{1.8}{5.4} = \\frac{AE}{7.2} \\implies \\frac{1}{3} = \\frac{AE}{7.2}",
          },
          {
            text: {
              mr: "तिरकस गुणाकार करून भाग देऊ:",
              semi: "Solve for AE:",
              en: "Solve for AE:",
            },
            latex: "AE = \\frac{7.2}{3} = 2.4\\text{ cm}",
          },
        ],
        finalAnswer: {
          mr: "AE = 2.4 सेमी.",
          semi: "AE = 2.4 cm.",
          en: "AE = 2.4 cm.",
        },
      },
    ],
    chapterHubHref: "/books/geometry/similarity/",
  },
  {
    chapterId: "pythagoras",
    bookId: "geometry",
    chapterNumber: 2,
    title: {
      mr: "पायथागोरसचे प्रमेय",
      semi: "Pythagoras Theorem",
      en: "Pythagoras Theorem",
    },
    weightageMarks: "7 Marks (with options)",
    examProbabilityLabel: {
      mr: "पायथागोरस प्रमेय सिद्धता (3 गुण), अपोलोनियस प्रमेय (2.2) आणि 30°-60°-90° त्रिकुटे नियमित येतात.",
      semi: "Pythagoras Proof (3M), Apollonius Theorem (2.2), and 30°-60°-90° problems are board favourites.",
      en: "Pythagoras Proof (3M), Apollonius Theorem, and 30°-60°-90° triangles appear regularly.",
    },
    blueprintSummary: {
      mr: "Q.1: त्रिकुट ओळखा / चौरसाचा कर्ण • Q.2: भूमितीमध्य प्रमेय / 30°-60°-90° • Q.3 (3M): पायथागोरस सिद्धता (कृती किंवा पूर्ण) / अपोलोनियस मध्यगा उदाहरण.",
      semi: "Q.1: Triplet check / Square diagonal • Q.2: Geometric Mean / 30-60-90 • Q.3 (3M): Pythagoras Proof / Apollonius Theorem.",
      en: "Q.1: Triplets & diagonal • Q.2: Geometric Mean / 30-60-90 • Q.3 (3M): Pythagoras Proof & Apollonius.",
    },
    formulasAndShortcuts: [
      {
        id: "pyth-triplets",
        title: {
          mr: "विशेष कोन व महत्त्वाची त्रिकुटे",
          semi: "30-60-90, 45-45-90 & Must-Know Triplets",
          en: "Special Triangles & Pythagorean Triplets",
        },
        latex:
          "\\text{opp }30^\\circ=\\frac{1}{2}\\text{Hyp},\\;\\text{opp }60^\\circ=\\frac{\\sqrt{3}}{2}\\text{Hyp},\\;\\text{opp }45^\\circ=\\frac{1}{\\sqrt{2}}\\text{Hyp}",
        note: {
          mr: "नेहमी येणारी त्रिकुटे: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (9,40,41), (11,60,61); चौरसाचा कर्ण = बाजू√2.",
          semi: "Hot Triplets: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (9,40,41). Square Diagonal = side√2.",
          en: "Common Triplets: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (9,40,41). Square diagonal = side√2.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "pyth-gm",
        title: {
          mr: "भूमितीमध्याचे प्रमेय (Geometric Mean)",
          semi: "Theorem of Geometric Mean",
          en: "Theorem of Geometric Mean",
        },
        latex: "\\angle PQR=90^\\circ,\\; QS\\perp PR \\implies QS^2 = PS \\times SR",
        note: {
          mr: "तसेच Shortcut: काटकोन त्रिकोणात कर्णावर टाकलेला शिरोलंब BD = (AB × BC) / AC.",
          semi: "Fast check: Altitude to hypotenuse BD = (AB × BC) / AC.",
          en: "Useful shortcut: Altitude on hypotenuse = (Product of legs) / Hypotenuse.",
        },
        tag: "Theorem",
        probability: "Sure-Shot",
      },
      {
        id: "pyth-apol",
        title: {
          mr: "अपोलोनियसचे प्रमेय (Apollonius Theorem - 2.2)",
          semi: "Apollonius Theorem (Median - 2.2)",
          en: "Apollonius Theorem (2.2)",
        },
        latex: "\\text{If }AM\\text{ is median to }BC:\\quad AB^2 + AC^2 = 2AM^2 + 2BM^2",
        note: {
          mr: "जेव्हा मध्यगा (Median) काढायला सांगतात किंवा मध्यगा दिली असते, तेव्हा फक्त अपोलोनियस लावा!",
          semi: "Whenever a 'Median' is given or asked, immediately apply Apollonius Theorem.",
          en: "Whenever a triangle median is given or asked, apply Apollonius Theorem.",
        },
        tag: "Theorem",
        probability: "Sure-Shot",
      },
    ],
    theorems: [
      {
        id: "pyth-thm-main",
        title: {
          mr: "पायथागोरसचे प्रमेय (सिद्धता - समरूपतेद्वारे)",
          semi: "Pythagoras Theorem Proof (Using Similarity)",
          en: "Pythagoras Theorem Proof",
        },
        marks: "3 Marks • Board Favourite Proof",
        statement: {
          mr: "काटकोन त्रिकोणात कर्णाचा वर्ग हा इतर दोन बाजूंच्या वर्गांच्या बेरजेइतका असतो.",
          semi: "In a right-angled triangle, the square of the hypotenuse is equal to the sum of the squares of the remaining two sides.",
          en: "In a right-angled triangle, the square of the hypotenuse equals the sum of squares of the other two sides.",
        },
        given: {
          mr: "△ABC मध्ये ∠ABC = 90°.",
          semi: "In △ABC, ∠ABC = 90°.",
          en: "In △ABC, ∠ABC = 90°.",
        },
        toProve: {
          mr: "AC² = AB² + BC².",
          semi: "AC² = AB² + BC².",
          en: "AC² = AB² + BC².",
        },
        steps: [
          {
            mr: "रचना: कर्ण AC वर रेख BD लंब काढा (A-D-C).",
            semi: "Construction: Draw seg BD ⊥ hypotenuse AC (A-D-C).",
            en: "Construction: Draw BD ⊥ AC (A-D-C).",
          },
          {
            mr: "काटकोन त्रिकोणांच्या समरूपतेनुसार △ABC ~ △ADB ~ △BDC.",
            semi: "By similarity of right-angled triangles: △ABC ~ △ADB and △ABC ~ △BDC.",
            en: "By similarity of right triangles: △ABC ~ △ADB and △ABC ~ △BDC.",
          },
          {
            mr: "△ABC ~ △ADB वरून AB/AD = AC/AB ⇒ AB² = AC · AD ... (i)",
            semi: "From △ABC ~ △ADB: AB/AD = AC/AB → AB² = AC × AD ... (i)",
            en: "From △ABC ~ △ADB: AB² = AC × AD ... (i)",
          },
          {
            mr: "△ABC ~ △BDC वरून BC/DC = AC/BC ⇒ BC² = AC · DC ... (ii)",
            semi: "From △ABC ~ △BDC: BC/DC = AC/BC → BC² = AC × DC ... (ii)",
            en: "From △ABC ~ △BDC: BC² = AC × DC ... (ii)",
          },
          {
            mr: "(i) + (ii) ⇒ AB² + BC² = AC(AD + DC) = AC · AC = AC². सिद्ध!",
            semi: "Adding (i)+(ii): AB² + BC² = AC(AD + DC) = AC(AC) = AC². Proved!",
            en: "Add (i) and (ii): AB² + BC² = AC(AD + DC) = AC². Hence proved!",
          },
        ],
      },
    ],
    commonMistakes: [
      {
        id: "pyth-m1",
        wrong: {
          mr: "अपोलोनियस प्रमेयात 2BM² ऐवजी फक्त BM² किंवा 2BC² घेणे.",
          semi: "Writing BM² instead of 2BM² (or forgetting the factor 2) in Apollonius Theorem.",
          en: "Forgetting the factor 2 in 2AM² + 2BM².",
        },
        right: {
          mr: "पूर्ण अर्धी बाजू BM = BC/2 काढा आणि दोन्हीकडे 2 गुणा: AB² + AC² = 2AM² + 2BM².",
          semi: "Find BM = BC/2 first, then apply AB² + AC² = 2AM² + 2BM².",
          en: "Compute BM = BC/2 first, then use 2AM² + 2BM².",
        },
      },
    ],
    solvedExamples: [
      {
        id: "pyth-ex1",
        marksLabel: {
          mr: "३ गुण • अपोलोनियस प्रमेय (2.2)",
          semi: "3 Marks • Apollonius Median Question",
          en: "3 Marks • Apollonius Theorem Pattern",
        },
        question: {
          mr: "△ABC मध्ये रेख AM ही मध्यगा आहे. AB = 7, AC = 9, BC = 8 असल्यास AM काढा.",
          semi: "In △ABC, seg AM is a median. If AB = 7, AC = 9, BC = 8, find AM.",
          en: "In △ABC, seg AM is the median to side BC. If AB = 7, AC = 9, and BC = 8, find AM.",
        },
        steps: [
          {
            text: {
              mr: "M हा BC चा मध्यबिंदू असल्याने BM = BC/2 = 8/2 = 4. अपोलोनियस प्रमेयानुसार:",
              semi: "M is midpoint of BC → BM = 4. By Apollonius Theorem:",
              en: "BM = BC/2 = 4. By Apollonius Theorem:",
            },
            latex:
              "AB^2 + AC^2 = 2AM^2 + 2BM^2 \\implies 7^2 + 9^2 = 2AM^2 + 2(4^2)",
          },
          {
            text: {
              mr: "किंमती ठेवून सोडवू:",
              semi: "Simplify for AM:",
              en: "Solve for AM:",
            },
            latex: "49 + 81 = 2AM^2 + 32 \\implies 2AM^2 = 98 \\implies AM^2 = 49 \\implies AM = 7",
          },
        ],
        finalAnswer: {
          mr: "AM = 7 एकक.",
          semi: "AM = 7 units.",
          en: "AM = 7 units.",
        },
      },
      {
        id: "pyth-ex2",
        marksLabel: {
          mr: "२ गुण • 30°-60°-90° त्रिकोण नियम (2.1)",
          semi: "2 Marks • 30°-60°-90° Triangle Pattern",
          en: "2 Marks • 30°-60°-90° Triangle",
        },
        question: {
          mr: "एका काटकोन त्रिकोणाचे कोन 30°-60°-90° असून कर्ण 12 सेमी आहे, तर इतर दोन बाजूंची लांबी काढा.",
          semi: "Find the other two sides of a 30°-60°-90° triangle whose hypotenuse is 12 cm.",
          en: "If the hypotenuse of a 30°-60°-90° triangle is 12 cm, find its remaining two sides.",
        },
        steps: [
          {
            text: {
              mr: "30°-60°-90° त्रिकोणाच्या प्रमेयानुसार:",
              semi: "By 30°-60°-90° Triangle Theorem:",
              en: "By 30°-60°-90° Triangle Theorem:",
            },
            latex:
              "\\text{Side opp }30^\\circ = \\frac{1}{2}\\times 12 = 6\\text{ cm},\\qquad \\text{Side opp }60^\\circ = \\frac{\\sqrt{3}}{2}\\times 12 = 6\\sqrt{3}\\text{ cm}",
          },
        ],
        finalAnswer: {
          mr: "बाजू अनुक्रमे 6 सेमी आणि 6√3 सेमी आहेत.",
          semi: "Sides are 6 cm and 6√3 cm.",
          en: "The other two sides are 6 cm and 6√3 cm.",
        },
      },
    ],
    chapterHubHref: "/books/geometry/pythagoras/",
  },
  {
    chapterId: "circle",
    bookId: "geometry",
    chapterNumber: 3,
    title: {
      mr: "वर्तुळ",
      semi: "Circle",
      en: "Circle",
    },
    weightageMarks: "12 Marks (Highest Weightage!)",
    examProbabilityLabel: {
      mr: "स्पर्शिकाखंड प्रमेय (3.1), चक्रीय चौकोन प्रमेय (3.4) व स्पर्शिका-छेदिका PT² = PA·PB हे बोर्डात नक्की येतात.",
      semi: "Tangent Segment Theorem (3M), Cyclic Quad Proof (3M), Touching Circles & PT² = PA·PB carry highest marks.",
      en: "Tangent Segment Proof, Cyclic Quadrilateral Proof, Touching Circles & PT² = PA·PB dominate this 12-mark chapter.",
    },
    blueprintSummary: {
      mr: "Q.1: स्पर्श वर्तुळ केंद्र अंतर / अर्धवर्तुळातील कोन = 90° • Q.2: स्पर्शिकाखंड लांबी / आंतरलिखित कोन • Q.3 (3M): स्पर्शिकाखंड प्रमेय किंवा चक्रीय चौकोन प्रमेय सिद्धता • Q.4: स्पर्शिका-छेदिका कठीण उदाहरणे.",
      semi: "Q.1: Touching circle centres / Semicircle angle 90° • Q.2: Tangent / Inscribed angle • Q.3 (3M): Tangent Segment / Cyclic Quad Proof • Q.4: Secant-Tangent.",
      en: "Q.1: Centre distance & semicircle angle • Q.2: Inscribed angle • Q.3: Proof (Tangent Segment / Cyclic Quad) • Q.4: HOTS.",
    },
    formulasAndShortcuts: [
      {
        id: "cir-touch",
        title: {
          mr: "स्पर्श वर्तुळे केंद्र अंतर व स्पर्शिका नियम (3.1–3.2)",
          semi: "Touching Circles Distance & Tangent Rules",
          en: "Touching Circles & Tangent Theorem",
        },
        latex:
          "\\text{External}=R+r,\\;\\text{Internal}=|R-r|\\;\\mid\\;\\text{Tangent}\\perp\\text{Radius (90}^\\circ\\text{)}",
        note: {
          mr: "एका बाह्य बिंदूतून वर्तुळाला काढलेले दोन स्पर्शिकाखंड नेहमी एकरूप (समान लांबीचे) असतात!",
          semi: "Two tangent segments drawn from an external point to a circle are ALWAYS equal in length.",
          en: "Tangent segments from an external point to a circle are congruent.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "cir-inscribed",
        title: {
          mr: "आंतरलिखित कोन व चक्रीय चौकोन (3.4)",
          semi: "Inscribed Angle & Cyclic Quadrilateral (3.4)",
          en: "Inscribed Angle & Cyclic Quadrilateral",
        },
        latex:
          "\\text{Inscribed }\\angle = \\frac{1}{2}m(\\text{Arc}),\\quad \\angle A + \\angle C = 180^\\circ",
        note: {
          mr: "अर्धवर्तुळात आंतरलिखित झालेला कोन नेहमी 90° असतो! चक्रीय चौकोनाचा बाह्यकोन दूरस्थ आंतरकोनाशी एकरूप असतो.",
          semi: "Angle inscribed in a semicircle = 90°. Exterior angle of cyclic quad = interior opposite angle.",
          en: "Angle in semicircle = 90°. Exterior angle of cyclic quad equals interior opposite angle.",
        },
        tag: "Theorem",
        probability: "Sure-Shot",
      },
      {
        id: "cir-secant",
        title: {
          mr: "जीवा व स्पर्शिका-छेदिका प्रमेय (3.5)",
          semi: "Chords Intersection & Tangent-Secant (3.5)",
          en: "Internal/External Chords & Tangent-Secant",
        },
        latex:
          "AE\\times EB = CE\\times ED\\;\\mid\\;\\text{Tangent-Secant: }PT^2 = PA\\times PB",
        note: {
          mr: "खबरदारी: PA आणि PB दोन्ही एकाच बाह्य बिंदू P पासून मोजलेले आहेत; AB काढायचे असल्यास PB - PA करा!",
          semi: "Careful: PA and PB are BOTH measured from point P! To find chord AB, compute PB - PA.",
          en: "Watch out: Both PA and PB start at P. Chord AB = PB - PA.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
    ],
    theorems: [
      {
        id: "cir-thm-cyclic",
        title: {
          mr: "चक्रीय चौकोनाचे प्रमेय (Cyclic Quadrilateral Theorem)",
          semi: "Theorem of Cyclic Quadrilateral",
          en: "Theorem of Cyclic Quadrilateral",
        },
        marks: "3 Marks • Repeated Board Proof",
        statement: {
          mr: "चक्रीय चौकोनाचे संमुख कोन परस्परांचे पूरक कोन असतात (बेरीज 180°).",
          semi: "Opposite angles of a cyclic quadrilateral are supplementary (sum = 180°).",
          en: "Opposite angles of a cyclic quadrilateral are supplementary.",
        },
        given: {
          mr: "□ABCD हा चक्रीय चौकोन आहे.",
          semi: "□ABCD is a cyclic quadrilateral.",
          en: "□ABCD is a cyclic quadrilateral.",
        },
        toProve: {
          mr: "∠B + ∠D = 180° आणि ∠A + ∠C = 180°.",
          semi: "∠B + ∠D = 180° and ∠A + ∠C = 180°.",
          en: "∠B + ∠D = 180° and ∠A + ∠C = 180°.",
        },
        steps: [
          {
            mr: "आंतरलिखित कोनाच्या प्रमेयानुसार, ∠ADC हा कंस ABC मध्ये आंतरलिखित आहे:",
            semi: "Arc ABC is intercepted by inscribed ∠ADC:",
            en: "∠ADC intercepts arc ABC:",
          },
          {
            mr: "∠ADC = 1/2 m(कंस ABC) ... (i) आणि ∠ABC = 1/2 m(कंस ADC) ... (ii)",
            semi: "∠ADC = 1/2 m(arc ABC) ... (i) and ∠ABC = 1/2 m(arc ADC) ... (ii)",
            en: "∠ADC = 1/2 m(arc ABC) ... (i) and ∠ABC = 1/2 m(arc ADC) ... (ii)",
          },
          {
            mr: "(i) + (ii) ⇒ ∠ADC + ∠ABC = 1/2 [m(कंस ABC) + m(कंस ADC)] = 1/2 × 360° = 180°.",
            semi: "Add (i)+(ii): ∠ADC + ∠ABC = 1/2 [m(arc ABC) + m(arc ADC)] = 1/2 × 360° = 180°.",
            en: "Add (i)+(ii): sum = 1/2 × 360° = 180°. Similarly ∠A + ∠C = 180°. Proved!",
          },
        ],
      },
      {
        id: "cir-thm-tangent",
        title: {
          mr: "स्पर्शिकाखंडाचे प्रमेय (Tangent Segment Theorem)",
          semi: "Tangent Segment Theorem (3.1)",
          en: "Tangent Segment Theorem Proof",
        },
        marks: "3 Marks • Board Top Proof",
        statement: {
          mr: "वर्तुळाच्या बाह्य भागातील बिंदूपासून त्या वर्तुळाला काढलेले दोन स्पर्शिकाखंड एकरूप असतात.",
          semi: "Tangent segments drawn from an external point to a circle are congruent.",
          en: "Tangent segments drawn from an external point to a circle are congruent (equal in length).",
        },
        given: {
          mr: "O केंद्र असलेल्या वर्तुळाला बाह्य बिंदू P मधून PA व PB हे स्पर्शिकाखंड A व B स्पर्शबिंदूंत काढले आहेत.",
          semi: "Circle with centre O; external point P; tangent segments PA and PB touch circle at A and B.",
          en: "O is circle centre; external point P; tangent segments PA and PB touch at A and B.",
        },
        toProve: {
          mr: "रेख PA ≅ रेख PB (PA = PB).",
          semi: "seg PA ≅ seg PB (PA = PB).",
          en: "seg PA ≅ seg PB (PA = PB).",
        },
        steps: [
          {
            mr: "रचना: त्रिज्या OA, त्रिज्या OB आणि रेख OP काढा.",
            semi: "Construction: Draw radius OA, radius OB, and seg OP.",
            en: "Construction: Join OA, OB, and OP.",
          },
          {
            mr: "△OAP व △OBP मध्ये: ∠OAP = ∠OBP = 90° (स्पर्शिका-त्रिज्या प्रमेय).",
            semi: "In △OAP & △OBP: ∠OAP = ∠OBP = 90° (Tangent Theorem: tangent ⊥ radius).",
            en: "In △OAP & △OBP: ∠OAP = ∠OBP = 90° (Tangent Theorem).",
          },
          {
            mr: "कर्ण OP ≅ कर्ण OP (सामाईक बाजू) आणि रेख OA ≅ रेख OB (एकाच वर्तुळाच्या त्रिज्या).",
            semi: "hypotenuse OP ≅ hypotenuse OP (Common side) & seg OA ≅ seg OB (Radii of same circle).",
            en: "Hypotenuse OP is common, and OA = OB (radii of same circle).",
          },
          {
            mr: "म्हणून कर्ण-भुजा कसोटीनुसार △OAP ≅ △OBP ⇒ रेख PA ≅ रेख PB (एकरूप त्रिकोणांच्या संगत बाजू). सिद्ध!",
            semi: "By Hypotenuse-Side test, △OAP ≅ △OBP → seg PA ≅ seg PB (c.s.c.t.). Proved!",
            en: "By Hypotenuse-Side (RHS) test, △OAP ≅ △OBP → PA = PB (c.s.c.t.). Proved!",
          },
        ],
      },
    ],
    commonMistakes: [
      {
        id: "cir-m1",
        wrong: {
          mr: "PT² = PA × AB घेणे (PB च्या जागी AB घेणे).",
          semi: "Writing PT² = PA × AB instead of PA × PB.",
          en: "Writing PT² = PA × AB instead of PA × PB.",
        },
        right: {
          mr: "दोन्ही अंतरे स्पर्शिका-छेदिका छेदनबिंदू P पासून घ्या: PT² = PA × PB, नंतर AB = PB - PA.",
          semi: "Always measure both segments from P: PT² = PA × PB, then subtract AB = PB - PA.",
          en: "Always take PA and PB from P: PT² = PA × PB, and AB = PB - PA.",
        },
      },
      {
        id: "cir-m2",
        wrong: {
          mr: "आंतरस्पर्शी वर्तुळात R + r करणे किंवा बाह्यस्पर्शीत वजाबाकी करणे.",
          semi: "Adding radii for internally touching circles or subtracting for external.",
          en: "Mixing up R + r and |R - r| for external vs internal touching circles.",
        },
        right: {
          mr: "बाह्यस्पर्शी (External) ⇒ बेरीज (R + r); आंतरस्पर्शी (Internal) ⇒ वजाबाकी (R - r).",
          semi: "External → Sum (R + r); Internal → Difference (R - r).",
          en: "External touching = R + r; Internal touching = R - r.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "cir-ex1",
        marksLabel: {
          mr: "३ गुण • स्पर्शिका-छेदिका (Most Common Trap)",
          semi: "3 Marks • Tangent-Secant Theorem",
          en: "3 Marks • Tangent-Secant Board Problem",
        },
        question: {
          mr: "स्पर्शिकाखंड PT = 12 सेमी आणि छेदिका वर्तुळाला A व B मध्ये छेदते. जर PA = 8 सेमी असेल, तर जीवा AB काढा.",
          semi: "Tangent segment PT = 12 cm, secant intersects circle at A and B with PA = 8 cm. Find chord AB.",
          en: "Tangent segment PT = 12 cm and secant intersects circle at A, B with PA = 8 cm. Find AB.",
        },
        steps: [
          {
            text: {
              mr: "स्पर्शिका-छेदिका खंड प्रमेयानुसार:",
              semi: "By Tangent-Secant Segment Theorem:",
              en: "By Tangent-Secant Segment Theorem:",
            },
            latex: "PT^2 = PA \\times PB \\implies 12^2 = 8 \\times PB \\implies PB = \\frac{144}{8} = 18\\text{ cm}",
          },
          {
            text: {
              mr: "P-A-B एकरेषीय असल्याने जीवा AB काढा:",
              semi: "Since P-A-B are collinear, find AB = PB - PA:",
              en: "Find AB = PB - PA:",
            },
            latex: "AB = PB - PA = 18 - 8 = 10\\text{ cm}",
          },
        ],
        finalAnswer: {
          mr: "AB = 10 सेमी (18 सेमी वर थांबू नका!).",
          semi: "AB = 10 cm (Do not stop at PB = 18!).",
          en: "AB = 10 cm.",
        },
      },
    ],
    chapterHubHref: "/books/geometry/circle/",
  },
  {
    chapterId: "constructions",
    bookId: "geometry",
    chapterNumber: 4,
    title: {
      mr: "भौमितिक रचना",
      semi: "Geometric Constructions",
      en: "Geometric Constructions",
    },
    weightageMarks: "7 Marks (100% Drawing Chapter!)",
    examProbabilityLabel: {
      mr: "समरूप त्रिकोण रचना (3 गुण) आणि 'केंद्राचा उपयोग न करता स्पर्शिका' (2–3 गुण) दरवर्षी येतात.",
      semi: "Similar Triangle (Common/Separate vertex) & 'Tangent WITHOUT using centre' appear in almost every paper.",
      en: "Similar Triangle Construction & Tangent without using Centre are practically guaranteed questions.",
    },
    blueprintSummary: {
      mr: "Q.1 (1M): रेषाखंडाचे भाग पाडण्यासाठी किरणांवर किती समान कंस काढाल? • Q.2 (2M): केंद्राचा वापर करून स्पर्शिका • Q.3/Q.4 (3–4M): समरूप त्रिकोण रचना + केंद्राशिवाय स्पर्शिका / बाह्य बिंदूतून स्पर्शिका.",
      semi: "Q.1 (1M): Number of arcs on ray • Q.2 (2M): Tangent using centre • Q.3/4 (3–4M): Similar triangle & Tangent without centre / from exterior point.",
      en: "Q.1: Ray arc count • Q.2: Tangent via centre • Q.3/4: Similar triangle & Tangent without centre / external point.",
    },
    formulasAndShortcuts: [
      {
        id: "con-scale",
        title: {
          mr: "वेगळ्या शिरोबिंदूंचे समरूप त्रिकोण — बाजूंचे गणित",
          semi: "Separate Vertices Similar Triangle Calculation (4.1)",
          en: "Separate Similar Triangles Scale Rule",
        },
        latex:
          "\\frac{AB}{PQ}=\\frac{BC}{QR}=\\frac{AC}{PR}=\\frac{p}{q} \\implies PQ = AB \\times \\frac{q}{p}",
        note: {
          mr: "जर दोन्ही त्रिकोणांमध्ये एकही सामाईक बिंदू (Common Vertex) नसेल, तर आधी गुणोत्तर वापरून तिन्ही बाजूंची लांबी काढणे अनिवार्य असते!",
          semi: "If NO vertex is common (e.g., △ABC ~ △PQR), you MUST first calculate all 3 new side lengths, then draw both triangles!",
          en: "No common vertex → Compute all 3 new sides via proportion first, then construct both triangles.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "con-common",
        title: {
          mr: "सामाईक शिरोबिंदू रचना (Common Vertex - 4.1)",
          semi: "Common Vertex Ray Rule (4.1)",
          en: "Common Vertex Ray Arc Rule",
        },
        latex:
          "\\text{Total arcs on ray} = \\max(p, q)\\;\\mid\\;\\text{Greater numerator}\\Rightarrow\\text{Outside};\\;\\text{Smaller}\\Rightarrow\\text{Inside}",
        note: {
          mr: "उदा. △ABC ~ △AEF आणि AB/AE = 7/4 असल्यास: किरण AX वर मोठी संख्या ७ कंस काढा; ७ वा व ४ था कंस वापरून समांतर रेषा काढा.",
          semi: "E.g., AB/AE = 7/4 → Mark max(7,4) = 7 arcs; join A7 to C, draw parallel from A4 → smaller triangle inside!",
          en: "Mark max(p,q) equal arcs on ray; if target ratio < 1, new triangle falls inside, else outside.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "con-tan",
        title: {
          mr: "वर्तुळाला स्पर्शिका काढण्याच्या ३ पद्धती (4.2)",
          semi: "3 Tangent Construction Methods (4.2)",
          en: "3 Tangent Construction Methods",
        },
        latex:
          "\\text{1) Using Centre: }r\\perp\\text{Tangent}\\;\\mid\\;\\text{2) No Centre: Equal Inscribed }\\angle\\;\\mid\\;\\text{3) Outside Pt: }\\perp\\text{ bisector of }OP",
        note: {
          mr: "बाह्य बिंदू P मधून स्पर्शिका काढताना OP चा लंबदुभाजक काढून मध्यबिंदू M पासून वर्तुळ काढतात — नेहमी २ स्पर्शिका मिळतात!",
          semi: "From exterior point P: draw perpendicular bisector of OP to get midpoint M, draw circle with radius MP → 2 tangents!",
          en: "From external point P: bisect OP at M, draw circle of radius MP to cut given circle at T1, T2 → 2 tangents.",
        },
        tag: "Concept",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "con-m1",
        wrong: {
          mr: "'केंद्राचा उपयोग न करता स्पर्शिका काढा' या प्रश्नात केंद्रापासून त्रिज्या काढून 90° कोन करणे.",
          semi: "Using the circle's centre when the question strictly says 'without using the centre'.",
          en: "Drawing a radius from the centre when asked 'without using the centre'.",
        },
        right: {
          mr: "अंतर्लिखित कोनाची जीवा AB काढा, केंद्राचा उपयोग न करता P वर समान कोन (Chord-Arc) रचा — झीरो मार्क्स वाचवा!",
          semi: "Draw any chord PA & third vertex B on circle; copy ∠PBA onto PA at P (Alternate Segment Method) without touching the centre!",
          en: "Draw an inscribed △PBA and copy ∠PBA onto chord PA at P — never mark the centre!",
        },
      },
      {
        id: "con-m2",
        wrong: {
          mr: "कच्ची आकृती (Rough Figure), कंस खुणा (Arcs) आणि बाजूंची मापे न लिहिणे.",
          semi: "Skipping the Rough Figure or erasing construction arcs.",
          en: "Omitting Rough Figure or erasing compass construction arcs.",
        },
        right: {
          mr: "उजव्या बाजूला कच्ची आकृती काढा, सर्व कंस स्पष्ट ठेवा आणि मापे (सेमी/कंस नावे) नक्की लिहा.",
          semi: "Always draw a labeled Rough Figure (top right), keep compass arcs clear, and write units.",
          en: "Draw a labeled Rough Figure, keep all compass arcs visible, and write dimensions cleanly.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "con-ex1",
        marksLabel: {
          mr: "३ गुण • वेगळे शिरोबिंदू माप गणना",
          semi: "3 Marks • Separate Triangles Side Pre-Calculation",
          en: "3 Marks • Separate Similar Triangle Pre-Calc",
        },
        question: {
          mr: "△ABC ~ △PQR, AB = 5.4 सेमी, BC = 4.2 सेमी, AC = 6.0 सेमी आणि AB : PQ = 3 : 2, तर △PQR च्या बाजू काढा.",
          semi: "△ABC ~ △PQR, AB=5.4 cm, BC=4.2 cm, AC=6.0 cm and AB:PQ = 3:2. Find sides of △PQR before drawing.",
          en: "If △ABC ~ △PQR with AB=5.4, BC=4.2, AC=6.0 cm and AB:PQ = 3:2, find the sides of △PQR.",
        },
        steps: [
          {
            text: {
              mr: "समरूप त्रिकोणांच्या संगत बाजू प्रमाणात असतात ⇒ प्रत्येक बाजूला 2/3 ने गुणू:",
              semi: "Corresponding sides are proportional → multiply each side of △ABC by 2/3:",
              en: "Each side of △PQR is (2/3) times the corresponding side of △ABC:",
            },
            latex:
              "PQ = 5.4\\times\\frac{2}{3}=3.6\\text{ cm},\\quad QR = 4.2\\times\\frac{2}{3}=2.8\\text{ cm},\\quad PR = 6.0\\times\\frac{2}{3}=4.0\\text{ cm}",
          },
        ],
        finalAnswer: {
          mr: "PQ = 3.6 सेमी, QR = 2.8 सेमी, PR = 4.0 सेमी (आता दोन्ही त्रिकोण कंपासने काढा).",
          semi: "PQ = 3.6 cm, QR = 2.8 cm, PR = 4.0 cm (Now construct both cleanly!).",
          en: "PQ = 3.6 cm, QR = 2.8 cm, PR = 4.0 cm.",
        },
      },
    ],
    chapterHubHref: "/books/geometry/constructions/",
  },
  {
    chapterId: "coordinate-geometry",
    bookId: "geometry",
    chapterNumber: 5,
    title: {
      mr: "निर्देशक भूमिती",
      semi: "Co-ordinate Geometry",
      en: "Co-ordinate Geometry",
    },
    weightageMarks: "7 Marks (with options)",
    examProbabilityLabel: {
      mr: "अंतर सूत्र (5.1), विभाजन सूत्र (5.2 - गुणोत्तर m:n किंवा x-अक्षावरील बिंदू) व रेषेचा चढ (Slope - 5.3) निश्चित विचारले जातात.",
      semi: "Distance Formula, Section Formula (finding ratio m:n), Midpoint/Centroid, and Slope Collinearity are board staples.",
      en: "Distance Formula, Section Formula (ratio m:n), Centroid, and Slope Collinearity are high-probability topics.",
    },
    blueprintSummary: {
      mr: "Q.1: अंतर / चढ = tanθ / मध्यबिंदू • Q.2: विभाजन सूत्र / एकरेषीय बिंदू तपासा • Q.3 (3M): गुणोत्तर m:n काढा / चौकोनाचा प्रकार (समभुज/चौरस/समांतरभुज) सिद्ध करा.",
      semi: "Q.1: Distance / Slope = tanθ / Midpoint • Q.2: Centroid / Collinear points • Q.3 (3M): Ratio m:n or Rhombus/Parallelogram proof.",
      en: "Q.1: Distance / Slope / Midpoint • Q.2: Centroid / Collinearity • Q.3: Ratio m:n or Quadrilateral verification.",
    },
    formulasAndShortcuts: [
      {
        id: "coord-dist",
        title: {
          mr: "अंतर सूत्र व एकरेषीय बिंदू (5.1)",
          semi: "Distance Formula (5.1)",
          en: "Distance Formula",
        },
        latex:
          "d(A,B)=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\qquad d(O,P)=\\sqrt{x^2+y^2}",
        note: {
          mr: "x-अक्षावरील बिंदू = (x, 0); y-अक्षावरील बिंदू = (0, y); आरंभबिंदू O = (0, 0).",
          semi: "Point on X-axis = (x, 0); Point on Y-axis = (0, y). Both coordinates equal for (0,0) distance.",
          en: "Point on X-axis has y = 0 → (x, 0); on Y-axis has x = 0 → (0, y).",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "coord-sec",
        title: {
          mr: "विभाजन, मध्यबिंदू व मध्यगासंपात सूत्रे (5.2)",
          semi: "Section, Midpoint & Centroid Formulas (5.2)",
          en: "Section, Midpoint & Centroid Formulas",
        },
        latex:
          "P=\\left(\\frac{mx_2+nx_1}{m+n},\\;\\frac{my_2+ny_1}{m+n}\\right)\\;\\mid\\;M=\\left(\\frac{x_1+x_2}{2},\\;\\frac{y_1+y_2}{2}\\right)\\;\\mid\\;G=\\left(\\frac{\\sum x}{3},\\;\\frac{\\sum y}{3}\\right)",
        note: {
          mr: "तिरपा गुणाकार लक्षात ठेवा: m हा B(x2,y2) सोबत आणि n हा A(x1,y1) सोबत गुणतो!",
          semi: "Cross-pair trick: 'm' multiplies (x2, y2) and 'n' multiplies (x1, y1)!",
          en: "Cross-multiply rule: m pairs with (x2, y2) and n pairs with (x1, y1).",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "coord-slope",
        title: {
          mr: "रेषेचा चढ (Slope) व एकरेषीयता (5.3)",
          semi: "Slope of Line & Collinearity Check (5.3)",
          en: "Slope of a Line & Collinearity",
        },
        latex: "m = \\frac{y_2-y_1}{x_2-x_1} = \\tan\\theta,\\qquad \\text{Collinear} \\iff \\text{Slope}(AB)=\\text{Slope}(BC)",
        note: {
          mr: "समांतर रेषांचे चढ समान (m1 = m2); x-अक्षाला समांतर रेषेचा चढ = 0.",
          semi: "Parallel lines have equal slopes! Slope test is much faster than Distance test for collinearity.",
          en: "Parallel lines have equal slopes. Checking Slope(AB) = Slope(BC) is the fastest collinearity test.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "coord-m1",
        wrong: {
          mr: "विभाजन सूत्रात (mx1 + nx2)/(m+n) घेणे.",
          semi: "Mixing up mx2 + nx1 into mx1 + nx2 in the Section Formula.",
          en: "Swapping x1 and x2 in Section Formula (writing mx1 + nx2).",
        },
        right: {
          mr: "नेहमी m × दुसरा बिंदू + n × पहिला बिंदू घ्या: (mx2 + nx1)/(m+n).",
          semi: "Always pair m with 2nd point (x2,y2) and n with 1st point (x1,y1).",
          en: "Always use (mx2 + nx1)/(m+n) — m goes with the second point!",
        },
      },
      {
        id: "coord-m2",
        wrong: {
          mr: "चढात (x2 - x1)/(y2 - y1) असा x वरती व y खाली घेणे.",
          semi: "Putting (x2 - x1) in numerator instead of (y2 - y1) for Slope.",
          en: "Flipping the Slope formula to Δx / Δy instead of Δy / Δx.",
        },
        right: {
          mr: "चढ (Slope) म्हणजे नेहमी y चा फरक भागिले x चा फरक: (y2 - y1)/(x2 - x1).",
          semi: "Slope is always Rise over Run = (y2 - y1) / (x2 - x1).",
          en: "Slope is strictly (y2 - y1) / (x2 - x1).",
        },
      },
    ],
    solvedExamples: [
      {
        id: "coord-ex1",
        marksLabel: {
          mr: "३ गुण • गुणोत्तर m:n व k काढणे (अति-संभाव्य)",
          semi: "3 Marks • Ratio m:n & Missing Coordinate",
          en: "3 Marks • Section Formula Ratio Pattern",
        },
        question: {
          mr: "बिंदू P(k, 7) हा A(8, 9) आणि B(1, 2) यांना जोडणाऱ्या रेषाखंडाचे कोणत्या गुणोत्तरात विभाजन करतो? तसेच k काढा.",
          semi: "Find the ratio in which P(k, 7) divides seg joining A(8, 9) and B(1, 2), and find k.",
          en: "In what ratio does P(k, 7) divide the segment joining A(8, 9) and B(1, 2)? Find k.",
        },
        steps: [
          {
            text: {
              mr: "P(k,7) चे y-निर्देशक माहित असल्याने आधी y साठी विभाजन सूत्र लावू:",
              semi: "Since y = 7 is known, apply Section Formula for y first:",
              en: "Use the known y-coordinate first to get m:n:",
            },
            latex:
              "7 = \\frac{m(2) + n(9)}{m + n} \\implies 7m + 7n = 2m + 9n \\implies 5m = 2n \\implies \\frac{m}{n} = \\frac{2}{5}",
          },
          {
            text: {
              mr: "आता m = 2, n = 5 ठेवून k (x-निर्देशक) काढा:",
              semi: "Now substitute m : n = 2 : 5 for x = k:",
              en: "Substitute m : n = 2 : 5 to find k:",
            },
            latex: "k = \\frac{2(1) + 5(8)}{2 + 5} = \\frac{42}{7} = 6",
          },
        ],
        finalAnswer: {
          mr: "गुणोत्तर m : n = 2 : 5 आणि k = 6.",
          semi: "Ratio = 2 : 5 and k = 6.",
          en: "Ratio is 2 : 5 and k = 6.",
        },
      },
      {
        id: "coord-ex2",
        marksLabel: {
          mr: "२ गुण • चढावरून एकरेषीयता तपासणे (5.3)",
          semi: "2 Marks • Collinearity via Slope Check",
          en: "2 Marks • Slope Collinearity Test",
        },
        question: {
          mr: "बिंदू A(1, -3), B(2, -5) आणि C(-4, 7) हे एकरेषीय (Collinear) आहेत का ते रेषेच्या चढावरून ठरवा.",
          semi: "Check using Slope if points A(1, -3), B(2, -5) and C(-4, 7) are collinear.",
          en: "Determine whether A(1, -3), B(2, -5), and C(-4, 7) are collinear using slopes.",
        },
        steps: [
          {
            text: {
              mr: "रेषा AB व रेषा BC चे चढ (Slopes) काढा:",
              semi: "Compute Slope(AB) and Slope(BC):",
              en: "Find Slope of AB and Slope of BC:",
            },
            latex:
              "m_{AB}=\\frac{-5-(-3)}{2-1}=\\frac{-2}{1}=-2,\\qquad m_{BC}=\\frac{7-(-5)}{-4-2}=\\frac{12}{-6}=-2",
          },
        ],
        finalAnswer: {
          mr: "Slope(AB) = Slope(BC) = -2 आणि बिंदू B सामाईक आहे ⇒ A, B, C एकरेषीय आहेत.",
          semi: "Slope(AB) = Slope(BC) = -2 with common point B → Points are collinear.",
          en: "Equal slopes (-2) with common point B prove A, B, C are collinear.",
        },
      },
    ],
    chapterHubHref: "/books/geometry/coordinate-geometry/",
  },
  {
    chapterId: "trigonometry",
    bookId: "geometry",
    chapterNumber: 6,
    title: {
      mr: "त्रिकोणमिती",
      semi: "Trigonometry",
      en: "Trigonometry",
    },
    weightageMarks: "7 Marks (with options)",
    examProbabilityLabel: {
      mr: "LHS = RHS सिद्धता प्रश्न (6.1 — 3 गुण) आणि उंची-अंतर वर्ड प्रॉब्लेम (6.2 — 3–4 गुण) अत्यंत संभाव्य.",
      semi: "LHS = RHS Identity Proofs (3M) and Height & Distance problems (tan 30°/45°/60°) are high-probability picks.",
      en: "Identity Proofs (LHS = RHS) and Height & Distance word problems appear reliably every year.",
    },
    blueprintSummary: {
      mr: "Q.1: 0°–90° किंमत / नित्यसमानता • Q.2: sinθ वरून cosθ, tanθ काढा • Q.3 (3M): वर्गमूळ किंवा अपूर्णांक 'सिद्ध करा' • Q.4 (3–4M): टॉवर/दीपस्तंभ/पक्षी उंची-अंतर प्रश्न.",
      semi: "Q.1: Table value / identity • Q.2: Find cosθ, tanθ from sinθ • Q.3 (3M): Prove That identities • Q.4: Height & Distance.",
      en: "Q.1: Values & identities • Q.2: Ratio conversion • Q.3 (3M): Prove That • Q.4: Elevation/Depression word problems.",
    },
    formulasAndShortcuts: [
      {
        id: "trig-identities",
        title: {
          mr: "तीन मूलभूत त्रिकोणमितीय नित्यसमानता (6.1)",
          semi: "3 Core Trigonometric Identities (6.1)",
          en: "3 Pythagorean Identities",
        },
        latex:
          "\\sin^2\\theta+\\cos^2\\theta=1\\;\\mid\\;1+\\tan^2\\theta=\\sec^2\\theta\\;\\mid\\;1+\\cot^2\\theta=\\operatorname{cosec}^2\\theta",
        note: {
          mr: "व्यस्त संबंध: cosec = 1/sin, sec = 1/cos, cot = 1/tan; tan = sin/cos, cot = cos/sin.",
          semi: "Prove-That Golden Rule: Convert tan, cot, sec, cosec everything into sinθ and cosθ!",
          en: "Golden Tip for Proofs: Convert tan, cot, sec, cosec into sinθ and cosθ when stuck.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "trig-table",
        title: {
          mr: "०° ते ९०° प्रमाण कोन व उंची-अंतर शॉर्टकट (6.2)",
          semi: "Standard Angles & tan 30°/45°/60° Quick Table",
          en: "Standard Angles & Elevation/Depression Table",
        },
        latex:
          "\\sin 30^\\circ=\\frac{1}{2},\\;\\sin 45^\\circ=\\frac{1}{\\sqrt{2}},\\;\\sin 60^\\circ=\\frac{\\sqrt{3}}{2}\\;\\mid\\;\\tan 30^\\circ=\\frac{1}{\\sqrt{3}},\\;\\tan 45^\\circ=1,\\;\\tan 60^\\circ=\\sqrt{3}",
        note: {
          mr: "अवनत कोन (Angle of Depression) आकृतीत वरून खाली समांतर रेषेमुळे एकांतर कोनाने खालच्या त्रिकोणात येतो!",
          semi: "Always show the horizontal line at top + Alternate Angles reason when drawing Angle of Depression!",
          en: "For Angle of Depression, draw the top horizontal ray and cite Alternate Angles to bring θ into the triangle.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "trig-m1",
        wrong: {
          mr: "अवनत कोन (Angle of Depression) सरळ उभ्या भिंतीसोबत किंवा पायाशी दाखवणे.",
          semi: "Marking Angle of Depression with the vertical pole instead of the horizontal line of sight.",
          en: "Marking Angle of Depression against the vertical line instead of the horizontal ray.",
        },
        right: {
          mr: "उन्नत व अवनत दोन्ही कोन नेहमी क्षैतिज (Horizontal) रेषेसोबत मोजतात; अवनत कोन आकृतीत वर क्षैतिज रेषा दाखवून समजावून लिहा.",
          semi: "Both Elevation and Depression are ALWAYS measured from the Horizontal line!",
          en: "Both Elevation and Depression are measured from the Horizontal line.",
        },
      },
      {
        id: "trig-m2",
        wrong: {
          mr: "सिद्धतेत √(1 - sin²θ) ला 1 - sinθ लिहिणे.",
          semi: "Writing √(1 - sin²θ) as 1 - sinθ.",
          en: "Wrongly simplifying √(1 - sin²θ) as 1 - sinθ.",
        },
        right: {
          mr: "1 - sin²θ = cos²θ ⇒ √(1 - sin²θ) = √(cos²θ) = cosθ.",
          semi: "1 - sin²θ = cos²θ, so its square root is cosθ!",
          en: "Use identity 1 - sin²θ = cos²θ first, then take square root → cosθ.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "trig-ex1",
        marksLabel: {
          mr: "३ गुण • वर्गमूळ सिद्धता (Most Repeated)",
          semi: "3 Marks • Square-Root Prove That Favourite",
          en: "3 Marks • Classic Identity Proof",
        },
        question: {
          mr: "सिद्ध करा: √((1 - sinθ)/(1 + sinθ)) = secθ - tanθ.",
          semi: "Prove that: √((1 - sinθ)/(1 + sinθ)) = secθ - tanθ.",
          en: "Prove that: √((1 - sinθ)/(1 + sinθ)) = secθ - tanθ.",
        },
        steps: [
          {
            text: {
              mr: "LHS च्या अंशाला व छेदाला (1 - sinθ) ने गुणू:",
              semi: "Multiply numerator and denominator inside the root by conjugate (1 - sinθ):",
              en: "Rationalize denominator inside the square root by (1 - sinθ):",
            },
            latex:
              "\\text{LHS}=\\sqrt{\\frac{(1-\\sin\\theta)(1-\\sin\\theta)}{(1+\\sin\\theta)(1-\\sin\\theta)}}=\\sqrt{\\frac{(1-\\sin\\theta)^2}{1-\\sin^2\\theta}}",
          },
          {
            text: {
              mr: "1 - sin²θ = cos²θ वापरून वर्गमूळ काढू:",
              semi: "Replace 1 - sin²θ = cos²θ and take square root:",
              en: "Use 1 - sin²θ = cos²θ and simplify:",
            },
            latex:
              "=\\frac{1-\\sin\\theta}{\\cos\\theta}=\\frac{1}{\\cos\\theta}-\\frac{\\sin\\theta}{\\cos\\theta}=\\sec\\theta-\\tan\\theta=\\text{RHS}",
          },
        ],
        finalAnswer: {
          mr: "LHS = RHS सिद्ध झाले.",
          semi: "Hence LHS = RHS proved.",
          en: "LHS = RHS proved.",
        },
      },
      {
        id: "trig-ex2",
        marksLabel: {
          mr: "३ गुण • अवनत कोन (6.2)",
          semi: "3 Marks • Angle of Depression Problem",
          en: "3 Marks • Height & Distance (6.2)",
        },
        question: {
          mr: "60 मी उंच दीपगृहावरून समुद्रातील जहाजाकडे पाहताना अवनत कोन 60° होतो, तर जहाज दीपगृहापासून किती दूर आहे? (√3 = 1.73)",
          semi: "From a 60 m lighthouse, angle of depression of a ship is 60°. How far is the ship from the base?",
          en: "From the top of a 60 m lighthouse, the angle of depression of a ship is 60°. Find the ship's distance from the lighthouse.",
        },
        steps: [
          {
            text: {
              mr: "एकांतर कोनांमुळे जहाजाशी उन्नत कोन = 60°. काटकोन त्रिकोणात tan 60° लावू:",
              semi: "By alternate angles, angle at ship = 60°. Apply tan 60° = Opposite / Adjacent:",
              en: "By alternate angles, angle inside triangle = 60°. Apply tan 60°:",
            },
            latex:
              "\\tan 60^\\circ = \\frac{60}{d} \\implies \\sqrt{3} = \\frac{60}{d} \\implies d = \\frac{60}{\\sqrt{3}} = 20\\sqrt{3} = 34.6\\text{ m}",
          },
        ],
        finalAnswer: {
          mr: "जहाज दीपगृहापासून 20√3 मी (34.6 मी) अंतरावर आहे.",
          semi: "Ship is 20√3 m (≈ 34.6 m) away from the lighthouse.",
          en: "Distance = 20√3 m (≈ 34.6 m).",
        },
      },
    ],
    chapterHubHref: "/books/geometry/trigonometry/",
  },
  {
    chapterId: "mensuration",
    bookId: "geometry",
    chapterNumber: 7,
    title: {
      mr: "महत्त्वमापन",
      semi: "Mensuration (Surface Area & Volume)",
      en: "Mensuration",
    },
    weightageMarks: "10 Marks (High-Scoring Formula Chapter!)",
    examProbabilityLabel: {
      mr: "शंकूचा छेद (Frustum - 7.2), वर्तुळपाकळी व वर्तुळखंड (7.3–7.4) आणि वितळवून नवीन आकार (Melt & Recast) बोर्डात हमखास येतात.",
      semi: "Frustum of Cone (7.2), Sector & Segment (7.3–7.4), and Melt & Recast problems are top board favourites.",
      en: "Frustum of Cone, Sector/Segment of Circle, and Melt & Recast problems appear almost every year.",
    },
    blueprintSummary: {
      mr: "Q.1: घनाचे घनफळ / वर्तुळकंस लांबी • Q.2: गोलक / शंकू पृष्ठफळ • Q.3 (3M): वर्तुळपाकळी व वर्तुळखंड / शंकूचा छेद • Q.4 (4M): टाकी/बादली/संयुक्त घन आकृती.",
      semi: "Q.1: Cube/Arc length • Q.2: Sphere/Cone CSA • Q.3 (3M): Sector/Segment & Frustum • Q.4 (4M): Combined solid / Bucket capacity.",
      en: "Q.1: Basic 3D & arc • Q.2: Sphere/Cone • Q.3: Sector/Segment & Frustum • Q.4: Combined solids & capacity.",
    },
    formulasAndShortcuts: [
      {
        id: "men-sector",
        title: {
          mr: "कंस लांबी, वर्तुळपाकळी (Sector) व वर्तुळखंड (Segment)",
          semi: "Arc Length, Sector & Segment Formulas (7.3–7.4)",
          en: "Arc Length, Sector & Segment Formulas",
        },
        latex:
          "l=\\frac{\\theta}{360}\\times 2\\pi r,\\quad A_{\\text{sector}}=\\frac{\\theta}{360}\\pi r^2=\\frac{l\\cdot r}{2},\\quad A_{\\text{seg}}=A_{\\text{sector}}-\\frac{1}{2}r^2\\sin\\theta",
        note: {
          mr: "जेव्हा कंसाची लांबी (l) व त्रिज्या (r) दिलेली असते (θ नाही), तेव्हा A = (l × r)/2 लगेच वापरा!",
          semi: "Shortcut: When arc length (l) & radius (r) are given (without θ), use A = (l × r) / 2!",
          en: "Use Area = (l × r) / 2 directly whenever arc length l and radius r are given.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "men-frustum",
        title: {
          mr: "शंकूचा छेद (Frustum of Cone - 7.2)",
          semi: "Frustum of a Cone (7.2 — Board Hot Pick)",
          en: "Frustum of a Cone Formulas (7.2)",
        },
        latex:
          "l=\\sqrt{h^2+(r_1-r_2)^2},\\; CSA=\\pi(r_1+r_2)l,\\; V=\\frac{1}{3}\\pi h(r_1^2+r_2^2+r_1 r_2)",
        note: {
          mr: "उघड्या बादलीचे एकूण पृष्ठफळ विचारल्यास: CSA + फक्त तळाचे वर्तुळ (π r2²) घ्या, वरचे झाकण नाही! १ लिटर = 1000 सेमी³.",
          semi: "Open Bucket TSA = π(r1+r2)l + πr2² (bottom only!). Remember 1 Litre = 1000 cm³.",
          en: "For an open bucket, include ONLY one circular base (πr2²). Conversion: 1000 cm³ = 1 Litre.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "men-solids",
        title: {
          mr: "दंडगोल, शंकू व गोलक संक्षिप्त तक्ता (7.1)",
          semi: "Cylinder, Cone & Sphere Quick Pack",
          en: "Cylinder, Cone & Sphere Summary",
        },
        latex:
          "\\text{Cyl }V=\\pi r^2 h,\\;\\text{Cone }V=\\frac{1}{3}\\pi r^2 h,\\;\\text{Sphere }V=\\frac{4}{3}\\pi r^3,\\;\\text{Sphere }A=4\\pi r^2",
        note: {
          mr: "एक घन वितळवून दुसरे अनेक गोळे बनवताना नेहमी: संख्या N = (मोठ्याचे घनफळ) / (एका लहान आकाराचे घनफळ).",
          semi: "Melt & Recast: Volume remains constant! Number of objects = Big Volume / Small Volume (cancel π early!).",
          en: "Melt & Recast: Cancel π on both sides before calculating N = Big Volume / Small Volume!",
        },
        tag: "Shortcut",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "men-m1",
        wrong: {
          mr: "व्यास (d) दिला असताना त्रिज्येच्या जागी थेट d ठेवणे किंवा प्रश्नातील π = 3.14 दुर्लक्ष करून 22/7 घेणे.",
          semi: "Using diameter 'd' directly instead of r = d/2, or ignoring given π = 3.14 vs 22/7.",
          en: "Plugging diameter d directly instead of r = d/2, or using wrong π value.",
        },
        right: {
          mr: "प्रथम ओळ लिहा: r = d / 2, आणि प्रश्नात π = 3.14 दिले असल्यास तेच वापरा.",
          semi: "First line: convert d → r = d/2, and strictly use the π value printed in the question.",
          en: "Always convert d → r = d/2 on Line 1, and follow the question's π instruction.",
        },
      },
      {
        id: "men-m2",
        wrong: {
          mr: "शंकूच्या छेदात तिरकस उंचीसाठी (r1 + r2)² घेणे किंवा क्षमतेला लिटरमध्ये बदलताना 100 ने भागणे.",
          semi: "Using (r1 + r2)² in slant height l, or dividing cm³ by 100 instead of 1000 for litres.",
          en: "Writing (r1 + r2)² instead of (r1 - r2)² in frustum slant height, or dividing cm³ by 100 for litres.",
        },
        right: {
          mr: "लक्षात ठेवा: l = √[h² + (r1 - r2)²] (वजाबाकी!) आणि 1 Litre = 1000 cm³.",
          semi: "Slant height has MINUS (r1 - r2)²; 1 Litre = 1000 cm³ (divide by 1000!).",
          en: "Frustum slant height uses MINUS: √[h² + (r1 - r2)²]; 1 Litre = 1000 cm³.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "men-ex1",
        marksLabel: {
          mr: "३ गुण • शंकूचा छेद बादली क्षमता (7.2 Board Favourite)",
          semi: "3 Marks • Frustum Bucket Capacity (Litres)",
          en: "3 Marks • Frustum Volume in Litres",
        },
        question: {
          mr: "शंकूच्या छेदाच्या आकाराच्या बादलीची उंची 45 सेमी असून दोन वर्तुळाकार बाजूंच्या त्रिज्या 28 सेमी व 7 सेमी आहेत. बादलीत किती लिटर पाणी मावेल? (π = 22/7)",
          semi: "Height of a frustum bucket is 45 cm and radii are 28 cm and 7 cm. Find how many litres of water it can hold (π = 22/7).",
          en: "A frustum bucket has height 45 cm and circular end radii 28 cm and 7 cm. Find its capacity in litres (π = 22/7).",
        },
        steps: [
          {
            text: {
              mr: "r1 = 28, r2 = 7, h = 45 शंकूच्या छेदाच्या घनफळ सूत्रात ठेवू:",
              semi: "Put r1 = 28, r2 = 7, h = 45 in Frustum Volume formula:",
              en: "Substitute r1 = 28, r2 = 7, h = 45 into Volume:",
            },
            latex:
              "V = \\frac{1}{3}\\times\\frac{22}{7}\\times 45\\times (28^2 + 7^2 + 28\\times 7) = \\frac{22}{7}\\times 15\\times (784+49+196)",
          },
          {
            text: {
              mr: "कंसाची बेरीज = 1029 (7 ने भाग जातो = 147) आणि 1000 ने भागून लिटर काढा:",
              semi: "1029 / 7 = 147 → multiply, then divide cm³ by 1000 for litres:",
              en: "Simplify 1029/7 = 147, then convert cm³ to litres:",
            },
            latex:
              "V = 22 \\times 15 \\times 147 = 48,510\\text{ cm}^3 = \\frac{48510}{1000} = 48.51\\text{ Litres}",
          },
        ],
        finalAnswer: {
          mr: "बादलीत 48.51 लिटर पाणी मावेल.",
          semi: "Bucket holds 48.51 Litres of water.",
          en: "The bucket can hold 48.51 Litres of water.",
        },
      },
      {
        id: "men-ex2",
        marksLabel: {
          mr: "२ गुण • वर्तुळपाकळी शॉर्टकट (A = lr / 2)",
          semi: "2 Marks • Sector Area via Arc Length (7.3)",
          en: "2 Marks • Sector Area Shortcut (7.3)",
        },
        question: {
          mr: "एका वर्तुळाची त्रिज्या 7 सेमी व कंसाची लांबी 10 सेमी असल्यास त्या वर्तुळपाकळीचे क्षेत्रफळ काढा.",
          semi: "Find the area of a sector whose radius is 7 cm and arc length is 10 cm.",
          en: "Find the area of a sector with radius 7 cm and length of arc 10 cm.",
        },
        steps: [
          {
            text: {
              mr: "θ दिलेला नसल्याने थेट A = (l × r)/2 सूत्र वापरा:",
              semi: "Apply the direct formula A = (l × r) / 2:",
              en: "Use A = (l × r) / 2 directly:",
            },
            latex: "A_{\\text{sector}} = \\frac{l \\times r}{2} = \\frac{10 \\times 7}{2} = 35\\text{ cm}^2",
          },
        ],
        finalAnswer: {
          mr: "वर्तुळपाकळीचे क्षेत्रफळ = 35 चौ.सेमी.",
          semi: "Area of sector = 35 sq.cm.",
          en: "Area of the sector = 35 sq.cm.",
        },
      },
    ],
    chapterHubHref: "/books/geometry/mensuration/",
  },
];
