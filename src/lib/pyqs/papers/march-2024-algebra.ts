import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2024_ALGEBRA: PyqPaper = {
  id: "2024-march-algebra",
  year: 2024,
  session: {
    mr: "मार्च २०२४",
    semi: "March 2024",
    en: "March 2024",
  },
  examDate: "13 March 2024",
  subject: "algebra",
  paperCode: "Code (71) • N 619 (E) / N 620 (M)",
  durationMinutes: 120,
  maxMarks: 40,
  totalPages: 11,
  highlights: {
    mr: "संपूर्ण ४० गुण • N 620 अधिकृत पेपर + कृती व आलेख",
    semi: "40 Marks • Official N 619/620 + Activities & HOTS",
    en: "40 Marks • Official N 619 + Activities, HOTS & Pie Graph",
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
  ],
  sections: [
    {
      id: "q1a",
      shortNav: "Q.1(A)",
      title: {
        mr: "१. (A) दिलेल्या पर्यायांपैकी योग्य पर्याय निवडा :",
        semi: "1. (A) दिलेल्या पर्यायांपैकी योग्य पर्याय निवडा (Choose the correct alternative) :",
        en: "1. (A) Choose the correct alternative from given :",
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
          id: "2024-alg-1a-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "mcq",
          prompt: {
            mr: "$kx^2 - 7x + 12 = 0$ या वर्गसमीकरणाचे एक मूळ $3$ आहे, तर $k = \\ldots\\ldots\\ldots$",
            semi: "जर $kx^2 - 7x + 12 = 0$ या quadratic equation चे एक root $3$ असेल, तर $k = \\ldots\\ldots\\ldots$",
            en: "If $3$ is one of the root of the quadratic equation $kx^2 - 7x + 12 = 0$, then $k = \\ldots\\ldots\\ldots$",
          },
          options: [
            { label: "A", text: { mr: "$1$", semi: "$1$", en: "$1$" } },
            { label: "B", text: { mr: "$-1$", semi: "$-1$", en: "$-1$" } },
            { label: "C", text: { mr: "$3$", semi: "$3$", en: "$3$" } },
            { label: "D", text: { mr: "$-3$", semi: "$-3$", en: "$-3$" } },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "दिलेल्या वर्गसमीकरणात $x = 3$ ठेवून:",
              semi: "दिलेल्या equation मध्ये $x = 3$ ठेवून:",
              en: "Substitute $x = 3$ in $kx^2 - 7x + 12 = 0$:",
            },
            {
              mr: "$$k(3)^2 - 7(3) + 12 = 0$$",
              semi: "$$k(3)^2 - 7(3) + 12 = 0$$",
              en: "$$k(3)^2 - 7(3) + 12 = 0$$",
            },
            {
              mr: "$$9k - 21 + 12 = 0 \\implies 9k - 9 = 0 \\implies 9k = 9 \\implies k = 1$$",
              semi: "$$9k - 21 + 12 = 0 \\implies 9k - 9 = 0 \\implies 9k = 9 \\implies k = 1$$",
              en: "$$9k - 21 + 12 = 0 \\implies 9k - 9 = 0 \\implies 9k = 9 \\implies k = 1$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(A) $1$**",
            semi: "पर्याय **(A) $1$**",
            en: "Option **(A) $1$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(A)** लिहिल्यास थेट **१ गुण** (बोर्ड नियमानुसार केवळ पर्याय अक्षर लिहिणे आवश्यक आहे).",
            semi: "अचूक option **(A)** लिहिल्यास **1 Mark** मिळतो.",
            en: "1 Mark for writing the correct option alphabet **(A)**.",
          },
        },
        {
          id: "2024-alg-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "mcq",
          prompt: {
            mr: "$x + 2y = 4$ चा आलेख काढण्यासाठी $y = 1$ असतांना $x$ ची किंमत किती ?",
            semi: "$x + 2y = 4$ चा graph काढण्यासाठी $y = 1$ असतांना $x$ ची value किती ?",
            en: "To draw the graph of $x + 2y = 4$, find $x$ when $y = 1$ :",
          },
          options: [
            { label: "A", text: { mr: "$1$", semi: "$1$", en: "$1$" } },
            { label: "B", text: { mr: "$2$", semi: "$2$", en: "$2$" } },
            { label: "C", text: { mr: "$-2$", semi: "$-2$", en: "$-2$" } },
            { label: "D", text: { mr: "$6$", semi: "$6$", en: "$6$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "समीकरण $x + 2y = 4$ मध्ये $y = 1$ ठेवून:",
              semi: "$x + 2y = 4$ मध्ये $y = 1$ ठेवून:",
              en: "Putting $y = 1$ in $x + 2y = 4$:",
            },
            {
              mr: "$$x + 2(1) = 4 \\implies x + 2 = 4 \\implies x = 4 - 2 = 2$$",
              semi: "$$x + 2(1) = 4 \\implies x + 2 = 4 \\implies x = 4 - 2 = 2$$",
              en: "$$x + 2(1) = 4 \\implies x + 2 = 4 \\implies x = 4 - 2 = 2$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $2$**",
            semi: "पर्याय **(B) $2$**",
            en: "Option **(B) $2$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
          },
        },
        {
          id: "2024-alg-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "mcq",
          prompt: {
            mr: "दिलेल्या अंकगणिती श्रेढीचे $t_7 = 4$ व $d = -4$, तर $a = \\ldots\\ldots\\ldots$",
            semi: "एका A.P. साठी $t_7 = 4$ आणि $d = -4$, तर $a = \\ldots\\ldots\\ldots$",
            en: "For an A.P., $t_7 = 4$, $d = -4$, then $a = \\ldots\\ldots\\ldots$",
          },
          options: [
            { label: "A", text: { mr: "$6$", semi: "$6$", en: "$6$" } },
            { label: "B", text: { mr: "$7$", semi: "$7$", en: "$7$" } },
            { label: "C", text: { mr: "$20$", semi: "$20$", en: "$20$" } },
            { label: "D", text: { mr: "$28$", semi: "$28$", en: "$28$" } },
          ],
          correctOption: "D",
          solutionSteps: [
            {
              mr: "$n$ व्या पदाचे सूत्र: $t_n = a + (n - 1)d$",
              semi: "Formula: $t_n = a + (n - 1)d$",
              en: "Using $t_n = a + (n - 1)d$ for $n = 7$:",
            },
            {
              mr: "$$t_7 = a + (7 - 1)(-4) \\implies 4 = a + 6(-4)$$",
              semi: "$$t_7 = a + 6d \\implies 4 = a + 6(-4)$$",
              en: "$$4 = a + 6(-4)$$",
            },
            {
              mr: "$$4 = a - 24 \\implies a = 4 + 24 = 28$$",
              semi: "$$4 = a - 24 \\implies a = 4 + 24 = 28$$",
              en: "$$4 = a - 24 \\implies a = 4 + 24 = 28$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(D) $28$**",
            semi: "पर्याय **(D) $28$**",
            en: "Option **(D) $28$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(D)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(D)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(D)**.",
          },
        },
        {
          id: "2024-alg-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "mcq",
          prompt: {
            mr: "GSTIN मध्ये एकूण $\\ldots\\ldots\\ldots$ अंकाक्षरे असतात.",
            semi: "GSTIN च्या format मध्ये एकूण $\\ldots\\ldots\\ldots$ alpha-numerals असतात.",
            en: "In the format of GSTIN, there are $\\ldots\\ldots\\ldots$ alpha-numerals.",
          },
          options: [
            { label: "A", text: { mr: "$9$", semi: "$9$", en: "$9$" } },
            { label: "B", text: { mr: "$10$", semi: "$10$", en: "$10$" } },
            { label: "C", text: { mr: "$15$", semi: "$15$", en: "$15$" } },
            { label: "D", text: { mr: "$16$", semi: "$16$", en: "$16$" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "GSTIN (Goods and Services Tax Identification Number) हा **१५** अंकाक्षरी (2 राज्य कोड + 10 PAN + 1 entity + 1 'Z' + 1 check digit) असतो.",
              semi: "GSTIN मध्ये एकूण **15 alpha-numerals** असतात (2-digit State Code + 10-digit PAN + 3 characters).",
              en: "GSTIN has **15 alpha-numerals** in total (2-digit state code + 10-digit PAN + 3 remaining digits/characters).",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $15$**",
            semi: "पर्याय **(C) $15$**",
            en: "Option **(C) $15$**",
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
          id: "2024-alg-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "जर $17x + 15y = 11$ आणि $15x + 17y = 21$, तर $x - y$ ची किंमत काढा.",
            semi: "जर $17x + 15y = 11$ आणि $15x + 17y = 21$, तर $x - y$ ची value काढा.",
            en: "If $17x + 15y = 11$ and $15x + 17y = 21$, then find the value of $x - y$.",
          },
          answerChecks: [
            {
              label: { mr: "$x - y =$", semi: "$x - y =$", en: "$x - y =$" },
              accepted: ["-5"],
              placeholder: "-5",
            },
          ],
          solutionSteps: [
            {
              mr: "समजा $17x + 15y = 11 \\quad \\text{--- (I)}$ आणि $15x + 17y = 21 \\quad \\text{--- (II)}$",
              semi: "समजा $17x + 15y = 11 \\quad \\text{--- (I)}$ आणि $15x + 17y = 21 \\quad \\text{--- (II)}$",
              en: "Let $17x + 15y = 11 \\quad \\text{--- (I)}$ and $15x + 17y = 21 \\quad \\text{--- (II)}$",
            },
            {
              mr: "समीकरण (I) मधून समीकरण (II) वजा करून:",
              semi: "Equation (I) मधून Equation (II) वजा करून:",
              en: "Subtracting equation (II) from equation (I):",
            },
            {
              mr: "$$(17x + 15y) - (15x + 17y) = 11 - 21$$",
              semi: "$$(17x + 15y) - (15x + 17y) = 11 - 21$$",
              en: "$$(17x + 15y) - (15x + 17y) = 11 - 21$$",
            },
            {
              mr: "$$2x - 2y = -10$$",
              semi: "$$2x - 2y = -10$$",
              en: "$$2x - 2y = -10$$",
            },
            {
              mr: "दोन्ही बाजूंना $2$ ने भागून: $$x - y = -5$$",
              semi: "दोन्ही sides ला $2$ ने divide करून: $$x - y = -5$$",
              en: "Dividing both sides by $2$: $$x - y = -5$$",
            },
          ],
          finalAnswer: {
            mr: "$x - y = -5$",
            semi: "$x - y = -5$",
            en: "$x - y = -5$",
          },
          markingScheme: {
            mr: "वजाबाकीची पायरी ($2x - 2y = -10$): **½ गुण** • अंतिम उत्तर ($x - y = -5$): **½ गुण**.",
            semi: "Subtraction step: **½ Mark** • Final answer $x - y = -5$: **½ Mark**.",
            en: "½ Mark for subtraction step ($2x - 2y = -10$) • ½ Mark for final answer ($x - y = -5$).",
          },
        },
        {
          id: "2024-alg-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "solve",
          prompt: {
            mr: "$t_n = 3n - 2$ या क्रमिकेचे पहिले पद काढा.",
            semi: "$t_n = 3n - 2$ या sequence चे पहिले पद ($t_1$) काढा.",
            en: "Find first term of the sequence $t_n = 3n - 2$.",
          },
          answerChecks: [
            {
              label: { mr: "पहिले पद ($t_1$) $=$", semi: "$t_1 =$", en: "$t_1 =$" },
              accepted: ["1"],
              placeholder: "1",
            },
          ],
          solutionSteps: [
            {
              mr: "पहिले पद काढण्यासाठी $t_n = 3n - 2$ मध्ये $n = 1$ ठेवून:",
              semi: "पहिले पद काढण्यासाठी $n = 1$ ठेवून:",
              en: "Substitute $n = 1$ in $t_n = 3n - 2$:",
            },
            {
              mr: "$$t_1 = 3(1) - 2 = 3 - 2 = 1$$",
              semi: "$$t_1 = 3(1) - 2 = 3 - 2 = 1$$",
              en: "$$t_1 = 3(1) - 2 = 3 - 2 = 1$$",
            },
          ],
          finalAnswer: {
            mr: "क्रमिकेचे पहिले पद $= 1$",
            semi: "First term ($t_1$) $= 1$",
            en: "First term of the sequence $= 1$",
          },
          markingScheme: {
            mr: "$n = 1$ किंमत ठेवणे: **½ गुण** • अंतिम उत्तर $t_1 = 1$: **½ गुण**.",
            semi: "Substituting $n = 1$: **½ Mark** • Answer $1$: **½ Mark**.",
            en: "½ Mark for substituting $n = 1$ • ½ Mark for $t_1 = 1$.",
          },
        },
        {
          id: "2024-alg-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "solve",
          prompt: {
            mr: "$100$ रुपये दर्शनी किंमतीच्या शेअरचा बाजारभाव $150$ रुपये आहे. जर दलालीचा दर $2\\%$ असेल, तर एका शेअरच्या दलालीची रक्कम काढा.",
            semi: "एका शेअरची Face Value $₹\\,100$ आणि Market Value $₹\\,150$ आहे. Brokerage rate $2\\%$ असेल, तर एका शेअरवरील दलाली (brokerage) काढा.",
            en: "If the face value of a share is ₹ $100$ and market value is ₹ $150$. If rate of brokerage is $2\\%$, find brokerage paid on one share.",
          },
          answerChecks: [
            {
              label: { mr: "दलाली (₹)", semi: "Brokerage (₹)", en: "Brokerage (₹)" },
              accepted: ["3", "3.00"],
              placeholder: "3",
            },
          ],
          solutionSteps: [
            {
              mr: "दिलेले: दर्शनी किंमत (FV) $= ₹\\,100$, बाजारभाव (MV) $= ₹\\,150$, दलाली दर $= 2\\%$",
              semi: "Given: $\\text{FV} = ₹\\,100$, $\\text{MV} = ₹\\,150$, $\\text{Rate of brokerage} = 2\\%$",
              en: "Given: $\\text{FV} = ₹\\,100$, $\\text{MV} = ₹\\,150$, $\\text{Brokerage rate} = 2\\%$",
            },
            {
              mr: "दलाली नेहमी **बाजारभावावर (MV)** मोजली जाते:",
              semi: "Brokerage नेहमी **Market Value (MV)** वर काढतात:",
              en: "Brokerage is always calculated on the Market Value (MV):",
            },
            {
              mr: "$$\\text{दलाली} = \\text{MV} \\times \\frac{2}{100} = 150 \\times \\frac{2}{100} = \\frac{300}{100} = ₹\\,3$$",
              semi: "$$\\text{Brokerage} = 150 \\times \\frac{2}{100} = ₹\\,3$$",
              en: "$$\\text{Brokerage} = 150 \\times \\frac{2}{100} = ₹\\,3$$",
            },
          ],
          finalAnswer: {
            mr: "एका शेअरवरील दलालीची रक्कम **₹ ३**",
            semi: "एका शेअरवरील दलाली $= ₹\\,3$",
            en: "Brokerage paid on one share is **₹ 3**",
          },
          markingScheme: {
            mr: "सूत्र व MV वर गणना ($150 \\times \\frac{2}{100}$): **½ गुण** • अंतिम उत्तर $₹\\,3$: **½ गुण**.",
            semi: "Calculation on MV: **½ Mark** • Answer $₹\\,3$: **½ Mark**.",
            en: "½ Mark for calculation on MV • ½ Mark for ₹ 3.",
          },
        },
        {
          id: "2024-alg-1b-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "$2, 3, 5$ या अंकांची पुनरावृत्ती न करता दोन अंकी संख्या तयार करण्याचा नमुना अवकाश लिहा.",
            semi: "$2, 3, 5$ या digits ची पुनरावृत्ती न करता two-digit numbers तयार करण्याचा sample space ($S$) लिहा.",
            en: "Two digit numbers are formed using digits $2, 3$ and $5$ without repeating a digit. Write the sample space.",
          },
          solutionSteps: [
            {
              mr: "दिलेले अंक: $2, 3, 5$ (पुनरावृत्ती न करता दोन अंकी संख्या):",
              semi: "दिलेले अंक $2, 3, 5$ वापरून repetition शिवाय संख्या:",
              en: "Forming 2-digit numbers from $2, 3, 5$ without repetition:",
            },
            {
              mr: "$$S = \\{23,\\ 25,\\ 32,\\ 35,\\ 52,\\ 53\\}$$",
              semi: "$$S = \\{23,\\ 25,\\ 32,\\ 35,\\ 52,\\ 53\\}$$",
              en: "$$S = \\{23,\\ 25,\\ 32,\\ 35,\\ 52,\\ 53\\}$$",
            },
          ],
          finalAnswer: {
            mr: "$S = \\{23, 25, 32, 35, 52, 53\\}$",
            semi: "$S = \\{23, 25, 32, 35, 52, 53\\}$",
            en: "$S = \\{23, 25, 32, 35, 52, 53\\}$",
          },
          markingScheme: {
            mr: "सर्व ६ अचूक संख्या संच स्वरूपात लिहिल्यास **१ गुण** ($22, 33, 55$ लिहू नयेत).",
            semi: "सर्व 6 अचूक संख्या $\\{23, 25, 32, 35, 52, 53\\}$ साठी **1 Mark**.",
            en: "1 Mark for writing the complete correct sample space set with all 6 numbers.",
          },
        },
      ],
    },
    {
      id: "q2a",
      shortNav: "Q.2(A)",
      title: {
        mr: "२. (A) खालीलपैकी कोणत्याही दोन कृती पूर्ण करून लिहा :",
        semi: "2. (A) कोणत्याही दोन कृती पूर्ण करून लिहा (Complete any TWO activities) :",
        en: "2. (A) Complete the following activities and rewrite it (any two) :",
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
          id: "2024-alg-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "activity",
          prompt: {
            mr: "जर $(0, 2)$ ही $2x + 3y = k$ या समीकरणाची उकल असेल, तर $k$ ची किंमत काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "जर $(0, 2)$ ही $2x + 3y = k$ या समीकरणाची solution असेल, तर $k$ काढण्यासाठी कृती पूर्ण करा :",
            en: "If $(0, 2)$ is the solution of $2x + 3y = k$, then to find the value of $k$, complete the following activity :",
          },
          activityIntro: {
            mr: "$(0, 2)$ ही $2x + 3y = k$ या समीकरणाची उकल आहे.",
            semi: "$(0, 2)$ ही $2x + 3y = k$ या समीकरणाची solution आहे.",
            en: "$(0, 2)$ is the solution of the equation $2x + 3y = k$.",
          },
          activityLines: [
            {
              template: {
                mr: "$\\therefore \\ x =$ [[box:0]] आणि $y =$ [[box:1]] या किंमती दिलेल्या समीकरणात ठेवून.",
                semi: "Put $x =$ [[box:0]] आणि $y =$ [[box:1]] दिलेल्या समीकरणात ठेवून;",
                en: "Put $x =$ [[box:0]] and $y =$ [[box:1]] in the given equation;",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ 2 \\times$ [[box:2]] $+ 3 \\times 2 = k$",
                semi: "$\\therefore \\ 2 \\times$ [[box:2]] $+ 3 \\times 2 = k$",
                en: "$\\therefore \\ 2 \\times$ [[box:2]] $+ 3 \\times 2 = k$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ 0 + 6 = k$",
                semi: "$\\therefore \\ 0 + 6 = k$",
                en: "$\\therefore \\ 0 + 6 = k$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ k =$ [[box:3]]",
                semi: "$\\therefore \\ k =$ [[box:3]]",
                en: "$\\therefore \\ k =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$0$", semi: "$0$", en: "$0$" },
            { mr: "$2$", semi: "$2$", en: "$2$" },
            { mr: "$0$", semi: "$0$", en: "$0$" },
            { mr: "$6$", semi: "$6$", en: "$6$" },
          ],
          activityBoxChoices: [
            [{ mr: "$2$", semi: "$2$", en: "$2$" }, { mr: "$0$", semi: "$0$", en: "$0$" }, { mr: "$-2$", semi: "$-2$", en: "$-2$" }, { mr: "$3$", semi: "$3$", en: "$3$" }],
            [{ mr: "$0$", semi: "$0$", en: "$0$" }, { mr: "$3$", semi: "$3$", en: "$3$" }, { mr: "$2$", semi: "$2$", en: "$2$" }, { mr: "$-2$", semi: "$-2$", en: "$-2$" }],
            [{ mr: "$2$", semi: "$2$", en: "$2$" }, { mr: "$3$", semi: "$3$", en: "$3$" }, { mr: "$0$", semi: "$0$", en: "$0$" }, { mr: "$6$", semi: "$6$", en: "$6$" }],
            [{ mr: "$3$", semi: "$3$", en: "$3$" }, { mr: "$6$", semi: "$6$", en: "$6$" }, { mr: "$0$", semi: "$0$", en: "$0$" }, { mr: "$-6$", semi: "$-6$", en: "$-6$" }],
          ],
          solutionSteps: [
            {
              mr: "उकल $(0, 2)$ म्हणजे $x = 0$ व $y = 2$. ही किंमत $2x + 3y = k$ मध्ये ठेवता: $2(0) + 3(2) = k \\implies 0 + 6 = k \\implies k = 6$.",
              semi: "$(0, 2)$ म्हणजे $x = 0, y = 2$. म्हणून चौकटींमध्ये अनुक्रमे $0, 2, 0, 6$ येतात.",
              en: "Since $(0, 2)$ satisfies $2x + 3y = k$, putting $x = 0$ and $y = 2$ gives $2(0) + 3(2) = 6$, so $k = 6$.",
            },
          ],
          finalAnswer: {
            mr: "रिकाम्या चौकटी: $0,\\ 2,\\ 0,\\ 6$ ($k = 6$)",
            semi: "चौकटी: $0,\\ 2,\\ 0,\\ 6$ ($k = 6$)",
            en: "Boxes: $0,\\ 2,\\ 0,\\ 6$ ($k = 6$)",
          },
          markingScheme: {
            mr: "४ रिकाम्या चौकटींपैकी प्रत्येक अचूक चौकटीस **½ गुण** ($4 \\times ½ = 2$ गुण). परीक्षेत संपूर्ण कृती पुन्हा लिहिणे गरजेचे आहे.",
            semi: "प्रत्येक बरोबर बॉक्ससाठी **½ Mark** ($4 \\times ½ = 2$ Marks).",
            en: "½ Mark for each correctly filled box ($4 \\times ½ = 2$ Marks). Always rewrite the full activity.",
          },
        },
        {
          id: "2024-alg-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "activity",
          prompt: {
            mr: "जर $2$ आणि $5$ ही वर्गसमीकरणाची मुळे आहेत, तर वर्गसमीकरण तयार करण्यासाठी खालील कृती पूर्ण करा :",
            semi: "जर $2$ आणि $5$ ही quadratic equation ची roots असतील, तर समीकरण तयार करण्यासाठी कृती पूर्ण करा :",
            en: "If $2$ and $5$ are the roots of the quadratic equation, then complete the following activity to form quadratic equation :",
          },
          activityIntro: {
            mr: "समजा $\\alpha = 2$ आणि $\\beta = 5$ ही वर्गसमीकरणाची मुळे आहेत. मिळणारे वर्गसमीकरण;",
            semi: "Let $\\alpha = 2$ आणि $\\beta = 5$ ही मुळे आहेत. मिळणारे quadratic equation:",
            en: "Let $\\alpha = 2$ and $\\beta = 5$ are the roots of the quadratic equation. Then quadratic equation is :",
          },
          activityLines: [
            {
              template: {
                mr: "$x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0$",
                semi: "$x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0$",
                en: "$x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ x^2 - (2 +$ [[box:0]] $)x +$ [[box:1]] $\\times 5 = 0$",
                semi: "$\\therefore \\ x^2 - (2 +$ [[box:0]] $)x +$ [[box:1]] $\\times 5 = 0$",
                en: "$\\therefore \\ x^2 - (2 +$ [[box:0]] $)x +$ [[box:1]] $\\times 5 = 0$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ x^2 -$ [[box:2]] $x +$ [[box:3]] $= 0$",
                semi: "$\\therefore \\ x^2 -$ [[box:2]] $x +$ [[box:3]] $= 0$",
                en: "$\\therefore \\ x^2 -$ [[box:2]] $x +$ [[box:3]] $= 0$",
              },
            },
          ],
          activityBoxes: [
            { mr: "$5$", semi: "$5$", en: "$5$" },
            { mr: "$2$", semi: "$2$", en: "$2$" },
            { mr: "$7$", semi: "$7$", en: "$7$" },
            { mr: "$10$", semi: "$10$", en: "$10$" },
          ],
          activityBoxChoices: [
            [{ mr: "$2$", semi: "$2$", en: "$2$" }, { mr: "$5$", semi: "$5$", en: "$5$" }, { mr: "$-5$", semi: "$-5$", en: "$-5$" }, { mr: "$10$", semi: "$10$", en: "$10$" }],
            [{ mr: "$5$", semi: "$5$", en: "$5$" }, { mr: "$7$", semi: "$7$", en: "$7$" }, { mr: "$2$", semi: "$2$", en: "$2$" }, { mr: "$10$", semi: "$10$", en: "$10$" }],
            [{ mr: "$-7$", semi: "$-7$", en: "$-7$" }, { mr: "$7$", semi: "$7$", en: "$7$" }, { mr: "$3$", semi: "$3$", en: "$3$" }, { mr: "$10$", semi: "$10$", en: "$10$" }],
            [{ mr: "$7$", semi: "$7$", en: "$7$" }, { mr: "$-10$", semi: "$-10$", en: "$-10$" }, { mr: "$10$", semi: "$10$", en: "$10$" }, { mr: "$25$", semi: "$25$", en: "$25$" }],
          ],
          solutionSteps: [
            {
              mr: "$\\alpha = 2, \\beta = 5$ असल्याने $\\alpha + \\beta = 2 + 5 = 7$ आणि $\\alpha\\beta = 2 \\times 5 = 10$. म्हणून $x^2 - 7x + 10 = 0$.",
              semi: "$\\alpha = 2, \\beta = 5$ ठेवून $x^2 - (2 + 5)x + 2 \\times 5 = 0 \\implies x^2 - 7x + 10 = 0$.",
              en: "Substituting $\\alpha = 2, \\beta = 5$ gives $x^2 - (2 + 5)x + 2 \\times 5 = 0 \\implies x^2 - 7x + 10 = 0$.",
            },
          ],
          finalAnswer: {
            mr: "रिकाम्या चौकटी: $5,\\ 2,\\ 7,\\ 10$ ($x^2 - 7x + 10 = 0$)",
            semi: "चौकटी: $5,\\ 2,\\ 7,\\ 10$",
            en: "Boxes: $5,\\ 2,\\ 7,\\ 10$ ($x^2 - 7x + 10 = 0$)",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2024-alg-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "activity",
          prompt: {
            mr: "दोन नाणी एकाच वेळी फेकणे. या प्रयोगाचा नमुना अवकाश व घटना $A$ व $B$ संच स्वरूपात लिहिण्यासाठी खालील कृती पूर्ण करा :\nघटना $A$ : कमीत कमी एक छाप मिळणे.\nघटना $B$ : एकही छाप न मिळणे.",
            semi: "दोन नाणी एकाच वेळी फेकली असता sample space आणि Events $A, B$ संच स्वरूपात लिहिण्यासाठी कृती पूर्ण करा :",
            en: "Two coins are tossed simultaneously. Complete the following activity to write the sample space and the given events $A$ and $B$ in the set form :\nEvent $A$ : To get at least one head.\nEvent $B$ : To get no head.",
          },
          activityIntro: {
            mr: "दोन नाणी एकाच वेळी फेकली असतांना नमुना अवकाश '$S$' आहे.",
            semi: "दोन नाणी एकाच वेळी फेकली असता sample space $S$:",
            en: "Two coins are tossed simultaneously.",
          },
          activityLines: [
            {
              template: {
                mr: "$S = \\{$ [[box:0]] $, \\text{HT}, \\text{TH},$ [[box:1]] $\\}$",
                semi: "Sample space $S = \\{$ [[box:0]] $, \\text{HT}, \\text{TH},$ [[box:1]] $\\}$",
                en: "$\\therefore$ Sample space is $S = \\{$ [[box:0]] $, \\text{HT}, \\text{TH},$ [[box:1]] $\\}$",
              },
            },
            {
              template: {
                mr: "घटना $A$ : कमीत कमी एक छाप मिळणे.",
                semi: "Event $A$ : कमीत कमी एक छाप मिळणे.",
                en: "Event $A$ : To get at least one head.",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ A = \\{$ [[box:2]] $, \\text{HT}, \\text{TH}\\}$",
                semi: "$\\therefore \\ A = \\{$ [[box:2]] $, \\text{HT}, \\text{TH}\\}$",
                en: "$\\therefore \\ A = \\{$ [[box:2]] $, \\text{HT}, \\text{TH}\\}$",
              },
            },
            {
              template: {
                mr: "घटना $B$ : एकही छाप न मिळणे.",
                semi: "Event $B$ : एकही छाप न मिळणे.",
                en: "Event $B$ : To get no head.",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ B = \\{$ [[box:3]] $\\}$",
                semi: "$\\therefore \\ B = \\{$ [[box:3]] $\\}$",
                en: "$\\therefore \\ B = \\{$ [[box:3]] $\\}$",
              },
            },
          ],
          activityBoxes: [
            { mr: "$\\text{HH}$", semi: "$\\text{HH}$", en: "$\\text{HH}$" },
            { mr: "$\\text{TT}$", semi: "$\\text{TT}$", en: "$\\text{TT}$" },
            { mr: "$\\text{HH}$", semi: "$\\text{HH}$", en: "$\\text{HH}$" },
            { mr: "$\\text{TT}$", semi: "$\\text{TT}$", en: "$\\text{TT}$" },
          ],
          activityBoxChoices: [
            [{ mr: "$\\text{HT}$", semi: "$\\text{HT}$", en: "$\\text{HT}$" }, { mr: "$\\text{HH}$", semi: "$\\text{HH}$", en: "$\\text{HH}$" }, { mr: "$\\text{TT}$", semi: "$\\text{TT}$", en: "$\\text{TT}$" }, { mr: "$\\text{TH}$", semi: "$\\text{TH}$", en: "$\\text{TH}$" }],
            [{ mr: "$\\text{HH}$", semi: "$\\text{HH}$", en: "$\\text{HH}$" }, { mr: "$\\text{HT}$", semi: "$\\text{HT}$", en: "$\\text{HT}$" }, { mr: "$\\text{TT}$", semi: "$\\text{TT}$", en: "$\\text{TT}$" }, { mr: "$\\text{TH}$", semi: "$\\text{TH}$", en: "$\\text{TH}$" }],
            [{ mr: "$\\text{TT}$", semi: "$\\text{TT}$", en: "$\\text{TT}$" }, { mr: "$\\text{HH}$", semi: "$\\text{HH}$", en: "$\\text{HH}$" }, { mr: "$\\text{H}$", semi: "$\\text{H}$", en: "$\\text{H}$" }, { mr: "$\\text{T}$", semi: "$\\text{T}$", en: "$\\text{T}$" }],
            [{ mr: "$\\text{HT}$", semi: "$\\text{HT}$", en: "$\\text{HT}$" }, { mr: "$\\text{HH}$", semi: "$\\text{HH}$", en: "$\\text{HH}$" }, { mr: "$\\text{TH}$", semi: "$\\text{TH}$", en: "$\\text{TH}$" }, { mr: "$\\text{TT}$", semi: "$\\text{TT}$", en: "$\\text{TT}$" }],
          ],
          solutionSteps: [
            {
              mr: "नमुना अवकाश $S = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$. कमीत कमी एक H असलेले घटक: $A = \\{\\text{HH}, \\text{HT}, \\text{TH}\\}$. एकही H नसलेला घटक: $B = \\{\\text{TT}\\}$.",
              semi: "$S = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$, $A = \\{\\text{HH}, \\text{HT}, \\text{TH}\\}$, $B = \\{\\text{TT}\\}$.",
              en: "Sample space is $S = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$. At least one head gives $A = \\{\\text{HH}, \\text{HT}, \\text{TH}\\}$, and no head gives $B = \\{\\text{TT}\\}$.",
            },
          ],
          finalAnswer: {
            mr: "रिकाम्या चौकटी: $\\text{HH},\\ \\text{TT},\\ \\text{HH},\\ \\text{TT}$",
            semi: "चौकटी: $\\text{HH},\\ \\text{TT},\\ \\text{HH},\\ \\text{TT}$",
            en: "Boxes: $\\text{HH},\\ \\text{TT},\\ \\text{HH},\\ \\text{TT}$",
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
        en: "2. (B) Solve the following subquestions (any four) :",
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
          id: "2024-alg-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "$\\square ABCD$ आयत आहे. आकृतीत दिलेल्या माहितीचा उपयोग करून $ax + by = c$ या स्वरूपात एकसामयिक समीकरणे तयार करा :",
            semi: "$\\square ABCD$ हा rectangle आहे. आकृतीतील माहितीवरून $ax + by = c$ स्वरूपात दोन simultaneous equations तयार करा :",
            en: "$\\square ABCD$ is a rectangle. Write two simultaneous equations using information given below in the diagram, in the form of $ax + by = c$ :",
          },
          diagram: "2024-alg-q2b1-rect",
          solutionSteps: [
            {
              mr: "आयताच्या संमुख बाजू समान लांबीच्या असतात.",
              semi: "आयताच्या (rectangle) opposite sides समान असतात:",
              en: "Opposite sides of a rectangle are equal in length.",
            },
            {
              mr: "१) $AB = DC \\implies 2x + y + 8 = 4x - y \\implies 8 = 4x - 2x - y - y \\implies 2x - 2y = 8$",
              semi: "1) $AB = DC \\implies 2x + y + 8 = 4x - y \\implies 2x - 2y = 8$ (किंवा $x - y = 4$)",
              en: "1) $AB = DC \\implies 2x + y + 8 = 4x - y \\implies 2x - 2y = 8$ (or dividing by $2$, $x - y = 4$)",
            },
            {
              mr: "२) $AD = BC \\implies 2y = x + 4 \\implies x - 2y = -4$",
              semi: "2) $AD = BC \\implies 2y = x + 4 \\implies x - 2y = -4$",
              en: "2) $AD = BC \\implies 2y = x + 4 \\implies x - 2y = -4$",
            },
            {
              mr: "**टीप:** या प्रश्नात केवळ $ax + by = c$ स्वरूपात दोन समीकरणे तयार करणे विचारले आहे; उकल $(x=12, y=8)$ काढण्याची आवश्यकता नाही.",
              semi: "**Note:** फक्त दोन equations विचारली आहेत; $x, y$ काढण्याची गरज नाही.",
              en: "**Note:** The question only asks to write the two equations in $ax + by = c$ form; solving for $x, y$ is not required.",
            },
          ],
          finalAnswer: {
            mr: "दोन एकसामयिक समीकरणे: **$x - y = 4$** (किंवा $2x - 2y = 8$) आणि **$x - 2y = -4$**",
            semi: "**$x - y = 4$** (किंवा $2x - 2y = 8$) आणि **$x - 2y = -4$**",
            en: "**$x - y = 4$** (or $2x - 2y = 8$) and **$x - 2y = -4$**",
          },
          markingScheme: {
            mr: "आयताच्या संमुख बाजूंचा गुणधर्म व पहिले समीकरण: **१ गुण** • दुसरे समीकरण $x - 2y = -4$: **१ गुण**.",
            semi: "1st equation ($x-y=4$): **1 Mark** • 2nd equation ($x-2y=-4$): **1 Mark**.",
            en: "1 Mark for 1st equation ($x - y = 4$) • 1 Mark for 2nd equation ($x - 2y = -4$).",
          },
        },
        {
          id: "2024-alg-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील वर्गसमीकरण अवयव पद्धतीने सोडवा :\n$$x^2 + x - 20 = 0$$",
            semi: "अवयव पद्धतीने (Factorisation method) सोडवा:\n$$x^2 + x - 20 = 0$$",
            en: "Solve the following quadratic equation using factorisation method :\n$$x^2 + x - 20 = 0$$",
          },
          answerChecks: [
            {
              label: { mr: "मुळे ($x =$)", semi: "Roots ($x =$)", en: "Roots ($x =$)" },
              accepted: ["-5,4", "4,-5", "-5and4", "4and-5"],
              placeholder: "-5, 4",
            },
          ],
          solutionSteps: [
            {
              mr: "येथे गुणाकार $-20$ व बेरीज $+1$ असे दोन अवयव $+5$ आणि $-4$ आहेत.",
              semi: "गुणाकार $-20$ आणि बेरीज $+1$ असे दोन भाग $+5$ व $-4$ घेऊन:",
              en: "Splitting the middle term ($5 \\times (-4) = -20$ and $5 - 4 = 1$):",
            },
            {
              mr: "$$x^2 + 5x - 4x - 20 = 0$$",
              semi: "$$x^2 + 5x - 4x - 20 = 0$$",
              en: "$$x^2 + 5x - 4x - 20 = 0$$",
            },
            {
              mr: "$$x(x + 5) - 4(x + 5) = 0$$",
              semi: "$$x(x + 5) - 4(x + 5) = 0$$",
              en: "$$x(x + 5) - 4(x + 5) = 0$$",
            },
            {
              mr: "$$(x + 5)(x - 4) = 0$$",
              semi: "$$(x + 5)(x - 4) = 0$$",
              en: "$$(x + 5)(x - 4) = 0$$",
            },
            {
              mr: "$$x + 5 = 0 \\quad \\text{किंवा} \\quad x - 4 = 0 \\implies x = -5 \\quad \\text{किंवा} \\quad x = 4$$",
              semi: "$$x + 5 = 0 \\quad \\text{or} \\quad x - 4 = 0 \\implies x = -5 \\quad \\text{or} \\quad x = 4$$",
              en: "$$x + 5 = 0 \\quad \\text{or} \\quad x - 4 = 0 \\implies x = -5 \\quad \\text{or} \\quad x = 4$$",
            },
          ],
          finalAnswer: {
            mr: "दिलेल्या वर्गसमीकरणाची मुळे **$-5$ व $4$** आहेत.",
            semi: "Roots of the equation: **$-5$ and $4$**",
            en: "The roots of the quadratic equation are **$-5$ and $4$**.",
          },
          markingScheme: {
            mr: "मध्यम पद फोडणे ($+5x - 4x$): **½ गुण** • अवयव $(x+5)(x-4)=0$: **½ गुण** • दोन्ही मुळे ($-5, 4$): **१ गुण**.",
            semi: "Factors: **1 Mark** • Both roots ($-5, 4$): **1 Mark**.",
            en: "½ Mark for splitting middle term • ½ Mark for factors • 1 Mark for finding both roots ($-5, 4$).",
          },
        },
        {
          id: "2024-alg-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "solve",
          prompt: {
            mr: "खालील अंकगणिती श्रेढीचे $19$ वे पद काढा :\n$$7, 13, 19, 25, \\ldots\\ldots$$",
            semi: "दिलेल्या A.P. चे $19$ वे पद ($t_{19}$) काढा :\n$$7, 13, 19, 25, \\ldots\\ldots$$",
            en: "Find the $19$th term of the following A.P. :\n$$7, 13, 19, 25, \\ldots\\ldots$$",
          },
          answerChecks: [
            {
              label: { mr: "$t_{19} =$", semi: "$t_{19} =$", en: "$t_{19} =$" },
              accepted: ["115"],
              placeholder: "115",
            },
          ],
          solutionSteps: [
            {
              mr: "येथे $a = t_1 = 7$ आणि साधारण फरक $d = 13 - 7 = 6$, तसेच $n = 19$.",
              semi: "येथे $a = 7$, $d = 13 - 7 = 6$ आणि $n = 19$.",
              en: "Here $a = 7$, $d = 13 - 7 = 6$, and $n = 19$.",
            },
            {
              mr: "सूत्र: $t_n = a + (n - 1)d$",
              semi: "Formula: $t_n = a + (n - 1)d$",
              en: "Using $t_n = a + (n - 1)d$:",
            },
            {
              mr: "$$t_{19} = 7 + (19 - 1) \\times 6 = 7 + 18 \\times 6$$",
              semi: "$$t_{19} = 7 + (19 - 1) \\times 6 = 7 + 18 \\times 6$$",
              en: "$$t_{19} = 7 + (19 - 1) \\times 6 = 7 + 18 \\times 6$$",
            },
            {
              mr: "$$t_{19} = 7 + 108 = 115$$",
              semi: "$$t_{19} = 7 + 108 = 115$$",
              en: "$$t_{19} = 7 + 108 = 115$$",
            },
          ],
          finalAnswer: {
            mr: "अंकगणिती श्रेढीचे $19$ वे पद $= 115$",
            semi: "19th term ($t_{19}$) $= 115$",
            en: "The $19$th term of the A.P. is **$115$**.",
          },
          markingScheme: {
            mr: "$a=7, d=6$: **½ गुण** • सूत्र $t_n$: **½ गुण** • किंमती ठेवणे: **½ गुण** • अंतिम उत्तर $t_{19}=115$: **½ गुण**.",
            semi: "$a, d$ values: **½ Mark** • Formula: **½ Mark** • Substitution & Answer $115$: **1 Mark**.",
            en: "½ Mark for $a, d$ • ½ Mark for $t_n$ formula • ½ Mark for substitution • ½ Mark for $t_{19} = 115$.",
          },
        },
        {
          id: "2024-alg-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "योग्य रीतीने पिसलेल्या $52$ पत्त्यांच्या कॅटमधून एक पत्ता काढला असता, तो पत्ता चित्रयुक्त असणे या घटनेची संभाव्यता काढा.",
            semi: "52 पत्त्यांच्या well-shuffled pack मधून एक पत्ता काढला तर तो **face card** (चित्रयुक्त पत्ता) असण्याची probability काढा.",
            en: "A card is drawn from well shuffled pack of $52$ playing cards. Find the probability that the card drawn is a face card.",
          },
          answerChecks: [
            {
              label: { mr: "$P(A) =$", semi: "$P(A) =$", en: "$P(A) =$" },
              accepted: ["3/13", "12/52"],
              placeholder: "3/13",
            },
          ],
          solutionSteps: [
            {
              mr: "पत्त्यांच्या कॅटमध्ये एकूण $52$ पत्ते असतात, म्हणून $n(S) = 52$.",
              semi: "एकूण पत्ते $n(S) = 52$.",
              en: "There are $52$ cards in a pack, so $n(S) = 52$.",
            },
            {
              mr: "समजा घटना $A$ : काढलेला पत्ता चित्रयुक्त (Face card) असणे. प्रत्येक रंगाचे ३ चित्रयुक्त पत्ते (गुलाम, राणी, राजा) असे एकूण $4 \\times 3 = 12$ पत्ते असतात.",
              semi: "समजा Event $A$ : काढलेला पत्ता face card असणे. (4 Jacks + 4 Queens + 4 Kings $= 12$ face cards). म्हणून $n(A) = 12$.",
              en: "Let event $A$ be drawing a face card. There are $4$ Jacks, $4$ Queens, and $4$ Kings, so $n(A) = 12$.",
            },
            {
              mr: "$$P(A) = \\frac{n(A)}{n(S)} = \\frac{12}{52} = \\frac{3}{13}$$",
              semi: "$$P(A) = \\frac{n(A)}{n(S)} = \\frac{12}{52} = \\frac{3}{13}$$",
              en: "$$P(A) = \\frac{n(A)}{n(S)} = \\frac{12}{52} = \\frac{3}{13}$$",
            },
          ],
          finalAnswer: {
            mr: "चित्रयुक्त पत्ता मिळण्याची संभाव्यता $= \\dfrac{3}{13}$",
            semi: "संभाव्यता $P(A) = \\dfrac{3}{13}$",
            en: "Probability of getting a face card is **$\\dfrac{3}{13}$**.",
          },
          markingScheme: {
            mr: "$n(S) = 52$: **½ गुण** • $n(A) = 12$: **½ गुण** • सूत्र $P(A)$: **½ गुण** • संक्षिप्त उत्तर $\\frac{3}{13}$: **½ गुण**.",
            semi: "$n(S)=52$: **½** • $n(A)=12$: **½** • Formula & simplified answer $\\frac{3}{13}$: **1 Mark**.",
            en: "½ Mark each for $n(S) = 52$, $n(A) = 12$, formula $P(A) = \\frac{n(A)}{n(S)}$, and simplified answer $\\frac{3}{13}$.",
          },
        },
        {
          id: "2024-alg-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी",
            semi: "Ch. 6 • Statistics",
            en: "Ch. 6 • Statistics",
          },
          type: "solve",
          prompt: {
            mr: "खालील सारणीत एका सॉफ्टवेअर कंपनीतील दैनंदिन कामाचे तास व तेवढा वेळ काम करणाऱ्या कर्मचाऱ्यांची संख्या दिली आहे. त्यावरून 'वरच्या वर्गमर्यादेपेक्षा कमी' संचित वारंवारता वितरण सारणी तयार करा :",
            semi: "खालील table मध्ये सॉफ्टवेअर कंपनीतील कामाचे तास आणि कर्मचारी संख्या दिली आहे. त्यावरून 'Less than upper limit' प्रकारची cumulative frequency table तयार करा :",
            en: "The following table shows classification of number of workers and number of hours they work in software company. Prepare less than upper limit type cumulative frequency distribution table :",
          },
          table: {
            headers: [
              { mr: "दैनंदिन कामाचे तास", semi: "Number of hours daily", en: "Number of hours daily" },
              { mr: "कर्मचाऱ्यांची संख्या", semi: "Number of workers", en: "Number of workers" },
            ],
            rows: [
              ["8–10", "150"],
              ["10–12", "500"],
              ["12–14", "300"],
              ["14–16", "50"],
            ],
          },
          solutionSteps: [
            {
              mr: "प्रत्येक वर्गाच्या वरच्या मर्यादेपेक्षा कमी ($< 10, < 12, < 14, < 16$) घेऊन संचित वारंवारता (CF) बेरीज करून सारणी:",
              semi: "वरच्या मर्यादेपेक्षा कमी (Less than upper limit) नुसार संचित वारंवारता सारणी खालीलप्रमाणे:",
              en: "Adding frequencies cumulatively against each upper class limit:",
            },
          ],
          solutionTable: {
            headers: [
              { mr: "कामाचे तास", semi: "Class", en: "Class (Hours)" },
              { mr: "वरच्या वर्गमर्यादेपेक्षा कमी", semi: "Less than upper limit", en: "Less than upper limit" },
              { mr: "वारंवारता ($f$)", semi: "Frequency ($f$)", en: "Frequency ($f$)" },
              { mr: "संचित वारंवारता (पेक्षा कमी)", semi: "Less than CF", en: "Less than CF" },
            ],
            rows: [
              ["8–10", { mr: "$10$ पेक्षा कमी", semi: "Less than 10", en: "Less than 10" }, "150", "150"],
              ["10–12", { mr: "$12$ पेक्षा कमी", semi: "Less than 12", en: "Less than 12" }, "500", "150 + 500 = 650"],
              ["12–14", { mr: "$14$ पेक्षा कमी", semi: "Less than 14", en: "Less than 14" }, "300", "650 + 300 = 950"],
              ["14–16", { mr: "$16$ पेक्षा कमी", semi: "Less than 16", en: "Less than 16" }, "50", "950 + 50 = 1000"],
            ],
          },
          finalAnswer: {
            mr: "पेक्षा कमी संचित वारंवारता: **$150, 650, 950, 1000$**",
            semi: "Less than C.F.: **$150, 650, 950, 1000$**",
            en: "Less than cumulative frequencies: **$150, 650, 950, 1000$**",
          },
          markingScheme: {
            mr: "सारणीचे योग्य रकाने: **१ गुण** • सर्व ४ संचित वारंवारता अचूक: **१ गुण**.",
            semi: "योग्य table columns: **1 Mark** • 4 अचूक CF values: **1 Mark**.",
            en: "1 Mark for correct columns & upper limits • 1 Mark for all 4 correct cumulative frequencies.",
          },
        },
      ],
    },
    {
      id: "q3a",
      shortNav: "Q.3(A)",
      title: {
        mr: "३. (A) खालीलपैकी कोणतीही एक कृती पूर्ण करून लिहा :",
        semi: "3. (A) खालीलपैकी कोणतीही एक कृती पूर्ण करा (Complete any ONE activity) :",
        en: "3. (A) Complete the following activity and rewrite it (any one) :",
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
          id: "2024-alg-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी",
            semi: "Ch. 6 • Statistics",
            en: "Ch. 6 • Statistics",
          },
          type: "activity",
          prompt: {
            mr: "खालील वारंवारता वितरण सारणीत एका पेट्रोलपंपावर पेट्रोल भरणाऱ्या वाहनांची संख्या आणि वाहनांमध्ये भरलेले पेट्रोल याची माहिती दिली आहे. त्यावरून वाहनात भरलेल्या पेट्रोलच्या आकारमानाचे बहुलक काढण्याची कृती पूर्ण करा :",
            semi: "खालील वारंवारता सारणीवरून वाहनात भरलेल्या पेट्रोलच्या आकारमानाचे Mode (बहुलक) काढण्याची कृती पूर्ण करा :",
            en: "The following frequency distribution table shows the classification of the number of vehicles and the volume of petrol filled in them. To find the mode of the volume of petrol filled, complete the following activity :",
          },
          table: {
            headers: [
              { mr: "वर्ग (भरलेले पेट्रोल लीटरमध्ये)", semi: "Class (Petrol filled in Liters)", en: "Class (Petrol filled in Liters)" },
              { mr: "वारंवारता (वाहनांची संख्या)", semi: "Frequency (Number of Vehicles)", en: "Frequency (Number of Vehicles)" },
            ],
            rows: [
              ["0.5–3.5", "33"],
              ["3.5–6.5", "40"],
              ["6.5–9.5", "27"],
              ["9.5–12.5", "18"],
              ["12.5–15.5", "12"],
            ],
          },
          activityIntro: {
            mr: "दिलेल्या सारणीवरून,",
            semi: "From the given table,",
            en: "From the given table,",
          },
          activityLines: [
            {
              template: {
                mr: "बहुलकीय वर्ग $=$ [[box:0]]",
                semi: "Modal class $=$ [[box:0]]",
                en: "Modal class $=$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ \\text{बहुलक} =$ [[box:1]] $+$ [[frac:$f_1 - f_0$|$2f_1 - f_0 -$ [[box:2]]]] $\\times h$",
                semi: "$\\therefore \\ \\text{Mode} =$ [[box:1]] $+$ [[frac:$f_1 - f_0$|$2f_1 - f_0 -$ [[box:2]]]] $\\times h$",
                en: "$\\therefore \\ \\text{Mode} =$ [[box:1]] $+$ [[frac:$f_1 - f_0$|$2f_1 - f_0 -$ [[box:2]]]] $\\times h$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ \\text{बहुलक} = 3.5 +$ [[frac:$40 - 33$|$2(40) - 33 - 27$]] $\\times$ [[box:3]]",
                semi: "$\\therefore \\ \\text{Mode} = 3.5 +$ [[frac:$40 - 33$|$2(40) - 33 - 27$]] $\\times$ [[box:3]]",
                en: "$\\therefore \\ \\text{Mode} = 3.5 +$ [[frac:$40 - 33$|$2(40) - 33 - 27$]] $\\times$ [[box:3]]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ \\text{बहुलक} = 3.5 +$ [[frac:$7$|$80 - 60$]] $\\times 3$",
                semi: "$\\therefore \\ \\text{Mode} = 3.5 +$ [[frac:$7$|$80 - 60$]] $\\times 3$",
                en: "$\\therefore \\ \\text{Mode} = 3.5 +$ [[frac:$7$|$80 - 60$]] $\\times 3$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ \\text{बहुलक} =$ [[box:4]]",
                semi: "$\\therefore \\ \\text{Mode} =$ [[box:4]]",
                en: "$\\therefore \\ \\text{Mode} =$ [[box:4]]",
              },
            },
            {
              template: {
                mr: "$\\therefore$ वाहनात भरलेल्या पेट्रोलच्या आकारमानाचा बहुलक [[box:5]] आहे.",
                semi: "$\\therefore$ वाहनात भरलेल्या पेट्रोलच्या आकारमानाचा Mode [[box:5]] आहे.",
                en: "$\\therefore$ The mode of the volume of petrol filled is [[box:5]].",
              },
            },
          ],
          activityBoxes: [
            { mr: "$3.5 - 6.5$", semi: "$3.5 - 6.5$", en: "$3.5 - 6.5$" },
            { mr: "$L$", semi: "$L$", en: "$L$" },
            { mr: "$f_2$", semi: "$f_2$", en: "$f_2$" },
            { mr: "$3$", semi: "$3$", en: "$3$" },
            { mr: "$4.55$", semi: "$4.55$", en: "$4.55$" },
            { mr: "$4.55\\ \\text{लीटर}$", semi: "$4.55\\ \\text{liters}$", en: "$4.55\\ \\text{liters}$" },
          ],
          activityBoxChoices: [
            [{ mr: "$0.5 - 3.5$", semi: "$0.5 - 3.5$", en: "$0.5 - 3.5$" }, { mr: "$3.5 - 6.5$", semi: "$3.5 - 6.5$", en: "$3.5 - 6.5$" }, { mr: "$6.5 - 9.5$", semi: "$6.5 - 9.5$", en: "$6.5 - 9.5$" }, { mr: "$9.5 - 12.5$", semi: "$9.5 - 12.5$", en: "$9.5 - 12.5$" }],
            [{ mr: "$h$", semi: "$h$", en: "$h$" }, { mr: "$f_0$", semi: "$f_0$", en: "$f_0$" }, { mr: "$L$", semi: "$L$", en: "$L$" }, { mr: "$f_1$", semi: "$f_1$", en: "$f_1$" }],
            [{ mr: "$f_1$", semi: "$f_1$", en: "$f_1$" }, { mr: "$f_2$", semi: "$f_2$", en: "$f_2$" }, { mr: "$f_0$", semi: "$f_0$", en: "$f_0$" }, { mr: "$h$", semi: "$h$", en: "$h$" }],
            [{ mr: "$3.5$", semi: "$3.5$", en: "$3.5$" }, { mr: "$6.5$", semi: "$6.5$", en: "$6.5$" }, { mr: "$3$", semi: "$3$", en: "$3$" }, { mr: "$4$", semi: "$4$", en: "$4$" }],
            [{ mr: "$3.55$", semi: "$3.55$", en: "$3.55$" }, { mr: "$4.55$", semi: "$4.55$", en: "$4.55$" }, { mr: "$4.05$", semi: "$4.05$", en: "$4.05$" }, { mr: "$5.55$", semi: "$5.55$", en: "$5.55$" }],
            [{ mr: "$3.55\\ \\text{लीटर}$", semi: "$3.55\\ \\text{liters}$", en: "$3.55\\ \\text{liters}$" }, { mr: "$4.05\\ \\text{लीटर}$", semi: "$4.05\\ \\text{liters}$", en: "$4.05\\ \\text{liters}$" }, { mr: "$4.55\\ \\text{लीटर}$", semi: "$4.55\\ \\text{liters}$", en: "$4.55\\ \\text{liters}$" }, { mr: "$5.55\\ \\text{लीटर}$", semi: "$5.55\\ \\text{liters}$", en: "$5.55\\ \\text{liters}$" }],
          ],
          solutionSteps: [
            {
              mr: "कमाल वारंवारता $40$ असल्यामुळे बहुलकीय वर्ग $= 3.5 - 6.5$. येथे $L = 3.5, h = 3, f_1 = 40, f_0 = 33, f_2 = 27$.",
              semi: "येथे कमाल वारंवारता $40 \\implies$ Modal class $= 3.5 - 6.5$, $h = 3$, सूत्रामध्ये $L$ व $f_2$.",
              en: "Maximum frequency is $40$, so modal class is $3.5 - 6.5$. Class width $h = 6.5 - 3.5 = 3$.",
            },
            {
              mr: "गणना: $3.5 + \\frac{7}{20} \\times 3 = 3.5 + \\frac{21}{20} = 3.5 + 1.05 = 4.55$ लीटर.",
              semi: "Calculation: $3.5 + \\frac{7}{20} \\times 3 = 3.5 + 1.05 = 4.55$ liters.",
              en: "Evaluating: $3.5 + \\frac{7}{20} \\times 3 = 3.5 + 1.05 = 4.55$. Hence mode is $4.55$ liters.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $3.5 - 6.5,\\ L,\\ f_2,\\ 3,\\ 4.55,\\ 4.55\\ \\text{लीटर}$",
            semi: "चौकटी: $3.5 - 6.5,\\ L,\\ f_2,\\ 3,\\ 4.55,\\ 4.55\\ \\text{liters}$",
            en: "Boxes: $3.5 - 6.5,\\ L,\\ f_2,\\ 3,\\ 4.55,\\ 4.55\\ \\text{liters}$",
          },
          markingScheme: {
            mr: "६ रिकाम्या चौकटी × **½ गुण** = **३ गुण**.",
            semi: "6 boxes × **½ Mark** = **3 Marks**.",
            en: "½ Mark for each of the 6 boxes ($6 \\times ½ = 3$ Marks).",
          },
        },
        {
          id: "2024-alg-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "activity",
          prompt: {
            mr: "खेळण्यातील एका रिमोट कन्ट्रोल कारची जीएसटी करासह एकूण किंमत $2360$ रुपये आहे. जीएसटीचा दर $18\\%$ आहे. तर त्या कारची करपात्र किंमत काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "एका रिमोट कन्ट्रोल कारची GST सह एकूण किंमत ₹ $2360$ व GST दर $18\\%$ आहे, तर करपात्र किंमत (taxable value) काढण्यासाठी कृती पूर्ण करा :",
            en: "The total value (with GST) of remote controlled toy car is ₹ $2360$. Rate of GST is $18\\%$ on toys. Complete the following activity to find the taxable value for the toy car :",
          },
          activityIntro: {
            mr: "कारची विक्री किंमत (जीएसटीसह) $= 2360$ रुपये, जीएसटी दर $= 18\\%$. समजा कारची करपात्र किंमत $x$ रुपये आहे.",
            semi: "Total value $= ₹\\,2360$, Rate of GST $= 18\\%$. समजा करपात्र किंमत $= ₹\\,x$.",
            en: "Total value for toy car with GST = ₹ $2360$. Rate of GST = $18\\%$. Let taxable value for toy car be ₹ $x$.",
          },
          activityLines: [
            {
              template: {
                mr: "$\\therefore \\ \\text{जीएसटी} =$ [[frac:$18$|$100$]] $\\times x$",
                semi: "$\\therefore \\ \\text{GST} =$ [[frac:$18$|$100$]] $\\times x$",
                en: "$\\therefore \\ \\text{GST} =$ [[frac:$18$|$100$]] $\\times x$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ खेळण्यातील कारची विक्री किंमत $=$ करपात्र किंमत $+$ [[box:0]] $\\ldots$ सूत्र",
                semi: "$\\therefore$ Total value for toy car $=$ taxable value $+$ [[box:0]] $\\ldots$ Formula",
                en: "$\\therefore$ Total value for toy car $=$ taxable value for toy car $+$ [[box:0]] $\\ldots$ Formula",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ 2360 =$ [[box:1]] $+$ [[frac:[[box:2]]|$100$]] $\\times x$",
                semi: "$\\therefore \\ 2360 =$ [[box:1]] $+$ [[frac:[[box:2]]|$100$]] $\\times x$",
                en: "$\\therefore \\ 2360 =$ [[box:1]] $+$ [[frac:[[box:2]]|$100$]] $\\times x$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ 2360 =$ [[frac:[[box:3]]|$100$]] $\\times x$",
                semi: "$\\therefore \\ 2360 =$ [[frac:[[box:3]]|$100$]] $\\times x$",
                en: "$\\therefore \\ 2360 =$ [[frac:[[box:3]]|$100$]] $\\times x$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ 2360 \\times 100 = 118x$",
                semi: "$\\therefore \\ 2360 \\times 100 = 118x$",
                en: "$\\therefore \\ 2360 \\times 100 = 118x$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ x =$ [[frac:$2360 \\times 100$|[[box:4]]]]",
                semi: "$\\therefore \\ x =$ [[frac:$2360 \\times 100$|[[box:4]]]]",
                en: "$\\therefore \\ x =$ [[frac:$2360 \\times 100$|[[box:4]]]]",
              },
            },
            {
              template: {
                mr: "$\\therefore$ कारची करपात्र किंमत [[box:5]] रुपये आहे.",
                semi: "$\\therefore$ Taxable value for toy car is ₹ [[box:5]]",
                en: "$\\therefore$ Taxable value for toy car is ₹ [[box:5]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "जीएसटी", semi: "GST", en: "GST" },
            { mr: "$x$", semi: "$x$", en: "$x$" },
            { mr: "$18$", semi: "$18$", en: "$18$" },
            { mr: "$118$", semi: "$118$", en: "$118$" },
            { mr: "$118$", semi: "$118$", en: "$118$" },
            { mr: "$2000$", semi: "$2000$", en: "$2000$" },
          ],
          activityBoxChoices: [
            [{ mr: "सीजीएसटी", semi: "CGST", en: "CGST" }, { mr: "जीएसटी", semi: "GST", en: "GST" }, { mr: "एसजीएसटी", semi: "SGST", en: "SGST" }, { mr: "सूट", semi: "Discount", en: "Discount" }],
            [{ mr: "$18$", semi: "$18$", en: "$18$" }, { mr: "$x$", semi: "$x$", en: "$x$" }, { mr: "$100$", semi: "$100$", en: "$100$" }, { mr: "$2360$", semi: "$2360$", en: "$2360$" }],
            [{ mr: "$9$", semi: "$9$", en: "$9$" }, { mr: "$100$", semi: "$100$", en: "$100$" }, { mr: "$18$", semi: "$18$", en: "$18$" }, { mr: "$118$", semi: "$118$", en: "$118$" }],
            [{ mr: "$100$", semi: "$100$", en: "$100$" }, { mr: "$82$", semi: "$82$", en: "$82$" }, { mr: "$18$", semi: "$18$", en: "$18$" }, { mr: "$118$", semi: "$118$", en: "$118$" }],
            [{ mr: "$100$", semi: "$100$", en: "$100$" }, { mr: "$118$", semi: "$118$", en: "$118$" }, { mr: "$20$", semi: "$20$", en: "$20$" }, { mr: "$18$", semi: "$18$", en: "$18$" }],
            [{ mr: "$1800$", semi: "$1800$", en: "$1800$" }, { mr: "$2100$", semi: "$2100$", en: "$2100$" }, { mr: "$2000$", semi: "$2000$", en: "$2000$" }, { mr: "$2360$", semi: "$2360$", en: "$2360$" }],
          ],
          solutionSteps: [
            {
              mr: "विक्री किंमत $=$ करपात्र किंमत $+$ जीएसटी $\\implies 2360 = x + \\frac{18}{100}x = \\frac{118}{100}x$.",
              semi: "$2360 = x + \\frac{18}{100}x = \\frac{118}{100}x$.",
              en: "Total value = taxable value + GST $\\implies 2360 = x + \\frac{18}{100}x = \\frac{118}{100}x$.",
            },
            {
              mr: "$$x = \\frac{2360 \\times 100}{118} = 20 \\times 100 = 2000\\ \\text{रुपये}$$",
              semi: "$$x = \\frac{2360 \\times 100}{118} = ₹\\,2000$$",
              en: "$$x = \\frac{2360 \\times 100}{118} = 20 \\times 100 = ₹\\,2000$$",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $\\text{जीएसटी},\\ x,\\ 18,\\ 118,\\ 118,\\ 2000$ ($₹\\,2000$)",
            semi: "चौकटी: $\\text{GST},\\ x,\\ 18,\\ 118,\\ 118,\\ 2000$",
            en: "Boxes: $\\text{GST},\\ x,\\ 18,\\ 118,\\ 118,\\ 2000$ (Taxable value $= ₹\\,2000$)",
          },
          markingScheme: {
            mr: "६ रिकाम्या चौकटी × **½ गुण** = **३ गुण**.",
            semi: "6 boxes × **½ Mark** = **3 Marks**.",
            en: "½ Mark for each of the 6 boxes ($6 \\times ½ = 3$ Marks).",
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
        en: "3. (B) Solve the following subquestions (any two) :",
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
          id: "2024-alg-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "solve",
          prompt: {
            mr: "सूत्राचा उपयोग करून खालील वर्गसमीकरण सोडवा :\n$$3m^2 - m - 10 = 0$$",
            semi: "Formula method ने सोडवा :\n$$3m^2 - m - 10 = 0$$",
            en: "Solve the following quadratic equation by formula method :\n$$3m^2 - m - 10 = 0$$",
          },
          answerChecks: [
            {
              label: { mr: "मुळे ($m =$)", semi: "Roots ($m =$)", en: "Roots ($m =$)" },
              accepted: ["2,-5/3", "-5/3,2", "2and-5/3", "-5/3and2"],
              placeholder: "2, -5/3",
            },
          ],
          solutionSteps: [
            {
              mr: "$3m^2 - m - 10 = 0$ ची तुलना $am^2 + bm + c = 0$ शी करून: $a = 3,\\ b = -1,\\ c = -10$.",
              semi: "$am^2 + bm + c = 0$ शी तुलना करून: $a = 3,\\ b = -1,\\ c = -10$.",
              en: "Comparing $3m^2 - m - 10 = 0$ with $am^2 + bm + c = 0$, we get $a = 3,\\ b = -1,\\ c = -10$.",
            },
            {
              mr: "$$b^2 - 4ac = (-1)^2 - 4(3)(-10) = 1 + 120 = 121$$",
              semi: "$$b^2 - 4ac = (-1)^2 - 4(3)(-10) = 1 + 120 = 121$$",
              en: "$$b^2 - 4ac = (-1)^2 - 4(3)(-10) = 1 + 120 = 121$$",
            },
            {
              mr: "सूत्र: $$m = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$",
              semi: "Formula: $$m = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$",
              en: "Using formula: $$m = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$",
            },
            {
              mr: "$$m = \\frac{-(-1) \\pm \\sqrt{121}}{2(3)} = \\frac{1 \\pm 11}{6}$$",
              semi: "$$m = \\frac{1 \\pm \\sqrt{121}}{6} = \\frac{1 \\pm 11}{6}$$",
              en: "$$m = \\frac{-(-1) \\pm \\sqrt{121}}{2(3)} = \\frac{1 \\pm 11}{6}$$",
            },
            {
              mr: "$$m = \\frac{1 + 11}{6} = \\frac{12}{6} = 2 \\quad \\text{किंवा} \\quad m = \\frac{1 - 11}{6} = \\frac{-10}{6} = -\\frac{5}{3}$$",
              semi: "$$m = \\frac{1 + 11}{6} = 2 \\quad \\text{or} \\quad m = \\frac{1 - 11}{6} = -\\frac{5}{3}$$",
              en: "$$m = \\frac{1 + 11}{6} = 2 \\quad \\text{or} \\quad m = \\frac{1 - 11}{6} = -\\frac{5}{3}$$",
            },
          ],
          finalAnswer: {
            mr: "दिलेल्या वर्गसमीकरणाची मुळे **$2$** आणि **$-\\dfrac{5}{3}$** आहेत.",
            semi: "Roots: **$2$** आणि **$-\\dfrac{5}{3}$**",
            en: "The roots of the quadratic equation are **$2$** and **$-\\dfrac{5}{3}$**.",
          },
          markingScheme: {
            mr: "$a,b,c$: **½ गुण** • $b^2 - 4ac = 121$: **½ गुण** • सूत्र व किंमती: **१ गुण** • दोन्ही मुळे ($2, -\\frac{5}{3}$): **१ गुण**.",
            semi: "$a,b,c$: **½** • $\\Delta = 121$: **½** • Formula & substitution: **1** • Roots: **1 Mark**.",
            en: "½ Mark for $a,b,c$ • ½ Mark for $\\Delta = 121$ • 1 Mark for formula & substitution • 1 Mark for both roots.",
          },
        },
        {
          id: "2024-alg-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील एकसामयिक समीकरणे क्रेमरच्या पद्धतीने सोडवा :\n$$3x - 4y = 10, \\quad 4x + 3y = 5$$",
            semi: "Cramer's rule ने सोडवा :\n$$3x - 4y = 10, \\quad 4x + 3y = 5$$",
            en: "Solve the following simultaneous equations using Cramer's rule :\n$$3x - 4y = 10, \\quad 4x + 3y = 5$$",
          },
          answerChecks: [
            {
              label: { mr: "$x =$", semi: "$x =$", en: "$x =$" },
              accepted: ["2"],
              placeholder: "2",
            },
            {
              label: { mr: "$y =$", semi: "$y =$", en: "$y =$" },
              accepted: ["-1"],
              placeholder: "-1",
            },
          ],
          solutionSteps: [
            {
              mr: "दिलेली समीकरणे $ax + by = c$ स्वरूपात आहेत: $a_1=3, b_1=-4, c_1=10$ आणि $a_2=4, b_2=3, c_2=5$.",
              semi: "गुणक: $a_1=3, b_1=-4, c_1=10$ आणि $a_2=4, b_2=3, c_2=5$.",
              en: "Comparing with $ax + by = c$: $a_1=3, b_1=-4, c_1=10$ and $a_2=4, b_2=3, c_2=5$.",
            },
            {
              mr: "$$D = \\begin{vmatrix} 3 & -4 \\\\ 4 & 3 \\end{vmatrix} = (3 \\times 3) - (-4 \\times 4) = 9 + 16 = 25$$",
              semi: "$$D = \\begin{vmatrix} 3 & -4 \\\\ 4 & 3 \\end{vmatrix} = 9 - (-16) = 25$$",
              en: "$$D = \\begin{vmatrix} 3 & -4 \\\\ 4 & 3 \\end{vmatrix} = (3)(3) - (-4)(4) = 9 + 16 = 25$$",
            },
            {
              mr: "$$D_x = \\begin{vmatrix} 10 & -4 \\\\ 5 & 3 \\end{vmatrix} = (10 \\times 3) - (-4 \\times 5) = 30 + 20 = 50$$",
              semi: "$$D_x = \\begin{vmatrix} 10 & -4 \\\\ 5 & 3 \\end{vmatrix} = 30 - (-20) = 50$$",
              en: "$$D_x = \\begin{vmatrix} 10 & -4 \\\\ 5 & 3 \\end{vmatrix} = (10)(3) - (-4)(5) = 30 + 20 = 50$$",
            },
            {
              mr: "$$D_y = \\begin{vmatrix} 3 & 10 \\\\ 4 & 5 \\end{vmatrix} = (3 \\times 5) - (10 \\times 4) = 15 - 40 = -25$$",
              semi: "$$D_y = \\begin{vmatrix} 3 & 10 \\\\ 4 & 5 \\end{vmatrix} = 15 - 40 = -25$$",
              en: "$$D_y = \\begin{vmatrix} 3 & 10 \\\\ 4 & 5 \\end{vmatrix} = (3)(5) - (10)(4) = 15 - 40 = -25$$",
            },
            {
              mr: "क्रेमरच्या नियमानुसार: $$x = \\frac{D_x}{D} = \\frac{50}{25} = 2, \\qquad y = \\frac{D_y}{D} = \\frac{-25}{25} = -1$$",
              semi: "$$x = \\frac{D_x}{D} = \\frac{50}{25} = 2, \\qquad y = \\frac{D_y}{D} = \\frac{-25}{25} = -1$$",
              en: "By Cramer's rule: $$x = \\frac{D_x}{D} = \\frac{50}{25} = 2, \\qquad y = \\frac{D_y}{D} = \\frac{-25}{25} = -1$$",
            },
          ],
          finalAnswer: {
            mr: "$(x, y) = (2, -1)$ ही दिलेल्या समीकरणांची उकल आहे.",
            semi: "$(x, y) = (2, -1)$",
            en: "$(x, y) = (2, -1)$ is the solution of the given simultaneous equations.",
          },
          markingScheme: {
            mr: "$D = 25$: **½ गुण** • $D_x = 50$: **½ गुण** • $D_y = -25$: **½ गुण** • $x, y$ सूत्र व किमती $(2, -1)$: **१½ गुण**.",
            semi: "$D, D_x, D_y$ साठी **1½ Marks** • $x=2, y=-1$ व सूत्र: **1½ Marks**.",
            en: "½ Mark each for $D, D_x, D_y$ • 1½ Marks for Cramer formulas and final values $(2, -1)$.",
          },
        },
        {
          id: "2024-alg-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "solve",
          prompt: {
            mr: "$10$ रुपये दर्शनी किंमतीचे $50$ शेअर्स $25$ रुपये बाजारभावाने विकत घेतले. त्यांवर कंपनीने $30\\%$ लाभांश घोषित केला, तर :",
            semi: "Face value ₹ $10$ असलेले $50$ shares Market value ₹ $25$ ने विकत घेतले. कंपनीने $30\\%$ dividend घोषित केला, तर काढा :",
            en: "$50$ shares of face value ₹ $10$ were purchased for market value of ₹ $25$. Company declared $30\\%$ dividend on the shares, then find :",
          },
          subPrompts: [
            {
              label: "(1)",
              text: { mr: "एकूण गुंतवणूक किती ?", semi: "Sum invested (एकूण गुंतवणूक)", en: "Sum invested" },
            },
            {
              label: "(2)",
              text: { mr: "मिळालेला लाभांश किती ?", semi: "Dividend received (मिळालेला लाभांश)", en: "Dividend received" },
            },
            {
              label: "(3)",
              text: { mr: "गुंतवणुकीवरील परताव्याचा दर काढा.", semi: "Rate of return (परताव्याचा दर)", en: "Rate of return." },
            },
          ],
          answerChecks: [
            {
              label: { mr: "(1) गुंतवणूक (₹)", semi: "(1) Invested (₹)", en: "(1) Invested (₹)" },
              accepted: ["1250"],
              placeholder: "1250",
            },
            {
              label: { mr: "(2) लाभांश (₹)", semi: "(2) Dividend (₹)", en: "(2) Dividend (₹)" },
              accepted: ["150"],
              placeholder: "150",
            },
            {
              label: { mr: "(3) दर (%)", semi: "(3) Return (%)", en: "(3) Return (%)" },
              accepted: ["12", "12%"],
              placeholder: "12%",
            },
          ],
          solutionSteps: [
            {
              mr: "दिलेले: शेअर्सची संख्या $= 50$, दर्शनी किंमत (FV) $= ₹\\,10$, बाजारभाव (MV) $= ₹\\,25$, लाभांशाचा दर $= 30\\%$",
              semi: "Given: No. of shares $= 50$, $\\text{FV} = ₹\\,10$, $\\text{MV} = ₹\\,25$, Dividend $= 30\\%$",
              en: "Given: Number of shares $= 50$, $\\text{FV} = ₹\\,10$, $\\text{MV} = ₹\\,25$, Dividend rate $= 30\\%$",
            },
            {
              mr: "**(1) एकूण गुंतवणूक** $= \\text{शेअर्सची संख्या} \\times \\text{MV} = 50 \\times 25 = ₹\\,1250$",
              semi: "**(1) Sum invested** $= 50 \\times 25 = ₹\\,1250$",
              en: "**(1) Sum invested** $= \\text{No. of shares} \\times \\text{MV} = 50 \\times 25 = ₹\\,1250$",
            },
            {
              mr: "**(2) एका शेअरवरील लाभांश** (दर्शनी किंमतीवर) $= 10 \\times \\frac{30}{100} = ₹\\,3$. म्हणून $50$ शेअर्सवरील एकूण लाभांश $= 50 \\times 3 = ₹\\,150$",
              semi: "**(2) Dividend per share** $= 30\\% \\text{ of FV} = \\frac{30}{100} \\times 10 = ₹\\,3$. Total dividend $= 50 \\times 3 = ₹\\,150$",
              en: "**(2) Dividend per share** $= 30\\% \\text{ of FV} = \\frac{30}{100} \\times 10 = ₹\\,3$. Total dividend $= 50 \\times 3 = ₹\\,150$",
            },
            {
              mr: "**(3) परताव्याचा दर** $= \\frac{\\text{मिळालेला एकूण लाभांश}}{\\text{एकूण गुंतवणूक}} \\times 100 = \\frac{150}{1250} \\times 100 = 12\\%$",
              semi: "**(3) Rate of return** $= \\frac{150}{1250} \\times 100 = 12\\%$",
              en: "**(3) Rate of return** $= \\frac{\\text{Total dividend}}{\\text{Sum invested}} \\times 100 = \\frac{150}{1250} \\times 100 = 12\\%$",
            },
          ],
          finalAnswer: {
            mr: "(1) ₹ $1250$, (2) ₹ $150$, (3) $12\\%$",
            semi: "(1) ₹ $1250$, (2) ₹ $150$, (3) $12\\%$",
            en: "(1) Sum invested = ₹ $1250$, (2) Dividend = ₹ $150$, (3) Rate of return = $12\\%$",
          },
          markingScheme: {
            mr: "प्रत्येक उपप्रश्नास **१ गुण** ($1 + 1 + 1 = 3$ गुण).",
            semi: "प्रत्येक subquestion ला **1 Mark** ($1 + 1 + 1 = 3$ Marks).",
            en: "1 Mark each for (1) Sum invested, (2) Total dividend, and (3) Rate of return.",
          },
        },
        {
          id: "2024-alg-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "एक नाणे व एक फासा एकाच वेळी फेकले असता. खालील घटनांची संभाव्यता काढा :",
            semi: "एक नाणे (coin) आणि एक फासा (die) एकाच वेळी फेकले तर खालील events ची probability काढा :",
            en: "One coin and a die are thrown simultaneously. Find the probability of the following events :",
          },
          subPrompts: [
            {
              label: "Event A",
              text: { mr: "घटना A : छाप व मूळ संख्या मिळणे अशी आहे.", semi: "छाप व मूळ संख्या (Head and prime number) मिळणे.", en: "To get a head and a prime number." },
            },
            {
              label: "Event B",
              text: { mr: "घटना B : काटा व विषम संख्या मिळणे अशी आहे.", semi: "काटा व विषम संख्या (Tail and odd number) मिळणे.", en: "To get a tail and an odd number." },
            },
          ],
          answerChecks: [
            {
              label: { mr: "$P(A) =$", semi: "$P(A) =$", en: "$P(A) =$" },
              accepted: ["1/4", "3/12"],
              placeholder: "1/4",
            },
            {
              label: { mr: "$P(B) =$", semi: "$P(B) =$", en: "$P(B) =$" },
              accepted: ["1/4", "3/12"],
              placeholder: "1/4",
            },
          ],
          solutionSteps: [
            {
              mr: "नमुना अवकाश: $$S = \\{\\text{H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6}\\}$$ म्हणून $n(S) = 12$.",
              semi: "Sample space: $S = \\{\\text{H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6}\\}$, $n(S) = 12$.",
              en: "Sample space: $S = \\{\\text{H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6}\\}$, so $n(S) = 12$.",
            },
            {
              mr: "घटना $A$ (छाप व मूळ संख्या $2, 3, 5$): $$A = \\{\\text{H2, H3, H5}\\}, \\quad n(A) = 3$$",
              semi: "Event $A$ (Head + Prime $2, 3, 5$): $A = \\{\\text{H2, H3, H5}\\}$, $n(A) = 3$.",
              en: "Event $A$ (head and prime numbers $2, 3, 5$): $A = \\{\\text{H2, H3, H5}\\}$, so $n(A) = 3$.",
            },
            {
              mr: "$$P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{12} = \\frac{1}{4}$$",
              semi: "$$P(A) = \\frac{3}{12} = \\frac{1}{4}$$",
              en: "$$P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{12} = \\frac{1}{4}$$",
            },
            {
              mr: "घटना $B$ (काटा व विषम संख्या $1, 3, 5$): $$B = \\{\\text{T1, T3, T5}\\}, \\quad n(B) = 3$$",
              semi: "Event $B$ (Tail + Odd $1, 3, 5$): $B = \\{\\text{T1, T3, T5}\\}$, $n(B) = 3$.",
              en: "Event $B$ (tail and odd numbers $1, 3, 5$): $B = \\{\\text{T1, T3, T5}\\}$, so $n(B) = 3$.",
            },
            {
              mr: "$$P(B) = \\frac{n(B)}{n(S)} = \\frac{3}{12} = \\frac{1}{4}$$",
              semi: "$$P(B) = \\frac{3}{12} = \\frac{1}{4}$$",
              en: "$$P(B) = \\frac{n(B)}{n(S)} = \\frac{3}{12} = \\frac{1}{4}$$",
            },
          ],
          finalAnswer: {
            mr: "$P(A) = \\dfrac{1}{4}$ आणि $P(B) = \\dfrac{1}{4}$",
            semi: "$P(A) = \\dfrac{1}{4}$, $P(B) = \\dfrac{1}{4}$",
            en: "$P(A) = \\dfrac{1}{4}$ and $P(B) = \\dfrac{1}{4}$",
          },
          markingScheme: {
            mr: "$S$ व $n(S)=12$: **१ गुण** • $A$ व $P(A)=\\frac{1}{4}$: **१ गुण** • $B$ व $P(B)=\\frac{1}{4}$: **१ गुण**.",
            semi: "$S$ & $n(S)$: **1 Mark** • $P(A)$: **1 Mark** • $P(B)$: **1 Mark**.",
            en: "1 Mark for $S$ & $n(S)=12$ • 1 Mark for $A$ & $P(A)$ • 1 Mark for $B$ & $P(B)$.",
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
        en: "4. Solve the following subquestions (any two) :",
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
          id: "2024-alg-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे (HOTS)",
            semi: "Ch. 2 • Quadratic Equations (HOTS)",
            en: "Ch. 2 • Quadratic Equations (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "एक टाकी दोन नळाच्या साहाय्याने $6$ तासात पूर्ण भरते. ती टाकी भरण्यास लहान नळाला मोठ्या नळापेक्षा $5$ तास जास्त लागतात तर प्रत्येक नळाने ती टाकी भरण्यास किती वेळ लागेल ?",
            semi: "एक टाकी दोन नळांनी $6$ तासांत भरते. लहान नळाला एकट्याला मोठ्या नळापेक्षा $5$ तास जास्त लागतात, तर प्रत्येक नळाने टाकी भरण्यास किती वेळ लागेल ?",
            en: "A tank can be filled up by two taps in $6$ hours. The smaller tap alone takes $5$ hours more than the bigger tap alone. Find the time required by each tap to fill the tank separately.",
          },
          answerChecks: [
            {
              label: { mr: "मोठा नळ (तास)", semi: "Bigger tap (hrs)", en: "Bigger tap (hrs)" },
              accepted: ["10", "10hrs", "10hours"],
              placeholder: "10",
            },
            {
              label: { mr: "लहान नळ (तास)", semi: "Smaller tap (hrs)", en: "Smaller tap (hrs)" },
              accepted: ["15", "15hrs", "15hours"],
              placeholder: "15",
            },
          ],
          solutionSteps: [
            {
              mr: "समजा मोठ्या नळाला टाकी भरण्यास $x$ तास लागतात, तर लहान नळाला $(x + 5)$ तास लागतील.",
              semi: "समजा मोठ्या नळाला $x$ तास आणि लहान नळाला $(x + 5)$ तास लागतात.",
              en: "Let the bigger tap take $x$ hours alone, so the smaller tap takes $(x + 5)$ hours alone.",
            },
            {
              mr: "$1$ तासात मोठ्या नळाने भरलेला भाग $= \\frac{1}{x}$, लहान नळाने भरलेला भाग $= \\frac{1}{x + 5}$, आणि दोन्ही मिळून $1$ तासात भरलेला भाग $= \\frac{1}{6}$.",
              semi: "$1$ तासाचे काम: मोठा नळ $= \\frac{1}{x}$, लहान नळ $= \\frac{1}{x+5}$, एकत्र $= \\frac{1}{6}$.",
              en: "Part filled in $1$ hour: bigger tap $= \\frac{1}{x}$, smaller tap $= \\frac{1}{x + 5}$, together $= \\frac{1}{6}$.",
            },
            {
              mr: "$$\\frac{1}{x} + \\frac{1}{x + 5} = \\frac{1}{6} \\implies \\frac{x + 5 + x}{x(x + 5)} = \\frac{1}{6}$$",
              semi: "$$\\frac{1}{x} + \\frac{1}{x + 5} = \\frac{1}{6} \\implies \\frac{2x + 5}{x^2 + 5x} = \\frac{1}{6}$$",
              en: "$$\\frac{1}{x} + \\frac{1}{x + 5} = \\frac{1}{6} \\implies \\frac{2x + 5}{x^2 + 5x} = \\frac{1}{6}$$",
            },
            {
              mr: "$$x^2 + 5x = 6(2x + 5) \\implies x^2 + 5x = 12x + 30 \\implies x^2 - 7x - 30 = 0$$",
              semi: "$$x^2 + 5x = 12x + 30 \\implies x^2 - 7x - 30 = 0$$",
              en: "$$x^2 + 5x = 12x + 30 \\implies x^2 - 7x - 30 = 0$$",
            },
            {
              mr: "$$(x - 10)(x + 3) = 0 \\implies x = 10 \\quad \\text{किंवा} \\quad x = -3$$",
              semi: "$$(x - 10)(x + 3) = 0 \\implies x = 10 \\quad \\text{or} \\quad x = -3$$",
              en: "$$(x - 10)(x + 3) = 0 \\implies x = 10 \\quad \\text{or} \\quad x = -3$$",
            },
            {
              mr: "वेळ कधीही ऋण नसतो ($x \\neq -3$), म्हणून $x = 10$ तास आणि लहान नळ $= x + 5 = 15$ तास.",
              semi: "वेळ negative नसतो, म्हणून $x = 10$ तास व लहान नळ $= 10 + 5 = 15$ तास.",
              en: "Since time cannot be negative, $x = 10$ hours (bigger tap) and $x + 5 = 15$ hours (smaller tap).",
            },
          ],
          finalAnswer: {
            mr: "मोठा नळ: **१० तास**, लहान नळ: **१५ तास**",
            semi: "मोठा नळ $= 10$ तास, लहान नळ $= 15$ तास",
            en: "Bigger tap takes **$10$ hours** and smaller tap takes **$15$ hours** separately.",
          },
          markingScheme: {
            mr: "चल मानणे व १ तासाचे काम: **१ गुण** • समीकरण $x^2-7x-30=0$: **१ गुण** • अवयव व उकल $x=10$: **१ गुण** • दोन्ही नळांची उत्तरे व कारण: **१ गुण**.",
            semi: "1 hour work equation: **1** • Quadratic form: **1** • Solving: **1** • Both answers ($10, 15$ hrs): **1 Mark**.",
            en: "1 Mark for framing equation • 1 Mark for $x^2 - 7x - 30 = 0$ • 1 Mark for roots & discarding $-3$ • 1 Mark for final answer ($10, 15$ hrs).",
          },
        },
        {
          id: "2024-alg-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी",
            semi: "Ch. 6 • Statistics",
            en: "Ch. 6 • Statistics",
          },
          type: "solve",
          prompt: {
            mr: "एका परीक्षेच्या निकालाच्या टक्केवारीचे वर्ग आणि त्या वर्गात असणारी विद्यार्थी संख्या खालील सारणीत दिली आहे. या सारणीवरून आयतालेख न काढता वारंवारता बहुभुज काढा :",
            semi: "खालील table वरून **आयतालेख न काढता वारंवारता बहुभुज (Frequency polygon without histogram)** काढा :",
            en: "The following table shows the classification of percentage of marks of students and the number of students. Draw frequency polygon from the table without drawing histogram :",
          },
          table: {
            headers: [
              { mr: "निकाल (टक्के)", semi: "Result (Percentage)", en: "Result (Percentage)" },
              { mr: "विद्यार्थी संख्या", semi: "Number of Students", en: "Number of Students" },
            ],
            rows: [
              ["20–40", "25"],
              ["40–60", "65"],
              ["60–80", "80"],
              ["80–100", "15"],
            ],
          },
          solutionSteps: [
            {
              mr: "आयतालेख न काढता वारंवारता बहुभुज काढण्यासाठी आधीचा $0 - 20$ व पुढचा $100 - 120$ हे $0$ वारंवारतेचे वर्ग घेऊन **वर्गमध्य (Class mark)** व बिंदूंचे निर्देशक काढा:",
              semi: "बहुभुज बंद करण्यासाठी आधीचा वर्ग $0 - 20$ (freq $0$) आणि शेवटचा वर्ग $100 - 120$ (freq $0$) घेऊन coordinates सारणी:",
              en: "Take two additional zero-frequency classes ($0 - 20$ before the first and $100 - 120$ after the last) and find class marks & coordinates:",
            },
            {
              mr: "प्रमाण (Scale): $X$-अक्षावर $2\\ \\text{सेमी} = 20\\%$ आणि $Y$-अक्षावर $1\\ \\text{सेमी} = 10$ विद्यार्थी.",
              semi: "Scale: X-axis $2\\ \\text{cm} = 20\\%$, Y-axis $1\\ \\text{cm} = 10$ students.",
              en: "Scale: On X-axis $2\\ \\text{cm} = 20\\%$, On Y-axis $1\\ \\text{cm} = 10$ students.",
            },
          ],
          solutionTable: {
            headers: [
              { mr: "वर्ग (टक्के)", semi: "Class (%)", en: "Class (%)" },
              { mr: "वर्गमध्य ($x$)", semi: "Class Mark", en: "Class Mark" },
              { mr: "वारंवारता ($y$)", semi: "Frequency", en: "Frequency" },
              { mr: "बिंदूंचे निर्देशक", semi: "Coordinates $(x, y)$", en: "Coordinates $(x, y)$" },
            ],
            rows: [
              ["0–20", "10", "0", "(10, 0)"],
              ["20–40", "30", "25", "(30, 25)"],
              ["40–60", "50", "65", "(50, 65)"],
              ["60–80", "70", "80", "(70, 80)"],
              ["80–100", "90", "15", "(90, 15)"],
              ["100–120", "110", "0", "(110, 0)"],
            ],
          },
          solutionDiagram: "2024-alg-q4-2-polygon-sol",
          finalAnswer: {
            mr: "बिंदू $(10,0), (30,25), (50,65), (70,80), (90,15), (110,0)$ जोडून वारंवारता बहुभुज पूर्ण होतो.",
            semi: "Plot $(10,0), (30,25), (50,65), (70,80), (90,15), (110,0)$ and join consecutively.",
            en: "Plot $(10,0), (30,25), (50,65), (70,80), (90,15), (110,0)$ and join them with straight segments.",
          },
          markingScheme: {
            mr: "वर्गमध्य व निर्देशक सारणी ($0$-वारंवारतेच्या वर्गांसह): **२ गुण** • प्रमाण व अचूक आलेख: **२ गुण**.",
            semi: "Table with class marks & zero-freq endpoints: **2 Marks** • Scale & Graph plotting: **2 Marks**.",
            en: "2 Marks for table with class marks & coordinates • 2 Marks for axes/scale & plotting frequency polygon.",
          },
        },
        {
          id: "2024-alg-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी (HOTS)",
            semi: "Ch. 3 • Arithmetic Progression (HOTS)",
            en: "Ch. 3 • Arithmetic Progression (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "कविताने एका महिला बचत गटात महिन्याच्या पहिल्या दिवशी $20$ रुपये, दुसऱ्या दिवशी $40$ रुपये व तिसऱ्या दिवशी $60$ रुपये अशा प्रकारे पैसे गुंतविल्यास तिची फेब्रुवारी $2020$ या महिन्याची एकूण बचत किती ?",
            semi: "कविताने 'Mahila Bachat Gat' मध्ये पहिल्या दिवशी ₹ $20$, दुसऱ्या दिवशी ₹ $40$, तिसऱ्या दिवशी ₹ $60$ अशी बचत केली, तर **फेब्रुवारी 2020** ची तिची एकूण बचत किती ?",
            en: "In a 'Mahila Bachat Gat' Kavita invested from the first day of month ₹ $20$ on first day, ₹ $40$ on second day and ₹ $60$ on third day. If she saves like this, then what would be her total saving in the month of February $2020$ ?",
          },
          answerChecks: [
            {
              label: { mr: "एकूण बचत (₹)", semi: "Total saving (₹)", en: "Total saving (₹)" },
              accepted: ["8700"],
              placeholder: "8700",
            },
          ],
          solutionSteps: [
            {
              mr: "दैनंदिन बचत: $20, 40, 60, \\ldots$ ही अंकगणिती श्रेढी आहे, जिथे $a = 20$ आणि $d = 40 - 20 = 20$.",
              semi: "बचतीची श्रेढी: $20, 40, 60, \\ldots \\implies a = 20, d = 20$.",
              en: "Daily savings form an A.P.: $20, 40, 60, \\ldots$ with $a = 20$ and $d = 40 - 20 = 20$.",
            },
            {
              mr: "महत्त्वाचे: **२०२० हे लीप वर्ष (Leap Year)** आहे ($2020 \\div 4 = 505$), म्हणून **फेब्रुवारी २०२० मध्ये २९ दिवस** होते ($n = 29$).",
              semi: "**2020 हे Leap Year** असल्याने **February 2020 मध्ये 29 दिवस** आहेत, म्हणून $n = 29$.",
              en: "Crucial: **$2020$ is a leap year** ($2020 \\div 4 = 505$), so February $2020$ had **$29$ days** ($n = 29$).",
            },
            {
              mr: "सूत्र: $$S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]$$",
              semi: "Formula: $$S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]$$",
              en: "Using $$S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]$$:",
            },
            {
              mr: "$$S_{29} = \\frac{29}{2}\\left[2(20) + (29 - 1)(20)\\right] = \\frac{29}{2}\\left[40 + 28 \\times 20\\right]$$",
              semi: "$$S_{29} = \\frac{29}{2}\\left[40 + 560\\right]$$",
              en: "$$S_{29} = \\frac{29}{2}\\left[2(20) + 28(20)\\right] = \\frac{29}{2}\\left[40 + 560\\right]$$",
            },
            {
              mr: "$$S_{29} = \\frac{29}{2} \\times 600 = 29 \\times 300 = ₹\\,8700$$",
              semi: "$$S_{29} = \\frac{29}{2} \\times 600 = 29 \\times 300 = ₹\\,8700$$",
              en: "$$S_{29} = \\frac{29}{2} \\times 600 = 29 \\times 300 = ₹\\,8700$$",
            },
          ],
          finalAnswer: {
            mr: "फेब्रुवारी २०२० या महिन्याची एकूण बचत **₹ ८,७००**",
            semi: "फेब्रुवारी 2020 ची एकूण बचत $= ₹\\,8,700$",
            en: "Kavita's total saving in February $2020$ is **₹ 8,700**.",
          },
          markingScheme: {
            mr: "श्रेढी व $a, d$: **१ गुण** • $2020$ लीप वर्ष $\\implies n=29$: **१ गुण** • $S_n$ सूत्र व मांडणी: **१ गुण** • अंतिम उत्तर ₹ $8700$: **१ गुण**.",
            semi: "A.P. & $a, d$: **1** • Leap year $n=29$: **1** • $S_n$ formula & steps: **1** • Answer ₹ 8700: **1 Mark**.",
            en: "1 Mark for A.P. ($a=20, d=20$) • 1 Mark for identifying leap year $n=29$ • 1 Mark for $S_n$ formula • 1 Mark for ₹ 8700.",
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
        en: "5. Solve the following subquestions (any one) :",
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
          id: "2024-alg-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी (वृत्तालेख)",
            semi: "Ch. 6 • Statistics (Pie Diagram)",
            en: "Ch. 6 • Statistics (Pie Diagram)",
          },
          type: "solve",
          prompt: {
            mr: "शाळेच्या प्रशासनाने एका वर्षी विविध खेळांवर खर्च केलेली रक्कम वृत्तालेखात दाखवली आहे. जर फुटबॉलवर खर्च केलेली रक्कम $9,000$ रुपये असेल, तर पुढील प्रश्नांची उत्तरे लिहा :",
            semi: "खालील pie diagram मध्ये शाळेने विविध खेळांवर खर्च केलेली रक्कम दाखवली आहे. जर Football वर खर्च केलेली रक्कम ₹ $9,000$ असेल, तर उत्तरे लिहा :",
            en: "In the given figure, the pie diagram represents the amount spent on different sports by a school administration in a year. If the money spent on football is ₹ $9,000$, answer the following questions :",
          },
          diagram: "2024-alg-q5-1-pie",
          subPrompts: [
            {
              label: "(a)",
              text: { mr: "खेळावर एकूण किती रक्कम खर्च केली ?", semi: "खेळांवर एकूण किती रक्कम खर्च केली?", en: "What is the total amount spent on sports ?" },
            },
            {
              label: "(b)",
              text: { mr: "क्रिकेटवर किती रक्कम खर्च केली ?", semi: "क्रिकेटवर किती रक्कम खर्च केली?", en: "What is the amount spent on cricket ?" },
            },
          ],
          answerChecks: [
            {
              label: { mr: "(a) एकूण खर्च (₹)", semi: "(a) Total (₹)", en: "(a) Total (₹)" },
              accepted: ["72000"],
              placeholder: "72000",
            },
            {
              label: { mr: "(b) क्रिकेट (₹)", semi: "(b) Cricket (₹)", en: "(b) Cricket (₹)" },
              accepted: ["32000"],
              placeholder: "32000",
            },
          ],
          solutionSteps: [
            {
              mr: "समजा खेळावर खर्च केलेली एकूण रक्कम $= x$ रुपये. फुटबॉलचा केंद्रीय कोन $= 45^\\circ$.",
              semi: "समजा एकूण खर्च $= ₹\\,x$. Football चा केंद्रीय कोन $= 45^\\circ$.",
              en: "Let total amount spent on sports be ₹ $x$. Central angle for Football $= 45^\\circ$.",
            },
            {
              mr: "**(a)** $\\text{केंद्रीय कोन} = \\frac{\\text{फुटबॉलवरील खर्च}}{\\text{एकूण खर्च}} \\times 360^\\circ \\implies 45 = \\frac{9000}{x} \\times 360$",
              semi: "**(a)** $45^\\circ = \\frac{9000}{x} \\times 360^\\circ$",
              en: "**(a)** $\\text{Central angle} = \\frac{\\text{Amount on football}}{\\text{Total amount}} \\times 360^\\circ \\implies 45 = \\frac{9000}{x} \\times 360$",
            },
            {
              mr: "$$x = \\frac{9000 \\times 360}{45} = 9000 \\times 8 = ₹\\,72,000$$",
              semi: "$$x = \\frac{9000 \\times 360}{45} = ₹\\,72,000$$",
              en: "$$x = \\frac{9000 \\times 360}{45} = 9000 \\times 8 = ₹\\,72,000$$",
            },
            {
              mr: "**(b)** क्रिकेटचा केंद्रीय कोन $= 160^\\circ$. म्हणून क्रिकेटवरील खर्च $= \\frac{160}{360} \\times 72000 = 160 \\times 200 = ₹\\,32,000$.",
              semi: "**(b)** क्रिकेटवरील खर्च $= \\frac{160}{360} \\times 72000 = ₹\\,32,000$.",
              en: "**(b)** Amount spent on cricket $= \\frac{160}{360} \\times 72000 = 160 \\times 200 = ₹\\,32,000$.",
            },
          ],
          finalAnswer: {
            mr: "(a) एकूण खर्च **₹ ७२,०००** • (b) क्रिकेटवरील खर्च **₹ ३२,०००**",
            semi: "(a) ₹ $72,000$ • (b) ₹ $32,000$",
            en: "(a) Total amount spent = ₹ $72,000$ • (b) Amount spent on cricket = ₹ $32,000$",
          },
          markingScheme: {
            mr: "केंद्रीय कोन सूत्र: **½ गुण** • (a) एकूण खर्च ₹ $72,000$: **१½ गुण** • (b) क्रिकेट ₹ $32,000$: **१ गुण**.",
            semi: "Formula: **½** • (a) ₹ 72,000: **1½** • (b) ₹ 32,000: **1 Mark**.",
            en: "½ Mark for central angle formula • 1½ Marks for total amount ₹ 72,000 • 1 Mark for cricket amount ₹ 32,000.",
          },
        },
        {
          id: "2024-alg-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations (Graph)",
            en: "Ch. 1 • Linear Equations (Graph)",
          },
          type: "solve",
          prompt: {
            mr: "$x + y = 4$ या समीकरणाचा आलेख काढा व खालील प्रश्नांची उत्तरे लिहा :",
            semi: "$x + y = 4$ चा graph काढा आणि प्रश्नांची उत्तरे लिहा :",
            en: "Draw the graph of the equation $x + y = 4$ and answer the following questions :",
          },
          subPrompts: [
            {
              label: "(a)",
              text: { mr: "रेषेने X व Y अक्षांशी तयार केलेल्या त्रिकोणाचा बाजूवरून प्रकार लिहा.", semi: "रेषेने X व Y अक्षांशी तयार केलेल्या triangle चा बाजूवरून प्रकार लिहा.", en: "Which type of triangle is formed by the line with X and Y-axes based on its sides." },
            },
            {
              label: "(b)",
              text: { mr: "त्या त्रिकोणाचे क्षेत्रफळ काढा.", semi: "त्या triangle चे area काढा.", en: "Find the area of that triangle." },
            },
          ],
          answerChecks: [
            {
              label: { mr: "(b) क्षेत्रफळ (चौ. एकक)", semi: "(b) Area (sq. units)", en: "(b) Area (sq. units)" },
              accepted: ["8"],
              placeholder: "8",
            },
          ],
          solutionSteps: [
            {
              mr: "$x + y = 4 \\implies y = 4 - x$ साठी बिंदू: $(0, 4), (2, 2), (4, 0)$ घेऊन आलेख काढला.",
              semi: "$y = 4 - x$ साठी points: $(0, 4), (2, 2), (4, 0)$.",
              en: "For $x + y = 4 \\implies y = 4 - x$, take points $(0, 4), (2, 2), (4, 0)$ and draw the line.",
            },
            {
              mr: "आकृतीत रेषा $X$-अक्षाला $A(4, 0)$ व $Y$-अक्षाला $B(0, 4)$ मध्ये छेदते. येथे $OA = 4$ एकक व $OB = 4$ एकक.",
              semi: "रेषा $X$-axis ला $A(4,0)$ आणि $Y$-axis ला $B(0,4)$ वर छेदते, म्हणून $OA = OB = 4$ units.",
              en: "The line cuts the X-axis at $A(4, 0)$ and Y-axis at $B(0, 4)$, so $OA = 4$ units and $OB = 4$ units.",
            },
            {
              mr: "**(a)** दोन बाजू समान ($OA = OB = 4$) असल्याने बाजूवरून हा **समद्विभुज त्रिकोण** (Isosceles triangle) आहे.",
              semi: "**(a)** $OA = OB = 4$ असल्यामुळे हा **समद्विभुज त्रिकोण (Isosceles triangle)** आहे.",
              en: "**(a)** Since $OA = OB = 4$ units, based on sides it is an **Isosceles triangle**.",
            },
            {
              mr: "**(b)** $\\triangle OAB$ चे क्षेत्रफळ $= \\frac{1}{2} \\times \\text{पाया} \\times \\text{उंची} = \\frac{1}{2} \\times 4 \\times 4 = 8$ चौ. एकक.",
              semi: "**(b)** $\\text{Area}(\\triangle OAB) = \\frac{1}{2} \\times 4 \\times 4 = 8$ sq. units.",
              en: "**(b)** $\\text{Area}(\\triangle OAB) = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times 4 \\times 4 = 8$ sq. units.",
            },
          ],
          solutionDiagram: "2024-alg-q5-2-graph-sol",
          finalAnswer: {
            mr: "(a) **समद्विभुज त्रिकोण** (Isosceles) • (b) क्षेत्रफळ $= 8$ चौ. एकक",
            semi: "(a) **Isosceles triangle** • (b) **8 sq. units**",
            en: "(a) **Isosceles triangle** • (b) Area $= 8$ sq. units",
          },
          markingScheme: {
            mr: "सारणी व अचूक आलेख: **१½ गुण** • (a) समद्विभुज त्रिकोण: **½ गुण** • (b) क्षेत्रफळ $8$ चौ. एकक: **१ गुण**.",
            semi: "Graph: **1½** • (a) Isosceles: **½** • (b) Area 8 sq. units: **1 Mark**.",
            en: "1½ Marks for coordinates & graph • ½ Mark for Isosceles triangle • 1 Mark for Area = 8 sq. units.",
          },
        },
      ],
    },
  ],
};
