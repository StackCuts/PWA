import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2023_GEOMETRY: PyqPaper = {
  id: "2023-march-geometry",
  year: 2023,
  session: {
    mr: "मार्च २०२३",
    semi: "March 2023",
    en: "March 2023",
  },
  examDate: "15 March 2023",
  subject: "geometry",
  paperCode: "Code (71) • Board Official (15 Mar 2023)",
  durationMinutes: 120,
  maxMarks: 40,
  highlights: {
    mr: "मार्च २०२३ अधिकृत पेपर • ४० गुण, ६ प्रश्न आकृत्या, वर्तुळ प्रमेय, रचना व शंकूछेद",
    semi: "March 2023 Official • 40 Marks, 6 Figure Qs, Circle Theorem, Construction & Frustum",
    en: "March 2023 Board Paper • 40 Marks, 6 Figure Qs, Circle Theorem, Construction & Frustum",
  },
  boardNotes: [
    {
      mr: "(i) सर्व प्रश्न सोडविणे आवश्यक आहे.",
      semi: "(i) सर्व प्रश्न सोडविणे आवश्यक आहे (All questions are compulsory).",
      en: "(i) All questions are compulsory.",
    },
    {
      mr: "(ii) गणकयंत्राचा वापर करता येणार नाही. प्रश्नाच्या उजवीकडे दिलेल्या संख्या पूर्ण गुण दर्शवितात.",
      semi: "(ii) कॅल्क्युलेटर वापरता येणार नाही; उजवीकडील संख्या पूर्ण गुण दर्शवितात.",
      en: "(ii) Use of a calculator is not allowed. Numbers to the right indicate full marks.",
    },
    {
      mr: "(iii) आवश्यक त्या ठिकाणी उत्तराशेजारी आकृती काढावी; रचनेच्या सर्व खुणा स्पष्ट असाव्यात, त्या पुसू नयेत.",
      semi: "(iii) Draw proper figures wherever necessary; marks of construction must be clear and never erased.",
      en: "(iii) Draw proper figures wherever necessary. Marks of construction should be clear; do not erase them.",
    },
    {
      mr: "(iv) प्रमेयाची सिद्धता लिहिण्यासाठी आकृती आवश्यक आहे. बहुपर्यायी प्रश्नांमध्ये [प्र. 1(A)] फक्त प्रथम प्रयत्न ग्राह्य धरला जाईल.",
      semi: "(iv) Diagram is essential for theorem proof; in MCQs [Q.1(A)] only the first attempt is evaluated.",
      en: "(iv) Diagram is essential for writing the proof of the theorem. For MCQs [Q.1(A)], only the first attempt will be evaluated.",
    },
  ],
  sections: [
    {
      id: "q1a",
      shortNav: "Q.1(A)",
      title: {
        mr: "१. (A) पुढील प्रत्येक उपप्रश्नासाठी चार पर्यायी उत्तरे दिली आहेत. त्यांपैकी अचूक पर्याय निवडून त्याचे वर्णाक्षर लिहा :",
        semi: "1. (A) अचूक पर्याय निवडून वर्णाक्षर लिहा (Choose the correct alternative) :",
        en: "1. (A) For each of the following subquestions four alternative answers are given. Choose the correct alternative and write its alphabet :",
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
          id: "2023-geo-1a-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "mcq",
          prompt: {
            mr: "बाजूंच्या लांबी $a, b, c$ असलेल्या त्रिकोणामध्ये जर $a^2 + b^2 = c^2$ असेल तर तो कोणत्या प्रकारचा त्रिकोण असेल?",
            semi: "$a, b, c$ बाजू असलेल्या त्रिकोणात $a^2 + b^2 = c^2$ असल्यास तो कोणत्या प्रकारचा triangle असेल?",
            en: "If $a, b$ and $c$ are sides of a triangle and $a^2 + b^2 = c^2$, name the type of triangle.",
          },
          options: [
            { label: "A", text: { mr: "विशालकोन त्रिकोण", semi: "Obtuse angled triangle", en: "Obtuse angled triangle" } },
            { label: "B", text: { mr: "लघुकोन त्रिकोण", semi: "Acute angled triangle", en: "Acute angled triangle" } },
            { label: "C", text: { mr: "काटकोन त्रिकोण", semi: "Right-angled triangle", en: "Right-angled triangle" } },
            { label: "D", text: { mr: "समभुज त्रिकोण", semi: "Equilateral triangle", en: "Equilateral triangle" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "पायथागोरसच्या प्रमेयाच्या व्यत्यासानुसार, जर एका बाजूचा वर्ग हा इतर दोन बाजूंच्या वर्गांच्या बेरजेएवढा असेल ($a^2 + b^2 = c^2$), तर तो **काटकोन त्रिकोण** असतो.",
              semi: "Converse of Pythagoras theorem नुसार $a^2 + b^2 = c^2$ असल्यास तो **Right-angled triangle** असतो.",
              en: "By the converse of Pythagoras theorem, since the square of one side equals the sum of squares of the other two sides ($a^2 + b^2 = c^2$), the triangle is a **Right-angled triangle**.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) काटकोन त्रिकोण**",
            semi: "पर्याय **(C) Right-angled triangle**",
            en: "Option **(C) Right-angled triangle**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(C)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(C)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(C)**.",
          },
        },
        {
          id: "2023-geo-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (जीवांचे अंतर्छेदन)",
            semi: "Ch. 3 • Circle (Internal Chords)",
            en: "Ch. 3 • Circle (Intersecting Chords)",
          },
          type: "mcq",
          prompt: {
            mr: "एका वर्तुळाच्या जीवा $AB$ आणि जीवा $CD$ परस्परांना वर्तुळाच्या अंतर्भागात बिंदू $E$ मध्ये छेदतात. जर $AE = 4,\\ EB = 10,\\ CE = 8$, तर $ED =$ किती?",
            semi: "जीवा $AB$ व $CD$ अंतर्भागात $E$ मध्ये छेदतात. जर $AE = 4,\\ EB = 10,\\ CE = 8$, तर $ED =$ किती?",
            en: "Chords $AB$ and $CD$ of a circle intersect inside the circle at point $E$. If $AE = 4,\\ EB = 10,\\ CE = 8$, then find $ED$.",
          },
          options: [
            { label: "A", text: { mr: "$7$", semi: "$7$", en: "$7$" } },
            { label: "B", text: { mr: "$5$", semi: "$5$", en: "$5$" } },
            { label: "C", text: { mr: "$8$", semi: "$8$", en: "$8$" } },
            { label: "D", text: { mr: "$9$", semi: "$9$", en: "$9$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "जीवांच्या अंतर्छेदनाच्या प्रमेयानुसार:\n$$AE \\times EB = CE \\times ED \\implies 4 \\times 10 = 8 \\times ED \\implies ED = \\frac{40}{8} = 5$$",
              semi: "$$AE \\times EB = CE \\times ED \\implies 4 \\times 10 = 8 \\times ED \\implies ED = 5$$",
              en: "By theorem of internal division of chords:\n$$AE \\times EB = CE \\times ED \\implies 4 \\times 10 = 8 \\times ED \\implies ED = \\frac{40}{8} = 5$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $5$**",
            semi: "पर्याय **(B) $5$**",
            en: "Option **(B) $5$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
          },
        },
        {
          id: "2023-geo-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "mcq",
          prompt: {
            mr: "आरंभबिंदूचे निर्देशक $\\underline{\\qquad}$ असतात.",
            semi: "Origin चे co-ordinates $\\underline{\\qquad}$ असतात.",
            en: "Co-ordinates of origin are $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$(0, 0)$", semi: "$(0, 0)$", en: "$(0, 0)$" } },
            { label: "B", text: { mr: "$(0, 1)$", semi: "$(0, 1)$", en: "$(0, 1)$" } },
            { label: "C", text: { mr: "$(1, 0)$", semi: "$(1, 0)$", en: "$(1, 0)$" } },
            { label: "D", text: { mr: "$(1, 1)$", semi: "$(1, 1)$", en: "$(1, 1)$" } },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "X-अक्ष व Y-अक्ष जेथे छेदतात त्या आरंभबिंदूचे (Origin) निर्देशक **$(0, 0)$** असतात.",
              semi: "Origin चे निर्देशक **$(0, 0)$** असतात.",
              en: "The point of intersection of the X-axis and Y-axis is the origin, whose co-ordinates are **$(0, 0)$**.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(A) $(0, 0)$**",
            semi: "पर्याय **(A) $(0, 0)$**",
            en: "Option **(A) $(0, 0)$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(A)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(A)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(A)**.",
          },
        },
        {
          id: "2023-geo-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन (शंकू)",
            semi: "Ch. 7 • Mensuration (Cone)",
            en: "Ch. 7 • Mensuration (Cone)",
          },
          type: "mcq",
          prompt: {
            mr: "तळाची त्रिज्या $7$ सेमी व उंची $24$ सेमी असलेल्या शंकूची तिरकस उंची किती?",
            semi: "जर cone ची त्रिज्या $7\\text{ cm}$ व उंची $24\\text{ cm}$ असेल, तर slant height ($l$) किती?",
            en: "If radius of the base of cone is $7\\text{ cm}$ and height is $24\\text{ cm}$, then find its slant height.",
          },
          options: [
            { label: "A", text: { mr: "$23$ सेमी", semi: "$23\\text{ cm}$", en: "$23\\text{ cm}$" } },
            { label: "B", text: { mr: "$26$ सेमी", semi: "$26\\text{ cm}$", en: "$26\\text{ cm}$" } },
            { label: "C", text: { mr: "$31$ सेमी", semi: "$31\\text{ cm}$", en: "$31\\text{ cm}$" } },
            { label: "D", text: { mr: "$25$ सेमी", semi: "$25\\text{ cm}$", en: "$25\\text{ cm}$" } },
          ],
          correctOption: "D",
          solutionSteps: [
            {
              mr: "$$l = \\sqrt{r^2 + h^2} = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25\\text{ सेमी}$$",
              semi: "$$l = \\sqrt{7^2 + 24^2} = \\sqrt{625} = 25\\text{ cm}$$",
              en: "$$l = \\sqrt{r^2 + h^2} = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(D) $25$ सेमी**",
            semi: "पर्याय **(D) $25\\text{ cm}$**",
            en: "Option **(D) $25\\text{ cm}$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(D)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(D)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(D)**.",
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
          id: "2023-geo-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • समरूप त्रिकोणांच्या क्षेत्रफळांचे प्रमेय",
            semi: "Ch. 1 • Areas of Similar Triangles",
            en: "Ch. 1 • Areas of Similar Triangles",
          },
          type: "solve",
          prompt: {
            mr: "जर $\\triangle ABC \\sim \\triangle PQR$ आणि $\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\dfrac{16}{25}$, तर $AB : PQ$ किती?",
            semi: "जर $\\triangle ABC \\sim \\triangle PQR$ आणि $\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\dfrac{16}{25}$, तर $AB : PQ$ काढा.",
            en: "If $\\triangle ABC \\sim \\triangle PQR$ and $\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\dfrac{16}{25}$, then find $AB : PQ$.",
          },
          answerChecks: [
            { label: { mr: "$AB : PQ =$", semi: "$AB : PQ =$", en: "$AB : PQ =$" }, accepted: ["4:5", "4/5"] },
          ],
          solutionSteps: [
            {
              mr: "समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयानुसार:\n$$\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2} \\implies \\frac{16}{25} = \\frac{AB^2}{PQ^2}$$",
              semi: "$$\\frac{AB^2}{PQ^2} = \\frac{16}{25}$$",
              en: "By theorem of areas of similar triangles:\n$$\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2} \\implies \\frac{16}{25} = \\frac{AB^2}{PQ^2}$$",
            },
            {
              mr: "दोन्ही बाजूंचे वर्गमूळ घेऊन: $\\dfrac{AB}{PQ} = \\dfrac{4}{5}$, म्हणजेच **$AB : PQ = 4 : 5$**.",
              semi: "वर्गमूळ घेऊन: $\\dfrac{AB}{PQ} = \\dfrac{4}{5} \\implies AB : PQ = 4 : 5$.",
              en: "Taking square root on both sides: $\\dfrac{AB}{PQ} = \\dfrac{4}{5} \\implies AB : PQ = 4 : 5$.",
            },
          ],
          finalAnswer: {
            mr: "$AB : PQ = \\mathbf{4 : 5}$",
            semi: "$AB : PQ = \\mathbf{4 : 5}$",
            en: "$AB : PQ = \\mathbf{4 : 5}$",
          },
          markingScheme: {
            mr: "$\\frac{AB^2}{PQ^2} = \\frac{16}{25}$ मांडणी: **½ गुण** • उत्तर $4 : 5$: **½ गुण**.",
            semi: "Formula: **½ Mark** • $4:5$: **½ Mark**.",
            en: "½ Mark for area ratio formula • ½ Mark for $AB : PQ = 4 : 5$.",
          },
        },
        {
          id: "2023-geo-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • 30°-60°-90° त्रिकोण",
            semi: "Ch. 2 • 30°-60°-90° Theorem",
            en: "Ch. 2 • 30°-60°-90° Triangle Theorem",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle RST$ मध्ये, $\\angle S = 90^\\circ,\\ \\angle T = 30^\\circ,\\ RT = 12$ सेमी, तर $RS$ काढा.",
            semi: "$\\triangle RST$ मध्ये $\\angle S = 90^\\circ,\\ \\angle T = 30^\\circ,\\ RT = 12\\text{ cm}$, तर $RS$ काढा.",
            en: "In $\\triangle RST$, $\\angle S = 90^\\circ,\\ \\angle T = 30^\\circ,\\ RT = 12\\text{ cm}$, then find $RS$.",
          },
          answerChecks: [
            { label: { mr: "$RS$ (सेमी)", semi: "$RS$ (cm)", en: "$RS$ (cm)" }, accepted: ["6", "6 cm", "6 सेमी"] },
          ],
          solutionSteps: [
            {
              mr: "$\\triangle RST$ मध्ये $\\angle S = 90^\\circ$ आणि $\\angle T = 30^\\circ$, म्हणून उरलेला कोन $\\angle R = 60^\\circ$.",
              semi: "$\\triangle RST$ हा $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ त्रिकोण आहे.",
              en: "In $\\triangle RST$, $\\angle S = 90^\\circ, \\angle T = 30^\\circ \\implies \\angle R = 60^\\circ$.",
            },
            {
              mr: "$30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ त्रिकोणाच्या प्रमेयानुसार ($30^\\circ$ कोनासमोरील बाजू $RS$):\n$$RS = \\frac{1}{2} \\times RT = \\frac{1}{2} \\times 12 = 6\\text{ सेमी}$$",
              semi: "$$RS = \\frac{1}{2} RT = \\frac{1}{2} \\times 12 = 6\\text{ cm}$$",
              en: "By $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ triangle theorem (side opposite $30^\\circ$):\n$$RS = \\frac{1}{2} RT = \\frac{1}{2} \\times 12 = 6\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "$RS = \\mathbf{6\\text{ सेमी}}$",
            semi: "$RS = \\mathbf{6\\text{ cm}}$",
            en: "$RS = \\mathbf{6\\text{ cm}}$",
          },
          markingScheme: {
            mr: "$RS = \\frac{1}{2} RT$ गुणधर्म: **½ गुण** • उत्तर $6$ सेमी: **½ गुण**.",
            semi: "Property: **½ Mark** • $RS = 6\\text{ cm}$: **½ Mark**.",
            en: "½ Mark for $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ property • ½ Mark for $RS = 6\\text{ cm}$.",
          },
        },
        {
          id: "2023-geo-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "solve",
          prompt: {
            mr: "एका वर्तुळाची त्रिज्या $5$ सेमी आहे, तर त्या वर्तुळातील सर्वात मोठ्या जीवेची लांबी किती?",
            semi: "वर्तुळाची त्रिज्या $5\\text{ cm}$ असल्यास सर्वात मोठ्या chord ची लांबी किती?",
            en: "If radius of a circle is $5\\text{ cm}$, then find the length of longest chord of a circle.",
          },
          answerChecks: [
            { label: { mr: "सर्वात मोठी जीवा (सेमी)", semi: "Longest chord (cm)", en: "Longest chord (cm)" }, accepted: ["10", "10 cm", "10 सेमी"] },
          ],
          solutionSteps: [
            {
              mr: "वर्तुळाचा व्यास ही वर्तुळाची सर्वात मोठी जीवा असते:\n$$\\text{सर्वात मोठ्या जीवेची लांबी} = \\text{व्यास} = 2 \\times \\text{त्रिज्या} = 2 \\times 5 = 10\\text{ सेमी}$$",
              semi: "Diameter ही सर्वात मोठी chord असते $= 2 \\times 5 = 10\\text{ cm}$.",
              en: "Diameter is the longest chord of a circle:\n$$\\text{Length of longest chord} = 2 \\times \\text{radius} = 2 \\times 5 = 10\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "सर्वात मोठ्या जीवेची लांबी $= \\mathbf{10\\text{ सेमी}}$",
            semi: "Longest chord $= \\mathbf{10\\text{ cm}}$",
            en: "The length of the longest chord is **$10\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "व्यास $= 2r$ सूत्र: **½ गुण** • उत्तर $10$ सेमी: **½ गुण**.",
            semi: "Diameter $= 2r$: **½ Mark** • $10\\text{ cm}$: **½ Mark**.",
            en: "½ Mark for stating diameter is longest chord • ½ Mark for $10\\text{ cm}$.",
          },
        },
        {
          id: "2023-geo-1b-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • अंतराचे सूत्र",
            semi: "Ch. 5 • Distance Formula",
            en: "Ch. 5 • Distance Formula",
          },
          type: "solve",
          prompt: {
            mr: "$O(0, 0)$ आणि $P(3, 4)$ या दोन बिंदूंतील अंतर काढा.",
            semi: "$O(0, 0)$ व $P(3, 4)$ या बिंदूंतील अंतर काढा.",
            en: "Find the distance between the points $O(0, 0)$ and $P(3, 4)$.",
          },
          answerChecks: [
            { label: { mr: "$d(O, P) =$", semi: "$d(O, P) =$", en: "$d(O, P) =$" }, accepted: ["5", "5 units", "5 एकक"] },
          ],
          solutionSteps: [
            {
              mr: "आरंभबिंदू $O(0, 0)$ पासून बिंदू $P(x, y)$ चे अंतर $= \\sqrt{x^2 + y^2}$:\n$$d(O, P) = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$",
              semi: "$$d(O, P) = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$$",
              en: "Distance from origin $O(0, 0)$ to $P(3, 4)$:\n$$d(O, P) = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\text{ units}$$",
            },
          ],
          finalAnswer: {
            mr: "$d(O, P) = \\mathbf{5\\text{ एकक}}$",
            semi: "$d(O, P) = \\mathbf{5\\text{ units}}$",
            en: "Distance between $O$ and $P$ is **$5\\text{ units}$**.",
          },
          markingScheme: {
            mr: "अंतराचे सूत्र व मांडणी: **½ गुण** • उत्तर $5$: **½ गुण**.",
            semi: "Distance formula: **½ Mark** • $5$: **½ Mark**.",
            en: "½ Mark for distance formula • ½ Mark for $5\\text{ units}$.",
          },
        },
      ],
    },
    {
      id: "q2a",
      shortNav: "Q.2(A)",
      title: {
        mr: "२. (A) खालील कृती पूर्ण करून पुन्हा लिहा (कोणत्याही दोन) :",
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
          id: "2023-geo-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • अंतर्लिखित कोनाचे प्रमेय",
            semi: "Ch. 3 • Inscribed Angle Theorem",
            en: "Ch. 3 • Inscribed Angle Theorem",
          },
          type: "activity",
          diagram: "2023-geo-q2a-1-inscribed",
          prompt: {
            mr: "वरील आकृतीत $\\angle L = 35^\\circ$ असेल, तर (i) $m(\\text{कंस } MN)$ आणि (ii) $m(\\text{कंस } MLN)$ काढा.",
            semi: "आकृतीत $\\angle L = 35^\\circ$ असेल, तर (i) $m(\\text{arc } MN)$ व (ii) $m(\\text{arc } MLN)$ काढण्याची कृती पूर्ण करा.",
            en: "In the above figure, $\\angle L = 35^\\circ$, find : (i) $m(\\text{arc } MN)$ (ii) $m(\\text{arc } MLN)$.",
          },
          activityLines: [
            {
              template: {
                mr: "i. $\\angle L = \\dfrac{1}{2}\\ m(\\text{कंस } MN)$  (अंतर्लिखित कोनाचे प्रमेय)",
                semi: "i. $\\angle L = \\dfrac{1}{2}\\ m(\\text{arc } MN)$  (By inscribed angle theorem)",
                en: "i. $\\angle L = \\dfrac{1}{2}\\ m(\\text{arc } MN)$  (By inscribed angle theorem)",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[box:0]] $= \\dfrac{1}{2}\\ m(\\text{कंस } MN)$",
                semi: "$\\therefore$ [[box:0]] $= \\dfrac{1}{2}\\ m(\\text{arc } MN)$",
                en: "$\\therefore$ [[box:0]] $= \\dfrac{1}{2}\\ m(\\text{arc } MN)$",
              },
            },
            {
              template: {
                mr: "$\\therefore 2 \\times 35 = m(\\text{कंस } MN) \\implies m(\\text{कंस } MN) =$ [[box:1]]",
                semi: "$\\therefore 2 \\times 35 = m(\\text{arc } MN) \\implies m(\\text{arc } MN) =$ [[box:1]]",
                en: "$\\therefore 2 \\times 35 = m(\\text{arc } MN) \\implies m(\\text{arc } MN) =$ [[box:1]]",
              },
            },
            {
              template: {
                mr: "ii. $m(\\text{कंस } MLN) =$ [[box:2]] $-\\ m(\\text{कंस } MN)$  [कंसाच्या मापाची व्याख्या]",
                semi: "ii. $m(\\text{arc } MLN) =$ [[box:2]] $-\\ m(\\text{arc } MN)$  [Definition of measure of arc]",
                en: "ii. $m(\\text{arc } MLN) =$ [[box:2]] $-\\ m(\\text{arc } MN)$  [Definition of measure of arc]",
              },
            },
            {
              template: {
                mr: "$= 360^\\circ - 70^\\circ \\implies m(\\text{कंस } MLN) =$ [[box:3]]",
                semi: "$= 360^\\circ - 70^\\circ \\implies m(\\text{arc } MLN) =$ [[box:3]]",
                en: "$= 360^\\circ - 70^\\circ \\implies m(\\text{arc } MLN) =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$35^\\circ$", semi: "$35^\\circ$", en: "$35^\\circ$" },
            { mr: "$70^\\circ$", semi: "$70^\\circ$", en: "$70^\\circ$" },
            { mr: "$360^\\circ$", semi: "$360^\\circ$", en: "$360^\\circ$" },
            { mr: "$290^\\circ$", semi: "$290^\\circ$", en: "$290^\\circ$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$35^\\circ$", semi: "$35^\\circ$", en: "$35^\\circ$" },
              { mr: "$70^\\circ$", semi: "$70^\\circ$", en: "$70^\\circ$" },
              { mr: "$17.5^\\circ$", semi: "$17.5^\\circ$", en: "$17.5^\\circ$" },
              { mr: "$55^\\circ$", semi: "$55^\\circ$", en: "$55^\\circ$" },
            ],
            [
              { mr: "$70^\\circ$", semi: "$70^\\circ$", en: "$70^\\circ$" },
              { mr: "$35^\\circ$", semi: "$35^\\circ$", en: "$35^\\circ$" },
              { mr: "$140^\\circ$", semi: "$140^\\circ$", en: "$140^\\circ$" },
              { mr: "$105^\\circ$", semi: "$105^\\circ$", en: "$105^\\circ$" },
            ],
            [
              { mr: "$360^\\circ$", semi: "$360^\\circ$", en: "$360^\\circ$" },
              { mr: "$180^\\circ$", semi: "$180^\\circ$", en: "$180^\\circ$" },
              { mr: "$90^\\circ$", semi: "$90^\\circ$", en: "$90^\\circ$" },
              { mr: "$270^\\circ$", semi: "$270^\\circ$", en: "$270^\\circ$" },
            ],
            [
              { mr: "$290^\\circ$", semi: "$290^\\circ$", en: "$290^\\circ$" },
              { mr: "$110^\\circ$", semi: "$110^\\circ$", en: "$110^\\circ$" },
              { mr: "$280^\\circ$", semi: "$280^\\circ$", en: "$280^\\circ$" },
              { mr: "$250^\\circ$", semi: "$250^\\circ$", en: "$250^\\circ$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "अंतर्लिखित कोनाचे माप त्याच्या आंतरखंडित कंसाच्या निम्मे असते: $35^\\circ = \\frac{1}{2} m(\\text{कंस } MN) \\implies m(\\text{कंस } MN) = 70^\\circ$.",
              semi: "$m(\\text{arc } MN) = 2 \\times 35^\\circ = 70^\\circ$.",
              en: "By inscribed angle theorem, $m(\\text{arc } MN) = 2 \\times 35^\\circ = 70^\\circ$.",
            },
            {
              mr: "विशाल कंसाचे माप $= 360^\\circ - 70^\\circ = 290^\\circ$.",
              semi: "$m(\\text{arc } MLN) = 360^\\circ - 70^\\circ = 290^\\circ$.",
              en: "Measure of major arc $MLN = 360^\\circ - m(\\text{arc } MN) = 360^\\circ - 70^\\circ = 290^\\circ$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `35°`, `70°`, `360°`, `290°`",
            semi: "Boxes: `35°`, `70°`, `360°`, `290°`",
            en: "Boxes: `35°`, `70°`, `360°`, `290°`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (४ $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct box: **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct box (4 × ½ = **2 Marks**).",
          },
        },
        {
          id: "2023-geo-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती (नित्यसमानता)",
            semi: "Ch. 6 • Trigonometry (Identity)",
            en: "Ch. 6 • Trigonometry (Identity)",
          },
          type: "activity",
          prompt: {
            mr: "सिद्ध करा :\n$$\\cot\\theta + \\tan\\theta = \\text{cosec}\\,\\theta \\times \\sec\\theta$$",
            semi: "सिद्ध करा (Show that) :\n$$\\cot\\theta + \\tan\\theta = \\text{cosec}\\,\\theta \\times \\sec\\theta$$",
            en: "Show that :\n$$\\cot\\theta + \\tan\\theta = \\text{cosec}\\,\\theta \\times \\sec\\theta$$",
          },
          activityLines: [
            {
              template: {
                mr: "डावी बाजू $= \\cot\\theta + \\tan\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta} + \\dfrac{\\sin\\theta}{\\cos\\theta}$",
                semi: "L.H.S. $= \\cot\\theta + \\tan\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta} + \\dfrac{\\sin\\theta}{\\cos\\theta}$",
                en: "L.H.S. $= \\cot\\theta + \\tan\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta} + \\dfrac{\\sin\\theta}{\\cos\\theta}$",
              },
            },
            {
              template: {
                mr: "$=$ [[frac:[[box:0]] $+$ [[box:1]]|$\\sin\\theta \\times \\cos\\theta$]]",
                semi: "$=$ [[frac:[[box:0]] $+$ [[box:1]]|$\\sin\\theta \\times \\cos\\theta$]]",
                en: "$=$ [[frac:[[box:0]] $+$ [[box:1]]|$\\sin\\theta \\times \\cos\\theta$]]",
              },
            },
            {
              template: {
                mr: "$=$ [[frac:$1$|$\\sin\\theta \\times \\cos\\theta$]] $\\quad \\ldots$ [[box:2]]",
                semi: "$=$ [[frac:$1$|$\\sin\\theta \\times \\cos\\theta$]] $\\quad \\ldots$ [[box:2]]",
                en: "$=$ [[frac:$1$|$\\sin\\theta \\times \\cos\\theta$]] $\\quad \\ldots$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$= \\dfrac{1}{\\sin\\theta} \\times$ [[frac:$1$|[[box:3]]]] $= \\text{cosec}\\,\\theta \\times \\sec\\theta =$ उजवी बाजू",
                semi: "$= \\dfrac{1}{\\sin\\theta} \\times$ [[frac:$1$|[[box:3]]]] $= \\text{cosec}\\,\\theta \\times \\sec\\theta =$ R.H.S.",
                en: "$= \\dfrac{1}{\\sin\\theta} \\times$ [[frac:$1$|[[box:3]]]] $= \\text{cosec}\\,\\theta \\times \\sec\\theta =$ R.H.S.",
              },
            },
          ],
          activityBoxes: [
            { mr: "$\\cos^2\\theta$", semi: "$\\cos^2\\theta$", en: "$\\cos^2\\theta$" },
            { mr: "$\\sin^2\\theta$", semi: "$\\sin^2\\theta$", en: "$\\sin^2\\theta$" },
            { mr: "$\\sin^2\\theta + \\cos^2\\theta = 1$", semi: "$\\sin^2\\theta + \\cos^2\\theta = 1$", en: "$\\sin^2\\theta + \\cos^2\\theta = 1$" },
            { mr: "$\\cos\\theta$", semi: "$\\cos\\theta$", en: "$\\cos\\theta$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$\\cos^2\\theta$", semi: "$\\cos^2\\theta$", en: "$\\cos^2\\theta$" },
              { mr: "$\\cos\\theta$", semi: "$\\cos\\theta$", en: "$\\cos\\theta$" },
              { mr: "$1$", semi: "$1$", en: "$1$" },
              { mr: "$\\tan^2\\theta$", semi: "$\\tan^2\\theta$", en: "$\\tan^2\\theta$" },
            ],
            [
              { mr: "$\\sin^2\\theta$", semi: "$\\sin^2\\theta$", en: "$\\sin^2\\theta$" },
              { mr: "$\\sin\\theta$", semi: "$\\sin\\theta$", en: "$\\sin\\theta$" },
              { mr: "$\\sec^2\\theta$", semi: "$\\sec^2\\theta$", en: "$\\sec^2\\theta$" },
              { mr: "$1$", semi: "$1$", en: "$1$" },
            ],
            [
              { mr: "$\\sin^2\\theta + \\cos^2\\theta = 1$", semi: "$\\sin^2\\theta + \\cos^2\\theta = 1$", en: "$\\sin^2\\theta + \\cos^2\\theta = 1$" },
              { mr: "$1 + \\tan^2\\theta = \\sec^2\\theta$", semi: "$1 + \\tan^2\\theta = \\sec^2\\theta$", en: "$1 + \\tan^2\\theta = \\sec^2\\theta$" },
              { mr: "$1 + \\cot^2\\theta = \\text{cosec}^2\\theta$", semi: "$1 + \\cot^2\\theta = \\text{cosec}^2\\theta$", en: "$1 + \\cot^2\\theta = \\text{cosec}^2\\theta$" },
              { mr: "$\\tan\\theta \\cdot \\cot\\theta = 1$", semi: "$\\tan\\theta \\cdot \\cot\\theta = 1$", en: "$\\tan\\theta \\cdot \\cot\\theta = 1$" },
            ],
            [
              { mr: "$\\cos\\theta$", semi: "$\\cos\\theta$", en: "$\\cos\\theta$" },
              { mr: "$\\sin\\theta$", semi: "$\\sin\\theta$", en: "$\\sin\\theta$" },
              { mr: "$\\sec\\theta$", semi: "$\\sec\\theta$", en: "$\\sec\\theta$" },
              { mr: "$\\cot\\theta$", semi: "$\\cot\\theta$", en: "$\\cot\\theta$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "छेद समान करून $\\dfrac{\\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta \\cos\\theta}$ मिळते.",
              semi: "Cross multiplying gives $\\dfrac{\\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta \\cdot \\cos\\theta}$.",
              en: "Adding the fractions gives $\\dfrac{\\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta \\times \\cos\\theta}$.",
            },
            {
              mr: "नित्यसमानता $\\sin^2\\theta + \\cos^2\\theta = 1$ वापरून $\\dfrac{1}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta} = \\text{cosec}\\,\\theta \\times \\sec\\theta$ मिळते.",
              semi: "Since $\\sin^2\\theta + \\cos^2\\theta = 1$, $\\dfrac{1}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta} = \\text{cosec}\\,\\theta \\cdot \\sec\\theta$.",
              en: "Using $\\sin^2\\theta + \\cos^2\\theta = 1$, we get $\\dfrac{1}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta} = \\text{cosec}\\,\\theta \\times \\sec\\theta$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `cos²θ`, `sin²θ`, `sin²θ + cos²θ = 1`, `cosθ`",
            semi: "Boxes: `cos²θ`, `sin²θ`, `sin²θ + cos²θ = 1`, `cosθ`",
            en: "Boxes: `cos²θ`, `sin²θ`, `sin²θ + cos²θ = 1`, `cosθ`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (४ $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct box: **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct box (4 × ½ = **2 Marks**).",
          },
        },
        {
          id: "2023-geo-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन (गोल)",
            semi: "Ch. 7 • Mensuration (Sphere)",
            en: "Ch. 7 • Mensuration (Sphere)",
          },
          type: "activity",
          prompt: {
            mr: "एका गोलाची त्रिज्या $7$ सेमी असेल, तर त्याचे वक्रपृष्ठफळ (पृष्ठफळ) काढा :",
            semi: "$7\\text{ cm}$ त्रिज्येच्या sphere चे surface area काढण्याची कृती पूर्ण करा :",
            en: "Find the surface area of a sphere of radius $7\\text{ cm}$ :",
          },
          activityLines: [
            {
              template: {
                mr: "गोलाचे वक्रपृष्ठफळ $= 4\\pi r^2$",
                semi: "Surface area of the sphere $= 4\\pi r^2$",
                en: "The surface area of the sphere $= 4\\pi r^2$",
              },
            },
            {
              template: {
                mr: "$= 4 \\times \\dfrac{22}{7} \\times$ [[box:0]] $^2$",
                semi: "$= 4 \\times \\dfrac{22}{7} \\times$ [[box:0]] $^2$",
                en: "$= 4 \\times \\dfrac{22}{7} \\times$ [[box:0]] $^2$",
              },
            },
            {
              template: {
                mr: "$= 4 \\times \\dfrac{22}{7} \\times$ [[box:1]]",
                semi: "$= 4 \\times \\dfrac{22}{7} \\times$ [[box:1]]",
                en: "$= 4 \\times \\dfrac{22}{7} \\times$ [[box:1]]",
              },
            },
            {
              template: {
                mr: "$=$ [[box:2]] $\\times 7$",
                semi: "$=$ [[box:2]] $\\times 7$",
                en: "$=$ [[box:2]] $\\times 7$",
              },
            },
            {
              template: {
                mr: "$\\therefore$ गोलाचे वक्रपृष्ठफळ $=$ [[box:3]] $\\text{सेमी}^2$",
                semi: "$\\therefore$ Surface area of the sphere $=$ [[box:3]] $\\text{sq.cm}$",
                en: "$\\therefore$ The surface area of the sphere $=$ [[box:3]] $\\text{sq.cm}$",
              },
            },
          ],
          activityBoxes: [
            { mr: "7", semi: "7", en: "7" },
            { mr: "49", semi: "49", en: "49" },
            { mr: "88", semi: "88", en: "88" },
            { mr: "616", semi: "616", en: "616" },
          ],
          activityBoxChoices: [
            [
              { mr: "7", semi: "7", en: "7" },
              { mr: "14", semi: "14", en: "14" },
              { mr: "49", semi: "49", en: "49" },
              { mr: "22", semi: "22", en: "22" },
            ],
            [
              { mr: "49", semi: "49", en: "49" },
              { mr: "14", semi: "14", en: "14" },
              { mr: "21", semi: "21", en: "21" },
              { mr: "7", semi: "7", en: "7" },
            ],
            [
              { mr: "88", semi: "88", en: "88" },
              { mr: "44", semi: "44", en: "44" },
              { mr: "28", semi: "28", en: "28" },
              { mr: "154", semi: "154", en: "154" },
            ],
            [
              { mr: "616", semi: "616", en: "616" },
              { mr: "154", semi: "154", en: "154" },
              { mr: "308", semi: "308", en: "308" },
              { mr: "628", semi: "628", en: "628" },
            ],
          ],
          solutionSteps: [
            {
              mr: "$4 \\times \\frac{22}{7} \\times 7^2 = 4 \\times \\frac{22}{7} \\times 49 = 88 \\times 7 = 616\\text{ चौ. सेमी}$.",
              semi: "$4 \\times \\frac{22}{7} \\times 49 = 88 \\times 7 = 616\\text{ sq.cm}$.",
              en: "Substituting $r = 7$: $4 \\times \\frac{22}{7} \\times 49 = 88 \\times 7 = 616\\text{ sq.cm}$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `7`, `49`, `88`, `616` ($616\\text{ सेमी}^2$)",
            semi: "Boxes: `7`, `49`, `88`, `616` ($616\\text{ sq.cm}$)",
            en: "Boxes: `7`, `49`, `88`, `616` ($616\\text{ sq.cm}$)",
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
        mr: "२. (B) खालील उपप्रश्न सोडवा (कोणतेही चार) :",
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
          id: "2023-geo-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • तीन समांतर रेषा व छेदिकांचा गुणधर्म",
            semi: "Ch. 1 • Property of Three Parallel Lines",
            en: "Ch. 1 • Three Parallel Lines & Transversals",
          },
          type: "solve",
          diagram: "2023-geo-q2b-1-trapezium",
          prompt: {
            mr: "समलंब चौकोन $ABCD$ मध्ये, बाजू $AB \\parallel$ बाजू $PQ \\parallel$ बाजू $DC$. जर $AP = 15,\\ PD = 12,\\ QC = 14$, तर $BQ$ काढा.",
            semi: "समलंब चौकोन $ABCD$ मध्ये $AB \\parallel PQ \\parallel DC$, $AP = 15,\\ PD = 12,\\ QC = 14$, तर $BQ$ काढा.",
            en: "In trapezium $ABCD$, side $AB \\parallel$ side $PQ \\parallel$ side $DC$, $AP = 15,\\ PD = 12,\\ QC = 14$, find $BQ$.",
          },
          answerChecks: [
            { label: { mr: "$BQ =$", semi: "$BQ =$", en: "$BQ =$" }, accepted: ["17.5", "35/2"] },
          ],
          solutionSteps: [
            {
              mr: "समलंब चौकोन $ABCD$ मध्ये, बाजू $AB \\parallel$ बाजू $PQ \\parallel$ बाजू $DC$ आहे.",
              semi: "Given: $AB \\parallel PQ \\parallel DC$.",
              en: "In trapezium $ABCD$, side $AB \\parallel$ side $PQ \\parallel$ side $DC$.",
            },
            {
              mr: "तीन समांतर रेषा व त्यांच्या छेदिकांच्या गुणधर्मानुसार:\n$$\\frac{AP}{PD} = \\frac{BQ}{QC} \\implies \\frac{15}{12} = \\frac{BQ}{14}$$",
              semi: "By property of three parallel lines and transversals:\n$$\\frac{15}{12} = \\frac{BQ}{14}$$",
              en: "By the property of three parallel lines and their transversals:\n$$\\frac{AP}{PD} = \\frac{BQ}{QC} \\implies \\frac{15}{12} = \\frac{BQ}{14}$$",
            },
            {
              mr: "$$BQ = \\frac{15 \\times 14}{12} = \\frac{5 \\times 7}{2} = \\frac{35}{2} = 17.5$$",
              semi: "$$BQ = \\frac{15 \\times 14}{12} = 17.5$$",
              en: "$$BQ = \\frac{15 \\times 14}{12} = \\frac{5 \\times 14}{4} = \\frac{35}{2} = 17.5\\text{ units}$$",
            },
          ],
          finalAnswer: {
            mr: "$BQ = \\mathbf{17.5}$",
            semi: "$BQ = \\mathbf{17.5}$",
            en: "$BQ = \\mathbf{17.5}$",
          },
          markingScheme: {
            mr: "गुणधर्म व गुणोत्तर मांडणी: **१ गुण** • आकडेमोड व $BQ = 17.5$: **१ गुण**.",
            semi: "Property & ratio: **1 Mark** • $BQ = 17.5$: **1 Mark**.",
            en: "1 Mark for three parallel lines property • 1 Mark for $BQ = 17.5$.",
          },
        },
        {
          id: "2023-geo-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "solve",
          prompt: {
            mr: "एका आयताची लांबी $35$ सेमी व रुंदी $12$ सेमी आहे, तर त्या आयताच्या कर्णाची लांबी काढा.",
            semi: "एका rectangle ची लांबी $35\\text{ cm}$ व रुंदी $12\\text{ cm}$ आहे, तर त्याचा diagonal काढा.",
            en: "Find the length of diagonal of a rectangle whose length is $35\\text{ cm}$ and breadth is $12\\text{ cm}$.",
          },
          answerChecks: [
            { label: { mr: "कर्ण (सेमी)", semi: "Diagonal (cm)", en: "Diagonal (cm)" }, accepted: ["37", "37 cm", "37 सेमी"] },
          ],
          solutionSteps: [
            {
              mr: "समजा आयत $ABCD$ ची लांबी $BC = 35$ सेमी व रुंदी $AB = 12$ सेमी आहे. आयताचा प्रत्येक कोन $90^\\circ$ असतो.",
              semi: "आयताचे कोन काटकोन असल्याने $\\triangle ABC$ काटकोन त्रिकोण आहे.",
              en: "Let length $= 35\\text{ cm}$ and breadth $= 12\\text{ cm}$. Every angle of a rectangle is $90^\\circ$.",
            },
            {
              mr: "पायथागोरसच्या प्रमेयानुसार:\n$$\\text{कर्ण}^2 = 35^2 + 12^2 = 1225 + 144 = 1369$$\n$$\\text{कर्ण} = \\sqrt{1369} = 37\\text{ सेमी}$$",
              semi: "$$\\text{Diagonal} = \\sqrt{35^2 + 12^2} = \\sqrt{1369} = 37\\text{ cm}$$",
              en: "By Pythagoras theorem:\n$$\\text{Diagonal} = \\sqrt{35^2 + 12^2} = \\sqrt{1225 + 144} = \\sqrt{1369} = 37\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "आयताच्या कर्णाची लांबी $= \\mathbf{37\\text{ सेमी}}$",
            semi: "Diagonal $= \\mathbf{37\\text{ cm}}$",
            en: "The length of the diagonal is **$37\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "पायथागोरस प्रमेय मांडणी ($35^2 + 12^2$): **१ गुण** • उत्तर $37$ सेमी: **१ गुण**.",
            semi: "Pythagoras equation: **1 Mark** • $37\\text{ cm}$: **1 Mark**.",
            en: "1 Mark for Pythagoras theorem setup • 1 Mark for $37\\text{ cm}$.",
          },
        },
        {
          id: "2023-geo-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळकंस (कंसांचे माप)",
            semi: "Ch. 3 • Arc of a Circle",
            en: "Ch. 3 • Measure of an Arc",
          },
          type: "solve",
          diagram: "2023-geo-q2b-3-arc",
          prompt: {
            mr: "आकृतीमध्ये, केंद्र $C$ असलेल्या वर्तुळावर $G, D, E$ आणि $F$ हे बिंदू आहेत. $\\angle ECF$ चे माप $70^\\circ$ आणि कंस $DGF$ चे माप $200^\\circ$ असेल, तर कंस $DE$ आणि कंस $DEF$ यांची मापे ठरवा.",
            semi: "केंद्र $C$ असलेल्या वर्तुळावर $G, D, E, F$ बिंदू आहेत. $\\angle ECF = 70^\\circ$, $m(\\text{arc } DGF) = 200^\\circ$, तर $m(\\text{arc } DE)$ व $m(\\text{arc } DEF)$ काढा.",
            en: "In the given figure, points $G, D, E$ and $F$ are concyclic points of a circle with centre $C$. $\\angle ECF = 70^\\circ$, $m(\\text{arc } DGF) = 200^\\circ$. Find $m(\\text{arc } DE)$ and $m(\\text{arc } DEF)$.",
          },
          answerChecks: [
            { label: { mr: "$m(\\text{कंस } DE)$ (°)", semi: "$m(\\text{arc } DE)$ (°)", en: "$m(\\text{arc } DE)$ (°)" }, accepted: ["90", "90°"] },
            { label: { mr: "$m(\\text{कंस } DEF)$ (°)", semi: "$m(\\text{arc } DEF)$ (°)", en: "$m(\\text{arc } DEF)$ (°)" }, accepted: ["160", "160°"] },
          ],
          solutionSteps: [
            {
              mr: "केंद्रीय कोनाच्या व्याख्येनुसार: $m(\\text{कंस } EF) = m\\angle ECF = 70^\\circ$.",
              semi: "$m(\\text{arc } EF) = m\\angle ECF = 70^\\circ$.",
              en: "By definition of measure of minor arc: $m(\\text{arc } EF) = m\\angle ECF = 70^\\circ$.",
            },
            {
              mr: "संपूर्ण वर्तुळाचे माप $360^\\circ$ असते:\n$$m(\\text{कंस } DGF) + m(\\text{कंस } DE) + m(\\text{कंस } EF) = 360^\\circ$$\n$$200^\\circ + m(\\text{कंस } DE) + 70^\\circ = 360^\\circ \\implies m(\\text{कंस } DE) = 360^\\circ - 270^\\circ = 90^\\circ$$",
              semi: "$$200^\\circ + m(\\text{arc } DE) + 70^\\circ = 360^\\circ \\implies m(\\text{arc } DE) = 90^\\circ$$",
              en: "Sum of measures of all arcs of a circle is $360^\\circ$:\n$$200^\\circ + m(\\text{arc } DE) + 70^\\circ = 360^\\circ \\implies m(\\text{arc } DE) = 90^\\circ$$",
            },
            {
              mr: "कंसांच्या बेरजेच्या गुणधर्मानुसार:\n$$m(\\text{कंस } DEF) = m(\\text{कंस } DE) + m(\\text{कंस } EF) = 90^\\circ + 70^\\circ = 160^\\circ$$",
              semi: "$$m(\\text{arc } DEF) = 90^\\circ + 70^\\circ = 160^\\circ$$",
              en: "By arc addition property:\n$$m(\\text{arc } DEF) = m(\\text{arc } DE) + m(\\text{arc } EF) = 90^\\circ + 70^\\circ = 160^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "$m(\\text{कंस } DE) = \\mathbf{90^\\circ}$, $m(\\text{कंस } DEF) = \\mathbf{160^\\circ}$",
            semi: "$m(\\text{arc } DE) = \\mathbf{90^\\circ}$, $m(\\text{arc } DEF) = \\mathbf{160^\\circ}$",
            en: "$m(\\text{arc } DE) = \\mathbf{90^\\circ}$ and $m(\\text{arc } DEF) = \\mathbf{160^\\circ}$.",
          },
          markingScheme: {
            mr: "$m(\\text{कंस } EF) = 70^\\circ$ व $m(\\text{कंस } DE) = 90^\\circ$: **१ गुण** • $m(\\text{कंस } DEF) = 160^\\circ$: **१ गुण**.",
            semi: "$m(\\text{arc } DE) = 90^\\circ$: **1 Mark** • $m(\\text{arc } DEF) = 160^\\circ$: **1 Mark**.",
            en: "1 Mark for $m(\\text{arc } DE) = 90^\\circ$ • 1 Mark for $m(\\text{arc } DEF) = 160^\\circ$.",
          },
        },
        {
          id: "2023-geo-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • रेषेचा चढ (एकरेषीय बिंदू)",
            semi: "Ch. 5 • Slope of a Line (Collinearity)",
            en: "Ch. 5 • Slope of a Line (Collinearity)",
          },
          type: "solve",
          prompt: {
            mr: "खालील बिंदू एकरेषीय आहेत की नाहीत, हे ठरवा :\n$$A(-1, -1),\\ B(0, 1),\\ C(1, 3)$$",
            semi: "बिंदू $A(-1, -1),\\ B(0, 1),\\ C(1, 3)$ हे collinear आहेत हे दाखवा / ठरवा.",
            en: "Show that points $A(-1, -1),\\ B(0, 1),\\ C(1, 3)$ are collinear.",
          },
          solutionSteps: [
            {
              mr: "रेषा $AB$ चा चढ:\n$$\\text{चढ}(AB) = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{1 - (-1)}{0 - (-1)} = \\frac{2}{1} = 2$$",
              semi: "$$\\text{Slope of } AB = \\frac{1 - (-1)}{0 - (-1)} = 2$$",
              en: "$$\\text{Slope of line } AB = \\frac{1 - (-1)}{0 - (-1)} = \\frac{2}{1} = 2$$",
            },
            {
              mr: "रेषा $BC$ चा चढ:\n$$\\text{चढ}(BC) = \\frac{3 - 1}{1 - 0} = \\frac{2}{1} = 2$$",
              semi: "$$\\text{Slope of } BC = \\frac{3 - 1}{1 - 0} = 2$$",
              en: "$$\\text{Slope of line } BC = \\frac{3 - 1}{1 - 0} = \\frac{2}{1} = 2$$",
            },
            {
              mr: "$\\text{चढ}(AB) = \\text{चढ}(BC) = 2$ आणि बिंदू $B$ हा दोन्ही रेषांत सामाईक असल्याने, बिंदू **$A, B, C$ हे एकरेषीय आहेत**.",
              semi: "Slopes equal ($= 2$) आणि $B$ common असल्याने बिंदू **collinear** आहेत.",
              en: "Since $\\text{slope of } AB = \\text{slope of } BC = 2$ and point $B$ is common to both segments, points **$A, B, C$ are collinear**.",
            },
          ],
          finalAnswer: {
            mr: "दिलेले बिंदू $A, B, C$ हे **एकरेषीय (collinear) आहेत**.",
            semi: "Points $A, B, C$ are **collinear** (Slope $= 2$).",
            en: "Points $A, B, C$ are **collinear**.",
          },
          markingScheme: {
            mr: "दोन्ही रेषांचे चढ $= 2$: **१ गुण** • सामाईक बिंदू व निष्कर्ष एकरेषीय: **१ गुण**.",
            semi: "Both slopes: **1 Mark** • Common point & conclusion: **1 Mark**.",
            en: "1 Mark for slopes of $AB$ & $BC$ • 1 Mark for concluding collinearity.",
          },
        },
        {
          id: "2023-geo-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमितीचे उपयोजन",
            semi: "Ch. 6 • Applications of Trigonometry",
            en: "Ch. 6 • Applications of Trigonometry",
          },
          type: "solve",
          prompt: {
            mr: "एक व्यक्ती एका मंदिरापासून $50$ मी. अंतरावर उभा आहे. त्या व्यक्तीने मंदिराच्या कळसाकडे पाहिले असता $45^\\circ$ मापाचा उन्नत कोन तयार होतो, तर त्या मंदिराची उंची किती?",
            semi: "एक व्यक्ती मंदिरापासून $50\\text{ m}$ अंतरावर उभी असून उन्नत कोन $45^\\circ$ आहे, तर मंदिराची उंची काढा.",
            en: "A person is standing at a distance of $50\\text{ m}$ from a temple looking at its top. The angle of elevation is $45^\\circ$. Find the height of the temple.",
          },
          answerChecks: [
            { label: { mr: "मंदिराची उंची (मी)", semi: "Height (m)", en: "Height (m)" }, accepted: ["50", "50 m", "50 मी"] },
          ],
          solutionDiagram: "2023-geo-q2b-5-elevation-sol",
          solutionSteps: [
            {
              mr: "समजा $AB$ ही मंदिराची उंची असून निरीक्षक मंदिरापासून $BC = 50$ मी अंतरावर $C$ बिंदूवर आहे. उन्नत कोन $\\angle ACB = 45^\\circ$.",
              semi: "In right $\\triangle ABC$, $BC = 50\\text{ m}$, $\\angle ACB = 45^\\circ$.",
              en: "Let $AB$ represent the temple of height $h$ and $C$ be the observer at distance $BC = 50\\text{ m}$, with $\\angle ACB = 45^\\circ$.",
            },
            {
              mr: "काटकोन $\\triangle ABC$ मध्ये:\n$$\\tan 45^\\circ = \\frac{AB}{BC} \\implies 1 = \\frac{AB}{50} \\implies AB = 50\\text{ मी}$$",
              semi: "$$\\tan 45^\\circ = \\frac{AB}{50} \\implies 1 = \\frac{AB}{50} \\implies AB = 50\\text{ m}$$",
              en: "In right $\\triangle ABC$:\n$$\\tan 45^\\circ = \\frac{AB}{BC} \\implies 1 = \\frac{AB}{50} \\implies AB = 50\\text{ m}$$",
            },
          ],
          finalAnswer: {
            mr: "मंदिराची उंची $= \\mathbf{50\\text{ मीटर}}$",
            semi: "Height of the temple $= \\mathbf{50\\text{ m}}$",
            en: "The height of the temple is **$50\\text{ m}$**.",
          },
          markingScheme: {
            mr: "आकृती व वर्णन: **½ गुण** • $\\tan 45^\\circ$ सूत्र: **१ गुण** • उत्तर $50$ मी: **½ गुण**.",
            semi: "Diagram: **½ Mark** • $\\tan 45^\\circ$ & step: **1 Mark** • $50\\text{ m}$: **½ Mark**.",
            en: "½ Mark for diagram • 1 Mark for $\\tan 45^\\circ = \\frac{AB}{50}$ • ½ Mark for $50\\text{ m}$.",
          },
        },
      ],
    },
    {
      id: "q3a",
      shortNav: "Q.3(A)",
      title: {
        mr: "३. (A) खालील कृती पूर्ण करून पुन्हा लिहा (कोणतीही एक) :",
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
          id: "2023-geo-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • कोनदुभाजकाचे प्रमेय व BPT चा व्यत्यास",
            semi: "Ch. 1 • Angle Bisector & Converse of BPT",
            en: "Ch. 1 • Angle Bisector Theorem & Converse of BPT",
          },
          type: "activity",
          diagram: "2023-geo-q3a-1-bisector",
          prompt: {
            mr: "$\\triangle PQR$ मध्ये रेख $PM$ ही मध्यगा आहे. $\\angle PMQ$ व $\\angle PMR$ चे दुभाजक बाजू $PQ$ व बाजू $PR$ ला अनुक्रमे $X$ आणि $Y$ बिंदूंत छेदतात, तर $XY \\parallel QR$ सिद्ध करण्यासाठी खालील कृती पूर्ण करा :",
            semi: "$\\triangle PQR$ मध्ये $PM$ ही मध्यगा आहे. $\\angle PMQ$ व $\\angle PMR$ चे angle bisectors अनुक्रमे $X$ व $Y$ मध्ये छेदतात, तर $XY \\parallel QR$ सिद्ध करण्याची कृती पूर्ण करा :",
            en: "In $\\triangle PQR$, seg $PM$ is a median. Angle bisectors of $\\angle PMQ$ and $\\angle PMR$ intersect side $PQ$ and side $PR$ in points $X$ and $Y$ respectively. Prove that $XY \\parallel QR$. Complete the proof :",
          },
          activityLines: [
            {
              template: {
                mr: "$\\triangle PMQ$ मध्ये, किरण $MX$ हा $\\angle PMQ$ चा कोनदुभाजक आहे.",
                semi: "In $\\triangle PMQ$, ray $MX$ is the bisector of $\\angle PMQ$.",
                en: "In $\\triangle PMQ$, ray $MX$ is the bisector of $\\angle PMQ$.",
              },
            },
            {
              template: {
                mr: "$\\therefore \\dfrac{MP}{MQ} =$ [[frac:[[box:0]]|[[box:1]]]]  --- (I) (कोनदुभाजकाचे प्रमेय)",
                semi: "$\\therefore \\dfrac{MP}{MQ} =$ [[frac:[[box:0]]|[[box:1]]]]  --- (I) [Theorem of angle bisector]",
                en: "$\\therefore \\dfrac{MP}{MQ} =$ [[frac:[[box:0]]|[[box:1]]]]  --- (I) [Theorem of angle bisector]",
              },
            },
            {
              template: {
                mr: "त्याचप्रमाणे $\\triangle PMR$ मध्ये, किरण $MY$ हा $\\angle PMR$ चा कोनदुभाजक आहे.",
                semi: "Similarly, in $\\triangle PMR$, ray $MY$ is the bisector of $\\angle PMR$.",
                en: "Similarly, in $\\triangle PMR$, ray $MY$ is the bisector of $\\angle PMR$.",
              },
            },
            {
              template: {
                mr: "$\\therefore \\dfrac{MP}{MR} =$ [[frac:[[box:2]]|[[box:3]]]]  --- (II) (कोनदुभाजकाचे प्रमेय)",
                semi: "$\\therefore \\dfrac{MP}{MR} =$ [[frac:[[box:2]]|[[box:3]]]]  --- (II) [Theorem of angle bisector]",
                en: "$\\therefore \\dfrac{MP}{MR} =$ [[frac:[[box:2]]|[[box:3]]]]  --- (II) [Theorem of angle bisector]",
              },
            },
            {
              template: {
                mr: "परंतु $\\dfrac{MP}{MQ} = \\dfrac{MP}{MR}$  --- (III) ($M$ हा $QR$ चा मध्यबिंदू, म्हणजेच $MQ = MR$)",
                semi: "But $\\dfrac{MP}{MQ} = \\dfrac{MP}{MR}$  --- (III) (As $M$ is midpoint of $QR$, $MQ = MR$)",
                en: "But $\\dfrac{MP}{MQ} = \\dfrac{MP}{MR}$  --- (III) (As $M$ is midpoint of $QR$, $MQ = MR$)",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[frac:$PX$|[[box:4]]]] $=$ [[frac:[[box:5]]|$YR$]]  [विधान (I), (II) व (III) वरून]",
                semi: "$\\therefore$ [[frac:$PX$|[[box:4]]]] $=$ [[frac:[[box:5]]|$YR$]]  [From (I), (II) and (III)]",
                en: "$\\therefore$ [[frac:$PX$|[[box:4]]]] $=$ [[frac:[[box:5]]|$YR$]]  [From (I), (II) and (III)]",
              },
            },
            {
              template: {
                mr: "$\\therefore XY \\parallel QR$  [प्रमाणाच्या मूलभूत प्रमेयाचा व्यत्यास]",
                semi: "$\\therefore XY \\parallel QR$  [Converse of basic proportionality theorem]",
                en: "$\\therefore XY \\parallel QR$  [Converse of basic proportionality theorem]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$PX$", semi: "$PX$", en: "$PX$" },
            { mr: "$XQ$", semi: "$XQ$", en: "$XQ$" },
            { mr: "$PY$", semi: "$PY$", en: "$PY$" },
            { mr: "$YR$", semi: "$YR$", en: "$YR$" },
            { mr: "$XQ$", semi: "$XQ$", en: "$XQ$" },
            { mr: "$PY$", semi: "$PY$", en: "$PY$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$PX$", semi: "$PX$", en: "$PX$" },
              { mr: "$XQ$", semi: "$XQ$", en: "$XQ$" },
              { mr: "$PY$", semi: "$PY$", en: "$PY$" },
              { mr: "$MX$", semi: "$MX$", en: "$MX$" },
            ],
            [
              { mr: "$XQ$", semi: "$XQ$", en: "$XQ$" },
              { mr: "$PX$", semi: "$PX$", en: "$PX$" },
              { mr: "$YR$", semi: "$YR$", en: "$YR$" },
              { mr: "$QM$", semi: "$QM$", en: "$QM$" },
            ],
            [
              { mr: "$PY$", semi: "$PY$", en: "$PY$" },
              { mr: "$YR$", semi: "$YR$", en: "$YR$" },
              { mr: "$PX$", semi: "$PX$", en: "$PX$" },
              { mr: "$MY$", semi: "$MY$", en: "$MY$" },
            ],
            [
              { mr: "$YR$", semi: "$YR$", en: "$YR$" },
              { mr: "$PY$", semi: "$PY$", en: "$PY$" },
              { mr: "$XQ$", semi: "$XQ$", en: "$XQ$" },
              { mr: "$MR$", semi: "$MR$", en: "$MR$" },
            ],
            [
              { mr: "$XQ$", semi: "$XQ$", en: "$XQ$" },
              { mr: "$PX$", semi: "$PX$", en: "$PX$" },
              { mr: "$YR$", semi: "$YR$", en: "$YR$" },
              { mr: "$QR$", semi: "$QR$", en: "$QR$" },
            ],
            [
              { mr: "$PY$", semi: "$PY$", en: "$PY$" },
              { mr: "$YR$", semi: "$YR$", en: "$YR$" },
              { mr: "$PX$", semi: "$PX$", en: "$PX$" },
              { mr: "$XY$", semi: "$XY$", en: "$XY$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "दोन्ही त्रिकोणांत कोनदुभाजकाच्या प्रमेयाने $\\frac{MP}{MQ} = \\frac{PX}{XQ}$ आणि $\\frac{MP}{MR} = \\frac{PY}{YR}$ मिळते.",
              semi: "By angle bisector theorem: $\\frac{MP}{MQ} = \\frac{PX}{XQ}$ and $\\frac{MP}{MR} = \\frac{PY}{YR}$.",
              en: "Applying the angle bisector theorem to $\\triangle PMQ$ and $\\triangle PMR$ gives $\\frac{MP}{MQ} = \\frac{PX}{XQ}$ and $\\frac{MP}{MR} = \\frac{PY}{YR}$.",
            },
            {
              mr: "$MQ = MR$ असल्याने $\\frac{PX}{XQ} = \\frac{PY}{YR}$, म्हणून प्रमाणाच्या मूलभूत प्रमेयाच्या व्यत्यासानुसार $XY \\parallel QR$.",
              semi: "Since $MQ = MR$, $\\frac{PX}{XQ} = \\frac{PY}{YR}$, so $XY \\parallel QR$ by Converse of BPT.",
              en: "Since $M$ is midpoint of $QR$ ($MQ = MR$), both right-hand ratios are equal: $\\frac{PX}{XQ} = \\frac{PY}{YR}$, hence $XY \\parallel QR$ by Converse of BPT.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `PX`, `XQ`, `PY`, `YR`, `XQ`, `PY` ($XY \\parallel QR$ सिद्ध)",
            semi: "Boxes: `PX`, `XQ`, `PY`, `YR`, `XQ`, `PY`",
            en: "Boxes: `PX`, `XQ`, `PY`, `YR`, `XQ`, `PY`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (६ $\\times$ ½ $=$ **३ गुण**).",
            semi: "Each correct box: **½ Mark** (6 × ½ = **3 Marks**).",
            en: "½ Mark for each correct box (6 × ½ = **3 Marks**).",
          },
        },
        {
          id: "2023-geo-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • मध्यबिंदूचे सूत्र",
            semi: "Ch. 5 • Midpoint Formula",
            en: "Ch. 5 • Midpoint Formula",
          },
          type: "activity",
          diagram: "2023-geo-q3a-2-midpoint",
          prompt: {
            mr: "$A(-4, 2)$ व $B(6, 2)$ या बिंदूंना जोडणाऱ्या रेषाखंडाचा बिंदू $P$ हा मध्यबिंदू आहे, तर $P$ बिंदूचे निर्देशक काढण्यासाठी कृती पूर्ण करा :",
            semi: "$A(-4, 2)$ व $B(6, 2)$ चा मध्यबिंदू $P(x, y)$ चे निर्देशक काढण्यासाठी कृती पूर्ण करा :",
            en: "Find the coordinates of point $P$ where $P$ is the midpoint of a line segment $AB$ with $A(-4, 2)$ and $B(6, 2)$ :",
          },
          activityLines: [
            {
              template: {
                mr: "$(-4, 2) = (x_1, y_1),\\ (6, 2) = (x_2, y_2)$ आणि बिंदू $P$ चे निर्देशक $(x, y)$ मानू.",
                semi: "Suppose $(-4, 2) = (x_1, y_1)$, $(6, 2) = (x_2, y_2)$ and $P = (x, y)$.",
                en: "Suppose $(-4, 2) = (x_1, y_1)$ and $(6, 2) = (x_2, y_2)$ and coordinates of $P$ are $(x, y)$.",
              },
            },
            {
              template: {
                mr: "मध्यबिंदूच्या सूत्रानुसार, $x = \\dfrac{x_1 + x_2}{2} =$ [[frac:[[box:0]] $+\\ 6$|$2$]] $=$ [[frac:[[box:1]]|$2$]] $=$ [[box:2]]",
                semi: "By midpoint formula, $x = \\dfrac{x_1 + x_2}{2} =$ [[frac:[[box:0]] $+\\ 6$|$2$]] $=$ [[frac:[[box:1]]|$2$]] $=$ [[box:2]]",
                en: "According to the midpoint theorem, $x = \\dfrac{x_1 + x_2}{2} =$ [[frac:[[box:0]] $+\\ 6$|$2$]] $=$ [[frac:[[box:1]]|$2$]] $=$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$y = \\dfrac{y_1 + y_2}{2} =$ [[frac:$2\\ +$ [[box:3]]|$2$]] $= \\dfrac{4}{2} =$ [[box:4]]",
                semi: "$y = \\dfrac{y_1 + y_2}{2} =$ [[frac:$2\\ +$ [[box:3]]|$2$]] $= \\dfrac{4}{2} =$ [[box:4]]",
                en: "$y = \\dfrac{y_1 + y_2}{2} =$ [[frac:$2\\ +$ [[box:3]]|$2$]] $= \\dfrac{4}{2} =$ [[box:4]]",
              },
            },
            {
              template: {
                mr: "$\\therefore$ मध्यबिंदू $P$ चे निर्देशक [[box:5]] आहेत.",
                semi: "$\\therefore$ Co-ordinates of midpoint $P$ are [[box:5]].",
                en: "$\\therefore$ Co-ordinates of midpoint $P$ are [[box:5]].",
              },
            },
          ],
          activityBoxes: [
            { mr: "-4", semi: "-4", en: "-4" },
            { mr: "2", semi: "2", en: "2" },
            { mr: "1", semi: "1", en: "1" },
            { mr: "2", semi: "2", en: "2" },
            { mr: "2", semi: "2", en: "2" },
            { mr: "(1, 2)", semi: "(1, 2)", en: "(1, 2)" },
          ],
          activityBoxChoices: [
            [
              { mr: "-4", semi: "-4", en: "-4" },
              { mr: "4", semi: "4", en: "4" },
              { mr: "2", semi: "2", en: "2" },
              { mr: "-2", semi: "-2", en: "-2" },
            ],
            [
              { mr: "2", semi: "2", en: "2" },
              { mr: "10", semi: "10", en: "10" },
              { mr: "-2", semi: "-2", en: "-2" },
              { mr: "4", semi: "4", en: "4" },
            ],
            [
              { mr: "1", semi: "1", en: "1" },
              { mr: "5", semi: "5", en: "5" },
              { mr: "-1", semi: "-1", en: "-1" },
              { mr: "2", semi: "2", en: "2" },
            ],
            [
              { mr: "2", semi: "2", en: "2" },
              { mr: "6", semi: "6", en: "6" },
              { mr: "-4", semi: "-4", en: "-4" },
              { mr: "4", semi: "4", en: "4" },
            ],
            [
              { mr: "2", semi: "2", en: "2" },
              { mr: "4", semi: "4", en: "4" },
              { mr: "1", semi: "1", en: "1" },
              { mr: "8", semi: "8", en: "8" },
            ],
            [
              { mr: "(1, 2)", semi: "(1, 2)", en: "(1, 2)" },
              { mr: "(2, 1)", semi: "(2, 1)", en: "(2, 1)" },
              { mr: "(5, 2)", semi: "(5, 2)", en: "(5, 2)" },
              { mr: "(-1, 2)", semi: "(-1, 2)", en: "(-1, 2)" },
            ],
          ],
          solutionSteps: [
            {
              mr: "$$x = \\frac{-4 + 6}{2} = \\frac{2}{2} = 1, \\qquad y = \\frac{2 + 2}{2} = \\frac{4}{2} = 2$$",
              semi: "$$x = \\frac{2}{2} = 1, \\quad y = \\frac{4}{2} = 2$$",
              en: "Using midpoint formula:\n$$x = \\frac{-4 + 6}{2} = \\frac{2}{2} = 1, \\qquad y = \\frac{2 + 2}{2} = \\frac{4}{2} = 2$$",
            },
          ],
          finalAnswer: {
            mr: "मध्यबिंदू $P = \\mathbf{(1, 2)}$",
            semi: "Midpoint $P = \\mathbf{(1, 2)}$",
            en: "Coordinates of midpoint $P$ are **$(1, 2)$**.",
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
        mr: "३. (B) खालील उपप्रश्न सोडवा (कोणतेही दोन) :",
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
          id: "2023-geo-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • अपोलोनियसचे प्रमेय",
            semi: "Ch. 2 • Apollonius Theorem",
            en: "Ch. 2 • Apollonius Theorem",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle ABC$ मध्ये रेख $AP$ ही मध्यगा आहे. जर $BC = 18,\\ AB^2 + AC^2 = 260$, तर $AP$ काढा.",
            semi: "$\\triangle ABC$ मध्ये रेख $AP$ ही median आहे. $BC = 18,\\ AB^2 + AC^2 = 260$, तर $AP$ काढा.",
            en: "In $\\triangle ABC$, seg $AP$ is a median. If $BC = 18,\\ AB^2 + AC^2 = 260$, find $AP$.",
          },
          answerChecks: [
            { label: { mr: "$AP =$", semi: "$AP =$", en: "$AP =$" }, accepted: ["7"] },
          ],
          solutionDiagram: "2023-geo-q3b-1-apollonius-sol",
          solutionSteps: [
            {
              mr: "रेख $AP$ ही $\\triangle ABC$ ची मध्यगा असल्याने $P$ हा बाजू $BC$ चा मध्यबिंदू आहे.\n$$BP = \\frac{1}{2} BC = \\frac{1}{2} \\times 18 = 9$$",
              semi: "$P$ हा $BC$ चा मध्यबिंदू असल्याने $BP = \\frac{18}{2} = 9$.",
              en: "Since seg $AP$ is the median on $BC$, $P$ is midpoint of $BC$:\n$$BP = \\frac{1}{2} BC = \\frac{1}{2} \\times 18 = 9$$",
            },
            {
              mr: "अपोलोनियसच्या प्रमेयानुसार:\n$$AB^2 + AC^2 = 2AP^2 + 2BP^2$$\n$$260 = 2AP^2 + 2(9)^2 \\implies 260 = 2AP^2 + 162$$",
              semi: "By Apollonius theorem:\n$$260 = 2AP^2 + 2(9)^2 = 2AP^2 + 162$$",
              en: "By Apollonius theorem:\n$$AB^2 + AC^2 = 2AP^2 + 2BP^2 \\implies 260 = 2AP^2 + 2(9)^2 \\implies 260 = 2AP^2 + 162$$",
            },
            {
              mr: "$$2AP^2 = 260 - 162 = 98 \\implies AP^2 = 49 \\implies AP = 7$$",
              semi: "$$2AP^2 = 98 \\implies AP^2 = 49 \\implies AP = 7$$",
              en: "$$2AP^2 = 98 \\implies AP^2 = 49 \\implies AP = 7\\text{ units}$$",
            },
          ],
          finalAnswer: {
            mr: "$AP = \\mathbf{7}$",
            semi: "$AP = \\mathbf{7}$",
            en: "$AP = \\mathbf{7}$",
          },
          markingScheme: {
            mr: "$BP = 9$: **१ गुण** • अपोलोनियस प्रमेय व किंमती: **१ गुण** • उत्तर $AP = 7$: **१ गुण**.",
            semi: "$BP = 9$: **1 Mark** • Apollonius setup: **1 Mark** • $AP = 7$: **1 Mark**.",
            en: "1 Mark for $BP = 9$ • 1 Mark for Apollonius theorem substitution • 1 Mark for $AP = 7$.",
          },
        },
        {
          id: "2023-geo-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (बोर्ड प्रमेय)",
            semi: "Ch. 3 • Circle Theorem",
            en: "Ch. 3 • Circle (Theorem)",
          },
          type: "solve",
          prompt: {
            mr: "खालील प्रमेय सिद्ध करा :\n**एकाच कंसात अंतर्लिखित झालेले सर्व कोन एकरूप असतात.**",
            semi: "प्रमेय सिद्ध करा (Prove the theorem) :\n**Angles inscribed in the same arc are congruent.**",
            en: "Prove the following theorem :\n**Angles inscribed in the same arc are congruent.**",
          },
          solutionDiagram: "2023-geo-q3b-2-theorem-sol",
          solutionSteps: [
            {
              mr: "**पक्ष:** केंद्र $C$ असलेल्या वर्तुळात $\\angle PQR$ आणि $\\angle PSR$ हे एकाच कंस $PQR$ मध्ये अंतर्लिखित झाले आहेत.",
              semi: "**Given:** In a circle with centre $C$, $\\angle PQR$ and $\\angle PSR$ are inscribed in the same arc $PQR$.",
              en: "**Given:** In a circle with centre $C$, $\\angle PQR$ and $\\angle PSR$ are inscribed in the same arc $PQR$ (intercepting arc $PTR$).",
            },
            {
              mr: "**साध्य:** $\\angle PQR \\cong \\angle PSR$.",
              semi: "**To Prove:** $\\angle PQR \\cong \\angle PSR$.",
              en: "**To Prove:** $\\angle PQR \\cong \\angle PSR$.",
            },
            {
              mr: "**सिद्धता:** अंतर्लिखित कोनाच्या प्रमेयानुसार,\n$$m\\angle PQR = \\frac{1}{2}\\ m(\\text{कंस } PTR) \\quad \\text{--- (I)}$$\n$$m\\angle PSR = \\frac{1}{2}\\ m(\\text{कंस } PTR) \\quad \\text{--- (II)}$$",
              semi: "**Proof:** By inscribed angle theorem:\n$m\\angle PQR = \\frac{1}{2} m(\\text{arc } PTR)$ (I) and $m\\angle PSR = \\frac{1}{2} m(\\text{arc } PTR)$ (II).",
              en: "**Proof:** By inscribed angle theorem:\n$$m\\angle PQR = \\frac{1}{2}\\ m(\\text{arc } PTR) \\quad \\text{--- (I)}$$\n$$m\\angle PSR = \\frac{1}{2}\\ m(\\text{arc } PTR) \\quad \\text{--- (II)}$$",
            },
            {
              mr: "विधान (I) व (II) वरून: $m\\angle PQR = m\\angle PSR$, म्हणून **$\\angle PQR \\cong \\angle PSR$**.",
              semi: "From (I) & (II): $\\angle PQR \\cong \\angle PSR$.",
              en: "From statements (I) and (II): $m\\angle PQR = m\\angle PSR$, therefore **$\\angle PQR \\cong \\angle PSR$**.",
            },
          ],
          finalAnswer: {
            mr: "एकाच कंसात अंतर्लिखित झालेले कोन $\\angle PQR \\cong \\angle PSR$ सिद्ध झाले.",
            semi: "Hence proved: $\\angle PQR \\cong \\angle PSR$.",
            en: "Hence proved that angles inscribed in the same arc are congruent ($\\angle PQR \\cong \\angle PSR$).",
          },
          markingScheme: {
            mr: "अचूक आकृती + पक्ष + साध्य: **१½ गुण** • अंतर्लिखित कोन प्रमेय व सिद्धता: **१½ गुण**.",
            semi: "Figure + Given + To prove: **1½ Marks** • Proof: **1½ Marks**.",
            en: "1½ Marks for labeled figure, Given & To Prove • 1½ Marks for complete proof.",
          },
        },
        {
          id: "2023-geo-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना (स्पर्शिका)",
            semi: "Ch. 4 • Geometric Constructions (Tangents)",
            en: "Ch. 4 • Geometric Constructions (Tangents)",
          },
          type: "solve",
          prompt: {
            mr: "$3.3$ सेमी त्रिज्येचे वर्तुळ काढा. त्यामध्ये $6.6$ सेमी लांबीची जीवा $PQ$ काढा. बिंदू $P$ व बिंदू $Q$ मधून वर्तुळाला स्पर्शिका काढा. स्पर्शिकांबाबत तुमचे निरीक्षण नोंदवा.",
            semi: "$3.3\\text{ cm}$ त्रिज्येचे वर्तुळ काढून $6.6\\text{ cm}$ लांबीची जीवा $PQ$ काढा. बिंदू $P$ व $Q$ मधून वर्तुळाला tangents काढून तुमचे निरीक्षण लिहा.",
            en: "Draw a circle with radius of $3.3\\text{ cm}$. Draw a chord $PQ$ of length $6.6\\text{ cm}$. Draw tangents to the circle at points $P$ and $Q$. Write your observation about the tangents.",
          },
          solutionDiagram: "2023-geo-q3b-3-tangent-sol",
          solutionSteps: [
            {
              mr: "येथे त्रिज्या $r = 3.3$ सेमी, म्हणून व्यास $= 2 \\times 3.3 = 6.6$ सेमी. त्यामुळे जीवा $PQ = 6.6$ सेमी हा केंद्र $O$ मधून जाणारा **व्यास** आहे.",
              semi: "Radius $= 3.3\\text{ cm}$, so chord $PQ = 6.6\\text{ cm}$ is the **diameter** passing through centre $O$.",
              en: "1. Draw a circle with centre $O$ and radius $3.3\\text{ cm}$. Since diameter $= 2 \\times 3.3 = 6.6\\text{ cm}$, draw chord $PQ$ passing through centre $O$.",
            },
            {
              mr: "२. किरण $OP$ व किरण $OQ$ पुढे वाढवा. बिंदू $P$ वर रेषा $l \\perp$ किरण $OP$ आणि बिंदू $Q$ वर रेषा $m \\perp$ किरण $OQ$ काढा (अंतर्लिखित खुणांशिवाय पुसू नका).",
              semi: "2. Extend rays $OP$ & $OQ$ and construct tangents $l \\perp OP$ at $P$ and $m \\perp OQ$ at $Q$.",
              en: "2. Extend rays $OP$ and $OQ$. Using compass/set-square, construct perpendiculars $l$ at $P$ ($\\angle OPl = 90^\\circ$) and $m$ at $Q$ ($\\angle OQm = 90^\\circ$).",
            },
            {
              mr: "३. **निरीक्षण:** $\\angle OPQ + \\angle PQR = 90^\\circ + 90^\\circ = 180^\\circ$ (किंवा व्युत्क्रम कोन एकरूप), म्हणून बिंदू $P$ व $Q$ मधून काढलेल्या स्पर्शिका **एकमेकींना समांतर ($l \\parallel m$) आहेत**.",
              semi: "3. **Observation:** व्यासाच्या टोकांवर काढलेल्या दोन्ही स्पर्शिका **एकमेकींना समांतर (parallel)** आहेत.",
              en: "3. **Observation:** Tangents drawn at the endpoints $P$ and $Q$ of a diameter are **parallel to each other** ($l \\parallel m$).",
            },
          ],
          finalAnswer: {
            mr: "**निरीक्षण:** बिंदू $P$ व $Q$ मधून काढलेल्या दोन्ही स्पर्शिका **एकमेकींना समांतर आहेत**.",
            semi: "**Observation:** The tangents at $P$ and $Q$ are **parallel to each other**.",
            en: "**Observation:** The two tangents drawn at points $P$ and $Q$ are **parallel to each other**.",
          },
          markingScheme: {
            mr: "$3.3$ सेमी वर्तुळ व $PQ = 6.6$ सेमी व्यास: **१ गुण** • $P$ व $Q$ स्पर्शिका रचना: **१ गुण** • समांतर असण्याचे निरीक्षण: **१ गुण**.",
            semi: "Circle & diameter $PQ$: **1 Mark** • Two tangents: **1 Mark** • Observation: **1 Mark**.",
            en: "1 Mark for circle & diameter $PQ$ • 1 Mark for perpendicular tangent constructions • 1 Mark for parallel observation.",
          },
        },
        {
          id: "2023-geo-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ७ • शंकूछेदाचे वक्रपृष्ठफळ",
            semi: "Ch. 7 • Frustum (CSA)",
            en: "Ch. 7 • Frustum of a Cone",
          },
          type: "solve",
          prompt: {
            mr: "शंकूछेदाच्या वर्तुळाकार भागांच्या त्रिज्या $14$ सेमी व $6$ सेमी आहेत व त्याची उंची $6$ सेमी असल्यास, शंकूछेदाचे वक्रपृष्ठफळ काढा. ($\\pi = 3.14$)",
            semi: "Frustum च्या त्रिज्या $14\\text{ cm}$ व $6\\text{ cm}$ असून उंची $6\\text{ cm}$ आहे, तर शंकूछेदाचे curved surface area काढा. ($\\pi = 3.14$)",
            en: "The radii of the ends of a frustum are $14\\text{ cm}$ and $6\\text{ cm}$ respectively and its height is $6\\text{ cm}$. Find its curved surface area. ($\\pi = 3.14$)",
          },
          answerChecks: [
            { label: { mr: "वक्रपृष्ठफळ (चौ. सेमी)", semi: "CSA (sq.cm)", en: "CSA (sq.cm)" }, accepted: ["628", "628 sq.cm", "628 cm²", "628 चौ. सेमी"] },
          ],
          solutionSteps: [
            {
              mr: "येथे $r_1 = 14$ सेमी, $r_2 = 6$ सेमी, $h = 6$ सेमी आणि $\\pi = 3.14$.",
              semi: "Given: $r_1 = 14\\text{ cm}$, $r_2 = 6\\text{ cm}$, $h = 6\\text{ cm}$, $\\pi = 3.14$.",
              en: "Given: $r_1 = 14\\text{ cm}$, $r_2 = 6\\text{ cm}$, $h = 6\\text{ cm}$, $\\pi = 3.14$.",
            },
            {
              mr: "शंकूछेदाची तिरकस उंची ($l$):\n$$l = \\sqrt{h^2 + (r_1 - r_2)^2} = \\sqrt{6^2 + (14 - 6)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ सेमी}$$",
              semi: "$$l = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}$$",
              en: "Slant height ($l$):\n$$l = \\sqrt{h^2 + (r_1 - r_2)^2} = \\sqrt{6^2 + (14 - 6)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}$$",
            },
            {
              mr: "शंकूछेदाचे वक्रपृष्ठफळ $= \\pi (r_1 + r_2) l$:\n$$= 3.14 \\times (14 + 6) \\times 10 = 3.14 \\times 200 = 628\\text{ चौ. सेमी}$$",
              semi: "$$\\text{CSA} = 3.14 \\times (14 + 6) \\times 10 = 628\\text{ sq.cm}$$",
              en: "Curved surface area $= \\pi (r_1 + r_2) l$:\n$$= 3.14 \\times (14 + 6) \\times 10 = 3.14 \\times 200 = 628\\text{ sq.cm}$$",
            },
          ],
          finalAnswer: {
            mr: "शंकूछेदाचे वक्रपृष्ठफळ $= \\mathbf{628\\text{ चौ. सेमी}}$",
            semi: "Curved Surface Area $= \\mathbf{628\\text{ sq.cm}}$",
            en: "Curved surface area of the frustum is **$628\\text{ sq.cm}$**.",
          },
          markingScheme: {
            mr: "तिरकस उंची $l = 10$ सेमी: **१½ गुण** • सूत्र व वक्रपृष्ठफळ $628$ चौ. सेमी: **१½ गुण**.",
            semi: "Slant height $l = 10$: **1½ Marks** • CSA $= 628$: **1½ Marks**.",
            en: "1½ Marks for $l = 10\\text{ cm}$ • 1½ Marks for CSA formula & $628\\text{ sq.cm}$.",
          },
        },
      ],
    },
    {
      id: "q4",
      shortNav: "Q.4 (HOTS)",
      title: {
        mr: "४. खालील उपप्रश्न सोडवा (कोणतेही दोन) :",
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
          id: "2023-geo-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. १ • समरूपता (HOTS)",
            semi: "Ch. 1 • Similarity (HOTS)",
            en: "Ch. 1 • Similarity (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle ABC$ मध्ये रेख $DE \\parallel$ बाजू $BC$. जर $2A(\\triangle ADE) = A(\\square DBCE)$, तर $AB : AD$ काढा आणि $BC = \\sqrt{3}\\, DE$ दाखवा.",
            semi: "$\\triangle ABC$ मध्ये $DE \\parallel BC$ आणि $2A(\\triangle ADE) = A(\\square DBCE)$, तर $AB : AD$ काढा व $BC = \\sqrt{3}\\, DE$ दाखवा.",
            en: "In $\\triangle ABC$, seg $DE \\parallel$ side $BC$. If $2A(\\triangle ADE) = A(\\square DBCE)$, find $AB : AD$ and show that $BC = \\sqrt{3}\\, DE$.",
          },
          solutionDiagram: "2023-geo-q4-1-sim-sol",
          solutionSteps: [
            {
              mr: "समजा $A(\\triangle ADE) = x$, तर दिलेल्या अटीनुसार $A(\\square DBCE) = 2x$.\nम्हणून $A(\\triangle ABC) = A(\\triangle ADE) + A(\\square DBCE) = x + 2x = 3x$.",
              semi: "Let $A(\\triangle ADE) = x \\implies A(\\square DBCE) = 2x$, तर $A(\\triangle ABC) = 3x$.",
              en: "Let $A(\\triangle ADE) = x$, so $A(\\square DBCE) = 2x$. Then $A(\\triangle ABC) = x + 2x = 3x$.",
            },
            {
              mr: "$\\triangle ADE$ आणि $\\triangle ABC$ मध्ये, रेख $DE \\parallel BC$ असल्याने संगत कोन $\\angle ADE \\cong \\angle ABC$ आणि सामाईक कोन $\\angle A \\cong \\angle A$.\nम्हणून **$\\triangle ADE \\sim \\triangle ABC$** (को-को कसोटी).",
              semi: "$DE \\parallel BC \\implies \\triangle ADE \\sim \\triangle ABC$ (AA test).",
              en: "Since $DE \\parallel BC$, corresponding angles $\\angle ADE \\cong \\angle ABC$ and $\\angle A$ is common. Hence $\\triangle ADE \\sim \\triangle ABC$ (AA test).",
            },
            {
              mr: "समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयानुसार:\n$$\\frac{A(\\triangle ABC)}{A(\\triangle ADE)} = \\frac{AB^2}{AD^2} \\implies \\frac{3x}{x} = \\frac{AB^2}{AD^2} \\implies \\frac{AB}{AD} = \\frac{\\sqrt{3}}{1}$$\nम्हणजेच **$AB : AD = \\sqrt{3} : 1$**.",
              semi: "$$\\frac{AB^2}{AD^2} = \\frac{3}{1} \\implies AB : AD = \\sqrt{3} : 1$$",
              en: "By theorem of areas of similar triangles:\n$$\\frac{A(\\triangle ABC)}{A(\\triangle ADE)} = \\frac{AB^2}{AD^2} \\implies 3 = \\frac{AB^2}{AD^2} \\implies AB : AD = \\sqrt{3} : 1$$",
            },
            {
              mr: "तसेच $\\triangle ABC \\sim \\triangle ADE$ असल्याने संगत बाजू प्रमाणात असतात:\n$$\\frac{BC}{DE} = \\frac{AB}{AD} = \\frac{\\sqrt{3}}{1} \\implies \\mathbf{BC = \\sqrt{3}\\, DE}$$",
              semi: "$\\frac{BC}{DE} = \\frac{AB}{AD} = \\sqrt{3} \\implies BC = \\sqrt{3}\\, DE$.",
              en: "Also, corresponding sides of similar triangles are in proportion:\n$$\\frac{BC}{DE} = \\frac{AB}{AD} = \\frac{\\sqrt{3}}{1} \\implies \\mathbf{BC = \\sqrt{3}\\, DE}$$",
            },
          ],
          finalAnswer: {
            mr: "$AB : AD = \\mathbf{\\sqrt{3} : 1}$ आणि $BC = \\mathbf{\\sqrt{3}\\, DE}$ सिद्ध झाले.",
            semi: "$AB : AD = \\mathbf{\\sqrt{3} : 1}$ and $BC = \\mathbf{\\sqrt{3}\\, DE}$.",
            en: "$AB : AD = \\mathbf{\\sqrt{3} : 1}$ and $BC = \\mathbf{\\sqrt{3}\\, DE}$.",
          },
          markingScheme: {
            mr: "$A(\\triangle ABC) = 3 A(\\triangle ADE)$: **१ गुण** • $\\triangle ADE \\sim \\triangle ABC$: **१ गुण** • $AB:AD = \\sqrt{3}:1$: **१ गुण** • $BC = \\sqrt{3}\\, DE$: **१ गुण**.",
            semi: "Area $3x$: **1 Mark** • Similarity: **1 Mark** • $AB:AD$: **1 Mark** • $BC=\\sqrt{3}DE$: **1 Mark**.",
            en: "1 Mark for $A(\\triangle ABC) = 3x$ • 1 Mark for AA similarity • 1 Mark for $AB : AD = \\sqrt{3} : 1$ • 1 Mark for $BC = \\sqrt{3}\\, DE$.",
          },
        },
        {
          id: "2023-geo-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना (समरूप त्रिकोण)",
            semi: "Ch. 4 • Construction of Similar Triangles",
            en: "Ch. 4 • Construction of Similar Triangles",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle SHR \\sim \\triangle SVU$, $\\triangle SHR$ मध्ये $SH = 4.5$ सेमी, $HR = 5.2$ सेमी, $SR = 5.8$ सेमी, आणि $\\dfrac{HS}{SV} = \\dfrac{3}{5}$, तर $\\triangle SVU$ काढा.",
            semi: "$\\triangle SHR \\sim \\triangle SVU$; $\\triangle SHR$ मध्ये $SH = 4.5\\text{ cm},\\ HR = 5.2\\text{ cm},\\ SR = 5.8\\text{ cm}$ व $\\dfrac{SH}{SV} = \\dfrac{3}{5}$, तर $\\triangle SVU$ काढा.",
            en: "$\\triangle SHR \\sim \\triangle SVU$. In $\\triangle SHR$, $SH = 4.5\\text{ cm},\\ HR = 5.2\\text{ cm},\\ SR = 5.8\\text{ cm}$ and $\\dfrac{SH}{SV} = \\dfrac{3}{5}$. Construct $\\triangle SVU$.",
          },
          solutionDiagram: "2023-geo-q4-2-construct-sol",
          solutionSteps: [
            {
              mr: "१. दिलेली मापे $SR = 5.8$ सेमी, $SH = 4.5$ सेमी आणि $HR = 5.2$ सेमी घेऊन $\\triangle SHR$ काढा. किरण $SR$ आणि किरण $SH$ पुढे वाढवा.",
              semi: "1. दिलेल्या मापांवरून $\\triangle SHR$ काढून किरण $SR$ व $SH$ पुढे वाढवा.",
              en: "1. Construct $\\triangle SHR$ with base $SR = 5.8\\text{ cm}$, $SH = 4.5\\text{ cm}$ and $HR = 5.2\\text{ cm}$. Extend rays $SR$ and $SH$.",
            },
            {
              mr: "२. शिरोबिंदू $S$ मधून $SR$ च्या खालच्या बाजूस लघुकोन करणारा किरण $SX$ काढा आणि त्यावर कंपासने $5$ समान अंतरावर $A_1, A_2, A_3, A_4, A_5$ बिंदू घ्या ($SA_1 = A_1A_2 = \\dots = A_4A_5$).",
              semi: "2. Draw acute ray $SX$ below $SR$ and mark $5$ equal arcs $A_1, A_2, A_3, A_4, A_5$.",
              en: "2. Draw an acute-angled ray $SX$ below $SR$ and mark $5$ equal parts $A_1, A_2, A_3, A_4, A_5$ along $SX$.",
            },
            {
              mr: "३. रेख $A_3R$ जोडा. बिंदू $A_5$ मधून $A_5U \\parallel A_3R$ समांतर रेषा काढा, जी वाढवलेल्या किरण $SR$ ला $U$ बिंदूत छेदेल.",
              semi: "3. Join $A_3R$ आणि $A_5U \\parallel A_3R$ काढा.",
              en: "3. Join $A_3R$. Using congruent angle arcs, draw $A_5U \\parallel A_3R$ meeting extended ray $SR$ at $U$.",
            },
            {
              mr: "४. बिंदू $U$ मधून $UV \\parallel RH$ समांतर रेषा काढा, जी वाढवलेल्या किरण $SH$ ला $V$ बिंदूत छेदेल. हाच इष्ट **$\\triangle SVU$** होय.",
              semi: "4. Draw $UV \\parallel RH$ meeting extended $SH$ at $V$. अपेक्षित $\\triangle SVU$ तयार.",
              en: "4. Draw $UV \\parallel RH$ meeting extended ray $SH$ at $V$. Thus **$\\triangle SVU$** is the required similar triangle.",
            },
          ],
          finalAnswer: {
            mr: "$5:3$ गुणोत्तरातील $\\triangle SVU$ व $\\triangle SHR$ ची रचना (सर्व रचना खुणांसह).",
            semi: "Construction of $\\triangle SVU \\sim \\triangle SHR$ ($\\frac{SH}{SV} = \\frac{3}{5}$) completed.",
            en: "Required triangle $\\triangle SVU \\sim \\triangle SHR$ with $\\dfrac{SH}{SV} = \\dfrac{3}{5}$ is constructed.",
          },
          markingScheme: {
            mr: "$\\triangle SHR$ रचना: **१ गुण** • $SX$ व $5$ समान भाग: **१ गुण** • $A_5U \\parallel A_3R$: **१ गुण** • $UV \\parallel RH$ व $\\triangle SVU$: **१ गुण**.",
            semi: "$\\triangle SHR$: **1 Mark** • 5 equal parts on $SX$: **1 Mark** • $A_5U$: **1 Mark** • $\\triangle SVU$: **1 Mark**.",
            en: "1 Mark for $\\triangle SHR$ • 1 Mark for 5 equal marks on ray $SX$ • 1 Mark for $A_5U \\parallel A_3R$ • 1 Mark for $UV \\parallel RH$ completing $\\triangle SVU$.",
          },
        },
        {
          id: "2023-geo-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन (वृत्तचिती व शंकू)",
            semi: "Ch. 7 • Mensuration (Cylinder & Cone)",
            en: "Ch. 7 • Mensuration (Cylinder & Cone)",
          },
          type: "solve",
          prompt: {
            mr: "$12$ सेमी त्रिज्या व $7$ सेमी उंची असणाऱ्या वृत्तचिती आकाराच्या भांड्यामध्ये आईस्क्रीम पूर्णपणे भरलेले आहे. हे आईस्क्रीम $4$ सेमी व्यास व $3.5$ सेमी उंची असलेल्या शंकूच्या आकाराच्या कोनामध्ये पूर्ण भरून प्रत्येक विद्यार्थ्याला एक कोन याप्रमाणे वाटण्यात आले, तर भांड्यातील पूर्ण आईस्क्रीम किती विद्यार्थ्यांना वाटण्यात येईल?",
            semi: "$12\\text{ cm}$ त्रिज्या व $7\\text{ cm}$ उंचीच्या cylindrical भांड्यातील आईस्क्रीम $4\\text{ cm}$ व्यास व $3.5\\text{ cm}$ उंचीच्या कोनांमध्ये वाटले, तर किती विद्यार्थ्यांना आईस्क्रीम मिळेल?",
            en: "An ice cream pot has a right circular cylindrical shape. The radius of the base is $12\\text{ cm}$ and the height is $7\\text{ cm}$. This pot is completely filled with ice cream. The entire ice cream is given to the students in the form of right circular ice cream cones, having a diameter of $4\\text{ cm}$ and a height is $3.5\\text{ cm}$. If each student is given one cone, how many students can be served?",
          },
          answerChecks: [
            { label: { mr: "विद्यार्थ्यांची संख्या", semi: "Number of students", en: "Number of students" }, accepted: ["216", "216 students", "216 विद्यार्थी"] },
          ],
          solutionSteps: [
            {
              mr: "वृत्तचिती आकाराच्या भांड्यासाठी: त्रिज्या $R = 12$ सेमी, उंची $H = 7$ सेमी.\n$$V_{\\text{भांडे}} = \\pi R^2 H = \\pi \\times 12^2 \\times 7 = 1008\\pi\\ \\text{घ.सेमी}$$",
              semi: "Cylinder pot: $R = 12, H = 7 \\implies V_{\\text{pot}} = \\pi \\times 144 \\times 7 = 1008\\pi\\text{ cm}^3$.",
              en: "For cylindrical pot: $R = 12\\text{ cm},\\ H = 7\\text{ cm}$.\n$$V_{\\text{cylinder}} = \\pi R^2 H = \\pi \\times 12 \\times 12 \\times 7 = 1008\\pi\\text{ cm}^3$$",
            },
            {
              mr: "शंकू आकाराच्या कोनासाठी: व्यास $= 4$ सेमी $\\implies$ त्रिज्या $r = 2$ सेमी, उंची $h = 3.5$ सेमी.\n$$V_{\\text{कोन}} = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3} \\times \\pi \\times 2^2 \\times 3.5 = \\frac{14\\pi}{3}\\ \\text{घ.सेमी}$$",
              semi: "Ice cream cone: $r = 2, h = 3.5 \\implies V_{\\text{cone}} = \\frac{1}{3}\\pi (4)(3.5) = \\frac{14\\pi}{3}\\text{ cm}^3$.",
              en: "For each cone: diameter $= 4\\text{ cm} \\implies r = 2\\text{ cm},\\ h = 3.5\\text{ cm}$.\n$$V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3} \\times \\pi \\times 4 \\times 3.5 = \\frac{14\\pi}{3}\\text{ cm}^3$$",
            },
            {
              mr: "$$\\text{विद्यार्थ्यांची संख्या} = \\frac{V_{\\text{भांडे}}}{V_{\\text{कोन}}} = \\frac{1008\\pi}{\\frac{14\\pi}{3}} = \\frac{1008 \\times 3}{14} = 72 \\times 3 = 216$$",
              semi: "$$\\text{No. of students} = \\frac{1008\\pi \\times 3}{14\\pi} = 72 \\times 3 = 216$$",
              en: "$$\\text{Number of students} = \\frac{\\text{Volume of pot}}{\\text{Volume of 1 cone}} = \\frac{1008\\pi}{14\\pi / 3} = \\frac{1008 \\times 3}{14} = 72 \\times 3 = 216$$",
            },
          ],
          finalAnswer: {
            mr: "एकूण **$216$ विद्यार्थ्यांना** आईस्क्रीम वाटण्यात येईल.",
            semi: "**$216$ students** can be served.",
            en: "**$216$ students** can be served ice cream.",
          },
          markingScheme: {
            mr: "वृत्तचिती घनफळ: **१ गुण** • शंकू त्रिज्या व घनफळ: **१½ गुण** • भागाकार व उत्तर $216$: **१½ गुण**.",
            semi: "Cylinder vol: **1 Mark** • Cone vol: **1½ Marks** • $216$ students: **1½ Marks**.",
            en: "1 Mark for cylinder volume • 1½ Marks for cone radius & volume • 1½ Marks for division & $216$.",
          },
        },
      ],
    },
    {
      id: "q5",
      shortNav: "Q.5 (Creative)",
      title: {
        mr: "५. खालील उपप्रश्न सोडवा (कोणताही एक) :",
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
          id: "2023-geo-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • स्पर्शिका खंडांचे प्रमेय",
            semi: "Ch. 3 • Tangent Segment Theorem",
            en: "Ch. 3 • Tangent Segment Theorem",
          },
          type: "solve",
          diagram: "2023-geo-q5-1-excircle",
          prompt: {
            mr: "वरील आकृतीमध्ये दाखविल्याप्रमाणे, $\\triangle ABC$ च्या बाजू $BC$ वरील $P$ बिंदूत एक वर्तुळ बाहेरून स्पर्श करते. वाढवलेल्या रेषा $AC$ व रेषा $AB$, त्या वर्तुळाला अनुक्रमे बिंदू $N$ व बिंदू $M$ मध्ये स्पर्श करतात, तर सिद्ध करा :\n$$AM = \\frac{1}{2}\\ (\\triangle ABC\\text{ ची परिमिती})$$",
            semi: "आकृतीत दाखवल्याप्रमाणे वर्तुळ $BC$ ला $P$ मध्ये व वाढवलेल्या $AC, AB$ ला $N, M$ मध्ये स्पर्श करते, तर सिद्ध करा: $AM = \\dfrac{1}{2}\\ (\\text{Perimeter of } \\triangle ABC)$.",
            en: "A circle touches side $BC$ at point $P$ of $\\triangle ABC$, from outside of the triangle. Further extended lines $AC$ and $AB$ are tangents to the circle at $N$ and $M$ respectively. Prove that :\n$$AM = \\frac{1}{2}\\ (\\text{Perimeter of } \\triangle ABC)$$",
          },
          solutionSteps: [
            {
              mr: "बाह्यबिंदूतून वर्तुळाला काढलेले स्पर्शिकाखंड समान लांबीचे असतात:\n$$AM = AN \\quad \\text{--- (I)}, \\qquad BM = BP \\quad \\text{--- (II)}, \\qquad CN = CP \\quad \\text{--- (III)}$$",
              semi: "By tangent segment theorem: $AM = AN$ (I), $BM = BP$ (II), $CN = CP$ (III).",
              en: "Tangent segments drawn from an external point to a circle are congruent:\n$$AM = AN \\quad \\text{--- (I)}, \\qquad BM = BP \\quad \\text{--- (II)}, \\qquad CN = CP \\quad \\text{--- (III)}$$",
            },
            {
              mr: "$\\triangle ABC$ ची परिमिती $= AB + BC + AC = AB + (BP + PC) + AC$.",
              semi: "$\\text{Perimeter}(\\triangle ABC) = AB + BP + PC + AC$.",
              en: "$\\text{Perimeter of } \\triangle ABC = AB + BC + CA = AB + (BP + PC) + CA$.",
            },
            {
              mr: "विधान (II) व (III) मधून $BP = BM$ आणि $PC = CN$ ठेवू:\n$$= (AB + BM) + (CN + AC) = AM + AN$$",
              semi: "$$= (AB + BM) + (CN + CA) = AM + AN$$",
              en: "Substituting $BP = BM$ and $PC = CN$ from (II) and (III):\n$$= (AB + BM) + (CN + CA) = AM + AN$$",
            },
            {
              mr: "विधान (I) वरून $AN = AM$:\n$$\\text{परिमिती}(\\triangle ABC) = AM + AM = 2AM \\implies AM = \\frac{1}{2}\\ (\\triangle ABC\\text{ ची परिमिती})$$",
              semi: "Since $AN = AM$: $\\text{Perimeter} = 2AM \\implies AM = \\frac{1}{2}(\\text{Perimeter of } \\triangle ABC)$.",
              en: "Using $AN = AM$ from (I):\n$$\\text{Perimeter}(\\triangle ABC) = 2AM \\implies AM = \\frac{1}{2}\\ (\\text{Perimeter of } \\triangle ABC)$$",
            },
          ],
          finalAnswer: {
            mr: "$AM = \\dfrac{1}{2}\\ (\\triangle ABC\\text{ ची परिमिती})$ सिद्ध झाले.",
            semi: "Hence proved: $AM = \\dfrac{1}{2}\\ (\\text{Perimeter of } \\triangle ABC)$.",
            en: "Hence proved that $AM = \\dfrac{1}{2}\\ (\\text{Perimeter of } \\triangle ABC)$.",
          },
          markingScheme: {
            mr: "स्पर्शिकाखंडांचे प्रमेय (I), (II), (III): **१½ गुण** • परिमिती रूपांतर व सिद्धता: **१½ गुण**.",
            semi: "Tangent segments: **1½ Marks** • Perimeter proof: **1½ Marks**.",
            en: "1½ Marks for tangent segment equations • 1½ Marks for perimeter substitution & proof.",
          },
        },
        {
          id: "2023-geo-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती (θ चे निरसन)",
            semi: "Ch. 6 • Trigonometry (Eliminate θ)",
            en: "Ch. 6 • Trigonometry (Eliminating θ)",
          },
          type: "solve",
          prompt: {
            mr: "जर $x = r \\cos\\theta$ आणि $y = r \\sin\\theta$, तर $\\theta$ चे निरसन करा.",
            semi: "जर $x = r\\cos\\theta$ आणि $y = r\\sin\\theta$, तर $\\theta$ चे निरसन (eliminate $\\theta$) करा.",
            en: "Eliminate $\\theta$ if $x = r\\cos\\theta$ and $y = r\\sin\\theta$.",
          },
          solutionSteps: [
            {
              mr: "दिलेले: $x = r\\cos\\theta \\quad \\text{--- (I)}$ आणि $y = r\\sin\\theta \\quad \\text{--- (II)}$.",
              semi: "Given: $x = r\\cos\\theta$ (I) and $y = r\\sin\\theta$ (II).",
              en: "Given: $x = r\\cos\\theta \\quad \\text{--- (I)}$ and $y = r\\sin\\theta \\quad \\text{--- (II)}$.",
            },
            {
              mr: "समीकरण (I) व (II) चे वर्ग करून बेरीज करू:\n$$x^2 + y^2 = (r\\cos\\theta)^2 + (r\\sin\\theta)^2 = r^2\\cos^2\\theta + r^2\\sin^2\\theta$$",
              semi: "Squaring & adding (I) and (II): $x^2 + y^2 = r^2(\\cos^2\\theta + \\sin^2\\theta)$.",
              en: "Squaring both equations and adding:\n$$x^2 + y^2 = r^2\\cos^2\\theta + r^2\\sin^2\\theta = r^2(\\cos^2\\theta + \\sin^2\\theta)$$",
            },
            {
              mr: "त्रिकोणमितीय नित्यसमानता $\\sin^2\\theta + \\cos^2\\theta = 1$ वापरून:\n$$x^2 + y^2 = r^2(1) \\implies \\mathbf{x^2 + y^2 = r^2}$$",
              semi: "$$x^2 + y^2 = r^2(1) \\implies x^2 + y^2 = r^2$$",
              en: "Using $\\cos^2\\theta + \\sin^2\\theta = 1$:\n$$x^2 + y^2 = r^2(1) \\implies \\mathbf{x^2 + y^2 = r^2}$$",
            },
          ],
          finalAnswer: {
            mr: "$\\theta$ निरसन समीकरण: **$x^2 + y^2 = r^2$**",
            semi: "**$x^2 + y^2 = r^2$**",
            en: "Eliminating $\\theta$ gives **$x^2 + y^2 = r^2$**.",
          },
          markingScheme: {
            mr: "दोन्ही समीकरणांचे वर्ग करून बेरीज: **१½ गुण** • नित्यसमानतेचा वापर व उत्तर $x^2 + y^2 = r^2$: **१½ गुण**.",
            semi: "Squaring & adding: **1½ Marks** • Identity & $x^2 + y^2 = r^2$: **1½ Marks**.",
            en: "1½ Marks for squaring & adding • 1½ Marks for using $\\cos^2\\theta + \\sin^2\\theta = 1$ to obtain $x^2 + y^2 = r^2$.",
          },
        },
      ],
    },
  ],
};
