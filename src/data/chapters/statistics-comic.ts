import type { ChapterComicDeck } from "@/lib/comic-types";

export const ALG6_COMIC_DECK: ChapterComicDeck = {
  chapterId: "statistics",
  coverBadge: "Sets 6.1–6.6 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: सांख्यिकी (Statistics)",
    semi: "Comic Lecture: Statistics (Ch. 6)",
    en: "Comic Lecture: Statistics",
  },
  subtitle: {
    mr: "Balbharati पान १२९–१६८ • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 129–168 • Mean, Median, Mode, Histograms & Pie + 3D",
    en: "Balbharati pp. 129–168 • Complete Statistics Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या प्रश्नाला कोणते सूत्र व 3D लॅब वापरायची? (Ch. 6)",
    semi: "Method Selector (1-Glance Ch. 6 Cheat Map)",
    en: "Which Formula & 3D Lab to Pick? (Ch. 6)",
  },
  completedLabel: {
    mr: "प्रकरण ६ कॉमिक लेक्चर पूर्ण — संपूर्ण बीजगणित तयार!",
    semi: "Ch. 6 Comic Lecture Completed — All Algebra Ready!",
    en: "Ch. 6 Comic Lecture Completed — Algebra Complete!",
  },
  pages: [
    {
      id: "alg6-p1",
      pageNumber: 1,
      topicShort: "6.1 Mean 1–2",
      bookRef: "pp. 129–134 • Direct & Assumed Mean",
      tag: {
        mr: "पान १ • वर्गमध्य xᵢ, सरळ पद्धत व गृहीतमध्य A",
        semi: "Page 1 • Class Marks xᵢ, Direct Method & Assumed Mean A",
        en: "Page 1 • Grouped Mean: Direct vs Assumed Mean",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur explaining Class Mark and Assumed Mean A",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia pointing to grouped mean methods",
      caption: {
        mr: "वर्गीकृत सारणीत पहिले काम प्रत्येक वर्गाचा मध्य बिंदू म्हणजे वर्गमध्य xᵢ = (खालची + वरची सीमा) ÷ 2 काढणे. आकडे छोटे असल्यास सरळ पद्धत (∑xᵢfᵢ / ∑fᵢ), आणि मोठे असल्यास 'गृहीतमध्य A' पद्धतीने A + d̄ वापरा!",
        semi: "Step 1 of every grouped mean problem: find Class Mark xᵢ = (Lower + Upper)/2. Use Direct Method (∑xᵢfᵢ/N) for small numbers; shift origin by Assumed Mean A (dᵢ = xᵢ − A ⇒ X̄ = A + d̄) for big numbers!",
        en: "Find class marks xᵢ first; use Direct Method for small values or shift by Assumed Mean A (dᵢ = xᵢ − A) when numbers are large.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, गृहीतमध्य A कोणतीही संख्या निवडता येते का? आणि वर्गमध्य xᵢ पेक्षा A मोठा असेल तर dᵢ ऋण (Negative) लिहायचे का?",
            semi: "Which value makes the best Assumed Mean A on p. 134? And can deviations dᵢ = xᵢ − A be negative?",
            en: "How do we choose Assumed Mean A cleanly, and why are upper deviations dᵢ negative?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पाठ्यपुस्तकाची ट्रिक (पान १३४): सर्वाधिक वारंवारता असलेल्या किंवा मधल्या वर्गाचा वर्गमध्य A घ्या — आणि हो, A पेक्षा लहान xᵢ साठी dᵢ = xᵢ − A नेहमी ऋण (−) लिहा!",
            semi: "Textbook rule (p. 134): pick A as the class mark xᵢ of the middle / highest-frequency row! Always keep signs carefully: rows smaller than A give NEGATIVE dᵢ!",
            en: "Pick A from the max-frequency / middle class mark (p. 134), and keep signs strictly: dᵢ = xᵢ − A is negative above A!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १३२ उदाहरण २ • ३० शहरांचे तापमान — सरळ पद्धत (Direct Method)",
          semi: "Textbook p. 132 Ex (2) • Direct Method Using Class Marks xᵢ",
          en: "Textbook p. 132 Ex (2) • Computing Grouped Mean Directly",
        },
        steps: [
          {
            hint: {
              mr: "वर्ग 24–28, 28–32, 32–36, 36–40, 40–44 चे वर्गमध्य xᵢ अनुक्रमे 26, 30, 34, 38, 42:",
              semi: "Class marks xᵢ = 26, 30, 34, 38, 42 with town frequencies 4, 5, 7, 8, 6:",
              en: "Multiply class marks xᵢ by fᵢ and sum:",
            },
            latex: String.raw`\sum x_i f_i = 104 + 150 + 238 + 304 + 252 = 1048,\qquad N = \sum f_i = 30`,
          },
          {
            hint: {
              mr: "सरळ सूत्र X̄ = ∑xᵢfᵢ ÷ ∑fᵢ लावा (पान १३२ उत्तर):",
              semi: "Divide total product by total frequency N = 30:",
              en: "Divide ∑xᵢfᵢ by N:",
            },
            latex: String.raw`\bar{X} = \frac{1048}{30} = 34.93^\circ\text{C} \approx 34.9^\circ\text{C}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: Assumed Mean (A) नंतर d̄ = ∑fᵢdᵢ / ∑fᵢ काढताना + व − पदांची बेरीज-वजाबाकी काळजीपूर्वक करा, आणि शेवटी A मध्ये d̄ मिळवायला विसरू नका!",
        semi: "Exam Trap: Remember dᵢ = xᵢ − A is NEGATIVE for classes below A, and don't stop at d̄ — always add back A (X̄ = A + d̄)!",
        en: "Exam Trap: Don't drop negative signs in dᵢ = xᵢ − A, and never forget adding A at the final step!",
      },
      labLink: {
        label: {
          mr: "3D लॅब: तिन्ही मध्य पद्धतींची 3D तुलना व सरावसंच 6.1 (M1)",
          semi: "3D Lab: Compare Direct, Assumed & Step Deviation + PS 6.1 (M1)",
          en: "Open 3D Lab: 3 Grouped Mean Methods & PS 6.1 (M1)",
        },
        href: "/books/algebra/statistics/grouped-mean/",
      },
    },
    {
      id: "alg6-p2",
      pageNumber: 2,
      topicShort: "6.1 Step Dev",
      bookRef: "pp. 135–138 • uᵢ = dᵢ/g & Clubbing",
      tag: {
        mr: "पान २ • मध्यप्रमाण विचलन (g) व वर्ग एकत्रीकरण",
        semi: "Page 2 • Step Deviation X̄ = A + ūg & Class Clubbing",
        en: "Page 2 • Step Deviation Method & Class Clubbing",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur explaining step deviation divisor g",
      cutoutSide: "left",
      caption: {
        mr: "जेव्हा सर्व dᵢ संख्यांना एकाच मोठ्या मसावि g ने भाग जातो (उदा. g = 400, पान १३६), तेव्हा uᵢ = dᵢ / g घेतल्याने -3, -2, -1, 0, 1, 2 असे छोटे आकडे मिळतात! शेवटी ū ला g ने गुणायचे मात्र विसरू नका: X̄ = A + ūg.",
        semi: "When all deviations dᵢ share a common GCD g (like g = 400 on p. 136), divide by g to shrink uᵢ = dᵢ/g to tiny integers −3..+2 — just remember to multiply ū back by g in X̄ = A + ūg!",
        en: "Step Deviation shrinks large deviations via uᵢ = (xᵢ − A)/g, then restores scale in X̄ = A + ūg.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि पान १३७ चे वर्ग एकत्रीकरण (Clubbing) लक्षात आहे का? जर कडेच्या दोन वर्गांची वारंवारता खूपच कमी (2 व 4 किंवा 1 व 1) असेल, तर ते दोन वर्ग एकत्र करून त्यांचा नवीन वर्गमध्य xᵢ काढा!",
            semi: "Watch Balbharati p. 137 Class Clubbing: when extreme classes have tiny frequencies (2, 4 or 1, 1), merge 0–500 & 500–1000 into 0–1000 and recompute xᵢ = 500!",
            en: "Per p. 137, tiny adjacent edge classes can be clubbed together (just recompute the merged class mark xᵢ carefully!).",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "amber",
          text: {
            mr: "तिन्ही पद्धतींतून उत्तर अगदी एकसारखेच येते! त्यामुळे बोर्डात पद्धतीचे नाव सांगितले नसेल तर Step Deviation सर्वात जलद ठरते!",
            semi: "Direct, Assumed Mean & Step Deviation ALWAYS yield the exact same mean — so unless a method is specified, Step Deviation saves time!",
            en: "All three methods produce the exact same mean, so Step Deviation is fastest when no method is forced!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १३६ उदाहरण • आरोग्य विमा: A = 2200, g = 400, N = 100",
          semi: "Textbook p. 136 Ex • Health Insurance via Step Deviation",
          en: "Textbook p. 136 Ex • Step Deviation With Negative ū",
        },
        steps: [
          {
            hint: {
              mr: "uᵢ = (xᵢ − 2200) / 400 ठेवून ∑fᵢuᵢ = −15 आणि N = 100 वरून ū काढा:",
              semi: "Given ∑fᵢuᵢ = −15 and total families N = 100, compute ū:",
              en: "Calculate ū = ∑fᵢuᵢ / N:",
            },
            latex: String.raw`\bar{u} = \frac{\sum f_i u_i}{\sum f_i} = \frac{-15}{100} = -0.15`,
          },
          {
            hint: {
              mr: "आता सूत्र X̄ = A + ū g मध्ये A = 2200 व g = 400 ठेवा:",
              semi: "Multiply ū by g = 400 and add to A = 2200:",
              en: "Apply X̄ = A + ūg:",
            },
            latex: String.raw`\bar{X} = 2200 + (-0.15)(400) = 2200 - 60 = \text{Rs. } 2140`,
          },
        ],
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • पान १३७ पूरनिधी उदाहरण (ūg तपासणी)",
          semi: "Quick Check 1 • Balbharati p. 137 Flood Fund Mean",
          en: "Quick Check 1 • Restoring Scale g in Step Deviation",
        },
        prompt: {
          mr: "जर A = 1250, g = 250 आणि ū = 28/50 = 0.56 असेल (पान १३७), तर खरा मध्य X̄ किती?",
          semi: "Given A = 1250, g = 250, and ū = 0.56 (p. 137 Solved Ex), compute X̄ = A + ūg:",
          en: "Find the true mean X̄ when A = 1250, g = 250, and ū = 0.56:",
        },
        equationLatex: String.raw`\bar{X} = 1250 + (0.56)(250) = \;?`,
        options: [
          {
            id: "a",
            label: "Rs. 1250.56  (forgot to multiply by g = 250)",
            correct: false,
            feedback: {
              mr: "सापळा! ū ला वर्गमाप/मसावि g = 250 ने गुणायला विसरलात — फक्त A + ū करू नका!",
              semi: "Trap! Always multiply ū by g = 250 before adding to A = 1250!",
              en: "Oops! Multiply ū = 0.56 by g = 250 first!",
            },
          },
          {
            id: "b",
            label: "Rs. 1390  (1250 + 140)",
            correct: true,
            feedback: {
              mr: "अचूक! 0.56 × 250 = 140, आणि 1250 + 140 = Rs. 1390 तंतोतंत उत्तर!",
              semi: "Exact! 0.56 × 250 = 140, so Mean = 1250 + 140 = Rs. 1390!",
              en: "Spot on! 0.56 × 250 = 140 ⇒ 1250 + 140 = Rs. 1390!",
            },
          },
          {
            id: "c",
            label: "Rs. 1110  (subtracted instead of adding)",
            correct: false,
            feedback: {
              mr: "ū धन (+0.56) आहे, म्हणून 1250 मध्ये 140 मिळवावे लागतील.",
              semi: "Sign check: ū = +0.56 is positive, so add +140 to 1250.",
              en: "Check sign: ū = +0.56 adds +140, not −140.",
            },
          },
        ],
      },
    },
    {
      id: "alg6-p3",
      pageNumber: 3,
      topicShort: "6.2 Median",
      bookRef: "pp. 139–146 • cf & ±0.5 Continuous",
      tag: {
        mr: "पान ३ • मध्यक (Median), संचित वारंवारता cf व सलग वर्ग ±0.5",
        semi: "Page 3 • Why Outliers Favor Median + Continuous ±0.5 Rule",
        en: "Page 3 • Grouped Median, Cumulative cf & ±0.5 Fix",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia explaining continuous class bounds and preceding cf",
      cutoutSide: "right",
      caption: {
        mr: "पान १३९ ची हॉटेल गोष्ट: बहुतेक हॉटेल्स ₹40–₹100 ची असताना एकच ₹500 चे महाग हॉटेल असले तर मध्य (Mean) ₹113 वर खेचला जातो — अशा वेळी 'मध्यक' (Median) योग्य मधली किंमत दाखवतो! पण वर्ग खंडित (200–209, 210–219) असतील तर आधी ±0.5 करून अविरत (Continuous) करा!",
        semi: "Why Median matters (p. 139): one ₹500 outlier pulls hotel Mean to ₹113, while Median stays near ₹70–80! In grouped tables (p. 143), ALWAYS make discontinuous classes continuous (±0.5) before building cumulative frequency (cf)!",
        en: "Median resists extreme outliers! First convert inclusive classes (±0.5) to continuous boundaries, locate N/2 in cumulative cf, and apply preceding cf.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मध्यक (Median) सूत्रातले दोन मोठे सापळे: १) जर वर्ग 200–209, 210–219 असतील तर L मध्ये 0.5 वजा करून 199.5, 209.5 घ्या! २) cf नेहमी मध्यक वर्गाच्या 'आधीच्या वर्गाची' संचित वारंवारता असते!",
            semi: "Two huge Median traps (pp. 142–143): 1) Make classes continuous (±0.5) to get true L and h! 2) 'cf' is the cumulative frequency of the PRECEDING class above the median row!",
            en: "Median traps: make gaps continuous (±0.5) for true L & h, and take cf from the row ABOVE the median class!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि पान १४३ मधील २२०–२२९ साठी सलग वर्ग 219.5–229.5 होतो — म्हणजे येथे L = 219.5 आणि वर्गांतर h = 229.5 − 219.5 = 10 घ्यावे लागते (9 नाही)!",
            semi: "Right! For 220–229 made continuous as 219.5–229.5 (p. 143), L = 219.5 AND width h = 229.5 − 219.5 = 10 (NOT 229 − 220 = 9)!",
            en: "For 220–229 → 219.5–229.5, L becomes 219.5 and width h becomes 10 (not 9)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १४२ उदाहरण • N = 100 ⇒ N/2 = 50, L = 40, cf = 24, f = 30, h = 20",
          semi: "Textbook p. 142 Ex • Applying Median = L + [(N/2 − cf)/f] × h",
          en: "Textbook p. 142 Ex • Step-by-Step Grouped Median",
        },
        steps: [
          {
            hint: {
              mr: "N/2 = 50 ज्या संचित वारंवारतेत प्रथम बसतो तो मध्यक वर्ग (cf आधीच्या वर्गाचा = 24):",
              semi: "Locate N/2 = 50, take preceding cf = 24 and median-class f = 30:",
              en: "Substitute L = 40, N/2 = 50, cf = 24, f = 30, h = 20:",
            },
            latex: String.raw`\text{Median} = L + \left[\frac{\frac{N}{2} - cf}{f}\right]h = 40 + \left(\frac{50 - 24}{30}\right)\times 20`,
          },
          {
            hint: {
              mr: "प्रथम कंसाचे साधे रूप द्या, नंतर h ने गुणा आणि शेवटी L मध्ये मिळवा:",
              semi: "Evaluate fraction × h first, then add L = 40:",
              en: "Compute offset 26/30 × 20 and add 40:",
            },
            latex: String.raw`= 40 + \frac{26 \times 20}{30} = 40 + 17\frac{1}{3} = 57\frac{1}{3} \approx 57.33`,
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: मध्यक N/2 स्लायडर, सलग वर्ग व बहुलक (M2)",
          semi: "3D Lab: Cumulative cf Slicer, Median & Mode Ledges (M2)",
          en: "Open 3D Lab: Grouped Median, Mode & PS 6.2–6.3 (M2)",
        },
        href: "/books/algebra/statistics/median-mode/",
      },
    },
    {
      id: "alg6-p4",
      pageNumber: 4,
      topicShort: "6.3 Mode",
      bookRef: "pp. 147–151 • f₀, f₁, f₂ Formula",
      tag: {
        mr: "पान ४ • बहुलक (Mode): सर्वाधिक वारंवारता व अखंडित वर्ग",
        semi: "Page 4 • Modal Bracket f₀–f₁–f₂ & Discontinuous Trap",
        en: "Page 4 • Grouped Mode Formula & Discontinuous Bounds",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur pointing out L and f0 f1 f2 order in Mode",
      cutoutSide: "left",
      caption: {
        mr: "जी किंमत किंवा गट सर्वात जास्त वेळा येतो त्याला 'बहुलक' (Mode) म्हणतात. सर्वाधिक वारंवारतेच्या बहुलकीय वर्गाची वारंवारता f₁, त्याआधीच्या वर्गाची f₀ आणि नंतरच्या वर्गाची f₂ माना — क्रम चुकू देऊ नका!",
        semi: "Pick the class with maximum frequency as the Modal Class (`f₁`). Frequency right BEFORE it is `f₀`, and right AFTER it is `f₂`. Just like Median, always make classes continuous (±0.5) first (p. 148)!",
        en: "The class with highest frequency is the Modal Class (f₁), flanked by f₀ (above) and f₂ (below). Make bounds continuous before reading L & h!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "क्रम लक्षात ठेवण्याची सोपी ट्रिक: ०, १, २ (f₀ → आधीचा, f₁ → सर्वात मोठा मुख्य वर्ग, f₂ → नंतरचा)! आणि छेदात 2f₁ − f₀ − f₂ मध्ये दोन्ही f₀ व f₂ वजा होतात.",
            semi: "Sequence memory hook: 0, 1, 2 (f₀ above → f₁ peak → f₂ below). Denominator subtracts BOTH neighbors: (2f₁ − f₀ − f₂)!",
            en: "Keep 0–1–2 order straight (`f₀` preceding, `f₁` modal peak, `f₂` succeeding), and subtract BOTH f₀ and f₂ in 2f₁ − f₀ − f₂!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "amber",
          text: {
            mr: "पान १४८ उदाहरण २ (पेट्रोल भरलेली वाहने): वर्ग 1–3, 4–6, 7–9 खंडित आहेत! आधी 0.5–3.5, 3.5–6.5, 6.5–9.5 करा, मग L = 3.5 आणि h = 3 ठेवा!",
            semi: "Look at p. 148 Ex (2): classes 1–3, 4–6, 7–9 have a 1-unit gap! Convert to 0.5–3.5, 3.5–6.5, 6.5–9.5 so L = 3.5 and h = 3 (not L = 4, h = 2)!",
            en: "p. 148 Ex (2) trap: 4–6 becomes 3.5–6.5, giving true L = 3.5 and h = 3!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १४८ उदाहरण २ • वाहनांत भरलेले पेट्रोल: 1–3 (33), 4–6 (40), 7–9 (27)",
          semi: "Textbook p. 148 Ex (2) • Discontinuous Mode With ±0.5 Bounds",
          en: "Textbook p. 148 Ex (2) • Computing Mode Using Continuous Class 3.5–6.5",
        },
        steps: [
          {
            hint: {
              mr: "सलग बहुलकीय वर्ग 3.5–6.5 मधून L = 3.5, h = 3, f₁ = 40, f₀ = 33, f₂ = 27:",
              semi: "Continuous modal class 3.5–6.5 gives L = 3.5, h = 3, f₀ = 33, f₁ = 40, f₂ = 27:",
              en: "Plug continuous boundaries into the Mode formula:",
            },
            latex: String.raw`\text{Mode} = 3.5 + \left[\frac{40 - 33}{2(40) - 33 - 27}\right]\times 3 = 3.5 + \frac{7}{80 - 60}\times 3`,
          },
          {
            hint: {
              mr: "अपूर्णांक × h करून 3.5 मध्ये मिळवा:",
              semi: "Evaluate 21/20 = 1.05 and add to L = 3.5:",
              en: "Add 1.05 to L = 3.5:",
            },
            latex: String.raw`= 3.5 + \frac{21}{20} = 3.5 + 1.05 = 4.55\text{ litres}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: जर वारंवारतेची कमाल संख्या पहिल्याच वर्गात (f₁) आली तर तिच्या आधीच्या वर्गाची वारंवारता f₀ = 0 माना (आणि शेवटच्या वर्गात आल्यास f₂ = 0)!",
        semi: "Exam Trap: If the highest frequency sits in the very first row, take preceding f₀ = 0; if in the last row, take f₂ = 0!",
        en: "Exam Trap: If the modal class is the first row, set f₀ = 0; if last row, set f₂ = 0!",
      },
    },
    {
      id: "alg6-p5",
      pageNumber: 5,
      topicShort: "6.4–6.5 Graphs",
      bookRef: "pp. 152–157 • Histogram & Polygon",
      tag: {
        mr: "पान ५ • आयतालेख (~), अक्षसंकोच व वारंवारता बहुभुज",
        semi: "Page 5 • Continuous Histogram, Krink Mark (~) & Polygons",
        en: "Page 5 • Histogram, Krink Mark (~) & Frequency Polygon",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia explaining continuous histogram bars and flanking zero classes",
      cutoutSide: "right",
      caption: {
        mr: "आयतालेखात स्तंभ एकमेकांना चिकटलेले असतात म्हणून पान १५२ मध्ये वर्ग अविरत (Continuous ±0.5) करणे गरजेचे आहे! वर्ग ० पासून सुरू न झाल्यास X-अक्षावर 'अक्षसंकोच (~)' खूण करा, आणि बहुभुजात दोन्ही टोकांना ०-वारंवारतेचे वर्ग जोडा.",
        semi: "Histograms have touching bars, so discontinuous intervals MUST become continuous (p. 152)! Whenever classes start away from 0, draw the Krink mark (~) at origin, and close frequency polygons with two zero-frequency endpoints!",
        en: "Make classes continuous for histograms, mark Krink (~) when starting away from zero, and close polygons with zero-height flanking classes.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि लक्षात ठेवा: जेव्हा आयतालेखाशिवाय थेट वारंवारता बहुभुज (PS 6.5) काढायचा असतो, तेव्हा बिंदू (वर्गमध्य xᵢ, वारंवारता fᵢ) जोडतो — पण पहिला व शेवटचा ०-बिंदू विसरायचा नाही!",
            semi: "When drawing a Frequency Polygon WITHOUT bars (PS 6.5, p. 154), plot points (Class Mark xᵢ, fᵢ), plus one extra zero-frequency point BEFORE and AFTER!",
            en: "Frequency polygon coordinates are always (Class Mark, Frequency) — plus two flanking zero points on the X-axis!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि पान १५५–१५७ चे आलेख-वाचन प्रश्न किती सोपे असतात! फक्त बिंदूचा X-निर्देशांक हा वर्गमध्य असतो, त्यावरून दोन्ही सीमा (±h/2) लगेच मिळतात!",
            semi: "And on graph-reading questions (pp. 155–157), remember the X-coordinate is the Class Mark — subtract & add half width (h/2) to recover class limits!",
            en: "Reading a polygon (pp. 155–157): X-coordinate gives the Class Mark, so add/subtract half width to find class limits!",
          },
        },
      ],
      mission: {
        badge: {
          mr: "क्विक चेक २ • वारंवारता बहुभुजाचे टोक (PS 6.5)",
          semi: "Quick Check 2 • Why Polygons Add Zero-Frequency Classes",
          en: "Quick Check 2 • Closing a Frequency Polygon on X-Axis",
        },
        prompt: {
          mr: "जर वर्ग 10–20 पासून सुरू होऊन 50–60 वर संपत असतील, तर वारंवारता बहुभुजाचे दोन शून्य-वारंवारता बिंदू कोणते घ्याल?",
          semi: "If a table runs from 10–20 through 50–60, which two flanking zero-frequency points close the polygon cleanly (p. 154)?",
          en: "For classes 10–20 up to 50–60, which two extra points close the frequency polygon cleanly?",
        },
        options: [
          {
            id: "a",
            label: "(0, 0) and (60, 0)",
            correct: false,
            feedback: {
              mr: "नाही! आपण वर्गमध्य (Midpoints) जोडतो — आधीचा वर्ग 0–10 चा मध्य 5 आणि नंतरचा 60–70 चा मध्य 65 असतो!",
              semi: "Polygons join CLASS MARKS! Preceding 0–10 has midpoint 5, succeeding 60–70 has midpoint 65!",
              en: "Remember polygons plot midpoints: 0–10 midpoint is 5 and 60–70 midpoint is 65.",
            },
          },
          {
            id: "b",
            label: "(5, 0) and (65, 0)  (midpoints of 0–10 and 60–70)",
            correct: true,
            feedback: {
              mr: "परफेक्ट! दोन्ही बाजूंना समान वर्गांतराचे शून्य-वारंवारता वर्ग घेतल्याने बहुभुज बंदिस्त होतो!",
              semi: "Spot on! Midpoints (5, 0) and (65, 0) anchor both ends of the closed frequency polygon cleanly!",
              en: "Exact! Midpoints of hypothetical zero-height flanking classes (5, 0) and (65, 0) close the polygon!",
            },
          },
          {
            id: "c",
            label: "Only plot (15, f₁) to (55, f₅) without touching X-axis",
            correct: false,
            feedback: {
              mr: "बहुभुज ही बंद आकृती असते — X-अक्षावर शून्य उंचीचे दोन बिंदू जोडणे अनिवार्य आहे (पान १५४)!",
              semi: "A frequency polygon MUST form a closed figure touching the X-axis at both ends (p. 154)!",
              en: "Incomplete! A frequency polygon must close onto the X-axis at both sides.",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: अक्षसंकोच (~) आयतालेख व बहुभुज (M3)",
          semi: "3D Lab: Krink Histogram & Flanking Polygon Builder (M3)",
          en: "Open 3D Lab: Histograms & Frequency Polygons (M3)",
        },
        href: "/books/algebra/statistics/histogram-polygon/",
      },
    },
    {
      id: "alg6-p6",
      pageNumber: 6,
      topicShort: "6.6 Pie Chart",
      bookRef: "pp. 158–164 • Central Angle θ",
      tag: {
        mr: "पान ६ • वृत्तालेख (Pie Diagram): केंद्रीय कोन θ = (घटक / एकूण) × 360°",
        semi: "Page 6 • Pie Charts Forward (Drawing θ) & Reverse (Reading Sectors)",
        en: "Page 6 • Pie Diagram Angles & Reverse Decoding",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur showing 360 degree pie chart central angle formula",
      cutoutSide: "left",
      caption: {
        mr: "संपूर्ण वर्तुळ म्हणजे 360°! वृत्तालेख काढताना प्रत्येक घटकाचा केंद्रीय कोन θ = (घटकातील संख्या ÷ एकूण संख्या) × 360° काढतात (पान १६२) आणि सर्व कोनांची बेरीज बरोबर 360° येते का ते तपासतात.",
        semi: "Full circle = 360°! Draw pie slices clockwise after checking all θ = (Component ÷ Total) × 360° sum to exact 360°. In reverse reading problems (p. 160), set Angle / 360 = Sector / Total!",
        en: "Every sector obeys Sector Value / Total = Central Angle θ / 360°. Verify ∑θ = 360° before drawing!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "जशी बेरीज सर्व अंशांची ३६०° हवी, तशीच जर प्रश्न टक्केवारीत (%) दिला असेल तर सर्व टक्क्यांची बेरीज १००% असते: ४०% चा कोन (40/100) × 360° = 144° (४०° नाही)!",
            semi: "When table gives Percentages instead of raw counts (PS 6.6 Q4), multiply by 360/100 (= 3.6): e.g. 40% ⇒ 40 × 3.6 = 144°!",
            en: "Percent-to-angle shortcut: multiply percentage × 3.6° (since 360°/100 = 3.6°), never draw % directly as degrees!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान १६० मधले उलटे वाचन पहा: उत्पादनात ४५०० कामगार असून कोन ९०° दिलाय! म्हणजे ९०° म्हणजे १/४ वर्तुळ, म्हणून एकूण कामगार = ४५०० × ४ = १८,००० थेट मिळतात!",
            semi: "Look at p. 160 Reverse Decoding: Production = 4500 workers fills 90° (quarter of 360°!), so Total workers = 4500 × (360/90) = 18,000 in seconds!",
            en: "Reverse check (p. 160): if 90° represents 4500 workers, Total = 4500 × (360/90) = 18,000!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १६२ उदाहरण १ • सायकल दुकान (एकूण ३६ सायकली) — वृत्तालेख कोन",
          semi: "Textbook p. 162 Ex (1) • 36 Bicycles Into Exact 360° Sectors",
          en: "Textbook p. 162 Ex (1) • Converting Frequencies to Pie Angles",
        },
        steps: [
          {
            hint: {
              mr: "येथे एकूण सायकली N = 36 असल्याने 360°/36 = 10° गुणक — पांढरा (10), काळा (9), निळा (6), करडा (7), लाल (4):",
              semi: "Here N = 36 gives multiplier 360°/36 = 10° per bicycle! White=10, Black=9, Blue=6, Grey=7, Red=4:",
              en: "Compute each central angle using (Count / 36) × 360°:",
            },
            latex: String.raw`\theta_{\text{White}} = \frac{10}{36}\times 360^\circ = 100^\circ,\qquad \theta_{\text{Black}} = 90^\circ,\qquad \theta_{\text{Blue}} = 60^\circ`,
          },
          {
            hint: {
              mr: "उरलेले कोन काढून एकूण बेरीज 360° होत असल्याची खात्री करा:",
              semi: "Finish remaining sectors & verify total sum equals exact 360°:",
              en: "Verify ∑θ = 360°:",
            },
            latex: String.raw`\theta_{\text{Grey}} = 70^\circ,\; \theta_{\text{Red}} = 40^\circ \implies 100^\circ + 90^\circ + 60^\circ + 70^\circ + 40^\circ = 360^\circ`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: टक्केवारी दिली असताना ४०% ला सरळ ४०° कोन काढणे ही सर्वात मोठी चूक! टक्के ÷ १०० × ३६०° (= टक्के × ३.६°) करायला कधीही विसरू नका.",
        semi: "Exam Trap: Never plot percentages directly as degrees (e.g. 25% is 90°, NOT 25°)! Always compute (% / 100) × 360°.",
        en: "Exam Trap: Never draw 25% as 25° — always multiply percentage by 3.6 to get degrees!",
      },
    },
    {
      id: "alg6-p7",
      pageNumber: 7,
      topicShort: "PS 6 & Finale",
      bookRef: "pp. 165–168 • Misc 6 & Algebra Finale",
      tag: {
        mr: "पान ७ • संकीर्ण ६ स्टार ट्रिक + संपूर्ण बीजगणित कॉमिक पूर्ण!",
        semi: "Page 7 • Misc 6 Pie Ratio Check & Algebra Part I Complete!",
        en: "Page 7 • Final Stats Challenge & Algebra I Summary",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur celebrating completion of Algebra Statistics",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia celebrating finishing all 6 Algebra chapters",
      caption: {
        mr: "अभिनंदन! सांख्यिकीसोबतच तुम्ही SSC गणित भाग १ (बीजगणित) चे संपूर्ण सहाही अध्याय कॉमिक लेक्चरमधून समजून घेतले आहेत. आता खालील संकीर्ण ६ मधील शेवटचा प्रश्न सोडवून 3D लॅब्स व परीक्षा नोट्स पक्क्या करा!",
        semi: "Congratulations! Finishing Statistics completes ALL 6 Chapters of SSC Algebra Part I Comic Lectures! Clear the final Misc-6 Pie check below and master M1–M4 in 3D!",
        en: "Congratulations — all 6 Algebra Part I chapters are unlocked! Solve the final Misc-6 Pie check and explore the 3D Labs!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "संकीर्ण ६ मधली स्मार्ट ट्रिक: दोन पाकळ्यांतील संख्येचा फरक विचारल्यास (पान १६१) प्रत्येक संख्या वेगळी न काढता थेट (कोनांतील फरक ÷ ३६०°) × एकूण लावा!",
            semi: "Misc-6 & p. 161 shortcut: need the difference between two sectors? Just take (Δθ ÷ 360°) × Total in ONE step!",
            en: "Pie difference shortcut (p. 161): compute (Angle Difference / 360°) × Total directly in one calculation!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "amber",
          text: {
            mr: "शाब्बास मित्रांनो! आता खालचा अंतिम चेक सोडवा, तक्त्यातून हव्या त्या 3D लॅबमध्ये जा व संकीर्ण ६ मधले सर्व १८ प्रश्न पूर्ण करा!",
            semi: "Bravo! Nail the final MCQ below, jump into M1–M4 3D visualizers, and conquer all 18 Misc-6 problems!",
            en: "Awesome job! Clear the final check below and explore any 3D Lab or Ch. 6 Board Exam Notes!",
          },
        },
      ],
      mission: {
        badge: {
          mr: "अंतिम मिशन • पान १६५ संकीर्ण ६ प्रश्न १(२)",
          semi: "Final Check • Textbook PS 6 Q1(2) Total Cost From 75° Sector",
          en: "Final Check • Misc 6 MCQ Reverse Pie Calculation",
        },
        prompt: {
          mr: "बांधकामात सिमेंटवरील खर्च Rs. 45,000 हा वृत्तालेखात 75° केंद्रीय कोनाने दाखवला आहे (पान १६५). तर बांधकामाचा एकूण खर्च किती?",
          semi: "Balbharati Misc-6 Q1(2) (p. 165): Rs. 45,000 spent on cement occupies a 75° sector. Find total construction cost:",
          en: "Rs. 45,000 on cement corresponds to a 75° central angle in a pie chart. What is total expenditure?",
        },
        equationLatex: String.raw`\frac{75^\circ}{360^\circ} = \frac{45000}{\text{Total}} \implies \text{Total} = \;?`,
        options: [
          {
            id: "a",
            label: "Rs. 3,60,000",
            correct: false,
            feedback: {
              mr: "तपासा: 45,000 ÷ 75 = 600 येते, आता 600 × 360 गुणा!",
              semi: "Recheck: 45,000 ÷ 75 = 600, now multiply 600 × 360!",
              en: "Divide 45,000 by 75 (= 600), then multiply by 360!",
            },
          },
          {
            id: "b",
            label: "Rs. 2,16,000  (45000 × 360 / 75)",
            correct: true,
            feedback: {
              mr: "परफेक्ट! 45000 ÷ 75 = 600, आणि 600 × 360 = Rs. 2,16,000 अचूक उत्तर!",
              semi: "Spot on! 45,000 / 75 = 600 per degree, × 360° = Rs. 2,16,000!",
              en: "Exact! 600 × 360 = Rs. 2,16,000!",
            },
          },
          {
            id: "c",
            label: "Rs. 4,50,000",
            correct: false,
            feedback: {
              mr: "75° हा 36° नाही तर 360° चा 5/24 भाग आहे: 600 × 360 = 2,16,000.",
              semi: "Remember 75° / 360° = 5 / 24, so Total = 45,000 × 24 / 5 = Rs. 2,16,000.",
              en: "Compute 45,000 × (360 / 75) = 600 × 360 = Rs. 2,16,000.",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: 3D कोनमापक वृत्तालेख व संकीर्ण ६ (M4)",
          semi: "3D Lab: Interactive Protractor Pie Chart & Misc 6 (M4)",
          en: "Open 3D Lab: Pie Diagrams (PS 6.6) & Misc 6 (M4)",
        },
        href: "/books/algebra/statistics/pie-misc-6/",
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "वर्गीकृत मध्य: सरळ, गृहीतमध्य A, विचलन g (6.1)",
        semi: "Grouped Mean: Direct, Assumed A, Step Dev g (6.1)",
        en: "Grouped Mean & Class Clubbing (6.1)",
      },
      method: {
        mr: "xᵢ काढा; मोठे आकडे ⇒ A + ūg → M1 3D",
        semi: "Find xᵢ; large values ⇒ A + ūg → M1 3D",
        en: "Direct for small, Step Deviation for large → M1",
      },
      href: "/books/algebra/statistics/grouped-mean/",
    },
    {
      situation: {
        mr: "मध्यक (N/2, cf) व बहुलक (f₀, f₁, f₂) (6.2–6.3)",
        semi: "Median (cf above) & Mode (f₀, f₁, f₂ peak) (6.2–6.3)",
        en: "Median Interpolation & Modal Peak (6.2–6.3)",
      },
      method: {
        mr: "असमान गॅप असल्यास आधी ±0.5 सलग वर्ग करा → M2",
        semi: "Always make ±0.5 continuous bounds first → M2",
        en: "Fix ±0.5 continuous bounds first → M2 3D",
      },
      href: "/books/algebra/statistics/median-mode/",
    },
    {
      situation: {
        mr: "आयतालेख (~ अक्षसंकोच) व वारंवारता बहुभुज (6.4–6.5)",
        semi: "Histogram Krink (~) & Zero-Flanked Polygon (6.4–6.5)",
        en: "Histogram Bars & Midpoint Polygon (6.4–6.5)",
      },
      method: {
        mr: "बिंदू (xᵢ, fᵢ) व दोन्ही टोकांना ०-वर्ग → M3 3D",
        semi: "Plot (xᵢ, fᵢ) + 2 zero endpoints → M3 3D",
        en: "Continuous bars + closed polygon endpoints → M3",
      },
      href: "/books/algebra/statistics/histogram-polygon/",
    },
    {
      situation: {
        mr: "वृत्तालेख कोन θ = (घटक/एकूण)×360° व संकीर्ण ६ (6.6)",
        semi: "Pie Sector θ = (Part/Total)×360° & Misc-6 (6.6)",
        en: "Pie Diagrams Forward/Reverse & Misc 6 (6.6)",
      },
      method: {
        mr: "∑θ = 360° तपासा व % × 3.6° वापरा → M4 3D",
        semi: "Verify ∑θ = 360° & % × 3.6° shortcut → M4",
        en: "Check ∑θ = 360° & Total = Part×360/θ → M4",
      },
      href: "/books/algebra/statistics/pie-misc-6/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: वर्गीकृत मध्य (3 पद्धती)",
        semi: "M1: 3 Mean Methods 3D",
        en: "M1: Grouped Mean 3D",
      },
      href: "/books/algebra/statistics/grouped-mean/",
      primary: true,
    },
    {
      label: {
        mr: "M2: मध्यक व बहुलक 3D",
        semi: "M2: Median & Mode 3D",
        en: "M2: Median & Mode",
      },
      href: "/books/algebra/statistics/median-mode/",
    },
    {
      label: {
        mr: "M3: आयतालेख व बहुभुज 3D",
        semi: "M3: Histogram & Polygon",
        en: "M3: Graphs & Polygon",
      },
      href: "/books/algebra/statistics/histogram-polygon/",
    },
    {
      label: {
        mr: "M4: वृत्तालेख व संकीर्ण ६",
        semi: "M4: Pie Chart & Misc 6",
        en: "M4: Pie & Misc 6",
      },
      href: "/books/algebra/statistics/pie-misc-6/",
    },
  ],
};
