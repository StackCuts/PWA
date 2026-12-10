import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2022_ALGEBRA: PyqPaper = {
  id: "2022-march-algebra",
  year: 2022,
  session: {
    mr: "मार्च २०२२",
    semi: "March 2022",
    en: "March 2022",
  },
  examDate: "24 March 2022",
  subject: "algebra",
  paperCode: "Code (71) • Board Set 1 (24 Mar 2022)",
  durationMinutes: 135,
  maxMarks: 40,
  highlights: {
    mr: "मार्च २०२२ Set 1 (COVID वर्ष • २ तास १५ मिनिटे) • ४० गुण, निश्चयक, पत्ते संभाव्यता व आलेख",
    semi: "March 2022 Set 1 (2h 15m Pandemic Pattern) • 40 Marks, Determinant, Cards & Graph",
    en: "March 2022 Board Set 1 (2h 15m) • 40 Marks, Determinant, Cards Probability & Graph",
  },
  boardNotes: [
    {
      mr: "(i) सर्व प्रश्न सोडविणे आवश्यक आहे. गणकयंत्राचा वापर करता येणार नाही.",
      semi: "(i) All questions are compulsory. Use of a calculator is not allowed.",
      en: "(i) All questions are compulsory. Use of a calculator is not allowed.",
    },
    {
      mr: "(ii) प्रश्नाच्या उजवीकडे दिलेल्या संख्या पूर्ण गुण दर्शवितात.",
      semi: "(ii) The numbers to the right of the questions indicate full marks.",
      en: "(ii) The numbers to the right of the questions indicate full marks.",
    },
    {
      mr: "(iii) प्रत्येक बहुपर्यायी प्रश्नाच्या उत्तराचे [प्रश्न क्र. 1(A)] मूल्यमापन केवळ प्रथम प्रयत्नातील पर्याय ग्राह्य धरून केले जाईल.",
      semi: "(iii) For MCQs [Q. No. 1(A)], only the first attempt will be evaluated and given credit.",
      en: "(iii) In case of MCQs [Q. No. 1(A)], only the first attempt will be evaluated and given credit.",
    },
    {
      mr: "(iv) २०२२ COVID विशेष सवलत: परीक्षेचा कालावधी २ तास १५ मिनिटे होता व प्र. ४ (अर्थनियोजन) तसेच प्र. ६ (सांख्यिकी) कमी केलेल्या अभ्यासक्रमामुळे विचारले नव्हते.",
      semi: "(iv) 2022 Pandemic Note: Exam duration was 2h 15m, and Ch. 4 (Financial Planning) & Ch. 6 (Statistics) were omitted under reduced syllabus.",
      en: "(iv) 2022 Pandemic Note: Official exam duration was 2h 15m, with Ch. 4 (Financial Planning) and Ch. 6 (Statistics) excluded under reduced syllabus.",
    },
  ],
  sections: [
    {
      id: "q1a",
      shortNav: "Q.1(A)",
      title: {
        mr: "१. (A) पुढील प्रत्येक उपप्रश्नासाठी चार पर्यायी उत्तरे दिली आहेत. त्यांपैकी अचूक उत्तराचा पर्याय निवडून त्याचे वर्णाक्षर लिहा :",
        semi: "1. (A) अचूक पर्याय निवडून वर्णाक्षर लिहा (Choose the correct alternative) :",
        en: "1. (A) Four alternative answers are given for every subquestion. Choose the correct alternative and write its alphabet :",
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
          id: "2022-alg-1a-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "mcq",
          prompt: {
            mr: "खालीलपैकी कोणते वर्गसमीकरण आहे?",
            semi: "खालीलपैकी कोणते equation quadratic आहे?",
            en: "Which one is the quadratic equation?",
          },
          options: [
            { label: "A", text: { mr: "$\\dfrac{5}{x} - 3 = x^2$", semi: "$\\dfrac{5}{x} - 3 = x^2$", en: "$\\dfrac{5}{x} - 3 = x^2$" } },
            { label: "B", text: { mr: "$x(x + 5) = 2$", semi: "$x(x + 5) = 2$", en: "$x(x + 5) = 2$" } },
            { label: "C", text: { mr: "$n - 1 = 2n$", semi: "$n - 1 = 2n$", en: "$n - 1 = 2n$" } },
            { label: "D", text: { mr: "$\\dfrac{1}{x^2}(x + 2) = x$", semi: "$\\dfrac{1}{x^2}(x + 2) = x$", en: "$\\dfrac{1}{x^2}(x + 2) = x$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "पर्याय (B): $x(x + 5) = 2 \\implies x^2 + 5x - 2 = 0$, येथे एका चलातील कमाल घातांक $2$ आहे म्हणून हे **वर्गसमीकरण आहे**.",
              semi: "Option (B) expands to $x^2 + 5x - 2 = 0$ (कोटी $2$). बाकी पर्याय घन किंवा रेषीय आहेत.",
              en: "Option (B): $x(x + 5) = 2 \\implies x^2 + 5x - 2 = 0$, which is in $ax^2 + bx + c = 0$ form ($a \\neq 0$). Other options give degree $3$ or $1$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $x(x + 5) = 2$**",
            semi: "पर्याय **(B) $x(x + 5) = 2$**",
            en: "Option **(B) $x(x + 5) = 2$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
          },
        },
        {
          id: "2022-alg-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "mcq",
          prompt: {
            mr: "ज्याचे पहिले पद $-2$ आहे आणि सामान्य फरक ही $-2$ आहे, अशा अंकगणिती श्रेढीतील पहिली चार पदे $\\underline{\\qquad}$ आहेत.",
            semi: "$a = -2$ व $d = -2$ असलेल्या A.P. ची पहिली चार पदे $\\underline{\\qquad}$ आहेत.",
            en: "First four terms of an A.P. are $\\underline{\\qquad}$, whose first term is $-2$ and the common difference is $-2$.",
          },
          options: [
            { label: "A", text: { mr: "$-2, 0, 2, 4$", semi: "$-2, 0, 2, 4$", en: "$-2, 0, 2, 4$" } },
            { label: "B", text: { mr: "$-2, 4, -8, 16$", semi: "$-2, 4, -8, 16$", en: "$-2, 4, -8, 16$" } },
            { label: "C", text: { mr: "$-2, -4, -6, -8$", semi: "$-2, -4, -6, -8$", en: "$-2, -4, -6, -8$" } },
            { label: "D", text: { mr: "$-2, -4, -8, -16$", semi: "$-2, -4, -8, -16$", en: "$-2, -4, -8, -16$" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "$t_1 = -2$, $t_2 = -2 + (-2) = -4$, $t_3 = -4 + (-2) = -6$, $t_4 = -6 + (-2) = -8$.",
              semi: "$t_1 = -2, t_2 = -4, t_3 = -6, t_4 = -8$.",
              en: "$t_1 = -2$, $t_2 = -2 + (-2) = -4$, $t_3 = -4 + (-2) = -6$, $t_4 = -6 + (-2) = -8$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $-2, -4, -6, -8$**",
            semi: "पर्याय **(C) $-2, -4, -6, -8$**",
            en: "Option **(C) $-2, -4, -6, -8$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(C)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(C)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(C)**.",
          },
        },
        {
          id: "2022-alg-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • क्रेमरची पद्धत",
            semi: "Ch. 1 • Cramer's Rule",
            en: "Ch. 1 • Cramer's Rule",
          },
          type: "mcq",
          prompt: {
            mr: "$x$ व $y$ चले असलेल्या एकसामयिक समीकरणासाठी जर $D_x = 49,\\ D_y = -63$ व $D = 7$, तर $y$ किती?",
            semi: "जर $D_x = 49,\\ D_y = -63,\\ D = 7$ असेल, तर $y =$ किती?",
            en: "For simultaneous equations in variables $x$ and $y$, if $D_x = 49,\\ D_y = -63,\\ D = 7$, then what is the value of $y$?",
          },
          options: [
            { label: "A", text: { mr: "$9$", semi: "$9$", en: "$9$" } },
            { label: "B", text: { mr: "$7$", semi: "$7$", en: "$7$" } },
            { label: "C", text: { mr: "$-7$", semi: "$-7$", en: "$-7$" } },
            { label: "D", text: { mr: "$-9$", semi: "$-9$", en: "$-9$" } },
          ],
          correctOption: "D",
          solutionSteps: [
            {
              mr: "क्रेमरच्या नियमानुसार: $y = \\dfrac{D_y}{D} = \\dfrac{-63}{7} = -9$.",
              semi: "$$y = \\frac{D_y}{D} = \\frac{-63}{7} = -9$$",
              en: "By Cramer's rule: $y = \\dfrac{D_y}{D} = \\dfrac{-63}{7} = -9$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(D) $-9$**",
            semi: "पर्याय **(D) $-9$**",
            en: "Option **(D) $-9$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(D)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(D)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(D)**.",
          },
        },
        {
          id: "2022-alg-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "mcq",
          prompt: {
            mr: "खालील पर्यायांपैकी कोणती संख्या संभाव्यता असू शकणार नाही?",
            semi: "खालीलपैकी कोणती संख्या probability असू शकत नाही?",
            en: "Which number cannot represent a probability?",
          },
          options: [
            { label: "A", text: { mr: "$\\dfrac{2}{3}$", semi: "$\\dfrac{2}{3}$", en: "$\\dfrac{2}{3}$" } },
            { label: "B", text: { mr: "$1.5$", semi: "$1.5$", en: "$1.5$" } },
            { label: "C", text: { mr: "$15\\%$", semi: "$15\\%$", en: "$15\\%$" } },
            { label: "D", text: { mr: "$0.7$", semi: "$0.7$", en: "$0.7$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "कोणत्याही घटनेची संभाव्यता नेहमी $0$ ते $1$ (किंवा $0\\%$ ते $100\\%$) दरम्यान असते.\nयेथे $1.5 > 1$ असल्याने **$1.5$** संभाव्यता असू शकत नाही.",
              semi: "Probability नेहमी $0 \\le P(E) \\le 1$ असते. येथे $1.5 > 1$ असल्याने **$1.5$** संभाव्यता नाही.",
              en: "Probability always satisfies $0 \\le P(E) \\le 1$. Since $1.5 > 1$, **$1.5$** cannot represent a probability.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $1.5$** *(मराठी बोर्ड छापील प्रतित पर्याय A क्रमांकावर आहे)*",
            semi: "पर्याय **(B) $1.5$**",
            en: "Option **(B) $1.5$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **$1.5$** ओळखल्यास **१ गुण**.",
            semi: "अचूक उत्तर **$1.5$** साठी **1 Mark**.",
            en: "1 Mark for selecting **$1.5$**.",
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
          id: "2022-alg-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "$4x + 5y = 19$ चा आलेख काढण्यासाठी $x = 1$ असताना '$y$' ची किंमत किती?",
            semi: "$4x + 5y = 19$ चा graph काढण्यासाठी $x = 1$ असताना $y$ ची किंमत काढा.",
            en: "To draw a graph of $4x + 5y = 19$, find $y$ when $x = 1$.",
          },
          answerChecks: [
            { label: { mr: "$y =$", semi: "$y =$", en: "$y =$" }, accepted: ["3"] },
          ],
          solutionSteps: [
            {
              mr: "$4x + 5y = 19$ मध्ये $x = 1$ ठेवून:\n$$4(1) + 5y = 19 \\implies 5y = 19 - 4 = 15 \\implies y = 3$$",
              semi: "$$4(1) + 5y = 19 \\implies 5y = 15 \\implies y = 3$$",
              en: "Substituting $x = 1$ in $4x + 5y = 19$:\n$$4(1) + 5y = 19 \\implies 5y = 15 \\implies y = 3$$",
            },
          ],
          finalAnswer: {
            mr: "$y = \\mathbf{3}$",
            semi: "$y = \\mathbf{3}$",
            en: "$y = \\mathbf{3}$",
          },
          markingScheme: {
            mr: "$x = 1$ ठेवणे: **½ गुण** • उत्तर $y = 3$: **½ गुण**.",
            semi: "Substitution: **½ Mark** • $y = 3$: **½ Mark**.",
            en: "½ Mark for substituting $x = 1$ • ½ Mark for $y = 3$.",
          },
        },
        {
          id: "2022-alg-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "solve",
          prompt: {
            mr: "$2m^2 - 5m = 0$ या वर्गसमीकरणाचे मूळ $2$ आहे किंवा नाही ते ठरवा.",
            semi: "$2$ हे $2m^2 - 5m = 0$ चे root आहे की नाही ते ठरवा.",
            en: "Determine whether $2$ is a root of quadratic equation $2m^2 - 5m = 0$.",
          },
          solutionSteps: [
            {
              mr: "दिलेल्या समीकरणात $m = 2$ ठेवू:\n$$\\text{डावी बाजू} = 2(2)^2 - 5(2) = 2(4) - 10 = 8 - 10 = -2 \\neq 0\\ (\\text{उजवी बाजू})$$",
              semi: "Put $m = 2$ in LHS: $2(2)^2 - 5(2) = 8 - 10 = -2 \\neq 0$.",
              en: "Substituting $m = 2$ in L.H.S.:\n$$2(2)^2 - 5(2) = 8 - 10 = -2 \\neq \\text{R.H.S. }(0)$$",
            },
            {
              mr: "म्हणून $2$ हे दिलेल्या वर्गसमीकरणाचे मूळ **नाही**.",
              semi: "म्हणून $2$ हे root **नाही**.",
              en: "Therefore, $2$ is **not a root** of $2m^2 - 5m = 0$.",
            },
          ],
          finalAnswer: {
            mr: "$2$ हे वर्गसमीकरणाचे मूळ **नाही** (डावी बाजू $= -2 \\neq 0$).",
            semi: "**No**, $2$ is **not a root** (LHS $= -2 \\neq 0$).",
            en: "$2$ is **not a root** of the given quadratic equation.",
          },
          markingScheme: {
            mr: "$m=2$ ठेवून किंमत $-2$ काढणे: **½ गुण** • मूळ नाही हा निष्कर्ष: **½ गुण**.",
            semi: "LHS $= -2$: **½ Mark** • Conclusion: **½ Mark**.",
            en: "½ Mark for computing L.H.S. $= -2$ • ½ Mark for stating $2$ is not a root.",
          },
        },
        {
          id: "2022-alg-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "solve",
          prompt: {
            mr: "जर अंकगणिती श्रेढीत पहिले पद $6$ आहे व सामान्य फरक $-3$ आहे, तर तिचे दुसरे व तिसरे पद लिहा.",
            semi: "पहिल्या पदाची किंमत $a = 6$ व सामान्य फरक $d = -3$ असल्यास A.P. चे दुसरे व तिसरे पद लिहा.",
            en: "Write second and third term of an A.P. whose first term is $6$ and common difference is $-3$.",
          },
          answerChecks: [
            { label: { mr: "$t_2 =$", semi: "$t_2 =$", en: "$t_2 =$" }, accepted: ["3"] },
            { label: { mr: "$t_3 =$", semi: "$t_3 =$", en: "$t_3 =$" }, accepted: ["0"] },
          ],
          solutionSteps: [
            {
              mr: "येथे $t_1 = a = 6$ आणि $d = -3$.\n$$t_2 = t_1 + d = 6 + (-3) = 3$$\n$$t_3 = t_2 + d = 3 + (-3) = 0$$",
              semi: "$t_2 = 6 + (-3) = 3$, $t_3 = 3 + (-3) = 0$.",
              en: "Here $t_1 = a = 6$ and $d = -3$:\n$$t_2 = 6 + (-3) = 3, \\qquad t_3 = 3 + (-3) = 0$$",
            },
          ],
          finalAnswer: {
            mr: "दुसरे पद $t_2 = \\mathbf{3}$ आणि तिसरे पद $t_3 = \\mathbf{0}$",
            semi: "$t_2 = \\mathbf{3}$ and $t_3 = \\mathbf{0}$",
            en: "Second term $= \\mathbf{3}$ and third term $= \\mathbf{0}$.",
          },
          markingScheme: {
            mr: "$t_2 = 3$: **½ गुण** • $t_3 = 0$: **½ गुण**.",
            semi: "$t_2 = 3$: **½ Mark** • $t_3 = 0$: **½ Mark**.",
            en: "½ Mark for $t_2 = 3$ • ½ Mark for $t_3 = 0$.",
          },
        },
        {
          id: "2022-alg-1b-4",
          label: "(iv)",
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
              mr: "दोन नाणी एकाच वेळी फेकली असता मिळणारा नमुना अवकाश:\n$$S = \\{\\text{HH},\\ \\text{HT},\\ \\text{TH},\\ \\text{TT}\\}, \\quad n(S) = 4$$",
              semi: "$$S = \\{\\text{HH},\\ \\text{HT},\\ \\text{TH},\\ \\text{TT}\\}$$",
              en: "Sample space for tossing two coins simultaneously:\n$$S = \\{\\text{HH},\\ \\text{HT},\\ \\text{TH},\\ \\text{TT}\\}$$",
            },
          ],
          finalAnswer: {
            mr: "$S = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$",
            semi: "$S = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$",
            en: "$S = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$",
          },
          markingScheme: {
            mr: "चारही अचूक घटक संचात लिहिल्यास **१ गुण**.",
            semi: "अचूक $S$ लिहिल्यास **1 Mark**.",
            en: "1 Mark for writing all 4 outcomes in set notation.",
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
          id: "2022-alg-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • निश्चयक",
            semi: "Ch. 1 • Determinant",
            en: "Ch. 1 • Determinant",
          },
          type: "activity",
          prompt: {
            mr: "निश्चयकाची किंमत काढण्यासाठी खालील कृती पूर्ण करून लिहा :",
            semi: "निश्चयकाची (Determinant) किंमत काढण्यासाठी खालील कृती पूर्ण करा :",
            en: "Complete the activity to find the value of the determinant :",
          },
          activityLines: [
            {
              template: {
                mr: "$\\begin{vmatrix} 2\\sqrt{3} & 9 \\\\ 2 & 3\\sqrt{3} \\end{vmatrix} = 2\\sqrt{3} \\times$ [[box:0]] $-\\ 9 \\times$ [[box:1]]",
                semi: "$\\begin{vmatrix} 2\\sqrt{3} & 9 \\\\ 2 & 3\\sqrt{3} \\end{vmatrix} = 2\\sqrt{3} \\times$ [[box:0]] $-\\ 9 \\times$ [[box:1]]",
                en: "$\\begin{vmatrix} 2\\sqrt{3} & 9 \\\\ 2 & 3\\sqrt{3} \\end{vmatrix} = 2\\sqrt{3} \\times$ [[box:0]] $-\\ 9 \\times$ [[box:1]]",
              },
            },
            {
              template: {
                mr: "$=$ [[box:2]] $-\\ 18$",
                semi: "$=$ [[box:2]] $-\\ 18$",
                en: "$=$ [[box:2]] $-\\ 18$",
              },
            },
            {
              template: {
                mr: "$=$ [[box:3]]",
                semi: "$=$ [[box:3]]",
                en: "$=$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$3\\sqrt{3}$", semi: "$3\\sqrt{3}$", en: "$3\\sqrt{3}$" },
            { mr: "2", semi: "2", en: "2" },
            { mr: "18", semi: "18", en: "18" },
            { mr: "0", semi: "0", en: "0" },
          ],
          activityBoxChoices: [
            [
              { mr: "$3\\sqrt{3}$", semi: "$3\\sqrt{3}$", en: "$3\\sqrt{3}$" },
              { mr: "$2\\sqrt{3}$", semi: "$2\\sqrt{3}$", en: "$2\\sqrt{3}$" },
              { mr: "9", semi: "9", en: "9" },
              { mr: "2", semi: "2", en: "2" },
            ],
            [
              { mr: "2", semi: "2", en: "2" },
              { mr: "9", semi: "9", en: "9" },
              { mr: "$3\\sqrt{3}$", semi: "$3\\sqrt{3}$", en: "$3\\sqrt{3}$" },
              { mr: "18", semi: "18", en: "18" },
            ],
            [
              { mr: "18", semi: "18", en: "18" },
              { mr: "6", semi: "6", en: "6" },
              { mr: "12", semi: "12", en: "12" },
              { mr: "27", semi: "27", en: "27" },
            ],
            [
              { mr: "0", semi: "0", en: "0" },
              { mr: "36", semi: "36", en: "36" },
              { mr: "1", semi: "1", en: "1" },
              { mr: "-18", semi: "-18", en: "-18" },
            ],
          ],
          solutionSteps: [
            {
              mr: "$(2\\sqrt{3} \\times 3\\sqrt{3}) - (9 \\times 2) = (6 \\times 3) - 18 = 18 - 18 = 0$.",
              semi: "$(2\\sqrt{3} \\times 3\\sqrt{3}) - 18 = 18 - 18 = 0$.",
              en: "$(2\\sqrt{3} \\times 3\\sqrt{3}) - (9 \\times 2) = 18 - 18 = 0$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `3√3`, `2`, `18`, `0`",
            semi: "Boxes: `3√3`, `2`, `18`, `0`",
            en: "Boxes: `3√3`, `2`, `18`, `0` (Determinant $= 0$)",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (४ $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct box: **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct box (4 × ½ = **2 Marks**).",
          },
        },
        {
          id: "2022-alg-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी",
            semi: "Ch. 3 • Arithmetic Progression",
            en: "Ch. 3 • Arithmetic Progression",
          },
          type: "activity",
          prompt: {
            mr: "खालील अंकगणिती श्रेढीचे $19$ वे पद काढण्यासाठी कृती पूर्ण करून लिहा :\n$$7,\\ 13,\\ 19,\\ 25,\\ \\ldots$$",
            semi: "दिलेल्या A.P. $7, 13, 19, 25, \\ldots$ चे $19$ वे पद ($t_{19}$) काढण्याची कृती पूर्ण करा :",
            en: "Complete the following activity to find the $19$th term of an A.P. $7, 13, 19, 25, \\ldots$ :",
          },
          activityLines: [
            {
              template: {
                mr: "दिलेली अंकगणिती श्रेढी: $7, 13, 19, 25, \\ldots$ येथे $a = 7;\\ t_{19} = ?$",
                semi: "Given A.P. : $7, 13, 19, 25, \\ldots$ Here $a = 7;\\ t_{19} = ?$",
                en: "Given A.P. : $7, 13, 19, 25, \\ldots$ Here first term $a = 7;\\ t_{19} = ?$",
              },
            },
            {
              template: {
                mr: "$t_n = a + ($ [[box:0]] $)d$  (सूत्र)",
                semi: "$t_n = a + ($ [[box:0]] $)d$  (Formula)",
                en: "$t_n = a + ($ [[box:0]] $)d$  (Formula)",
              },
            },
            {
              template: {
                mr: "$\\therefore t_{19} = 7 + (19 - 1)$ [[box:1]]",
                semi: "$\\therefore t_{19} = 7 + (19 - 1)$ [[box:1]]",
                en: "$\\therefore t_{19} = 7 + (19 - 1)$ [[box:1]]",
              },
            },
            {
              template: {
                mr: "$\\therefore t_{19} = 7 +$ [[box:2]]",
                semi: "$\\therefore t_{19} = 7 +$ [[box:2]]",
                en: "$\\therefore t_{19} = 7 +$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$\\therefore t_{19} =$ [[box:3]]",
                semi: "$\\therefore t_{19} =$ [[box:3]]",
                en: "$\\therefore t_{19} =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$n - 1$", semi: "$n - 1$", en: "$n - 1$" },
            { mr: "6", semi: "6", en: "6" },
            { mr: "108", semi: "108", en: "108" },
            { mr: "115", semi: "115", en: "115" },
          ],
          activityBoxChoices: [
            [
              { mr: "$n - 1$", semi: "$n - 1$", en: "$n - 1$" },
              { mr: "$n + 1$", semi: "$n + 1$", en: "$n + 1$" },
              { mr: "$n$", semi: "$n$", en: "$n$" },
              { mr: "$2n - 1$", semi: "$2n - 1$", en: "$2n - 1$" },
            ],
            [
              { mr: "6", semi: "6", en: "6" },
              { mr: "7", semi: "7", en: "7" },
              { mr: "13", semi: "13", en: "13" },
              { mr: "-6", semi: "-6", en: "-6" },
            ],
            [
              { mr: "108", semi: "108", en: "108" },
              { mr: "114", semi: "114", en: "114" },
              { mr: "96", semi: "96", en: "96" },
              { mr: "102", semi: "102", en: "102" },
            ],
            [
              { mr: "115", semi: "115", en: "115" },
              { mr: "121", semi: "121", en: "121" },
              { mr: "109", semi: "109", en: "109" },
              { mr: "118", semi: "118", en: "118" },
            ],
          ],
          solutionSteps: [
            {
              mr: "येथे $a = 7,\\ d = 13 - 7 = 6,\\ n = 19$.\n$$t_{19} = 7 + (19 - 1)(6) = 7 + 18 \\times 6 = 7 + 108 = 115$$",
              semi: "$a = 7, d = 6, n = 19 \\implies t_{19} = 7 + 108 = 115$.",
              en: "Here $a = 7,\\ d = 13 - 7 = 6,\\ n = 19$:\n$$t_{19} = 7 + 18(6) = 7 + 108 = 115$$",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `n - 1`, `6`, `108`, `115` ($t_{19} = 115$)",
            semi: "Boxes: `n - 1`, `6`, `108`, `115` ($t_{19} = 115$)",
            en: "Boxes: `n - 1`, `6`, `108`, `115` (so $t_{19} = 115$)",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (४ $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct box: **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct box (4 × ½ = **2 Marks**).",
          },
        },
        {
          id: "2022-alg-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "activity",
          prompt: {
            mr: "एक फासा टाकला असता वरच्या पृष्ठभागावर मूळ संख्या मिळणे (घटना $A$) या घटनेची संभाव्यता काढण्याची कृती पूर्ण करून लिहा :",
            semi: "एक फासा टाकला असता वरच्या पृष्ठभागावर prime number मिळण्याची संभाव्यता काढण्याची कृती पूर्ण करा :",
            en: "If one die is rolled, then find the probability of Event A (Number on the upper face is prime) by completing the activity :",
          },
          activityLines: [
            {
              template: {
                mr: "समजा नमुना अवकाश '$S$' आहे: $S = \\{1, 2, 3, 4, 5, 6\\} \\implies n(S) = 6$",
                semi: "Let '$S$' be the sample space: $S = \\{1, 2, 3, 4, 5, 6\\} \\implies n(S) = 6$",
                en: "Let '$S$' be the sample space: $S = \\{1, 2, 3, 4, 5, 6\\} \\implies n(S) = 6$",
              },
            },
            {
              template: {
                mr: "घटना $A$: वरच्या पृष्ठभागावर मूळ संख्या मिळणे. $A = \\{$ [[box:0]] $\\} \\implies n(A) = 3$",
                semi: "Event $A$: Prime number on upper face. $A = \\{$ [[box:0]] $\\} \\implies n(A) = 3$",
                en: "Event $A$: Prime number on upper face. $A = \\{$ [[box:0]] $\\} \\implies n(A) = 3$",
              },
            },
            {
              template: {
                mr: "$P(A) =$ [[frac:[[box:1]]|$n(S)$]]  (सूत्र)",
                semi: "$P(A) =$ [[frac:[[box:1]]|$n(S)$]]  (Formula)",
                en: "$P(A) =$ [[frac:[[box:1]]|$n(S)$]]  (Formula)",
              },
            },
            {
              template: {
                mr: "$\\therefore P(A) =$ [[frac:[[box:2]]|$6$]]",
                semi: "$\\therefore P(A) =$ [[frac:[[box:2]]|$6$]]",
                en: "$\\therefore P(A) =$ [[frac:[[box:2]]|$6$]]",
              },
            },
            {
              template: {
                mr: "$\\therefore P(A) =$ [[frac:$1$|[[box:3]]]]",
                semi: "$\\therefore P(A) =$ [[frac:$1$|[[box:3]]]]",
                en: "$\\therefore P(A) =$ [[frac:$1$|[[box:3]]]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "2, 3, 5", semi: "2, 3, 5", en: "2, 3, 5" },
            { mr: "$n(A)$", semi: "$n(A)$", en: "$n(A)$" },
            { mr: "3", semi: "3", en: "3" },
            { mr: "2", semi: "2", en: "2" },
          ],
          activityBoxChoices: [
            [
              { mr: "2, 3, 5", semi: "2, 3, 5", en: "2, 3, 5" },
              { mr: "1, 3, 5", semi: "1, 3, 5", en: "1, 3, 5" },
              { mr: "2, 4, 6", semi: "2, 4, 6", en: "2, 4, 6" },
              { mr: "3, 5", semi: "3, 5", en: "3, 5" },
            ],
            [
              { mr: "$n(A)$", semi: "$n(A)$", en: "$n(A)$" },
              { mr: "$n(S)$", semi: "$n(S)$", en: "$n(S)$" },
              { mr: "$P(S)$", semi: "$P(S)$", en: "$P(S)$" },
              { mr: "1", semi: "1", en: "1" },
            ],
            [
              { mr: "3", semi: "3", en: "3" },
              { mr: "2", semi: "2", en: "2" },
              { mr: "4", semi: "4", en: "4" },
              { mr: "1", semi: "1", en: "1" },
            ],
            [
              { mr: "2", semi: "2", en: "2" },
              { mr: "3", semi: "3", en: "3" },
              { mr: "6", semi: "6", en: "6" },
              { mr: "4", semi: "4", en: "4" },
            ],
          ],
          solutionSteps: [
            {
              mr: "१ ते ६ मधील मूळ संख्या $2, 3, 5$ आहेत ($n(A) = 3$). म्हणून $P(A) = \\frac{3}{6} = \\frac{1}{2}$.",
              semi: "Primes in $\{1..6\}$ are $\{2, 3, 5\}$, so $P(A) = \\frac{3}{6} = \\frac{1}{2}$.",
              en: "Prime numbers on a die are $2, 3, 5$ ($n(A) = 3$). Thus $P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{6} = \\frac{1}{2}$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `2, 3, 5`, `n(A)`, `3`, `2` ($P(A) = \\frac{1}{2}$)",
            semi: "Boxes: `2, 3, 5`, `n(A)`, `3`, `2`",
            en: "Boxes: `2, 3, 5`, `n(A)`, `3`, `2`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (४ $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct box: **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct box (4 × ½ = **2 Marks**).",
          },
        },
      ],
    },
    {
      id: "q2b",
      shortNav: "Q.2(B)",
      title: {
        mr: "२. (B) खालील कोणतेही चार उपप्रश्न सोडवा :",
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
          id: "2022-alg-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • क्रेमरची पद्धत",
            semi: "Ch. 1 • Cramer's Rule",
            en: "Ch. 1 • Cramer's Rule",
          },
          type: "solve",
          prompt: {
            mr: "खालील एकसामयिक समीकरणे क्रेमरच्या पद्धतीने सोडवण्यासाठी $D_x$ आणि $D_y$ च्या किमती काढा :\n$$3x + 5y = 26; \\quad x + 5y = 22$$",
            semi: "$3x + 5y = 26;\\ x + 5y = 22$ साठी $D_x$ आणि $D_y$ काढा.",
            en: "To solve the following simultaneous equations by Cramer's rule, find the values of $D_x$ and $D_y$ :\n$$3x + 5y = 26; \\quad x + 5y = 22$$",
          },
          answerChecks: [
            { label: { mr: "$D_x =$", semi: "$D_x =$", en: "$D_x =$" }, accepted: ["20"] },
            { label: { mr: "$D_y =$", semi: "$D_y =$", en: "$D_y =$" }, accepted: ["40"] },
          ],
          solutionSteps: [
            {
              mr: "येथे $a_1 = 3, b_1 = 5, c_1 = 26$ आणि $a_2 = 1, b_2 = 5, c_2 = 22$.",
              semi: "$a_1=3, b_1=5, c_1=26$; $a_2=1, b_2=5, c_2=22$.",
              en: "Here $a_1 = 3,\\ b_1 = 5,\\ c_1 = 26$ and $a_2 = 1,\\ b_2 = 5,\\ c_2 = 22$.",
            },
            {
              mr: "$$D_x = \\begin{vmatrix} 26 & 5 \\\\ 22 & 5 \\end{vmatrix} = (26 \\times 5) - (5 \\times 22) = 130 - 110 = 20$$",
              semi: "$$D_x = (26 \\times 5) - (5 \\times 22) = 130 - 110 = 20$$",
              en: "$$D_x = \\begin{vmatrix} 26 & 5 \\\\ 22 & 5 \\end{vmatrix} = (26 \\times 5) - (5 \\times 22) = 130 - 110 = 20$$",
            },
            {
              mr: "$$D_y = \\begin{vmatrix} 3 & 26 \\\\ 1 & 22 \\end{vmatrix} = (3 \\times 22) - (26 \\times 1) = 66 - 26 = 40$$",
              semi: "$$D_y = (3 \\times 22) - (26 \\times 1) = 66 - 26 = 40$$",
              en: "$$D_y = \\begin{vmatrix} 3 & 26 \\\\ 1 & 22 \\end{vmatrix} = (3 \\times 22) - (26 \\times 1) = 66 - 26 = 40$$",
            },
          ],
          finalAnswer: {
            mr: "$D_x = \\mathbf{20}$ आणि $D_y = \\mathbf{40}$",
            semi: "$D_x = \\mathbf{20}$, $D_y = \\mathbf{40}$",
            en: "$D_x = \\mathbf{20}$ and $D_y = \\mathbf{40}$.",
          },
          markingScheme: {
            mr: "$D_x = 20$: **१ गुण** • $D_y = 40$: **१ गुण**.",
            semi: "$D_x = 20$: **1 Mark** • $D_y = 40$: **1 Mark**.",
            en: "1 Mark for $D_x = 20$ • 1 Mark for $D_y = 40$.",
          },
        },
        {
          id: "2022-alg-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता",
            semi: "Ch. 5 • Probability",
            en: "Ch. 5 • Probability",
          },
          type: "solve",
          prompt: {
            mr: "एका खोक्यात $5$ लाल पेनं, $8$ निळी पेनं आणि $3$ हिरवी पेनं आहेत. यादृच्छिक पद्धतीने ऋतुजाला एक पेन काढायचे आहे, तर काढलेले पेन निळे असण्याची संभाव्यता काढा.",
            semi: "खोक्यात $5$ लाल, $8$ निळी व $3$ हिरवी पेनं आहेत. एक पेन काढले असता ते निळे (blue) असण्याची संभाव्यता काढा.",
            en: "A box contains $5$ red, $8$ blue and $3$ green pens. Rutuja wants to pick a pen at random. What is the probability that the pen is blue?",
          },
          answerChecks: [
            { label: { mr: "$P(A) =$", semi: "$P(A) =$", en: "$P(A) =$" }, accepted: ["1/2", "8/16", "0.5"] },
          ],
          solutionSteps: [
            {
              mr: "खोक्यातील एकूण पेनं $= 5 + 8 + 3 = 16$, म्हणून $n(S) = 16$.",
              semi: "Total pens $n(S) = 5 + 8 + 3 = 16$.",
              en: "Total number of pens $= 5 + 8 + 3 = 16$, so $n(S) = 16$.",
            },
            {
              mr: "घटना $A$: काढलेले पेन निळे असणे ($n(A) = 8$).\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{8}{16} = \\frac{1}{2}$$",
              semi: "$n(A) = 8 \\implies P(A) = \\frac{8}{16} = \\frac{1}{2}$.",
              en: "Let Event $A$ be picking a blue pen ($n(A) = 8$).\n$$P(A) = \\frac{n(A)}{n(S)} = \\frac{8}{16} = \\frac{1}{2}$$",
            },
          ],
          finalAnswer: {
            mr: "निळे पेन मिळण्याची संभाव्यता $= \\mathbf{\\dfrac{1}{2}}$",
            semi: "Probability $= \\mathbf{\\dfrac{1}{2}}$",
            en: "Probability that the pen is blue is **$\\dfrac{1}{2}$**.",
          },
          markingScheme: {
            mr: "$n(S) = 16$ व $n(A) = 8$: **१ गुण** • सूत्र व उत्तर $\\frac{1}{2}$: **१ गुण**.",
            semi: "$n(S), n(A)$: **1 Mark** • $P(A) = \\frac{1}{2}$: **1 Mark**.",
            en: "1 Mark for $n(S)=16, n(A)=8$ • 1 Mark for $P(A) = \\frac{1}{2}$.",
          },
        },
        {
          id: "2022-alg-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी (Sₙ)",
            semi: "Ch. 3 • Arithmetic Progression (Sₙ)",
            en: "Ch. 3 • Arithmetic Progression (Sₙ)",
          },
          type: "solve",
          prompt: {
            mr: "पहिल्या '$n$' सम नैसर्गिक संख्यांची बेरीज काढा.",
            semi: "पहिल्या '$n$' even natural numbers ची बेरीज काढा.",
            en: "Find the sum of first '$n$' even natural numbers.",
          },
          solutionSteps: [
            {
              mr: "पहिल्या '$n$' सम नैसर्गिक संख्या: $2, 4, 6, \\ldots, 2n$.\nही एक अंकगणिती श्रेढी आहे, येथे $a = t_1 = 2,\\ d = 2$ आणि $t_n = 2n$.",
              semi: "Sequence: $2, 4, 6, \\ldots, 2n$; येथे $t_1 = 2,\\ t_n = 2n$.",
              en: "First $n$ even natural numbers are $2, 4, 6, \\ldots, 2n$, forming an A.P. with $t_1 = 2,\\ d = 2,\\ t_n = 2n$.",
            },
            {
              mr: "बेरीज सूत्र वापरून:\n$$S_n = \\frac{n}{2}(t_1 + t_n) = \\frac{n}{2}(2 + 2n) = \\frac{n}{2} \\times 2(1 + n) = n(n + 1)$$",
              semi: "$$S_n = \\frac{n}{2}(2 + 2n) = n(n + 1)$$",
              en: "Using $S_n = \\dfrac{n}{2}(t_1 + t_n)$:\n$$S_n = \\frac{n}{2}(2 + 2n) = n(1 + n) = n(n + 1)$$",
            },
          ],
          finalAnswer: {
            mr: "पहिल्या '$n$' सम नैसर्गिक संख्यांची बेरीज $= \\mathbf{n(n + 1)}$",
            semi: "Sum $= \\mathbf{n(n + 1)}$",
            en: "The sum of first $n$ even natural numbers is **$n(n + 1)$**.",
          },
          markingScheme: {
            mr: "श्रेढी $2,4,6,\\ldots,2n$ व $S_n$ सूत्र: **१ गुण** • उत्तर $n(n+1)$: **१ गुण**.",
            semi: "Sequence & formula: **1 Mark** • $n(n+1)$: **1 Mark**.",
            en: "1 Mark for sequence & formula • 1 Mark for $S_n = n(n + 1)$.",
          },
        },
        {
          id: "2022-alg-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे (अवयव पद्धत)",
            semi: "Ch. 2 • Quadratic Equations (Factorisation)",
            en: "Ch. 2 • Quadratic Equations (Factorisation)",
          },
          type: "solve",
          prompt: {
            mr: "खालील वर्गसमीकरण अवयव पद्धतीने सोडवा :\n$$x^2 + x - 20 = 0$$",
            semi: "अवयव पद्धतीने (Factorisation) सोडवा :\n$$x^2 + x - 20 = 0$$",
            en: "Solve the following quadratic equation by factorisation method :\n$$x^2 + x - 20 = 0$$",
          },
          solutionSteps: [
            {
              mr: "$-20$ चे दोन अवयव ज्यांची बेरीज $+1$: $+5$ व $-4$.\n$$x^2 + 5x - 4x - 20 = 0$$",
              semi: "$$x^2 + 5x - 4x - 20 = 0$$",
              en: "Splitting the middle term ($5 \\times (-4) = -20$ and $5 - 4 = 1$):\n$$x^2 + 5x - 4x - 20 = 0$$",
            },
            {
              mr: "$$x(x + 5) - 4(x + 5) = 0 \\implies (x + 5)(x - 4) = 0$$\n$$x + 5 = 0 \\quad \\text{किंवा} \\quad x - 4 = 0 \\implies x = -5 \\quad \\text{किंवा} \\quad x = 4$$",
              semi: "$$(x + 5)(x - 4) = 0 \\implies x = -5 \\text{ or } x = 4$$",
              en: "$$x(x + 5) - 4(x + 5) = 0 \\implies (x + 5)(x - 4) = 0 \\implies x = -5 \\text{ or } x = 4$$",
            },
          ],
          finalAnswer: {
            mr: "वर्गसमीकरणाची मुळे **$-5$ आणि $4$** आहेत.",
            semi: "Roots: **$-5$ and $4$**",
            en: "Roots of the quadratic equation are **$-5$ and $4$**.",
          },
          markingScheme: {
            mr: "अवयव $(x+5)(x-4)=0$: **१ गुण** • मुळे $-5, 4$: **१ गुण**.",
            semi: "Factors: **1 Mark** • Roots: **1 Mark**.",
            en: "1 Mark for factorisation $(x+5)(x-4)=0$ • 1 Mark for roots $-5, 4$.",
          },
        },
        {
          id: "2022-alg-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील रेषीय समीकरणे",
            semi: "Ch. 1 • Linear Equations",
            en: "Ch. 1 • Linear Equations",
          },
          type: "solve",
          prompt: {
            mr: "खालील एकसामयिक समीकरणांसाठी $(x + y)$ व $(x - y)$ च्या किमती काढा :\n$$49x - 57y = 172; \\quad 57x - 49y = 252$$",
            semi: "$49x - 57y = 172;\\ 57x - 49y = 252$ साठी $(x+y)$ व $(x-y)$ काढा.",
            en: "Find the values of $(x + y)$ and $(x - y)$ of the following simultaneous equations :\n$$49x - 57y = 172; \\quad 57x - 49y = 252$$",
          },
          answerChecks: [
            { label: { mr: "$(x + y) =$", semi: "$(x + y) =$", en: "$(x + y) =$" }, accepted: ["10"] },
            { label: { mr: "$(x - y) =$", semi: "$(x - y) =$", en: "$(x - y) =$" }, accepted: ["4"] },
          ],
          solutionSteps: [
            {
              mr: "दिलेली समीकरणे: $49x - 57y = 172 \\quad \\text{--- (I)}$ व $57x - 49y = 252 \\quad \\text{--- (II)}$.",
              semi: "$49x - 57y = 172 \\text{ --- (I)}$, $57x - 49y = 252 \\text{ --- (II)}$.",
              en: "Let $49x - 57y = 172 \\text{ --- (I)}$ and $57x - 49y = 252 \\text{ --- (II)}$.",
            },
            {
              mr: "समीकरण (I) व (II) यांची बेरीज करू:\n$$106x - 106y = 424 \\implies x - y = \\frac{424}{106} = 4$$",
              semi: "Adding (I) & (II): $106(x - y) = 424 \\implies x - y = 4$.",
              en: "Adding (I) and (II): $106x - 106y = 424 \\implies x - y = 4$.",
            },
            {
              mr: "समीकरण (II) मधून (I) वजा करू:\n$$8x + 8y = 80 \\implies x + y = \\frac{80}{8} = 10$$",
              semi: "Subtracting (I) from (II): $8(x + y) = 80 \\implies x + y = 10$.",
              en: "Subtracting (I) from (II): $8x + 8y = 80 \\implies x + y = 10$.",
            },
          ],
          finalAnswer: {
            mr: "$(x + y) = \\mathbf{10}$ आणि $(x - y) = \\mathbf{4}$",
            semi: "$(x + y) = \\mathbf{10}$, $(x - y) = \\mathbf{4}$",
            en: "$(x + y) = \\mathbf{10}$ and $(x - y) = \\mathbf{4}$.",
          },
          markingScheme: {
            mr: "बेरीज करून $x - y = 4$: **१ गुण** • वजाबाकी करून $x + y = 10$: **१ गुण**.",
            semi: "$x - y = 4$: **1 Mark** • $x + y = 10$: **1 Mark**.",
            en: "1 Mark for $x - y = 4$ • 1 Mark for $x + y = 10$.",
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
        en: "3. (A) Complete the following activity and rewrite it (any one) :",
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
          id: "2022-alg-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे",
            semi: "Ch. 2 • Quadratic Equations",
            en: "Ch. 2 • Quadratic Equations",
          },
          type: "activity",
          prompt: {
            mr: "$kx^2 - 10x + 3 = 0$ या वर्गसमीकरणाचे एक मूळ $3$ असेल, तर $k$ ची किंमत काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "$kx^2 - 10x + 3 = 0$ चे एक root $3$ असल्यास $k$ काढण्याची कृती पूर्ण करा :",
            en: "One of the roots of equation $kx^2 - 10x + 3 = 0$ is $3$. Complete the following activity to find the value of $k$ :",
          },
          activityLines: [
            {
              template: {
                mr: "$kx^2 - 10x + 3 = 0$ या वर्गसमीकरणाचे एक मूळ $3$ आहे. म्हणून $x =$ [[box:0]] वरील समीकरणात ठेवू.",
                semi: "One of the roots is $3$. Putting $x =$ [[box:0]] in the above equation,",
                en: "One of the roots is $3$. Putting $x =$ [[box:0]] in the above equation,",
              },
            },
            {
              template: {
                mr: "$\\therefore k($ [[box:1]] $)^2 - 10 \\times$ [[box:2]] $+\\ 3 = 0$",
                semi: "$\\therefore k($ [[box:1]] $)^2 - 10 \\times$ [[box:2]] $+\\ 3 = 0$",
                en: "$\\therefore k($ [[box:1]] $)^2 - 10 \\times$ [[box:2]] $+\\ 3 = 0$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[box:3]] $-\\ 30 + 3 = 0$",
                semi: "$\\therefore$ [[box:3]] $-\\ 30 + 3 = 0$",
                en: "$\\therefore$ [[box:3]] $-\\ 30 + 3 = 0$",
              },
            },
            {
              template: {
                mr: "$\\therefore 9k =$ [[box:4]]",
                semi: "$\\therefore 9k =$ [[box:4]]",
                en: "$\\therefore 9k =$ [[box:4]]",
              },
            },
            {
              template: {
                mr: "$\\therefore k =$ [[box:5]]",
                semi: "$\\therefore k =$ [[box:5]]",
                en: "$\\therefore k =$ [[box:5]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "3", semi: "3", en: "3" },
            { mr: "3", semi: "3", en: "3" },
            { mr: "3", semi: "3", en: "3" },
            { mr: "$9k$", semi: "$9k$", en: "$9k$" },
            { mr: "27", semi: "27", en: "27" },
            { mr: "3", semi: "3", en: "3" },
          ],
          activityBoxChoices: [
            [
              { mr: "3", semi: "3", en: "3" },
              { mr: "-3", semi: "-3", en: "-3" },
              { mr: "9", semi: "9", en: "9" },
              { mr: "0", semi: "0", en: "0" },
            ],
            [
              { mr: "3", semi: "3", en: "3" },
              { mr: "9", semi: "9", en: "9" },
              { mr: "-3", semi: "-3", en: "-3" },
              { mr: "10", semi: "10", en: "10" },
            ],
            [
              { mr: "3", semi: "3", en: "3" },
              { mr: "9", semi: "9", en: "9" },
              { mr: "-3", semi: "-3", en: "-3" },
              { mr: "1", semi: "1", en: "1" },
            ],
            [
              { mr: "$9k$", semi: "$9k$", en: "$9k$" },
              { mr: "$3k$", semi: "$3k$", en: "$3k$" },
              { mr: "$6k$", semi: "$6k$", en: "$6k$" },
              { mr: "$k$", semi: "$k$", en: "$k$" },
            ],
            [
              { mr: "27", semi: "27", en: "27" },
              { mr: "33", semi: "33", en: "33" },
              { mr: "-27", semi: "-27", en: "-27" },
              { mr: "18", semi: "18", en: "18" },
            ],
            [
              { mr: "3", semi: "3", en: "3" },
              { mr: "9", semi: "9", en: "9" },
              { mr: "-3", semi: "-3", en: "-3" },
              { mr: "27", semi: "27", en: "27" },
            ],
          ],
          solutionSteps: [
            {
              mr: "समीकरणात $x = 3$ ठेवल्यास $9k - 30 + 3 = 0 \\implies 9k = 27 \\implies k = 3$.",
              semi: "$x = 3 \\implies 9k - 27 = 0 \\implies k = 3$.",
              en: "Substituting $x = 3$: $k(3)^2 - 10(3) + 3 = 0 \\implies 9k - 27 = 0 \\implies 9k = 27 \\implies k = 3$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `3`, `3`, `3`, `9k`, `27`, `3` ($k = 3$)",
            semi: "Boxes: `3`, `3`, `3`, `9k`, `27`, `3` ($k = 3$)",
            en: "Boxes: `3`, `3`, `3`, `9k`, `27`, `3` ($k = 3$)",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (६ $\\times$ ½ $=$ **३ गुण**).",
            semi: "Each correct box: **½ Mark** (6 × ½ = **3 Marks**).",
            en: "½ Mark for each correct box (6 × ½ = **3 Marks**).",
          },
        },
        {
          id: "2022-alg-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता (पत्ते)",
            semi: "Ch. 5 • Probability (Playing Cards)",
            en: "Ch. 5 • Probability (Playing Cards)",
          },
          type: "activity",
          prompt: {
            mr: "योग्य रीतीने पिसलेल्या $52$ पत्त्यांच्या कॅटमधून एक पत्ता काढला, तर घटना $A$ (काढलेला पत्ता एक्का मिळणे) व घटना $B$ (काढलेला पत्ता इस्पिकचा मिळणे) यांची संभाव्यता काढण्यासाठी कृती पूर्ण करा :",
            semi: "$52$ पत्त्यांतून एक पत्ता काढला असता (A) एक्का (Ace) व (B) इस्पिक (Spade) मिळण्याची संभाव्यता काढण्याची कृती पूर्ण करा :",
            en: "A card is drawn at random from a pack of well shuffled $52$ playing cards. Complete the activity to find the probability of Event A (ace) and Event B (spade) :",
          },
          activityLines: [
            {
              template: {
                mr: "समजा नमुना अवकाश '$S$' आहे: $\\therefore n(S) = 52$",
                semi: "'$S$' is the sample space: $\\therefore n(S) = 52$",
                en: "'$S$' is the sample space: $\\therefore n(S) = 52$",
              },
            },
            {
              template: {
                mr: "**घटना $A$:** काढलेला पत्ता एक्का मिळणे $\\implies n(A) =$ [[box:0]]",
                semi: "**Event $A$:** Card is an ace $\\implies n(A) =$ [[box:0]]",
                en: "**Event $A$:** Card drawn is an ace $\\implies n(A) =$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "$P(A) =$ [[box:1]]  (सूत्र)",
                semi: "$P(A) =$ [[box:1]]  (Formula)",
                en: "$P(A) =$ [[box:1]]  (Formula)",
              },
            },
            {
              template: {
                mr: "$\\therefore P(A) =$ [[frac:[[box:2]]|$52$]] $\\implies P(A) =$ [[frac:[[box:3]]|$13$]]",
                semi: "$\\therefore P(A) =$ [[frac:[[box:2]]|$52$]] $\\implies P(A) =$ [[frac:[[box:3]]|$13$]]",
                en: "$\\therefore P(A) =$ [[frac:[[box:2]]|$52$]] $\\implies P(A) =$ [[frac:[[box:3]]|$13$]]",
              },
            },
            {
              template: {
                mr: "**घटना $B$:** काढलेला पत्ता इस्पिकचा मिळणे $\\implies n(B) =$ [[box:4]]",
                semi: "**Event $B$:** Card is a spade $\\implies n(B) =$ [[box:4]]",
                en: "**Event $B$:** Card drawn is a spade $\\implies n(B) =$ [[box:4]]",
              },
            },
            {
              template: {
                mr: "$P(B) = \\dfrac{n(B)}{n(S)} \\implies P(B) =$ [[frac:[[box:5]]|$4$]]",
                semi: "$P(B) = \\dfrac{n(B)}{n(S)} \\implies P(B) =$ [[frac:[[box:5]]|$4$]]",
                en: "$P(B) = \\dfrac{n(B)}{n(S)} \\implies P(B) =$ [[frac:[[box:5]]|$4$]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "4", semi: "4", en: "4" },
            { mr: "$\\dfrac{n(A)}{n(S)}$", semi: "$\\dfrac{n(A)}{n(S)}$", en: "$\\dfrac{n(A)}{n(S)}$" },
            { mr: "4", semi: "4", en: "4" },
            { mr: "1", semi: "1", en: "1" },
            { mr: "13", semi: "13", en: "13" },
            { mr: "1", semi: "1", en: "1" },
          ],
          activityBoxChoices: [
            [
              { mr: "4", semi: "4", en: "4" },
              { mr: "13", semi: "13", en: "13" },
              { mr: "26", semi: "26", en: "26" },
              { mr: "2", semi: "2", en: "2" },
            ],
            [
              { mr: "$\\dfrac{n(A)}{n(S)}$", semi: "$\\dfrac{n(A)}{n(S)}$", en: "$\\dfrac{n(A)}{n(S)}$" },
              { mr: "$\\dfrac{n(S)}{n(A)}$", semi: "$\\dfrac{n(S)}{n(A)}$", en: "$\\dfrac{n(S)}{n(A)}$" },
              { mr: "$n(A) \\times n(S)$", semi: "$n(A) \\times n(S)$", en: "$n(A) \\times n(S)$" },
              { mr: "$\\dfrac{n(B)}{n(S)}$", semi: "$\\dfrac{n(B)}{n(S)}$", en: "$\\dfrac{n(B)}{n(S)}$" },
            ],
            [
              { mr: "4", semi: "4", en: "4" },
              { mr: "13", semi: "13", en: "13" },
              { mr: "1", semi: "1", en: "1" },
              { mr: "2", semi: "2", en: "2" },
            ],
            [
              { mr: "1", semi: "1", en: "1" },
              { mr: "4", semi: "4", en: "4" },
              { mr: "2", semi: "2", en: "2" },
              { mr: "3", semi: "3", en: "3" },
            ],
            [
              { mr: "13", semi: "13", en: "13" },
              { mr: "4", semi: "4", en: "4" },
              { mr: "26", semi: "26", en: "26" },
              { mr: "12", semi: "12", en: "12" },
            ],
            [
              { mr: "1", semi: "1", en: "1" },
              { mr: "3", semi: "3", en: "3" },
              { mr: "2", semi: "2", en: "2" },
              { mr: "4", semi: "4", en: "4" },
            ],
          ],
          solutionSteps: [
            {
              mr: "५२ पत्त्यांच्या कॅटमध्ये ४ एक्के ($n(A) = 4$) व १३ इस्पिक पत्ते ($n(B) = 13$) असतात.",
              semi: "Aces $= 4$, Spades $= 13$.",
              en: "In $52$ cards, there are $4$ aces ($n(A)=4$) and $13$ spades ($n(B)=13$).",
            },
            {
              mr: "$$P(A) = \\frac{4}{52} = \\frac{1}{13}, \\qquad P(B) = \\frac{13}{52} = \\frac{1}{4}$$",
              semi: "$$P(A) = \\frac{1}{13}, \\quad P(B) = \\frac{1}{4}$$",
              en: "$$P(A) = \\frac{4}{52} = \\frac{1}{13}, \\qquad P(B) = \\frac{13}{52} = \\frac{1}{4}$$",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `4`, `n(A)/n(S)`, `4`, `1`, `13`, `1` ($P(A)=\\frac{1}{13},\\ P(B)=\\frac{1}{4}$)",
            semi: "Boxes: `4`, `n(A)/n(S)`, `4`, `1`, `13`, `1`",
            en: "Boxes: `4`, `n(A)/n(S)`, `4`, `1`, `13`, `1`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (६ $\\times$ ½ $=$ **३ गुण**).",
            semi: "Each correct box: **½ Mark** (6 × ½ = **3 Marks**).",
            en: "½ Mark for each correct box (6 × ½ = **3 Marks**).",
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
          id: "2022-alg-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • आलेख पद्धत",
            semi: "Ch. 1 • Graphical Method",
            en: "Ch. 1 • Graphical Method",
          },
          type: "solve",
          prompt: {
            mr: "खालील एकसामयिक समीकरणे आलेखाच्या साहाय्याने सोडवा :\n$$x + 3y = 7; \\quad 2x + y = -1$$",
            semi: "Graphical method ने सोडवा :\n$$x + 3y = 7; \\quad 2x + y = -1$$",
            en: "Solve the simultaneous equations by using graphical method :\n$$x + 3y = 7; \\quad 2x + y = -1$$",
          },
          answerChecks: [
            { label: { mr: "$x =$", semi: "$x =$", en: "$x =$" }, accepted: ["-2"] },
            { label: { mr: "$y =$", semi: "$y =$", en: "$y =$" }, accepted: ["3"] },
          ],
          solutionTable: {
            headers: [
              { mr: "समीकरण", semi: "Equation", en: "Equation" },
              { mr: "बिंदू १", semi: "Pt 1", en: "Point 1" },
              { mr: "बिंदू २", semi: "Pt 2", en: "Point 2" },
              { mr: "बिंदू ३", semi: "Pt 3", en: "Point 3" },
            ],
            rows: [
              ["$x + 3y = 7$", "$(1, 2)$", "$(-2, 3)$", "$(4, 1)$"],
              ["$2x + y = -1$", "$(0, -1)$", "$(1, -3)$", "$(-2, 3)$"],
            ],
          },
          solutionDiagram: "2022-alg-q3b-1-graph-sol",
          solutionSteps: [
            {
              mr: "समीकरण $x + 3y = 7 \\implies x = 7 - 3y$ साठी क्रमित जोड्या: $(1, 2),\\ (-2, 3),\\ (4, 1)$.",
              semi: "For $x + 3y = 7$: $(1, 2), (-2, 3), (4, 1)$.",
              en: "For $x + 3y = 7 \\implies x = 7 - 3y$, ordered pairs are $(1, 2),\\ (-2, 3),\\ (4, 1)$.",
            },
            {
              mr: "समीकरण $2x + y = -1 \\implies y = -1 - 2x$ साठी क्रमित जोड्या: $(0, -1),\\ (1, -3),\\ (-2, 3)$.",
              semi: "For $2x + y = -1$: $(0, -1), (1, -3), (-2, 3)$.",
              en: "For $2x + y = -1 \\implies y = -1 - 2x$, ordered pairs are $(0, -1),\\ (1, -3),\\ (-2, 3)$.",
            },
            {
              mr: "दोन्ही रेषा एकमेकींना **$(-2, 3)$** या बिंदूत छेदतात.",
              semi: "Both lines intersect at **$(-2, 3)$**.",
              en: "Plotting both lines on graph paper, they intersect at **$(-2, 3)$**.",
            },
          ],
          finalAnswer: {
            mr: "$(x, y) = (-2, 3)$ ही उकल आहे ($x = -2,\\ y = 3$).",
            semi: "Solution: **$(x, y) = (-2, 3)$**",
            en: "The solution is **$(x, y) = (-2, 3)$**.",
          },
          markingScheme: {
            mr: "दोन्ही सारण्या: **१ गुण** • दोन्ही रेषांचा आलेख: **१½ गुण** • छेदनबिंदू $(-2, 3)$: **½ गुण**.",
            semi: "Two tables: **1 Mark** • Plotting lines: **1½ Marks** • Intersection $(-2,3)$: **½ Mark**.",
            en: "1 Mark for both tables • 1½ Marks for plotting both lines • ½ Mark for $(x, y) = (-2, 3)$.",
          },
        },
        {
          id: "2022-alg-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी (उपयोजन)",
            semi: "Ch. 3 • Arithmetic Progression (Word Problem)",
            en: "Ch. 3 • A.P. (Word Problem)",
          },
          type: "solve",
          prompt: {
            mr: "एका नाट्यगृहात खुर्च्यांच्या एकूण $27$ रांगा आहेत. पहिल्या रांगेत $20$ खुर्च्या आहेत, दुसऱ्या रांगेत $22$ खुर्च्या, तिसऱ्या रांगेत $24$ खुर्च्या याप्रमाणे सर्व खुर्च्यांची मांडणी आहे, तर नाट्यगृहात एकूण किती खुर्च्या असतील?",
            semi: "नाट्यगृहात $27$ रांगा असून रांगांमधील खुर्च्या $20, 22, 24, \\ldots$ या क्रमाने आहेत, तर एकूण किती खुर्च्या असतील?",
            en: "There is an auditorium with $27$ rows of seats. There are $20$ seats in the first row, $22$ seats in the second row, $24$ seats in the third row and so on. Find how many total seats are there in the auditorium?",
          },
          answerChecks: [
            { label: { mr: "एकूण खुर्च्या ($S_{27}$)", semi: "Total seats ($S_{27}$)", en: "Total seats ($S_{27}$)" }, accepted: ["1242"] },
          ],
          solutionSteps: [
            {
              mr: "रांगांमधील खुर्च्यांची संख्या: $20, 22, 24, \\ldots$ ही अंकगणिती श्रेढी आहे.\nयेथे $a = 20,\\ d = 22 - 20 = 2,\\ n = 27$.",
              semi: "A.P. $20, 22, 24, \\ldots$; $a = 20, d = 2, n = 27$.",
              en: "The seats in successive rows form an A.P. $20, 22, 24, \\ldots$ with $a = 20,\\ d = 2,\\ n = 27$.",
            },
            {
              mr: "$$S_n = \\frac{n}{2}[2a + (n - 1)d]$$\n$$S_{27} = \\frac{27}{2}[2(20) + (27 - 1)(2)] = \\frac{27}{2}[40 + 52]$$",
              semi: "$$S_{27} = \\frac{27}{2}[40 + 52]$$",
              en: "$$S_n = \\frac{n}{2}[2a + (n - 1)d] \\implies S_{27} = \\frac{27}{2}[2(20) + 26 \\times 2] = \\frac{27}{2}[40 + 52]$$",
            },
            {
              mr: "$$S_{27} = \\frac{27}{2} \\times 92 = 27 \\times 46 = 1242$$",
              semi: "$$S_{27} = 27 \\times 46 = 1242$$",
              en: "$$S_{27} = \\frac{27}{2} \\times 92 = 27 \\times 46 = 1242$$",
            },
          ],
          finalAnswer: {
            mr: "नाट्यगृहात एकूण **$1242$ खुर्च्या** असतील.",
            semi: "Total seats $= \\mathbf{1242}$",
            en: "There are **$1242$ total seats** in the auditorium.",
          },
          markingScheme: {
            mr: "$a=20, d=2, n=27$: **१ गुण** • $S_n$ सूत्र व किंमती: **१ गुण** • उत्तर $1242$: **१ गुण**.",
            semi: "$a, d, n$: **1 Mark** • $S_n$ formula: **1 Mark** • $1242$: **1 Mark**.",
            en: "1 Mark for $a, d, n$ • 1 Mark for $S_n$ substitution • 1 Mark for $1242$.",
          },
        },
        {
          id: "2022-alg-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • दोन चलांतील शाब्दिक उदाहरण",
            semi: "Ch. 1 • Linear Word Problem",
            en: "Ch. 1 • Word Problem (Ages)",
          },
          type: "solve",
          prompt: {
            mr: "मनीष आणि सविता यांच्या आजच्या वयांची बेरीज $31$ वर्षे आहे. $3$ वर्षांपूर्वी मनीषचे वय सविताच्या त्यावेळच्या वयाच्या चौपट होते, तर त्या दोघांची आजची वये काढा.",
            semi: "मनीष व सविता यांच्या आजच्या वयांची बेरीज $31$ वर्षे आहे. $3$ वर्षांपूर्वी मनीषचे वय सविताच्या वयाच्या $4$ पट होते, तर त्यांची आजची वये काढा.",
            en: "Sum of the present ages of Manish and Savita is $31$. Manish's age $3$ years ago was $4$ times the age of Savita. Find their present ages.",
          },
          answerChecks: [
            { label: { mr: "मनीषचे आजचे वय", semi: "Manish's age", en: "Manish's age" }, accepted: ["23", "23 years", "23 वर्षे"] },
            { label: { mr: "सविताचे आजचे वय", semi: "Savita's age", en: "Savita's age" }, accepted: ["8", "8 years", "8 वर्षे"] },
          ],
          solutionSteps: [
            {
              mr: "समजा मनीषचे आजचे वय $x$ वर्षे व सविताचे आजचे वय $y$ वर्षे आहे.\nपहिल्या अटीनुसार: $x + y = 31 \\quad \\text{--- (I)}$",
              semi: "Let Manish $= x$, Savita $= y$. First condition: $x + y = 31 \\text{ --- (I)}$.",
              en: "Let Manish's present age be $x$ years and Savita's be $y$ years.\nCondition I: $x + y = 31 \\quad \\text{--- (I)}$",
            },
            {
              mr: "$3$ वर्षांपूर्वी मनीषचे वय $= (x - 3)$ व सविताचे वय $= (y - 3)$.\nदुसऱ्या अटीनुसार:\n$$x - 3 = 4(y - 3) \\implies x - 3 = 4y - 12 \\implies x - 4y = -9 \\quad \\text{--- (II)}$$",
              semi: "Condition II: $x - 3 = 4(y - 3) \\implies x - 4y = -9 \\text{ --- (II)}$.",
              en: "3 years ago, their ages were $(x-3)$ and $(y-3)$:\n$$x - 3 = 4(y - 3) \\implies x - 4y = -9 \\quad \\text{--- (II)}$$",
            },
            {
              mr: "समीकरण (I) मधून (II) वजा करू:\n$$(x + y) - (x - 4y) = 31 - (-9) \\implies 5y = 40 \\implies y = 8$$\n(I) मध्ये $y = 8$ ठेवल्यास $x = 31 - 8 = 23$.",
              semi: "(I) - (II): $5y = 40 \\implies y = 8 \\implies x = 23$.",
              en: "Subtracting (II) from (I): $5y = 40 \\implies y = 8$. Substituting in (I): $x = 31 - 8 = 23$.",
            },
          ],
          finalAnswer: {
            mr: "मनीषचे आजचे वय **$23$ वर्षे** व सविताचे आजचे वय **$8$ वर्षे** आहे.",
            semi: "Manish = **23 years**, Savita = **8 years**",
            en: "Present age of Manish is **$23$ years** and Savita is **$8$ years**.",
          },
          markingScheme: {
            mr: "दोन्ही समीकरणे: **१½ गुण** • $y = 8$ व $x = 23$: **१½ गुण**.",
            semi: "Two equations: **1½ Marks** • Solving $x=23, y=8$: **1½ Marks**.",
            en: "1½ Marks for equations (I) & (II) • 1½ Marks for $x = 23, y = 8$.",
          },
        },
        {
          id: "2022-alg-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • सूत्र पद्धत",
            semi: "Ch. 2 • Formula Method",
            en: "Ch. 2 • Formula Method",
          },
          type: "solve",
          prompt: {
            mr: "खालील वर्गसमीकरण सूत्राचा वापर करून सोडवा :\n$$x^2 + 10x + 2 = 0$$",
            semi: "Formula method ने सोडवा :\n$$x^2 + 10x + 2 = 0$$",
            en: "Solve the following quadratic equation using formula :\n$$x^2 + 10x + 2 = 0$$",
          },
          solutionSteps: [
            {
              mr: "$x^2 + 10x + 2 = 0$ ची तुलना $ax^2 + bx + c = 0$ शी करून: $a = 1,\\ b = 10,\\ c = 2$.",
              semi: "Here $a = 1, b = 10, c = 2$.",
              en: "Comparing with $ax^2 + bx + c = 0$: $a = 1,\\ b = 10,\\ c = 2$.",
            },
            {
              mr: "$$b^2 - 4ac = (10)^2 - 4(1)(2) = 100 - 8 = 92$$",
              semi: "$$b^2 - 4ac = 92$$",
              en: "$$b^2 - 4ac = (10)^2 - 4(1)(2) = 100 - 8 = 92$$",
            },
            {
              mr: "$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\frac{-10 \\pm \\sqrt{92}}{2} = \\frac{-10 \\pm 2\\sqrt{23}}{2} = -5 \\pm \\sqrt{23}$$",
              semi: "$$x = \\frac{-10 \\pm 2\\sqrt{23}}{2} = -5 \\pm \\sqrt{23}$$",
              en: "$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\frac{-10 \\pm \\sqrt{92}}{2} = \\frac{-10 \\pm 2\\sqrt{23}}{2} = -5 \\pm \\sqrt{23}$$",
            },
          ],
          finalAnswer: {
            mr: "मुळे **$-5 + \\sqrt{23}$** व **$-5 - \\sqrt{23}$** आहेत.",
            semi: "Roots: **$-5 + \\sqrt{23}$** and **$-5 - \\sqrt{23}$**",
            en: "Roots are **$-5 + \\sqrt{23}$** and **$-5 - \\sqrt{23}$**.",
          },
          markingScheme: {
            mr: "$b^2 - 4ac = 92$: **१ गुण** • सूत्र मांडणी: **१ गुण** • मुळे $-5 \\pm \\sqrt{23}$: **१ गुण**.",
            semi: "$b^2-4ac=92$: **1 Mark** • Formula: **1 Mark** • Roots: **1 Mark**.",
            en: "1 Mark for $b^2-4ac=92$ • 1 Mark for formula substitution • 1 Mark for roots.",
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
        mr: "३ पैकी कोणतेही २ उपप्रश्न सोडवा (प्रत्येकी ४ गुण • पाठ्यपुस्तकाबाहेरील कठीण प्रश्न)",
        semi: "3 पैकी कोणतेही 2 सोडवा (4 Marks each • HOTS)",
        en: "Attempt any 2 out of 3 subquestions (4 Marks each)",
      },
      totalMarks: 8,
      attemptRule: "Any 2 of 3",
      questions: [
        {
          id: "2022-alg-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. २ • वर्गसमीकरणे (HOTS)",
            semi: "Ch. 2 • Quadratic Equations (HOTS)",
            en: "Ch. 2 • Quadratic Equations (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "$460$ या संख्येला एका नैसर्गिक संख्येने भागल्यास भागाकार भाजकाच्या $9$ पटीपेक्षा $2$ ने अधिक येत असून बाकी $5$ येते, तर भागाकार व भाजक किती?",
            semi: "$460$ ला एका natural number ने भागल्यास भागाकार भाजकाच्या $9$ पटीपेक्षा $2$ ने जास्त व बाकी $5$ येते, तर भाजक व भागाकार काढा.",
            en: "If $460$ is divided by a natural number, then quotient is $2$ more than nine times the divisor and remainder is $5$. Find the quotient and divisor.",
          },
          answerChecks: [
            { label: { mr: "भाजक", semi: "Divisor", en: "Divisor" }, accepted: ["7"] },
            { label: { mr: "भागाकार", semi: "Quotient", en: "Quotient" }, accepted: ["65"] },
          ],
          solutionSteps: [
            {
              mr: "समजा भाजक $= x$ (नैसर्गिक संख्या), तर दिलेल्या अटीनुसार भागाकार $= 9x + 2$.\nभाज्य $= 460$, बाकी $= 5$.",
              semi: "Let divisor $= x$, so quotient $= 9x + 2$. Dividend $= 460$, remainder $= 5$.",
              en: "Let divisor $= x$ (a natural number). Then quotient $= 9x + 2$, dividend $= 460$, remainder $= 5$.",
            },
            {
              mr: "$\\text{भाज्य} = \\text{भाजक} \\times \\text{भागाकार} + \\text{बाकी}$:\n$$460 = x(9x + 2) + 5 \\implies 9x^2 + 2x + 5 - 460 = 0 \\implies 9x^2 + 2x - 455 = 0$$",
              semi: "$$460 = x(9x + 2) + 5 \\implies 9x^2 + 2x - 455 = 0$$",
              en: "Using $\\text{Dividend} = \\text{Divisor} \\times \\text{Quotient} + \\text{Remainder}$:\n$$460 = x(9x + 2) + 5 \\implies 9x^2 + 2x - 455 = 0$$",
            },
            {
              mr: "अवयव ($65 \\times (-63) = -4095$ व $65 - 63 = 2$):\n$$9x^2 + 65x - 63x - 455 = 0 \\implies x(9x + 65) - 7(9x + 65) = 0$$\n$$(9x + 65)(x - 7) = 0 \\implies x = -\\frac{65}{9} \\text{ किंवा } x = 7$$",
              semi: "$$(9x + 65)(x - 7) = 0 \\implies x = 7 \\text{ (natural number)}$$",
              en: "Factorising ($65 \\times (-63) = -4095$):\n$$x(9x + 65) - 7(9x + 65) = 0 \\implies (9x + 65)(x - 7) = 0$$",
            },
            {
              mr: "नैसर्गिक संख्या असल्याने $x = 7$ (**भाजक $= 7$**).\n**भागाकार** $= 9(7) + 2 = 63 + 2 = \\mathbf{65}$.",
              semi: "Divisor $= 7$, Quotient $= 9(7) + 2 = 65$.",
              en: "Since divisor is a natural number, $x = 7$. Quotient $= 9(7) + 2 = 65$.",
            },
          ],
          finalAnswer: {
            mr: "**भाजक $= 7$** व **भागाकार $= 65$**",
            semi: "**Divisor = 7**, **Quotient = 65**",
            en: "**Divisor = 7** and **Quotient = 65**.",
          },
          markingScheme: {
            mr: "भाजक, भागाकार व वर्गसमीकरण: **१½ गुण** • अवयव व $x = 7$: **१½ गुण** • भागाकार $65$: **१ गुण**.",
            semi: "Equation: **1½ Marks** • $x=7$: **1½ Marks** • Quotient $= 65$: **1 Mark**.",
            en: "1½ Marks for quadratic equation • 1½ Marks for factors & $x = 7$ • 1 Mark for quotient $= 65$.",
          },
        },
        {
          id: "2022-alg-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी (HOTS)",
            semi: "Ch. 3 • Arithmetic Progression (HOTS)",
            en: "Ch. 3 • Arithmetic Progression (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "एका अंकगणिती श्रेढीचे नववे पद शून्य आहे, तर $29$ वे पद हे $19$ व्या पदाच्या दुप्पट आहे हे दाखवा.",
            semi: "जर A.P. चे $9$ वे पद शून्य ($t_9 = 0$) असेल, तर $t_{29} = 2t_{19}$ सिद्ध करा.",
            en: "If the $9$th term of an A.P. is zero, then prove that $29$th term is double of $19$th term.",
          },
          solutionSteps: [
            {
              mr: "समजा अंकगणिती श्रेढीचे पहिले पद $a$ व सामाईक फरक $d$ आहे. दिलेले $t_9 = 0$.\n$$t_n = a + (n - 1)d \\implies t_9 = a + (9 - 1)d = a + 8d = 0 \\implies a = -8d \\quad \\text{--- (I)}$$",
              semi: "$t_9 = a + 8d = 0 \\implies a = -8d \\text{ --- (I)}$.",
              en: "Let first term be $a$ and common difference $d$. Given $t_9 = 0$:\n$$a + 8d = 0 \\implies a = -8d \\quad \\text{--- (I)}$$",
            },
            {
              mr: "आता $19$ वे पद काढू:\n$$t_{19} = a + (19 - 1)d = a + 18d = -8d + 18d = 10d \\quad \\text{--- (II)}$$",
              semi: "$$t_{19} = a + 18d = -8d + 18d = 10d \\text{ --- (II)}$$",
              en: "Now find $t_{19}$:\n$$t_{19} = a + 18d = -8d + 18d = 10d \\quad \\text{--- (II)}$$",
            },
            {
              mr: "आणि $29$ वे पद काढू:\n$$t_{29} = a + (29 - 1)d = a + 28d = -8d + 28d = 20d$$",
              semi: "$$t_{29} = a + 28d = -8d + 28d = 20d$$",
              en: "Next find $t_{29}$:\n$$t_{29} = a + 28d = -8d + 28d = 20d$$",
            },
            {
              mr: "विधान (II) वरून:\n$$t_{29} = 2(10d) = 2 \\times t_{19}$$",
              semi: "$$t_{29} = 2(10d) = 2 t_{19}$$",
              en: "Substituting $10d = t_{19}$ from (II):\n$$t_{29} = 2(10d) = 2t_{19}$$",
            },
          ],
          finalAnswer: {
            mr: "म्हणून $29$ वे पद हे $19$ व्या पदाच्या दुप्पट ($t_{29} = 2t_{19}$) आहे हे सिद्ध झाले.",
            semi: "Hence proved: $t_{29} = 2t_{19}$.",
            en: "Hence proved that the $29$th term is double the $19$th term ($t_{29} = 2t_{19}$).",
          },
          markingScheme: {
            mr: "$a = -8d$: **१½ गुण** • $t_{19} = 10d$: **१ गुण** • $t_{29} = 20d = 2t_{19}$ सिद्धता: **१½ गुण**.",
            semi: "$a = -8d$: **1½ Marks** • $t_{19}=10d$: **1 Mark** • Proof: **1½ Marks**.",
            en: "1½ Marks for $a = -8d$ • 1 Mark for $t_{19} = 10d$ • 1½ Marks for $t_{29} = 2t_{19}$.",
          },
        },
        {
          id: "2022-alg-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. १ • रेषीय समीकरण (HOTS)",
            semi: "Ch. 1 • Linear Equations (HOTS)",
            en: "Ch. 1 • Linear Equations (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "एका समद्विभुज त्रिकोणाची परिमिती $24$ सेमी आहे. एकरूप बाजूंची लांबी ही पायाच्या दुपटीपेक्षा $13$ सेमीने कमी आहे, तर त्या त्रिकोणाच्या सर्व बाजूंची लांबी काढा.",
            semi: "समद्विभुज त्रिकोणाची परिमिती $24\\text{ cm}$ आहे. एकरूप बाजू पायाच्या दुपटीपेक्षा $13\\text{ cm}$ ने कमी आहे, तर सर्व बाजूंची लांबी काढा.",
            en: "The perimeter of an isosceles triangle is $24\\text{ cm}$. The length of its congruent sides is $13\\text{ cm}$ less than twice the length of its base. Find the lengths of all sides of the triangle.",
          },
          answerChecks: [
            { label: { mr: "पाया (सेमी)", semi: "Base (cm)", en: "Base (cm)" }, accepted: ["10", "10 cm", "10 सेमी"] },
            { label: { mr: "प्रत्येक एकरूप बाजू (सेमी)", semi: "Congruent side (cm)", en: "Each congruent side (cm)" }, accepted: ["7", "7 cm", "7 सेमी"] },
          ],
          solutionDiagram: "2022-alg-q4-3-isosceles-sol",
          solutionSteps: [
            {
              mr: "समजा समद्विभुज त्रिकोणाच्या पायाची लांबी $= x$ सेमी, तर प्रत्येक एकरूप बाजूची लांबी $= (2x - 13)$ सेमी.",
              semi: "Let base $= x\\text{ cm}$, so each congruent side $= (2x - 13)\\text{ cm}$.",
              en: "Let length of the base be $x\\text{ cm}$ and each congruent side be $(2x - 13)\\text{ cm}$.",
            },
            {
              mr: "त्रिकोणाची परिमिती $= 24$ सेमी असल्याने:\n$$x + (2x - 13) + (2x - 13) = 24 \\implies 5x - 26 = 24$$",
              semi: "$$x + 2(2x - 13) = 24 \\implies 5x - 26 = 24$$",
              en: "Perimeter of the triangle is $24\\text{ cm}$:\n$$x + 2(2x - 13) = 24 \\implies x + 4x - 26 = 24 \\implies 5x = 50$$",
            },
            {
              mr: "$$5x = 50 \\implies x = 10\\text{ सेमी}$$\nएकरूप बाजूंची लांबी $= 2(10) - 13 = 20 - 13 = 7\\text{ सेमी}$.",
              semi: "$x = 10\\text{ cm}$; congruent side $= 2(10) - 13 = 7\\text{ cm}$.",
              en: "Thus base $x = 10\\text{ cm}$, and each congruent side $= 2(10) - 13 = 7\\text{ cm}$.",
            },
          ],
          finalAnswer: {
            mr: "त्रिकोणाच्या बाजूंची लांबी: **$10$ सेमी, $7$ सेमी व $7$ सेमी**",
            semi: "Sides: **$10\\text{ cm},\\ 7\\text{ cm},\\ 7\\text{ cm}$**",
            en: "The lengths of the sides of the triangle are **$10\\text{ cm},\\ 7\\text{ cm}$ and $7\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "बाजू मानणे: **१ गुण** • समीकरण $5x - 26 = 24$: **१ गुण** • पाया $10$ सेमी व बाजू $7$ सेमी: **२ गुण**.",
            semi: "Variables: **1 Mark** • Equation: **1 Mark** • Base $10$ & sides $7$: **2 Marks**.",
            en: "1 Mark for side expressions • 1 Mark for perimeter equation • 2 Marks for $10\\text{ cm}, 7\\text{ cm}, 7\\text{ cm}$.",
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
        mr: "२ पैकी कोणताही १ उपप्रश्न (३ गुण • सर्जनशील प्रश्न)",
        semi: "2 पैकी 1 उपप्रश्न (3 Marks • Creative Question)",
        en: "Attempt any 1 out of 2 subquestions (3 Marks)",
      },
      totalMarks: 3,
      attemptRule: "Any 1 of 2",
      questions: [
        {
          id: "2022-alg-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • संभाव्यता (सर्जनशील)",
            semi: "Ch. 5 • Probability (Creative)",
            en: "Ch. 5 • Probability (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "एका पिशवीत $8$ लाल व काही निळे चेंडू आहेत. पिशवीतून एक चेंडू यादृच्छिक पद्धतीने काढला असता लाल व निळा चेंडू मिळण्याची संभाव्यता यांचे गुणोत्तर $2 : 5$ आहे, तर पिशवीतील निळ्या चेंडूंची संख्या काढा.",
            semi: "पिशवीत $8$ लाल व काही निळे चेंडू आहेत. लाल व निळा चेंडू मिळण्याच्या संभाव्यतेचे गुणोत्तर $2 : 5$ असल्यास निळ्या चेंडूंची संख्या काढा.",
            en: "A bag contains $8$ red and some blue balls. One ball is drawn at random from the bag. If ratio of probability of getting red ball and blue ball is $2 : 5$, then find the number of blue balls.",
          },
          answerChecks: [
            { label: { mr: "निळे चेंडू", semi: "Number of blue balls", en: "Number of blue balls" }, accepted: ["20"] },
          ],
          solutionSteps: [
            {
              mr: "समजा पिशवीतील निळ्या चेंडूंची संख्या $= x$, तर एकूण चेंडू $n(S) = 8 + x$.",
              semi: "Let blue balls $= x \\implies n(S) = 8 + x$.",
              en: "Let number of blue balls be $x$. Then total balls $n(S) = 8 + x$.",
            },
            {
              mr: "लाल चेंडूची संभाव्यता $P(\\text{Red}) = \\dfrac{8}{8 + x}$ व निळ्या चेंडूची संभाव्यता $P(\\text{Blue}) = \\dfrac{x}{8 + x}$.",
              semi: "$P(\\text{Red}) = \\dfrac{8}{8 + x}$, $P(\\text{Blue}) = \\dfrac{x}{8 + x}$.",
              en: "$P(\\text{Red}) = \\dfrac{8}{8 + x}$ and $P(\\text{Blue}) = \\dfrac{x}{8 + x}$.",
            },
            {
              mr: "दिलेल्या अटीनुसार:\n$$\\frac{P(\\text{Red})}{P(\\text{Blue})} = \\frac{2}{5} \\implies \\frac{\\frac{8}{8+x}}{\\frac{x}{8+x}} = \\frac{2}{5} \\implies \\frac{8}{x} = \\frac{2}{5} \\implies 2x = 40 \\implies x = 20$$",
              semi: "$$\\frac{8}{x} = \\frac{2}{5} \\implies x = 20$$",
              en: "Given ratio:\n$$\\frac{P(\\text{Red})}{P(\\text{Blue})} = \\frac{2}{5} \\implies \\frac{8}{x} = \\frac{2}{5} \\implies 2x = 40 \\implies x = 20$$",
            },
          ],
          finalAnswer: {
            mr: "पिशवीत **$20$ निळे चेंडू** आहेत.",
            semi: "Number of blue balls $= \\mathbf{20}$",
            en: "Number of blue balls in the bag is **$20$**.",
          },
          markingScheme: {
            mr: "$n(S)=8+x$ व संभाव्यता: **१½ गुण** • गुणोत्तर व $x = 20$: **१½ गुण**.",
            semi: "Probabilities: **1½ Marks** • Ratio & $x=20$: **1½ Marks**.",
            en: "1½ Marks for probabilities • 1½ Marks for ratio equation & $x = 20$.",
          },
        },
        {
          id: "2022-alg-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • अंकगणिती श्रेढी (सर्जनशील)",
            semi: "Ch. 3 • Arithmetic Progression (Creative)",
            en: "Ch. 3 • Arithmetic Progression (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "त्रिकोणाच्या तीन कोनांची मापे अंकगणिती श्रेढीमध्ये आहेत. सर्वांत लहान कोनाचे माप साधारण फरकाच्या पाचपट आहे, तर त्या त्रिकोणाच्या तीनही कोनांची मापे काढा. (त्रिकोणाच्या कोनांची मापे $a,\\ a + d,\\ a + 2d$ घ्या.)",
            semi: "त्रिकोणाचे कोन A.P. मध्ये ($a, a+d, a+2d$) असून सर्वांत लहान कोन $d$ च्या $5$ पट आहे, तर तीनही कोन काढा.",
            en: "Measures of angles of a triangle are in A.P. The measure of smallest angle is five times of common difference. Find the measures of all angles of a triangle. (Assume the measures of angles as $a,\\ a + d,\\ a + 2d$)",
          },
          answerChecks: [
            { label: { mr: "लहान कोन (°)", semi: "Smallest (°)", en: "Smallest angle (°)" }, accepted: ["50", "50°"] },
            { label: { mr: "मधला कोन (°)", semi: "Middle (°)", en: "Middle angle (°)" }, accepted: ["60", "60°"] },
            { label: { mr: "मोठा कोन (°)", semi: "Largest (°)", en: "Largest angle (°)" }, accepted: ["70", "70°"] },
          ],
          solutionSteps: [
            {
              mr: "समजा त्रिकोणाचे तीन कोन $a,\\ a + d,\\ a + 2d$ आहेत ($d > 0$).\nत्रिकोणाच्या कोनांच्या बेरजेच्या गुणधर्मानुसार:\n$$a + (a + d) + (a + 2d) = 180^\\circ \\implies 3a + 3d = 180^\\circ \\implies a + d = 60^\\circ \\quad \\text{--- (I)}$$",
              semi: "$3a + 3d = 180^\\circ \\implies a + d = 60^\\circ \\text{ --- (I)}$.",
              en: "Sum of angles of a triangle is $180^\\circ$:\n$$a + (a + d) + (a + 2d) = 180^\\circ \\implies 3a + 3d = 180^\\circ \\implies a + d = 60^\\circ \\quad \\text{--- (I)}$$",
            },
            {
              mr: "दुसऱ्या अटीनुसार सर्वात लहान कोन $a = 5d$. ही किंमत (I) मध्ये ठेवू:\n$$5d + d = 60^\\circ \\implies 6d = 60^\\circ \\implies d = 10^\\circ$$",
              semi: "$a = 5d \\implies 6d = 60^\\circ \\implies d = 10^\\circ$.",
              en: "By second condition, $a = 5d$. Substituting into (I):\n$$5d + d = 60^\\circ \\implies 6d = 60^\\circ \\implies d = 10^\\circ$$",
            },
            {
              mr: "म्हणून $a = 5(10^\\circ) = 50^\\circ$, $a + d = 60^\\circ$ आणि $a + 2d = 70^\\circ$.",
              semi: "Angles: $50^\\circ, 60^\\circ, 70^\\circ$.",
              en: "Thus the angles are $a = 50^\\circ$, $a + d = 60^\\circ$, and $a + 2d = 70^\\circ$.",
            },
          ],
          finalAnswer: {
            mr: "त्रिकोणाच्या तीन कोनांची मापे: **$50^\\circ,\\ 60^\\circ,\\ 70^\\circ$**",
            semi: "Angles: **$50^\\circ,\\ 60^\\circ,\\ 70^\\circ$**",
            en: "The measures of the angles of the triangle are **$50^\\circ,\\ 60^\\circ$ and $70^\\circ$**.",
          },
          markingScheme: {
            mr: "$a + d = 60^\\circ$: **१ गुण** • $d = 10^\\circ$ व $a = 50^\\circ$: **१ गुण** • तिन्ही कोन $50^\\circ, 60^\\circ, 70^\\circ$: **१ गुण**.",
            semi: "$a+d=60$: **1 Mark** • $d=10$: **1 Mark** • $50^\\circ, 60^\\circ, 70^\\circ$: **1 Mark**.",
            en: "1 Mark for $a+d=60^\\circ$ • 1 Mark for $d=10^\\circ, a=50^\\circ$ • 1 Mark for $50^\\circ, 60^\\circ, 70^\\circ$.",
          },
        },
      ],
    },
  ],
};
