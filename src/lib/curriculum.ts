import type { LocalizedText } from "./i18n";

export type BookId = "algebra" | "geometry";

export interface ChapterMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  topicsCount: number;
  sizeMb: string;
  isDemoReady?: boolean;
  href: string;
  accentBg: string;
  accentText: string;
}

export interface BookMeta {
  id: BookId;
  partLabel: LocalizedText;
  title: LocalizedText;
  shortTitle: string;
  description: LocalizedText;
  gradient: string;
  badgeBg: string;
  chapters: ChapterMeta[];
}

export const SSC_BOOKS: BookMeta[] = [
  {
    id: "algebra",
    partLabel: {
      mr: "गणित भाग - १",
      semi: "Mathematics Part - I",
      en: "Mathematics Part - I",
    },
    title: {
      mr: "बीजगणित (Algebra)",
      semi: "Algebra (बीजगणित)",
      en: "Algebra",
    },
    shortTitle: "Algebra",
    description: {
      mr: "आलेख, वर्गसमीकरणे, अंकगणिती श्रेढी, अर्थनियोजन, संभाव्यता व सांख्यिकी",
      semi: "Linear Graphs, Quadratics, A.P., Financial Planning, Probability & Stats",
      en: "Graphs, Equations, A.P., Financial Planning, Probability & Statistics",
    },
    gradient: "from-indigo-700 via-blue-700 to-sky-600",
    badgeBg: "bg-indigo-100 text-indigo-800",
    chapters: [
      {
        id: "linear-equations",
        number: 1,
        title: {
          mr: "दोन चलांतील रेषीय समीकरणे",
          semi: "Linear Equations in Two Variables",
          en: "Linear Equations in Two Variables",
        },
        subtitle: {
          mr: "निरसन (1.1), आलेख (1.2), क्रेमर (1.3), 1.4–1.5, संकीर्ण 1 + गेम",
          semi: "Sets 1.1–1.5, Problem Set 1 (Q1–Q7★), 3D Labs & Game",
          en: "Full Chapter 1: 3D Graph, Balance, Cramer, Boat & Game",
        },
        topicsCount: 4,
        sizeMb: "2.1 MB",
        isDemoReady: true,
        href: "/books/algebra/linear-equations/",
        accentBg: "bg-indigo-50",
        accentText: "text-indigo-700",
      },
      {
        id: "quadratic-equations",
        number: 2,
        title: {
          mr: "वर्गसमीकरणे",
          semi: "Quadratic Equations (वर्गसमीकरणे)",
          en: "Quadratic Equations",
        },
        subtitle: {
          mr: "सामान्यरूप (2.1), अवयव-पूर्ण वर्ग (2.2–2.3), सूत्र Δ (2.4–2.5), संकीर्ण २ + 60s गेम",
          semi: "3D Parabola, Square Tiles, Formula Δ, Sets 2.1–2.6, PS 2 & Game",
          en: "4 Modules (Sets 2.1–2.6, Problem Set 2) + 60s Challenge",
        },
        topicsCount: 4,
        sizeMb: "2.1 MB",
        isDemoReady: true,
        href: "/books/algebra/quadratic-equations/",
        accentBg: "bg-blue-50",
        accentText: "text-blue-700",
      },
      {
        id: "arithmetic-progression",
        number: 3,
        title: {
          mr: "अंकगणिती श्रेढी",
          semi: "Arithmetic Progression (अंकगणिती श्रेढी)",
          en: "Arithmetic Progression",
        },
        subtitle: {
          mr: "क्रमिका व A.P. (3.1), tn पद (3.2), Sn बेरीज (3.3), उपयोजन व संकीर्ण ३ (3.4) + 60s गेम",
          semi: "3D Staircase d, tn Blocks, Gauss Pairing Sn, Sets 3.1–3.4, PS 3 & Game",
          en: "4 Modules (Sets 3.1–3.4, Problem Set 3) + 60s Challenge",
        },
        topicsCount: 4,
        sizeMb: "2.0 MB",
        isDemoReady: true,
        href: "/books/algebra/arithmetic-progression/",
        accentBg: "bg-sky-50",
        accentText: "text-sky-700",
      },
      {
        id: "financial-planning",
        number: 4,
        title: {
          mr: "अर्थनियोजन",
          semi: "Financial Planning (GST & Shares)",
          en: "Financial Planning",
        },
        subtitle: {
          mr: "GST (4.1), साखळी व ITC (4.2, 4A), शेअर्स व RoR (4.3), दलाली MF व 4B (4.4) + 60s गेम",
          semi: "3D GST Funnel (4.1), ITC (4.2, 4A), Dividend-on-FV (4.3), Brokerage & SIP (4.4, 4B) + Game",
          en: "4 Modules (Sets 4.1–4.4, Problem Sets 4A & 4B) + 60s Challenge",
        },
        topicsCount: 4,
        sizeMb: "2.2 MB",
        isDemoReady: true,
        href: "/books/algebra/financial-planning/",
        accentBg: "bg-cyan-50",
        accentText: "text-cyan-700",
      },
      {
        id: "probability",
        number: 5,
        title: {
          mr: "संभाव्यता",
          semi: "Probability (संभाव्यता)",
          en: "Probability",
        },
        subtitle: {
          mr: "यादृच्छिक प्रयोग (5.1), नमुना अवकाश (5.2), घटना (5.3), संभाव्यता P(A) व संकीर्ण ५ + गेम",
          semi: "3D Chit Box, Dice, 52 Cards (5.1), Sample Space, Events, P(A) & Game",
          en: "Random Experiments, Sample Space, Events, P(A) (Sets 5.1–5.4, PS 5) + Game",
        },
        topicsCount: 4,
        sizeMb: "2.1 MB",
        isDemoReady: true,
        href: "/books/algebra/probability/",
        accentBg: "bg-violet-50",
        accentText: "text-violet-700",
      },
      {
        id: "statistics",
        number: 6,
        title: {
          mr: "सांख्यिकी",
          semi: "Statistics (मध्य, मध्यक, बहुलक)",
          en: "Statistics",
        },
        subtitle: {
          mr: "मध्य, मध्यक, बहुलक, आयतालेख व वृत्तालेख",
          semi: "Mean, Median, Mode, Histogram & 3D Pie Diagram",
          en: "Mean, Median, Mode, Histograms & Pie Charts",
        },
        topicsCount: 4,
        sizeMb: "2.2 MB",
        isDemoReady: true,
        href: "/books/algebra/statistics/",
        accentBg: "bg-teal-50",
        accentText: "text-teal-700",
      },
    ],
  },
  {
    id: "geometry",
    partLabel: {
      mr: "गणित भाग - २",
      semi: "Mathematics Part - II",
      en: "Mathematics Part - II",
    },
    title: {
      mr: "भूमिती (Geometry)",
      semi: "Geometry (भूमिती)",
      en: "Geometry",
    },
    shortTitle: "Geometry",
    description: {
      mr: "समरूपता, वर्तुळ, त्रिकोणमिती आणि ३D महत्त्वमापन",
      semi: "Similarity, Circle, Trigonometry & 3D Mensuration",
      en: "Similarity, Pythagoras, Circle, Trigonometry & Mensuration",
    },
    gradient: "from-emerald-700 via-teal-700 to-cyan-600",
    badgeBg: "bg-emerald-100 text-emerald-800",
    chapters: [
      {
        id: "similarity",
        number: 1,
        title: {
          mr: "समरूपता",
          semi: "Similarity (समरूपता)",
          en: "Similarity",
        },
        subtitle: {
          mr: "४ मॉड्यूल्स (1.1–1.4 व संकीर्ण 1) + कथा + ऑडिओ व गेम",
          semi: "4 Modules (Sets 1.1–1.4 & PS 1) + Story + Audio & Game",
          en: "4 Complete Modules (Sets 1.1–1.4, PS 1) + 3D + Game",
        },
        topicsCount: 4,
        sizeMb: "3.2 MB",
        isDemoReady: true,
        href: "/books/geometry/similarity/",
        accentBg: "bg-emerald-50",
        accentText: "text-emerald-700",
      },
      {
        id: "pythagoras",
        number: 2,
        title: {
          mr: "पायथागोरसचे प्रमेय",
          semi: "Pythagoras Theorem",
          en: "Pythagoras Theorem",
        },
        subtitle: {
          mr: "त्रिकुटे, 30-60-90, भूमितीमध्य व अपोलोनियस प्रमेय",
          semi: "3D Side-Squares, Special ∠s, Audio & Challenge Game",
          en: "Triplets, 30-60-90, Geometric Mean & Apollonius",
        },
        topicsCount: 4,
        sizeMb: "2.2 MB",
        isDemoReady: true,
        href: "/books/geometry/pythagoras/",
        accentBg: "bg-teal-50",
        accentText: "text-teal-700",
      },
      {
        id: "circle",
        number: 3,
        title: {
          mr: "वर्तुळ",
          semi: "Circle (वर्तुळ व स्पर्शिका)",
          en: "Circle",
        },
        subtitle: {
          mr: "स्पर्शिका, चक्रीय चौकोन, जीवा (3.1–3.5) + संकीर्ण ३ + गेम",
          semi: "4 Modules: Tangents, Cyclic Quad, Chords & PS 3 + Game",
          en: "Complete Ch. 3: Sets 3.1–3.5 & Problem Set 3 + Game",
        },
        topicsCount: 4,
        sizeMb: "2.6 MB",
        isDemoReady: true,
        href: "/books/geometry/circle/",
        accentBg: "bg-sky-50",
        accentText: "text-sky-700",
      },
      {
        id: "constructions",
        number: 4,
        title: {
          mr: "भौमितिक रचना",
          semi: "Geometric Constructions",
          en: "Geometric Constructions",
        },
        subtitle: {
          mr: "समरूप त्रिकोण (4.1) + स्पर्शिका (4.2) + संकीर्ण 4 (M1–M4) + गेम",
          semi: "Sets 4.1–4.2 + Problem Set 4 (M1–M4) + Game",
          en: "Complete Chapter 4 (M1–M4: Sets 4.1–4.2 & PS 4) + Game",
        },
        topicsCount: 4,
        sizeMb: "3.2 MB",
        isDemoReady: true,
        href: "/books/geometry/constructions/",
        accentBg: "bg-amber-50",
        accentText: "text-amber-700",
      },
      {
        id: "coordinate-geometry",
        number: 5,
        title: {
          mr: "निर्देशक भूमिती",
          semi: "Co-ordinate Geometry",
          en: "Co-ordinate Geometry",
        },
        subtitle: {
          mr: "४ मॉड्यूल्स (5.1–5.3 & संकीर्ण ५★) + कथा + गेम",
          semi: "4 Modules (5.1–5.3 & PS 5★) + Story + Game",
          en: "4 Complete Modules + Interactive 3D XY Plane + Game",
        },
        topicsCount: 4,
        sizeMb: "3.7 MB",
        isDemoReady: true,
        href: "/books/geometry/coordinate-geometry/",
        accentBg: "bg-indigo-50",
        accentText: "text-indigo-700",
      },
      {
        id: "trigonometry",
        number: 6,
        title: {
          mr: "त्रिकोणमिती",
          semi: "Trigonometry (त्रिकोणमिती)",
          en: "Trigonometry",
        },
        subtitle: {
          mr: "सर्व ४ ३D भाग + ऑडिओ + सरावसंच 6.1, 6.2 व संकीर्ण 6",
          semi: "All 4 3D Modules + Audio + Sets 6.1, 6.2 & Problem Set 6",
          en: "All 4 3D Modules + Audio + Complete Exercises Live",
        },
        topicsCount: 4,
        sizeMb: "3.9 MB",
        isDemoReady: true,
        href: "/books/geometry/trigonometry/",
        accentBg: "bg-purple-50",
        accentText: "text-purple-700",
      },
      {
        id: "mensuration",
        number: 7,
        title: {
          mr: "महत्त्वमापन",
          semi: "Mensuration (क्षेत्रफळ व घनफळ)",
          en: "Mensuration",
        },
        subtitle: {
          mr: "सर्व ४ ३D भाग + ऑडिओ + सरावसंच 7.1–7.4 व संकीर्ण 7",
          semi: "All 4 3D Modules + Audio + Sets 7.1–7.4 & Problem Set 7",
          en: "All 4 3D Modules + Audio + Sets 7.1–7.4 & Problem Set 7",
        },
        topicsCount: 4,
        sizeMb: "4.6 MB",
        isDemoReady: true,
        href: "/books/geometry/mensuration/",
        accentBg: "bg-orange-50",
        accentText: "text-orange-700",
      },
    ],
  },
];
