import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2023_ALGEBRA: PyqPaper = {
  id: "2023-march-algebra",
  year: 2023,
  session: {
    mr: "मार्च २०२३",
    semi: "March 2023",
    en: "March 2023",
  },
  examDate: "13 March 2023",
  subject: "algebra",
  paperCode: "Code (71) • Board Official (13 Mar 2023)",
  durationMinutes: 120,
  maxMarks: 40,
  highlights: {
    mr: "मार्च २०२३ अधिकृत पेपर • ४० गुण, सेवाबीजक व शेअर्स सारणी कृती, वारंवारता बहुभुज व वृत्तालेख",
    semi: "March 2023 Official • 40 Marks, GST Invoice & Shares Tables, Polygon & Pie Chart",
    en: "March 2023 Board Paper • 40 Marks, GST Tax Invoice & Shares Tables, Polygon & Pie Chart",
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
      mr: "(v) नोंद: प्रश्न २(A)(ii) मध्ये काही इंग्रजी ऑनलाइन संदर्भांत प्र. २(A)(i) चीच पुनरावृत्ती आढळते; येथे मूळ मराठी बोर्ड प्रश्नपत्रिकेतील $x^2 + 2x - 9 = 0$ च्या मुळांचे स्वरूप ठरवणारी अधिकृत कृती दिली आहे.",
      semi: "(v) Note: Some online EN reprints duplicate Q.2(A)(i) at Q.2(A)(ii); this paper restores the original March 2023 Board discriminant activity ($x^2 + 2x - 9 = 0$) from the Marathi paper.",
      en: "(v) Note: Some online English reprints accidentally repeat Q.2(A)(i) at Q.2(A)(ii); here we restore the authentic March 2023 discriminant activity ($x^2 + 2x - 9 = 0$) preserved in the official Marathi Board paper.",
    },
  ],
  sections: [
    {
      id: "q1a",
      shortNav: "Q.1(A)",
      title: {
        mr: "१. (A) पुढील प्रत्येक उपप्रश्नासाठी चार पर्यायी उत्तरे दिली आहेत. त्यांपैकी अचूक पर्याय निवडून त्याचे वर्णाक्षर लिहा :",
        semi: "1. (A) अचूक पर्याय निवडून वर्णाक्षर लिहा (Choose the correct alternative) :",
        en: "1. (A) For every subquestion, four alternative answers are given. Choose the correct answer and write the alphabet of it :",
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
          id: "2023-alg-1a-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations in Two Variables",
            en: "Ch. 1 • Linear Equations in Two Variables",
          },
          type: "mcq",
          prompt: {
            mr: "$4x + 5y = 19$ चा आलेख काढण्यासाठी $x = 1$ असताना $y$ ची किंमत किती?",
            semi: "$4x + 5y = 19$ चा graph काढण्यासाठी $x = 1$ असताना $y$ ची किंमत किती?",
            en: "To draw the graph of $4x + 5y = 19$, find $y$ when $x = 1$.",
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
              mr: "$4x + 5y = 19$ या समीकरणात $x = 1$ ठेवू:\n$$4(1) + 5y = 19 \\implies 5y = 19 - 4 = 15 \\implies y = \\frac{15}{5} = 3$$",
              semi: "$x = 1$ ठेवल्यास: $4(1) + 5y = 19 \\implies 5y = 15 \\implies y = 3$.",
              en: "Substituting $x = 1$ in $4x + 5y = 19$:\n$$4(1) + 5y = 19 \\implies 5y = 15 \\implies y = 3$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $3$**",
            semi: "पर्याय **(B) $3$**",
            en: "Option **(B) $3$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
          },
        },
        {
          id: "2023-alg-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "mcq",
          prompt: {
            mr: "खालीलपैकी कोणते वर्गसमीकरण नाही?",
            semi: "खालीलपैकी कोणते equation quadratic नाही?",
            en: "Out of the following equations, which one is not a quadratic equation?",
          },
          options: [
            {
              label: "A",
              text: {
                mr: "$x^2 + 4x = 11 + x^2$",
                semi: "$x^2 + 4x = 11 + x^2$",
                en: "$x^2 + 4x = 11 + x^2$",
              },
            },
            { label: "B", text: { mr: "$x^2 = 4x$", semi: "$x^2 = 4x$", en: "$x^2 = 4x$" } },
            { label: "C", text: { mr: "$5x^2 = 90$", semi: "$5x^2 = 90$", en: "$5x^2 = 90$" } },
            {
              label: "D",
              text: {
                mr: "$2x - x^2 = x^2 + 5$",
                semi: "$2x - x^2 = x^2 + 5$",
                en: "$2x - x^2 = x^2 + 5$",
              },
            },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "पर्याय (A) मध्ये दोन्ही बाजूंचे $x^2$ पद रद्द होते:\n$$x^2 + 4x = 11 + x^2 \\implies 4x - 11 = 0$$",
              semi: "पर्याय (A) मध्ये $x^2$ cancel होऊन $4x - 11 = 0$ हे रेषीय समीकरण मिळते (कोटी $1$).",
              en: "In option (A), $x^2$ cancels on both sides:\n$$x^2 + 4x = 11 + x^2 \\implies 4x - 11 = 0$$",
            },
            {
              mr: "येथे चलाचा कमाल घातांक $1$ असल्याने हे वर्गसमीकरण नाही.",
              semi: "कमाल घातांक $2$ नसल्याने **(A)** वर्गसमीकरण नाही.",
              en: "Since the highest index of the variable is $1$ (not $2$), option **(A)** is not a quadratic equation.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(A) $x^2 + 4x = 11 + x^2$**",
            semi: "पर्याय **(A) $x^2 + 4x = 11 + x^2$**",
            en: "Option **(A) $x^2 + 4x = 11 + x^2$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(A)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(A)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(A)**.",
          },
        },
        {
          id: "2023-alg-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "mcq",
          prompt: {
            mr: "एका अंकगणिती श्रेढीसाठी $a = 3.5,\\ d = 0,\\ n = 101$, तर $t_n = \\underline{\\qquad}$.",
            semi: "एका A.P. साठी $a = 3.5,\\ d = 0,\\ n = 101$, तर $t_n = \\underline{\\qquad}$.",
            en: "For a given A.P. $a = 3.5,\\ d = 0,\\ n = 101$, then $t_n = \\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$0$", semi: "$0$", en: "$0$" } },
            { label: "B", text: { mr: "$3.5$", semi: "$3.5$", en: "$3.5$" } },
            { label: "C", text: { mr: "$103.5$", semi: "$103.5$", en: "$103.5$" } },
            { label: "D", text: { mr: "$104.5$", semi: "$104.5$", en: "$104.5$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "सूत्र $t_n = a + (n - 1)d$ वापरून:\n$$t_{101} = 3.5 + (101 - 1)(0) = 3.5 + 0 = 3.5$$",
              semi: "$$t_{101} = 3.5 + (101 - 1)(0) = 3.5$$",
              en: "Using $t_n = a + (n - 1)d$:\n$$t_{101} = 3.5 + (101 - 1)(0) = 3.5 + 0 = 3.5$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $3.5$**",
            semi: "पर्याय **(B) $3.5$**",
            en: "Option **(B) $3.5$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
          },
        },
        {
          id: "2023-alg-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "mcq",
          prompt: {
            mr: "जर $n(A) = 2,\\ P(A) = \\dfrac{1}{5}$, तर $n(S) = ?$",
            semi: "जर $n(A) = 2,\\ P(A) = \\dfrac{1}{5}$, तर $n(S) = ?$",
            en: "If $n(A) = 2,\\ P(A) = \\dfrac{1}{5}$, then $n(S) =$ ?",
          },
          options: [
            { label: "A", text: { mr: "$10$", semi: "$10$", en: "$10$" } },
            { label: "B", text: { mr: "$\\dfrac{5}{2}$", semi: "$\\dfrac{5}{2}$", en: "$\\dfrac{5}{2}$" } },
            { label: "C", text: { mr: "$\\dfrac{2}{5}$", semi: "$\\dfrac{2}{5}$", en: "$\\dfrac{2}{5}$" } },
            { label: "D", text: { mr: "$\\dfrac{1}{3}$", semi: "$\\dfrac{1}{3}$", en: "$\\dfrac{1}{3}$" } },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "$$P(A) = \\frac{n(A)}{n(S)} \\implies \\frac{1}{5} = \\frac{2}{n(S)} \\implies n(S) = 2 \\times 5 = 10$$",
              semi: "$$\\frac{1}{5} = \\frac{2}{n(S)} \\implies n(S) = 10$$",
              en: "Using $P(A) = \\dfrac{n(A)}{n(S)}$:\n$$\\frac{1}{5} = \\frac{2}{n(S)} \\implies n(S) = 2 \\times 5 = 10$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(A) $10$**",
            semi: "पर्याय **(A) $10$**",
            en: "Option **(A) $10$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(A)** लिहिल्यास **१ गुण**.",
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
          id: "2023-alg-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • निश्चयक",
            semi: "Ch. 1 • Determinant",
            en: "Ch. 1 • Determinant",
          },
          type: "solve",
          prompt: {
            mr: "खालील निश्चयकाची किंमत काढा :\n$$\\begin{vmatrix} 4 & 3 \\\\ 2 & 7 \\end{vmatrix}$$",
            semi: "खालील determinant ची किंमत काढा :\n$$\\begin{vmatrix} 4 & 3 \\\\ 2 & 7 \\end{vmatrix}$$",
            en: "Find the value of the following determinant :\n$$\\begin{vmatrix} 4 & 3 \\\\ 2 & 7 \\end{vmatrix}$$",
          },
          answerChecks: [
            {
              label: { mr: "निश्चयकाची किंमत", semi: "Value of determinant", en: "Value of determinant" },
              accepted: ["22"],
            },
          ],
          solutionSteps: [
            {
              mr: "$$\\begin{vmatrix} 4 & 3 \\\\ 2 & 7 \\end{vmatrix} = (4 \\times 7) - (3 \\times 2) = 28 - 6 = 22$$",
              semi: "$$(4 \\times 7) - (3 \\times 2) = 28 - 6 = 22$$",
              en: "$$\\begin{vmatrix} 4 & 3 \\\\ 2 & 7 \\end{vmatrix} = (4 \\times 7) - (3 \\times 2) = 28 - 6 = 22$$",
            },
          ],
          finalAnswer: {
            mr: "निश्चयकाची किंमत $= \\mathbf{22}$",
            semi: "Value $= \\mathbf{22}$",
            en: "Value of determinant is **$22$**.",
          },
          markingScheme: {
            mr: "तिरकस गुणाकार $(28 - 6)$: **½ गुण** • अंतिम उत्तर $22$: **½ गुण**.",
            semi: "Cross multiplication: **½ Mark** • Answer $22$: **½ Mark**.",
            en: "½ Mark for $(4\\times 7) - (3\\times 2)$ • ½ Mark for $22$.",
          },
        },
        {
          id: "2023-alg-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "solve",
          prompt: {
            mr: "पुढील क्रमिकेतील अंकगणिती श्रेढीमधील सामाईक फरक ($d$) काढा :\n$$2,\\ 4,\\ 6,\\ 8,\\ \\ldots$$",
            semi: "दिलेल्या A.P. मधील common difference ($d$) काढा :\n$$2,\\ 4,\\ 6,\\ 8,\\ \\ldots$$",
            en: "Which of the following sequences are A.P.? If they are A.P. find the common difference :\n$$2,\\ 4,\\ 6,\\ 8,\\ \\ldots$$",
          },
          answerChecks: [
            {
              label: { mr: "सामाईक फरक $d =$", semi: "Common difference $d =$", en: "Common difference $d =$" },
              accepted: ["2"],
            },
          ],
          solutionSteps: [
            {
              mr: "येथे $t_1 = 2,\\ t_2 = 4,\\ t_3 = 6,\\ t_4 = 8$.\n$$t_2 - t_1 = 4 - 2 = 2, \\quad t_3 - t_2 = 6 - 4 = 2, \\quad t_4 - t_3 = 8 - 6 = 2$$",
              semi: "$t_2 - t_1 = 4 - 2 = 2$, $t_3 - t_2 = 6 - 4 = 2$. दोन क्रमागत पदांतील फरक स्थिर आहे.",
              en: "Here $t_1 = 2,\\ t_2 = 4,\\ t_3 = 6,\\ t_4 = 8$. Since $t_2 - t_1 = t_3 - t_2 = t_4 - t_3 = 2$ (constant).",
            },
            {
              mr: "म्हणून दिलेली क्रमिका अंकगणिती श्रेढी आहे आणि सामाईक फरक **$d = 2$** आहे.",
              semi: "दिलेली sequence ही A.P. असून **$d = 2$** आहे.",
              en: "Therefore, the given sequence is an A.P. with common difference **$d = 2$**.",
            },
          ],
          finalAnswer: {
            mr: "सामाईक फरक **$d = 2$**",
            semi: "Given sequence is an A.P. with **$d = 2$**",
            en: "The given sequence is an A.P. and common difference **$d = 2$**.",
          },
          markingScheme: {
            mr: "क्रमिकेत स्थिर फरक दाखवणे: **½ गुण** • $d = 2$: **½ गुण**.",
            semi: "Constant difference check: **½ Mark** • $d = 2$: **½ Mark**.",
            en: "½ Mark for verifying constant difference • ½ Mark for $d = 2$.",
          },
        },
        {
          id: "2023-alg-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन",
            semi: "Ch. 4 • Financial Planning",
            en: "Ch. 4 • Financial Planning",
          },
          type: "solve",
          prompt: {
            mr: "एका वस्तूवरील CGST चा दर $9\\%$ असेल, तर SGST चा दर किती?",
            semi: "एका वस्तूवर CGST चा दर $9\\%$ असल्यास SGST चा दर किती?",
            en: "On a certain article, if rate of CGST is $9\\%$, then what is the rate of SGST?",
          },
          answerChecks: [
            {
              label: { mr: "SGST चा दर (%)", semi: "Rate of SGST (%)", en: "Rate of SGST (%)" },
              accepted: ["9", "9%"],
            },
          ],
          solutionSteps: [
            {
              mr: "कोणत्याही वस्तूवर केंद्राचा कर (CGST) व राज्याचा कर (SGST) समान दराने आकारले जातात:\n$$\\text{SGST चा दर} = \\text{CGST चा दर} = 9\\%$$",
              semi: "नेहमी $\\text{Rate of SGST} = \\text{Rate of CGST} = 9\\%$.",
              en: "Rate of SGST is always equal to Rate of CGST:\n$$\\text{Rate of SGST} = \\text{Rate of CGST} = 9\\%$$",
            },
          ],
          finalAnswer: {
            mr: "SGST चा दर $= \\mathbf{9\\%}$",
            semi: "Rate of SGST $= \\mathbf{9\\%}$",
            en: "Rate of SGST is **$9\\%$**.",
          },
          markingScheme: {
            mr: "$\\text{SGST} = \\text{CGST}$ नियमासह उत्तर $9\\%$ लिहिल्यास **१ गुण**.",
            semi: "उत्तर $9\\%$ लिहिल्यास **1 Mark**.",
            en: "1 Mark for stating $\\text{SGST} = \\text{CGST} = 9\\%$.",
          },
        },
        {
          id: "2023-alg-1b-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "एक नाणे फेकले असता नमुना अवकाश '$S$' लिहा.",
            semi: "एक नाणे फेकले असता sample space '$S$' लिहा.",
            en: "If one coin is tossed, write the sample space '$S$'.",
          },
          solutionSteps: [
            {
              mr: "एक नाणे फेकले असता छापा ($H$) किंवा काटा ($T$) मिळतो:\n$$S = \\{\\text{H},\\ \\text{T}\\}, \\quad n(S) = 2$$",
              semi: "$$S = \\{\\text{H},\\ \\text{T}\\}$$",
              en: "When one coin is tossed, the possible outcomes are Head ($H$) or Tail ($T$):\n$$S = \\{\\text{H},\\ \\text{T}\\}$$",
            },
          ],
          finalAnswer: {
            mr: "$S = \\{\\text{H}, \\text{T}\\}$",
            semi: "$S = \\{\\text{H}, \\text{T}\\}$",
            en: "$S = \\{\\text{H}, \\text{T}\\}$",
          },
          markingScheme: {
            mr: "अचूक नमुना अवकाश $S = \\{\\text{H}, \\text{T}\\}$ लिहिल्यास **१ गुण**.",
            semi: "अचूक $S = \\{\\text{H}, \\text{T}\\}$ साठी **1 Mark**.",
            en: "1 Mark for writing $S = \\{\\text{H}, \\text{T}\\}$.",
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
        en: "2. (A) Complete any two given activities and rewrite it :",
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
          id: "2023-alg-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "activity",
          prompt: {
            mr: "खालील कृती पूर्ण करा व $x$ ची किंमत काढा :",
            semi: "खालील कृती पूर्ण करून $x$ ची किंमत काढा :",
            en: "Complete the following activity, and find the value of $x$ :",
          },
          activityIntro: {
            mr: "$5x + 3y = 9 \\quad \\ldots\\text{(I)}$  आणि  $2x - 3y = 12 \\quad \\ldots\\text{(II)}$",
            semi: "$5x + 3y = 9 \\quad \\ldots\\text{(I)}$  आणि  $2x - 3y = 12 \\quad \\ldots\\text{(II)}$",
            en: "$5x + 3y = 9 \\quad \\ldots\\text{(I)}$  and  $2x - 3y = 12 \\quad \\ldots\\text{(II)}$",
          },
          activityLines: [
            {
              template: {
                mr: "समीकरण (I) व समीकरण (II) यांची बेरीज करू :",
                semi: "Add equations (I) and (II) :",
                en: "Add equations (I) and (II) :",
              },
            },
            {
              template: {
                mr: "$5x + 3y = 9$",
                semi: "$5x + 3y = 9$",
                en: "$5x + 3y = 9$",
              },
            },
            {
              template: {
                mr: "$+\\ 2x - 3y = 12$",
                semi: "$+\\ 2x - 3y = 12$",
                en: "$+\\ 2x - 3y = 12$",
              },
            },
            {
              template: {
                mr: "$7x =$ [[box:0]]",
                semi: "$7x =$ [[box:0]]",
                en: "$7x =$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "$x =$ [[frac:[[box:1]]|[[box:2]]]]",
                semi: "$x =$ [[frac:[[box:1]]|[[box:2]]]]",
                en: "$x =$ [[frac:[[box:1]]|[[box:2]]]]",
              },
            },
            {
              template: {
                mr: "$\\therefore x =$ [[box:3]]",
                semi: "$\\therefore x =$ [[box:3]]",
                en: "$\\therefore x =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "21", semi: "21", en: "21" },
            { mr: "21", semi: "21", en: "21" },
            { mr: "7", semi: "7", en: "7" },
            { mr: "3", semi: "3", en: "3" },
          ],
          activityBoxChoices: [
            [
              { mr: "21", semi: "21", en: "21" },
              { mr: "3", semi: "3", en: "3" },
              { mr: "-3", semi: "-3", en: "-3" },
              { mr: "18", semi: "18", en: "18" },
            ],
            [
              { mr: "21", semi: "21", en: "21" },
              { mr: "12", semi: "12", en: "12" },
              { mr: "9", semi: "9", en: "9" },
              { mr: "7", semi: "7", en: "7" },
            ],
            [
              { mr: "7", semi: "7", en: "7" },
              { mr: "3", semi: "3", en: "3" },
              { mr: "21", semi: "21", en: "21" },
              { mr: "5", semi: "5", en: "5" },
            ],
            [
              { mr: "3", semi: "3", en: "3" },
              { mr: "7", semi: "7", en: "7" },
              { mr: "21", semi: "21", en: "21" },
              { mr: "-3", semi: "-3", en: "-3" },
            ],
          ],
          solutionSteps: [
            {
              mr: "समीकरण (I) व (II) ची बेरीज करून $+3y$ व $-3y$ रद्द होतात: $7x = 9 + 12 = 21$.",
              semi: "Adding (I) & (II): $+3y$ and $-3y$ cancel out, giving $7x = 21$.",
              en: "Adding equations (I) and (II), $+3y$ and $-3y$ cancel out, giving $7x = 21$.",
            },
            {
              mr: "$$x = \\frac{21}{7} \\implies x = 3$$",
              semi: "$$x = \\frac{21}{7} \\implies x = 3$$",
              en: "Dividing both sides by $7$: $x = \\dfrac{21}{7} = 3$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `21`, `21`, `7`, `3` (म्हणून $x = 3$)",
            semi: "Boxes: `21`, `21`, `7`, `3` ($x = 3$)",
            en: "Boxes: `21`, `21`, `7`, `3` (hence $x = 3$)",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (४ चौकटी $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct box carries **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct box (4 boxes × ½ = **2 Marks**).",
          },
        },
        {
          id: "2023-alg-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "activity",
          prompt: {
            mr: "वर्गसमीकरणाच्या मुळांचे स्वरूप ठरवण्यासाठी खालील कृती पूर्ण करा :\n$$x^2 + 2x - 9 = 0$$",
            semi: "वर्गसमीकरणाच्या मुळांचे स्वरूप (Nature of roots) ठरवण्यासाठी खालील कृती पूर्ण करा :\n$$x^2 + 2x - 9 = 0$$",
            en: "Complete the following activity to determine the nature of roots of the quadratic equation :\n$$x^2 + 2x - 9 = 0$$",
          },
          activityLines: [
            {
              template: {
                mr: "$x^2 + 2x - 9 = 0$ ची तुलना $ax^2 + bx + c = 0$ शी करून,",
                semi: "$x^2 + 2x - 9 = 0$ ची तुलना $ax^2 + bx + c = 0$ शी करून,",
                en: "Comparing $x^2 + 2x - 9 = 0$ with $ax^2 + bx + c = 0$,",
              },
            },
            {
              template: {
                mr: "$a = 1,\\quad b = 2,\\quad c =$ [[box:0]]",
                semi: "$a = 1,\\quad b = 2,\\quad c =$ [[box:0]]",
                en: "$a = 1,\\quad b = 2,\\quad c =$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "$\\therefore b^2 - 4ac = (2)^2 - 4 \\times$ [[box:1]] $\\times$ [[box:2]]",
                semi: "$\\therefore b^2 - 4ac = (2)^2 - 4 \\times$ [[box:1]] $\\times$ [[box:2]]",
                en: "$\\therefore b^2 - 4ac = (2)^2 - 4 \\times$ [[box:1]] $\\times$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$\\therefore \\Delta = 4 +$ [[box:3]] $= 40$",
                semi: "$\\therefore \\Delta = 4 +$ [[box:3]] $= 40$",
                en: "$\\therefore \\Delta = 4 +$ [[box:3]] $= 40$",
              },
            },
            {
              template: {
                mr: "$\\therefore b^2 - 4ac > 0 \\implies$ वर्गसमीकरणाची मुळे वास्तव व असमान आहेत.",
                semi: "$\\therefore b^2 - 4ac > 0 \\implies$ मुळे real व unequal (वास्तव व असमान) आहेत.",
                en: "$\\therefore b^2 - 4ac > 0 \\implies$ Roots of the quadratic equation are real and unequal.",
              },
            },
          ],
          activityBoxes: [
            { mr: "-9", semi: "-9", en: "-9" },
            { mr: "1", semi: "1", en: "1" },
            { mr: "-9", semi: "-9", en: "-9" },
            { mr: "36", semi: "36", en: "36" },
          ],
          activityBoxChoices: [
            [
              { mr: "-9", semi: "-9", en: "-9" },
              { mr: "9", semi: "9", en: "9" },
              { mr: "2", semi: "2", en: "2" },
              { mr: "-2", semi: "-2", en: "-2" },
            ],
            [
              { mr: "1", semi: "1", en: "1" },
              { mr: "2", semi: "2", en: "2" },
              { mr: "-1", semi: "-1", en: "-1" },
              { mr: "4", semi: "4", en: "4" },
            ],
            [
              { mr: "-9", semi: "-9", en: "-9" },
              { mr: "9", semi: "9", en: "9" },
              { mr: "1", semi: "1", en: "1" },
              { mr: "-36", semi: "-36", en: "-36" },
            ],
            [
              { mr: "36", semi: "36", en: "36" },
              { mr: "-36", semi: "-36", en: "-36" },
              { mr: "18", semi: "18", en: "18" },
              { mr: "44", semi: "44", en: "44" },
            ],
          ],
          solutionSteps: [
            {
              mr: "$x^2 + 2x - 9 = 0$ मध्ये $a = 1,\\ b = 2,\\ c = -9$.",
              semi: "Here $a = 1,\\ b = 2,\\ c = -9$.",
              en: "Comparing with standard form gives $a = 1,\\ b = 2,\\ c = -9$.",
            },
            {
              mr: "$$b^2 - 4ac = (2)^2 - 4(1)(-9) = 4 + 36 = 40 > 0$$",
              semi: "$$\\Delta = (2)^2 - 4(1)(-9) = 4 + 36 = 40 > 0$$",
              en: "Discriminant $\\Delta = b^2 - 4ac = (2)^2 - 4(1)(-9) = 4 + 36 = 40 > 0$, so roots are real and unequal.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `-9`, `1`, `-9`, `36`",
            semi: "Boxes: `-9`, `1`, `-9`, `36`",
            en: "Boxes: `-9`, `1`, `-9`, `36`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (४ चौकटी $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct box carries **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct box (4 boxes × ½ = **2 Marks**).",
          },
        },
        {
          id: "2023-alg-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन (शेअर्स)",
            semi: "Ch. 4 • Financial Planning (Shares)",
            en: "Ch. 4 • Financial Planning (Shares)",
          },
          type: "activity",
          prompt: {
            mr: "खालील सारणी योग्य संख्या किंवा शब्द लिहून पूर्ण करा :",
            semi: "खालील सारणी (table) योग्य संख्या किंवा शब्द लिहून पूर्ण करा :",
            en: "Complete the following table using given information :",
          },
          table: {
            headers: [
              { mr: "अनुक्र.", semi: "Sr. No.", en: "Sr. No" },
              { mr: "दर्शनी किंमत", semi: "FV (दर्शनी किंमत)", en: "FV" },
              { mr: "मूल्यप्रकार", semi: "Share is at", en: "Share is at" },
              { mr: "बाजारभाव", semi: "MV (बाजारभाव)", en: "MV" },
            ],
            rows: [
              [
                "1.",
                "₹ 100",
                { mr: "सममूल्य", semi: "Par", en: "Par" },
                "[[box:0]]",
              ],
              [
                "2.",
                "[[box:1]]",
                { mr: "अधिमूल्य ₹ 500", semi: "Premium ₹ 500", en: "Premium ₹ 500" },
                "₹ 575",
              ],
              [
                "3.",
                "₹ 10",
                "[[box:2]]",
                "₹ 5",
              ],
              [
                "4.",
                "₹ 200",
                { mr: "अवमूल्य ₹ 50", semi: "Discount ₹ 50", en: "Discount ₹ 50" },
                "[[box:3]]",
              ],
            ],
          },
          activityBoxes: [
            { mr: "₹ 100", semi: "₹ 100", en: "₹ 100" },
            { mr: "₹ 75", semi: "₹ 75", en: "₹ 75" },
            { mr: "अवमूल्य ₹ 5", semi: "Discount ₹ 5", en: "Discount ₹ 5" },
            { mr: "₹ 150", semi: "₹ 150", en: "₹ 150" },
          ],
          activityBoxChoices: [
            [
              { mr: "₹ 100", semi: "₹ 100", en: "₹ 100" },
              { mr: "₹ 200", semi: "₹ 200", en: "₹ 200" },
              { mr: "₹ 0", semi: "₹ 0", en: "₹ 0" },
              { mr: "₹ 150", semi: "₹ 150", en: "₹ 150" },
            ],
            [
              { mr: "₹ 75", semi: "₹ 75", en: "₹ 75" },
              { mr: "₹ 1075", semi: "₹ 1075", en: "₹ 1075" },
              { mr: "₹ 500", semi: "₹ 500", en: "₹ 500" },
              { mr: "₹ 575", semi: "₹ 575", en: "₹ 575" },
            ],
            [
              { mr: "अवमूल्य ₹ 5", semi: "Discount ₹ 5", en: "Discount ₹ 5" },
              { mr: "अधिमूल्य ₹ 5", semi: "Premium ₹ 5", en: "Premium ₹ 5" },
              { mr: "सममूल्य", semi: "Par", en: "Par" },
              { mr: "अवमूल्य ₹ 10", semi: "Discount ₹ 10", en: "Discount ₹ 10" },
            ],
            [
              { mr: "₹ 150", semi: "₹ 150", en: "₹ 150" },
              { mr: "₹ 250", semi: "₹ 250", en: "₹ 250" },
              { mr: "₹ 100", semi: "₹ 100", en: "₹ 100" },
              { mr: "₹ 50", semi: "₹ 50", en: "₹ 50" },
            ],
          ],
          solutionSteps: [
            {
              mr: "1) शेअर सममूल्य असताना: $\\text{MV} = \\text{FV} = ₹\\ 100$.",
              semi: "1) At Par: $\\text{MV} = \\text{FV} = ₹\\ 100$.",
              en: "1) Share at Par: $\\text{MV} = \\text{FV} = ₹\\ 100$.",
            },
            {
              mr: "2) अधिमूल्य असताना: $\\text{FV} = \\text{MV} - \\text{अधिमूल्य} = 575 - 500 = ₹\\ 75$.",
              semi: "2) At Premium: $\\text{FV} = \\text{MV} - \\text{Premium} = 575 - 500 = ₹\\ 75$.",
              en: "2) Share at Premium: $\\text{FV} = \\text{MV} - \\text{Premium} = 575 - 500 = ₹\\ 75$.",
            },
            {
              mr: "3) येथे $\\text{MV} < \\text{FV}$ ($5 < 10$): अवमूल्य $= 10 - 5 = ₹\\ 5$.",
              semi: "3) Since $\\text{MV} < \\text{FV}$, share is at **Discount $₹\\ 5$** ($10 - 5$).",
              en: "3) Since $\\text{MV} < \\text{FV}$ ($5 < 10$), share is at **Discount ₹ 5**.",
            },
            {
              mr: "4) अवमूल्य असताना: $\\text{MV} = \\text{FV} - \\text{अवमूल्य} = 200 - 50 = ₹\\ 150$.",
              semi: "4) At Discount: $\\text{MV} = \\text{FV} - \\text{Discount} = 200 - 50 = ₹\\ 150$.",
              en: "4) Share at Discount: $\\text{MV} = \\text{FV} - \\text{Discount} = 200 - 50 = ₹\\ 150$.",
            },
          ],
          finalAnswer: {
            mr: "१) `₹ 100` • २) `₹ 75` • ३) `अवमूल्य ₹ 5` • ४) `₹ 150`",
            semi: "1) `₹ 100` • 2) `₹ 75` • 3) `Discount ₹ 5` • 4) `₹ 150`",
            en: "1) `₹ 100` • 2) `₹ 75` • 3) `Discount ₹ 5` • 4) `₹ 150`",
          },
          markingScheme: {
            mr: "सारणीतील प्रत्येक अचूक रिकाम्या जागेस **½ गुण** (४ $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct entry in table: **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct entry in the table (4 × ½ = **2 Marks**).",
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
        mr: "५ पैकी कोणतेही ४ उपप्रश्न सोडवा (प्रत्येकी २ गुण)",
        semi: "5 पैकी कोणतेही 4 सोडवा (2 Marks each)",
        en: "Attempt any 4 out of 5 subquestions (2 Marks each)",
      },
      totalMarks: 8,
      attemptRule: "Any 4 of 5",
      questions: [
        {
          id: "2023-alg-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील एकसामयिक समीकरणे सोडवा :\n$$x + y = 4; \\quad 2x - y = 2$$",
            semi: "खालील simultaneous equations सोडवा :\n$$x + y = 4; \\quad 2x - y = 2$$",
            en: "Solve the following simultaneous equations :\n$$x + y = 4; \\quad 2x - y = 2$$",
          },
          answerChecks: [
            { label: { mr: "$x =$", semi: "$x =$", en: "$x =$" }, accepted: ["2"] },
            { label: { mr: "$y =$", semi: "$y =$", en: "$y =$" }, accepted: ["2"] },
          ],
          solutionSteps: [
            {
              mr: "समजा $x + y = 4 \\quad \\text{--- (I)}$ व $2x - y = 2 \\quad \\text{--- (II)}$.",
              semi: "Let $x + y = 4 \\text{ --- (I)}$ and $2x - y = 2 \\text{ --- (II)}$.",
              en: "Let $x + y = 4 \\text{ --- (I)}$ and $2x - y = 2 \\text{ --- (II)}$.",
            },
            {
              mr: "समीकरण (I) व (II) यांची बेरीज करू:\n$$(x + y) + (2x - y) = 4 + 2 \\implies 3x = 6 \\implies x = 2$$",
              semi: "Adding (I) & (II): $3x = 6 \\implies x = 2$.",
              en: "Adding equations (I) and (II): $3x = 6 \\implies x = 2$.",
            },
            {
              mr: "$x = 2$ ही किंमत समीकरण (I) मध्ये ठेवू:\n$$2 + y = 4 \\implies y = 4 - 2 = 2$$",
              semi: "Substituting $x = 2$ in (I): $2 + y = 4 \\implies y = 2$.",
              en: "Substituting $x = 2$ in equation (I): $2 + y = 4 \\implies y = 2$.",
            },
          ],
          finalAnswer: {
            mr: "$(x, y) = (2, 2)$ ही दिलेल्या एकसामयिक समीकरणांची उकल आहे.",
            semi: "$(x, y) = (2, 2)$",
            en: "Solution: **$(x, y) = (2, 2)$**.",
          },
          markingScheme: {
            mr: "दोन्ही समीकरणांची बेरीज व $x = 2$: **१ गुण** • $y = 2$ व उकल $(2, 2)$: **१ गुण**.",
            semi: "$x = 2$: **1 Mark** • $y = 2$: **1 Mark**.",
            en: "1 Mark for $x = 2$ • 1 Mark for $y = 2$ and final solution $(2, 2)$.",
          },
        },
        {
          id: "2023-alg-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील समीकरण $ax^2 + bx + c = 0$ या स्वरूपात लिहा व $a, b, c$ यांच्या किमती ठरवा :\n$$2y = 10 - y^2$$",
            semi: "$2y = 10 - y^2$ हे समीकरण $ax^2 + bx + c = 0$ या form मध्ये लिहा आणि $a, b, c$ च्या किमती काढा.",
            en: "Write the following equation in the form $ax^2 + bx + c = 0$, then write the values of $a, b, c$ for the equation :\n$$2y = 10 - y^2$$",
          },
          answerChecks: [
            { label: { mr: "$a =$", semi: "$a =$", en: "$a =$" }, accepted: ["1"] },
            { label: { mr: "$b =$", semi: "$b =$", en: "$b =$" }, accepted: ["2"] },
            { label: { mr: "$c =$", semi: "$c =$", en: "$c =$" }, accepted: ["-10"] },
          ],
          solutionSteps: [
            {
              mr: "दिलेले समीकरण: $2y = 10 - y^2$. उजवीकडील सर्व पदे डावीकडे आणून:\n$$y^2 + 2y - 10 = 0$$",
              semi: "Standard form मध्ये मांडणी: $y^2 + 2y - 10 = 0$.",
              en: "Transposing RHS terms to LHS gives standard form:\n$$y^2 + 2y - 10 = 0$$",
            },
            {
              mr: "$ay^2 + by + c = 0$ शी तुलना करून:\n$$a = 1, \\quad b = 2, \\quad c = -10$$",
              semi: "$a = 1,\\ b = 2,\\ c = -10$.",
              en: "Comparing with $ay^2 + by + c = 0$:\n$$a = 1, \\quad b = 2, \\quad c = -10$$",
            },
          ],
          finalAnswer: {
            mr: "सामान्य रूप: $y^2 + 2y - 10 = 0$; $a = 1,\\ b = 2,\\ c = -10$",
            semi: "$y^2 + 2y - 10 = 0$; $a = 1,\\ b = 2,\\ c = -10$",
            en: "$y^2 + 2y - 10 = 0$; $a = 1,\\ b = 2,\\ c = -10$.",
          },
          markingScheme: {
            mr: "अचूक सामान्य रूप $y^2 + 2y - 10 = 0$: **१ गुण** • $a, b, c$ च्या तिन्ही किमती: **१ गुण**.",
            semi: "Standard form: **1 Mark** • $a, b, c$ values: **1 Mark**.",
            en: "1 Mark for standard form $y^2 + 2y - 10 = 0$ • 1 Mark for $a=1, b=2, c=-10$.",
          },
        },
        {
          id: "2023-alg-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "solve",
          prompt: {
            mr: "अंकगणिती श्रेढीचे पहिले पद $a$ व सामान्य फरक $d$ दिला आहे, तर ती अंकगणिती श्रेढी लिहा :\n$$a = 10, \\quad d = 5$$",
            semi: "$a = 10$ व $d = 5$ असताना A.P. लिहा.",
            en: "Write an A.P. whose first term is $a$ and common difference is $d$ :\n$$a = 10, \\quad d = 5$$",
          },
          solutionSteps: [
            {
              mr: "पहिले पद $t_1 = a = 10$.",
              semi: "$t_1 = a = 10$.",
              en: "First term $t_1 = a = 10$.",
            },
            {
              mr: "$t_2 = t_1 + d = 10 + 5 = 15$\n$t_3 = t_2 + d = 15 + 5 = 20$\n$t_4 = t_3 + d = 20 + 5 = 25$",
              semi: "$t_2 = 10 + 5 = 15$, $t_3 = 15 + 5 = 20$, $t_4 = 20 + 5 = 25$.",
              en: "$t_2 = 10 + 5 = 15$, $t_3 = 15 + 5 = 20$, $t_4 = 20 + 5 = 25$.",
            },
          ],
          finalAnswer: {
            mr: "अपेक्षित अंकगणिती श्रेढी: **$10,\\ 15,\\ 20,\\ 25,\\ \\ldots$**",
            semi: "A.P.: **$10,\\ 15,\\ 20,\\ 25,\\ \\ldots$**",
            en: "The required A.P. is **$10,\\ 15,\\ 20,\\ 25,\\ \\ldots$**",
          },
          markingScheme: {
            mr: "$t_1, t_2, t_3, t_4$ काढणे: **१½ गुण** • अंतिम श्रेढी $10, 15, 20, \\ldots$: **½ गुण**.",
            semi: "Terms calculation: **1½ Marks** • Writing A.P.: **½ Mark**.",
            en: "1½ Marks for computing $t_1, t_2, t_3, t_4$ • ½ Mark for stating the A.P.",
          },
        },
        {
          id: "2023-alg-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन (GST)",
            semi: "Ch. 4 • Financial Planning (GST)",
            en: "Ch. 4 • Financial Planning (GST)",
          },
          type: "solve",
          prompt: {
            mr: "कुरिअर सेवा देणाऱ्या एका एजंटने एक पार्सल नाशिकहून नागपूरला पाठविण्यासाठी ग्राहकाकडून एकूण $590$ रुपये घेतले. त्यात $500$ रुपये करपात्र किंमतीवर, केंद्राचा कर $45$ रुपये व राज्याचा कर $45$ रुपये आहे, तर या व्यवहारात आकारलेला वस्तू व सेवा कराचा दर काढा.",
            semi: "Courier service agent ने नाशिक ते नागपूर पार्सलसाठी एकूण ₹ $590$ घेतले. करपात्र किंमत ₹ $500$ वर CGST ₹ $45$ आणि SGST ₹ $45$ आहे, तर या व्यवहारातील GST चा दर काढा.",
            en: "Courier service agent charged a total ₹ $590$ to courier a parcel from Nashik to Nagpur. In the tax invoice taxable value is ₹ $500$ on which CGST is ₹ $45$ and SGST is ₹ $45$. Find the rate of GST charged for this service.",
          },
          answerChecks: [
            {
              label: { mr: "GST चा दर (%)", semi: "Rate of GST (%)", en: "Rate of GST (%)" },
              accepted: ["18", "18%"],
            },
          ],
          solutionSteps: [
            {
              mr: "करपात्र किंमत $= ₹\\ 500$, CGST $= ₹\\ 45$, SGST $= ₹\\ 45$.",
              semi: "Taxable value $= ₹\\ 500$, $\\text{CGST} = ₹\\ 45$, $\\text{SGST} = ₹\\ 45$.",
              en: "Taxable value $= ₹\\ 500$, CGST $= ₹\\ 45$, SGST $= ₹\\ 45$.",
            },
            {
              mr: "$$\\text{एकूण GST} = \\text{CGST} + \\text{SGST} = 45 + 45 = ₹\\ 90$$",
              semi: "$$\\text{Total GST} = 45 + 45 = ₹\\ 90$$",
              en: "$$\\text{Total GST} = \\text{CGST} + \\text{SGST} = 45 + 45 = ₹\\ 90$$",
            },
            {
              mr: "$$\\text{GST चा दर} = \\frac{\\text{एकूण GST}}{\\text{करपात्र किंमत}} \\times 100 = \\frac{90}{500} \\times 100 = 18\\%$$",
              semi: "$$\\text{Rate of GST} = \\frac{90}{500} \\times 100 = 18\\%$$",
              en: "$$\\text{Rate of GST} = \\frac{\\text{Total GST}}{\\text{Taxable value}} \\times 100 = \\frac{90}{500} \\times 100 = 18\\%$$",
            },
          ],
          finalAnswer: {
            mr: "आकारलेला वस्तू व सेवा कराचा (GST) दर $= \\mathbf{18\\%}$",
            semi: "Rate of GST charged $= \\mathbf{18\\%}$",
            en: "The rate of GST charged for this service is **$18\\%$**.",
          },
          markingScheme: {
            mr: "एकूण GST $= ₹\\ 90$: **१ गुण** • सूत्र व दर $18\\%$: **१ गुण**.",
            semi: "Total GST $= 90$: **1 Mark** • Rate $= 18\\%$: **1 Mark**.",
            en: "1 Mark for Total GST $= ₹\\ 90$ • 1 Mark for GST rate $= 18\\%$.",
          },
        },
        {
          id: "2023-alg-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी (गृहीतमध्य पद्धत)",
            semi: "Ch. 6 • Statistics (Assumed Mean Method)",
            en: "Ch. 6 • Statistics (Assumed Mean Method)",
          },
          type: "solve",
          prompt: {
            mr: "खालील सारणीचे निरीक्षण करून मध्य काढा (गृहीतमध्य $A = 300$ मानू) :",
            semi: "दिलेल्या सारणीचे निरीक्षण करून Mean काढा (Assumed mean $A = 300$) :",
            en: "Observe the following table and find the Mean (Assumed mean $A = 300$) :",
          },
          table: {
            headers: [
              { mr: "वर्ग", semi: "Class", en: "Class" },
              { mr: "वर्गमध्य ($x_i$)", semi: "Class mark ($x_i$)", en: "Class mark ($x_i$)" },
              { mr: "$d_i = x_i - 300$", semi: "$d_i = x_i - 300$", en: "$d_i = x_i - 300$" },
              { mr: "वारंवारता ($f_i$)", semi: "Frequency ($f_i$)", en: "Frequency ($f_i$)" },
              { mr: "$f_i d_i$", semi: "$f_i d_i$", en: "$f_i d_i$" },
            ],
            rows: [
              ["200 - 240", "220", "-80", "5", "-400"],
              ["240 - 280", "260", "-40", "10", "-400"],
              ["280 - 320", "$300 \\to A$", "0", "15", "0"],
              ["320 - 360", "340", "40", "12", "480"],
              ["360 - 400", "380", "80", "8", "640"],
              [
                { mr: "**एकूण**", semi: "**Total**", en: "**Total**" },
                "",
                "",
                "$\\sum f_i = 50$",
                "$\\sum f_i d_i = 320$",
              ],
            ],
          },
          answerChecks: [
            {
              label: { mr: "मध्य ($\\bar{X}$) =", semi: "Mean ($\\bar{X}$) =", en: "Mean ($\\bar{X}$) =" },
              accepted: ["306.4"],
            },
          ],
          solutionSteps: [
            {
              mr: "सारणीवरून $A = 300,\\ \\sum f_i = 50,\\ \\sum f_i d_i = 320$.",
              semi: "From table: $A = 300,\\ \\sum f_i = 50,\\ \\sum f_i d_i = 320$.",
              en: "From the table: $A = 300,\\ \\sum f_i = 50,\\ \\sum f_i d_i = 320$.",
            },
            {
              mr: "$$\\bar{d} = \\frac{\\sum f_i d_i}{\\sum f_i} = \\frac{320}{50} = 6.4$$",
              semi: "$$\\bar{d} = \\frac{320}{50} = 6.4$$",
              en: "$$\\bar{d} = \\frac{\\sum f_i d_i}{\\sum f_i} = \\frac{320}{50} = 6.4$$",
            },
            {
              mr: "$$\\text{मध्य } (\\bar{X}) = A + \\bar{d} = 300 + 6.4 = 306.4$$",
              semi: "$$\\text{Mean } (\\bar{X}) = 300 + 6.4 = 306.4$$",
              en: "$$\\text{Mean } (\\bar{X}) = A + \\bar{d} = 300 + 6.4 = 306.4$$",
            },
          ],
          finalAnswer: {
            mr: "मध्य ($\\bar{X}$) $= \\mathbf{306.4}$",
            semi: "Mean ($\\bar{X}$) $= \\mathbf{306.4}$",
            en: "Mean ($\\bar{X}$) is **$306.4$**.",
          },
          markingScheme: {
            mr: "$\\bar{d} = 6.4$ काढणे: **१ गुण** • $\\bar{X} = 306.4$: **१ गुण**.",
            semi: "$\\bar{d} = 6.4$: **1 Mark** • $\\bar{X} = 306.4$: **1 Mark**.",
            en: "1 Mark for $\\bar{d} = 6.4$ • 1 Mark for Mean $= 306.4$.",
          },
        },
      ],
    },
    {
      id: "q3a",
      shortNav: "Q.3(A)",
      title: {
        mr: "३. (A) खालीलपैकी कोणतीही एक कृती पूर्ण करून लिहा :",
        semi: "3. (A) कोणतीही एक कृती पूर्ण करा (Complete any ONE activity) :",
        en: "3. (A) Complete any one activity and rewrite it :",
      },
      instruction: {
        mr: "२ पैकी १ कृती (३ गुण • ६ चौकटी × ½ गुण)",
        semi: "2 पैकी 1 कृती (3 Marks • 6 boxes × ½ Mark)",
        en: "Attempt any 1 out of 2 activities (3 Marks)",
      },
      totalMarks: 3,
      attemptRule: "Any 1 of 2",
      questions: [
        {
          id: "2023-alg-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "activity",
          prompt: {
            mr: "दोन मुलगे ($B_1, B_2$) व दोन मुली ($G_1, G_2$) यांच्यातून दोघांची एक 'रस्ता सुरक्षा समिती' बनवायची आहे, तर यासाठी नमुना अवकाश लिहिण्यासाठी खालील कृती पूर्ण करा :",
            semi: "दोन मुलगे ($B_1, B_2$) व दोन मुली ($G_1, G_2$) यांच्यातून दोघांची 'Road Safety Committee' बनवण्यासाठी नमुना अवकाश लिहिण्याची कृती पूर्ण करा :",
            en: "Form a 'Road Safety Committee' of two, from 2 boys ($B_1, B_2$) and 2 girls ($G_1, G_2$). Complete the following activity to write the sample space :",
          },
          activityLines: [
            {
              template: {
                mr: "दोन मुलांची समिती $= \\{$ [[box:0]] $\\}$",
                semi: "Committee of 2 boys $= \\{$ [[box:0]] $\\}$",
                en: "Committee of 2 boys $= \\{$ [[box:0]] $\\}$",
              },
            },
            {
              template: {
                mr: "दोन मुलींची समिती $= \\{$ [[box:1]] $\\}$",
                semi: "Committee of 2 girls $= \\{$ [[box:1]] $\\}$",
                en: "Committee of 2 girls $= \\{$ [[box:1]] $\\}$",
              },
            },
            {
              template: {
                mr: "एक मुलगा व एक मुलगी यांनी मिळून तयार होणारी समिती $= \\{ B_1G_1,\\ B_1G_2,$ [[box:2]], [[box:3]] $\\}$",
                semi: "Committee of one boy and one girl $= \\{ B_1G_1,\\ B_1G_2,$ [[box:2]], [[box:3]] $\\}$",
                en: "Committee of one boy and one girl $= \\{ B_1G_1,\\ B_1G_2,$ [[box:2]], [[box:3]] $\\}$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ नमुना अवकाश ($S$) $= \\{ (B_1B_2),\\ (B_1G_1),$ [[box:4]], [[box:5]], $(B_2G_2),\\ (G_1G_2) \\}$",
                semi: "$\\therefore$ Sample space ($S$) $= \\{ (B_1B_2),\\ (B_1G_1),$ [[box:4]], [[box:5]], $(B_2G_2),\\ (G_1G_2) \\}$",
                en: "$\\therefore$ Sample space ($S$) $= \\{ (B_1B_2),\\ (B_1G_1),$ [[box:4]], [[box:5]], $(B_2G_2),\\ (G_1G_2) \\}$",
              },
            },
          ],
          activityBoxes: [
            { mr: "$B_1B_2$", semi: "$B_1B_2$", en: "$B_1B_2$" },
            { mr: "$G_1G_2$", semi: "$G_1G_2$", en: "$G_1G_2$" },
            { mr: "$B_2G_1$", semi: "$B_2G_1$", en: "$B_2G_1$" },
            { mr: "$B_2G_2$", semi: "$B_2G_2$", en: "$B_2G_2$" },
            { mr: "$(B_1G_2)$", semi: "$(B_1G_2)$", en: "$(B_1G_2)$" },
            { mr: "$(B_2G_1)$", semi: "$(B_2G_1)$", en: "$(B_2G_1)$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$B_1B_2$", semi: "$B_1B_2$", en: "$B_1B_2$" },
              { mr: "$G_1G_2$", semi: "$G_1G_2$", en: "$G_1G_2$" },
              { mr: "$B_1G_1$", semi: "$B_1G_1$", en: "$B_1G_1$" },
              { mr: "$B_2G_2$", semi: "$B_2G_2$", en: "$B_2G_2$" },
            ],
            [
              { mr: "$G_1G_2$", semi: "$G_1G_2$", en: "$G_1G_2$" },
              { mr: "$B_1B_2$", semi: "$B_1B_2$", en: "$B_1B_2$" },
              { mr: "$B_1G_2$", semi: "$B_1G_2$", en: "$B_1G_2$" },
              { mr: "$B_2G_1$", semi: "$B_2G_1$", en: "$B_2G_1$" },
            ],
            [
              { mr: "$B_2G_1$", semi: "$B_2G_1$", en: "$B_2G_1$" },
              { mr: "$B_1B_2$", semi: "$B_1B_2$", en: "$B_1B_2$" },
              { mr: "$G_1G_2$", semi: "$G_1G_2$", en: "$G_1G_2$" },
              { mr: "$B_1G_1$", semi: "$B_1G_1$", en: "$B_1G_1$" },
            ],
            [
              { mr: "$B_2G_2$", semi: "$B_2G_2$", en: "$B_2G_2$" },
              { mr: "$G_1G_2$", semi: "$G_1G_2$", en: "$G_1G_2$" },
              { mr: "$B_1B_2$", semi: "$B_1B_2$", en: "$B_1B_2$" },
              { mr: "$B_1G_2$", semi: "$B_1G_2$", en: "$B_1G_2$" },
            ],
            [
              { mr: "$(B_1G_2)$", semi: "$(B_1G_2)$", en: "$(B_1G_2)$" },
              { mr: "$(G_1G_2)$", semi: "$(G_1G_2)$", en: "$(G_1G_2)$" },
              { mr: "$(B_1B_2)$", semi: "$(B_1B_2)$", en: "$(B_1B_2)$" },
              { mr: "$(B_2G_2)$", semi: "$(B_2G_2)$", en: "$(B_2G_2)$" },
            ],
            [
              { mr: "$(B_2G_1)$", semi: "$(B_2G_1)$", en: "$(B_2G_1)$" },
              { mr: "$(B_1G_1)$", semi: "$(B_1G_1)$", en: "$(B_1G_1)$" },
              { mr: "$(G_1G_2)$", semi: "$(G_1G_2)$", en: "$(G_1G_2)$" },
              { mr: "$(B_1B_2)$", semi: "$(B_1B_2)$", en: "$(B_1B_2)$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "२ मुलांपैकी २ ची समिती: $\\{B_1B_2\\}$; २ मुलींपैकी २ ची समिती: $\\{G_1G_2\\}$.",
              semi: "2 Boys committee: $\\{B_1B_2\\}$; 2 Girls committee: $\\{G_1G_2\\}$.",
              en: "Committee of 2 boys $= \\{B_1B_2\\}$; Committee of 2 girls $= \\{G_1G_2\\}$.",
            },
            {
              mr: "१ मुलगा व १ मुलगी यांच्या ४ जोड्या: $B_1G_1,\\ B_1G_2,\\ B_2G_1,\\ B_2G_2$. म्हणून $n(S) = 6$.",
              semi: "Boy-girl pairs: $B_1G_1, B_1G_2, B_2G_1, B_2G_2$. एकूण $6$ घटक.",
              en: "One boy and one girl combinations: $B_1G_1, B_1G_2, B_2G_1, B_2G_2$. Combining all gives $6$ sample points.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `B₁B₂`, `G₁G₂`, `B₂G₁`, `B₂G₂`, `(B₁G₂)`, `(B₂G₁)`",
            semi: "Boxes: `B₁B₂`, `G₁G₂`, `B₂G₁`, `B₂G₂`, `(B₁G₂)`, `(B₂G₁)`",
            en: "Boxes: `B₁B₂`, `G₁G₂`, `B₂G₁`, `B₂G₂`, `(B₁G₂)`, `(B₂G₁)`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (६ चौकटी $\\times$ ½ $=$ **३ गुण**).",
            semi: "Each correct box: **½ Mark** (6 × ½ = **3 Marks**).",
            en: "½ Mark for each correct box (6 × ½ = **3 Marks**).",
          },
        },
        {
          id: "2023-alg-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • अर्थनियोजन (सेवाबीजक / GST)",
            semi: "Ch. 4 • Financial Planning (Tax Invoice)",
            en: "Ch. 4 • Financial Planning (Tax Invoice)",
          },
          type: "activity",
          prompt: {
            mr: "दिलेल्या माहितीवरून रिकाम्या जागा भरून सेवाबीजक पूर्ण करा :",
            semi: "दिलेल्या माहितीवरून रिकाम्या जागा भरून Tax Invoice पूर्ण करा :",
            en: "Fill in the boxes with the help of the given information (Tax Invoice of Services Provided) :",
          },
          activityIntro: {
            mr: "सेवा पुरवल्याचा टॅक्स इन्व्हॉइस (नमुना) • **आहार सोनेरी, खेड-शिवापूर, पुणे** | बीजक क्र. 58 | दि. 25 Feb., 2020 | GSTIN: 27AAAAA5555B1ZA",
            semi: "Tax Invoice (Sample) • **Food Junction, Khed-Shivapur, Pune** | Invoice No. 58 | Date: 25 Feb., 2020 | GSTIN: 27AAAAA5555B1ZA",
            en: "Tax invoice of services provided (Sample) • **Food Junction, Khed - Shivapur, Pune** | Invoice no. 58 | Date: 25 Feb., 2020 | GSTIN: 27AAAAA5555B1ZA",
          },
          table: {
            headers: [
              { mr: "SAC", semi: "SAC", en: "SAC" },
              { mr: "खाद्यपदार्थ", semi: "Food items", en: "Food items" },
              { mr: "नग", semi: "Qty", en: "Qty" },
              { mr: "दर (₹)", semi: "Rate (₹)", en: "Rate (₹)" },
              { mr: "करपात्र रक्कम", semi: "Taxable amt", en: "Taxable amt" },
              { mr: "CGST दर", semi: "CGST %", en: "CGST %" },
              { mr: "CGST रक्कम", semi: "CGST Amt", en: "CGST Amt" },
              { mr: "SGST दर", semi: "SGST %", en: "SGST %" },
              { mr: "SGST रक्कम", semi: "SGST Amt", en: "SGST Amt" },
            ],
            rows: [
              [
                "9963",
                { mr: "Coffee", semi: "Coffee", en: "Coffee" },
                "1",
                "20",
                "20.00",
                "2.5%",
                "₹ 0.50",
                "2.5%",
                "[[box:0]]",
              ],
              [
                "9963",
                { mr: "Masala Tea", semi: "Masala Tea", en: "Masala Tea" },
                "1",
                "10",
                "10.00",
                "[[box:1]]",
                "₹ 0.25",
                "2.5%",
                "[[box:2]]",
              ],
              [
                "9963",
                { mr: "Masala Dosa", semi: "Masala Dosa", en: "Masala Dosa" },
                "2",
                "60",
                "[[box:3]]",
                "2.5%",
                "[[box:4]]",
                "2.5%",
                "₹ 3.00",
              ],
              [
                "",
                "",
                "",
                { mr: "**Total**", semi: "**Total**", en: "**Total**" },
                "150.00",
                "",
                "[[box:5]]",
                "",
                "₹ 3.75",
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                { mr: "**Grand Total**", semi: "**Grand Total**", en: "**Grand Total**" },
                "**= ₹ 157.50**",
              ],
            ],
          },
          activityBoxes: [
            { mr: "₹ 0.50", semi: "₹ 0.50", en: "₹ 0.50" },
            { mr: "2.5%", semi: "2.5%", en: "2.5%" },
            { mr: "₹ 0.25", semi: "₹ 0.25", en: "₹ 0.25" },
            { mr: "120.00", semi: "120.00", en: "120.00" },
            { mr: "₹ 3.00", semi: "₹ 3.00", en: "₹ 3.00" },
            { mr: "₹ 3.75", semi: "₹ 3.75", en: "₹ 3.75" },
          ],
          activityBoxChoices: [
            [
              { mr: "₹ 0.50", semi: "₹ 0.50", en: "₹ 0.50" },
              { mr: "₹ 1.00", semi: "₹ 1.00", en: "₹ 1.00" },
              { mr: "₹ 0.25", semi: "₹ 0.25", en: "₹ 0.25" },
              { mr: "₹ 2.50", semi: "₹ 2.50", en: "₹ 2.50" },
            ],
            [
              { mr: "2.5%", semi: "2.5%", en: "2.5%" },
              { mr: "5%", semi: "5%", en: "5%" },
              { mr: "1.25%", semi: "1.25%", en: "1.25%" },
              { mr: "9%", semi: "9%", en: "9%" },
            ],
            [
              { mr: "₹ 0.25", semi: "₹ 0.25", en: "₹ 0.25" },
              { mr: "₹ 0.50", semi: "₹ 0.50", en: "₹ 0.50" },
              { mr: "₹ 2.50", semi: "₹ 2.50", en: "₹ 2.50" },
              { mr: "₹ 1.25", semi: "₹ 1.25", en: "₹ 1.25" },
            ],
            [
              { mr: "120.00", semi: "120.00", en: "120.00" },
              { mr: "60.00", semi: "60.00", en: "60.00" },
              { mr: "150.00", semi: "150.00", en: "150.00" },
              { mr: "90.00", semi: "90.00", en: "90.00" },
            ],
            [
              { mr: "₹ 3.00", semi: "₹ 3.00", en: "₹ 3.00" },
              { mr: "₹ 6.00", semi: "₹ 6.00", en: "₹ 6.00" },
              { mr: "₹ 1.50", semi: "₹ 1.50", en: "₹ 1.50" },
              { mr: "₹ 3.75", semi: "₹ 3.75", en: "₹ 3.75" },
            ],
            [
              { mr: "₹ 3.75", semi: "₹ 3.75", en: "₹ 3.75" },
              { mr: "₹ 7.50", semi: "₹ 7.50", en: "₹ 7.50" },
              { mr: "₹ 3.50", semi: "₹ 3.50", en: "₹ 3.50" },
              { mr: "₹ 4.25", semi: "₹ 4.25", en: "₹ 4.25" },
            ],
          ],
          solutionSteps: [
            {
              mr: "Coffee: SGST रक्कम $= \\text{CGST रक्कम} = ₹\\ 0.50$.",
              semi: "Coffee: $\\text{SGST Amt} = \\text{CGST Amt} = ₹\\ 0.50$.",
              en: "Coffee: SGST Amt $= 2.5\\%$ of $20 = ₹\\ 0.50$.",
            },
            {
              mr: "Masala Tea: CGST दर $= \\text{SGST दर} = 2.5\\%$, आणि SGST रक्कम $= ₹\\ 0.25$.",
              semi: "Masala Tea: CGST Rate $= 2.5\\%$, SGST Amt $= ₹\\ 0.25$.",
              en: "Masala Tea: CGST Rate $= \\text{SGST Rate} = 2.5\\%$, SGST Amt $= ₹\\ 0.25$.",
            },
            {
              mr: "Masala Dosa: करपात्र रक्कम $= 2 \\times 60 = ₹\\ 120.00$, आणि CGST रक्कम $= ₹\\ 3.00$.",
              semi: "Masala Dosa: Taxable amt $= 2 \\times 60 = 120.00$, CGST Amt $= ₹\\ 3.00$.",
              en: "Masala Dosa: Taxable amount $= 2 \\times 60 = 120.00$, CGST Amt $= 2.5\\%$ of $120 = ₹\\ 3.00$.",
            },
            {
              mr: "एकूण CGST $= 0.50 + 0.25 + 3.00 = ₹\\ 3.75$ (Grand Total $= 150 + 3.75 + 3.75 = ₹\\ 157.50$).",
              semi: "Total CGST $= 0.50 + 0.25 + 3.00 = ₹\\ 3.75$.",
              en: "Total CGST $= ₹\\ 0.50 + ₹\\ 0.25 + ₹\\ 3.00 = ₹\\ 3.75$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `₹ 0.50`, `2.5%`, `₹ 0.25`, `120.00`, `₹ 3.00`, `₹ 3.75`",
            semi: "Boxes: `₹ 0.50`, `2.5%`, `₹ 0.25`, `120.00`, `₹ 3.00`, `₹ 3.75`",
            en: "Boxes: `₹ 0.50`, `2.5%`, `₹ 0.25`, `120.00`, `₹ 3.00`, `₹ 3.75`",
          },
          markingScheme: {
            mr: "सारणीतील प्रत्येक अचूक चौकटीस **½ गुण** (६ $\\times$ ½ $=$ **३ गुण**).",
            semi: "Each correct entry: **½ Mark** (6 × ½ = **3 Marks**).",
            en: "½ Mark for each correct box in the tax invoice (6 × ½ = **3 Marks**).",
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
        mr: "४ पैकी कोणतेही २ उपप्रश्न सोडवा (प्रत्येकी ३ गुण)",
        semi: "4 पैकी कोणतेही 2 सोडवा (3 Marks each)",
        en: "Attempt any 2 out of 4 subquestions (3 Marks each)",
      },
      totalMarks: 6,
      attemptRule: "Any 2 of 4",
      questions: [
        {
          id: "2023-alg-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • क्रेमरची पद्धत",
            semi: "Ch. 1 • Cramer's Rule",
            en: "Ch. 1 • Cramer's Rule",
          },
          type: "solve",
          prompt: {
            mr: "खालील एकसामयिक समीकरणे क्रेमरच्या पद्धतीने सोडवा :\n$$4m + 6n = 54; \\quad 3m + 2n = 28$$",
            semi: "खालील simultaneous equations Cramer's rule ने सोडवा :\n$$4m + 6n = 54; \\quad 3m + 2n = 28$$",
            en: "Solve the following simultaneous equations using Cramer's rule :\n$$4m + 6n = 54; \\quad 3m + 2n = 28$$",
          },
          answerChecks: [
            { label: { mr: "$m =$", semi: "$m =$", en: "$m =$" }, accepted: ["6"] },
            { label: { mr: "$n =$", semi: "$n =$", en: "$n =$" }, accepted: ["5"] },
          ],
          solutionSteps: [
            {
              mr: "दिलेली समीकरणे $a_1 m + b_1 n = c_1$ व $a_2 m + b_2 n = c_2$ शी तुलना करून: $a_1 = 4, b_1 = 6, c_1 = 54$ आणि $a_2 = 3, b_2 = 2, c_2 = 28$.",
              semi: "$a_1=4, b_1=6, c_1=54$; $a_2=3, b_2=2, c_2=28$.",
              en: "Comparing with standard form: $a_1 = 4,\\ b_1 = 6,\\ c_1 = 54$ and $a_2 = 3,\\ b_2 = 2,\\ c_2 = 28$.",
            },
            {
              mr: "$$D = \\begin{vmatrix} 4 & 6 \\\\ 3 & 2 \\end{vmatrix} = (4 \\times 2) - (6 \\times 3) = 8 - 18 = -10$$",
              semi: "$$D = \\begin{vmatrix} 4 & 6 \\\\ 3 & 2 \\end{vmatrix} = 8 - 18 = -10$$",
              en: "$$D = \\begin{vmatrix} 4 & 6 \\\\ 3 & 2 \\end{vmatrix} = (4 \\times 2) - (6 \\times 3) = 8 - 18 = -10$$",
            },
            {
              mr: "$$D_m = \\begin{vmatrix} 54 & 6 \\\\ 28 & 2 \\end{vmatrix} = 108 - 168 = -60, \\qquad D_n = \\begin{vmatrix} 4 & 54 \\\\ 3 & 28 \\end{vmatrix} = 112 - 162 = -50$$",
              semi: "$$D_m = 108 - 168 = -60, \\quad D_n = 112 - 162 = -50$$",
              en: "$$D_m = \\begin{vmatrix} 54 & 6 \\\\ 28 & 2 \\end{vmatrix} = 108 - 168 = -60, \\qquad D_n = \\begin{vmatrix} 4 & 54 \\\\ 3 & 28 \\end{vmatrix} = 112 - 162 = -50$$",
            },
            {
              mr: "क्रेमरच्या नियमानुसार:\n$$m = \\frac{D_m}{D} = \\frac{-60}{-10} = 6, \\qquad n = \\frac{D_n}{D} = \\frac{-50}{-10} = 5$$",
              semi: "$$m = \\frac{-60}{-10} = 6, \\quad n = \\frac{-50}{-10} = 5$$",
              en: "By Cramer's rule:\n$$m = \\frac{D_m}{D} = \\frac{-60}{-10} = 6, \\qquad n = \\frac{D_n}{D} = \\frac{-50}{-10} = 5$$",
            },
          ],
          finalAnswer: {
            mr: "$(m, n) = (6, 5)$ ही दिलेल्या समीकरणांची उकल आहे.",
            semi: "Solution: **$(m, n) = (6, 5)$**",
            en: "Solution is **$(m, n) = (6, 5)$**.",
          },
          markingScheme: {
            mr: "$D = -10$: **१ गुण** • $D_m = -60$ व $D_n = -50$: **१ गुण** • $m = 6, n = 5$: **१ गुण**.",
            semi: "$D$: **1 Mark** • $D_m, D_n$: **1 Mark** • $m=6, n=5$: **1 Mark**.",
            en: "1 Mark for $D = -10$ • 1 Mark for $D_m = -60, D_n = -50$ • 1 Mark for $(m, n) = (6, 5)$.",
          },
        },
        {
          id: "2023-alg-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • सूत्र पद्धत",
            semi: "Ch. 2 • Formula Method",
            en: "Ch. 2 • Formula Method",
          },
          type: "solve",
          prompt: {
            mr: "खालील वर्गसमीकरण सूत्राचा वापर करून सोडवा :\n$$x^2 + 10x + 2 = 0$$",
            semi: "खालील quadratic equation formula method ने सोडवा :\n$$x^2 + 10x + 2 = 0$$",
            en: "Solve the following quadratic equation by the formula method :\n$$x^2 + 10x + 2 = 0$$",
          },
          solutionSteps: [
            {
              mr: "$x^2 + 10x + 2 = 0$ ची तुलना $ax^2 + bx + c = 0$ शी करून: $a = 1,\\ b = 10,\\ c = 2$.",
              semi: "Here $a = 1,\\ b = 10,\\ c = 2$.",
              en: "Comparing $x^2 + 10x + 2 = 0$ with $ax^2 + bx + c = 0$: $a = 1,\\ b = 10,\\ c = 2$.",
            },
            {
              mr: "$$b^2 - 4ac = (10)^2 - 4(1)(2) = 100 - 8 = 92$$",
              semi: "$$b^2 - 4ac = 100 - 8 = 92$$",
              en: "$$b^2 - 4ac = (10)^2 - 4(1)(2) = 100 - 8 = 92$$",
            },
            {
              mr: "सूत्र वापरून:\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\frac{-10 \\pm \\sqrt{92}}{2(1)}$$",
              semi: "$$x = \\frac{-10 \\pm \\sqrt{92}}{2}$$",
              en: "Using the quadratic formula:\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\frac{-10 \\pm \\sqrt{92}}{2}$$",
            },
            {
              mr: "$\\sqrt{92} = \\sqrt{4 \\times 23} = 2\\sqrt{23}$ असल्याने:\n$$x = \\frac{-10 \\pm 2\\sqrt{23}}{2} = -5 \\pm \\sqrt{23}$$",
              semi: "$$x = \\frac{-10 \\pm 2\\sqrt{23}}{2} = -5 \\pm \\sqrt{23}$$",
              en: "Since $\\sqrt{92} = 2\\sqrt{23}$:\n$$x = \\frac{-10 \\pm 2\\sqrt{23}}{2} = -5 \\pm \\sqrt{23}$$",
            },
          ],
          finalAnswer: {
            mr: "मुळे **$-5 + \\sqrt{23}$** व **$-5 - \\sqrt{23}$** आहेत.",
            semi: "Roots: **$-5 + \\sqrt{23}$** and **$-5 - \\sqrt{23}$**",
            en: "Roots of the equation are **$-5 + \\sqrt{23}$** and **$-5 - \\sqrt{23}$**.",
          },
          markingScheme: {
            mr: "$a, b, c$ व $b^2-4ac = 92$: **१ गुण** • सूत्र मांडणी: **१ गुण** • सोपे रूप $-5 \\pm \\sqrt{23}$: **१ गुण**.",
            semi: "$b^2-4ac = 92$: **1 Mark** • Formula substitution: **1 Mark** • Roots: **1 Mark**.",
            en: "1 Mark for $b^2 - 4ac = 92$ • 1 Mark for formula substitution • 1 Mark for both roots $-5 \\pm \\sqrt{23}$.",
          },
        },
        {
          id: "2023-alg-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "अंकांची पुनरावृत्ती न करता $2, 3, 5, 7, 9$ या अंकांपासून दोन अंकी संख्या तयार केली, तर खालील घटनांची संभाव्यता काढा :\n1. ती संख्या विषम असेल.\n2. ती संख्या $5$ च्या पटीत असेल.",
            semi: "$2, 3, 5, 7, 9$ या अंकांपासून repetition शिवाय दोन अंकी संख्या बनवल्यास संभाव्यता काढा :\n1. ती संख्या odd (विषम) असेल.\n2. ती संख्या $5$ च्या पटीत (multiple of 5) असेल.",
            en: "A two-digit number is formed with digits $2, 3, 5, 7, 9$ without repetition. What is the probability that the number formed is :\n1. an odd number?\n2. a multiple of $5$?",
          },
          answerChecks: [
            { label: { mr: "$P(A) =$", semi: "$P(A) =$", en: "$P(A) =$" }, accepted: ["4/5", "16/20", "0.8"] },
            { label: { mr: "$P(B) =$", semi: "$P(B) =$", en: "$P(B) =$" }, accepted: ["1/5", "4/20", "0.2"] },
          ],
          solutionSteps: [
            {
              mr: "नमुना अवकाश:\n$$S = \\{23, 25, 27, 29, 32, 35, 37, 39, 52, 53, 57, 59, 72, 73, 75, 79, 92, 93, 95, 97\\}$$\nम्हणून $n(S) = 20$.",
              semi: "$S$ मध्ये एकूण $20$ दोन-अंकी संख्या मिळतात ($n(S) = 20$).",
              en: "Sample space has $5 \\times 4 = 20$ numbers:\n$$S = \\{23, 25, 27, 29, 32, 35, 37, 39, 52, 53, 57, 59, 72, 73, 75, 79, 92, 93, 95, 97\\}, \\quad n(S) = 20$$",
            },
            {
              mr: "१) घटना $A$: ती संख्या विषम असणे ($2$ ने शेवट होणाऱ्या $4$ सम संख्या वगळून):\n$$n(A) = 16 \\implies P(A) = \\frac{n(A)}{n(S)} = \\frac{16}{20} = \\frac{4}{5}$$",
              semi: "1) Odd numbers: $n(A) = 16$ $\\implies P(A) = \\frac{16}{20} = \\frac{4}{5}$.",
              en: "1) Event $A$ (odd number): Excluding $32, 52, 72, 92$, there are $16$ odd numbers ($n(A) = 16$).\n$$P(A) = \\frac{16}{20} = \\frac{4}{5}$$",
            },
            {
              mr: "२) घटना $B$: ती संख्या $5$ च्या पटीत असणे:\n$$B = \\{25, 35, 75, 95\\}, \\quad n(B) = 4 \\implies P(B) = \\frac{n(B)}{n(S)} = \\frac{4}{20} = \\frac{1}{5}$$",
              semi: "2) Multiple of 5: $B = \\{25, 35, 75, 95\\}$, $n(B) = 4 \\implies P(B) = \\frac{4}{20} = \\frac{1}{5}$.",
              en: "2) Event $B$ (multiple of $5$): Numbers ending in $5$ are $B = \\{25, 35, 75, 95\\}$ ($n(B) = 4$).\n$$P(B) = \\frac{4}{20} = \\frac{1}{5}$$",
            },
          ],
          finalAnswer: {
            mr: "१) $P(A) = \\dfrac{4}{5}$ • २) $P(B) = \\dfrac{1}{5}$",
            semi: "1) $P(A) = \\dfrac{4}{5}$ • 2) $P(B) = \\dfrac{1}{5}$",
            en: "1) $P(A) = \\dfrac{4}{5}$ • 2) $P(B) = \\dfrac{1}{5}$",
          },
          markingScheme: {
            mr: "नमुना अवकाश $n(S) = 20$: **१ गुण** • $P(A) = \\frac{4}{5}$: **१ गुण** • $P(B) = \\frac{1}{5}$: **१ गुण**.",
            semi: "$n(S) = 20$: **1 Mark** • $P(A) = \\frac{4}{5}$: **1 Mark** • $P(B) = \\frac{1}{5}$: **1 Mark**.",
            en: "1 Mark for $S$ & $n(S) = 20$ • 1 Mark for $P(A) = \\frac{4}{5}$ • 1 Mark for $P(B) = \\frac{1}{5}$.",
          },
        },
        {
          id: "2023-alg-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी (मध्यक)",
            semi: "Ch. 6 • Statistics (Median)",
            en: "Ch. 6 • Statistics (Median)",
          },
          type: "solve",
          prompt: {
            mr: "एका आमराईतील आंब्यांची झाडे व प्रत्येक झाडापासून मिळालेल्या आंब्यांची संख्या यांचे वारंवारता वितरण दिले आहे. त्यावरून दिलेल्या सामग्रीचे मध्यक काढा :",
            semi: "दिलेल्या वारंवारता वितरणावरून आंब्यांच्या संख्येचे Median काढा :",
            en: "The frequency distribution table shows the number of mango trees in a grove and their yield of mangoes. Find the median of data :",
          },
          table: {
            headers: [
              { mr: "आंब्यांची संख्या", semi: "No. of Mangoes", en: "No. of Mangoes" },
              { mr: "झाडांची संख्या", semi: "No. of trees", en: "No. of trees" },
            ],
            rows: [
              ["50 - 100", "33"],
              ["100 - 150", "30"],
              ["150 - 200", "90"],
              ["200 - 250", "80"],
              ["250 - 300", "17"],
            ],
          },
          answerChecks: [
            {
              label: { mr: "मध्यक (आंबे)", semi: "Median", en: "Median" },
              accepted: ["184.44", "184.4", "184"],
            },
          ],
          solutionTable: {
            headers: [
              { mr: "आंब्यांची संख्या (वर्ग)", semi: "Class", en: "No. of Mangoes (Class)" },
              { mr: "झाडांची संख्या ($f_i$)", semi: "Frequency ($f_i$)", en: "No. of trees ($f_i$)" },
              { mr: "संचित वारंवारता ($cf$)", semi: "Cumulative Freq ($cf$)", en: "Cumulative Freq ($cf$)" },
            ],
            rows: [
              ["50 - 100", "33", "33"],
              ["100 - 150", "30", "63 ($cf$)"],
              ["**150 - 200**", "**90 ($f$)**", "**153**"],
              ["200 - 250", "80", "233"],
              ["250 - 300", "17", "250 ($N$)"],
            ],
          },
          solutionSteps: [
            {
              mr: "एकूण वारंवारता $N = 250$, म्हणून $\\dfrac{N}{2} = \\dfrac{250}{2} = 125$.",
              semi: "$N = 250 \\implies \\dfrac{N}{2} = 125$.",
              en: "Total frequency $N = 250$, so $\\dfrac{N}{2} = 125$.",
            },
            {
              mr: "$125$ पेक्षा मोठी लगतची संचित वारंवारता $153$ असल्याने मध्यक वर्ग $= 150 - 200$.\nयेथे $L = 150,\\ cf = 63,\\ f = 90,\\ h = 50$.",
              semi: "Median class $= 150 - 200$; $L = 150, cf = 63, f = 90, h = 50$.",
              en: "$125$ lies in cumulative frequency $153$, so Median Class $= 150 - 200$. Here $L = 150,\\ cf = 63,\\ f = 90,\\ h = 50$.",
            },
            {
              mr: "$$\\text{मध्यक} = L + \\left[\\frac{\\frac{N}{2} - cf}{f}\\right] \\times h = 150 + \\left(\\frac{125 - 63}{90}\\right) \\times 50 = 150 + \\frac{62 \\times 5}{9} = 150 + 34.44 = 184.44$$",
              semi: "$$\\text{Median} = 150 + \\frac{62}{90} \\times 50 = 150 + 34.44 = 184.44$$",
              en: "$$\\text{Median} = L + \\left[\\frac{\\frac{N}{2} - cf}{f}\\right] \\times h = 150 + \\frac{125 - 63}{90} \\times 50 = 150 + \\frac{310}{9} = 184.44$$",
            },
          ],
          finalAnswer: {
            mr: "सामग्रीचा मध्यक $= \\mathbf{184.44}$ (पूर्णांकात अंदाजे **$184$ आंबे**)",
            semi: "Median $= \\mathbf{184.44}$ (approx. **$184$ mangoes**)",
            en: "Median of the data is **$184.44$** (approx. **$184$ mangoes**).",
          },
          markingScheme: {
            mr: "संचित वारंवारता सारणी: **१ गुण** • $\\frac{N}{2}=125$ व मध्यक वर्ग: **१ गुण** • सूत्र व उत्तर $184.44$: **१ गुण**.",
            semi: "CF table: **1 Mark** • Median class: **1 Mark** • Formula & Answer $184.44$: **1 Mark**.",
            en: "1 Mark for CF table • 1 Mark for $\\frac{N}{2}$ & median class • 1 Mark for formula & $184.44$.",
          },
        },
      ],
    },
    {
      id: "q4",
      shortNav: "Q.4 (HOTS)",
      title: {
        mr: "४. खालीलपैकी कोणतेही दोन उपप्रश्न सोडवा :",
        semi: "4. खालीलपैकी कोणतेही दोन उपप्रश्न सोडवा (Solve any TWO — HOTS) :",
        en: "4. Solve the following subquestions (any two) :",
      },
      instruction: {
        mr: "३ पैकी कोणतेही २ उपप्रश्न सोडवा (प्रत्येकी ४ गुण • पाठ्यपुस्तकाबाहेरील कठीण प्रश्न)",
        semi: "3 पैकी कोणतेही 2 सोडवा (4 Marks each • HOTS)",
        en: "Attempt any 2 out of 3 subquestions (4 Marks each)",
      },
      totalMarks: 8,
      attemptRule: "Any 2 of 3",
      questions: [
        {
          id: "2023-alg-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी (HOTS)",
            semi: "Ch. 3 • Arithmetic Progression (HOTS)",
            en: "Ch. 3 • Arithmetic Progression (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "ज्या अंकगणिती श्रेढीत पहिले पद $p$ आहे, दुसरे पद $q$ आहे आणि शेवटचे पद $r$ आहे, तर त्या श्रेढीतील सर्व पदांची बेरीज $(q + r - 2p) \\times \\dfrac{p + r}{2(q - p)}$ एवढी आहे हे दाखवा.",
            semi: "जर एका A.P. मध्ये पहिले पद $p$, दुसरे पद $q$ आणि शेवटचे पद $r$ असेल, तर सर्व पदांची बेरीज $(q + r - 2p) \\times \\dfrac{(p + r)}{2(q - p)}$ आहे हे सिद्ध करा.",
            en: "If the first term of an A.P. is $p$, second term is $q$ and last term is $r$, then show that the sum of all terms is $(q + r - 2p) \\times \\dfrac{(p + r)}{2(q - p)}$.",
          },
          solutionSteps: [
            {
              mr: "दिलेल्या अंकगणिती श्रेढीमध्ये: पहिले पद $a = t_1 = p$, दुसरे पद $t_2 = q$, शेवटचे पद $t_n = r$.\nसामाईक फरक $d = t_2 - t_1 = q - p$.",
              semi: "Here $a = p$, $t_2 = q$, $t_n = r$, and common difference $d = q - p$.",
              en: "Given: $a = t_1 = p$, $t_2 = q$, and $t_n = r$. Common difference $d = t_2 - t_1 = q - p$.",
            },
            {
              mr: "$n$ वे पद $t_n = a + (n - 1)d$ वापरून पदांची संख्या $n$ काढू:\n$$r = p + (n - 1)(q - p) \\implies r - p = (n - 1)(q - p)$$",
              semi: "$$r = p + (n - 1)(q - p) \\implies n - 1 = \\frac{r - p}{q - p}$$",
              en: "Using $t_n = a + (n - 1)d$ to express $n$:\n$$r = p + (n - 1)(q - p) \\implies n - 1 = \\frac{r - p}{q - p}$$",
            },
            {
              mr: "$$n = \\frac{r - p}{q - p} + 1 = \\frac{r - p + q - p}{q - p} = \\frac{q + r - 2p}{q - p}$$",
              semi: "$$n = \\frac{r - p + q - p}{q - p} = \\frac{q + r - 2p}{q - p}$$",
              en: "Adding $1$ to both sides:\n$$n = \\frac{r - p}{q - p} + 1 = \\frac{r - p + q - p}{q - p} = \\frac{q + r - 2p}{q - p}$$",
            },
            {
              mr: "आता $S_n = \\dfrac{n}{2}(t_1 + t_n)$ वापरून:\n$$S_n = \\frac{1}{2} \\left(\\frac{q + r - 2p}{q - p}\\right) (p + r) = (q + r - 2p) \\times \\frac{(p + r)}{2(q - p)}$$",
              semi: "Using $S_n = \\dfrac{n}{2}(t_1 + t_n)$:\n$$S_n = (q + r - 2p) \\times \\frac{(p + r)}{2(q - p)}$$",
              en: "Now using $S_n = \\dfrac{n}{2}(t_1 + t_n)$:\n$$S_n = \\frac{1}{2} \\cdot \\frac{q + r - 2p}{q - p} \\cdot (p + r) = (q + r - 2p) \\times \\frac{(p + r)}{2(q - p)}$$",
            },
          ],
          finalAnswer: {
            mr: "म्हणून $S_n = (q + r - 2p) \\times \\dfrac{p + r}{2(q - p)}$ सिद्ध झाले.",
            semi: "Hence proved: $S_n = (q + r - 2p) \\times \\dfrac{p + r}{2(q - p)}$.",
            en: "Hence shown that $S_n = (q + r - 2p) \\times \\dfrac{(p + r)}{2(q - p)}$.",
          },
          markingScheme: {
            mr: "$d = q - p$: **१ गुण** • $n = \\frac{q + r - 2p}{q - p}$: **१½ गुण** • $S_n = \\frac{n}{2}(t_1 + t_n)$ वरून सिद्धता: **१½ गुण**.",
            semi: "$d = q - p$: **1 Mark** • Finding $n$: **1½ Marks** • Proving $S_n$: **1½ Marks**.",
            en: "1 Mark for $d = q - p$ • 1½ Marks for $n = \\frac{q + r - 2p}{q - p}$ • 1½ Marks for substituting in $S_n$.",
          },
        },
        {
          id: "2023-alg-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी (वारंवारता बहुभुज)",
            semi: "Ch. 6 • Statistics (Frequency Polygon)",
            en: "Ch. 6 • Statistics (Frequency Polygon)",
          },
          type: "solve",
          prompt: {
            mr: "खालील सामग्री दर्शविणारा वारंवारता बहुभुज काढा :",
            semi: "दिलेल्या सामग्रीवरून **Frequency Polygon** काढा :",
            en: "Show the following data by a frequency polygon :",
          },
          table: {
            headers: [
              { mr: "वीज बिले (₹)", semi: "Electricity bill (₹)", en: "Electricity bill (₹)" },
              { mr: "कुटुंबे", semi: "Families", en: "Families" },
            ],
            rows: [
              ["200 - 400", "240"],
              ["400 - 600", "300"],
              ["600 - 800", "450"],
              ["800 - 1000", "350"],
              ["1000 - 1200", "160"],
            ],
          },
          solutionTable: {
            headers: [
              { mr: "वीज बिले (₹)", semi: "Class", en: "Electricity bill (₹)" },
              { mr: "वर्गमध्य ($x$)", semi: "Class mark ($x$)", en: "Class mark ($x$)" },
              { mr: "कुटुंबे ($y$)", semi: "Families ($y$)", en: "Families ($y$)" },
              { mr: "निर्देशांक $(x, y)$", semi: "Coordinates $(x, y)$", en: "Coordinates $(x, y)$" },
            ],
            rows: [
              ["0 - 200", "100", "0", "(100, 0)"],
              ["200 - 400", "300", "240", "(300, 240)"],
              ["400 - 600", "500", "300", "(500, 300)"],
              ["600 - 800", "700", "450", "(700, 450)"],
              ["800 - 1000", "900", "350", "(900, 350)"],
              ["1000 - 1200", "1100", "160", "(1100, 160)"],
              ["1200 - 1400", "1300", "0", "(1300, 0)"],
            ],
          },
          solutionDiagram: "2023-alg-q4-2-polygon-sol",
          solutionSteps: [
            {
              mr: "दिलेल्या वर्गांच्या आधीचा वर्ग `0 - 200` (वारंवारता $0$) व नंतरचा वर्ग `1200 - 1400` (वारंवारता $0$) घेऊन वर्गमध्य व निर्देशांकांची सारणी तयार करा.",
              semi: "Take preceding class `0-200` and succeeding class `1200-1400` with frequency $0$ to close the polygon on X-axis.",
              en: "Include a preceding class `0 - 200` and a succeeding class `1200 - 1400` each with frequency $0$, then compute class marks and coordinates.",
            },
            {
              mr: "आलेख कागदावर प्रमाण: X-अक्षावर $1\\text{ सेमी} = 200$ रुपये व Y-अक्षावर $1\\text{ सेमी} = 50$ कुटुंबे घेऊन $(100,0)$ ते $(1300,0)$ सर्व बिंदू जोडून वारंवारता बहुभुज काढा (X-अक्षावर $0$ ते $100$ दरम्यान संक्षेप चिन्ह/क्रेझ दाखवा).",
              semi: "Scale: X-axis $1\\text{ cm} = ₹\\ 200$, Y-axis $1\\text{ cm} = 50$ families. सर्व बिंदू रेषाखंडांनी जोडून Frequency Polygon काढा.",
              en: "Take scale: X-axis $1\\text{ cm} = ₹\\ 200$, Y-axis $1\\text{ cm} = 50$ families (with a kink mark between $0$ and $100$ on X-axis). Plot all $7$ points and join them in order with straight lines.",
            },
          ],
          finalAnswer: {
            mr: "बिंदू: `(100,0), (300,240), (500,300), (700,450), (900,350), (1100,160), (1300,0)`",
            semi: "Points: `(100,0), (300,240), (500,300), (700,450), (900,350), (1100,160), (1300,0)`",
            en: "Plotted polygon vertices: `(100,0), (300,240), (500,300), (700,450), (900,350), (1100,160), (1300,0)`.",
          },
          markingScheme: {
            mr: "वर्गमध्य व निर्देशांक सारणी: **१½ गुण** • अक्ष, प्रमाण व क्रेझ चिन्ह: **१ गुण** • अचूक बिंदू स्थापना व बहुभुज: **१½ गुण**.",
            semi: "Table: **1½ Marks** • Axes & scale: **1 Mark** • Plotting polygon: **1½ Marks**.",
            en: "1½ Marks for class mark & coordinates table • 1 Mark for axes, scale & kink mark • 1½ Marks for accurate plotting.",
          },
        },
        {
          id: "2023-alg-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे (HOTS)",
            semi: "Ch. 2 • Quadratic Equations (HOTS)",
            en: "Ch. 2 • Quadratic Equations (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "पाच क्रमागत नैसर्गिक संख्यांच्या वर्गांची बेरीज $1455$ आहे, तर त्या संख्या शोधा.",
            semi: "पाच consecutive natural numbers च्या squares ची बेरीज $1455$ आहे, तर त्या संख्या शोधा.",
            en: "The sum of the squares of five consecutive natural numbers is $1455$. Find the numbers.",
          },
          answerChecks: [
            { label: { mr: "सर्वात लहान संख्या", semi: "Smallest number", en: "Smallest number" }, accepted: ["15"] },
            { label: { mr: "सर्वात मोठी संख्या", semi: "Largest number", en: "Largest number" }, accepted: ["19"] },
          ],
          solutionSteps: [
            {
              mr: "समजा त्या पाच क्रमागत नैसर्गिक संख्या $(x - 2),\\ (x - 1),\\ x,\\ (x + 1)$ आणि $(x + 2)$ आहेत ($x \\ge 3$).",
              semi: "Let the 5 consecutive natural numbers be $(x - 2),\\ (x - 1),\\ x,\\ (x + 1),\\ (x + 2)$.",
              en: "Let the five consecutive natural numbers be $(x - 2),\\ (x - 1),\\ x,\\ (x + 1)$ and $(x + 2)$.",
            },
            {
              mr: "दिलेल्या अटीनुसार त्यांच्या वर्गांची बेरीज $= 1455$:\n$$(x - 2)^2 + (x - 1)^2 + x^2 + (x + 1)^2 + (x + 2)^2 = 1455$$",
              semi: "$$(x - 2)^2 + (x - 1)^2 + x^2 + (x + 1)^2 + (x + 2)^2 = 1455$$",
              en: "By the given condition:\n$$(x - 2)^2 + (x - 1)^2 + x^2 + (x + 1)^2 + (x + 2)^2 = 1455$$",
            },
            {
              mr: "विस्तार करून बेरीज केल्यास:\n$$(x^2 - 4x + 4) + (x^2 - 2x + 1) + x^2 + (x^2 + 2x + 1) + (x^2 + 4x + 4) = 1455$$\n$$5x^2 + 10 = 1455 \\implies 5x^2 = 1445 \\implies x^2 = 289 \\implies x = \\pm 17$$",
              semi: "$$5x^2 + 10 = 1455 \\implies 5x^2 = 1445 \\implies x^2 = 289 \\implies x = \\pm 17$$",
              en: "Expanding and combining like terms ($-4x+4x = 0$, $-2x+2x = 0$):\n$$5x^2 + 10 = 1455 \\implies 5x^2 = 1445 \\implies x^2 = 289 \\implies x = \\pm 17$$",
            },
            {
              mr: "नैसर्गिक संख्या असल्याने $x \\neq -17$, म्हणून $x = 17$.\nत्यामुळे त्या संख्या $17-2, 17-1, 17, 17+1, 17+2$ म्हणजेच **$15, 16, 17, 18, 19$** आहेत.",
              semi: "Natural number असल्याने $x = 17$. म्हणून संख्या **$15, 16, 17, 18, 19$**.",
              en: "Since natural numbers are positive, $x = 17$. Hence the numbers are $17-2, 17-1, 17, 17+1, 17+2$, i.e., **$15, 16, 17, 18, 19$**.",
            },
          ],
          finalAnswer: {
            mr: "पाच क्रमागत नैसर्गिक संख्या: **$15,\\ 16,\\ 17,\\ 18,\\ 19$**",
            semi: "Numbers: **$15,\\ 16,\\ 17,\\ 18,\\ 19$**",
            en: "The five consecutive natural numbers are **$15,\\ 16,\\ 17,\\ 18,\\ 19$**.",
          },
          markingScheme: {
            mr: "५ संख्या मानणे व समीकरण: **१ गुण** • $5x^2 + 10 = 1455$: **१½ गुण** • $x = 17$ व पाचही संख्या: **१½ गुण**.",
            semi: "Assuming numbers & equation: **1 Mark** • $5x^2 = 1445$: **1½ Marks** • Numbers $15..19$: **1½ Marks**.",
            en: "1 Mark for variable assumption & equation • 1½ Marks for $5x^2 + 10 = 1455$ • 1½ Marks for $x=17$ & five numbers.",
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
        mr: "२ पैकी कोणताही १ उपप्रश्न (३ गुण • सर्जनशील प्रश्न)",
        semi: "2 पैकी 1 उपप्रश्न (3 Marks • Creative Question)",
        en: "Attempt any 1 out of 2 subquestions (3 Marks)",
      },
      totalMarks: 3,
      attemptRule: "Any 1 of 2",
      questions: [
        {
          id: "2023-alg-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणांचा आलेख",
            semi: "Ch. 1 • Graph of Linear Equation",
            en: "Ch. 1 • Graph of Linear Equation",
          },
          type: "solve",
          prompt: {
            mr: "$x + 2y = 4$ या समीकरणाचा आलेख काढा व ही रेषा X-अक्षाला आणि Y-अक्षाला छेदल्यामुळे तयार होणाऱ्या त्रिकोणाचे क्षेत्रफळ काढा.",
            semi: "$x + 2y = 4$ चा graph काढा आणि ही line X-axis व Y-axis ला छेदल्यामुळे तयार होणाऱ्या triangle चे area काढा.",
            en: "Draw the graph of the equation $x + 2y = 4$. Find the area of the triangle formed by the line intersecting to X-axis and Y-axis.",
          },
          answerChecks: [
            {
              label: { mr: "त्रिकोणाचे क्षेत्रफळ (चौ. एकक)", semi: "Area of triangle (sq. units)", en: "Area of triangle (sq. units)" },
              accepted: ["4", "4 sq. units", "4 sq. unit", "4 चौ. एकक"],
            },
          ],
          solutionTable: {
            headers: [
              { mr: "$x = 4 - 2y$", semi: "$x$", en: "$x$" },
              { mr: "$y$", semi: "$y$", en: "$y$" },
              { mr: "$(x, y)$", semi: "$(x, y)$", en: "$(x, y)$" },
            ],
            rows: [
              ["4", "0", "(4, 0)"],
              ["2", "1", "(2, 1)"],
              ["0", "2", "(0, 2)"],
            ],
          },
          solutionDiagram: "2023-alg-q5-1-graph-sol",
          solutionSteps: [
            {
              mr: "$x + 2y = 4 \\implies x = 4 - 2y$. तीन क्रमित जोड्या $(4, 0),\\ (2, 1),\\ (0, 2)$ घेऊन आलेख काढल्यास रेषा X-अक्षाला $A(4, 0)$ व Y-अक्षाला $B(0, 2)$ बिंदूत छेदते.",
              semi: "Plot $(4,0), (2,1), (0,2)$. Line cuts X-axis at $A(4,0)$ and Y-axis at $B(0,2)$.",
              en: "Rewriting $x = 4 - 2y$, we plot $(4, 0)$, $(2, 1)$, $(0, 2)$. The line meets the X-axis at $A(4, 0)$ and Y-axis at $B(0, 2)$.",
            },
            {
              mr: "तयार होणारा $\\triangle AOB$ काटकोन त्रिकोण असून पाया $OA = 4$ एकक व उंची $OB = 2$ एकक आहे:\n$$A(\\triangle AOB) = \\frac{1}{2} \\times \\text{पाया} \\times \\text{उंची} = \\frac{1}{2} \\times 4 \\times 2 = 4\\ \\text{चौ. एकक}$$",
              semi: "$$\\text{Area}(\\triangle AOB) = \\frac{1}{2} \\times OA \\times OB = \\frac{1}{2} \\times 4 \\times 2 = 4\\ \\text{sq. units}$$",
              en: "In right $\\triangle AOB$, base $OA = 4$ units and height $OB = 2$ units:\n$$\\text{Area}(\\triangle AOB) = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times 4 \\times 2 = 4\\ \\text{sq. units}$$",
            },
          ],
          finalAnswer: {
            mr: "तयार होणाऱ्या त्रिकोणाचे क्षेत्रफळ $= \\mathbf{4\\ \\text{चौ. एकक}}$",
            semi: "Area of triangle $= \\mathbf{4\\ \\text{sq. units}}$",
            en: "Area of the triangle formed is **$4\\ \\text{sq. units}$**.",
          },
          markingScheme: {
            mr: "निर्देशांक सारणी: **१ गुण** • अचूक आलेख व रेषा: **१ गुण** • क्षेत्रफळ $= 4$ चौ. एकक: **१ गुण**.",
            semi: "Points table: **1 Mark** • Graph: **1 Mark** • Area $= 4$ sq. units: **1 Mark**.",
            en: "1 Mark for coordinate table • 1 Mark for graph • 1 Mark for Area $= 4\\ \\text{sq. units}$.",
          },
        },
        {
          id: "2023-alg-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • सांख्यिकी (वृत्तालेख)",
            semi: "Ch. 6 • Statistics (Pie Diagram)",
            en: "Ch. 6 • Statistics (Pie Diagram)",
          },
          type: "solve",
          prompt: {
            mr: "एका सर्वेक्षणावरून असे लक्षात आले, की शहरातील $180$ लोकांपैकी $70$ पिझ्झा खाणारे, $60$ बर्गर खाणारे आणि $50$ चिप्स् खाणारे आहेत, तर वरील माहितीवरून वृत्तालेख काढा.",
            semi: "$180$ लोकांच्या सर्वेक्षणात $70$ जण पिझ्झा, $60$ जण बर्गर आणि $50$ जण चिप्स खातात, तर या माहितीवरून **Pie Diagram** काढा.",
            en: "A survey was conducted for $180$ people in a city. $70$ ate Pizza, $60$ ate burgers and $50$ ate chips. Draw a pie diagram for the given information.",
          },
          answerChecks: [
            { label: { mr: "पिझ्झा केंद्रीय कोन (°)", semi: "Pizza angle (°)", en: "Pizza central angle (°)" }, accepted: ["140", "140°"] },
            { label: { mr: "बर्गर केंद्रीय कोन (°)", semi: "Burgers angle (°)", en: "Burgers central angle (°)" }, accepted: ["120", "120°"] },
            { label: { mr: "चिप्स् केंद्रीय कोन (°)", semi: "Chips angle (°)", en: "Chips central angle (°)" }, accepted: ["100", "100°"] },
          ],
          solutionTable: {
            headers: [
              { mr: "खाद्यपदार्थ", semi: "Food Item", en: "Food Item" },
              { mr: "लोकांची संख्या", semi: "No. of People", en: "Number of People" },
              { mr: "केंद्रीय कोन ($\\theta$)", semi: "Central Angle ($\\theta$)", en: "Central Angle ($\\theta$)" },
            ],
            rows: [
              [{ mr: "पिझ्झा (Pizza)", semi: "Pizza", en: "Pizza" }, "70", "$\\frac{70}{180} \\times 360^\\circ = 140^\\circ$"],
              [{ mr: "बर्गर (Burgers)", semi: "Burgers", en: "Burgers" }, "60", "$\\frac{60}{180} \\times 360^\\circ = 120^\\circ$"],
              [{ mr: "चिप्स् (Chips)", semi: "Chips", en: "Chips" }, "50", "$\\frac{50}{180} \\times 360^\\circ = 100^\\circ$"],
              [{ mr: "**एकूण**", semi: "**Total**", en: "**Total**" }, "**180**", "**360°**"],
            ],
          },
          solutionDiagram: "2023-alg-q5-2-pie-sol",
          solutionSteps: [
            {
              mr: "केंद्रीय कोन $= \\dfrac{\\text{घटकांची संख्या}}{\\text{एकूण संख्या}} \\times 360^\\circ$ वापरून प्रत्येक घटकाचा केंद्रीय कोन काढा.",
              semi: "Compute central angles using $\\dfrac{\\text{Count}}{180} \\times 360^\\circ$.",
              en: "Calculate each central angle using $\\theta = \\dfrac{\\text{Number of people}}{180} \\times 360^\\circ$.",
            },
            {
              mr: "कोनमापकाच्या साहाय्याने वर्तुळात अनुक्रमे $140^\\circ$ (पिझ्झा), $120^\\circ$ (बर्गर) व $100^\\circ$ (चिप्स्) या मापांचे पाकळ्या/त्रिज्याखंड काढा.",
              semi: "वर्तुळात कोनमापकाने $140^\\circ, 120^\\circ, 100^\\circ$ चे sectors दाखवून Pie diagram पूर्ण करा.",
              en: "Draw a circle and mark central angles $140^\\circ$ (Pizza), $120^\\circ$ (Burgers), and $100^\\circ$ (Chips) using a protractor.",
            },
          ],
          finalAnswer: {
            mr: "केंद्रीय कोन: पिझ्झा $= \\mathbf{140^\\circ}$, बर्गर $= \\mathbf{120^\\circ}$, चिप्स् $= \\mathbf{100^\\circ}$",
            semi: "Central angles: Pizza $140^\\circ$, Burgers $120^\\circ$, Chips $100^\\circ$",
            en: "Central angles: Pizza **$140^\\circ$**, Burgers **$120^\\circ$**, Chips **$100^\\circ$**.",
          },
          markingScheme: {
            mr: "तिन्ही केंद्रीय कोन सारणी: **१½ गुण** • अचूक वृत्तालेख व नावे: **१½ गुण**.",
            semi: "Central angle table: **1½ Marks** • Pie diagram: **1½ Marks**.",
            en: "1½ Marks for central angle table • 1½ Marks for pie diagram with labels.",
          },
        },
      ],
    },
  ],
};
