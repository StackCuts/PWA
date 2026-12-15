import type { LocalizedText } from "@/lib/i18n";

export interface ComicSpeechBubble {
  speaker: string;
  align: "left" | "right";
  tone: "blue" | "emerald" | "amber";
  text: LocalizedText;
}

export interface ComicMissionOption {
  id: string;
  label: string;
  correct: boolean;
  feedback: LocalizedText;
}

export interface ComicMissionSpec {
  badge: LocalizedText;
  prompt: LocalizedText;
  equationLatex: string;
  options: ComicMissionOption[];
}

export interface ComicPageSpec {
  id: string;
  pageNumber: number;
  tag: LocalizedText;
  backdrop: "scene" | "chalkboard" | "notebook";
  sceneImage?: string;
  sceneAlt?: string;
  cutoutImage?: string;
  cutoutAlt?: string;
  cutoutSide?: "left" | "right";
  equationBannerLatex?: string;
  caption: LocalizedText;
  bubbles: ComicSpeechBubble[];
  mission?: ComicMissionSpec;
}

export interface ChapterComicDeck {
  chapterId: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  pages: ComicPageSpec[];
  nextLinks: {
    label: LocalizedText;
    href: string;
    primary?: boolean;
  }[];
}

export const ALG1_COMIC_DECK: ChapterComicDeck = {
  chapterId: "linear-equations",
  title: {
    mr: "कॉमिक स्टोरी: वडापाव व लस्सी बिलाचे गूढ!",
    semi: "Comic Story: The Canteen Bill Mystery!",
    en: "Comic Story: The Canteen Bill Mystery!",
  },
  subtitle: {
    mr: "स्वाइप करून पान पलटा व रियल-लाइफ मिशन सोडवा",
    semi: "Swipe करा, पान पलटा आणि Real-Life Mission सोडवा",
    en: "Swipe to flip pages & solve the real-life equation mission",
  },
  pages: [
    {
      id: "alg1-p1",
      pageNumber: 1,
      tag: {
        mr: "पान १ • कॅन्टीन बिल",
        semi: "Page 1 • Canteen Scene",
        en: "Page 1 • The Canteen Bill",
      },
      backdrop: "scene",
      sceneImage: "/comics/alg1/canteen-scene.webp",
      sceneAlt: "Maharashtra school canteen snack counter with vada pav and lassi",
      bubbles: [
        {
          speaker: "आरव (Aarav)",
          align: "left",
          tone: "blue",
          text: {
            mr: "मी ३ वडापाव आणि २ लस्सी घेतल्या — बिल ₹११० झालं!",
            semi: "मी 3 Vada Pav आणि 2 Lassi घेतल्या — बिल ₹110 झालं!",
            en: "I bought 3 Vada Pavs & 2 Lassis — my bill came to ₹110!",
          },
        },
        {
          speaker: "सई (Sai)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि माझ्या २ वडापाव व ३ लस्सीचे बिल ₹११५ झालं!",
            semi: "आणि माझ्या 2 Vada Pav व 3 Lassi चं बिल ₹115 झालं!",
            en: "My 2 Vada Pavs & 3 Lassis cost ₹115!",
          },
        },
      ],
      caption: {
        mr: "काकांनी एकूण बिल सांगितले, पण १ वडापाव व १ लस्सीची किंमत सांगितलीच नाही!",
        semi: "दोघांकडे एकूण बिल आहे, पण एका वस्तूची किंमत न विचारता कशी शोधायची?",
        en: "They know both totals, but not the price of 1 Vada Pav or 1 Lassi!",
      },
    },
    {
      id: "alg1-p2",
      pageNumber: 2,
      tag: {
        mr: "पान २ • २ चल मानणे",
        semi: "Page 2 • Two Variables",
        en: "Page 2 • Turning Words to Math",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/alg1/aarav-thinking.png",
      cutoutAlt: "Aarav thinking thoughtfully about the canteen bill equations",
      cutoutSide: "left",
      equationBannerLatex: "3x + 2y = 110 \\qquad 2x + 3y = 115",
      bubbles: [
        {
          speaker: "सई (Sai)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "सोपं आहे! १ वडापाव = x आणि १ लस्सी = y मानूया!",
            semi: "सोपं आहे! 1 Vada Pav = ₹x आणि 1 Lassi = ₹y मानूया!",
            en: "Easy! Let 1 Vada Pav = ₹x and 1 Lassi = ₹y!",
          },
        },
        {
          speaker: "आरव (Aarav)",
          align: "left",
          tone: "blue",
          text: {
            mr: "म्हणजे 3x + 2y = 110 आणि 2x + 3y = 115 — ही दोन चलांतील रेषीय समीकरणे!",
            semi: "म्हणजे 3x + 2y = 110 आणि 2x + 3y = 115 — Linear Equations तयार!",
            en: "So 3x + 2y = 110 and 2x + 3y = 115 — two simultaneous equations!",
          },
        },
      ],
      caption: {
        mr: "दोन अनोळखी किमती (x आणि y) शोधण्यासाठी नेहमी दोन समीकरणे लागतात.",
        semi: "दोन Unknown किमती (x व y) शोधण्यासाठी नेहमी 2 Equations लागतात.",
        en: "To find two unknowns (x and y), we always need two equations.",
      },
    },
    {
      id: "alg1-p3",
      pageNumber: 3,
      tag: {
        mr: "पान ३ • अदलाबदल युक्ती (1.1)",
        semi: "Page 3 • Swap Coefficients Trick",
        en: "Page 3 • The SSC Swap Trick (Set 1.1)",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/alg1/sai-idea.png",
      cutoutAlt: "Sai pointing excitedly with the swap coefficient trick idea",
      cutoutSide: "right",
      equationBannerLatex: "5x + 5y = 225 \\Rightarrow x + y = 45 \\quad | \\quad x - y = -5",
      bubbles: [
        {
          speaker: "सई (Sai)",
          align: "right",
          tone: "amber",
          text: {
            mr: "थांब! (3, 2) आणि (2, 3) ची अदलाबदल झाली आहे! एकदा बेरीज आणि एकदा वजाबाकी कर!",
            semi: "बघ! (3, 2) व (2, 3) Swap झाले आहेत! एकदा Add कर आणि एकदा Subtract कर!",
            en: "Look! (3, 2) & (2, 3) are swapped! Just Add once and Subtract once!",
          },
        },
      ],
      caption: {
        mr: "बेरीज: 5x+5y=225 ⇒ x+y=45 | वजाबाकी: x−y=−5. आता उत्तर एका सेकंदात निघेल!",
        semi: "Add केल्यावर x + y = 45 आणि Subtract केल्यावर x − y = −5 मिळते!",
        en: "Adding gives x + y = 45 and subtracting gives x − y = −5!",
      },
    },
    {
      id: "alg1-p4",
      pageNumber: 4,
      tag: {
        mr: "पान ४ • रियल-लाइफ मिशन!",
        semi: "Page 4 • Real-Life Mission Quest!",
        en: "Page 4 • Real-Life Mission Quest!",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/alg1/aarav-thinking.png",
      cutoutAlt: "Aarav waiting for you to solve the canteen mission",
      cutoutSide: "left",
      bubbles: [
        {
          speaker: "आरव (Aarav)",
          align: "left",
          tone: "blue",
          text: {
            mr: "आता तुझी पाळी! खालील मिशन सोडवून वडापाव व लस्सीची खरी किंमत सांग!",
            semi: "आता तुमची पाळी! खालचा Mission सोडवून वडापाव व लस्सीची किंमत काढा!",
            en: "Your turn! Solve the mission below to crack the canteen bill!",
          },
        },
      ],
      caption: {
        mr: "समीकरणे जोडून (x + y) + (x − y) = 45 + (−5) म्हणजे 2x = 40 तपासा!",
        semi: "Hint: दोन्ही Add करा ⇒ 2x = 40 ⇒ x काढा!",
        en: "Hint: Add (x + y) and (x − y) to get 2x = 40!",
      },
      mission: {
        badge: {
          mr: "मिशन #1 • कॅन्टीन बिल क्रॅक करा",
          semi: "Mission #1 • Crack the Bill",
          en: "Mission #1 • Crack the Bill",
        },
        prompt: {
          mr: "जर x + y = 45 आणि x − y = −5 असेल, तर १ वडापाव (x) व १ लस्सी (y) किती रुपयांची?",
          semi: "x + y = 45 आणि x − y = −5 वरून 1 Vada Pav (x) व 1 Lassi (y) ची किंमत निवडा:",
          en: "If x + y = 45 and x − y = −5, find 1 Vada Pav (x) & 1 Lassi (y):",
        },
        equationLatex: "(x + y) + (x - y) = 45 - 5",
        options: [
          {
            id: "opt-a",
            label: "Vada Pav x = ₹20, Lassi y = ₹25",
            correct: true,
            feedback: {
              mr: "अचूक! 3(20)+2(25) = 60+50 = ₹110 आणि 2(20)+3(25) = 40+75 = ₹115! मिशन पूर्ण!",
              semi: "बरोबर! 3(20)+2(25) = ₹110 आणि 2(20)+3(25) = ₹115. Mission Complete!",
              en: "Bullseye! 3(20)+2(25) = ₹110 and 2(20)+3(25) = ₹115. Mission Complete!",
            },
          },
          {
            id: "opt-b",
            label: "Vada Pav x = ₹25, Lassi y = ₹20",
            correct: false,
            feedback: {
              mr: "जवळपास! पण 3(25)+2(20) = ₹115 होते (आरवचे बिल ₹110 होते). पुन्हा प्रयत्न करा!",
              semi: "थोडे चुकले: 3(25)+2(20) = ₹115 होते, पण आरवचे बिल ₹110 होते!",
              en: "Close! 3(25)+2(20) = ₹115, whereas Aarav paid ₹110. Try again!",
            },
          },
          {
            id: "opt-c",
            label: "Vada Pav x = ₹30, Lassi y = ₹15",
            correct: false,
            feedback: {
              mr: "तपासा: 30 − 15 = +15 येते, −5 नाही! पुन्हा बेरीज करा.",
              semi: "Check: 30 − 15 = +15 होते, −5 नाही! 2x = 40 वरून x काढा.",
              en: "Not quite: 30 − 15 = +15, not −5. Solve 2x = 40 first!",
            },
          },
        ],
      },
    },
    {
      id: "alg1-p5",
      pageNumber: 5,
      tag: {
        mr: "पान ५ • मिशन यशस्वी! 🎉",
        semi: "Page 5 • Mission Accomplished!",
        en: "Page 5 • Mission Complete!",
      },
      backdrop: "scene",
      sceneImage: "/comics/alg1/victory-scene.webp",
      sceneAlt: "Aarav and Sai high-fiving after solving the linear equations mission",
      equationBannerLatex: "(x, y) = (20, 25)",
      bubbles: [
        {
          speaker: "आरव & सई",
          align: "left",
          tone: "emerald",
          text: {
            mr: "जमलं! वडापाव ₹२० आणि लस्सी ₹२५! आता हेच उत्तर 3D ग्राफ व तराजूवर प्रत्यक्ष पाहूया!",
            semi: "जमलं! Vada Pav ₹20 आणि Lassi ₹25! आता हेच 3D Balance व Graph वर बघूया!",
            en: "Cracked it! (20, 25)! Now let's see how equations intersect in 3D!",
          },
        },
      ],
      caption: {
        mr: "कॉमिक पूर्ण झाली! आता खालील 3D मॉड्यूल्स उघडून सर्व बोर्ड प्रश्न सोडवा.",
        semi: "Comic Complete! आता खालचे interactive 3D Labs उघडा.",
        en: "Comic Complete! Jump straight into the 3D Elimination & Graph Labs below.",
      },
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: Balance Lab उघडा →",
        semi: "Open M1: Elimination 3D →",
        en: "Open M1: Elimination 3D →",
      },
      href: "/books/algebra/linear-equations/elimination-basics/",
      primary: true,
    },
    {
      label: {
        mr: "M2: 3D आलेख पहा →",
        semi: "Open M2: 3D Graph →",
        en: "Open M2: 3D Graph →",
      },
      href: "/books/algebra/linear-equations/graphical-method/",
    },
  ],
};
