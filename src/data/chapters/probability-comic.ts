import type { ChapterComicDeck } from "@/lib/comic-types";

export const ALG5_COMIC_DECK: ChapterComicDeck = {
  chapterId: "probability",
  coverBadge: "Sets 5.1–5.4 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: संभाव्यता (Probability)",
    semi: "Comic Lecture: Probability (Ch. 5)",
    en: "Comic Lecture: Probability",
  },
  subtitle: {
    mr: "Balbharati पान ११३–१२८ • मयूर व सियासोबत संपूर्ण धडा + 3D जोड",
    semi: "Balbharati pp. 113–128 • Coins, Dice, 52 Cards, Events & PS 5 + 3D",
    en: "Balbharati pp. 113–128 • Complete Probability Lecture with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या प्रश्नाला कोणती पद्धत व 3D लॅब वापरायची? (Ch. 5)",
    semi: "Method Selector (1-Glance Ch. 5 Cheat Map)",
    en: "Which Concept & 3D Lab to Pick? (Ch. 5)",
  },
  completedLabel: {
    mr: "प्रकरण ५ कॉमिक लेक्चर पूर्ण झाले!",
    semi: "Ch. 5 Comic Lecture Completed!",
    en: "Ch. 5 Comic Lecture Completed!",
  },
  pages: [
    {
      id: "alg5-p1",
      pageNumber: 1,
      topicShort: "5.1 Fair Chance",
      bookRef: "pp. 113–116 • Random Expt",
      tag: {
        mr: "पान १ • वर्गातील चिठ्ठ्या व ५२ पत्त्यांचे वर्गीकरण",
        semi: "Page 1 • Fair Chits, Equally Likely Outcomes & 52 Cards",
        en: "Page 1 • Random Experiments & 52-Card Deck Breakdown",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.png",
      cutoutAlt: "Mayur explaining fair probability and 52 playing cards",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.png",
      secondaryCutoutAlt: "Sia pointing to equal likelihood",
      caption: {
        mr: "पान ११३ चा वर्ग-संवाद: रांगेत पहिली अरुणा असो वा शेवटची झरीना — न पाहता उचललेल्या चिठ्ठीत 'तुळस' मिळण्याची शक्यता समानच असते! अशा प्रयोगांना 'यादृच्छिक प्रयोग' आणि प्रत्येक निष्पत्तीला 'समसंभाव्य' म्हणतात.",
        semi: "Balbharati p. 113 chit-box secret: picking 1st (Aruna) vs picking last (Zarina) without peeking gives the EXACT same 1/N chance — every outcome of a fair random experiment is Equally Likely!",
        en: "In a fair random experiment (chit box, unbiased coin, fair die, shuffled 52-card deck), every single outcome is equally likely.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, मला तर वाटायचे शेवटी उचलणाऱ्याला संधी कमी मिळेल! आणि पान ११५ वरच्या ५२ पत्त्यांमध्ये 'चित्रयुक्त पत्ते' (Face Cards) नक्की किती असतात?",
            semi: "I used to think picking last was unlucky — nope, it's equally fair! Also on p. 115 cards, how many Face Cards are in a 52-card deck?",
            en: "Picking 1st or last without peeking is equally likely! Quick check: out of 52 cards (p. 115), how many are Face Cards?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "लक्षात ठेव सिया: ५२ पैकी २६ लाल (बदाम + चौकट) व २६ काळे (इस्पिक + किलवर). चित्रयुक्त पत्ते फक्त राजा (K), राणी (Q) आणि गुलाम (J) असतात — म्हणजे ४ × ३ = १२ (एक्का हा Face Card नाही)!",
            semi: "Careful! 52 cards = 26 Red (13 Heart + 13 Diamond) & 26 Black (13 Spade + 13 Club). Only King, Queen & Jack are Face Cards: 4 × 3 = 12 (Aces are NOT face cards)!",
            en: "52 cards = 26 Red + 26 Black across 4 suits of 13. Face cards are strictly K, Q, J (4 × 3 = 12) — Aces do NOT have faces!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ११५ पिसलेले ५२ पत्ते • अचूक तोंडपाठ वर्गीकरण",
          semi: "Textbook p. 115 • Complete 52-Card Tree at a Glance",
          en: "Textbook p. 115 • 52-Card Structure for Board Exams",
        },
        steps: [
          {
            hint: {
              mr: "४ संच (Suits) प्रत्येकी १३ पत्ते, आणि प्रत्येक संचात १ एक्का (Ace) + ३ चित्रयुक्त (K, Q, J) + ९ संख्या (2–10):",
              semi: "4 suits of 13 cards each: every suit holds 1 Ace + 3 Face cards (K, Q, J) + 9 number cards (2–10):",
              en: "Every 13-card suit splits into 1 Ace + 3 Face Cards + 9 Numbers:",
            },
            latex: String.raw`52 = 26\text{ Red } (13\heartsuit + 13\diamondsuit) + 26\text{ Black } (13\spadesuit + 13\clubsuit)`,
          },
          {
            hint: {
              mr: "एकूण चित्रयुक्त पत्ते (Face Cards) व लाल चित्रयुक्त पत्ते:",
              semi: "Total Face Cards = 12; Red Face Cards = 6; Total Aces = 4:",
              en: "Face card & Ace counts:",
            },
            latex: String.raw`\text{Face Cards } (K,Q,J) = 12 \quad (6\text{ Red},\; 6\text{ Black}),\qquad \text{Aces} = 4`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: एक्का (Ace) हा चित्रयुक्त पत्ता (Face Card) नसतो! 'चित्रयुक्त पत्ता मिळण्याची संभाव्यता' विचारल्यास उत्तर 12/52 (= 3/13) येते, 16/52 नाही.",
        semi: "Exam Trap: Aces are NOT Face Cards! Probability of a Face Card is 12/52 = 3/13, never 16/52!",
        en: "Exam Trap: Never include Aces as Face Cards (12 Face Cards total, not 16)!",
      },
      labLink: {
        label: {
          mr: "3D लॅब: नाणे, फासा, 52 पत्ते व सरावसंच 5.1 (M1)",
          semi: "3D Lab: 3D Die, Card Fan & Practice Set 5.1 (M1)",
          en: "Open 3D Lab: Random Experiments & 52 Cards (M1)",
        },
        href: "/books/algebra/probability/random-experiment/",
      },
    },
    {
      id: "alg5-p2",
      pageNumber: 2,
      topicShort: "5.2 Sample Space",
      bookRef: "pp. 116–118 • n(S) & Forming Numbers",
      tag: {
        mr: "पान २ • नमुना अवकाश 'S' आणि २-अंकी संख्येचा ०-सापळा",
        semi: "Page 2 • Sample Space S Tables & Committee Rules",
        en: "Page 2 • Sample Space S & Counting n(S)",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.png",
      cutoutAlt: "Mayur explaining Sample Space S and n(S) counts",
      cutoutSide: "left",
      caption: {
        mr: "सर्व संभाव्य निष्पत्तींचा संच महिरपी कंसात { } लिहितात व त्यास S (किंवा Ω) म्हणतात. एक नाणे दोनदा फेका वा दोन नाणी एकत्र फेका — दोन्हीचा S सारखाच {HH, HT, TH, TT} आणि n(S) = 4 मिळतो!",
        semi: "List every possible outcome inside curly braces S = {...} with count n(S). Tossing 1 coin twice is IDENTICAL to 2 coins at once (n = 4), while 1 coin + 1 die gives 2 × 6 = 12 ordered pairs!",
        en: "Sample space S lists all outcomes in braces; tossing 1 coin twice equals 2 coins simultaneously (n = 4), while 2 dice give 36.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "महासूत्रे पक्की करा: नाणी: 1→2, 2→4, 3→8. फासे: 1→6, 2→36. आणि 1 नाणे + 1 फासा एकत्र केल्यास 2 × 6 = 12 जोड्या {(H,1)...(T,6)}!",
            semi: "Standard n(S) table (p. 117): Coins 1→2, 2→4, 3→8; Dice 1→6, 2→36; 1 Coin + 1 Die = 12!",
            en: "Memorize n(S): Coins 2/4/8; Dice 6/36; 1 Coin + 1 Die = 12 pairs!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "amber",
          text: {
            mr: "आणि पान ११८ वरची रस्ता सुरक्षा समिती पहा: २ मुले (B₁, B₂) व २ मुली (G₁, G₂) मधून २ जणांची समिती करताना B₁B₂ आणि B₂B₁ एकच जोडी असल्याने पुन्हा लिहू नका — एकूण n(S) = 6!",
            semi: "And for Committees (p. 118 Q4: 2 Boys, 2 Girls choosing 2), order does NOT matter: B₁G₁ and G₁B₁ are the same pair — so S has 6 unique teams!",
            en: "In committee problems (p. 118 Q4), order doesn't matter (B₁G₁ ≡ G₁B₁), giving only 6 teams!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "सरावसंच ५.२ (Q3 & Q4) • पुनरावृत्ती न करता २-अंकी संख्या व २-जणांची समिती",
          semi: "Textbook Set 5.2 Q3 & Q4 • Ordered Digits vs Unordered Teams",
          en: "Textbook Set 5.2 Q3 & Q4 • Digits Without Repetition & Committee",
        },
        steps: [
          {
            hint: {
              mr: "१) अंक 2, 3, 5 मधून पुनरावृत्ती न करता २-अंकी संख्या (येथे 22, 33, 55 घ्यायचे नाहीत):",
              semi: "1) Two-digit numbers from {2, 3, 5} WITHOUT repetition (exclude 22, 33, 55):",
              en: "1) 2-digit numbers from {2, 3, 5} without repetition:",
            },
            latex: String.raw`S = \{23, 25, 32, 35, 52, 53\} \implies n(S) = 6`,
          },
          {
            hint: {
              mr: "२) 2 Boys (B₁, B₂) व 2 Girls (G₁, G₂) मधून 2 ची समिती:",
              semi: "2) 2-member Road Safety Committee from B₁, B₂, G₁, G₂:",
              en: "2) Road Safety Committee of 2 from 2B + 2G:",
            },
            latex: String.raw`S = \{B_1B_2,\; B_1G_1,\; B_1G_2,\; B_2G_1,\; B_2G_2,\; G_1G_2\} \implies n(S) = 6`,
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: ६×६ दोन फासे ग्रिड व नमुना अवकाश S (M2)",
          semi: "3D Lab: Interactive 36-Pair Two-Dice Grid & S Tables (M2)",
          en: "Open 3D Lab: Sample Space Grid & Practice Set 5.2 (M2)",
        },
        href: "/books/algebra/probability/sample-space/",
      },
    },
    {
      id: "alg5-p3",
      pageNumber: 3,
      topicShort: "5.3 Events",
      bookRef: "pp. 119–122 • At Least vs At Most",
      tag: {
        mr: "पान ३ • घटना A ⊆ S व 'कमीत कमी' विरुद्ध 'जास्तीत जास्त'",
        semi: "Page 3 • 'At Least 1' vs 'At Most 1' & Zero-Digit Trap",
        en: "Page 3 • Events, At-Least/At-Most & Set 5.3 Q4 Trap",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.png",
      cutoutAlt: "Sia comparing at-least and at-most tail conditions",
      cutoutSide: "right",
      caption: {
        mr: "पान ११९ उदाहरण १ मधला सर्वात महत्त्वाचा भेद: दोन नाणी फेकल्यावर 'कमीत कमी १ काटा' (At least 1 tail) मध्ये १ किंवा २ काटे चालतात ({HT, TH, TT}), तर 'जास्तीत जास्त १ काटा' (At most 1 tail) मध्ये ० किंवा १ काटा चालतो ({HH, HT, TH})!",
        semi: "Balbharati p. 119 Ex (1) clarifies the #1 phrasing confusion: 'At least 1 tail' means ≥ 1 tail ({HT, TH, TT}), whereas 'At most 1 tail' means ≤ 1 tail — WHICH INCLUDES ZERO TAILS ({HH, HT, TH})!",
        en: "'At least 1 tail' allows 1 or 2 tails; 'At most 1 tail' allows 0 or 1 tail — always include the 0-tail outcome HH!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "लक्षात ठेवायची ट्रिक: 'कमीत कमी १' म्हणजे ≥ १ (शून्य सोडून बाकी सर्व), आणि 'जास्तीत जास्त १' म्हणजे ≤ १ (शून्यासहित जास्तीत जास्त १)!",
            semi: "Memory hook: 'At least 1' = 1 or MORE (≥ 1); 'At most 1' = 1 or FEWER (0 or 1)!",
            en: "Quick trick: 'At least 1' means 1 or more; 'At most 1' means 0 or 1!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "amber",
          text: {
            mr: "आणि पान १२२ सरावसंच ५.३ प्रश्न ४ पहा: अंक 0, 1, 2, 3, 4, 5 दिले आहेत! इथे दशक स्थानी 0 ठेवता येत नाही (उदा. 04 ही २-अंकी संख्या नाही!) म्हणून n(S) = 5 × 5 = 25 मिळते!",
            semi: "Also watch p. 122 Set 5.3 Q4 using digits {0,1,2,3,4,5}! Starting with 0 (like 04) is a 1-digit number, NOT 2-digit — so tens place has only 5 choices: 5 × 5 = 25!",
            en: "Plus Set 5.3 Q4 ({0,1,2,3,4,5}): zero CANNOT go in the tens place, so n(S) = 5 × 5 = 25 (not 30)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ११९ उदाहरण १ • दोन नाणी: S = {HH, HT, TH, TT}, n(S) = 4",
          semi: "Textbook p. 119 Ex (1) • Event Sets for At Least vs At Most",
          en: "Textbook p. 119 Ex (1) • Splitting Two-Coin Events Properly",
        },
        steps: [
          {
            hint: {
              mr: "घटना A (कमीत कमी १ काटा ≥ 1T) व घटना B (फक्त १ छापा = 1H):",
              semi: "Event A (at least one tail ≥ 1T) & Event B (only one head = 1H):",
              en: "List elements inside A and B:",
            },
            latex: String.raw`A = \{HT,\; TH,\; TT\} \implies n(A) = 3,\qquad B = \{HT,\; TH\} \implies n(B) = 2`,
          },
          {
            hint: {
              mr: "घटना C (जास्तीत जास्त १ काटा ≤ 1T — येथे HH म्हणजे ० काटे घेणे अनिवार्य!):",
              semi: "Event C (at most one tail ≤ 1T — includes HH with 0 tails!):",
              en: "Event C includes 0 tails (HH):",
            },
            latex: String.raw`C = \{HH,\; HT,\; TH\} \implies n(C) = 3`,
          },
        ],
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • सरावसंच ५.३ प्रश्न ४ (०-अंक सापळा!)",
          semi: "Quick Check 1 • Set 5.3 Q4 Digits {0, 1, 2, 3, 4, 5}",
          en: "Quick Check 1 • Count Valid 2-Digit Numbers",
        },
        prompt: {
          mr: "0, 1, 2, 3, 4, 5 या ६ अंकांपासून पुनरावृत्ती न करता किती २-अंकी संख्या तयार होतील (n(S))?",
          semi: "Using digits {0, 1, 2, 3, 4, 5} WITHOUT repetition (p. 122), how many valid 2-digit numbers n(S) exist?",
          en: "How many 2-digit numbers can be formed from {0, 1, 2, 3, 4, 5} without repeating digits?",
        },
        options: [
          {
            id: "a",
            label: "30  (6 × 5)",
            correct: false,
            feedback: {
              mr: "सापळा! ३० मध्ये 01, 02, 03, 04, 05 मोजले गेले — पण ० ने सुरू होणारी संख्या २-अंकी नसते!",
              semi: "Trap! 6 × 5 counts 01, 02, 03, 04, 05 — those are single-digit numbers!",
              en: "Oops! 30 wrongly counts 01..05, which aren't 2-digit numbers.",
            },
          },
          {
            id: "b",
            label: "25  (5 non-zero tens × 5 remaining units)",
            correct: true,
            feedback: {
              mr: "अचूक! दशक स्थानी 1..5 पैकी ५ पर्याय, आणि एकक स्थानी उरलेल्या (0 धरून) ५ पर्याय ⇒ 5 × 5 = 25!",
              semi: "Spot on! 5 choices for tens (1–5) × 5 remaining digits (including 0) = 25 numbers!",
              en: "Correct! 5 non-zero choices for tens × 5 remaining digits = 25.",
            },
          },
          {
            id: "c",
            label: "36  (6 × 6)",
            correct: false,
            feedback: {
              mr: "पुनरावृत्ती नाही (11, 22 चालत नाहीत) आणि 0 दशक स्थानी नाही!",
              semi: "Neither repetition nor leading 0 is permitted!",
              en: "Repetition isn't allowed and 0 can't start a 2-digit number.",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: घटनांचे संच, तीन नाणी व सरावसंच 5.3 (M3)",
          semi: "3D Lab: Interactive Event Subsets & Practice Set 5.3 (M3)",
          en: "Open 3D Lab: Events, Subsets & Practice Set 5.3 (M3)",
        },
        href: "/books/algebra/probability/events-sets/",
      },
    },
    {
      id: "alg5-p4",
      pageNumber: 4,
      topicShort: "3 Coins & 2 Dice",
      bookRef: "pp. 121–122 • Systematic Counting",
      tag: {
        mr: "पान ४ • ३ नाणी (8) व २ फासे (36) अचूक मोजण्याची पद्धत",
        semi: "Page 4 • Never Miss a Pair in 3 Coins (8) & 2 Dice (36)",
        en: "Page 4 • Systematic Counting on 3 Coins & Two Dice",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.png",
      cutoutAlt: "Mayur showing row-by-row counting for two dice",
      cutoutSide: "left",
      caption: {
        mr: "बोर्डात ३ नाण्यांचा संच (8) किंवा २ फास्यांचे प्रश्न (36) नेहमी विचारतात. रांगेने मोजल्यास एकही जोडी सुटत नाही — आणि लक्षात ठेवा की २ फास्यांवर (2, 6) व (6, 2) या दोन वेगळ्या जोड्या आहेत!",
        semi: "Write 3 coins systematically by head-count (3H, 2H, 1H, 0H ⇒ 8 outcomes) and scan two dice row-by-row from 1 to 6 so you never skip symmetric pairs like (2, 6) and (6, 2)!",
        en: "Order 3-coin outcomes by head count and scan 2-dice grids row-by-row; remember (2, 6) and (6, 2) are two distinct outcomes.",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "३ नाणी चुकवायची नसतील तर छापे (H) गटाने लिहा: 3H → {HHH}, 2H → {HHT, HTH, THH}, 1H → {HTT, THT, TTH}, 0H → {TTT}. मोजा: 1 + 3 + 3 + 1 = 8!",
            semi: "Group 3 coins by H-count so you NEVER miss one: 3H(1) + 2H(3) + 1H(3) + 0H(1) = 8!",
            en: "List 3 coins by Heads count: 3H(1), 2H(3), 1H(3), 0H(1) — guaranteed 8 outcomes every time!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि २ फास्यांवर 'बेरीज मूळ संख्या (Prime Sum)' विचारल्यास (1,1) = 2 पासून सुरुवात होते (2 ही सम मूळ संख्या आहे, आणि 1 मूळ नाही हे पक्के लक्षात ठेवा)!",
            semi: "And for 'sum is a prime number' on 2 dice (p. 121 Ex 4), remember possible prime sums are ONLY {2, 3, 5, 7, 11} — 2 IS prime (1 is NOT)!",
            en: "On 2 dice, prime sums are {2, 3, 5, 7, 11} — 1 is not prime, and 2 is the smallest prime!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १२१ उदाहरण ४ • दोन फासे फेकले असता बेरीज (i) किमान १० (ii) ३३ (iii) पहिल्या फास्यावर मोठा अंक",
          semi: "Textbook p. 121 Ex (4) • Prime Sum & Impossible Events on Two Dice",
          en: "Textbook p. 121 Ex (4) • Scanning Two-Dice Events (n(S) = 36)",
        },
        steps: [
          {
            hint: {
              mr: "१) दोन्ही फास्यांवर समान अंक (Doublets): एकूण ६ जोड्या, संभाव्यता 1/6:",
              semi: "1) Same digit on both faces (Doublets): exactly 6 outcomes out of 36:",
              en: "1) Doublets on two dice:",
            },
            latex: String.raw`D = \{(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)\} \implies P(D) = \frac{6}{36} = \frac{1}{6}`,
          },
          {
            hint: {
              mr: "२) दोन फास्यांवरील अंकांची बेरीज 33 येणे (कमाल बेरीज 6 + 6 = 12 च असते!):",
              semi: "2) Sum = 33 is an Impossible Event (max possible sum is 6 + 6 = 12):",
              en: "2) Impossible event (max sum on 2 dice is 12):",
            },
            latex: String.raw`B = \varnothing \implies n(B) = 0 \implies P(B) = \frac{0}{36} = 0`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: 'पहिले पद दुसऱ्यापेक्षा मोठे' यात (4, 4) घेऊ नका कारण दोन्ही समान आहेत! फक्त strictly greater जोड्या (2,1), (3,1), (3,2)... अशा एकूण 15 जोड्या येतात.",
        semi: "Exam Trap: '1st digit greater than 2nd' strictly EXCLUDES equal pairs like (4, 4) — giving exactly 15 pairs (half of 36 − 6 = 30)!",
        en: "Exam Trap: Strict inequality ('greater than') excludes equal pairs like (3, 3), leaving (36 − 6)/2 = 15 pairs!",
      },
    },
    {
      id: "alg5-p5",
      pageNumber: 5,
      topicShort: "5.4 P(A) Law",
      bookRef: "pp. 123–126 • 0 ≤ P(E) ≤ 1",
      tag: {
        mr: "पान ५ • संभाव्यता सूत्र P(A) = n(A)/n(S) व अटल मर्यादा [0, 1]",
        semi: "Page 5 • Computing P(A) & The 0 ≤ P(E) ≤ 1 Rule",
        en: "Page 5 • Probability Formula & Bounds (0 to 1)",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.png",
      cutoutAlt: "Sia emphasizing that probability always lies between 0 and 1",
      cutoutSide: "right",
      caption: {
        mr: "एकदा S आणि A लिहून n(A), n(S) मोजले की P(A) = n(A) / n(S) लावायचे — आणि मिळालेल्या अपूर्णांकाला नेहमी अतिसंक्षिप्त रूप (Simplify) द्यायचे! कोणत्याही घटनेची संभाव्यता 0 ते 1 (किंवा 0% ते 100%) च असते (पान १२५).",
        semi: "Once you count n(A) and n(S), compute P(A) = n(A)/n(S) and ALWAYS reduce fractions to simplest form! Balbharati p. 125 rule: 0 ≤ P(E) ≤ 1 (0% to 100%) — NEVER negative, NEVER > 1!",
        en: "Always simplify P(A) = n(A)/n(S) to lowest terms, and remember 0 ≤ P(E) ≤ 1 (or 0% to 100%) always.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पूरक घटनेची ट्रिक पक्की करा: P(A) + P(not A) = 1! म्हणजे P(लाल चेंडू) = 1/3 असेल तर P(लाल नसलेला) = 1 − 1/3 = 2/3 थेट मिळतो!",
            semi: "Complementary shortcut: P(Event) + P(Not Event) = 1! If P(Red) = 1/3, then P(Not Red) = 1 − 1/3 = 2/3 instantly!",
            en: "Complementary rule: P(not A) = 1 − P(A) — huge time-saver!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आणि MCQ साठी पक्की कसोटी: जर अपूर्णांकात अंश > छेद (उदा. 5/4) किंवा दशांश > 1 (उदा. 1.5) किंवा ऋण संख्या असेल, तर ती कधीच संभाव्यता असू शकत नाही!",
            semi: "MCQ test rule: any negative value, any decimal > 1 (like 1.5), any improper fraction (like 5/4), or > 100% CANNOT be a probability!",
            en: "MCQ rule: probability can never be negative, > 1 (like 1.5), or > 100%!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "संकीर्ण ५ प्रश्न १२ • पिशवीत ३ लाल, ३ पांढरे व ३ हिरवे चेंडू (n(S) = 9)",
          semi: "Textbook PS 5 Q12 • Fractions Reduced & Complementary Check",
          en: "Textbook PS 5 Q12 • Red vs Not-Red Ball Probabilities",
        },
        steps: [
          {
            hint: {
              mr: "एकूण चेंडू n(S) = 3 + 3 + 3 = 9. लाल चेंडू n(A) = 3 आणि लाल नसलेले (पांढरे + हिरवे) = 6:",
              semi: "Total balls n(S) = 9; Red n(A) = 3; Not-Red (White + Green) n(B) = 6:",
              en: "Count n(S) = 9, n(Red) = 3, and n(Not Red) = 6:",
            },
            latex: String.raw`P(\text{Red}) = \frac{3}{9} = \frac{1}{3},\qquad P(\text{Not Red}) = \frac{6}{9} = \frac{2}{3}`,
          },
          {
            hint: {
              mr: "पडताळा: दोन्ही घटकांची बेरीज 1 येते (1/3 + 2/3 = 1):",
              semi: "Check complementary sum equals 1:",
              en: "Verify P(Red) + P(Not Red) = 1:",
            },
            latex: String.raw`P(\text{Either Red or White}) = \frac{3 + 3}{9} = \frac{6}{9} = \frac{2}{3}`,
          },
        ],
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • पान १२६ संकीर्ण ५ प्रश्न १(१)",
          semi: "Quick Check 2 • PS 5 Q1(1) Valid Probability Test",
          en: "Quick Check 2 • Which Number Cannot Be a Probability?",
        },
        prompt: {
          mr: "खालीलपैकी कोणती संख्या कोणत्याही घटनेची संभाव्यता असू शकत नाही?",
          semi: "Balbharati PS 5 Q1(1) (p. 126): Which of these CANNOT represent a probability?",
          en: "Which number CANNOT represent the probability of an event?",
        },
        equationLatex: String.raw`0 \le P(E) \le 1 \quad\text{or}\quad 0\% \le P(E) \le 100\%`,
        options: [
          {
            id: "a",
            label: "2 / 3",
            correct: false,
            feedback: {
              mr: "2/3 ≈ 0.67 हे 0 आणि 1 दरम्यान आहे, म्हणून ही वैध संभाव्यता आहे.",
              semi: "2/3 ≈ 0.67 lies neatly inside [0, 1], so it IS valid!",
              en: "2/3 ≈ 0.67 is between 0 and 1, so it can represent a probability.",
            },
          },
          {
            id: "b",
            label: "1.5",
            correct: true,
            feedback: {
              mr: "अचूक! संभाव्यता कधीही 1 पेक्षा मोठी असू शकत नाही (n(A) ≤ n(S) सदैव असते)!",
              semi: "Spot on! 1.5 > 1 (150%) is impossible because favourable outcomes n(A) can never exceed n(S)!",
              en: "Correct! Since n(A) ≤ n(S), probability can NEVER exceed 1 (1.5 is impossible).",
            },
          },
          {
            id: "c",
            label: "15%  and  0.7",
            correct: false,
            feedback: {
              mr: "15% = 0.15 आणि 0.7 दोन्ही 0 ते 1 मध्येच आहेत!",
              semi: "Both 15% (0.15) and 0.7 are valid probabilities inside [0, 1]!",
              en: "Both 15% (0.15) and 0.7 are inside [0, 1].",
            },
          },
        ],
      },
    },
    {
      id: "alg5-p6",
      pageNumber: 6,
      topicShort: "PS 5 Cards",
      bookRef: "pp. 127–128 • Cards & School Survey",
      tag: {
        mr: "पान ६ • 'mathematics' कार्ड्स व शाळा सर्वेक्षण (संकीर्ण ५)",
        semi: "Page 6 • Physical Duplicate Letters & Word-Sum Shortcuts",
        en: "Page 6 • PS 5 Word Cards ('mathematics') & Student Survey",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.png",
      cutoutAlt: "Mayur warning not to deduplicate physical letter cards",
      cutoutSide: "left",
      caption: {
        mr: "संकीर्ण ५ पान १२८ प्रश्न १३: 'mathematics' शब्दातील प्रत्येक अक्षराचे एक कार्ड तयार करून टेबलवर उपडे ठेवले आहेत. काही अक्षरे (m, a, t) दोनदा येतात — पण प्रत्येक कार्ड वेगळे असल्यामुळे n(S) = 11 च मोजा!",
        semi: "Balbharati PS 5 Q13 (p. 128) sets a famous trap: each letter of 'mathematics' sits on its own separate card upside down. Never drop duplicate letters — there are 11 physical cards in n(S), and 2 of them bear 'm'!",
        en: "In PS 5 Q13 ('mathematics'), count physical cards (n(S) = 11), NOT distinct letters — keeping both 'm' cards gives P('m') = 2/11!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "मोजून बघा: m-a-t-h-e-m-a-t-i-c-s मध्ये एकूण ११ कार्डे आहेत (n(S) = 11), आणि त्यातील २ कार्डांवर 'm' लिहिलेला आहे ⇒ P('m') = 2/11!",
            semi: "Count every card: m-a-t-h-e-m-a-t-i-c-s has 11 cards (n(S) = 11), and 2 cards carry 'm' ⇒ P('m') = 2/11!",
            en: "Count all 11 physical cards in m-a-t-h-e-m-a-t-i-c-s: two have 'm', so P('m') = 2/11!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "amber",
          text: {
            mr: "आणि प्रश्न १४: २०० विद्यार्थ्यांपैकी १३५ जणांना कबड्डी आवडते, तर 'न आवडणाऱ्या' विद्यार्थ्यांची संख्या 200 − 135 = 65 घ्या आणि 65/200 ला ५ ने भागून 13/40 करा!",
            semi: "And PS 5 Q14: 135 of 200 students like Kabaddi, so NOT liking Kabaddi = 200 − 135 = 65 ⇒ 65/200 simplifies (÷ 5) to 13/40!",
            en: "Plus PS 5 Q14: subtract 200 − 135 = 65 students who dislike Kabaddi, then reduce 65/200 = 13/40!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १२८ संकीर्ण ५ Q13 & Q14 • कार्ड्स व कबड्डी सर्वेक्षण",
          semi: "Textbook PS 5 Q13 & Q14 • Step-by-Step Counting & Simplification",
          en: "Textbook PS 5 Q13 & Q14 • Physical Cards & Complementary Survey",
        },
        steps: [
          {
            hint: {
              mr: "Q13) 'mathematics' मध्ये एकूण ११ कार्डे, त्यांत 'm' असलेली २ कार्डे:",
              semi: "Q13) Total cards = 11; cards bearing letter 'm' = 2:",
              en: "Q13) Physical letter cards in 'mathematics':",
            },
            latex: String.raw`n(S) = 11,\quad n(A) = 2 \implies P(\text{card bears 'm'}) = \frac{2}{11}`,
          },
          {
            hint: {
              mr: "Q14) कबड्डी न आवडणारे विद्यार्थी = 200 − 135 = 65:",
              semi: "Q14) Students who do NOT like Kabaddi = 200 − 135 = 65:",
              en: "Q14) Reduce fraction to lowest form:",
            },
            latex: String.raw`P(\text{Not liking Kabaddi}) = \frac{200 - 135}{200} = \frac{65}{200} = \frac{13}{40}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: अपूर्णांक अतिसंक्षिप्त रूपात न आणल्यास (उदा. 65/200 तसेच ठेवल्यास) बोर्डात अर्धा गुण कट होतो! नेहमी शेवटची पायरी तपासा.",
        semi: "Exam Trap: Leaving fractions unreduced (like 65/200 instead of 13/40, or 6/36 instead of 1/6) loses marks in Board exams!",
        en: "Exam Trap: Always reduce final probability fractions to simplest form (e.g. 65/200 → 13/40)!",
      },
    },
    {
      id: "alg5-p7",
      pageNumber: 7,
      topicShort: "Area & Finale",
      bookRef: "pp. 127–128 • Area Probability",
      tag: {
        mr: "पान ७ • क्षेत्रफळ आधारित संभाव्यता (तळे व बाग) + महातक्ता",
        semi: "Page 7 • Area-Ratio Probability & Complete Ch. 5 Cheat Map",
        en: "Page 7 • Geometric Area Probability & Chapter Summary",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.png",
      cutoutAlt: "Mayur celebrating Ch. 5 Probability mastery",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.png",
      secondaryCutoutAlt: "Sia celebrating Ch. 5 Probability mastery",
      caption: {
        mr: "जेव्हा बागेतील गोलाकार तळ्यात टॉवेल पडण्याची संभाव्यता विचारतात (संकीर्ण ५ मधील ४–५ मार्कांचा स्टार प्रश्न!), तेव्हा मोजायला संच नसतो — म्हणून थेट क्षेत्रफळांचे गुणोत्तर घेतात: P(तळे) = वर्तुळाचे क्षेत्रफळ ÷ आयताचे क्षेत्रफळ!",
        semi: "When an event happens anywhere inside a shape (like a towel dropping inside a 77m × 50m garden with a 14m-diameter lake!), n(A)/n(S) becomes Area(Target) ÷ Area(Total Space)!",
        en: "For geometric probability (towel falling into a circular lake inside a rectangular garden), replace counts with Area(Lake) ÷ Area(Garden)!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "येथे व्यास (Diameter) 14 m दिला आहे — म्हणजे त्रिज्या r = 7 m! वर्तुळ = (22/7)×7×7 = 154 m², आयत = 77 × 50 = 3850 m², म्हणून P = 154/3850 = 1/25!",
            semi: "Watch Diameter vs Radius! Diameter = 14 m ⇒ radius r = 7 m! Lake Area = (22/7)×7² = 154 m² inside 77×50 = 3850 m² ⇒ P = 154/3850 = 1/25!",
            en: "Diameter = 14 m gives radius r = 7 m: Area(Lake) = 154 m², Area(Garden) = 3850 m² ⇒ 154/3850 = 1/25!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "amber",
          text: {
            mr: "जबरदस्त! संभाव्यता संपूर्ण धडा पक्का झाला — आता खालील अंतिम मिशन सोडवून M1–M4 3D लॅब्स व परीक्षा नोट्स पहा!",
            semi: "Chapter 5 complete! Solve the final area trap check below and unlock all M1–M4 3D Labs & Board Exam Notes!",
            en: "Ch. 5 complete! Clear the final trap below and launch any 3D Lab (M1–M4) or Ch. 5 Board Exam Notes!",
          },
        },
      ],
      mission: {
        badge: {
          mr: "अंतिम मिशन • बागेतील गोलाकार तळ्याची संभाव्यता (r = d/2)",
          semi: "Final Check • Lake Area Ratio Probability Trap",
          en: "Final Check • Rectangular Garden & Circular Lake",
        },
        prompt: {
          mr: "77 m × 50 m बागेत 14 m व्यासाचे (Diameter) गोलाकार तळे आहे. वरून पडलेला टॉवेल तळ्यात पडण्याची संभाव्यता किती?",
          semi: "A circular lake of DIAMETER 14 m lies inside a 77 m × 50 m garden. What is P(towel lands in the lake)?",
          en: "Inside a 77 m × 50 m garden lies a circular lake of diameter 14 m. What is P(towel falls in the lake)?",
        },
        equationLatex: String.raw`P(\text{Lake}) = \frac{\pi r^2}{L \times B} = \frac{\frac{22}{7} \times 7 \times 7}{77 \times 50} = \;?`,
        options: [
          {
            id: "a",
            label: "4 / 25  (using r = 14 instead of 7)",
            correct: false,
            feedback: {
              mr: "व्यास (14 m) दिला आहे, त्रिज्या नाही! आधी r = 14/2 = 7 m काढा.",
              semi: "Diameter trap! You used d = 14 as r — halve it first to r = 7 m!",
              en: "Diameter vs Radius trap! Divide diameter 14 by 2 to get r = 7 m.",
            },
          },
          {
            id: "b",
            label: "1 / 25  (154 / 3850)",
            correct: true,
            feedback: {
              mr: "परफेक्ट! 154 ÷ 77 = 2, आणि 2/50 = 1/25 अतिसंक्षिप्त रूपात तंतोतंत उत्तर मिळते!",
              semi: "Spot on! 154 / 3850 cancels cleanly by 77 to 2/50 = 1/25!",
              en: "Exact! 154 / (77 × 50) reduces to 2 / 50 = 1 / 25!",
            },
          },
          {
            id: "c",
            label: "1 / 5",
            correct: false,
            feedback: {
              mr: "अंश तपासा: 154 / 77 = 2, आणि 2/50 म्हणजे 1/25 (1/5 नाही).",
              semi: "Cancel carefully: 154 / 77 = 2, then 2/50 simplifies to 1/25.",
              en: "Check cancellation: 154 / (77 × 50) = 2 / 50 = 1 / 25.",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: 3D बागेचे तळे, चेंडू व संकीर्ण ५ (M4)",
          semi: "3D Lab: Garden Lake Simulation, Coins/Balls & PS 5 (M4)",
          en: "Open 3D Lab: Area Probability, 5.4 & PS 5 (M4)",
        },
        href: "/books/algebra/probability/probability-ps5/",
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "यादृच्छिक प्रयोग, समसंभाव्य व ५२ पत्ते (5.1)",
        semi: "Random Experiment, Fair Chances & 52 Cards (5.1)",
        en: "Fair Experiments & 52-Card Deck Rules (5.1)",
      },
      method: {
        mr: "२६ लाल/काळे, १२ Face Cards (K,Q,J) → M1 3D",
        semi: "12 Face Cards (Aces separate) → M1 3D",
        en: "Remember 12 Face Cards & Aces → M1 3D",
      },
      href: "/books/algebra/probability/random-experiment/",
    },
    {
      situation: {
        mr: "नमुना अवकाश S व n(S) — नाणी, फासे, समिती (5.2)",
        semi: "Sample Space S Tables & n(S) Counting (5.2)",
        en: "Coins, Dice Grids & Committee S Tables (5.2)",
      },
      method: {
        mr: "२ नाणी 4, ३ नाणी 8, २ फासे 36 → M2 3D ग्रिड",
        semi: "Standard S sizes & unordered teams → M2 3D",
        en: "Count unique elements into n(S) → M2 3D",
      },
      href: "/books/algebra/probability/sample-space/",
    },
    {
      situation: {
        mr: "घटना A ⊆ S, कमीत कमी / जास्तीत जास्त व ०-अंक (5.3)",
        semi: "'At least' vs 'At most' & Non-Zero Tens (5.3)",
        en: "Events, At-Least/At-Most & 2-Digit Rules (5.3)",
      },
      method: {
        mr: "≥1 व ≤1 (0 धरून!) + 0 दशक टाळा → M3 3D",
        semi: "Include 0 in 'at most', ban leading 0 → M3",
        en: "Filter subset A & check leading 0 → M3 3D",
      },
      href: "/books/algebra/probability/events-sets/",
    },
    {
      situation: {
        mr: "संभाव्यता P(A), अपूर्णांक कपात व क्षेत्रफळ (5.4 / PS 5)",
        semi: "P(A) = n(A)/n(S), 0 ≤ P(E) ≤ 1 & Lake Area (PS 5)",
        en: "Probability Ratio, Bounds & Area Models (5.4 & PS 5)",
      },
      method: {
        mr: "P(A) अतिसंक्षिप्त करा व व्यासाचा r=d/2 घ्या → M4",
        semi: "Simplify fraction & Area(Lake)/Area(Rect) → M4",
        en: "Simplify fraction & compute Area ratios → M4 3D",
      },
      href: "/books/algebra/probability/probability-ps5/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: यादृच्छिक प्रयोग व पत्ते",
        semi: "M1: Fair Chance & 52 Cards",
        en: "M1: Random Expt & Cards",
      },
      href: "/books/algebra/probability/random-experiment/",
      primary: true,
    },
    {
      label: {
        mr: "M2: नमुना अवकाश 3D",
        semi: "M2: Sample Space 3D",
        en: "M2: Sample Space S",
      },
      href: "/books/algebra/probability/sample-space/",
    },
    {
      label: {
        mr: "M3: घटना व संच 3D",
        semi: "M3: Events & Sets 3D",
        en: "M3: Events & Subsets",
      },
      href: "/books/algebra/probability/events-sets/",
    },
    {
      label: {
        mr: "M4: संभाव्यता व संकीर्ण ५",
        semi: "M4: P(A), 5.4 & PS 5",
        en: "M4: Probability & PS 5",
      },
      href: "/books/algebra/probability/probability-ps5/",
    },
  ],
};
