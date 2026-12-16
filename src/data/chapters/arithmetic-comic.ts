import type { ChapterComicDeck } from "@/lib/comic-types";

export const ALG3_COMIC_DECK: ChapterComicDeck = {
  chapterId: "arithmetic-progression",
  coverBadge: "Sets 3.1–3.4 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: अंकगणिती श्रेढी (Arithmetic Progression)",
    semi: "Comic Lecture: Arithmetic Progression (Ch. 3)",
    en: "Comic Lecture: Arithmetic Progression",
  },
  subtitle: {
    mr: "Balbharati पान ५५–८० • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 55–80 • Full Chapter Story with Mayur & Sia + 3D Bridge",
    en: "Balbharati pp. 55–80 • Complete Chapter Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या प्रश्नाला कोणती पद्धत व 3D लॅब वापरायची? (Ch. 3)",
    semi: "Method Selector (1-Glance Ch. 3 Cheat Map)",
    en: "Which Formula & 3D Lab to Pick? (Ch. 3)",
  },
  completedLabel: {
    mr: "प्रकरण ३ कॉमिक लेक्चर पूर्ण झाले!",
    semi: "Ch. 3 Comic Lecture Completed!",
    en: "Ch. 3 Comic Lecture Completed!",
  },
  pages: [
    {
      id: "alg3-p1",
      pageNumber: 1,
      topicShort: "3.1 Sequence",
      bookRef: "pp. 55–61 • Common Diff d",
      tag: {
        mr: "पान १ • पायऱ्यांचा क्रम व सामान्य फरक d",
        semi: "Page 1 • Equal Terrace Steps & Common Diff d",
        en: "Page 1 • Sequences & Identifying an A.P.",
      },
      backdrop: "scene",
      sceneImage: "/comics/alg3/ap-terrace-scene.webp",
      sceneAlt: "Sia walking up equal wooden terrace steps while Mayur measures constant step height",
      caption: {
        mr: "१, ४, ९, १६ ही क्रमिका आहे पण दोन क्रमागत पदांतील फरक बदलतो (३, ५, ७). जेव्हा दोन लगतच्या पदांतील फरक d = tₙ₊₁ − tₙ सदैव स्थिर असतो, तेव्हाच तिला अंकगणिती श्रेढी (A.P.) म्हणतात!",
        semi: "Squares (1, 4, 9, 16) have changing gaps (3, 5, 7). Only when every consecutive difference d = tₙ₊₁ − tₙ stays identical (+, −, or even 0!) do we get an Arithmetic Progression!",
        en: "A sequence is an A.P. only when every consecutive gap d = tₙ₊₁ − tₙ remains constant — positive, negative, or zero.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "बघ मयूर! प्रत्येक पायरीवर १ ठोकळा सारखाच वाढतोय — १, २, ३, ४, ५! म्हणजे प्रत्येक पावलाचा फरक d स्थिर आहे!",
            semi: "Look, Mayur! Every step rises by the exact same block height — steady rhythm all the way up!",
            en: "Look, Mayur! Each terrace block rises by the exact same height — a steady constant step!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "एकदम बरोबर! पान ५८ नुसार हा फरक d धन (+3), ऋण (−30 जसे 100, 70, 40...) किंवा शून्य (4, 4, 4, 4 साठी d = 0) सुद्धा असू शकतो!",
            semi: "Exact match! And p. 58 shows d can be positive (+3), negative (100, 70, 40 ⇒ −30), or zero (4, 4, 4 ⇒ d = 0)!",
            en: "Right! Per p. 58, d can be positive, negative (100, 70, 40 ⇒ d = −30), or zero (4, 4, 4 ⇒ d = 0)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ६० उदाहरण १(ii) • 2, −2, −6, −10, ... A.P. आहे का ते तपासा",
          semi: "Textbook p. 60 Ex 1(ii) • Verifying Constant d With Negatives",
          en: "Textbook p. 60 Ex 1(ii) • Testing Sequence 2, −2, −6, −10, ...",
        },
        steps: [
          {
            hint: {
              mr: "पहिले तपासा t₂ − t₁ आणि मग t₃ − t₂, t₄ − t₃ (किमान दोन-तीन फरक काढा):",
              semi: "Always check at least two consecutive differences carefully:",
              en: "Compute t₂ − t₁ and t₃ − t₂ carefully (watch double minus!):",
            },
            latex: String.raw`t_2 - t_1 = -2 - 2 = -4,\qquad t_3 - t_2 = -6 - (-2) = -6 + 2 = -4`,
          },
          {
            hint: {
              mr: "प्रत्येक फरक स्थिर (−4) असल्याने दिलेली क्रमिका अंकगणिती श्रेढी आहे:",
              semi: "Since tₙ₊₁ − tₙ = −4 stays constant, it IS an A.P.:",
              en: "Constant d = −4 confirms it is an A.P.:",
            },
            latex: String.raw`d = -4\text{ (Constant)} \implies \text{Given sequence is an A.P. } (a = 2)`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: फक्त t₂ − t₁ काढून थांबू नका! तसेच ऋण संख्येतून ऋण वजा करताना t₃ − t₂ = -6 − (-2) = -6 + 2 करायला विसरू नका.",
        semi: "Exam Trap: Never verify just ONE difference t₂ − t₁ — check at least two gaps, and bracket negative terms: −6 − (−2) = −4!",
        en: "Exam Trap: Always check at least two consecutive gaps, and remember −6 − (−2) becomes −6 + 2 = −4!",
      },
      labLink: {
        label: {
          mr: "3D लॅब: पायऱ्यांचा फरक d, पॅटर्न ब्लॉक्स व सरावसंच 3.1 (M1)",
          semi: "3D Lab: Staircase Step d, Pattern Blocks & Set 3.1 (M1)",
          en: "Open 3D Lab: Sequences & Common Difference d (M1)",
        },
        href: "/books/algebra/arithmetic-progression/sequence-basics/",
      },
    },
    {
      id: "alg3-p2",
      pageNumber: 2,
      topicShort: "3.2 nth Term",
      bookRef: "pp. 62–64 • tₙ Formula",
      tag: {
        mr: "पान २ • tₙ = a + (n − 1)d चे गूढ",
        semi: "Page 2 • Why (n − 1) Jumps of d, Not n?",
        en: "Page 2 • Deriving & Using the nth Term Formula",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur wearing glasses explaining the (n-1)d jump rule",
      cutoutSide: "left",
      caption: {
        mr: "१०० वे पद विचारल्यास दर वेळी d मिळवत बसणार का? पान ६३ पहा: पहिल्या पदावर उभे राहून १०० व्या पदावर जाण्यासाठी फक्त ९९ उड्या माराव्या लागतात — म्हणून (n − 1)d!",
        semi: "Don't add d a hundred times! Standing on step t₁ = a, you only take n − 1 hops of size d to reach tₙ — so t₁₀₀ = a + 99d (p. 63)!",
        en: "To reach the nth term starting from t₁ = a, you only make (n − 1) steps of d — giving tₙ = a + (n − 1)d.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पॅटर्न बघा: t₁ = a + 0d, t₂ = a + 1d, t₃ = a + 2d... क्रमापेक्षा d चा गुणक नेहमी १ ने कमी असतो! म्हणून tₙ = a + (n − 1)d.",
            semi: "Spot the pattern: t₁ = a + 0d, t₂ = a + 1d, t₃ = a + 2d — the multiplier of d is ALWAYS one less than n!",
            en: "Notice: t₁ = a + 0d, t₂ = a + 1d, t₃ = a + 2d — the coefficient of d is always n − 1!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "amber",
          text: {
            mr: "आणि जर एखादी संख्या या A.P. मध्ये आहे का असे विचारले, तर n नेहमी धन नैसर्गिक संख्या (1, 2, 3...) आली तरच 'हो' म्हणायचे!",
            semi: "And when asked if a number belongs to an A.P., solve for n — ONLY a positive whole number n counts!",
            en: "And if checking whether a number belongs to the A.P., n MUST come out as a positive integer!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ६४ उदाहरण १ • 3, 8, 13, 18, ... साठी tₙ आणि ३० वे पद t₃₀ काढा",
          semi: "Textbook p. 64 Ex (1) • Finding General tₙ & 30th Term",
          en: "Textbook p. 64 Ex (1) • Finding Formula tₙ and t₃₀",
        },
        steps: [
          {
            hint: {
              mr: "येथे a = 3 आणि d = 8 − 3 = 5. आधी सामान्य रूप tₙ मांडा:",
              semi: "Here a = 3, d = 5. First simplify general nth term tₙ:",
              en: "With a = 3, d = 5, substitute into tₙ = a + (n − 1)d:",
            },
            latex: String.raw`t_n = 3 + (n - 1)5 = 3 + 5n - 5 = 5n - 2`,
          },
          {
            hint: {
              mr: "आता ३० व्या पदासाठी n = 30 ठेवा (a + 29d थेट येते!):",
              semi: "Now plug n = 30 to jump directly to the 30th term:",
              en: "Evaluate n = 30 immediately:",
            },
            latex: String.raw`t_{30} = 5(30) - 2 = 150 - 2 = 148`,
          },
        ],
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • सरावसंच ३.२ (सदस्य तपासणी)",
          semi: "Quick Check 1 • Does 301 Belong to This A.P.?",
          en: "Quick Check 1 • Membership Check (Set 3.2 Style)",
        },
        prompt: {
          mr: "5, 11, 17, 23, ... या A.P. मध्ये 301 हे पद असू शकते का?",
          semi: "Can 301 be any term of the A.P. 5, 11, 17, 23, ...? Solve for n and decide:",
          en: "Check if 301 is a term of A.P. 5, 11, 17, 23, ...:",
        },
        equationLatex: String.raw`301 = 5 + (n - 1)6`,
        options: [
          {
            id: "a",
            label: "Yes, it is the 50th term",
            correct: false,
            feedback: {
              mr: "तपासा! 5 + 49(6) = 5 + 294 = 299 येते, 301 नाही!",
              semi: "Check 5 + 49×6 = 299, not 301! Solve 296 ÷ 6 carefully.",
              en: "Check: t₅₀ = 5 + 49(6) = 299, not 301!",
            },
          },
          {
            id: "b",
            label: "No — (301 − 5)/6 = 296/6 is not a whole integer",
            correct: true,
            feedback: {
              mr: "अचूक! n = 50.33... ही नैसर्गिक संख्या नाही, म्हणून 301 या A.P. चे पद नाही!",
              semi: "Spot on! n = 50⅓ is not a positive natural number, so 301 is NOT in the A.P.!",
              en: "Exact! Since 296 is not divisible by 6, n is not a natural number, so 301 cannot be in the A.P.",
            },
          },
          {
            id: "c",
            label: "Yes, it is the 51st term",
            correct: false,
            feedback: {
              mr: "t₅₁ = 5 + 50(6) = 305 होते (301 चुकते!).",
              semi: "t₅₁ = 5 + 50(6) = 305, skipping right past 301!",
              en: "t₅₁ equals 305, which skips right over 301.",
            },
          },
        ],
      },
    },
    {
      id: "alg3-p3",
      pageNumber: 3,
      topicShort: "Divisibility",
      bookRef: "pp. 65–66 • Simultaneous & Digits",
      tag: {
        mr: "पान ३ • दोन पदांवरून A.P. व ३-अंकी विभाज्यता",
        semi: "Page 3 • Finding a, d From Two Terms & Digit Counts",
        en: "Page 3 • Two-Term Trick & 3-Digit Divisibility",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia pointing upward explaining the simultaneous AP shortcut",
      cutoutSide: "right",
      caption: {
        mr: "जेव्हा पहिले पद a दिलेले नसते, फक्त दहावे व अठरावे पद दिले जाते (पान ६५ उदाहरण ५), तेव्हा दोन एकसामयिक समीकरणे मांडून वजाबाकी करताच 'a' कट होतो आणि थेट 'd' मिळतो!",
        semi: "When a isn't given directly — only two terms like t₁₀ = 25 and t₁₈ = 41 (p. 65 Ex 5) — subtracting the two equations cancels 'a' automatically!",
        en: "When two arbitrary terms are given, subtract their tₙ equations to eliminate 'a' instantly, then evaluate any term or count bounded integers.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, ३-अंकी किती नैसर्गिक संख्या ५ ने विभाज्य आहेत (सरावसंच ३.२) यात मुले कुठे चुकतात? ३-अंकी संख्या १०० पासून ९९९ पर्यंत असतात!",
            semi: "Know where students slip on 3-digit numbers divisible by 5 (Set 3.2)? They forget 100 IS the first term a and 995 is the last term tₙ!",
            en: "Careful on 3-digit numbers divisible by 5 (Set 3.2): range is 100..999, so a = 100 and last term tₙ = 995!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "बरोबर! a = 100, d = 5, tₙ = 995 ठेवल्यास n − 1 = 179 येते, म्हणजे शेवटी +1 करून उत्तर n = 180 येते!",
            semi: "Yes! Solving 995 = 100 + (n−1)5 gives n − 1 = 179, so don't forget +1 to get n = 180!",
            en: "Right! 995 = 100 + (n − 1)5 gives n − 1 = 179, so add 1 at the end: n = 180!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ६५ उदाहरण ५ • जर t₁₀ = 25 आणि t₁₈ = 41, तर t₃₈ व n काढा (tₙ = 99)",
          semi: "Textbook p. 65 Ex (5) • Recovering a, d From Two Given Terms",
          en: "Textbook p. 65 Ex (5) • Given t₁₀ = 25, t₁₈ = 41 ⇒ Find t₃₈ & n for 99",
        },
        steps: [
          {
            hint: {
              mr: "पायरी १) tₙ सूत्राने दोन समीकरणे बनवून (II) मधून (I) वजा करा:",
              semi: "Step 1) Form a + 9d = 25 and a + 17d = 41, subtract to cancel a:",
              en: "Step 1) Subtract the two tₙ equations to eliminate a:",
            },
            latex: String.raw`(a + 17d) - (a + 9d) = 41 - 25 \implies 8d = 16 \implies d = 2,\; a = 7`,
          },
          {
            hint: {
              mr: "पायरी २) आता a = 7, d = 2 ठेवून t₃₈ आणि tₙ = 99 साठी n काढा:",
              semi: "Step 2) Plug a = 7, d = 2 to evaluate t₃₈ and solve 99 = 7 + (n−1)2:",
              en: "Step 2) Compute t₃₈ and find n where tₙ = 99:",
            },
            latex: String.raw`t_{38} = 7 + 37(2) = 81,\qquad 99 = 5 + 2n \implies n = 47`,
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: (n−1)d ब्लॉक्स टॉवर व विभाज्यता लॅब (M2)",
          semi: "3D Lab: (n−1)d Brick Tower & Divisibility Drills (M2)",
          en: "Open 3D Lab: nth Term & Divisibility Practice (M2)",
        },
        href: "/books/algebra/arithmetic-progression/nth-term/",
      },
    },
    {
      id: "alg3-p4",
      pageNumber: 4,
      topicShort: "3.3 Gauss Sn",
      bookRef: "pp. 67–72 • Sum Formulae",
      tag: {
        mr: "पान ४ • छोटा गाऊसची युक्ती व Sₙ ची दोन्ही सूत्रे",
        semi: "Page 4 • Little Gauss Folding Trick & Both Sₙ Formulae",
        en: "Page 4 • Carl Gauss's Trick & Sum of n Terms (Sn)",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur explaining Carl Gauss pairing addition trick",
      cutoutSide: "left",
      caption: {
        mr: "पान ६८ ची खरी गोष्ट: ३०० वर्षांपूर्वी शिक्षक बटनर यांनी छोट्या कार्ल गाऊसला १ ते १०० ची बेरीज करायला सांगितली. गाऊसने क्रम उलटा मांडून १०१ च्या १०० जोड्या बनवल्या व अर्धी करून क्षणात ५०५० उत्तर दिले!",
        semi: "Textbook p. 68 story: asked to add 1 to 100 for class quiet time, young Carl Gauss folded 100+99+...+1 under 1+2+...+100 — making 100 identical pairs of 101, divided by 2 = 5050!",
        en: "Balbharati p. 68: folding an A.P. backwards pairs first + last into identical sums, yielding both Gauss formulas for Sₙ.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "दोन सूत्रे कधी वापरायची? जर पहिले पद (t₁) आणि शेवटचे पद (tₙ) माहित असेल तर थेट Sₙ = (n/2)[t₁ + tₙ] वापरा — सुपरफास्ट!",
            semi: "Choose smartly: know first & last term tₙ? Use Sₙ = (n/2)[t₁ + tₙ]! Only know a & d? Use Sₙ = (n/2)[2a + (n−1)d]!",
            en: "Quick pick: if first & last terms are known, use (n/2)[t₁ + tₙ]; otherwise use (n/2)[2a + (n − 1)d]!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "यातूनच पान ७०–७१ चे तीन शॉर्टकट तयार होतात: पहिले n नैसर्गिक = n(n+1)/2, सम = n(n+1) आणि पहिल्या n विषम संख्यांची बेरीज थेट n²!",
            semi: "And from p. 70–71 come 3 Board time-savers: 1..n sum = n(n+1)/2, first n evens = n(n+1), and first n odds = n²!",
            en: "That gives the 3 classic identities (pp. 70–71): natural n(n+1)/2, even n(n+1), and first n odd numbers = n²!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच ३.३ कृती १ • a = 6, d = 3 असल्यास पहिल्या २७ पदांची बेरीज S₂₇",
          semi: "Textbook Set 3.3 Q1 • Applying Sₙ When a, d, n Are Given",
          en: "Worked Example (Set 3.3 Q1) • Computing S₂₇ for a = 6, d = 3",
        },
        steps: [
          {
            hint: {
              mr: "येथे शेवटचे पद t₂₇ दिलेले नाही, म्हणून 2a वाला फार्म्युला वापरा:",
              semi: "Since last term t₂₇ isn't given, plug a = 6, d = 3, n = 27 into the 2a form:",
              en: "Substitute a = 6, d = 3, n = 27 into Sₙ = (n/2)[2a + (n − 1)d]:",
            },
            latex: String.raw`S_{27} = \frac{27}{2}\left[2(6) + (27 - 1)3\right] = \frac{27}{2}\left[12 + 78\right]`,
          },
          {
            hint: {
              mr: "कंसाची बेरीज 90 ला 2 ने भागून नंतर 27 शी गुणा (कधीही आधी 27÷2 करू नका):",
              semi: "Divide even bracket sum 90 by 2 BEFORE multiplying by 27:",
              en: "Divide 90 by 2 cleanly first, then multiply:",
            },
            latex: String.raw`S_{27} = \frac{27}{2} \times 90 = 27 \times 45 = 1215`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: '१ ते ३५० मधील सम संख्या' यात १ आणि ३५० मधल्या संख्या विचारल्यास (between 1 and 350) t₁ = 2 आणि tₙ = 348 घ्या! तसेच Sₙ सूत्रात 2a आहे, फक्त a नाही.",
        semi: "Exam Trap: Read 'between 1 and 350' carefully (excludes endpoints 1 & 350 ⇒ last even = 348)! Also never drop the '2' in [2a + (n−1)d].",
        en: "Exam Trap: Don't mix up '2a' inside Sₙ with 'a' inside tₙ — and check whether 'between' excludes endpoints!",
      },
    },
    {
      id: "alg3-p5",
      pageNumber: 5,
      topicShort: "3–4 Terms",
      bookRef: "p. 73 • Symmetric Choice",
      tag: {
        mr: "पान ५ • ३ आणि ४ क्रमागत पदे निवडण्याची जादू",
        semi: "Page 5 • Symmetry Trick for 3 & 4 Consecutive Terms",
        en: "Page 5 • Smart Term Assumptions (a − d, a, a + d)",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia explaining symmetric AP term assumptions",
      cutoutSide: "right",
      caption: {
        mr: "सरावसंच ३.३ मधील ७ व ८ प्रश्न दरवर्षी बोर्डात येतात! जर तीन पदांची बेरीज व गुणाकार दिला असेल, तर (a, a+d, a+2d) घेण्याऐवजी (a − d, a, a + d) मानल्यास बेरीज करताना -d आणि +d आपोआप कट होतात!",
        semi: "Balbharati p. 73 (Q7–Q8) shows a huge time-saver: assume 3 consecutive AP terms as (a − d), a, (a + d) so adding them cancels d at once — solving 'a' in ONE step!",
        en: "Whenever a problem gives the sum of 3 consecutive AP terms (p. 73), choose (a − d), a, (a + d) so −d and +d cancel immediately.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "पहा जादू: (a − d) + a + (a + d) = 3a! म्हणजे बेरीज २७ असेल तर एका सेकंदात 3a = 27 वरून a = 9 मिळते!",
            semi: "Instant win: (a − d) + a + (a + d) = 3a! Sum = 27 immediately solves a = 9 without simultaneous equations!",
            en: "(a − d) + a + (a + d) simplifies to 3a — resolving 'a' on the very first line!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "amber",
          text: {
            mr: "आणि पाठ्यपुस्तकात (पान ७३ Q8) ४ क्रमागत पदांसाठी a − d, a, a + d, a + 2d दिले आहे — दोन्हींच्या पायऱ्या तंतोतंत जमतात!",
            semi: "And for 4 consecutive terms (p. 73 Q8), Balbharati sets them as (a − d), a, (a + d), (a + 2d)!",
            en: "And for 4 consecutive terms, Balbharati p. 73 suggests (a − d), a, (a + d), (a + 2d).",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच ३.३ प्रश्न ७ • तीन क्रमागत पदांची बेरीज 27 व गुणाकार 504",
          semi: "Textbook Set 3.3 Q7 • Sum = 27, Product = 504 ⇒ Find 3 Terms",
          en: "Textbook Set 3.3 Q7 • Symmetric Solution for Sum 27, Product 504",
        },
        steps: [
          {
            hint: {
              mr: "पदे a − d, a, a + d माना → बेरजेवरून आधी a काढा:",
              semi: "Assume terms a − d, a, a + d → add to find a instantly:",
              en: "Sum cancels d cleanly:",
            },
            latex: String.raw`(a - d) + a + (a + d) = 27 \implies 3a = 27 \implies a = 9`,
          },
          {
            hint: {
              mr: "गुणाकार 504 मध्ये a = 9 ठेवून (9 − d)(9 + d) = 81 − d² वापरा:",
              semi: "Plug a = 9 into product 504 and use difference of squares:",
              en: "Solve product for d (remember BOTH + and − roots!):",
            },
            latex: String.raw`(9 - d) \cdot 9 \cdot (9 + d) = 504 \implies 81 - d^2 = 56 \implies d^2 = 25 \implies d = \pm 5`,
          },
        ],
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • ±d चिन्हाचा सापळा!",
          semi: "Quick Check 2 • Why Both d = +5 and d = −5 Matter",
          en: "Quick Check 2 • Write All Valid A.P. Sequences",
        },
        prompt: {
          mr: "a = 9 आणि d = ±5 आल्यावर अंतिम उत्तर (ती ३ क्रमागत पदे) काय लिहावे?",
          semi: "Once you get a = 9 and d = ±5 for Set 3.3 Q7, what should your final answer line say?",
          en: "Given a = 9 and d = ±5 in a − d, a, a + d, which A.P. sequences are valid?",
        },
        options: [
          {
            id: "a",
            label: "Only ascending 4, 9, 14 (ignore d = −5)",
            correct: false,
            feedback: {
              mr: "अर्धे मार्क कट होतील! d ऋण (-5) ही असू शकतो, त्यामुळे उतरता क्रम ही वैध आहे.",
              semi: "Half mark risk! Common difference d can be −5, giving a valid descending A.P. too!",
              en: "Incomplete! Both +5 and −5 give valid arithmetic progressions.",
            },
          },
          {
            id: "b",
            label: "Both 4, 9, 14 (d = +5) AND 14, 9, 4 (d = −5)",
            correct: true,
            feedback: {
              mr: "परफेक्ट! दोन्ही क्रमांची बेरीज 27 आणि गुणाकार 504 येतो — बोर्डात दोन्ही लिहावेत!",
              semi: "Full marks! Both (4, 9, 14) and (14, 9, 4) satisfy sum 27 and product 504!",
              en: "Correct! Write both ascending (4, 9, 14) and descending (14, 9, 4) for full Board credit.",
            },
          },
          {
            id: "c",
            label: "4, 9, −14",
            correct: false,
            feedback: {
              mr: "तपासा: 9 + 5 = 14 आणि 9 − 5 = 4 (चिन्ह तपासा).",
              semi: "Sign error: 9 + 5 = 14 and 9 − 5 = 4.",
              en: "Arithmetic check: 9 − 5 = 4 and 9 + 5 = 14.",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: गाऊस उलटी पायरी व विषम-सम n² टाइल्स (M3)",
          semi: "3D Lab: Gauss Inverted Staircase Lock & Set 3.3 (M3)",
          en: "Open 3D Lab: Gauss Doubling Proof & Set 3.3 (M3)",
        },
        href: "/books/algebra/arithmetic-progression/sum-of-terms/",
      },
    },
    {
      id: "alg3-p6",
      pageNumber: 6,
      topicShort: "3.4 Traps",
      bookRef: "pp. 74–78 • Word Applications",
      tag: {
        mr: "पान ६ • सरावसंच ३.४ मधले ३ मोठे बोर्ड सापळे",
        semi: "Page 6 • Leap Year 366, Inclusive Years & Negative EMI",
        en: "Page 6 • 3 Classic Set 3.4 Exam Traps",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur highlighting calendar, fencepost, and negative d traps",
      cutoutSide: "left",
      caption: {
        mr: "सरावसंच ३.४ आणि पान ७७ चे शब्दिक प्रश्न सोपे असतात, पण तीन छोटे तपशील ९०% विद्यार्थ्यांचे गुण कापतात: १) २०१६ चे लीप वर्ष (३६६ दिवस!), २) २०१० ते २०२० मध्ये ११ वर्षे होतात (१० नाही!), ३) दरमहा ४० रु. कमी म्हणजे d = −40!",
        semi: "Set 3.4 problems are formula-friendly if you dodge three famous Balbharati traps: 2016 has 366 days (Leap Year!), 2010→2020 inclusive has n = 11 years (not 10!), and '₹40 less each instalment' means d = −40!",
        en: "Watch three Set 3.4 traps: 2016 is a 366-day leap year, 2010–2020 counts 11 terms inclusively, and falling EMIs require negative d.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "सानिका १ जाने २०१६ पासून ३१ डिसें २०१६ पर्यंत दररोज ₹10, ₹11, ₹12... वाचवते (Q1). २०१६ ला ४ ने भाग जातो म्हणून लीप वर्ष → n = 366 दिवस घ्या!",
            semi: "Set 3.4 Q1: Sanika saves ₹10, ₹11, ₹12... across ALL of 2016. Since 2016 ÷ 4 = 504, it's a LEAP YEAR → use n = 366 days!",
            en: "Set 3.4 Q1 trap: 2016 is divisible by 4, so use n = 366 days — NOT 365!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "amber",
          text: {
            mr: "आणि पान ७७ उदाहरण ५ मध्ये २०१० ते २०२० म्हणजे दोन्ही वर्षे धरून n = 11 होतात! तसेच कर्ज परतफेडीत व्याज मुद्दलमध्ये मिळवायला विसरू नका: S₁₂ = 8000 + 1360 = ₹9360!",
            semi: "Plus in Set 3.4 Q2 loan repayment, total paid back = Principal ₹8000 + Interest ₹1360 = ₹9360, with d = −40!",
            en: "And in Set 3.4 Q2 loan repayment, add interest to principal (S₁₂ = 8000 + 1360 = ₹9360) and set d = −40!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच ३.४ प्रश्न २ • ₹8000 कर्ज + ₹1360 व्याज, 12 हप्ते, प्रत्येक हप्ता ₹40 ने कमी",
          semi: "Textbook Set 3.4 Q2 • Decreasing Loan Instalments (d = −40)",
          en: "Textbook Set 3.4 Q2 • Solving First & Last EMI With d = −40",
        },
        steps: [
          {
            hint: {
              mr: "एकूण परतफेड S₁₂ = 8000 + 1360 = 9360, n = 12, d = −40 ठेवा:",
              semi: "Plug S₁₂ = 9360, n = 12, d = −40 into Sₙ to recover first EMI 'a':",
              en: "Compute S₁₂ = 9360 and solve for first instalment a:",
            },
            latex: String.raw`9360 = \frac{12}{2}\left[2a + 11(-40)\right] \implies 1560 = 2a - 440 \implies 2a = 2000 \implies a = 1000`,
          },
          {
            hint: {
              mr: "पहिला हप्ता ₹1000 मिळाल्यावर १२ वा (शेवटचा) हप्ता t₁₂ काढा:",
              semi: "Now evaluate the 12th (final) instalment t₁₂ = a + 11d:",
              en: "Find the final 12th instalment using tₙ:",
            },
            latex: String.raw`t_{12} = 1000 + 11(-40) = 1000 - 440 = \text{Rs. } 560`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: कर्ज प्रश्नात 'प्रत्येक हप्ता ₹40 ने कमी' म्हणजे d = -40 (धन +40 लिहिल्यास पहिला हप्ता ₹560 व शेवटचा ₹1000 होऊन उलटे उत्तर येईल!).",
        semi: "Exam Trap: 'Each instalment is ₹40 LESS than preceding one' strictly forces d = −40 — using +40 swaps the first and last payments!",
        en: "Exam Trap: Decreasing payments strictly mean negative d = −40!",
      },
    },
    {
      id: "alg3-p7",
      pageNumber: 7,
      topicShort: "PS 3 & Map",
      bookRef: "pp. 76, 79–80 • Spiral & PS 3",
      tag: {
        mr: "पान ७ • अर्धवर्तुळ वक्र, संकीर्ण ३ ट्रिक व महातक्ता",
        semi: "Page 7 • Semicircle Spiral, PS 3 Shortcut & Method Map",
        en: "Page 7 • Problem Set 3 Mastery & Chapter Cheat Map",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur celebrating Ch. 3 AP completion",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia celebrating Ch. 3 AP completion",
      caption: {
        mr: "पान ७६ चे अर्धवर्तुळ वक्र उदाहरण (0.5, 1.0, 1.5... सेमी त्रिज्या ⇒ लांबी 0.5π, π, 1.5π...) असो वा सभागृहाच्या २७ रांगा — एकदा a आणि d मिळाले की संपूर्ण प्रश्न चुटकीत सुटतो!",
        semi: "Even curved geometry like the 13-semicircle spiral (p. 76: lengths 0.5π, 1π, 1.5π...) turns out to be an A.P. once you notice constant step 0.5π! Complete Problem Set 3 and jump into M4 3D!",
        en: "From the 13-semicircle spiral (p. 76) to 27 auditorium rows and Problem Set 3 star proofs — everything locks into a, d, tₙ, and Sₙ.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि संकीर्ण ३ मधील १ मार्काची स्मार्ट ट्रिक: कोणत्याही A.P. साठी t₁₈ − t₁₃ विचारल्यास (a+17d)−(a+12d) = 5d — म्हणजे 'a' शिवाय थेट उत्तर!",
            semi: "One last MCQ superpower from PS 3: t₁₈ − t₁₃ = (18 − 13)d = 5d — you don't even need the first term 'a'!",
            en: "PS 3 MCQ shortcut: t₁₈ − t₁₃ always equals (18 − 13)d = 5d cleanly without needing 'a'!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "amber",
          text: {
            mr: "जबरदस्त! आता खालचा क्विक चेक सोडवा, तक्त्यातून हवी ती 3D लॅब निवडा आणि प्रकरण ३ पक्के करा!",
            semi: "Ch. 3 complete! Clear the final check below, then launch any 3D Lab or Ch. 3 Board Notes!",
            en: "Chapter 3 complete! Nail the final check below and explore any 3D Lab (M1–M4) or Board Exam Notes!",
          },
        },
      ],
      mission: {
        badge: {
          mr: "अंतिम मिशन • संकीर्ण ३ प्रश्न १(७)",
          semi: "Final Check • Problem Set 3 Q1(7) Zero-'a' Trick",
          en: "Final Check • Problem Set 3 MCQ Shortcut",
        },
        prompt: {
          mr: "कोणत्याही अंकगणिती श्रेढीसाठी d = 5 असल्यास t₁₈ − t₁₃ = किती?",
          semi: "If for any A.P. common difference d = 5, what is t₁₈ − t₁₃ (without knowing first term a)?",
          en: "For any A.P. with d = 5, find t₁₈ − t₁₃:",
        },
        equationLatex: String.raw`t_{18} - t_{13} = (a + 17d) - (a + 12d) = \;?`,
        options: [
          {
            id: "a",
            label: "5",
            correct: false,
            feedback: {
              mr: "नाही, फक्त पदांचा फरक 18 − 13 = 5 येतो, त्याला d = 5 ने गुणायचे आहे!",
              semi: "Don't forget to multiply the index gap (18 − 13 = 5) by d = 5!",
              en: "Wait — 18 − 13 is the number of steps (5), now multiply by step size d = 5!",
            },
          },
          {
            id: "b",
            label: "25  (because 5 × d = 5 × 5)",
            correct: true,
            feedback: {
              mr: "बरोबर! 'a' आपोआप रद्द होतो आणि 5d = 5 × 5 = 25 अचूक उत्तर मिळते!",
              semi: "Exact! 'a' cancels out completely leaving 5d = 5 × 5 = 25!",
              en: "Spot on! 'a' cancels out completely, leaving 5 × 5 = 25.",
            },
          },
          {
            id: "c",
            label: "Cannot be found without a",
            correct: false,
            feedback: {
              mr: "तपासा: (a + 17d) − (a + 12d) करताना 'a − a' रद्द होतोच!",
              semi: "Look at the algebra: a − a = 0, so a isn't needed at all!",
              en: "Check the formula: +a and −a cancel each other out!",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: १३ अर्धवर्तुळ वक्र, २७ रांगा नाट्यगृह व संकीर्ण ३ (M4)",
          semi: "3D Lab: 13-Semicircle Spiral, Auditorium & PS 3 (M4)",
          en: "Open 3D Lab: Spiral Track, Theatre & PS 3 (M4)",
        },
        href: "/books/algebra/arithmetic-progression/applications-ps3/",
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "क्रमिका A.P. आहे का? व a, d काढा (3.1)",
        semi: "Test if A.P. & find a, d (Set 3.1)",
        en: "Check if sequence is A.P. & find a, d (3.1)",
      },
      method: {
        mr: "d = tₙ₊₁ − tₙ तपासा → M1 3D पायऱ्या",
        semi: "Check two consecutive gaps → M1 3D",
        en: "Verify constant gap d → M1 3D",
      },
      href: "/books/algebra/arithmetic-progression/sequence-basics/",
    },
    {
      situation: {
        mr: "n वे पद tₙ किंवा किती ३-अंकी संख्या (3.2)",
        semi: "Find nth term tₙ or count 3-digit terms (3.2)",
        en: "Find tₙ, membership, or divisibility count (3.2)",
      },
      method: {
        mr: "tₙ = a + (n − 1)d व n ∈ N तपासा → M2",
        semi: "Apply tₙ = a + (n−1)d → M2 3D Tower",
        en: "Use tₙ = a + (n−1)d → M2 3D Tower",
      },
      href: "/books/algebra/arithmetic-progression/nth-term/",
    },
    {
      situation: {
        mr: "पहिल्या n पदांची बेरीज किंवा ३-४ क्रमागत पदे (3.3)",
        semi: "Sum Sₙ, odd/even sums, 3–4 consecutive terms (3.3)",
        en: "Sum of n terms & symmetric 3–4 terms (3.3)",
      },
      method: {
        mr: "गाऊस Sₙ व a−d, a, a+d वापरा → M3",
        semi: "Gauss Sₙ & symmetric terms → M3 3D",
        en: "Gauss Sₙ & (a−d, a, a+d) → M3 3D",
      },
      href: "/books/algebra/arithmetic-progression/sum-of-terms/",
    },
    {
      situation: {
        mr: "२०१६ लीप वर्ष बचत, हप्ते, अर्धवर्तुळ वक्र (3.4)",
        semi: "2016 Leap Year, EMI d=−40, Spiral, Seats (3.4)",
        en: "Word applications & Problem Set 3 proofs (3.4)",
      },
      method: {
        mr: "लीप वर्ष ३६६, d ऋण, अचूक n काढा → M4",
        semi: "Watch 366 days, negative d & n → M4 3D",
        en: "Spot 366-day/sign traps → M4 3D Spiral",
      },
      href: "/books/algebra/arithmetic-progression/applications-ps3/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: क्रमिका व सामान्य फरक",
        semi: "M1: Sequences & Diff d",
        en: "M1: Sequences & d",
      },
      href: "/books/algebra/arithmetic-progression/sequence-basics/",
      primary: true,
    },
    {
      label: {
        mr: "M2: n वे पद tₙ 3D",
        semi: "M2: nth Term tₙ 3D",
        en: "M2: nth Term tₙ",
      },
      href: "/books/algebra/arithmetic-progression/nth-term/",
    },
    {
      label: {
        mr: "M3: बेरीज Sₙ व गाऊस 3D",
        semi: "M3: Gauss Sum Sₙ 3D",
        en: "M3: Gauss Sum Sₙ",
      },
      href: "/books/algebra/arithmetic-progression/sum-of-terms/",
    },
    {
      label: {
        mr: "M4: शाब्दिक उदाहरणे व PS 3",
        semi: "M4: Applications & PS 3",
        en: "M4: Word Apps & PS 3",
      },
      href: "/books/algebra/arithmetic-progression/applications-ps3/",
    },
  ],
};
