import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const CH3_GAME_DECK: ChapterGameDeck = {
  chapterId: "circle",
  chapterTitle: {
    mr: "प्रकरण ३: वर्तुळ • ६०s स्प्रिंट व सूत्र जोड्या",
    semi: "Ch. 3 Circle • Tangents, Touching Circles, Cyclic & Chords",
    en: "Ch. 3 Circle • Tangents, Touching Circles, Cyclic & Chords",
  },
  sprintSubtitle: {
    mr: "स्पर्शिका, स्पर्शवर्तुळे, चक्रीय चौकोन व जीवा प्रमेये स्प्रिंट",
    semi: "Tangents, Touching Circles, Cyclic & Chord Sprint",
    en: "Tangents, Touching Circles, Cyclic Quad & Chords",
  },
  matchSubtitle: {
    mr: "वर्तुळ प्रमेये व सूत्रे जोड्या लावा",
    semi: "Match Ch. 3 Theorems & Formulas",
    en: "Match Chapter 3 Theorems & Formulas",
  },
  sprintCards: [
    {
      id: "c-sp-1",
      prompt: {
        mr: "केंद्रापासून 12.5 सेमी अंतरावरील बिंदूतून काढलेला स्पर्शिकाखंड 12 सेमी असल्यास वर्तुळाचा व्यास किती? (संकीर्ण 3)",
        semi: "PS3 Q1(4): Point 12.5 cm away, tangent = 12 cm → Diameter?",
        en: "PS3 Q1(4): Tangent from point 12.5 cm from centre is 12 cm long. Diameter:",
      },
      promptLatex: "r = \\sqrt{12.5^2 - 12^2} \\implies d = \\;?",
      options: [
        { label: "7 cm", correct: true },
        { label: "3.5 cm", correct: false },
        { label: "14 cm", correct: false },
        { label: "24 cm", correct: false },
      ],
      hint: {
        mr: "त्रिज्या = √(156.25 − 144) = 3.5 सेमी ⇒ व्यास = 2 × 3.5 = 7 सेमी!",
        semi: "Radius = 3.5 cm ⇒ Diameter = 2r = 7 cm!",
        en: "r = √12.25 = 3.5 cm ⇒ Diameter = 7 cm.",
      },
    },
    {
      id: "c-sp-2",
      prompt: {
        mr: "बाह्यस्पर्शी दोन वर्तुळांच्या त्रिज्या 5.5 सेमी व 4.2 सेमी असल्यास केंद्रांतील अंतर किती?",
        semi: "Set 3.2 Q2: External touch radii 5.5 & 4.2 cm → Centre distance?",
        en: "Two externally touching circles have radii 5.5 cm and 4.2 cm. Distance:",
      },
      promptLatex: "d = R + r = 5.5 + 4.2",
      options: [
        { label: "9.7 cm", correct: true },
        { label: "1.3 cm", correct: false },
        { label: "8.8 cm", correct: false },
        { label: "4.85 cm", correct: false },
      ],
      hint: {
        mr: "बाह्यस्पर्शी ⇒ त्रिज्यांची बेरीज = 5.5 + 4.2 = 9.7 सेमी!",
        semi: "External touch ⇒ Sum = 5.5 + 4.2 = 9.7 cm!",
        en: "External touch: R + r = 5.5 + 4.2 = 9.7 cm.",
      },
    },
    {
      id: "c-sp-3",
      prompt: {
        mr: "अंतर्स्पर्शी दोन वर्तुळांच्या त्रिज्या 3.5 सेमी व 4.8 सेमी असल्यास केंद्रांतील अंतर किती?",
        semi: "Set 3.2 Q1: Internal touch radii 3.5 & 4.8 cm → Distance?",
        en: "Two internally touching circles have radii 3.5 cm and 4.8 cm. Distance:",
      },
      promptLatex: "d = |R - r| = 4.8 - 3.5",
      options: [
        { label: "1.3 cm", correct: true },
        { label: "8.3 cm", correct: false },
        { label: "2.3 cm", correct: false },
        { label: "1.5 cm", correct: false },
      ],
      hint: {
        mr: "अंतर्स्पर्शी ⇒ त्रिज्यांतील फरक = 4.8 − 3.5 = 1.3 सेमी!",
        semi: "Internal touch ⇒ Difference = 4.8 − 3.5 = 1.3 cm!",
        en: "Internal touch: R − r = 4.8 − 3.5 = 1.3 cm.",
      },
    },
    {
      id: "c-sp-4",
      prompt: {
        mr: "बाह्यस्पर्शी दोन वर्तुळांना जास्तीत जास्त किती सामाईक स्पर्शिका काढता येतात?",
        semi: "PS3 Q1(5): Max common tangents for 2 externally touching circles?",
        en: "How many common tangents can be drawn to 2 externally touching circles?",
      },
      promptLatex: "\\text{Max Common Tangents (External Touch)} = \\;?",
      options: [
        { label: "3", correct: true },
        { label: "1", correct: false },
        { label: "2", correct: false },
        { label: "4", correct: false },
      ],
      hint: {
        mr: "बाह्यस्पर्शी वर्तुळांना २ बाह्य + १ स्पर्शबिंदूतून = एकूण ३ सामाईक स्पर्शिका असतात!",
        semi: "2 outer + 1 at contact point = 3 common tangents!",
        en: "Two direct tangents + one through the point of contact = 3.",
      },
    },
    {
      id: "c-sp-5",
      prompt: {
        mr: "त्रिज्या 4.5 सेमी असलेल्या वर्तुळाच्या दोन समांतर स्पर्शिकांतील अंतर किती?",
        semi: "Set 3.1 Q4: Radius = 4.5 cm → Distance between parallel tangents?",
        en: "Distance between two parallel tangents of a circle of radius 4.5 cm:",
      },
      promptLatex: "r = 4.5\\text{ cm} \\implies d = 2r",
      options: [
        { label: "9 cm", correct: true },
        { label: "4.5 cm", correct: false },
        { label: "9√2 cm", latex: "9\\sqrt{2}\\text{ cm}", correct: false },
        { label: "13.5 cm", correct: false },
      ],
      hint: {
        mr: "समांतर स्पर्शिकांतील अंतर = व्यास = 2 × 4.5 = 9 सेमी!",
        semi: "Distance = Diameter = 2 × 4.5 = 9 cm!",
        en: "Distance between parallel tangents = Diameter = 9 cm.",
      },
    },
    {
      id: "c-sp-6",
      prompt: {
        mr: "तीन नैकरेषीय (non-collinear) बिंदूंतून जाणारी किती वर्तुळे काढता येतात?",
        semi: "How many circles pass through 3 non-collinear points?",
        en: "How many circles can pass through 3 non-collinear points?",
      },
      promptLatex: "3\\text{ non-collinear points} \\implies \\;?",
      options: [
        { label: "Unique 1", correct: true },
        { label: "0", correct: false },
        { label: "2", correct: false },
        { label: "Infinite", correct: false },
      ],
      hint: {
        mr: "तीन नैकरेषीय बिंदूंतून एक आणि एकच (Unique 1) वर्तुळ जाते!",
        semi: "3 non-collinear → Unique 1 circle (3 collinear → 0)!",
        en: "There is a unique circle passing through 3 non-collinear points.",
      },
    },
    {
      id: "c-sp-7",
      prompt: {
        mr: "जीवा AB आणि CD वर्तुळात E मध्ये छेदतात: AE = 5.6, EB = 10, CE = 8 तर ED किती? (PS3 Q1(7))",
        semi: "PS3 Q1(7): Internal chords AE=5.6, EB=10, CE=8 → ED?",
        en: "Chords AB & CD intersect inside at E. AE = 5.6, EB = 10, CE = 8 ⇒ ED:",
      },
      promptLatex: "AE \\times EB = CE \\times ED",
      options: [
        { label: "7", correct: true },
        { label: "8", correct: false },
        { label: "9", correct: false },
        { label: "11.2", correct: false },
      ],
      hint: {
        mr: "5.6 × 10 = 56 = 8 × ED ⇒ ED = 56/8 = 7!",
        semi: "5.6 × 10 = 8 × ED ⇒ ED = 56/8 = 7!",
        en: "ED = (5.6 × 10) / 8 = 56 / 8 = 7.",
      },
    },
    {
      id: "c-sp-8",
      prompt: {
        mr: "अर्धवर्तुळात अंतर्लिखित केलेला कोन नेहमी किती अंशाचा असतो?",
        semi: "Angle inscribed in a semicircle measures:",
        en: "An angle inscribed in a semicircle always measures:",
      },
      promptLatex: "\\angle\\text{ in semicircle} = \\frac{1}{2}(180^\\circ) = \\;?",
      options: [
        { label: "90°", correct: true },
        { label: "60°", correct: false },
        { label: "180°", correct: false },
        { label: "45°", correct: false },
      ],
      hint: {
        mr: "अर्धवर्तुळ कंसाचे माप 180° असल्याने अंतर्लिखित कोन = 180°/2 = 90° (काटकोन)!",
        semi: "Right angle (90°) always!",
        en: "Half of 180° = 90° (right angle).",
      },
    },
    {
      id: "c-sp-9",
      prompt: {
        mr: "चक्रीय चौकोन □ABCD च्या संमुख कोनांच्या मापांची बेरीज किती असते?",
        semi: "In cyclic □ABCD, sum of opposite angles =",
        en: "Opposite angles of a cyclic □ABCD are supplementary, summing to:",
      },
      promptLatex: "\\angle B + \\angle D = \\;?",
      options: [
        { label: "180°", correct: true },
        { label: "90°", correct: false },
        { label: "360°", correct: false },
        { label: "120°", correct: false },
      ],
      hint: {
        mr: "चक्रीय चौकोनाचे संमुख कोन परस्परांचे पूरक (180°) असतात!",
        semi: "Cyclic quadrilateral opposite angles sum to 180°!",
        en: "Theorem of cyclic quadrilateral: opposite angles sum to 180°.",
      },
    },
    {
      id: "c-sp-10",
      prompt: {
        mr: "रेख PS स्पर्शिकाखंड व रेषा P-Q-R वृत्तछेदिका: PQ = 3.6, QR = 6.4 तर PS किती? (पान ८०)",
        semi: "Solved Ex. p.80: Tangent PS, secant P-Q-R with PQ=3.6, QR=6.4 → PS?",
        en: "Solved Ex. p.80: PS is tangent segment, secant P-Q-R has PQ=3.6, QR=6.4. Find PS:",
      },
      promptLatex: "PS^2 = PQ \\times (PQ + QR) = 3.6 \\times 10",
      options: [
        { label: "6", correct: true },
        { label: "36", correct: false },
        { label: "4.8", correct: false },
        { label: "10", correct: false },
      ],
      hint: {
        mr: "PS² = 3.6 × (3.6 + 6.4) = 3.6 × 10 = 36 ⇒ PS = 6!",
        semi: "PS² = 3.6 × 10 = 36 ⇒ PS = 6!",
        en: "PS² = 3.6 × 10 = 36 ⇒ PS = 6.",
      },
    },
    {
      id: "c-sp-11",
      prompt: {
        mr: "बाह्यस्पर्शी वर्तुळे (त्रिज्या 4 व 6 सेमी) यांना C व D मध्ये स्पर्श करणाऱ्या थेट सामाईक स्पर्शिकाखंड CD ची लांबी किती? (3.2 Q5★)",
        semi: "Set 3.2 Q5★: External radii 4 & 6 cm → Direct common tangent CD =",
        en: "Set 3.2 Q5★: Externally touching circles (radii 4 cm, 6 cm). Length of direct common tangent CD:",
      },
      promptLatex: "CD = \\sqrt{10^2 - (6-4)^2} = \\;?",
      options: [
        { label: "4√6 cm", latex: "4\\sqrt{6}\\text{ cm}", correct: true },
        { label: "8 cm", correct: false },
        { label: "2√6 cm", latex: "2\\sqrt{6}\\text{ cm}", correct: false },
        { label: "6√2 cm", latex: "6\\sqrt{2}\\text{ cm}", correct: false },
      ],
      hint: {
        mr: "CD = √(10² − 2²) = √96 = 4√6 सेमी!",
        semi: "√(100 − 4) = √96 = 4√6 cm!",
        en: "CD = √(100 − 4) = √96 = 4√6 cm.",
      },
    },
    {
      id: "c-sp-12",
      prompt: {
        mr: "चक्रीय चौकोन ABCD मध्ये 2∠A = 3∠C असल्यास ∠C चे माप किती? (PS3 Q1(8))",
        semi: "PS3 Q1(8): Cyclic quad ABCD, 2∠A = 3∠C → Find ∠C?",
        en: "In cyclic □ABCD, 2∠A = 3∠C. Find measure of ∠C:",
      },
      promptLatex: "\\angle A + \\angle C = 180^\\circ,\\; 2\\angle A = 3\\angle C",
      options: [
        { label: "72°", correct: true },
        { label: "108°", correct: false },
        { label: "36°", correct: false },
        { label: "90°", correct: false },
      ],
      hint: {
        mr: "∠A = 1.5∠C ठेवल्यास 2.5∠C = 180° ⇒ ∠C = 72°!",
        semi: "2(180° − ∠C) = 3∠C ⇒ 5∠C = 360° ⇒ ∠C = 72°!",
        en: "1.5∠C + ∠C = 180° ⇒ 2.5∠C = 180° ⇒ ∠C = 72°.",
      },
    },
  ],
  matchRounds: [
    {
      id: "cir-r1",
      title: {
        mr: "फेरी १: स्पर्शिका व स्पर्शवर्तुळे",
        semi: "Round 1: Tangents & Touching Circles",
        en: "Round 1: Tangents & Touching Circles",
      },
      pairs: [
        { id: "cr1-a", left: "Tangent ⊥ Radius", rightLatex: "\\angle = 90^\\circ" },
        { id: "cr1-b", left: "External Point Tangents", rightLatex: "DP = DQ" },
        { id: "cr1-c", left: "Externally Touching", rightLatex: "d = R + r" },
        { id: "cr1-d", left: "Internally Touching", rightLatex: "d = |R - r|" },
      ],
    },
    {
      id: "cir-r2",
      title: {
        mr: "फेरी २: कोन व चक्रीय चौकोन",
        semi: "Round 2: Angles & Cyclic Quad",
        en: "Round 2: Inscribed Angles & Cyclic",
      },
      pairs: [
        { id: "cr2-a", left: "Inscribed Angle", rightLatex: "\\frac{1}{2}\\,m(\\text{arc})" },
        { id: "cr2-b", left: "Angle in Semicircle", rightLatex: "90^\\circ" },
        { id: "cr2-c", left: "Cyclic Opposite ∠s", rightLatex: "\\angle A + \\angle C = 180^\\circ" },
        { id: "cr2-d", left: "Complete Circle Arc", rightLatex: "360^\\circ" },
      ],
    },
    {
      id: "cir-r3",
      title: {
        mr: "फेरी ३: जीवा व छेदिका प्रमेये",
        semi: "Round 3: Chords & Secants",
        en: "Round 3: Intersecting Chords & Secants",
      },
      pairs: [
        { id: "cr3-a", left: "Chord Division (Int/Ext)", rightLatex: "AE\\cdot EB = CE\\cdot ED" },
        { id: "cr3-b", left: "Tangent-Secant Segment", rightLatex: "ET^2 = EA\\cdot EB" },
        { id: "cr3-c", left: "Chords Int. Angle", rightLatex: "\\tfrac{1}{2}(a_1 + a_2)" },
        { id: "cr3-d", left: "Secants Ext. Angle", rightLatex: "\\tfrac{1}{2}(a_1 - a_2)" },
      ],
    },
  ],
};
