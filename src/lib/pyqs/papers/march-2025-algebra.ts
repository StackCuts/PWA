import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2025_ALGEBRA: PyqPaper = {
  id: "2025-march-algebra",
  year: 2025,
  session: {
    mr: "मार्च २०२५",
    semi: "March 2025",
    en: "March 2025",
  },
  examDate: "5 March 2025",
  subject: "algebra",
  paperCode: "Code (71) • Board Official (5 Mar 2025)",
  durationMinutes: 120,
  maxMarks: 40,
  highlights: {
    mr: "संपूर्ण ४० गुण • सारणी कृती, शेअर्स, मध्य/मध्यक, आयतालेख व रक्तगट वृत्तालेख",
    semi: "March 2025 Official • 40 Marks, Table Activity, Shares, Median & Pie Chart",
    en: "March 2025 Official • 40 Marks, Table Activity, Shares, Histogram & Pie Chart",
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
  ],
  sections: [
    {
      id: "q1a",
      shortNav: "Q.1(A)",
      title: {
        mr: "१. (A) पुढील प्रत्येक उपप्रश्नासाठी चार पर्यायी उत्तरे दिली आहेत. त्यांपैकी अचूक पर्याय निवडून त्याचे वर्णाक्षर लिहा :",
        semi: "1. (A) अचूक पर्याय निवडून वर्णाक्षर लिहा (Choose the correct alternative) :",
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
          id: "2025-alg-1a-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations in Two Variables",
            en: "Ch. 1 • Linear Equations in Two Variables",
          },
          type: "mcq",
          prompt: {
            mr: "$\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}$ या निश्चयकाची कोटी लिहा :",
            semi: "$\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}$ या determinant ची degree लिहा :",
            en: "Write the degree of the given determinant :\n$$\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}$$",
          },
          options: [
            { label: "A", text: { mr: "$1$", semi: "$1$", en: "$1$" } },
            { label: "B", text: { mr: "$2$", semi: "$2$", en: "$2$" } },
            { label: "C", text: { mr: "$3$", semi: "$3$", en: "$3$" } },
            { label: "D", text: { mr: "$4$", semi: "$4$", en: "$4$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "दिलेला निश्चयक $2 \\times 2$ कोटीचा आहे (प्रत्येक गुणाकार पदात $2$ घटक असल्यामुळे कोटी $= 2$).",
              semi: "दिलेला determinant हा $2 \\times 2$ क्रम/order चा असल्याने त्याची degree $2$ आहे.",
              en: "The determinant has $2$ rows and $2$ columns (each cross-product term has degree $2$), so the degree of the determinant is $2$.",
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
          id: "2025-alg-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "mcq",
          prompt: {
            mr: "खालीलपैकी कोणते वर्गसमीकरण आहे ?",
            semi: "खालीलपैकी कोणते quadratic equation आहे ?",
            en: "Which one is the quadratic equation ?",
          },
          options: [
            { label: "A", text: { mr: "$\\frac{5}{x} - 3 = x^2$", semi: "$\\frac{5}{x} - 3 = x^2$", en: "$\\frac{5}{x} - 3 = x^2$" } },
            { label: "B", text: { mr: "$x(x + 5) = 2$", semi: "$x(x + 5) = 2$", en: "$x(x + 5) = 2$" } },
            { label: "C", text: { mr: "$n - 1 = 2n$", semi: "$n - 1 = 2n$", en: "$n - 1 = 2n$" } },
            { label: "D", text: { mr: "$\\frac{1}{x^2}(x + 2) = x$", semi: "$\\frac{1}{x^2}(x + 2) = x$", en: "$\\frac{1}{x^2}(x + 2) = x$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "$x(x + 5) = 2 \\implies x^2 + 5x - 2 = 0$, याचे सामान्य रूप $ax^2 + bx + c = 0$ असून मोठा घातांक $2$ आहे. पर्याय (A) व (D) मध्ये $x^3$ पद येते तर (C) रेषीय आहे.",
              semi: "$x(x + 5) = 2 \\implies x^2 + 5x - 2 = 0$ हे $ax^2 + bx + c = 0$ रूपातील वर्गसमीकरण आहे.",
              en: "$x(x + 5) = 2 \\implies x^2 + 5x - 2 = 0$, which is in the standard quadratic form $ax^2 + bx + c = 0$ ($a \\neq 0$). Options (A) and (D) become cubic, while (C) is linear.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $x(x + 5) = 2$**",
            semi: "पर्याय **(B) $x(x + 5) = 2$**",
            en: "Option **(B) $x(x + 5) = 2$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
          },
        },
        {
          id: "2025-alg-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "mcq",
          prompt: {
            mr: "खालील अंकगणिती श्रेढीचा साधारण फरक काढा : $4, 4, 4, \\ldots$",
            semi: "दिलेल्या A.P. चा common difference काढा : $4, 4, 4, \\ldots$",
            en: "Find the common difference of the following A.P. : $4, 4, 4, \\ldots$",
          },
          options: [
            { label: "A", text: { mr: "$1$", semi: "$1$", en: "$1$" } },
            { label: "B", text: { mr: "$8$", semi: "$8$", en: "$8$" } },
            { label: "C", text: { mr: "$4$", semi: "$4$", en: "$4$" } },
            { label: "D", text: { mr: "$0$", semi: "$0$", en: "$0$" } },
          ],
          correctOption: "D",
          solutionSteps: [
            {
              mr: "$t_1 = 4$, $t_2 = 4$. साधारण फरक $d = t_2 - t_1 = 4 - 4 = 0$.",
              semi: "$d = t_2 - t_1 = 4 - 4 = 0$.",
              en: "Here $t_1 = 4$ and $t_2 = 4$, so common difference $d = t_2 - t_1 = 4 - 4 = 0$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(D) $0$**",
            semi: "पर्याय **(D) $0$**",
            en: "Option **(D) $0$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(D)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(D)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(D)**.",
          },
        },
        {
          id: "2025-alg-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "mcq",
          prompt: {
            mr: "खालील पर्यायांपैकी कोणती संभाव्यता असू शकणार नाही ?",
            semi: "खालीलपैकी कोणती संख्या probability असू शकत नाही ?",
            en: "Which number cannot represent a probability ?",
          },
          options: [
            { label: "A", text: { mr: "$\\frac{2}{3}$", semi: "$\\frac{2}{3}$", en: "$\\frac{2}{3}$" } },
            { label: "B", text: { mr: "$1.5$", semi: "$1.5$", en: "$1.5$" } },
            { label: "C", text: { mr: "$15\\%$", semi: "$15\\%$", en: "$15\\%$" } },
            { label: "D", text: { mr: "$0.7$", semi: "$0.7$", en: "$0.7$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "कोणत्याही घटनेची संभाव्यता नेहमी $0 \\le P(A) \\le 1$ असते. येथे $1.5 > 1$ असल्याने $1.5$ ही संभाव्यता असू शकत नाही.",
              semi: "संभाव्यता नेहमी $0$ ते $1$ च्या दरम्यान असते ($0 \\le P(A) \\le 1$). $1.5 > 1$ असल्याने ती probability असू शकत नाही.",
              en: "Probability of any event always satisfies $0 \\le P(E) \\le 1$. Since $1.5 > 1$, it cannot represent a probability.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $1.5$**",
            semi: "पर्याय **(B) $1.5$**",
            en: "Option **(B) $1.5$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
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
          id: "2025-alg-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "जर $2x + y = 7$ आणि $x + 2y = 11$, तर $x + y$ ची किंमत काढा.",
            semi: "जर $2x + y = 7$ आणि $x + 2y = 11$, तर $x + y$ ची किंमत काढा.",
            en: "If $2x + y = 7$ and $x + 2y = 11$, then find the value of $x + y$.",
          },
          answerChecks: [
            {
              label: { mr: "$x + y =$", semi: "$x + y =$", en: "$x + y =$" },
              accepted: ["6"],
            },
          ],
          solutionSteps: [
            {
              mr: "दोन्ही समीकरणांची बेरीज करून: $$(2x + y) + (x + 2y) = 7 + 11 \\implies 3x + 3y = 18$$",
              semi: "Adding both equations: $$3x + 3y = 18$$",
              en: "Adding both equations: $$(2x + y) + (x + 2y) = 7 + 11 \\implies 3x + 3y = 18$$",
            },
            {
              mr: "दोन्ही बाजूंना $3$ ने भागून: $$x + y = \\frac{18}{3} = 6$$",
              semi: "Dividing both sides by $3$: $$x + y = 6$$",
              en: "Dividing both sides by $3$: $$x + y = \\frac{18}{3} = 6$$",
            },
          ],
          finalAnswer: {
            mr: "$x + y = 6$",
            semi: "$x + y = 6$",
            en: "**$x + y = 6$**",
          },
          markingScheme: {
            mr: "समीकरणांची बेरीज $3x + 3y = 18$: **½ गुण** • उत्तर $6$: **½ गुण**.",
            semi: "Adding equations: **½ Mark** • $x + y = 6$: **½ Mark**.",
            en: "½ Mark for adding equations • ½ Mark for $x + y = 6$.",
          },
        },
        {
          id: "2025-alg-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "solve",
          prompt: {
            mr: "$t_n = 3n - 4$ या क्रमिकेचे पहिले पद काढा.",
            semi: "$t_n = 3n - 4$ या sequence चे पहिले पद ($t_1$) काढा.",
            en: "Find the first term of the given sequence : $t_n = 3n - 4$.",
          },
          answerChecks: [
            {
              label: { mr: "पहिले पद ($t_1$) =", semi: "$t_1 =$", en: "$t_1 =$" },
              accepted: ["-1"],
            },
          ],
          solutionSteps: [
            {
              mr: "$n = 1$ ठेवल्यास: $$t_1 = 3(1) - 4 = 3 - 4 = -1$$",
              semi: "Put $n = 1$: $$t_1 = 3(1) - 4 = -1$$",
              en: "Substituting $n = 1$: $$t_1 = 3(1) - 4 = 3 - 4 = -1$$",
            },
          ],
          finalAnswer: {
            mr: "पहिले पद $t_1 = -1$",
            semi: "First term $t_1 = -1$",
            en: "First term **$t_1 = -1$**.",
          },
          markingScheme: {
            mr: "$n = 1$ मांडणी: **½ गुण** • उत्तर $-1$: **½ गुण**.",
            semi: "Putting $n = 1$: **½ Mark** • Answer $-1$: **½ Mark**.",
            en: "½ Mark for substituting $n = 1$ • ½ Mark for $-1$.",
          },
        },
        {
          id: "2025-alg-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "solve",
          prompt: {
            mr: "GSTIN मध्ये एकूण किती अंकाक्षरे असतात ?",
            semi: "GSTIN च्या रचनेत एकूण किती alpha numerals असतात ?",
            en: "How many alpha numerals are there in the format of GSTIN ?",
          },
          answerChecks: [
            {
              label: { mr: "एकूण अंकाक्षरे =", semi: "Alpha numerals =", en: "Alpha numerals =" },
              accepted: ["15"],
            },
          ],
          solutionSteps: [
            {
              mr: "GSTIN (Goods and Services Tax Identification Number) मध्ये राज्य कोड + PAN + तपासणी अंकांसह एकूण **$15$** अंकाक्षरे असतात.",
              semi: "GSTIN format मध्ये एकूण **$15$** alpha-numerals असतात.",
              en: "The GSTIN format consists of **$15$** alpha numerals (2-digit state code + 10-character PAN + 3 entity/check characters).",
            },
          ],
          finalAnswer: {
            mr: "GSTIN मध्ये **$15$** अंकाक्षरे असतात.",
            semi: "GSTIN मध्ये **$15$** alpha-numerals असतात.",
            en: "There are **$15$** alpha numerals in GSTIN.",
          },
          markingScheme: {
            mr: "अचूक उत्तर **$15$**: **१ गुण**.",
            semi: "Answer **$15$**: **1 Mark**.",
            en: "1 Mark for writing **$15$**.",
          },
        },
        {
          id: "2025-alg-1b-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "दोन नाणी एकाच वेळी फेकली असता नमुना अवकाश ‘$S$’ लिहा.",
            semi: "दोन नाणी एकाच वेळी फेकली असता sample space ‘$S$’ लिहा.",
            en: "Two coins are tossed simultaneously. Write the sample space ‘$S$’.",
          },
          solutionSteps: [
            {
              mr: "प्रत्येक नाण्यावर छापा ($H$) किंवा काटा ($T$) येऊ शकतो. म्हणून नमुना अवकाश: $$S = \\{HH, HT, TH, TT\\}$$",
              semi: "Each coin shows Head ($H$) or Tail ($T$). Sample space: $$S = \\{HH, HT, TH, TT\\}$$",
              en: "Each coin can show Head ($H$) or Tail ($T$). Thus the sample space is: $$S = \\{HH, HT, TH, TT\\}$$",
            },
          ],
          finalAnswer: {
            mr: "$S = \\{HH, HT, TH, TT\\}$",
            semi: "$S = \\{HH, HT, TH, TT\\}$",
            en: "**$S = \\{HH, HT, TH, TT\\}$**",
          },
          markingScheme: {
            mr: "सर्व ४ घटक असलेला अचूक नमुना अवकाश $S$: **१ गुण**.",
            semi: "Correct sample space $S$: **1 Mark**.",
            en: "1 Mark for writing all $4$ outcomes in $S$.",
          },
        },
      ],
    },
    {
      id: "q2a",
      shortNav: "Q.2(A)",
      title: {
        mr: "२. (A) खालीलपैकी कोणत्याही दोन कृती पूर्ण करून लिहा :",
        semi: "2. (A) कोणतीही दोन कृती पूर्ण करा (Complete any two activities) :",
        en: "2. (A) Complete and write any two activities from the following :",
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
          id: "2025-alg-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "activity",
          prompt: {
            mr: "$x + 2y = 4$ या समीकरणाचा आलेख काढण्यासाठी खालील सारणी पूर्ण करा :",
            semi: "$x + 2y = 4$ या equation चा graph काढण्यासाठी खालील table पूर्ण करा :",
            en: "Complete the following table to draw the graph of $x + 2y = 4$ :",
          },
          table: {
            headers: [
              { mr: "चल / बिंदू", semi: "Variable", en: "Variable" },
              { mr: "बिंदू १", semi: "Point 1", en: "Point 1" },
              { mr: "बिंदू २", semi: "Point 2", en: "Point 2" },
            ],
            rows: [
              ["$x$", "$-2$", "[[box:0]]"],
              ["$y$", "[[box:1]]", "$1$"],
              ["$(x, y)$", "[[box:2]]", "[[box:3]]"],
            ],
          },
          activityBoxes: [
            { mr: "$2$", semi: "$2$", en: "$2$" },
            { mr: "$3$", semi: "$3$", en: "$3$" },
            { mr: "$(-2, 3)$", semi: "$(-2, 3)$", en: "$(-2, 3)$" },
            { mr: "$(2, 1)$", semi: "$(2, 1)$", en: "$(2, 1)$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$2$", semi: "$2$", en: "$2$" },
              { mr: "$-2$", semi: "$-2$", en: "$-2$" },
              { mr: "$3$", semi: "$3$", en: "$3$" },
            ],
            [
              { mr: "$3$", semi: "$3$", en: "$3$" },
              { mr: "$1$", semi: "$1$", en: "$1$" },
              { mr: "$2$", semi: "$2$", en: "$2$" },
            ],
            [
              { mr: "$(-2, 3)$", semi: "$(-2, 3)$", en: "$(-2, 3)$" },
              { mr: "$(3, -2)$", semi: "$(3, -2)$", en: "$(3, -2)$" },
              { mr: "$(-2, 2)$", semi: "$(-2, 2)$", en: "$(-2, 2)$" },
            ],
            [
              { mr: "$(2, 1)$", semi: "$(2, 1)$", en: "$(2, 1)$" },
              { mr: "$(1, 2)$", semi: "$(1, 2)$", en: "$(1, 2)$" },
              { mr: "$(-2, 1)$", semi: "$(-2, 1)$", en: "$(-2, 1)$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "१) $x = -2$ ठेवता: $-2 + 2y = 4 \\implies 2y = 6 \\implies y = 3$, म्हणून बिंदू $(-2, 3)$.\n२) $y = 1$ ठेवता: $x + 2(1) = 4 \\implies x = 2$, म्हणून बिंदू $(2, 1)$.",
              semi: "1) $x = -2 \\implies 2y = 6 \\implies y = 3$, point $(-2, 3)$.\n2) $y = 1 \\implies x + 2 = 4 \\implies x = 2$, point $(2, 1)$.",
              en: "1) Substituting $x = -2$: $-2 + 2y = 4 \\implies 2y = 6 \\implies y = 3$, so $(x, y) = (-2, 3)$.\n2) Substituting $y = 1$: $x + 2(1) = 4 \\implies x = 2$, so $(x, y) = (2, 1)$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $2$, $3$, $(-2, 3)$, $(2, 1)$",
            semi: "Boxes: $2$, $3$, $(-2, 3)$, $(2, 1)$",
            en: "Boxes: $2$, $3$, $(-2, 3)$, $(2, 1)$",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2025-alg-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "activity",
          prompt: {
            mr: "वर्गसमीकरण तयार करण्यासाठी खालील कृती पूर्ण करा :",
            semi: "Quadratic equation तयार करण्यासाठी खालील कृती पूर्ण करा :",
            en: "Complete the following activity to form a quadratic equation :",
          },
          activityIntro: {
            mr: "कृती :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "मी एक वर्गसमीकरण आहे. $\\downarrow$ माझे सामान्य रूप [[box:0]] आहे.",
                semi: "I am a quadratic equation. $\\downarrow$ My standard form is [[box:0]].",
                en: "I am a quadratic equation. $\\downarrow$ My standard form is [[box:0]].",
              },
            },
            {
              template: {
                mr: "माझी मुळे $5$ व $12$ आहेत.",
                semi: "My roots are $5$ and $12$.",
                en: "My roots are $5$ and $12$.",
              },
            },
            {
              template: {
                mr: "माझ्या मुळांची बेरीज [[box:1]] आहे.",
                semi: "Sum of my roots is [[box:1]].",
                en: "Sum of my roots is [[box:1]].",
              },
            },
            {
              template: {
                mr: "माझ्या मुळांचा गुणाकार [[box:2]] आहे.",
                semi: "Product of my roots is [[box:2]].",
                en: "Product of my roots is [[box:2]].",
              },
            },
            {
              template: {
                mr: "माझे वर्गसमीकरण [[box:3]] हे आहे.",
                semi: "My quadratic equation is [[box:3]].",
                en: "My quadratic equation is [[box:3]].",
              },
            },
          ],
          activityBoxes: [
            { mr: "$ax^2 + bx + c = 0$", semi: "$ax^2 + bx + c = 0$", en: "$ax^2 + bx + c = 0$" },
            { mr: "$17$", semi: "$17$", en: "$17$" },
            { mr: "$60$", semi: "$60$", en: "$60$" },
            { mr: "$x^2 - 17x + 60 = 0$", semi: "$x^2 - 17x + 60 = 0$", en: "$x^2 - 17x + 60 = 0$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$ax^2 + bx + c = 0$", semi: "$ax^2 + bx + c = 0$", en: "$ax^2 + bx + c = 0$" },
              { mr: "$ax + by + c = 0$", semi: "$ax + by + c = 0$", en: "$ax + by + c = 0$" },
              { mr: "$ax^2 + bx = 0$", semi: "$ax^2 + bx = 0$", en: "$ax^2 + bx = 0$" },
            ],
            [
              { mr: "$17$", semi: "$17$", en: "$17$" },
              { mr: "$7$", semi: "$7$", en: "$7$" },
              { mr: "$60$", semi: "$60$", en: "$60$" },
            ],
            [
              { mr: "$60$", semi: "$60$", en: "$60$" },
              { mr: "$17$", semi: "$17$", en: "$17$" },
              { mr: "$5$", semi: "$5$", en: "$5$" },
            ],
            [
              { mr: "$x^2 - 17x + 60 = 0$", semi: "$x^2 - 17x + 60 = 0$", en: "$x^2 - 17x + 60 = 0$" },
              { mr: "$x^2 + 17x + 60 = 0$", semi: "$x^2 + 17x + 60 = 0$", en: "$x^2 + 17x + 60 = 0$" },
              { mr: "$x^2 - 60x + 17 = 0$", semi: "$x^2 - 60x + 17 = 0$", en: "$x^2 - 60x + 17 = 0$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "सामान्य रूप $ax^2 + bx + c = 0$. मुळे $\\alpha = 5, \\beta = 12$: बेरीज $\\alpha + \\beta = 5 + 12 = 17$, गुणाकार $\\alpha\\beta = 5 \\times 12 = 60$. म्हणून समीकरण $x^2 - (\\alpha+\\beta)x + \\alpha\\beta = 0 \\implies x^2 - 17x + 60 = 0$.",
              semi: "Standard form $ax^2 + bx + c = 0$. $\\alpha + \\beta = 17$, $\\alpha\\beta = 60$, म्हणून $x^2 - 17x + 60 = 0$.",
              en: "Standard form is $ax^2 + bx + c = 0$. Sum $= 5 + 12 = 17$, product $= 5 \\times 12 = 60$, so equation is $x^2 - 17x + 60 = 0$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $ax^2 + bx + c = 0$, $17$, $60$, $x^2 - 17x + 60 = 0$",
            semi: "Boxes: $ax^2 + bx + c = 0$, $17$, $60$, $x^2 - 17x + 60 = 0$",
            en: "Boxes: $ax^2 + bx + c = 0$, $17$, $60$, $x^2 - 17x + 60 = 0$",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2025-alg-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "activity",
          prompt: {
            mr: "पुष्पमालाने $24,000$ रुपये गुंतवून $20$ रुपये दर्शनी किंमतीचे शेअर्स $4$ रुपये अधिमूल्याने घेतले, तर तिला किती शेअर्स मिळतील हे काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "पुष्पमालाने ₹ $24,000$ गुंतवून FV ₹ $20$ चे शेअर्स ₹ $4$ premium ने खरेदी केले, तर शेअर्सची संख्या काढण्यासाठी कृती पूर्ण करा :",
            en: "Pushpmala has invested ₹ $24,000$ and purchased shares of FV ₹ $20$ at a premium of ₹ $4$. Complete the following activity to find the number of shares she purchased :",
          },
          activityIntro: {
            mr: "कृती :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "दर्शनी किंमत $= 20$ रुपये, अधिमूल्य $= 4$ रुपये",
                semi: "$\\text{FV} = ₹\\,20$, $\\text{Premium} = ₹\\,4$",
                en: "$\\text{FV} = ₹\\,20$, $\\text{Premium} = ₹\\,4$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ बाजारभाव $=$ दर्शनी किंमत $+$ [[box:0]] $= 20 +$ [[box:1]] $= 24$ रुपये",
                semi: "$\\therefore \\text{MV} = \\text{FV} +$ [[box:0]] $= 20 +$ [[box:1]] $= ₹\\,24$",
                en: "$\\therefore \\text{MV} = \\text{FV} +$ [[box:0]] $= 20 +$ [[box:1]] $= ₹\\,24$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ शेअर्सची संख्या $=$ [[frac:एकूण गुंतवणूक|बाजारभाव]] $=$ [[frac:$24,000$|[[box:2]]]] $=$ [[box:3]] शेअर्स",
                semi: "$\\therefore$ Number of shares $=$ [[frac:Total investment|MV]] $=$ [[frac:$24,000$|[[box:2]]]] $=$ [[box:3]] shares",
                en: "$\\therefore$ Number of shares $=$ [[frac:Total investment|MV]] $=$ [[frac:$24,000$|[[box:2]]]] $=$ [[box:3]] shares",
              },
            },
          ],
          activityBoxes: [
            { mr: "अधिमूल्य", semi: "Premium", en: "Premium" },
            { mr: "$4$", semi: "$4$", en: "$4$" },
            { mr: "$24$", semi: "$24$", en: "$24$" },
            { mr: "$1000$", semi: "$1000$", en: "$1000$" },
          ],
          activityBoxChoices: [
            [
              { mr: "अधिमूल्य", semi: "Premium", en: "Premium" },
              { mr: "अवमूल्य", semi: "Discount", en: "Discount" },
              { mr: "लाभांश", semi: "Dividend", en: "Dividend" },
            ],
            [
              { mr: "$4$", semi: "$4$", en: "$4$" },
              { mr: "$20$", semi: "$20$", en: "$20$" },
              { mr: "$24$", semi: "$24$", en: "$24$" },
            ],
            [
              { mr: "$24$", semi: "$24$", en: "$24$" },
              { mr: "$20$", semi: "$20$", en: "$20$" },
              { mr: "$4$", semi: "$4$", en: "$4$" },
            ],
            [
              { mr: "$1000$", semi: "$1000$", en: "$1000$" },
              { mr: "$1200$", semi: "$1200$", en: "$1200$" },
              { mr: "$600$", semi: "$600$", en: "$600$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "बाजारभाव $= \\text{दर्शनी किंमत} + \\text{अधिमूल्य} = 20 + 4 = ₹\\,24$. शेअर्सची संख्या $= \\frac{24,000}{24} = 1,000$ शेअर्स.",
              semi: "$\\text{MV} = \\text{FV} + \\text{Premium} = 20 + 4 = ₹\\,24$. Number of shares $= \\frac{24000}{24} = 1,000$.",
              en: "MV $= \\text{FV} + \\text{Premium} = 20 + 4 = ₹\\,24$. Number of shares $= \\frac{24,000}{24} = 1,000$ shares.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: अधिमूल्य, $4$, $24$, $1000$ • **$1,000$ शेअर्स**",
            semi: "Boxes: Premium, $4$, $24$, $1000$ • **$1,000$ shares**",
            en: "Boxes: Premium, $4$, $24$, $1000$ • **$1,000$ shares**",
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
        semi: "2. (B) कोणतेही चार उपप्रश्न सोडवा (Solve any four subquestions) :",
        en: "2. (B) Solve any four subquestions from the following :",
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
          id: "2025-alg-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील एकसामयिक समीकरणे सोडवा : $x + y = 3;\\ 3x - 2y = 4$",
            semi: "एकसामयिक समीकरणे सोडवा : $x + y = 3;\\ 3x - 2y = 4$",
            en: "Solve the following simultaneous equations : $x + y = 3;\\ 3x - 2y = 4$.",
          },
          answerChecks: [
            {
              label: { mr: "$x =$", semi: "$x =$", en: "$x =$" },
              accepted: ["2"],
            },
            {
              label: { mr: "$y =$", semi: "$y =$", en: "$y =$" },
              accepted: ["1"],
            },
          ],
          solutionSteps: [
            {
              mr: "समीकरण $x + y = 3$ ला $2$ ने गुणून: $2x + 2y = 6$.",
              semi: "Multiply $x + y = 3$ by $2$: $2x + 2y = 6$.",
              en: "Multiply equation $x + y = 3$ by $2$: $2x + 2y = 6$.",
            },
            {
              mr: "$2x + 2y = 6$ व $3x - 2y = 4$ यांची बेरीज करून: $5x = 10 \\implies x = 2$.",
              semi: "Adding $2x + 2y = 6$ and $3x - 2y = 4$: $5x = 10 \\implies x = 2$.",
              en: "Adding $2x + 2y = 6$ and $3x - 2y = 4$: $5x = 10 \\implies x = 2$.",
            },
            {
              mr: "$x = 2$ ही किंमत $x + y = 3$ मध्ये ठेवून: $2 + y = 3 \\implies y = 1$.",
              semi: "Substitute $x = 2$: $2 + y = 3 \\implies y = 1$.",
              en: "Substituting $x = 2$ into $x + y = 3$: $2 + y = 3 \\implies y = 1$.",
            },
          ],
          finalAnswer: {
            mr: "$(x, y) = (2, 1)$ ही समीकरणांची उकल आहे.",
            semi: "उकल $(x, y) = (2, 1)$.",
            en: "Solution is **$(x, y) = (2, 1)$**.",
          },
          markingScheme: {
            mr: "$x = 2$ काढणे: **१ गुण** • $y = 1$ व उकल $(2, 1)$: **१ गुण**.",
            semi: "$x = 2$: **1 Mark** • $y = 1$ & $(2, 1)$: **1 Mark**.",
            en: "1 Mark for $x = 2$ • 1 Mark for $y = 1$ and ordered pair $(2, 1)$.",
          },
        },
        {
          id: "2025-alg-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील वर्गसमीकरण अवयव पद्धतीने सोडवा : $m^2 + 14m + 13 = 0$",
            semi: "वर्गसमीकरण factorisation method ने सोडवा : $m^2 + 14m + 13 = 0$",
            en: "Solve the following quadratic equation by factorisation method : $m^2 + 14m + 13 = 0$.",
          },
          answerChecks: [
            {
              label: { mr: "मुळे ($m =$)", semi: "Roots ($m =$)", en: "Roots ($m =$)" },
              accepted: ["-1,-13", "-13,-1", "-1and-13", "-13and-1"],
            },
          ],
          solutionSteps: [
            {
              mr: "$$m^2 + 14m + 13 = 0 \\implies m^2 + m + 13m + 13 = 0$$",
              semi: "$$m^2 + m + 13m + 13 = 0$$",
              en: "$$m^2 + 14m + 13 = 0 \\implies m^2 + m + 13m + 13 = 0$$",
            },
            {
              mr: "$$m(m + 1) + 13(m + 1) = 0 \\implies (m + 1)(m + 13) = 0 \\implies m = -1\\text{ किंवा } m = -13$$",
              semi: "$$(m + 1)(m + 13) = 0 \\implies m = -1 \\text{ or } m = -13$$",
              en: "$$m(m + 1) + 13(m + 1) = 0 \\implies (m + 1)(m + 13) = 0 \\implies m = -1\\text{ or } m = -13$$",
            },
          ],
          finalAnswer: {
            mr: "$m = -1$ आणि $m = -13$ ही वर्गसमीकरणाची मुळे आहेत.",
            semi: "Roots: $m = -1, -13$",
            en: "**$m = -1$** and **$m = -13$** are the roots.",
          },
          markingScheme: {
            mr: "अवयव $(m+1)(m+13) = 0$: **१ गुण** • दोन्ही मुळे $-1, -13$: **१ गुण**.",
            semi: "Factors: **1 Mark** • Roots $-1, -13$: **1 Mark**.",
            en: "1 Mark for factorisation • 1 Mark for roots $-1$ and $-13$.",
          },
        },
        {
          id: "2025-alg-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "solve",
          prompt: {
            mr: "खालील अंकगणिती श्रेढीचे $19$ वे पद काढा : $7, 13, 19, 25, \\ldots$",
            semi: "दिलेल्या A.P. चे 19th term काढा : $7, 13, 19, 25, \\ldots$",
            en: "Find the $19$th term of the following A.P. : $7, 13, 19, 25, \\ldots$",
          },
          answerChecks: [
            {
              label: { mr: "$t_{19} =$", semi: "$t_{19} =$", en: "$t_{19} =$" },
              accepted: ["115"],
            },
          ],
          solutionSteps: [
            {
              mr: "पहिले पद $a = 7$, साधारण फरक $d = 13 - 7 = 6$, आणि $n = 19$.",
              semi: "Here $a = 7$, $d = 13 - 7 = 6$, and $n = 19$.",
              en: "Here $a = 7$, $d = 13 - 7 = 6$, and $n = 19$.",
            },
            {
              mr: "सूत्र $t_n = a + (n - 1)d$ वापरून: $$t_{19} = 7 + (19 - 1) \\times 6 = 7 + 18 \\times 6 = 7 + 108 = 115$$",
              semi: "$$t_{19} = 7 + 18 \\times 6 = 7 + 108 = 115$$",
              en: "Using $t_n = a + (n - 1)d$: $$t_{19} = 7 + (19 - 1) \\times 6 = 7 + 108 = 115$$",
            },
          ],
          finalAnswer: {
            mr: "$19$ वे पद $t_{19} = 115$",
            semi: "19th term $t_{19} = 115$",
            en: "The $19$th term is **$t_{19} = 115$**.",
          },
          markingScheme: {
            mr: "$a, d$ व सूत्र $t_n$: **१ गुण** • अचूक उत्तर $115$: **१ गुण**.",
            semi: "Values & Formula: **1 Mark** • $t_{19} = 115$: **1 Mark**.",
            en: "1 Mark for $a, d$ and formula • 1 Mark for $t_{19} = 115$.",
          },
        },
        {
          id: "2025-alg-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "solve",
          prompt: {
            mr: "एक शेअर $2,000$ रुपये बाजारभावात विकला. यासाठी दलाली $0.5\\%$ द्यावी लागली असेल तर तो शेअर विकून मिळणारी रक्कम किती ?",
            semi: "एक share ₹ $2,000$ MV ला विकला व $0.5\\%$ brokerage दिले, तर विक्रीनंतर मिळणारी रक्कम काढा.",
            en: "A share is sold for the market value of ₹ $2,000$. A brokerage is paid at the rate of $0.5\\%$. What is the amount received after the sale ?",
          },
          answerChecks: [
            {
              label: { mr: "मिळालेली रक्कम (₹)", semi: "Amount received (₹)", en: "Amount received (₹)" },
              accepted: ["1990", "1990.00"],
            },
          ],
          solutionSteps: [
            {
              mr: "शेअरचा बाजारभाव $= ₹\\,2,000$, दलालीचा दर $= 0.5\\%$.",
              semi: "$\\text{MV} = ₹\\,2,000$, Brokerage rate $= 0.5\\%$.",
              en: "Market value of share $= ₹\\,2,000$, Brokerage rate $= 0.5\\%$.",
            },
            {
              mr: "दलाली $= 2,000 \\times \\frac{0.5}{100} = 20 \\times 0.5 = ₹\\,10$.",
              semi: "Brokerage $= \\frac{0.5}{100} \\times 2,000 = ₹\\,10$.",
              en: "Brokerage paid $= 0.5\\% \\text{ of } 2,000 = \\frac{0.5}{100} \\times 2,000 = ₹\\,10$.",
            },
            {
              mr: "शेअर विकून मिळालेली रक्कम $= \\text{बाजारभाव} - \\text{दलाली} = 2,000 - 10 = ₹\\,1,990$.",
              semi: "Amount received $= \\text{MV} - \\text{Brokerage} = 2,000 - 10 = ₹\\,1,990$.",
              en: "Amount received after sale $= \\text{MV} - \\text{Brokerage} = 2,000 - 10 = ₹\\,1,990$.",
            },
          ],
          finalAnswer: {
            mr: "शेअर विकून मिळणारी रक्कम **$₹\\,1,990$** असेल.",
            semi: "Amount received $= ₹\\,1,990$",
            en: "Amount received after the sale is **$₹\\,1,990$**.",
          },
          markingScheme: {
            mr: "दलाली $₹\\,10$: **१ गुण** • वजाबाकी व अचूक उत्तर $₹\\,1,990$: **१ गुण**.",
            semi: "Brokerage $₹\\,10$: **1 Mark** • Net ₹ $1,990$: **1 Mark**.",
            en: "1 Mark for brokerage $₹\\,10$ • 1 Mark for net amount $₹\\,1,990$.",
          },
        },
        {
          id: "2025-alg-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी",
            semi: "Ch. 6 • Statistics",
            en: "Ch. 6 • Statistics",
          },
          type: "solve",
          prompt: {
            mr: "काही विद्यार्थ्यांनी रोजच्या अभ्यासासाठी व्यतीत केलेला वेळ (तास) व विद्यार्थी संख्या यांची वारंवारता वितरण सारणी खाली दिली आहे. त्यावरून विद्यार्थ्यांनी अभ्यासासाठी दिलेल्या वेळेचा मध्य काढा :",
            semi: "विद्यार्थ्यांनी अभ्यासासाठी दिलेला वेळ व विद्यार्थी संख्येच्या सारणीवरून मध्य (Mean) काढा :",
            en: "The following table shows the number of students and the time they utilized daily for their studies. Find the mean time spent by students for their studies :",
          },
          table: {
            headers: [
              { mr: "वर्ग वेळ (तास)", semi: "Class (Time in hours)", en: "Class (Time in hours)" },
              { mr: "वर्गमध्य ($x_i$)", semi: "Class Mark ($x_i$)", en: "Class Mark ($x_i$)" },
              { mr: "विद्यार्थी संख्या ($f_i$)", semi: "Students ($f_i$)", en: "No. of students ($f_i$)" },
              { mr: "$f_i x_i$", semi: "$f_i x_i$", en: "$f_i x_i$" },
            ],
            rows: [
              [{ mr: "$0 - 2$", semi: "$0 - 2$", en: "$0 - 2$" }, "$1$", "$8$", "$8$"],
              [{ mr: "$2 - 4$", semi: "$2 - 4$", en: "$2 - 4$" }, "$3$", "$14$", "$42$"],
              [{ mr: "$4 - 6$", semi: "$4 - 6$", en: "$4 - 6$" }, "$5$", "$18$", "$90$"],
              [{ mr: "$6 - 8$", semi: "$6 - 8$", en: "$6 - 8$" }, "$7$", "$10$", "$70$"],
              [{ mr: "$8 - 10$", semi: "$8 - 10$", en: "$8 - 10$" }, "$9$", "$10$", "$90$"],
            ],
          },
          answerChecks: [
            {
              label: { mr: "मध्य (तास)", semi: "Mean (hours)", en: "Mean (hours)" },
              accepted: ["5", "5hours", "5hrs", "5तास"],
            },
          ],
          solutionSteps: [
            {
              mr: "सारणीवरून बेरीज: $\\sum f_i = 8 + 14 + 18 + 10 + 10 = 60$ आणि $\\sum f_i x_i = 8 + 42 + 90 + 70 + 90 = 300$.",
              semi: "$\\sum f_i = 60$, $\\sum f_i x_i = 300$.",
              en: "From the table: $\\sum f_i = 8 + 14 + 18 + 10 + 10 = 60$ and $\\sum f_i x_i = 8 + 42 + 90 + 70 + 90 = 300$.",
            },
            {
              mr: "मध्य $(\\bar{X}) = \\frac{\\sum f_i x_i}{\\sum f_i} = \\frac{300}{60} = 5\\text{ तास}$.",
              semi: "$$\\text{Mean } (\\bar{X}) = \\frac{300}{60} = 5\\text{ hours}$$",
              en: "$$\\text{Mean } (\\bar{X}) = \\frac{\\sum f_i x_i}{\\sum f_i} = \\frac{300}{60} = 5\\text{ hours}$$",
            },
          ],
          finalAnswer: {
            mr: "अभ्यासासाठी दिलेल्या वेळेचा मध्य **$5$ तास** आहे.",
            semi: "Mean time $= 5$ hours",
            en: "The mean time spent for studies is **$5$ hours**.",
          },
          markingScheme: {
            mr: "$\\sum f_i = 60$ व $\\sum f_i x_i = 300$: **१ गुण** • सूत्र व अचूक उत्तर $5$: **१ गुण**.",
            semi: "Sums ($60, 300$): **1 Mark** • Mean $= 5$: **1 Mark**.",
            en: "1 Mark for totals $60$ and $300$ • 1 Mark for formula and answer $5$ hours.",
          },
        },
      ],
    },
    {
      id: "q3a",
      shortNav: "Q.3(A)",
      title: {
        mr: "३. (A) खालीलपैकी कोणतीही एक कृती पूर्ण करून लिहा :",
        semi: "3. (A) खालीलपैकी कोणतीही एक कृती पूर्ण करा (Complete any one activity) :",
        en: "3. (A) Complete and write any one activity from the following :",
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
          id: "2025-alg-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "activity",
          prompt: {
            mr: "श्री. माणिकलाल यांनी $100$ रुपये दर्शनी किंमतीचे $300$ शेअर्स $120$ रुपये या बाजारभावाने खरेदी केले. नंतर $7\\%$ लाभांश कंपनीने दिला. गुंतवणुकीवरील परताव्याचा दर किती असेल हे काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "श्री. माणिकलाल यांनी FV ₹ $100$ चे $300$ शेअर्स MV ₹ $120$ ला घेतले व $7\\%$ dividend मिळाला, तर rate of return काढण्याची कृती पूर्ण करा :",
            en: "Shri Maniklal has purchased $300$ shares of F.V. ₹ $100$ for M.V. ₹ $120$. Company has paid a dividend at $7\\%$. Complete the following activity to find the rate of return on his investment :",
          },
          activityIntro: {
            mr: "कृती :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "दर्शनी किंमत $= 100$ रुपये, शेअर्सची संख्या $= 300$, बाजारभाव $= 120$ रुपये",
                semi: "$\\text{F.V.} = ₹\\,100$, Shares $= 300$, $\\text{M.V.} = ₹\\,120$",
                en: "$\\text{F.V.} = ₹\\,100$, No. of shares $= 300$, $\\text{M.V.} = ₹\\,120$",
              },
            },
            {
              template: {
                mr: "(a) एकूण गुंतवणूक $=$ बाजारभाव $\\times$ शेअर्सची संख्या $=$ [[box:0]] $\\times$ [[box:1]] $= 36,000$ रुपये",
                semi: "(a) Sum invested $= \\text{M.V.} \\times \\text{No. of shares} =$ [[box:0]] $\\times$ [[box:1]] $= ₹\\,36,000$",
                en: "(a) Sum invested $= \\text{M.V.} \\times \\text{No. of shares} =$ [[box:0]] $\\times$ [[box:1]] $= ₹\\,36,000$",
              },
            },
            {
              template: {
                mr: "(b) लाभांश प्रति शेअर $=$ दर्शनी किंमत $\\times$ लाभांशाचा दर $=$ [[box:2]] $\\times$ [[frac:[[box:3]]|$100$]] $= 7$ रुपये",
                semi: "(b) Dividend per share $= \\text{F.V.} \\times \\text{rate} =$ [[box:2]] $\\times$ [[frac:[[box:3]]|$100$]] $= ₹\\,7$",
                en: "(b) Dividend per share $= \\text{F.V.} \\times \\text{rate of dividend} =$ [[box:2]] $\\times$ [[frac:[[box:3]]|$100$]] $= ₹\\,7$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ एकूण लाभांश $= 300 \\times 7 =$ [[box:4]] रुपये",
                semi: "$\\therefore$ Total dividend $= 300 \\times 7 = ₹$ [[box:4]]",
                en: "$\\therefore$ Total dividend received $= 300 \\times 7 = ₹$ [[box:4]]",
              },
            },
            {
              template: {
                mr: "(c) परताव्याचा दर $=$ [[frac:मिळालेला एकूण लाभांश|एकूण गुंतवणूक]] $\\times 100 = \\frac{2,100}{36,000} \\times 100 =$ [[box:5]] $\\%$",
                semi: "(c) Rate of return $=$ [[frac:Dividend income|Sum invested]] $\\times 100 = \\frac{2,100}{36,000} \\times 100 =$ [[box:5]] $\\%$",
                en: "(c) Rate of return $=$ [[frac:Dividend income|Sum invested]] $\\times 100 = \\frac{2,100}{36,000} \\times 100 =$ [[box:5]] $\\%$",
              },
            },
          ],
          activityBoxes: [
            { mr: "$120$", semi: "$120$", en: "$120$" },
            { mr: "$300$", semi: "$300$", en: "$300$" },
            { mr: "$100$", semi: "$100$", en: "$100$" },
            { mr: "$7$", semi: "$7$", en: "$7$" },
            { mr: "$2100$", semi: "$2100$", en: "$2100$" },
            { mr: "$5.83$", semi: "$5.83$", en: "$5.83$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$120$", semi: "$120$", en: "$120$" },
              { mr: "$100$", semi: "$100$", en: "$100$" },
              { mr: "$7$", semi: "$7$", en: "$7$" },
            ],
            [
              { mr: "$300$", semi: "$300$", en: "$300$" },
              { mr: "$100$", semi: "$100$", en: "$100$" },
              { mr: "$120$", semi: "$120$", en: "$120$" },
            ],
            [
              { mr: "$100$", semi: "$100$", en: "$100$" },
              { mr: "$120$", semi: "$120$", en: "$120$" },
              { mr: "$300$", semi: "$300$", en: "$300$" },
            ],
            [
              { mr: "$7$", semi: "$7$", en: "$7$" },
              { mr: "$12$", semi: "$12$", en: "$12$" },
              { mr: "$5$", semi: "$5$", en: "$5$" },
            ],
            [
              { mr: "$2100$", semi: "$2100$", en: "$2100$" },
              { mr: "$21000$", semi: "$21000$", en: "$21000$" },
              { mr: "$3600$", semi: "$3600$", en: "$3600$" },
            ],
            [
              { mr: "$5.83$", semi: "$5.83$", en: "$5.83$" },
              { mr: "$7.00$", semi: "$7.00$", en: "$7.00$" },
              { mr: "$6.25$", semi: "$6.25$", en: "$6.25$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "एकूण गुंतवणूक $= 120 \\times 300 = ₹\\,36,000$. प्रति शेअर लाभांश $= 100 \\times \\frac{7}{100} = ₹\\,7$, म्हणून एकूण लाभांश $= 300 \\times 7 = ₹\\,2,100$. परताव्याचा दर $= \\frac{2100}{36000} \\times 100 = \\frac{35}{6} \\approx 5.83\\%$.",
              semi: "Investment $= ₹\\,36,000$; Total dividend $= ₹\\,2,100$; Rate of return $= \\frac{2100}{36000} \\times 100 = 5.83\\%$.",
              en: "Sum invested $= 120 \\times 300 = ₹\\,36,000$. Dividend per share $= ₹\\,7$, total dividend $= ₹\\,2,100$. Rate of return $= \\frac{2,100}{36,000} \\times 100 = \\frac{35}{6} \\approx 5.83\\%$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $120$, $300$, $100$, $7$, $2100$, $5.83$ • परताव्याचा दर $= 5.83\\%$",
            semi: "Boxes: $120$, $300$, $100$, $7$, $2100$, $5.83$ • Rate $= 5.83\\%$",
            en: "Boxes: $120$, $300$, $100$, $7$, $2100$, $5.83$ • Rate of return $= 5.83\\%$",
          },
          markingScheme: {
            mr: "६ चौकटी × **½ गुण** = **३ गुण**.",
            semi: "6 boxes × **½ Mark** = **3 Marks**.",
            en: "½ Mark per box ($6 \\times ½ = 3$ Marks).",
          },
        },
        {
          id: "2025-alg-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "activity",
          prompt: {
            mr: "अंकांची पुनरावृत्ती न करता $2, 3, 5$ या अंकांपासून दोन अंकी संख्या तयार केली, तर विषम संख्या मिळण्याची संभाव्यता काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "$2, 3, 5$ या अंकांपासून पुनरावृत्ती न करता दोन अंकी संख्या बनवली, तर विषम संख्या मिळण्याची probability काढण्याची कृती पूर्ण करा :",
            en: "A two-digit number is to be formed from the digits $2, 3, 5$ without repetition of the digits. Complete the following activity to find the probability that the number so formed is an odd number :",
          },
          activityIntro: {
            mr: "कृती :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "समजा नमुना अवकाश $S$ आहे.",
                semi: "Let $S$ be the sample space.",
                en: "Let $S$ be the sample space.",
              },
            },
            {
              template: {
                mr: "$\\therefore S = \\{23, 25, 32,$ [[box:0]] $, 52, 53\\}$",
                semi: "$\\therefore S = \\{23, 25, 32,$ [[box:0]] $, 52, 53\\}$",
                en: "$\\therefore S = \\{23, 25, 32,$ [[box:0]] $, 52, 53\\}$",
              },
            },
            {
              template: {
                mr: "$\\therefore n(S) =$ [[box:1]]",
                semi: "$\\therefore n(S) =$ [[box:1]]",
                en: "$\\therefore n(S) =$ [[box:1]]",
              },
            },
            {
              template: {
                mr: "घटना $A$ : ती संख्या विषम संख्या असणे.",
                semi: "Event $A$ : The number so formed is an odd number.",
                en: "Event $A$ : The number so formed is an odd number.",
              },
            },
            {
              template: {
                mr: "$\\therefore A = \\{23, 25,$ [[box:2]] $, 53\\}$, $\\ n(A) = 4$",
                semi: "$\\therefore A = \\{23, 25,$ [[box:2]] $, 53\\}$, $\\ n(A) = 4$",
                en: "$\\therefore A = \\{23, 25,$ [[box:2]] $, 53\\}$, $\\ n(A) = 4$",
              },
            },
            {
              template: {
                mr: "$\\therefore P(A) =$ [[frac:[[box:3]]|$n(S)$]] $=$ [[frac:[[box:4]]|$6$]] $=$ [[frac:[[box:5]]|$3$]]",
                semi: "$\\therefore P(A) =$ [[frac:[[box:3]]|$n(S)$]] $=$ [[frac:[[box:4]]|$6$]] $=$ [[frac:[[box:5]]|$3$]]",
                en: "$\\therefore P(A) =$ [[frac:[[box:3]]|$n(S)$]] $=$ [[frac:[[box:4]]|$6$]] $=$ [[frac:[[box:5]]|$3$]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$35$", semi: "$35$", en: "$35$" },
            { mr: "$6$", semi: "$6$", en: "$6$" },
            { mr: "$35$", semi: "$35$", en: "$35$" },
            { mr: "$n(A)$", semi: "$n(A)$", en: "$n(A)$" },
            { mr: "$4$", semi: "$4$", en: "$4$" },
            { mr: "$2$", semi: "$2$", en: "$2$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$35$", semi: "$35$", en: "$35$" },
              { mr: "$33$", semi: "$33$", en: "$33$" },
              { mr: "$22$", semi: "$22$", en: "$22$" },
            ],
            [
              { mr: "$6$", semi: "$6$", en: "$6$" },
              { mr: "$4$", semi: "$4$", en: "$4$" },
              { mr: "$9$", semi: "$9$", en: "$9$" },
            ],
            [
              { mr: "$35$", semi: "$35$", en: "$35$" },
              { mr: "$32$", semi: "$32$", en: "$32$" },
              { mr: "$52$", semi: "$52$", en: "$52$" },
            ],
            [
              { mr: "$n(A)$", semi: "$n(A)$", en: "$n(A)$" },
              { mr: "$n(S)$", semi: "$n(S)$", en: "$n(S)$" },
              { mr: "$4$", semi: "$4$", en: "$4$" },
            ],
            [
              { mr: "$4$", semi: "$4$", en: "$4$" },
              { mr: "$2$", semi: "$2$", en: "$2$" },
              { mr: "$3$", semi: "$3$", en: "$3$" },
            ],
            [
              { mr: "$2$", semi: "$2$", en: "$2$" },
              { mr: "$1$", semi: "$1$", en: "$1$" },
              { mr: "$4$", semi: "$4$", en: "$4$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "नमुना अवकाश $S = \\{23, 25, 32, 35, 52, 53\\}$, $n(S) = 6$. विषम संख्या $A = \\{23, 25, 35, 53\\}$, $n(A) = 4$. म्हणून $P(A) = \\frac{n(A)}{n(S)} = \\frac{4}{6} = \\frac{2}{3}$.",
              semi: "$S = \\{23, 25, 32, 35, 52, 53\\}$, $n(S) = 6$, $n(A) = 4 \\implies P(A) = \\frac{4}{6} = \\frac{2}{3}$.",
              en: "Sample space $S = \\{23, 25, 32, 35, 52, 53\\}$ gives $n(S) = 6$. Odd numbers $A = \\{23, 25, 35, 53\\}$ gives $n(A) = 4$, so $P(A) = \\frac{4}{6} = \\frac{2}{3}$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $35$, $6$, $35$, $n(A)$, $4$, $2$ • $P(A) = \\frac{2}{3}$",
            semi: "Boxes: $35$, $6$, $35$, $n(A)$, $4$, $2$ • $P(A) = \\frac{2}{3}$",
            en: "Boxes: $35$, $6$, $35$, $n(A)$, $4$, $2$ • **$P(A) = \\frac{2}{3}$**",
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
        mr: "३. (B) खालीलपैकी कोणतेही दोन उपप्रश्न सोडवा :",
        semi: "3. (B) कोणतेही दोन उपप्रश्न सोडवा (Solve any two subquestions) :",
        en: "3. (B) Solve any two subquestions from the following :",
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
          id: "2025-alg-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील एकसामयिक समीकरणे क्रेमरच्या पद्धतीने सोडवा : $4x + 3y = 18;\\ 3x - 2y = 5$",
            semi: "Cramer’s rule ने सोडवा : $4x + 3y = 18;\\ 3x - 2y = 5$",
            en: "Solve the following simultaneous equations using Cramer’s rule : $4x + 3y = 18,\\ 3x - 2y = 5$.",
          },
          answerChecks: [
            {
              label: { mr: "$x =$", semi: "$x =$", en: "$x =$" },
              accepted: ["3"],
            },
            {
              label: { mr: "$y =$", semi: "$y =$", en: "$y =$" },
              accepted: ["2"],
            },
          ],
          solutionSteps: [
            {
              mr: "$a_1 = 4,\\ b_1 = 3,\\ c_1 = 18$ आणि $a_2 = 3,\\ b_2 = -2,\\ c_2 = 5$.",
              semi: "$a_1 = 4,\\ b_1 = 3,\\ c_1 = 18;\\ a_2 = 3,\\ b_2 = -2,\\ c_2 = 5$.",
              en: "Comparing with $a_1x+b_1y=c_1$ and $a_2x+b_2y=c_2$: $a_1 = 4, b_1 = 3, c_1 = 18$ and $a_2 = 3, b_2 = -2, c_2 = 5$.",
            },
            {
              mr: "$$D = \\begin{vmatrix} 4 & 3 \\\\ 3 & -2 \\end{vmatrix} = (4 \\times -2) - (3 \\times 3) = -8 - 9 = -17$$",
              semi: "$$D = \\begin{vmatrix} 4 & 3 \\\\ 3 & -2 \\end{vmatrix} = -8 - 9 = -17$$",
              en: "$$D = \\begin{vmatrix} 4 & 3 \\\\ 3 & -2 \\end{vmatrix} = -8 - 9 = -17$$",
            },
            {
              mr: "$$D_x = \\begin{vmatrix} 18 & 3 \\\\ 5 & -2 \\end{vmatrix} = -36 - 15 = -51, \\qquad D_y = \\begin{vmatrix} 4 & 18 \\\\ 3 & 5 \\end{vmatrix} = 20 - 54 = -34$$",
              semi: "$$D_x = \\begin{vmatrix} 18 & 3 \\\\ 5 & -2 \\end{vmatrix} = -51, \\qquad D_y = \\begin{vmatrix} 4 & 18 \\\\ 3 & 5 \\end{vmatrix} = -34$$",
              en: "$$D_x = \\begin{vmatrix} 18 & 3 \\\\ 5 & -2 \\end{vmatrix} = -36 - 15 = -51, \\qquad D_y = \\begin{vmatrix} 4 & 18 \\\\ 3 & 5 \\end{vmatrix} = 20 - 54 = -34$$",
            },
            {
              mr: "$$x = \\frac{D_x}{D} = \\frac{-51}{-17} = 3, \\qquad y = \\frac{D_y}{D} = \\frac{-34}{-17} = 2$$",
              semi: "$$x = \\frac{-51}{-17} = 3, \\qquad y = \\frac{-34}{-17} = 2$$",
              en: "By Cramer's rule: $$x = \\frac{D_x}{D} = \\frac{-51}{-17} = 3, \\qquad y = \\frac{D_y}{D} = \\frac{-34}{-17} = 2$$",
            },
          ],
          finalAnswer: {
            mr: "$(x, y) = (3, 2)$",
            semi: "$(x, y) = (3, 2)$",
            en: "Solution is **$(x, y) = (3, 2)$**.",
          },
          markingScheme: {
            mr: "$D = -17$: **१ गुण** • $D_x = -51, D_y = -34$: **१ गुण** • $x = 3, y = 2$: **१ गुण**.",
            semi: "$D$: **1 Mark** • $D_x, D_y$: **1 Mark** • $(3, 2)$: **1 Mark**.",
            en: "1 Mark for $D = -17$ • 1 Mark for $D_x, D_y$ • 1 Mark for $x = 3, y = 2$.",
          },
        },
        {
          id: "2025-alg-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "solve",
          prompt: {
            mr: "सूत्राचा उपयोग करून खालील वर्गसमीकरण सोडवा : $x^2 - 2x - 3 = 0$",
            semi: "Formula method ने सोडवा : $x^2 - 2x - 3 = 0$",
            en: "Solve the following quadratic equation by using the formula method : $x^2 - 2x - 3 = 0$.",
          },
          answerChecks: [
            {
              label: { mr: "मुळे ($x =$)", semi: "Roots ($x =$)", en: "Roots ($x =$)" },
              accepted: ["3,-1", "-1,3", "3and-1", "-1and3"],
            },
          ],
          solutionSteps: [
            {
              mr: "$ax^2 + bx + c = 0$ शी तुलना करून: $a = 1,\\ b = -2,\\ c = -3$.",
              semi: "$a = 1,\\ b = -2,\\ c = -3$.",
              en: "Comparing with $ax^2 + bx + c = 0$: $a = 1,\\ b = -2,\\ c = -3$.",
            },
            {
              mr: "$$b^2 - 4ac = (-2)^2 - 4(1)(-3) = 4 + 12 = 16$$",
              semi: "$$b^2 - 4ac = (-2)^2 - 4(1)(-3) = 4 + 12 = 16$$",
              en: "$$b^2 - 4ac = (-2)^2 - 4(1)(-3) = 4 + 12 = 16$$",
            },
            {
              mr: "सूत्रानुसार: $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\frac{-(-2) \\pm \\sqrt{16}}{2(1)} = \\frac{2 \\pm 4}{2}$$",
              semi: "$$x = \\frac{2 \\pm \\sqrt{16}}{2} = \\frac{2 \\pm 4}{2}$$",
              en: "Using the quadratic formula: $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\frac{2 \\pm 4}{2}$$",
            },
            {
              mr: "$$x = \\frac{2 + 4}{2} = 3 \\quad \\text{किंवा} \\quad x = \\frac{2 - 4}{2} = -1$$",
              semi: "$$x = 3 \\text{ or } x = -1$$",
              en: "$$x = \\frac{6}{2} = 3 \\quad \\text{or} \\quad x = \\frac{-2}{2} = -1$$",
            },
          ],
          finalAnswer: {
            mr: "$x = 3$ किंवा $x = -1$",
            semi: "Roots: $x = 3, -1$",
            en: "Roots of the equation are **$x = 3$** and **$x = -1$**.",
          },
          markingScheme: {
            mr: "$b^2 - 4ac = 16$: **१ गुण** • सूत्र मांडणी: **१ गुण** • मुळे $3$ व $-1$: **१ गुण**.",
            semi: "$b^2 - 4ac = 16$: **1 Mark** • Formula substitution: **1 Mark** • Roots $3, -1$: **1 Mark**.",
            en: "1 Mark for discriminant $16$ • 1 Mark for formula substitution • 1 Mark for roots $3$ and $-1$.",
          },
        },
        {
          id: "2025-alg-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "तीन मुलगे व दोन मुली यांच्यातून दोघांची एक समिती बनवायची आहे. तर खालील घटनांची संभाव्यता काढा :",
            semi: "तीन मुलगे ($B_1, B_2, B_3$) व दोन मुली ($G_1, G_2$) यांच्यातून दोघांची समिती बनवायची आहे, तर खालील घटनांची probability काढा :",
            en: "A committee of two members is to be formed from three boys and two girls. Find the probability of the following events :",
          },
          subPrompts: [
            {
              label: "A :",
              text: {
                mr: "समितीमध्ये कमीत कमी एक मुलगी असणे.",
                semi: "Event $A$ : At least one girl must be a member of the committee.",
                en: "Event $A$ : At least one girl must be a member of the committee.",
              },
            },
            {
              label: "B :",
              text: {
                mr: "समितीमध्ये एक मुलगा व एक मुलगी असणे.",
                semi: "Event $B$ : Committee must be of one boy and one girl.",
                en: "Event $B$ : Committee must be of one boy and one girl.",
              },
            },
          ],
          answerChecks: [
            {
              label: { mr: "$P(A) =$", semi: "$P(A) =$", en: "$P(A) =$" },
              accepted: ["7/10", "0.7"],
            },
            {
              label: { mr: "$P(B) =$", semi: "$P(B) =$", en: "$P(B) =$" },
              accepted: ["3/5", "6/10", "0.6"],
            },
          ],
          solutionSteps: [
            {
              mr: "मुलगे $B_1, B_2, B_3$ व मुली $G_1, G_2$ मानू. दोघांची समिती:\n$S = \\{B_1B_2, B_1B_3, B_2B_3, B_1G_1, B_1G_2, B_2G_1, B_2G_2, B_3G_1, B_3G_2, G_1G_2\\}$, म्हणून $n(S) = 10$.",
              semi: "$S = \\{B_1B_2, B_1B_3, B_2B_3, B_1G_1, B_1G_2, B_2G_1, B_2G_2, B_3G_1, B_3G_2, G_1G_2\\}$, $n(S) = 10$.",
              en: "Let boys be $B_1, B_2, B_3$ and girls be $G_1, G_2$. Sample space:\n$S = \\{B_1B_2, B_1B_3, B_2B_3, B_1G_1, B_1G_2, B_2G_1, B_2G_2, B_3G_1, B_3G_2, G_1G_2\\}$, so $n(S) = 10$.",
            },
            {
              mr: "घटना $A$ (कमीत कमी एक मुलगी): $A = \\{B_1G_1, B_1G_2, B_2G_1, B_2G_2, B_3G_1, B_3G_2, G_1G_2\\}$, $n(A) = 7 \\implies P(A) = \\frac{7}{10}$.",
              semi: "Event $A$ (at least 1 girl): $n(A) = 7 \\implies P(A) = \\frac{7}{10}$.",
              en: "Event $A$ (at least one girl): $A = \\{B_1G_1, B_1G_2, B_2G_1, B_2G_2, B_3G_1, B_3G_2, G_1G_2\\}$, $n(A) = 7 \\implies P(A) = \\frac{7}{10}$.",
            },
            {
              mr: "घटना $B$ (एक मुलगा व एक मुलगी): $B = \\{B_1G_1, B_1G_2, B_2G_1, B_2G_2, B_3G_1, B_3G_2\\}$, $n(B) = 6 \\implies P(B) = \\frac{6}{10} = \\frac{3}{5}$.",
              semi: "Event $B$ (1 boy & 1 girl): $n(B) = 6 \\implies P(B) = \\frac{6}{10} = \\frac{3}{5}$.",
              en: "Event $B$ (one boy and one girl): $B = \\{B_1G_1, B_1G_2, B_2G_1, B_2G_2, B_3G_1, B_3G_2\\}$, $n(B) = 6 \\implies P(B) = \\frac{6}{10} = \\frac{3}{5}$.",
            },
          ],
          finalAnswer: {
            mr: "$P(A) = \\frac{7}{10}$ आणि $P(B) = \\frac{3}{5}$",
            semi: "$P(A) = \\frac{7}{10}$, $P(B) = \\frac{3}{5}$",
            en: "**$P(A) = \\frac{7}{10}$** and **$P(B) = \\frac{3}{5}$**.",
          },
          markingScheme: {
            mr: "नमुना अवकाश $S, n(S)=10$: **१ गुण** • $P(A) = \\frac{7}{10}$: **१ गुण** • $P(B) = \\frac{3}{5}$: **१ गुण**.",
            semi: "Sample space: **1 Mark** • $P(A)$: **1 Mark** • $P(B)$: **1 Mark**.",
            en: "1 Mark for $S$ & $n(S)=10$ • 1 Mark for $P(A) = \\frac{7}{10}$ • 1 Mark for $P(B) = \\frac{3}{5}$.",
          },
        },
        {
          id: "2025-alg-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी",
            semi: "Ch. 6 • Statistics",
            en: "Ch. 6 • Statistics",
          },
          type: "solve",
          prompt: {
            mr: "एका जनरल स्टोअरमधील विविध वस्तूंच्या किंमती व त्या वस्तूंची मागणी यांची वर्गीकृत वारंवारता सारणी दिली आहे. त्यावरून किंमतीचा मध्यक काढा :",
            semi: "जनरल स्टोअरमधील वस्तूंच्या किंमती व मागणीच्या सारणीवरून किंमतीचा मध्यक (Median) काढा :",
            en: "In a general store, the prices of different articles and their demand are shown in the following frequency distribution table. Find the median of the prices :",
          },
          table: {
            headers: [
              { mr: "किंमत (रुपये)", semi: "Price (₹)", en: "Price (Rupees)" },
              { mr: "वस्तूंची संख्या ($f_i$)", semi: "Articles ($f_i$)", en: "No. of articles ($f_i$)" },
            ],
            rows: [
              [{ mr: "$20$ पेक्षा कमी", semi: "Less than $20$", en: "Less than $20$" }, "$140$"],
              [{ mr: "$20 - 40$", semi: "$20 - 40$", en: "$20 - 40$" }, "$100$"],
              [{ mr: "$40 - 60$", semi: "$40 - 60$", en: "$40 - 60$" }, "$80$"],
              [{ mr: "$60 - 80$", semi: "$60 - 80$", en: "$60 - 80$" }, "$60$"],
              [{ mr: "$80 - 100$", semi: "$80 - 100$", en: "$80 - 100$" }, "$20$"],
            ],
          },
          answerChecks: [
            {
              label: { mr: "मध्यक किंमत (₹)", semi: "Median price (₹)", en: "Median price (₹)" },
              accepted: ["32", "32.00"],
            },
          ],
          solutionSteps: [
            {
              mr: "संचित वारंवारता (पेक्षा कमी): $140,\\ 240,\\ 320,\\ 380,\\ 400$. येथे $N = 400$, म्हणून $\\frac{N}{2} = 200$.",
              semi: "Cumulative frequencies ($<$ upper limit): $140, 240, 320, 380, 400$. Here $\\frac{N}{2} = \\frac{400}{2} = 200$.",
              en: "Cumulative frequencies (less than upper limit): $140,\\ 240,\\ 320,\\ 380,\\ 400$. Here $N = 400 \\implies \\frac{N}{2} = 200$.",
            },
            {
              mr: "$200$ पेक्षा मोठी संचित वारंवारता $240$ आहे, म्हणून मध्यक वर्ग $20 - 40$. त्यामुळे $L = 20,\\ f = 100,\\ cf = 140,\\ h = 20$.",
              semi: "Median class is $20 - 40$, so $L = 20, f = 100, cf = 140, h = 20$.",
              en: "Cumulative frequency just greater than $200$ is $240$, so the median class is $20 - 40$. Thus $L = 20,\\ f = 100,\\ cf = 140,\\ h = 20$.",
            },
            {
              mr: "$$\\text{मध्यक} = L + \\left[\\frac{\\frac{N}{2} - cf}{f}\\right] \\times h = 20 + \\left(\\frac{200 - 140}{100}\\right) \\times 20 = 20 + \\frac{60}{100} \\times 20 = 20 + 12 = ₹\\,32$$",
              semi: "$$\\text{Median} = 20 + \\frac{200 - 140}{100} \\times 20 = 20 + 12 = ₹\\,32$$",
              en: "$$\\text{Median} = L + \\left[\\frac{\\frac{N}{2} - cf}{f}\\right] \\times h = 20 + \\left(\\frac{200 - 140}{100}\\right) \\times 20 = 20 + 12 = ₹\\,32$$",
            },
          ],
          finalAnswer: {
            mr: "किंमतीचा मध्यक **$₹\\,32$** आहे.",
            semi: "Median price $= ₹\\,32$",
            en: "The median of the prices is **$₹\\,32$**.",
          },
          markingScheme: {
            mr: "संचित वारंवारता व मध्यक वर्ग: **१ गुण** • सूत्र व किंमती: **१ गुण** • उत्तर $₹\\,32$: **१ गुण**.",
            semi: "$cf$ & Median class: **1 Mark** • Formula: **1 Mark** • $₹\\,32$: **1 Mark**.",
            en: "1 Mark for $cf$ table & median class • 1 Mark for formula • 1 Mark for $₹\\,32$.",
          },
        },
      ],
    },
    {
      id: "q4",
      shortNav: "Q.4",
      title: {
        mr: "४. खालीलपैकी कोणतेही दोन उपप्रश्न सोडवा :",
        semi: "4. कोणतेही दोन HOTS उपप्रश्न सोडवा (Solve any two HOTS) :",
        en: "4. Solve any two subquestions from the following :",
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
          id: "2025-alg-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे (HOTS)",
            semi: "Ch. 2 • Quadratic Equations (HOTS)",
            en: "Ch. 2 • Quadratic Equations (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "$(m - 12)x^2 + 2(m - 12)x + 2 = 0$ या वर्गसमीकरणाची मुळे वास्तव व समान असतील, तर $m$ ची किंमत काढा.",
            semi: "जर $(m - 12)x^2 + 2(m - 12)x + 2 = 0$ या वर्गसमीकरणाची मुळे real व equal असतील, तर $m$ ची किंमत काढा.",
            en: "If the roots of the given quadratic equation are real and equal, then find the value of ‘$m$’ :\n$$(m - 12)x^2 + 2(m - 12)x + 2 = 0$$",
          },
          answerChecks: [
            {
              label: { mr: "$m =$", semi: "$m =$", en: "$m =$" },
              accepted: ["14"],
            },
          ],
          solutionSteps: [
            {
              mr: "$ax^2 + bx + c = 0$ शी तुलना करून: $a = m - 12,\\ b = 2(m - 12),\\ c = 2$ (येथे $m - 12 \\neq 0$, अर्थात $m \\neq 12$).",
              semi: "$a = m - 12,\\ b = 2(m - 12),\\ c = 2$, येथे $m \\neq 12$.",
              en: "Comparing with $ax^2 + bx + c = 0$: $a = m - 12$, $b = 2(m - 12)$, $c = 2$ (where $m - 12 \\neq 0$, i.e. $m \\neq 12$).",
            },
            {
              mr: "मुळे वास्तव व समान असल्यामुळे विवेचक $\\Delta = b^2 - 4ac = 0$:",
              semi: "Since roots are real and equal, $b^2 - 4ac = 0$:",
              en: "Since roots are real and equal, discriminant $b^2 - 4ac = 0$:",
            },
            {
              mr: "$$[2(m - 12)]^2 - 4(m - 12)(2) = 0 \\implies 4(m - 12)^2 - 8(m - 12) = 0$$",
              semi: "$$4(m - 12)^2 - 8(m - 12) = 0 \\implies 4(m - 12)[(m - 12) - 2] = 0$$",
              en: "$$4(m - 12)^2 - 8(m - 12) = 0 \\implies 4(m - 12)(m - 14) = 0$$",
            },
            {
              mr: "$$4(m - 12)(m - 14) = 0 \\implies m = 12\\text{ किंवा } m = 14$$ परंतु $m = 12$ असल्यास $x^2$ चा सहगुणक $0$ होऊन ते वर्गसमीकरण राहणार नाही, म्हणून **$m = 14$**.",
              semi: "$m = 12$ शक्य नाही (कारण $m - 12 = 0$), म्हणून **$m = 14$**.",
              en: "Hence $m = 12$ or $m = 14$. Since $m = 12$ makes the $x^2$ coefficient zero ($2 = 0$ contradiction), **$m = 14$**.",
            },
          ],
          finalAnswer: {
            mr: "$m = 14$",
            semi: "$m = 14$",
            en: "**$m = 14$**",
          },
          markingScheme: {
            mr: "$a, b, c$ व $\\Delta = 0$: **१ गुण** • समीकरण $4(m-12)(m-14)=0$: **२ गुण** • $m = 12$ नाकारून $m = 14$: **१ गुण**.",
            semi: "Comparing & $\\Delta=0$: **1 Mark** • Solving: **2 Marks** • Selecting $m = 14$: **1 Mark**.",
            en: "1 Mark for $a,b,c$ & $\\Delta=0$ • 2 Marks for solving • 1 Mark for rejecting $12$ and stating $m = 14$.",
          },
        },
        {
          id: "2025-alg-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी (HOTS)",
            semi: "Ch. 3 • Arithmetic Progression (HOTS)",
            en: "Ch. 3 • Arithmetic Progression (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "एका शेतकऱ्याने $1,000$ रुपये व त्यावरील $140$ रुपये व्याजाची $12$ हप्त्यांत परतफेड करण्याचे कबूल केले. प्रत्येक हप्ता आधीच्या हप्त्यापेक्षा $10$ रुपयांनी कमी असल्यास पहिल्या व शेवटच्या हप्त्यातील रक्कम किती ?",
            semi: "एका शेतकऱ्याने ₹ $1,000$ व त्यावरील ₹ $140$ व्याजाची $12$ हप्त्यांत परतफेड केली; प्रत्येक हप्ता आधीच्यापेक्षा ₹ $10$ ने कमी असल्यास पहिला व शेवटचा हप्ता काढा.",
            en: "A farmer borrows ₹ $1,000$ and agrees to repay with a total interest of ₹ $140$ in $12$ installments. Each installment being less than the preceding installment by ₹ $10$. What should be the amount of his first and last installments ?",
          },
          answerChecks: [
            {
              label: { mr: "पहिला हप्ता (₹)", semi: "First installment (₹)", en: "First installment (₹)" },
              accepted: ["150"],
            },
            {
              label: { mr: "शेवटचा हप्ता (₹)", semi: "Last installment (₹)", en: "Last installment (₹)" },
              accepted: ["40"],
            },
          ],
          solutionSteps: [
            {
              mr: "एकूण परतफेड रक्कम $S_{12} = 1,000 + 140 = ₹\\,1,140$, हप्त्यांची संख्या $n = 12$, आणि साधारण फरक $d = -10$ (प्रत्येक हप्ता $10$ ने कमी).",
              semi: "$S_{12} = 1000 + 140 = ₹\\,1,140$, $n = 12$, $d = -10$.",
              en: "Total amount repaid $S_{12} = 1,000 + 140 = ₹\\,1,140$, number of installments $n = 12$, and common difference $d = -10$.",
            },
            {
              mr: "$$S_n = \\frac{n}{2}[2a + (n - 1)d] \\implies 1140 = \\frac{12}{2}[2a + 11(-10)]$$",
              semi: "$$1140 = 6(2a - 110) \\implies 190 = 2a - 110$$",
              en: "$$S_{12} = \\frac{12}{2}[2a + 11(-10)] \\implies 1140 = 6(2a - 110)$$",
            },
            {
              mr: "$$190 = 2a - 110 \\implies 2a = 300 \\implies a = ₹\\,150$$ (पहिला हप्ता).",
              semi: "$$2a = 300 \\implies a = ₹\\,150$$",
              en: "$$\\frac{1140}{6} = 2a - 110 \\implies 190 = 2a - 110 \\implies 2a = 300 \\implies a = ₹\\,150$$",
            },
            {
              mr: "शेवटचा ($12$ वा) हप्ता: $$t_{12} = a + (12 - 1)d = 150 + 11(-10) = 150 - 110 = ₹\\,40$$",
              semi: "$$t_{12} = 150 + 11(-10) = ₹\\,40$$",
              en: "Last ($12$th) installment: $$t_{12} = a + 11d = 150 + 11(-10) = 150 - 110 = ₹\\,40$$",
            },
          ],
          finalAnswer: {
            mr: "पहिला हप्ता **$₹\\,150$** आणि शेवटचा हप्ता **$₹\\,40$** आहे.",
            semi: "First installment $= ₹\\,150$, Last installment $= ₹\\,40$.",
            en: "First installment is **$₹\\,150$** and last installment is **$₹\\,40$**.",
          },
          markingScheme: {
            mr: "$S_{12} = 1140, d = -10$: **१ गुण** • $a = 150$: **२ गुण** • $t_{12} = 40$: **१ गुण**.",
            semi: "Given values: **1 Mark** • Finding $a = 150$: **2 Marks** • Finding $t_{12} = 40$: **1 Mark**.",
            en: "1 Mark for $S_{12}=1140, d=-10$ • 2 Marks for $a = 150$ • 1 Mark for $t_{12} = 40$.",
          },
        },
        {
          id: "2025-alg-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी (आयतालेख)",
            semi: "Ch. 6 • Statistics (Histogram)",
            en: "Ch. 6 • Statistics (Histogram)",
          },
          type: "solve",
          prompt: {
            mr: "खालील सारणी गणित विषयाच्या परीक्षेतील $180$ विद्यार्थ्यांचे गुण दर्शविते. तर ‘$x$’ ची किंमत काढून वरील माहितीचा आयतालेख काढा :",
            semi: "सारणी $180$ विद्यार्थ्यांचे गणित विषयातील गुण दर्शविते. ‘$x$’ ची किंमत काढून histogram काढा :",
            en: "The following frequency distribution table shows marks obtained by $180$ students in Mathematics examination. Find the value of $x$. Also draw a histogram representing the above information :",
          },
          table: {
            headers: [
              { mr: "गुण", semi: "Marks", en: "Marks" },
              { mr: "विद्यार्थी संख्या", semi: "No. of students", en: "No. of students" },
            ],
            rows: [
              [{ mr: "$0 - 10$", semi: "$0 - 10$", en: "$0 - 10$" }, "$25$"],
              [{ mr: "$10 - 20$", semi: "$10 - 20$", en: "$10 - 20$" }, "$x$"],
              [{ mr: "$20 - 30$", semi: "$20 - 30$", en: "$20 - 30$" }, "$30$"],
              [{ mr: "$30 - 40$", semi: "$30 - 40$", en: "$30 - 40$" }, "$2x$"],
              [{ mr: "$40 - 50$", semi: "$40 - 50$", en: "$40 - 50$" }, "$65$"],
            ],
          },
          answerChecks: [
            {
              label: { mr: "$x =$", semi: "$x =$", en: "$x =$" },
              accepted: ["20"],
            },
          ],
          solutionDiagram: "2025-alg-q4-3-hist-sol",
          solutionSteps: [
            {
              mr: "एकूण विद्यार्थी $= 180$: $$25 + x + 30 + 2x + 65 = 180 \\implies 3x + 120 = 180 \\implies 3x = 60 \\implies x = 20$$",
              semi: "$$25 + x + 30 + 2x + 65 = 180 \\implies 3x = 60 \\implies x = 20$$",
              en: "Total students $= 180$: $$25 + x + 30 + 2x + 65 = 180 \\implies 3x + 120 = 180 \\implies 3x = 60 \\implies x = 20$$",
            },
            {
              mr: "त्यामुळे वर्गवारंवारता: $0\\text{-}10: 25$, $10\\text{-}20: 20$, $20\\text{-}30: 30$, $30\\text{-}40: 40$, $40\\text{-}50: 65$.",
              semi: "Frequencies: $0\\text{-}10: 25,\\ 10\\text{-}20: 20,\\ 20\\text{-}30: 30,\\ 30\\text{-}40: 40,\\ 40\\text{-}50: 65$.",
              en: "Hence the class frequencies are: $0\\text{-}10: 25$, $10\\text{-}20: 20$, $20\\text{-}30: 30$, $30\\text{-}40: 40$, $40\\text{-}50: 65$.",
            },
            {
              mr: "**प्रमाण :** $X$-अक्ष: $1$ सेमी $= 10$ गुण, $Y$-अक्ष: $1$ सेमी $= 10$ विद्यार्थी घेऊन लगतचे आयत काढा.",
              semi: "**Scale :** X-axis: $1\\text{ cm} = 10$ marks; Y-axis: $1\\text{ cm} = 10$ students.",
              en: "**Scale :** X-axis: $1\\text{ cm} = 10$ marks, Y-axis: $1\\text{ cm} = 10$ students. Draw adjacent bars starting from $0$ (no kink mark needed).",
            },
          ],
          finalAnswer: {
            mr: "$x = 20$ ($10\\text{-}20: 20$ व $30\\text{-}40: 40$) आणि वरीलप्रमाणे आयतालेख.",
            semi: "$x = 20$ आणि Histogram काढला.",
            en: "**$x = 20$** (frequencies $20$ and $40$) and the corresponding histogram.",
          },
          markingScheme: {
            mr: "$x = 20$ काढणे: **१½ गुण** • अक्ष व प्रमाण: **१ गुण** • अचूक ५ आयतांचा आलेख: **१½ गुण**.",
            semi: "$x = 20$: **1½ Marks** • Axes & Scale: **1 Mark** • Histogram bars: **1½ Marks**.",
            en: "1½ Marks for $x = 20$ • 1 Mark for axes & scale • 1½ Marks for accurate histogram.",
          },
        },
      ],
    },
    {
      id: "q5",
      shortNav: "Q.5",
      title: {
        mr: "५. खालीलपैकी कोणताही एक उपप्रश्न सोडवा :",
        semi: "5. खालीलपैकी कोणताही एक Creative उपप्रश्न सोडवा :",
        en: "5. Solve any one subquestion from the following :",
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
          id: "2025-alg-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे (Creative)",
            semi: "Ch. 1 • Linear Equations (Creative)",
            en: "Ch. 1 • Linear Equations (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "एकाच आलेख कागदावर $2x = y + 2$ आणि $4x + 3y = 24$ या समीकरणांना दर्शविणारे आलेख काढा. $X$-अक्ष आणि वरील रेषांनी तयार झालेल्या त्रिकोणाचे क्षेत्रफळ काढा.",
            semi: "एकाच graph paper वर $2x = y + 2$ व $4x + 3y = 24$ चे graphs काढा आणि त्या रेषा व $X$-axis ने बनलेल्या triangle चे area काढा.",
            en: "Draw the graphs representing the equations $2x = y + 2$ and $4x + 3y = 24$ on the same graph paper. Find the area of the triangle formed by these lines and the $X$-axis.",
          },
          answerChecks: [
            {
              label: { mr: "त्रिकोणाचे क्षेत्रफळ (चौ. एकक)", semi: "Area (sq. units)", en: "Area (sq. units)" },
              accepted: ["10", "10squnits", "10चौएकक"],
            },
          ],
          solutionDiagram: "2025-alg-q5-1-graph-sol",
          solutionSteps: [
            {
              mr: "**रेषा १ ($2x = y + 2 \\implies y = 2x - 2$) चे बिंदू :** $(0, -2),\\ A(1, 0),\\ (2, 2),\\ C(3, 4)$.",
              semi: "**Line 1 ($y = 2x - 2$):** $(0, -2),\\ A(1, 0),\\ (2, 2),\\ C(3, 4)$.",
              en: "**Points for $2x = y + 2$ ($y = 2x - 2$):** $(0, -2),\\ A(1, 0),\\ (2, 2),\\ C(3, 4)$.",
            },
            {
              mr: "**रेषा २ ($4x + 3y = 24$) चे बिंदू :** $(0, 8),\\ C(3, 4),\\ B(6, 0)$. दोन्ही रेषांचा छेदनबिंदू $C(3, 4)$ आहे.",
              semi: "**Line 2 ($4x + 3y = 24$):** $(0, 8),\\ C(3, 4),\\ B(6, 0)$; intersection at $C(3, 4)$.",
              en: "**Points for $4x + 3y = 24$:** $(0, 8),\\ C(3, 4),\\ B(6, 0)$. The two lines intersect at $C(3, 4)$.",
            },
            {
              mr: "$X$-अक्षासोबत तयार होणाऱ्या $\\triangle ABC$ चे शिरोबिंदू $A(1, 0),\\ B(6, 0),\\ C(3, 4)$ आहेत. पाया $AB = 6 - 1 = 5$ एकक, उंची $= 4$ एकक.",
              semi: "Triangle vertices $A(1, 0),\\ B(6, 0),\\ C(3, 4)$: base $AB = 5$, height $= 4$.",
              en: "Vertices of $\\triangle ABC$ formed with X-axis are $A(1, 0),\\ B(6, 0),\\ C(3, 4)$. Base $AB = 6 - 1 = 5$ units and height $= 4$ units.",
            },
            {
              mr: "$$A(\\triangle ABC) = \\frac{1}{2} \\times \\text{पाया} \\times \\text{उंची} = \\frac{1}{2} \\times 5 \\times 4 = 10\\text{ चौ. एकक}$$",
              semi: "$$\\text{Area} = \\frac{1}{2} \\times 5 \\times 4 = 10\\text{ sq. units}$$",
              en: "$$\\text{Area}(\\triangle ABC) = \\frac{1}{2} \\times 5 \\times 4 = 10\\text{ sq. units}$$",
            },
          ],
          finalAnswer: {
            mr: "तयार झालेल्या त्रिकोणाचे क्षेत्रफळ $= 10$ चौ. एकक.",
            semi: "Area of triangle $= 10\\text{ sq. units}$",
            en: "Area of the triangle formed is **$10\\text{ sq. units}$**.",
          },
          markingScheme: {
            mr: "सारण्या व अचूक दोन्ही रेषांचा आलेख: **२ गुण** • पाया $5$, उंची $4$ व क्षेत्रफळ $10$: **१ गुण**.",
            semi: "Tables & Graph: **2 Marks** • Area $= 10\\text{ sq. units}$: **1 Mark**.",
            en: "2 Marks for coordinate tables and graphs • 1 Mark for area $= 10\\text{ sq. units}$.",
          },
        },
        {
          id: "2025-alg-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी (Creative)",
            semi: "Ch. 6 • Statistics (Creative)",
            en: "Ch. 6 • Statistics (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "एका रक्तगट तपासणी शिबिरामधील रक्तगटानुसार व्यक्तींची टक्केवारीमध्ये विभागणी खालील वृत्तालेखात दिली आहे. त्यावरून खालील प्रश्नांची उत्तरे लिहा :",
            semi: "खालील pie diagram मधील रक्तगटांच्या टक्केवारीवरून प्रश्नांची उत्तरे लिहा :",
            en: "The following pie diagram shows the percentage of persons according to blood group in a blood group checking camp. Answer the following questions :",
          },
          diagram: "2025-alg-q5-2-pie",
          subPrompts: [
            {
              label: "(a)",
              text: {
                mr: "प्रत्येक रक्तगटासाठी केंद्रीय कोनाचे माप काढा.",
                semi: "प्रत्येक रक्तगटासाठी central angle काढा.",
                en: "Find the measure of the central angle for each blood group.",
              },
            },
            {
              label: "(b)",
              text: {
                mr: "$B$ या रक्तगटात $600$ व्यक्ती असतील तर एकूण व्यक्तींची संख्या काढा.",
                semi: "रक्तगट $B$ मध्ये $600$ व्यक्ती असतील तर एकूण व्यक्तींची संख्या काढा.",
                en: "Find the total number of persons if there are $600$ persons with blood group $B$.",
              },
            },
          ],
          answerChecks: [
            {
              label: { mr: "$A$ कोन (°)", semi: "Angle $A$ (°)", en: "Angle $A$ (°)" },
              accepted: ["72", "72°"],
            },
            {
              label: { mr: "$B$ कोन (°)", semi: "Angle $B$ (°)", en: "Angle $B$ (°)" },
              accepted: ["108", "108°"],
            },
            {
              label: { mr: "$O$ कोन (°)", semi: "Angle $O$ (°)", en: "Angle $O$ (°)" },
              accepted: ["162", "162°"],
            },
            {
              label: { mr: "$AB$ कोन (°)", semi: "Angle $AB$ (°)", en: "Angle $AB$ (°)" },
              accepted: ["18", "18°"],
            },
            {
              label: { mr: "एकूण व्यक्ती", semi: "Total persons", en: "Total persons" },
              accepted: ["2000"],
            },
          ],
          solutionSteps: [
            {
              mr: "**(a) केंद्रीय कोन** $= \\frac{\\text{टक्केवारी}}{100} \\times 360^\\circ$:\n• $A\\ (20\\%): \\frac{20}{100} \\times 360^\\circ = 72^\\circ$\n• $B\\ (30\\%): \\frac{30}{100} \\times 360^\\circ = 108^\\circ$\n• $O\\ (45\\%): \\frac{45}{100} \\times 360^\\circ = 162^\\circ$\n• $AB\\ (5\\%): \\frac{5}{100} \\times 360^\\circ = 18^\\circ$",
              semi: "**(a) Central angles:** $A = 72^\\circ,\\ B = 108^\\circ,\\ O = 162^\\circ,\\ AB = 18^\\circ$.",
              en: "**(a) Central angle** $= \\frac{\\text{Percentage}}{100} \\times 360^\\circ$:\n• $A\\ (20\\%): 72^\\circ$\n• $B\\ (30\\%): 108^\\circ$\n• $O\\ (45\\%): 162^\\circ$\n• $AB\\ (5\\%): 18^\\circ$",
            },
            {
              mr: "**(b) एकूण व्यक्तींची संख्या :** $B$ रक्तगटाचे केंद्रीय कोन माप $= 108^\\circ$ ($30\\%$) असून त्यातील व्यक्ती $= 600$.\n$$\\text{एकूण व्यक्ती} = \\frac{600}{108} \\times 360 = 2,000$$",
              semi: "**(b) Total persons:** $\\frac{600}{108} \\times 360 = 2,000$ (or $30\\% = 600 \\implies 100\\% = 2,000$).",
              en: "**(b) Total persons:** Persons with blood group $B$ $= 600$ ($108^\\circ$ / $30\\%$). Hence total persons $= \\frac{600}{108} \\times 360 = 2,000$.",
            },
          ],
          finalAnswer: {
            mr: "(a) $A = 72^\\circ, B = 108^\\circ, O = 162^\\circ, AB = 18^\\circ$ • (b) एकूण व्यक्ती **$2,000$**",
            semi: "(a) $72^\\circ, 108^\\circ, 162^\\circ, 18^\\circ$ • (b) Total $= 2,000$",
            en: "(a) Central angles: **$A = 72^\\circ, B = 108^\\circ, O = 162^\\circ, AB = 18^\\circ$** • (b) Total persons = **$2,000$**.",
          },
          markingScheme: {
            mr: "(a) चारही केंद्रीय कोन ($4 \\times ½$): **२ गुण** • (b) एकूण व्यक्ती $2,000$: **१ गुण**.",
            semi: "(a) 4 central angles: **2 Marks** • (b) Total $2,000$: **1 Mark**.",
            en: "2 Marks for 4 central angles ($½$ each) • 1 Mark for total $2,000$ persons.",
          },
        },
      ],
    },
  ],
};
