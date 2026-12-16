import type { ChapterComicDeck } from "@/lib/comic-types";

export const GEOM2_COMIC_DECK: ChapterComicDeck = {
  chapterId: "pythagoras",
  coverBadge: "Sets 2.1–2.2 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: पायथागोरसचे प्रमेय",
    semi: "Comic Lecture: Pythagoras Theorem (Ch. 2)",
    en: "Comic Lecture: Pythagoras Theorem",
  },
  subtitle: {
    mr: "Balbharati पान ३०–४६ • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 30–46 • Triplets, Mean, Apollonius & Set 2 + 3D",
    en: "Balbharati pp. 30–46 • Complete Pythagoras Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या प्रश्नाला कोणते सूत्र व 3D लॅब वापरायची? (Ch. 2)",
    semi: "Theorem Selector (1-Glance Ch. 2 Cheat Map)",
    en: "Which Theorem & 3D Lab to Pick? (Ch. 2)",
  },
  completedLabel: {
    mr: "प्रकरण २ पायथागोरस कॉमिक लेक्चर पूर्ण — आता M1 ते M4 3D लॅब्स उघडा!",
    semi: "Ch. 2 Comic Lecture Completed — Explore M1–M4 3D Labs!",
    en: "Ch. 2 Comic Lecture Completed — Ready for M1–M4 3D Labs!",
  },
  pages: [
    {
      id: "geom2-p1",
      pageNumber: 1,
      topicShort: "Triplets",
      bookRef: "pp. 30–31, 38 • Triplets & Generator",
      tag: {
        mr: "पान १ • पायथागोरसचे त्रिकुट व सूत्र (a²+b², a²−b², 2ab)",
        semi: "Page 1 • Pythagorean Triplets & Generator Formula",
        en: "Page 1 • Pythagorean Triplets & Formula",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur explaining Pythagorean Triplet check",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia checking (a²+b², a²−b², 2ab) triplet generator",
      caption: {
        mr: "काटकोन त्रिकोणात कर्णाचा वर्ग इतर दोन बाजूंच्या वर्गांच्या बेरजेइतका असतो! नैसर्गिक संख्यांच्या त्रिकुटात सर्वांत मोठ्या संख्येचा वर्ग उरलेल्या दोन संख्यांच्या वर्गांच्या बेरजेइतका असेल, तर ते 'पायथागोरसचे त्रिकुट' असते.",
        semi: "In any natural-number triplet, if the square of the LARGEST number equals the sum of squares of the other two, it's a Pythagorean Triplet! For any a > b, [(a²+b²), (a²−b²), 2ab] automatically generates a triplet.",
        en: "A natural triplet is Pythagorean if the square of the LARGEST number equals the sum of the other two squares. Note: numbers in a triplet can be written in any order!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, PS 2.1 Q1(i) मध्ये (3, 5, 4) असे मधोमध 5 लिहिले आहेत — मुले घाईत 3² + 5² ≠ 4² पाहून 'नाही' लिहितात का?",
            semi: "Look at PS 2.1 Q1(i): (3, 5, 4) puts 5 in the MIDDLE! Does the order of numbers inside a triplet matter?",
            en: "Does writing (3, 5, 4) out of ascending order change whether it is a Pythagorean triplet?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "बिल्कुल नाही सिया! पाठ्यपुस्तकात (पान ३०) स्पष्ट लिहिलेय की त्रिकुटातील संख्या कोणत्याही क्रमाने लिहिता येतात — आधी नेहमी सर्वांत मोठी संख्या वेगळी काढा, मग बाकी दोघांच्या वर्गांची बेरीज तिच्या वर्गाशी तपासा!",
            semi: "Not at all! Textbook p. 30 explicitly reminds us numbers can appear in ANY order! Always pick the BIGGEST number (5 here) first, square it alone, and check 3² + 4² = 5²!",
            en: "No! As p. 30 highlights, order doesn't matter — ALWAYS isolate the largest number first, then check if the other two squares sum to it!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ३८ सरावसंच 2.1 Q1(iv) • मोठे त्रिकुट तपासा (24, 70, 74)",
          semi: "Textbook PS 2.1 Q1(iv) • Verifying Triplet (24, 70, 74)",
          en: "Textbook PS 2.1 Q1(iv) • Checking Largest Square Rule",
        },
        steps: [
          {
            hint: {
              mr: "सर्वांत मोठी संख्या 74 वेगळी घ्या व तिचा वर्ग काढा:",
              semi: "Identify the largest number (74) and square it separately:",
              en: "Square the largest number 74:",
            },
            latex: String.raw`74^2 = 5476`,
          },
          {
            hint: {
              mr: "आता उरलेल्या दोन्ही संख्यांच्या वर्गांची बेरीज तपासा (समान ⇒ त्रिकुट आहे!):",
              semi: "Sum squares of the remaining two (24 and 70) and compare:",
              en: "Add squares of 24 and 70:",
            },
            latex: String.raw`24^2 + 70^2 = 576 + 4900 = 5476 = 74^2 \implies \text{Pythagorean Triplet!}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: त्रिकुट फक्त 'नैसर्गिक संख्यांचेच' (1, 2, 3...) असते! (3/2, 2, 5/2) असे अपूर्णांक काटकोन त्रिकोण बनवतात, पण ते 'पायथागोरसचे त्रिकुट' नसतात — तसेच क्रम नेहमी मोठ्या संख्येनुसार तपासा (उदा. 10, 24, 27 मध्ये 676 ≠ 729).",
        semi: "Exam Trap: Triplets contain NATURAL numbers only (so test largest² = rest sum² cleanly), AND watch swapped middle numbers like (3, 5, 4) or close misses like (10, 24, 27) where 100+576 = 676 ≠ 729!",
        en: "Exam Trap: Don't square the last number blindly if unsorted (like 3, 5, 4), and watch near-miss triplets like (10, 24, 27) where 676 ≠ 729!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: ३D चौरस क्षेत्रफळ व त्रिकुट जनरेटर",
          semi: "Open M1 3D: Side-Squares & Triplet Generator",
          en: "Open M1 3D: 3D Squares & Triplets",
        },
        href: "/books/geometry/pythagoras/triplets-special/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • संकीर्ण २ Q1(3)",
          semi: "Quick Check 1 • Problem Set 2 Q1(3)",
          en: "Quick Check 1 • Calendar Triplet Date",
        },
        prompt: {
          mr: "खालीलपैकी कोणती तारीख पायथागोरसचे त्रिकुट तयार करते?",
          semi: "Which date below forms an exact Pythagorean triplet (a² + b² = c²)?",
          en: "Out of the given dates, which date forms a Pythagorean triplet?",
        },
        equationLatex: String.raw`8^2 + 15^2 = 64 + 225 = \;?`,
        options: [
          {
            id: "a",
            label: "15 / 08 / 17",
            correct: true,
            feedback: {
              mr: "बरोबर! 8² + 15² = 64 + 225 = 289 = 17² ⇒ (15, 8, 17) हे प्रसिद्ध त्रिकुट आहे!",
              semi: "Spot on! 8² + 15² = 289 = 17², making 15/08/17 a true Pythagorean triplet!",
              en: "Exact! 8² + 15² = 289 = 17², so 15/08/17 is a Pythagorean triplet!",
            },
          },
          {
            id: "b",
            label: "3 / 5 / 17",
            correct: false,
            feedback: {
              mr: "3² + 5² = 34, पण 17² = 289! 3, 4, 5 त्रिकुट आहे, 3, 5, 17 नाही.",
              semi: "Check 3² + 5² = 34 ≠ 289 (17²)! Don't mix (3, 4, 5) with 17.",
              en: "3² + 5² = 34 ≠ 17² (289). Compare 8² + 15² = 17²!",
            },
          },
          {
            id: "c",
            label: "4 / 9 / 15",
            correct: false,
            feedback: {
              mr: "4² + 9² = 16 + 81 = 97 ≠ 225 (15²). पुन्हा 8, 15, 17 तपासा.",
              semi: "4² + 9² = 97 ≠ 225 (15²)! Look for 8² + 15² = 17².",
              en: "4² + 9² = 97 ≠ 225. Try 15/08/17 instead!",
            },
          },
        ],
      },
    },
    {
      id: "geom2-p2",
      pageNumber: 2,
      topicShort: "30-60 & 45-45",
      bookRef: "pp. 31–32, 36, 39 • Special Triangles",
      tag: {
        mr: "पान २ • 30°-60°-90° व 45°-45°-90° झटपट गुणधर्म",
        semi: "Page 2 • 30°-60°-90° & 45°-45°-90° Shortcuts",
        en: "Page 2 • Special Right-Triangle Shortcuts",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia showing 30-60-90 and 45-45-90 hypotenuse multipliers",
      cutoutSide: "right",
      caption: {
        mr: "फक्त कर्ण व एक कोन माहित असताना पायथागोरस दोनदा न लावता बाजू मिळतात: 30° समोर = ½ × कर्ण, 60° समोर = (√3/2) × कर्ण, आणि 45° समोर = (1/√2) × कर्ण! चौरसाच्या कर्णावरून बाजू = कर्ण ÷ √2 झटपट निघते.",
        semi: "Skip tedious equations with the 2 special-angle formulas: side opp 30° = ½ Hyp, opp 60° = (√3/2) Hyp, and 45°-45°-90° legs = (1/√2) Hyp (square diagonal = √2 × side)!",
        en: "Use special-angle multipliers directly: opp 30° = ½ Hyp, opp 60° = (√3/2) Hyp, and opp 45° = (1/√2) Hyp!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "कधी-कधी कर्णाऐवजी '30° समोरील बाजू' किंवा '60° समोरील बाजू' (जसे PS 2.1 Q4 मध्ये SR = 6) देतात — तेव्हा कर्ण कसा काढायचा?",
            semi: "What if they give the side OPPOSITE 30° (like PS 2.1 Q4: SR = 6) instead of the hypotenuse? Students get stuck reversing (√3/2)!",
            en: "How do we reverse these formulas fast when a leg (not the hypotenuse) is given, like PS 2.1 Q4?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "एक ओळ नियम: 30° समोरची बाजू माहित असेल तर कर्ण थेट 'दुप्पट' (2 × 30°-बाजू = 12) होतो! आणि 60° समोरची बाजू माहित असेल तर आधी तीच × (2/√3) करून कर्ण काढा किंवा थेट (30°-बाजू) × √3 वापरा!",
            semi: "One-step rule: opp 30° is ALWAYS half the hypotenuse ⇒ Hyp = 2 × (opp 30°), and opp 60° = √3 × (opp 30°)! So from SR = 6, RP (Hyp) jumps straight to 12 and PS to 6√3!",
            en: "Opp 30° = ½ Hyp immediately gives Hyp = 2 × (opp 30°), and opp 60° = √3 × (opp 30°)! No messy division needed!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ३६ उदाहरण (२) • समद्विभुज काटकोन 45°-45°-90° ने BC काढणे",
          semi: "Textbook p. 36 Ex (2) • Solving 45°-45°-90° Triangle Fast",
          en: "Textbook p. 36 Ex (2) • Using 45°-45°-90° Property",
        },
        steps: [
          {
            hint: {
              mr: "△ADC मध्ये ∠ADC = 90°, ∠C = 45° ⇒ ∠DAC = 45°; कर्ण AC = 8√2 ठेवून 45°-45°-90° प्रमेय लावा:",
              semi: "In △ADC, ∠C = 45° ⇒ 45°-45°-90° gives AD = DC = (1/√2) × AC:",
              en: "Apply 45°-45°-90° theorem to △ADC (AC = 8√2):",
            },
            latex: String.raw`AD = DC = \frac{1}{\sqrt{2}} \times 8\sqrt{2} = 8`,
          },
          {
            hint: {
              mr: "दिलेले BD = 5 आणि निघालेले DC = 8 यांची बेरीज (B-D-C) करा:",
              semi: "Add BD = 5 and DC = 8 along collinear base BC:",
              en: "Find full base BC = BD + DC:",
            },
            latex: String.raw`BC = BD + DC = 5 + 8 = 13`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 2.1 Q6 मध्ये चौरसाचा कर्ण = 10 cm असताना √2 नी भागताना चूक होते: बाजू = 10/√2 = (10√2)/(√2×√2) = 5√2 cm! तसेच समलंब कृती (पान ३२) मध्ये दोन एकरूप काटकोन त्रिकोणांचा कर्ण हा मधल्या समद्विभुज त्रिकोणाची बाजू असते.",
        semi: "Exam Trap: When diagonal is a whole number like 10 cm (PS 2.1 Q6), rationalise 10/√2 → 5√2 cm cleanly! Don't drop √2 and write side = 5 cm.",
        en: "Exam Trap: Always rationalise 10/√2 = 5√2 cm carefully when finding a square's side from a non-radical diagonal!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: 30°-60°-90°, 45°-45°-90° व PS 2.1",
          semi: "Open M1 3D: Special Triangles & Set 2.1",
          en: "Open M1 3D: Special Triangles Lab",
        },
        href: "/books/geometry/pythagoras/triplets-special/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • सरावसंच 2.1 Q6",
          semi: "Quick Check 2 • PS 2.1 Q6",
          en: "Quick Check 2 • Square Diagonal to Perimeter",
        },
        prompt: {
          mr: "एका चौरसाचा कर्ण 10 cm आहे, तर त्या चौरसाची परिमिती (Perimeter) किती?",
          semi: "Diagonal of a square is 10 cm (PS 2.1 Q6). Find its perimeter!",
          en: "Find the perimeter of a square whose diagonal is 10 cm.",
        },
        equationLatex: String.raw`\text{Side} = \frac{10}{\sqrt{2}} = 5\sqrt{2}\text{ cm} \implies \text{Perimeter} = 4 \times \text{Side}`,
        options: [
          {
            id: "a",
            label: "20√2 cm",
            correct: true,
            feedback: {
              mr: "अचूक! बाजू = 10/√2 = 5√2 cm ⇒ परिमिती = 4 × 5√2 = 20√2 cm!",
              semi: "Spot on! Side = 5√2 cm ⇒ Perimeter = 4 × 5√2 = 20√2 cm!",
              en: "Exact! Side = 5√2 cm, so Perimeter = 4 × 5√2 = 20√2 cm!",
            },
          },
          {
            id: "b",
            label: "40 cm",
            correct: false,
            feedback: {
              mr: "अरेरे! 10 ही 'बाजू' नसून 'कर्ण' आहे! आधी √2 ने भागून बाजू = 5√2 काढा.",
              semi: "10 cm is the DIAGONAL, not the side! First divide by √2: side = 5√2 cm ⇒ 20√2 cm.",
              en: "10 cm is the diagonal! Side = 10/√2 = 5√2 cm ⇒ Perimeter = 20√2 cm.",
            },
          },
          {
            id: "c",
            label: "20 cm",
            correct: false,
            feedback: {
              mr: "तुम्ही √2 सोडलात! 10/√2 म्हणजे 5 नाही तर 5√2 असते ⇒ 4 × 5√2 = 20√2 cm.",
              semi: "Watch the radical! 10/√2 = 5√2 (not 5), giving 4 × 5√2 = 20√2 cm.",
              en: "10/√2 is 5√2, not 5 — multiply by 4 to get 20√2 cm!",
            },
          },
        ],
      },
    },
    {
      id: "geom2-p3",
      pageNumber: 3,
      topicShort: "Geom Mean",
      bookRef: "pp. 33, 36–39 • QS² = PS × SR",
      tag: {
        mr: "पान ३ • काटकोन समरूपता व भूमितीमध्याचे प्रमेय (QS² = PS·SR)",
        semi: "Page 3 • Right-Triangle Similarity & Geometric Mean",
        en: "Page 3 • Geometric Mean Theorem (QS² = PS × SR)",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur highlighting the perpendicular altitude QS on hypotenuse PR",
      cutoutSide: "left",
      caption: {
        mr: "काटकोन त्रिकोणात कर्णावर टाकलेल्या शिरोलंबामुळे मूळ त्रिकोणाशी व एकमेकांशी समरूप असे दोन लहान काटकोन त्रिकोण बनतात (△ADB ~ △BDC ~ △ABC)! त्यावरूनच 'भूमितीमध्याचे प्रमेय' मिळते: QS² = PS × SR.",
        semi: "Draw altitude BD from the 90° vertex to hypotenuse AC: both small right triangles are similar to the original and each other! That yields the Geometric Mean Theorem: (altitude)² = left segment × right segment!",
        en: "An altitude to the hypotenuse creates three mutually similar right triangles, directly giving Geometric Mean Theorem: QS² = PS × SR!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "सिया, पान ३३ वरची आकृती फिरवून विचारली (जसे ∠P = 90° व PM ⊥ QR) तरी घाबरायचे नाही! फक्त 90° कोनातून कर्णावर पडलेला 'लंब' (PM) शोधा — त्याचा वर्ग म्हणजे कर्णाच्या दोन्ही तुकड्यांचा गुणाकार!",
            semi: "Even when the 90° corner sits on top, left, or bottom, spot the ONE perpendicular drawn from the 90° vertex to the opposite hypotenuse: (Perp)² = Part₁ × Part₂!",
            en: "Always identify the altitude dropped FROM the 90° vertex TO the hypotenuse: (Altitude)² = segment₁ × segment₂!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि याचाच वापर करून पान ३७ उदाहरण (४) व PS 2.1 Q7 मध्ये उर्वरित दोन कर्ण/बाजू सुद्धा दोन्ही लहान काटकोन त्रिकोणांवर पायथागोरस लावून काढतात ना?",
            semi: "Yes! Like p. 37 Ex (4) & PS 2.1 Q7: find the middle segment with Geometric Mean first, then run Pythagoras on each left & right sub-triangle for legs FD & EF!",
            en: "Right! Solve the altitude or missing base piece via Geometric Mean first, then apply Pythagoras to each sub-triangle for the remaining legs!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ३९ सरावसंच 2.1 Q7 • भूमितीमध्य + दोन्ही लहान त्रिकोण (EG, FD, EF)",
          semi: "Textbook PS 2.1 Q7 • Finding All 3 Lengths (EG, FD, EF)",
          en: "Textbook PS 2.1 Q7 • Complete Geometric Mean Walkthrough",
        },
        steps: [
          {
            hint: {
              mr: "△DFE मध्ये ∠DFE = 90°, FG ⊥ ED, GD = 8, FG = 12 दिले आहे ⇒ भूमितीमध्यावरून EG काढा:",
              semi: "Apply Geometric Mean Theorem from 90° vertex F (FG = 12, GD = 8):",
              en: "Find segment EG using FG² = GD × EG:",
            },
            latex: String.raw`FG^2 = GD \times EG \implies 12^2 = 8 \cdot EG \implies EG = \frac{144}{8} = 18`,
          },
          {
            hint: {
              mr: "आता काटकोन △FGD व △FGE मध्ये पायथागोरस लावून FD व EF काढा:",
              semi: "Now run Pythagoras in left △FGD and right △FGE for FD and EF:",
              en: "Find legs FD and EF using Pythagoras in sub-triangles:",
            },
            latex: String.raw`\begin{gathered} FD = \sqrt{8^2 + 12^2} = \sqrt{208} = 4\sqrt{13} \\ EF = \sqrt{18^2 + 12^2} = \sqrt{468} = 6\sqrt{13} \end{gathered}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 2.1 Q3 मध्ये PM = 10 व QM = 8 दिले असून विचारले आहे 'QR' (संपूर्ण कर्ण!), फक्त 'MR' नव्हे! MR = 12.5 काढल्यानंतर शेवटी QR = 8 + 12.5 = 20.5 ही बेरीज करायला अजिबात विसरू नका.",
        semi: "Exam Trap (PS 2.1 Q3): Geometric Mean gives the OTHER part MR = 12.5, NOT the whole hypotenuse QR! Never stop at 12.5 — add QM + MR = 8 + 12.5 = 20.5!",
        en: "Exam Trap: In PS 2.1 Q3, Geometric Mean gives MR = 12.5; don't forget to add QM = 8 at the end to report full hypotenuse QR = 20.5!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: काटकोन समरूपता व भूमितीमध्य (2.1)",
          semi: "Open M2 3D: Geometric Mean & PS 2.1 Q2,3,7",
          en: "Open M2 3D: Geometric Mean Theorem Lab",
        },
        href: "/books/geometry/pythagoras/geometric-mean/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ३ • सरावसंच 2.1 Q3",
          semi: "Quick Check 3 • PS 2.1 Q3",
          en: "Quick Check 3 • Practice Set 2.1 Q3",
        },
        prompt: {
          mr: "△QPR मध्ये ∠QPR = 90°, रेख PM ⊥ रेख QR (Q-M-R). जर PM = 10 व QM = 8, तर संपूर्ण कर्ण QR = किती?",
          semi: "In △QPR, ∠QPR = 90°, seg PM ⊥ seg QR. Given PM = 10 and QM = 8. Find total hypotenuse QR!",
          en: "In △QPR, ∠QPR = 90°, PM ⊥ QR, PM = 10 and QM = 8. Find QR.",
        },
        equationLatex: String.raw`PM^2 = QM \times MR \implies 10^2 = 8 \cdot MR, \qquad QR = QM + MR`,
        options: [
          {
            id: "a",
            label: "QR = 20.5",
            correct: true,
            feedback: {
              mr: "उत्कृष्ट! 100 = 8 × MR ⇒ MR = 12.5, म्हणून संपूर्ण QR = 8 + 12.5 = 20.5!",
              semi: "Spot on! MR = 100/8 = 12.5, and adding QM = 8 gives QR = 20.5!",
              en: "Exact! MR = 12.5, so QR = QM + MR = 8 + 12.5 = 20.5!",
            },
          },
          {
            id: "b",
            label: "QR = 12.5",
            correct: false,
            feedback: {
              mr: "सापळ्यात अडकलात! 12.5 हा फक्त उरलेला तुकडा MR आहे — संपूर्ण QR = 8 + 12.5 = 20.5!",
              semi: "Trap! 12.5 is ONLY segment MR — add QM = 8 to get full QR = 20.5!",
              en: "12.5 is just MR! Add QM = 8 for full length QR = 20.5.",
            },
          },
          {
            id: "c",
            label: "QR = 18",
            correct: false,
            feedback: {
              mr: "10 + 8 नाही, भूमितीमध्य सूत्र 10² ÷ 8 = 12.5 आधी लावा, मग 8 + 12.5 = 20.5.",
              semi: "Use 10²/8 = 12.5 for MR first (not 10), so QR = 8 + 12.5 = 20.5.",
              en: "MR = 10² / 8 = 12.5, giving QR = 8 + 12.5 = 20.5.",
            },
          },
        ],
      },
    },
    {
      id: "geom2-p4",
      pageNumber: 4,
      topicShort: "Ladder & Proof",
      bookRef: "pp. 34–35, 39 • Theorem Proof & PS 2.1 Q10★",
      tag: {
        mr: "पान ४ • पायथागोरस प्रमेय सिद्धता व शिडी-रस्ता गणित (2.1 Q10★)",
        semi: "Page 4 • Pythagoras Proof & 5.8 m Ladder Street (Q10★)",
        en: "Page 4 • Pythagoras Theorem Proof & Ladder Application",
      },
      backdrop: "scene",
      sceneImage: "/comics/geom2/ladder-street-scene.webp",
      sceneAlt: "Mayur and Sia on a sunny street calculating the width between two buildings using a pivoted 5.8m ladder reaching 4m and 4.2m windows",
      caption: {
        mr: "बोर्डाचे सर्वांत महत्त्वाचे ३-मार्की प्रमेय (पान ३४): कर्णावर लंब BD काढताच △ABC ~ △ADB ~ △BDC मिळतात, ज्यातून AB² = AD·AC व BC² = DC·AC ची बेरीज AB² + BC² = AC² देते! शेजारील रस्त्यात तीच 5.8 m शिडी दोन काटकोन त्रिकोण बनवते.",
        semi: "Board's #1 3-mark Theorem (p. 34): Dropping altitude BD gives △ABC ~ △ADB ~ △BDC → AB² = AD·AC and BC² = DC·AC → adding yields AC(AD+DC) = AC²! On this street (PS 2.1 Q10★), one pivoted 5.8 m ladder forms TWO right triangles!",
        en: "Pythagoras Proof via Similarity (p. 34): AB² = AD·AC and BC² = DC·AC sum cleanly to AC²! In our street scene (PS 2.1 Q10★), pivoting a 5.8 m ladder solves two right triangles to measure street width.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "बघ सिया! डावीकडे 5.8 m शिडी 4 m उंच खिडकीला टेकते (आधार x₁) आणि उजवीकडे तीच 5.8 m शिडी 4.2 m खिडकीला टेकते (आधार x₂) — पण 5.8² कसा झटपट काढायचा?",
            semi: "Look Sia! On the left, hypotenuse 5.8 m reaches a 4 m window; pivoted right, hypotenuse 5.8 m reaches a 4.2 m window. What's the fastest way to compute 5.8² − 4²?",
            en: "We have hypotenuse 5.8 m reaching 4 m on the left and 4.2 m on the right — how can we simplify 5.8² − 4.2² in seconds?",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "अरे, (a² − b²) = (a+b)(a−b) सूत्र लाव ना! 5.8² − 4.2² = (5.8+4.2)(5.8−4.2) = 10 × 1.6 = 16 ⇒ सरळ वर्गमूळ 4.0 m! म्हणजे दोनही आधार ओळखले: 4.2 + 4.0 = 8.2 m रस्ता!",
            semi: "Use Algebra's a² − b² = (a+b)(a−b)! Look: 5.8² − 4.2² = (5.8+4.2)(5.8−4.2) = 10 × 1.6 = 16 ⇒ √16 = 4.0 m! Left base = 4.2 m, right base = 4.0 m ⇒ Street = 8.2 m!",
            en: "Factor a² − b² = (a+b)(a−b)! 5.8² − 4.2² = 10 × 1.6 = 16 → 4.0 m right base, and left base is 4.2 m, totaling 8.2 m!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ३९ सरावसंच 2.1 Q10★ • दोन इमारतींमधल्या रस्त्याची रुंदी",
          semi: "Textbook p. 39 PS 2.1 Q10★ • Street Width with 5.8 m Ladder",
          en: "Textbook p. 39 PS 2.1 Q10★ • Two-Building Ladder Problem",
        },
        steps: [
          {
            hint: {
              mr: "डाव्या काटकोन त्रिकोणातून पाया x₁ काढा (5.8² − 4² = 33.64 − 16 = 17.64 = 4.2²):",
              semi: "Left building (Hyp = 5.8, Height = 4.0) via a²−b² = (5.8+4)(5.8−4) = 9.8×1.8:",
              en: "Find left street segment x₁:",
            },
            latex: String.raw`x_1 = \sqrt{5.8^2 - 4^2} = \sqrt{33.64 - 16} = \sqrt{17.64} = 4.2\text{ m}`,
          },
          {
            hint: {
              mr: "उजव्या काटकोन त्रिकोणातून पाया x₂ काढा व दोन्ही बेरीज करा:",
              semi: "Right building (Hyp = 5.8, Height = 4.2) and total width x₁ + x₂:",
              en: "Find right segment x₂ and total street width:",
            },
            latex: String.raw`x_2 = \sqrt{5.8^2 - 4.2^2} = \sqrt{10 \times 1.6} = 4.0\text{ m} \implies \text{Width} = 4.2 + 4.0 = 8.2\text{ m}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: पायथागोरस प्रमेयाची सिद्धता (पान ३४) लिहिताना △ABC ~ △ADB ~ △BDC ची एकास एक संगती अचूक लिहा! चूक झाल्यास AD·AC ऐवजी उलटा गुणाकार मिळतो. तसेच व्यत्यास सिद्धतेत (पान ३५) SSS एकरूपतेने ∠ABC = ∠PQR = 90° दाखवतात.",
        semi: "Exam Trap: In Pythagoras Theorem Proof (p. 34), write vertex correspondence strictly as △ABC ~ △ADB and △ABC ~ △BDC so AB/AD = AC/AB → AB² = AD·AC without cross-order errors!",
        en: "Exam Trap: In the similarity proof of Pythagoras Theorem (p. 34), match △ABC ~ △ADB carefully to get AB² = AD·AC and BC² = DC·AC.",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: पायथागोरस प्रमेय, व्यत्यास व शिडी 2.1 Q10★",
          semi: "Open M2 3D: Pythagoras Proof Interactive Steps",
          en: "Open M2 3D: Pythagoras Theorem Proof",
        },
        href: "/books/geometry/pythagoras/geometric-mean/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ४ • संकीर्ण २ Q1(8)",
          semi: "Quick Check 4 • Problem Set 2 Q1(8)",
          en: "Quick Check 4 • Converse of 30°-60°-90°",
        },
        prompt: {
          mr: "△ABC मध्ये AB = 6√3 cm, AC = 12 cm व BC = 6 cm आहे, तर ∠A चे माप किती?",
          semi: "In △ABC, AB = 6√3 cm, AC = 12 cm, BC = 6 cm (Set 2 Q1(8)). What is ∠A?",
          en: "In △ABC, AB = 6√3 cm, AC = 12 cm and BC = 6 cm. Find measure of ∠A.",
        },
        equationLatex: String.raw`AB^2 + BC^2 = 108 + 36 = 144 = AC^2, \qquad BC = \frac{1}{2}AC`,
        options: [
          {
            id: "a",
            label: "30°",
            correct: true,
            feedback: {
              mr: "एकदम बरोबर! ∠B = 90° आहे आणि समोरील बाजू BC = 6 = ½ AC असल्याने ∠A = 30° (30°-60°-90° चा व्यत्यास, पान ३५)!",
              semi: "Spot on! △ABC is right-angled at B, and opp side BC = 6 = ½ Hyp (12) ⇒ ∠A = 30°!",
              en: "Exact! By Converse of 30°-60°-90° (p. 35), side BC = ½ AC forces opposite angle ∠A = 30°!",
            },
          },
          {
            id: "b",
            label: "60°",
            correct: false,
            feedback: {
              mr: "60° हा ∠C आहे (ज्याच्या समोर 6√3 = (√3/2)×12 बाजू आहे)! विचारलेला कोन ∠A म्हणजे 6 च्या समोरचा = 30°.",
              semi: "60° is ∠C (opposite 6√3)! Asked angle is ∠A (opposite smaller side BC = 6 = ½ × 12) = 30°!",
              en: "∠C is 60° (opposite 6√3); ∠A sits opposite BC = 6 = ½ Hyp, so ∠A = 30°!",
            },
          },
          {
            id: "c",
            label: "90°",
            correct: false,
            feedback: {
              mr: "सर्वांत मोठा कर्ण AC समोरचा कोन ∠B = 90° असतो — विचारलेला ∠A 30° आहे!",
              semi: "Hypotenuse is AC, so ∠B = 90°! Angle ∠A opposite BC = 6 is 30°.",
              en: "AC is the hypotenuse so ∠B = 90°, whereas ∠A = 30°!",
            },
          },
        ],
      },
    },
    {
      id: "geom2-p5",
      pageNumber: 5,
      topicShort: "Apollonius",
      bookRef: "pp. 40–43 • Acute/Obtuse & PS 2.2",
      tag: {
        mr: "पान ५ • लघुकोन/विशालकोन उपयोजन व अपोलोनियसचे प्रमेय (2.2)",
        semi: "Page 5 • Acute/Obtuse Applications & Apollonius Theorem",
        en: "Page 5 • Applications & Apollonius Theorem (Set 2.2)",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia presenting Apollonius Theorem relating sides and median",
      cutoutSide: "right",
      caption: {
        mr: "त्रिकोण काटकोन नसल्यास लघुकोनासमोर AB² = BC² + AC² − 2BC·DC (वजा) आणि विशालकोनासमोर + 2BC·CD (अधिक) येतात! मध्यगा AM मुळे हे ± भाग परस्परांना रद्द करतात व अपोलोनियसचे प्रमेय मिळते: AB² + AC² = 2AM² + 2BM².",
        semi: "Not a 90° triangle? Acute angle gives − 2BC·DC and Obtuse gives + 2BC·CD! Draw median AM to midpoint M: one side angle is obtuse and the other acute — adding them cancels ±2BM·MD, proving Apollonius: AB² + AC² = 2AM² + 2BM²!",
        en: "Acute (− 2BC·DC) and obtuse (+ 2BC·CD) relations cancel symmetrically along a median AM to prove Apollonius Theorem: AB² + AC² = 2AM² + 2BM²!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "अपोलोनियसच्या प्रमेयात सर्वच त्रिकोणांना सूत्र लावताना कोणत्या दोन बाजू डावीकडे घ्यायच्या आणि कोणता भाग उजवीकडे २ ने गुणायचा?",
            semi: "When median is drawn to AB (PS 2.2 Q2) instead of BC, how do we quickly set up the left vs right sides of Apollonius without memorizing letters?",
            en: "How do we set up Apollonius reliably when the median is drawn to a different side like AB?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "सहज नियम: ज्या शिरोबिंदूतून मध्यगा (Median) निघते, त्या शिरोबिंदूला लागून असलेल्या दोन बाजूंच्या वर्गांची बेरीज डावीकडे! आणि उजवीकडे: 2 × (मध्यगा)² + 2 × (तिसऱ्या बाजूचा अर्धा तुकडा)²!",
            semi: "Easy rule: Left side sums the squares of the TWO arms touching the median's vertex! Right side is ALWAYS 2(Median)² + 2(Half-Base)² — never square the FULL third side!",
            en: "Left side = squares of the TWO sides meeting at the median's vertex; Right side = 2(Median)² + 2(Half-of-Third-Side)²!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ४१–४२ उदाहरण (१) • मध्यगा PM = 9 व PQ² + PR² = 290 वरून QR",
          semi: "Textbook p. 41–42 Ex (1) • Finding Full Base QR via Apollonius",
          en: "Textbook p. 41–42 Ex (1) • Solving Base QR from Median PM",
        },
        steps: [
          {
            hint: {
              mr: "PM ही मध्यगा असल्याने M हा QR चा मध्यबिंदू आहे; अपोलोनियस प्रमेय लावा:",
              semi: "Apply Apollonius Theorem with median PM = 9 and PQ² + PR² = 290:",
              en: "Substitute PM = 9 and PQ² + PR² = 290:",
            },
            latex: String.raw`PQ^2 + PR^2 = 2PM^2 + 2QM^2 \implies 290 = 2(9^2) + 2QM^2 = 162 + 2QM^2`,
          },
          {
            hint: {
              mr: "QM काढून शेवटी संपूर्ण पाया QR काढण्यासाठी 2 ने गुणा (QR = 2 × QM):",
              semi: "Solve for half-base QM, then double it to get full base QR:",
              en: "Find QM = 8, then double to get QR = 16:",
            },
            latex: String.raw`2QM^2 = 128 \implies QM^2 = 64 \implies QM = 8 \implies QR = 2 \times 8 = 16`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 2.2 Q1, Q4 मध्ये बहुतेक मुले अर्धा तुकडा (जसे BM = 6 किंवा 8) काढून थांबतात, किंवा संपूर्ण बाजू BC चाच वर्ग सूत्रात टाकतात! लक्षात ठेवा: सूत्र नेहमी 'अर्धी बाजू' (BM = ½ BC) घेते.",
        semi: "Exam Trap: In Apollonius, the squared base term is HALF the side (BM = BC/2), NEVER the full side BC! If full BC is given (like Q4 or Q2), halve it first; if full QR is asked (like Q1), double QM at the end!",
        en: "Exam Trap: Always use HALF the third side inside 2BM² — halve BC when given, and double BM when solving for the full base!",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: अपोलोनियस प्रमेय व संपूर्ण सरावसंच 2.2",
          semi: "Open M3 3D: Apollonius Proof & All 5 Qs of PS 2.2",
          en: "Open M3 3D: Apollonius Theorem Lab",
        },
        href: "/books/geometry/pythagoras/apollonius/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ५ • सरावसंच 2.2 Q1",
          semi: "Quick Check 5 • PS 2.2 Q1",
          en: "Quick Check 5 • Practice Set 2.2 Q1",
        },
        prompt: {
          mr: "△PQR मध्ये S हा बाजू QR चा मध्यबिंदू आहे. जर PQ = 11, PR = 17, PS = 13, तर बाजू QR ची लांबी किती?",
          semi: "In △PQR, S is midpoint of QR. Given PQ = 11, PR = 17, median PS = 13 (PS 2.2 Q1). Find QR!",
          en: "In △PQR, S is midpoint of QR, PQ = 11, PR = 17, PS = 13. Find QR.",
        },
        equationLatex: String.raw`11^2 + 17^2 = 2(13^2) + 2QS^2 \implies 410 = 338 + 2QS^2`,
        options: [
          {
            id: "a",
            label: "QR = 12",
            correct: true,
            feedback: {
              mr: "शाब्बास! 2QS² = 410 − 338 = 72 ⇒ QS² = 36 ⇒ QS = 6, म्हणून QR = 2 × 6 = 12!",
              semi: "Spot on! 2QS² = 72 ⇒ QS = 6 ⇒ full side QR = 2 × 6 = 12!",
              en: "Exact! 2QS² = 72 gives QS = 6, so full side QR = 2 × 6 = 12!",
            },
          },
          {
            id: "b",
            label: "QR = 6",
            correct: false,
            feedback: {
              mr: "सापळ्यात अडकलात! 6 ही फक्त अर्धी लांबी QS आहे — संपूर्ण बाजू QR = 2 × 6 = 12!",
              semi: "Trap! 6 is half-segment QS — remember QR = 2 × QS = 12!",
              en: "6 is only half-base QS! Double it for QR = 12.",
            },
          },
          {
            id: "c",
            label: "QR = 18",
            correct: false,
            feedback: {
              mr: "410 − 338 = 72, आणि 72 ÷ 2 = 36 ⇒ QS = 6 ⇒ QR = 12 येते.",
              semi: "72 ÷ 2 = 36 gives QS = 6, so QR = 2 × 6 = 12 (not 18).",
              en: "2QS² = 72 gives QS² = 36 → QS = 6 → QR = 12.",
            },
          },
        ],
      },
    },
    {
      id: "geom2-p6",
      pageNumber: 6,
      topicShort: "Quads & Centroid",
      bookRef: "pp. 42–45 • Diagonals & Set 2 Q12, Q14★",
      tag: {
        mr: "पान ६ • समभुज/समांतरभुज कर्ण वर्ग व मध्यगासंपात (Centroid 2:1)",
        semi: "Page 6 • Parallelogram Diagonals & Centroid 2:1 Property",
        en: "Page 6 • Quadrilaterals & Centroid Board Specials",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur linking Apollonius to parallelogram diagonals and centroid ratio",
      cutoutSide: "left",
      caption: {
        mr: "समभुज किंवा समांतरभुज चौकोनाचे कर्ण परस्परांना दुभागतात! म्हणून एका अर्ध्या त्रिकोणात अपोलोनियस प्रमेय लावताच नियम मिळतो: चारही बाजूंच्या वर्गांची बेरीज = दोन्ही कर्णांच्या वर्गांची बेरीज (2(a²+b²) = d₁²+d₂²).",
        semi: "Diagonals of any rhombus or parallelogram bisect each other — so applying Apollonius gives the master shortcut: Sum of squares of ALL 4 sides = d₁² + d₂²! Also remember Centroid G splits any median in 2 : 1 (AG = ⅔ Median).",
        en: "Because diagonals bisect each other, Apollonius yields 2(a² + b²) = d₁² + d₂² for every parallelogram/rhombus! Also recall Centroid G divides each median in ratio 2 : 1.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "संकीर्ण २ मधील प्रश्न १२ (लगतच्या बाजूंच्या वर्गांची बेरीज 130, एक कर्ण 14) एका ओळीत सुटतो: चार बाजूंच्या वर्गांची बेरीज = 2 × 130 = 260! मग 260 = 14² + d₂² ⇒ d₂ = 8 cm!",
            semi: "Look how fast Set 2 Q12 becomes: adjacent sides sum a²+b² = 130 ⇒ all 4 sides = 2(130) = 260! Set 260 = 14² + d₂² ⇒ d₂² = 64 ⇒ d₂ = 8 cm!",
            en: "If adjacent sides square-sum is 130, all 4 sides sum to 2 × 130 = 260 = 14² + d₂², instantly giving d₂ = 8 cm!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि प्रश्न १४★ (समद्विभुज त्रिकोणाच्या एकरूप बाजू 13, पाया 10 ⇒ मध्यगासंपात G पर्यंत अंतर) मध्ये आधी मध्यगा काढावी लागेल ना?",
            semi: "Yes! And in Set 2 Q14★ (isosceles sides 13, base 10), why is the median perpendicular to the base before applying the 2:1 centroid rule?",
            en: "And in Set 2 Q14★ (equal sides 13 cm, base 10 cm), how do we find distance from top vertex to Centroid G?",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ४५ संकीर्ण २ Q12 • समांतरभुज चौकोनाचा दुसरा कर्ण काढणे",
          semi: "Textbook p. 45 Set 2 Q12 • Parallelogram Second Diagonal Shortcut",
          en: "Textbook p. 45 Set 2 Q12 • Sum of Squares of Sides = Diagonals",
        },
        steps: [
          {
            hint: {
              mr: "समांतरभुज □ABCD मध्ये AB² + BC² = 130 व एक कर्ण AC = 14 cm; मध्यबिंदू T वरून अपोलोनियस प्रमेय (2(AB²+BC²) = AC²+BD²) लावा:",
              semi: "Since diagonals bisect at M (AM = 7), apply Apollonius in △ABC: AB² + BC² = 2BM² + 2AM²:",
              en: "Use Apollonius on half-diagonals (AM = 14/2 = 7):",
            },
            latex: String.raw`AB^2 + BC^2 = 2BM^2 + 2AM^2 \implies 130 = 2BM^2 + 2(7^2) = 2BM^2 + 98`,
          },
          {
            hint: {
              mr: "अर्धी बाजू BM काढून संपूर्ण कर्ण BD = 2 × BM मिळवा:",
              semi: "Solve for half-diagonal BM, then double to get full diagonal BD:",
              en: "Find BM = 4 cm and double for BD = 8 cm:",
            },
            latex: String.raw`2BM^2 = 32 \implies BM = 4\text{ cm} \implies BD = 2 \times 4 = 8\text{ cm}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 2.2 Q2 मध्ये समभुज नाही तर विषमभुज △ABC च्या मध्यगेची लांबी (√262 ÷ 2 नाही, तर पूर्ण वर्गमूळ तपासा!) व Set 2 Q14★ मध्ये मध्यगा 12 cm काढल्यानंतर ⅔ × 12 = 8 cm घ्यायला विसरू नका (पायाकडून अंतर विचारल्यास ⅓ × 12 = 4 cm असते).",
        semi: "Exam Trap: In Set 2 Q14★, read carefully WHICH distance from Centroid G is asked — distance from VERTEX is (2/3) × median = 8 cm, while distance from BASE would be (1/3) × median = 4 cm!",
        en: "Exam Trap: Remember Centroid G sits at 2/3 of the median from the VERTEX and 1/3 from the BASE — never stop at the full median length 12 cm!",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: समभुज कर्ण उदाहरण २ व समांतरभुज संबंध",
          semi: "Open M3 3D: Rhombus & Parallelogram Proofs",
          en: "Open M3 3D: Apollonius Applications",
        },
        href: "/books/geometry/pythagoras/apollonius/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ६ • संकीर्ण २ Q14★",
          semi: "Quick Check 6 • Problem Set 2 Q14★",
          en: "Quick Check 6 • Set 2 Q14★ (Centroid Distance)",
        },
        prompt: {
          mr: "एका समद्विभुज त्रिकोणाच्या एकरूप बाजू 13 cm व पाया 10 cm आहे, तर पायाच्या समोरील शिरोबिंदूपासून मध्यगासंपात (Centroid) पर्यंतचे अंतर किती?",
          semi: "In an isosceles triangle, equal sides are 13 cm and base is 10 cm (Set 2 Q14★). Find distance from top vertex to the centroid!",
          en: "Isosceles triangle has congruent sides 13 cm and base 10 cm. Find distance between opposite vertex and centroid.",
        },
        equationLatex: String.raw`\text{Median } AD = \sqrt{13^2 - 5^2} = 12\text{ cm}, \qquad AG = \frac{2}{3} AD`,
        options: [
          {
            id: "a",
            label: "8 cm",
            correct: true,
            feedback: {
              mr: "उत्कृष्ट! (5, 12, 13) त्रिकुटाने मध्यगा = 12 cm, आणि मध्यगासंपात 2:1 विभाजन करतो ⇒ (2/3) × 12 = 8 cm!",
              semi: "Spot on! (5, 12, 13) gives median = 12 cm, and centroid's 2:1 split gives (2/3) × 12 = 8 cm!",
              en: "Exact! Median AD = 12 cm (5-12-13 triplet), and AG = (2/3) × 12 = 8 cm!",
            },
          },
          {
            id: "b",
            label: "12 cm",
            correct: false,
            feedback: {
              mr: "12 cm ही संपूर्ण मध्यगा (AD) आहे! प्रश्नात 'मध्यगासंपात' (Centroid G) पर्यंतचे अंतर (⅔ AD = 8 cm) विचारले आहे.",
              semi: "Trap! 12 cm is the WHOLE median — multiply by 2/3 to reach the centroid: 8 cm!",
              en: "12 cm is the full median! Vertex-to-centroid distance is (2/3) × 12 = 8 cm.",
            },
          },
          {
            id: "c",
            label: "4 cm",
            correct: false,
            feedback: {
              mr: "4 cm हे पायाकडून (⅓ AD) अंतर आहे — शिरोबिंदूकडून ⅔ AD = 8 cm असते!",
              semi: "4 cm (1/3) is from the base midpoint to G; from the top vertex it is 2/3 × 12 = 8 cm!",
              en: "4 cm is GD (1/3 from base), whereas vertex distance AG = 8 cm!",
            },
          },
        ],
      },
    },
    {
      id: "geom2-p7",
      pageNumber: 7,
      topicShort: "Set 2 Stars★",
      bookRef: "pp. 44–46 • Equilateral 1/3 Cut & Trapezium",
      tag: {
        mr: "पान ७ • संकीर्ण २ मधील बोर्ड स्टार प्रश्न (Q7★, Q11★, Q15, Q16★)",
        semi: "Page 7 • Problem Set 2 Board Stars (Q7★, Q15, Q16★)",
        en: "Page 7 • Problem Set 2 High-Scoring HOTS",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur solving Set 2 Q16★ equilateral 1/3 proof",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia finishing Ch. 2 Pythagoras Board Revision",
      caption: {
        mr: "संकीर्ण २ मधील सर्व स्टार प्रश्नांमागे एकच 'रचना-रहस्य' लपलेले आहे: समभुज त्रिकोणात ⅓ पायाचा तुकडा दिला (Q7★, Q16★) की ताबडतोब मध्यबिंदूवर लंब PT ⊥ QR काढा! यामुळे उंची (√3/2)a व मधला छोटा पाया (a/2 − a/3 = a/6) मिळतो.",
        semi: "One master construction cracks Set 2's toughest stars (Q7★ & Q16★): whenever a point cuts 1/3 of an equilateral base, drop altitude PT ⊥ QR to midpoint T! Height becomes (√3/2)x and tiny base TS = x/2 − x/3 = x/6!",
        en: "Crack Set 2 Q7★ and Q16★ with ONE construction: drop altitude PT to midpoint T of equilateral side QR, giving height (√3/2)x and base TS = x/2 − x/3 = x/6!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "वाह मयूर! म्हणजे Q16★ (9·PS² = 7·PQ²) मध्ये कोणतेही वेगळे प्रमेय लागत नाही — फक्त काटकोन △PTS मध्ये (√3x/2)² + (x/6)² करायचे का?",
            semi: "So Set 2 Q16★ (Prove 9PS² = 7PQ²) needs ZERO new theorems — just Pythagoras on tiny right triangle △PTS with sides √3x/2 and x/6?!",
            en: "Does Q16★ really solve with just Pythagoras on △PTS using legs √3x/2 and x/6?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "हो सिया! (3x²/4) + (x²/36) = (27+1)x²/36 = 28x²/36 = 7x²/9 ⇒ 9·PS² = 7·PQ²! आणि Q11★ (BL व CM मध्यगा) मध्येही काटकोन △ABL व △ACM वर पायथागोरस लावून 4(BL²+CM²) = 5BC² चार ओळींत सिद्ध होते!",
            semi: "Yes! (3x²/4) + (x²/36) = 28x²/36 = 7x²/9 ⇒ 9PS² = 7PQ² in 3 lines! And in Q11★ (medians BL & CM in 90° △ABC), write Pythagoras on △ABL & △ACM, multiply by 4, and add to prove 4(BL²+CM²) = 5BC²!",
            en: "Exactly! 3x²/4 + x²/36 reduces to 7x²/9, immediately giving 9PS² = 7PQ²!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ४६ संकीर्ण २ Q16★ • समभुज त्रिकोणात 9PS² = 7PQ² सिद्धता",
          semi: "Textbook p. 46 Set 2 Q16★ • Proving 9PS² = 7PQ² via Altitude PT",
          en: "Textbook p. 46 Set 2 Q16★ • Complete Equilateral 1/3 Proof",
        },
        steps: [
          {
            hint: {
              mr: "समभुज △PQR ची बाजू x माना व PT ⊥ QR काढा; T हा मध्यबिंदू असल्याने QT = x/2, QS = x/3 व उंची PT = (√3/2)x:",
              semi: "Let PQ = QR = x and draw PT ⊥ QR (T = midpoint). Compute tiny base TS = QT − QS:",
              en: "Find base TS = QT − QS in △PTS:",
            },
            latex: String.raw`TS = \frac{x}{2} - \frac{x}{3} = \frac{x}{6}, \qquad PT = \frac{\sqrt{3}}{2}x`,
          },
          {
            hint: {
              mr: "काटकोन △PTS मध्ये पायथागोरस लावून छेद 36 समान करा:",
              semi: "Apply Pythagoras to △PTS and simplify fraction 28/36 to 7/9:",
              en: "Compute PS² in △PTS:",
            },
            latex: String.raw`\begin{gathered} PS^2 = PT^2 + TS^2 = \frac{3x^2}{4} + \frac{x^2}{36} = \frac{28x^2}{36} = \frac{7}{9}PQ^2 \\ \implies 9PS^2 = 7PQ^2 \end{gathered}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: Set 2 Q7★ व Q16★ मध्ये समभुज त्रिकोणाची उंची थेट (√3/2)a व पाया मध्यबिंदू (T हा QR चा मध्यबिंदू) हे विधान लिहायला विसरू नका! तसेच Set 2 Q15 मध्ये उंची h काढण्यासाठी △ADB चे क्षेत्रफळ = ½(15×20) = ½(25×h) ही ट्रिक वापरा.",
        semi: "Exam Trap: Always state 'In an equilateral triangle, altitude bisects the base' (QT = QR/2) in Q7★ and Q16★! And in Q15 (trapezium), equate ½(leg₁×leg₂) = ½(hyp×h) to get height h = 12 cleanly.",
        en: "Exam Trap: State clearly that an equilateral triangle's altitude bisects its base (QT = x/2) before subtracting x/3 to get TS = x/6!",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: संकीर्ण प्रश्नसंग्रह २ (Q1–Q18★)",
          semi: "Open M4 3D: Complete Problem Set 2 (Q1–18★)",
          en: "Open M4 3D: Problem Set 2 Full Archive",
        },
        href: "/books/geometry/pythagoras/problem-set-2/",
      },
      mission: {
        badge: {
          mr: "फायनल चेक • संकीर्ण २ Q15",
          semi: "Final Check • Problem Set 2 Q15",
          en: "Final Check • Problem Set 2 Q15 (Trapezium Area)",
        },
        prompt: {
          mr: "समलंब □ABCD मध्ये AB ∥ DC, BD ⊥ AD, AC ⊥ BC; जर AD = 15, BC = 15 व AB = 25, तर A(□ABCD) किती?",
          semi: "In trapezium ABCD (AB ∥ DC), BD ⊥ AD & AC ⊥ BC. Given AD = BC = 15 and AB = 25 (Set 2 Q15). Find A(□ABCD)!",
          en: "In trapezium ABCD, AB ∥ DC, BD ⊥ AD, AC ⊥ BC. If AD = 15, BC = 15 and AB = 25, find A(□ABCD).",
        },
        equationLatex: String.raw`BD = \sqrt{25^2 - 15^2} = 20,\quad h = \frac{15 \times 20}{25} = 12,\quad DC = 25 - 9 - 9`,
        options: [
          {
            id: "a",
            label: "192 sq.units",
            correct: true,
            feedback: {
              mr: "अफलातून! BD = 20, उंची h = 12, दोनही कडेचे तुकडे 9 व 9 ⇒ DC = 7 ⇒ A(□ABCD) = ½(25 + 7) × 12 = 192!",
              semi: "Brilliant! Height = 12, projections = 9 & 9 leave DC = 7 ⇒ Area = ½(25 + 7) × 12 = 192 sq.units!",
              en: "Spot on! DC = 25 − 18 = 7 and h = 12 give Area = ½(25 + 7) × 12 = 192 sq.units!",
            },
          },
          {
            id: "b",
            label: "150 sq.units",
            correct: false,
            feedback: {
              mr: "150 हे फक्त एका काटकोन △ADB चे क्षेत्रफळ (½ × 15 × 20) आहे! समलंब चौकोनात दोनही बाजू + DC चा भाग समाविष्ट आहे (192).",
              semi: "150 is ONLY triangle △ADB (½×15×20) — full trapezium Area = ½(25 + 7) × 12 = 192!",
              en: "150 is just △ADB alone! Trapezium area is ½(AB + DC)×h = 192.",
            },
          },
          {
            id: "c",
            label: "300 sq.units",
            correct: false,
            feedback: {
              mr: "△ADB व △BCA मध्ये मधला △APB भाग सामाईक आहे, म्हणून थेट दुप्पट (300) करता येत नाही — ½(25+7)×12 = 192 काढा.",
              semi: "You can't just double △ADB (overlapping triangles)! Use ½(AB + DC) × h = ½(32) × 12 = 192.",
              en: "△ADB and △BCA overlap! Use trapezium formula ½(25 + 7) × 12 = 192.",
            },
          },
        ],
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "त्रिकुट तपासणे, 30°-60°-90° व 45°-45°-90° (2.1)",
        semi: "Triplets Check & 30-60-90 / 45-45-90 Shortcuts (2.1)",
        en: "Triplets & Special Angle Ratios (Set 2.1)",
      },
      method: {
        mr: "मोठा² = बेरीज²; 30°→½H, 60°→(√3/2)H → M1",
        semi: "Largest² = sum²; ½H, (√3/2)H, (1/√2)H → M1",
        en: "Test largest square or special-angle ratio → M1",
      },
      href: "/books/geometry/pythagoras/triplets-special/",
    },
    {
      situation: {
        mr: "90° कोनातून कर्णावर लंब व पायथागोरस सिद्धता (2.1)",
        semi: "Altitude on Hypotenuse & Theorem Proofs (2.1)",
        en: "Geometric Mean & Similarity Proofs (Set 2.1)",
      },
      method: {
        mr: "QS² = PS·SR व AB²+BC² = AC² → M2 3D",
        semi: "QS² = PS·SR; Pythagoras via AA → M2 3D",
        en: "Geometric Mean QS² = PS·SR & Proofs → M2",
      },
      href: "/books/geometry/pythagoras/geometric-mean/",
    },
    {
      situation: {
        mr: "त्रिकोणाची मध्यगा व चौकोनांचे कर्ण वर्ग संबंध (2.2)",
        semi: "Median Length & Rhombus/Parallelogram Diagonals (2.2)",
        en: "Median & Quadrilateral Diagonals (Set 2.2)",
      },
      method: {
        mr: "AB²+AC² = 2AM²+2BM² (अर्धा पाया!) → M3 3D",
        semi: "AB²+AC² = 2AM²+2BM² (half-base!) → M3",
        en: "Apollonius Theorem (use half base!) → M3",
      },
      href: "/books/geometry/pythagoras/apollonius/",
    },
    {
      situation: {
        mr: "1/3 समभुज, मध्यगासंपात 2:1 व संकीर्ण २ स्टार ★ (Q1–18★)",
        semi: "Equilateral 1/3 Cut, Centroid 2:1 & Set 2 Stars ★",
        en: "Complete Problem Set 2 Board HOTS (Q1–18★)",
      },
      method: {
        mr: "लंब PT ⊥ QR (x/2 − x/3 = x/6) व trapezium h → M4",
        semi: "Drop altitude PT (x/6) & Centroid 2/3 → M4",
        en: "Drop equilateral altitude & check Set 2 → M4",
      },
      href: "/books/geometry/pythagoras/problem-set-2/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: त्रिकुटे व 30-60-90 (2.1)",
        semi: "M1: Triplets & Special 3D",
        en: "M1: Triplets & 30-60-90",
      },
      href: "/books/geometry/pythagoras/triplets-special/",
      primary: true,
    },
    {
      label: {
        mr: "M2: भूमितीमध्य व सिद्धता 3D",
        semi: "M2: Geometric Mean & Proof",
        en: "M2: Geometric Mean",
      },
      href: "/books/geometry/pythagoras/geometric-mean/",
    },
    {
      label: {
        mr: "M3: अपोलोनियस प्रमेय (2.2)",
        semi: "M3: Apollonius Theorem 3D",
        en: "M3: Apollonius (Set 2.2)",
      },
      href: "/books/geometry/pythagoras/apollonius/",
    },
    {
      label: {
        mr: "M4: संकीर्ण २ (Q1–Q18★)",
        semi: "M4: Problem Set 2 (1–18★)",
        en: "M4: Problem Set 2",
      },
      href: "/books/geometry/pythagoras/problem-set-2/",
    },
  ],
};
