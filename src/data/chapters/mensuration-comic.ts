import type { ChapterComicDeck } from "@/lib/comic-types";

export const GEOM7_COMIC_DECK: ChapterComicDeck = {
  chapterId: "mensuration",
  coverBadge: "Sets 7.1–7.4 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: महत्त्वमापन (Mensuration)",
    semi: "Comic Lecture: Mensuration (Ch. 7)",
    en: "Comic Lecture: Mensuration",
  },
  subtitle: {
    mr: "Balbharati पान १४०–१६३ • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 140–163 • Solids, Frustum, Sector & Segment + 3D",
    en: "Balbharati pp. 140–163 • Complete Mensuration Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या आकृतीला कोणते सूत्र व 3D लॅब वापरायची? (Ch. 7)",
    semi: "Formula & Shape Selector (1-Glance Ch. 7 Map)",
    en: "Which Mensuration Formula & 3D Lab to Pick? (Ch. 7)",
  },
  completedLabel: {
    mr: "प्रकरण ७ महत्त्वमापन कॉमिक लेक्चर पूर्ण — आता M1 ते M4 3D लॅब्स उघडा!",
    semi: "Ch. 7 Comic Lecture Completed — Explore M1–M4 3D Labs!",
    en: "Ch. 7 Comic Lecture Completed — Ready for M1–M4 3D Labs!",
  },
  pages: [
    {
      id: "geom7-p1",
      pageNumber: 1,
      topicShort: "6 Solids & Litres",
      bookRef: "pp. 140–143 • 6 Basic 3D Solids & Capacity Units",
      tag: {
        mr: "पान १ • ६ घनाकृतींची सूत्रे व धारकता एकके (7.1)",
        semi: "Page 1 • 6 Basic Solids Recap & Volume in Litres (7.1)",
        en: "Page 1 • 6 Solid Figures & Capacity Units",
      },
      backdrop: "scene",
      sceneImage: "/comics/geom7/frustum-sector-scene.webp",
      sceneAlt:
        "Mayur pointing at an orange-blue cutaway frustum model beside cylinder-cone tent and sphere models while Sia holds a circular sector slice in a sunny geometry lab",
      caption: {
        mr: "महत्त्वमापनाचा पाया पान १४०–१४१ वरील ६ घनाकृतींवर आहे: इष्टिकाचिती, घन, वृत्तचिती (Cylinder), शंकू (l = √(r²+h²)), गोल (4πr², 4/3 πr³) आणि भरीव अर्धगोल (CSA = 2πr², TSA = 3πr², V = 2/3 πr³) — तसेच १ मी³ = १००० लीटर आणि १ लीटर = १००० सेमी³!",
        semi: "Master the 6 Class IX solids on pp. 140–141 first: Cuboid, Cube, Cylinder, Cone (l=√(r²+h²)), Sphere (4πr², 4/3 πr³) & Solid Hemisphere (CSA=2πr², TSA=3πr², V=2/3 πr³) — plus 1 m³ = 1000 L = 10⁶ cm³!",
        en: "Chapter 7 starts by unifying all 6 basic 3D shapes alongside capacity conversions (1 m³ = 1000 Litres, 1 L = 1000 cm³) and Archimedes-style sphere displacement.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहा सिया! पान १४१ आकृती 7.3 मध्ये दंडगोलात (वृत्तचितीत) तंतोतंत मावणारा गोल ठेवला (उंची h = 2r) तर दोघांचे वक्रपृष्ठफळ 2πr(2r) = 4πr² तंतोतंत समान (1:1) येते, तर घनफळाचे गुणोत्तर नेहमी 3 : 2 असते!",
            semi: "Look at p. 141 Fig. 7.3, Sia: when a sphere sits tightly inside a cylinder of radius r (so h = 2r), Cylinder CSA = 2πr(2r) = 4πr² matches Sphere SA (1:1), while Volume(Cyl) : Volume(Sphere) is ALWAYS 3 : 2!",
            en: "Mayur points to p. 141's classic Sphere-in-Cylinder result: equal CSA (1:1) and Volume ratio 2πr³ : (4/3)πr³ = 3 : 2!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि एक छोटा पण हमखास गुण देणारा फरक: अर्धगोलाचे 'वक्रपृष्ठफळ' 2πr² असते, पण 'भरीव अर्धगोलाचे एकूण पृष्ठफळ' विचारल्यास तळाचे वर्तुळ (+ πr²) जोडून 3πr² घ्यायचे!",
            semi: "And watch that hemisphere trap on p. 141: Curved Surface Area = 2πr², whereas Total Surface Area of a SOLID hemisphere includes the flat circular top (+ πr²) = 3πr²!",
            en: "Key distinction: Hemisphere CSA = 2πr², while Solid Hemisphere TSA = 3πr² (adds the circular flat face)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १४३ उदाहरण (१) • वृत्तचिती पाण्याची टाकी: r = 2.8 m, h = 3.5 m",
          semi: "Textbook p. 143 Ex (1) • Cylindrical Tank Capacity in Litres",
          en: "Textbook p. 143 Ex (1) • Cylindrical Tank Volume → Litres → Days",
        },
        steps: [
          {
            hint: {
              mr: "वृत्तचितीच्या घनफळाचे सूत्र V = πr²h वापरा (π = 22/7):",
              semi: "Compute volume in m³ using V = πr²h (notice 7 cancels 3.5 cleanly!):",
              en: "Calculate reservoir volume in cubic metres:",
            },
            latex: String.raw`V = \pi r^2 h = \frac{22}{7} \times 2.8 \times 2.8 \times 3.5 = 22 \times 2.8 \times 2.8 \times 0.5 = 86.24\text{ m}^3`,
          },
          {
            hint: {
              mr: "1 m³ = 1000 लीटर वापरून क्षमता व माणसांची संख्या काढा (70 L/व्यक्ती):",
              semi: "Convert m³ to Litres (× 1000) and divide by 70 Litres/person:",
              en: "Convert to Litres and divide by daily consumption:",
            },
            latex: String.raw`\text{Capacity} = 86.24 \times 1000 = 86,240\text{ L} \implies \text{Persons} = \frac{86,240}{70} = 1,232`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: प्रश्नात व्यास (Diameter d) दिलेला असल्यास पहिल्याच ओळीवर r = d/2 लिहा (उदा. PS 7.1 Q2 मध्ये व्यास 6 cm ⇒ r = 3 cm घ्या, 6 नाही!). तसेच π = 3.14 दिले असल्यास 22/7 वापरू नका — अन्यथा दशांशात गुणोत्तर चुकते!",
        semi: "Exam Trap: Whenever Diameter d is given (like PS 7.1 Q2 d = 6 cm → r = 3 cm), halve it on Line 1! Also strictly use π = 3.14 whenever printed instead of 22/7!",
        en: "Exam Trap: Always write r = d/2 on Line 1 if diameter is given, and never ignore a printed π = 3.14 instruction!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: ६ घनाकृती व सरावसंच 7.1",
          semi: "Open M1 3D: 6 Solids & PS 7.1 Lab",
          en: "Open M1 3D: 3D Solids & Recasting Lab",
        },
        href: "/books/geometry/mensuration/solids/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • पान १४१ आकृती 7.3 (३)",
          semi: "Quick Check 1 • Textbook p. 141 Fig 7.3(3)",
          en: "Quick Check 1 • Sphere Inside Cylinder Ratio",
        },
        prompt: {
          mr: "r त्रिज्येचा एक गोल त्याच त्रिज्येच्या व h = 2r उंचीच्या वृत्तचितीत बरोबर बसवला, तर वृत्तचितीचे घनफळ : गोलाचे घनफळ हे गुणोत्तर किती?",
          semi: "A sphere of radius r fits tightly inside a cylinder of radius r and height 2r (p. 141 Fig. 7.3). What is Volume(Cylinder) : Volume(Sphere)?",
          en: "A sphere of radius r fits tightly inside a cylinder (height = 2r). Ratio of Cylinder Volume to Sphere Volume = ?",
        },
        equationLatex: String.raw`\frac{V_{\text{cylinder}}}{V_{\text{sphere}}} = \frac{\pi r^2 (2r)}{\frac{4}{3}\pi r^3} = \;?`,
        options: [
          {
            id: "a",
            label: "3 : 2",
            correct: true,
            feedback: {
              mr: "अचूक! πr³ दोन्हीकडे कटते ⇒ 2 / (4/3) = 6/4 = 3 : 2!",
              semi: "Spot on! Cancelling πr³ leaves 2 ÷ (4/3) = 6/4 = 3 : 2!",
              en: "Exact! 2πr³ ÷ (4/3 πr³) simplifies directly to 3 : 2!",
            },
          },
          {
            id: "b",
            label: "1 : 1",
            correct: false,
            feedback: {
              mr: "1 : 1 हे गुणोत्तर त्रिज्या (r : r) आणि वक्रपृष्ठफळांसाठी (4πr² : 4πr²) असते; घनफळासाठी वृत्तचिती मोठी (3 : 2) असते!",
              semi: "1 : 1 is the ratio of their SURFACE AREAS (4πr² : 4πr²)! For Volume, the cylinder holds more corner space ⇒ 3 : 2!",
              en: "1 : 1 is for Surface Area! Volume of the enclosing cylinder is larger: 3 : 2.",
            },
          },
          {
            id: "c",
            label: "2 : 3",
            correct: false,
            feedback: {
              mr: "क्रम उलटा झाला! वृत्तचितीचे घनफळ मोठे आणि गोलाचे लहान (दोन-तृतीयांश) असते, म्हणून Cylinder : Sphere = 3 : 2!",
              semi: "Reversed order! The enclosing cylinder has greater volume than the sphere inside it ⇒ 3 : 2!",
              en: "Reversed! Sphere fills 2/3 of the cylinder, so Cylinder : Sphere = 3 : 2.",
            },
          },
        ],
      },
    },
    {
      id: "geom7-p2",
      pageNumber: 2,
      topicShort: "Melt & Combined",
      bookRef: "pp. 143–146 • Melting/Recasting & Combined Toys (7.1)",
      tag: {
        mr: "पान २ • वितळवून नवीन आकार व संयुक्त खेळणी (7.1)",
        semi: "Page 2 • Melt-Recast Shortcut & Combined Solids (7.1)",
        en: "Page 2 • Recasting Conservation & Combined Surfaces",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur comparing outer curved surface area versus total volume of a circus tent",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia cancelling pi on both sides for melt-and-recast cylinder sphere problem",
      caption: {
        mr: "सरावसंच 7.1 ची दोन सुवर्ण तत्त्वे: (१) एक आकार वितळवून N लहान आकार बनवताना 'घनफळ' समान ठेवा आणि π दोन्ही बाजूंनी थेट कट करा (उदा. Ex. 2 व PS 7.1 Q6); (२) तंबू किंवा खेळण्यांचे पृष्ठफळ काढताना आतील चिकटवलेले वर्तुळाकार तळ मोजू नका — फक्त बाहेरून दिसणारे वक्रपृष्ठफळ जोडा!",
        semi: "Two Master Laws of PS 7.1: (1) Melting & Recasting preserves Volume (V_big = n × V_small — ALWAYS cancel π BEFORE multiplying!); (2) For glued toys/tents, Surface Area counts ONLY visible outer shells (NEVER hidden internal bases)!",
        en: "In Melt & Recast, cancel π first in N = V_big / V_small. In combined solids (like cylinder + cone tent), add Volumes directly but sum ONLY exposed curved surface areas.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "पहा मयूर! पान १४३ Ex. (2) मध्ये r = 30 cm गोल वितळवून r = 10 cm, h = 6 cm दंडगोल बनवायचेत: मी π ची किंमत 22/7 किंवा 3.14 न ठेवता सरळ (4/3 × π × 30³) / (π × 10² × 6) लिहिले — π कटला आणि 2 सेकंदांत N = 60 उत्तर आले!",
            semi: "Look Mayur! In p. 143 Ex. (2), melting an r = 30 cm sphere into cylinders (R = 10, H = 6): NEVER expand π! Write n = (4/3 π · 30³)/(π · 10² · 6), cancel π instantly, and get n = 60 in 5 seconds!",
            en: "Sia's golden habit: keep π symbolic in any ratio V_big / V_small (Ex. 2, PS 7.1 Q6, Q9, Set 7 Q3) so π cancels out completely!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि खेळणी/तंबूच्या प्रश्नांत (Ex. 3 व PS 7.1 Q8, Q10) त्रिज्या समान असते, म्हणून दोन्ही पदांतून πr किंवा πr² कॉमन काढा: जस की तंबूत 2πrH + πrl = πr(2H + l) आणि घनफळात πr²(H + h/3) — अर्धा गुणाकार वाचतो!",
            semi: "And for combined tents/toys sharing radius r (Ex. 3, PS 7.1 Q8, Q10), factor out πr or πr² first! Canvas = πr(2H + l) and Air Volume = πr²(H + h/3) cuts calculation work in half!",
            en: "Factor out common πr (area) and πr² (volume) in combined-solid formulas before plugging numbers to avoid decimal rounding errors!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १४४ उदाहरण (३) • सर्कसचा तंबू (वृत्तचिती + शंकू) कापड व हवा",
          semi: "Textbook p. 144 Ex (3) • Circus Tent Canvas Area & Air Volume",
          en: "Textbook p. 144 Ex (3) • Combined Cylinder + Cone Tent",
        },
        steps: [
          {
            hint: {
              mr: "व्यास = 48 m ⇒ r = 24 m, वृत्तचिती H = 15 m ⇒ शंकू h = 33 − 15 = 18 m; तिरकस उंची l काढा:",
              semi: "Find cone height h = 33 − 15 = 18 m, then slant height l (18-24-30 triple!):",
              en: "Determine cone height h and slant height l:",
            },
            latex: String.raw`r = 24\text{ m},\; h = 33 - 15 = 18\text{ m} \implies l = \sqrt{24^2 + 18^2} = \sqrt{900} = 30\text{ m}`,
          },
          {
            hint: {
              mr: "तंबूचे कापड (बाहेरील वक्रपृष्ठफळ) व आतील हवेचे घनफळ πr व πr² कॉमन काढून मोजा:",
              semi: "Factor πr for outer Canvas Area and πr² for total Air Volume:",
              en: "Compute Canvas Area (CSA sum) and Air Volume:",
            },
            latex: String.raw`\begin{gathered} \text{Canvas} = \pi r(2H + l) = \frac{22}{7}\times 24(30 + 30) \approx 4525.71\text{ m}^2 \\[4pt] \text{Volume} = \pi r^2\left(H + \frac{h}{3}\right) = \frac{22}{7}\times 576(15 + 6) = 38,016\text{ m}^3 \end{gathered}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 7.1 Q10 (अर्धगोल + शंकू खेळणे: r = 3 cm, शंकू उंची h = 4 cm ⇒ l = 5 cm) मध्ये पृष्ठफळ काढताना अर्धगोलाचे TSA = 3πr² घेण्याची चूक करू नका! जोडलेला तळ झाकला जातो, म्हणून फक्त CSA (2πr² + πrl = πr(2r + l)) वापरा!",
        semi: "Exam Trap: In PS 7.1 Q10 (Hemisphere + Cone toy, r = 3, h = 4 → l = 5), NEVER use TSA = 3πr² for the hemisphere! Its flat circle is glued inside the cone, so exposed area = 2πr² + πrl = 33π ≈ 103.62 cm²!",
        en: "Exam Trap: In glued solids (PS 7.1 Q8 & Q10), glued circular faces are hidden inside — sum ONLY curved surface areas (e.g., 2πr² + πrl), never individual TSAs!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: संमिश्र घनाकृती व तंबू मॉडेल",
          semi: "Open M1 3D: Tent, Toy & Melting Simulator",
          en: "Open M1 3D: Combined Solids Lab",
        },
        href: "/books/geometry/mensuration/solids/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • सरावसंच 7.1 Q6",
          semi: "Quick Check 2 • Practice Set 7.1 Q6",
          en: "Quick Check 2 • Jugs to Fill Cylindrical Pot",
        },
        prompt: {
          mr: "शंकूच्या आकाराच्या जगाची त्रिज्या 3.5 cm व उंची 10 cm आहे. 7 cm त्रिज्येच्या व 10 cm उंचीच्या वृत्तचिती भांड्यात अशा किती जगांचे पाणी मावेल?",
          semi: "A conical water jug has r = 3.5 cm, h = 10 cm (PS 7.1 Q6). How many jugs fill a cylindrical pot of r = 7 cm and h = 10 cm?",
          en: "PS 7.1 Q6: Conical jug (r=3.5, h=10) poured into cylindrical pot (R=7, H=10). Number of jugs = ?",
        },
        equationLatex: String.raw`n = \frac{\pi \cdot 7^2 \cdot 10}{\frac{1}{3}\pi \cdot (3.5)^2 \cdot 10} = 3 \times \left(\frac{7}{3.5}\right)^2 = \;?`,
        options: [
          {
            id: "a",
            label: "12 jugs",
            correct: true,
            feedback: {
              mr: "अप्रतिम! π व 10 कटतात, 7 / 3.5 = 2 चा वर्ग 4 आणि शंकूचा 1/3 वर जाऊन 3 × 4 = 12 जग!",
              semi: "Spot on! Cancelling π and h = 10 leaves 3 × (7 / 3.5)² = 3 × 4 = 12 jugs without a single decimal!",
              en: "Exact! 3 × (7 / 3.5)² = 3 × 2² = 12 jugs!",
            },
          },
          {
            id: "b",
            label: "6 jugs",
            correct: false,
            feedback: {
              mr: "तुम्ही त्रिज्येचा वर्ग (r²) करायचे विसरलात! क्षेत्रफळ/घनफळात त्रिज्या दुप्पट होताच वर्ग 2² = 4 पट होतो ⇒ 3 × 4 = 12!",
              semi: "You forgot to SQUARE the radius ratio (7/3.5)² = 2² = 4! Multiplying by cone factor 3 gives 12 jugs!",
              en: "Radius doubled ⇒ circular base area is 4× larger, plus 3× from cone factor = 12 jugs!",
            },
          },
          {
            id: "c",
            label: "4 jugs",
            correct: false,
            feedback: {
              mr: "शंकूच्या घनफळात 1/3 घटक असतो (वृत्तचिती = 3 × समान त्रिज्या-उंची शंकू); म्हणून 4 × 3 = 12 जग येतील!",
              semi: "Don't forget the 1/3 factor in Cone Volume: 3 × 4 = 12 jugs!",
              en: "Remember Cone V = 1/3 πr²h! Multiplying 4 by 3 gives 12 jugs.",
            },
          },
        ],
      },
    },
    {
      id: "geom7-p3",
      pageNumber: 3,
      topicShort: "Frustum (7.2)",
      bookRef: "pp. 146–149 • Frustum of a Cone (शंकूछेद) Formulas",
      tag: {
        mr: "पान ३ • शंकूछेद (बादली/ग्लास) व सरावसंच 7.2",
        semi: "Page 3 • Frustum of a Cone, Bucket Volume & PS 7.2",
        en: "Page 3 • Frustum of a Cone: Slant, Area & Capacity",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur highlighting minus sign inside slant height l and product r1*r2 inside volume of frustum",
      cutoutSide: "left",
      caption: {
        mr: "शंकूला त्याच्या तळाशी समांतर कापल्यास वर लहान शंकू आणि खाली 'शंकूछेद (Frustum)' म्हणजेच बादली/ग्लासचा आकार मिळतो! पान १४७ ची ४ अचूक सूत्रे (r₁ > r₂): l = √[h² + (r₁ − r₂)²], CSA = πl(r₁ + r₂), TSA = πl(r₁ + r₂) + πr₁² + πr₂², आणि V = 1/3 πh(r₁² + r₂² + r₁r₂)!",
        semi: "Slice a cone parallel to its base and you get a Frustum (bucket/tumbler shape)! Balbharati p. 147 Formulas (r₁ > r₂): l = √[h² + (r₁ − r₂)²], CSA = πl(r₁ + r₂), TSA = πl(r₁ + r₂) + πr₁² + πr₂², V = (1/3)πh(r₁² + r₂² + r₁r₂)!",
        en: "Cutting a cone parallel to its base creates a Frustum with two different circular radii r₁ > r₂ and three clean formulas built from slant height l = √[h² + (r₁ − r₂)²].",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "दोन्ही चिन्हांची खास काळजी घ्या सिया! तिरकस उंची l मध्ये नेहमी (r₁ − r₂)² (वजा!) असते कारण तळावर लहान काटकोन त्रिकोणाची खालची बाजू r₁ − r₂ असते; पण CSA मध्ये बेरीज (r₁ + r₂) आणि घनफळात (r₁² + r₂² + r₁r₂) असते (2r₁r₂ नव्हे!).",
            semi: "Watch those subtle sign & factor swaps, Sia! Inside slant height l, it is ALWAYS MINUS (r₁ − r₂)²; inside CSA it is PLUS (r₁ + r₂); and inside Volume it is + r₁r₂ (NOT 2r₁r₂)!",
            en: "Memorize the exact Trio: (r₁ − r₂)² in slant height l, (r₁ + r₂) in CSA, and (r₁² + r₂² + r₁r₂) in Volume (note coefficient 1 on r₁r₂!).",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान १४८ PS 7.2 Q3 सारख्या कृतीत परिघ (2πr₁ = 132, 2πr₂ = 88) दिलेला असतो: आधी r₁ = 21 आणि r₂ = 14 काढा, मग r₁ − r₂ = 7 आणि h = 24 पाहताच (7, 24, 25) पायथागोरस त्रिकुटामुळे l = 25 तोंडी दिसतो!",
            semi: "And in PS 7.2 Q3 Activity, circumferences 132 cm and 88 cm give r₁ = 21 cm and r₂ = 14 cm immediately — so r₁ − r₂ = 7 and h = 24 form the exact 7-24-25 triple ⇒ l = 25 cm!",
            en: "Quick check in PS 7.2 Q3: circumference 132 → r₁ = 21, 88 → r₂ = 14 ⇒ r₁ − r₂ = 7, which pairs with h = 24 to give l = 25!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच 7.2 Q3 कृती • परिघ 132 cm व 88 cm, उंची 24 cm → शंकूछेदाचे CSA",
          semi: "PS 7.2 Q3 Activity • From Circumferences 132 & 88 to Frustum CSA",
          en: "Practice Set 7.2 Q3 • Finding Radii, Slant Height & CSA",
        },
        steps: [
          {
            hint: {
              mr: "दोन्ही वर्तुळांच्या परिघांवरून (2πr) त्रिज्या r₁ व r₂ काढा (π = 22/7):",
              semi: "Convert both circumferences C = 2πr into radii r₁ and r₂:",
              en: "Recover radii r₁ and r₂ from given circumferences:",
            },
            latex: String.raw`r_1 = \frac{132}{2 \times \frac{22}{7}} = 21\text{ cm}, \qquad r_2 = \frac{88}{2 \times \frac{22}{7}} = 14\text{ cm}`,
          },
          {
            hint: {
              mr: "तिरकस उंची l (h = 24, r₁ − r₂ = 7) आणि वक्रपृष्ठफळ π(r₁ + r₂)l काढा:",
              semi: "Find slant height l = 25 cm, then plug into CSA = π(r₁ + r₂)l:",
              en: "Calculate slant height l and curved surface area:",
            },
            latex: String.raw`l = \sqrt{24^2 + (21 - 14)^2} = \sqrt{625} = 25\text{ cm} \implies CSA = \frac{22}{7}(21 + 14)(25) = 22\times 5\times 25 = 2750\text{ cm}^2`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: जर प्रश्नात 'वरील बाजू उघड्या बादलीचे एकूण पृष्ठफळ' विचारले, तर CSA + πr₁² + πr₂² लावू नका — बादली वरून उघडी असते म्हणून फक्त लहान तळाचे वर्तुळ (+ πr₂²) जोडायचे! तसेच पान १४७ Ex. (1) मधील छापील टायपो '15² × 12²' कडे लक्ष देऊ नका — सूत्रानुसार '15² + 12² + 15 × 12 = 549' च बरोबर आहे.",
        semi: "Exam Trap: For an OPEN-TOP bucket, TSA = CSA + πr₂² (bottom base ONLY, no top lid!). Also note p. 147 Solved Ex. (1) has a tiny textbook print typo '15² × 12²' in one line, though its very next line sums correctly as 225 + 144 + 180 = 549!",
        en: "Exam Trap: Open frustum container TSA uses ONLY one base (+ πr₂²); closed frustum solid uses BOTH bases (+ πr₁² + πr₂²).",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: शंकूछेद कटिंग (Frustum 3D) व सरावसंच 7.2",
          semi: "Open M2 3D: Interactive Frustum Slicer",
          en: "Open M2 3D: Frustum of a Cone Lab",
        },
        href: "/books/geometry/mensuration/frustum/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ३ • सरावसंच 7.2 Q1",
          semi: "Quick Check 3 • Practice Set 7.2 Q1",
          en: "Quick Check 3 • Bucket Capacity in Litres",
        },
        prompt: {
          mr: "शंकूछेद बादलीच्या तोंडाची व तळाची त्रिज्या अनुक्रमे 14 cm व 7 cm असून उंची 30 cm आहे, तर बादलीत किती लीटर पाणी मावेल? (π = 22/7)",
          semi: "A frustum bucket has radii 14 cm and 7 cm and height 30 cm (PS 7.2 Q1). How many litres of water can it hold? (π = 22/7)",
          en: "PS 7.2 Q1: Frustum bucket with r₁ = 14 cm, r₂ = 7 cm, h = 30 cm. Water capacity = ?",
        },
        equationLatex: String.raw`V = \frac{1}{3}\times\frac{22}{7}\times 30 \times (14^2 + 7^2 + 14\times 7) = \frac{220}{7}\times 343 = \;?`,
        options: [
          {
            id: "a",
            label: "10.78 Litres (10,780 cm³)",
            correct: true,
            feedback: {
              mr: "अचूक! 343 / 7 = 49 ⇒ 220 × 49 = 10,780 cm³ आणि 1000 ने भागून बरोबर 10.780 लीटर!",
              semi: "Spot on! 196 + 49 + 98 = 343 (343/7 = 49), giving 220 × 49 = 10,780 cm³ = 10.780 Litres!",
              en: "Exact! 10,780 cm³ ÷ 1000 = 10.78 Litres!",
            },
          },
          {
            id: "b",
            label: "107.8 Litres",
            correct: false,
            feedback: {
              mr: "दशांश तपासा! 1 लीटर = 1000 सेमी³ (100 नव्हे!) ⇒ 10,780 ÷ 1000 = 10.78 लीटर येते.",
              semi: "Decimal trap! 1 Litre = 1000 cm³ (not 100 cm³): 10,780 ÷ 1000 = 10.78 Litres!",
              en: "Always divide cm³ by 1000 (not 100) to get Litres ⇒ 10.78 L.",
            },
          },
          {
            id: "c",
            label: "13.86 Litres",
            correct: false,
            feedback: {
              mr: "तुम्ही कंसात r₁r₂ च्या जागी 2r₁r₂ (म्हणजे (14+7)² = 441) घेतले! शंकूछेदात फक्त r₁² + r₂² + 1·r₁r₂ = 343 असते!",
              semi: "Remember the inner term is + 1·r₁r₂ (343), NOT + 2r₁r₂ (441)! Only (14² + 7² + 98) = 343 gives 10.78 L!",
              en: "Avoid expanding (r₁ + r₂)² = 441! Frustum formula uses r₁² + r₂² + r₁r₂ = 343 → 10.78 L.",
            },
          },
        ],
      },
    },
    {
      id: "geom7-p4",
      pageNumber: 4,
      topicShort: "Sector & Perimeter",
      bookRef: "pp. 149–155 • Sector Area, Arc Length & Perimeter (7.3)",
      tag: {
        mr: "पान ४ • वर्तुळपाकळी, कंस लांबी व परिमिती शॉर्टकट (7.3)",
        semi: "Page 4 • Sector Area, A = lr/2 Shortcut & Perimeter (7.3)",
        en: "Page 4 • Sector of a Circle, Arc Length & Perimeter",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia illustrating pizza slice sector perimeter l + 2r and fast area formula lr/2",
      cutoutSide: "right",
      caption: {
        mr: "पान १५०–१५२ वरून वर्तुळपाकळीचे ३ जादुई संबंध: (१) कंसाची लांबी l = (θ/360) × 2πr; (२) पाकळीचे क्षेत्रफळ A = (θ/360) × πr² = (l × r)/2 (कोन θ नसला तरी काम करते!); (३) पाकळीची परिमिती P = l + 2r (कंसासोबत दोन त्रिज्या नेहमी मोजा!).",
        semi: "Three essential Sector rules (pp. 150–152): (1) Arc Length l = (θ/360)·2πr; (2) Sector Area A = (θ/360)·πr² = (l × r)/2 (works WITHOUT θ!); (3) Sector Perimeter = l + 2r (arc PLUS two straight radii)!",
        en: "Think of a Sector as a pizza slice: its curved crust is l = (θ/360)·2πr, its flat slice area is (θ/360)·πr² = lr/2, and its boundary perimeter is l + 2r.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "बोर्डातील सर्वात वेगवान शॉर्टकट पान १५२ वर आहे: जर उदाहरणात θ दिलेला नसेल आणि फक्त l व r (किंवा परिमिती P व r) दिली असेल (PS 7.3 Q3, Q5, Q7), तर θ काढण्यात वेळ घालवू नका — थेट A = (l × r) / 2 वापरा!",
            semi: "Check p. 152's fastest shortcut: whenever θ is missing and only l & r (or Perimeter & r, like PS 7.3 Q3, Q5, Q7) are given, NEVER hunt for θ — apply A = (l × r) / 2 in 2 lines!",
            en: "Shortcut rule (PS 7.3 Q3, Q5, Q7): if arc length l and radius r are known, A = (l × r)/2 bypasses θ completely!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि Set 7 Q1(3) किंवा PS 7.3 Q7 मध्ये 'परिमिती (Perimeter)' शब्दाचा अर्थ फक्त कंस l नव्हे! पिझ्झाच्या तुकड्याला वक्राकार काठासह २ सरळ त्रिज्या असतात — म्हणून P = l + 2r!",
            semi: "And in Set 7 Q1(3) & PS 7.3 Q7, NEVER confuse Arc Length (l) with Sector Perimeter! Cutting out a slice creates two straight radius edges too ⇒ Perimeter = l + 2r!",
            en: "Never stop at arc length l when asked for Sector Perimeter — always add 2r for the two straight bounding radii!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच 7.3 Q7 • त्रिज्या 3.4 cm, पाकळी परिमिती 12.8 cm ⇒ क्षेत्रफळ",
          semi: "PS 7.3 Q7 • Radius 3.4 cm & Sector Perimeter 12.8 cm → Area",
          en: "Practice Set 7.3 Q7 • Perimeter → Arc Length → Sector Area",
        },
        steps: [
          {
            hint: {
              mr: "परिमिती सूत्र P = l + 2r वरून आधी कंसाची लांबी l काढा:",
              semi: "Subtract both radii (2r) from perimeter 12.8 cm to isolate arc length l:",
              en: "Find arc length l from perimeter P = l + 2r:",
            },
            latex: String.raw`P = l + 2r \implies 12.8 = l + 2(3.4) \implies l = 12.8 - 6.8 = 6\text{ cm}`,
          },
          {
            hint: {
              mr: "आता थेट A = (l × r)/2 शॉर्टकट लावा (θ काढायची गरजच नाही!):",
              semi: "Plug l = 6 and r = 3.4 straight into A = (l × r)/2:",
              en: "Compute sector area via A = (l × r)/2:",
            },
            latex: String.raw`A(\text{Sector}) = \frac{l \times r}{2} = \frac{6 \times 3.4}{2} = 3 \times 3.4 = 10.2\text{ cm}^2`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 7.3 Q2 मध्ये छापील वाक्यात चुकून '80 cm' लिहिले आहे, पण उत्तरसूची (25.12 cm) नुसार ते कंसाचे माप '80°' आहे! तसेच PS 7.3 Q4 मध्ये 'विशाल वर्तुळपाकळी (Major Sector)' विचारल्यास (πr² − लघु पाकळी) किंवा (360° − θ)/360 सूत्र विसरू नका.",
        semi: "Exam Trap: Watch PS 7.3 Q2's textbook typo ('measure of an arc is 80 cm' → read as 80° to get Answer Key 25.12 cm)! Also check whether a question asks for Minor or Major sector (Area_circle − Area_minor)!",
        en: "Exam Trap: Always verify whether Minor or Major sector is asked (Major = πr² − Minor), and remember PS 7.3 Q2's arc measure is 80°.",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: वर्तुळपाकळी व कंस (Sector & Arc 3D)",
          semi: "Open M3 3D: Sector Slicer & PS 7.3",
          en: "Open M3 3D: Sector & Arc Explorer",
        },
        href: "/books/geometry/mensuration/sector-arc/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ४ • संकीर्ण ७ Q1(3)",
          semi: "Quick Check 4 • Problem Set 7 Q1(3)",
          en: "Quick Check 4 • Sector Perimeter at 90°",
        },
        prompt: {
          mr: "90° केंद्रीय कोन व 7 cm त्रिज्या असलेल्या वर्तुळपाकळीची 'परिमिती (Perimeter)' किती? (π = 22/7)",
          semi: "Find the PERIMETER of a sector of central angle 90° and radius 7 cm (Problem Set 7 Q1(3), π = 22/7):",
          en: "Problem Set 7 Q1(3): Central angle = 90°, r = 7 cm. Perimeter of sector = ?",
        },
        equationLatex: String.raw`l = \frac{90}{360}\times 2\times\frac{22}{7}\times 7 = 11\text{ cm} \implies P = l + 2r = \;?`,
        options: [
          {
            id: "a",
            label: "25 cm",
            correct: true,
            feedback: {
              mr: "बरोबर! कंसाची लांबी l = 11 cm आणि दोन त्रिज्या 2r = 14 cm ⇒ परिमिती = 11 + 14 = 25 cm!",
              semi: "Spot on! Arc length l = 11 cm PLUS two radii 2 × 7 = 14 cm gives Perimeter = 25 cm!",
              en: "Exact! Arc 11 cm + two radii (7 + 7) = 25 cm!",
            },
          },
          {
            id: "b",
            label: "11 cm",
            correct: false,
            feedback: {
              mr: "11 cm ही फक्त कंसाची लांबी (l) आहे; बंद पाकळीच्या परिमितीसाठी + 2r (+ 14 cm) नक्की मिळवा → 25 cm!",
              semi: "11 cm is only the curved Arc Length l! A closed sector's perimeter must add + 2r (+ 14 cm) ⇒ 25 cm!",
              en: "Don't stop at arc length 11 cm — add the two straight radius edges (+ 14 cm) = 25 cm!",
            },
          },
          {
            id: "c",
            label: "36 cm",
            correct: false,
            feedback: {
              mr: "36 cm हा अर्धवर्तुळाचा (180°) परिघ + व्यास (22 + 14) आहे; येथे 90° म्हणजे वर्तुळाचा 1/4 भाग (11 + 14 = 25 cm) आहे!",
              semi: "36 cm is for a SEMICIRCLE (180°: 22 + 14)! Here θ = 90° gives quarter-arc 11 + 14 = 25 cm!",
              en: "Careful: 36 cm is a 180° semicircle perimeter; 90° gives 11 + 14 = 25 cm.",
            },
          },
        ],
      },
    },
    {
      id: "geom7-p5",
      pageNumber: 5,
      topicShort: "Shaded Regions",
      bookRef: "pp. 153–155 • Composite Sector-Polygon Areas (PS 7.3 Q12–13)",
      tag: {
        mr: "पान ५ • छायांकित भाग: चौरस, आयत व त्रिकोणातून पाकळी वजा (7.3)",
        semi: "Page 5 • Shaded Sector Regions Inside Polygons (PS 7.3)",
        en: "Page 5 • Composite Polygons & Sectors",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur dissecting rectangle PQRS into sectors x, y and shaded leftover z",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia combining three 60-degree sectors into one semicircle in equilateral triangle",
      caption: {
        mr: "बोर्डात पान १५३–१५५ वरील 'छायांकित भागाचे क्षेत्रफळ' प्रश्नांमध्ये आकृतीचे तुकडे पाडा: (१) आयत/चौरसातील कोपऱ्यात कोन नेहमी θ = 90° (1/4 वर्तुळ!) असतो; (२) पान १५३ Ex. 2 (स्पर्शिका व त्रिकोण) मध्ये त्रिज्या ⊥ स्पर्शिका नियम लागतो; (३) PS 7.3 Q13 (समभुज त्रिकोण) मध्ये प्रत्येक कोपरा θ = 60° असतो!",
        semi: "Unlocking pp. 153–155 Shaded-Region problems: (1) Square/Rectangle corners ALWAYS give θ = 90° quadrants; (2) Tangent-circle setups (p. 153 Ex. 2) create 30°-60°-90° right triangles; (3) Equilateral triangle corners (PS 7.3 Q13) have θ = 60° each!",
        en: "Shaded region playbook: identify corner central angles cleanly (90° in squares/rectangles, 60° in equilateral triangles) and subtract sectors from the outer polygon.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहा सिया, PS 7.3 Q12 (आयत 14 × 21) तर डोळ्यांची पारणे फेडणारे आहे: डाव्या पाकळीची त्रिज्या आयताची रुंदी 14 cm (90° ⇒ 154 cm²), तर उरलेली लांबी 21 − 14 = 7 cm ही उजव्या पाकळीची त्रिज्या बनते (90° ⇒ 38.5 cm²) — मग z = 294 − 192.5 = 101.5 cm²!",
            semi: "Look how clean PS 7.3 Q12 (14×21 rectangle) is, Sia: left quadrant takes radius PQ = 14 cm (area 154 cm²), which leaves 21 − 14 = 7 cm for the right quadrant's radius (area 38.5 cm²), so shaded z = 294 − 192.5 = 101.5 cm²!",
            en: "In PS 7.3 Q12, subtracting the first quadrant radius 14 cm from total length 21 cm automatically gives radius 7 cm for the second quadrant!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि PS 7.3 Q13 (14 cm समभुज त्रिकोण, त्रिज्या 7 cm): तीन ६०° पाकळ्या मिळून ३ × ६०° = १८०° (अर्धवर्तुळ = 77 cm²) होतात! पण बोर्डाची उत्तरसूची एका पाकळीचे उत्तर 77/3 = 25.67 cm² दोन दशांशात गोल करून 3 × 25.67 = 77.01 cm² देते — दोन्ही पायऱ्या स्पष्ट दाखवा!",
            semi: "And in PS 7.3 Q13 (equilateral △ side 14, sector r = 7): each 60° sector is 77/3 ≈ 25.67 cm²; textbook Key writes 3 × 25.67 = 77.01 cm² and 84.87 − 77.01 = 7.86 cm² (showing intermediate 77/3 keeps full marks either way)!",
            en: "In PS 7.3 Q13, note each 60° sector equals 77/3 = 25.67 cm²; textbook multiplies rounded 25.67 × 3 = 77.01 cm² before subtracting from √3/4 × 196 = 84.87 cm².",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच 7.3 Q12 • आयत PQRS (14 × 21 cm) मधील x, y व छायांकित z भाग",
          semi: "PS 7.3 Q12 • Rectangle PQRS (14 × 21 cm) Areas x, y & z",
          en: "Practice Set 7.3 Q12 • Two Quadrants Inside a Rectangle",
        },
        steps: [
          {
            hint: {
              mr: "दोन्ही पाकळ्यांचे कोन आयताचे कोन असल्याने 90° आहेत (r_x = 14 cm, r_y = 21 − 14 = 7 cm):",
              semi: "Corner angles of rectangle are 90°; find quadrant x (r = 14) and y (r = 21−14 = 7):",
              en: "Compute both 90° sector areas (x and y):",
            },
            latex: String.raw`A(x) = \frac{90}{360}\cdot\frac{22}{7}\cdot 14^2 = 154\text{ cm}^2, \qquad A(y) = \frac{90}{360}\cdot\frac{22}{7}\cdot 7^2 = 38.5\text{ cm}^2`,
          },
          {
            hint: {
              mr: "उरलेला भाग z = आयताचे क्षेत्रफळ − [A(x) + A(y)]:",
              semi: "Subtract both quadrants from rectangle area (14 × 21 = 294 cm²):",
              en: "Find remaining shaded area z:",
            },
            latex: String.raw`A(z) = (14 \times 21) - (154 + 38.5) = 294 - 192.5 = 101.5\text{ cm}^2`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: पान १५३ Ex. (2) (स्पर्शिका QR, त्रिज्या PQ = 6 cm, कर्ण PR = 12 cm) मध्ये 'बाजू PQ ही कर्ण PR च्या निम्मी (6 = 12/2) असल्यामुळे ∠R = 30° व केंद्रीय कोन ∠P = 60° येतो' — मुले अनेकदा घाईत ∠P = 30° घेऊन पाकळी अर्धी मोजतात!",
        semi: "Exam Trap: In Textbook p. 153 Ex. (2) (radius PQ = 6, hypotenuse PR = 12), PQ = PR/2 makes opposite angle ∠R = 30° — so the sector's CENTRAL angle at P is 60° (NOT 30°)!",
        en: "Exam Trap: In p. 153 Ex. (2), PQ = 6 is opposite ∠R = 30°, making central sector angle ∠P = 60° (many students wrongly plug 30° for the sector!).",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: छायांकित पाकळी व सरावसंच 7.3",
          semi: "Open M3 3D: Sector & Shaded Region Lab",
          en: "Open M3 3D: Sector & Arc Lab",
        },
        href: "/books/geometry/mensuration/sector-arc/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ५ • पान १५४ चौरस कृती",
          semi: "Quick Check 5 • Textbook p. 154 Square Activity",
          en: "Quick Check 5 • Square Minus 90° Sector",
        },
        prompt: {
          mr: "7 cm बाजूच्या चौरस ABCD मध्ये D केंद्र व DA = 7 cm त्रिज्येची पाकळी D-AXC काढली आहे, तर चौरसातील उरलेल्या छायांकित भागाचे क्षेत्रफळ किती?",
          semi: "Square ABCD has side 7 cm with a 90° sector D-AXC of radius 7 cm drawn inside (p. 154 Activity). Area of shaded leftover = ?",
          en: "p. 154 Activity: Square side 7 cm minus quarter-circle sector of radius 7 cm (π = 22/7). Shaded area = ?",
        },
        equationLatex: String.raw`A(\text{shaded}) = 7^2 - \frac{90}{360}\times\frac{22}{7}\times 7^2 = 49 - 38.5 = \;?`,
        options: [
          {
            id: "a",
            label: "10.5 cm²",
            correct: true,
            feedback: {
              mr: "अचूक! चौरसाचे क्षेत्रफळ 49 cm² मधून वर्तुळपाकळी 38.5 cm² वजा करून 10.5 cm² मिळते!",
              semi: "Spot on! 49 − 38.5 = 10.5 cm² (matches p. 154 Activity directly)!",
              en: "Exact! 49 − 38.5 = 10.5 cm²!",
            },
          },
          {
            id: "b",
            label: "38.5 cm²",
            correct: false,
            feedback: {
              mr: "38.5 cm² हे आतल्या वर्तुळपाकळीचे क्षेत्रफळ आहे; बाहेरच्या छायांकित भागासाठी 49 − 38.5 = 10.5 cm² करा!",
              semi: "38.5 cm² is the area of the SECTOR itself! Subtract it from square 49 to get the shaded region: 10.5 cm²!",
              en: "38.5 cm² is the sector area; the shaded leftover outside it is 49 − 38.5 = 10.5 cm².",
            },
          },
          {
            id: "c",
            label: "87.5 cm²",
            correct: false,
            feedback: {
              mr: "पाकळी चौरसाच्या 'आत' आहे, त्यामुळे बेरीज नव्हे तर वजाबाकी (49 − 38.5) करायची आहे!",
              semi: "The sector lies INSIDE the square, so subtract (49 − 38.5 = 10.5 cm²), don't add!",
              en: "Sector is carved out of the square ⇒ subtract instead of adding: 49 − 38.5 = 10.5 cm².",
            },
          },
        ],
      },
    },
    {
      id: "geom7-p6",
      pageNumber: 6,
      topicShort: "Segments (7.4)",
      bookRef: "pp. 156–160 • Segment of a Circle & PS 7.4",
      tag: {
        mr: "पान ६ • वर्तुळखंडाचे क्षेत्रफळ व सरावसंच 7.4",
        semi: "Page 6 • Minor vs Major Segment & PS 7.4 Strategy",
        en: "Page 6 • Area of a Segment (Sector − Triangle)",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur deriving Area(Segment) = r^2 [pi*theta/360 - sin(theta)/2] from sector minus triangle",
      cutoutSide: "left",
      caption: {
        mr: "जीवा आणि वर्तुळकंस यांच्यामधल्या भागाला 'वर्तुळखंड (Segment)' म्हणतात! पान १५७ सूत्र: A(लघु वर्तुळखंड) = A(पाकळी) − A(△OPQ) = r² [ πθ/360 − sin θ / 2 ] (ही पायरी θ ≤ 90° साठी; θ = 120° असल्यास लंब टाकून किंवा sin 60° वापरून त्रिकोण काढा!).",
        semi: "A Segment sits between a Chord and an Arc (not two radii!). Balbharati p. 157 formula: A(Minor Segment) = Sector − △OPQ = r²[πθ/360 − sin θ / 2] (for θ ≤ 90°), and A(Major Segment) = πr² − A(Minor Segment)!",
        en: "Area of Minor Segment = Area(Sector) − Area(△) = r²[πθ/360 − sin θ / 2] for θ ≤ 90°, with Major Segment = πr² − Minor Segment.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहा सिया, पान १५७–१५८ वर Method I (पाकळी आणि त्रिकोण वेगळे काढा) व Method II (r² कॉमन काढा): θ = 30° किंवा 60° असेल तर Method II खूप छान, पण θ = 90° असल्यास त्रिकोण सरळ काटकोन असल्यामुळे (1/2 × r × r) घेणे सर्वात सोपे!",
            semi: "Check Method I vs Method II on p. 158: for θ = 90°, △PAB is a simple right triangle so 1/2 × r² needs zero trig! For θ = 30° or 60°, factoring r² out (Method II) avoids big decimals!",
            en: "Mayur's tip: for θ = 90°, compute (1/4)πr² − (1/2)r² directly; for 30°/60°, factoring r² out keeps decimals tidy!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि PS 7.4 Q1 (आकृती 7.43) मधला बारकावा बघा! तिथे केंद्र A आहे, पण 45° हा केंद्रीय कोन ∠BAC नाही — तो परिघावरील समद्विभुज त्रिकोणाचा आधार कोन ∠ABC = 45° आहे! म्हणून ∠ACB = 45° आणि खरा केंद्रीय कोन θ = ∠BAC = 90° येतो!",
            semi: "And watch PS 7.4 Q1 (Fig. 7.43) carefully! Centre is A and 45° is at circumference vertex B (∠ABC = 45°), NOT at centre A! Because AB = AC = 7√2, △ABC gives θ = ∠BAC = 90° (area 27.93 cm², though Balbharati key printed 3.92 by plugging 45°)!",
            en: "Careful on PS 7.4 Q1: given ∠ABC = 45° with radii AB = AC makes central angle ∠BAC = 90° (true area 27.93 cm²; Balbharati Answer Key accidentally plugged θ = 45° → 3.92 cm²).",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १५८ उदाहरण (२) • r = 10 cm, केंद्रीय कोन 90° ⇒ लघु व विशाल वर्तुळखंड",
          semi: "Textbook p. 158 Ex (2) • r = 10 cm, 90° Minor & Major Segment",
          en: "Textbook p. 158 Ex (2) • 90° Minor and Major Segment",
        },
        steps: [
          {
            hint: {
              mr: "पाकळी व काटकोन त्रिकोण △PAB चे क्षेत्रफळ वेगळे काढून वजा करा (π = 3.14):",
              semi: "Compute 90° Sector and right △PAB separately, then subtract:",
              en: "Compute Sector area and Triangle area for Minor Segment:",
            },
            latex: String.raw`A(\text{Sector}) = \frac{90}{360}(3.14)(10^2) = 78.5\text{ cm}^2, \qquad A(\triangle) = \frac{1}{2}(10)(10) = 50\text{ cm}^2`,
          },
          {
            hint: {
              mr: "लघु वर्तुळखंड = पाकळी − त्रिकोण; विशाल वर्तुळखंड = संपूर्ण वर्तुळ − लघु वर्तुळखंड:",
              semi: "Subtract for Minor Segment, then subtract from Circle (314 cm²) for Major Segment:",
              en: "Find Minor and Major Segment areas:",
            },
            latex: String.raw`A(\text{Minor Seg}) = 78.5 - 50 = 28.5\text{ cm}^2, \qquad A(\text{Major Seg}) = 314 - 28.5 = 285.5\text{ cm}^2`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: Set 7 Q10 मध्ये जीवा AB ची लांबी दिलेली नसून केंद्रापासून अंतर 4 cm आणि त्रिज्या 8 cm दिली आहे! समद्विभुज लंब त्रिकोणात cos(α) = 4/8 = 1/2 ⇒ α = 60°, म्हणून पूर्ण केंद्रीय कोन θ = ∠APB = 120° (> 90°!) होतो — अशा वेळी सरळ सूत्रात sin 120° न ठेवता दोन 30°-60°-90° त्रिकोण जोडून आधार 8√3 व उंची 4 घ्या (उत्तर ≈ 39.28–39.31 cm²)!",
        semi: "Exam Trap: Never blindly plug θ = 120° into sin θ if you only know acute angles (p. 157 note)! In Set 7 Q10 (r = 8, dist = 4 → central angle 120°), use two 30°-60°-90° triangles to find △PAB = 1/2 × 8√3 × 4 = 16√3 ⇒ Segment ≈ 39.28–39.31 cm²!",
        en: "Exam Trap: When central angle exceeds 90° (like 120° in Set 7 Q10), drop the perpendicular from centre and solve △PAB using 30°-60°-90° right triangles.",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: वर्तुळखंड व सरावसंच 7.4",
          semi: "Open M4 3D: Segments & Set 7 Lab",
          en: "Open M4 3D: Segments & Set 7 Explorer",
        },
        href: "/books/geometry/mensuration/segments-set7/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ६ • सरावसंच 7.4 Q4",
          semi: "Quick Check 6 • Practice Set 7.4 Q4",
          en: "Quick Check 6 • Reverse-Solving Radius from Segment",
        },
        prompt: {
          mr: "एका वर्तुळात ∠POQ = 90° असलेल्या लघु वर्तुळखंडाचे क्षेत्रफळ 114 cm² (π = 3.14) आहे, तर वर्तुळाची त्रिज्या r किती?",
          semi: "In PS 7.4 Q4, a 90° minor segment has area 114 cm² (π = 3.14). Find radius r of the circle:",
          en: "PS 7.4 Q4: Area of 90° minor segment = 114 cm² (π = 3.14). Find radius r:",
        },
        equationLatex: String.raw`114 = r^2\left(\frac{3.14}{4} - \frac{1}{2}\right) = r^2(0.785 - 0.5) = 0.285\,r^2 \implies r = \;?`,
        options: [
          {
            id: "a",
            label: "20 cm",
            correct: true,
            feedback: {
              mr: "अप्रतिम! 114 / 0.285 = 400 आणि वर्गमूळ √400 = 20 cm (PS 7.4 Q4 अचूक उत्तर)!",
              semi: "Spot on! r² = 114 / 0.285 = 400 ⇒ r = 20 cm!",
              en: "Exact! r² = 114 / 0.285 = 400 gives r = 20 cm!",
            },
          },
          {
            id: "b",
            label: "400 cm",
            correct: false,
            feedback: {
              mr: "400 ही r² ची किंमत आहे! शेवटची पायरी वर्गमूळ घ्यायला विसरू नका: r = √400 = 20 cm!",
              semi: "400 is r², not r! Take the square root at the end: r = √400 = 20 cm!",
              en: "Remember to take the square root of r² = 400 ⇒ r = 20 cm!",
            },
          },
          {
            id: "c",
            label: "10 cm",
            correct: false,
            feedback: {
              mr: "r = 10 असल्यास क्षेत्रफळ 28.5 cm² (पान १५८ Ex. 2) येते; 114 = 4 × 28.5 असल्यामुळे त्रिज्या दुप्पट 20 cm आहे!",
              semi: "With r = 10, the 90° segment is only 28.5 cm²; since 114 = 4 × 28.5, radius must double to 20 cm!",
              en: "Area 114 is 4× larger than 28.5 (for r = 10), so radius is 2× larger = 20 cm!",
            },
          },
        ],
      },
    },
    {
      id: "geom7-p7",
      pageNumber: 7,
      topicShort: "Set 7 HOTS ★",
      bookRef: "pp. 160–163 • Hollow Solids, Unit Traps & Set 7 ★",
      tag: {
        mr: "पान ७ • संकीर्ण ७ HOTS: पोकळ नळी (Q3★), पोकळ गोल व जीवा (Q12)",
        semi: "Page 7 • Problem Set 7 HOTS (Hollow Tube, Wire Q8 & Q11–12)",
        en: "Page 7 • Problem Set 7 HOTS & Final Board Checklist",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur solving hollow plastic tube thickness and inner radius calculation for Set 7 Q3 star",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia verifying mm-to-cm and cm-to-m conversions for Board Exam mensuration",
      caption: {
        mr: "संकीर्ण प्रश्नसंग्रह ७ मधील ४-मार्की HOTS प्रामुख्याने दोन गोष्टी तपासतात: (१) पोकळ नळी/गोलाची 'जाडी (Thickness t)' दिल्यावर बाह्य त्रिज्या R वरून आतील त्रिज्या r = R − t काढा (R − 2t नाही!); (२) mm, cm आणि m एकत्र आल्यास आधी सर्व मापे एकाच एककात (cm मध्ये) आणा!",
        semi: "Problem Set 7 HOTS (pp. 161–163) test two classic precision rules: (1) For hollow pipes/shells of outer radius R & thickness t, inner radius is r = R − t (subtract t ONCE from radius!), so V = π(R²−r²)h or 4/3 π(R³−r³); (2) Unify mm, cm & m into cm first!",
        en: "Final Mastery (pp. 161–163): Hollow Tube/Shell uses R²−r² or R³−r³ with r = R − thickness; always unify mm/cm/m units before substituting into formulas.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "संकीर्ण ७ Q3★ (पोकळ नळी) ची चालाखी पहा: R = 30 cm, जाडी = 2 cm ⇒ r = 28 cm. आता 30² − 28² सोडवताना वर्ग करू नका — थेट (a+b)(a−b) लावा: (30 + 28)(30 − 28) = 58 × 2 = 116! मग N = (π × 116 × 90) / (4/3 π × 1³) = 7830 गोळे!",
            semi: "Watch the Set 7 Q3★ algebra shortcut: R = 30, thickness = 2 ⇒ r = 28. Never square 30 & 28 separately — factor R² − r² = (30 + 28)(30 − 28) = 58 × 2 = 116! Then 116 × 90 × 3 / 4 = 7830 balls cleanly!",
            en: "Algebra shortcut for Hollow Tube (Set 7 Q3★): use R² − r² = (R + r)(R − r) = 58 × 2 = 116 instead of squaring large radii!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि Set 7 Q4, Q6, Q8 चे एकक रूपांतर लक्षात ठेवा: Q4 मध्ये नाण्याची जाडी 2 mm = 0.2 cm, व्यास 2 cm ⇒ r = 1 cm; Q6 मध्ये पोकळ गोलाची जाडी 0.01 m = 1 cm (outer R=6 ⇒ r=5; घनफळ 381×8.88 ≈ 3383–3386 gm); Q11 मध्ये चौरसाचा कर्ण मोठ्या पाकळीची त्रिज्या 20√2 बनतो!",
            semi: "And check all 3 Set 7 unit conversions: Q4 coin thickness 2 mm = 0.2 cm; Q6 hollow sphere thickness 0.01 m = 1 cm (R=6, r=5 → SA 452.16 cm²); Q11 diagonal of 20 cm square = outer sector radius 20√2 cm (total shaded = 86 + 228 = 314 cm²)!",
            en: "Quick Checklist for Set 7: 2 mm = 0.2 cm (Q4); 0.01 m = 1 cm (Q6); wire d = 4 mm → r = 0.2 cm (Q8); Square diagonal = 20√2 cm (Q11).",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "संकीर्ण ७ Q3★ • पोकळ नळी (R = 30 cm, जाडी 2 cm, लांबी 90 cm) ← 1 cm चे गोळे",
          semi: "Set 7 Q3★ • Balls (r = 1 cm) Melted into a Hollow Tube",
          en: "Problem Set 7 Q3★ • Hollow Cylinder Volume via R² − r²",
        },
        steps: [
          {
            hint: {
              mr: "आतील त्रिज्या r = 30 − 2 = 28 cm आणि (R² − r²) = (R + r)(R − r) वापरा:",
              semi: "Find inner radius r = 30 − 2 = 28 cm and expand R² − r² cleanly:",
              en: "Compute hollow tube volume in terms of π:",
            },
            latex: String.raw`V_{\text{tube}} = \pi(30^2 - 28^2)\times 90 = \pi(58 \times 2)\times 90 = 10,440\pi\text{ cm}^3`,
          },
          {
            hint: {
              mr: "गोळ्यांची संख्या N = नळीचे घनफळ / एका गोळ्याचे घनफळ (π कट करून):",
              semi: "Divide by sphere volume (4/3)π(1³) cancelling π:",
              en: "Solve for total number of plastic balls N:",
            },
            latex: String.raw`N = \frac{10,440\pi}{\frac{4}{3}\pi(1)^3} = 10,440 \times \frac{3}{4} = 2,610 \times 3 = 7,830\text{ balls}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: पोकळ नळी (Q3★) किंवा पोकळ गोल (Q6) मध्ये 'बाह्य व्यास (Diameter)' दिला असल्यास त्रिज्येतून जाडी १ वेळा (r = R − t) किंवा व्यासातून २ वेळा (d_in = D − 2t) वजा करतात! तसेच Q12 (अंतःस्पर्शी वर्तुळे) मध्ये R² − 9R = R² − 10R + 25 वरून R = 25 व 2r = 50 − 9 = 41 ⇒ r = 20.5 निघते.",
        semi: "Exam Trap: Subtract wall thickness ONCE from outer radius (r = R − t), or TWICE from outer diameter! And in Q5 (roller cost), convert cm² to m² by dividing by 10,000 (100 × 100), not 100!",
        en: "Exam Trap: Subtract wall thickness once from radius (r = R − t), twice from diameter; and remember 1 m² = 10,000 cm² when calculating roller painting/leveling cost in Q5!",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: संकीर्ण ७ प्रश्नसंग्रह व वर्तुळखंड 3D",
          semi: "Open M4 3D: Problem Set 7 & Segments",
          en: "Open M4 3D: Set 7 HOTS Explorer",
        },
        href: "/books/geometry/mensuration/segments-set7/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ७ • संकीर्ण ७ Q8",
          semi: "Quick Check 7 • Problem Set 7 Q8",
          en: "Quick Check 7 • Sphere Melted into Thin Wire",
        },
        prompt: {
          mr: "9 cm त्रिज्येचा धातूचा गोल वितळवून 4 mm व्यासाची तार तयार केली (1 cm = 10 mm), तर तारेची लांबी किती मीटर होईल?",
          semi: "A metallic sphere of radius 9 cm is melted into a cylindrical wire of diameter 4 mm (Set 7 Q8). Find the length of the wire in metres:",
          en: "Set 7 Q8: Sphere (r = 9 cm) recast into wire (diameter = 4 mm). Wire length in metres = ?",
        },
        equationLatex: String.raw`\frac{4}{3}\pi(9)^3 = \pi(0.2)^2 h \implies 972 = 0.04\,h \implies h = \;?\text{ m}`,
        options: [
          {
            id: "a",
            label: "243 m (24,300 cm)",
            correct: true,
            feedback: {
              mr: "अप्रतिम! व्यास 4 mm ⇒ त्रिज्या = 2 mm = 0.2 cm ⇒ h = 972 / 0.04 = 24,300 cm = 243 मीटर!",
              semi: "Spot on! Diameter 4 mm → radius 2 mm = 0.2 cm; 972 / 0.04 = 24,300 cm = 243 metres!",
              en: "Exact! d = 4 mm → r = 0.2 cm ⇒ h = 24,300 cm = 243 m!",
            },
          },
          {
            id: "b",
            label: "60.75 m",
            correct: false,
            feedback: {
              mr: "तिथे व्यास 4 mm चे रूपांतर त्रिज्या 2 mm = 0.2 cm न करता थेट r = 0.4 cm घेतले गेले! आधी d ला 2 ने भागा: r = 0.2 cm ⇒ 243 m!",
              semi: "Watch diameter vs radius! 4 mm is the DIAMETER, so radius = 2 mm = 0.2 cm (squaring 0.4 instead of 0.2 shrinks length 4× to 60.75 m)!",
              en: "4 mm is diameter, NOT radius! Use r = 0.2 cm to get 243 m instead of 60.75 m.",
            },
          },
          {
            id: "c",
            label: "24.3 m",
            correct: false,
            feedback: {
              mr: "100 ने भागून cm ते m करा (1000 ने नाही!): 24,300 cm ÷ 100 = 243 मीटर!",
              semi: "1 metre = 100 cm (not 1000 cm!): 24,300 cm ÷ 100 = 243 m!",
              en: "Length conversion is ÷ 100 (1 m = 100 cm): 24,300 cm = 243 m.",
            },
          },
        ],
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "६ घनाकृती, वितळवून संख्या (N = V₁/V₂) व तंबू/खेळणे (PS 7.1)",
        semi: "6 Solids, Melt & Recast Counts & Combined Toys (PS 7.1)",
        en: "Solids, Melting Conservation & Combined Toys",
      },
      method: {
        mr: "वितळवताना π कट करा; बाहेरील CSA जोडा, 1 m³ = 1000 L → M1",
        semi: "Cancel π in N = V₁/V₂; add exposed CSA only → M1",
        en: "Cancel π in Volume Ratio; Outer CSA Only → M1 3D",
      },
      href: "/books/geometry/mensuration/solids/",
    },
    {
      situation: {
        mr: "शंकूछेद: बादली/टब धारकता, उघडे TSA व परिघ कृती (PS 7.2)",
        semi: "Frustum Bucket/Tub Litres & Slant Height l (PS 7.2)",
        en: "Frustum of a Cone & Open Bucket Capacity",
      },
      method: {
        mr: "l=√[h²+(r₁−r₂)²], उघडी बादली = CSA+πr₂², ÷1000 L → M2",
        semi: "Minus (r₁−r₂) in l; +r₁r₂ in V; ÷1000 cm³ → L → M2",
        en: "Frustum Trio + Open Base Only → M2 3D",
      },
      href: "/books/geometry/mensuration/frustum/",
    },
    {
      situation: {
        mr: "वर्तुळपाकळी क्षेत्रफळ, कंस लांबी, परिमिती व चौरस/त्रिकोण भाग (PS 7.3)",
        semi: "Sector Area, A=lr/2 Shortcut, Perimeter & Shaded Parts (7.3)",
        en: "Circular Sector, Arc Length & Polygon Shaded Area",
      },
      method: {
        mr: "A = (l×r)/2; परिमिती = l + 2r; कोपरे θ=90°/60° → M3",
        semi: "Use A=lr/2 without θ; P = l + 2r; square 90° → M3",
        en: "lr/2 Shortcut, P = l + 2r & Corner Angles → M3 3D",
      },
      href: "/books/geometry/mensuration/sector-arc/",
    },
    {
      situation: {
        mr: "वर्तुळखंड (7.4), पोकळ नळी Q3★, तार Q8 व जीवा कृती (Set 7)",
        semi: "Circle Segments (7.4), Hollow Tube Q3★ & Wire Q8 (Set 7)",
        en: "Circle Segments & Problem Set 7 Board HOTS",
      },
      method: {
        mr: "r²(πθ/360 − sinθ/2); नळी = π(R²−r²)h; सर्व मापे cm → M4",
        semi: "Sector−△; r = R−t once; unify mm/cm/m → cm → M4",
        en: "Segment Subtraction & R−t Unit Hygiene → M4 3D",
      },
      href: "/books/geometry/mensuration/segments-set7/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: ३D घनाकृती व सरावसंच 7.1",
        semi: "M1: 6 Solids & Recasting 3D (7.1)",
        en: "M1: 3D Solids & Set 7.1",
      },
      href: "/books/geometry/mensuration/solids/",
      primary: true,
    },
    {
      label: {
        mr: "M2: शंकूछेद (Frustum) 3D (7.2)",
        semi: "M2: Frustum of Cone 3D (7.2)",
        en: "M2: Frustum & Set 7.2",
      },
      href: "/books/geometry/mensuration/frustum/",
    },
    {
      label: {
        mr: "M3: वर्तुळपाकळी व कंस 3D (7.3)",
        semi: "M3: Sector & Arc 3D (7.3)",
        en: "M3: Sector & Set 7.3",
      },
      href: "/books/geometry/mensuration/sector-arc/",
    },
    {
      label: {
        mr: "M4: वर्तुळखंड व संकीर्ण ७ (Q1–Q12)",
        semi: "M4: Segments & Problem Set 7 (1–12)",
        en: "M4: Segments & Set 7",
      },
      href: "/books/geometry/mensuration/segments-set7/",
    },
  ],
};
