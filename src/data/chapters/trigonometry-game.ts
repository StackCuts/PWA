import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const CH6_GAME_DECK: ChapterGameDeck = {
  chapterId: "trigonometry",
  chapterTitle: {
    mr: "प्रकरण ६: त्रिकोणमिती • ६०s स्प्रिंट व सूत्र जोड्या",
    semi: "Ch. 6 Trigonometry • Values, Identities & Elevation",
    en: "Ch. 6 Trigonometry • Ratios, Identities & Angles",
  },
  sprintSubtitle: {
    mr: "सारणी मूल्ये, ३ नित्यसमानता व उन्नत कोन झटपट टेस्ट",
    semi: "Trig Table, 3 Identities & Angle Traps",
    en: "Trig Table, 3 Identities & 6.2 Speed Checks",
  },
  matchSubtitle: {
    mr: "त्रिकोणमिती गुणोत्तरे व सूत्र जोड्या लावा",
    semi: "Match Trig Values & Reciprocals",
    en: "Match Trig Ratios, Values & Identities",
  },
  sprintCards: [
    {
      id: "t-sp-1",
      prompt: {
        mr: "खालीलपैकी अचूक नित्यसमानता ओळखा:",
        semi: "Identity Complete करा:",
        en: "Complete the Pythagorean identity:",
      },
      promptLatex: "1 + \\tan^2\\theta = \\;?",
      options: [
        { label: "sec²θ", latex: "\\sec^2\\theta", correct: true },
        { label: "cosec²θ", latex: "\\operatorname{cosec}^2\\theta", correct: false },
        { label: "cos²θ", latex: "\\cos^2\\theta", correct: false },
        { label: "cot²θ", latex: "\\cot^2\\theta", correct: false },
      ],
      hint: {
        mr: "सूत्र क्र. २: 1 + tan²θ = sec²θ (आणि 1 + cot²θ = cosec²θ).",
        semi: "Identity 2: 1 + tan²θ = sec²θ.",
        en: "Identity 2: 1 + tan²θ = sec²θ.",
      },
    },
    {
      id: "t-sp-2",
      prompt: {
        mr: "सारणीनुसार sin 30° + cos 60° ची किंमत किती?",
        semi: "Value काढा:",
        en: "Find the value:",
      },
      promptLatex: "\\sin 30^\\circ + \\cos 60^\\circ = \\;?",
      options: [
        { label: "1", correct: true },
        { label: "1/2", latex: "\\frac{1}{2}", correct: false },
        { label: "√3", latex: "\\sqrt{3}", correct: false },
        { label: "0", correct: false },
      ],
      hint: {
        mr: "sin 30° = 1/2 आणि cos 60° = 1/2 ⇒ 1/2 + 1/2 = 1!",
        semi: "sin 30° = ½ आणि cos 60° = ½ ⇒ ½ + ½ = 1!",
        en: "sin 30° = 1/2 and cos 60° = 1/2 ⇒ 1/2 + 1/2 = 1.",
      },
    },
    {
      id: "t-sp-3",
      prompt: {
        mr: "व्यस्त संबंध (Reciprocal) पूर्ण करा:",
        semi: "Reciprocal Product काढा:",
        en: "Find the reciprocal product:",
      },
      promptLatex: "\\sin\\theta \\times \\operatorname{cosec}\\theta = \\;?",
      options: [
        { label: "1", correct: true },
        { label: "0", correct: false },
        { label: "tan θ", latex: "\\tan\\theta", correct: false },
        { label: "cos θ", latex: "\\cos\\theta", correct: false },
      ],
      hint: {
        mr: "cosec θ हे sin θ चे व्यस्त आहे, म्हणून गुणाकार नेहमी 1!",
        semi: "cosec θ = 1 / sin θ ⇒ Product = 1!",
        en: "sin θ × cosec θ = sin θ × (1/sin θ) = 1.",
      },
    },
    {
      id: "t-sp-4",
      prompt: {
        mr: "tan 60° चे अचूक मूल्य निवडा:",
        semi: "Trig Table value निवडा:",
        en: "Pick the exact table value:",
      },
      promptLatex: "\\tan 60^\\circ = \\;?",
      options: [
        { label: "1/√3", latex: "\\frac{1}{\\sqrt{3}}", correct: false },
        { label: "√3", latex: "\\sqrt{3}", correct: true },
        { label: "1", correct: false },
        { label: "√3/2", latex: "\\frac{\\sqrt{3}}{2}", correct: false },
      ],
      hint: {
        mr: "tan 30° = 1/√3, tan 45° = 1, आणि tan 60° = √3!",
        semi: "tan 60° = √3 (आणि tan 30° = 1/√3).",
        en: "tan 60° = √3 (whereas tan 30° = 1/√3).",
      },
    },
    {
      id: "t-sp-5",
      prompt: {
        mr: "काटकोन △ मध्ये tan θ = 3/4 असल्यास sin θ किती?",
        semi: "Pythagorean triplet (3, 4, 5) ने झटपट सांगा:",
        en: "If tan θ = 3/4 in a right triangle, find sin θ:",
      },
      promptLatex: "\\tan\\theta = \\frac{3}{4} \\implies \\sin\\theta = \\;?",
      options: [
        { label: "3/5", latex: "\\frac{3}{5}", correct: true },
        { label: "4/5", latex: "\\frac{4}{5}", correct: false },
        { label: "5/3", latex: "\\frac{5}{3}", correct: false },
        { label: "4/3", latex: "\\frac{4}{3}", correct: false },
      ],
      hint: {
        mr: "समोरची बाजू 3, लगत 4 → कर्ण = 5 ⇒ sin θ = 3/5!",
        semi: "Opp = 3, Adj = 4 ⇒ Hyp = 5 ⇒ sin θ = Opp/Hyp = 3/5.",
        en: "With (3, 4, 5) triplet, Opp = 3 and Hyp = 5 ⇒ sin θ = 3/5.",
      },
    },
    {
      id: "t-sp-6",
      prompt: {
        mr: "जर उन्नत कोन θ = 45° असेल, तर टॉवरची उंची व सावली कशी असते?",
        semi: "Elevation θ = 45° असल्यास Height व Distance मध्ये संबंध:",
        en: "If angle of elevation is 45°, height and distance are:",
      },
      promptLatex: "\\theta = 45^\\circ \\implies \\frac{\\text{Height}}{\\text{Distance}} = \\;?",
      options: [
        { label: "Equal (1:1)", correct: true },
        { label: "Double (2:1)", correct: false },
        { label: "√3 times", correct: false },
        { label: "Half (1:2)", correct: false },
      ],
      hint: {
        mr: "tan 45° = 1 असल्याने उंची = सावलीची लांबी (समद्विभुज काटकोन त्रिकोण)!",
        semi: "tan 45° = 1 ⇒ Height = Distance (1:1)!",
        en: "Since tan 45° = 1, Height = Horizontal Distance!",
      },
    },
    {
      id: "t-sp-7",
      prompt: {
        mr: "खालीलपैकी cos 30° ची किंमत कोणती?",
        semi: "cos 30° ची किंमत निवडा:",
        en: "Choose the exact value of cos 30°:",
      },
      promptLatex: "\\cos 30^\\circ = \\;?",
      options: [
        { label: "1/2", latex: "\\frac{1}{2}", correct: false },
        { label: "√3/2", latex: "\\frac{\\sqrt{3}}{2}", correct: true },
        { label: "1/√2", latex: "\\frac{1}{\\sqrt{2}}", correct: false },
        { label: "2/√3", latex: "\\frac{2}{\\sqrt{3}}", correct: false },
      ],
      hint: {
        mr: "cos 30° = sin 60° = √3 / 2.",
        semi: "cos 30° आणि sin 60° दोन्ही √3 / 2 असतात!",
        en: "cos 30° = sin 60° = √3 / 2.",
      },
    },
    {
      id: "t-sp-8",
      prompt: {
        mr: "नित्यसमानता ३ नुसार cosec²θ − cot²θ बरोबर किती?",
        semi: "Identity 3 नुसार किंमत काढा:",
        en: "Evaluate using Identity 3:",
      },
      promptLatex: "\\operatorname{cosec}^2\\theta - \\cot^2\\theta = \\;?",
      options: [
        { label: "1", correct: true },
        { label: "−1", correct: false },
        { label: "0", correct: false },
        { label: "sec²θ", latex: "\\sec^2\\theta", correct: false },
      ],
      hint: {
        mr: "1 + cot²θ = cosec²θ ⇒ cosec²θ − cot²θ = 1!",
        semi: "cosec²θ − cot²θ = 1 (आणि sec²θ − tan²θ = 1).",
        en: "From 1 + cot²θ = cosec²θ, cosec²θ − cot²θ = 1.",
      },
    },
    {
      id: "t-sp-9",
      prompt: {
        mr: "पतंगाचा दोरा किंवा शिडी (कर्ण) दिल्यास कोणते गुणोत्तर वापरतात?",
        semi: "Kite String (Hypotenuse) व Height दिल्यास कोणता ratio लावावा?",
        en: "When height (Opp) and string/ladder (Hyp) are linked, use:",
      },
      promptLatex: "\\frac{\\text{Opposite}}{\\text{Hypotenuse}} = \\;?",
      options: [
        { label: "sin θ", latex: "\\sin\\theta", correct: true },
        { label: "tan θ", latex: "\\tan\\theta", correct: false },
        { label: "cot θ", latex: "\\cot\\theta", correct: false },
        { label: "sec θ", latex: "\\sec\\theta", correct: false },
      ],
      hint: {
        mr: "समोरची बाजू (Height) आणि कर्ण (String/Ladder) ⇒ sin θ = Opp / Hyp!",
        semi: "Height (Opp) आणि String (Hyp) साठी नेहमी sin θ वापरा!",
        en: "Opposite / Hypotenuse = sin θ!",
      },
    },
    {
      id: "t-sp-10",
      prompt: {
        mr: "अवनत कोन (Depression) वरच्या समांतर रेषेशी खालचा कोन कशाने समान असतो?",
        semi: "Angle of Depression खालच्या angle शी समान का असतो?",
        en: "Horizontal top line & ground are parallel, so depression angle equals bottom angle by:",
      },
      promptLatex: "AM \\parallel BC \\implies \\angle MAC = \\angle ACB",
      options: [
        { label: "Alternate ∠", correct: true },
        { label: "Opposite ∠", correct: false },
        { label: "90° Property", correct: false },
        { label: "Tangent Theorem", correct: false },
      ],
      hint: {
        mr: "समांतर रेषांमुळे होणारे 'व्युत्क्रम कोन' (Alternate Interior Angles) समान असतात!",
        semi: "Alternate Interior Angles (व्युत्क्रम कोन) मुळे ∠MAC = ∠ACB = θ!",
        en: "Alternate Interior Angles formed by parallel lines are congruent.",
      },
    },
    {
      id: "t-sp-11",
      prompt: {
        mr: "sin²45° + cos²45° ची किंमत किती?",
        semi: "नित्यसमानता १ ने १ सेकंदात उत्तर सांगा:",
        en: "Evaluate in 1 second:",
      },
      promptLatex: "\\sin^2 45^\\circ + \\cos^2 45^\\circ = \\;?",
      options: [
        { label: "1", correct: true },
        { label: "1/2", latex: "\\frac{1}{2}", correct: false },
        { label: "2", correct: false },
        { label: "√2", latex: "\\sqrt{2}", correct: false },
      ],
      hint: {
        mr: "कोणत्याही कोनासाठी sin²θ + cos²θ = 1 असते!",
        semi: "θ कोणताही असो, sin²θ + cos²θ = 1!",
        en: "sin²θ + cos²θ = 1 holds for every angle θ.",
      },
    },
    {
      id: "t-sp-12",
      prompt: {
        mr: "sec 60° ची किंमत किती? (cos 60° = 1/2)",
        semi: "cos 60° चे reciprocal निवडा:",
        en: "Find the value of sec 60°:",
      },
      promptLatex: "\\sec 60^\\circ = \\frac{1}{\\cos 60^\\circ} = \\;?",
      options: [
        { label: "2", correct: true },
        { label: "1/2", latex: "\\frac{1}{2}", correct: false },
        { label: "√2", latex: "\\sqrt{2}", correct: false },
        { label: "2/√3", latex: "\\frac{2}{\\sqrt{3}}", correct: false },
      ],
      hint: {
        mr: "cos 60° = 1/2 ⇒ sec 60° = 2/1 = 2!",
        semi: "cos 60° = 1/2, म्हणून sec 60° = 2!",
        en: "Since cos 60° = 1/2, sec 60° = 2.",
      },
    },
  ],
  matchRounds: [
    {
      id: "trig-r1",
      title: {
        mr: "फेरी १: कोन मूल्ये (0°–90°)",
        semi: "Round 1: Trig Table Values",
        en: "Round 1: Standard Trig Values",
      },
      pairs: [
        { id: "tr1-a", left: "\\sin 30^\\circ", leftIsLatex: true, rightLatex: "\\frac{1}{2}" },
        { id: "tr1-b", left: "\\tan 60^\\circ", leftIsLatex: true, rightLatex: "\\sqrt{3}" },
        { id: "tr1-c", left: "\\cos 45^\\circ", leftIsLatex: true, rightLatex: "\\frac{1}{\\sqrt{2}}" },
        { id: "tr1-d", left: "\\sin 90^\\circ", leftIsLatex: true, rightLatex: "1" },
      ],
    },
    {
      id: "trig-r2",
      title: {
        mr: "फेरी २: गुणोत्तरे व व्यस्त संबंध",
        semi: "Round 2: Reciprocals & Ratios",
        en: "Round 2: Reciprocals & Quotient Rules",
      },
      pairs: [
        { id: "tr2-a", left: "\\tan\\theta", leftIsLatex: true, rightLatex: "\\frac{\\sin\\theta}{\\cos\\theta}" },
        { id: "tr2-b", left: "\\cot\\theta", leftIsLatex: true, rightLatex: "\\frac{\\cos\\theta}{\\sin\\theta}" },
        { id: "tr2-c", left: "\\sec\\theta", leftIsLatex: true, rightLatex: "\\frac{1}{\\cos\\theta}" },
        { id: "tr2-d", left: "\\operatorname{cosec}\\theta", leftIsLatex: true, rightLatex: "\\frac{1}{\\sin\\theta}" },
      ],
    },
    {
      id: "trig-r3",
      title: {
        mr: "फेरी ३: ३ नित्यसमानता व सराव 6.1",
        semi: "Round 3: Fundamental Identities",
        en: "Round 3: Pythagorean Identities",
      },
      pairs: [
        { id: "tr3-a", left: "\\sin^2\\theta + \\cos^2\\theta", leftIsLatex: true, rightLatex: "1" },
        { id: "tr3-b", left: "1 + \\tan^2\\theta", leftIsLatex: true, rightLatex: "\\sec^2\\theta" },
        { id: "tr3-c", left: "1 + \\cot^2\\theta", leftIsLatex: true, rightLatex: "\\operatorname{cosec}^2\\theta" },
        { id: "tr3-d", left: "\\sec^2\\theta - \\tan^2\\theta", leftIsLatex: true, rightLatex: "1" },
      ],
    },
  ],
};
