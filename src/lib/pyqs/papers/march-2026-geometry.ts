import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2026_GEOMETRY: PyqPaper = {
  id: "2026-march-geometry",
  year: 2026,
  session: {
    mr: "मार्च २०२६",
    semi: "March 2026",
    en: "March 2026",
  },
  examDate: "9 March 2026",
  subject: "geometry",
  paperCode: "Code (71) • Board Official (9 Mar 2026)",
  durationMinutes: 120,
  maxMarks: 40,
  highlights: {
    mr: "संपूर्ण ४० गुण • ६ आकृती प्रश्न, ५ कृती, प्रमेये, रचना व गरुड HOTS",
    semi: "Latest 40 Marks • 6 Figure Qs, 5 Activities, Proofs & Constructions",
    en: "Latest 40 Marks • 6 Figure Qs, 5 Activities, Proofs & Constructions",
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
      mr: "(iv) प्रत्येक बहुपर्यायी प्रश्नाच्या उत्तराचे [प्रश्न क्र. 1(A)] मूल्यमापन केवळ प्रथम प्रयत्नातील पर्याय ग्राह्य धरून केले जाईल व त्यालाच गुण दिले जातील.",
      semi: "(iv) बहुपर्यायी प्रश्नांमध्ये [Q. No. 1(A)] केवळ पहिला प्रयत्नच ग्राह्य धरला जाईल.",
      en: "(iv) In case of MCQs [Q. No. 1(A)] only the first attempt will be evaluated and will be given credit.",
    },
    {
      mr: "(v) आवश्यक त्या ठिकाणी उत्तराशेजारी अचूक आकृती काढावी; रचनेच्या सर्व खुणा स्पष्ट असाव्यात व त्या पुसू नयेत. प्रमेयाची सिद्धता लिहिण्यासाठी आकृती आवश्यक आहे.",
      semi: "(v) आवश्यक तेथे आकृती काढावी व construction marks पुसू नयेत; प्रमेय सिद्धतेसाठी आकृती बंधनकारक आहे.",
      en: "(v) Draw proper figures wherever necessary. The marks of construction should be clear; do not erase them. Diagram is essential for the proof of a theorem.",
    },
  ],
  sections: [
    {
      id: "q1a",
      shortNav: "Q.1(A)",
      title: {
        mr: "१. (A) पुढील प्रत्येक उपप्रश्नासाठी चार पर्यायी उत्तरे दिली आहेत. त्यांपैकी अचूक पर्यायाचे वर्णाक्षर निवडून लिहा :",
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
          id: "2026-geo-1a-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "mcq",
          prompt: {
            mr: "खालीलपैकी कोणते पायथागोरसचे त्रिकुट आहे ?",
            semi: "खालीलपैकी कोणते Pythagorean triplet आहे ?",
            en: "Out of the following, which is the Pythagorean triplet ?",
          },
          options: [
            { label: "A", text: { mr: "$(1, 5, 10)$", semi: "$(1, 5, 10)$", en: "$(1, 5, 10)$" } },
            { label: "B", text: { mr: "$(3, 4, 5)$", semi: "$(3, 4, 5)$", en: "$(3, 4, 5)$" } },
            { label: "C", text: { mr: "$(2, 2, 2)$", semi: "$(2, 2, 2)$", en: "$(2, 2, 2)$" } },
            { label: "D", text: { mr: "$(5, 5, 2)$", semi: "$(5, 5, 2)$", en: "$(5, 5, 2)$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "$(3, 4, 5)$ मध्ये मोठी संख्या $5$ आहे: $5^2 = 25$ आणि $3^2 + 4^2 = 9 + 16 = 25$. म्हणून $3^2 + 4^2 = 5^2$, अर्थात $(3, 4, 5)$ हे पायथागोरसचे त्रिकुट आहे.",
              semi: "$(3, 4, 5)$ साठी $3^2 + 4^2 = 9 + 16 = 25 = 5^2$. म्हणून $(3, 4, 5)$ हे Pythagorean triplet आहे.",
              en: "For $(3, 4, 5)$, the largest number is $5$: $5^2 = 25$ and $3^2 + 4^2 = 9 + 16 = 25$. Since $3^2 + 4^2 = 5^2$, $(3, 4, 5)$ is a Pythagorean triplet.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $(3, 4, 5)$**",
            semi: "पर्याय **(B) $(3, 4, 5)$**",
            en: "Option **(B) $(3, 4, 5)$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
          },
        },
        {
          id: "2026-geo-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "mcq",
          prompt: {
            mr: "दोन अंतस्पर्शी वर्तुळांच्या त्रिज्या अनुक्रमे $4$ सेमी व $5$ सेमी आहेत, तर त्यांच्या केंद्रातील अंतर $\\underline{\\qquad}$ आहे.",
            semi: "दोन internally touching circles च्या त्रिज्या $4\\text{ cm}$ व $5\\text{ cm}$ आहेत, तर त्यांच्या केंद्रातील अंतर $\\underline{\\qquad}$ आहे.",
            en: "Two circles having radii $4\\text{ cm}$ and $5\\text{ cm}$ touch each other internally. Then the distance between the centres is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$4$ सेमी", semi: "$4\\text{ cm}$", en: "$4\\text{ cm}$" } },
            { label: "B", text: { mr: "$5$ सेमी", semi: "$5\\text{ cm}$", en: "$5\\text{ cm}$" } },
            { label: "C", text: { mr: "$1$ सेमी", semi: "$1\\text{ cm}$", en: "$1\\text{ cm}$" } },
            { label: "D", text: { mr: "$9$ सेमी", semi: "$9\\text{ cm}$", en: "$9\\text{ cm}$" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "अंतस्पर्शी वर्तुळांच्या केंद्रांतील अंतर त्यांच्या त्रिज्यांच्या फरकाइतके असते: $$d = r_1 - r_2 = 5 - 4 = 1\\text{ सेमी}$$",
              semi: "Internally touching circles साठी केंद्रांतील अंतर $= r_1 - r_2 = 5 - 4 = 1\\text{ cm}$.",
              en: "Distance between centres of internally touching circles equals the difference of their radii: $$d = 5 - 4 = 1\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $1$ सेमी**",
            semi: "पर्याय **(C) $1\\text{ cm}$**",
            en: "Option **(C) $1\\text{ cm}$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(C)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(C)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(C)**.",
          },
        },
        {
          id: "2026-geo-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "mcq",
          prompt: {
            mr: "खालीलपैकी $\\underline{\\qquad}$ हा बिंदू $X$-अक्षावर आरंभबिंदूच्या उजवीकडे आहे.",
            semi: "खालीलपैकी $\\underline{\\qquad}$ हा बिंदू $X$-axis वर origin च्या उजवीकडे आहे.",
            en: "Out of the following, point $\\underline{\\qquad}$ lies to the right of the origin on X-axis.",
          },
          options: [
            { label: "A", text: { mr: "$(-2, 0)$", semi: "$(-2, 0)$", en: "$(-2, 0)$" } },
            { label: "B", text: { mr: "$(0, 2)$", semi: "$(0, 2)$", en: "$(0, 2)$" } },
            { label: "C", text: { mr: "$(2, 3)$", semi: "$(2, 3)$", en: "$(2, 3)$" } },
            { label: "D", text: { mr: "$(2, 0)$", semi: "$(2, 0)$", en: "$(2, 0)$" } },
          ],
          correctOption: "D",
          solutionSteps: [
            {
              mr: "$X$-अक्षावरील कोणत्याही बिंदूचा $y$-निर्देशक $0$ असतो आणि आरंभबिंदूच्या उजवीकडे $x > 0$ असतो. $(2, 0)$ मध्ये $x = 2 > 0$ व $y = 0$ आहे.",
              semi: "$X$-axis वर $y = 0$ आणि origin च्या उजवीकडे $x > 0$ असतो, म्हणून $(2, 0)$ हा योग्य बिंदू आहे.",
              en: "Every point on the X-axis has $y$-coordinate $0$, and points to the right of the origin have $x > 0$. Thus $(2, 0)$ lies to the right of the origin on the X-axis.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(D) $(2, 0)$**",
            semi: "पर्याय **(D) $(2, 0)$**",
            en: "Option **(D) $(2, 0)$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(D)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(D)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(D)**.",
          },
        },
        {
          id: "2026-geo-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "mcq",
          prompt: {
            mr: "$5$ सेमी बाजू असलेल्या घनाचे घनफळ $\\underline{\\qquad}$ आहे.",
            semi: "$5\\text{ cm}$ बाजू असलेल्या cube चे घनफळ $\\underline{\\qquad}$ आहे.",
            en: "If the side of the cube is $5\\text{ cm}$, then the volume of that cube is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$10$ घ.सेमी", semi: "$10\\text{ cm}^3$", en: "$10\\text{ cm}^3$" } },
            { label: "B", text: { mr: "$100$ घ.सेमी", semi: "$100\\text{ cm}^3$", en: "$100\\text{ cm}^3$" } },
            { label: "C", text: { mr: "$125$ घ.सेमी", semi: "$125\\text{ cm}^3$", en: "$125\\text{ cm}^3$" } },
            { label: "D", text: { mr: "$25$ घ.सेमी", semi: "$25\\text{ cm}^3$", en: "$25\\text{ cm}^3$" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "घनाचे घनफळ $= (\\text{बाजू})^3 = 5^3 = 125\\text{ घ.सेमी}$.",
              semi: "Volume of cube $= l^3 = 5^3 = 125\\text{ cm}^3$.",
              en: "Volume of cube $= (\\text{side})^3 = 5^3 = 125\\text{ cm}^3$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $125$ घ.सेमी**",
            semi: "पर्याय **(C) $125\\text{ cm}^3$**",
            en: "Option **(C) $125\\text{ cm}^3$**",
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
          id: "2026-geo-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "solve",
          prompt: {
            mr: "दोन समरूप त्रिकोणांच्या संगत बाजूंचे गुणोत्तर $3 : 5$ आहे, तर त्यांच्या क्षेत्रफळांचे गुणोत्तर काढा.",
            semi: "दोन similar triangles च्या संगत बाजूंचे ratio $3 : 5$ आहे, तर त्यांच्या क्षेत्रफळांचे गुणोत्तर काढा.",
            en: "The ratio of corresponding sides of similar triangles is $3 : 5$; then find the ratio of their areas.",
          },
          answerChecks: [
            {
              label: { mr: "क्षेत्रफळांचे गुणोत्तर", semi: "Ratio of areas", en: "Ratio of areas" },
              accepted: ["9:25", "9/25"],
            },
          ],
          solutionSteps: [
            {
              mr: "समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयानुसार, दोन समरूप त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर हे त्यांच्या संगत बाजूंच्या वर्गांच्या गुणोत्तराइतके असते:",
              semi: "By theorem on areas of similar triangles:",
              en: "By the theorem on areas of similar triangles:",
            },
            {
              mr: "$$\\frac{A_1}{A_2} = \\left(\\frac{3}{5}\\right)^2 = \\frac{9}{25} = 9 : 25$$",
              semi: "$$\\frac{A_1}{A_2} = \\frac{3^2}{5^2} = \\frac{9}{25} = 9 : 25$$",
              en: "$$\\frac{A_1}{A_2} = \\frac{3^2}{5^2} = \\frac{9}{25} = 9 : 25$$",
            },
          ],
          finalAnswer: {
            mr: "क्षेत्रफळांचे गुणोत्तर $= 9 : 25$",
            semi: "Ratio of areas $= 9 : 25$",
            en: "Ratio of their areas is **$9 : 25$**.",
          },
          markingScheme: {
            mr: "प्रमेय गुणोत्तर मांडणी: **½ गुण** • अचूक उत्तर $9 : 25$: **½ गुण**.",
            semi: "Theorem ratio: **½ Mark** • Answer $9 : 25$: **½ Mark**.",
            en: "½ Mark for ratio property • ½ Mark for $9 : 25$.",
          },
        },
        {
          id: "2026-geo-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "solve",
          prompt: {
            mr: "एका चौरसाचा कर्ण $10\\sqrt{2}$ सेमी असेल तर त्याच्या बाजूची लांबी काढा.",
            semi: "एका square चा diagonal $10\\sqrt{2}\\text{ cm}$ आहे, तर त्याच्या बाजूची लांबी काढा.",
            en: "Find the side of a square whose diagonal is $10\\sqrt{2}\\text{ cm}$.",
          },
          answerChecks: [
            {
              label: { mr: "चौरसाची बाजू (सेमी)", semi: "Side of square (cm)", en: "Side of square (cm)" },
              accepted: ["10", "10cm", "10सेमी"],
            },
          ],
          solutionSteps: [
            {
              mr: "सूत्र: $\\text{चौरसाचा कर्ण} = \\sqrt{2} \\times \\text{बाजू}$",
              semi: "Formula: $\\text{Diagonal of a square} = \\sqrt{2} \\times \\text{side}$",
              en: "We know, $\\text{Diagonal of a square} = \\sqrt{2} \\times \\text{side}$.",
            },
            {
              mr: "$$\\therefore 10\\sqrt{2} = \\sqrt{2} \\times \\text{बाजू} \\implies \\text{बाजू} = \\frac{10\\sqrt{2}}{\\sqrt{2}} = 10\\text{ सेमी}$$",
              semi: "$$\\therefore 10\\sqrt{2} = \\sqrt{2} \\times \\text{side} \\implies \\text{side} = 10\\text{ cm}$$",
              en: "$$\\therefore 10\\sqrt{2} = \\sqrt{2} \\times \\text{side} \\implies \\text{side} = \\frac{10\\sqrt{2}}{\\sqrt{2}} = 10\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "चौरसाची बाजू $= 10$ सेमी",
            semi: "Side of square $= 10\\text{ cm}$",
            en: "Side of the square is **$10\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "सूत्र: **½ गुण** • अचूक उत्तर $10$ सेमी: **½ गुण**.",
            semi: "Formula: **½ Mark** • Answer $10\\text{ cm}$: **½ Mark**.",
            en: "½ Mark for formula • ½ Mark for $10\\text{ cm}$.",
          },
        },
        {
          id: "2026-geo-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "solve",
          prompt: {
            mr: "वर्तुळाच्या एका लघुकंसाचे माप $70^\\circ$ आहे, तर त्याच्या संगत विशालकंसाचे माप काढा.",
            semi: "एका minor arc चे माप $70^\\circ$ आहे, तर त्याच्या संगत major arc चे माप काढा.",
            en: "If the measure of a minor arc is $70^\\circ$, then find the measure of the corresponding major arc.",
          },
          answerChecks: [
            {
              label: { mr: "विशालकंसाचे माप (°)", semi: "Major arc (°)", en: "Major arc (°)" },
              accepted: ["290", "290°", "290deg"],
            },
          ],
          solutionSteps: [
            {
              mr: "$$\\text{विशालकंसाचे माप} = 360^\\circ - \\text{लघुकंसाचे माप}$$",
              semi: "$$\\text{Measure of major arc} = 360^\\circ - \\text{measure of minor arc}$$",
              en: "$$\\text{Measure of major arc} = 360^\\circ - \\text{measure of minor arc}$$",
            },
            {
              mr: "$$= 360^\\circ - 70^\\circ = 290^\\circ$$",
              semi: "$$= 360^\\circ - 70^\\circ = 290^\\circ$$",
              en: "$$= 360^\\circ - 70^\\circ = 290^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "संगत विशालकंसाचे माप $= 290^\\circ$",
            semi: "Measure of major arc $= 290^\\circ$",
            en: "Measure of the corresponding major arc is **$290^\\circ$**.",
          },
          markingScheme: {
            mr: "$360^\\circ - 70^\\circ$: **½ गुण** • अचूक उत्तर $290^\\circ$: **½ गुण**.",
            semi: "Formula $360^\\circ - 70^\\circ$: **½ Mark** • Answer $290^\\circ$: **½ Mark**.",
            en: "½ Mark for $360^\\circ - 70^\\circ$ • ½ Mark for $290^\\circ$.",
          },
        },
        {
          id: "2026-geo-1b-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "solve",
          prompt: {
            mr: "एका रेषेने $X$-अक्षाच्या धन दिशेशी $45^\\circ$ मापाचा कोन तयार केला असेल, तर त्या रेषेचा चढ काढा.",
            semi: "एका रेषेने $X$-axis च्या positive direction शी $45^\\circ$ मापाचा कोन केला असेल, तर त्या रेषेचा slope काढा.",
            en: "The angle made by a line with the positive direction of the X-axis is $45^\\circ$. Find the slope of the line.",
          },
          answerChecks: [
            {
              label: { mr: "रेषेचा चढ ($m$) =", semi: "Slope ($m$) =", en: "Slope ($m$) =" },
              accepted: ["1"],
            },
          ],
          solutionSteps: [
            {
              mr: "रेषेचा चढ $(m) = \\tan\\theta = \\tan 45^\\circ = 1$.",
              semi: "Slope of line $(m) = \\tan\\theta = \\tan 45^\\circ = 1$.",
              en: "Slope of the line $(m) = \\tan\\theta = \\tan 45^\\circ = 1$.",
            },
          ],
          finalAnswer: {
            mr: "रेषेचा चढ $= 1$",
            semi: "Slope of the line $= 1$",
            en: "Slope of the line is **$1$**.",
          },
          markingScheme: {
            mr: "$m = \\tan 45^\\circ$: **½ गुण** • अचूक उत्तर $1$: **½ गुण**.",
            semi: "$m = \\tan 45^\\circ$: **½ Mark** • Answer $1$: **½ Mark**.",
            en: "½ Mark for $m = \\tan 45^\\circ$ • ½ Mark for $1$.",
          },
        },
      ],
    },
    {
      id: "q2a",
      shortNav: "Q.2(A)",
      title: {
        mr: "२. (A) खालील कृती पूर्ण करून पुन्हा लिहा (कोणत्याही दोन) :",
        semi: "2. (A) खालील कृती पूर्ण करा (Complete any two activities) :",
        en: "2. (A) Complete the following activities and rewrite it (Any two) :",
      },
      instruction: {
        mr: "३ पैकी कोणतेही २ उपप्रश्न सोडवा (प्रत्येकी २ गुण • एकूण ४ गुण)",
        semi: "3 पैकी कोणतेही 2 सोडवा (2 Marks each • 4 Marks total)",
        en: "Attempt any 2 of 3 activities (2 Marks each • 4 Marks total)",
      },
      totalMarks: 4,
      attemptRule: "Any 2 of 3",
      maxCountedQuestions: 2,
      questions: [
        {
          id: "2026-geo-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "activity",
          prompt: {
            mr: "खालील आकृतीमध्ये, रेख $PS$ हा स्पर्शिकाखंड आहे. रेषा $PR$ ही वृत्तछेदिका आहे. जर $PQ = 3.6$, $QR = 6.4$, तर $PS$ काढा.",
            semi: "आकृतीमध्ये, seg $PS$ हा tangent segment आणि line $PR$ ही secant आहे. जर $PQ = 3.6$, $QR = 6.4$, तर $PS$ काढा.",
            en: "In the following figure, seg $PS$ is a tangent segment, and line $PR$ is a secant. If $PQ = 3.6$, $QR = 6.4$, find $PS$.",
          },
          diagram: "2026-geo-q2a1-tangent-secant",
          activityIntro: {
            mr: "कृती :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "$\\therefore PS^2 =$ [[box:0]] $\\times PR \\ \\dots\\dots$ (स्पर्शिका छेदिका रेषाखंडाचे प्रमेय)",
                semi: "$\\therefore PS^2 =$ [[box:0]] $\\times PR \\ \\dots\\dots$ (Tangent secant segment theorem)",
                en: "$\\therefore PS^2 =$ [[box:0]] $\\times PR \\ \\dots\\dots$ (Tangent secant segment theorem)",
              },
            },
            {
              template: {
                mr: "$= PQ \\times [PQ + QR]$",
                semi: "$= PQ \\times [PQ + QR]$",
                en: "$= PQ \\times [PQ + QR]$",
              },
            },
            {
              template: {
                mr: "$=$ [[box:1]] $\\times [3.6 + 6.4]$",
                semi: "$=$ [[box:1]] $\\times [3.6 + 6.4]$",
                en: "$=$ [[box:1]] $\\times [3.6 + 6.4]$",
              },
            },
            {
              template: {
                mr: "$= 3.6 \\times$ [[box:2]]",
                semi: "$= 3.6 \\times$ [[box:2]]",
                en: "$= 3.6 \\times$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$\\therefore PS^2 = 36$",
                semi: "$\\therefore PS^2 = 36$",
                en: "$\\therefore PS^2 = 36$",
              },
            },
            {
              template: {
                mr: "$\\therefore PS =$ [[box:3]]",
                semi: "$\\therefore PS =$ [[box:3]]",
                en: "$\\therefore PS =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$PQ$", semi: "$PQ$", en: "$PQ$" },
            { mr: "$3.6$", semi: "$3.6$", en: "$3.6$" },
            { mr: "$10$", semi: "$10$", en: "$10$" },
            { mr: "$6$", semi: "$6$", en: "$6$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$PQ$", semi: "$PQ$", en: "$PQ$" },
              { mr: "$QR$", semi: "$QR$", en: "$QR$" },
              { mr: "$PR$", semi: "$PR$", en: "$PR$" },
            ],
            [
              { mr: "$6.4$", semi: "$6.4$", en: "$6.4$" },
              { mr: "$3.6$", semi: "$3.6$", en: "$3.6$" },
              { mr: "$10$", semi: "$10$", en: "$10$" },
            ],
            [
              { mr: "$10$", semi: "$10$", en: "$10$" },
              { mr: "$9$", semi: "$9$", en: "$9$" },
              { mr: "$2.8$", semi: "$2.8$", en: "$2.8$" },
            ],
            [
              { mr: "$6$", semi: "$6$", en: "$6$" },
              { mr: "$18$", semi: "$18$", en: "$18$" },
              { mr: "$36$", semi: "$36$", en: "$36$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "स्पर्शिका-छेदिका रेषाखंड प्रमेयानुसार $PS^2 = PQ \\times PR = PQ \\times (PQ + QR) = 3.6 \\times (3.6 + 6.4) = 3.6 \\times 10 = 36$. दोन्ही बाजूंचे वर्गमूळ घेऊन $PS = 6$.",
              semi: "By tangent-secant segment theorem, $PS^2 = PQ \\times PR = 3.6 \\times (3.6 + 6.4) = 3.6 \\times 10 = 36$, so $PS = 6$.",
              en: "By the tangent-secant segment theorem, $PS^2 = PQ \\times PR = 3.6 \\times (3.6 + 6.4) = 3.6 \\times 10 = 36 \\implies PS = 6$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $PQ$, $3.6$, $10$, $6$ • $PS = 6$",
            semi: "Boxes: $PQ$, $3.6$, $10$, $6$ • $PS = 6$",
            en: "Boxes: $PQ$, $3.6$, $10$, $6$ • **$PS = 6$**",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2026-geo-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती",
            semi: "Ch. 6 • Trigonometry",
            en: "Ch. 6 • Trigonometry",
          },
          type: "activity",
          prompt: {
            mr: "जर $\\sec\\theta = \\frac{25}{7}$, तर $\\tan\\theta$ ची किंमत काढा.",
            semi: "जर $\\sec\\theta = \\frac{25}{7}$, तर $\\tan\\theta$ ची किंमत काढा.",
            en: "If $\\sec\\theta = \\frac{25}{7}$, then find the value of $\\tan\\theta$.",
          },
          activityIntro: {
            mr: "उकल :",
            semi: "Solution :",
            en: "Solution :",
          },
          activityLines: [
            {
              template: {
                mr: "$1 + \\tan^2\\theta =$ [[box:0]]",
                semi: "$1 + \\tan^2\\theta =$ [[box:0]]",
                en: "$1 + \\tan^2\\theta =$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "$\\therefore 1 + \\tan^2\\theta = ($[[box:1]]$)^2$",
                semi: "$\\therefore 1 + \\tan^2\\theta = ($[[box:1]]$)^2$",
                en: "$\\therefore 1 + \\tan^2\\theta = ($[[box:1]]$)^2$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\tan^2\\theta = \\frac{625}{49} -$ [[box:2]]",
                semi: "$\\therefore \\tan^2\\theta = \\frac{625}{49} -$ [[box:2]]",
                en: "$\\therefore \\tan^2\\theta = \\frac{625}{49} -$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$= \\frac{625 - 49}{49}$",
                semi: "$= \\frac{625 - 49}{49}$",
                en: "$= \\frac{625 - 49}{49}$",
              },
            },
            {
              template: {
                mr: "$\\tan^2\\theta = \\frac{576}{49}$",
                semi: "$\\tan^2\\theta = \\frac{576}{49}$",
                en: "$\\tan^2\\theta = \\frac{576}{49}$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\tan\\theta =$ [[box:3]]",
                semi: "$\\therefore \\tan\\theta =$ [[box:3]]",
                en: "$\\therefore \\tan\\theta =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$\\sec^2\\theta$", semi: "$\\sec^2\\theta$", en: "$\\sec^2\\theta$" },
            { mr: "$\\frac{25}{7}$", semi: "$\\frac{25}{7}$", en: "$\\frac{25}{7}$" },
            { mr: "$1$", semi: "$1$", en: "$1$" },
            { mr: "$\\frac{24}{7}$", semi: "$\\frac{24}{7}$", en: "$\\frac{24}{7}$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$\\sec^2\\theta$", semi: "$\\sec^2\\theta$", en: "$\\sec^2\\theta$" },
              { mr: "$\\operatorname{cosec}^2\\theta$", semi: "$\\operatorname{cosec}^2\\theta$", en: "$\\operatorname{cosec}^2\\theta$" },
              { mr: "$\\cos^2\\theta$", semi: "$\\cos^2\\theta$", en: "$\\cos^2\\theta$" },
            ],
            [
              { mr: "$\\frac{25}{7}$", semi: "$\\frac{25}{7}$", en: "$\\frac{25}{7}$" },
              { mr: "$\\frac{7}{25}$", semi: "$\\frac{7}{25}$", en: "$\\frac{7}{25}$" },
              { mr: "$\\frac{24}{7}$", semi: "$\\frac{24}{7}$", en: "$\\frac{24}{7}$" },
            ],
            [
              { mr: "$1$", semi: "$1$", en: "$1$" },
              { mr: "$7$", semi: "$7$", en: "$7$" },
              { mr: "$49$", semi: "$49$", en: "$49$" },
            ],
            [
              { mr: "$\\frac{24}{7}$", semi: "$\\frac{24}{7}$", en: "$\\frac{24}{7}$" },
              { mr: "$\\frac{7}{24}$", semi: "$\\frac{7}{24}$", en: "$\\frac{7}{24}$" },
              { mr: "$\\frac{24}{25}$", semi: "$\\frac{24}{25}$", en: "$\\frac{24}{25}$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "$1 + \\tan^2\\theta = \\sec^2\\theta$ या त्रिकोणमितीय नित्यसमीकरणाचा वापर करून: $$\\tan^2\\theta = \\left(\\frac{25}{7}\\right)^2 - 1 = \\frac{625 - 49}{49} = \\frac{576}{49} \\implies \\tan\\theta = \\frac{24}{7}$$",
              semi: "$1 + \\tan^2\\theta = \\sec^2\\theta = \\frac{625}{49} \\implies \\tan^2\\theta = \\frac{576}{49} \\implies \\tan\\theta = \\frac{24}{7}$.",
              en: "Using $1 + \\tan^2\\theta = \\sec^2\\theta$, $\\tan^2\\theta = \\frac{625}{49} - 1 = \\frac{576}{49}$. Taking square root on both sides, $\\tan\\theta = \\frac{24}{7}$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $\\sec^2\\theta$, $\\frac{25}{7}$, $1$, $\\frac{24}{7}$ • $\\tan\\theta = \\frac{24}{7}$",
            semi: "Boxes: $\\sec^2\\theta$, $\\frac{25}{7}$, $1$, $\\frac{24}{7}$ • $\\tan\\theta = \\frac{24}{7}$",
            en: "Boxes: $\\sec^2\\theta$, $\\frac{25}{7}$, $1$, $\\frac{24}{7}$ • **$\\tan\\theta = \\frac{24}{7}$**",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2026-geo-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "activity",
          prompt: {
            mr: "खालील आकृतीत, $ABCD$ या चौरसाची प्रत्येक बाजू $7$ सेमी आहे. $D$ हे केंद्र मानून $DA$ त्रिज्येने काढलेली वर्तुळपाकळी $D\\text{-}AXC$ आहे, तर छायांकित भागाचे क्षेत्रफळ काढण्यासाठी रिकाम्या चौकटी भरा :",
            semi: "आकृतीत square $ABCD$ ची बाजू $7\\text{ cm}$ आहे. $D$ केंद्र व $DA$ त्रिज्या घेऊन sector $D\\text{-}AXC$ काढली आहे, तर shaded region चे क्षेत्रफळ काढा :",
            en: "In the following figure, the side of square $ABCD$ is $7\\text{ cm}$, with centre $D$ and radius $DA$, sector $D\\text{-}AXC$ is drawn. Fill in the following boxes properly and find out the area of the shaded region :",
          },
          diagram: "2026-geo-q2a3-shaded-square",
          activityIntro: {
            mr: "उकल :",
            semi: "Solution :",
            en: "Solution :",
          },
          activityLines: [
            {
              template: {
                mr: "चौरसाचे क्षेत्रफळ $= (\\text{बाजू})^2$",
                semi: "Area of square $= (\\text{side})^2$",
                en: "Area of square $= (\\text{side})^2$",
              },
            },
            {
              template: {
                mr: "$= (7)^2$",
                semi: "$= (7)^2$",
                en: "$= (7)^2$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ चौरसाचे क्षेत्रफळ $=$ [[box:0]] चौसेमी",
                semi: "$\\therefore$ Area of square $=$ [[box:0]] $\\text{cm}^2$",
                en: "$\\therefore$ Area of square $=$ [[box:0]] $\\text{cm}^2$",
              },
            },
            {
              template: {
                mr: "जर वर्तुळपाकळी ($D\\text{-}AXC$) चे क्षेत्रफळ $= 38.5$ चौसेमी, तर",
                semi: "जर $A(\\text{sector } D\\text{-}AXC) = 38.5\\text{ cm}^2$, तर",
                en: "If the area of the sector ($D\\text{-}AXC$) $= 38.5\\text{ cm}^2$, then",
              },
            },
            {
              template: {
                mr: "छायांकित भागाचे क्षेत्रफळ $=$ [[box:1]] चे क्षेत्रफळ $-$ [[box:2]] चे क्षेत्रफळ",
                semi: "$A(\\text{shaded region}) = A($[[box:1]]$) - A($[[box:2]]$)$",
                en: "$A(\\text{shaded region}) = A($[[box:1]]$) - A($[[box:2]]$)$",
              },
            },
            {
              template: {
                mr: "$= 49$ चौसेमी $- 38.5$ चौसेमी",
                semi: "$= 49\\text{ cm}^2 - 38.5\\text{ cm}^2$",
                en: "$= 49\\text{ cm}^2 - 38.5\\text{ cm}^2$",
              },
            },
            {
              template: {
                mr: "$=$ [[box:3]] चौसेमी",
                semi: "$=$ [[box:3]] $\\text{cm}^2$",
                en: "$=$ [[box:3]] $\\text{cm}^2$",
              },
            },
          ],
          activityBoxes: [
            { mr: "$49$", semi: "$49$", en: "$49$" },
            { mr: "चौरस $ABCD$", semi: "square $ABCD$", en: "square $ABCD$" },
            { mr: "वर्तुळपाकळी $D\\text{-}AXC$", semi: "sector $D\\text{-}AXC$", en: "sector $D\\text{-}AXC$" },
            { mr: "$10.5$", semi: "$10.5$", en: "$10.5$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$49$", semi: "$49$", en: "$49$" },
              { mr: "$28$", semi: "$28$", en: "$28$" },
              { mr: "$14$", semi: "$14$", en: "$14$" },
            ],
            [
              { mr: "चौरस $ABCD$", semi: "square $ABCD$", en: "square $ABCD$" },
              { mr: "वर्तुळपाकळी $D\\text{-}AXC$", semi: "sector $D\\text{-}AXC$", en: "sector $D\\text{-}AXC$" },
              { mr: "त्रिकोण $ADC$", semi: "triangle $ADC$", en: "triangle $ADC$" },
            ],
            [
              { mr: "वर्तुळपाकळी $D\\text{-}AXC$", semi: "sector $D\\text{-}AXC$", en: "sector $D\\text{-}AXC$" },
              { mr: "चौरस $ABCD$", semi: "square $ABCD$", en: "square $ABCD$" },
              { mr: "वर्तुळ", semi: "circle", en: "circle" },
            ],
            [
              { mr: "$10.5$", semi: "$10.5$", en: "$10.5$" },
              { mr: "$11.5$", semi: "$11.5$", en: "$11.5$" },
              { mr: "$87.5$", semi: "$87.5$", en: "$87.5$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "चौरसाचे क्षेत्रफळ $= 7^2 = 49$ चौसेमी आणि वर्तुळपाकळी $D\\text{-}AXC$ चे दिलेले क्षेत्रफळ $= 38.5$ चौसेमी. म्हणून छायांकित भागाचे क्षेत्रफळ $= 49 - 38.5 = 10.5$ चौसेमी.",
              semi: "$A(\\text{square } ABCD) = 7^2 = 49\\text{ cm}^2$, आणि $A(\\text{sector } D\\text{-}AXC) = 38.5\\text{ cm}^2$. म्हणून $A(\\text{shaded region}) = 49 - 38.5 = 10.5\\text{ cm}^2$.",
              en: "Area of square $ABCD = 7^2 = 49\\text{ cm}^2$. Subtracting sector $D\\text{-}AXC$ ($38.5\\text{ cm}^2$) gives $49 - 38.5 = 10.5\\text{ cm}^2$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $49$, चौरस $ABCD$, वर्तुळपाकळी $D\\text{-}AXC$, $10.5$ • **$10.5$ चौसेमी**",
            semi: "Boxes: $49$, square $ABCD$, sector $D\\text{-}AXC$, $10.5$ • **$10.5\\text{ cm}^2$**",
            en: "Boxes: $49$, square $ABCD$, sector $D\\text{-}AXC$, $10.5$ • **$10.5\\text{ cm}^2$**",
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
        mr: "२. (B) खालील उपप्रश्न सोडवा (कोणतेही चार) :",
        semi: "2. (B) खालील उपप्रश्न सोडवा (Solve any four subquestions) :",
        en: "2. (B) Solve the following subquestions (Any four) :",
      },
      instruction: {
        mr: "५ पैकी कोणतेही ४ उपप्रश्न सोडवा (प्रत्येकी २ गुण • एकूण ८ गुण)",
        semi: "5 पैकी कोणतेही 4 सोडवा (2 Marks each • 8 Marks total)",
        en: "Attempt any 4 of 5 subquestions (2 Marks each • 8 Marks total)",
      },
      totalMarks: 8,
      attemptRule: "Any 4 of 5",
      maxCountedQuestions: 4,
      questions: [
        {
          id: "2026-geo-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "solve",
          prompt: {
            mr: "आकृतीमध्ये दिलेल्या माहितीवरून $QP$ काढा.",
            semi: "आकृतीमध्ये दिलेल्या माहितीवरून $QP$ काढा.",
            en: "Find $QP$ using given information in the figure.",
          },
          diagram: "2026-geo-q2b1-bisector",
          answerChecks: [
            {
              label: { mr: "$QP =$", semi: "$QP =$", en: "$QP =$" },
              accepted: ["22.4", "112/5"],
            },
          ],
          solutionSteps: [
            {
              mr: "$\\triangle MNP$ मध्ये, किरण $NQ$ हा $\\angle MNP$ चा दुभाजक आहे ($MN = 25$, $NP = 40$, $MQ = 14$).",
              semi: "In $\\triangle MNP$, ray $NQ$ bisects $\\angle MNP$, with $MN = 25$, $NP = 40$, $MQ = 14$.",
              en: "In $\\triangle MNP$, ray $NQ$ bisects $\\angle MNP$, with $MN = 25$, $NP = 40$, and $MQ = 14$.",
            },
            {
              mr: "त्रिकोणाच्या कोनदुभाजकाच्या प्रमेयानुसार: $$\\frac{MN}{NP} = \\frac{MQ}{QP}$$",
              semi: "By the property of angle bisector of a triangle: $$\\frac{MN}{NP} = \\frac{MQ}{QP}$$",
              en: "By the angle bisector theorem: $$\\frac{MN}{NP} = \\frac{MQ}{QP}$$",
            },
            {
              mr: "$$\\therefore \\frac{25}{40} = \\frac{14}{QP} \\implies QP = \\frac{14 \\times 40}{25} = \\frac{14 \\times 8}{5} = \\frac{112}{5} = 22.4$$",
              semi: "$$\\therefore \\frac{25}{40} = \\frac{14}{QP} \\implies QP = \\frac{14 \\times 40}{25} = \\frac{112}{5} = 22.4$$",
              en: "$$\\therefore \\frac{25}{40} = \\frac{14}{QP} \\implies QP = \\frac{14 \\times 40}{25} = \\frac{14 \\times 8}{5} = \\frac{112}{5} = 22.4$$",
            },
          ],
          finalAnswer: {
            mr: "$QP = 22.4$",
            semi: "$QP = 22.4$",
            en: "**$QP = 22.4$**",
          },
          markingScheme: {
            mr: "कोनदुभाजक प्रमेय: **१ गुण** • किंमती ठेवून उत्तर $22.4$: **१ गुण**.",
            semi: "Angle bisector property: **1 Mark** • Substitution & $QP = 22.4$: **1 Mark**.",
            en: "1 Mark for angle bisector theorem • 1 Mark for $QP = 22.4$.",
          },
        },
        {
          id: "2026-geo-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle RST$ मध्ये, $\\angle S = 90^\\circ$, $\\angle T = 30^\\circ$, $RT = 12$ सेमी तर $RS$ व $ST$ काढा.",
            semi: "$\\triangle RST$ मध्ये $\\angle S = 90^\\circ$, $\\angle T = 30^\\circ$, $RT = 12\\text{ cm}$, तर $RS$ व $ST$ काढा.",
            en: "In $\\triangle RST$, $\\angle S = 90^\\circ$, $\\angle T = 30^\\circ$, $RT = 12\\text{ cm}$, then find $RS$ and $ST$.",
          },
          answerChecks: [
            {
              label: { mr: "$RS$ (सेमी)", semi: "$RS$ (cm)", en: "$RS$ (cm)" },
              accepted: ["6", "6cm"],
            },
            {
              label: { mr: "$ST$ (सेमी)", semi: "$ST$ (cm)", en: "$ST$ (cm)" },
              accepted: ["6√3", "6root3", "6sqrt3", "10.39"],
            },
          ],
          solutionSteps: [
            {
              mr: "$\\triangle RST$ मध्ये $\\angle S = 90^\\circ$ आणि $\\angle T = 30^\\circ$, म्हणून उरलेला कोन $\\angle R = 60^\\circ$. हा $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ त्रिकोण आहे.",
              semi: "In $\\triangle RST$, $\\angle S = 90^\\circ, \\angle T = 30^\\circ \\implies \\angle R = 60^\\circ$. By $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ theorem:",
              en: "In $\\triangle RST$, $\\angle S = 90^\\circ$ and $\\angle T = 30^\\circ \\implies \\angle R = 60^\\circ$. Thus $\\triangle RST$ is a $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ triangle.",
            },
            {
              mr: "$30^\\circ$ च्या समोरील बाजू $= \\frac{1}{2} \\times \\text{कर्ण} \\implies RS = \\frac{1}{2} \\times 12 = 6\\text{ सेमी}$.",
              semi: "$RS = \\frac{1}{2} \\times RT = \\frac{1}{2} \\times 12 = 6\\text{ cm}$ (side opposite $30^\\circ$).",
              en: "Side opposite $30^\\circ$: $$RS = \\frac{1}{2} \\times RT = \\frac{1}{2} \\times 12 = 6\\text{ cm}$$",
            },
            {
              mr: "$60^\\circ$ च्या समोरील बाजू $= \\frac{\\sqrt{3}}{2} \\times \\text{कर्ण} \\implies ST = \\frac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}\\text{ सेमी}$.",
              semi: "$ST = \\frac{\\sqrt{3}}{2} \\times RT = \\frac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}\\text{ cm}$ (side opposite $60^\\circ$).",
              en: "Side opposite $60^\\circ$: $$ST = \\frac{\\sqrt{3}}{2} \\times RT = \\frac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "$RS = 6$ सेमी व $ST = 6\\sqrt{3}$ सेमी",
            semi: "$RS = 6\\text{ cm}$ आणि $ST = 6\\sqrt{3}\\text{ cm}$",
            en: "**$RS = 6\\text{ cm}$** and **$ST = 6\\sqrt{3}\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "$RS = 6$ सेमी: **१ गुण** • $ST = 6\\sqrt{3}$ सेमी: **१ गुण**.",
            semi: "$RS = 6\\text{ cm}$: **1 Mark** • $ST = 6\\sqrt{3}\\text{ cm}$: **1 Mark**.",
            en: "1 Mark for $RS = 6\\text{ cm}$ • 1 Mark for $ST = 6\\sqrt{3}\\text{ cm}$.",
          },
        },
        {
          id: "2026-geo-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "solve",
          prompt: {
            mr: "खालील आकृतीमध्ये जीवा $MN$ आणि जीवा $RS$ एकमेकींना बिंदू $D$ मध्ये छेदतात. जर $RD = 15$, $DS = 4$, $MD = 8$, तर $DN =$ किती ?",
            semi: "आकृतीमध्ये chord $MN$ आणि chord $RS$ बिंदू $D$ मध्ये छेदतात. जर $RD = 15$, $DS = 4$, $MD = 8$, तर $DN$ काढा.",
            en: "In the following figure, chord $MN$ and chord $RS$ intersect at point $D$. If $RD = 15$, $DS = 4$, and $MD = 8$, find $DN$.",
          },
          diagram: "2026-geo-q2b3-chords",
          answerChecks: [
            {
              label: { mr: "$DN =$", semi: "$DN =$", en: "$DN =$" },
              accepted: ["7.5", "15/2"],
            },
          ],
          solutionSteps: [
            {
              mr: "जीवांच्या आंतरछेदनाच्या प्रमेयानुसार: $$MD \\times DN = RD \\times DS$$",
              semi: "By theorem of internal division of chords: $$MD \\times DN = RD \\times DS$$",
              en: "By the theorem of internal division of chords: $$MD \\times DN = RD \\times DS$$",
            },
            {
              mr: "$$\\therefore 8 \\times DN = 15 \\times 4 \\implies DN = \\frac{60}{8} = \\frac{15}{2} = 7.5$$",
              semi: "$$\\therefore 8 \\times DN = 15 \\times 4 \\implies DN = \\frac{60}{8} = 7.5$$",
              en: "$$\\therefore 8 \\times DN = 15 \\times 4 \\implies DN = \\frac{60}{8} = \\frac{15}{2} = 7.5$$",
            },
          ],
          finalAnswer: {
            mr: "$DN = 7.5$ (किंवा $\\frac{15}{2}$)",
            semi: "$DN = 7.5$",
            en: "**$DN = 7.5$** (or $\\frac{15}{2}$).",
          },
          markingScheme: {
            mr: "जीवा छेदन प्रमेय: **१ गुण** • अचूक उत्तर $7.5$: **१ गुण**.",
            semi: "Intersecting chords theorem: **1 Mark** • $DN = 7.5$: **1 Mark**.",
            en: "1 Mark for theorem $MD \\times DN = RD \\times DS$ • 1 Mark for $DN = 7.5$.",
          },
        },
        {
          id: "2026-geo-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "solve",
          prompt: {
            mr: "$P(0, 6)$ आणि $Q(12, 20)$ यांना जोडणाऱ्या रेषाखंडाच्या मध्यबिंदूचे निर्देशक काढा.",
            semi: "$P(0, 6)$ व $Q(12, 20)$ यांना जोडणाऱ्या segment च्या midpoint चे coordinates काढा.",
            en: "Find the coordinates of the midpoint of the line segment joining $P(0, 6)$ and $Q(12, 20)$.",
          },
          answerChecks: [
            {
              label: { mr: "$x$-निर्देशक ($x =$)", semi: "$x =$", en: "$x =$" },
              accepted: ["6"],
            },
            {
              label: { mr: "$y$-निर्देशक ($y =$)", semi: "$y =$", en: "$y =$" },
              accepted: ["13"],
            },
          ],
          solutionSteps: [
            {
              mr: "समजा $P(x_1, y_1) = (0, 6)$ आणि $Q(x_2, y_2) = (12, 20)$.",
              semi: "Let $P(x_1, y_1) = (0, 6)$ and $Q(x_2, y_2) = (12, 20)$.",
              en: "Let $P(x_1, y_1) = (0, 6)$ and $Q(x_2, y_2) = (12, 20)$.",
            },
            {
              mr: "मध्यबिंदूच्या सूत्रानुसार: $$x = \\frac{x_1 + x_2}{2} = \\frac{0 + 12}{2} = 6, \\qquad y = \\frac{y_1 + y_2}{2} = \\frac{6 + 20}{2} = 13$$",
              semi: "By midpoint formula: $$x = \\frac{0 + 12}{2} = 6, \\qquad y = \\frac{6 + 20}{2} = 13$$",
              en: "By the midpoint formula: $$x = \\frac{x_1 + x_2}{2} = \\frac{0 + 12}{2} = 6, \\qquad y = \\frac{y_1 + y_2}{2} = \\frac{6 + 20}{2} = 13$$",
            },
          ],
          finalAnswer: {
            mr: "मध्यबिंदूचे निर्देशक $= (6, 13)$",
            semi: "Midpoint coordinates $= (6, 13)$",
            en: "Coordinates of the midpoint are **$(6, 13)$**.",
          },
          markingScheme: {
            mr: "मध्यबिंदू सूत्र: **१ गुण** • $x = 6$ व $y = 13$: **१ गुण**.",
            semi: "Midpoint formula: **1 Mark** • $(6, 13)$: **1 Mark**.",
            en: "1 Mark for midpoint formula • 1 Mark for $(6, 13)$.",
          },
        },
        {
          id: "2026-geo-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती",
            semi: "Ch. 6 • Trigonometry",
            en: "Ch. 6 • Trigonometry",
          },
          type: "solve",
          prompt: {
            mr: "सिद्ध करा की, $\\sin^2\\theta + \\cos^2\\theta = 1$.",
            semi: "सिद्ध करा की, $\\sin^2\\theta + \\cos^2\\theta = 1$.",
            en: "Prove that: $\\sin^2\\theta + \\cos^2\\theta = 1$.",
          },
          solutionSteps: [
            {
              mr: "समजा $\\triangle ABC$ मध्ये $\\angle B = 90^\\circ$ आणि $\\angle C = \\theta$ आहे. यावरून $\\sin\\theta = \\frac{AB}{AC}$ आणि $\\cos\\theta = \\frac{BC}{AC}$.",
              semi: "In right-angled $\\triangle ABC$ with $\\angle B = 90^\\circ$ and $\\angle C = \\theta$, we have $\\sin\\theta = \\frac{AB}{AC}$ and $\\cos\\theta = \\frac{BC}{AC}$.",
              en: "Consider right-angled $\\triangle ABC$ with $\\angle B = 90^\\circ$ and $\\angle C = \\theta$. Then $\\sin\\theta = \\frac{AB}{AC}$ and $\\cos\\theta = \\frac{BC}{AC}$.",
            },
            {
              mr: "पायथागोरसच्या प्रमेयानुसार $AB^2 + BC^2 = AC^2$.",
              semi: "By Pythagoras theorem, $AB^2 + BC^2 = AC^2$.",
              en: "By Pythagoras theorem, $AB^2 + BC^2 = AC^2$.",
            },
            {
              mr: "डावी बाजू $= \\sin^2\\theta + \\cos^2\\theta = \\left(\\frac{AB}{AC}\\right)^2 + \\left(\\frac{BC}{AC}\\right)^2 = \\frac{AB^2 + BC^2}{AC^2} = \\frac{AC^2}{AC^2} = 1 =$ उजवी बाजू.",
              semi: "$\\text{LHS} = \\sin^2\\theta + \\cos^2\\theta = \\frac{AB^2}{AC^2} + \\frac{BC^2}{AC^2} = \\frac{AB^2 + BC^2}{AC^2} = \\frac{AC^2}{AC^2} = 1 = \\text{RHS}$.",
              en: "$$\\text{LHS} = \\sin^2\\theta + \\cos^2\\theta = \\frac{AB^2}{AC^2} + \\frac{BC^2}{AC^2} = \\frac{AB^2 + BC^2}{AC^2} = \\frac{AC^2}{AC^2} = 1 = \\text{RHS}$$",
            },
          ],
          finalAnswer: {
            mr: "सिद्ध झाले: $\\sin^2\\theta + \\cos^2\\theta = 1$",
            semi: "Hence proved: $\\sin^2\\theta + \\cos^2\\theta = 1$",
            en: "Hence proved: **$\\sin^2\\theta + \\cos^2\\theta = 1$**.",
          },
          markingScheme: {
            mr: "$\\sin\\theta, \\cos\\theta$ गुणोत्तरे व पायथागोरस: **१ गुण** • सिद्धता $= 1$: **१ गुण**.",
            semi: "Ratios & Pythagoras: **1 Mark** • Simplification to $1$: **1 Mark**.",
            en: "1 Mark for trigonometric ratios & Pythagoras • 1 Mark for proving LHS $= 1$.",
          },
        },
      ],
    },
    {
      id: "q3a",
      shortNav: "Q.3(A)",
      title: {
        mr: "३. (A) खालील कृती पूर्ण करून पुन्हा लिहा (कोणतीही एक) :",
        semi: "3. (A) खालीलपैकी कोणतीही एक कृती पूर्ण करा (Complete any one activity) :",
        en: "3. (A) Complete the following activities and rewrite it (Any one) :",
      },
      instruction: {
        mr: "२ पैकी कोणतीही १ कृती सोडवा (३ गुण)",
        semi: "2 पैकी कोणतीही 1 कृती सोडवा (3 Marks)",
        en: "Attempt any 1 of 2 activities (3 Marks)",
      },
      totalMarks: 3,
      attemptRule: "Any 1 of 2",
      maxCountedQuestions: 1,
      questions: [
        {
          id: "2026-geo-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "activity",
          prompt: {
            mr: "खालील आकृतीमध्ये रेख $XY \\parallel$ बाजू $AC$. जर $2AX = 3BX$ आणि $XY = 9$, तर $AC$ ची किंमत काढण्यासाठी खालील कृती पूर्ण करा.",
            semi: "आकृतीमध्ये seg $XY \\parallel$ side $AC$. जर $2AX = 3BX$ आणि $XY = 9$, तर $AC$ काढण्यासाठी कृती पूर्ण करा.",
            en: "In the following figure, seg $XY \\parallel$ side $AC$. If $2AX = 3BX$ and $XY = 9$, complete the activity to find the value of $AC$.",
          },
          diagram: "2026-geo-q3a1-parallel",
          activityIntro: {
            mr: "कृती :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "$2AX = 3BX$",
                semi: "$2AX = 3BX$",
                en: "$2AX = 3BX$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\frac{AX}{BX} = \\frac{3}{2}$",
                semi: "$\\therefore \\frac{AX}{BX} = \\frac{3}{2}$",
                en: "$\\therefore \\frac{AX}{BX} = \\frac{3}{2}$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\frac{AX + BX}{BX} =$ [[frac:[[box:0]] + [[box:1]]|2]] $\\ \\dots\\dots$ (योग क्रिया करून)",
                semi: "$\\therefore \\frac{AX + BX}{BX} =$ [[frac:[[box:0]] + [[box:1]]|2]] $\\ \\dots\\dots$ [By componendo]",
                en: "$\\therefore \\frac{AX + BX}{BX} =$ [[frac:[[box:0]] + [[box:1]]|2]] $\\ \\dots\\dots$ [By componendo]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\frac{AB}{BX} =$ [[frac:[[box:2]]|2]]",
                semi: "$\\therefore \\frac{AB}{BX} =$ [[frac:[[box:2]]|2]]",
                en: "$\\therefore \\frac{AB}{BX} =$ [[frac:[[box:2]]|2]]",
              },
            },
            {
              template: {
                mr: "$\\triangle BCA \\sim \\triangle BYX \\ \\dots\\dots$ (समरूपतेची [[box:3]] कसोटी)",
                semi: "$\\triangle BCA \\sim \\triangle BYX \\ \\dots\\dots$ [[box:3]] test of similarity",
                en: "$\\triangle BCA \\sim \\triangle BYX \\ \\dots\\dots$ [[box:3]] test of similarity",
              },
            },
            {
              template: {
                mr: "$\\therefore \\frac{BA}{BX} = \\frac{AC}{XY} \\ \\dots\\dots$ (समरूप त्रिकोणांच्या संगत बाजू)",
                semi: "$\\therefore \\frac{BA}{BX} = \\frac{AC}{XY} \\ \\dots\\dots$ (c.s.s.t.)",
                en: "$\\therefore \\frac{BA}{BX} = \\frac{AC}{XY} \\ \\dots\\dots$ (corresponding sides of similar triangles)",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[frac:5|[[box:4]]]] $= \\frac{AC}{9}$",
                semi: "$\\therefore$ [[frac:5|[[box:4]]]] $= \\frac{AC}{9}$",
                en: "$\\therefore$ [[frac:5|[[box:4]]]] $= \\frac{AC}{9}$",
              },
            },
            {
              template: {
                mr: "$\\therefore AC =$ [[box:5]]",
                semi: "$\\therefore AC =$ [[box:5]]",
                en: "$\\therefore AC =$ [[box:5]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$3$", semi: "$3$", en: "$3$" },
            { mr: "$2$", semi: "$2$", en: "$2$" },
            { mr: "$5$", semi: "$5$", en: "$5$" },
            { mr: "कोको", semi: "$AA$", en: "$AA$" },
            { mr: "$2$", semi: "$2$", en: "$2$" },
            { mr: "$22.5$", semi: "$22.5$", en: "$22.5$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$3$", semi: "$3$", en: "$3$" },
              { mr: "$5$", semi: "$5$", en: "$5$" },
              { mr: "$9$", semi: "$9$", en: "$9$" },
            ],
            [
              { mr: "$2$", semi: "$2$", en: "$2$" },
              { mr: "$3$", semi: "$3$", en: "$3$" },
              { mr: "$1$", semi: "$1$", en: "$1$" },
            ],
            [
              { mr: "$5$", semi: "$5$", en: "$5$" },
              { mr: "$1$", semi: "$1$", en: "$1$" },
              { mr: "$6$", semi: "$6$", en: "$6$" },
            ],
            [
              { mr: "कोको", semi: "$AA$", en: "$AA$" },
              { mr: "बाकोबा", semi: "$SAS$", en: "$SAS$" },
              { mr: "बाबाबा", semi: "$SSS$", en: "$SSS$" },
            ],
            [
              { mr: "$2$", semi: "$2$", en: "$2$" },
              { mr: "$3$", semi: "$3$", en: "$3$" },
              { mr: "$5$", semi: "$5$", en: "$5$" },
            ],
            [
              { mr: "$22.5$", semi: "$22.5$", en: "$22.5$" },
              { mr: "$13.5$", semi: "$13.5$", en: "$13.5$" },
              { mr: "$15$", semi: "$15$", en: "$15$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "योग क्रिया करून $\\frac{AB}{BX} = \\frac{3+2}{2} = \\frac{5}{2}$. रेख $XY \\parallel$ बाजू $AC$ असल्याने संगत कोन समान, म्हणून $\\triangle BCA \\sim \\triangle BYX$ (कोको कसोटी). त्यावरून $\\frac{5}{2} = \\frac{AC}{9} \\implies AC = \\frac{45}{2} = 22.5$. (टीप: इंग्लिश पेपरच्या एका मुद्रणात `AB/BX` ऐवजी `AX/BX` असे छापले होते.)",
              semi: "Componendo ने $\\frac{AB}{BX} = \\frac{5}{2}$. $AA$ कसोटीने $\\triangle BCA \\sim \\triangle BYX$, म्हणून $\\frac{5}{2} = \\frac{AC}{9} \\implies AC = 22.5$.",
              en: "By componendo, $\\frac{AB}{BX} = \\frac{3+2}{2} = \\frac{5}{2}$. Since $XY \\parallel AC$, $\\triangle BCA \\sim \\triangle BYX$ by $AA$ test. Hence $\\frac{5}{2} = \\frac{AC}{9} \\implies AC = 22.5$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $3$, $2$, $5$, कोको, $2$, $22.5$ • **$AC = 22.5$**",
            semi: "Boxes: $3$, $2$, $5$, $AA$, $2$, $22.5$ • **$AC = 22.5$**",
            en: "Boxes: $3$, $2$, $5$, $AA$, $2$, $22.5$ • **$AC = 22.5$**",
          },
          markingScheme: {
            mr: "६ चौकटी × **½ गुण** = **३ गुण**.",
            semi: "6 boxes × **½ Mark** = **3 Marks**.",
            en: "½ Mark per box ($6 \\times ½ = 3$ Marks).",
          },
        },
        {
          id: "2026-geo-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "activity",
          prompt: {
            mr: "खालील आकृतीमध्ये दिलेल्या माहितीवरून $AB$ आणि $BC$ काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "आकृतीमध्ये दिलेल्या माहितीवरून $AB$ आणि $BC$ काढण्यासाठी कृती पूर्ण करा :",
            en: "For finding $AB$ and $BC$ with the help of the information given in the following figure, complete the following activity :",
          },
          diagram: "2026-geo-q3a2-right45",
          activityIntro: {
            mr: "उकल :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "$AB = BC \\ \\dots\\dots$ [[box:0]]",
                semi: "$AB = BC \\ \\dots\\dots$ [[box:0]]",
                en: "$AB = BC \\ \\dots\\dots$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\angle BAC =$ [[box:1]]",
                semi: "$\\therefore \\angle BAC =$ [[box:1]]",
                en: "$\\therefore \\angle BAC =$ [[box:1]]",
              },
            },
            {
              template: {
                mr: "$\\therefore AB = BC =$ [[box:2]] $\\times AC$",
                semi: "$\\therefore AB = BC =$ [[box:2]] $\\times AC$",
                en: "$\\therefore AB = BC =$ [[box:2]] $\\times AC$",
              },
            },
            {
              template: {
                mr: "$= \\frac{1}{\\sqrt{2}} \\times$ [[box:3]]",
                semi: "$= \\frac{1}{\\sqrt{2}} \\times$ [[box:3]]",
                en: "$= \\frac{1}{\\sqrt{2}} \\times$ [[box:3]]",
              },
            },
            {
              template: {
                mr: "$= \\frac{1}{\\sqrt{2}} \\times 2 \\times$ [[box:4]]",
                semi: "$= \\frac{1}{\\sqrt{2}} \\times 2 \\times$ [[box:4]]",
                en: "$= \\frac{1}{\\sqrt{2}} \\times 2 \\times$ [[box:4]]",
              },
            },
            {
              template: {
                mr: "$\\therefore AB = BC =$ [[box:5]]",
                semi: "$\\therefore AB = BC =$ [[box:5]]",
                en: "$\\therefore AB = BC =$ [[box:5]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "दिलेले", semi: "Given", en: "Given" },
            { mr: "$45^\\circ$", semi: "$45^\\circ$", en: "$45^\\circ$" },
            { mr: "$\\frac{1}{\\sqrt{2}}$", semi: "$\\frac{1}{\\sqrt{2}}$", en: "$\\frac{1}{\\sqrt{2}}$" },
            { mr: "$\\sqrt{8}$", semi: "$\\sqrt{8}$", en: "$\\sqrt{8}$" },
            { mr: "$\\sqrt{2}$", semi: "$\\sqrt{2}$", en: "$\\sqrt{2}$" },
            { mr: "$2$", semi: "$2$", en: "$2$" },
          ],
          activityBoxChoices: [
            [
              { mr: "दिलेले", semi: "Given", en: "Given" },
              { mr: "पायथागोरस प्रमेय", semi: "Pythagoras", en: "Pythagoras" },
            ],
            [
              { mr: "$45^\\circ$", semi: "$45^\\circ$", en: "$45^\\circ$" },
              { mr: "$30^\\circ$", semi: "$30^\\circ$", en: "$30^\\circ$" },
              { mr: "$60^\\circ$", semi: "$60^\\circ$", en: "$60^\\circ$" },
            ],
            [
              { mr: "$\\frac{1}{\\sqrt{2}}$", semi: "$\\frac{1}{\\sqrt{2}}$", en: "$\\frac{1}{\\sqrt{2}}$" },
              { mr: "$\\frac{\\sqrt{3}}{2}$", semi: "$\\frac{\\sqrt{3}}{2}$", en: "$\\frac{\\sqrt{3}}{2}$" },
              { mr: "$\\frac{1}{2}$", semi: "$\\frac{1}{2}$", en: "$\\frac{1}{2}$" },
            ],
            [
              { mr: "$\\sqrt{8}$", semi: "$\\sqrt{8}$", en: "$\\sqrt{8}$" },
              { mr: "$8$", semi: "$8$", en: "$8$" },
              { mr: "$2\\sqrt{8}$", semi: "$2\\sqrt{8}$", en: "$2\\sqrt{8}$" },
            ],
            [
              { mr: "$\\sqrt{2}$", semi: "$\\sqrt{2}$", en: "$\\sqrt{2}$" },
              { mr: "$\\sqrt{4}$", semi: "$\\sqrt{4}$", en: "$\\sqrt{4}$" },
              { mr: "$2$", semi: "$2$", en: "$2$" },
            ],
            [
              { mr: "$2$", semi: "$2$", en: "$2$" },
              { mr: "$4$", semi: "$4$", en: "$4$" },
              { mr: "$2\\sqrt{2}$", semi: "$2\\sqrt{2}$", en: "$2\\sqrt{2}$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "समद्विभुज काटकोन त्रिकोण $ABC$ मध्ये $AB = BC$ दिलेले असल्यामुळे $\\angle BAC = \\angle BCA = 45^\\circ$. म्हणून $45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ प्रमेयानुसार $AB = BC = \\frac{1}{\\sqrt{2}} \\times \\sqrt{8} = \\frac{1}{\\sqrt{2}} \\times 2\\sqrt{2} = 2$.",
              semi: "$AB = BC$ (Given) $\\implies \\angle BAC = 45^\\circ$. By $45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ theorem, $AB = BC = \\frac{1}{\\sqrt{2}} \\times \\sqrt{8} = \\frac{1}{\\sqrt{2}} \\times 2\\sqrt{2} = 2$.",
              en: "Since $AB = BC$ (Given) and $\\angle B = 90^\\circ$, $\\angle BAC = 45^\\circ$. By the $45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ theorem, $AB = BC = \\frac{1}{\\sqrt{2}} \\times \\sqrt{8} = \\frac{1}{\\sqrt{2}} \\times 2\\sqrt{2} = 2$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: दिलेले, $45^\\circ$, $\\frac{1}{\\sqrt{2}}$, $\\sqrt{8}$, $\\sqrt{2}$, $2$ • **$AB = BC = 2$**",
            semi: "Boxes: Given, $45^\\circ$, $\\frac{1}{\\sqrt{2}}$, $\\sqrt{8}$, $\\sqrt{2}$, $2$ • **$AB = BC = 2$**",
            en: "Boxes: Given, $45^\\circ$, $\\frac{1}{\\sqrt{2}}$, $\\sqrt{8}$, $\\sqrt{2}$, $2$ • **$AB = BC = 2$**",
          },
          markingScheme: {
            mr: "६ चौकटी × **½ गुण** = **३ गुण**.",
            semi: "6 boxes × **½ Mark** = **3 Marks**.",
            en: "½ Mark per box ($6 \\times ½ = 3$ Marks).",
          },
        },
      ],
    },
    {
      id: "q3b",
      shortNav: "Q.3(B)",
      title: {
        mr: "३. (B) खालील उपप्रश्न सोडवा (कोणतेही दोन) :",
        semi: "3. (B) खालील उपप्रश्न सोडवा (Solve any two subquestions) :",
        en: "3. (B) Solve the following subquestions (Any two) :",
      },
      instruction: {
        mr: "४ पैकी कोणतेही २ उपप्रश्न सोडवा (प्रत्येकी ३ गुण • एकूण ६ गुण)",
        semi: "4 पैकी कोणतेही 2 सोडवा (3 Marks each • 6 Marks total)",
        en: "Attempt any 2 of 4 subquestions (3 Marks each • 6 Marks total)",
      },
      totalMarks: 6,
      attemptRule: "Any 2 of 4",
      maxCountedQuestions: 2,
      questions: [
        {
          id: "2026-geo-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (प्रमेय)",
            semi: "Ch. 3 • Circle (Theorem)",
            en: "Ch. 3 • Circle (Theorem)",
          },
          type: "solve",
          prompt: {
            mr: "खालील प्रमेय सिद्ध करा : वर्तुळाच्या बाह्यभागातील बिंदूपासून त्या वर्तुळाला काढलेले स्पर्शिकाखंड एकरूप असतात.",
            semi: "प्रमेय सिद्ध करा : Tangent segments drawn from an external point to a circle are congruent.",
            en: "Prove that, tangent segments drawn from an external point to the circle are congruent.",
          },
          solutionDiagram: "2026-geo-q3b1-tangent-sol",
          solutionSteps: [
            {
              mr: "**पक्ष :** $O$ केंद्र असलेल्या वर्तुळाच्या बाह्यभागातील बिंदू $P$ मधून वर्तुळाला $PA$ व $PB$ हे दोन स्पर्शिकाखंड काढले आहेत ($A$ व $B$ स्पर्शबिंदू).",
              semi: "**Given :** From external point $P$, tangent segments $PA$ and $PB$ touch circle $O$ at $A$ and $B$.",
              en: "**Given :** Circle with centre $O$; external point $P$; $PA$ and $PB$ are tangent segments touching the circle at $A$ and $B$.",
            },
            {
              mr: "**साध्य :** रेख $PA \\cong$ रेख $PB$. **रचना :** रेख $OA$, रेख $OB$ व रेख $OP$ काढा.",
              semi: "**To prove :** seg $PA \\cong$ seg $PB$. **Construction :** Draw seg $OA$, seg $OB$ and seg $OP$.",
              en: "**To prove :** seg $PA \\cong$ seg $PB$. **Construction :** Join $OA$, $OB$ and $OP$.",
            },
            {
              mr: "**सिद्धता :** काटकोन $\\triangle PAO$ व काटकोन $\\triangle PBO$ मध्ये: $\\angle OAP = \\angle OBP = 90^\\circ$ (स्पर्शिका त्रिज्या प्रमेय), कर्ण $OP \\cong$ कर्ण $OP$ (सामाईक बाजू), आणि बाजू $OA \\cong$ बाजू $OB$ (एकाच वर्तुळाच्या त्रिज्या).",
              semi: "**Proof :** In right $\\triangle PAO$ and right $\\triangle PBO$: $\\angle OAP = \\angle OBP = 90^\\circ$ (tangent theorem), hypotenuse $OP \\cong$ hypotenuse $OP$ (common side), and $OA \\cong OB$ (radii of same circle).",
              en: "**Proof :** In $\\triangle PAO$ and $\\triangle PBO$: $\\angle OAP = \\angle OBP = 90^\\circ$ (Tangent theorem), hypotenuse $OP \\cong OP$ (common side), and $OA \\cong OB$ (radii of the same circle).",
            },
            {
              mr: "$\\therefore \\triangle PAO \\cong \\triangle PBO$ (कर्ण-भुजा कसोटी). म्हणून रेख $PA \\cong$ रेख $PB$ (एकरूप त्रिकोणांच्या संगत बाजू).",
              semi: "$\\therefore \\triangle PAO \\cong \\triangle PBO$ (Hypotenuse-side test) $\\implies$ seg $PA \\cong$ seg $PB$ (c.s.c.t.).",
              en: "$\\therefore \\triangle PAO \\cong \\triangle PBO$ (Hypotenuse-side test). Hence seg $PA \\cong$ seg $PB$ (c.s.c.t.).",
            },
          ],
          finalAnswer: {
            mr: "सिद्ध झाले: रेख $PA \\cong$ रेख $PB$",
            semi: "Hence proved: seg $PA \\cong$ seg $PB$",
            en: "Hence proved: **$\\text{seg } PA \\cong \\text{seg } PB$**.",
          },
          markingScheme: {
            mr: "आकृती + पक्ष/साध्य/रचना: **१ गुण** • त्रिकोण एकरूपता व कर्ण-भुजा कसोटी: **१½ गुण** • अंतिम निष्कर्ष: **½ गुण**.",
            semi: "Diagram + Given/To prove/Construction: **1 Mark** • Hypotenuse-side congruence: **1½ Marks** • Conclusion: **½ Mark**.",
            en: "1 Mark for figure, given, to prove & construction • 1½ Marks for RHS congruence • ½ Mark for final conclusion.",
          },
        },
        {
          id: "2026-geo-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना",
            semi: "Ch. 4 • Geometric Constructions",
            en: "Ch. 4 • Geometric Constructions",
          },
          type: "solve",
          prompt: {
            mr: "केंद्र $O$ असलेले $3.5$ सेमी त्रिज्येचे वर्तुळ काढा. वर्तुळ केंद्रापासून $5.7$ सेमी अंतरावर बिंदू $P$ घ्या. $P$ बिंदूमधून वर्तुळाला स्पर्शिका काढा.",
            semi: "केंद्र $O$ असलेले $3.5\\text{ cm}$ radius चे circle काढा. केंद्रापासून $5.7\\text{ cm}$ अंतरावर बिंदू $P$ घ्या आणि $P$ मधून वर्तुळाला tangents काढा.",
            en: "Draw a circle with centre $O$ and radius $3.5\\text{ cm}$. Take point $P$ at a distance of $5.7\\text{ cm}$ from the centre. Draw tangents to the circle from point $P$.",
          },
          solutionDiagram: "2026-geo-q3b2-construct-sol",
          solutionSteps: [
            {
              mr: "**पायरी १:** $O$ केंद्र घेऊन $3.5$ सेमी त्रिज्येचे वर्तुळ काढा. केंद्रापासून $5.7$ सेमी अंतरावर बिंदू $P$ घ्या आणि रेख $OP$ काढा.",
              semi: "**Step 1:** Draw a circle with centre $O$ and radius $3.5\\text{ cm}$. Mark point $P$ at $OP = 5.7\\text{ cm}$.",
              en: "**Step 1:** Draw a circle with centre $O$ and radius $3.5\\text{ cm}$. Take point $P$ such that $OP = 5.7\\text{ cm}$.",
            },
            {
              mr: "**पायरी २:** रेख $OP$ चा लंबदुभाजक काढून त्याचा मध्यबिंदू $M$ मिळवा.",
              semi: "**Step 2:** Draw the perpendicular bisector of seg $OP$ to obtain midpoint $M$.",
              en: "**Step 2:** Construct the perpendicular bisector of segment $OP$ to find its midpoint $M$.",
            },
            {
              mr: "**पायरी ३:** $M$ केंद्र व $OM$ (किंवा $MP$) त्रिज्या घेऊन पहिले वर्तुळ बिंदू $A$ व $B$ मध्ये छेदणारे दुसरे वर्तुळ (किंवा कंस) काढा. रेषा $PA$ व रेषा $PB$ काढा — याच इष्ट स्पर्शिका आहेत.",
              semi: "**Step 3:** With centre $M$ and radius $OM$, draw arcs intersecting the circle at $A$ and $B$. Draw lines $PA$ and $PB$ — these are the required tangents.",
              en: "**Step 3:** With centre $M$ and radius $OM$, draw a circle/arcs intersecting the given circle at $A$ and $B$. Join $PA$ and $PB$ to obtain the required tangents.",
            },
          ],
          finalAnswer: {
            mr: "रेषा $PA$ व रेषा $PB$ या बिंदू $P$ मधून काढलेल्या स्पर्शिका आहेत.",
            semi: "Lines $PA$ and $PB$ are the required tangents from point $P$.",
            en: "Lines **$PA$** and **$PB$** are the required tangents from point $P$.",
          },
          markingScheme: {
            mr: "$3.5$ सेमी वर्तुळ व $OP = 5.7$ सेमी: **१ गुण** • लंबदुभाजक व $M$ केंद्र वर्तुळ/कंस: **१ गुण** • अचूक स्पर्शिका $PA, PB$: **१ गुण**.",
            semi: "Circle ($3.5$) & $OP = 5.7$: **1 Mark** • Perpendicular bisector & $A, B$ arcs: **1 Mark** • Accurate tangents: **1 Mark**.",
            en: "1 Mark for $3.5\\text{ cm}$ circle and $OP = 5.7\\text{ cm}$ • 1 Mark for perpendicular bisector & intersection arcs • 1 Mark for tangents $PA, PB$.",
          },
        },
        {
          id: "2026-geo-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "solve",
          prompt: {
            mr: "जर $P$ बिंदू हा $A(-1, 7)$ आणि $B(4, -3)$ यांना जोडणाऱ्या रेषाखंडाचे $2 : 3$ या गुणोत्तरात विभाजन करत असेल तर $P$ बिंदूचे निर्देशक काढा.",
            semi: "बिंदू $P$ हा $A(-1, 7)$ व $B(4, -3)$ यांना जोडणाऱ्या segment चे $2 : 3$ ratio मध्ये विभाजन करत असेल, तर $P$ चे coordinates काढा.",
            en: "Find the coordinates of point $P$ if $P$ divides the line segment joining the points $A(-1, 7)$ and $B(4, -3)$ in the ratio $2 : 3$.",
          },
          answerChecks: [
            {
              label: { mr: "$x$-निर्देशक ($x =$)", semi: "$x =$", en: "$x =$" },
              accepted: ["1"],
            },
            {
              label: { mr: "$y$-निर्देशक ($y =$)", semi: "$y =$", en: "$y =$" },
              accepted: ["3"],
            },
          ],
          solutionSteps: [
            {
              mr: "समजा $A(x_1, y_1) = (-1, 7)$, $B(x_2, y_2) = (4, -3)$ आणि $m : n = 2 : 3$.",
              semi: "Let $A(x_1, y_1) = (-1, 7)$, $B(x_2, y_2) = (4, -3)$, and $m : n = 2 : 3$.",
              en: "Let $A(x_1, y_1) = (-1, 7)$, $B(x_2, y_2) = (4, -3)$, and ratio $m : n = 2 : 3$.",
            },
            {
              mr: "विभाजनाच्या सूत्रानुसार: $$x = \\frac{m x_2 + n x_1}{m + n} = \\frac{2(4) + 3(-1)}{2 + 3} = \\frac{8 - 3}{5} = \\frac{5}{5} = 1$$",
              semi: "By section formula: $$x = \\frac{2(4) + 3(-1)}{2 + 3} = \\frac{8 - 3}{5} = 1$$",
              en: "By the section formula: $$x = \\frac{m x_2 + n x_1}{m + n} = \\frac{2(4) + 3(-1)}{2 + 3} = \\frac{8 - 3}{5} = 1$$",
            },
            {
              mr: "$$y = \\frac{m y_2 + n y_1}{m + n} = \\frac{2(-3) + 3(7)}{2 + 3} = \\frac{-6 + 21}{5} = \\frac{15}{5} = 3$$",
              semi: "$$y = \\frac{2(-3) + 3(7)}{2 + 3} = \\frac{-6 + 21}{5} = 3$$",
              en: "$$y = \\frac{m y_2 + n y_1}{m + n} = \\frac{2(-3) + 3(7)}{2 + 3} = \\frac{-6 + 21}{5} = 3$$",
            },
          ],
          finalAnswer: {
            mr: "बिंदू $P$ चे निर्देशक $= (1, 3)$",
            semi: "Coordinates of $P = (1, 3)$",
            en: "Coordinates of point $P$ are **$(1, 3)$**.",
          },
          markingScheme: {
            mr: "विभाजन सूत्रे: **१ गुण** • $x = 1$: **१ गुण** • $y = 3$ व उत्तर $(1, 3)$: **१ गुण**.",
            semi: "Section formula: **1 Mark** • $x = 1$: **1 Mark** • $y = 3$: **1 Mark**.",
            en: "1 Mark for section formula • 1 Mark for $x = 1$ • 1 Mark for $y = 3$ and $P(1, 3)$.",
          },
        },
        {
          id: "2026-geo-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "solve",
          prompt: {
            mr: "एका शंकूछेदाच्या आकाराच्या बादलीची उंची $28$ सेमी आहे. बादलीच्या दोन्ही वर्तुळाकार बाजूंच्या त्रिज्या $12$ सेमी व $15$ सेमी आहेत, तर बादलीमध्ये किती लिटर पाणी मावेल ? $\\left(\\pi = \\frac{22}{7}\\right)$",
            semi: "एका frustum-shaped बादलीची उंची $h = 28\\text{ cm}$ आहे आणि दोन्ही circular faces च्या त्रिज्या $12\\text{ cm}$ व $15\\text{ cm}$ आहेत, तर तिची धारकता लिटरमध्ये काढा. $\\left(\\pi = \\frac{22}{7}\\right)$",
            en: "A bucket is frustum-shaped. Its height is $28\\text{ cm}$. Radii of circular faces are $12\\text{ cm}$ and $15\\text{ cm}$. Find the capacity of the bucket in litres. $\\left(\\pi = \\frac{22}{7}\\right)$",
          },
          answerChecks: [
            {
              label: { mr: "धारकता (लिटर)", semi: "Capacity (litres)", en: "Capacity (litres)" },
              accepted: ["16.104", "16.1", "16.10"],
            },
          ],
          solutionSteps: [
            {
              mr: "दिलेले: $r_1 = 15$ सेमी, $r_2 = 12$ सेमी, उंची $h = 28$ सेमी.",
              semi: "Given: $r_1 = 15\\text{ cm}$, $r_2 = 12\\text{ cm}$, $h = 28\\text{ cm}$.",
              en: "Given: $r_1 = 15\\text{ cm}$, $r_2 = 12\\text{ cm}$, height $h = 28\\text{ cm}$.",
            },
            {
              mr: "शंकूछेदाचे घनफळ $= \\frac{1}{3}\\pi h (r_1^2 + r_2^2 + r_1 r_2)$",
              semi: "Volume of frustum $= \\frac{1}{3}\\pi h (r_1^2 + r_2^2 + r_1 r_2)$",
              en: "Capacity (volume) of frustum $= \\frac{1}{3}\\pi h (r_1^2 + r_2^2 + r_1 r_2)$",
            },
            {
              mr: "$$= \\frac{1}{3} \\times \\frac{22}{7} \\times 28 \\times (15^2 + 12^2 + 15 \\times 12) = \\frac{88}{3} \\times (225 + 144 + 180)$$",
              semi: "$$= \\frac{1}{3} \\times \\frac{22}{7} \\times 28 \\times (225 + 144 + 180) = \\frac{88}{3} \\times 549$$",
              en: "$$= \\frac{1}{3} \\times \\frac{22}{7} \\times 28 \\times (225 + 144 + 180) = \\frac{88}{3} \\times 549$$",
            },
            {
              mr: "$$= 88 \\times 183 = 16104\\text{ घ.सेमी} = \\frac{16104}{1000}\\text{ लिटर} = 16.104\\text{ लिटर}$$ ($1000\\text{ घ.सेमी} = 1\\text{ लिटर}$)",
              semi: "$$= 88 \\times 183 = 16104\\text{ cm}^3 = \\frac{16104}{1000} = 16.104\\text{ litres}$$",
              en: "$$= 88 \\times 183 = 16104\\text{ cm}^3 = \\frac{16104}{1000} = 16.104\\text{ litres}$$ ($1\\text{ litre} = 1000\\text{ cm}^3$)",
            },
          ],
          finalAnswer: {
            mr: "बादलीत **$16.104$ लिटर** पाणी मावेल.",
            semi: "Capacity of bucket $= 16.104\\text{ litres}$",
            en: "The capacity of the bucket is **$16.104\\text{ litres}$**.",
          },
          markingScheme: {
            mr: "शंकूछेद घनफळ सूत्र: **१ गुण** • $16104\\text{ घ.सेमी}$: **१ गुण** • लिटर रूपांतरण $16.104$: **१ गुण**.",
            semi: "Formula: **1 Mark** • $16104\\text{ cm}^3$: **1 Mark** • Conversion to $16.104\\text{ litres}$: **1 Mark**.",
            en: "1 Mark for frustum volume formula • 1 Mark for $16104\\text{ cm}^3$ • 1 Mark for converting to $16.104\\text{ litres}$.",
          },
        },
      ],
    },
    {
      id: "q4",
      shortNav: "Q.4",
      title: {
        mr: "४. खालील उपप्रश्न सोडवा (कोणतेही दोन) :",
        semi: "4. खालील उपप्रश्न सोडवा (Solve any two HOTS subquestions) :",
        en: "4. Solve the following subquestions (Any two) :",
      },
      instruction: {
        mr: "३ पैकी कोणतेही २ HOTS प्रश्न सोडवा (प्रत्येकी ४ गुण • एकूण ८ गुण)",
        semi: "3 पैकी कोणतेही 2 HOTS सोडवा (4 Marks each • 8 Marks total)",
        en: "Attempt any 2 of 3 HOTS subquestions (4 Marks each • 8 Marks total)",
      },
      totalMarks: 8,
      attemptRule: "Any 2 of 3",
      maxCountedQuestions: 2,
      questions: [
        {
          id: "2026-geo-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना",
            semi: "Ch. 4 • Geometric Constructions",
            en: "Ch. 4 • Geometric Constructions",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle ABC \\sim \\triangle ADE$, $\\triangle ABC$ मध्ये, $AB = 6.3$ सेमी, $\\angle CAB = 50^\\circ$, $AC = 5.6$ सेमी आणि $\\frac{AB}{AD} = \\frac{7}{5}$, तर $\\triangle ADE$ काढा.",
            semi: "$\\triangle ABC \\sim \\triangle ADE$. $\\triangle ABC$ मध्ये $AB = 6.3\\text{ cm}$, $\\angle CAB = 50^\\circ$, $AC = 5.6\\text{ cm}$ आणि $\\frac{AB}{AD} = \\frac{7}{5}$, तर $\\triangle ADE$ construct करा.",
            en: "$\\triangle ABC \\sim \\triangle ADE$. In $\\triangle ABC$, $AB = 6.3\\text{ cm}$, $\\angle CAB = 50^\\circ$, $AC = 5.6\\text{ cm}$, and $\\frac{AB}{AD} = \\frac{7}{5}$. Construct $\\triangle ADE$.",
          },
          solutionDiagram: "2026-geo-q4-1-construct-sol",
          solutionSteps: [
            {
              mr: "**विश्लेषण :** शिरोबिंदू $A$ सामाईक असल्यामुळे व $\\frac{AB}{AD} = \\frac{7}{5}$ असल्याने $AD < AB$ आणि $AE < AC$, अर्थात $\\triangle ADE$ हा $\\triangle ABC$ च्या आत तयार होतो ($AD = 4.5$ सेमी, $AE = 4$ सेमी).",
              semi: "**Analysis :** Since vertex $A$ is common and $\\frac{AB}{AD} = \\frac{7}{5}$, $AD = \\frac{5}{7}AB = 4.5\\text{ cm}$ and $AE = \\frac{5}{7}AC = 4\\text{ cm}$ ($\\triangle ADE$ lies inside $\\triangle ABC$).",
              en: "**Analysis :** Vertex $A$ is common and $\\frac{AB}{AD} = \\frac{7}{5}$, so $\\triangle ADE$ is smaller and inside $\\triangle ABC$ ($AD = 4.5\\text{ cm}$, $AE = 4\\text{ cm}$).",
            },
            {
              mr: "**पायरी १:** $AB = 6.3$ सेमी, $\\angle CAB = 50^\\circ$, $AC = 5.6$ सेमी यावरून प्रथम $\\triangle ABC$ काढा.",
              semi: "**Step 1:** Construct $\\triangle ABC$ with $AB = 6.3\\text{ cm}$, $\\angle CAB = 50^\\circ$, and $AC = 5.6\\text{ cm}$.",
              en: "**Step 1:** Draw $\\triangle ABC$ with $AB = 6.3\\text{ cm}$, $\\angle CAB = 50^\\circ$, and $AC = 5.6\\text{ cm}$.",
            },
            {
              mr: "**पायरी २:** $AB$ शी लघुकोन करणारा किरण $A$ मधून खाली काढा. त्यावर कंपासने $7$ समान भाग $A_1, A_2, \\dots, A_7$ करा.",
              semi: "**Step 2:** Draw an acute ray from $A$ below $AB$ and mark $7$ equal parts $A_1, A_2, \\dots, A_7$.",
              en: "**Step 2:** Draw a ray from $A$ making an acute angle below $AB$, and mark $7$ equal parts $A_1, A_2, \\dots, A_7$.",
            },
            {
              mr: "**पायरी ३:** $A_7 B$ जोडा. $A_5$ मधून $A_7 B$ ला समांतर रेषा काढा जी $AB$ ला बिंदू $D$ मध्ये छेदेल. त्यानंतर $D$ मधून बाजू $BC$ ला समांतर रेषा काढून $AC$ वरील बिंदू $E$ मिळवा. $\\triangle ADE$ हा इष्ट समरूप त्रिकोण आहे.",
              semi: "**Step 3:** Join $A_7B$; draw $A_5D \\parallel A_7B$ meeting $AB$ at $D$, then draw $DE \\parallel BC$ meeting $AC$ at $E$. $\\triangle ADE$ is the required triangle.",
              en: "**Step 3:** Join $A_7B$. Draw $A_5D \\parallel A_7B$ intersecting $AB$ at $D$. From $D$, draw $DE \\parallel BC$ intersecting $AC$ at $E$. Then $\\triangle ADE$ is the required similar triangle.",
            },
          ],
          finalAnswer: {
            mr: "$\\triangle ADE$ हा $\\triangle ABC$ ला समरूप असलेला इष्ट त्रिकोण आहे.",
            semi: "$\\triangle ADE$ is the required constructed triangle.",
            en: "$\\triangle ADE$ is the required triangle similar to $\\triangle ABC$.",
          },
          markingScheme: {
            mr: "मूळ $\\triangle ABC$: **१ गुण** • $7$ समान भाग व $A_7B$: **१ गुण** • समांतर रेषा $A_5D$ व $DE$: **२ गुण**.",
            semi: "$\\triangle ABC$: **1 Mark** • $7$ equal divisions: **1 Mark** • Parallel lines $A_5D, DE$: **2 Marks**.",
            en: "1 Mark for $\\triangle ABC$ • 1 Mark for $7$ equal divisions & $A_7B$ • 2 Marks for parallels $A_5D$ and $DE$.",
          },
        },
        {
          id: "2026-geo-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "solve",
          prompt: {
            mr: "एका गोलाचे पृष्ठफळ व एका घनाचे एकूण पृष्ठफळ समान आहे. तर गोलाचे घनफळ व घनाचे घनफळ यांचे गुणोत्तर $\\sqrt{6} : \\sqrt{\\pi}$ दाखवा.",
            semi: "एका sphere चे surface area आणि cube चे total surface area समान आहेत, तर त्यांच्या volumes चे गुणोत्तर $\\sqrt{6} : \\sqrt{\\pi}$ आहे हे दाखवा.",
            en: "The surface area of a sphere and the total surface area of a cube are the same. Show that the ratio of the volume of the sphere to that of the cube is $\\sqrt{6} : \\sqrt{\\pi}$.",
          },
          solutionSteps: [
            {
              mr: "समजा गोलाची त्रिज्या $= r$ आणि घनाची बाजू $= a$.",
              semi: "Let the radius of the sphere be $r$ and the side of the cube be $a$.",
              en: "Let radius of the sphere be $r$ and edge length of the cube be $a$.",
            },
            {
              mr: "दिलेल्या अटीनुसार: गोलाचे पृष्ठफळ $=$ घनाचे एकूण पृष्ठफळ $$4\\pi r^2 = 6a^2 \\implies \\frac{r^2}{a^2} = \\frac{6}{4\\pi} = \\frac{3}{2\\pi}$$",
              semi: "Given: $4\\pi r^2 = 6a^2 \\implies \\frac{r^2}{a^2} = \\frac{3}{2\\pi} \\implies \\frac{r}{a} = \\sqrt{\\frac{3}{2\\pi}}$.",
              en: "By the given condition: $$4\\pi r^2 = 6a^2 \\implies \\frac{r^2}{a^2} = \\frac{6}{4\\pi} = \\frac{3}{2\\pi} \\implies \\frac{r}{a} = \\sqrt{\\frac{3}{2\\pi}}$$",
            },
            {
              mr: "दोन्हीच्या घनफळांचे गुणोत्तर: $$\\frac{V_{\\text{गोल}}}{V_{\\text{घन}}} = \\frac{\\frac{4}{3}\\pi r^3}{a^3} = \\frac{4}{3}\\pi \\left(\\frac{r}{a}\\right)^3 = \\frac{4}{3}\\pi \\left(\\frac{3}{2\\pi}\\right)\\sqrt{\\frac{3}{2\\pi}}$$",
              semi: "$$\\frac{V_{\\text{sphere}}}{V_{\\text{cube}}} = \\frac{\\frac{4}{3}\\pi r^3}{a^3} = \\frac{4}{3}\\pi \\cdot \\frac{3}{2\\pi}\\sqrt{\\frac{3}{2\\pi}}$$",
              en: "Ratio of volumes: $$\\frac{V_{\\text{sphere}}}{V_{\\text{cube}}} = \\frac{\\frac{4}{3}\\pi r^3}{a^3} = \\frac{4}{3}\\pi \\left(\\frac{r}{a}\\right)^3 = \\frac{4}{3}\\pi \\cdot \\frac{3}{2\\pi}\\sqrt{\\frac{3}{2\\pi}}$$",
            },
            {
              mr: "$$= 2\\sqrt{\\frac{3}{2\\pi}} = \\sqrt{\\frac{4 \\times 3}{2\\pi}} = \\sqrt{\\frac{6}{\\pi}} = \\frac{\\sqrt{6}}{\\sqrt{\\pi}} = \\sqrt{6} : \\sqrt{\\pi}$$",
              semi: "$$= 2\\sqrt{\\frac{3}{2\\pi}} = \\sqrt{\\frac{6}{\\pi}} = \\sqrt{6} : \\sqrt{\\pi}$$",
              en: "$$= 2\\sqrt{\\frac{3}{2\\pi}} = \\sqrt{\\frac{4 \\times 3}{2\\pi}} = \\sqrt{\\frac{6}{\\pi}} = \\frac{\\sqrt{6}}{\\sqrt{\\pi}} = \\sqrt{6} : \\sqrt{\\pi}$$",
            },
          ],
          finalAnswer: {
            mr: "गोलाचे घनफळ $:$ घनाचे घनफळ $= \\sqrt{6} : \\sqrt{\\pi}$",
            semi: "$V_{\\text{sphere}} : V_{\\text{cube}} = \\sqrt{6} : \\sqrt{\\pi}$",
            en: "Shown that **$V_{\\text{sphere}} : V_{\\text{cube}} = \\sqrt{6} : \\sqrt{\\pi}$**.",
          },
          markingScheme: {
            mr: "$4\\pi r^2 = 6a^2$ वरून $\\frac{r}{a}$: **१½ गुण** • घनफळ गुणोत्तर सूत्र व किमती: **१½ गुण** • सरळरूप $\\sqrt{6}:\\sqrt{\\pi}$: **१ गुण**.",
            semi: "Finding $\\frac{r}{a}$: **1½ Marks** • Volume ratio substitution: **1½ Marks** • Final simplification: **1 Mark**.",
            en: "1½ Marks for $\\frac{r}{a} = \\sqrt{\\frac{3}{2\\pi}}$ • 1½ Marks for volume ratio • 1 Mark for simplifying to $\\sqrt{6}:\\sqrt{\\pi}$.",
          },
        },
        {
          id: "2026-geo-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle ABC$ मध्ये, $A\\text{-}X\\text{-}B$ आणि $A\\text{-}Y\\text{-}C$ असे आहेत की, रेख $XY \\parallel$ बाजू $BC$. तसेच रेख $XY$ मुळे $\\triangle ABC$ चे दोन समान क्षेत्रफळात विभाजन होते, तर $\\frac{BX}{AB}$ काढा.",
            semi: "$\\triangle ABC$ मध्ये $A\\text{-}X\\text{-}B$ व $A\\text{-}Y\\text{-}C$, आणि seg $XY \\parallel$ side $BC$. जर seg $XY$ ने $\\triangle ABC$ चे दोन समान क्षेत्रफळात विभाजन केले, तर $\\frac{BX}{AB}$ काढा.",
            en: "In $\\triangle ABC$, $A\\text{-}X\\text{-}B$ and $A\\text{-}Y\\text{-}C$ are such that segment $XY \\parallel$ side $BC$. Segment $XY$ divides $\\triangle ABC$ into two equal areas, then find $\\frac{BX}{AB}$.",
          },
          answerChecks: [
            {
              label: { mr: "$\\frac{BX}{AB} =$", semi: "$\\frac{BX}{AB} =$", en: "$\\frac{BX}{AB} =$" },
              accepted: ["(√2-1)/√2", "(2-√2)/2", "1-1/√2", "0.29", "0.293"],
            },
          ],
          solutionSteps: [
            {
              mr: "रेख $XY$ मुळे $\\triangle ABC$ चे समान क्षेत्रफळाचे दोन भाग $\\triangle AXY$ व $\\square XYCB$ होतात. म्हणून $A(\\triangle AXY) = A(\\square XYCB) = \\frac{1}{2} A(\\triangle ABC) \\implies \\frac{A(\\triangle AXY)}{A(\\triangle ABC)} = \\frac{1}{2}$.",
              semi: "Since $XY$ divides $\\triangle ABC$ into two equal areas, $A(\\triangle AXY) = \\frac{1}{2}A(\\triangle ABC)$, i.e. $\\frac{A(\\triangle AXY)}{A(\\triangle ABC)} = \\frac{1}{2}$.",
              en: "Since seg $XY$ divides $\\triangle ABC$ into two equal areas, $A(\\triangle AXY) = A(\\square XBCY) = \\frac{1}{2} A(\\triangle ABC)$, so $\\frac{A(\\triangle AXY)}{A(\\triangle ABC)} = \\frac{1}{2}$.",
            },
            {
              mr: "रेख $XY \\parallel$ बाजू $BC$ असल्यामुळे $\\angle AXY \\cong \\angle ABC$ (संगत कोन) व $\\angle A$ सामाईक कोन. म्हणून कोको कसोटीने $\\triangle AXY \\sim \\triangle ABC$.",
              semi: "Since $XY \\parallel BC$, $\\triangle AXY \\sim \\triangle ABC$ by $AA$ test of similarity.",
              en: "Since $XY \\parallel BC$, $\\angle AXY \\cong \\angle ABC$ (corresponding angles) and $\\angle A$ is common, so $\\triangle AXY \\sim \\triangle ABC$ ($AA$ test).",
            },
            {
              mr: "समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयानुसार: $$\\frac{A(\\triangle AXY)}{A(\\triangle ABC)} = \\frac{AX^2}{AB^2} \\implies \\frac{1}{2} = \\frac{AX^2}{AB^2} \\implies \\frac{AX}{AB} = \\frac{1}{\\sqrt{2}}$$",
              semi: "By theorem on areas of similar triangles: $$\\frac{AX^2}{AB^2} = \\frac{1}{2} \\implies \\frac{AX}{AB} = \\frac{1}{\\sqrt{2}}$$",
              en: "By theorem on areas of similar triangles: $$\\frac{A(\\triangle AXY)}{A(\\triangle ABC)} = \\frac{AX^2}{AB^2} \\implies \\frac{1}{2} = \\frac{AX^2}{AB^2} \\implies \\frac{AX}{AB} = \\frac{1}{\\sqrt{2}}$$",
            },
            {
              mr: "आता $A\\text{-}X\\text{-}B$ वरून $BX = AB - AX$: $$\\frac{BX}{AB} = \\frac{AB - AX}{AB} = 1 - \\frac{AX}{AB} = 1 - \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2} - 1}{\\sqrt{2}}$$",
              semi: "$$\\frac{BX}{AB} = 1 - \\frac{AX}{AB} = 1 - \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2} - 1}{\\sqrt{2}}$$",
              en: "Since $A\\text{-}X\\text{-}B$, $BX = AB - AX$. Dividing by $AB$: $$\\frac{BX}{AB} = 1 - \\frac{AX}{AB} = 1 - \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2} - 1}{\\sqrt{2}}$$",
            },
          ],
          finalAnswer: {
            mr: "$\\frac{BX}{AB} = \\frac{\\sqrt{2} - 1}{\\sqrt{2}}$ (किंवा $\\frac{2 - \\sqrt{2}}{2}$)",
            semi: "$\\frac{BX}{AB} = \\frac{\\sqrt{2} - 1}{\\sqrt{2}}$",
            en: "**$\\frac{BX}{AB} = \\frac{\\sqrt{2} - 1}{\\sqrt{2}}$** (or $\\frac{2 - \\sqrt{2}}{2}$).",
          },
          markingScheme: {
            mr: "$\\frac{A(\\triangle AXY)}{A(\\triangle ABC)} = \\frac{1}{2}$: **१ गुण** • $\\triangle AXY \\sim \\triangle ABC$: **१ गुण** • $\\frac{AX}{AB} = \\frac{1}{\\sqrt{2}}$: **१ गुण** • $\\frac{BX}{AB} = \\frac{\\sqrt{2}-1}{\\sqrt{2}}$: **१ गुण**.",
            semi: "Area ratio $\\frac{1}{2}$: **1 Mark** • Similarity: **1 Mark** • $\\frac{AX}{AB} = \\frac{1}{\\sqrt{2}}$: **1 Mark** • $\\frac{BX}{AB}$: **1 Mark**.",
            en: "1 Mark for area ratio $\\frac{1}{2}$ • 1 Mark for AA similarity • 1 Mark for $\\frac{AX}{AB} = \\frac{1}{\\sqrt{2}}$ • 1 Mark for $\\frac{BX}{AB}$.",
          },
        },
      ],
    },
    {
      id: "q5",
      shortNav: "Q.5",
      title: {
        mr: "५. खालील उपप्रश्न सोडवा (कोणताही एक) :",
        semi: "5. खालील उपप्रश्न सोडवा (Solve any one creative subquestion) :",
        en: "5. Solve the following subquestions (Any one) :",
      },
      instruction: {
        mr: "२ पैकी कोणताही १ Creative प्रश्न सोडवा (३ गुण)",
        semi: "2 पैकी कोणताही 1 सोडवा (3 Marks)",
        en: "Attempt any 1 of 2 creative subquestions (3 Marks)",
      },
      totalMarks: 3,
      attemptRule: "Any 1 of 2",
      maxCountedQuestions: 1,
      questions: [
        {
          id: "2026-geo-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (Creative)",
            semi: "Ch. 3 • Circle (Creative)",
            en: "Ch. 3 • Circle (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "रेख $PQ$ ही एका वर्तुळाची जीवा असून कंस $PXQ$ हा विशालकंस व कंस $PYQ$ हा लघुकंस आहे. $\\angle POQ$ हा केंद्रीय कोन आहे :",
            semi: "Seg $PQ$ ही वर्तुळाची chord असून arc $PXQ$ हा major arc व arc $PYQ$ हा minor arc आहे. $\\angle POQ$ हा central angle आहे :",
            en: "Seg $PQ$ is a chord of a circle. Arc $PXQ$ is a major arc, and arc $PYQ$ is a minor arc. $\\angle POQ$ is the central angle of the circle :",
          },
          subPrompts: [
            {
              label: "1.",
              text: {
                mr: "दिलेल्या माहितीवरून आकृती काढा.",
                semi: "दिलेल्या माहितीवरून आकृती काढा (Draw the figure).",
                en: "Draw the figure from the given information.",
              },
            },
            {
              label: "2.",
              text: {
                mr: "$\\angle PXQ$ व $\\angle PYQ$ यांची मापे मोजा आणि $\\angle PXQ$ व $\\angle PYQ$ यांच्या मापांची बेरीज करा.",
                semi: "$\\angle PXQ$ व $\\angle PYQ$ यांची मापे काढून $m\\angle PXQ + m\\angle PYQ$ काढा.",
                en: "Find the measure of $\\angle PXQ$, $\\angle PYQ$, and add $m\\angle PXQ$ and $m\\angle PYQ$.",
              },
            },
            {
              label: "3.",
              text: {
                mr: "$\\angle POQ$ चे माप काढा. $\\angle PXQ$ व $\\angle POQ$ यांच्यामधील संबंध लिहा.",
                semi: "$\\angle POQ$ चे माप काढा आणि $\\angle PXQ$ व $\\angle POQ$ मधील relation लिहा.",
                en: "Find the measure of $\\angle POQ$. Write the relation between $\\angle PXQ$ and $\\angle POQ$.",
              },
            },
          ],
          answerChecks: [
            {
              label: {
                mr: "$m\\angle PXQ + m\\angle PYQ$ (°)",
                semi: "$m\\angle PXQ + m\\angle PYQ$ (°)",
                en: "$m\\angle PXQ + m\\angle PYQ$ (°)",
              },
              accepted: ["180", "180°", "180deg"],
            },
          ],
          solutionDiagram: "2026-geo-q5-1-circle-sol",
          solutionSteps: [
            {
              mr: "**(1) आकृती :** केंद्र $O$ असलेले वर्तुळ, जीवा $PQ$, विशालकंस $PXQ$ वर बिंदू $X$ व लघुकंस $PYQ$ वर बिंदू $Y$ घेऊन रेख $OP, OQ, XP, XQ, YP, YQ$ काढा.",
              semi: "**(1) Figure :** Circle with centre $O$, chord $PQ$, point $X$ on major arc $PXQ$, point $Y$ on minor arc $PYQ$; join $OP, OQ, XP, XQ, YP, YQ$.",
              en: "**(1) Figure :** Draw a circle with centre $O$, chord $PQ$, point $X$ on major arc $PXQ$ and point $Y$ on minor arc $PYQ$, forming central angle $\\angle POQ$ and inscribed angles $\\angle PXQ$, $\\angle PYQ$.",
            },
            {
              mr: "**(2) कोनांची बेरीज :** चक्रीय चौकोन $PXQY$ मध्ये $\\angle PXQ$ व $\\angle PYQ$ हे संमुख कोन आहेत (तसेच ते मिळून संपूर्ण $360^\\circ$ कंस आंतरखंडित करतात). म्हणून **कोणत्याही मापासाठी** $m\\angle PXQ + m\\angle PYQ = 180^\\circ$. *(उदा. जर तुम्ही केंद्रीय कोन $m\\angle POQ = 120^\\circ$ घेतला, तर $m\\angle PXQ = 60^\\circ$ आणि $m\\angle PYQ = 120^\\circ$ येतात, ज्यांची बेरीज $60^\\circ + 120^\\circ = 180^\\circ$ होते.)*",
              semi: "**(2) Sum :** $PXQY$ is a cyclic quadrilateral, so $m\\angle PXQ + m\\angle PYQ = 180^\\circ$ (for example, if drawn with $m\\angle POQ = 120^\\circ$, then $m\\angle PXQ = 60^\\circ, m\\angle PYQ = 120^\\circ$, sum $= 180^\\circ$).",
              en: "**(2) Sum :** Points $P, X, Q, Y$ form cyclic quadrilateral $PXQY$, so opposite angles are supplementary: **$m\\angle PXQ + m\\angle PYQ = 180^\\circ$**. *(For a concrete drawing where central angle $m\\angle POQ = 120^\\circ$, $m\\angle PXQ = 60^\\circ$ and $m\\angle PYQ = 120^\\circ$, giving $60^\\circ + 120^\\circ = 180^\\circ$.)*",
            },
            {
              mr: "**(3) संबंध :** केंद्रीय कोनाचे माप आंतरखंडित कंसाइतके व अंतर्लिखित कोनाचे माप त्याच्या निम्मे असते, म्हणून **$m\\angle POQ = 2 \\times m\\angle PXQ$** (किंवा $m\\angle PXQ = \\frac{1}{2} m\\angle POQ$).",
              semi: "**(3) Relation :** **$m\\angle POQ = 2 \\times m\\angle PXQ$** (central angle is twice the inscribed angle intercepting the same minor arc $PYQ$).",
              en: "**(3) Relation :** By the inscribed angle theorem, **$m\\angle POQ = 2 \\times m\\angle PXQ$** (or $m\\angle PXQ = \\frac{1}{2} m\\angle POQ$).",
            },
          ],
          finalAnswer: {
            mr: "(1) आकृती • (2) $m\\angle PXQ + m\\angle PYQ = 180^\\circ$ • (3) $m\\angle POQ = 2 \\times m\\angle PXQ$",
            semi: "(1) Figure • (2) $m\\angle PXQ + m\\angle PYQ = 180^\\circ$ • (3) $m\\angle POQ = 2 \\times m\\angle PXQ$",
            en: "(1) Labeled circle figure • (2) **$m\\angle PXQ + m\\angle PYQ = 180^\\circ$** • (3) **$m\\angle POQ = 2\\,m\\angle PXQ$**.",
          },
          markingScheme: {
            mr: "(1) अचूक आकृती: **१ गुण** • (2) मोजलेली मापे व बेरीज $180^\\circ$: **१ गुण** • (3) $m\\angle POQ = 2\\,m\\angle PXQ$ संबंध: **१ गुण**.",
            semi: "(1) Figure: **1 Mark** • (2) Sum $180^\\circ$: **1 Mark** • (3) $m\\angle POQ$ & relation: **1 Mark**.",
            en: "1 Mark for figure • 1 Mark for measures & $180^\\circ$ sum • 1 Mark for $m\\angle POQ$ and $m\\angle POQ = 2\\,m\\angle PXQ$.",
          },
        },
        {
          id: "2026-geo-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती (Creative)",
            semi: "Ch. 6 • Trigonometry (Creative)",
            en: "Ch. 6 • Trigonometry (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "दोन गरुड जमिनीपासून $10\\sqrt{3}$ मीटर उंचीवर आकाशात उडत आहेत. एका ठिकाणी जमिनीवर थांबलेला मुलगा त्या गरुडांकडे पाहत असताना अनुक्रमे $60^\\circ$ व $30^\\circ$ मापाचे उन्नत कोन तयार होतात, तर त्या दोन गरुडांमधील अंतर काढा.",
            semi: "दोन eagles जमिनीपासून $10\\sqrt{3}\\text{ m}$ उंचीवर उडत आहेत. जमिनीवरील एका मुलापासून अनुक्रमे $60^\\circ$ व $30^\\circ$ elevation angles तयार होतात, तर त्या दोन गरुडांमधील अंतर काढा.",
            en: "Two eagles are flying in the sky at a height of $10\\sqrt{3}\\text{ m}$ above the ground. A boy standing at a point on the ground looks towards the eagles, making angles of elevation of $60^\\circ$ and $30^\\circ$ respectively. Find the distance between these two eagles.",
          },
          answerChecks: [
            {
              label: { mr: "गरुडांमधील अंतर (मी)", semi: "Distance between eagles (m)", en: "Distance between eagles (m)" },
              accepted: ["20", "40", "20or40", "20,40", "40or20", "40,20", "20m", "40m"],
            },
          ],
          solutionDiagram: "2026-geo-q5-2-eagles-sol",
          solutionSteps: [
            {
              mr: "समजा मुलगा बिंदू $B$ येथे उभा आहे. गरुड $E_1$ व $E_2$ यांची जमिनीपासूनची उंची $h = 10\\sqrt{3}$ मी समान आहे. त्यांच्या खालील जमिनीवरील लंबबिंदूंचे $B$ पासूनचे क्षितिजसमांतर अंतर $x_1$ व $x_2$ मानू.",
              semi: "Let the boy be at $B$, and both eagles $E_1, E_2$ fly at height $h = 10\\sqrt{3}\\text{ m}$. Let their horizontal distances from $B$ be $x_1$ and $x_2$.",
              en: "Let the boy stand at $B$, and eagles $E_1, E_2$ be at height $h = 10\\sqrt{3}\\text{ m}$. Let horizontal distances of their vertical projections from $B$ be $x_1$ and $x_2$.",
            },
            {
              mr: "पहिले काटकोन त्रिकोण ($60^\\circ$): $$\\tan 60^\\circ = \\frac{10\\sqrt{3}}{x_1} \\implies \\sqrt{3} = \\frac{10\\sqrt{3}}{x_1} \\implies x_1 = 10\\text{ मी}$$",
              semi: "For $60^\\circ$: $$\\tan 60^\\circ = \\frac{10\\sqrt{3}}{x_1} \\implies x_1 = 10\\text{ m}$$",
              en: "For angle of elevation $60^\\circ$: $$\\tan 60^\\circ = \\frac{10\\sqrt{3}}{x_1} \\implies \\sqrt{3} = \\frac{10\\sqrt{3}}{x_1} \\implies x_1 = 10\\text{ m}$$",
            },
            {
              mr: "दुसरे काटकोन त्रिकोण ($30^\\circ$): $$\\tan 30^\\circ = \\frac{10\\sqrt{3}}{x_2} \\implies \\frac{1}{\\sqrt{3}} = \\frac{10\\sqrt{3}}{x_2} \\implies x_2 = 10 \\times 3 = 30\\text{ मी}$$",
              semi: "For $30^\\circ$: $$\\tan 30^\\circ = \\frac{10\\sqrt{3}}{x_2} \\implies x_2 = 30\\text{ m}$$",
              en: "For angle of elevation $30^\\circ$: $$\\tan 30^\\circ = \\frac{10\\sqrt{3}}{x_2} \\implies \\frac{1}{\\sqrt{3}} = \\frac{10\\sqrt{3}}{x_2} \\implies x_2 = 30\\text{ m}$$",
            },
            {
              mr: "**स्थिती १ (दोन्ही गरुड मुलाच्या एकाच बाजूला असल्यास) :** अंतर $= x_2 - x_1 = 30 - 10 = 20$ मी. **स्थिती २ (दोन्ही गरुड मुलाच्या विरुद्ध बाजूंना असल्यास) :** अंतर $= x_1 + x_2 = 10 + 30 = 40$ मी.",
              semi: "**Case 1 (Same side of boy) :** $30 - 10 = 20\\text{ m}$. **Case 2 (Opposite sides of boy) :** $10 + 30 = 40\\text{ m}$.",
              en: "**Case 1 (Both eagles on the same side of the boy) :** Distance $= 30 - 10 = 20\\text{ m}$. **Case 2 (Eagles on opposite sides of the boy) :** Distance $= 10 + 30 = 40\\text{ m}$.",
            },
          ],
          finalAnswer: {
            mr: "दोन्ही गरुडांमधील अंतर **$20$ मीटर** (एकाच बाजूला) किंवा **$40$ मीटर** (विरुद्ध बाजूंना) असेल.",
            semi: "Distance between the two eagles is **$20\\text{ m}$** (same side) or **$40\\text{ m}$** (opposite sides).",
            en: "The distance between the two eagles is **$20\\text{ m}$** (same side) or **$40\\text{ m}$** (opposite sides).",
          },
          markingScheme: {
            mr: "आकृती: **½ गुण** • $x_1 = 10$ मी व $x_2 = 30$ मी: **१½ गुण** • अंतर $20$ मी / $40$ मी: **१ गुण**.",
            semi: "Diagram: **½ Mark** • $x_1 = 10, x_2 = 30$: **1½ Marks** • Distance $20\\text{ m}$ / $40\\text{ m}$: **1 Mark**.",
            en: "½ Mark for diagram • 1½ Marks for $x_1 = 10\\text{ m}$ and $x_2 = 30\\text{ m}$ • 1 Mark for $20\\text{ m}$ / $40\\text{ m}$ distance.",
          },
        },
      ],
    },
  ],
};
