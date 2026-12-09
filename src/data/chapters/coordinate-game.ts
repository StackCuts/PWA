import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const CH5_GAME_DECK: ChapterGameDeck = {
  chapterId: "coordinate",
  chapterTitle: {
    mr: "प्रकरण ५: निर्देशक भूमिती चॅलेंज",
    semi: "Ch. 5: Co-ordinate Arena",
    en: "Ch. 5: Co-ordinate Arena",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत अंतराचे सूत्र, मध्यबिंदू, मध्यगासंपात आणि चढ काढा!",
    semi: "60s Speed Sprint: Distance, Midpoint, Centroid & Line Slopes!",
    en: "Beat the 60s clock on Distance, Section Ratio & Slope Formulas!",
  },
  matchSubtitle: {
    mr: "निर्देशक भूमितीचे नियम व अचूक सूत्रे यांच्या ३ राउंडमध्ये जोड्या जुळवा.",
    semi: "Match Co-ordinate Cases to Exact Formulas across 3 Rounds.",
    en: "Pair Geometric Rules & Exact Formulas across 3 Rounds.",
  },
  sprintCards: [
    {
      id: "ch5-sp1",
      prompt: {
        mr: "(-3, 4) या बिंदूचे आरंभबिंदू O(0, 0) पासून अंतर किती?",
        semi: "Distance of point (-3, 4) from Origin O(0, 0) =",
        en: "Distance of (-3, 4) from the origin O(0, 0):",
      },
      promptLatex: "d = \\sqrt{(-3)^2 + 4^2}",
      options: [
        { label: "7", correct: false },
        { label: "5", correct: true },
        { label: "25", correct: false },
        { label: "1", correct: false },
      ],
      hint: {
        mr: "√(9 + 16) = √25 = 5!",
        semi: "√(9 + 16) = √25 = 5!",
        en: "Distance from origin O(0, 0) = √(9 + 16) = √25 = 5.",
      },
    },
    {
      id: "ch5-sp2",
      prompt: {
        mr: "X-अक्षावरील बिंदूंचे निर्देशक कोणत्या स्वरूपात असतात?",
        semi: "Every point on the X-axis has coordinates of the form:",
        en: "Standard coordinates of any point on the X-axis:",
      },
      options: [
        { label: "(0, y)", correct: false },
        { label: "(x, 0)", correct: true },
        { label: "(x, y)", correct: false },
        { label: "(1, 1)", correct: false },
      ],
      hint: {
        mr: "X-अक्षावर y-निर्देशक नेहमी 0 असतो ⇒ (x, 0)!",
        semi: "On X-axis, y-coordinate is ALWAYS 0 ⇒ (x, 0)!",
        en: "Every point on the X-axis has y-coordinate = 0 ⇒ (x, 0).",
      },
    },
    {
      id: "ch5-sp3",
      prompt: {
        mr: "(0, 6) आणि (12, 20) ला जोडणाऱ्या रेषाखंडाच्या मध्यबिंदूचे निर्देशक?",
        semi: "Midpoint of segment joining (0, 6) and (12, 20):",
        en: "Find midpoint of seg joining (0, 6) and (12, 20):",
      },
      promptLatex: "\\left(\\frac{0+12}{2},\\; \\frac{6+20}{2}\\right)",
      options: [
        { label: "(6, 13)", correct: true },
        { label: "(12, 26)", correct: false },
        { label: "(6, 14)", correct: false },
        { label: "(3, 7)", correct: false },
      ],
      hint: {
        mr: "(0+12)/2 = 6 आणि (6+20)/2 = 13!",
        semi: "Average x = 6, Average y = 13 ⇒ (6, 13)!",
        en: "Midpoint = ((0+12)/2, (6+20)/2) = (6, 13).",
      },
    },
    {
      id: "ch5-sp4",
      prompt: {
        mr: "जर X-अक्षाच्या धन दिशेशी रेषेने 45° चा कोन केला, तर त्या रेषेचा चढ = ?",
        semi: "Line makes angle 45° with positive X-axis ⇒ Slope =",
        en: "Slope of a line making 45° with positive X-axis:",
      },
      promptLatex: "m = \\tan 45^\\circ",
      options: [
        { label: "0", correct: false },
        { label: "√3", correct: false },
        { label: "1", correct: true },
        { label: "1 / √3", correct: false },
      ],
      hint: {
        mr: "m = tan 45° = 1!",
        semi: "Slope m = tan 45° = 1!",
        en: "Slope m = tan 45° = 1.",
      },
    },
    {
      id: "ch5-sp5",
      prompt: {
        mr: "Y-अक्षाला समांतर असणाऱ्या रेषेचा चढ किती असतो?",
        semi: "Slope of Y-axis (or any line ∥ Y-axis, θ = 90°) =",
        en: "Slope of the Y-axis / any vertical line:",
      },
      options: [
        { label: "0", correct: false },
        { label: "1", correct: false },
        { label: "ठरविता येत नाही (Undefined)", correct: true },
        { label: "-1", correct: false },
      ],
      hint: {
        mr: "Δx = 0 आल्याने छेदात 0 येतो — चढ ठरविता येत नाही!",
        semi: "Division by x₂ − x₁ = 0 is impossible ⇒ Cannot be determined!",
        en: "For vertical lines Δx = 0, and division by zero is undefined.",
      },
    },
    {
      id: "ch5-sp6",
      prompt: {
        mr: "त्रिकोणाचे शिरोबिंदू (-7, 6), (2, -2), (8, 5) असल्यास मध्यगासंपात G = ?",
        semi: "Centroid G of triangle with vertices (-7, 6), (2, -2), (8, 5):",
        en: "Centroid of vertices (-7, 6), (2, -2), (8, 5):",
      },
      promptLatex: "G = \\left(\\frac{-7+2+8}{3},\\; \\frac{6-2+5}{3}\\right)",
      options: [
        { label: "(1, 3)", correct: true },
        { label: "(3, 9)", correct: false },
        { label: "(2, 3)", correct: false },
        { label: "(1, 4)", correct: false },
      ],
      hint: {
        mr: "(-7+2+8)/3 = 3/3 = 1 आणि (6−2+5)/3 = 9/3 = 3 ⇒ (1, 3)!",
        semi: "(3/3, 9/3) = (1, 3)!",
        en: "Centroid G = ((-7+2+8)/3, (6-2+5)/3) = (1, 3).",
      },
    },
    {
      id: "ch5-sp7",
      prompt: {
        mr: "X-अक्षाच्या धन दिशेशी 30° कोन करणाऱ्या रेषेचा चढ = ?",
        semi: "PS 5 Q1(4): Angle with +X-axis = 30° → Slope =",
        en: "Line inclination 30° with positive X-axis ⇒ Slope =",
      },
      promptLatex: "m = \\tan 30^\\circ",
      options: [
        { label: "1/2", correct: false },
        { label: "√3 / 2", correct: false },
        { label: "1 / √3", correct: true },
        { label: "√3", correct: false },
      ],
      hint: {
        mr: "m = tan 30° = 1 / √3!",
        semi: "m = tan 30° = 1/√3!",
        en: "Slope m = tan 30° = 1/√3.",
      },
    },
    {
      id: "ch5-sp8",
      prompt: {
        mr: "बिंदू (5, -8) व (-7, -3) मधील अंतर किती?",
        semi: "Distance between (5, -8) and (-7, -3) =",
        en: "Find distance between (5, -8) and (-7, -3):",
      },
      options: [
        { label: "12", correct: false },
        { label: "13", correct: true },
        { label: "15", correct: false },
        { label: "5", correct: false },
      ],
      hint: {
        mr: "√((-12)² + 5²) = √169 = 13!",
        semi: "√(144 + 25) = √169 = 13!",
        en: "√((-12)² + 5²) = √(144 + 25) = √169 = 13.",
      },
    },
    {
      id: "ch5-sp9",
      prompt: {
        mr: "समांतर रेषांचे चढ परस्परांशी कसे असतात?",
        semi: "How are the slopes of two parallel non-vertical lines related?",
        en: "Slopes of two parallel lines:",
      },
      options: [
        { label: "समान असतात (Equal: m₁ = m₂)", correct: true },
        { label: "गुणाकार 1 असतो", correct: false },
        { label: "नेहमी 0 असतात", correct: false },
        { label: "विरुद्ध चिन्हाचे असतात", correct: false },
      ],
      hint: {
        mr: "समांतर रेषांचे +X अक्षाशी होणारे संगत कोन θ समान असल्याने tan θ (चढ) समान!",
        semi: "Parallel lines form equal angles θ ⇒ equal slopes m₁ = m₂!",
        en: "Parallel non-vertical lines always have equal slopes (m₁ = m₂).",
      },
    },
    {
      id: "ch5-sp10",
      prompt: {
        mr: "A(3, 8) आणि B(-9, 3) यांना जोडणाऱ्या रेषाखंडास Y-अक्ष कोणत्या गुणोत्तरात विभागतो?",
        semi: "PS 5 Q4: Y-axis divides seg joining A(3, 8) & B(-9, 3) in ratio:",
        en: "Ratio in which Y-axis divides A(3, 8) & B(-9, 3):",
      },
      promptLatex: "0 = \\frac{m(-9) + n(3)}{m+n}",
      options: [
        { label: "3 : 1", correct: false },
        { label: "1 : 3", correct: true },
        { label: "8 : 3", correct: false },
        { label: "1 : 2", correct: false },
      ],
      hint: {
        mr: "Y-अक्षावर x = 0 ⇒ -9m + 3n = 0 ⇒ m/n = 3/9 = 1/3 (1 : 3)! (टीप: पाठ्यपुस्तक पृ. १६६ वर क्रम उलटा 3 : 1 छापला आहे.)",
        semi: "-9m + 3n = 0 ⇒ m : n = 3 : 9 = 1 : 3! (Key p. 166 prints 3 : 1 in reverse order.)",
        en: "Setting x = 0 gives -9m + 3n = 0 ⇒ m : n = 3 : 9 = 1 : 3 (Textbook key p. 166 prints 3 : 1).",
      },
    },
  ],
  matchRounds: [
    {
      id: "ch5-mr1",
      title: {
        mr: "राउंड १: मूलभूत सूत्रे (Distance, Midpoint & Origin)",
        semi: "Round 1: Core Formulas (Distance, Origin & Centroid)",
        en: "Round 1: Core Co-ordinate Formulas",
      },
      pairs: [
        {
          id: "m1a",
          left: "Distance d(A, B)",
          rightLatex: "\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}",
        },
        {
          id: "m1b",
          left: "From Origin O(0,0)",
          rightLatex: "\\sqrt{x^2 + y^2}",
        },
        {
          id: "m1c",
          left: "Midpoint Formula",
          rightLatex: "\\left(\\frac{x_1+x_2}{2},\\;\\frac{y_1+y_2}{2}\\right)",
        },
        {
          id: "m1d",
          left: "Centroid G of △ABC",
          rightLatex: "\\left(\\frac{x_1+x_2+x_3}{3},\\;\\frac{y_1+y_2+y_3}{3}\\right)",
        },
      ],
    },
    {
      id: "ch5-mr2",
      title: {
        mr: "राउंड २: विभाजन व रेषेचा चढ",
        semi: "Round 2: Section Division & Line Slopes",
        en: "Round 2: Section Formula & Slope Rules",
      },
      pairs: [
        {
          id: "m2a",
          left: "Section Formula (m:n)",
          rightLatex: "\\left(\\frac{mx_2+nx_1}{m+n},\\;\\frac{my_2+ny_1}{m+n}\\right)",
        },
        {
          id: "m2b",
          left: "Slope Formula (2 pts)",
          rightLatex: "m = \\frac{y_2 - y_1}{x_2 - x_1}",
        },
        {
          id: "m2c",
          left: "Slope via Angle θ",
          rightLatex: "m = \\tan\\theta",
        },
        {
          id: "m2d",
          left: "X-axis / ∥ X-axis",
          rightLatex: "m = 0",
        },
      ],
    },
    {
      id: "ch5-mr3",
      title: {
        mr: "राउंड ३: चौकोन ओळख व अक्ष गुणधर्म",
        semi: "Round 3: Axes Points, Parallel & Quad Rules",
        en: "Round 3: Geometry Diagnostic Tests",
      },
      pairs: [
        {
          id: "m3a",
          left: "Point on Y-axis",
          rightLatex: "x = 0\\;\\;\\text{i.e.}\\;(0, y)",
        },
        {
          id: "m3b",
          left: "Line ∥ Y-axis Slope",
          rightLatex: "\\text{Not defined (}\\div 0\\text{)}",
        },
        {
          id: "m3c",
          left: "Parallel Lines l ∥ t",
          rightLatex: "\\text{Equal slopes } (m_l = m_t)",
        },
        {
          id: "m3d",
          left: "Square (Ex. 4 / Q15)",
          rightLatex: "\\text{All sides}=,\\;\\text{Diagonals}=",
        },
      ],
    },
  ],
};
