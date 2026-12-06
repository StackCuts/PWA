import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const CH4_GAME_DECK: ChapterGameDeck = {
  chapterId: "constructions",
  chapterTitle: {
    mr: "प्रकरण ४: भौमितिक रचना चॅलेंज",
    semi: "Ch. 4: Constructions Arena",
    en: "Ch. 4: Constructions Arena",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत बाजूंचे प्रमाण, कंस भाग व स्पर्शिका रचनेची कसोटी!",
    semi: "60s Speed Sprint: Ratios, Parts, Tangent Count & Semicircle Proofs!",
    en: "Beat the 60s clock on Scale Ratios, Equal Divisions & Tangent Rules!",
  },
  matchSubtitle: {
    mr: "रचनेचे नियम व अचूक प्रमेय यांच्या ३ राउंडमध्ये जोड्या जुळवा.",
    semi: "Match Construction Cases to Exact Formulas & Methods in 3 Rounds.",
    en: "Pair Construction Cases & Formulas across 3 Interactive Rounds.",
  },
  sprintCards: [
    {
      id: "ch4-sp1",
      prompt: {
        mr: "△ABC ~ △PQR, AB = 5.4 सेमी व AB/PQ = 3/2 तर बाजू PQ = ?",
        semi: "△ABC ~ △PQR, AB = 5.4 cm, AB/PQ = 3/2 → PQ =",
        en: "△ABC ~ △PQR, AB = 5.4 cm & AB/PQ = 3/2. Find PQ:",
      },
      promptLatex: "\\frac{5.4}{PQ} = \\frac{3}{2}",
      options: [
        { label: "8.1 cm", correct: false },
        { label: "3.6 cm", correct: true },
        { label: "2.8 cm", correct: false },
        { label: "4.0 cm", correct: false },
      ],
      hint: {
        mr: "PQ = (5.4 × 2) / 3 = 1.8 × 2 = 3.6 cm!",
        semi: "PQ = 5.4 × (2/3) = 3.6 cm!",
        en: "PQ = (5.4 × 2) / 3 = 3.6 cm.",
      },
    },
    {
      id: "ch4-sp2",
      prompt: {
        mr: "सामाईक शिरोबिंदू B: AB : A'B = 5 : 3 तर BC चे किती भाग करून कितीव्या भागावर C' घ्याल?",
        semi: "Common vertex B, AB:A'B = 5:3 → Divide BC in how many parts & pick C' at?",
        en: "Common vertex B with AB:A'B = 5:3 → Equal parts & mark for C':",
      },
      options: [
        { label: "5 भाग, 3 रा भाग", correct: true },
        { label: "3 भाग, 5 वा भाग", correct: false },
        { label: "8 भाग, 3 रा भाग", correct: false },
        { label: "5 भाग, 7 वा भाग", correct: false },
      ],
      hint: {
        mr: "BC : BC' = 5 : 3 ⇒ BC चे ५ भाग करून ३ ऱ्या भागावर C'!",
        semi: "BC = 5 parts, C' at 3rd part inside BC!",
        en: "Divide BC in 5 equal parts, take C' at the 3rd mark.",
      },
    },
    {
      id: "ch4-sp3",
      prompt: {
        mr: "△RST ~ △XYZ, ∠RST = 40° आणि प्रमाण 3 : 5 तर ∠XYZ = ?",
        semi: "△RST ~ △XYZ, ∠RST = 40°, side ratio = 3:5 → ∠XYZ =",
        en: "△RST ~ △XYZ, ∠RST = 40°, scale ratio 3:5. Find ∠XYZ:",
      },
      options: [
        { label: "40°", correct: true },
        { label: "24°", correct: false },
        { label: "66.7°", correct: false },
        { label: "50°", correct: false },
      ],
      hint: {
        mr: "समरूप त्रिकोणांचे संगत कोन नेहमी एकरूप (40°) असतात!",
        semi: "Ratio scales sides only; corresponding angles stay congruent (40°)!",
        en: "Scale factor doesn't change angles ⇒ ∠XYZ = 40°.",
      },
    },
    {
      id: "ch4-sp4",
      prompt: {
        mr: "वर्तुळावरील दिलेल्या एका बिंदूतून वर्तुळाला किती स्पर्शिका काढता येतात?",
        semi: "Tangents drawable at ONE point ON the circle?",
        en: "Number of tangents to a circle at a point ON it:",
      },
      options: [
        { label: "2", correct: false },
        { label: "3", correct: false },
        { label: "1", correct: true },
        { label: "0", correct: false },
      ],
      hint: {
        mr: "वर्तुळावरील एका बिंदूतून फक्त १ आणि १ च स्पर्शिका काढता येते!",
        semi: "Exactly 1 unique tangent passes through a point ON the circle!",
        en: "PS 4 Q1(1): Only 1 tangent can be drawn at a point on the circle.",
      },
    },
    {
      id: "ch4-sp5",
      prompt: {
        mr: "वर्तुळाबाहेरील बिंदूतून वर्तुळाला जास्तीत जास्त किती स्पर्शिका काढता येतात?",
        semi: "Maximum tangents from an EXTERIOR point?",
        en: "Maximum tangents drawable from a point OUTSIDE the circle:",
      },
      options: [
        { label: "1", correct: false },
        { label: "2", correct: true },
        { label: "3", correct: false },
        { label: "असंख्य (∞)", correct: false },
      ],
      hint: {
        mr: "बाह्यबिंदूतून जास्तीत जास्त २ (समान लांबीच्या) स्पर्शिका काढता येतात!",
        semi: "Maximum 2 equal-length tangents from any exterior point!",
        en: "PS 4 Q1(2): Maximum 2 tangents can be drawn from outside.",
      },
    },
    {
      id: "ch4-sp6",
      prompt: {
        mr: "वर्तुळकेंद्राचा उपयोग न करता स्पर्शिका काढताना कोणता गुणधर्म वापरला जातो?",
        semi: "Tangent WITHOUT using centre relies on which property?",
        en: "Tangent at circle point WITHOUT using centre uses:",
      },
      options: [
        { label: "△MAN ≅ △RCD (∠BCD ≅ ∠BAC)", correct: true },
        { label: "OP चा लंबदुभाजक", correct: false },
        { label: "किरण CP वर 90° लंब", correct: false },
        { label: "अपोलोनियस प्रमेय", correct: false },
      ],
      hint: {
        mr: "अंतर्लिखित ∠BAC शी एकरूप ∠BCD काढून (SSS: △MAN ≅ △RCD) स्पर्शिका मिळते!",
        semi: "Copy inscribed ∠BAC at tangent point C (△MAN ≅ △RCD by SSS)!",
        en: "By tangent-secant converse, copy inscribed ∠BAC using SSS angle copy.",
      },
    },
    {
      id: "ch4-sp7",
      prompt: {
        mr: "r = 3.3 सेमी वर्तुळात व्यास PQ = 6.6 सेमी काढून P व Q मधून काढलेल्या स्पर्शिका परस्परांना कशा असतील?",
        semi: "Circle r = 3.3 cm, chord PQ = 6.6 cm (Diameter). Tangents at P & Q are:",
        en: "In a circle (r = 3.3 cm), chord PQ = 6.6 cm. Tangents at P & Q are:",
      },
      options: [
        { label: "लंब (Perpendicular)", correct: false },
        { label: "समांतर (Parallel)", correct: true },
        { label: "बाहेर छेदणाऱ्या (Intersecting)", correct: false },
        { label: "एकरेषीय (Coincident)", correct: false },
      ],
      hint: {
        mr: "PQ = 2r = व्यास असल्याने दोन्ही स्पर्शिका व्यासाला 90° ⇒ परस्परांना समांतर!",
        semi: "6.6 cm = diameter! Both tangents ⊥ diameter ⇒ Parallel to each other!",
        en: "Set 4.2 Q4: Chord 6.6 = diameter ⇒ tangents at endpoints are PARALLEL.",
      },
    },
    {
      id: "ch4-sp8",
      prompt: {
        mr: "बाह्यबिंदू P मधून स्पर्शिका काढताना मध्यबिंदू M व त्रिज्या OM चे वर्तुळ का काढतात?",
        semi: "External tangent: why draw auxiliary circle on diameter OP?",
        en: "External point tangent draws auxiliary circle with diameter OP because:",
      },
      options: [
        { label: "अर्धवर्तुळ कोन = 90° (∠OAP = 90°)", correct: true },
        { label: "OP चे ५ समान भाग करण्यासाठी", correct: false },
        { label: "चक्रीय संमुख कोन 180° साठी", correct: false },
        { label: "कंसाचे माप दुप्पट करण्यासाठी", correct: false },
      ],
      hint: {
        mr: "छेदनबिंदू A व B वर अर्धवर्तुळ कोन ∠OAP = ∠OBP = 90° ⇒ त्रिज्या ⊥ स्पर्शिका!",
        semi: "Angle inscribed in semicircle is 90° ⇒ OA ⊥ PA exact!",
        en: "∠OAP = ∠OBP = 90° (angle in semicircle), making PA & PB exact tangents.",
      },
    },
    {
      id: "ch4-sp9",
      prompt: {
        mr: "केंद्र E, त्रिज्या 3.4 सेमी, E–F–A आणि FA = 4.1 सेमी तर केंद्र E पासून A किती अंतरावर?",
        semi: "Centre E, r = 3.4 cm, collinear E–F–A with FA = 4.1 cm → EA =",
        en: "PS 4 Q6: Centre E, r = 3.4 cm, F on circle, E–F–A & FA = 4.1 cm. Find EA:",
      },
      options: [
        { label: "0.7 cm", correct: false },
        { label: "4.1 cm", correct: false },
        { label: "7.5 cm", correct: true },
        { label: "6.8 cm", correct: false },
      ],
      hint: {
        mr: "E–F–A एकरेषीय ⇒ EA = EF + FA = 3.4 + 4.1 = 7.5 cm!",
        semi: "Since E–F–A, add radius EF + outer FA = 3.4 + 4.1 = 7.5 cm!",
        en: "PS 4 Q6: E–F–A collinear ⇒ distance EA = 3.4 + 4.1 = 7.5 cm.",
      },
    },
    {
      id: "ch4-sp10",
      prompt: {
        mr: "△ABC ~ △PQR व AB / PQ = 7 / 5 तर कोणता त्रिकोण मोठा आहे? (PS 4 Q1(3))",
        semi: "PS 4 Q1(3): △ABC ~ △PQR and AB / PQ = 7 / 5 → Which is bigger?",
        en: "PS 4 Q1(3): △ABC ~ △PQR and AB / PQ = 7 / 5. Which triangle is bigger?",
      },
      options: [
        { label: "△ABC", correct: true },
        { label: "△PQR", correct: false },
        { label: "दोन्ही समान", correct: false },
        { label: "सांगता येत नाही", correct: false },
      ],
      hint: {
        mr: "अंश 7 > छेद 5 ⇒ AB > PQ ⇒ △ABC मोठा!",
        semi: "Numerator 7 > Denominator 5 ⇒ △ABC is bigger!",
        en: "7 > 5 ⇒ AB > PQ ⇒ △ABC is bigger.",
      },
    },
  ],
  matchRounds: [
    {
      id: "ch4-mr1",
      title: {
        mr: "राउंड १: समरूप त्रिकोण रचना प्रकार",
        semi: "Round 1: Similar Triangle Methods",
        en: "Round 1: Scale Triangle Construction Rules",
      },
      pairs: [
        {
          id: "m1a",
          left: "No Common Vertex",
          rightLatex: "\\text{Solve ratios} \\implies \\text{draw both}\\; \\triangle\\text{s}",
        },
        {
          id: "m1b",
          left: "Common B, ratio 5 : 3",
          rightLatex: "5\\text{ parts},\\; C'\\text{ at } 3^{\\text{rd}}\\;(\\text{inside})",
        },
        {
          id: "m1c",
          left: "Common B, ratio 5 : 7",
          rightLatex: "5\\text{ parts},\\; C'\\text{ at } 7^{\\text{th}}\\;(\\text{outside})",
        },
        {
          id: "m1d",
          left: "Scale Ratio & Angles",
          rightLatex: "\\text{Sides scale, } \\angle\\text{s congruent}",
        },
      ],
    },
    {
      id: "ch4-mr2",
      title: {
        mr: "राउंड २: स्पर्शिका रचना रीती",
        semi: "Round 2: Tangent Construction Methods",
        en: "Round 2: Tangent Construction Blueprints",
      },
      pairs: [
        {
          id: "m2a",
          left: "At P (With Centre)",
          rightLatex: "\\text{Ray } CX,\\; l \\perp CX\\text{ at }P",
        },
        {
          id: "m2b",
          left: "At C (No Centre)",
          rightLatex: "\\angle BCD \\cong \\angle BAC\\;(\\text{SSS})",
        },
        {
          id: "m2c",
          left: "From External P",
          rightLatex: "\\text{Bisect } OP\\;(\\text{midpoint }M),\\; \\odot(M,OM)",
        },
        {
          id: "m2d",
          left: "Why A,B Work (p.98)",
          rightLatex: "\\angle OAP = 90^\\circ\\;(\\text{semicircle})",
        },
      ],
    },
    {
      id: "ch4-mr3",
      title: {
        mr: "राउंड ३: सरावसंच 4.2 व संकीर्ण 4 अचूक मूल्ये",
        semi: "Round 3: Set 4.2 & PS 4 Quick Facts",
        en: "Round 3: Special Construction Facts",
      },
      pairs: [
        {
          id: "m3a",
          left: "Tangents at Diameter",
          rightLatex: "\\text{Parallel lines } (90^\\circ + 90^\\circ)",
        },
        {
          id: "m3b",
          left: "PS 4 Q6 (E-F-A)",
          rightLatex: "EA = 3.4 + 4.1 = 7.5\\text{ cm}",
        },
        {
          id: "m3c",
          left: "Point ON Circle",
          rightLatex: "\\text{Exactly } 1\\text{ tangent}",
        },
        {
          id: "m3d",
          left: "Point OUTSIDE Circle",
          rightLatex: "\\text{Max } 2\\text{ tangents}",
        },
      ],
    },
  ],
};
