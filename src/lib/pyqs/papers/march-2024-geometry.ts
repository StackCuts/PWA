import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2024_GEOMETRY: PyqPaper = {
  id: "2024-march-geometry",
  year: 2024,
  session: {
    mr: "मार्च २०२४",
    semi: "March 2024",
    en: "March 2024",
  },
  examDate: "15 March 2024",
  subject: "geometry",
  paperCode: "Code (71) • Board Official (15 Mar 2024)",
  durationMinutes: 120,
  maxMarks: 40,
  highlights: {
    mr: "संपूर्ण ४० गुण • ६ आकृती प्रश्न, कृती, प्रमेये व रचना",
    semi: "40 Marks • 6 Figure Qs, Activities, Theorems & Constructions",
    en: "40 Marks • 6 Figure Qs, Activities, Proofs & Constructions",
  },
  boardNotes: [
    {
      mr: "(i) सर्व प्रश्न सोडविणे आवश्यक आहे.",
      semi: "(i) सर्व प्रश्न सोडविणे आवश्यक आहे (All questions are compulsory).",
      en: "(i) All questions are compulsory.",
    },
    {
      mr: "(ii) गणकयंत्राचा वापर करता येणार नाही.",
      semi: "(ii) कॅल्क्युलेटर वापरता येणार नाही (Use of a calculator is not allowed).",
      en: "(ii) Use of a calculator is not allowed.",
    },
    {
      mr: "(iii) प्रश्नाच्या उजवीकडे दिलेल्या संख्या पूर्ण गुण दर्शवितात.",
      semi: "(iii) उजवीकडील संख्या पूर्ण गुण दर्शवितात (Numbers to the right indicate full marks).",
      en: "(iii) The numbers to the right of the questions indicate full marks.",
    },
    {
      mr: "(iv) प्रत्येक बहुपर्यायी प्रश्नाच्या उत्तराचे [प्र. क्र. 1(A)] मूल्यमापन केवळ प्रथम प्रयत्नातील पर्याय ग्राह्य धरून केले जाईल व त्यालाच गुण दिले जातील.",
      semi: "(iv) बहुपर्यायी प्रश्नांमध्ये [Q. No. 1(A)] केवळ पहिला प्रयत्नच ग्राह्य धरला जाईल.",
      en: "(iv) In case of MCQs [Q. No. 1(A)] only the first attempt will be evaluated and will be given credit.",
    },
    {
      mr: "(v) आवश्यक तेथे अचूक आकृती काढावी; रचनेच्या खुणा पुसू नयेत. प्रमेयाच्या सिद्धतेसाठी आकृती आवश्यक आहे.",
      semi: "(v) आवश्यक तेथे आकृती काढावी व construction marks पुसू नयेत; प्रमेय सिद्धतेसाठी आकृती बंधनकारक आहे.",
      en: "(v) Draw proper figures wherever necessary. Do not erase construction marks. Diagram is essential for theorem proofs.",
    },
  ],
  sections: [
    {
      id: "q1a",
      shortNav: "Q.1(A)",
      title: {
        mr: "१. (A) पुढील प्रत्येक उपप्रश्नासाठी चार पर्यायी उत्तरे दिली आहेत. त्यांपैकी अचूक पर्याय निवडून त्याचे वर्णाक्षर लिहा :",
        semi: "1. (A) अचूक पर्याय निवडून वर्णाक्षर लिहा (Choose the correct alternative) :",
        en: "1. (A) Choose the correct alternative and write its alphabet :",
      },
      instruction: {
        mr: "सर्व ४ उपप्रश्न सोडवा (प्रत्येकी १ गुण)",
        semi: "सर्व 4 उपप्रश्न सोडवा (1 Mark each)",
        en: "Attempt all 4 subquestions (1 Mark each)",
      },
      totalMarks: 4,
      attemptRule: "4/4",
      questions: [
        {
          id: "2024-geo-1a-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "mcq",
          prompt: {
            mr: "खालीलपैकी कोणत्या तारखेतील संख्या हे पायथागोरसचे त्रिकुट आहे ?",
            semi: "खालीलपैकी कोणत्या तारखेतील संख्या हे Pythagorean triplet आहे ?",
            en: "Out of the dates given below which date constitutes a Pythagorean triplet ?",
          },
          options: [
            { label: "A", text: { mr: "`15/08/17`", semi: "`15/8/17`", en: "`15/8/17`" } },
            { label: "B", text: { mr: "`16/08/16`", semi: "`16/8/16`", en: "`16/8/16`" } },
            { label: "C", text: { mr: "`3/5/17`", semi: "`3/5/17`", en: "`3/5/17`" } },
            { label: "D", text: { mr: "`4/9/15`", semi: "`4/9/15`", en: "`4/9/15`" } },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "$17^2 = 289$ आणि $15^2 + 8^2 = 225 + 64 = 289$. म्हणून $15^2 + 8^2 = 17^2$ असल्यामुळे $(15, 8, 17)$ हे पायथागोरसचे त्रिकुट आहे.",
              semi: "$15^2 + 8^2 = 225 + 64 = 289 = 17^2$. म्हणून $(15, 8, 17)$ हे Pythagorean triplet आहे.",
              en: "Here $15^2 + 8^2 = 225 + 64 = 289 = 17^2$. Thus `15/8/17` forms a Pythagorean triplet.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(A) `15/08/17`**",
            semi: "पर्याय **(A) `15/8/17`**",
            en: "Option **(A) `15/8/17`**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(A)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(A)** साठी **1 Mark**.",
            en: "1 Mark for writing option alphabet **(A)**.",
          },
        },
        {
          id: "2024-geo-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती",
            semi: "Ch. 6 • Trigonometry",
            en: "Ch. 6 • Trigonometry",
          },
          type: "mcq",
          prompt: {
            mr: "$\\sin\\theta \\times \\operatorname{cosec}\\theta = \\text{किती ?}$",
            semi: "$\\sin\\theta \\times \\operatorname{cosec}\\theta = \\underline{\\qquad}$",
            en: "$\\sin\\theta \\times \\operatorname{cosec}\\theta = \\underline{\\qquad}$",
          },
          options: [
            { label: "A", text: { mr: "$1$", semi: "$1$", en: "$1$" } },
            { label: "B", text: { mr: "$0$", semi: "$0$", en: "$0$" } },
            { label: "C", text: { mr: "$\\frac{1}{2}$", semi: "$\\frac{1}{2}$", en: "$\\frac{1}{2}$" } },
            { label: "D", text: { mr: "$\\sqrt{2}$", semi: "$\\sqrt{2}$", en: "$\\sqrt{2}$" } },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "$\\operatorname{cosec}\\theta = \\frac{1}{\\sin\\theta}$ असल्याने: $$\\sin\\theta \\times \\operatorname{cosec}\\theta = \\sin\\theta \\times \\frac{1}{\\sin\\theta} = 1$$",
              semi: "$$\\sin\\theta \\times \\operatorname{cosec}\\theta = \\sin\\theta \\times \\frac{1}{\\sin\\theta} = 1$$",
              en: "Since $\\operatorname{cosec}\\theta = \\frac{1}{\\sin\\theta}$, we get $\\sin\\theta \\times \\frac{1}{\\sin\\theta} = 1$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(A) $1$**",
            semi: "पर्याय **(A) $1$**",
            en: "Option **(A) $1$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(A)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(A)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(A)**.",
          },
        },
        {
          id: "2024-geo-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "mcq",
          prompt: {
            mr: "$X$-अक्षाचा चढ $\\underline{\\qquad}$ असतो.",
            semi: "$X$-axis चा slope $\\underline{\\qquad}$ असतो.",
            en: "Slope of $X$-axis is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$1$", semi: "$1$", en: "$1$" } },
            { label: "B", text: { mr: "$-1$", semi: "$-1$", en: "$-1$" } },
            { label: "C", text: { mr: "$0$", semi: "$0$", en: "$0$" } },
            { label: "D", text: { mr: "ठरवता येत नाही", semi: "Cannot be determined", en: "Cannot be determined" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "$X$-अक्षाचा धन दिशेशी होणारा कोन $\\theta = 0^\\circ$ असतो, म्हणून चढ $= \\tan 0^\\circ = 0$.",
              semi: "$X$-axis हा स्वतःशी $0^\\circ$ कोन करतो, म्हणून $\\text{Slope} = \\tan 0^\\circ = 0$.",
              en: "The angle made by the $X$-axis with the positive $X$-axis is $0^\\circ$, so $\\text{Slope} = \\tan 0^\\circ = 0$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $0$**",
            semi: "पर्याय **(C) $0$**",
            en: "Option **(C) $0$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(C)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(C)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(C)**.",
          },
        },
        {
          id: "2024-geo-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "mcq",
          prompt: {
            mr: "$3$ सेमी त्रिज्या असलेल्या वर्तुळातील सर्वांत मोठ्या जीवेची लांबी किती ?",
            semi: "$3\\text{ cm}$ त्रिज्या असलेल्या वर्तुळाची largest chord किती लांबीची असते ?",
            en: "A circle having radius $3\\text{ cm}$, then the length of its largest chord is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$1.5$ सेमी", semi: "$1.5\\text{ cm}$", en: "$1.5\\text{ cm}$" } },
            { label: "B", text: { mr: "$3$ सेमी", semi: "$3\\text{ cm}$", en: "$3\\text{ cm}$" } },
            { label: "C", text: { mr: "$6$ सेमी", semi: "$6\\text{ cm}$", en: "$6\\text{ cm}$" } },
            { label: "D", text: { mr: "$9$ सेमी", semi: "$9\\text{ cm}$", en: "$9\\text{ cm}$" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "वर्तुळाचा **व्यास** ही सर्वांत मोठी जीवा असते: $\\text{व्यास} = 2 \\times \\text{त्रिज्या} = 2 \\times 3 = 6$ सेमी.",
              semi: "Largest chord = Diameter $= 2 \\times r = 2 \\times 3 = 6\\text{ cm}$.",
              en: "The diameter is the largest chord of a circle: $\\text{Diameter} = 2 \\times 3 = 6\\text{ cm}$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $6$ सेमी**",
            semi: "पर्याय **(C) $6\\text{ cm}$**",
            en: "Option **(C) $6\\text{ cm}$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(C)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(C)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(C)**.",
          },
        },
      ],
    },
    {
      id: "q1b",
      shortNav: "Q.1(B)",
      title: {
        mr: "१. (B) खालील उपप्रश्न सोडवा :",
        semi: "1. (B) खालील उपप्रश्न सोडवा (Solve the following subquestions) :",
        en: "1. (B) Solve the following subquestions :",
      },
      instruction: {
        mr: "सर्व ४ उपप्रश्न सोडवा (प्रत्येकी १ गुण)",
        semi: "सर्व 4 उपप्रश्न सोडवा (1 Mark each)",
        en: "Attempt all 4 subquestions (1 Mark each)",
      },
      totalMarks: 4,
      attemptRule: "4/4",
      questions: [
        {
          id: "2024-geo-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "solve",
          prompt: {
            mr: "जर $\\triangle ABC \\sim \\triangle PQR$ आणि $AB : PQ = 2 : 3$, तर $\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)}$ ची किंमत काढा.",
            semi: "जर $\\triangle ABC \\sim \\triangle PQR$ आणि $AB : PQ = 2 : 3$, तर $\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)}$ ची value काढा.",
            en: "If $\\triangle ABC \\sim \\triangle PQR$ and $AB : PQ = 2 : 3$, then find the value of $\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)}$.",
          },
          answerChecks: [
            {
              label: { mr: "गुणोत्तर =", semi: "Ratio =", en: "Ratio =" },
              accepted: ["4/9"],
              placeholder: "4/9",
            },
          ],
          solutionSteps: [
            {
              mr: "समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयानुसार ($\\triangle ABC \\sim \\triangle PQR$):",
              semi: "Theorem of areas of similar triangles नुसार:",
              en: "By the theorem of areas of similar triangles ($\\triangle ABC \\sim \\triangle PQR$):",
            },
            {
              mr: "$$\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2} = \\frac{2^2}{3^2} = \\frac{4}{9}$$",
              semi: "$$\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2} = \\frac{2^2}{3^2} = \\frac{4}{9}$$",
              en: "$$\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2} = \\frac{2^2}{3^2} = \\frac{4}{9}$$",
            },
          ],
          finalAnswer: {
            mr: "$\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\dfrac{4}{9}$",
            semi: "$\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\dfrac{4}{9}$",
            en: "$\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\dfrac{4}{9}$",
          },
          markingScheme: {
            mr: "प्रमेयानुसार $\\frac{AB^2}{PQ^2}$ मांडणी: **½ गुण** • अंतिम उत्तर $\\frac{4}{9}$: **½ गुण**.",
            semi: "$\\frac{AB^2}{PQ^2}$ मांडणी: **½ Mark** • उत्तर $\\frac{4}{9}$: **½ Mark**.",
            en: "½ Mark for formula $\\frac{AB^2}{PQ^2}$ • ½ Mark for $\\frac{4}{9}$.",
          },
        },
        {
          id: "2024-geo-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "solve",
          prompt: {
            mr: "बाह्यस्पर्शी असलेल्या दोन वर्तुळांच्या त्रिज्या अनुक्रमे $5$ सेमी व $3$ सेमी असतील तर त्यांच्या केंद्रांतील अंतर किती असेल ?",
            semi: "$5\\text{ cm}$ व $3\\text{ cm}$ त्रिज्या असलेली दोन वर्तुळे externally touch करत असतील, तर त्यांच्या centres मधील अंतर काढा.",
            en: "Two circles of radii $5\\text{ cm}$ and $3\\text{ cm}$ touch each other externally. Find the distance between their centres.",
          },
          answerChecks: [
            {
              label: { mr: "केंद्रांतील अंतर (सेमी)", semi: "Distance (cm)", en: "Distance (cm)" },
              accepted: ["8", "8cm"],
              placeholder: "8",
            },
          ],
          solutionSteps: [
            {
              mr: "बाह्यस्पर्शी वर्तुळांच्या केंद्रांतील अंतर हे त्यांच्या त्रिज्यांच्या बेरजेइतके असते:",
              semi: "Externally touching circles च्या centres मधील अंतर $= r_1 + r_2$:",
              en: "Distance between centres of externally touching circles equals the sum of their radii:",
            },
            {
              mr: "$$\\text{अंतर} = 5 + 3 = 8\\ \\text{सेमी}$$",
              semi: "$$\\text{Distance} = 5 + 3 = 8\\text{ cm}$$",
              en: "$$\\text{Distance} = 5 + 3 = 8\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "केंद्रांतील अंतर $= 8$ सेमी",
            semi: "$8\\text{ cm}$",
            en: "Distance between centres $= 8\\text{ cm}$",
          },
          markingScheme: {
            mr: "बेरजेचा गुणधर्म ($5+3$): **½ गुण** • अंतिम उत्तर $8$ सेमी: **½ गुण**.",
            semi: "$5 + 3$: **½ Mark** • $8\\text{ cm}$: **½ Mark**.",
            en: "½ Mark for $5 + 3$ • ½ Mark for $8\\text{ cm}$.",
          },
        },
        {
          id: "2024-geo-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "solve",
          prompt: {
            mr: "एका चौरसाचा कर्ण $10\\sqrt{2}$ सेमी असेल तर त्याच्या बाजूची लांबी काढा.",
            semi: "एका square चा diagonal $10\\sqrt{2}\\text{ cm}$ आहे, तर त्याच्या side ची लांबी काढा.",
            en: "Find the side of a square whose diagonal is $10\\sqrt{2}\\text{ cm}$.",
          },
          answerChecks: [
            {
              label: { mr: "बाजू (सेमी)", semi: "Side (cm)", en: "Side (cm)" },
              accepted: ["10", "10cm"],
              placeholder: "10",
            },
          ],
          solutionSteps: [
            {
              mr: "चौरसाचा कर्ण $= \\sqrt{2} \\times \\text{बाजू}$",
              semi: "Formula: $\\text{Diagonal of square} = \\sqrt{2} \\times \\text{side}$",
              en: "Diagonal of a square $= \\sqrt{2} \\times \\text{side}$:",
            },
            {
              mr: "$$10\\sqrt{2} = \\sqrt{2} \\times \\text{बाजू} \\implies \\text{बाजू} = 10\\ \\text{सेमी}$$",
              semi: "$$10\\sqrt{2} = \\sqrt{2} \\times \\text{side} \\implies \\text{side} = 10\\text{ cm}$$",
              en: "$$10\\sqrt{2} = \\sqrt{2} \\times \\text{side} \\implies \\text{side} = 10\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "चौरसाची बाजू $= 10$ सेमी",
            semi: "Side $= 10\\text{ cm}$",
            en: "Side of the square $= 10\\text{ cm}$",
          },
          markingScheme: {
            mr: "सूत्र $\\text{कर्ण} = \\sqrt{2} \\times \\text{बाजू}$: **½ गुण** • उत्तर $10$ सेमी: **½ गुण**.",
            semi: "Formula: **½ Mark** • Side $= 10\\text{ cm}$: **½ Mark**.",
            en: "½ Mark for formula • ½ Mark for $10\\text{ cm}$.",
          },
        },
        {
          id: "2024-geo-1b-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "solve",
          prompt: {
            mr: "रेषेने $X$-अक्षाच्या धन दिशेशी केलेला कोन $45^\\circ$ दिला आहे, त्यावरून त्या रेषेचा चढ काढा.",
            semi: "रेषेने $X$-axis च्या positive direction शी केलेला कोन $\\theta = 45^\\circ$ आहे, तर रेषेचा slope काढा.",
            en: "The angle made by the line with the positive direction of the $X$-axis is $45^\\circ$. Find the slope of the line.",
          },
          answerChecks: [
            {
              label: { mr: "रेषेचा चढ =", semi: "Slope =", en: "Slope =" },
              accepted: ["1"],
              placeholder: "1",
            },
          ],
          solutionSteps: [
            {
              mr: "येथे $\\theta = 45^\\circ$. रेषेचा चढ $(m) = \\tan\\theta = \\tan 45^\\circ = 1$.",
              semi: "$\\text{Slope} = \\tan\\theta = \\tan 45^\\circ = 1$.",
              en: "Here $\\theta = 45^\\circ$. Therefore, $\\text{Slope} = \\tan 45^\\circ = 1$.",
            },
          ],
          finalAnswer: {
            mr: "रेषेचा चढ $= 1$",
            semi: "Slope $= 1$",
            en: "Slope of the line $= 1$",
          },
          markingScheme: {
            mr: "$\\tan\\theta = \\tan 45^\\circ$: **½ गुण** • अंतिम उत्तर $1$: **½ गुण**.",
            semi: "$\\tan 45^\\circ$: **½ Mark** • Answer $1$: **½ Mark**.",
            en: "½ Mark for $\\tan 45^\\circ$ • ½ Mark for answer $1$.",
          },
        },
      ],
    },
    {
      id: "q2a",
      shortNav: "Q.2(A)",
      title: {
        mr: "२. (A) खालीलपैकी कोणत्याही दोन कृती लिहून पूर्ण करा :",
        semi: "2. (A) कोणत्याही दोन कृती पूर्ण करा (Complete any TWO activities) :",
        en: "2. (A) Complete any two activities and rewrite it :",
      },
      instruction: {
        mr: "३ पैकी कोणत्याही २ कृती (प्रत्येकी २ गुण • ४ चौकटी × ½ गुण)",
        semi: "3 पैकी कोणत्याही 2 कृती (2 Marks each • 4 boxes × ½ Mark)",
        en: "Attempt any 2 out of 3 activities (2 Marks each)",
      },
      totalMarks: 4,
      attemptRule: "Any 2 of 3",
      questions: [
        {
          id: "2024-geo-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "activity",
          prompt: {
            mr: "आकृतीमध्ये, $\\angle ABC$ हा कंस $ABC$ मधील अंतर्लिखित कोन आहे. जर $m\\angle ABC = 60^\\circ$, तर $m\\angle AOC$ काढण्यासाठी कृती पूर्ण करा :",
            semi: "आकृतीमध्ये $\\angle ABC$ हा $\\text{arc } ABC$ मधील inscribed angle आहे. जर $\\angle ABC = 60^\\circ$, तर $m\\angle AOC$ काढण्यासाठी कृती पूर्ण करा :",
            en: "In the figure, $\\angle ABC$ is inscribed in $\\text{arc } ABC$. If $\\angle ABC = 60^\\circ$, find $m\\angle AOC$ by completing the activity :",
          },
          diagram: "2024-geo-q2a1-inscribed",
          activityIntro: {
            mr: "उकल :",
            semi: "Solution :",
            en: "Solution :",
          },
          activityLines: [
            {
              template: {
                mr: "$\\angle ABC = \\frac{1}{2} m(\\text{कंस } AXC) \\ \\dots\\dots$ [[box:0]]",
                semi: "$\\angle ABC = \\frac{1}{2} m(\\text{arc } AXC) \\ \\dots\\dots$ [[box:0]]",
                en: "$\\angle ABC = \\frac{1}{2} m(\\text{arc } AXC) \\ \\dots\\dots$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ 60^\\circ = \\frac{1}{2} m(\\text{कंस } AXC)$",
                semi: "$\\therefore \\ 60^\\circ = \\frac{1}{2} m(\\text{arc } AXC)$",
                en: "$\\therefore \\ 60^\\circ = \\frac{1}{2} m(\\text{arc } AXC)$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[box:1]] $= m(\\text{कंस } AXC)$",
                semi: "$\\therefore$ [[box:1]] $= m(\\text{arc } AXC)$",
                en: "$\\therefore$ [[box:1]] $= m(\\text{arc } AXC)$",
              },
            },
            {
              template: {
                mr: "परंतु $m\\angle AOC =$ [[box:2]] $\\ \\dots\\dots$ (केंद्रीय कोनाचा गुणधर्म)",
                semi: "But $m\\angle AOC =$ [[box:2]] $\\ \\dots\\dots$ (Property of central angle)",
                en: "But $m\\angle AOC =$ [[box:2]] $\\ \\dots\\dots$ (Property of central angle)",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ m\\angle AOC =$ [[box:3]]",
                semi: "$\\therefore \\ m\\angle AOC =$ [[box:3]]",
                en: "$\\therefore \\ m\\angle AOC =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "अंतर्लिखित कोनाचे प्रमेय", semi: "Inscribed angle theorem", en: "Inscribed angle theorem" },
            { mr: "$120^\\circ$", semi: "$120^\\circ$", en: "$120^\\circ$" },
            { mr: "$m(\\text{कंस } AXC)$", semi: "$m(\\text{arc } AXC)$", en: "$m(\\text{arc } AXC)$" },
            { mr: "$120^\\circ$", semi: "$120^\\circ$", en: "$120^\\circ$" },
          ],
          activityBoxChoices: [
            [
              { mr: "केंद्रीय कोनाचे प्रमेय", semi: "Tangent secant theorem", en: "Tangent secant theorem" },
              { mr: "अंतर्लिखित कोनाचे प्रमेय", semi: "Inscribed angle theorem", en: "Inscribed angle theorem" },
              { mr: "स्पर्शिका त्रिज्या प्रमेय", semi: "Chord theorem", en: "Chord theorem" },
            ],
            [
              { mr: "$30^\\circ$", semi: "$30^\\circ$", en: "$30^\\circ$" },
              { mr: "$120^\\circ$", semi: "$120^\\circ$", en: "$120^\\circ$" },
              { mr: "$60^\\circ$", semi: "$60^\\circ$", en: "$60^\\circ$" },
              { mr: "$90^\\circ$", semi: "$90^\\circ$", en: "$90^\\circ$" },
            ],
            [
              { mr: "$m(\\text{कंस } ABC)$", semi: "$m(\\text{arc } ABC)$", en: "$m(\\text{arc } ABC)$" },
              { mr: "$m(\\text{कंस } AXC)$", semi: "$m(\\text{arc } AXC)$", en: "$m(\\text{arc } AXC)$" },
              { mr: "$\\frac{1}{2}m(\\text{कंस } AXC)$", semi: "$\\frac{1}{2}m(\\text{arc } AXC)$", en: "$\\frac{1}{2}m(\\text{arc } AXC)$" },
            ],
            [
              { mr: "$60^\\circ$", semi: "$60^\\circ$", en: "$60^\\circ$" },
              { mr: "$180^\\circ$", semi: "$180^\\circ$", en: "$180^\\circ$" },
              { mr: "$120^\\circ$", semi: "$120^\\circ$", en: "$120^\\circ$" },
              { mr: "$240^\\circ$", semi: "$240^\\circ$", en: "$240^\\circ$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "अंतर्लिखित कोनाच्या प्रमेयानुसार $60^\\circ = \\frac{1}{2} m(\\text{कंस } AXC) \\implies m(\\text{कंस } AXC) = 120^\\circ$. केंद्रीय कोनाचे माप आंतरखंडित कंसाइतके असल्याने $m\\angle AOC = m(\\text{कंस } AXC) = 120^\\circ$.",
              semi: "Inscribed angle theorem वरून $m(\\text{arc } AXC) = 2 \\times 60^\\circ = 120^\\circ$, आणि केंद्रीय कोनाच्या गुणधर्मावरून $m\\angle AOC = 120^\\circ$.",
              en: "By the inscribed angle theorem, $m(\\text{arc } AXC) = 2 \\times 60^\\circ = 120^\\circ$. Since central angle equals intercepted arc measure, $m\\angle AOC = 120^\\circ$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: अंतर्लिखित कोनाचे प्रमेय, $120^\\circ$, $m(\\text{कंस } AXC)$, $120^\\circ$",
            semi: "Boxes: Inscribed angle theorem, $120^\\circ$, $m(\\text{arc } AXC)$, $120^\\circ$",
            en: "Boxes: Inscribed angle theorem, $120^\\circ$, $m(\\text{arc } AXC)$, $120^\\circ$",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2024-geo-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती",
            semi: "Ch. 6 • Trigonometry",
            en: "Ch. 6 • Trigonometry",
          },
          type: "activity",
          prompt: {
            mr: "$\\sin^2\\theta + \\cos^2\\theta$ ची किंमत काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "$\\sin^2\\theta + \\cos^2\\theta$ ची किंमत काढण्यासाठी कृती पूर्ण करा :",
            en: "Find the value of $\\sin^2\\theta + \\cos^2\\theta$ by completing the following activity :",
          },
          diagram: "2024-geo-q2a2-trig",
          activityIntro: {
            mr: "$\\triangle ABC$ मध्ये, $\\angle ABC = 90^\\circ$, $\\angle C = \\theta^\\circ$",
            semi: "In $\\triangle ABC$, $\\angle ABC = 90^\\circ$, $\\angle C = \\theta^\\circ$",
            en: "In $\\triangle ABC$, $\\angle ABC = 90^\\circ$, $\\angle C = \\theta^\\circ$",
          },
          activityLines: [
            {
              template: {
                mr: "$AB^2 + BC^2 =$ [[box:0]] $\\ \\dots\\dots$ (पायथागोरसचे प्रमेय)",
                semi: "$AB^2 + BC^2 =$ [[box:0]] $\\ \\dots\\dots$ (Pythagoras theorem)",
                en: "$AB^2 + BC^2 =$ [[box:0]] $\\ \\dots\\dots$ (Pythagoras theorem)",
              },
            },
            {
              template: {
                mr: "दोन्ही बाजूंना $AC^2$ ने भागून: $\\dfrac{AB^2}{AC^2} + \\dfrac{BC^2}{AC^2} = \\dfrac{AC^2}{AC^2} \\implies \\left(\\dfrac{AB}{AC}\\right)^2 + \\left(\\dfrac{BC}{AC}\\right)^2 = 1$",
                semi: "Divide both sides by $AC^2$: $\\left(\\dfrac{AB}{AC}\\right)^2 + \\left(\\dfrac{BC}{AC}\\right)^2 = 1$",
                en: "Divide both sides by $AC^2$: $\\left(\\dfrac{AB}{AC}\\right)^2 + \\left(\\dfrac{BC}{AC}\\right)^2 = 1$",
              },
            },
            {
              template: {
                mr: "परंतु $\\dfrac{AB}{AC} =$ [[box:1]] आणि $\\dfrac{BC}{AC} =$ [[box:2]]",
                semi: "But $\\dfrac{AB}{AC} =$ [[box:1]] and $\\dfrac{BC}{AC} =$ [[box:2]]",
                en: "But $\\dfrac{AB}{AC} =$ [[box:1]] and $\\dfrac{BC}{AC} =$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ \\sin^2\\theta + \\cos^2\\theta =$ [[box:3]]",
                semi: "$\\therefore \\ \\sin^2\\theta + \\cos^2\\theta =$ [[box:3]]",
                en: "$\\therefore \\ \\sin^2\\theta + \\cos^2\\theta =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$AC^2$", semi: "$AC^2$", en: "$AC^2$" },
            { mr: "$\\sin\\theta$", semi: "$\\sin\\theta$", en: "$\\sin\\theta$" },
            { mr: "$\\cos\\theta$", semi: "$\\cos\\theta$", en: "$\\cos\\theta$" },
            { mr: "$1$", semi: "$1$", en: "$1$" },
          ],
          activityBoxChoices: [
            [{ mr: "$AC$", semi: "$AC$", en: "$AC$" }, { mr: "$AC^2$", semi: "$AC^2$", en: "$AC^2$" }, { mr: "$BC^2$", semi: "$BC^2$", en: "$BC^2$" }],
            [{ mr: "$\\cos\\theta$", semi: "$\\cos\\theta$", en: "$\\cos\\theta$" }, { mr: "$\\sin\\theta$", semi: "$\\sin\\theta$", en: "$\\sin\\theta$" }, { mr: "$\\tan\\theta$", semi: "$\\tan\\theta$", en: "$\\tan\\theta$" }],
            [{ mr: "$\\sin\\theta$", semi: "$\\sin\\theta$", en: "$\\sin\\theta$" }, { mr: "$\\tan\\theta$", semi: "$\\tan\\theta$", en: "$\\tan\\theta$" }, { mr: "$\\cos\\theta$", semi: "$\\cos\\theta$", en: "$\\cos\\theta$" }],
            [{ mr: "$0$", semi: "$0$", en: "$0$" }, { mr: "$1$", semi: "$1$", en: "$1$" }, { mr: "$2$", semi: "$2$", en: "$2$" }],
          ],
          solutionSteps: [
            {
              mr: "पायथागोरसच्या प्रमेयावरून $AB^2 + BC^2 = AC^2$. $\\triangle ABC$ मध्ये $\\sin\\theta = \\frac{\\text{समोरील बाजू}}{\\text{कर्ण}} = \\frac{AB}{AC}$ व $\\cos\\theta = \\frac{BC}{AC}$. म्हणून $\\sin^2\\theta + \\cos^2\\theta = 1$.",
              semi: "$AB^2 + BC^2 = AC^2$, $\\frac{AB}{AC} = \\sin\\theta$, $\\frac{BC}{AC} = \\cos\\theta \\implies \\sin^2\\theta + \\cos^2\\theta = 1$.",
              en: "By Pythagoras theorem $AB^2 + BC^2 = AC^2$. With respect to $\\angle C = \\theta$, $\\frac{AB}{AC} = \\sin\\theta$ and $\\frac{BC}{AC} = \\cos\\theta$, yielding $\\sin^2\\theta + \\cos^2\\theta = 1$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $AC^2,\\ \\sin\\theta,\\ \\cos\\theta,\\ 1$",
            semi: "Boxes: $AC^2,\\ \\sin\\theta,\\ \\cos\\theta,\\ 1$",
            en: "Boxes: $AC^2,\\ \\sin\\theta,\\ \\cos\\theta,\\ 1$",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2024-geo-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "activity",
          prompt: {
            mr: "आकृतीमध्ये, $\\square ABCD$ चौरसाच्या बाजू वर्तुळाला स्पर्श करतात. जर $AB = 14$ सेमी, तर छायांकित भागाचे क्षेत्रफळ काढण्यासाठी कृती पूर्ण करा :",
            semi: "आकृतीमध्ये $\\square ABCD$ चौरसाला एक वर्तुळ आतून स्पर्श करत आहे. जर $AB = 14\\text{ cm}$, तर shaded region चे क्षेत्रफळ काढण्यासाठी कृती पूर्ण करा :",
            en: "In the figure, $\\square ABCD$ is a square and a circle is inscribed in it. All sides of a square touch the circle. If $AB = 14\\text{ cm}$, find the area of shaded region :",
          },
          diagram: "2024-geo-q2a3-shaded",
          activityIntro: {
            mr: "उकल :",
            semi: "Solution :",
            en: "Solution :",
          },
          activityLines: [
            {
              template: {
                mr: "चौरसाचे क्षेत्रफळ $= ($ [[box:0]] $)^2 \\ \\dots\\dots$ (सूत्र)",
                semi: "Area of square $= ($ [[box:0]] $)^2 \\ \\dots\\dots$ (Formula)",
                en: "Area of square $= ($ [[box:0]] $)^2 \\ \\dots\\dots$ (Formula)",
              },
            },
            {
              template: {
                mr: "$= 14^2 =$ [[box:1]] $\\text{सेमी}^2$",
                semi: "$= 14^2 =$ [[box:1]] $\\text{cm}^2$",
                en: "$= 14^2 =$ [[box:1]] $\\text{cm}^2$",
              },
            },
            {
              template: {
                mr: "वर्तुळाचे क्षेत्रफळ $=$ [[box:2]] $\\ \\dots\\dots$ (सूत्र)",
                semi: "Area of circle $=$ [[box:2]] $\\ \\dots\\dots$ (Formula)",
                en: "Area of circle $=$ [[box:2]] $\\ \\dots\\dots$ (Formula)",
              },
            },
            {
              template: {
                mr: "$= \\frac{22}{7} \\times 7 \\times 7 = 154\\ \\text{सेमी}^2$",
                semi: "$= \\frac{22}{7} \\times 7 \\times 7 = 154\\ \\text{cm}^2$",
                en: "$= \\frac{22}{7} \\times 7 \\times 7 = 154\\ \\text{cm}^2$",
              },
            },
            {
              template: {
                mr: "छायांकित भागाचे क्षेत्रफळ $=$ चौरसाचे क्षेत्रफळ $-$ वर्तुळाचे क्षेत्रफळ $= 196 - 154 =$ [[box:3]] $\\text{सेमी}^2$",
                semi: "Area of shaded portion $= 196 - 154 =$ [[box:3]] $\\text{cm}^2$",
                en: "Area of shaded portion $= 196 - 154 =$ [[box:3]] $\\text{cm}^2$",
              },
            },
          ],
          activityBoxes: [
            { mr: "बाजू", semi: "side", en: "side" },
            { mr: "$196$", semi: "$196$", en: "$196$" },
            { mr: "$\\pi r^2$", semi: "$\\pi r^2$", en: "$\\pi r^2$" },
            { mr: "$42$", semi: "$42$", en: "$42$" },
          ],
          activityBoxChoices: [
            [{ mr: "कर्ण", semi: "diagonal", en: "diagonal" }, { mr: "बाजू", semi: "side", en: "side" }, { mr: "परिमिती", semi: "radius", en: "radius" }],
            [{ mr: "$169$", semi: "$169$", en: "$169$" }, { mr: "$196$", semi: "$196$", en: "$196$" }, { mr: "$154$", semi: "$154$", en: "$154$" }],
            [{ mr: "$2\\pi r$", semi: "$2\\pi r$", en: "$2\\pi r$" }, { mr: "$\\pi r^2$", semi: "$\\pi r^2$", en: "$\\pi r^2$" }, { mr: "$4\\pi r^2$", semi: "$4\\pi r^2$", en: "$4\\pi r^2$" }],
            [{ mr: "$42$", semi: "$42$", en: "$42$" }, { mr: "$44$", semi: "$44$", en: "$44$" }, { mr: "$38$", semi: "$38$", en: "$38$" }],
          ],
          solutionSteps: [
            {
              mr: "चौरसाचे क्षेत्रफळ $= (\\text{बाजू})^2 = 14^2 = 196\\ \\text{सेमी}^2$. वर्तुळाचा व्यास $=$ चौरसाची बाजू $= 14$ सेमी, म्हणून $r = 7$ सेमी. वर्तुळाचे क्षेत्रफळ $= \\pi r^2 = 154\\ \\text{सेमी}^2$. वजाबाकी $= 196 - 154 = 42\\ \\text{सेमी}^2$.",
              semi: "$14^2 = 196$, $\\pi r^2 = 154 \\implies 196 - 154 = 42\\text{ cm}^2$.",
              en: "Area of square $= \\text{side}^2 = 196\\text{ cm}^2$. Diameter $= 14\\text{ cm} \\implies r = 7\\text{ cm}$. Area of circle $= \\pi r^2 = 154\\text{ cm}^2$. Shaded area $= 196 - 154 = 42\\text{ cm}^2$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $\\text{बाजू},\\ 196,\\ \\pi r^2,\\ 42$ (छायांकित क्षेत्रफळ $= 42\\ \\text{सेमी}^2$)",
            semi: "Boxes: $\\text{side},\\ 196,\\ \\pi r^2,\\ 42$",
            en: "Boxes: $\\text{side},\\ 196,\\ \\pi r^2,\\ 42$ (Shaded area $= 42\\text{ cm}^2$)",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
      ],
    },
    {
      id: "q2b",
      shortNav: "Q.2(B)",
      title: {
        mr: "२. (B) खालीलपैकी कोणतेही चार उपप्रश्न सोडवा :",
        semi: "2. (B) कोणतेही चार उपप्रश्न सोडवा (Solve any FOUR subquestions) :",
        en: "2. (B) Solve any four of the following subquestions :",
      },
      instruction: {
        mr: "५ पैकी कोणतेही ४ उपप्रश्न (प्रत्येकी २ गुण)",
        semi: "5 पैकी कोणतेही 4 उपप्रश्न (2 Marks each)",
        en: "Attempt any 4 out of 5 subquestions (2 Marks each)",
      },
      totalMarks: 8,
      attemptRule: "Any 4 of 5",
      questions: [
        {
          id: "2024-geo-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "solve",
          prompt: {
            mr: "वर्तुळपाकळीची त्रिज्या $3.5$ सेमी असून तिच्या वर्तुळकंसाची लांबी $2.2$ सेमी आहे, तर वर्तुळपाकळीचे क्षेत्रफळ काढा.",
            semi: "एका sector ची त्रिज्या $r = 3.5\\text{ cm}$ आणि arc ची लांबी $l = 2.2\\text{ cm}$ आहे, तर वर्तुळपाकळीचे क्षेत्रफळ काढा.",
            en: "The radius of a sector of a circle is $3.5\\text{ cm}$ and length of its arc is $2.2\\text{ cm}$. Find the area of the sector.",
          },
          answerChecks: [
            {
              label: { mr: "क्षेत्रफळ (सेमी²)", semi: "Area (cm²)", en: "Area (cm²)" },
              accepted: ["3.85", "3.85cm2", "3.85sqcm"],
              placeholder: "3.85",
            },
          ],
          solutionSteps: [
            {
              mr: "दिलेले: त्रिज्या $(r) = 3.5$ सेमी, कंसाची लांबी $(l) = 2.2$ सेमी.",
              semi: "Given: $r = 3.5\\text{ cm}$, $l = 2.2\\text{ cm}$.",
              en: "Given: $r = 3.5\\text{ cm}$, length of arc $l = 2.2\\text{ cm}$.",
            },
            {
              mr: "सूत्र: $$\\text{वर्तुळपाकळीचे क्षेत्रफळ} = \\frac{l \\times r}{2}$$",
              semi: "Formula: $$\\text{Area of sector} = \\frac{l \\times r}{2}$$",
              en: "Formula: $$\\text{Area of sector} = \\frac{l \\times r}{2}$$",
            },
            {
              mr: "$$= \\frac{2.2 \\times 3.5}{2} = 1.1 \\times 3.5 = 3.85\\ \\text{सेमी}^2$$",
              semi: "$$= \\frac{2.2 \\times 3.5}{2} = 1.1 \\times 3.5 = 3.85\\text{ cm}^2$$",
              en: "$$= \\frac{2.2 \\times 3.5}{2} = 1.1 \\times 3.5 = 3.85\\text{ cm}^2$$",
            },
          ],
          finalAnswer: {
            mr: "वर्तुळपाकळीचे क्षेत्रफळ $= 3.85\\ \\text{सेमी}^2$",
            semi: "Area of sector $= 3.85\\text{ cm}^2$",
            en: "Area of the sector is **$3.85\\text{ cm}^2$**.",
          },
          markingScheme: {
            mr: "सूत्र $\\frac{l \\times r}{2}$: **१ गुण** • किंमती व अचूक उत्तर $3.85\\ \\text{सेमी}^2$: **१ गुण**.",
            semi: "Formula: **1 Mark** • Substitution & Answer $3.85$: **1 Mark**.",
            en: "1 Mark for formula $\\frac{l \\times r}{2}$ • 1 Mark for calculation and $3.85\\text{ cm}^2$.",
          },
        },
        {
          id: "2024-geo-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "solve",
          prompt: {
            mr: "एका काटकोन त्रिकोणामध्ये काटकोन करणाऱ्या बाजू $9$ सेमी व $12$ सेमी आहेत, तर त्या त्रिकोणाच्या कर्णाची लांबी काढा.",
            semi: "एका right-angled triangle च्या दोन बाजू $9\\text{ cm}$ व $12\\text{ cm}$ आहेत, तर hypotenuse ची लांबी काढा.",
            en: "Find the length of the hypotenuse of a right angled triangle if remaining sides are $9\\text{ cm}$ and $12\\text{ cm}$.",
          },
          answerChecks: [
            {
              label: { mr: "कर्ण (सेमी)", semi: "Hypotenuse (cm)", en: "Hypotenuse (cm)" },
              accepted: ["15", "15cm"],
              placeholder: "15",
            },
          ],
          solutionSteps: [
            {
              mr: "पायथागोरसच्या प्रमेयानुसार:",
              semi: "By Pythagoras theorem:",
              en: "By Pythagoras theorem:",
            },
            {
              mr: "$$\\text{कर्ण}^2 = 9^2 + 12^2 = 81 + 144 = 225$$",
              semi: "$$\\text{Hypotenuse}^2 = 9^2 + 12^2 = 81 + 144 = 225$$",
              en: "$$\\text{Hypotenuse}^2 = 9^2 + 12^2 = 81 + 144 = 225$$",
            },
            {
              mr: "दोन्ही बाजूंचे वर्गमूळ घेऊन: $$\\text{कर्ण} = \\sqrt{225} = 15\\ \\text{सेमी}$$",
              semi: "$$\\text{Hypotenuse} = \\sqrt{225} = 15\\text{ cm}$$",
              en: "Taking square root: $$\\text{Hypotenuse} = \\sqrt{225} = 15\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "त्रिकोणाच्या कर्णाची लांबी $= 15$ सेमी",
            semi: "Hypotenuse $= 15\\text{ cm}$",
            en: "Length of the hypotenuse is **$15\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "पायथागोरस समीकरण: **१ गुण** • $225$ चे वर्गमूळ व उत्तर $15$ सेमी: **१ गुण**.",
            semi: "Theorem & equation: **1 Mark** • Answer $15\\text{ cm}$: **1 Mark**.",
            en: "1 Mark for Pythagoras equation • 1 Mark for $15\\text{ cm}$.",
          },
        },
        {
          id: "2024-geo-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "solve",
          prompt: {
            mr: "आकृतीमध्ये, $m(\\text{कंस } NS) = 125^\\circ$, $m(\\text{कंस } EF) = 37^\\circ$, तर $\\angle NMS$ चे माप काढा.",
            semi: "आकृतीमध्ये $m(\\text{arc } NS) = 125^\\circ$, $m(\\text{arc } EF) = 37^\\circ$, तर $m\\angle NMS$ काढा.",
            en: "In the given figure, $m(\\text{arc } NS) = 125^\\circ$, $m(\\text{arc } EF) = 37^\\circ$, find the measure of $\\angle NMS$.",
          },
          diagram: "2024-geo-q2b3-secants",
          answerChecks: [
            {
              label: { mr: "$m\\angle NMS =$", semi: "$m\\angle NMS =$", en: "$m\\angle NMS =$" },
              accepted: ["44", "44deg", "44°"],
              placeholder: "44°",
            },
          ],
          solutionSteps: [
            {
              mr: "किरण $MN$ व किरण $MS$ या वर्तुळाच्या दोन छेदिका बाह्यबिंदू $M$ मध्ये छेदतात:",
              semi: "दोन छेदिका (secants) वर्तुळाच्या बाहेर बिंदू $M$ मध्ये छेदतात:",
              en: "Secants $MN$ and $MS$ intersect outside the circle at point $M$:",
            },
            {
              mr: "$$\\angle NMS = \\frac{1}{2}\\left[m(\\text{कंस } NS) - m(\\text{कंस } EF)\\right]$$",
              semi: "$$\\angle NMS = \\frac{1}{2}\\left[m(\\text{arc } NS) - m(\\text{arc } EF)\\right]$$",
              en: "$$\\angle NMS = \\frac{1}{2}\\left[m(\\text{arc } NS) - m(\\text{arc } EF)\\right]$$",
            },
            {
              mr: "$$= \\frac{1}{2}(125^\\circ - 37^\\circ) = \\frac{1}{2} \\times 88^\\circ = 44^\\circ$$",
              semi: "$$= \\frac{1}{2}(125^\\circ - 37^\\circ) = \\frac{88^\\circ}{2} = 44^\\circ$$",
              en: "$$= \\frac{1}{2}(125^\\circ - 37^\\circ) = \\frac{1}{2}(88^\\circ) = 44^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "$m\\angle NMS = 44^\\circ$",
            semi: "$m\\angle NMS = 44^\\circ$",
            en: "$m\\angle NMS = 44^\\circ$",
          },
          markingScheme: {
            mr: "सूत्र मांडणी: **१ गुण** • किंमती व अंतिम उत्तर $44^\\circ$: **१ गुण**.",
            semi: "Formula: **1 Mark** • $44^\\circ$: **1 Mark**.",
            en: "1 Mark for external secant angle formula • 1 Mark for $44^\\circ$.",
          },
        },
        {
          id: "2024-geo-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "solve",
          prompt: {
            mr: "खाली दिलेल्या बिंदूंतून जाणाऱ्या रेषेचा चढ काढा :\n$$A(2, 3) \\quad \\text{आणि} \\quad B(4, 7)$$",
            semi: "$A(2, 3)$ आणि $B(4, 7)$ या बिंदूंतून जाणाऱ्या रेषेचा slope काढा.",
            en: "Find the slope of the line passing through the points $A(2, 3)$ and $B(4, 7)$.",
          },
          answerChecks: [
            {
              label: { mr: "रेषेचा चढ =", semi: "Slope =", en: "Slope =" },
              accepted: ["2"],
              placeholder: "2",
            },
          ],
          solutionSteps: [
            {
              mr: "समजा $A(x_1, y_1) = (2, 3)$ आणि $B(x_2, y_2) = (4, 7)$.",
              semi: "Let $(x_1, y_1) = (2, 3)$ and $(x_2, y_2) = (4, 7)$.",
              en: "Let $A(x_1, y_1) = (2, 3)$ and $B(x_2, y_2) = (4, 7)$.",
            },
            {
              mr: "$$\\text{रेषा } AB \\text{ चा चढ} = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{7 - 3}{4 - 2} = \\frac{4}{2} = 2$$",
              semi: "$$\\text{Slope of } AB = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{7 - 3}{4 - 2} = \\frac{4}{2} = 2$$",
              en: "$$\\text{Slope of line } AB = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{7 - 3}{4 - 2} = \\frac{4}{2} = 2$$",
            },
          ],
          finalAnswer: {
            mr: "रेषेचा चढ $= 2$",
            semi: "Slope $= 2$",
            en: "Slope of line $AB = 2$",
          },
          markingScheme: {
            mr: "चढ सूत्र $\\frac{y_2-y_1}{x_2-x_1}$: **१ गुण** • किंमती व उत्तर $2$: **१ गुण**.",
            semi: "Formula: **1 Mark** • Answer $2$: **1 Mark**.",
            en: "1 Mark for slope formula • 1 Mark for answer $2$.",
          },
        },
        {
          id: "2024-geo-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "solve",
          prompt: {
            mr: "एका गोलाची त्रिज्या $7$ सेमी असेल तर त्याचे वक्रपृष्ठफळ (पृष्ठफळ) काढा.",
            semi: "एका sphere ची त्रिज्या $r = 7\\text{ cm}$ आहे, तर त्याचे surface area काढा.",
            en: "Find the surface area of a sphere of radius $7\\text{ cm}$.",
          },
          answerChecks: [
            {
              label: { mr: "पृष्ठफळ (सेमी²)", semi: "Surface area (cm²)", en: "Surface area (cm²)" },
              accepted: ["616", "616cm2", "616sqcm"],
              placeholder: "616",
            },
          ],
          solutionSteps: [
            {
              mr: "दिलेले: गोलाची त्रिज्या $(r) = 7$ सेमी, $\\pi = \\frac{22}{7}$.",
              semi: "Given: $r = 7\\text{ cm}$, $\\pi = \\frac{22}{7}$.",
              en: "Given: radius of sphere $r = 7\\text{ cm}$.",
            },
            {
              mr: "$$\\text{गोलाचे पृष्ठफळ} = 4\\pi r^2 = 4 \\times \\frac{22}{7} \\times 7 \\times 7 = 88 \\times 7 = 616\\ \\text{सेमी}^2$$",
              semi: "$$\\text{Surface area} = 4\\pi r^2 = 4 \\times \\frac{22}{7} \\times 7 \\times 7 = 616\\text{ cm}^2$$",
              en: "$$\\text{Surface area of sphere} = 4\\pi r^2 = 4 \\times \\frac{22}{7} \\times 7 \\times 7 = 616\\text{ cm}^2$$",
            },
          ],
          finalAnswer: {
            mr: "गोलाचे पृष्ठफळ $= 616\\ \\text{सेमी}^2$",
            semi: "Surface area $= 616\\text{ cm}^2$",
            en: "Surface area of the sphere is **$616\\text{ cm}^2$**.",
          },
          markingScheme: {
            mr: "सूत्र $4\\pi r^2$: **१ गुण** • गणना व उत्तर $616\\ \\text{सेमी}^2$: **१ गुण**.",
            semi: "Formula $4\\pi r^2$: **1 Mark** • Answer $616\\text{ cm}^2$: **1 Mark**.",
            en: "1 Mark for formula $4\\pi r^2$ • 1 Mark for $616\\text{ cm}^2$.",
          },
        },
      ],
    },
    {
      id: "q3a",
      shortNav: "Q.3(A)",
      title: {
        mr: "३. (A) खालीलपैकी कोणत्याही एक कृती लिहून पूर्ण करा :",
        semi: "3. (A) खालीलपैकी कोणतीही एक कृती पूर्ण करा (Complete any ONE activity) :",
        en: "3. (A) Complete any one activity of the following and rewrite it :",
      },
      instruction: {
        mr: "२ पैकी कोणतीही १ कृती (३ गुण • ६ चौकटी × ½ गुण)",
        semi: "2 पैकी 1 कृती (3 Marks • 6 boxes × ½ Mark)",
        en: "Attempt any 1 out of 2 activities (3 Marks)",
      },
      totalMarks: 3,
      attemptRule: "Any 1 of 2",
      questions: [
        {
          id: "2024-geo-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "activity",
          prompt: {
            mr: "$\\triangle ABC$ मध्ये, किरण $BD$ हा $\\angle ABC$ चा दुभाजक आहे. $A - D - C$, रेख $DE \\parallel$ बाजू $BC$, $A - E - B$, तर $\\dfrac{AB}{BC} = \\dfrac{AE}{EB}$ हे सिद्ध करण्यासाठी खालील कृती पूर्ण करा :",
            semi: "$\\triangle ABC$ मध्ये किरण $BD$ हा $\\angle ABC$ चा angle bisector आहे, $DE \\parallel BC$, तर $\\dfrac{AB}{BC} = \\dfrac{AE}{EB}$ सिद्ध करण्यासाठी कृती पूर्ण करा :",
            en: "In $\\triangle ABC$, ray $BD$ bisects $\\angle ABC$, $A - D - C$, $\\text{seg } DE \\parallel \\text{side } BC$, $A - E - B$, then for showing $\\dfrac{AB}{BC} = \\dfrac{AE}{EB}$, complete the following activity :",
          },
          diagram: "2024-geo-q3a1-bpt",
          activityIntro: {
            mr: "सिद्धता :",
            semi: "Proof :",
            en: "Proof :",
          },
          activityLines: [
            {
              template: {
                mr: "$\\triangle ABC$ मध्ये, किरण $BD$ हा $\\angle B$ चा दुभाजक आहे.",
                semi: "In $\\triangle ABC$, ray $BD$ bisects $\\angle B$.",
                en: "In $\\triangle ABC$, ray $BD$ bisects $\\angle B$.",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[frac:[[box:0]]|$BC$]] $=$ [[frac:$AD$|$DC$]] $\\ \\dots\\dots\\text{(I)}$ ([[box:1]])",
                semi: "$\\therefore$ [[frac:[[box:0]]|$BC$]] $=$ [[frac:$AD$|$DC$]] $\\ \\dots\\dots\\text{(I)}$ ([[box:1]])",
                en: "$\\therefore$ [[frac:[[box:0]]|$BC$]] $=$ [[frac:$AD$|$DC$]] $\\ \\dots\\dots\\text{(I)}$ ([[box:1]])",
              },
            },
            {
              template: {
                mr: "$\\triangle ABC$ मध्ये, $DE \\parallel BC$",
                semi: "In $\\triangle ABC$, $DE \\parallel BC$",
                en: "In $\\triangle ABC$, $DE \\parallel BC$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[frac:[[box:2]]|$EB$]] $=$ [[frac:$AD$|$DC$]] $\\ \\dots\\dots\\text{(II)}$ ([[box:3]])",
                semi: "$\\therefore$ [[frac:[[box:2]]|$EB$]] $=$ [[frac:$AD$|$DC$]] $\\ \\dots\\dots\\text{(II)}$ ([[box:3]])",
                en: "$\\therefore$ [[frac:[[box:2]]|$EB$]] $=$ [[frac:$AD$|$DC$]] $\\ \\dots\\dots\\text{(II)}$ ([[box:3]])",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[frac:$AB$|[[box:4]]]] $=$ [[frac:[[box:5]]|$EB$]] $\\ \\dots\\dots$[ (I) व (II) वरून ]",
                semi: "$\\therefore$ [[frac:$AB$|[[box:4]]]] $=$ [[frac:[[box:5]]|$EB$]] $\\ \\dots\\dots$[ from (I) and (II) ]",
                en: "$\\therefore$ [[frac:$AB$|[[box:4]]]] $=$ [[frac:[[box:5]]|$EB$]] $\\ \\dots\\dots$[ from (I) and (II) ]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$AB$", semi: "$AB$", en: "$AB$" },
            { mr: "कोन दुभाजकाचे प्रमेय", semi: "Angle bisector theorem", en: "By angle bisector theorem" },
            { mr: "$AE$", semi: "$AE$", en: "$AE$" },
            { mr: "प्रमाणाचे मूलभूत प्रमेय", semi: "Basic proportionality theorem", en: "Basic proportionality theorem" },
            { mr: "$BC$", semi: "$BC$", en: "$BC$" },
            { mr: "$AE$", semi: "$AE$", en: "$AE$" },
          ],
          activityBoxChoices: [
            [{ mr: "$AC$", semi: "$AC$", en: "$AC$" }, { mr: "$AB$", semi: "$AB$", en: "$AB$" }, { mr: "$AE$", semi: "$AE$", en: "$AE$" }],
            [
              { mr: "प्रमाणाचे मूलभूत प्रमेय", semi: "Basic proportionality theorem", en: "Basic proportionality theorem" },
              { mr: "कोन दुभाजकाचे प्रमेय", semi: "Angle bisector theorem", en: "By angle bisector theorem" },
              { mr: "पायथागोरसचे प्रमेय", semi: "AA test", en: "AA test" },
            ],
            [{ mr: "$AD$", semi: "$AD$", en: "$AD$" }, { mr: "$AB$", semi: "$AB$", en: "$AB$" }, { mr: "$AE$", semi: "$AE$", en: "$AE$" }],
            [
              { mr: "कोन दुभाजकाचे प्रमेय", semi: "Angle bisector theorem", en: "Angle bisector theorem" },
              { mr: "प्रमाणाचे मूलभूत प्रमेय", semi: "Basic proportionality theorem", en: "Basic proportionality theorem" },
              { mr: "समरूपता कसोटी", semi: "Midpoint theorem", en: "Midpoint theorem" },
            ],
            [{ mr: "$AC$", semi: "$AC$", en: "$AC$" }, { mr: "$BC$", semi: "$BC$", en: "$BC$" }, { mr: "$DC$", semi: "$DC$", en: "$DC$" }],
            [{ mr: "$AE$", semi: "$AE$", en: "$AE$" }, { mr: "$AD$", semi: "$AD$", en: "$AD$" }, { mr: "$EB$", semi: "$EB$", en: "$EB$" }],
          ],
          solutionSteps: [
            {
              mr: "कोन दुभाजकाच्या प्रमेयाने $\\frac{AB}{BC} = \\frac{AD}{DC}$ (I), आणि प्रमाणाच्या मूलभूत प्रमेयाने (BPT) $\\frac{AE}{EB} = \\frac{AD}{DC}$ (II). उजव्या बाजू समान असल्याने $\\frac{AB}{BC} = \\frac{AE}{EB}$.",
              semi: "(I) Angle bisector theorem व (II) BPT वरून दोन्ही बाजू $\\frac{AD}{DC}$ शी समान असल्याने $\\frac{AB}{BC} = \\frac{AE}{EB}$.",
              en: "By Angle Bisector Theorem $\\frac{AB}{BC} = \\frac{AD}{DC}$ (I), and by B.P.T. $\\frac{AE}{EB} = \\frac{AD}{DC}$ (II). Equating (I) and (II) gives $\\frac{AB}{BC} = \\frac{AE}{EB}$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $AB$, कोन दुभाजकाचे प्रमेय, $AE$, प्रमाणाचे मूलभूत प्रमेय, $BC$, $AE$",
            semi: "Boxes: $AB$, Angle bisector theorem, $AE$, Basic proportionality theorem, $BC$, $AE$",
            en: "Boxes: $AB$, By angle bisector theorem, $AE$, Basic proportionality theorem, $BC$, $AE$",
          },
          markingScheme: {
            mr: "६ रिकाम्या चौकटी × **½ गुण** = **३ गुण**.",
            semi: "6 boxes × **½ Mark** = **3 Marks**.",
            en: "½ Mark for each of the 6 boxes ($6 \\times ½ = 3$ Marks).",
          },
        },
        {
          id: "2024-geo-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "activity",
          prompt: {
            mr: "**पक्ष:** केंद्र $P$ असलेल्या वर्तुळाच्या जीवा $AB$ आणि जीवा $CD$ वर्तुळाच्या अंतर्भागात बिंदू $E$ मध्ये छेदतात.\n**साध्य:** $AE \\times EB = CE \\times ED$\n**रचना:** रेख $AC$ आणि रेख $BD$ काढले. रिकाम्या जागा भरून सिद्धता पूर्ण करा :",
            semi: "केंद्र $P$ असलेल्या वर्तुळाच्या जीवा $AB$ व $CD$ बिंदू $E$ मध्ये छेदतात, तर $AE \\times EB = CE \\times ED$ सिद्ध करण्यासाठी कृती पूर्ण करा :",
            en: "Given: Chords $AB$ and $CD$ of a circle with centre $P$ intersect at point $E$. To prove: $AE \\times EB = CE \\times ED$. Construction: Draw $\\text{seg } AC$ and $\\text{seg } BD$. Complete the proof :",
          },
          diagram: "2024-geo-q3a2-chords",
          activityIntro: {
            mr: "सिद्धता : $\\triangle CAE$ आणि $\\triangle BDE$ मध्ये,",
            semi: "Proof : In $\\triangle CAE$ and $\\triangle BDE$,",
            en: "Proof : In $\\triangle CAE$ and $\\triangle BDE$,",
          },
          activityLines: [
            {
              template: {
                mr: "$\\angle AEC \\cong \\angle DEB \\ \\dots\\dots$ [[box:0]]",
                semi: "$\\angle AEC \\cong \\angle DEB \\ \\dots\\dots$ [[box:0]]",
                en: "$\\angle AEC \\cong \\angle DEB \\ \\dots\\dots$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "[[box:1]] $\\cong \\angle BDE \\ \\dots\\dots$ (एकाच वर्तुळकंसात अंतर्लिखित कोन)",
                semi: "[[box:1]] $\\cong \\angle BDE \\ \\dots\\dots$ (angles inscribed in the same arc)",
                en: "[[box:1]] $\\cong \\angle BDE \\ \\dots\\dots$ (angles inscribed in the same arc)",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ \\triangle CAE \\sim \\triangle BDE \\ \\dots\\dots$ [[box:2]]",
                semi: "$\\therefore \\ \\triangle CAE \\sim \\triangle BDE \\ \\dots\\dots$ [[box:2]]",
                en: "$\\therefore \\ \\triangle CAE \\sim \\triangle BDE \\ \\dots\\dots$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[frac:[[box:3]]|$DE$]] $=$ [[frac:$CE$|[[box:4]]]] $\\ \\dots\\dots$ [[box:5]]",
                semi: "$\\therefore$ [[frac:[[box:3]]|$DE$]] $=$ [[frac:$CE$|[[box:4]]]] $\\ \\dots\\dots$ [[box:5]]",
                en: "$\\therefore$ [[frac:[[box:3]]|$DE$]] $=$ [[frac:$CE$|[[box:4]]]] $\\ \\dots\\dots$ [[box:5]]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ AE \\times EB = CE \\times ED$",
                semi: "$\\therefore \\ AE \\times EB = CE \\times ED$",
                en: "$\\therefore \\ AE \\times EB = CE \\times ED$",
              },
            },
          ],
          activityBoxes: [
            { mr: "विरुद्ध कोन", semi: "Vertically opposite angles", en: "Vertically opposite angles" },
            { mr: "$\\angle CAE$", semi: "$\\angle CAE$", en: "$\\angle CAE$" },
            { mr: "समरूपतेची कोको कसोटी", semi: "AA test of similarity", en: "AA test of similarity" },
            { mr: "$AE$", semi: "$AE$", en: "$AE$" },
            { mr: "$EB$", semi: "$EB$", en: "$EB$" },
            { mr: "समरूप त्रिकोणांच्या संगत भुजा", semi: "c.s.s.t.", en: "c.s.s.t." },
          ],
          activityBoxChoices: [
            [
              { mr: "रेषीय जोडीतील कोन", semi: "Linear pair angles", en: "Linear pair angles" },
              { mr: "विरुद्ध कोन", semi: "Vertically opposite angles", en: "Vertically opposite angles" },
              { mr: "संगत कोन", semi: "Corresponding angles", en: "Corresponding angles" },
            ],
            [{ mr: "$\\angle CAE$", semi: "$\\angle CAE$", en: "$\\angle CAE$" }, { mr: "$\\angle ACE$", semi: "$\\angle ACE$", en: "$\\angle ACE$" }, { mr: "$\\angle EBD$", semi: "$\\angle EBD$", en: "$\\angle EBD$" }],
            [
              { mr: "समरूपतेची बाकोबा कसोटी", semi: "SAS test", en: "SAS test" },
              { mr: "समरूपतेची कोको कसोटी", semi: "AA test of similarity", en: "AA test of similarity" },
              { mr: "बाबाबा कसोटी", semi: "SSS test", en: "SSS test" },
            ],
            [{ mr: "$CE$", semi: "$CE$", en: "$CE$" }, { mr: "$AE$", semi: "$AE$", en: "$AE$" }, { mr: "$DE$", semi: "$DE$", en: "$DE$" }],
            [{ mr: "$EB$", semi: "$EB$", en: "$EB$" }, { mr: "$ED$", semi: "$ED$", en: "$ED$" }, { mr: "$AE$", semi: "$AE$", en: "$AE$" }],
            [
              { mr: "समरूप त्रिकोणांच्या संगत भुजा", semi: "c.s.s.t.", en: "c.s.s.t." },
              { mr: "प्रमाणाचे मूलभूत प्रमेय", semi: "B.P.T.", en: "B.P.T." },
              { mr: "एकरूप त्रिकोणांचे कोन", semi: "c.a.c.t.", en: "c.a.c.t." },
            ],
          ],
          solutionSteps: [
            {
              mr: "विरुद्ध कोन $\\angle AEC \\cong \\angle DEB$ व एकाच कंसातील अंतर्लिखित कोन $\\angle CAE \\cong \\angle BDE$ असल्याने कोको (AA) कसोटीने $\\triangle CAE \\sim \\triangle BDE$. संगत भुजांच्या प्रमाणावरून $\\frac{AE}{DE} = \\frac{CE}{EB}$ (अथवा $BE$), म्हणून $AE \\times EB = CE \\times ED$.",
              semi: "Vertically opposite व same arc angles वरून AA test ने त्रिकोण समरूप ठरतात, आणि c.s.s.t. वरून $\\frac{AE}{DE} = \\frac{CE}{EB}$.",
              en: "By vertically opposite angles and angles inscribed in the same arc, $\\triangle CAE \\sim \\triangle BDE$ (AA test). Hence by c.s.s.t., $\\frac{AE}{DE} = \\frac{CE}{EB} \\implies AE \\times EB = CE \\times ED$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: विरुद्ध कोन, $\\angle CAE$, कोको कसोटी, $AE$, $EB$ (किंवा $BE$), समरूप त्रिकोणांच्या संगत भुजा",
            semi: "Boxes: Vertically opposite angles, $\\angle CAE$, AA test of similarity, $AE$, $EB$, c.s.s.t.",
            en: "Boxes: Vertically opposite angles, $\\angle CAE$, AA test of similarity, $AE$, $EB$, c.s.s.t.",
          },
          markingScheme: {
            mr: "६ रिकाम्या चौकटी × **½ गुण** = **३ गुण** ($BE$ आणि $EB$ दोन्ही ग्राह्य आहेत).",
            semi: "6 boxes × **½ Mark** = **3 Marks**.",
            en: "½ Mark per box ($6 \\times ½ = 3$ Marks; $EB$ or $BE$ both accepted).",
          },
        },
      ],
    },
    {
      id: "q3b",
      shortNav: "Q.3(B)",
      title: {
        mr: "३. (B) खालीलपैकी कोणतेही दोन उपप्रश्न सोडवा :",
        semi: "3. (B) कोणतेही दोन उपप्रश्न सोडवा (Solve any TWO subquestions) :",
        en: "3. (B) Solve any two of the following subquestions :",
      },
      instruction: {
        mr: "४ पैकी कोणतेही २ उपप्रश्न (प्रत्येकी ३ गुण)",
        semi: "4 पैकी कोणतेही 2 उपप्रश्न (3 Marks each)",
        en: "Attempt any 2 out of 4 subquestions (3 Marks each)",
      },
      totalMarks: 6,
      attemptRule: "Any 2 of 4",
      questions: [
        {
          id: "2024-geo-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "solve",
          prompt: {
            mr: "खालील बिंदू एकरेषीय आहेत की नाहीत हे ठरवा :\n$$A(1, -3), \\quad B(2, -5), \\quad C(-4, 7)$$",
            semi: "$A(1, -3), B(2, -5), C(-4, 7)$ हे बिंदू collinear आहेत की नाहीत ते ठरवा :",
            en: "Determine whether the points are collinear : $A(1, -3)$, $B(2, -5)$, $C(-4, 7)$.",
          },
          solutionSteps: [
            {
              mr: "अंतराच्या सूत्राने ($d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$):",
              semi: "Distance formula ने तिन्ही अंतरे काढू:",
              en: "Using the distance formula $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$:",
            },
            {
              mr: "$$d(A, B) = \\sqrt{(2 - 1)^2 + (-5 - (-3))^2} = \\sqrt{1^2 + (-2)^2} = \\sqrt{1 + 4} = \\sqrt{5}$$",
              semi: "$$d(A, B) = \\sqrt{(2-1)^2 + (-5+3)^2} = \\sqrt{1 + 4} = \\sqrt{5}$$",
              en: "$$d(A, B) = \\sqrt{(2 - 1)^2 + (-5 + 3)^2} = \\sqrt{1 + 4} = \\sqrt{5}$$",
            },
            {
              mr: "$$d(B, C) = \\sqrt{(-4 - 2)^2 + (7 - (-5))^2} = \\sqrt{(-6)^2 + 12^2} = \\sqrt{36 + 144} = \\sqrt{180} = 6\\sqrt{5}$$",
              semi: "$$d(B, C) = \\sqrt{(-6)^2 + 12^2} = \\sqrt{180} = 6\\sqrt{5}$$",
              en: "$$d(B, C) = \\sqrt{(-4 - 2)^2 + (7 + 5)^2} = \\sqrt{36 + 144} = \\sqrt{180} = 6\\sqrt{5}$$",
            },
            {
              mr: "$$d(A, C) = \\sqrt{(-4 - 1)^2 + (7 - (-3))^2} = \\sqrt{(-5)^2 + 10^2} = \\sqrt{25 + 100} = \\sqrt{125} = 5\\sqrt{5}$$",
              semi: "$$d(A, C) = \\sqrt{(-5)^2 + 10^2} = \\sqrt{125} = 5\\sqrt{5}$$",
              en: "$$d(A, C) = \\sqrt{(-4 - 1)^2 + (7 + 3)^2} = \\sqrt{25 + 100} = \\sqrt{125} = 5\\sqrt{5}$$",
            },
            {
              mr: "आता $d(A, B) + d(A, C) = \\sqrt{5} + 5\\sqrt{5} = 6\\sqrt{5} = d(B, C)$.",
              semi: "येथे $d(A, B) + d(A, C) = \\sqrt{5} + 5\\sqrt{5} = 6\\sqrt{5} = d(B, C)$.",
              en: "Adding the smaller two: $d(A, B) + d(A, C) = \\sqrt{5} + 5\\sqrt{5} = 6\\sqrt{5} = d(B, C)$.",
            },
          ],
          finalAnswer: {
            mr: "दिलेले बिंदू $A, B, C$ हे **एकरेषीय (Collinear)** आहेत.",
            semi: "Points $A, B, C$ **एकरेषीय (Collinear)** आहेत.",
            en: "Points $A$, $B$, and $C$ are **collinear**.",
          },
          markingScheme: {
            mr: "प्रत्येक अंतर $d(A,B), d(B,C), d(A,C)$: **½ + ½ + ½ = १½ गुण** • बेरीज तुलना: **१ गुण** • अंतिम विधान: **½ गुण**.",
            semi: "3 distances: **1½ Marks** • Comparison & conclusion: **1½ Marks**.",
            en: "½ Mark each for $d(A,B)$, $d(B,C)$, $d(A,C)$ • 1 Mark for sum comparison • ½ Mark for final conclusion.",
          },
        },
        {
          id: "2024-geo-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना",
            semi: "Ch. 4 • Geometric Constructions",
            en: "Ch. 4 • Geometric Constructions",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle ABC \\sim \\triangle LMN$, $\\triangle ABC$ असा काढा की $AB = 5.5$ सेमी, $BC = 6$ सेमी, $CA = 4.5$ सेमी आणि $\\dfrac{BC}{MN} = \\dfrac{5}{4}$, तर $\\triangle ABC$ व $\\triangle LMN$ काढा.",
            semi: "$\\triangle ABC \\sim \\triangle LMN$ मध्ये $AB = 5.5, BC = 6, CA = 4.5\\text{ cm}$ आणि $\\dfrac{BC}{MN} = \\dfrac{5}{4}$ दिलेले असल्यास $\\triangle ABC$ व $\\triangle LMN$ काढा.",
            en: "$\\triangle ABC \\sim \\triangle LMN$. In $\\triangle ABC$, $AB = 5.5\\text{ cm}$, $BC = 6\\text{ cm}$, $CA = 4.5\\text{ cm}$. Construct $\\triangle ABC$ and $\\triangle LMN$ such that $\\dfrac{BC}{MN} = \\dfrac{5}{4}$.",
          },
          answerChecks: [
            {
              label: { mr: "$MN$ ची लांबी (सेमी)", semi: "Length of $MN$ (cm)", en: "Length of $MN$ (cm)" },
              accepted: ["4.8", "4.8cm"],
              placeholder: "4.8",
            },
          ],
          solutionSteps: [
            {
              mr: "येथे दोन्ही त्रिकोणांना सामाईक बिंदू नाही, म्हणून $\\triangle LMN$ च्या बाजूंच्या लांबी काढाव्या लागतील:",
              semi: "Vertices वेगवेगळे असल्याने $\\triangle LMN$ च्या सर्व बाजू गणना करून काढू:",
              en: "Since $\\triangle ABC \\sim \\triangle LMN$ have distinct vertices, first compute the sides of $\\triangle LMN$:",
            },
            {
              mr: "$$\\frac{AB}{LM} = \\frac{BC}{MN} = \\frac{CA}{LN} = \\frac{5}{4}$$",
              semi: "$$\\frac{AB}{LM} = \\frac{BC}{MN} = \\frac{CA}{LN} = \\frac{5}{4}$$",
              en: "$$\\frac{AB}{LM} = \\frac{BC}{MN} = \\frac{CA}{LN} = \\frac{5}{4}$$",
            },
            {
              mr: "• $LM = \\frac{4}{5} \\times 5.5 = 4.4$ सेमी\n• $MN = \\frac{4}{5} \\times 6 = 4.8$ सेमी\n• $LN = \\frac{4}{5} \\times 4.5 = 3.6$ सेमी",
              semi: "• $LM = 4.4\\text{ cm}$, $MN = 4.8\\text{ cm}$, $LN = 3.6\\text{ cm}$.",
              en: "• $LM = \\frac{4}{5} \\times 5.5 = 4.4\\text{ cm}$\n• $MN = \\frac{4}{5} \\times 6 = 4.8\\text{ cm}$\n• $LN = \\frac{4}{5} \\times 4.5 = 3.6\\text{ cm}$",
            },
            {
              mr: "**रचनेच्या पायऱ्या:** दिलेल्या मोजमापावरून प्रथम $\\triangle ABC$ काढा व नंतर $LM = 4.4, MN = 4.8, LN = 3.6$ सेमी घेऊन $\\triangle LMN$ काढा (कच्ची आकृती आवश्यक).",
              semi: "मोजून दोन्ही त्रिकोण $\\triangle ABC$ व $\\triangle LMN$ कंपासच्या मदतीने काढा (कच्ची आकृती काढा).",
              en: "Draw rough figure, then construct $\\triangle ABC$ ($5.5, 6, 4.5\\text{ cm}$) and separately $\\triangle LMN$ ($4.4, 4.8, 3.6\\text{ cm}$) with clear compass arcs.",
            },
          ],
          solutionDiagram: "2024-geo-q3b2-construct-sol",
          finalAnswer: {
            mr: "$LM = 4.4\\text{ सेमी},\\ MN = 4.8\\text{ सेमी},\\ LN = 3.6\\text{ सेमी}$ सह दोन्ही त्रिकोणांची रचना",
            semi: "$LM = 4.4\\text{ cm},\\ MN = 4.8\\text{ cm},\\ LN = 3.6\\text{ cm}$",
            en: "$LM = 4.4\\text{ cm},\\ MN = 4.8\\text{ cm},\\ LN = 3.6\\text{ cm}$ — both triangles constructed.",
          },
          markingScheme: {
            mr: "बाजूंची अचूक गणना: **१ गुण** • $\\triangle ABC$ अचूक रचना: **१ गुण** • $\\triangle LMN$ अचूक रचना: **१ गुण**.",
            semi: "Side calculation: **1 Mark** • $\\triangle ABC$: **1 Mark** • $\\triangle LMN$: **1 Mark**.",
            en: "1 Mark for calculating $LM, MN, LN$ • 1 Mark for $\\triangle ABC$ • 1 Mark for $\\triangle LMN$ construction.",
          },
        },
        {
          id: "2024-geo-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle PQR$ मध्ये, रेख $PM$ मध्यगा आहे. $PM = 9$ आणि $PQ^2 + PR^2 = 290$, तर $QR$ काढा.",
            semi: "$\\triangle PQR$ मध्ये seg $PM$ median आहे, $PM = 9$ व $PQ^2 + PR^2 = 290$, तर $QR$ ची लांबी काढा.",
            en: "In $\\triangle PQR$, $\\text{seg } PM$ is a median, $PM = 9$ and $PQ^2 + PR^2 = 290$. Find the length of $QR$.",
          },
          answerChecks: [
            {
              label: { mr: "$QR =$", semi: "$QR =$", en: "$QR =$" },
              accepted: ["16", "16units"],
              placeholder: "16",
            },
          ],
          solutionSteps: [
            {
              mr: "$\\triangle PQR$ मध्ये रेख $PM$ ही मध्यगा आहे ($M$ हा $QR$ चा मध्यबिंदू आहे).",
              semi: "अपोलोनियसच्या प्रमेयानुसार (By Apollonius' theorem):",
              en: "In $\\triangle PQR$, $\\text{seg } PM$ is a median ($M$ is the midpoint of $QR$). By Apollonius' theorem:",
            },
            {
              mr: "$$PQ^2 + PR^2 = 2PM^2 + 2QM^2$$",
              semi: "$$PQ^2 + PR^2 = 2PM^2 + 2QM^2$$",
              en: "$$PQ^2 + PR^2 = 2PM^2 + 2QM^2$$",
            },
            {
              mr: "$$290 = 2(9)^2 + 2QM^2 \\implies 290 = 2(81) + 2QM^2 = 162 + 2QM^2$$",
              semi: "$$290 = 162 + 2QM^2 \\implies 2QM^2 = 290 - 162 = 128$$",
              en: "$$290 = 2(81) + 2QM^2 \\implies 2QM^2 = 290 - 162 = 128$$",
            },
            {
              mr: "$$QM^2 = 64 \\implies QM = 8$$",
              semi: "$$QM^2 = 64 \\implies QM = 8$$",
              en: "$$QM^2 = 64 \\implies QM = 8$$",
            },
            {
              mr: "$$QR = 2 \\times QM = 2 \\times 8 = 16$$",
              semi: "$$QR = 2 \\times QM = 2 \\times 8 = 16$$",
              en: "$$QR = 2 \\times QM = 2 \\times 8 = 16\\text{ units}$$",
            },
          ],
          finalAnswer: {
            mr: "$QR = 16$ एकक",
            semi: "$QR = 16$",
            en: "$QR = 16\\text{ units}$",
          },
          markingScheme: {
            mr: "अपोलोनियसचे प्रमेय: **१ गुण** • किंमती व $QM=8$: **१ गुण** • $QR = 16$: **१ गुण**.",
            semi: "Apollonius formula: **1 Mark** • $QM=8$: **1 Mark** • $QR=16$: **1 Mark**.",
            en: "1 Mark for Apollonius theorem • 1 Mark for finding $QM = 8$ • 1 Mark for $QR = 16$.",
          },
        },
        {
          id: "2024-geo-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • समरूपता (प्रमेय)",
            semi: "Ch. 1 • Similarity (BPT Theorem)",
            en: "Ch. 1 • Similarity (BPT Theorem)",
          },
          type: "solve",
          prompt: {
            mr: "\"त्रिकोणाच्या एका बाजूला समांतर असणारी रेषा त्याच्या उरलेल्या बाजूंना भिन्न बिंदूंत छेदत असेल, तर ती रेषा त्या बाजूंना एकाच प्रमाणात विभागते.\" हे सिद्ध करा.",
            semi: "प्रमाणाचे मूलभूत प्रमेय (Basic Proportionality Theorem) सिद्ध करा : जर त्रिकोणाच्या एका बाजूला समांतर रेषा इतर दोन बाजूंना दोन भिन्न बिंदूंत छेदत असेल तर ती त्या बाजूंना एकाच प्रमाणात विभागते.",
            en: "Prove that, if a line parallel to a side of a triangle intersects the other sides in two distinct points, then the line divides those sides in proportion.",
          },
          solutionSteps: [
            {
              mr: "**पक्ष:** $\\triangle ABC$ मध्ये रेषा $l \\parallel$ बाजू $BC$ आणि रेषा $l$ ही बाजू $AB$ ला $P$ मध्ये व बाजू $AC$ ला $Q$ मध्ये छेदते.\n**साध्य:** $\\frac{AP}{PB} = \\frac{AQ}{QC}$\n**रचना:** रेख $PC$ आणि रेख $BQ$ काढा.",
              semi: "**Given:** In $\\triangle ABC$, line $l \\parallel BC$ intersects $AB$ at $P$ and $AC$ at $Q$.\n**To prove:** $\\frac{AP}{PB} = \\frac{AQ}{QC}$\n**Construction:** Draw $\\text{seg } PC$ and $\\text{seg } BQ$.",
              en: "**Given:** In $\\triangle ABC$, line $l \\parallel \\text{side } BC$ intersects $AB$ at $P$ and $AC$ at $Q$.\n**To prove:** $\\frac{AP}{PB} = \\frac{AQ}{QC}$\n**Construction:** Draw $\\text{seg } PC$ and $\\text{seg } BQ$.",
            },
            {
              mr: "**सिद्धता:**\n१) $\\triangle APQ$ आणि $\\triangle PQB$ हे समान उंचीचे त्रिकोण आहेत:\n$$\\frac{A(\\triangle APQ)}{A(\\triangle PQB)} = \\frac{AP}{PB} \\quad \\dots\\text{(I)}$$",
              semi: "1) $\\triangle APQ$ व $\\triangle PQB$ समान उंचीचे त्रिकोण आहेत: $$\\frac{A(\\triangle APQ)}{A(\\triangle PQB)} = \\frac{AP}{PB} \\quad \\dots\\text{(I)}$$",
              en: "**Proof:**\n1) $\\triangle APQ$ and $\\triangle PQB$ have equal heights (common vertex $Q$): $$\\frac{A(\\triangle APQ)}{A(\\triangle PQB)} = \\frac{AP}{PB} \\quad \\dots\\text{(I)}$$",
            },
            {
              mr: "२) $\\triangle APQ$ आणि $\\triangle PQC$ हे देखील समान उंचीचे त्रिकोण आहेत:\n$$\\frac{A(\\triangle APQ)}{A(\\triangle PQC)} = \\frac{AQ}{QC} \\quad \\dots\\text{(II)}$$",
              semi: "2) तसेच $\\triangle APQ$ व $\\triangle PQC$ समान उंचीचे आहेत: $$\\frac{A(\\triangle APQ)}{A(\\triangle PQC)} = \\frac{AQ}{QC} \\quad \\dots\\text{(II)}$$",
              en: "2) Similarly $\\triangle APQ$ and $\\triangle PQC$ have equal heights: $$\\frac{A(\\triangle APQ)}{A(\\triangle PQC)} = \\frac{AQ}{QC} \\quad \\dots\\text{(II)}$$",
            },
            {
              mr: "३) $\\triangle PQB$ व $\\triangle PQC$ यांचा पाया $PQ$ समान आहे व ते समांतर रेषांमधील ($PQ \\parallel BC$) असल्यामुळे त्यांची उंची समान आहे.\n$$\\therefore \\ A(\\triangle PQB) = A(\\triangle PQC) \\quad \\dots\\text{(III)}$$",
              semi: "3) रेख $PQ \\parallel BC$ असल्याने समान पाया व समान उंचीचे त्रिकोण: $A(\\triangle PQB) = A(\\triangle PQC) \\dots\\text{(III)}$",
              en: "3) $\\triangle PQB$ and $\\triangle PQC$ lie between the same parallels $PQ$ and $BC$ with common base $PQ$, so $A(\\triangle PQB) = A(\\triangle PQC) \\dots\\text{(III)}$",
            },
            {
              mr: "४) (I), (II) व (III) वरून:\n$$\\frac{AP}{PB} = \\frac{AQ}{QC}$$",
              semi: "4) (I), (II) व (III) वरून: $$\\frac{AP}{PB} = \\frac{AQ}{QC}$$",
              en: "4) From (I), (II), and (III): $$\\frac{AP}{PB} = \\frac{AQ}{QC}$$",
            },
          ],
          solutionDiagram: "2024-geo-q3b4-bpt-sol",
          finalAnswer: {
            mr: "$\\dfrac{AP}{PB} = \\dfrac{AQ}{QC}$ (प्रमाणाचे मूलभूत प्रमेय सिद्ध)",
            semi: "$\\dfrac{AP}{PB} = \\dfrac{AQ}{QC}$ (B.P.T. Proved)",
            en: "$\\dfrac{AP}{PB} = \\dfrac{AQ}{QC}$ (Hence proved).",
          },
          markingScheme: {
            mr: "अचूक आकृती + पक्ष, साध्य, रचना: **१ गुण** • पायरी (I) व (II): **१ गुण** • (III) व अंतिम सिद्धता: **१ गुण** (आकृती नसल्यास शून्य गुण मिळू शकतात).",
            semi: "Figure + Given/To prove/Const: **1 Mark** • Steps (I)-(II): **1 Mark** • Step (III) & conclusion: **1 Mark**.",
            en: "1 Mark for diagram + Given/To prove/Construction • 1 Mark for area ratios (I) & (II) • 1 Mark for equal areas (III) & final proof.",
          },
        },
      ],
    },
    {
      id: "q4",
      shortNav: "Q.4 (HOTS)",
      title: {
        mr: "४. खालीलपैकी कोणतेही दोन उपप्रश्न सोडवा :",
        semi: "4. कोणतेही दोन उपप्रश्न सोडवा (Solve any TWO — HOTS) :",
        en: "4. Solve any two of the following subquestions :",
      },
      instruction: {
        mr: "३ पैकी कोणतेही २ उपप्रश्न (प्रत्येकी ४ गुण • पाठ्यपुस्तकाबाहेरील आव्हानात्मक प्रश्न)",
        semi: "3 पैकी कोणतेही 2 उपप्रश्न (4 Marks each • HOTS)",
        en: "Attempt any 2 out of 3 subquestions (4 Marks each)",
      },
      totalMarks: 8,
      attemptRule: "Any 2 of 3",
      questions: [
        {
          id: "2024-geo-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती (HOTS)",
            semi: "Ch. 6 • Trigonometry (HOTS)",
            en: "Ch. 6 • Trigonometry (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "जर $\\dfrac{1}{\\sin^2\\theta} - \\dfrac{1}{\\cos^2\\theta} - \\dfrac{1}{\\tan^2\\theta} - \\dfrac{1}{\\cot^2\\theta} - \\dfrac{1}{\\sec^2\\theta} - \\dfrac{1}{\\operatorname{cosec}^2\\theta} = -3$, तर $\\theta$ ची किंमत काढा.",
            semi: "जर $\\dfrac{1}{\\sin^2\\theta} - \\dfrac{1}{\\cos^2\\theta} - \\dfrac{1}{\\tan^2\\theta} - \\dfrac{1}{\\cot^2\\theta} - \\dfrac{1}{\\sec^2\\theta} - \\dfrac{1}{\\operatorname{cosec}^2\\theta} = -3$, तर $\\theta$ ची value काढा.",
            en: "If $\\dfrac{1}{\\sin^2\\theta} - \\dfrac{1}{\\cos^2\\theta} - \\dfrac{1}{\\tan^2\\theta} - \\dfrac{1}{\\cot^2\\theta} - \\dfrac{1}{\\sec^2\\theta} - \\dfrac{1}{\\operatorname{cosec}^2\\theta} = -3$, then find the value of $\\theta$.",
          },
          answerChecks: [
            {
              label: { mr: "$\\theta =$", semi: "$\\theta =$", en: "$\\theta =$" },
              accepted: ["45", "45deg", "45°"],
              placeholder: "45°",
            },
          ],
          solutionSteps: [
            {
              mr: "व्यस्त गुणोत्तरे ($\\frac{1}{\\sin\\theta}=\\operatorname{cosec}\\theta$, $\\frac{1}{\\cos\\theta}=\\sec\\theta$, $\\frac{1}{\\tan\\theta}=\\cot\\theta$) वापरून:",
              semi: "Reciprocal ratios वापरून:",
              en: "Replacing each fraction by its reciprocal trigonometric ratio:",
            },
            {
              mr: "$$\\operatorname{cosec}^2\\theta - \\sec^2\\theta - \\cot^2\\theta - \\tan^2\\theta - \\cos^2\\theta - \\sin^2\\theta = -3$$",
              semi: "$$\\operatorname{cosec}^2\\theta - \\sec^2\\theta - \\cot^2\\theta - \\tan^2\\theta - \\cos^2\\theta - \\sin^2\\theta = -3$$",
              en: "$$\\operatorname{cosec}^2\\theta - \\sec^2\\theta - \\cot^2\\theta - \\tan^2\\theta - \\cos^2\\theta - \\sin^2\\theta = -3$$",
            },
            {
              mr: "गट करून:\n$$(\\operatorname{cosec}^2\\theta - \\cot^2\\theta) - (\\sec^2\\theta + \\tan^2\\theta) - (\\sin^2\\theta + \\cos^2\\theta) = -3$$",
              semi: "नित्यसमानतांनुसार गट करू:\n$$(\\operatorname{cosec}^2\\theta - \\cot^2\\theta) - (\\sec^2\\theta + \\tan^2\\theta) - (\\sin^2\\theta + \\cos^2\\theta) = -3$$",
              en: "Grouping identities together:\n$$(\\operatorname{cosec}^2\\theta - \\cot^2\\theta) - (\\sec^2\\theta + \\tan^2\\theta) - (\\sin^2\\theta + \\cos^2\\theta) = -3$$",
            },
            {
              mr: "$\\operatorname{cosec}^2\\theta - \\cot^2\\theta = 1$, $\\sin^2\\theta + \\cos^2\\theta = 1$ व $\\sec^2\\theta = 1 + \\tan^2\\theta$ ठेवल्यास:",
              semi: "Identities वापरून:",
              en: "Substituting $\\operatorname{cosec}^2\\theta - \\cot^2\\theta = 1$, $\\sin^2\\theta + \\cos^2\\theta = 1$, and $\\sec^2\\theta = 1 + \\tan^2\\theta$:",
            },
            {
              mr: "$$1 - (1 + 2\\tan^2\\theta) - 1 = -3 \\implies -1 - 2\\tan^2\\theta = -3$$",
              semi: "$$1 - (1 + 2\\tan^2\\theta) - 1 = -3 \\implies -2\\tan^2\\theta = -2$$",
              en: "$$1 - (1 + 2\\tan^2\\theta) - 1 = -3 \\implies -1 - 2\\tan^2\\theta = -3$$",
            },
            {
              mr: "$$2\\tan^2\\theta = 2 \\implies \\tan^2\\theta = 1 \\implies \\tan\\theta = 1 \\implies \\theta = 45^\\circ$$",
              semi: "$$\\tan^2\\theta = 1 \\implies \\tan\\theta = 1 \\implies \\theta = 45^\\circ$$",
              en: "$$2\\tan^2\\theta = 2 \\implies \\tan^2\\theta = 1 \\implies \\tan\\theta = 1 \\implies \\theta = 45^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "$\\theta = 45^\\circ$",
            semi: "$\\theta = 45^\\circ$",
            en: "$\\theta = 45^\\circ$",
          },
          markingScheme: {
            mr: "व्यस्त रूपांतर: **१ गुण** • नित्यसमानता गट व किमती: **२ गुण** • $\\tan\\theta = 1 \\implies \\theta = 45^\\circ$: **१ गुण**.",
            semi: "Reciprocals: **1 Mark** • Identities: **2 Marks** • $\\theta=45^\\circ$: **1 Mark**.",
            en: "1 Mark for reciprocals • 2 Marks for grouping & identities • 1 Mark for $\\theta = 45^\\circ$.",
          },
        },
        {
          id: "2024-geo-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन (HOTS)",
            semi: "Ch. 7 • Mensuration (HOTS)",
            en: "Ch. 7 • Mensuration (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "$12$ सेमी त्रिज्या असलेल्या वृत्तचिती आकाराच्या भांड्यात $20$ सेमी उंचीपर्यंत पाणी भरलेले आहे. त्या भांड्यात एक धातूचा गोळा टाकल्यास पाण्याची उंची $6.75$ सेमीने वाढते, तर त्या धातूच्या गोळ्याची त्रिज्या काढा.",
            semi: "$12\\text{ cm}$ त्रिज्येच्या cylinder मध्ये $20\\text{ cm}$ उंचीपर्यंत पाणी आहे. त्यात spherical iron ball टाकल्यास पाणी $6.75\\text{ cm}$ ने वर चढते, तर गोळ्याची त्रिज्या काढा.",
            en: "A cylinder of radius $12\\text{ cm}$ contains water up to the height $20\\text{ cm}$. A spherical iron ball is dropped into the cylinder and thus water level raised by $6.75\\text{ cm}$. What is the radius of iron ball ?",
          },
          answerChecks: [
            {
              label: { mr: "गोळ्याची त्रिज्या (सेमी)", semi: "Radius of ball (cm)", en: "Radius of ball (cm)" },
              accepted: ["9", "9cm"],
              placeholder: "9",
            },
          ],
          solutionSteps: [
            {
              mr: "दिलेले: वृत्तचितीची त्रिज्या $(R) = 12$ सेमी, पाण्याच्या पातळीतील वाढ $(h) = 6.75$ सेमी.",
              semi: "Given: $R = 12\\text{ cm}$, पाण्याची वाढलेली उंची $h = 6.75\\text{ cm}$.",
              en: "Given: Radius of cylinder $R = 12\\text{ cm}$, rise in water level $h = 6.75\\text{ cm}$.",
            },
            {
              mr: "गोळ्याचे घनफळ $=$ वर चढलेल्या वृत्तचिती आकाराच्या पाण्याचे घनफळ:",
              semi: "Volume of spherical ball $=$ Volume of displaced water:",
              en: "Volume of spherical ball = Volume of cylinder of water raised:",
            },
            {
              mr: "$$\\frac{4}{3}\\pi r^3 = \\pi R^2 h$$",
              semi: "$$\\frac{4}{3}\\pi r^3 = \\pi R^2 h$$",
              en: "$$\\frac{4}{3}\\pi r^3 = \\pi R^2 h$$",
            },
            {
              mr: "दोन्ही बाजूंनी $\\pi$ रद्द करून: $$\\frac{4}{3} r^3 = 12 \\times 12 \\times 6.75$$",
              semi: "$$\\frac{4}{3} r^3 = 144 \\times 6.75$$",
              en: "Cancelling $\\pi$ from both sides: $$\\frac{4}{3} r^3 = 12 \\times 12 \\times 6.75$$",
            },
            {
              mr: "$$r^3 = \\frac{144 \\times 6.75 \\times 3}{4} = 36 \\times 3 \\times 6.75 = 108 \\times 6.75 = 729$$",
              semi: "$$r^3 = 36 \\times 6.75 \\times 3 = 729$$",
              en: "$$r^3 = \\frac{3}{4} \\times 144 \\times 6.75 = 108 \\times 6.75 = 729$$",
            },
            {
              mr: "दोन्ही बाजूंचे घनमूळ घेऊन: $$r = \\sqrt[3]{729} = 9\\ \\text{सेमी}$$",
              semi: "$$r = \\sqrt[3]{729} = 9\\text{ cm}$$",
              en: "Taking cube root: $$r = \\sqrt[3]{729} = 9\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "धातूच्या गोळ्याची त्रिज्या $= 9$ सेमी",
            semi: "Radius of iron ball $= 9\\text{ cm}$",
            en: "Radius of the iron ball is **$9\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "घनफळ समीकरण $\\frac{4}{3}\\pi r^3 = \\pi R^2 h$: **१½ गुण** • $r^3 = 729$ गणना: **१½ गुण** • अंतिम उत्तर $r = 9$ सेमी: **१ गुण**.",
            semi: "Volume equality: **1½ Marks** • $r^3=729$: **1½ Marks** • $r=9\\text{ cm}$: **1 Mark**.",
            en: "1½ Marks for volume equality • 1½ Marks for $r^3 = 729$ • 1 Mark for $r = 9\\text{ cm}$.",
          },
        },
        {
          id: "2024-geo-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना (HOTS)",
            semi: "Ch. 4 • Constructions (HOTS)",
            en: "Ch. 4 • Constructions (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "बिंदू $O$ केंद्र घेऊन $3$ सेमी त्रिज्येचे वर्तुळ काढा. या वर्तुळास $P$ या बाह्यबिंदूतून रेख $PA$ व रेख $PB$ हे स्पर्शिकाखंड असे काढा की $\\angle APB = 70^\\circ$.",
            semi: "$O$ केंद्र व $3\\text{ cm}$ त्रिज्येचे वर्तुळ काढून बाह्यबिंदू $P$ मधून असे दोन tangent segments $PA, PB$ काढा की $\\angle APB = 70^\\circ$.",
            en: "Draw a circle with centre $O$ having radius $3\\text{ cm}$. Draw tangent segments $PA$ and $PB$ through the point $P$ outside the circle such that $\\angle APB = 70^\\circ$.",
          },
          answerChecks: [
            {
              label: { mr: "केंद्रीय कोन $\\angle AOB =$", semi: "Central angle $\\angle AOB =$", en: "Central angle $\\angle AOB =$" },
              accepted: ["110", "110deg", "110°"],
              placeholder: "110°",
            },
          ],
          solutionSteps: [
            {
              mr: "**विश्लेषण (रचनेपूर्वी अनिवार्य):** चौकोन $OAPB$ मध्ये स्पर्शिका त्रिज्या प्रमेयानुसार $\\angle OAP = 90^\\circ$ आणि $\\angle OBP = 90^\\circ$. चौकोनाच्या चार कोनांची बेरीज $360^\\circ$ असते:",
              semi: "**Analysis:** $\\square OAPB$ मध्ये $\\angle OAP = \\angle OBP = 90^\\circ$ (Tangent-radius theorem).",
              en: "**Analysis:** In quadrilateral $OAPB$, $\\angle OAP = \\angle OBP = 90^\\circ$ (Tangent theorem). Sum of angles $= 360^\\circ$:",
            },
            {
              mr: "$$\\angle AOB = 360^\\circ - (90^\\circ + 90^\\circ + 70^\\circ) = 180^\\circ - 70^\\circ = 110^\\circ$$",
              semi: "$$\\angle AOB = 180^\\circ - 70^\\circ = 110^\\circ$$",
              en: "$$\\angle AOB = 360^\\circ - (90^\\circ + 90^\\circ + 70^\\circ) = 110^\\circ$$",
            },
            {
              mr: "**रचनेच्या पायऱ्या:**\n१) केंद्र $O$ आणि $3$ सेमी त्रिज्येचे वर्तुळ काढा व एक त्रिज्या $OA$ काढा.\n२) कोनमापकाने $O$ पाशी $110^\\circ$ चा कोन घेऊन दुसरी त्रिज्या $OB$ काढा.\n३) बिंदू $A$ आणि $B$ येथे अनुक्रमे $OA$ व $OB$ ला लंब रेषा काढा — त्या बाह्यबिंदू $P$ मध्ये छेदतील.\n४) येथे $\\angle APB = 70^\\circ$ आपोआप तयार होतो.",
              semi: "1) $r=3\\text{ cm}$ वर्तुळ व त्रिज्या $OA$ काढा.\n2) $m\\angle AOB = 110^\\circ$ काढून $OB$ काढा.\n3) $A$ व $B$ वर लंब टाकून बिंदू $P$ मिळवा — $\\angle APB = 70^\\circ$ मिळतो.",
              en: "1) Draw circle $(O, 3\\text{ cm})$ and radius $OA$.\n2) Draw radius $OB$ such that $\\angle AOB = 110^\\circ$.\n3) Draw perpendiculars to $OA$ at $A$ and $OB$ at $B$; they intersect at $P$ forming $\\angle APB = 70^\\circ$.",
            },
          ],
          solutionDiagram: "2024-geo-q4c-tangent-sol",
          finalAnswer: {
            mr: "केंद्रीय कोन $\\angle AOB = 110^\\circ$ घेऊन $PA$ व $PB$ स्पर्शिकाखंड रचना पूर्ण.",
            semi: "$\\angle AOB = 110^\\circ$ सह $PA, PB$ स्पर्शिका रचना.",
            en: "Draw central angle $\\angle AOB = 110^\\circ$ and perpendicular tangents meeting at $P$ ($\\angle APB = 70^\\circ$).",
          },
          markingScheme: {
            mr: "$\\angle AOB = 110^\\circ$ विश्लेषण व कच्ची आकृती: **१ गुण** • वर्तुळ व $110^\\circ$ कोन: **१½ गुण** • दोन्ही लंब स्पर्शिका व बिंदू $P$: **१½ गुण**.",
            semi: "Analysis $\\angle AOB=110^\\circ$: **1 Mark** • Circle & $110^\\circ$: **1½** • Perpendicular tangents $PA, PB$: **1½ Marks**.",
            en: "1 Mark for analysis ($110^\\circ$) & rough figure • 1½ Marks for circle & $\\angle AOB = 110^\\circ$ • 1½ Marks for perpendicular tangents meeting at $P$.",
          },
        },
      ],
    },
    {
      id: "q5",
      shortNav: "Q.5 (Creative)",
      title: {
        mr: "५. खालीलपैकी कोणताही एक उपप्रश्न सोडवा :",
        semi: "5. खालीलपैकी कोणताही एक उपप्रश्न सोडवा (Solve any ONE) :",
        en: "5. Solve any one of the following subquestions :",
      },
      instruction: {
        mr: "२ पैकी कोणताही १ उपप्रश्न (३ गुण • सर्जनशील/अर्ज प्रश्न)",
        semi: "2 पैकी 1 उपप्रश्न (3 Marks • Creative Question)",
        en: "Attempt any 1 out of 2 subquestions (3 Marks)",
      },
      totalMarks: 3,
      attemptRule: "Any 1 of 2",
      questions: [
        {
          id: "2024-geo-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • समरूपता (सर्जनशील)",
            semi: "Ch. 1 • Similarity (Creative)",
            en: "Ch. 1 • Similarity (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "समलंब चौकोन $ABCD$ मध्ये बाजू $AB \\parallel$ बाजू $CD$. चौकोनाचे कर्ण एकमेकांना बिंदू $P$ मध्ये छेदतात, तर पुढील प्रश्नांची उत्तरे लिहा :",
            semi: "समलंब चौकोन $\\square ABCD$ मध्ये $AB \\parallel CD$ व कर्ण बिंदू $P$ मध्ये छेदतात, तर उत्तरे लिहा :",
            en: "$\\square ABCD$ is a trapezium, $AB \\parallel CD$ and diagonals of trapezium intersect at point $P$. Write the answers of the following questions :",
          },
          subPrompts: [
            {
              label: "(1)",
              text: { mr: "वरील दिलेल्या माहितीवरून आकृती काढा.", semi: "दिलेल्या माहितीवरून आकृती काढा.", en: "Draw the figure using the given information." },
            },
            {
              label: "(2)",
              text: { mr: "व्युत्क्रम कोन व विरुद्ध कोनांची प्रत्येकी एक जोडी लिहा.", semi: "Alternate angles व opposite angles ची प्रत्येकी एक जोडी लिहा.", en: "Write any one pair of alternate angles and opposite angles." },
            },
            {
              label: "(3)",
              text: { mr: "समरूप त्रिकोणांची नावे समरूपतेच्या कसोटीसह लिहा.", semi: "समरूप त्रिकोणांची नावे test of similarity सह लिहा.", en: "Write the names of similar triangles with the test of similarity." },
            },
          ],
          solutionSteps: [
            {
              mr: "**(1) आकृती:** खालीलप्रमाणे समलंब चौकोन $ABCD$ ($AB \\parallel CD$) व कर्ण $AC, BD$ बिंदू $P$ मध्ये छेदणारे काढा.",
              semi: "**(1) Figure:** खालील आकृतीप्रमाणे $\\square ABCD$ ($AB \\parallel CD$) व छेदबिंदू $P$ काढा.",
              en: "**(1) Figure:** Draw trapezium $ABCD$ with $AB \\parallel CD$ and intersecting diagonals $AC, BD$ at $P$ (shown below).",
            },
            {
              mr: "**(2) कोनांच्या जोड्या:**\n• व्युत्क्रम कोनांची जोडी: $\\angle PAB \\cong \\angle PCD$ (किंवा $\\angle PBA \\cong \\angle PDC$)\n• विरुद्ध कोनांची जोडी: $\\angle APB \\cong \\angle CPD$",
              semi: "**(2)** Alternate angles: $\\angle PAB \\cong \\angle PCD$ • Vertically opposite angles: $\\angle APB \\cong \\angle CPD$.",
              en: "**(2) Angle pairs:**\n• Pair of alternate angles: $\\angle BAP \\cong \\angle DCP$ (or $\\angle ABP \\cong \\angle CDP$)\n• Pair of vertically opposite angles: $\\angle APB \\cong \\angle CPD$",
            },
            {
              mr: "**(3) समरूप त्रिकोण व कसोटी:** $\\triangle APB \\sim \\triangle CPD$ — समरूपतेची **कोको (AA) कसोटी**.",
              semi: "**(3)** $\\triangle APB \\sim \\triangle CPD$ by **AA test of similarity**.",
              en: "**(3) Similar triangles & test:** $\\triangle APB \\sim \\triangle CPD$ by **AA test of similarity**.",
            },
          ],
          solutionDiagram: "2024-geo-q5a-trap-sol",
          finalAnswer: {
            mr: "(1) आकृती, (2) $\\angle BAP \\cong \\angle DCP$ व $\\angle APB \\cong \\angle CPD$, (3) $\\triangle APB \\sim \\triangle CPD$ (कोको कसोटी)",
            semi: "$\\angle BAP \\cong \\angle DCP$, $\\angle APB \\cong \\angle CPD$, $\\triangle APB \\sim \\triangle CPD$ (AA test)",
            en: "Alternate: $\\angle BAP \\cong \\angle DCP$; Opposite: $\\angle APB \\cong \\angle CPD$; $\\triangle APB \\sim \\triangle CPD$ (AA test).",
          },
          markingScheme: {
            mr: "(1) अचूक आकृती: **१ गुण** • (2) व्युत्क्रम व विरुद्ध कोन जोडी: **१ गुण** • (3) एकास-एक संगतीसह नावे व कसोटी: **१ गुण**.",
            semi: "Figure: **1 Mark** • Angle pairs: **1 Mark** • Similar triangles + AA test: **1 Mark**.",
            en: "1 Mark each for (1) diagram, (2) angle pairs, and (3) similar triangles in proper correspondence with AA test.",
          },
        },
        {
          id: "2024-geo-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (सर्जनशील)",
            semi: "Ch. 3 • Circle (Creative)",
            en: "Ch. 3 • Circle (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "$O$ केंद्र असलेल्या वर्तुळाची $AB$ जीवा आहे. $AOC$ वर्तुळाचा व्यास आहे. स्पर्शिका $AT$ वर्तुळाला बिंदू $A$ मध्ये स्पर्श करते, तर खालील प्रश्नांची उत्तरे लिहा :",
            semi: "केंद्र $O$ असलेल्या वर्तुळाची जीवा $AB$, व्यास $AOC$ आणि बिंदू $A$ वर स्पर्शिका $AT$ आहे, तर उत्तरे लिहा :",
            en: "$AB$ is a chord of a circle with centre $O$. $AOC$ is diameter of circle, $AT$ is a tangent at $A$. Write answers of the following questions :",
          },
          subPrompts: [
            {
              label: "(1)",
              text: { mr: "वरील दिलेल्या माहितीवरून आकृती काढा.", semi: "दिलेल्या माहितीवरून आकृती काढा.", en: "Draw the figure using the given information." },
            },
            {
              label: "(2)",
              text: { mr: "$\\angle CAT$ व $\\angle ABC$ ची मापे काढा व त्याचे कारण लिहा.", semi: "$\\angle CAT$ व $\\angle ABC$ ची मापे कारणासहित लिहा.", en: "Find the measures of $\\angle CAT$ and $\\angle ABC$ with reasons." },
            },
            {
              label: "(3)",
              text: { mr: "$\\angle CAT$ व $\\angle ABC$ एकरूप आहेत का ? स्पष्टीकरण लिहा.", semi: "$\\angle CAT$ व $\\angle ABC$ congruent आहेत का? स्पष्टीकरण लिहा.", en: "Whether $\\angle CAT$ and $\\angle ABC$ are congruent? Justify your answer." },
            },
          ],
          solutionSteps: [
            {
              mr: "**(1) आकृती:** खालीलप्रमाणे केंद्र $O$, व्यास $AOC$, जीवा $AB$ आणि स्पर्शिका $AT$ दर्शवणारी आकृती काढा.",
              semi: "**(1) Figure:** केंद्र $O$, व्यास $AOC$, जीवा $AB$ व स्पर्शिका $AT$ खालील आकृतीत दाखवलेली आहे.",
              en: "**(1) Figure:** Circle with centre $O$, diameter $AOC$, chord $AB$, and tangent $AT$ at point $A$ (shown below).",
            },
            {
              mr: "**(2) कोनांची मापे व कारणे:**\n• $m\\angle CAT = 90^\\circ$ (कारण: **स्पर्शिका-त्रिज्या प्रमेय** — स्पर्शिका स्पर्शबिंदूतून जाणाऱ्या त्रिज्येला/व्यासाला लंब असते).\n• $m\\angle ABC = 90^\\circ$ (कारण: **अर्धवर्तुळात अंतर्लिखित केलेला कोन काटकोन असतो**).",
              semi: "**(2)** $m\\angle CAT = 90^\\circ$ (Tangent theorem) व $m\\angle ABC = 90^\\circ$ (Angle inscribed in a semicircle).",
              en: "**(2)**\n• $m\\angle CAT = \\angle OAT = 90^\\circ$ (Reason: Tangent theorem — tangent is perpendicular to radius/diameter at point of contact).\n• $m\\angle ABC = 90^\\circ$ (Reason: Angle inscribed in a semicircle is a right angle).",
            },
            {
              mr: "**(3) एकरूपता:** **होय**, $\\angle CAT \\cong \\angle ABC$, कारण दोन्ही कोनांची मापे समान ($90^\\circ$) आहेत.",
              semi: "**(3) होय (Yes)**, कारण $m\\angle CAT = m\\angle ABC = 90^\\circ$, म्हणून दोन्ही कोन एकरूप आहेत.",
              en: "**(3) Yes**, $\\angle CAT \\cong \\angle ABC$ because both angles have equal measure ($90^\\circ$).",
            },
          ],
          solutionDiagram: "2024-geo-q5b-circle-sol",
          finalAnswer: {
            mr: "$m\\angle CAT = 90^\\circ$, $m\\angle ABC = 90^\\circ$ आणि **होय**, ते एकरूप आहेत.",
            semi: "$\\angle CAT = 90^\\circ, \\angle ABC = 90^\\circ$, **Yes** (Congruent).",
            en: "$m\\angle CAT = 90^\\circ$, $m\\angle ABC = 90^\\circ$; **Yes**, they are congruent.",
          },
          markingScheme: {
            mr: "(1) अचूक आकृती: **१ गुण** • (2) दोन्ही मापे कारणासहित: **१ गुण** • (3) एकरूपता व कारण: **१ गुण**.",
            semi: "Figure: **1 Mark** • Measures + reasons: **1 Mark** • Congruent justification: **1 Mark**.",
            en: "1 Mark for figure • 1 Mark for $90^\\circ$ measures with reasons • 1 Mark for congruency justification.",
          },
        },
      ],
    },
  ],
};
