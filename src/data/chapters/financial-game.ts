import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const ALG_CH4_GAME_DECK: ChapterGameDeck = {
  chapterId: "financial-planning",
  chapterTitle: {
    mr: "बीजगणित प्रकरण ४: अर्थनियोजन",
    semi: "Algebra Ch. 4: Financial Planning",
    en: "Algebra Ch. 4: Financial Planning",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत GST, GSTIN, करपात्र किंमत, लाभांश व NAV वेगाने सोडवा!",
    semi: "Sprint Through GST Slabs, Reverse GST, ITC, Dividend & NAV in 60s!",
    en: "Beat the 60s Clock on GST, Trading Chain, Shares & Mutual Funds!",
  },
  matchSubtitle: {
    mr: "अर्थनियोजन सूत्रे, कर स्लॅब व शेअर्स नियम झटकन जुळवा.",
    semi: "Match GST Rules, Share Formulae & Key Textbook Values.",
    en: "Pair Financial Planning Identities with Exact Meanings.",
  },
  sprintCards: [
    {
      id: "alg4-sp-1",
      prompt: {
        mr: "जीवनावश्यक वस्तूंवरील (उदा. अन्नधान्य, फळे, दूध) GST चा दर किती?",
        semi: "PS 4A: Rate of GST on essential commodities (food grains, milk, fruits):",
        en: "PS 4A MCQ (1): Rate of GST on essential commodities:",
      },
      options: [
        { label: "5%", correct: false },
        { label: "12%", correct: false },
        { label: "0%", correct: true },
        { label: "18%", correct: false },
      ],
      hint: {
        mr: "शून्याधारित (Nil rated) गटात सर्व जीवनावश्यक वस्तूंवर 0% GST आहे!",
        semi: "Essential items are Zero-rated (0% GST)!",
        en: "Zero-rated essential commodities attract 0% GST.",
      },
    },
    {
      id: "alg4-sp-2",
      prompt: {
        mr: "भारतात GST करप्रणाली कोणत्या तारखेपासून अमलात आली?",
        semi: "PS 4A: GST system was introduced in India from:",
        en: "PS 4A MCQ (3): GST start date in India:",
      },
      options: [
        { label: "31 Mar 2017", correct: false },
        { label: "1 Apr 2017", correct: false },
        { label: "1 Jan 2017", correct: false },
        { label: "1 Jul 2017", correct: true },
      ],
      hint: {
        mr: "1 जुलै 2017 पासून ‘एक देश, एक कर, एक बाजार’ लागू झाले.",
        semi: "GST began on 1st July 2017!",
        en: "1st July 2017.",
      },
    },
    {
      id: "alg4-sp-3",
      prompt: {
        mr: "स्टीलच्या भांड्यांवरील GST दर 18% असल्यास SGST (राज्य कर) दर किती?",
        semi: "PS 4A: If GST on stainless steel utensils is 18%, find SGST rate:",
        en: "PS 4A MCQ (4): Rate of State GST if GST is 18%:",
      },
      options: [
        { label: "18%", correct: false },
        { label: "9%", correct: true },
        { label: "36%", correct: false },
        { label: "0.9%", correct: false },
      ],
      hint: {
        mr: "CGST = SGST = GST ÷ 2 = 18% ÷ 2 = 9%.",
        semi: "State GST is always half of total GST: 18% / 2 = 9%!",
        en: "Half of 18% is 9%.",
      },
    },
    {
      id: "alg4-sp-4",
      prompt: {
        mr: "GSTIN मध्ये एकूण किती अंकाक्षरे (alpha-numerals) असतात?",
        semi: "PS 4A: Number of alpha-numerals in a dealer's GSTIN:",
        en: "PS 4A MCQ (5): Total characters in GSTIN:",
      },
      options: [
        { label: "15", correct: true },
        { label: "10", correct: false },
        { label: "16", correct: false },
        { label: "9", correct: false },
      ],
      hint: {
        mr: "2 अंकी राज्य कोड + 10 अंकाक्षरी PAN + 1 + Z + चेकसम = 15!",
        semi: "2 (State) + 10 (PAN) + 1 + Z + Checksum = 15!",
        en: "15 alpha-numerals including 10-digit PAN.",
      },
    },
    {
      id: "alg4-sp-5",
      prompt: {
        mr: "दोन GSTIN धारक व्यापाऱ्यांमधील व्यवहारास काय म्हणतात?",
        semi: "PS 4A: Sale between two GSTIN-registered dealers is termed:",
        en: "PS 4A MCQ (6): Trading between two registered dealers:",
      },
      options: [
        { label: "BB", correct: false },
        { label: "B2B", correct: true },
        { label: "BC", correct: false },
        { label: "B2C", correct: false },
      ],
      hint: {
        mr: "Business to Business म्हणजे B2B (ग्राहकाशी व्यवहार म्हणजे B2C).",
        semi: "Business-to-Business = B2B!",
        en: "B2B stands for Business to Business.",
      },
    },
    {
      id: "alg4-sp-6",
      prompt: {
        mr: "18% GST सह एका वस्तूची किंमत ₹1,770 आहे, तर करपात्र किंमत किती?",
        semi: "Total value with 18% GST is ₹1,770 ⇒ Taxable value = ?",
        en: "Set 4.1 Q5: Total ₹1,770 (with 18% GST) ⇒ Taxable price:",
      },
      options: [
        { label: "₹1,500", correct: true },
        { label: "₹1,451", correct: false },
        { label: "₹1,590", correct: false },
        { label: "₹1,620", correct: false },
      ],
      hint: {
        mr: "x = (1770 × 100) / 118 = 15 × 100 = ₹1,500!",
        semi: "Use reverse ratio: 1770 × 100 / 118 = ₹1,500!",
        en: "1770 ÷ 1.18 = ₹1,500.",
      },
    },
    {
      id: "alg4-sp-7",
      prompt: {
        mr: "महाराष्ट्राचा GSTIN राज्य संकेतांक (State Code) कोणता?",
        semi: "Which 2-digit State Code opens a Maharashtra GSTIN?",
        en: "State Code of Maharashtra in GSTIN:",
      },
      options: [
        { label: "24", correct: false },
        { label: "27", correct: true },
        { label: "18", correct: false },
        { label: "29", correct: false },
      ],
      hint: {
        mr: "पान 82 नमुन्यानुसार ‘27’ हा महाराष्ट्राचा राज्य संकेतांक आहे.",
        semi: "27 denotes Maharashtra (e.g., 27ABCDE1234H1Z5)!",
        en: "27 represents Maharashtra.",
      },
    },
    {
      id: "alg4-sp-8",
      prompt: {
        mr: "नझमा यांनी खरेदीवर ₹12,500 व विक्रीवर ₹14,750 GST दिला/घेतला, तर देय GST किती?",
        semi: "Set 4.2 Q2: Input tax (ITC) ₹12,500 & Output tax ₹14,750 ⇒ Payable GST:",
        en: "Set 4.2 Q2: Output ₹14,750 − ITC ₹12,500 =",
      },
      options: [
        { label: "₹2,250", correct: true },
        { label: "₹1,125", correct: false },
        { label: "₹27,250", correct: false },
        { label: "₹2,500", correct: false },
      ],
      hint: {
        mr: "देय GST = Output − ITC = 14,750 − 12,500 = ₹2,250!",
        semi: "Payable GST = 14,750 − 12,500 = ₹2,250!",
        en: "14,750 − 12,500 = ₹2,250.",
      },
    },
    {
      id: "alg4-sp-9",
      prompt: {
        mr: "शेअरचा FV ₹100 व बाजारभाव (MV) ₹75 असल्यास योग्य विधान कोणते?",
        semi: "PS 4B: If FV = ₹100 and MV = ₹75, the share is at:",
        en: "PS 4B MCQ (1): FV = ₹100, MV = ₹75 ⇒ Share status:",
      },
      options: [
        { label: "Premium ₹25", correct: false },
        { label: "Discount ₹25", correct: true },
        { label: "Discount ₹75", correct: false },
        { label: "At Par", correct: false },
      ],
      hint: {
        mr: "MV < FV असल्यास तो शेअर 100 − 75 = ₹25 अवमूल्यावर (Discount) आहे.",
        semi: "Since MV (75) < FV (100), discount = ₹25!",
        en: "100 − 75 = ₹25 discount.",
      },
    },
    {
      id: "alg4-sp-10",
      prompt: {
        mr: "FV ₹10 असलेल्या शेअरवर 50% लाभांश जाहीर झाला, तर प्रतिशेअर लाभांश किती?",
        semi: "PS 4B: Dividend on 1 share of FV ₹10 when 50% dividend declared:",
        en: "PS 4B MCQ (2): 50% dividend on FV ₹10 =",
      },
      options: [
        { label: "₹50", correct: false },
        { label: "₹5", correct: true },
        { label: "₹500", correct: false },
        { label: "₹10", correct: false },
      ],
      hint: {
        mr: "लाभांश नेहमी FV वर मोजतात: 10 चे 50% = ₹5!",
        semi: "50% of FV ₹10 = ₹5 per share!",
        en: "(50/100) × 10 = ₹5.",
      },
    },
    {
      id: "alg4-sp-11",
      prompt: {
        mr: "एका म्युच्युअल फंडाचे NAV ₹10.65 असल्यास 500 युनिट्स घेण्यासाठी किती रुपये लागतील?",
        semi: "PS 4B: Cost to buy 500 Mutual Fund units when NAV = ₹10.65:",
        en: "PS 4B MCQ (3): 500 units × NAV ₹10.65 =",
      },
      options: [
        { label: "₹5,325", correct: true },
        { label: "₹5,235", correct: false },
        { label: "₹53,250", correct: false },
        { label: "₹5,350", correct: false },
      ],
      hint: {
        mr: "गुंतवणूक = 500 × 10.65 = 5 × 1065 = ₹5,325!",
        semi: "500 × 10.65 = ₹5,325!",
        en: "Units × NAV = 500 × 10.65 = ₹5,325.",
      },
    },
    {
      id: "alg4-sp-12",
      prompt: {
        mr: "शेअर दलालीवर (Brokerage Services) GST चा दर किती टक्के असतो?",
        semi: "PS 4B: Rate of GST levied on share brokerage is:",
        en: "PS 4B MCQ (4): GST rate on brokerage:",
      },
      options: [
        { label: "5%", correct: false },
        { label: "12%", correct: false },
        { label: "18%", correct: true },
        { label: "28%", correct: false },
      ],
      hint: {
        mr: "दलाली सेवेवर (SAC 997152) प्रमाण स्तर II म्हणजे 18% GST लागतो.",
        semi: "Share brokerage falls under the 18% GST slab!",
        en: "18% GST applies to brokerage.",
      },
    },
  ],
  matchRounds: [
    {
      id: "alg4-mr-1",
      title: {
        mr: "राउंड १: GST व कर बीजक नियम",
        semi: "Round 1: GST Structure & Tax Invoice Codes",
        en: "Round 1: GST Anatomy & Billing Rules",
      },
      pairs: [
        { id: "m1-a", left: "\\text{Goods Code}", leftIsLatex: true, rightLatex: "\\text{HSN}" },
        { id: "m1-b", left: "\\text{Service Code}", leftIsLatex: true, rightLatex: "\\text{SAC}" },
        { id: "m1-c", left: "\\text{GST Payable}", leftIsLatex: true, rightLatex: "\\text{Output} - \\text{ITC}" },
        { id: "m1-d", left: "\\text{Inter-State GST}", leftIsLatex: true, rightLatex: "\\text{IGST}" },
      ],
    },
    {
      id: "alg4-mr-2",
      title: {
        mr: "राउंड २: करपात्र मूल्य, दलाली व शेअर्स",
        semi: "Round 2: Reverse GST, Share Status & RoR",
        en: "Round 2: Reverse GST & Share Market Formulae",
      },
      pairs: [
        { id: "m2-a", left: "\\text{Taxable / Total}", leftIsLatex: true, rightLatex: "\\frac{100}{100 + r}" },
        { id: "m2-b", left: "\\text{MV} > \\text{FV}", leftIsLatex: true, rightLatex: "\\text{At Premium}" },
        { id: "m2-c", left: "\\text{Dividend Base}", leftIsLatex: true, rightLatex: "\\text{Face Value (FV)}" },
        { id: "m2-d", left: "\\text{Brokerage Base}", leftIsLatex: true, rightLatex: "\\text{Market Value (MV)}" },
      ],
    },
    {
      id: "alg4-mr-3",
      title: {
        mr: "राउंड ३: म्युच्युअल फंड व बोर्ड स्लॅब",
        semi: "Round 3: Mutual Funds NAV & Composition",
        en: "Round 3: NAV Units & Official Numbers",
      },
      pairs: [
        { id: "m3-a", left: "\\text{MF Units}", leftIsLatex: true, rightLatex: "\\frac{\\text{Sum Invested}}{\\text{NAV}}" },
        { id: "m3-b", left: "\\text{Composition Rate}", leftIsLatex: true, rightLatex: "1\\%\\ (\\text{Traders})" },
        { id: "m3-c", left: "\\text{Outside GST}", leftIsLatex: true, rightLatex: "\\text{Petrol, Power}" },
        { id: "m3-d", left: "\\text{UT State Tax}", leftIsLatex: true, rightLatex: "\\text{UTGST}" },
      ],
    },
  ],
};
