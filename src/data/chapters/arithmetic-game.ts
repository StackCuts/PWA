import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";

export const ALG_CH3_GAME_DECK: ChapterGameDeck = {
  chapterId: "arithmetic-progression",
  chapterTitle: {
    mr: "बीजगणित प्रकरण ३: अंकगणिती श्रेढी",
    semi: "Algebra Ch. 3: Arithmetic Progression",
    en: "Algebra Ch. 3: Arithmetic Progression",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत सामान्य फरक d, n वे पद (tn) व Sn बेरीज वेगवान सोडवा!",
    semi: "Sprint Through d, nth Term tn, Divisibility & Gauss Sum Sn in 60s!",
    en: "Beat the 60s Clock on Sequences, tn & Series Sum Sn!",
  },
  matchSubtitle: {
    mr: "सूत्रे, विशेष बेरीज व सरावसंच उत्तरे झटकन जुळवा.",
    semi: "Match A.P. Formulae, Special Sums & Textbook Results.",
    en: "Pair A.P. Identities with Exact Sum & Term Expressions.",
  },
  sprintCards: [
    {
      id: "alg3-sp-1",
      prompt: {
        mr: "दिलेल्या A.P. साठी t_7 = 4, d = −4 तर a = ?",
        semi: "For an A.P., t_7 = 4 and d = −4 ⇒ find a:",
        en: "PS3 MCQ: If t_7 = 4 and d = −4, then first term a = ?",
      },
      options: [
        { label: "28", correct: true },
        { label: "20", correct: false },
        { label: "-20", correct: false },
        { label: "6", correct: false },
      ],
      hint: {
        mr: "4 = a + 6(−4) ⇒ a − 24 = 4 ⇒ a = 28!",
        semi: "t_7 = a + 6d ⇒ 4 = a − 24 ⇒ a = 28!",
        en: "4 = a + 6(−4) gives a = 28.",
      },
    },
    {
      id: "alg3-sp-2",
      prompt: {
        mr: "एका A.P. मध्ये a = 3.5, d = 0, n = 101 तर t_101 = ?",
        semi: "If a = 3.5, d = 0, n = 101 ⇒ t_101 = ?",
        en: "With a = 3.5 and d = 0, find the 101st term:",
      },
      options: [
        { label: "0", correct: false },
        { label: "3.5", correct: true },
        { label: "103.5", correct: false },
        { label: "104.5", correct: false },
      ],
      hint: {
        mr: "जेव्हा d = 0 असते तेव्हा सर्व पदे a बरोबरच म्हणजे 3.5 असतात!",
        semi: "When d = 0, a + 100(0) = 3.5!",
        en: "A zero-difference A.P. is constant: every term equals a = 3.5.",
      },
    },
    {
      id: "alg3-sp-3",
      prompt: {
        mr: "एका A.P. ची पहिली दोन पदे −3, 4 आहेत तर 21 वे पद = ?",
        semi: "First two terms of A.P. are −3, 4 ⇒ find 21st term:",
        en: "Find t_21 for the A.P. −3, 4, ...",
      },
      options: [
        { label: "143", correct: false },
        { label: "-143", correct: false },
        { label: "137", correct: true },
        { label: "17", correct: false },
      ],
      hint: {
        mr: "a = −3, d = 4−(−3) = 7 ⇒ t_21 = −3 + 20×7 = 137!",
        semi: "d = 4 − (−3) = 7; t_21 = −3 + 20(7) = 137!",
        en: "−3 + 20 × 7 = 140 − 3 = 137.",
      },
    },
    {
      id: "alg3-sp-4",
      prompt: {
        mr: "जर d = 5 असेल, तर t_18 − t_13 = ?",
        semi: "If common difference d = 5, find t_18 − t_13:",
        en: "For any A.P. with d = 5, what is t_18 − t_13?",
      },
      options: [
        { label: "25", correct: true },
        { label: "5", correct: false },
        { label: "20", correct: false },
        { label: "30", correct: false },
      ],
      hint: {
        mr: "t_18 − t_13 = (18 − 13)d = 5 × 5 = 25!",
        semi: "Gap of 5 steps: 5 × d = 5 × 5 = 25!",
        en: "t_18 − t_13 = 5d = 25.",
      },
    },
    {
      id: "alg3-sp-5",
      prompt: {
        mr: "पहिल्या 30 नैसर्गिक संख्यांची बेरीज (1 + 2 + ... + 30) = ?",
        semi: "Sum of first 30 natural numbers = ?",
        en: "Compute S_30 of 1, 2, 3, ..., 30:",
      },
      options: [
        { label: "464", correct: false },
        { label: "465", correct: true },
        { label: "462", correct: false },
        { label: "450", correct: false },
      ],
      hint: {
        mr: "n(n+1)/2 = (30 × 31) / 2 = 15 × 31 = 465!",
        semi: "30 × 31 / 2 = 15 × 31 = 465!",
        en: "n(n+1)/2 for n=30 gives 15 × 31 = 465.",
      },
    },
    {
      id: "alg3-sp-6",
      prompt: {
        mr: "3 च्या पहिल्या पाच पटींची बेरीज (3+6+9+12+15) = ?",
        semi: "Sum of first five multiples of 3 = ?",
        en: "What is the sum of the first 5 multiples of 3?",
      },
      options: [
        { label: "45", correct: true },
        { label: "55", correct: false },
        { label: "15", correct: false },
        { label: "75", correct: false },
      ],
      hint: {
        mr: "5 × मधले पद 9 = 45 (किंवा 5/2 × (3 + 15) = 45)!",
        semi: "3 + 6 + 9 + 12 + 15 = 5 × 9 = 45!",
        en: "(5/2)(3 + 15) = 45.",
      },
    },
    {
      id: "alg3-sp-7",
      prompt: {
        mr: "15, 10, 5, ... या श्रेढीतील पहिल्या 10 पदांची बेरीज = ?",
        semi: "In A.P. 15, 10, 5, ..., sum of first 10 terms is:",
        en: "Find S_10 for 15, 10, 5, ...",
      },
      options: [
        { label: "-75", correct: true },
        { label: "-125", correct: false },
        { label: "75", correct: false },
        { label: "125", correct: false },
      ],
      hint: {
        mr: "a=15, d=−5 ⇒ S_10 = 5[30 + 9(−5)] = 5 × (−15) = −75!",
        semi: "S_10 = 5[30 − 45] = 5 × (−15) = −75!",
        en: "(10/2)[2(15) + 9(−5)] = 5(−15) = −75.",
      },
    },
    {
      id: "alg3-sp-8",
      prompt: {
        mr: "पहिले पद 1, शेवटचे पद 20 व सर्व पदांची बेरीज 399 तर n = ?",
        semi: "First term = 1, last term = 20, S_n = 399 ⇒ n = ?",
        en: "If t_1 = 1, t_n = 20 and S_n = 399, find n:",
      },
      options: [
        { label: "42", correct: false },
        { label: "38", correct: true },
        { label: "21", correct: false },
        { label: "19", correct: false },
      ],
      hint: {
        mr: "399 = (n/2)(1 + 20) = 21n/2 ⇒ n = (399 × 2)/21 = 19 × 2 = 38!",
        semi: "399 = (n/2)(21) ⇒ n/2 = 19 ⇒ n = 38!",
        en: "399 / 21 = 19 ⇒ n = 38.",
      },
    },
    {
      id: "alg3-sp-9",
      prompt: {
        mr: "तीन अंकी नैसर्गिक संख्यांपैकी 5 ने भाग जाणाऱ्या एकूण संख्या किती?",
        semi: "How many 3-digit natural numbers are divisible by 5?",
        en: "Set 3.2 Q6: Count 3-digit numbers divisible by 5:",
      },
      options: [
        { label: "180", correct: true },
        { label: "179", correct: false },
        { label: "200", correct: false },
        { label: "199", correct: false },
      ],
      hint: {
        mr: "100, 105, ..., 995 ⇒ 995 = 100 + (n−1)5 ⇒ 895/5 + 1 = 179 + 1 = 180!",
        semi: "(995 − 100)/5 + 1 = 179 + 1 = 180!",
        en: "From 100 to 995 in steps of 5 gives 180 terms.",
      },
    },
    {
      id: "alg3-sp-10",
      prompt: {
        mr: "पहिल्या 55 पदांची बेरीज S_55 = 3300 तर तिचे 28 वे पद (t_28) = ?",
        semi: "If S_55 = 3300 for an A.P., find its middle 28th term t_28:",
        en: "Set 3.3 Q6★: Given S_55 = 3300, what is t_28?",
      },
      options: [
        { label: "60", correct: true },
        { label: "55", correct: false },
        { label: "120", correct: false },
        { label: "30", correct: false },
      ],
      hint: {
        mr: "3300 = (55/2)[2a + 54d] = 55(a + 27d) = 55 × t_28 ⇒ t_28 = 3300/55 = 60!",
        semi: "S_55 = 55(a + 27d) = 55 · t_28 ⇒ t_28 = 3300 / 55 = 60!",
        en: "Since a + 27d = t_28, 55 · t_28 = 3300 ⇒ t_28 = 60.",
      },
    },
    {
      id: "alg3-sp-11",
      prompt: {
        mr: "पहिल्या n विषम नैसर्गिक संख्यांची बेरीज (1 + 3 + 5 + ... + (2n−1)) = ?",
        semi: "Sum of first n odd natural numbers is always:",
        en: "Formula for 1 + 3 + 5 + ... up to n terms:",
      },
      options: [
        { label: "n(n + 1)", correct: false },
        { label: "n²", correct: true },
        { label: "n(n + 1)/2", correct: false },
        { label: "2n − 1", correct: false },
      ],
      hint: {
        mr: "S_n = (n/2)[1 + (2n−1)] = (n/2)(2n) = n²!",
        semi: "(n/2)[1 + 2n − 1] = n² (Even sum is n(n+1)).",
        en: "Average of 1 and (2n−1) is n, times n terms = n².",
      },
    },
    {
      id: "alg3-sp-12",
      prompt: {
        mr: "100 ते 150 नाही तर 1 ते n नैसर्गिक संख्यांची बेरीज 36 असल्यास n = ?",
        semi: "If sum of 1 to n natural numbers is 36, find n:",
        en: "PS3 Q8: 1 + 2 + ... + n = 36 ⇒ n = ?",
      },
      options: [
        { label: "6", correct: false },
        { label: "8", correct: true },
        { label: "9", correct: false },
        { label: "12", correct: false },
      ],
      hint: {
        mr: "n(n+1)/2 = 36 ⇒ n(n+1) = 72 = 8 × 9 ⇒ n = 8!",
        semi: "n(n+1) = 72 = 8 × 9 ⇒ n = 8!",
        en: "n² + n − 72 = 0 ⇒ (n + 9)(n − 8) = 0 ⇒ n = 8.",
      },
    },
  ],
  matchRounds: [
    {
      id: "alg3-mr-1",
      title: {
        mr: "राउंड १: गाऊस सूत्रे आणि विशेष बेरीज",
        semi: "Round 1: Core A.P. & Gauss Sum Formulae",
        en: "Round 1: Core Formulae & Series Sums",
      },
      pairs: [
        { id: "m1-a", left: "t_n\\ (n^{\\text{th}}\\text{ Term})", leftIsLatex: true, rightLatex: "a + (n - 1)d" },
        { id: "m1-b", left: "1 + 2 + \\dots + n", leftIsLatex: true, rightLatex: "\\frac{n(n + 1)}{2}" },
        { id: "m1-c", left: "2 + 4 + \\dots + 2n", leftIsLatex: true, rightLatex: "n(n + 1)" },
        { id: "m1-d", left: "1 + 3 + \\dots + (2n-1)", leftIsLatex: true, rightLatex: "n^2" },
      ],
    },
    {
      id: "alg3-mr-2",
      title: {
        mr: "राउंड २: सरावसंच व नमुना ओळख",
        semi: "Round 2: Consecutive Symmetry & S_n",
        en: "Round 2: A.P. Choice Tricks & S_n",
      },
      pairs: [
        { id: "m2-a", left: "\\text{3 consecutive terms}", leftIsLatex: true, rightLatex: "a-d,\\ a,\\ a+d" },
        { id: "m2-b", left: "\\text{4 consecutive terms}", leftIsLatex: true, rightLatex: "a-d,\\ a,\\ a+d,\\ a+2d" },
        { id: "m2-c", left: "S_n\\ (\\text{First + Last})", leftIsLatex: true, rightLatex: "\\frac{n}{2}[t_1 + t_n]" },
        { id: "m2-d", left: "t_{18} - t_{13}", leftIsLatex: true, rightLatex: "5d" },
      ],
    },
    {
      id: "alg3-mr-3",
      title: {
        mr: "राउंड ३: बोर्ड व संकीर्ण ३ उत्तरे",
        semi: "Round 3: Key Textbook Results (Sets 3.2–3.4)",
        en: "Round 3: Signature Textbook Numbers",
      },
      pairs: [
        { id: "m3-a", left: "\\text{13 Semicircle Spiral}", leftIsLatex: true, rightLatex: "143\\text{ cm}" },
        { id: "m3-b", left: "\\text{Sanika 2016 Leap Year}", leftIsLatex: true, rightLatex: "n=366,\\ \\text{Rs. }70,455" },
        { id: "m3-c", left: "\\text{3-Digit }\\div 5\\text{ Count}", leftIsLatex: true, rightLatex: "180\\text{ numbers}" },
        { id: "m3-d", left: "\\text{Gauss Sum }1\\text{ to }100", leftIsLatex: true, rightLatex: "5050" },
      ],
    },
  ],
};
