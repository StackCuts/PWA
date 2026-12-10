import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2026_ALGEBRA: PyqPaper = {
  id: "2026-march-algebra",
  year: 2026,
  session: {
    mr: "मार्च २०२६",
    semi: "March 2026",
    en: "March 2026",
  },
  examDate: "6 March 2026",
  subject: "algebra",
  paperCode: "Code (71) • Board Official (6 Mar 2026)",
  durationMinutes: 120,
  maxMarks: 40,
  highlights: {
    mr: "ताजा मार्च २०२६ पेपर • ४० गुण, ग्राफ सारणी कृती, आलेख व वृत्तालेख",
    semi: "Latest March 2026 • 40 Marks, Graph Table Activity, Shares & Pie Chart",
    en: "Latest March 2026 • 40 Marks, Graph Table Activity, GST & Pie Chart",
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
        en: "1. (A) For every subquestion, four alternative answers are given. Choose the correct answer and write the alphabet :",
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
          id: "2026-alg-1a-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "mcq",
          prompt: {
            mr: "जीवनावश्यक वस्तूंवरील वस्तू व सेवा कराचा दर $\\underline{\\qquad}$ आहे.",
            semi: "जीवनावश्यक वस्तूंवरील (essential commodities) GST चा दर $\\underline{\\qquad}$ असतो.",
            en: "Rate of GST on essential commodities is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$5\\%$", semi: "$5\\%$", en: "$5\\%$" } },
            { label: "B", text: { mr: "$12\\%$", semi: "$12\\%$", en: "$12\\%$" } },
            { label: "C", text: { mr: "$0\\%$", semi: "$0\\%$", en: "$0\\%$" } },
            { label: "D", text: { mr: "$18\\%$", semi: "$18\\%$", en: "$18\\%$" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "अन्नधान्य, दूध, फळे, भाजीपाला यांसारख्या जीवनावश्यक वस्तूंवर वस्तू व सेवा कराचा (GST) दर **$0\\%$** असतो.",
              semi: "Essential commodities वर GST दर **$0\\%$** (Exempted / Nil rated) असतो.",
              en: "Essential commodities such as milk, fresh fruits, vegetables, and food grains attract **$0\\%$ GST**.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $0\\%$**",
            semi: "पर्याय **(C) $0\\%$**",
            en: "Option **(C) $0\\%$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(C)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(C)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(C)**.",
          },
        },
        {
          id: "2026-alg-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "mcq",
          prompt: {
            mr: "खालीलपैकी कोणते वर्गसमीकरण नाही ?",
            semi: "खालीलपैकी कोणते quadratic equation नाही ?",
            en: "Out of the following equations which one is not a quadratic equation ?",
          },
          options: [
            { label: "A", text: { mr: "$x^2 + 4x = 11 + x^2$", semi: "$x^2 + 4x = 11 + x^2$", en: "$x^2 + 4x = 11 + x^2$" } },
            { label: "B", text: { mr: "$x^2 = 4x$", semi: "$x^2 = 4x$", en: "$x^2 = 4x$" } },
            { label: "C", text: { mr: "$5x^2 = 90$", semi: "$5x^2 = 90$", en: "$5x^2 = 90$" } },
            { label: "D", text: { mr: "$2x - x^2 = x^2 + 5$", semi: "$2x - x^2 = x^2 + 5$", en: "$2x - x^2 = x^2 + 5$" } },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "$x^2 + 4x = 11 + x^2$ मध्ये दोन्ही बाजूंचे $x^2$ पद रद्द होऊन $4x - 11 = 0$ मिळते. येथे चलाचा कमाल घातांक $1$ असल्याने हे वर्गसमीकरण नाही.",
              semi: "$x^2 + 4x = 11 + x^2 \\implies 4x - 11 = 0$ (degree $1$), म्हणून हे quadratic equation नाही.",
              en: "In $x^2 + 4x = 11 + x^2$, the $x^2$ terms cancel out leaving $4x - 11 = 0$ (degree $1$), so it is linear, not quadratic.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(A) $x^2 + 4x = 11 + x^2$**",
            semi: "पर्याय **(A) $x^2 + 4x = 11 + x^2$**",
            en: "Option **(A) $x^2 + 4x = 11 + x^2$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(A)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(A)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(A)**.",
          },
        },
        {
          id: "2026-alg-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "mcq",
          prompt: {
            mr: "$4x + 5y = 19$ चा आलेख काढण्यासाठी $x = 1$ असताना $y$ ची किंमत किती ?",
            semi: "$4x + 5y = 19$ चा graph काढण्यासाठी $x = 1$ असताना $y$ ची value किती ?",
            en: "To draw a graph of $4x + 5y = 19$, find the value of $y$ when $x = 1$.",
          },
          options: [
            { label: "A", text: { mr: "$4$", semi: "$4$", en: "$4$" } },
            { label: "B", text: { mr: "$3$", semi: "$3$", en: "$3$" } },
            { label: "C", text: { mr: "$2$", semi: "$2$", en: "$2$" } },
            { label: "D", text: { mr: "$-3$", semi: "$-3$", en: "$-3$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "$4x + 5y = 19$ मध्ये $x = 1$ ठेवून: $$4(1) + 5y = 19 \\implies 5y = 19 - 4 = 15 \\implies y = 3$$",
              semi: "$$4(1) + 5y = 19 \\implies 5y = 15 \\implies y = 3$$",
              en: "Putting $x = 1$ in $4x + 5y = 19$: $$4(1) + 5y = 19 \\implies 5y = 15 \\implies y = 3$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $3$**",
            semi: "पर्याय **(B) $3$**",
            en: "Option **(B) $3$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
          },
        },
        {
          id: "2026-alg-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "mcq",
          prompt: {
            mr: "$3$ च्या पहिल्या पाच पटींची बेरीज $\\underline{\\qquad}$ आहे.",
            semi: "$3$ च्या पहिल्या पाच multiples ची बेरीज $\\underline{\\qquad}$ आहे.",
            en: "The sum of first five multiples of $3$ is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$45$", semi: "$45$", en: "$45$" } },
            { label: "B", text: { mr: "$55$", semi: "$55$", en: "$55$" } },
            { label: "C", text: { mr: "$15$", semi: "$15$", en: "$15$" } },
            { label: "D", text: { mr: "$75$", semi: "$75$", en: "$75$" } },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "$3$ च्या पहिल्या पाच पटी: $3, 6, 9, 12, 15$.\nयांची बेरीज $= 3 + 6 + 9 + 12 + 15 = 45$ (किंवा $S_5 = \\frac{5}{2}(3 + 15) = 5 \\times 9 = 45$).",
              semi: "पहिल्या 5 पटी: $3 + 6 + 9 + 12 + 15 = 45$.",
              en: "First five multiples of $3$ are $3, 6, 9, 12, 15$. Their sum $= 3 + 6 + 9 + 12 + 15 = 45$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(A) $45$**",
            semi: "पर्याय **(A) $45$**",
            en: "Option **(A) $45$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(A)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(A)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(A)**.",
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
          id: "2026-alg-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "solve",
          prompt: {
            mr: "एका वस्तूवरील CGST चा दर $9\\%$ असेल तर GST चा दर किती ?",
            semi: "एका वस्तूवरील CGST चा rate $9\\%$ असेल तर GST चा rate किती ?",
            en: "On a certain article, if the rate of CGST is $9\\%$, then what is the rate of GST ?",
          },
          answerChecks: [
            {
              label: { mr: "GST दर (%)", semi: "Rate of GST (%)", en: "Rate of GST (%)" },
              accepted: ["18", "18%"],
            },
          ],
          solutionSteps: [
            {
              mr: "CGST हा एकूण GST च्या निम्मा असतो: $$\\text{GST दर} = 2 \\times \\text{CGST दर} = 2 \\times 9\\% = 18\\%$$",
              semi: "$$\\text{Rate of GST} = 2 \\times \\text{Rate of CGST} = 2 \\times 9\\% = 18\\%$$",
              en: "Rate of GST $= 2 \\times \\text{Rate of CGST} = 2 \\times 9\\% = 18\\%$.",
            },
          ],
          finalAnswer: {
            mr: "GST चा दर $= 18\\%$",
            semi: "Rate of GST $= 18\\%$",
            en: "Rate of GST $= 18\\%$",
          },
          markingScheme: {
            mr: "$2 \\times 9\\%$: **½ गुण** • अंतिम उत्तर $18\\%$: **½ गुण**.",
            semi: "$2 \\times 9\\%$: **½ Mark** • $18\\%$: **½ Mark**.",
            en: "½ Mark for formula $\\text{GST} = 2 \\times \\text{CGST}$ • ½ Mark for $18\\%$.",
          },
        },
        {
          id: "2026-alg-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "$x$ व $y$ ही चले असलेल्या एकसामयिक समीकरणासाठी जर $D_x = -42$ व $D = -3$ असेल तर $x =$ किती ?",
            semi: "एकसामयिक समीकरणांसाठी जर $D_x = -42$ आणि $D = -3$ असेल, तर $x$ ची किंमत काढा.",
            en: "For simultaneous equations in variables $x$ and $y$, if $D_x = -42$ and $D = -3$, then find the value of $x$.",
          },
          answerChecks: [
            {
              label: { mr: "$x =$", semi: "$x =$", en: "$x =$" },
              accepted: ["14"],
            },
          ],
          solutionSteps: [
            {
              mr: "क्रेमरच्या नियमानुसार: $$x = \\frac{D_x}{D} = \\frac{-42}{-3} = 14$$",
              semi: "By Cramer's rule: $$x = \\frac{D_x}{D} = \\frac{-42}{-3} = 14$$",
              en: "By Cramer's rule: $$x = \\frac{D_x}{D} = \\frac{-42}{-3} = 14$$",
            },
          ],
          finalAnswer: {
            mr: "$x = 14$",
            semi: "$x = 14$",
            en: "$x = 14$",
          },
          markingScheme: {
            mr: "सूत्र $x = \\frac{D_x}{D}$ व मांडणी: **½ गुण** • अंतिम उत्तर $14$: **½ गुण**.",
            semi: "Formula: **½ Mark** • $14$: **½ Mark**.",
            en: "½ Mark for $x = \\frac{D_x}{D}$ • ½ Mark for $x = 14$.",
          },
        },
        {
          id: "2026-alg-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "दोन नाणी एकाच वेळी फेकली असता नमुना अवकाश '$S$' लिहा.",
            semi: "दोन नाणी एकाच वेळी फेकली असता sample space '$S$' लिहा.",
            en: "Two coins are tossed simultaneously. Write the sample space '$S$'.",
          },
          solutionSteps: [
            {
              mr: "दोन नाणी एकाच वेळी फेकली असता मिळणारा नमुना अवकाश:\n$$S = \\{\\text{HH},\\ \\text{HT},\\ \\text{TH},\\ \\text{TT}\\}$$",
              semi: "$$S = \\{\\text{HH},\\ \\text{HT},\\ \\text{TH},\\ \\text{TT}\\}$$",
              en: "When two coins are tossed simultaneously:\n$$S = \\{\\text{HH},\\ \\text{HT},\\ \\text{TH},\\ \\text{TT}\\}$$",
            },
          ],
          finalAnswer: {
            mr: "$S = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$",
            semi: "$S = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$",
            en: "$S = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$",
          },
          markingScheme: {
            mr: "सर्व ४ अचूक घटक संच स्वरूपात लिहिल्यास **१ गुण**.",
            semi: "सर्व 4 अचूक घटकांसह संच लिहिल्यास **1 Mark**.",
            en: "1 Mark for writing all 4 outcomes in curly-brace set notation.",
          },
        },
        {
          id: "2026-alg-1b-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील वर्गसमीकरण $ax^2 + bx + c = 0$ या स्वरूपात लिहा :\n$$2y = 10 - y^2$$",
            semi: "$2y = 10 - y^2$ हे समीकरण $ay^2 + by + c = 0$ या standard form मध्ये लिहा.",
            en: "Write the following quadratic equation in the form $ax^2 + bx + c = 0$ :\n$$2y = 10 - y^2$$",
          },
          solutionSteps: [
            {
              mr: "उजवीकडील दोन्ही पदे डावीकडे आणून: $$y^2 + 2y - 10 = 0$$",
              semi: "$$y^2 + 2y - 10 = 0$$",
              en: "Transposing terms from RHS to LHS: $$y^2 + 2y - 10 = 0$$",
            },
          ],
          finalAnswer: {
            mr: "$y^2 + 2y - 10 = 0$",
            semi: "$y^2 + 2y - 10 = 0$",
            en: "$y^2 + 2y - 10 = 0$",
          },
          markingScheme: {
            mr: "अचूक सामान्य रूप $y^2 + 2y - 10 = 0$ लिहिल्यास **१ गुण**.",
            semi: "Standard form $y^2 + 2y - 10 = 0$ साठी **1 Mark**.",
            en: "1 Mark for standard form $y^2 + 2y - 10 = 0$.",
          },
        },
      ],
    },
    {
      id: "q2a",
      shortNav: "Q.2(A)",
      title: {
        mr: "२. (A) खालीलपैकी कोणत्याही दोन कृती पूर्ण करून लिहा :",
        semi: "2. (A) कोणत्याही दोन कृती पूर्ण करा (Complete any TWO activities) :",
        en: "2. (A) Complete and write any two activities from the following :",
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
          id: "2026-alg-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "activity",
          prompt: {
            mr: "एक फासा टाकला असता 'वरच्या पृष्ठभागावर मूळ संख्या मिळणे' या घटनेची संभाव्यता काढण्यासाठी खालील कृती पूर्ण करून लिहा :",
            semi: "एक फासा टाकला असता वरच्या पृष्ठभागावर prime number मिळण्याची संभाव्यता काढण्यासाठी कृती पूर्ण करा :",
            en: "If one die is rolled, then find the probability of the event that the number on the upper face is prime.",
          },
          activityIntro: {
            mr: "समजा '$S$' नमुना अवकाश आहे.",
            semi: "'$S$' is the sample space.",
            en: "'$S$' is the sample space.",
          },
          activityLines: [
            {
              template: {
                mr: "$S = \\{1, 2, 3, 4, 5, 6\\}$",
                semi: "$S = \\{1, 2, 3, 4, 5, 6\\}$",
                en: "$S = \\{1, 2, 3, 4, 5, 6\\}$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ n(S) =$ [[box:0]]",
                semi: "$\\therefore \\ n(S) =$ [[box:0]]",
                en: "$\\therefore \\ n(S) =$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "घटना $A$ : वरच्या पृष्ठभागावर मूळ संख्या मिळणे. $A = \\{2, 3, 5\\}$",
                semi: "Event $A$ : Prime number on the upper face. $A = \\{2, 3, 5\\}$",
                en: "Event $A$ : Prime number on the upper face. $A = \\{2, 3, 5\\}$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ n(A) =$ [[box:1]]",
                semi: "$\\therefore \\ n(A) =$ [[box:1]]",
                en: "$\\therefore \\ n(A) =$ [[box:1]]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ P(A) =$ [[frac:$n(A)$|[[box:2]]]] $=$ [[frac:[[box:3]]|$6$]] $= \\frac{1}{2}$",
                semi: "$\\therefore \\ P(A) =$ [[frac:$n(A)$|[[box:2]]]] $=$ [[frac:[[box:3]]|$6$]] $= \\frac{1}{2}$",
                en: "$\\therefore \\ P(A) =$ [[frac:$n(A)$|[[box:2]]]] $=$ [[frac:[[box:3]]|$6$]] $= \\frac{1}{2}$",
              },
            },
          ],
          activityBoxes: [
            { mr: "$6$", semi: "$6$", en: "$6$" },
            { mr: "$3$", semi: "$3$", en: "$3$" },
            { mr: "$n(S)$", semi: "$n(S)$", en: "$n(S)$" },
            { mr: "$3$", semi: "$3$", en: "$3$" },
          ],
          activityBoxChoices: [
            [{ mr: "$4$", semi: "$4$", en: "$4$" }, { mr: "$6$", semi: "$6$", en: "$6$" }, { mr: "$3$", semi: "$3$", en: "$3$" }],
            [{ mr: "$2$", semi: "$2$", en: "$2$" }, { mr: "$4$", semi: "$4$", en: "$4$" }, { mr: "$3$", semi: "$3$", en: "$3$" }],
            [{ mr: "$n(A)$", semi: "$n(A)$", en: "$n(A)$" }, { mr: "$n(S)$", semi: "$n(S)$", en: "$n(S)$" }, { mr: "$6$", semi: "$6$", en: "$6$" }],
            [{ mr: "$3$", semi: "$3$", en: "$3$" }, { mr: "$2$", semi: "$2$", en: "$2$" }, { mr: "$1$", semi: "$1$", en: "$1$" }],
          ],
          solutionSteps: [
            {
              mr: "फाश्यावर $6$ पृष्ठभाग असल्याने $n(S) = 6$. मूळ संख्या $2, 3, 5$ असल्याने $n(A) = 3$. म्हणून $P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{6} = \\frac{1}{2}$.",
              semi: "$n(S) = 6, n(A) = 3$, म्हणून $P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{6} = \\frac{1}{2}$.",
              en: "Since a die has $6$ faces, $n(S) = 6$. Prime numbers are $2, 3, 5$, so $n(A) = 3$, giving $P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{6} = \\frac{1}{2}$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $6,\\ 3,\\ n(S),\\ 3$",
            semi: "Boxes: $6,\\ 3,\\ n(S),\\ 3$",
            en: "Boxes: $6,\\ 3,\\ n(S),\\ 3$",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2026-alg-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "activity",
          prompt: {
            mr: "खाली दिलेल्या अंकगणिती श्रेढीवरून चौकटीत योग्य संख्या लिहा :\n$$70, 60, 50, 40, \\ldots\\ldots$$",
            semi: "दिलेल्या A.P. वरून चौकटीत योग्य संख्या भरा :\n$$70, 60, 50, 40, \\ldots\\ldots$$",
            en: "Write the correct number in the given boxes from the given A.P. :\n$$70, 60, 50, 40, \\ldots\\ldots$$",
          },
          activityLines: [
            {
              template: {
                mr: "येथे $t_1 =$ [[box:0]] $, \\ t_2 = 60, \\ t_3 =$ [[box:1]]",
                semi: "Here $t_1 =$ [[box:0]] $, \\ t_2 = 60, \\ t_3 =$ [[box:1]]",
                en: "Here $t_1 =$ [[box:0]] $, \\ t_2 = 60, \\ t_3 =$ [[box:1]]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ a =$ [[box:2]] $, \\ d =$ [[box:3]]",
                semi: "$\\therefore \\ a =$ [[box:2]] $, \\ d =$ [[box:3]]",
                en: "$\\therefore \\ a =$ [[box:2]] $, \\ d =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$70$", semi: "$70$", en: "$70$" },
            { mr: "$50$", semi: "$50$", en: "$50$" },
            { mr: "$70$", semi: "$70$", en: "$70$" },
            { mr: "$-10$", semi: "$-10$", en: "$-10$" },
          ],
          activityBoxChoices: [
            [{ mr: "$60$", semi: "$60$", en: "$60$" }, { mr: "$70$", semi: "$70$", en: "$70$" }, { mr: "$50$", semi: "$50$", en: "$50$" }],
            [{ mr: "$50$", semi: "$50$", en: "$50$" }, { mr: "$40$", semi: "$40$", en: "$40$" }, { mr: "$60$", semi: "$60$", en: "$60$" }],
            [{ mr: "$60$", semi: "$60$", en: "$60$" }, { mr: "$-10$", semi: "$-10$", en: "$-10$" }, { mr: "$70$", semi: "$70$", en: "$70$" }],
            [{ mr: "$10$", semi: "$10$", en: "$10$" }, { mr: "$-10$", semi: "$-10$", en: "$-10$" }, { mr: "$70$", semi: "$70$", en: "$70$" }],
          ],
          solutionSteps: [
            {
              mr: "पहिले पद $a = t_1 = 70$, तिसरे पद $t_3 = 50$, आणि साधारण फरक $d = t_2 - t_1 = 60 - 70 = -10$.",
              semi: "$t_1 = a = 70, t_3 = 50$ आणि $d = 60 - 70 = -10$.",
              en: "First term $a = t_1 = 70$, third term $t_3 = 50$, and common difference $d = 60 - 70 = -10$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $70,\\ 50,\\ 70,\\ -10$",
            semi: "Boxes: $70,\\ 50,\\ 70,\\ -10$",
            en: "Boxes: $70,\\ 50,\\ 70,\\ -10$",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2026-alg-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "activity",
          prompt: {
            mr: "खाली दिलेल्या समीकरणाचा आलेख काढण्यासाठी सारणी पूर्ण करा :\n$$x + y = 3$$",
            semi: "$x + y = 3$ चा graph काढण्यासाठी सारणी पूर्ण करा :",
            en: "Complete the following table to draw graph of the equation :\n$$x + y = 3$$",
          },
          table: {
            headers: [
              { mr: "चल / बिंदू", semi: "Value", en: "Variable" },
              { mr: "बिंदू १", semi: "Point 1", en: "Point 1" },
              { mr: "बिंदू २", semi: "Point 2", en: "Point 2" },
            ],
            rows: [
              ["$x$", "$3$", "[[box:0]]"],
              ["$y$", "[[box:1]]", "$5$"],
              ["$(x, y)$", "[[box:2]]", "[[box:3]]"],
            ],
          },
          activityBoxes: [
            { mr: "$-2$", semi: "$-2$", en: "$-2$" },
            { mr: "$0$", semi: "$0$", en: "$0$" },
            { mr: "$(3, 0)$", semi: "$(3, 0)$", en: "$(3, 0)$" },
            { mr: "$(-2, 5)$", semi: "$(-2, 5)$", en: "$(-2, 5)$" },
          ],
          activityBoxChoices: [
            [{ mr: "$2$", semi: "$2$", en: "$2$" }, { mr: "$-2$", semi: "$-2$", en: "$-2$" }, { mr: "$8$", semi: "$8$", en: "$8$" }],
            [{ mr: "$0$", semi: "$0$", en: "$0$" }, { mr: "$3$", semi: "$3$", en: "$3$" }, { mr: "$-3$", semi: "$-3$", en: "$-3$" }],
            [{ mr: "$(0, 3)$", semi: "$(0, 3)$", en: "$(0, 3)$" }, { mr: "$(3, 0)$", semi: "$(3, 0)$", en: "$(3, 0)$" }, { mr: "$(3, 3)$", semi: "$(3, 3)$", en: "$(3, 3)$" }],
            [{ mr: "$(5, -2)$", semi: "$(5, -2)$", en: "$(5, -2)$" }, { mr: "$(2, 5)$", semi: "$(2, 5)$", en: "$(2, 5)$" }, { mr: "$(-2, 5)$", semi: "$(-2, 5)$", en: "$(-2, 5)$" }],
          ],
          solutionSteps: [
            {
              mr: "१) $x = 3$ ठेवता: $3 + y = 3 \\implies y = 0$, म्हणून बिंदू $(3, 0)$.\n२) $y = 5$ ठेवता: $x + 5 = 3 \\implies x = -2$, म्हणून बिंदू $(-2, 5)$.",
              semi: "1) $x=3 \\implies y=0 \\implies (3,0)$.\n2) $y=5 \\implies x=-2 \\implies (-2,5)$.",
              en: "1) When $x = 3$: $3 + y = 3 \\implies y = 0$, point is $(3, 0)$.\n2) When $y = 5$: $x + 5 = 3 \\implies x = -2$, point is $(-2, 5)$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $-2,\\ 0,\\ (3, 0),\\ (-2, 5)$",
            semi: "Boxes: $-2,\\ 0,\\ (3, 0),\\ (-2, 5)$",
            en: "Boxes: $-2,\\ 0,\\ (3, 0),\\ (-2, 5)$",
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
        en: "2. (B) Solve any four subquestions from the following :",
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
          id: "2026-alg-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "दोन नाणी एकाच वेळी फेकली असता कमीत कमी एक छापा मिळण्याच्या घटनेची संभाव्यता काढा.",
            semi: "दोन नाणी एकाच वेळी फेकली असता कमीत कमी एक head मिळण्याच्या घटनेची probability काढा.",
            en: "Two coins are tossed simultaneously. Find the probability of getting at least $1$ head.",
          },
          answerChecks: [
            {
              label: { mr: "$P(A) =$", semi: "$P(A) =$", en: "$P(A) =$" },
              accepted: ["3/4", "0.75"],
            },
          ],
          solutionSteps: [
            {
              mr: "नमुना अवकाश $S = \\{\\text{HH, HT, TH, TT}\\}$, म्हणून $n(S) = 4$.",
              semi: "$S = \\{\\text{HH, HT, TH, TT}\\}$, $n(S) = 4$.",
              en: "Sample space $S = \\{\\text{HH, HT, TH, TT}\\}$, so $n(S) = 4$.",
            },
            {
              mr: "समजा घटना $A$ : कमीत कमी एक छापा मिळणे. $A = \\{\\text{HH, HT, TH}\\}$, म्हणून $n(A) = 3$.",
              semi: "Event $A$ : कमीत कमी एक head $\\implies A = \\{\\text{HH, HT, TH}\\},\\ n(A) = 3$.",
              en: "Let event $A$ be getting at least one head: $A = \\{\\text{HH, HT, TH}\\}$, so $n(A) = 3$.",
            },
            {
              mr: "$$P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{4}$$",
              semi: "$$P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{4}$$",
              en: "$$P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{4}$$",
            },
          ],
          finalAnswer: {
            mr: "$P(A) = \\dfrac{3}{4}$",
            semi: "$P(A) = \\dfrac{3}{4}$",
            en: "Probability of getting at least $1$ head is **$\\dfrac{3}{4}$**.",
          },
          markingScheme: {
            mr: "$S, n(S)=4$: **½ गुण** • $A, n(A)=3$: **½ गुण** • सूत्र $P(A)$: **½ गुण** • उत्तर $\\frac{3}{4}$: **½ गुण**.",
            semi: "$S, n(S)$: **½** • $A, n(A)$: **½** • Formula & answer $\\frac{3}{4}$: **1 Mark**.",
            en: "½ Mark each for $S$ & $n(S)$, $A$ & $n(A)$, formula, and $\\frac{3}{4}$.",
          },
        },
        {
          id: "2026-alg-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील एकसामयिक समीकरणे सोडवा :\n$$x + y = 4; \\quad 2x - y = 2$$",
            semi: "एकसामयिक समीकरणे सोडवा :\n$$x + y = 4; \\quad 2x - y = 2$$",
            en: "Solve the following simultaneous equations :\n$$x + y = 4; \\quad 2x - y = 2$$",
          },
          answerChecks: [
            {
              label: { mr: "$x =$", semi: "$x =$", en: "$x =$" },
              accepted: ["2"],
            },
            {
              label: { mr: "$y =$", semi: "$y =$", en: "$y =$" },
              accepted: ["2"],
            },
          ],
          solutionSteps: [
            {
              mr: "समजा $x + y = 4 \\quad \\text{--- (I)}$ आणि $2x - y = 2 \\quad \\text{--- (II)}$.",
              semi: "$x + y = 4 \\text{ --- (I)}, \\quad 2x - y = 2 \\text{ --- (II)}$",
              en: "Let $x + y = 4 \\quad \\text{--- (I)}$ and $2x - y = 2 \\quad \\text{--- (II)}$.",
            },
            {
              mr: "समीकरण (I) व (II) ची बेरीज करून:\n$$3x = 6 \\implies x = 2$$",
              semi: "Adding (I) & (II): $3x = 6 \\implies x = 2$.",
              en: "Adding (I) and (II): $$3x = 6 \\implies x = 2$$",
            },
            {
              mr: "$x = 2$ ही किंमत समीकरण (I) मध्ये ठेवता:\n$$2 + y = 4 \\implies y = 2$$",
              semi: "Putting $x=2$ in (I): $2 + y = 4 \\implies y = 2$.",
              en: "Substituting $x = 2$ in (I): $$2 + y = 4 \\implies y = 2$$",
            },
          ],
          finalAnswer: {
            mr: "$(x, y) = (2, 2)$ ही उकल आहे.",
            semi: "$(x, y) = (2, 2)$",
            en: "$(x, y) = (2, 2)$ is the solution.",
          },
          markingScheme: {
            mr: "बेरीज करून $x = 2$: **१ गुण** • $y = 2$ व उकल $(2, 2)$: **१ गुण**.",
            semi: "$x = 2$: **1 Mark** • $y = 2$: **1 Mark**.",
            en: "1 Mark for finding $x = 2$ • 1 Mark for $y = 2$ and solution $(2, 2)$.",
          },
        },
        {
          id: "2026-alg-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील वर्गसमीकरण अवयव पद्धतीने सोडवा :\n$$x^2 + x - 20 = 0$$",
            semi: "अवयव पद्धतीने (Factorisation method) सोडवा :\n$$x^2 + x - 20 = 0$$",
            en: "Solve the following quadratic equation by factorisation method :\n$$x^2 + x - 20 = 0$$",
          },
          answerChecks: [
            {
              label: { mr: "मुळे ($x =$)", semi: "Roots ($x =$)", en: "Roots ($x =$)" },
              accepted: ["-5,4", "4,-5", "-5and4", "4and-5"],
            },
          ],
          solutionSteps: [
            {
              mr: "$$x^2 + 5x - 4x - 20 = 0$$",
              semi: "$$x^2 + 5x - 4x - 20 = 0$$",
              en: "$$x^2 + 5x - 4x - 20 = 0$$",
            },
            {
              mr: "$$x(x + 5) - 4(x + 5) = 0 \\implies (x + 5)(x - 4) = 0$$",
              semi: "$$(x + 5)(x - 4) = 0$$",
              en: "$$x(x + 5) - 4(x + 5) = 0 \\implies (x + 5)(x - 4) = 0$$",
            },
            {
              mr: "$$x = -5 \\quad \\text{किंवा} \\quad x = 4$$",
              semi: "$$x = -5 \\quad \\text{or} \\quad x = 4$$",
              en: "$$x = -5 \\quad \\text{or} \\quad x = 4$$",
            },
          ],
          finalAnswer: {
            mr: "वर्गसमीकरणाची मुळे **$-5$ व $4$** आहेत.",
            semi: "Roots: **$-5$ and $4$**",
            en: "Roots of the equation are **$-5$ and $4$**.",
          },
          markingScheme: {
            mr: "अवयव $(x+5)(x-4)=0$: **१ गुण** • मुळे $-5, 4$: **१ गुण**.",
            semi: "Factors: **1 Mark** • Roots $-5, 4$: **1 Mark**.",
            en: "1 Mark for factorisation $(x+5)(x-4)=0$ • 1 Mark for roots $-5, 4$.",
          },
        },
        {
          id: "2026-alg-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "solve",
          prompt: {
            mr: "दिलेली अंकगणिती श्रेढी $12, 16, 20, 24, \\ldots$ आहे. या श्रेढीचे $24$ वे पद काढा.",
            semi: "दिलेली A.P. $12, 16, 20, 24, \\ldots$ चे $24$ वे पद ($t_{24}$) काढा.",
            en: "Given Arithmetic Progression $12, 16, 20, 24, \\ldots$ Find the $24$th term of this progression.",
          },
          answerChecks: [
            {
              label: { mr: "$t_{24} =$", semi: "$t_{24} =$", en: "$t_{24} =$" },
              accepted: ["104"],
            },
          ],
          solutionSteps: [
            {
              mr: "येथे $a = 12,\\ d = 16 - 12 = 4,\\ n = 24$.",
              semi: "Here $a = 12, d = 4, n = 24$.",
              en: "Here $a = 12,\\ d = 16 - 12 = 4,\\ n = 24$.",
            },
            {
              mr: "$$t_n = a + (n - 1)d \\implies t_{24} = 12 + (24 - 1) \\times 4$$",
              semi: "$$t_{24} = 12 + 23 \\times 4$$",
              en: "$$t_n = a + (n - 1)d \\implies t_{24} = 12 + (24 - 1)(4) = 12 + 23 \\times 4$$",
            },
            {
              mr: "$$t_{24} = 12 + 92 = 104$$",
              semi: "$$t_{24} = 12 + 92 = 104$$",
              en: "$$t_{24} = 12 + 92 = 104$$",
            },
          ],
          finalAnswer: {
            mr: "श्रेढीचे $24$ वे पद $= 104$",
            semi: "$t_{24} = 104$",
            en: "The $24$th term is **$104$**.",
          },
          markingScheme: {
            mr: "$a, d$ व सूत्र: **१ गुण** • किंमती व उत्तर $104$: **१ गुण**.",
            semi: "$a, d$ & formula: **1 Mark** • $t_{24} = 104$: **1 Mark**.",
            en: "1 Mark for $a, d$ & $t_n$ formula • 1 Mark for $t_{24} = 104$.",
          },
        },
        {
          id: "2026-alg-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी",
            semi: "Ch. 6 • Statistics",
            en: "Ch. 6 • Statistics",
          },
          type: "solve",
          prompt: {
            mr: "जर $\\sum x_i f_i = 1265$ व एकूण प्राप्तांकांची संख्या $N = 50$ आहे, तर त्या सांख्यिक माहितीचा मध्य काढा.",
            semi: "दिलेल्या किंमतीवरून Mean काढा : $\\sum x_i f_i = 1265;\\ N = 50$.",
            en: "Find the mean from the given values : $\\sum x_i f_i = 1265;\\ N = 50$.",
          },
          answerChecks: [
            {
              label: { mr: "मध्य ($\\bar{x}$) =", semi: "Mean ($\\bar{x}$) =", en: "Mean ($\\bar{x}$) =" },
              accepted: ["25.3"],
            },
          ],
          solutionSteps: [
            {
              mr: "सूत्र: $$\\text{मध्य } (\\bar{x}) = \\frac{\\sum x_i f_i}{N}$$",
              semi: "Formula: $$\\bar{x} = \\frac{\\sum x_i f_i}{N}$$",
              en: "Using formula: $$\\text{Mean } (\\bar{x}) = \\frac{\\sum x_i f_i}{N}$$",
            },
            {
              mr: "$$\\bar{x} = \\frac{1265}{50} = \\frac{253}{10} = 25.3$$",
              semi: "$$\\bar{x} = \\frac{1265}{50} = 25.3$$",
              en: "$$\\bar{x} = \\frac{1265}{50} = 25.3$$",
            },
          ],
          finalAnswer: {
            mr: "मध्य $(\\bar{x}) = 25.3$",
            semi: "Mean $(\\bar{x}) = 25.3$",
            en: "Mean $= 25.3$",
          },
          markingScheme: {
            mr: "मध्य सूत्र: **१ गुण** • भागाकार व उत्तर $25.3$: **१ गुण**.",
            semi: "Formula: **1 Mark** • Answer $25.3$: **1 Mark**.",
            en: "1 Mark for formula $\\frac{\\sum x_i f_i}{N}$ • 1 Mark for $25.3$.",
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
        en: "3. (A) Complete and write any one activity from the following :",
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
          id: "2026-alg-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "activity",
          prompt: {
            mr: "श्रीकर यांनी $50,000$ रुपये छापील किंमतीचा लॅपटॉप विकत घेण्याचे ठरवले. दुकानदाराने या किंमतीवर त्यांना $10\\%$ सूट दिली. लॅपटॉपवर वस्तू व सेवा कराचा दर $18\\%$ आहे. तर दुकानदाराने आकारलेला केंद्राचा कर व राज्याचा कर काढा. श्रीकर यांना हा लॅपटॉप किती रुपयांना मिळाला ?",
            semi: "श्रीकरने ₹ $50,000$ printed price च्या लॅपटॉपवर $10\\%$ discount मिळवला व त्यावर $18\\%$ GST लागला, तर CGST, SGST आणि लॅपटॉपची एकूण किंमत काढण्यासाठी कृती पूर्ण करा :",
            en: "Shreekar bought a Laptop with $10\\%$ discount on the printed price. The printed price of that Laptop was ₹ $50,000$. $18\\%$ GST was charged on the discounted price. Find the amount of CGST and SGST. What amount did Shreekar pay ?",
          },
          activityIntro: {
            mr: "उकल :",
            semi: "Solution :",
            en: "Solution :",
          },
          activityLines: [
            {
              template: {
                mr: "सूट $= 50,000 \\times 10\\% =$ [[box:0]] रुपये",
                semi: "Discount $= 10\\%$ of $50,000 = ₹$ [[box:0]]",
                en: "Discount $= 10\\%$ of $50,000 = ₹$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "$\\therefore$ लॅपटॉपची करपात्र किंमत $= 50,000 -$ [[box:1]] $= 45,000$ रुपये",
                semi: "$\\therefore$ Taxable value of Laptop $= 50,000 -$ [[box:1]] $= ₹\\,45,000$",
                en: "$\\therefore$ Taxable value of Laptop $= 50,000 -$ [[box:1]] $= ₹\\,45,000$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ जीएसटीचा दर $=$ [[box:2]] $\\implies$ केंद्राचा कर (CGST) $= 9\\%$",
                semi: "$\\therefore$ Rate of GST $=$ [[box:2]] $\\implies$ Rate of CGST $= 9\\%$",
                en: "$\\therefore$ Rate of GST $=$ [[box:2]] $\\implies$ Rate of CGST $= 9\\%$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ 45,000$ रुपयांवर $9\\%$ केंद्राचा कर (CGST) $=$ [[box:3]] $\\times 45,000 = ₹$ [[box:4]]",
                semi: "$\\therefore$ CGST $= 9\\%$ of $45,000 =$ [[box:3]] $\\times 45,000 = ₹$ [[box:4]]",
                en: "$\\therefore$ CGST $= 9\\%$ of $45,000 =$ [[box:3]] $\\times 45,000 = ₹$ [[box:4]]",
              },
            },
            {
              template: {
                mr: "$\\therefore$ राज्याचा कर (SGST) $= 4,050$ रुपये",
                semi: "$\\therefore$ SGST $= ₹\\,4,050$",
                en: "$\\therefore$ SGST $= ₹\\,4,050$",
              },
            },
            {
              template: {
                mr: "लॅपटॉपची एकूण किंमत $= 45,000 + 4,050 + 4,050 =$ [[box:5]] रुपये",
                semi: "Total amount paid $= 45,000 + 4,050 + 4,050 = ₹$ [[box:5]]",
                en: "Total amount of Laptop $= 45,000 + 4,050 + 4,050 = ₹$ [[box:5]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$5,000$", semi: "$5,000$", en: "$5,000$" },
            { mr: "$5,000$", semi: "$5,000$", en: "$5,000$" },
            { mr: "$18\\%$", semi: "$18\\%$", en: "$18\\%$" },
            { mr: "$\\frac{9}{100}$", semi: "$\\frac{9}{100}$", en: "$\\frac{9}{100}$" },
            { mr: "$4,050$", semi: "$4,050$", en: "$4,050$" },
            { mr: "$53,100$", semi: "$53,100$", en: "$53,100$" },
          ],
          activityBoxChoices: [
            [{ mr: "$4,500$", semi: "$4,500$", en: "$4,500$" }, { mr: "$5,000$", semi: "$5,000$", en: "$5,000$" }, { mr: "$9,000$", semi: "$9,000$", en: "$9,000$" }],
            [{ mr: "$5,000$", semi: "$5,000$", en: "$5,000$" }, { mr: "$4,050$", semi: "$4,050$", en: "$4,050$" }, { mr: "$45,000$", semi: "$45,000$", en: "$45,000$" }],
            [{ mr: "$9\\%$", semi: "$9\\%$", en: "$9\\%$" }, { mr: "$18\\%$", semi: "$18\\%$", en: "$18\\%$" }, { mr: "$10\\%$", semi: "$10\\%$", en: "$10\\%$" }],
            [{ mr: "$\\frac{18}{100}$", semi: "$\\frac{18}{100}$", en: "$\\frac{18}{100}$" }, { mr: "$\\frac{9}{100}$", semi: "$\\frac{9}{100}$", en: "$\\frac{9}{100}$" }, { mr: "$\\frac{10}{100}$", semi: "$\\frac{10}{100}$", en: "$\\frac{10}{100}$" }],
            [{ mr: "$4,500$", semi: "$4,500$", en: "$4,500$" }, { mr: "$8,100$", semi: "$8,100$", en: "$8,100$" }, { mr: "$4,050$", semi: "$4,050$", en: "$4,050$" }],
            [{ mr: "$53,100$", semi: "$53,100$", en: "$53,100$" }, { mr: "$49,050$", semi: "$49,050$", en: "$49,050$" }, { mr: "$54,000$", semi: "$54,000$", en: "$54,000$" }],
          ],
          solutionSteps: [
            {
              mr: "सूट $= \\frac{10}{100} \\times 50,000 = ₹\\,5,000$. करपात्र किंमत $= 50,000 - 5,000 = ₹\\,45,000$.",
              semi: "Discount $= ₹\\,5,000 \\implies \\text{Taxable value} = ₹\\,45,000$.",
              en: "Discount $= 10\\% \\text{ of } 50,000 = ₹\\,5,000$, so taxable value $= 45,000$.",
            },
            {
              mr: "CGST $= \\text{SGST} = \\frac{9}{100} \\times 45,000 = ₹\\,4,050$. एकूण रक्कम $= 45,000 + 4,050 + 4,050 = ₹\\,53,100$.",
              semi: "CGST $= \\text{SGST} = ₹\\,4,050$, Total $= ₹\\,53,100$.",
              en: "CGST $= \\text{SGST} = \\frac{9}{100} \\times 45,000 = ₹\\,4,050$. Total paid $= 45,000 + 8,100 = ₹\\,53,100$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $5,000,\\ 5,000,\\ 18\\%,\\ \\frac{9}{100},\\ 4,050,\\ 53,100$ (एकूण रक्कम ₹ $53,100$)",
            semi: "Boxes: $5,000,\\ 5,000,\\ 18\\%,\\ \\frac{9}{100},\\ 4,050,\\ 53,100$",
            en: "Boxes: $5,000,\\ 5,000,\\ 18\\%,\\ \\frac{9}{100},\\ 4,050,\\ 53,100$",
          },
          markingScheme: {
            mr: "६ रिकाम्या चौकटी × **½ गुण** = **३ गुण**.",
            semi: "6 boxes × **½ Mark** = **3 Marks**.",
            en: "½ Mark for each of the 6 boxes ($6 \\times ½ = 3$ Marks).",
          },
        },
        {
          id: "2026-alg-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "activity",
          prompt: {
            mr: "$5m^2 + 2m + k = 0$ या वर्गसमीकरणाचे एक मूळ $-\\dfrac{7}{5}$ असेल, तर $k$ ची किंमत काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "$5m^2 + 2m + k = 0$ चे एक root $-\\dfrac{7}{5}$ आहे, तर $k$ ची किंमत काढण्यासाठी कृती पूर्ण करा :",
            en: "One of the roots of the quadratic equation $5m^2 + 2m + k = 0$ is $-\\dfrac{7}{5}$. Complete the following activity to find the value of '$k$' :",
          },
          activityIntro: {
            mr: "$5m^2 + 2m + k = 0$ या वर्गसमीकरणाचे एक मूळ $-\\frac{7}{5}$ आहे. म्हणून $m = -\\frac{7}{5}$ किंमत समीकरणात ठेवू :",
            semi: "Put $m = -\\frac{7}{5}$ in $5m^2 + 2m + k = 0$:",
            en: "$-\\frac{7}{5}$ is a root of $5m^2 + 2m + k = 0$. Put $m = -\\frac{7}{5}$ in the equation:",
          },
          activityLines: [
            {
              template: {
                mr: "$\\therefore \\ 5 \\times \\big($ [[box:0]] $\\big)^2 + 2 \\times$ [[box:1]] $+ k = 0$",
                semi: "$\\therefore \\ 5 \\times \\big($ [[box:0]] $\\big)^2 + 2 \\times$ [[box:1]] $+ k = 0$",
                en: "$\\therefore \\ 5 \\times \\big($ [[box:0]] $\\big)^2 + 2 \\times$ [[box:1]] $+ k = 0$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[box:2]] $+$ [[box:3]] $+ k = 0$",
                semi: "$\\therefore$ [[box:2]] $+$ [[box:3]] $+ k = 0$",
                en: "$\\therefore$ [[box:2]] $+$ [[box:3]] $+ k = 0$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[box:4]] $+ k = 0$",
                semi: "$\\therefore$ [[box:4]] $+ k = 0$",
                en: "$\\therefore$ [[box:4]] $+ k = 0$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\ k =$ [[box:5]]",
                semi: "$\\therefore \\ k =$ [[box:5]]",
                en: "$\\therefore \\ k =$ [[box:5]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$-\\frac{7}{5}$", semi: "$-\\frac{7}{5}$", en: "$-\\frac{7}{5}$" },
            { mr: "$-\\frac{7}{5}$", semi: "$-\\frac{7}{5}$", en: "$-\\frac{7}{5}$" },
            { mr: "$\\frac{49}{5}$", semi: "$\\frac{49}{5}$", en: "$\\frac{49}{5}$" },
            { mr: "$-\\frac{14}{5}$", semi: "$-\\frac{14}{5}$", en: "$-\\frac{14}{5}$" },
            { mr: "$7$", semi: "$7$", en: "$7$" },
            { mr: "$-7$", semi: "$-7$", en: "$-7$" },
          ],
          activityBoxChoices: [
            [{ mr: "$\\frac{7}{5}$", semi: "$\\frac{7}{5}$", en: "$\\frac{7}{5}$" }, { mr: "$-\\frac{7}{5}$", semi: "$-\\frac{7}{5}$", en: "$-\\frac{7}{5}$" }, { mr: "$-5$", semi: "$-5$", en: "$-5$" }],
            [{ mr: "$-\\frac{7}{5}$", semi: "$-\\frac{7}{5}$", en: "$-\\frac{7}{5}$" }, { mr: "$\\frac{7}{5}$", semi: "$\\frac{7}{5}$", en: "$\\frac{7}{5}$" }, { mr: "$2$", semi: "$2$", en: "$2$" }],
            [{ mr: "$\\frac{49}{25}$", semi: "$\\frac{49}{25}$", en: "$\\frac{49}{25}$" }, { mr: "$\\frac{49}{5}$", semi: "$\\frac{49}{5}$", en: "$\\frac{49}{5}$" }, { mr: "$-\\frac{49}{5}$", semi: "$-\\frac{49}{5}$", en: "$-\\frac{49}{5}$" }],
            [{ mr: "$-\\frac{14}{5}$", semi: "$-\\frac{14}{5}$", en: "$-\\frac{14}{5}$" }, { mr: "$\\frac{14}{5}$", semi: "$\\frac{14}{5}$", en: "$\\frac{14}{5}$" }, { mr: "$-\\frac{7}{5}$", semi: "$-\\frac{7}{5}$", en: "$-\\frac{7}{5}$" }],
            [{ mr: "$35$", semi: "$35$", en: "$35$" }, { mr: "$\\frac{63}{5}$", semi: "$\\frac{63}{5}$", en: "$\\frac{63}{5}$" }, { mr: "$7$", semi: "$7$", en: "$7$" }],
            [{ mr: "$7$", semi: "$7$", en: "$7$" }, { mr: "$-7$", semi: "$-7$", en: "$-7$" }, { mr: "$0$", semi: "$0$", en: "$0$" }],
          ],
          solutionSteps: [
            {
              mr: "$5 \\times \\frac{49}{25} + 2 \\times \\left(-\\frac{7}{5}\\right) + k = 0 \\implies \\frac{49}{5} - \\frac{14}{5} + k = 0 \\implies \\frac{35}{5} + k = 0 \\implies 7 + k = 0 \\implies k = -7$.",
              semi: "$\\frac{49}{5} - \\frac{14}{5} + k = 0 \\implies 7 + k = 0 \\implies k = -7$.",
              en: "$5\\left(\\frac{49}{25}\\right) - \\frac{14}{5} + k = 0 \\implies \\frac{49}{5} - \\frac{14}{5} + k = 0 \\implies \\frac{35}{5} + k = 0 \\implies 7 + k = 0 \\implies k = -7$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $-\\frac{7}{5},\\ -\\frac{7}{5},\\ \\frac{49}{5},\\ -\\frac{14}{5},\\ 7,\\ -7$ ($k = -7$)",
            semi: "Boxes: $-\\frac{7}{5},\\ -\\frac{7}{5},\\ \\frac{49}{5},\\ -\\frac{14}{5},\\ 7,\\ -7$",
            en: "Boxes: $-\\frac{7}{5},\\ -\\frac{7}{5},\\ \\frac{49}{5},\\ -\\frac{14}{5},\\ 7,\\ -7$ ($k = -7$)",
          },
          markingScheme: {
            mr: "६ रिकाम्या चौकटी × **½ गुण** = **३ गुण**.",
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
        mr: "३. (B) खालीलपैकी कोणत्याही दोन उपप्रश्न सोडवा :",
        semi: "3. (B) कोणतेही दोन उपप्रश्न सोडवा (Solve any TWO subquestions) :",
        en: "3. (B) Solve any two subquestions of the following :",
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
          id: "2026-alg-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "दोन संख्यांमधील फरक $3$ असून मोठ्या संख्येची तिप्पट आणि लहान संख्येची दुप्पट यांची बेरीज $19$ आहे, तर त्या संख्या शोधा.",
            semi: "दोन संख्यांमधील फरक $3$ आहे. लहान संख्येची दुप्पट व मोठ्या संख्येची तिप्पट यांची बेरीज $19$ आहे, तर त्या संख्या काढा.",
            en: "Two numbers differ by $3$. The sum of twice the smaller number and thrice the greater number is $19$. Find the numbers.",
          },
          answerChecks: [
            {
              label: { mr: "मोठी व लहान संख्या", semi: "Two numbers (comma-separated)", en: "Two numbers (comma-separated)" },
              accepted: ["5,2", "2,5", "5and2", "2and5"],
            },
          ],
          solutionSteps: [
            {
              mr: "समजा मोठी संख्या $x$ आणि लहान संख्या $y$ आहे ($x > y$).",
              semi: "Let greater number $= x$, smaller number $= y$.",
              en: "Let the greater number be $x$ and smaller number be $y$ ($x > y$).",
            },
            {
              mr: "पहिल्या अटीनुसार: $x - y = 3 \\quad \\text{--- (I)}$\nदुसऱ्या अटीनुसार: $3x + 2y = 19 \\quad \\text{--- (II)}$",
              semi: "Condition I: $x - y = 3 \\text{ --- (I)}$\nCondition II: $3x + 2y = 19 \\text{ --- (II)}$",
              en: "Condition I: $x - y = 3 \\text{ --- (I)}$\nCondition II: $3x + 2y = 19 \\text{ --- (II)}$",
            },
            {
              mr: "समीकरण (I) ला $2$ ने गुणून: $2x - 2y = 6 \\quad \\text{--- (III)}$.\n(II) व (III) ची बेरीज करून: $5x = 25 \\implies x = 5$.",
              semi: "Multiply (I) by $2$: $2x - 2y = 6$. Adding to (II): $5x = 25 \\implies x = 5$.",
              en: "Multiplying (I) by $2$ gives $2x - 2y = 6$. Adding to (II): $5x = 25 \\implies x = 5$.",
            },
            {
              mr: "$x = 5$ समीकरण (I) मध्ये ठेवता: $5 - y = 3 \\implies y = 2$.",
              semi: "$5 - y = 3 \\implies y = 2$.",
              en: "Putting $x = 5$ in (I): $5 - y = 3 \\implies y = 2$.",
            },
          ],
          finalAnswer: {
            mr: "त्या संख्या **$5$ आणि $2$** आहेत.",
            semi: "Numbers are **$5$ and $2$**",
            en: "The required numbers are **$5$ and $2$**.",
          },
          markingScheme: {
            mr: "दोन्ही समीकरणे तयार करणे: **१ गुण** • $x = 5$ काढणे: **१ गुण** • $y = 2$ व अंतिम उत्तर: **१ गुण**.",
            semi: "Two equations: **1 Mark** • $x=5$: **1 Mark** • $y=2$ & answer: **1 Mark**.",
            en: "1 Mark for framing equations • 1 Mark for $x = 5$ • 1 Mark for $y = 2$ and final statement.",
          },
        },
        {
          id: "2026-alg-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "solve",
          prompt: {
            mr: "सचिनने राष्ट्रीय बचत प्रमाणपत्रांमध्ये पहिल्या वर्षी ₹ $5000$, दुसऱ्या वर्षी ₹ $7000$, तिसऱ्या वर्षी ₹ $9000$ याप्रमाणे रक्कम गुंतवली, तर त्याची $12$ वर्षांतील एकूण गुंतवणूक किती ?",
            semi: "सचिनने NSC योजनेत अनुक्रमे ₹ $5,000, ₹\\,7,000, ₹\\,9,000$ गुंतवले, तर $12$ वर्षांतील एकूण गुंतवणूक काढा.",
            en: "Sachin invested some amount in a National Savings Certificate Scheme. In the first year, he invested ₹ $5,000$; in the second year, ₹ $7,000$; in the third year, ₹ $9,000$, and so on. Find the total amount that he invested in $12$ years.",
          },
          answerChecks: [
            {
              label: { mr: "एकूण गुंतवणूक (₹)", semi: "Total invested (₹)", en: "Total invested (₹)" },
              accepted: ["192000"],
            },
          ],
          solutionSteps: [
            {
              mr: "गुंतवलेली रक्कम: $5000, 7000, 9000, \\ldots$ ही अंकगणिती श्रेढी आहे. येथे $a = 5000$, $d = 2000$, $n = 12$.",
              semi: "A.P.: $5000, 7000, 9000, \\ldots \\implies a = 5000, d = 2000, n = 12$.",
              en: "Investments $5000, 7000, 9000, \\ldots$ form an A.P. with $a = 5000$, $d = 2000$, $n = 12$.",
            },
            {
              mr: "$$S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]$$",
              semi: "$$S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]$$",
              en: "$$S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]$$",
            },
            {
              mr: "$$S_{12} = \\frac{12}{2}\\left[2(5000) + (12 - 1)(2000)\\right] = 6\\left[10000 + 22000\\right]$$",
              semi: "$$S_{12} = 6\\left[10000 + 22000\\right]$$",
              en: "$$S_{12} = 6\\left[10000 + 11 \\times 2000\\right] = 6 \\times 32000 = ₹\\,1,92,000$$",
            },
            {
              mr: "$$S_{12} = 6 \\times 32000 = ₹\\,1,92,000$$",
              semi: "$$S_{12} = 6 \\times 32000 = ₹\\,1,92,000$$",
              en: "$$\\therefore \\ \\text{Total investment} = ₹\\,1,92,000$$",
            },
          ],
          finalAnswer: {
            mr: "$12$ वर्षांतील एकूण गुंतवणूक **₹ १,९२,०००**",
            semi: "एकूण गुंतवणूक $= ₹\\,1,92,000$",
            en: "Total investment in $12$ years is **₹ 1,92,000**.",
          },
          markingScheme: {
            mr: "श्रेढी व $a, d, n$: **१ गुण** • $S_n$ सूत्र व किंमती: **१ गुण** • उत्तर ₹ $1,92,000$: **१ गुण**.",
            semi: "$a,d,n$: **1 Mark** • Formula & values: **1 Mark** • ₹ $1,92,000$: **1 Mark**.",
            en: "1 Mark for identifying A.P. ($a,d,n$) • 1 Mark for $S_n$ substitution • 1 Mark for ₹ 1,92,000.",
          },
        },
        {
          id: "2026-alg-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "प्रत्येक कार्डावर एक याप्रमाणे $0$ ते $5$ या पूर्णांक संख्या लिहून तयार केलेली सहा कार्डे खोक्यात ठेवली आहेत, तर खालील घटनांची संभाव्यता काढा :",
            semi: "$0$ ते $5$ क्रमांकाची $6$ कार्डे खोक्यात ठेवली आहेत, तर खालील events ची probability काढा :",
            en: "There are six cards in a box, each bearing a number from $0$ to $5$. Find the probability of the following events that a card drawn shows :",
          },
          subPrompts: [
            {
              label: "(1)",
              text: { mr: "काढलेल्या कार्डावरील संख्या ही नैसर्गिक संख्या असणे.", semi: "नैसर्गिक संख्या (natural number) असणे.", en: "a natural number." },
            },
            {
              label: "(2)",
              text: { mr: "काढलेल्या कार्डावरील संख्या ही पूर्ण संख्या असणे.", semi: "पूर्ण संख्या (whole number) असणे.", en: "a whole number." },
            },
          ],
          answerChecks: [
            {
              label: { mr: "(1) $P(A) =$", semi: "(1) $P(A) =$", en: "(1) $P(A) =$" },
              accepted: ["5/6"],
            },
            {
              label: { mr: "(2) $P(B) =$", semi: "(2) $P(B) =$", en: "(2) $P(B) =$" },
              accepted: ["1", "6/6"],
            },
          ],
          solutionSteps: [
            {
              mr: "नमुना अवकाश $S = \\{0, 1, 2, 3, 4, 5\\}$, म्हणून $n(S) = 6$.",
              semi: "$S = \\{0, 1, 2, 3, 4, 5\\},\\ n(S) = 6$.",
              en: "Sample space $S = \\{0, 1, 2, 3, 4, 5\\}$, so $n(S) = 6$.",
            },
            {
              mr: "**(1)** घटना $A$ (नैसर्गिक संख्या): $A = \\{1, 2, 3, 4, 5\\}$ ($0$ नैसर्गिक नाही), $n(A) = 5$.\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{5}{6}$$",
              semi: "**(1)** $A = \\{1, 2, 3, 4, 5\\},\\ n(A) = 5 \\implies P(A) = \\frac{5}{6}$.",
              en: "**(1)** Event $A$ (natural number, $0$ excluded): $A = \\{1, 2, 3, 4, 5\\}$, $n(A) = 5 \\implies P(A) = \\frac{5}{6}$.",
            },
            {
              mr: "**(2)** घटना $B$ (पूर्ण संख्या): $B = \\{0, 1, 2, 3, 4, 5\\}$, $n(B) = 6$.\n$$P(B) = \\frac{n(B)}{n(S)} = \\frac{6}{6} = 1$$",
              semi: "**(2)** $B = \\{0, 1, 2, 3, 4, 5\\},\\ n(B) = 6 \\implies P(B) = \\frac{6}{6} = 1$.",
              en: "**(2)** Event $B$ (whole number): $B = \\{0, 1, 2, 3, 4, 5\\}$, $n(B) = 6 \\implies P(B) = \\frac{6}{6} = 1$.",
            },
          ],
          finalAnswer: {
            mr: "(1) $P(A) = \\dfrac{5}{6}$ • (2) $P(B) = 1$",
            semi: "(1) $\\dfrac{5}{6}$ • (2) $1$",
            en: "(1) $P(A) = \\dfrac{5}{6}$ • (2) $P(B) = 1$",
          },
          markingScheme: {
            mr: "$S$ व $n(S)=6$: **१ गुण** • (1) $P(A)=\\frac{5}{6}$: **१ गुण** • (2) $P(B)=1$: **१ गुण**.",
            semi: "$S, n(S)$: **1 Mark** • $P(A)$: **1 Mark** • $P(B)$: **1 Mark**.",
            en: "1 Mark for $S$ & $n(S)=6$ • 1 Mark for $P(A) = \\frac{5}{6}$ • 1 Mark for $P(B) = 1$.",
          },
        },
        {
          id: "2026-alg-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी (आयतालेख)",
            semi: "Ch. 6 • Statistics (Histogram)",
            en: "Ch. 6 • Statistics (Histogram)",
          },
          type: "solve",
          prompt: {
            mr: "पुढील सामग्री आयतालेखाद्वारे दर्शवा :",
            semi: "पुढील डेटाचा आयतालेख (Histogram) काढा :",
            en: "Draw a histogram of the following data :",
          },
          table: {
            headers: [
              { mr: "विद्यार्थ्यांची उंची (सेमी.)", semi: "Height of student (cm)", en: "Height of student (cm)" },
              { mr: "विद्यार्थी संख्या", semi: "No. of students", en: "No. of students" },
            ],
            rows: [
              ["135–140", "4"],
              ["140–145", "12"],
              ["145–150", "16"],
              ["150–155", "8"],
            ],
          },
          solutionSteps: [
            {
              mr: "दिलेले वर्ग सलग ($135-140, 140-145, \\ldots$) आहेत, पण $0$ पासून सुरू होत नाहीत; म्हणून $X$-अक्षावर आरंभी **संकोच चिन्ह (Kink mark)** दाखवावे.",
              semi: "Classes continuous आहेत, पण $0$ पासून सुरू नसल्याने X-axis वर **kink mark** दाखवावा.",
              en: "Classes are already continuous (`135–140`, `140–145`, ...). Since classes do not start from $0$, put a **kink mark** on the X-axis between $0$ and $135$.",
            },
            {
              mr: "प्रमाण (Scale): $X$-अक्षावर $1\\ \\text{सेमी} = 5\\ \\text{सेमी उंची}$ आणि $Y$-अक्षावर $1\\ \\text{सेमी} = 2\\ \\text{किंवा } 4$ विद्यार्थी घेऊन खालीलप्रमाणे आयतालेख काढा.",
              semi: "Scale: X-axis $1\\text{ cm} = 5\\text{ cm height}$, Y-axis $1\\text{ cm} = 4$ students.",
              en: "Scale: On X-axis $1\\text{ cm} = 5\\text{ cm height}$; On Y-axis $1\\text{ cm} = 2\\text{ or } 4\\text{ students}$. Draw adjacent rectangles of heights $4, 12, 16, 8$.",
            },
          ],
          solutionDiagram: "2026-alg-q3b4-hist-sol",
          finalAnswer: {
            mr: "संकोच चिन्ह व अचूक प्रमाणासह $4, 12, 16, 8$ उंचींचे आयतालेख स्तंभ तयार होतात.",
            semi: "Kink mark व स्केलसह Histogram पूर्ण.",
            en: "Histogram with X-axis kink mark, proper scale, and rectangular bars of heights $4, 12, 16, 8$.",
          },
          markingScheme: {
            mr: "अक्ष, प्रमाण व संकोच चिन्ह (Kink): **१ गुण** • सर्व ४ स्तंभ अचूक उंचीचे: **२ गुण**.",
            semi: "Axes, scale & kink mark: **1 Mark** • 4 bars: **2 Marks**.",
            en: "1 Mark for axes, scale & kink mark • 2 Marks for accurately plotted adjacent rectangles.",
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
        en: "4. Solve any two subquestions of the following :",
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
          id: "2026-alg-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे (HOTS)",
            semi: "Ch. 2 • Quadratic Equations (HOTS)",
            en: "Ch. 2 • Quadratic Equations (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "एका वर्गसमीकरणाच्या दोन मुळांची बेरीज $7$ आणि त्यांच्या घनांची बेरीज $91$ आहे तर ते वर्गसमीकरण कोणते ?",
            semi: "एका quadratic equation च्या दोन मुळांची बेरीज $7$ व त्यांच्या cubes ची बेरीज $91$ आहे, तर ते वर्गसमीकरण तयार करा.",
            en: "The sum of two roots of a quadratic equation is $7$, and the sum of their cubes is $91$; find the equation.",
          },
          answerChecks: [
            {
              label: { mr: "गुणाकार ($\\alpha\\beta =$)", semi: "Product ($\\alpha\\beta =$)", en: "Product ($\\alpha\\beta =$)" },
              accepted: ["12"],
            },
          ],
          solutionSteps: [
            {
              mr: "समजा वर्गसमीकरणाची मुळे $\\alpha$ आणि $\\beta$ आहेत. दिलेले: $\\alpha + \\beta = 7$ आणि $\\alpha^3 + \\beta^3 = 91$.",
              semi: "Let roots be $\\alpha, \\beta$: $\\alpha + \\beta = 7$ आणि $\\alpha^3 + \\beta^3 = 91$.",
              en: "Let the roots be $\\alpha$ and $\\beta$. Given: $\\alpha + \\beta = 7$ and $\\alpha^3 + \\beta^3 = 91$.",
            },
            {
              mr: "नित्यसमानता वापरून:\n$$\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$$",
              semi: "Identity: $$\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$$",
              en: "Using algebraic identity:\n$$\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$$",
            },
            {
              mr: "$$91 = (7)^3 - 3\\alpha\\beta(7) \\implies 91 = 343 - 21\\alpha\\beta$$",
              semi: "$$91 = 343 - 21\\alpha\\beta$$",
              en: "$$91 = 7^3 - 3\\alpha\\beta(7) = 343 - 21\\alpha\\beta$$",
            },
            {
              mr: "$$21\\alpha\\beta = 343 - 91 = 252 \\implies \\alpha\\beta = \\frac{252}{21} = 12$$",
              semi: "$$21\\alpha\\beta = 252 \\implies \\alpha\\beta = 12$$",
              en: "$$21\\alpha\\beta = 343 - 91 = 252 \\implies \\alpha\\beta = 12$$",
            },
            {
              mr: "अपेक्षित वर्गसमीकरण: $$x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0 \\implies x^2 - 7x + 12 = 0$$",
              semi: "$$x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0 \\implies x^2 - 7x + 12 = 0$$",
              en: "Required quadratic equation: $$x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0 \\implies x^2 - 7x + 12 = 0$$",
            },
          ],
          finalAnswer: {
            mr: "$x^2 - 7x + 12 = 0$",
            semi: "$x^2 - 7x + 12 = 0$",
            en: "$x^2 - 7x + 12 = 0$",
          },
          markingScheme: {
            mr: "मुळांची बेरीज व घन समीकरण: **१ गुण** • नित्यसमानता: **१ गुण** • $\\alpha\\beta = 12$: **१ गुण** • अंतिम समीकरण $x^2 - 7x + 12 = 0$: **१ गुण**.",
            semi: "Setup: **1** • Cube identity: **1** • $\\alpha\\beta=12$: **1** • Equation: **1 Mark**.",
            en: "1 Mark for setup • 1 Mark for cube identity • 1 Mark for $\\alpha\\beta = 12$ • 1 Mark for $x^2 - 7x + 12 = 0$.",
          },
        },
        {
          id: "2026-alg-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन (HOTS)",
            semi: "Ch. 4 • Financial Planning (HOTS)",
            en: "Ch. 4 • Financial Planning (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "श्रीमती तेजस्विनी यांनी एका कंपनीचे $80$ रुपये दर्शनी किंमतीचे $100$ शेअर्स $900$ रुपये बाजारभावाने विकत घेतले. प्रतिशेअर $0.5\\%$ दलाली व दलालीवर $18\\%$ जीएसटी दिला, तर :",
            semi: "श्रीमती तेजस्विनी यांनी $\\text{FV} = ₹\\,80$ असलेले $100$ shares $\\text{MV} = ₹\\,900$ भावाने घेतले. $0.5\\%$ दलाली व त्यावर $18\\%$ GST दिला, तर काढा :",
            en: "Smt. Tejaswini purchased $100$ shares of FV ₹ $80$ when the MV is ₹ $900$. She paid brokerage at the rate of $0.5\\%$ and $18\\%$ GST on brokerage. Find the following :",
          },
          subPrompts: [
            {
              label: "(1)",
              text: { mr: "$100$ शेअर्ससाठी एकूण गुंतवणूक (मूळ रक्कम) किती रुपये केली ?", semi: "Net amount paid for 100 shares.", en: "Net amount paid for 100 shares." },
            },
            {
              label: "(2)",
              text: { mr: "गुंतवणुकीवर दलाली किती दिली ?", semi: "Brokerage paid on the sum invested.", en: "Brokerage paid on the sum invested." },
            },
            {
              label: "(3)",
              text: { mr: "दलालीवरील जीएसटी काढा.", semi: "GST paid on brokerage.", en: "GST paid on brokerage." },
            },
            {
              label: "(4)",
              text: { mr: "$100$ शेअर्ससाठी एकूण किती रुपये खर्च झाले ?", semi: "Total amount paid for 100 shares.", en: "Total amount paid for 100 shares." },
            },
          ],
          answerChecks: [
            {
              label: { mr: "(1) गुंतवणूक (₹)", semi: "(1) Net (₹)", en: "(1) Net (₹)" },
              accepted: ["90000"],
            },
            {
              label: { mr: "(2) दलाली (₹)", semi: "(2) Brokerage (₹)", en: "(2) Brokerage (₹)" },
              accepted: ["450"],
            },
            {
              label: { mr: "(3) GST (₹)", semi: "(3) GST (₹)", en: "(3) GST (₹)" },
              accepted: ["81"],
            },
            {
              label: { mr: "(4) एकूण खर्च (₹)", semi: "(4) Total (₹)", en: "(4) Total (₹)" },
              accepted: ["90531"],
            },
          ],
          solutionSteps: [
            {
              mr: "**(1) $100$ शेअर्सची निव्वळ किंमत** $= \\text{शेअर्सची संख्या} \\times \\text{MV} = 100 \\times 900 = ₹\\,90,000$. (दर्शनी किंमत ₹ 80 फक्त अतिरिक्त माहिती आहे.)",
              semi: "**(1) Net amount** $= 100 \\times 900 = ₹\\,90,000$.",
              en: "**(1) Net amount for $100$ shares** $= 100 \\times 900 = ₹\\,90,000$. (FV ₹ 80 is extra info.)",
            },
            {
              mr: "**(2) गुंतवणुकीवरील दलाली** $= 90,000 \\times \\frac{0.5}{100} = 900 \\times 0.5 = ₹\\,450$.",
              semi: "**(2) Brokerage** $= \\frac{0.5}{100} \\times 90,000 = ₹\\,450$.",
              en: "**(2) Brokerage paid** $= 0.5\\% \\text{ of } 90,000 = \\frac{0.5}{100} \\times 90,000 = ₹\\,450$.",
            },
            {
              mr: "**(3) दलालीवरील GST** $= 450 \\times \\frac{18}{100} = 4.5 \\times 18 = ₹\\,81$.",
              semi: "**(3) GST on brokerage** $= \\frac{18}{100} \\times 450 = ₹\\,81$.",
              en: "**(3) GST on brokerage** $= 18\\% \\text{ of } 450 = \\frac{18}{100} \\times 450 = ₹\\,81$.",
            },
            {
              mr: "**(4) एकूण खर्च** $= 90,000 + 450 + 81 = ₹\\,90,531$.",
              semi: "**(4) Total paid** $= 90,000 + 450 + 81 = ₹\\,90,531$.",
              en: "**(4) Total amount paid** $= 90,000 + 450 + 81 = ₹\\,90,531$.",
            },
          ],
          finalAnswer: {
            mr: "(1) ₹ $90,000$, (2) ₹ $450$, (3) ₹ $81$, (4) ₹ $90,531$",
            semi: "(1) ₹ $90,000$, (2) ₹ $450$, (3) ₹ $81$, (4) ₹ $90,531$",
            en: "(1) ₹ $90,000$, (2) ₹ $450$, (3) ₹ $81$, (4) ₹ $90,531$",
          },
          markingScheme: {
            mr: "प्रत्येक ४ उपप्रश्नांसाठी **१ गुण** ($1 + 1 + 1 + 1 = 4$ गुण).",
            semi: "प्रत्येक subquestion ला **1 Mark** ($1 \\times 4 = 4$ Marks).",
            en: "1 Mark each for (1), (2), (3), and (4).",
          },
        },
        {
          id: "2026-alg-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी",
            semi: "Ch. 6 • Statistics (Median)",
            en: "Ch. 6 • Statistics (Median)",
          },
          type: "solve",
          prompt: {
            mr: "शाळेतील $105$ विद्यार्थ्यांनी पूरग्रस्तांसाठी जमवलेल्या निधीची वारंवारता सारणी दिली आहे. त्यावरून जमा केलेल्या निधीचा **मध्यक (Median)** काढा :",
            semi: "$105$ विद्यार्थ्यांनी पूरग्रस्तांसाठी जमा केलेल्या निधीच्या सारणीवरून **Median** काढा :",
            en: "The following table shows the funds collected by $105$ students for flood-affected people. Find the median of the data :",
          },
          table: {
            headers: [
              { mr: "निधी (रुपये)", semi: "Fund (Rupees)", en: "Fund (Rupees)" },
              { mr: "विद्यार्थी संख्या", semi: "No. of Students", en: "No. of Students" },
            ],
            rows: [
              ["10–20", "10"],
              ["20–30", "37"],
              ["30–40", "15"],
              ["40–50", "20"],
              ["50–60", "7"],
              ["60–70", "8"],
              ["70–80", "8"],
            ],
          },
          answerChecks: [
            {
              label: { mr: "मध्यक (Median)", semi: "Median", en: "Median" },
              accepted: ["33.67", "33.66", "101/3"],
            },
          ],
          solutionSteps: [
            {
              mr: "येथे $N = 105$, म्हणून $\\frac{N}{2} = \\frac{105}{2} = 52.5$. खालील संचित वारंवारता सारणीत $52.5$ च्या लगतची मोठी संचित वारंवारता $62$ ही **`30–40`** वर्गात येते, म्हणून **मध्यक वर्ग $= 30 - 40$**.",
              semi: "$\\frac{N}{2} = 52.5 \\implies$ Median class $= 30 - 40$ ($cf = 47, f = 15, L = 30, h = 10$).",
              en: "Here $N = 105 \\implies \\frac{N}{2} = 52.5$. The cumulative frequency just greater than $52.5$ is $62$, so the **median class is `30–40`**.",
            },
            {
              mr: "किंमती: $L = 30,\\ cf = 47,\\ f = 15,\\ h = 10$.",
              semi: "Values: $L = 30,\\ cf = 47,\\ f = 15,\\ h = 10$.",
              en: "Thus $L = 30,\\ cf = 47,\\ f = 15,\\ h = 10$.",
            },
            {
              mr: "$$\\text{मध्यक} = L + \\left(\\frac{\\frac{N}{2} - cf}{f}\\right) \\times h = 30 + \\left(\\frac{52.5 - 47}{15}\\right) \\times 10$$",
              semi: "$$\\text{Median} = 30 + \\frac{5.5}{15} \\times 10$$",
              en: "$$\\text{Median} = L + \\left(\\frac{\\frac{N}{2} - cf}{f}\\right) \\times h = 30 + \\frac{52.5 - 47}{15} \\times 10$$",
            },
            {
              mr: "$$= 30 + \\frac{55}{15} = 30 + \\frac{11}{3} = 30 + 3.67 = 33.67$$",
              semi: "$$= 30 + 3.67 = 33.67$$",
              en: "$$= 30 + \\frac{55}{15} = 30 + 3.67 = 33.67$$",
            },
          ],
          solutionTable: {
            headers: [
              { mr: "निधी (वर्ग)", semi: "Class (Fund)", en: "Fund (Rupees)" },
              { mr: "विद्यार्थी ($f$)", semi: "Frequency ($f$)", en: "Frequency ($f$)" },
              { mr: "संचित वारंवारता ($cf$)", semi: "Cumulative Freq ($cf$)", en: "Less than $cf$" },
            ],
            rows: [
              ["10–20", "10", "10"],
              ["20–30", "37", "47"],
              ["30–40", "15", "62"],
              ["40–50", "20", "82"],
              ["50–60", "7", "89"],
              ["60–70", "8", "97"],
              ["70–80", "8", "105"],
            ],
          },
          finalAnswer: {
            mr: "जमा केलेल्या निधीचा मध्यक $= 33.67$ रुपये",
            semi: "Median $= ₹\\,33.67$",
            en: "Median of the funds collected is **₹ 33.67**.",
          },
          markingScheme: {
            mr: "संचित वारंवारता सारणी: **१ गुण** • $\\frac{N}{2}$ व मध्यक वर्ग: **१ गुण** • सूत्र व किंमती: **१ गुण** • उत्तर $33.67$: **१ गुण**.",
            semi: "CF table: **1** • Median class: **1** • Formula & sub: **1** • Answer $33.67$: **1 Mark**.",
            en: "1 Mark for CF table • 1 Mark for median class • 1 Mark for formula & values • 1 Mark for $33.67$.",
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
        en: "5. Solve any one subquestion of the following :",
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
          id: "2026-alg-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी (वृत्तालेख)",
            semi: "Ch. 6 • Statistics (Pie Diagram)",
            en: "Ch. 6 • Statistics (Pie Diagram)",
          },
          type: "solve",
          prompt: {
            mr: "एका शाळेतील विद्यार्थ्यांनी शाळेत येण्यासाठी वापरलेल्या विविध वाहतूक साधनांची निरीक्षणे खालील सारणीत दिली आहेत, तर '$a$' ची किंमत काढा व त्यावरून वृत्तालेख काढा :",
            semi: "शाळेतील वाहतूक साधनांच्या सारणीवरून '$a$' ची किंमत काढा आणि **Pie diagram** काढा :",
            en: "A survey was conducted in the school. Students using different modes of transport are given below. Find the value of $a$ and draw the Pie diagram :",
          },
          table: {
            headers: [
              { mr: "वाहनाचा प्रकार", semi: "Mode of Transport", en: "Mode of Transport" },
              { mr: "विद्यार्थ्यांचे शेकडा प्रमाण", semi: "Percentage of Students", en: "Percentage of Students" },
            ],
            rows: [
              [{ mr: "सायकल", semi: "Bicycle", en: "Bicycle" }, "35"],
              [{ mr: "बस", semi: "Bus", en: "Bus" }, "$a$"],
              [{ mr: "रेल्वे", semi: "Railway", en: "Railway" }, "$2a$"],
              [{ mr: "रिक्षा", semi: "Rickshaw", en: "Rickshaw" }, "20"],
            ],
          },
          answerChecks: [
            {
              label: { mr: "$a =$", semi: "$a =$", en: "$a =$" },
              accepted: ["15"],
            },
          ],
          solutionSteps: [
            {
              mr: "सर्व शेकडा प्रमाणांची बेरीज $100\\%$ असते:\n$$35 + a + 2a + 20 = 100 \\implies 3a + 55 = 100 \\implies 3a = 45 \\implies a = 15$$",
              semi: "$$35 + a + 2a + 20 = 100 \\implies 3a = 45 \\implies a = 15$$",
              en: "Total percentage $= 100\\%$: $$35 + a + 2a + 20 = 100 \\implies 3a + 55 = 100 \\implies 3a = 45 \\implies a = 15$$",
            },
            {
              mr: "म्हणून बस $= 15\\%$ आणि रेल्वे $= 2(15) = 30\\%$. केंद्रीय कोन $= \\frac{\\text{टक्के}}{100} \\times 360^\\circ$ काढून वृत्तालेख काढा.",
              semi: "Bus $= 15\\%,\\ \\text{Railway} = 30\\%$. प्रत्येक केंद्रीय कोन काढून Pie diagram काढा.",
              en: "So Bus $= 15\\%$ and Railway $= 30\\%$. Compute central angles $(\\frac{\\%}{100} \\times 360^\\circ)$ to draw the pie diagram.",
            },
          ],
          solutionTable: {
            headers: [
              { mr: "वाहनाचा प्रकार", semi: "Transport", en: "Mode of Transport" },
              { mr: "शेकडा प्रमाण (%)", semi: "Percentage", en: "Percentage" },
              { mr: "केंद्रीय कोन", semi: "Central Angle", en: "Central Angle" },
            ],
            rows: [
              [{ mr: "सायकल", semi: "Bicycle", en: "Bicycle" }, "35%", "$\\frac{35}{100} \\times 360^\\circ = 126^\\circ$"],
              [{ mr: "बस", semi: "Bus", en: "Bus" }, "15%", "$\\frac{15}{100} \\times 360^\\circ = 54^\\circ$"],
              [{ mr: "रेल्वे", semi: "Railway", en: "Railway" }, "30%", "$\\frac{30}{100} \\times 360^\\circ = 108^\\circ$"],
              [{ mr: "रिक्षा", semi: "Rickshaw", en: "Rickshaw" }, "20%", "$\\frac{20}{100} \\times 360^\\circ = 72^\\circ$"],
            ],
          },
          solutionDiagram: "2026-alg-q5-1-pie-sol",
          finalAnswer: {
            mr: "$a = 15$ • केंद्रीय कोन: सायकल $126^\\circ$, बस $54^\\circ$, रेल्वे $108^\\circ$, रिक्षा $72^\\circ$",
            semi: "$a = 15$ • Angles: $126^\\circ, 54^\\circ, 108^\\circ, 72^\\circ$",
            en: "$a = 15$ • Central angles: Bicycle $126^\\circ$, Bus $54^\\circ$, Railway $108^\\circ$, Rickshaw $72^\\circ$.",
          },
          markingScheme: {
            mr: "$a = 15$ काढणे: **१ गुण** • केंद्रीय कोन सारणी: **१ गुण** • अचूक वृत्तालेख: **१ गुण**.",
            semi: "$a=15$: **1 Mark** • Central angle table: **1 Mark** • Pie diagram: **1 Mark**.",
            en: "1 Mark for $a = 15$ • 1 Mark for central angles table • 1 Mark for pie diagram.",
          },
        },
        {
          id: "2026-alg-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations (Creative)",
            en: "Ch. 1 • Linear Equations (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "गट $A$ व गट $B$ मध्ये काही विद्यार्थी आहेत. जर गट $A$ मधील एक विद्यार्थी गट $B$ मध्ये गेला तर दोन्ही गटांतील विद्यार्थी संख्या समान होते. परंतु गट $B$ मधील एक विद्यार्थी गट $A$ मध्ये आल्यास $A$ गटातील विद्यार्थी संख्या $B$ गटातील विद्यार्थ्यांच्या संख्येच्या दुप्पट होते, तर प्रत्येक गटातील विद्यार्थी संख्या काढा.",
            semi: "गट $A$ व $B$ मधील $1$ विद्यार्थी इकडून तिकडे गेल्यावर मिळणाऱ्या अटींवरून प्रत्येक गटातील विद्यार्थी संख्या काढा :",
            en: "There are some students in group $A$ and group $B$. If one student goes from group $A$ to group $B$, then the number of students in both groups is the same. But if one student goes from group $B$ to group $A$, then the number of students in group $A$ becomes twice of group $B$. Find the number of students in each group.",
          },
          answerChecks: [
            {
              label: { mr: "गट $A$ विद्यार्थी", semi: "Group $A$", en: "Group $A$" },
              accepted: ["7"],
            },
            {
              label: { mr: "गट $B$ विद्यार्थी", semi: "Group $B$", en: "Group $B$" },
              accepted: ["5"],
            },
          ],
          solutionSteps: [
            {
              mr: "समजा गट $A$ मध्ये $x$ विद्यार्थी आणि गट $B$ मध्ये $y$ विद्यार्थी आहेत.",
              semi: "Let students in Group $A = x$ and Group $B = y$.",
              en: "Let number of students in group $A$ be $x$ and in group $B$ be $y$.",
            },
            {
              mr: "पहिल्या अटीनुसार ($A$ मधून $1$ गेला $\\to B$ मध्ये आला):\n$$x - 1 = y + 1 \\implies x - y = 2 \\quad \\text{--- (I)}$$",
              semi: "Condition I: $x - 1 = y + 1 \\implies x - y = 2 \\text{ --- (I)}$",
              en: "Condition I: $x - 1 = y + 1 \\implies x - y = 2 \\text{ --- (I)}$",
            },
            {
              mr: "दुसऱ्या अटीनुसार ($B$ मधून $1$ गेला $\\to A$ मध्ये आला):\n$$x + 1 = 2(y - 1) \\implies x + 1 = 2y - 2 \\implies x - 2y = -3 \\quad \\text{--- (II)}$$",
              semi: "Condition II: $x + 1 = 2(y - 1) \\implies x - 2y = -3 \\text{ --- (II)}$",
              en: "Condition II: $x + 1 = 2(y - 1) \\implies x - 2y = -3 \\text{ --- (II)}$",
            },
            {
              mr: "समीकरण (I) मधून (II) वजा करता: $y = 5$. आणि (I) मध्ये $y = 5$ ठेवता $x = 7$.",
              semi: "Subtracting (II) from (I): $y = 5$, hence $x = 7$.",
              en: "Subtracting (II) from (I): $y = 5$. Substituting in (I): $x = 5 + 2 = 7$.",
            },
          ],
          finalAnswer: {
            mr: "गट $A$ मध्ये **$7$ विद्यार्थी** व गट $B$ मध्ये **$5$ विद्यार्थी**",
            semi: "Group $A = 7$ students, Group $B = 5$ students",
            en: "Group $A$ has **$7$ students** and Group $B$ has **$5$ students**.",
          },
          markingScheme: {
            mr: "दोन्ही समीकरणे: **१½ गुण** • $y=5$ व $x=7$ उकल: **१½ गुण**.",
            semi: "Two equations: **1½ Marks** • Solving $x=7, y=5$: **1½ Marks**.",
            en: "1½ Marks for forming both equations • 1½ Marks for solving $x = 7$ and $y = 5$.",
          },
        },
      ],
    },
  ],
};
