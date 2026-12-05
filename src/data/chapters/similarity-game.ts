import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const CH1_GAME_DECK: ChapterGameDeck = {
  chapterId: "similarity",
  chapterTitle: {
    mr: "प्रकरण १: समरूपता • ६०s स्प्रिंट व सूत्र जोड्या",
    semi: "Ch. 1 Similarity • Areas, BPT, Tests & s₁²/s₂²",
    en: "Ch. 1 Similarity • Areas, BPT, Tests & Squares",
  },
  sprintSubtitle: {
    mr: "पाया/उंची, BPT, कोनदुभाजक व समरूपतेच्या कसोट्या स्प्रिंट",
    semi: "Area Ratios, BPT, Bisector & Tests Sprint",
    en: "Area Ratios, BPT, Bisector & Similarity Tests",
  },
  matchSubtitle: {
    mr: "प्रमेय, अटी व समरूपता नियम जोड्या लावा",
    semi: "Match Theorems & Similarity Rules",
    en: "Match Similarity Theorems & Properties",
  },
  sprintCards: [
    {
      id: "s-sp-1",
      prompt: {
        mr: "दोन्ही त्रिकोणांची उंची समान असेल तर क्षेत्रफळांचे गुणोत्तर कशाच्या प्रमाणात असते?",
        semi: "Condition 1: Equal Heights असल्यास A₁ / A₂ =",
        en: "If two triangles have equal heights, ratio of their areas equals:",
      },
      promptLatex: "h_1 = h_2 \\implies \\frac{A_1}{A_2} = \\;?",
      options: [
        { label: "b₁ / b₂", latex: "\\frac{b_1}{b_2}", correct: true },
        { label: "b₁² / b₂²", latex: "\\frac{b_1^2}{b_2^2}", correct: false },
        { label: "h₁ / h₂", latex: "\\frac{h_1}{h_2}", correct: false },
        { label: "1 : 1", correct: false },
      ],
      hint: {
        mr: "समान उंचीचे त्रिकोण (समरूप नसले तरी!) पायांच्या प्रमाणात b₁ / b₂ असतात.",
        semi: "Equal Height ⇒ b₁ / b₂! (वर्ग फक्त Similar triangles साठीच असतो).",
        en: "Equal height triangles have areas proportional to bases b₁ / b₂.",
      },
    },
    {
      id: "s-sp-2",
      prompt: {
        mr: "दोन समरूप त्रिकोणांच्या संगत बाजूंचे गुणोत्तर 3 : 5 असल्यास क्षेत्रफळांचे गुणोत्तर किती?",
        semi: "Set 1.4 Q1: △ABC ~ △PQR आणि s₁ : s₂ = 3 : 5 ⇒ Area ratio?",
        en: "If ratio of corresponding sides of similar triangles is 3 : 5, ratio of areas is:",
      },
      promptLatex: "\\frac{s_1}{s_2} = \\frac{3}{5} \\implies \\frac{A_1}{A_2} = \\;?",
      options: [
        { label: "9 : 25", latex: "\\frac{9}{25}", correct: true },
        { label: "3 : 5", latex: "\\frac{3}{5}", correct: false },
        { label: "√3 : √5", latex: "\\frac{\\sqrt{3}}{\\sqrt{5}}", correct: false },
        { label: "6 : 10", latex: "\\frac{6}{10}", correct: false },
      ],
      hint: {
        mr: "समरूप त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर बाजूंच्या वर्गांच्या प्रमाणात असते: 3² : 5² = 9 : 25!",
        semi: "Similar triangles area ratio = s₁² : s₂² = 3² : 5² = 9 : 25!",
        en: "Areas of similar triangles are in ratio of squares of sides: 3² : 5² = 9 : 25.",
      },
    },
    {
      id: "s-sp-3",
      prompt: {
        mr: "△ABC मध्ये DE || BC व AD=2, DB=4, AE=3 असल्यास EC किती?",
        semi: "BPT Rapid Check: DE || BC, AD=2, DB=4, AE=3 → EC?",
        en: "In △ABC, DE || BC. If AD = 2, DB = 4, AE = 3, find EC:",
      },
      promptLatex: "\\frac{AD}{DB} = \\frac{AE}{EC} \\implies \\frac{2}{4} = \\frac{3}{EC}",
      options: [
        { label: "6", correct: true },
        { label: "1.5", correct: false },
        { label: "8", correct: false },
        { label: "5", correct: false },
      ],
      hint: {
        mr: "प्रमाणाचे मूलभूत प्रमेय (BPT): 2/4 = 3/EC ⇒ EC = 12/2 = 6!",
        semi: "By BPT: 2/4 = 3/EC ⇒ EC = 6!",
        en: "By BPT: 2/4 = 3/EC ⇒ EC = 6.",
      },
    },
    {
      id: "s-sp-4",
      prompt: {
        mr: "दोन समरूप त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर 16 : 25 असल्यास संगत बाजूंचे गुणोत्तर किती?",
        semi: "Solved Ex. 1 (Page 24): A₁ : A₂ = 16 : 25 ⇒ AB : PQ =",
        en: "If ratio of areas of two similar triangles is 16 : 25, find ratio of sides:",
      },
      promptLatex: "\\frac{A_1}{A_2} = \\frac{16}{25} \\implies \\frac{s_1}{s_2} = \\;?",
      options: [
        { label: "4 : 5", latex: "\\frac{4}{5}", correct: true },
        { label: "16 : 25", latex: "\\frac{16}{25}", correct: false },
        { label: "256 : 625", correct: false },
        { label: "2 : 5", latex: "\\frac{2}{5}", correct: false },
      ],
      hint: {
        mr: "क्षेत्रफळांचे वर्गमूळ घ्या: √16 : √25 = 4 : 5!",
        semi: "Take square roots: √(16/25) = 4/5!",
        en: "Take square roots of areas: √16 : √25 = 4 : 5.",
      },
    },
    {
      id: "s-sp-5",
      prompt: {
        mr: "△PQR मध्ये RS हा ∠R चा कोनदुभाजक असेल तर अचूक गुणोत्तर ओळखा:",
        semi: "Angle Bisector Theorem: RS bisects ∠R ⇒",
        en: "In △PQR, seg RS bisects ∠R. Which ratio is always true?",
      },
      promptLatex: "\\text{RS bisects } \\angle R \\implies \\frac{PR}{RQ} = \\;?",
      options: [
        { label: "PS / SQ", latex: "\\frac{PS}{SQ}", correct: true },
        { label: "SQ / PS", latex: "\\frac{SQ}{PS}", correct: false },
        { label: "PQ / RS", latex: "\\frac{PQ}{RS}", correct: false },
        { label: "PR² / RQ²", latex: "\\frac{PR^2}{RQ^2}", correct: false },
      ],
      hint: {
        mr: "कोनाच्या दुभाजकासमोरचे भाग: PR/RQ = PS/SQ (P जवळचा PS अंशात)!",
        semi: "P चा शेजारी भाग PS अंशात येईल: PR/RQ = PS/SQ!",
        en: "Adjacent side PR goes with segment PS: PR/RQ = PS/SQ.",
      },
    },
    {
      id: "s-sp-6",
      prompt: {
        mr: "Problem Set 1 Q1(1): जर AB/QR = BC/PR = CA/PQ, तर अचूक समरूपता संगती:",
        semi: "One-to-One Correspondence ओळखा: AB/QR = BC/PR = CA/PQ",
        en: "If AB/QR = BC/PR = CA/PQ, which similarity statement is true?",
      },
      promptLatex: "\\frac{AB}{QR} = \\frac{BC}{PR} = \\frac{CA}{PQ}",
      options: [
        { label: "△PQR ~ △CAB", correct: true },
        { label: "△PQR ~ △ABC", correct: false },
        { label: "△CBA ~ △PQR", correct: false },
        { label: "△BCA ~ △PQR", correct: false },
      ],
      hint: {
        mr: "Q↔A (PQ, QR समोर), R↔B (PR, QR कॉमन), P↔C ⇒ PQR ↔ CAB!",
        semi: "B↔R, C↔P, A↔Q ⇒ △PQR ~ △CAB!",
        en: "Since B↔R, A↔Q, C↔P, we get △PQR ~ △CAB.",
      },
    },
    {
      id: "s-sp-7",
      prompt: {
        mr: "पाया समान असलेल्या दोन त्रिकोणांच्या उंची 4 आणि 8 आहेत, तर क्षेत्रफळ गुणोत्तर:",
        semi: "Practice 1.1 Q2: Equal base AB, h₁ = 4, h₂ = 8 ⇒ A₁ : A₂ =",
        en: "Two triangles share a common base with heights 4 and 8. Ratio of areas is:",
      },
      promptLatex: "b_1 = b_2 \\implies \\frac{A_1}{A_2} = \\frac{4}{8} = \\;?",
      options: [
        { label: "1 : 2", correct: true },
        { label: "1 : 4", correct: false },
        { label: "2 : 1", correct: false },
        { label: "4 : 1", correct: false },
      ],
      hint: {
        mr: "पाया समान म्हणून उंचींच्या प्रमाणात 4 / 8 = 1 / 2!",
        semi: "Equal base ⇒ 4/8 = 1/2!",
        en: "Equal base ⇒ A₁/A₂ = 4/8 = 1/2.",
      },
    },
    {
      id: "s-sp-8",
      prompt: {
        mr: "4 मी खांबाची सावली 6 मी पडते, तर त्याच वेळी 8 मी खांबाची सावली किती?",
        semi: "Set 1.3 Q3: Pole 4m → Shadow 6m, तर Pole 8m → Shadow?",
        en: "A 4 m pole casts a 6 m shadow. At the same time, an 8 m pole casts a shadow of:",
      },
      promptLatex: "\\frac{4}{8} = \\frac{6}{x} \\implies x = \\;?",
      options: [
        { label: "12 m", correct: true },
        { label: "10 m", correct: false },
        { label: "16 m", correct: false },
        { label: "3 m", correct: false },
      ],
      hint: {
        mr: "उंची दुप्पट (4 → 8) म्हणून सावलीही दुप्पट (6 → 12 मीटर)!",
        semi: "AA test ने triangles similar ⇒ 4/8 = 6/x ⇒ x = 12 m!",
        en: "Pole height doubled (4 → 8 m), so shadow doubles (6 → 12 m).",
      },
    },
    {
      id: "s-sp-9",
      prompt: {
        mr: "एका त्रिकोणाचे दोन कोन दुसऱ्या त्रिकोणाच्या दोन कोनांशी एकरूप असतील तर कसोटी कोणती?",
        semi: "फक्त 2 angles congruent असल्यास कोणती Similarity Test लागते?",
        en: "If two angles of one triangle equal two angles of another, the test is:",
      },
      promptLatex: "\\angle A \\cong \\angle P,\\; \\angle B \\cong \\angle Q",
      options: [
        { label: "AA Test (कोको)", correct: true },
        { label: "SAS Test (बाकोबा)", correct: false },
        { label: "SSS Test (बाबाबा)", correct: false },
        { label: "SAA Test", correct: false },
      ],
      hint: {
        mr: "दोन कोन समान असल्यास तिसरा आपोआप समान होतो — कोको (AA) कसोटी!",
        semi: "AA test of similarity (कोको कसोटी)!",
        en: "AA test of similarity of triangles.",
      },
    },
    {
      id: "s-sp-10",
      prompt: {
        mr: "△ABC ~ △DEF, AB = 3 DE असल्यास हे त्रिकोण कसे आहेत?",
        semi: "Problem Set 1 Q1(3): ∠B=∠E, ∠F=∠C आणि AB = 3·DE ⇒ सत्य विधान:",
        en: "In △ABC & △DEF, ∠B=∠E, ∠F=∠C and AB = 3·DE. Then the triangles are:",
      },
      promptLatex: "\\triangle ABC \\sim \\triangle DEF \\;\\text{ and }\\; AB = 3\\,DE",
      options: [
        { label: "Similar, not congruent", correct: true },
        { label: "Congruent & similar", correct: false },
        { label: "Not similar", correct: false },
        { label: "Equal areas", correct: false },
      ],
      hint: {
        mr: "AA कसोटीने समरूप आहेत, पण AB ≠ DE म्हणून एकरूप (Congruent) नाहीत!",
        semi: "Similar आहेत (AA), पण बाजू 3 पट असल्याने Congruent नाहीत!",
        en: "Similar by AA test, but not congruent since sides are unequal (3:1).",
      },
    },
    {
      id: "s-sp-11",
      prompt: {
        mr: "तीन समांतर रेषा l || m || n वर छेदिकांचे आंतरछेद AB=8, BC=4 व PQ=12 असल्यास QR:",
        semi: "3 Parallel Lines (Set 1.2 Q7 type): AB=8, BC=4, PQ=12 ⇒ QR?",
        en: "Three parallel lines make intercepts AB=8, BC=4 on transversal 1 and PQ=12 on transversal 2. Find QR:",
      },
      promptLatex: "\\frac{AB}{BC} = \\frac{PQ}{QR} \\implies \\frac{8}{4} = \\frac{12}{QR}",
      options: [
        { label: "6", correct: true },
        { label: "24", correct: false },
        { label: "8", correct: false },
        { label: "3", correct: false },
      ],
      hint: {
        mr: "8/4 = 12/QR ⇒ 2 = 12/QR ⇒ QR = 6!",
        semi: "AB/BC = PQ/QR ⇒ 8/4 = 12/QR ⇒ QR = 6!",
        en: "AB/BC = PQ/QR ⇒ 8/4 = 12/QR ⇒ QR = 6.",
      },
    },
    {
      id: "s-sp-12",
      prompt: {
        mr: "समभुज △ABC व △DEF साठी A(△ABC):A(△DEF) = 1:2 व AB = 4 असल्यास DE:",
        semi: "Set 1.4 Q6 / Problem Set 1 Q1(4): Area ratio = 1 : 2, AB = 4 ⇒ DE = ?",
        en: "Equilateral △ABC & △DEF have A(△ABC):A(△DEF) = 1:2 and AB = 4. Find DE:",
      },
      promptLatex: "\\frac{4^2}{DE^2} = \\frac{1}{2} \\implies DE = \\;?",
      options: [
        { label: "4√2", latex: "4\\sqrt{2}", correct: true },
        { label: "2√2", latex: "2\\sqrt{2}", correct: false },
        { label: "8", correct: false },
        { label: "4", correct: false },
      ],
      hint: {
        mr: "DE² = 16 × 2 = 32 ⇒ DE = √32 = 4√2!",
        semi: "16 / DE² = 1 / 2 ⇒ DE² = 32 ⇒ DE = 4√2!",
        en: "DE² = 32 ⇒ DE = √(16×2) = 4√2.",
      },
    },
  ],
  matchRounds: [
    {
      id: "sim-r1",
      title: {
        mr: "फेरी १: क्षेत्रफळाचे गुणोत्तर नियम",
        semi: "Round 1: Area Ratio Conditions",
        en: "Round 1: Triangle Area Ratios",
      },
      pairs: [
        { id: "sr1-a", left: "General b & h", rightLatex: "\\frac{b_1 \\times h_1}{b_2 \\times h_2}" },
        { id: "sr1-b", left: "Equal Heights", rightLatex: "\\frac{b_1}{b_2}" },
        { id: "sr1-c", left: "Equal Bases", rightLatex: "\\frac{h_1}{h_2}" },
        { id: "sr1-d", left: "Both Equal (∥)", rightLatex: "1 : 1" },
      ],
    },
    {
      id: "sim-r2",
      title: {
        mr: "फेरी २: प्रमेये (BPT, Bisector, ∥)",
        semi: "Round 2: Core Similarity Theorems",
        en: "Round 2: BPT, Bisector & 3 Parallels",
      },
      pairs: [
        { id: "sr2-a", left: "BPT (PQ || BC)", rightLatex: "\\frac{AP}{PB} = \\frac{AQ}{QC}" },
        { id: "sr2-b", left: "Angle Bisector AD", rightLatex: "\\frac{AB}{AC} = \\frac{BD}{DC}" },
        { id: "sr2-c", left: "3 Parallel Lines", rightLatex: "\\frac{AB}{BC} = \\frac{PQ}{QR}" },
        { id: "sr2-d", left: "Similar Areas", rightLatex: "\\frac{s_1^2}{s_2^2}" },
      ],
    },
    {
      id: "sim-r3",
      title: {
        mr: "फेरी ३: समरूपता कसोट्या",
        semi: "Round 3: Tests & Properties",
        en: "Round 3: Similarity Tests",
      },
      pairs: [
        { id: "sr3-a", left: "2 ∠s Congruent", rightLatex: "\\text{AA Test}" },
        { id: "sr3-b", left: "2 Sides + Incl. ∠", rightLatex: "\\text{SAS Test}" },
        { id: "sr3-c", left: "3 Sides in Ratio", rightLatex: "\\text{SSS Test}" },
        { id: "sr3-d", left: "△ABC ~ △ABC", rightLatex: "\\text{Reflexivity}" },
      ],
    },
  ],
};
