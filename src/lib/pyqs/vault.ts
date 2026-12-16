import type { PyqVaultEntry } from "@/lib/pyqs/types";

export interface PyqSectionScoreMeta {
  id: string;
  totalMarks: number;
  maxCountedQuestions?: number;
  attemptRule: string;
  questionIds: string[];
}

export interface PyqPaperScoreMeta {
  id: string;
  maxMarks: number;
  sections: PyqSectionScoreMeta[];
}

/** 5-Year (2022–2026) Maharashtra SSC March Board Exam Vault Index (10 Papers). */
export const SSC_PYQ_VAULT: PyqVaultEntry[] = [
  {
    id: "2026-march-algebra",
    year: 2026,
    subject: "algebra",
    session: { mr: "मार्च २०२६", semi: "March 2026", en: "March 2026" },
    paperCode: "Code (71) • Board Official (6 Mar 2026)",
    maxMarks: 40,
    durationMinutes: 120,
    highlights: {
      mr: "ताजा मार्च २०२६ पेपर • ४० गुण, ग्राफ सारणी कृती, आलेख व वृत्तालेख",
      semi: "Latest March 2026 • 40 Marks, Graph Table Activity, Shares & Pie Chart",
      en: "Latest March 2026 • 40 Marks, Graph Table Activity, GST & Pie Chart",
    },
    isLive: true,
  },
  {
    id: "2026-march-geometry",
    year: 2026,
    subject: "geometry",
    session: { mr: "मार्च २०२६", semi: "March 2026", en: "March 2026" },
    paperCode: "Code (71) • Board Official (9 Mar 2026)",
    maxMarks: 40,
    durationMinutes: 120,
    highlights: {
      mr: "संपूर्ण ४० गुण • ६ आकृती प्रश्न, ५ कृती, प्रमेये, रचना व गरुड HOTS",
      semi: "Latest March 2026 • 40 Marks, 6 Figure Qs, Proofs & Constructions",
      en: "Latest March 2026 • 40 Marks, 6 Figure Qs, Proofs & Constructions",
    },
    isLive: true,
  },
  {
    id: "2025-march-algebra",
    year: 2025,
    subject: "algebra",
    session: { mr: "मार्च २०२५", semi: "March 2025", en: "March 2025" },
    paperCode: "Code (71) • Board Official (5 Mar 2025)",
    maxMarks: 40,
    durationMinutes: 120,
    highlights: {
      mr: "संपूर्ण ४० गुण • सारणी कृती, शेअर्स, मध्य/मध्यक, आयतालेख व रक्तगट वृत्तालेख",
      semi: "March 2025 Official • 40 Marks, Table Activity, Shares, Median & Pie Chart",
      en: "March 2025 Official • 40 Marks, Table Activity, Shares, Histogram & Pie Chart",
    },
    isLive: true,
  },
  {
    id: "2025-march-geometry",
    year: 2025,
    subject: "geometry",
    session: { mr: "मार्च २०२५", semi: "March 2025", en: "March 2025" },
    paperCode: "Code (71) • Board Official (7 Mar 2025)",
    maxMarks: 40,
    durationMinutes: 120,
    highlights: {
      mr: "संपूर्ण ४० गुण • ११ आकृती प्रश्न, ५ कृती, प्रमेय, शंकूछेद व अर्धवर्तुळ HOTS",
      semi: "March 2025 Official • 40 Marks, 11 Figure Qs, Proofs, Frustum & Semicircle",
      en: "March 2025 Official • 40 Marks, 11 Figure Qs, Proofs, Frustum & Semicircle",
    },
    isLive: true,
  },
  {
    id: "2024-march-algebra",
    year: 2024,
    subject: "algebra",
    session: { mr: "मार्च २०२४", semi: "March 2024", en: "March 2024" },
    paperCode: "Code (71) • N 619 (E) / N 620 (M)",
    maxMarks: 40,
    durationMinutes: 120,
    highlights: {
      mr: "संपूर्ण ४० गुण • ४ MCQs, कृती, HOTS व वृत्तालेख",
      semi: "40 Marks • Complete N 619/620 + Solutions",
      en: "40 Marks • Complete N 619/620 + Step Solutions",
    },
    isLive: true,
  },
  {
    id: "2024-march-geometry",
    year: 2024,
    subject: "geometry",
    session: { mr: "मार्च २०२४", semi: "March 2024", en: "March 2024" },
    paperCode: "Code (71) • Board Official (15 Mar 2024)",
    maxMarks: 40,
    durationMinutes: 120,
    highlights: {
      mr: "संपूर्ण ४० गुण • ६ आकृती प्रश्न, कृती, प्रमेये व रचना",
      semi: "40 Marks • 6 Figure Qs, Activities, Theorems & Constructions",
      en: "40 Marks • 6 Figure Qs, Activities, Proofs & Constructions",
    },
    isLive: true,
  },
  {
    id: "2023-march-algebra",
    year: 2023,
    subject: "algebra",
    session: { mr: "मार्च २०२३", semi: "March 2023", en: "March 2023" },
    paperCode: "Code (71) • Board Official (13 Mar 2023)",
    maxMarks: 40,
    durationMinutes: 120,
    highlights: {
      mr: "मार्च २०२३ अधिकृत पेपर • ४० गुण, GST सेवाबीजक, शेअर्स सारणी, वारंवारता बहुभुज व वृत्तालेख",
      semi: "March 2023 Official • 40 Marks, Tax Invoice, Shares Table, Polygon & Pie Chart",
      en: "March 2023 Official • 40 Marks, GST Tax Invoice, Shares Table, Polygon & Pie Chart",
    },
    isLive: true,
  },
  {
    id: "2023-march-geometry",
    year: 2023,
    subject: "geometry",
    session: { mr: "मार्च २०२३", semi: "March 2023", en: "March 2023" },
    paperCode: "Code (71) • Board Official (15 Mar 2023)",
    maxMarks: 40,
    durationMinutes: 120,
    highlights: {
      mr: "मार्च २०२३ अधिकृत पेपर • ४० गुण, ६ प्रश्न आकृत्या, वर्तुळ प्रमेय, रचना व शंकूछेद",
      semi: "March 2023 Official • 40 Marks, 6 Figure Qs, Circle Theorem, Construction & Frustum",
      en: "March 2023 Official • 40 Marks, 6 Figure Qs, Circle Theorem, Construction & Frustum",
    },
    isLive: true,
  },
  {
    id: "2022-march-algebra",
    year: 2022,
    subject: "algebra",
    session: { mr: "मार्च २०२२", semi: "March 2022", en: "March 2022" },
    paperCode: "Code (71) • Board Set 1 (24 Mar 2022)",
    maxMarks: 40,
    durationMinutes: 135,
    highlights: {
      mr: "मार्च २०२२ Set 1 • ४० गुण, निश्चयक कृती, पत्ते संभाव्यता व आलेख",
      semi: "March 2022 Set 1 • 40 Marks, Determinant Activity, Cards & Graph",
      en: "March 2022 Set 1 • 40 Marks, Determinant Activity, Cards Probability & Graph",
    },
    specialNote: {
      mr: "२०२२ COVID वर्ष (२ तास १५ मिनिटे • कमी अभ्यासक्रम)",
      semi: "2022 Pandemic Set 1 (2h 15m • Reduced Syllabus)",
      en: "2022 Pandemic Set 1 (2h 15m • Reduced Syllabus)",
    },
    isLive: true,
  },
  {
    id: "2022-march-geometry",
    year: 2022,
    subject: "geometry",
    session: { mr: "मार्च २०२२", semi: "March 2022", en: "March 2022" },
    paperCode: "Code (71) • Board Set 1 (26 Mar 2022)",
    maxMarks: 40,
    durationMinutes: 135,
    highlights: {
      mr: "मार्च २०२२ Set 1 • ४० गुण, ९ आकृत्या, चक्रीय चौकोन प्रमेय व एककेंद्री स्पर्शिका रचना",
      semi: "March 2022 Set 1 • 40 Marks, 9 Figure Qs, Cyclic Quad Theorem & Constructions",
      en: "March 2022 Set 1 • 40 Marks, 9 Figure Qs, Cyclic Quad Theorem & Constructions",
    },
    specialNote: {
      mr: "२०२२ COVID वर्ष (२ तास १५ मिनिटे • कमी अभ्यासक्रम)",
      semi: "2022 Pandemic Set 1 (2h 15m • Reduced Syllabus)",
      en: "2022 Pandemic Set 1 (2h 15m • Reduced Syllabus)",
    },
    isLive: true,
  },
];


export const LIVE_PYQ_PAPER_IDS: string[] = SSC_PYQ_VAULT
  .filter((entry) => entry.isLive)
  .map((entry) => entry.id);

export const PYQ_SCORE_META: Record<string, PyqPaperScoreMeta> = {
  "2026-march-algebra": {
    "id": "2026-march-algebra",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2026-alg-1a-1",
          "2026-alg-1a-2",
          "2026-alg-1a-3",
          "2026-alg-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2026-alg-1b-1",
          "2026-alg-1b-2",
          "2026-alg-1b-3",
          "2026-alg-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2026-alg-2a-1",
          "2026-alg-2a-2",
          "2026-alg-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2026-alg-2b-1",
          "2026-alg-2b-2",
          "2026-alg-2b-3",
          "2026-alg-2b-4",
          "2026-alg-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2026-alg-3a-1",
          "2026-alg-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2026-alg-3b-1",
          "2026-alg-3b-2",
          "2026-alg-3b-3",
          "2026-alg-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2026-alg-4-1",
          "2026-alg-4-2",
          "2026-alg-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2026-alg-5-1",
          "2026-alg-5-2"
        ]
      }
    ]
  },
  "2026-march-geometry": {
    "id": "2026-march-geometry",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2026-geo-1a-1",
          "2026-geo-1a-2",
          "2026-geo-1a-3",
          "2026-geo-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2026-geo-1b-1",
          "2026-geo-1b-2",
          "2026-geo-1b-3",
          "2026-geo-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "maxCountedQuestions": 2,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2026-geo-2a-1",
          "2026-geo-2a-2",
          "2026-geo-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "maxCountedQuestions": 4,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2026-geo-2b-1",
          "2026-geo-2b-2",
          "2026-geo-2b-3",
          "2026-geo-2b-4",
          "2026-geo-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "maxCountedQuestions": 1,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2026-geo-3a-1",
          "2026-geo-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "maxCountedQuestions": 2,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2026-geo-3b-1",
          "2026-geo-3b-2",
          "2026-geo-3b-3",
          "2026-geo-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "maxCountedQuestions": 2,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2026-geo-4-1",
          "2026-geo-4-2",
          "2026-geo-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "maxCountedQuestions": 1,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2026-geo-5-1",
          "2026-geo-5-2"
        ]
      }
    ]
  },
  "2025-march-algebra": {
    "id": "2025-march-algebra",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2025-alg-1a-1",
          "2025-alg-1a-2",
          "2025-alg-1a-3",
          "2025-alg-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2025-alg-1b-1",
          "2025-alg-1b-2",
          "2025-alg-1b-3",
          "2025-alg-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "maxCountedQuestions": 2,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2025-alg-2a-1",
          "2025-alg-2a-2",
          "2025-alg-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "maxCountedQuestions": 4,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2025-alg-2b-1",
          "2025-alg-2b-2",
          "2025-alg-2b-3",
          "2025-alg-2b-4",
          "2025-alg-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "maxCountedQuestions": 1,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2025-alg-3a-1",
          "2025-alg-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "maxCountedQuestions": 2,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2025-alg-3b-1",
          "2025-alg-3b-2",
          "2025-alg-3b-3",
          "2025-alg-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "maxCountedQuestions": 2,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2025-alg-4-1",
          "2025-alg-4-2",
          "2025-alg-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "maxCountedQuestions": 1,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2025-alg-5-1",
          "2025-alg-5-2"
        ]
      }
    ]
  },
  "2025-march-geometry": {
    "id": "2025-march-geometry",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2025-geo-1a-1",
          "2025-geo-1a-2",
          "2025-geo-1a-3",
          "2025-geo-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2025-geo-1b-1",
          "2025-geo-1b-2",
          "2025-geo-1b-3",
          "2025-geo-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "maxCountedQuestions": 2,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2025-geo-2a-1",
          "2025-geo-2a-2",
          "2025-geo-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "maxCountedQuestions": 4,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2025-geo-2b-1",
          "2025-geo-2b-2",
          "2025-geo-2b-3",
          "2025-geo-2b-4",
          "2025-geo-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "maxCountedQuestions": 1,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2025-geo-3a-1",
          "2025-geo-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "maxCountedQuestions": 2,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2025-geo-3b-1",
          "2025-geo-3b-2",
          "2025-geo-3b-3",
          "2025-geo-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "maxCountedQuestions": 2,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2025-geo-4-1",
          "2025-geo-4-2",
          "2025-geo-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "maxCountedQuestions": 1,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2025-geo-5-1",
          "2025-geo-5-2"
        ]
      }
    ]
  },
  "2024-march-algebra": {
    "id": "2024-march-algebra",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2024-alg-1a-1",
          "2024-alg-1a-2",
          "2024-alg-1a-3",
          "2024-alg-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2024-alg-1b-1",
          "2024-alg-1b-2",
          "2024-alg-1b-3",
          "2024-alg-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2024-alg-2a-1",
          "2024-alg-2a-2",
          "2024-alg-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2024-alg-2b-1",
          "2024-alg-2b-2",
          "2024-alg-2b-3",
          "2024-alg-2b-4",
          "2024-alg-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2024-alg-3a-1",
          "2024-alg-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2024-alg-3b-1",
          "2024-alg-3b-2",
          "2024-alg-3b-3",
          "2024-alg-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2024-alg-4-1",
          "2024-alg-4-2",
          "2024-alg-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2024-alg-5-1",
          "2024-alg-5-2"
        ]
      }
    ]
  },
  "2024-march-geometry": {
    "id": "2024-march-geometry",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2024-geo-1a-1",
          "2024-geo-1a-2",
          "2024-geo-1a-3",
          "2024-geo-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2024-geo-1b-1",
          "2024-geo-1b-2",
          "2024-geo-1b-3",
          "2024-geo-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2024-geo-2a-1",
          "2024-geo-2a-2",
          "2024-geo-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2024-geo-2b-1",
          "2024-geo-2b-2",
          "2024-geo-2b-3",
          "2024-geo-2b-4",
          "2024-geo-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2024-geo-3a-1",
          "2024-geo-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2024-geo-3b-1",
          "2024-geo-3b-2",
          "2024-geo-3b-3",
          "2024-geo-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2024-geo-4-1",
          "2024-geo-4-2",
          "2024-geo-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2024-geo-5-1",
          "2024-geo-5-2"
        ]
      }
    ]
  },
  "2023-march-algebra": {
    "id": "2023-march-algebra",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2023-alg-1a-1",
          "2023-alg-1a-2",
          "2023-alg-1a-3",
          "2023-alg-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2023-alg-1b-1",
          "2023-alg-1b-2",
          "2023-alg-1b-3",
          "2023-alg-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2023-alg-2a-1",
          "2023-alg-2a-2",
          "2023-alg-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2023-alg-2b-1",
          "2023-alg-2b-2",
          "2023-alg-2b-3",
          "2023-alg-2b-4",
          "2023-alg-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2023-alg-3a-1",
          "2023-alg-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2023-alg-3b-1",
          "2023-alg-3b-2",
          "2023-alg-3b-3",
          "2023-alg-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2023-alg-4-1",
          "2023-alg-4-2",
          "2023-alg-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2023-alg-5-1",
          "2023-alg-5-2"
        ]
      }
    ]
  },
  "2023-march-geometry": {
    "id": "2023-march-geometry",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2023-geo-1a-1",
          "2023-geo-1a-2",
          "2023-geo-1a-3",
          "2023-geo-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2023-geo-1b-1",
          "2023-geo-1b-2",
          "2023-geo-1b-3",
          "2023-geo-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2023-geo-2a-1",
          "2023-geo-2a-2",
          "2023-geo-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2023-geo-2b-1",
          "2023-geo-2b-2",
          "2023-geo-2b-3",
          "2023-geo-2b-4",
          "2023-geo-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2023-geo-3a-1",
          "2023-geo-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2023-geo-3b-1",
          "2023-geo-3b-2",
          "2023-geo-3b-3",
          "2023-geo-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2023-geo-4-1",
          "2023-geo-4-2",
          "2023-geo-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2023-geo-5-1",
          "2023-geo-5-2"
        ]
      }
    ]
  },
  "2022-march-algebra": {
    "id": "2022-march-algebra",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2022-alg-1a-1",
          "2022-alg-1a-2",
          "2022-alg-1a-3",
          "2022-alg-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2022-alg-1b-1",
          "2022-alg-1b-2",
          "2022-alg-1b-3",
          "2022-alg-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2022-alg-2a-1",
          "2022-alg-2a-2",
          "2022-alg-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2022-alg-2b-1",
          "2022-alg-2b-2",
          "2022-alg-2b-3",
          "2022-alg-2b-4",
          "2022-alg-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2022-alg-3a-1",
          "2022-alg-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2022-alg-3b-1",
          "2022-alg-3b-2",
          "2022-alg-3b-3",
          "2022-alg-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2022-alg-4-1",
          "2022-alg-4-2",
          "2022-alg-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2022-alg-5-1",
          "2022-alg-5-2"
        ]
      }
    ]
  },
  "2022-march-geometry": {
    "id": "2022-march-geometry",
    "maxMarks": 40,
    "sections": [
      {
        "id": "q1a",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2022-geo-1a-1",
          "2022-geo-1a-2",
          "2022-geo-1a-3",
          "2022-geo-1a-4"
        ]
      },
      {
        "id": "q1b",
        "totalMarks": 4,
        "attemptRule": "4/4",
        "questionIds": [
          "2022-geo-1b-1",
          "2022-geo-1b-2",
          "2022-geo-1b-3",
          "2022-geo-1b-4"
        ]
      },
      {
        "id": "q2a",
        "totalMarks": 4,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2022-geo-2a-1",
          "2022-geo-2a-2",
          "2022-geo-2a-3"
        ]
      },
      {
        "id": "q2b",
        "totalMarks": 8,
        "attemptRule": "Any 4 of 5",
        "questionIds": [
          "2022-geo-2b-1",
          "2022-geo-2b-2",
          "2022-geo-2b-3",
          "2022-geo-2b-4",
          "2022-geo-2b-5"
        ]
      },
      {
        "id": "q3a",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2022-geo-3a-1",
          "2022-geo-3a-2"
        ]
      },
      {
        "id": "q3b",
        "totalMarks": 6,
        "attemptRule": "Any 2 of 4",
        "questionIds": [
          "2022-geo-3b-1",
          "2022-geo-3b-2",
          "2022-geo-3b-3",
          "2022-geo-3b-4"
        ]
      },
      {
        "id": "q4",
        "totalMarks": 8,
        "attemptRule": "Any 2 of 3",
        "questionIds": [
          "2022-geo-4-1",
          "2022-geo-4-2",
          "2022-geo-4-3"
        ]
      },
      {
        "id": "q5",
        "totalMarks": 3,
        "attemptRule": "Any 1 of 2",
        "questionIds": [
          "2022-geo-5-1",
          "2022-geo-5-2"
        ]
      }
    ]
  }
};
