import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const CH7_GAME_DECK: ChapterGameDeck = {
  chapterId: "mensuration",
  chapterTitle: {
    mr: "प्रकरण ७: महत्त्वमापन • ६०s स्प्रिंट व सूत्र जोड्या",
    semi: "Ch. 7 Mensuration • Solids, Frustum & Sectors",
    en: "Ch. 7 Mensuration • 3D Volumes, Frustum & Sectors",
  },
  sprintSubtitle: {
    mr: "घनफळ, शंकूछेद, पाकळी, वर्तुळखंड व युनिट्स स्प्रिंट",
    semi: "Solids, Frustum, Sector & Segment Sprint",
    en: "3D Volumes, Frustum, Sector & Units Sprint",
  },
  matchSubtitle: {
    mr: "सर्व महत्त्वाची सूत्रे व एकके जोड्या लावा",
    semi: "Match Mensuration Formulas & Units",
    en: "Match Solids, Frustum & Circle Formulas",
  },
  sprintCards: [
    {
      id: "m-sp-1",
      prompt: {
        mr: "अर्धगोलाचे एकूण पृष्ठफळ (TSA of Hemisphere) किती?",
        semi: "Solid Hemisphere चा TSA निवडा (CSA + Base Circle):",
        en: "Total Surface Area of a solid hemisphere is:",
      },
      promptLatex: "\\text{TSA (Solid Hemisphere)} = \\;?",
      options: [
        { label: "3πr²", latex: "3\\pi r^2", correct: true },
        { label: "2πr²", latex: "2\\pi r^2", correct: false },
        { label: "4πr²", latex: "4\\pi r^2", correct: false },
        { label: "2/3 πr³", latex: "\\frac{2}{3}\\pi r^3", correct: false },
      ],
      hint: {
        mr: "वक्र भाग (2πr²) + वर्तुळाकार तळ (πr²) = 3πr²!",
        semi: "2πr² (CSA) + πr² (Base) = 3πr²!",
        en: "TSA of solid hemisphere = 2πr² + πr² = 3πr².",
      },
    },
    {
      id: "m-sp-2",
      prompt: {
        mr: "त्रिज्या r = 7 सेमी व उंची h = 24 सेमी असलेल्या शंकूची तिरकस उंची l किती?",
        semi: "Cone (r = 7, h = 24) ची Slant height l काढा:",
        en: "Find slant height l of a cone with r = 7 cm, h = 24 cm:",
      },
      promptLatex: "l = \\sqrt{7^2 + 24^2} = \\;?",
      options: [
        { label: "25 cm", correct: true },
        { label: "31 cm", correct: false },
        { label: "17 cm", correct: false },
        { label: "26 cm", correct: false },
      ],
      hint: {
        mr: "पायथागोरस त्रिकूट (7, 24, 25) ⇒ l = √(49 + 576) = √625 = 25 सेमी!",
        semi: "(7, 24, 25) Pythagoras triplet ⇒ l = 25 cm!",
        en: "√(49 + 576) = √625 = 25 cm.",
      },
    },
    {
      id: "m-sp-3",
      prompt: {
        mr: "1 घनमीटर (1 m³) टाकीत किती लीटर पाणी मावते?",
        semi: "Board Unit Conversion: 1 m³ = किती Litres?",
        en: "How many litres of water fill 1 m³?",
      },
      promptLatex: "1\\text{ m}^3 = \\;?",
      options: [
        { label: "1000 L", correct: true },
        { label: "100 L", correct: false },
        { label: "10,000 L", correct: false },
        { label: "10 L", correct: false },
      ],
      hint: {
        mr: "1 m³ = 1000 Litres (आणि 1 Litre = 1000 cm³)!",
        semi: "1 m³ = 1000 L आणि 1 L = 1000 cm³!",
        en: "1 m³ = 1000 litres (and 1 litre = 1000 cm³).",
      },
    },
    {
      id: "m-sp-4",
      prompt: {
        mr: "शंकूछेदाच्या तिरकस उंचीचे (Slant Height) सूत्र निवडा:",
        semi: "Frustum of a cone ची Slant height l:",
        en: "Slant height l of a frustum (radii r₁ > r₂, height h):",
      },
      promptLatex: "l_{\\text{frustum}} = \\;?",
      options: [
        { label: "√[h²+(r₁−r₂)²]", latex: "\\sqrt{h^2 + (r_1 - r_2)^2}", correct: true },
        { label: "√[h²+(r₁+r₂)²]", latex: "\\sqrt{h^2 + (r_1 + r_2)^2}", correct: false },
        { label: "h + r₁ − r₂", latex: "h + r_1 - r_2", correct: false },
        { label: "√(r₁² + r₂²)", latex: "\\sqrt{r_1^2 + r_2^2}", correct: false },
      ],
      hint: {
        mr: "शंकूछेदात (r₁ − r₂) आणि उंची h चा काटकोन त्रिकोण तयार होतो!",
        semi: "l = √[h² + (r₁ − r₂)²] — मध्ये वजाबाकी असते, बेरीज नाही!",
        en: "Subtract radii: l = √[h² + (r₁ − r₂)²].",
      },
    },
    {
      id: "m-sp-5",
      prompt: {
        mr: "कंसाची लांबी l आणि त्रिज्या r दिल्यास वर्तुळपाकळीचे क्षेत्रफळ शॉर्टकट सूत्र:",
        semi: "θ न देता फक्त l व r दिल्यास Sector Area:",
        en: "Area of sector in terms of arc length l and radius r:",
      },
      promptLatex: "A(\\text{Sector}) = \\;?",
      options: [
        { label: "lr / 2", latex: "\\frac{l \\cdot r}{2}", correct: true },
        { label: "l + 2r", latex: "l + 2r", correct: false },
        { label: "l · r", latex: "l \\cdot r", correct: false },
        { label: "2lr", latex: "2lr", correct: false },
      ],
      hint: {
        mr: "शॉर्टकट: A = (l × r) / 2! (आणि परिमिती विचारल्यास l + 2r!).",
        semi: "Area = (l × r)/2 (लक्षात ठेवा: l + 2r ही Perimeter असते!).",
        en: "Area = (l × r) / 2; Perimeter = l + 2r.",
      },
    },
    {
      id: "m-sp-6",
      prompt: {
        mr: "वर्तुळपाकळीची परिमिती (Perimeter of Sector) कशी काढतात?",
        semi: "Board Trap Alert! Sector Perimeter = ?",
        en: "Perimeter of a sector with arc length l and radius r:",
      },
      promptLatex: "\\text{Perimeter of Sector} = \\;?",
      options: [
        { label: "l + 2r", latex: "l + 2r", correct: true },
        { label: "l + r", latex: "l + r", correct: false },
        { label: "lr / 2", latex: "\\frac{lr}{2}", correct: false },
        { label: "2πr", latex: "2\\pi r", correct: false },
      ],
      hint: {
        mr: "कंस (l) + दोन त्रिज्या (r + r) = l + 2r!",
        semi: "फक्त r नाही — दोन्ही radii जोडायच्या: Perimeter = l + 2r!",
        en: "Arc length plus TWO radii = l + 2r.",
      },
    },
    {
      id: "m-sp-7",
      prompt: {
        mr: "वर्तुळात अंतर्लिखित सुषम षट्कोनाची बाजू कशाएवढी असते?",
        semi: "Regular Hexagon inscribed in circle of radius r ⇒ बाजू =",
        en: "Side of a regular hexagon inscribed in a circle of radius r equals:",
      },
      promptLatex: "\\text{Side of inscribed Hexagon} = \\;?",
      options: [
        { label: "r (Radius)", correct: true },
        { label: "2r (Diameter)", correct: false },
        { label: "r√2", latex: "r\\sqrt{2}", correct: false },
        { label: "r / 2", latex: "\\frac{r}{2}", correct: false },
      ],
      hint: {
        mr: "षट्कोन ६ समभुज त्रिकोणांनी बनतो (60° प्रत्येक), म्हणून बाजू = त्रिज्या r!",
        semi: "60° central angle मुळे 6 equilateral triangles बनतात ⇒ Side = r!",
        en: "Each central triangle is equilateral (60°), so side = r.",
      },
    },
    {
      id: "m-sp-8",
      prompt: {
        mr: "लघुवर्तुळखंड (Minor Segment) सूत्र खालीलपैकी कोणत्या कोनापर्यंतच वापरतात?",
        semi: "r²[πθ/360 − sin θ/2] हे सूत्र इयत्ता १० वीत कधी वापरतो?",
        en: "The segment formula r²[πθ/360 − sinθ/2] is used in Class 10 when:",
      },
      promptLatex: "A = r^2\\left[\\frac{\\pi\\theta}{360} - \\frac{\\sin\\theta}{2}\\right]",
      options: [
        { label: "θ ≤ 90°", latex: "\\theta \\le 90^\\circ", correct: true },
        { label: "θ > 180°", latex: "\\theta > 180^\\circ", correct: false },
        { label: "θ = 270°", latex: "\\theta = 270^\\circ", correct: false },
        { label: "Always", correct: false },
      ],
      hint: {
        mr: "पान १५७ सूचना: इयत्ता १० वीत लघुकोन (θ ≤ 90°) साठीच sin θ वापरतो!",
        semi: "Page 157 Note: Acute angles θ ≤ 90° साठीच sin θ formula वापरावा!",
        en: "Textbook Page 157 Note: We use acute sine values so θ ≤ 90°.",
      },
    },
    {
      id: "m-sp-9",
      prompt: {
        mr: "समान त्रिज्या व समान उंचीचा शंकू आणि वृत्तचिती — घनफळाचे गुणोत्तर?",
        semi: "Cone व Cylinder (same r, h) च्या Volume चा ratio:",
        en: "Ratio of Volume of Cone to Cylinder with same r and h:",
      },
      promptLatex: "V_{\\text{cone}} : V_{\\text{cylinder}} = \\;?",
      options: [
        { label: "1 : 3", correct: true },
        { label: "3 : 1", correct: false },
        { label: "1 : 2", correct: false },
        { label: "2 : 3", correct: false },
      ],
      hint: {
        mr: "शंकूचे घनफळ = 1/3 πr²h तर वृत्तचिती = πr²h ⇒ गुणोत्तर 1 : 3!",
        semi: "1/3 πr²h ÷ πr²h = 1 : 3!",
        en: "(1/3)πr²h : πr²h = 1 : 3.",
      },
    },
    {
      id: "m-sp-10",
      prompt: {
        mr: "पोकळ नळी (Hollow Cylinder) मधील धातूचे घनफळ सूत्र:",
        semi: "Outer radius R, Inner r, height h → Hollow Cylinder Volume:",
        en: "Volume of metal in a hollow cylindrical tube (R > r):",
      },
      promptLatex: "V_{\\text{tube}} = \\;?",
      options: [
        { label: "π(R² − r²)h", latex: "\\pi(R^2 - r^2)h", correct: true },
        { label: "π(R − r)²h", latex: "\\pi(R - r)^2 h", correct: false },
        { label: "2π(R − r)h", latex: "2\\pi(R - r)h", correct: false },
        { label: "π(R² + r²)h", latex: "\\pi(R^2 + r^2)h", correct: false },
      ],
      hint: {
        mr: "Problem Set 7 Q3★ सूत्र: πR²h − πr²h = π(R² − r²)h!",
        semi: "Outer volume मधून Inner वजा करा: π(R² − r²)h!",
        en: "Subtract inner cylinder from outer: π(R² − r²)h.",
      },
    },
    {
      id: "m-sp-11",
      prompt: {
        mr: "लघुकंसाचे माप 100° असल्यास विशालकंसाचे माप किती?",
        semi: "Minor arc = 100° → Major arc = ?",
        en: "If minor arc = 100°, measure of major arc is:",
      },
      promptLatex: "m(\\text{Major Arc}) = 360^\\circ - 100^\\circ = \\;?",
      options: [
        { label: "260°", correct: true },
        { label: "80°", correct: false },
        { label: "180°", correct: false },
        { label: "200°", correct: false },
      ],
      hint: {
        mr: "पूर्ण वर्तुळ 360° असते ⇒ 360° − 100° = 260°!",
        semi: "360° − 100° = 260°!",
        en: "Major arc = 360° − 100° = 260°.",
      },
    },
    {
      id: "m-sp-12",
      prompt: {
        mr: "आकृती 7.3 मध्ये समान त्रिज्येच्या वृत्तचितीत गोल बसवला, तर त्यांच्या घनफळाचे गुणोत्तर (Cylinder : Sphere)?",
        semi: "Fig. 7.3 Think Box: Same r, Cylinder (h=2r) व Sphere Volume गुणोत्तर?",
        en: "In Fig. 7.3 (cylinder height = 2r enclosing sphere of radius r), V(cylinder) : V(sphere) =",
      },
      promptLatex: "\\pi r^2(2r) : \\frac{4}{3}\\pi r^3 = \\;?",
      options: [
        { label: "3 : 2", correct: true },
        { label: "2 : 3", correct: false },
        { label: "1 : 1", correct: false },
        { label: "4 : 3", correct: false },
      ],
      hint: {
        mr: "2πr³ : (4/3)πr³ = 2 : 4/3 = 6 : 4 = 3 : 2!",
        semi: "CSA व Circle चे गुणोत्तर 1:1 तर Volume चे 3:2!",
        en: "2πr³ : (4/3)πr³ = 3 : 2.",
      },
    },
  ],
  matchRounds: [
    {
      id: "mens-r1",
      title: {
        mr: "फेरी १: ३D घनाकृती सूत्रे",
        semi: "Round 1: 3D Solids & Volumes",
        en: "Round 1: Solids Surface Area & Volume",
      },
      pairs: [
        { id: "mr1-a", left: "Cone Volume", rightLatex: "\\frac{1}{3}\\pi r^2 h" },
        { id: "mr1-b", left: "Sphere Surface", rightLatex: "4\\pi r^2" },
        { id: "mr1-c", left: "Hemi Solid TSA", rightLatex: "3\\pi r^2" },
        { id: "mr1-d", left: "Cylinder CSA", rightLatex: "2\\pi rh" },
      ],
    },
    {
      id: "mens-r2",
      title: {
        mr: "फेरी २: शंकूछेद व वर्तुळपाकळी",
        semi: "Round 2: Frustum & Sectors",
        en: "Round 2: Frustum & Circle Sectors",
      },
      pairs: [
        { id: "mr2-a", left: "Frustum CSA", rightLatex: "\\pi l(r_1 + r_2)" },
        { id: "mr2-b", left: "Frustum Slant l", rightLatex: "\\sqrt{h^2 + (r_1 - r_2)^2}" },
        { id: "mr2-c", left: "Sector Perimeter", rightLatex: "l + 2r" },
        { id: "mr2-d", left: "Sector Shortcut", rightLatex: "\\frac{l \\cdot r}{2}" },
      ],
    },
    {
      id: "mens-r3",
      title: {
        mr: "फेरी ३: वर्तुळखंड व एकके",
        semi: "Round 3: Segments & Conversions",
        en: "Round 3: Segments & Unit Conversions",
      },
      pairs: [
        { id: "mr3-a", left: "Minor Segment", rightLatex: "\\text{Sector} - \\triangle" },
        { id: "mr3-b", left: "1 m³ Capacity", rightLatex: "1000\\text{ Litres}" },
        { id: "mr3-c", left: "Hollow Sphere V", rightLatex: "\\frac{4}{3}\\pi(R^3 - r^3)" },
        { id: "mr3-d", left: "Cube (0.01 cm)", rightLatex: "0.000001\\text{ cm}^3" },
      ],
    },
  ],
};
