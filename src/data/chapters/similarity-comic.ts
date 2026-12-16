import type { ChapterComicDeck } from "@/lib/comic-types";

export const GEOM1_COMIC_DECK: ChapterComicDeck = {
  chapterId: "similarity",
  coverBadge: "Sets 1.1–1.4 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: समरूपता (Similarity)",
    semi: "Comic Lecture: Similarity (Ch. 1)",
    en: "Comic Lecture: Similarity",
  },
  subtitle: {
    mr: "Balbharati पान १–२९ • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 1–29 • Area Ratios, BPT, Tests & s₁²/s₂² + 3D",
    en: "Balbharati pp. 1–29 • Complete Similarity Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या आकृतीला कोणते प्रमेय व 3D लॅब वापरायची? (Ch. 1)",
    semi: "Theorem Selector (1-Glance Ch. 1 Cheat Map)",
    en: "Which Theorem & 3D Lab to Pick? (Ch. 1)",
  },
  completedLabel: {
    mr: "प्रकरण १ समरूपता कॉमिक लेक्चर पूर्ण — आता M1 ते M4 3D लॅब्स उघडा!",
    semi: "Ch. 1 Comic Lecture Completed — Explore M1–M4 3D Labs!",
    en: "Ch. 1 Comic Lecture Completed — Ready for M1–M4 3D Labs!",
  },
  pages: [
    {
      id: "geom1-p1",
      pageNumber: 1,
      topicShort: "1.1 Area Ratios",
      bookRef: "pp. 1–5 • b×h, Equal h / Base",
      tag: {
        mr: "पान १ • त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर (1.1)",
        semi: "Page 1 • Ratio of Areas of Triangles (1.1)",
        en: "Page 1 • Triangle Area Ratios & Equal h / Base",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur explaining Triangle Area Ratios",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia checking common vertex and parallel lines",
      caption: {
        mr: "कोणत्याही दोन त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर हे त्यांच्या पाया व संगत उंचीच्या गुणाकाराच्या प्रमाणात असते — कारण सूत्रातील ½ नेहमी रद्द होते! समान उंची ⇒ पायांचे गुणोत्तर (b₁/b₂), आणि समान पाया ⇒ उंचीचे गुणोत्तर (h₁/h₂)!",
        semi: "Ratio of areas of two triangles equals (b₁×h₁)/(b₂×h₂) — the 1/2 cancels! Common vertex + collinear bases or parallel lines ⇒ equal height (ratio = b₁/b₂); common base ⇒ ratio = h₁/h₂!",
        en: "Ratio of triangle areas is (b₁×h₁)/(b₂×h₂). Equal heights (common vertex or parallel lines) shrink it to b₁/b₂; equal bases shrink it to h₁/h₂!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, आकृतीत दोन त्रिकोणांना उंची वेगळी काढलेली नसेल, तर त्यांची उंची समान आहे हे पटकन कसे ओळखायचे?",
            semi: "Mayur, how can we spot equal height instantly when heights aren't even drawn in textbook figures (pp. 3–5)?",
            en: "How do we spot equal height immediately in exam figures even without drawn altitudes?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "सुपर शॉर्टकट: दोन खुणा तपासा — (१) दोन्ही त्रिकोणांचा एकच सामाईक शिरोबिंदू असून त्यांचे पाया एकाच रेषेवर (Collinear) असतील, किंवा (२) ते दोन समांतर रेषांमध्ये (∥) असतील — तर उंची शंभर टक्के समान!",
            semi: "Check 2 clues: (1) Common vertex with bases on the SAME straight line (like p. 4 Ex 2), OR (2) triangles trapped between two PARALLEL lines (like p. 4 Ex 3) — both guarantee h₁ = h₂!",
            en: "Spot 2 instant clues: common vertex with collinear bases, OR both triangles between parallel lines — both guarantee equal height!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ४ उदाहरण (२) • सामाईक शिरोबिंदू A व एकरेषीय पाया (उंची समान)",
          semi: "Textbook p. 4 Ex (2) • Common Vertex A, Collinear Bases (h Equal)",
          en: "Textbook p. 4 Ex (2) • Finding Ratios from Collinear Bases",
        },
        steps: [
          {
            hint: {
              mr: "△ABC मध्ये बाजू BC वर बिंदू D असा आहे की BC = 15 व DC = 6, म्हणून BD काढा:",
              semi: "Given BC = 15 and DC = 6 (B-D-C). First subtract to get segment BD:",
              en: "Compute BD = BC − DC since B-D-C:",
            },
            latex: String.raw`BD = BC - DC = 15 - 6 = 9`,
          },
          {
            hint: {
              mr: "△ABD, △ADC, △ABC यांचा शिरोबिंदू A सामाईक व पाया BD, DC, BC एकरेषीय ⇒ उंची समान!",
              semi: "Common vertex A & collinear bases ⇒ equal heights, so areas are proportional to bases:",
              en: "Ratio of areas equals ratio of corresponding bases:",
            },
            latex: String.raw`\frac{A(\triangle ABD)}{A(\triangle ABC)} = \frac{BD}{BC} = \frac{9}{15} = \frac{3}{5}, \qquad \frac{A(\triangle ABD)}{A(\triangle ADC)} = \frac{BD}{DC} = \frac{9}{6} = \frac{3}{2}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: प्रश्नात 'समान उंची' असा शब्द लिहिला नसतो — नेहमी सामाईक शिरोबिंदू व समांतर रेषा (जसे समांतरभुज □ABCD मध्ये) स्वतः ओळखून कारण लिहिणे अनिवार्य असते!",
        semi: "Exam Trap: Questions rarely spell out 'equal heights'! You must write the reason — 'Triangles having equal heights' (common vertex / between parallel lines) — for full marks in PS 1.1!",
        en: "Exam Trap: Always write the exact reason ('Triangles with equal heights/bases') — skipping the reason costs 1/2 mark in SSC Board Geometry!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: क्षेत्रफळ गुणोत्तर व सरावसंच 1.1",
          semi: "Open M1 3D: Area Ratio Sliders & PS 1.1",
          en: "Open M1 3D: Area Ratios & Set 1.1",
        },
        href: "/books/geometry/similarity/areas-ratio/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • सरावसंच 1.1 Q1",
          semi: "Quick Check 1 • PS 1.1 Q1",
          en: "Quick Check 1 • Practice Set 1.1 Q1",
        },
        prompt: {
          mr: "एका त्रिकोणाचा पाया 9 व उंची 5 आहे. दुसऱ्या त्रिकोणाचा पाया 10 व उंची 6 आहे, तर क्षेत्रफळांचे गुणोत्तर किती?",
          semi: "Base₁ = 9, Height₁ = 5; Base₂ = 10, Height₂ = 6. What is A₁ : A₂?",
          en: "First triangle has base 9, height 5; second has base 10, height 6. Find A₁ : A₂.",
        },
        equationLatex: String.raw`\frac{A_1}{A_2} = \frac{9 \times 5}{10 \times 6} = \;?`,
        options: [
          {
            id: "a",
            label: "3 : 4",
            correct: true,
            feedback: {
              mr: "बरोबर! (9 × 5) / (10 × 6) = 45 / 60 = 3 / 4 (3 : 4).",
              semi: "Spot on! 45/60 divides by 15 cleanly to give 3 : 4!",
              en: "Exact! (9 × 5)/(10 × 6) = 45/60 = 3 : 4!",
            },
          },
          {
            id: "b",
            label: "9 : 16",
            correct: false,
            feedback: {
              mr: "चूक! त्रिकोण समरूप नसताना बाजूंचे वर्ग करत नाहीत — फक्त b₁h₁ ÷ b₂h₂ लावा.",
              semi: "Trap! Never square here — just multiply b×h for each triangle: 45/60 = 3:4.",
              en: "Do not square! Multiply b×h: 45/60 simplifies to 3 : 4.",
            },
          },
          {
            id: "c",
            label: "9 : 10",
            correct: false,
            feedback: {
              mr: "उंची 5 आणि 6 वेगवेगळ्या आहेत! दोन्ही गुणाकार घ्या: (9×5)/(10×6).",
              semi: "Heights 5 and 6 are NOT equal, so include them: (9×5)/(10×6) = 3:4.",
              en: "Heights differ (5 vs 6), so use (9×5)/(10×6) = 3 : 4.",
            },
          },
        ],
      },
    },
    {
      id: "geom1-p2",
      pageNumber: 2,
      topicShort: "BPT & Converse",
      bookRef: "pp. 7–8, 12–13 • Theorem Proof + PS 1.2",
      tag: {
        mr: "पान २ • प्रमाणाचे मूलभूत प्रमेय (BPT) व व्यत्यास",
        semi: "Page 2 • Basic Proportionality Theorem (BPT) & Converse",
        en: "Page 2 • BPT Proof & Converse of BPT",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia reading BPT construction seg PC and seg BQ",
      cutoutSide: "right",
      caption: {
        mr: "प्रमाणाचे मूलभूत प्रमेय (BPT): त्रिकोणाच्या एका बाजूला समांतर असणारी रेषा इतर दोन बाजूंना भिन्न बिंदूंत छेदत असेल, तर ती त्या बाजूंना एकाच प्रमाणात (AP/PB = AQ/QC) विभागते! आणि गुणोत्तरे समान असतील तर रेषा समांतर (व्यत्यास)!",
        semi: "BPT (Board 3/4-mark favourite theorem!): If line l ∥ side BC cuts AB at P and AC at Q, then AP/PB = AQ/QC. Conversely, if AP/PB = AQ/QC, then line l ∥ side BC!",
        en: "BPT: A line parallel to one side divides the other two sides in the same ratio (AP/PB = AQ/QC). Converse: Equal part ratios prove lines parallel!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "BPT सिद्ध करताना रचना (Construction) म्हणून आपण रेख PC व रेख BQ का काढतो? याचा मघाच्या क्षेत्रफळ गुणोत्तराशी काय संबंध?",
            semi: "Why does BPT's proof (p. 7) draw seg PC and seg BQ? How does Page 1's area ratio prove BPT?",
            en: "Why does BPT's textbook proof draw diagonals seg PC and seg BQ?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "अफलातून लिंक! रेख PC व BQ काढताच △PQB आणि △PQC तयार होतात — दोघांचा पाया PQ सामाईक व PQ ∥ BC म्हणून उंची समान ⇒ A(△PQB) = A(△PQC)! मग डाव्या-उजव्या गुणोत्तराची बरोबरी थेट AP/PB = AQ/QC देते!",
            semi: "Brilliant connection! Drawing PC & BQ creates △PQB and △PQC sharing base PQ between parallel lines PQ ∥ BC, so A(△PQB) = A(△PQC)! Equating A(△APQ)/A(△PQB) and A(△APQ)/A(△PQC) immediately proves AP/PB = AQ/QC!",
            en: "Drawing PC & BQ gives △PQB and △PQC on common base PQ between PQ ∥ BC, making their areas equal — equating ratios finishes the proof!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १२ उदाहरण (१) • BPT वापरून अज्ञात लांबी AE काढणे",
          semi: "Textbook p. 12 Ex (1) • Solving Directly with BPT",
          en: "Textbook p. 12 Ex (1) • Applying Basic Proportionality Theorem",
        },
        steps: [
          {
            hint: {
              mr: "△ABC मध्ये DE ∥ BC दिलेले आहे (AD = 1.8, DB = 5.4, EC = 7.2 सेमी), BPT लावा:",
              semi: "In △ABC, DE ∥ BC ⇒ parts AD/DB equal AE/EC by BPT:",
              en: "Since DE ∥ BC, write BPT proportion:",
            },
            latex: String.raw`\frac{AD}{DB} = \frac{AE}{EC} \implies \frac{1.8}{5.4} = \frac{AE}{7.2}`,
          },
          {
            hint: {
              mr: "1.8 / 5.4 = 1 / 3 असल्याने AE थेट सोपे होते:",
              semi: "Cross-multiply (or simplify 1.8 / 5.4 = 1/3 first!):",
              en: "Solve for AE:",
            },
            latex: String.raw`AE = \frac{1.8 \times 7.2}{5.4} = \frac{7.2}{3} = 2.4\text{ cm}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा (PS 1.2 Q2): व्यत्यास तपासताना कधी-कधी संपूर्ण बाजू PQ = 25 व एक भाग PM = 15 देतात! आधी MQ = 25 − 15 = 10 वजा करूनच PM/MQ = PN/NR तपासा — थेट PM/PQ वापरू नका!",
        semi: "Exam Trap (PS 1.2 Q2): Textbooks often give full side PQ = 25 instead of piece MQ! Subtract first (MQ = PQ − PM) before checking Converse of BPT, never divide PM by PQ unless comparing both as full sides!",
        en: "Exam Trap: If full length PQ and upper part PM are given, always subtract to find MQ = PQ − PM before checking AP/PB = AQ/QC!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: BPT प्रमेय स्लायडर व सरावसंच 1.2",
          semi: "Open M2 3D: Interactive BPT & PS 1.2",
          en: "Open M2 3D: BPT Proof & Set 1.2",
        },
        href: "/books/geometry/similarity/bpt-bisector/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • सरावसंच 1.2 Q2",
          semi: "Quick Check 2 • PS 1.2 Q2",
          en: "Quick Check 2 • Converse of BPT",
        },
        prompt: {
          mr: "△PQR मध्ये PM = 15, PQ = 25, PR = 20, NR = 8 (P-M-Q व P-N-R), तर रेषा NM ही बाजू RQ ला समांतर आहे का?",
          semi: "In △PQR, PM = 15, full PQ = 25, full PR = 20, NR = 8. Is line NM parallel to side RQ?",
          en: "In △PQR, PM = 15, PQ = 25, PR = 20, NR = 8. Is NM ∥ RQ?",
        },
        equationLatex: String.raw`\frac{PM}{MQ} \stackrel{?}{=} \frac{PN}{NR} \qquad (\text{Wait: } MQ = 25 - 15, \; PN = 20 - 8)`,
        options: [
          {
            id: "a",
            label: "Yes, both ratios = 3/2 (Converse of BPT)",
            correct: true,
            feedback: {
              mr: "अचूक! MQ = 10 आणि PN = 12 ⇒ PM/MQ = 15/10 = 3/2 व PN/NR = 12/8 = 3/2 ⇒ BPT व्यत्यासानुसार NM ∥ RQ!",
              semi: "Perfect! MQ = 10 & PN = 12 give PM/MQ = 15/10 = 3/2 and PN/NR = 12/8 = 3/2 ⇒ NM ∥ RQ by Converse of BPT!",
              en: "Correct! Both PM/MQ = 15/10 and PN/NR = 12/8 simplify to 3/2, proving NM ∥ RQ!",
            },
          },
          {
            id: "b",
            label: "No, because 15/25 ≠ 8/20",
            correct: false,
            feedback: {
              mr: "सापळ्यात अडकलात! 15 हा वरचा भाग (PM) आणि 8 हा खालचा भाग (NR) आहे — आधी MQ = 10 व PN = 12 काढा!",
              semi: "Trap! PM (top) & NR (bottom) are mismatched parts — subtract first: MQ = 10, PN = 12 ⇒ 15/10 = 12/8 = 3/2!",
              en: "Subtract first! MQ = 10 and PN = 12 give equal ratios 15/10 = 12/8 = 3/2.",
            },
          },
          {
            id: "c",
            label: "Yes, by Angle Bisector Theorem",
            correct: false,
            feedback: {
              mr: "येथे कोनाचा दुभाजक दिलेला नाही — समांतरता सिद्ध करण्यासाठी BPT चा व्यत्यास (Converse of BPT) लागतो!",
              semi: "Not Angle Bisector — parallel sides from equal segment ratios use the Converse of BPT!",
              en: "Equal side ratios prove parallel lines via Converse of BPT, not Angle Bisector.",
            },
          },
        ],
      },
    },
    {
      id: "geom1-p3",
      pageNumber: 3,
      topicShort: "Bisector & 3∥",
      bookRef: "pp. 8–15 • Bisector & Intercepts",
      tag: {
        mr: "पान ३ • कोनदुभाजक प्रमेय व तीन समांतर रेषांचे आंतरछेद",
        semi: "Page 3 • Angle Bisector & 3 Parallel Lines Theorems",
        en: "Page 3 • Angle Bisector & Three Parallel Lines",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur pointing to vertex matching for Angle Bisector Theorem",
      cutoutSide: "left",
      caption: {
        mr: "त्रिकोणाचा कोनदुभाजक समोरील बाजूला उरलेल्या दोन बाजूंच्या गुणोत्तरात विभागतो (AB/BC = AD/DC). तर तीन समांतर रेषांनी एका छेदिकेवर केलेल्या आंतरछेदांचे गुणोत्तर दुसऱ्या छेदिकेवरील आंतरछेदांइतकेच असते (AB/BC = PQ/QR)!",
        semi: "Angle Bisector splits the opposite side in the ratio of the TWO adjacent sides meeting at that bisected angle! And 3 parallel lines make proportional intercepts across ANY two transversals: AB/BC = PQ/QR!",
        en: "An angle bisector divides the opposite side in the ratio of the two sides forming that angle. Three parallel lines cut equal-ratio intercepts on all transversals!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "कोनदुभाजकाचे प्रमेय (p. 12 Ex 2) वापरताना त्रिकोण फिरवलेला असेल (उदा. ∠R चा दुभाजक RS), तर कोणती बाजू अंशस्थानी घ्यायची हे गोंधळते!",
            semi: "When the triangle is tilted (like ∠R bisected by RS on p. 12 Ex 2), how do we avoid mixing up PR, RQ, PS, and SQ?",
            en: "How do we pair sides without errors when the bisected vertex isn't at the top?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "मी 'हातांचा नियम' वापरतो! कोन ∠R मधून निघणाऱ्या दोन बाजू PR व RQ घ्या — तेच क्रमात समोरील बाजूच्या भागांशी (PS व SQ) जुळतात: P कडून PR/RQ = PS/SQ! P वरून सुरू केले तर उजवीकडेही P (PS) वरूनच सुरू करा!",
            semi: "Use the Anchor-Start Rule! Start from either remaining vertex, say P: side from R to P / side from R to Q (PR / RQ) MUST match segments starting from P to Q (PS / SQ)!",
            en: "Start both sides from the SAME endpoint (say P): PR/RQ = PS/SQ — both numerators touch P, both denominators touch Q!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १२ उदाहरण (२) • कोनदुभाजक प्रमेय (PS 1.2 चे प्रमुख मॉडेल)",
          semi: "Textbook p. 12 Ex (2) • Angle Bisector Anchoring Check",
          en: "Textbook p. 12 Ex (2) • Finding Segment SQ by Angle Bisector",
        },
        steps: [
          {
            hint: {
              mr: "△PQR मध्ये रेख RS हा ∠R चा दुभाजक आहे; PR = 15, RQ = 20, PS = 12 ⇒ कोनदुभाजकाचा गुणधर्म लावा:",
              semi: "Seg RS bisects ∠R ⇒ arms (PR, RQ) match segments (PS, SQ):",
              en: "Apply Angle Bisector property from bisected vertex R:",
            },
            latex: String.raw`\frac{PR}{RQ} = \frac{PS}{SQ} \implies \frac{15}{20} = \frac{12}{SQ}`,
          },
          {
            hint: {
              mr: "तिरका गुणाकार करा (15/20 = 3/4 ⇒ SQ झटपट निघतो):",
              semi: "Cross-multiply to solve for SQ:",
              en: "Solve for SQ:",
            },
            latex: String.raw`SQ = \frac{12 \times 20}{15} = 16`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 1.2 Q7 मध्ये AB ∥ CD ∥ FE असताना दोन वेगळ्या छेदिका येतात — एका छेदिकेचे वरचे/खालचे भाग (AC/CE) दुसऱ्या छेदिकेच्या त्याच दिशेतल्या भागांशी (BD/DF) जुळवा; तसेच कोनदुभाजक व्यत्यास (Q1) तपासायला दोन्ही गुणोत्तरे पूर्ण संक्षिप्त करा!",
        semi: "Exam Trap: In Angle Bisector Converse (PS 1.2 Q1), BOTH fractions must match EXACTLY after reducing; and in 3 Parallel Lines (PS 1.2 Q7), never swap top-over-bottom on one transversal with bottom-over-top on the other!",
        en: "Exam Trap: In 3 Parallel Lines, keep the same top-to-bottom order on both transversals! In PS 1.2 Q1, simplify both decimals carefully (3.5/1.5 = 7/3 vs 7/3) before concluding.",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: कोनदुभाजक व ३ समांतर रेषा (PS 1.2 सर्व ११)",
          semi: "Open M2 3D: Bisector, 3 Parallels & PS 1.2",
          en: "Open M2 3D: Bisector & Set 1.2 (11 Qs)",
        },
        href: "/books/geometry/similarity/bpt-bisector/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ३ • पान १२ कृती (३ समांतर रेषा)",
          semi: "Quick Check 3 • p. 12 Activity (3∥ Lines)",
          en: "Quick Check 3 • Three Parallel Lines Activity",
        },
        prompt: {
          mr: "रेषा AB ∥ CD ∥ EF असताना AC = 5.4, CE = 9, BD = 7.5 दिले असल्यास दुसऱ्या छेदिकेवरील आंतरछेद DF किती?",
          semi: "Given AB ∥ CD ∥ EF with AC = 5.4, CE = 9, BD = 7.5 (p. 12 Activity). Find DF!",
          en: "If AB ∥ CD ∥ EF, AC = 5.4, CE = 9 and BD = 7.5, find intercept DF.",
        },
        equationLatex: String.raw`\frac{AC}{CE} = \frac{BD}{DF} \implies \frac{5.4}{9} = \frac{7.5}{DF}`,
        options: [
          {
            id: "a",
            label: "DF = 12.5",
            correct: true,
            feedback: {
              mr: "शाब्बास! 5.4 / 9 = 0.6 = 3/5 ⇒ DF = (7.5 × 9) / 5.4 = 7.5 / 0.6 = 12.5!",
              semi: "Spot on! 5.4/9 = 0.6 ⇒ DF = 7.5 / 0.6 = 12.5 (exact p. 12 Activity answer!)",
              en: "Exact! DF = (7.5 × 9) / 5.4 = 12.5!",
            },
          },
          {
            id: "b",
            label: "DF = 4.5",
            correct: false,
            feedback: {
              mr: "उलटे झाले! CE हा AC पेक्षा मोठा (9 > 5.4) आहे, म्हणून DF हा BD पेक्षा मोठा (> 7.5) असणार!",
              semi: "Inverted ratio! Since CE (9) > AC (5.4), DF MUST be greater than BD (7.5) ⇒ DF = 12.5.",
              en: "Notice CE > AC, so DF must be larger than 7.5 (not 4.5). Check 7.5 × 9 / 5.4 = 12.5.",
            },
          },
          {
            id: "c",
            label: "DF = 11.1",
            correct: false,
            feedback: {
              mr: "बेरीज (7.5 + 3.6) नाही, तर गुणोत्तर घ्यायचे आहे: DF = 7.5 × 9 ÷ 5.4 = 12.5.",
              semi: "Don't add differences (9 − 5.4)! Parallel intercepts keep equal RATIOS, giving 12.5.",
              en: "Never subtract differences — use equal ratios: (7.5 × 9) / 5.4 = 12.5.",
            },
          },
        ],
      },
    },
    {
      id: "geom1-p4",
      pageNumber: 4,
      topicShort: "Tests & Shadows",
      bookRef: "pp. 16–21 • AA, SAS, SSS & PS 1.3 Q3",
      tag: {
        mr: "पान ४ • समरूपतेच्या कसोट्या (AA, SAS, SSS) व सावली गणित",
        semi: "Page 4 • Tests of Similarity (AA, SAS, SSS) & Sun Shadow",
        en: "Page 4 • AA, SAS & SSS Similarity Tests",
      },
      backdrop: "scene",
      sceneImage: "/comics/geom1/sun-shadow-scene.webp",
      sceneAlt: "Mayur measuring 6m shadow of 4m pole with Sia holding similar triangles sketchbook beside 8m flagpole",
      caption: {
        mr: "शाळेच्या मैदानात सकाळी १० वाजता सूर्यकिरणे समांतर कोनातून पडतात — म्हणून 4m खांब व 8m ध्वजदंडाचे समरूप काटकोन त्रिकोण (AA कसोटी) तयार होतात! दोन त्रिकोण समरूप दाखवायला सहापैकी फक्त तीन अटी पुरेशा असतात: AA (कोको), SAS (बाकोबा) किंवा SSS (बाबाबा)!",
        semi: "Morning sun rays hit both vertical poles at the exact same elevation angle ⇒ two AA-Similar Right Triangles! To prove △₁ ~ △₂ in any question, just check 3 matching parts via AA (2 angles), SAS (2 proportional sides + INCLUDED angle), or SSS (all 3 side ratios equal)!",
        en: "Parallel sunbeams form AA-similar right triangles! Proving similarity only needs 3 checks: AA (two angles), SAS (proportional arms + included angle), or SSS (all 3 ratios equal).",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "बघ सिया! 4 m खांबाची सावली 6 m भरली — दोन्ही खांब जमिनीशी 90° व सूर्यकिरणे समांतर (संगत कोन एकरूप) ⇒ कोको (AA) कसोटीने दोन्ही त्रिकोण लगेच समरूप!",
            semi: "Look Sia! 4 m pole casts a 6 m shadow. Since both poles make 90° with flat ground and sunbeams hit at equal angles, both triangles are similar by AA Test!",
            en: "Both poles stand at 90° and sun rays strike at the same angle ⇒ AA Test makes the two shadow triangles similar immediately!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मस्त! पण पान १९ उदाहरण (३) मध्ये दोन बाजू प्रमाणात असून एक कोन एकरूप दिला होता, तरी त्रिकोण समरूप नव्हते — असे का झाले?",
            semi: "Awesome! Wait — why did p. 19 Ex (3) say we CANNOT prove similarity even when two pairs of sides had equal ratio 2/3 AND ∠Z ≅ ∠P?",
            en: "Wait — why wasn't p. 19 Ex (3) similar even with equal ratios 2/3 and ∠Z ≅ ∠P?",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १९ उदाहरण (३) • SAS कसोटीचा 'समाविष्ट कोन' सापळा!",
          semi: "Textbook p. 19 Ex (3) • Why Non-Included Angle Fails SAS Test",
          en: "Textbook p. 19 Ex (3) • The Included-Angle Condition in SAS",
        },
        steps: [
          {
            hint: {
              mr: "△XYZ व △MNP मध्ये बाजूंची दोन गुणोत्तरे समान आहेत:",
              semi: "Compare the two given side ratios in △XYZ & △MNP:",
              en: "Compute both side ratios first:",
            },
            latex: String.raw`\frac{XY}{MN} = \frac{14}{21} = \frac{2}{3}, \qquad \frac{YZ}{NP} = \frac{20}{30} = \frac{2}{3}`,
          },
          {
            hint: {
              mr: "XY व YZ यांनी समाविष्ट केलेला कोन ∠Y आहे (∠Z नव्हे)! प्रश्नात ∠Z ≅ ∠P दिल्याने बाकोबा (SAS) लागू होत नाही:",
              semi: "Side pairs (XY, YZ) and (MN, NP) meet at ∠Y and ∠N — NOT ∠Z and ∠P! So NOT guaranteed similar:",
              en: "Check whether the given congruent angles sit BETWEEN those sides:",
            },
            latex: String.raw`\text{Included angles are } \angle Y \text{ and } \angle N \neq \angle Z, \angle P \implies \text{NOT similar by SAS}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: SAS म्हणजे बाजू–कोन–बाजू — एकरूप कोन त्या दोन प्रमाणातल्या बाजूंच्या मधलाच हवा! तसेच SSS/AA लिहिताना शिरोबिंदूंची एकास एक संगती (उदा. △PQR ~ △ZYX, p. 18) चुकवू नका.",
        semi: "Exam Trap: In SAS, the congruent angle MUST sit right BETWEEN the two proportional sides! Also check 1-to-1 correspondence (e.g. p. 18 SSS gives △PQR ~ △ZYX, not △XYZ!).",
        en: "Exam Trap: In SAS, verify the congruent angle is strictly included between the two ratio sides, and always write vertices in matching correspondence order!",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: समरूपतेच्या कसोट्या व सावली सिम्युलेशन (1.3)",
          semi: "Open M3 3D: AA/SAS/SSS Tests & Sun Shadow (PS 1.3)",
          en: "Open M3 3D: Similarity Tests & Set 1.3",
        },
        href: "/books/geometry/similarity/tests/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ४ • सरावसंच 1.3 Q3 (सावली)",
          semi: "Quick Check 4 • PS 1.3 Q3 (Shadow)",
          en: "Quick Check 4 • Practice Set 1.3 Q3",
        },
        prompt: {
          mr: "4 m व 8 m उंचीच्या दोन खांबांपैकी लहान खांबाची सावली 6 m पडते, तर त्याच वेळी मोठ्या खांबाची सावली किती लांबीची असेल?",
          semi: "Look at the courtyard scene: 4 m pole casts a 6 m shadow at 10 AM. How long is the 8 m pole's shadow at the same time?",
          en: "At the same time, a 4 m pole casts a 6 m shadow. Find the shadow length of the 8 m pole.",
        },
        equationLatex: String.raw`\triangle PRQ \sim \triangle ACB \implies \frac{4}{8} = \frac{6}{x}`,
        options: [
          {
            id: "a",
            label: "12 m",
            correct: true,
            feedback: {
              mr: "एकदम अचूक! खांबाची उंची दुप्पट (4 → 8 m) झाल्याने सावलीही दुप्पट (6 → 12 m) होईल!",
              semi: "Spot on! Doubling pole height (4 m → 8 m) doubles its shadow too (6 m → 12 m)!",
              en: "Exact! 4/8 = 6/x gives x = 12 m!",
            },
          },
          {
            id: "b",
            label: "10 m",
            correct: false,
            feedback: {
              mr: "चूक! येथे +4 (फरक) नाही, ×2 (गुणोत्तर) वापरायचे आहे — 6 × (8/4) = 12 m.",
              semi: "Similarity scales by MULTIPLICATION (×2), not addition (+4 m)! 6 × 2 = 12 m.",
              en: "Do not add 4 m! Multiply by scale factor 8/4 = 2 ⇒ 6 × 2 = 12 m.",
            },
          },
          {
            id: "c",
            label: "3 m",
            correct: false,
            feedback: {
              mr: "मोठ्या खांबाची सावली लहान खांबापेक्षा मोठी (> 6 m) असेल! 4/8 = 6/x सोडवा.",
              semi: "The taller 8 m pole must cast a LONGER shadow than 6 m ⇒ x = 12 m.",
              en: "Taller pole casts a longer shadow: x = (6 × 8)/4 = 12 m.",
            },
          },
        ],
      },
    },
    {
      id: "geom1-p5",
      pageNumber: 5,
      topicShort: "1.3 Proofs",
      bookRef: "pp. 20–22 • Bow-Tie, Trapezium & Q9",
      tag: {
        mr: "पान ५ • समलंब चौकोन व बटरफ्लाय (Bow-Tie) सिद्धता",
        semi: "Page 5 • Bow-Tie Diagonals, Trapezium & PS 1.3 Proofs",
        en: "Page 5 • Mastering Similarity Proofs (PS 1.3)",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur breaking down bow-tie vertically opposite triangles",
      cutoutSide: "left",
      caption: {
        mr: "सरावसंच 1.3 मध्ये दोन प्रसिद्ध आकृत्या परत परत येतात: (१) समलंब चौकोनाचे कर्ण छेदल्यावर बनणारे 'Bow-Tie' त्रिकोण — एकरूप व्युत्क्रम कोन + विरुद्ध कोनांवरून लगेच AA समरूपता! आणि (२) सामाईक कोन असलेला त्रिकोण (उदा. Q9: CA² = CB×CD)!",
        semi: "Two figure patterns solve 70% of PS 1.3: (1) Crossed diagonals between parallel sides ('Bow-Tie' — Alternate + Vertically Opposite angles give AA!), and (2) nested triangles sharing a vertex (like Q9: ∠BAC = ∠ADC ⇒ CA² = CB·CD)!",
        en: "Master two recurring PS 1.3 patterns: crossed bow-tie diagonals (AA/SAS via alternate/opposite angles) and overlapping triangles sharing one angle!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, PS 1.3 Q9 मध्ये 'CA² = CB × CD' असे वर्ग आणि गुणाकाराचे विधान सिद्ध करायला आले की नेमके कोणते दोन त्रिकोण निवडायचे?",
            semi: "In proofs like PS 1.3 Q7 (DE·BE = CE·TE) or Q9 (CA² = CB·CD), which two triangles should I pick first?",
            en: "How do we spot which two triangles to prove similar when asked to prove CA² = CB × CD?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "माझी 'डबल-लेटर ट्रिक' वापर! CA² = CB × CD चे दोन गुणोत्तर करा: CA/CD = CB/CA. आता अंश (C-A-B ⇒ △CAB) व छेद (C-D-A ⇒ △CDA) मधूनच दोन्ही त्रिकोण मिळतात — आणि दोघांत ∠C सामाईक व दिलेले कोन एकरूप (AA)!",
            semi: "Rewrite the product as a fraction: CA² = CB·CD ⇒ CA/CD = CB/CA! Read top letters (C, A, B → △CAB) and bottom letters (C, D, A → △CDA) — they already give you BOTH triangles AND vertex order!",
            en: "Convert CA² = CB·CD into CA/CD = CB/CA — the top/bottom vertices immediately reveal △CAB ~ △CDA with common ∠C!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान २० उदाहरण (५) • कर्ण छेदणारे SAS प्रमेय (2QA = QC, 2QB = QD)",
          semi: "Textbook p. 20 Ex (5) • Crossed Diagonals via SAS (CD = 2AB)",
          en: "Textbook p. 20 Ex (5) • Proving CD = 2AB Using SAS",
        },
        steps: [
          {
            hint: {
              mr: "दिलेले समीकरण गुणोत्तरात लिहून △AQB व △CQD मध्ये दोन बाजू प्रमाणात दाखवा:",
              semi: "Convert 2QA = QC and 2QB = QD into equal side ratios:",
              en: "Rewrite equations as ratios:",
            },
            latex: String.raw`\frac{QA}{QC} = \frac{1}{2}, \qquad \frac{QB}{QD} = \frac{1}{2} \implies \frac{QA}{QC} = \frac{QB}{QD}`,
          },
          {
            hint: {
              mr: "मध्ये असलेले परस्पर विरुद्ध कोन ∠AQB ≅ ∠CQD ⇒ SAS ने त्रिकोण समरूप, म्हणून AB/CD = 1/2 ⇒ CD = 2AB!",
              semi: "Included opposite angles ∠AQB ≅ ∠CQD ⇒ △AQB ~ △CQD (SAS), so CSST gives CD = 2AB:",
              en: "Apply SAS and corresponding sides (c.s.s.t.):",
            },
            latex: String.raw`\triangle AQB \sim \triangle CQD\;(\text{SAS}) \implies \frac{AB}{CD} = \frac{1}{2} \implies CD = 2AB`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 1.3 Q6 मध्ये समलंब चौकोन ABCD मध्ये AB ∥ DC दिले आहे, AD ∥ BC नाही! त्यामुळे ∠OAB ≅ ∠OCD (व्युत्क्रम कोन) हे फक्त AB व DC च्या समांतरतेवरूनच घ्या.",
        semi: "Exam Trap: In trapezium diagonals (PS 1.3 Q6, Ex 3 p. 24), always keep corresponding vertices aligned: △AOB ~ △COD (so AB matches CD, and OB matches OD — never match OB to OC!).",
        en: "Exam Trap: Write △AOB ~ △COD in exact correspondence so AB pairs with CD and OB pairs with OD before cross-multiplying!",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: सरावसंच 1.3 सर्व ९ सिद्धता व गणिते",
          semi: "Open M3 3D: All 9 Proofs of PS 1.3",
          en: "Open M3 3D: Practice Set 1.3 (9 Qs)",
        },
        href: "/books/geometry/similarity/tests/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ५ • सरावसंच 1.3 Q6",
          semi: "Quick Check 5 • PS 1.3 Q6",
          en: "Quick Check 5 • Trapezium Diagonals",
        },
        prompt: {
          mr: "समलंब □ABCD मध्ये AB ∥ DC असून कर्ण AC व BD बिंदू O मध्ये छेदतात. जर AB = 20, DC = 6, OB = 15, तर OD = किती?",
          semi: "In trapezium ABCD (AB ∥ DC), diagonals intersect at O. Given AB = 20, DC = 6, OB = 15. Find OD!",
          en: "In trapezium ABCD, AB ∥ DC, diagonals meet at O. If AB = 20, DC = 6, OB = 15, find OD.",
        },
        equationLatex: String.raw`\triangle AOB \sim \triangle COD \;(\text{AA}) \implies \frac{AB}{CD} = \frac{OB}{OD}`,
        options: [
          {
            id: "a",
            label: "OD = 4.5",
            correct: true,
            feedback: {
              mr: "बरोबर! 20 / 6 = 15 / OD ⇒ OD = (15 × 6) / 20 = 90 / 20 = 4.5!",
              semi: "Exact! 20/6 = 15/OD gives OD = 90/20 = 4.5 (PS 1.3 Q6 solved!)",
              en: "Spot on! OD = (15 × 6) / 20 = 4.5!",
            },
          },
          {
            id: "b",
            label: "OD = 50",
            correct: false,
            feedback: {
              mr: "DC लहान (6) आहे व AB मोठा (20), म्हणून OD सुद्धा OB (15) पेक्षा लहानच हवा — OD = 90/20 = 4.5!",
              semi: "Since DC (6) < AB (20), OD MUST be smaller than OB (15)! Check AB/CD = OB/OD.",
              en: "Smaller base DC = 6 means smaller segment OD < 15: OD = 90/20 = 4.5.",
            },
          },
          {
            id: "c",
            label: "OD = 5",
            correct: false,
            feedback: {
              mr: "जवळ आहात, पण 15 × 6 = 90 आणि 90 ÷ 20 = 4.5 येतो (5 नाही).",
              semi: "90 ÷ 20 is 4.5, not 5 — check that division step carefully!",
              en: "Check division: 90 / 20 = 4.5 (not 5).",
            },
          },
        ],
      },
    },
    {
      id: "geom1-p6",
      pageNumber: 6,
      topicShort: "1.4 Area Square",
      bookRef: "pp. 23–25 • s₁²/s₂² Theorem & PS 1.4",
      tag: {
        mr: "पान ६ • समरूप त्रिकोणांच्या क्षेत्रफळांचे प्रमेय (s₁²/s₂²)",
        semi: "Page 6 • Areas of Similar Triangles Theorem (1.4)",
        en: "Page 6 • Areas of Similar Triangles: Side² Ratio",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia highlighting s1 squared over s2 squared formula",
      cutoutSide: "right",
      caption: {
        mr: "दोन्ही त्रिकोण समरूप असतील (△ABC ~ △PQR), तर त्यांचा पाया व उंची दोन्ही एकाच प्रमाणात वाढतात — म्हणून क्षेत्रफळांचे गुणोत्तर संगत बाजूंच्या वर्गांच्या गुणोत्तराइतके असते: A₁/A₂ = AB²/PQ² = BC²/QR² = AC²/PR²!",
        semi: "When △ABC ~ △PQR, BOTH base (b) and altitude (h) scale by k — so their product Area scales by k × k = k²! Thus A(△ABC)/A(△PQR) = AB²/PQ² = BC²/QR² = AC²/PR²!",
        en: "In similar triangles, scaling sides by k scales both base AND height by k, multiplying Area by k² — the ratio of squares of corresponding sides!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "हे पहा सिया — सिद्धतेमध्ये (पान २३) फक्त एक जास्तीची पायरी आहे: उंचींचे गुणोत्तर AD/PS हे सुद्धा बाजूंच्या गुणोत्तराएवढे (AB/PQ = BC/QR) असते, कारण △ABD ~ △PQS (AA)! मग (BC/QR) × (BC/QR) = BC²/QR²!",
            semi: "Look at Proof 1.4 (p. 23): right sub-triangles △ABD ~ △PQS (AA) give h₁/h₂ = AD/PS = AB/PQ = BC/QR! Multiplying BC/QR × AD/PS instantly yields BC²/QR²!",
            en: "Right sub-triangles △ABD ~ △PQS make height ratio equal side ratio (BC/QR), turning (BC×AD)/(QR×PS) straight into BC²/QR²!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मग सर्व विद्यार्थी ज्यात चुकतात तो फरक स्पष्ट झाला: फक्त उंची समान (1.1) असेल तर 'पायांची पहिली घात' (b₁/b₂), आणि त्रिकोण समरूप (1.4) असतील तर 'बाजूंचा वर्ग' (s₁²/s₂²)!",
            semi: "Now the #1 Board distinction is crystal clear: Equal height (1.1) → b₁/b₂ (power 1). Similar triangles (1.4) → s₁²/s₂² (SQUARED)!",
            en: "Crystal clear! Equal heights (1.1) uses linear b₁/b₂, while Similar triangles (1.4) uses squared s₁²/s₂²!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान २५ सरावसंच 1.4 Q4 • तिरक्या गुणांकाचे गणित (9·A(△PQR) = 16·A(△LMN))",
          semi: "Textbook PS 1.4 Q4 • The Cross-Coefficient Switch Trap",
          en: "Textbook PS 1.4 Q4 • Solving 9·A(△PQR) = 16·A(△LMN)",
        },
        steps: [
          {
            hint: {
              mr: "प्रथम गुणोत्तर व्यवस्थित तयार करा — A(△LMN) खाली A(△PQR) घ्या (म्हणजे 9/16 मिळते, 16/9 नाही!):",
              semi: "Rearrange 9·A(△PQR) = 16·A(△LMN) carefully into A(△LMN) / A(△PQR):",
              en: "Rewrite equation as an area ratio first:",
            },
            latex: String.raw`\frac{A(\triangle LMN)}{A(\triangle PQR)} = \frac{9}{16}`,
          },
          {
            hint: {
              mr: "△LMN ~ △PQR असल्याने प्रमेय 1.4 लावून QR = 20 ठेवा व वर्गमूळ घ्या:",
              semi: "Apply Areas of Similar Triangles Theorem (s₁²/s₂²) and take square roots (QR = 20):",
              en: "Set equal to MN²/QR² and take square roots:",
            },
            latex: String.raw`\frac{MN^2}{QR^2} = \frac{9}{16} \implies \frac{MN}{20} = \frac{3}{4} \implies MN = \frac{3 \times 20}{4} = 15`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 1.4 Q4 मध्ये 9·A(PQR) = 16·A(LMN) पाहून घाईत A(LMN)/A(PQR) = 16/9 घेऊ नका — याने QR पेक्षा MN मोठा (26.67) निघेल, जे उलट आहे! तसेच क्षेत्रफळावरून बाजू काढताना शेवटी वर्गमूळ (Square Root) घ्यायला विसरू नका!",
        semi: "Exam Trap: In equations like 9·A(△PQR) = 16·A(△LMN), whichever triangle has the LARGER coefficient (16) actually has the SMALLER area! Also never forget the square root step when finding a side from areas!",
        en: "Exam Trap: Larger coefficient means smaller area (A(LMN)/A(PQR) = 9/16, NOT 16/9), and always take square roots when going from areas back to sides!",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: समरूप क्षेत्रफळ वर्ग (s₁²/s₂²) व संकीर्ण १",
          semi: "Open M4 3D: s₁²/s₂² Visualizer & PS 1.4",
          en: "Open M4 3D: Similar Areas & Set 1.4",
        },
        href: "/books/geometry/similarity/similar-areas-set1/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ६ • सरावसंच 1.4 Q6",
          semi: "Quick Check 6 • PS 1.4 Q6",
          en: "Quick Check 6 • Equilateral Similar Area Ratio",
        },
        prompt: {
          mr: "△ABC व △DEF हे दोन्ही समभुज त्रिकोण आहेत. जर A(△ABC) : A(△DEF) = 1 : 2 आणि AB = 4, तर DE = किती?",
          semi: "△ABC and △DEF are equilateral triangles with A(△ABC) : A(△DEF) = 1 : 2 and AB = 4. Find DE!",
          en: "Equilateral △ABC ~ △DEF with area ratio 1 : 2 and AB = 4. Find DE.",
        },
        equationLatex: String.raw`\frac{A(\triangle ABC)}{A(\triangle DEF)} = \frac{AB^2}{DE^2} \implies \frac{1}{2} = \frac{4^2}{DE^2}`,
        options: [
          {
            id: "a",
            label: "DE = 4√2",
            correct: true,
            feedback: {
              mr: "उत्कृष्ट! DE² = 16 × 2 = 32 ⇒ वर्गमूळ घेता DE = √(16×2) = 4√2!",
              semi: "Spot on! DE² = 32 gives DE = 4√2 (also Problem Set 1 Q1(4) MCQ!)",
              en: "Exact! DE² = 32, so taking square roots yields DE = 4√2!",
            },
          },
          {
            id: "b",
            label: "DE = 8",
            correct: false,
            feedback: {
              mr: "अरेरे! 8²/4² = 64/16 = 4 पट होईल (दुप्पट नाही). क्षेत्रफळ दुप्पट म्हणजे बाजू √2 पट ⇒ 4√2!",
              semi: "If DE were 8, area ratio would be 4:1 (2²)! Since area doubles (×2), side scales by √2 ⇒ 4√2.",
              en: "DE = 8 would make area 4×! For 2× area, multiply side 4 by √2 → 4√2.",
            },
          },
          {
            id: "c",
            label: "DE = 2√2",
            correct: false,
            feedback: {
              mr: "△DEF चे क्षेत्रफळ △ABC च्या दुप्पट (2 पट) आहे, म्हणून DE ही बाजू AB (4) पेक्षा मोठी हवी!",
              semi: "△DEF is BIGGER (ratio 1:2), so DE must be larger than 4 (4√2, not 2√2).",
              en: "Since A(△DEF) is twice A(△ABC), DE > AB ⇒ DE = 4√2.",
            },
          },
        ],
      },
    },
    {
      id: "geom1-p7",
      pageNumber: 7,
      topicShort: "Problem Set 1",
      bookRef: "pp. 25–29 • Trapezium Cut & Q6, Q12, Q13★",
      tag: {
        mr: "पान ७ • सरावसंच 1.4 Q7 व संकीर्ण १ स्टार प्रश्न (Q6, Q12, Q13★)",
        semi: "Page 7 • Problem Set 1 Board Stars (Q6, Q12, Q13★)",
        en: "Page 7 • Problem Set 1 High-Value Exam Patterns",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur solving Problem Set 1 multi-step activities",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia reviewing PS 1 trapezium subtraction and componendo",
      caption: {
        mr: "बोर्ड परीक्षेतील ३ व ४ मार्कांचे मोठे प्रश्न (PS 1.4 Q7, PS 1 Q8, Q12, Q13★) एकाच वेळी दोन संकल्पना एकत्र करतात: भाग + संपूर्ण बाजू (योग क्रिया / Addition) करून मोठ्या त्रिकोणाचा भाग शोधायचा, आणि शेवटी समलंब चौकोनाचे क्षेत्रफळ = मोठा त्रिकोण − लहान त्रिकोण!",
        semi: "High-scoring 3–4 mark Board problems (PS 1.4 Q7, PS 1 Q12 Componendo & Q13★) combine two ideas: sum adjacent parts to get the FULL triangle side (e.g., DF = DP + PF = 3x), scale area by s₁²/s₂², and subtract for the trapezium!",
        en: "Top Board 3–4 mark problems add segment parts to find the full triangle's side first, apply s₁²/s₂², then subtract small triangle area from big triangle area!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "संकीर्ण १ मधील Q12 (2AX = 3BX, XY = 9) मध्ये सगळे मुले XY∥AC पाहून BPT लावतात — पण आपल्याला समांतर बाजू XY व AC हव्या आहेत, छेदले जाणारे भाग नाहीत!",
            semi: "Look at Problem Set 1 Q12 (p. 29): 2AX = 3BX, XY ∥ AC, XY = 9. Why can't BPT find AC directly, and why does the textbook use Componendo?",
            en: "Why do we need Componendo + Similar Triangles (instead of BPT) to find parallel base AC in PS 1 Q12?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "बरोब्बर! BPT फक्त कडेच्या बाजूंवर (AX/XB = CY/YB) चालते — समांतर पाया AC काढण्यासाठी दोन समरूप त्रिकोण △BCA ~ △BYX (AA) हवेत! म्हणून आधी योग क्रियेने AB/BX = (3+2)/2 = 5/2 काढायचे, मग AC/9 = 5/2 ⇒ AC = 22.5!",
            semi: "Sharp! BPT never touches the parallel bases XY & AC! For bases, use △BCA ~ △BYX (AA) with FULL side BA over BX: Componendo turns AX/BX = 3/2 into AB/BX = (3+2)/2 = 5/2 ⇒ AC = 9 × 2.5 = 22.5!",
            en: "BPT ignores parallel bases! Use Componendo to convert AX/BX = 3/2 into AB/BX = 5/2, then △BCA ~ △BYX gives AC = 9 × 5/2 = 22.5!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान २५ सरावसंच 1.4 Q7 कृती • समलंब चौकोन □DPQE चे क्षेत्रफळ",
          semi: "Textbook p. 25 PS 1.4 Q7 • Finding Trapezium □DPQE by Subtraction",
          en: "Textbook p. 25 PS 1.4 Q7 • Triangle-Minus-Triangle Trapezium Method",
        },
        steps: [
          {
            hint: {
              mr: "DP = x व PF = 2DP = 2x माना, तर संपूर्ण बाजू DF = x + 2x = 3x; आणि PQ ∥ DE ⇒ △FDE ~ △FPQ (AA):",
              semi: "Let DP = x, so PF = 2x and FULL side DF = x + 2x = 3x. Since △FDE ~ △FPQ (AA):",
              en: "Find full side DF = 3x and apply s₁²/s₂²:",
            },
            latex: String.raw`\frac{A(\triangle FDE)}{A(\triangle FPQ)} = \frac{DF^2}{PF^2} = \frac{(3x)^2}{(2x)^2} = \frac{9}{4}`,
          },
          {
            hint: {
              mr: "A(△FPQ) = 20 वापरून मोठ्या त्रिकोणाचे क्षेत्रफळ काढा, व त्यातून 20 वजा करा:",
              semi: "Find big A(△FDE) from 20, then subtract small A(△FPQ) to leave trapezium DPQE:",
              en: "Compute big triangle area and subtract:",
            },
            latex: String.raw`\begin{gathered} A(\triangle FDE) = \frac{9}{4}\times 20 = 45 \\ A(\square DPQE) = 45 - 20 = 25\text{ sq.units} \end{gathered}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 1.4 Q7 मध्ये बहुतेक मुले 9/4 ऐवजी (2/1)² किंवा 45 उत्तर लिहून थांबतात! प्रश्न नेहमी पूर्ण वाचा — विचारलेले क्षेत्रफळ A(□DPQE) काढण्यासाठी 45 − 20 = 25 ही शेवटची वजाबाकी अनिवार्य आहे!",
        semi: "Exam Trap: Two common errors in PS 1.4 Q7 — (1) forgetting DF = 3x (using DP = x instead of DF), and (2) stopping at A(△FDE) = 45 instead of subtracting 20 to get trapezium A(□DPQE) = 25!",
        en: "Exam Trap: Don't use DP = x as the side of △FDE (full side is DF = 3x), and never stop at 45 — subtract A(△FPQ) = 20 to get □DPQE = 25!",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: संकीर्ण १ सर्व प्रश्न (Q1–Q13★) पहा",
          semi: "Open M4 3D: Complete Problem Set 1 (Q1–13★)",
          en: "Open M4 3D: Problem Set 1 Full Archive",
        },
        href: "/books/geometry/similarity/similar-areas-set1/",
      },
      mission: {
        badge: {
          mr: "फायनल चेक • संकीर्ण १ Q6",
          semi: "Final Check • Problem Set 1 Q6",
          en: "Final Check • Problem Set 1 Q6",
        },
        prompt: {
          mr: "△MNT ~ △QRS. बिंदू T मधून काढलेल्या शिरोलंबाची लांबी 5 व बिंदू S मधून काढलेल्या शिरोलंबाची लांबी 9 आहे, तर A(△MNT) : A(△QRS) किती?",
          semi: "△MNT ~ △QRS. Altitude from T is 5 and altitude from S is 9 (PS 1 Q6). Find A(△MNT) / A(△QRS)!",
          en: "△MNT ~ △QRS with corresponding altitudes 5 and 9. Find A(△MNT) : A(△QRS).",
        },
        equationLatex: String.raw`\frac{A(\triangle MNT)}{A(\triangle QRS)} = \frac{h_1^2}{h_2^2} = \frac{5^2}{9^2} = \;?`,
        options: [
          {
            id: "a",
            label: "25 / 81",
            correct: true,
            feedback: {
              mr: "अचूक! समरूप त्रिकोणांच्या संगत शिरोलंबांचे गुणोत्तर बाजूंच्या प्रमाणात (5/9) असते ⇒ क्षेत्रफळाचे गुणोत्तर = 5²/9² = 25/81!",
              semi: "Brilliant! Corresponding altitudes share the exact side scale k = 5/9, so area ratio = k² = 25/81!",
              en: "Exact! Area ratio of similar triangles equals the square of corresponding altitudes: 5²/9² = 25/81!",
            },
          },
          {
            id: "b",
            label: "5 / 9",
            correct: false,
            feedback: {
              mr: "समरूपतेत पाया व उंची दोन्ही 5/9 पटीत असतात! त्यामुळे क्षेत्रफळ (5/9) × (5/9) = 25/81 होईल.",
              semi: "Both base AND height scale by 5/9 in similar triangles, so multiply: (5/9)² = 25/81!",
              en: "Because triangles are SIMILAR, both base and altitude scale by 5/9 ⇒ (5/9)² = 25/81!",
            },
          },
          {
            id: "c",
            label: "81 / 25",
            correct: false,
            feedback: {
              mr: "क्रम पहा! आधी A(△MNT) विचारले आहे (ज्याचा शिरोलंब 5 आहे) ⇒ 25/81.",
              semi: "Watch the order: △MNT (altitude 5) is in the numerator ⇒ 25/81, not 81/25!",
              en: "△MNT comes first (altitude 5), so numerator is 25: 25/81.",
            },
          },
        ],
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "दोन त्रिकोणांचा सामाईक शिरोबिंदू / समांतर रेषा (1.1)",
        semi: "Common vertex, shared base, or parallel lines (1.1)",
        en: "Shared vertex, base, or parallel lines (1.1)",
      },
      method: {
        mr: "h समान ⇒ b₁/b₂; b समान ⇒ h₁/h₂ → M1 3D",
        semi: "Equal h ⇒ b₁/b₂; Equal b ⇒ h₁/h₂ → M1 3D",
        en: "Areas proportional to base or height → M1",
      },
      href: "/books/geometry/similarity/areas-ratio/",
    },
    {
      situation: {
        mr: "त्रिकोणात समांतर रेषा (DE ∥ BC), कोनदुभाजक किंवा ३∥ (1.2)",
        semi: "Parallel segment, Angle Bisector, or 3∥ lines (1.2)",
        en: "Parallel Cut, Angle Bisector & 3 Parallels (1.2)",
      },
      method: {
        mr: "BPT / कोनदुभाजक / अंतरछेद गुणोत्तर → M2 3D",
        semi: "BPT (AP/PB=AQ/QC), Bisector, 3∥ → M2 3D",
        en: "Use BPT, Converse, Bisector or 3∥ → M2",
      },
      href: "/books/geometry/similarity/bpt-bisector/",
    },
    {
      situation: {
        mr: "दोन त्रिकोण समरूप दाखवणे, सावली व कर्ण सिद्धता (1.3)",
        semi: "Proving △₁ ~ △₂, Shadows, Bow-Tie & CA²=CB·CD (1.3)",
        en: "AA/SAS/SSS Tests, Shadows & Proofs (1.3)",
      },
      method: {
        mr: "AA / SAS (समाविष्ट कोन) / SSS संगती → M3 3D",
        semi: "Match correspondence via AA, SAS, SSS → M3",
        en: "Check vertex order + AA/SAS/SSS → M3",
      },
      href: "/books/geometry/similarity/tests/",
    },
    {
      situation: {
        mr: "समरूप त्रिकोणांवरून क्षेत्रफळ/बाजू किंवा समलंब चौकोन (1.4)",
        semi: "Area or side ratio when △₁ ~ △₂, Trapezium cut (1.4)",
        en: "Areas of Similar Triangles & Problem Set 1 (1.4)",
      },
      method: {
        mr: "s₁²/s₂² (समरूप) वापरून समलंब = मोठा − लहान → M4",
        semi: "Use s₁²/s₂² (and full side − small Δ) → M4",
        en: "Apply s₁²/s₂² & subtract for trapezium → M4",
      },
      href: "/books/geometry/similarity/similar-areas-set1/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: क्षेत्रफळ गुणोत्तर (1.1)",
        semi: "M1: Area Ratios 3D (1.1)",
        en: "M1: Area Ratios 3D",
      },
      href: "/books/geometry/similarity/areas-ratio/",
      primary: true,
    },
    {
      label: {
        mr: "M2: BPT व कोनदुभाजक 3D",
        semi: "M2: BPT & Bisector 3D",
        en: "M2: BPT & Bisector",
      },
      href: "/books/geometry/similarity/bpt-bisector/",
    },
    {
      label: {
        mr: "M3: कसोट्या व 1.3 सिद्धता",
        semi: "M3: Tests & PS 1.3 3D",
        en: "M3: Tests & PS 1.3",
      },
      href: "/books/geometry/similarity/tests/",
    },
    {
      label: {
        mr: "M4: s₁²/s₂² व संकीर्ण १",
        semi: "M4: s₁²/s₂² & Set 1",
        en: "M4: Areas & Set 1",
      },
      href: "/books/geometry/similarity/similar-areas-set1/",
    },
  ],
};
