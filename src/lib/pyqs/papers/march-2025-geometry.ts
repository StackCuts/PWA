import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2025_GEOMETRY: PyqPaper = {
  id: "2025-march-geometry",
  year: 2025,
  session: {
    mr: "मार्च २०२५",
    semi: "March 2025",
    en: "March 2025",
  },
  examDate: "7 March 2025",
  subject: "geometry",
  paperCode: "Code (71) • Board Official (7 Mar 2025)",
  durationMinutes: 120,
  maxMarks: 40,
  highlights: {
    mr: "संपूर्ण ४० गुण • ११ आकृती प्रश्न, ५ कृती, प्रमेय, शंकूछेद व अर्धवर्तुळ HOTS",
    semi: "March 2025 Official • 40 Marks, 11 Figure Qs, Proofs, Frustum & Semicircle",
    en: "March 2025 Official • 40 Marks, 11 Figure Qs, Proofs, Frustum & Semicircle",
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
      en: "(v) Draw proper figures wherever necessary. The marks of construction should be clear; do not erase them. Diagram is essential for writing the proof of a theorem.",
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
          id: "2025-geo-1a-1",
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
              mr: "$(3, 4, 5)$ मध्ये $3^2 + 4^2 = 9 + 16 = 25 = 5^2$. सर्वात मोठ्या संख्येचा वर्ग इतर दोन संख्यांच्या वर्गांच्या बेरजेइतका असल्यामुळे $(3, 4, 5)$ हे पायथागोरसचे त्रिकुट आहे.",
              semi: "$(3, 4, 5)$ मध्ये $3^2 + 4^2 = 9 + 16 = 25 = 5^2$, म्हणून $(3, 4, 5)$ हे Pythagorean triplet आहे.",
              en: "In $(3, 4, 5)$, $3^2 + 4^2 = 9 + 16 = 25 = 5^2$. Since the square of the largest number equals the sum of the squares of the other two, $(3, 4, 5)$ is a Pythagorean triplet.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $(3, 4, 5)$**",
            semi: "पर्याय **(B) $(3, 4, 5)$**",
            en: "Option **(B) $(3, 4, 5)$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(B)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(B)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(B)**.",
          },
        },
        {
          id: "2025-geo-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "mcq",
          prompt: {
            mr: "केंद्र $O$ असलेल्या वर्तुळात अंतर्लिखित $\\angle ACB$ चे माप $65^\\circ$ आहे. तर त्याने आंतरखंडित केलेल्या कंस $AXB$ चे माप किती ?",
            semi: "केंद्र $O$ असलेल्या वर्तुळात inscribed $\\angle ACB = 65^\\circ$ आहे, तर intercepted arc $AXB$ चे माप किती ?",
            en: "$\\angle ACB$ is inscribed angle in a circle with centre $O$. If $\\angle ACB = 65^\\circ$, then what is the measure of its intercepted arc $AXB$ ?",
          },
          options: [
            { label: "A", text: { mr: "$65^\\circ$", semi: "$65^\\circ$", en: "$65^\\circ$" } },
            { label: "B", text: { mr: "$230^\\circ$", semi: "$230^\\circ$", en: "$230^\\circ$" } },
            { label: "C", text: { mr: "$295^\\circ$", semi: "$295^\\circ$", en: "$295^\\circ$" } },
            { label: "D", text: { mr: "$130^\\circ$", semi: "$130^\\circ$", en: "$130^\\circ$" } },
          ],
          correctOption: "D",
          solutionSteps: [
            {
              mr: "अंतर्लिखित कोनाच्या प्रमेयानुसार: $$\\angle ACB = \\frac{1}{2} m(\\text{कंस } AXB) \\implies 65^\\circ = \\frac{1}{2} m(\\text{कंस } AXB) \\implies m(\\text{कंस } AXB) = 130^\\circ$$",
              semi: "Inscribed angle theorem: $$65^\\circ = \\frac{1}{2} m(\\text{arc } AXB) \\implies m(\\text{arc } AXB) = 130^\\circ$$",
              en: "By inscribed angle theorem: $$\\angle ACB = \\frac{1}{2} m(\\text{arc } AXB) \\implies 65^\\circ = \\frac{1}{2} m(\\text{arc } AXB) \\implies m(\\text{arc } AXB) = 130^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(D) $130^\\circ$**",
            semi: "पर्याय **(D) $130^\\circ$**",
            en: "Option **(D) $130^\\circ$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(D)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(D)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(D)**.",
          },
        },
        {
          id: "2025-geo-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "mcq",
          prompt: {
            mr: "$(3, 4)$ या बिंदूचे आरंभबिंदूपासूनचे अंतर $\\underline{\\qquad}$ आहे.",
            semi: "$(3, 4)$ या बिंदूचे origin पासूनचे अंतर $\\underline{\\qquad}$ आहे.",
            en: "The distance of the point $(3, 4)$ from the origin is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$7$", semi: "$7$", en: "$7$" } },
            { label: "B", text: { mr: "$1$", semi: "$1$", en: "$1$" } },
            { label: "C", text: { mr: "$5$", semi: "$5$", en: "$5$" } },
            { label: "D", text: { mr: "$-5$", semi: "$-5$", en: "$-5$" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "आरंभबिंदू $(0, 0)$ पासून अंतर $= \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.",
              semi: "$d = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.",
              en: "Distance from origin $(0, 0)$: $$d = \\sqrt{(3 - 0)^2 + (4 - 0)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $5$**",
            semi: "पर्याय **(C) $5$**",
            en: "Option **(C) $5$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय **(C)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(C)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(C)**.",
          },
        },
        {
          id: "2025-geo-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "mcq",
          prompt: {
            mr: "जर एका शंकूची त्रिज्या $5$ सेमी असून त्याची लंबउंची $12$ सेमी असेल, तर त्याची तिरकस उंची $\\underline{\\qquad}$ आहे.",
            semi: "एका cone ची त्रिज्या $5\\text{ cm}$ व लंबउंची $12\\text{ cm}$ असेल, तर slant height $\\underline{\\qquad}$ आहे.",
            en: "If the radius of the cone is $5\\text{ cm}$ and its perpendicular height is $12\\text{ cm}$, then the slant height is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$17$ सेमी", semi: "$17\\text{ cm}$", en: "$17\\text{ cm}$" } },
            { label: "B", text: { mr: "$4$ सेमी", semi: "$4\\text{ cm}$", en: "$4\\text{ cm}$" } },
            { label: "C", text: { mr: "$13$ सेमी", semi: "$13\\text{ cm}$", en: "$13\\text{ cm}$" } },
            { label: "D", text: { mr: "$60$ सेमी", semi: "$60\\text{ cm}$", en: "$60\\text{ cm}$" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "तिरकस उंची $l = \\sqrt{r^2 + h^2} = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$ सेमी.",
              semi: "$l = \\sqrt{r^2 + h^2} = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ cm}$.",
              en: "Slant height $l = \\sqrt{r^2 + h^2} = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\text{ cm}$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $13$ सेमी**",
            semi: "पर्याय **(C) $13\\text{ cm}$**",
            en: "Option **(C) $13\\text{ cm}$**",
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
          id: "2025-geo-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle ABC$ मध्ये, $B\\text{-}D\\text{-}C$ आणि $BD = 7$, $BC = 20$, तर खालील गुणोत्तर काढा :\n$$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)}$$",
            semi: "$\\triangle ABC$ मध्ये $B\\text{-}D\\text{-}C$, $BD = 7$, $BC = 20$, तर काढा :\n$$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)}$$",
            en: "In $\\triangle ABC$, $B\\text{-}D\\text{-}C$ and $BD = 7$, $BC = 20$, then find the following ratio :\n$$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)}$$",
          },
          diagram: "2025-geo-q1b1-tri",
          answerChecks: [
            {
              label: { mr: "$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)} =$", semi: "Ratio =", en: "Ratio =" },
              accepted: ["7/20", "7:20", "0.35"],
            },
          ],
          solutionSteps: [
            {
              mr: "$\\triangle ABD$ व $\\triangle ABC$ यांचा शिरोबिंदू $A$ सामाईक असून तळ $BD$ व $BC$ एकाच रेषेवर आहेत, म्हणून दोन्ही त्रिकोणांची उंची समान आहे.",
              semi: "$\\triangle ABD$ आणि $\\triangle ABC$ हे समान उंचीचे त्रिकोण आहेत.",
              en: "$\\triangle ABD$ and $\\triangle ABC$ share vertex $A$ with collinear bases $BD$ and $BC$, so they have equal heights.",
            },
            {
              mr: "समान उंचीच्या त्रिकोणांची क्षेत्रफळे त्यांच्या संगत पायांच्या प्रमाणात असतात: $$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)} = \\frac{BD}{BC} = \\frac{7}{20}$$",
              semi: "$$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)} = \\frac{BD}{BC} = \\frac{7}{20}$$",
              en: "Areas of triangles with equal heights are proportional to their corresponding bases: $$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)} = \\frac{BD}{BC} = \\frac{7}{20}$$",
            },
          ],
          finalAnswer: {
            mr: "$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)} = \\frac{7}{20}$",
            semi: "$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)} = \\frac{7}{20}$",
            en: "**$\\frac{A(\\triangle ABD)}{A(\\triangle ABC)} = \\frac{7}{20}$**",
          },
          markingScheme: {
            mr: "समान उंचीचा गुणधर्म $\\frac{BD}{BC}$: **½ गुण** • अचूक उत्तर $\\frac{7}{20}$: **½ गुण**.",
            semi: "Equal height property: **½ Mark** • Answer $\\frac{7}{20}$: **½ Mark**.",
            en: "½ Mark for base ratio $\\frac{BD}{BC}$ • ½ Mark for $\\frac{7}{20}$.",
          },
        },
        {
          id: "2025-geo-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "solve",
          prompt: {
            mr: "आकृतीमध्ये $\\angle MNP = 90^\\circ$, $\\text{रेख } NQ \\perp \\text{रेख } MP$, $MQ = 9$, $QP = 4$ तर $NQ$ काढा.",
            semi: "आकृतीत $\\angle MNP = 90^\\circ$, $\\text{seg } NQ \\perp \\text{seg } MP$, $MQ = 9$, $QP = 4$, तर $NQ$ काढा.",
            en: "In the given figure, $\\angle MNP = 90^\\circ$, $\\text{seg } NQ \\perp \\text{seg } MP$, $MQ = 9$, $QP = 4$, find $NQ$.",
          },
          diagram: "2025-geo-q1b2-geom-mean",
          answerChecks: [
            {
              label: { mr: "$NQ =$", semi: "$NQ =$", en: "$NQ =$" },
              accepted: ["6"],
            },
          ],
          solutionSteps: [
            {
              mr: "भूमितीमध्याच्या प्रमेयानुसार: $$NQ^2 = MQ \\times QP = 9 \\times 4 = 36$$",
              semi: "By theorem of geometric mean: $$NQ^2 = MQ \\times QP = 9 \\times 4 = 36$$",
              en: "By the theorem of geometric mean: $$NQ^2 = MQ \\times QP = 9 \\times 4 = 36$$",
            },
            {
              mr: "दोन्ही बाजूंचे वर्गमूळ घेऊन: $NQ = \\sqrt{36} = 6$.",
              semi: "$$\\therefore NQ = 6$$",
              en: "Taking square root on both sides: $NQ = 6$.",
            },
          ],
          finalAnswer: {
            mr: "$NQ = 6$",
            semi: "$NQ = 6$",
            en: "**$NQ = 6$**",
          },
          markingScheme: {
            mr: "भूमितीमध्य प्रमेय: **½ गुण** • अचूक उत्तर $NQ = 6$: **½ गुण**.",
            semi: "Geometric mean formula: **½ Mark** • $NQ = 6$: **½ Mark**.",
            en: "½ Mark for geometric mean theorem • ½ Mark for $NQ = 6$.",
          },
        },
        {
          id: "2025-geo-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "solve",
          prompt: {
            mr: "एका रेषेने $X$-अक्षाच्या धन दिशेशी केलेला कोन $30^\\circ$ आहे, तर त्या रेषेचा चढ काढा.",
            semi: "एका रेषेने $X$-axis च्या positive direction शी $30^\\circ$ चा कोन केला आहे, तर तिचा slope काढा.",
            en: "Angle made by a line with the positive direction of X-axis is $30^\\circ$. Find slope of that line.",
          },
          answerChecks: [
            {
              label: { mr: "रेषेचा चढ ($m$) =", semi: "Slope ($m$) =", en: "Slope ($m$) =" },
              accepted: ["1/√3", "1/root3", "1/sqrt3", "√3/3"],
            },
          ],
          solutionSteps: [
            {
              mr: "रेषेचा चढ $(m) = \\tan\\theta = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$.",
              semi: "Slope $(m) = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$.",
              en: "Slope of the line $(m) = \\tan\\theta = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$.",
            },
          ],
          finalAnswer: {
            mr: "रेषेचा चढ $= \\frac{1}{\\sqrt{3}}$",
            semi: "Slope $= \\frac{1}{\\sqrt{3}}$",
            en: "Slope of the line is **$\\frac{1}{\\sqrt{3}}$**.",
          },
          markingScheme: {
            mr: "$m = \\tan 30^\\circ$: **½ गुण** • अचूक उत्तर $\\frac{1}{\\sqrt{3}}$: **½ गुण**.",
            semi: "$m = \\tan 30^\\circ$: **½ Mark** • $\\frac{1}{\\sqrt{3}}$: **½ Mark**.",
            en: "½ Mark for $\\tan 30^\\circ$ • ½ Mark for $\\frac{1}{\\sqrt{3}}$.",
          },
        },
        {
          id: "2025-geo-1b-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "solve",
          prompt: {
            mr: "चक्रीय $\\square ABCD$ मध्ये $m\\angle A = 100^\\circ$, तर $m\\angle C$ काढा.",
            semi: "Cyclic quadrilateral $ABCD$ मध्ये $m\\angle A = 100^\\circ$, तर $m\\angle C$ काढा.",
            en: "In cyclic quadrilateral $ABCD$, $m\\angle A = 100^\\circ$, then find $m\\angle C$.",
          },
          answerChecks: [
            {
              label: { mr: "$m\\angle C$ (°) =", semi: "$m\\angle C$ (°) =", en: "$m\\angle C$ (°) =" },
              accepted: ["80", "80°", "80deg"],
            },
          ],
          solutionSteps: [
            {
              mr: "चक्रीय चौकोनाचे संमुख कोन परस्परांचे पूरक असतात: $$m\\angle A + m\\angle C = 180^\\circ \\implies 100^\\circ + m\\angle C = 180^\\circ \\implies m\\angle C = 80^\\circ$$",
              semi: "Opposite angles of a cyclic quadrilateral are supplementary: $100^\\circ + m\\angle C = 180^\\circ \\implies m\\angle C = 80^\\circ$.",
              en: "By cyclic quadrilateral theorem: $$m\\angle A + m\\angle C = 180^\\circ \\implies 100^\\circ + m\\angle C = 180^\\circ \\implies m\\angle C = 80^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "$m\\angle C = 80^\\circ$",
            semi: "$m\\angle C = 80^\\circ$",
            en: "**$m\\angle C = 80^\\circ$**",
          },
          markingScheme: {
            mr: "चक्रीय चौकोन प्रमेय: **½ गुण** • अचूक उत्तर $80^\\circ$: **½ गुण**.",
            semi: "Property: **½ Mark** • $80^\\circ$: **½ Mark**.",
            en: "½ Mark for cyclic quadrilateral theorem • ½ Mark for $80^\\circ$.",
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
          id: "2025-geo-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "activity",
          prompt: {
            mr: "$P$ केंद्र असलेल्या वर्तुळाची त्रिज्या $10$ सेमी आहे. जीवा $AB$ ने वर्तुळकेंद्राशी काटकोन केलेला असल्यास वर्तुळपाकळीचे क्षेत्रफळ काढण्यासाठी खालील कृती पूर्ण करा. ($\\pi = 3.14$)",
            semi: "केंद्र $P$ असलेल्या वर्तुळाची त्रिज्या $10\\text{ cm}$ आहे व जीवा $AB$ ने केंद्राशी $90^\\circ$ कोन केला आहे, तर minor sector चे क्षेत्रफळ काढा. ($\\pi = 3.14$)",
            en: "The radius of a circle with centre ‘$P$’ is $10\\text{ cm}$. If chord $AB$ of the circle subtends a right angle at $P$, find the area of the minor sector by using the following activity. ($\\pi = 3.14$)",
          },
          diagram: "2025-geo-q2a1-sector",
          activityIntro: {
            mr: "कृती :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "$r = 10\\text{ सेमी},\\ \\theta = 90^\\circ,\\ \\pi = 3.14$",
                semi: "$r = 10\\text{ cm},\\ \\theta = 90^\\circ,\\ \\pi = 3.14$",
                en: "$r = 10\\text{ cm},\\ \\theta = 90^\\circ,\\ \\pi = 3.14$",
              },
            },
            {
              template: {
                mr: "$A(P\\text{-}AXB) = \\frac{\\theta}{360} \\times$ [[box:0]]",
                semi: "$A(P\\text{-}AXB) = \\frac{\\theta}{360} \\times$ [[box:0]]",
                en: "$A(P\\text{-}AXB) = \\frac{\\theta}{360} \\times$ [[box:0]]",
              },
            },
            {
              template: {
                mr: "$=$ [[frac:[[box:1]]|$360$]] $\\times 3.14 \\times 10^2$",
                semi: "$=$ [[frac:[[box:1]]|$360$]] $\\times 3.14 \\times 10^2$",
                en: "$=$ [[frac:[[box:1]]|$360$]] $\\times 3.14 \\times 10^2$",
              },
            },
            {
              template: {
                mr: "$= \\frac{1}{4} \\times$ [[box:2]]",
                semi: "$= \\frac{1}{4} \\times$ [[box:2]]",
                en: "$= \\frac{1}{4} \\times$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$\\therefore A(P\\text{-}AXB) =$ [[box:3]] $\\text{चौसेमी}$",
                semi: "$\\therefore A(P\\text{-}AXB) =$ [[box:3]] $\\text{sq. cm}$",
                en: "$\\therefore A(P\\text{-}AXB) =$ [[box:3]] $\\text{sq. cm}$",
              },
            },
          ],
          activityBoxes: [
            { mr: "$\\pi r^2$", semi: "$\\pi r^2$", en: "$\\pi r^2$" },
            { mr: "$90$", semi: "$90$", en: "$90$" },
            { mr: "$314$", semi: "$314$", en: "$314$" },
            { mr: "$78.5$", semi: "$78.5$", en: "$78.5$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$\\pi r^2$", semi: "$\\pi r^2$", en: "$\\pi r^2$" },
              { mr: "$2\\pi r$", semi: "$2\\pi r$", en: "$2\\pi r$" },
              { mr: "$\\pi r$", semi: "$\\pi r$", en: "$\\pi r$" },
            ],
            [
              { mr: "$90$", semi: "$90$", en: "$90$" },
              { mr: "$60$", semi: "$60$", en: "$60$" },
              { mr: "$180$", semi: "$180$", en: "$180$" },
            ],
            [
              { mr: "$314$", semi: "$314$", en: "$314$" },
              { mr: "$31.4$", semi: "$31.4$", en: "$31.4$" },
              { mr: "$628$", semi: "$628$", en: "$628$" },
            ],
            [
              { mr: "$78.5$", semi: "$78.5$", en: "$78.5$" },
              { mr: "$157$", semi: "$157$", en: "$157$" },
              { mr: "$7.85$", semi: "$7.85$", en: "$7.85$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "वर्तुळपाकळीचे क्षेत्रफळ $= \\frac{\\theta}{360} \\times \\pi r^2 = \\frac{90}{360} \\times 3.14 \\times 100 = \\frac{1}{4} \\times 314 = 78.5$ चौसेमी.",
              semi: "$A(\\text{sector}) = \\frac{90}{360} \\times 3.14 \\times 10^2 = \\frac{1}{4} \\times 314 = 78.5\\text{ sq. cm}$.",
              en: "Area of sector $= \\frac{\\theta}{360} \\times \\pi r^2 = \\frac{90}{360} \\times 3.14 \\times 10^2 = \\frac{1}{4} \\times 314 = 78.5\\text{ sq. cm}$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $\\pi r^2$, $90$, $314$, $78.5$ • **$78.5$ चौसेमी**",
            semi: "Boxes: $\\pi r^2$, $90$, $314$, $78.5$ • **$78.5\\text{ sq. cm}$**",
            en: "Boxes: $\\pi r^2$, $90$, $314$, $78.5$ • **$78.5\\text{ sq. cm}$**",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2025-geo-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "activity",
          prompt: {
            mr: "खालील आकृतीमध्ये जीवा $MN$ आणि जीवा $RS$ एकमेकींना बिंदू $D$ मध्ये छेदतात. जर $RD = 15$, $DS = 4$, $MD = 8$, तर $DN$ काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "आकृतीमध्ये chord $MN$ व $RS$ बिंदू $D$ मध्ये छेदतात. $RD = 15$, $DS = 4$, $MD = 8$, तर $DN$ काढण्याची कृती पूर्ण करा :",
            en: "In the following figure, chord $MN$ and chord $RS$ intersect at point $D$. If $RD = 15$, $DS = 4$, $MD = 8$, find $DN$ by completing the following activity :",
          },
          diagram: "2025-geo-q2a2-chords",
          activityIntro: {
            mr: "कृती :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "$\\therefore MD \\times DN =$ [[box:0]] $\\times DS \\ \\dots\\dots$ (जीवांचे अंतर्छेदनाचे प्रमेय)",
                semi: "$\\therefore MD \\times DN =$ [[box:0]] $\\times DS \\ \\dots\\dots$ (Theorem of internal division of chords)",
                en: "$\\therefore MD \\times DN =$ [[box:0]] $\\times DS \\ \\dots\\dots$ (Theorem of internal division of chords)",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[box:1]] $\\times DN = 15 \\times 4$",
                semi: "$\\therefore$ [[box:1]] $\\times DN = 15 \\times 4$",
                en: "$\\therefore$ [[box:1]] $\\times DN = 15 \\times 4$",
              },
            },
            {
              template: {
                mr: "$\\therefore DN =$ [[frac:[[box:2]]|$8$]]",
                semi: "$\\therefore DN =$ [[frac:[[box:2]]|$8$]]",
                en: "$\\therefore DN =$ [[frac:[[box:2]]|$8$]]",
              },
            },
            {
              template: {
                mr: "$\\therefore DN =$ [[box:3]]",
                semi: "$\\therefore DN =$ [[box:3]]",
                en: "$\\therefore DN =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$RD$", semi: "$RD$", en: "$RD$" },
            { mr: "$8$", semi: "$8$", en: "$8$" },
            { mr: "$60$", semi: "$60$", en: "$60$" },
            { mr: "$7.5$", semi: "$7.5$", en: "$7.5$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$RD$", semi: "$RD$", en: "$RD$" },
              { mr: "$MD$", semi: "$MD$", en: "$MD$" },
              { mr: "$DN$", semi: "$DN$", en: "$DN$" },
            ],
            [
              { mr: "$8$", semi: "$8$", en: "$8$" },
              { mr: "$4$", semi: "$4$", en: "$4$" },
              { mr: "$15$", semi: "$15$", en: "$15$" },
            ],
            [
              { mr: "$60$", semi: "$60$", en: "$60$" },
              { mr: "$30$", semi: "$30$", en: "$30$" },
              { mr: "$19$", semi: "$19$", en: "$19$" },
            ],
            [
              { mr: "$7.5$", semi: "$7.5$", en: "$7.5$" },
              { mr: "$6.5$", semi: "$6.5$", en: "$6.5$" },
              { mr: "$8.5$", semi: "$8.5$", en: "$8.5$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "जीवांच्या आंतरछेदनाच्या प्रमेयानुसार $MD \\times DN = RD \\times DS \\implies 8 \\times DN = 15 \\times 4 = 60 \\implies DN = \\frac{60}{8} = 7.5$.",
              semi: "$8 \\times DN = 15 \\times 4 = 60 \\implies DN = 7.5$.",
              en: "By theorem of internal division of chords, $MD \\times DN = RD \\times DS \\implies 8 \\times DN = 60 \\implies DN = \\frac{60}{8} = 7.5$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $RD$, $8$, $60$, $7.5$ • **$DN = 7.5$**",
            semi: "Boxes: $RD$, $8$, $60$, $7.5$ • **$DN = 7.5$**",
            en: "Boxes: $RD$, $8$, $60$, $7.5$ • **$DN = 7.5$**",
          },
          markingScheme: {
            mr: "४ चौकटी × **½ गुण** = **२ गुण**.",
            semi: "4 boxes × **½ Mark** = **2 Marks**.",
            en: "½ Mark per box ($4 \\times ½ = 2$ Marks).",
          },
        },
        {
          id: "2025-geo-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती",
            semi: "Ch. 6 • Trigonometry",
            en: "Ch. 6 • Trigonometry",
          },
          type: "activity",
          prompt: {
            mr: "एका झाडाच्या बुंध्यापासून $10$ मी. अंतरावर असणाऱ्या निरीक्षकास झाडाच्या शेंड्याकडे पाहताना $60^\\circ$ मापाचा उन्नत कोन करावा लागतो. तर झाडाची उंची काढण्यासाठी खालील कृती पूर्ण करा. ($\\sqrt{3} = 1.73$)",
            semi: "झाडापासून $10\\text{ m}$ अंतरावरील निरीक्षकाला $60^\\circ$ angle of elevation करावा लागतो, तर झाडाची उंची काढण्याची कृती पूर्ण करा. ($\\sqrt{3} = 1.73$)",
            en: "An observer at a distance of $10\\text{ m}$ from a tree looks at the top of the tree; the angle of elevation is $60^\\circ$. To find the height of the tree, complete the activity. ($\\sqrt{3} = 1.73$)",
          },
          diagram: "2025-geo-q2a3-tree",
          activityIntro: {
            mr: "कृती : $AB = h =$ झाडाची उंची, $BC = 10$ मी., $\\theta = \\angle BCA = 60^\\circ$",
            semi: "Activity : $AB = h =$ height of tree, $BC = 10\\text{ m}$, $\\theta = \\angle BCA = 60^\\circ$",
            en: "Activity : $AB = h =$ height of tree, $BC = 10\\text{ m}$, $\\theta = \\angle BCA = 60^\\circ$",
          },
          activityLines: [
            {
              template: {
                mr: "$\\tan\\theta =$ [[frac:[[box:0]]|$BC$]] $\\ \\dots\\dots\\text{(I)}$",
                semi: "$\\tan\\theta =$ [[frac:[[box:0]]|$BC$]] $\\ \\dots\\dots\\text{(I)}$",
                en: "$\\tan\\theta =$ [[frac:[[box:0]]|$BC$]] $\\ \\dots\\dots\\text{(I)}$",
              },
            },
            {
              template: {
                mr: "$\\tan 60^\\circ =$ [[box:1]] $\\ \\dots\\dots\\text{(II)}$",
                semi: "$\\tan 60^\\circ =$ [[box:1]] $\\ \\dots\\dots\\text{(II)}$",
                en: "$\\tan 60^\\circ =$ [[box:1]] $\\ \\dots\\dots\\text{(II)}$",
              },
            },
            {
              template: {
                mr: "$\\frac{AB}{BC} = \\sqrt{3} \\ \\dots\\dots\\text{[(I) व (II) वरून]}$",
                semi: "$\\frac{AB}{BC} = \\sqrt{3} \\ \\dots\\dots\\text{[From (I) and (II)]}$",
                en: "$\\frac{AB}{BC} = \\sqrt{3} \\ \\dots\\dots\\text{[From (I) and (II)]}$",
              },
            },
            {
              template: {
                mr: "$AB = BC \\times \\sqrt{3} = 10\\sqrt{3}$",
                semi: "$AB = BC \\times \\sqrt{3} = 10\\sqrt{3}$",
                en: "$AB = BC \\times \\sqrt{3} = 10\\sqrt{3}$",
              },
            },
            {
              template: {
                mr: "$AB = 10 \\times 1.73 =$ [[box:2]]",
                semi: "$AB = 10 \\times 1.73 =$ [[box:2]]",
                en: "$AB = 10 \\times 1.73 =$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$\\therefore$ झाडाची उंची [[box:3]] मी. आहे.",
                semi: "$\\therefore$ Height of the tree is [[box:3]] $\\text{m}$.",
                en: "$\\therefore$ Height of the tree is [[box:3]] $\\text{m}$.",
              },
            },
          ],
          activityBoxes: [
            { mr: "$AB$", semi: "$AB$", en: "$AB$" },
            { mr: "$\\sqrt{3}$", semi: "$\\sqrt{3}$", en: "$\\sqrt{3}$" },
            { mr: "$17.3$", semi: "$17.3$", en: "$17.3$" },
            { mr: "$17.3$", semi: "$17.3$", en: "$17.3$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$AB$", semi: "$AB$", en: "$AB$" },
              { mr: "$AC$", semi: "$AC$", en: "$AC$" },
              { mr: "$BC$", semi: "$BC$", en: "$BC$" },
            ],
            [
              { mr: "$\\sqrt{3}$", semi: "$\\sqrt{3}$", en: "$\\sqrt{3}$" },
              { mr: "$\\frac{1}{\\sqrt{3}}$", semi: "$\\frac{1}{\\sqrt{3}}$", en: "$\\frac{1}{\\sqrt{3}}$" },
              { mr: "$1$", semi: "$1$", en: "$1$" },
            ],
            [
              { mr: "$17.3$", semi: "$17.3$", en: "$17.3$" },
              { mr: "$1.73$", semi: "$1.73$", en: "$1.73$" },
              { mr: "$173$", semi: "$173$", en: "$173$" },
            ],
            [
              { mr: "$17.3$", semi: "$17.3$", en: "$17.3$" },
              { mr: "$10$", semi: "$10$", en: "$10$" },
              { mr: "$5.78$", semi: "$5.78$", en: "$5.78$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "$\\tan 60^\\circ = \\frac{AB}{BC} = \\sqrt{3} \\implies AB = 10\\sqrt{3} = 10 \\times 1.73 = 17.3$ मीटर.",
              semi: "$AB = BC\\tan 60^\\circ = 10 \\times 1.73 = 17.3\\text{ m}$.",
              en: "Using $\\tan 60^\\circ = \\frac{AB}{BC} = \\sqrt{3}$, we get $AB = 10 \\times 1.73 = 17.3\\text{ m}$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $AB$, $\\sqrt{3}$, $17.3$, $17.3$ • **$17.3$ मी.**",
            semi: "Boxes: $AB$, $\\sqrt{3}$, $17.3$, $17.3$ • **$17.3\\text{ m}$**",
            en: "Boxes: $AB$, $\\sqrt{3}$, $17.3$, $17.3$ • **$17.3\\text{ m}$**",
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
          id: "2025-geo-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "solve",
          prompt: {
            mr: "खालील $\\triangle ABC$ मध्ये $DE \\parallel \\text{बाजू } BC$. जर $DB = 5.4$ सेमी, $AD = 1.8$ सेमी, $EC = 7.2$ सेमी, तर $AE$ काढा.",
            semi: "$\\triangle ABC$ मध्ये $DE \\parallel BC$. जर $DB = 5.4\\text{ cm}$, $AD = 1.8\\text{ cm}$, $EC = 7.2\\text{ cm}$, तर $AE$ काढा.",
            en: "In $\\triangle ABC$, $DE \\parallel BC$. If $DB = 5.4\\text{ cm}$, $AD = 1.8\\text{ cm}$, $EC = 7.2\\text{ cm}$, then find $AE$.",
          },
          diagram: "2025-geo-q2b1-bpt",
          answerChecks: [
            {
              label: { mr: "$AE$ (सेमी)", semi: "$AE$ (cm)", en: "$AE$ (cm)" },
              accepted: ["2.4", "2.4cm"],
            },
          ],
          solutionSteps: [
            {
              mr: "$\\triangle ABC$ मध्ये, रेख $DE \\parallel$ बाजू $BC$. प्रमाणाच्या मूलभूत प्रमेयानुसार (BPT): $$\\frac{AD}{DB} = \\frac{AE}{EC}$$",
              semi: "By Basic Proportionality Theorem: $$\\frac{AD}{DB} = \\frac{AE}{EC}$$",
              en: "In $\\triangle ABC$, $DE \\parallel BC$. By Basic Proportionality Theorem: $$\\frac{AD}{DB} = \\frac{AE}{EC}$$",
            },
            {
              mr: "$$\\therefore \\frac{1.8}{5.4} = \\frac{AE}{7.2} \\implies \\frac{1}{3} = \\frac{AE}{7.2} \\implies AE = \\frac{7.2}{3} = 2.4\\text{ सेमी}$$",
              semi: "$$\\therefore \\frac{1.8}{5.4} = \\frac{AE}{7.2} \\implies AE = \\frac{7.2}{3} = 2.4\\text{ cm}$$",
              en: "$$\\therefore \\frac{1.8}{5.4} = \\frac{AE}{7.2} \\implies AE = \\frac{1.8 \\times 7.2}{5.4} = \\frac{7.2}{3} = 2.4\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "$AE = 2.4$ सेमी",
            semi: "$AE = 2.4\\text{ cm}$",
            en: "**$AE = 2.4\\text{ cm}$**",
          },
          markingScheme: {
            mr: "प्रमाणाचे मूलभूत प्रमेय: **१ गुण** • अचूक उत्तर $AE = 2.4$ सेमी: **१ गुण**.",
            semi: "BPT: **1 Mark** • $AE = 2.4\\text{ cm}$: **1 Mark**.",
            en: "1 Mark for BPT • 1 Mark for $AE = 2.4\\text{ cm}$.",
          },
        },
        {
          id: "2025-geo-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "solve",
          prompt: {
            mr: "खालील आकृतीमध्ये, $\\triangle PSR$ मध्ये दिलेल्या माहितीवरून $RS$ आणि $PS$ काढा.",
            semi: "आकृतीमध्ये $\\triangle PSR$ मधील दिलेल्या माहितीवरून $RS$ आणि $PS$ काढा.",
            en: "In the figure given below, find $RS$ and $PS$ using the information given in $\\triangle PSR$.",
          },
          diagram: "2025-geo-q2b2-306090",
          answerChecks: [
            {
              label: { mr: "$RS =$", semi: "$RS =$", en: "$RS =$" },
              accepted: ["6"],
            },
            {
              label: { mr: "$PS =$", semi: "$PS =$", en: "$PS =$" },
              accepted: ["6√3", "6root3", "6sqrt3", "10.39"],
            },
          ],
          solutionSteps: [
            {
              mr: "$\\triangle RSP$ मध्ये $\\angle S = 90^\\circ, \\angle P = 30^\\circ, RP = 12$. म्हणून $\\angle R = 60^\\circ$ ($30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ त्रिकोण).",
              semi: "In $\\triangle RSP$, $\\angle S = 90^\\circ, \\angle P = 30^\\circ \\implies \\angle R = 60^\\circ$. By $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ theorem:",
              en: "In $\\triangle RSP$, $\\angle S = 90^\\circ, \\angle P = 30^\\circ \\implies \\angle R = 60^\\circ$ ($30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ triangle).",
            },
            {
              mr: "$RS = \\frac{1}{2} \\times RP = \\frac{1}{2} \\times 12 = 6$ ($30^\\circ$ समोरील बाजू).",
              semi: "$RS = \\frac{1}{2} \\times 12 = 6$ (opposite $30^\\circ$).",
              en: "Side opposite $30^\\circ$: $$RS = \\frac{1}{2} \\times RP = \\frac{1}{2} \\times 12 = 6\\text{ units}$$",
            },
            {
              mr: "$PS = \\frac{\\sqrt{3}}{2} \\times RP = \\frac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}$ ($60^\\circ$ समोरील बाजू).",
              semi: "$PS = \\frac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}$ (opposite $60^\\circ$).",
              en: "Side opposite $60^\\circ$: $$PS = \\frac{\\sqrt{3}}{2} \\times RP = \\frac{\\sqrt{3}}{2} \\times 12 = 6\\sqrt{3}\\text{ units}$$",
            },
          ],
          finalAnswer: {
            mr: "$RS = 6$ आणि $PS = 6\\sqrt{3}$",
            semi: "$RS = 6,\\ PS = 6\\sqrt{3}$",
            en: "**$RS = 6$** and **$PS = 6\\sqrt{3}$**.",
          },
          markingScheme: {
            mr: "$RS = 6$: **१ गुण** • $PS = 6\\sqrt{3}$: **१ गुण**.",
            semi: "$RS = 6$: **1 Mark** • $PS = 6\\sqrt{3}$: **1 Mark**.",
            en: "1 Mark for $RS = 6$ • 1 Mark for $PS = 6\\sqrt{3}$.",
          },
        },
        {
          id: "2025-geo-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ",
            semi: "Ch. 3 • Circle",
            en: "Ch. 3 • Circle",
          },
          type: "solve",
          prompt: {
            mr: "दिलेल्या आकृतीत, केंद्र $D$ असलेले वर्तुळ $\\angle ACB$ च्या बाजूंना बिंदू $A$ आणि $B$ मध्ये स्पर्श करते. जर $\\angle ACB = 52^\\circ$, तर $\\angle ADB$ चे माप काढा.",
            semi: "केंद्र $D$ असलेले वर्तुळ $\\angle ACB$ च्या बाजूंना $A$ व $B$ मध्ये स्पर्श करते. $\\angle ACB = 52^\\circ$ असल्यास $\\angle ADB$ काढा.",
            en: "In the adjoining figure, circle with centre $D$ touches the sides of $\\angle ACB$ at $A$ and $B$. If $\\angle ACB = 52^\\circ$, find measure of $\\angle ADB$.",
          },
          diagram: "2025-geo-q2b3-tangent",
          answerChecks: [
            {
              label: { mr: "$m\\angle ADB$ (°)", semi: "$m\\angle ADB$ (°)", en: "$m\\angle ADB$ (°)" },
              accepted: ["128", "128°"],
            },
          ],
          solutionSteps: [
            {
              mr: "स्पर्शिका त्रिज्या प्रमेयानुसार: $\\angle CAD = 90^\\circ$ आणि $\\angle CBD = 90^\\circ$.",
              semi: "By tangent theorem: $\\angle CAD = \\angle CBD = 90^\\circ$.",
              en: "By tangent theorem, $\\angle CAD = 90^\\circ$ and $\\angle CBD = 90^\\circ$.",
            },
            {
              mr: "चौकोन $ADBC$ च्या सर्व कोनांची बेरीज $360^\\circ$: $$52^\\circ + 90^\\circ + 90^\\circ + \\angle ADB = 360^\\circ$$",
              semi: "Sum of angles of quadrilateral $ADBC = 360^\\circ$: $$52^\\circ + 90^\\circ + 90^\\circ + \\angle ADB = 360^\\circ$$",
              en: "Sum of angles of quadrilateral $ADBC$ is $360^\\circ$: $$\\angle ACB + \\angle CAD + \\angle CBD + \\angle ADB = 360^\\circ$$",
            },
            {
              mr: "$$\\therefore 232^\\circ + \\angle ADB = 360^\\circ \\implies \\angle ADB = 360^\\circ - 232^\\circ = 128^\\circ$$",
              semi: "$$\\therefore \\angle ADB = 360^\\circ - 232^\\circ = 128^\\circ$$",
              en: "$$52^\\circ + 90^\\circ + 90^\\circ + \\angle ADB = 360^\\circ \\implies \\angle ADB = 360^\\circ - 232^\\circ = 128^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "$m\\angle ADB = 128^\\circ$",
            semi: "$m\\angle ADB = 128^\\circ$",
            en: "**$m\\angle ADB = 128^\\circ$**",
          },
          markingScheme: {
            mr: "स्पर्शिका प्रमेय ($90^\\circ$) व चौकोन बेरीज $360^\\circ$: **१ गुण** • अचूक उत्तर $128^\\circ$: **१ गुण**.",
            semi: "Tangent theorem & $360^\\circ$: **1 Mark** • $128^\\circ$: **1 Mark**.",
            en: "1 Mark for $90^\\circ$ angles & $360^\\circ$ sum • 1 Mark for $128^\\circ$.",
          },
        },
        {
          id: "2025-geo-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "solve",
          prompt: {
            mr: "खालील बिंदू एकरेषीय आहेत की नाहीत हे ठरवा : $A(1, -3),\\ B(2, -5),\\ C(-4, 7)$",
            semi: "बिंदू $A(1, -3),\\ B(2, -5),\\ C(-4, 7)$ एकरेषीय (collinear) आहेत का ठरवा :",
            en: "Determine whether the points are collinear : $A(1, -3),\\ B(2, -5),\\ C(-4, 7)$.",
          },
          solutionSteps: [
            {
              mr: "अंतराच्या सूत्रानुसार:\n• $d(A, B) = \\sqrt{(2 - 1)^2 + (-5 + 3)^2} = \\sqrt{1 + 4} = \\sqrt{5}$\n• $d(B, C) = \\sqrt{(-4 - 2)^2 + (7 + 5)^2} = \\sqrt{36 + 144} = \\sqrt{180} = 6\\sqrt{5}$\n• $d(A, C) = \\sqrt{(-4 - 1)^2 + (7 + 3)^2} = \\sqrt{25 + 100} = \\sqrt{125} = 5\\sqrt{5}$",
              semi: "• $d(A, B) = \\sqrt{5}$, $d(B, C) = \\sqrt{180} = 6\\sqrt{5}$, $d(A, C) = \\sqrt{125} = 5\\sqrt{5}$.",
              en: "By distance formula:\n• $d(A, B) = \\sqrt{(2 - 1)^2 + (-5 + 3)^2} = \\sqrt{1 + 4} = \\sqrt{5}$\n• $d(B, C) = \\sqrt{(-4 - 2)^2 + (7 + 5)^2} = \\sqrt{36 + 144} = \\sqrt{180} = 6\\sqrt{5}$\n• $d(A, C) = \\sqrt{(-4 - 1)^2 + (7 + 3)^2} = \\sqrt{25 + 100} = \\sqrt{125} = 5\\sqrt{5}$",
            },
            {
              mr: "येथे $d(A, B) + d(A, C) = \\sqrt{5} + 5\\sqrt{5} = 6\\sqrt{5} = d(B, C)$. म्हणून बिंदू $A, B, C$ एकरेषीय आहेत.",
              semi: "$d(A, B) + d(A, C) = \\sqrt{5} + 5\\sqrt{5} = 6\\sqrt{5} = d(B, C)$, म्हणून बिंदू collinear आहेत.",
              en: "Since $d(A, B) + d(A, C) = \\sqrt{5} + 5\\sqrt{5} = 6\\sqrt{5} = d(B, C)$, points $A, B, C$ are collinear.",
            },
          ],
          finalAnswer: {
            mr: "बिंदू $A(1, -3),\\ B(2, -5)$ आणि $C(-4, 7)$ **एकरेषीय आहेत**.",
            semi: "Points $A, B, C$ are **collinear**.",
            en: "Points $A(1, -3)$, $B(2, -5)$ and $C(-4, 7)$ are **collinear**.",
          },
          markingScheme: {
            mr: "तीनही अंतरे काढणे: **१½ गुण** • बेरीज समीकरण व निष्कर्ष: **½ गुण**.",
            semi: "3 distances: **1½ Marks** • Addition & conclusion: **½ Mark**.",
            en: "1½ Marks for $AB, BC, AC$ • ½ Mark for sum equality & conclusion.",
          },
        },
        {
          id: "2025-geo-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती",
            semi: "Ch. 6 • Trigonometry",
            en: "Ch. 6 • Trigonometry",
          },
          type: "solve",
          prompt: {
            mr: "जर $\\sin\\theta = \\frac{11}{61}$, तर नित्यसमानतेचा उपयोग करून $\\cos\\theta$ ची किंमत काढा.",
            semi: "जर $\\sin\\theta = \\frac{11}{61}$, तर trigonometric identity वापरून $\\cos\\theta$ काढा.",
            en: "If $\\sin\\theta = \\frac{11}{61}$, find the value of $\\cos\\theta$ using trigonometric identity.",
          },
          answerChecks: [
            {
              label: { mr: "$\\cos\\theta =$", semi: "$\\cos\\theta =$", en: "$\\cos\\theta =$" },
              accepted: ["60/61"],
            },
          ],
          solutionSteps: [
            {
              mr: "त्रिकोणमितीय नित्यसमीकरण: $\\sin^2\\theta + \\cos^2\\theta = 1$.",
              semi: "Using $\\sin^2\\theta + \\cos^2\\theta = 1$:",
              en: "Using the identity $\\sin^2\\theta + \\cos^2\\theta = 1$:",
            },
            {
              mr: "$$\\cos^2\\theta = 1 - \\left(\\frac{11}{61}\\right)^2 = 1 - \\frac{121}{3721} = \\frac{3721 - 121}{3721} = \\frac{3600}{3721}$$",
              semi: "$$\\cos^2\\theta = 1 - \\frac{121}{3721} = \\frac{3600}{3721}$$",
              en: "$$\\cos^2\\theta = 1 - \\left(\\frac{11}{61}\\right)^2 = 1 - \\frac{121}{3721} = \\frac{3600}{3721}$$",
            },
            {
              mr: "दोन्ही बाजूंचे वर्गमूळ घेऊन: $$\\cos\\theta = \\frac{60}{61}$$",
              semi: "$$\\therefore \\cos\\theta = \\frac{60}{61}$$",
              en: "Taking square root on both sides: $$\\cos\\theta = \\frac{60}{61}$$",
            },
          ],
          finalAnswer: {
            mr: "$\\cos\\theta = \\frac{60}{61}$",
            semi: "$\\cos\\theta = \\frac{60}{61}$",
            en: "**$\\cos\\theta = \\frac{60}{61}$**",
          },
          markingScheme: {
            mr: "नित्यसमीकरण व किंमत: **१ गुण** • $\\frac{3600}{3721}$ व $\\cos\\theta = \\frac{60}{61}$: **१ गुण**.",
            semi: "Identity: **1 Mark** • $\\cos\\theta = \\frac{60}{61}$: **1 Mark**.",
            en: "1 Mark for identity & substitution • 1 Mark for $\\cos\\theta = \\frac{60}{61}$.",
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
          id: "2025-geo-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "activity",
          prompt: {
            mr: "खालील आकृतीमध्ये $XY \\parallel \\text{बाजू } AC$. जर $2AX = 3BX$ आणि $XY = 9$, तर $AC$ ची किंमत काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "आकृतीमध्ये $XY \\parallel \\text{seg } AC$, $2AX = 3BX$ व $XY = 9$ तर $AC$ काढण्याची कृती पूर्ण करा :",
            en: "In the following figure, $XY \\parallel \\text{seg } AC$. If $2AX = 3BX$ and $XY = 9$, complete the activity to find the value of $AC$ :",
          },
          diagram: "2025-geo-q3a1-parallel",
          activityIntro: {
            mr: "कृती :",
            semi: "Activity :",
            en: "Activity :",
          },
          activityLines: [
            {
              template: {
                mr: "$2AX = 3BX \\ \\dots\\dots$ (दिलेले)",
                semi: "$2AX = 3BX \\ \\dots\\dots$ (Given)",
                en: "$2AX = 3BX \\ \\dots\\dots$ (Given)",
              },
            },
            {
              template: {
                mr: "$\\therefore \\frac{AX}{BX} =$ [[frac:$3$|[[box:0]]]]",
                semi: "$\\therefore \\frac{AX}{BX} =$ [[frac:$3$|[[box:0]]]]",
                en: "$\\therefore \\frac{AX}{BX} =$ [[frac:$3$|[[box:0]]]]",
              },
            },
            {
              template: {
                mr: "$\\frac{AX + BX}{BX} = \\frac{3 + 2}{2} \\ \\dots\\dots$ (योग क्रिया करून)",
                semi: "$\\frac{AX + BX}{BX} = \\frac{3 + 2}{2} \\ \\dots\\dots$ (By componendo)",
                en: "$\\frac{AX + BX}{BX} = \\frac{3 + 2}{2} \\ \\dots\\dots$ (By componendo)",
              },
            },
            {
              template: {
                mr: "[[frac:[[box:1]]|$BX$]] $= \\frac{5}{2} \\ \\dots\\dots\\text{(I)}$",
                semi: "[[frac:[[box:1]]|$BX$]] $= \\frac{5}{2} \\ \\dots\\dots\\text{(I)}$",
                en: "[[frac:[[box:1]]|$BX$]] $= \\frac{5}{2} \\ \\dots\\dots\\text{(I)}$",
              },
            },
            {
              template: {
                mr: "आता, $\\triangle BCA \\sim \\triangle BYX \\ \\dots\\dots$ (समरूपतेची [[box:2]] कसोटी)",
                semi: "Now $\\triangle BCA \\sim \\triangle BYX \\ \\dots\\dots$ ([[box:2]] test of similarity)",
                en: "Now $\\triangle BCA \\sim \\triangle BYX \\ \\dots\\dots$ ([[box:2]] test of similarity)",
              },
            },
            {
              template: {
                mr: "$\\therefore \\frac{BA}{BX} = \\frac{AC}{XY} \\ \\dots\\dots$ (समरूप त्रिकोणाच्या संगत बाजू)",
                semi: "$\\therefore \\frac{BA}{BX} = \\frac{AC}{XY} \\ \\dots\\dots$ (c.s.s.t.)",
                en: "$\\therefore \\frac{BA}{BX} = \\frac{AC}{XY} \\ \\dots\\dots$ (Corresponding sides of similar triangles)",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[frac:[[box:3]]|[[box:4]]]] $= \\frac{AC}{9} \\ \\dots\\dots\\text{[(I) वरून]}$",
                semi: "$\\therefore$ [[frac:[[box:3]]|[[box:4]]]] $= \\frac{AC}{9} \\ \\dots\\dots\\text{[From (I)]}$",
                en: "$\\therefore$ [[frac:[[box:3]]|[[box:4]]]] $= \\frac{AC}{9} \\ \\dots\\dots\\text{[From (I)]}$",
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
            { mr: "$2$", semi: "$2$", en: "$2$" },
            { mr: "$AB$", semi: "$AB$", en: "$AB$" },
            { mr: "कोको", semi: "$AA$", en: "$AA$" },
            { mr: "$5$", semi: "$5$", en: "$5$" },
            { mr: "$2$", semi: "$2$", en: "$2$" },
            { mr: "$22.5$", semi: "$22.5$", en: "$22.5$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$2$", semi: "$2$", en: "$2$" },
              { mr: "$3$", semi: "$3$", en: "$3$" },
              { mr: "$5$", semi: "$5$", en: "$5$" },
            ],
            [
              { mr: "$AB$", semi: "$AB$", en: "$AB$" },
              { mr: "$AC$", semi: "$AC$", en: "$AC$" },
              { mr: "$AX$", semi: "$AX$", en: "$AX$" },
            ],
            [
              { mr: "कोको", semi: "$AA$", en: "$AA$" },
              { mr: "बाकोबा", semi: "$SAS$", en: "$SAS$" },
              { mr: "बाबाबा", semi: "$SSS$", en: "$SSS$" },
            ],
            [
              { mr: "$5$", semi: "$5$", en: "$5$" },
              { mr: "$3$", semi: "$3$", en: "$3$" },
              { mr: "$2$", semi: "$2$", en: "$2$" },
            ],
            [
              { mr: "$2$", semi: "$2$", en: "$2$" },
              { mr: "$5$", semi: "$5$", en: "$5$" },
              { mr: "$3$", semi: "$3$", en: "$3$" },
            ],
            [
              { mr: "$22.5$", semi: "$22.5$", en: "$22.5$" },
              { mr: "$13.5$", semi: "$13.5$", en: "$13.5$" },
              { mr: "$18$", semi: "$18$", en: "$18$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "$\\frac{AX}{BX} = \\frac{3}{2}$ वरून योग क्रियेने $\\frac{AB}{BX} = \\frac{5}{2}$. कोको कसोटीने $\\triangle BCA \\sim \\triangle BYX$, म्हणून $\\frac{5}{2} = \\frac{AC}{9} \\implies AC = 22.5$.",
              semi: "$\\frac{AB}{BX} = \\frac{5}{2}$ व $AA$ कसोटीने $\\triangle BCA \\sim \\triangle BYX \\implies AC = \\frac{45}{2} = 22.5$.",
              en: "From $\\frac{AX}{BX} = \\frac{3}{2}$, componendo gives $\\frac{AB}{BX} = \\frac{5}{2}$. By $AA$ test $\\triangle BCA \\sim \\triangle BYX$, so $\\frac{5}{2} = \\frac{AC}{9} \\implies AC = 22.5$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $2$, $AB$, कोको, $5$, $2$, $22.5$ • **$AC = 22.5$**",
            semi: "Boxes: $2$, $AB$, $AA$, $5$, $2$, $22.5$ • **$AC = 22.5$**",
            en: "Boxes: $2$, $AB$, $AA$, $5$, $2$, $22.5$ • **$AC = 22.5$**",
          },
          markingScheme: {
            mr: "६ चौकटी × **½ गुण** = **३ गुण**.",
            semi: "6 boxes × **½ Mark** = **3 Marks**.",
            en: "½ Mark per box ($6 \\times ½ = 3$ Marks).",
          },
        },
        {
          id: "2025-geo-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "activity",
          prompt: {
            mr: "समभुज चौकोनाच्या बाजूंच्या वर्गांची बेरीज त्याच्या कर्णांच्या वर्गांच्या बेरजेइतकी असते हे सिद्ध करण्यासाठी खालील कृती पूर्ण करा :",
            semi: "Sum of squares of sides of a rhombus equals sum of squares of its diagonals — कृती पूर्ण करा :",
            en: "Complete the following activity to prove that the sum of squares of diagonals of a rhombus is equal to the sum of the squares of the sides :",
          },
          diagram: "2025-geo-q3a2-rhombus",
          activityIntro: {
            mr: "पक्ष: $\\square PQRS$ हा समभुज चौकोन असून कर्ण $PR$ आणि $SQ$ बिंदू $T$ मध्ये छेदतात. साध्य: $PS^2 + SR^2 + QR^2 + PQ^2 = PR^2 + QS^2$",
            semi: "Given: Rhombus $PQRS$, diagonals intersect at $T$. To prove: $PS^2 + SR^2 + QR^2 + PQ^2 = PR^2 + QS^2$",
            en: "Given: Rhombus $PQRS$, diagonals $PR$ and $SQ$ intersect at $T$. To prove: $PS^2 + SR^2 + QR^2 + PQ^2 = PR^2 + QS^2$",
          },
          activityLines: [
            {
              template: {
                mr: "समभुज चौकोनाचे कर्ण परस्परांना दुभागतात.",
                semi: "Diagonals of a rhombus bisect each other.",
                en: "Diagonals of a rhombus bisect each other.",
              },
            },
            {
              template: {
                mr: "$\\triangle PQS$ मध्ये रेख $PT$ ही मध्यगा व $\\triangle QRS$ मध्ये रेख $RT$ ही मध्यगा आहे.",
                semi: "In $\\triangle PQS$, $PT$ is median; in $\\triangle QRS$, $RT$ is median.",
                en: "In $\\triangle PQS$, $PT$ is the median, and in $\\triangle QRS$, $RT$ is the median.",
              },
            },
            {
              template: {
                mr: "$\\therefore$ अपोलोनियसच्या प्रमेयानुसार: $PQ^2 + PS^2 =$ [[box:0]] $+ 2QT^2 \\ \\dots\\dots\\text{(I)}$",
                semi: "By Apollonius theorem: $PQ^2 + PS^2 =$ [[box:0]] $+ 2QT^2 \\ \\dots\\dots\\text{(I)}$",
                en: "By Apollonius theorem: $PQ^2 + PS^2 =$ [[box:0]] $+ 2QT^2 \\ \\dots\\dots\\text{(I)}$",
              },
            },
            {
              template: {
                mr: "$QR^2 + SR^2 =$ [[box:1]] $+ 2QT^2 \\ \\dots\\dots\\text{(II)}$",
                semi: "$QR^2 + SR^2 =$ [[box:1]] $+ 2QT^2 \\ \\dots\\dots\\text{(II)}$",
                en: "$QR^2 + SR^2 =$ [[box:1]] $+ 2QT^2 \\ \\dots\\dots\\text{(II)}$",
              },
            },
            {
              template: {
                mr: "(I) व (II) ची बेरीज करून: $PQ^2 + PS^2 + QR^2 + SR^2 = 2(PT^2 +$ [[box:2]] $) + 4QT^2$",
                semi: "Adding (I) & (II): $PQ^2 + PS^2 + QR^2 + SR^2 = 2(PT^2 +$ [[box:2]] $) + 4QT^2$",
                en: "Adding (I) & (II): $PQ^2 + PS^2 + QR^2 + SR^2 = 2(PT^2 +$ [[box:2]] $) + 4QT^2$",
              },
            },
            {
              template: {
                mr: "$= 2(PT^2 +$ [[box:3]] $) + 4QT^2 \\ \\dots\\dots (RT = PT)$",
                semi: "$= 2(PT^2 +$ [[box:3]] $) + 4QT^2 \\ \\dots\\dots (RT = PT)$",
                en: "$= 2(PT^2 +$ [[box:3]] $) + 4QT^2 \\ \\dots\\dots (RT = PT)$",
              },
            },
            {
              template: {
                mr: "$= 4PT^2 + 4QT^2 = ($[[box:4]]$)^2 + (2QT)^2$",
                semi: "$= 4PT^2 + 4QT^2 = ($[[box:4]]$)^2 + (2QT)^2$",
                en: "$= 4PT^2 + 4QT^2 = ($[[box:4]]$)^2 + (2QT)^2$",
              },
            },
            {
              template: {
                mr: "$\\therefore PQ^2 + PS^2 + QR^2 + SR^2 = PR^2 +$ [[box:5]]",
                semi: "$\\therefore PQ^2 + PS^2 + QR^2 + SR^2 = PR^2 +$ [[box:5]]",
                en: "$\\therefore PQ^2 + PS^2 + QR^2 + SR^2 = PR^2 +$ [[box:5]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$2PT^2$", semi: "$2PT^2$", en: "$2PT^2$" },
            { mr: "$2RT^2$", semi: "$2RT^2$", en: "$2RT^2$" },
            { mr: "$RT^2$", semi: "$RT^2$", en: "$RT^2$" },
            { mr: "$PT^2$", semi: "$PT^2$", en: "$PT^2$" },
            { mr: "$2PT$", semi: "$2PT$", en: "$2PT$" },
            { mr: "$QS^2$", semi: "$QS^2$", en: "$QS^2$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$2PT^2$", semi: "$2PT^2$", en: "$2PT^2$" },
              { mr: "$2QT^2$", semi: "$2QT^2$", en: "$2QT^2$" },
              { mr: "$PT^2$", semi: "$PT^2$", en: "$PT^2$" },
            ],
            [
              { mr: "$2RT^2$", semi: "$2RT^2$", en: "$2RT^2$" },
              { mr: "$2PT^2$", semi: "$2PT^2$", en: "$2PT^2$" },
              { mr: "$RT^2$", semi: "$RT^2$", en: "$RT^2$" },
            ],
            [
              { mr: "$RT^2$", semi: "$RT^2$", en: "$RT^2$" },
              { mr: "$QT^2$", semi: "$QT^2$", en: "$QT^2$" },
              { mr: "$SR^2$", semi: "$SR^2$", en: "$SR^2$" },
            ],
            [
              { mr: "$PT^2$", semi: "$PT^2$", en: "$PT^2$" },
              { mr: "$QT^2$", semi: "$QT^2$", en: "$QT^2$" },
              { mr: "$PR^2$", semi: "$PR^2$", en: "$PR^2$" },
            ],
            [
              { mr: "$2PT$", semi: "$2PT$", en: "$2PT$" },
              { mr: "$2QT$", semi: "$2QT$", en: "$2QT$" },
              { mr: "$4PT$", semi: "$4PT$", en: "$4PT$" },
            ],
            [
              { mr: "$QS^2$", semi: "$QS^2$", en: "$QS^2$" },
              { mr: "$PT^2$", semi: "$PT^2$", en: "$PT^2$" },
              { mr: "$QT^2$", semi: "$QT^2$", en: "$QT^2$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "समभुज चौकोनाचे कर्ण परस्परांना दुभागतात ($RT = PT$, $2PT = PR$, $2QT = QS$). अपोलोनियसची दोन समीकरणे जोडून $4PT^2 + 4QT^2 = (2PT)^2 + (2QT)^2 = PR^2 + QS^2$ मिळते.",
              semi: "Apollonius theorem on $\\triangle PQS$ & $\\triangle QRS$ gives $2PT^2 + 2RT^2 + 4QT^2 = 4PT^2 + 4QT^2 = PR^2 + QS^2$.",
              en: "Applying Apollonius theorem to $\\triangle PQS$ and $\\triangle QRS$ and adding yields $4PT^2 + 4QT^2 = (2PT)^2 + (2QT)^2 = PR^2 + QS^2$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: $2PT^2,\\ 2RT^2,\\ RT^2,\\ PT^2,\\ 2PT,\\ QS^2$",
            semi: "Boxes: $2PT^2,\\ 2RT^2,\\ RT^2,\\ PT^2,\\ 2PT,\\ QS^2$",
            en: "Boxes: $2PT^2,\\ 2RT^2,\\ RT^2,\\ PT^2,\\ 2PT,\\ QS^2$",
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
          id: "2025-geo-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "solve",
          prompt: {
            mr: "$P(1, -2),\\ Q(5, 2),\\ R(3, -1),\\ S(-1, -5)$ हे समांतरभुज चौकोनाचे शिरोबिंदू आहेत, हे दाखवा.",
            semi: "दाखवा की $P(1, -2),\\ Q(5, 2),\\ R(3, -1),\\ S(-1, -5)$ हे समांतरभुज चौकोनाचे शिरोबिंदू आहेत.",
            en: "Show that points $P(1, -2)$, $Q(5, 2)$, $R(3, -1)$, $S(-1, -5)$ are the vertices of a parallelogram.",
          },
          solutionSteps: [
            {
              mr: "अंतराच्या सूत्रानुसार चारही बाजूंची लांबी काढू:\n• $PQ = \\sqrt{(5 - 1)^2 + (2 + 2)^2} = \\sqrt{16 + 16} = \\sqrt{32} = 4\\sqrt{2}$\n• $QR = \\sqrt{(3 - 5)^2 + (-1 - 2)^2} = \\sqrt{4 + 9} = \\sqrt{13}$",
              semi: "• $PQ = \\sqrt{4^2 + 4^2} = 4\\sqrt{2}$, • $QR = \\sqrt{(-2)^2 + (-3)^2} = \\sqrt{13}$.",
              en: "By distance formula:\n• $PQ = \\sqrt{(5 - 1)^2 + (2 - (-2))^2} = \\sqrt{16 + 16} = \\sqrt{32} = 4\\sqrt{2}$\n• $QR = \\sqrt{(3 - 5)^2 + (-1 - 2)^2} = \\sqrt{4 + 9} = \\sqrt{13}$",
            },
            {
              mr: "• $RS = \\sqrt{(-1 - 3)^2 + (-5 + 1)^2} = \\sqrt{16 + 16} = \\sqrt{32} = 4\\sqrt{2}$\n• $PS = \\sqrt{(-1 - 1)^2 + (-5 + 2)^2} = \\sqrt{4 + 9} = \\sqrt{13}$",
              semi: "• $RS = \\sqrt{(-4)^2 + (-4)^2} = 4\\sqrt{2}$, • $PS = \\sqrt{(-2)^2 + (-3)^2} = \\sqrt{13}$.",
              en: "• $RS = \\sqrt{(-1 - 3)^2 + (-5 - (-1))^2} = \\sqrt{16 + 16} = \\sqrt{32} = 4\\sqrt{2}$\n• $PS = \\sqrt{(-1 - 1)^2 + (-5 - (-2))^2} = \\sqrt{4 + 9} = \\sqrt{13}$",
            },
            {
              mr: "$\\square PQRS$ मध्ये, $PQ = RS = 4\\sqrt{2}$ आणि $QR = PS = \\sqrt{13}$. संमुख बाजूंच्या दोन्ही जोड्या एकरूप असल्याने $\\square PQRS$ हा समांतरभुज चौकोन आहे.",
              semi: "$PQ = RS$ आणि $QR = PS$, म्हणून $\\square PQRS$ हा parallelogram आहे.",
              en: "In $\\square PQRS$, $PQ = RS$ and $QR = PS$. Since both pairs of opposite sides are congruent, $P, Q, R, S$ are the vertices of a parallelogram.",
            },
          ],
          finalAnswer: {
            mr: "सिद्ध झाले: $P, Q, R, S$ हे समांतरभुज चौकोनाचे शिरोबिंदू आहेत.",
            semi: "Hence shown: $PQRS$ is a parallelogram.",
            en: "Shown that **$P, Q, R, S$** are the vertices of a parallelogram.",
          },
          markingScheme: {
            mr: "चारही बाजू $PQ, QR, RS, PS$: **२ गुण** • संमुख बाजू समानता व निष्कर्ष: **१ गुण**.",
            semi: "4 side lengths: **2 Marks** • Conclusion: **1 Mark**.",
            en: "2 Marks for 4 side lengths ($½$ each) • 1 Mark for opposite sides conclusion.",
          },
        },
        {
          id: "2025-geo-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (प्रमेय)",
            semi: "Ch. 3 • Circle (Theorem)",
            en: "Ch. 3 • Circle (Theorem)",
          },
          type: "solve",
          prompt: {
            mr: "खालील प्रमेय सिद्ध करा : वर्तुळाच्या बाह्यभागातील बिंदूपासून त्या वर्तुळाला काढलेले स्पर्शिकाखंड एकरूप असतात.",
            semi: "प्रमेय सिद्ध करा : Tangent segments drawn from an external point to the circle are congruent.",
            en: "Prove the following theorem : Tangent segments drawn from an external point to the circle are congruent.",
          },
          solutionDiagram: "2025-geo-q3b2-tangent-sol",
          solutionSteps: [
            {
              mr: "**पक्ष :** $A$ हे वर्तुळाचे केंद्र असून बाह्यबिंदू $D$ मधून काढलेले स्पर्शिकाखंड वर्तुळाला $P$ व $Q$ बिंदूत स्पर्श करतात. **साध्य :** रेख $DP \\cong$ रेख $DQ$.",
              semi: "**Given :** Circle centre $A$; external point $D$; tangents touch at $P, Q$. **To prove :** seg $DP \\cong$ seg $DQ$.",
              en: "**Given :** Circle with centre $A$; external point $D$; tangent segments $DP$ and $DQ$ touch at $P$ and $Q$. **To prove :** seg $DP \\cong$ seg $DQ$.",
            },
            {
              mr: "**रचना :** रेख $AP$, रेख $AD$ व रेख $AQ$ काढा.",
              semi: "**Construction :** Draw seg $AP$, seg $AD$ and seg $AQ$.",
              en: "**Construction :** Draw seg $AP$, seg $AD$ and seg $AQ$.",
            },
            {
              mr: "**सिद्धता :** काटकोन $\\triangle PAD$ व काटकोन $\\triangle QAD$ मध्ये: $\\angle APD = \\angle AQD = 90^\\circ$ (स्पर्शिका त्रिज्या प्रमेय), कर्ण $AD \\cong$ कर्ण $AD$ (सामाईक बाजू), व रेख $PA \\cong$ रेख $QA$ (एकाच वर्तुळाच्या त्रिज्या).",
              semi: "In $\\triangle PAD$ & $\\triangle QAD$: $\\angle APD = \\angle AQD = 90^\\circ$ (Tangent theorem), seg $AD$ common hypotenuse, and $PA \\cong QA$ (radii).",
              en: "**Proof :** In $\\triangle PAD$ and $\\triangle QAD$: $\\angle APD = \\angle AQD = 90^\\circ$ (Tangent theorem), hypotenuse $AD \\cong AD$ (common side), and seg $PA \\cong$ seg $QA$ (radii of same circle).",
            },
            {
              mr: "$\\therefore \\triangle PAD \\cong \\triangle QAD$ (कर्ण-भुजा कसोटी). म्हणून रेख $DP \\cong$ रेख $DQ$ (एकरूप त्रिकोणांच्या संगत बाजू).",
              semi: "$\\therefore \\triangle PAD \\cong \\triangle QAD$ (Hypotenuse-side test) $\\implies$ seg $DP \\cong$ seg $DQ$ (c.s.c.t.).",
              en: "$\\therefore \\triangle PAD \\cong \\triangle QAD$ (Hypotenuse-side test). Hence seg $DP \\cong$ seg $DQ$ (c.s.c.t.).",
            },
          ],
          finalAnswer: {
            mr: "सिद्ध झाले: रेख $DP \\cong$ रेख $DQ$",
            semi: "Hence proved: seg $DP \\cong$ seg $DQ$",
            en: "Hence proved: **$\\text{seg } DP \\cong \\text{seg } DQ$**.",
          },
          markingScheme: {
            mr: "आकृती + पक्ष/साध्य/रचना: **१ गुण** • कर्ण-भुजा कसोटी सिद्धता: **१½ गुण** • निष्कर्ष: **½ गुण**.",
            semi: "Diagram + Given/To prove: **1 Mark** • Proof: **1½ Marks** • Conclusion: **½ Mark**.",
            en: "1 Mark for figure, given, to prove & construction • 1½ Marks for RHS congruence • ½ Mark for conclusion.",
          },
        },
        {
          id: "2025-geo-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना",
            semi: "Ch. 4 • Geometric Constructions",
            en: "Ch. 4 • Geometric Constructions",
          },
          type: "solve",
          prompt: {
            mr: "$4.1$ सेमी त्रिज्या घेऊन एक वर्तुळ काढा. वर्तुळ केंद्रापासून $7.3$ सेमी अंतरावरील बिंदूतून वर्तुळाला स्पर्शिका काढा.",
            semi: "$4.1\\text{ cm}$ त्रिज्येचे वर्तुळ काढा आणि केंद्रापासून $7.3\\text{ cm}$ अंतरावरील बिंदूतून tangents काढा.",
            en: "Draw a circle with radius $4.1\\text{ cm}$. Construct tangents to the circle from a point at a distance of $7.3\\text{ cm}$ from the centre.",
          },
          solutionDiagram: "2025-geo-q3b3-construct-sol",
          solutionSteps: [
            {
              mr: "**पायरी १:** $P$ केंद्र घेऊन $4.1$ सेमी त्रिज्येचे वर्तुळ काढा. केंद्रापासून $7.3$ सेमी अंतरावर बिंदू $Q$ घ्या आणि रेख $PQ$ जोडा.",
              semi: "**Step 1:** Draw a circle with centre $P$ and radius $4.1\\text{ cm}$. Mark $Q$ at $PQ = 7.3\\text{ cm}$.",
              en: "**Step 1:** Draw a circle with centre $P$ and radius $4.1\\text{ cm}$. Take point $Q$ at $PQ = 7.3\\text{ cm}$.",
            },
            {
              mr: "**पायरी २:** रेख $PQ$ चा लंबदुभाजक काढून मध्यबिंदू $M$ मिळवा.",
              semi: "**Step 2:** Draw perpendicular bisector of $PQ$ to get midpoint $M$.",
              en: "**Step 2:** Construct the perpendicular bisector of seg $PQ$ to locate midpoint $M$.",
            },
            {
              mr: "**पायरी ३:** $M$ केंद्र व $PM$ त्रिज्या घेऊन पहिले वर्तुळ बिंदू $R$ व $S$ मध्ये छेदणारे कंस काढा. किरण $QR$ व किरण $QS$ काढा — याच इष्ट स्पर्शिका आहेत.",
              semi: "**Step 3:** With centre $M$ and radius $PM$, draw arcs cutting the circle at $R, S$. Draw tangent rays $QR$ and $QS$.",
              en: "**Step 3:** With centre $M$ and radius $PM$, draw arcs intersecting the circle at $R$ and $S$. Draw rays $QR$ and $QS$ as the required tangents.",
            },
          ],
          finalAnswer: {
            mr: "किरण $QR$ व किरण $QS$ या वर्तुळाच्या इष्ट स्पर्शिका आहेत.",
            semi: "Rays $QR$ and $QS$ are the required tangents.",
            en: "Rays **$QR$** and **$QS$** are the required tangents to the circle.",
          },
          markingScheme: {
            mr: "$4.1$ सेमी वर्तुळ व $PQ = 7.3$ सेमी: **१ गुण** • लंबदुभाजक व $R, S$ कंस: **१ गुण** • स्पर्शिका किरण $QR, QS$: **१ गुण**.",
            semi: "Circle & $PQ$: **1 Mark** • Perpendicular bisector & arcs: **1 Mark** • Tangents: **1 Mark**.",
            en: "1 Mark for $4.1\\text{ cm}$ circle & $PQ=7.3\\text{ cm}$ • 1 Mark for bisector & arcs • 1 Mark for tangents $QR, QS$.",
          },
        },
        {
          id: "2025-geo-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन",
            semi: "Ch. 7 • Mensuration",
            en: "Ch. 7 • Mensuration",
          },
          type: "solve",
          prompt: {
            mr: "$30$ सेमी त्रिज्येचा एक भरीव गोल वितळवून त्यापासून $10$ सेमी त्रिज्या व $6$ सेमी उंची असणाऱ्या भरीव वृत्तचिती तयार केल्या, तर किती वृत्तचिती तयार होतील ?",
            semi: "$30\\text{ cm}$ त्रिज्येचा solid sphere वितळवून $10\\text{ cm}$ त्रिज्या व $6\\text{ cm}$ उंचीचे किती solid cylinders तयार होतील ?",
            en: "How many solid cylinders of radius $10\\text{ cm}$ and height $6\\text{ cm}$ can be made by melting a solid sphere of radius $30\\text{ cm}$ ?",
          },
          answerChecks: [
            {
              label: { mr: "वृत्तचितींची संख्या", semi: "Number of cylinders", en: "Number of cylinders" },
              accepted: ["60"],
            },
          ],
          solutionSteps: [
            {
              mr: "गोलाची त्रिज्या $r = 30$ सेमी; वृत्तचितीची त्रिज्या $R = 10$ सेमी व उंची $H = 6$ सेमी.",
              semi: "Sphere $r = 30\\text{ cm}$; Cylinder $R = 10\\text{ cm}, H = 6\\text{ cm}$.",
              en: "Radius of sphere $r = 30\\text{ cm}$; Cylinder radius $R = 10\\text{ cm}$, height $H = 6\\text{ cm}$.",
            },
            {
              mr: "गोलाचे घनफळ $= \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi \\times 30^3 = 36000\\pi\\text{ घसेमी}$.",
              semi: "Volume of sphere $= \\frac{4}{3}\\pi(30)^3 = 36000\\pi\\text{ cm}^3$.",
              en: "Volume of sphere $= \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi(30)^3 = 36000\\pi\\text{ cm}^3$.",
            },
            {
              mr: "एका वृत्तचितीचे घनफळ $= \\pi R^2 H = \\pi \\times 10^2 \\times 6 = 600\\pi\\text{ घसेमी}$.",
              semi: "Volume of 1 cylinder $= \\pi(10)^2(6) = 600\\pi\\text{ cm}^3$.",
              en: "Volume of one cylinder $= \\pi R^2 H = \\pi(10)^2(6) = 600\\pi\\text{ cm}^3$.",
            },
            {
              mr: "$$\\text{वृत्तचितींची संख्या} = \\frac{36000\\pi}{600\\pi} = 60$$",
              semi: "$$\\text{Cylinders} = \\frac{36000\\pi}{600\\pi} = 60$$",
              en: "$$\\text{Number of cylinders} = \\frac{\\text{Volume of sphere}}{\\text{Volume of one cylinder}} = \\frac{36000\\pi}{600\\pi} = 60$$",
            },
          ],
          finalAnswer: {
            mr: "एकूण **$60$ वृत्तचिती** तयार होतील.",
            semi: "**$60$ cylinders** can be made.",
            en: "**$60$ cylinders** can be made.",
          },
          markingScheme: {
            mr: "दोन्ही घनफळ सूत्रे: **१ गुण** • $36000\\pi$ व $600\\pi$: **१ गुण** • भागाकार $60$: **१ गुण**.",
            semi: "Formulas: **1 Mark** • Volumes: **1 Mark** • $60$: **1 Mark**.",
            en: "1 Mark for formulas • 1 Mark for $36000\\pi$ & $600\\pi$ • 1 Mark for $60$.",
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
          id: "2025-geo-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. १ • समरूपता (HOTS)",
            semi: "Ch. 1 • Similarity (HOTS)",
            en: "Ch. 1 • Similarity (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "खालील आकृतीमध्ये $DE \\parallel \\text{बाजू } BC$, तर :",
            semi: "आकृतीमध्ये $DE \\parallel \\text{side } BC$, तर :",
            en: "In the following figure, $DE \\parallel BC$, then :",
          },
          diagram: "2025-geo-q4-1-sim",
          subPrompts: [
            {
              label: "(i)",
              text: {
                mr: "जर $DE = 4$ सेमी, $BC = 8$ सेमी, $A(\\triangle ADE) = 25\\text{ सेमी}^2$, तर $A(\\triangle ABC)$ काढा.",
                semi: "जर $DE = 4\\text{ cm},\\ BC = 8\\text{ cm},\\ A(\\triangle ADE) = 25\\text{ cm}^2$, तर $A(\\triangle ABC)$ काढा.",
                en: "If $DE = 4\\text{ cm}$, $BC = 8\\text{ cm}$, $A(\\triangle ADE) = 25\\text{ cm}^2$, find $A(\\triangle ABC)$.",
              },
            },
            {
              label: "(ii)",
              text: {
                mr: "जर $DE : BC = 3 : 5$, तर $A(\\triangle ADE) : A(\\square DBCE)$ काढा.",
                semi: "जर $DE : BC = 3 : 5$, तर $A(\\triangle ADE) : A(\\square DBCE)$ काढा.",
                en: "If $DE : BC = 3 : 5$, then find $A(\\triangle ADE) : A(\\square DBCE)$.",
              },
            },
          ],
          answerChecks: [
            {
              label: { mr: "(i) $A(\\triangle ABC)$ (सेमी²)", semi: "(i) $A(\\triangle ABC)$ (cm²)", en: "(i) $A(\\triangle ABC)$ (cm²)" },
              accepted: ["100", "100cm2"],
            },
            {
              label: { mr: "(ii) $A(\\triangle ADE) : A(\\square DBCE)$", semi: "(ii) Ratio", en: "(ii) Ratio" },
              accepted: ["9:16", "9/16"],
            },
          ],
          solutionSteps: [
            {
              mr: "$\\triangle ABC$ व $\\triangle ADE$ मध्ये $DE \\parallel BC$ असल्याने $\\angle ABC \\cong \\angle ADE$ (संगत कोन) व $\\angle A$ सामाईक कोन. म्हणून कोको कसोटीने $\\triangle ABC \\sim \\triangle ADE$.",
              semi: "Since $DE \\parallel BC$, $\\triangle ABC \\sim \\triangle ADE$ by $AA$ test of similarity.",
              en: "Since $DE \\parallel BC$, $\\angle ABC \\cong \\angle ADE$ (corresponding angles) and $\\angle A$ is common, so $\\triangle ABC \\sim \\triangle ADE$ ($AA$ test).",
            },
            {
              mr: "**(i)** समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयानुसार: $$\\frac{A(\\triangle ADE)}{A(\\triangle ABC)} = \\frac{DE^2}{BC^2} \\implies \\frac{25}{A(\\triangle ABC)} = \\frac{4^2}{8^2} = \\frac{16}{64} = \\frac{1}{4} \\implies A(\\triangle ABC) = 100\\text{ सेमी}^2$$",
              semi: "**(i)** $$\\frac{25}{A(\\triangle ABC)} = \\frac{4^2}{8^2} = \\frac{1}{4} \\implies A(\\triangle ABC) = 100\\text{ cm}^2$$",
              en: "**(i)** By areas of similar triangles: $$\\frac{A(\\triangle ADE)}{A(\\triangle ABC)} = \\frac{DE^2}{BC^2} \\implies \\frac{25}{A(\\triangle ABC)} = \\frac{16}{64} \\implies A(\\triangle ABC) = 100\\text{ cm}^2$$",
            },
            {
              mr: "**(ii)** $\\frac{A(\\triangle ADE)}{A(\\triangle ABC)} = \\frac{DE^2}{BC^2} = \\frac{3^2}{5^2} = \\frac{9}{25}$. येथे $A(\\triangle ABC) = A(\\triangle ADE) + A(\\square DBCE)$, म्हणून $\\frac{A(\\triangle ADE)}{A(\\triangle ADE) + A(\\square DBCE)} = \\frac{9}{25}$.",
              semi: "**(ii)** $\\frac{A(\\triangle ADE)}{A(\\triangle ABC)} = \\frac{9}{25} \\implies \\frac{A(\\triangle ADE)}{A(\\triangle ADE) + A(\\square DBCE)} = \\frac{9}{25}$.",
              en: "**(ii)** $\\frac{A(\\triangle ADE)}{A(\\triangle ABC)} = \\frac{3^2}{5^2} = \\frac{9}{25}$. Since $A(\\triangle ABC) = A(\\triangle ADE) + A(\\square DBCE)$:",
            },
            {
              mr: "$$25\\,A(\\triangle ADE) = 9\\,A(\\triangle ADE) + 9\\,A(\\square DBCE) \\implies 16\\,A(\\triangle ADE) = 9\\,A(\\square DBCE) \\implies \\frac{A(\\triangle ADE)}{A(\\square DBCE)} = \\frac{9}{16}$$",
              semi: "$$16\\,A(\\triangle ADE) = 9\\,A(\\square DBCE) \\implies A(\\triangle ADE) : A(\\square DBCE) = 9 : 16$$",
              en: "$$16\\,A(\\triangle ADE) = 9\\,A(\\square DBCE) \\implies A(\\triangle ADE) : A(\\square DBCE) = 9 : 16$$",
            },
          ],
          finalAnswer: {
            mr: "(i) $A(\\triangle ABC) = 100\\text{ सेमी}^2$ • (ii) $A(\\triangle ADE) : A(\\square DBCE) = 9 : 16$",
            semi: "(i) $100\\text{ cm}^2$ • (ii) $9 : 16$",
            en: "(i) **$A(\\triangle ABC) = 100\\text{ cm}^2$** • (ii) **$A(\\triangle ADE) : A(\\square DBCE) = 9 : 16$**.",
          },
          markingScheme: {
            mr: "समरूपता $\\triangle ABC \\sim \\triangle ADE$: **१ गुण** • (i) $100\\text{ सेमी}^2$: **१½ गुण** • (ii) $9 : 16$: **१½ गुण**.",
            semi: "Similarity: **1 Mark** • (i) $100$: **1½ Marks** • (ii) $9 : 16$: **1½ Marks**.",
            en: "1 Mark for $AA$ similarity • 1½ Marks for $100\\text{ cm}^2$ • 1½ Marks for $9 : 16$.",
          },
        },
        {
          id: "2025-geo-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना (HOTS)",
            semi: "Ch. 4 • Geometric Constructions (HOTS)",
            en: "Ch. 4 • Geometric Constructions (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle ABC \\sim \\triangle PQR$, $\\triangle ABC$ मध्ये $AB = 3.6$ सेमी, $BC = 4$ सेमी आणि $AC = 4.2$ सेमी आहे. $\\triangle ABC$ आणि $\\triangle PQR$ यांच्या संगत बाजूंचे गुणोत्तर $2 : 3$ असेल, तर $\\triangle ABC$ आणि $\\triangle PQR$ काढा.",
            semi: "$\\triangle ABC \\sim \\triangle PQR$. $\\triangle ABC$ मध्ये $AB = 3.6\\text{ cm}, BC = 4\\text{ cm}, AC = 4.2\\text{ cm}$ व संगत बाजूंचे गुणोत्तर $2 : 3$, तर $\\triangle ABC$ व $\\triangle PQR$ काढा.",
            en: "$\\triangle ABC \\sim \\triangle PQR$. In $\\triangle ABC$, $AB = 3.6\\text{ cm}$, $BC = 4\\text{ cm}$, $AC = 4.2\\text{ cm}$. The corresponding sides of $\\triangle ABC$ and $\\triangle PQR$ are in the ratio $2 : 3$. Construct $\\triangle ABC$ and $\\triangle PQR$.",
          },
          answerChecks: [
            {
              label: { mr: "$PQ$ (सेमी)", semi: "$PQ$ (cm)", en: "$PQ$ (cm)" },
              accepted: ["5.4", "5.4cm"],
            },
            {
              label: { mr: "$QR$ (सेमी)", semi: "$QR$ (cm)", en: "$QR$ (cm)" },
              accepted: ["6", "6cm"],
            },
            {
              label: { mr: "$PR$ (सेमी)", semi: "$PR$ (cm)", en: "$PR$ (cm)" },
              accepted: ["6.3", "6.3cm"],
            },
          ],
          solutionDiagram: "2025-geo-q4-2-construct-sol",
          solutionSteps: [
            {
              mr: "$\\triangle ABC \\sim \\triangle PQR$ असल्याने संगत बाजू प्रमाणात असतात: $$\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} = \\frac{2}{3}$$",
              semi: "$$\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} = \\frac{2}{3}$$",
              en: "Since $\\triangle ABC \\sim \\triangle PQR$: $$\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} = \\frac{2}{3}$$",
            },
            {
              mr: "• $\\frac{3.6}{PQ} = \\frac{2}{3} \\implies PQ = \\frac{3.6 \\times 3}{2} = 5.4$ सेमी\n• $\\frac{4}{QR} = \\frac{2}{3} \\implies QR = \\frac{4 \\times 3}{2} = 6$ सेमी\n• $\\frac{4.2}{PR} = \\frac{2}{3} \\implies PR = \\frac{4.2 \\times 3}{2} = 6.3$ सेमी",
              semi: "$PQ = 5.4\\text{ cm}$, $QR = 6\\text{ cm}$, $PR = 6.3\\text{ cm}$.",
              en: "• $PQ = \\frac{3.6 \\times 3}{2} = 5.4\\text{ cm}$\n• $QR = \\frac{4 \\times 3}{2} = 6\\text{ cm}$\n• $PR = \\frac{4.2 \\times 3}{2} = 6.3\\text{ cm}$",
            },
            {
              mr: "**रचना :** प्रथम $BC = 4$ सेमी, $AB = 3.6$ सेमी, $AC = 4.2$ सेमी या मापांचा $\\triangle ABC$ काढा; त्यानंतर स्वतंत्रपणे $QR = 6$ सेमी, $PQ = 5.4$ सेमी, $PR = 6.3$ सेमी या मापांचा $\\triangle PQR$ काढा.",
              semi: "Draw $\\triangle ABC$ ($3.6, 4, 4.2\\text{ cm}$) and $\\triangle PQR$ ($5.4, 6, 6.3\\text{ cm}$) separately.",
              en: "**Construction:** First draw $\\triangle ABC$ with base $BC = 4\\text{ cm}$ and arcs $AB = 3.6\\text{ cm}, AC = 4.2\\text{ cm}$. Then draw $\\triangle PQR$ with base $QR = 6\\text{ cm}$ and arcs $PQ = 5.4\\text{ cm}, PR = 6.3\\text{ cm}$.",
            },
          ],
          finalAnswer: {
            mr: "$PQ = 5.4$ सेमी, $QR = 6$ सेमी, $PR = 6.3$ सेमी या मापांचे $\\triangle ABC$ व $\\triangle PQR$ काढले.",
            semi: "$PQ = 5.4\\text{ cm},\\ QR = 6\\text{ cm},\\ PR = 6.3\\text{ cm}$.",
            en: "Constructed $\\triangle ABC$ and $\\triangle PQR$ with **$PQ = 5.4\\text{ cm},\\ QR = 6\\text{ cm},\\ PR = 6.3\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "$PQ, QR, PR$ बाजू काढणे: **१½ गुण** • अचूक $\\triangle ABC$ रचना: **१ गुण** • अचूक $\\triangle PQR$ रचना: **१½ गुण**.",
            semi: "Side calculations: **1½ Marks** • $\\triangle ABC$: **1 Mark** • $\\triangle PQR$: **1½ Marks**.",
            en: "1½ Marks for $PQ, QR, PR$ • 1 Mark for $\\triangle ABC$ • 1½ Marks for $\\triangle PQR$.",
          },
        },
        {
          id: "2025-geo-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ७ • महत्त्वमापन (HOTS)",
            semi: "Ch. 7 • Mensuration (HOTS)",
            en: "Ch. 7 • Mensuration (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "शंकूछेदाच्या वर्तुळाकार भागांच्या त्रिज्या $14$ सेमी आणि $8$ सेमी आहेत. जर शंकूछेदाची उंची $8$ सेमी असेल, तर पुढील किंमती काढा : ($\\pi = 3.14$)",
            semi: "एका frustum च्या त्रिज्या $14\\text{ cm}$ व $8\\text{ cm}$ आणि उंची $8\\text{ cm}$ आहे, तर खालील किंमती काढा : ($\\pi = 3.14$)",
            en: "The radii of the circular ends of a frustum of a cone are $14\\text{ cm}$ and $8\\text{ cm}$. If the height of the frustum is $8\\text{ cm}$, find : ($\\pi = 3.14$)",
          },
          subPrompts: [
            {
              label: "(i)",
              text: {
                mr: "शंकूछेदाचे वक्रपृष्ठफळ",
                semi: "Curved surface area of frustum",
                en: "Curved surface area of frustum",
              },
            },
            {
              label: "(ii)",
              text: {
                mr: "शंकूछेदाचे एकूण पृष्ठफळ",
                semi: "Total surface area of the frustum",
                en: "Total surface area of the frustum",
              },
            },
            {
              label: "(iii)",
              text: {
                mr: "शंकूछेदाचे घनफळ",
                semi: "Volume of the frustum",
                en: "Volume of the frustum",
              },
            },
          ],
          answerChecks: [
            {
              label: { mr: "(i) वक्रपृष्ठफळ (सेमी²)", semi: "(i) CSA (cm²)", en: "(i) CSA (cm²)" },
              accepted: ["690.8", "690.80"],
            },
            {
              label: { mr: "(ii) एकूण पृष्ठफळ (सेमी²)", semi: "(ii) TSA (cm²)", en: "(ii) TSA (cm²)" },
              accepted: ["1507.2", "1507.20"],
            },
            {
              label: { mr: "(iii) घनफळ (सेमी³)", semi: "(iii) Volume (cm³)", en: "(iii) Volume (cm³)" },
              accepted: ["3114.88"],
            },
          ],
          solutionSteps: [
            {
              mr: "दिलेले: $r_1 = 14$ सेमी, $r_2 = 8$ सेमी, $h = 8$ सेमी.\nतिरकस उंची $l = \\sqrt{h^2 + (r_1 - r_2)^2} = \\sqrt{8^2 + (14 - 8)^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10$ सेमी.",
              semi: "$r_1 = 14,\\ r_2 = 8,\\ h = 8 \\implies l = \\sqrt{8^2 + 6^2} = 10\\text{ cm}$.",
              en: "Given: $r_1 = 14\\text{ cm}$, $r_2 = 8\\text{ cm}$, $h = 8\\text{ cm}$.\nSlant height $l = \\sqrt{h^2 + (r_1 - r_2)^2} = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\text{ cm}$.",
            },
            {
              mr: "**(i) वक्रपृष्ठफळ** $= \\pi(r_1 + r_2)l = 3.14 \\times (14 + 8) \\times 10 = 3.14 \\times 220 = 690.8\\text{ सेमी}^2$.",
              semi: "**(i) CSA** $= 3.14 \\times 22 \\times 10 = 690.8\\text{ cm}^2$.",
              en: "**(i) CSA** $= \\pi(r_1 + r_2)l = 3.14 \\times (14 + 8) \\times 10 = 690.8\\text{ cm}^2$.",
            },
            {
              mr: "**(ii) एकूण पृष्ठफळ** $= \\text{वक्रपृष्ठफळ} + \\pi r_1^2 + \\pi r_2^2 = 690.8 + 3.14(14^2 + 8^2) = 690.8 + 3.14(196 + 64) = 690.8 + 816.4 = 1507.2\\text{ सेमी}^2$.",
              semi: "**(ii) TSA** $= 690.8 + 3.14(196 + 64) = 690.8 + 816.4 = 1507.2\\text{ cm}^2$.",
              en: "**(ii) TSA** $= 690.8 + 3.14(14^2 + 8^2) = 690.8 + 3.14(260) = 690.8 + 816.4 = 1507.2\\text{ cm}^2$.",
            },
            {
              mr: "**(iii) घनफळ** $= \\frac{1}{3}\\pi h(r_1^2 + r_1 r_2 + r_2^2) = \\frac{1}{3} \\times 3.14 \\times 8 \\times (196 + 112 + 64) = \\frac{1}{3} \\times 25.12 \\times 372 = 25.12 \\times 124 = 3114.88\\text{ सेमी}^3$.",
              semi: "**(iii) Volume** $= \\frac{1}{3} \\times 3.14 \\times 8 \\times 372 = 3114.88\\text{ cm}^3$.",
              en: "**(iii) Volume** $= \\frac{1}{3}\\pi h(r_1^2 + r_1 r_2 + r_2^2) = \\frac{1}{3} \\times 3.14 \\times 8 \\times 372 = 3114.88\\text{ cm}^3$.",
            },
          ],
          finalAnswer: {
            mr: "(i) $690.8\\text{ सेमी}^2$ • (ii) $1507.2\\text{ सेमी}^2$ • (iii) $3114.88\\text{ सेमी}^3$",
            semi: "(i) $690.8\\text{ cm}^2$ • (ii) $1507.2\\text{ cm}^2$ • (iii) $3114.88\\text{ cm}^3$",
            en: "(i) **$690.8\\text{ cm}^2$** • (ii) **$1507.2\\text{ cm}^2$** • (iii) **$3114.88\\text{ cm}^3$**.",
          },
          markingScheme: {
            mr: "तिरकस उंची $l = 10$: **१ गुण** • (i) वक्रपृष्ठफळ: **१ गुण** • (ii) एकूण पृष्ठफळ: **१ गुण** • (iii) घनफळ: **१ गुण**.",
            semi: "$l = 10$: **1 Mark** • (i) CSA: **1 Mark** • (ii) TSA: **1 Mark** • (iii) Volume: **1 Mark**.",
            en: "1 Mark for $l = 10$ • 1 Mark for CSA • 1 Mark for TSA • 1 Mark for Volume.",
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
          id: "2025-geo-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (Creative)",
            semi: "Ch. 3 • Circle (Creative)",
            en: "Ch. 3 • Circle (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "$\\square ABCD$ हा आयत आहे. $AD$ हा व्यास असलेले व कर्ण $BD$ ला $X$ मध्ये छेदणारे $AXD$ हे अर्धवर्तुळ आहे. जर $AB = 12$ सेमी, $AD = 9$ सेमी, तर $BD$ आणि $BX$ च्या किंमती काढा.",
            semi: "$\\square ABCD$ हा rectangle आहे. $AD$ हा व्यास घेऊन कर्ण $BD$ ला $X$ मध्ये छेदणारे अर्धवर्तुळ $AXD$ काढले आहे. $AB = 12\\text{ cm}, AD = 9\\text{ cm}$, तर $BD$ व $BX$ काढा.",
            en: "$\\square ABCD$ is a rectangle. Taking $AD$ as a diameter, a semicircle $AXD$ is drawn which intersects the diagonal $BD$ at $X$. If $AB = 12\\text{ cm}$, $AD = 9\\text{ cm}$, then find the values of $BD$ and $BX$.",
          },
          answerChecks: [
            {
              label: { mr: "$BD$ (सेमी)", semi: "$BD$ (cm)", en: "$BD$ (cm)" },
              accepted: ["15", "15cm"],
            },
            {
              label: { mr: "$BX$ (सेमी)", semi: "$BX$ (cm)", en: "$BX$ (cm)" },
              accepted: ["9.6", "48/5", "9.6cm"],
            },
          ],
          solutionDiagram: "2025-geo-q5-1-semi-sol",
          solutionSteps: [
            {
              mr: "$\\square ABCD$ हा आयत असल्याने $\\angle DAB = 90^\\circ$. काटकोन $\\triangle DAB$ मध्ये पायथागोरसच्या प्रमेयानुसार: $$BD^2 = AB^2 + AD^2 = 12^2 + 9^2 = 144 + 81 = 225 \\implies BD = 15\\text{ सेमी}$$",
              semi: "In right $\\triangle DAB$, $\\angle DAB = 90^\\circ$, so $BD = \\sqrt{12^2 + 9^2} = \\sqrt{225} = 15\\text{ cm}$.",
              en: "Since $\\square ABCD$ is a rectangle, $\\angle DAB = 90^\\circ$. By Pythagoras theorem in $\\triangle DAB$: $$BD^2 = 12^2 + 9^2 = 144 + 81 = 225 \\implies BD = 15\\text{ cm}$$",
            },
            {
              mr: "व्यास $AD$ वर $AB \\perp AD$ असल्यामुळे रेख $AB$ हा अर्धवर्तुळाचा स्पर्शिकाखंड आहे आणि $B\\text{-}X\\text{-}D$ ही छेदिका आहे.",
              semi: "Since $AB \\perp$ diameter $AD$, $AB$ is tangent to the semicircle at $A$ and $B\\text{-}X\\text{-}D$ is a secant.",
              en: "Since $AB \\perp$ diameter $AD$ at $A$, segment $AB$ is a tangent segment to the semicircle and line $BD$ is a secant intersecting at $X$ and $D$.",
            },
            {
              mr: "स्पर्शिका-छेदिका रेषाखंड प्रमेयानुसार: $$AB^2 = BX \\times BD \\implies 12^2 = BX \\times 15 \\implies BX = \\frac{144}{15} = 9.6\\text{ सेमी}$$",
              semi: "By tangent-secant segment theorem: $$AB^2 = BX \\times BD \\implies 144 = BX \\times 15 \\implies BX = 9.6\\text{ cm}$$",
              en: "By the tangent-secant segment theorem: $$AB^2 = BX \\times BD \\implies 12^2 = BX \\times 15 \\implies BX = \\frac{144}{15} = 9.6\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "$BD = 15$ सेमी आणि $BX = 9.6$ सेमी",
            semi: "$BD = 15\\text{ cm}$ व $BX = 9.6\\text{ cm}$",
            en: "**$BD = 15\\text{ cm}$** and **$BX = 9.6\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "आकृती: **½ गुण** • $BD = 15$ सेमी: **१ गुण** • स्पर्शिका-छेदिका प्रमेयाने $BX = 9.6$ सेमी: **१½ गुण**.",
            semi: "Figure: **½ Mark** • $BD = 15$: **1 Mark** • $BX = 9.6$: **1½ Marks**.",
            en: "½ Mark for diagram • 1 Mark for $BD = 15\\text{ cm}$ • 1½ Marks for $BX = 9.6\\text{ cm}$.",
          },
        },
        {
          id: "2025-geo-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती (Creative)",
            semi: "Ch. 6 • Trigonometry (Creative)",
            en: "Ch. 6 • Trigonometry (Creative)",
          },
          type: "solve",
          prompt: {
            mr: "$\\theta = 30^\\circ$ घेऊन खालील त्रिकोणमितीय नित्यसमानतांचा पडताळा घ्या :",
            semi: "$\\theta = 30^\\circ$ घेऊन खालील trigonometric identities verify करा :",
            en: "Take $\\theta = 30^\\circ$ to verify the following trigonometric identities :",
          },
          subPrompts: [
            {
              label: "(1)",
              text: {
                mr: "$\\sin^2\\theta + \\cos^2\\theta = 1$",
                semi: "$\\sin^2\\theta + \\cos^2\\theta = 1$",
                en: "$\\sin^2\\theta + \\cos^2\\theta = 1$",
              },
            },
            {
              label: "(2)",
              text: {
                mr: "$1 + \\tan^2\\theta = \\sec^2\\theta$",
                semi: "$1 + \\tan^2\\theta = \\sec^2\\theta$",
                en: "$1 + \\tan^2\\theta = \\sec^2\\theta$",
              },
            },
            {
              label: "(3)",
              text: {
                mr: "$1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta$",
                semi: "$1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta$",
                en: "$1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta$",
              },
            },
          ],
          solutionSteps: [
            {
              mr: "$\\theta = 30^\\circ$ साठी किंमती: $\\sin 30^\\circ = \\frac{1}{2},\\ \\cos 30^\\circ = \\frac{\\sqrt{3}}{2},\\ \\tan 30^\\circ = \\frac{1}{\\sqrt{3}},\\ \\sec 30^\\circ = \\frac{2}{\\sqrt{3}},\\ \\cot 30^\\circ = \\sqrt{3},\\ \\operatorname{cosec} 30^\\circ = 2$.",
              semi: "Values at $\\theta = 30^\\circ$: $\\sin 30^\\circ = \\frac{1}{2},\\ \\cos 30^\\circ = \\frac{\\sqrt{3}}{2},\\ \\tan 30^\\circ = \\frac{1}{\\sqrt{3}},\\ \\sec 30^\\circ = \\frac{2}{\\sqrt{3}},\\ \\cot 30^\\circ = \\sqrt{3},\\ \\operatorname{cosec} 30^\\circ = 2$.",
              en: "Values at $\\theta = 30^\\circ$: $\\sin 30^\\circ = \\frac{1}{2},\\ \\cos 30^\\circ = \\frac{\\sqrt{3}}{2},\\ \\tan 30^\\circ = \\frac{1}{\\sqrt{3}},\\ \\sec 30^\\circ = \\frac{2}{\\sqrt{3}},\\ \\cot 30^\\circ = \\sqrt{3},\\ \\operatorname{cosec} 30^\\circ = 2$.",
            },
            {
              mr: "**(1)** डावी बाजू $= \\sin^2 30^\\circ + \\cos^2 30^\\circ = \\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{\\sqrt{3}}{2}\\right)^2 = \\frac{1}{4} + \\frac{3}{4} = \\frac{4}{4} = 1 =$ उजवी बाजू.",
              semi: "**(1)** $\\text{LHS} = \\frac{1}{4} + \\frac{3}{4} = 1 = \\text{RHS}$.",
              en: "**(1)** $\\text{LHS} = \\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{\\sqrt{3}}{2}\\right)^2 = \\frac{1}{4} + \\frac{3}{4} = 1 = \\text{RHS}$.",
            },
            {
              mr: "**(2)** डावी बाजू $= 1 + \\tan^2 30^\\circ = 1 + \\left(\\frac{1}{\\sqrt{3}}\\right)^2 = 1 + \\frac{1}{3} = \\frac{4}{3}$; उजवी बाजू $= \\sec^2 30^\\circ = \\left(\\frac{2}{\\sqrt{3}}\\right)^2 = \\frac{4}{3} \\implies \\text{डावी बाजू} = \\text{उजवी बाजू}$.",
              semi: "**(2)** $\\text{LHS} = 1 + \\frac{1}{3} = \\frac{4}{3}$, $\\text{RHS} = \\left(\\frac{2}{\\sqrt{3}}\\right)^2 = \\frac{4}{3} \\implies \\text{LHS} = \\text{RHS}$.",
              en: "**(2)** $\\text{LHS} = 1 + \\left(\\frac{1}{\\sqrt{3}}\\right)^2 = 1 + \\frac{1}{3} = \\frac{4}{3}$; $\\text{RHS} = \\sec^2 30^\\circ = \\left(\\frac{2}{\\sqrt{3}}\\right)^2 = \\frac{4}{3} \\implies \\text{LHS} = \\text{RHS}$.",
            },
            {
              mr: "**(3)** डावी बाजू $= 1 + \\cot^2 30^\\circ = 1 + (\\sqrt{3})^2 = 1 + 3 = 4$; उजवी बाजू $= \\operatorname{cosec}^2 30^\\circ = 2^2 = 4 \\implies \\text{डावी बाजू} = \\text{उजवी बाजू}$.",
              semi: "**(3)** $\\text{LHS} = 1 + (\\sqrt{3})^2 = 4$, $\\text{RHS} = 2^2 = 4 \\implies \\text{LHS} = \\text{RHS}$.",
              en: "**(3)** $\\text{LHS} = 1 + (\\sqrt{3})^2 = 1 + 3 = 4$; $\\text{RHS} = \\operatorname{cosec}^2 30^\\circ = 2^2 = 4 \\implies \\text{LHS} = \\text{RHS}$.",
            },
          ],
          finalAnswer: {
            mr: "$\\theta = 30^\\circ$ साठी तीनही त्रिकोणमितीय नित्यसमानतांचा पडताळा यशस्वीरित्या पूर्ण झाला.",
            semi: "All three trigonometric identities are verified for $\\theta = 30^\\circ$.",
            en: "All three trigonometric identities are verified for **$\\theta = 30^\\circ$**.",
          },
          markingScheme: {
            mr: "तीनही पडताळे (1), (2), (3) प्रत्येक अचूक पडताळ्यास **१ गुण** ($3 \\times 1 = 3$ गुण).",
            semi: "1 Mark each for verifying identities (1), (2), and (3) ($3 \\times 1 = 3$ Marks).",
            en: "1 Mark each for verifying identities (1), (2), and (3) ($3 \\times 1 = 3$ Marks).",
          },
        },
      ],
    },
  ],
};
