import type { PyqPaper } from "@/lib/pyqs/types";

export const MARCH_2022_GEOMETRY: PyqPaper = {
  id: "2022-march-geometry",
  year: 2022,
  session: {
    mr: "मार्च २०२२",
    semi: "March 2022",
    en: "March 2022",
  },
  examDate: "26 March 2022",
  subject: "geometry",
  paperCode: "Code (71) • Board Set 1 (26 Mar 2022)",
  durationMinutes: 135,
  maxMarks: 40,
  highlights: {
    mr: "मार्च २०२२ Set 1 (COVID वर्ष • २ तास १५ मिनिटे) • ४० गुण, ९ आकृत्या, चक्रीय चौकोन प्रमेय व रचना",
    semi: "March 2022 Set 1 (2h 15m) • 40 Marks, 9 Figure Qs, Cyclic Quad Theorem & Constructions",
    en: "March 2022 Board Set 1 (2h 15m) • 40 Marks, 9 Figure Qs, Cyclic Quad & Constructions",
  },
  boardNotes: [
    {
      mr: "(i) सर्व प्रश्न सोडविणे आवश्यक आहे. गणकयंत्राचा वापर करता येणार नाही.",
      semi: "(i) All questions are compulsory. Use of a calculator is not allowed.",
      en: "(i) All questions are compulsory. Use of a calculator is not allowed.",
    },
    {
      mr: "(ii) प्रश्नाच्या उजवीकडे दिलेल्या संख्या पूर्ण गुण दर्शवितात. प्रमेयाच्या सिद्धतेसाठी आकृती आवश्यक आहे.",
      semi: "(ii) Numbers to the right indicate full marks. Diagram is essential for theorem proof.",
      en: "(ii) Numbers to the right indicate full marks. Diagram is essential for writing the proof of the theorem.",
    },
    {
      mr: "(iii) आवश्यक तेथे आकृती काढावी व रचनेच्या खुणा पुसू नयेत. [प्र. 1(A)] साठी प्रथम प्रयत्न ग्राह्य धरला जाईल.",
      semi: "(iii) Marks of construction must not be erased. For MCQs [Q.1(A)], only first attempt is evaluated.",
      en: "(iii) Marks of construction should be clear; do not erase them. For MCQs [Q.1(A)], only the first attempt is evaluated.",
    },
    {
      mr: "(iv) २०२२ COVID विशेष सवलत: परीक्षेचा कालावधी २ तास १५ मिनिटे होता आणि महत्त्वमापन (प्र. ७) कमी अभ्यासक्रमामुळे विचारले नव्हते.",
      semi: "(iv) 2022 Pandemic Note: Official exam duration was 2h 15m, and Ch. 7 (Mensuration) was excluded under the reduced syllabus.",
      en: "(iv) 2022 Pandemic Note: Official exam duration was 2h 15m, with Ch. 7 (Mensuration) omitted under the reduced syllabus.",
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
          id: "2022-geo-1a-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. १ • समरूपता",
            semi: "Ch. 1 • Similarity",
            en: "Ch. 1 • Similarity",
          },
          type: "mcq",
          prompt: {
            mr: "जर $\\triangle ABC \\sim \\triangle DEF$ आणि $\\angle A = 48^\\circ$, तर $\\angle D = \\underline{\\qquad}$.",
            semi: "जर $\\triangle ABC \\sim \\triangle DEF$ आणि $\\angle A = 48^\\circ$, तर $\\angle D = \\underline{\\qquad}$.",
            en: "If $\\triangle ABC \\sim \\triangle DEF$ and $\\angle A = 48^\\circ$, then $\\angle D = \\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$48^\\circ$", semi: "$48^\\circ$", en: "$48^\\circ$" } },
            { label: "B", text: { mr: "$83^\\circ$", semi: "$83^\\circ$", en: "$83^\\circ$" } },
            { label: "C", text: { mr: "$49^\\circ$", semi: "$49^\\circ$", en: "$49^\\circ$" } },
            { label: "D", text: { mr: "$132^\\circ$", semi: "$132^\\circ$", en: "$132^\\circ$" } },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "समरूप त्रिकोणांचे संगत कोन एकरूप असतात:\n$$\\triangle ABC \\sim \\triangle DEF \\implies \\angle D = \\angle A = 48^\\circ$$",
              semi: "समरूप त्रिकोणांचे संगत कोन एकरूप असल्याने $\\angle D = \\angle A = 48^\\circ$.",
              en: "Corresponding angles of similar triangles are congruent:\n$$\\triangle ABC \\sim \\triangle DEF \\implies \\angle D = \\angle A = 48^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(A) $48^\\circ$**",
            semi: "पर्याय **(A) $48^\\circ$**",
            en: "Option **(A) $48^\\circ$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(A)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(A)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(A)**.",
          },
        },
        {
          id: "2022-geo-1a-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (स्पर्शिका व 30°-60°-90°)",
            semi: "Ch. 3 • Circle (Tangent & 30°-60°-90°)",
            en: "Ch. 3 • Circle (Tangent Segment)",
          },
          type: "mcq",
          prompt: {
            mr: "'$O$' केंद्र असलेल्या वर्तुळाला $P$ या बाह्यबिंदूतून $AP$ ही $A$ बिंदूपाशी स्पर्शिका काढली आहे. जर $OP = 12$ सेमी व $\\angle OPA = 30^\\circ$, तर वर्तुळाची त्रिज्या $\\underline{\\qquad}$ असेल.",
            semi: "'$O$' केंद्र असलेल्या वर्तुळाला $P$ मधून $AP$ स्पर्शिका काढली आहे. $OP = 12\\text{ cm}$, $\\angle OPA = 30^\\circ$, तर वर्तुळाची त्रिज्या $\\underline{\\qquad}$.",
            en: "$AP$ is a tangent at $A$ drawn to the circle with centre $O$ from an external point $P$. $OP = 12\\text{ cm}$ and $\\angle OPA = 30^\\circ$, then the radius of a circle is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$12$ सेमी", semi: "$12\\text{ cm}$", en: "$12\\text{ cm}$" } },
            { label: "B", text: { mr: "$6\\sqrt{3}$ सेमी", semi: "$6\\sqrt{3}\\text{ cm}$", en: "$6\\sqrt{3}\\text{ cm}$" } },
            { label: "C", text: { mr: "$6$ सेमी", semi: "$6\\text{ cm}$", en: "$6\\text{ cm}$" } },
            { label: "D", text: { mr: "$12\\sqrt{3}$ सेमी", semi: "$12\\sqrt{3}\\text{ cm}$", en: "$12\\sqrt{3}\\text{ cm}$" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "स्पर्शिका प्रमेयानुसार $\\angle OAP = 90^\\circ$. म्हणून $\\triangle OAP$ हा $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ त्रिकोण आहे.",
              semi: "Tangent $\\perp$ radius $\\implies \\angle OAP = 90^\\circ$ ($30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ triangle).",
              en: "By tangent theorem, $\\angle OAP = 90^\\circ$. Thus $\\triangle OAP$ is a $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ triangle.",
            },
            {
              mr: "$30^\\circ$ कोनासमोरील बाजू $OA$ (त्रिज्या):\n$$OA = \\frac{1}{2} OP = \\frac{1}{2} \\times 12 = 6\\text{ सेमी}$$",
              semi: "$$OA = \\frac{1}{2} OP = \\frac{1}{2} \\times 12 = 6\\text{ cm}$$",
              en: "Side opposite $30^\\circ$ is radius $OA$:\n$$OA = \\frac{1}{2} OP = \\frac{1}{2} \\times 12 = 6\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(C) $6$ सेमी**",
            semi: "पर्याय **(C) $6\\text{ cm}$**",
            en: "Option **(C) $6\\text{ cm}$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(C)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(C)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(C)**.",
          },
        },
        {
          id: "2022-geo-1a-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती",
            semi: "Ch. 5 • Co-ordinate Geometry",
            en: "Ch. 5 • Co-ordinate Geometry",
          },
          type: "mcq",
          prompt: {
            mr: "रेषा (रेख) $AB$ ही X-अक्षाला समांतर आहे. $A$ या बिंदूचे निर्देशक $(1, 3)$ आहेत, तर $B$ बिंदूचे निर्देशक $\\underline{\\qquad}$ असतील.",
            semi: "रेख $AB \\parallel$ X-axis आणि $A(1, 3)$ असेल, तर बिंदू $B$ चे निर्देशक $\\underline{\\qquad}$ असू शकतात.",
            en: "Seg $AB$ is parallel to X-axis and coordinates of the point $A$ are $(1, 3)$, then the coordinates of the point $B$ can be $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$(-3, 1)$", semi: "$(-3, 1)$", en: "$(-3, 1)$" } },
            { label: "B", text: { mr: "$(5, 1)$", semi: "$(5, 1)$", en: "$(5, 1)$" } },
            { label: "C", text: { mr: "$(3, 0)$", semi: "$(3, 0)$", en: "$(3, 0)$" } },
            { label: "D", text: { mr: "$(-5, 3)$", semi: "$(-5, 3)$", en: "$(-5, 3)$" } },
          ],
          correctOption: "D",
          solutionSteps: [
            {
              mr: "X-अक्षाला समांतर असलेल्या रेषेवरील सर्व बिंदूंचे $y$-निर्देशक समान असतात. $A(1, 3)$ चा $y = 3$ असल्याने $B$ बिंदूचा $y$-निर्देशक देखील $3$ असावा $\\implies (-5, 3)$.",
              semi: "X-axis ला समांतर रेषेवर $y$-निर्देशक सारखा असतो ($y = 3$), म्हणून **$(-5, 3)$**.",
              en: "All points on a line parallel to the X-axis have the same $y$-coordinate. Since $A$ has $y = 3$, point $B$ must also have $y = 3 \\implies (-5, 3)$.",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(D) $(-5, 3)$**",
            semi: "पर्याय **(D) $(-5, 3)$**",
            en: "Option **(D) $(-5, 3)$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(D)** लिहिल्यास **१ गुण**.",
            semi: "अचूक option **(D)** साठी **1 Mark**.",
            en: "1 Mark for writing option **(D)**.",
          },
        },
        {
          id: "2022-geo-1a-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती",
            semi: "Ch. 6 • Trigonometry",
            en: "Ch. 6 • Trigonometry",
          },
          type: "mcq",
          prompt: {
            mr: "$2\\tan 45^\\circ - 2\\sin 30^\\circ$ ची किंमत $\\underline{\\qquad}$.",
            semi: "$2\\tan 45^\\circ - 2\\sin 30^\\circ$ ची किंमत $\\underline{\\qquad}$.",
            en: "The value of $2\\tan 45^\\circ - 2\\sin 30^\\circ$ is $\\underline{\\qquad}$.",
          },
          options: [
            { label: "A", text: { mr: "$2$", semi: "$2$", en: "$2$" } },
            { label: "B", text: { mr: "$1$", semi: "$1$", en: "$1$" } },
            { label: "C", text: { mr: "$\\dfrac{1}{2}$", semi: "$\\dfrac{1}{2}$", en: "$\\dfrac{1}{2}$" } },
            { label: "D", text: { mr: "$\\dfrac{3}{4}$", semi: "$\\dfrac{3}{4}$", en: "$\\dfrac{3}{4}$" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "$\\tan 45^\\circ = 1$ व $\\sin 30^\\circ = \\dfrac{1}{2}$ ठेवून:\n$$2(1) - 2\\left(\\frac{1}{2}\\right) = 2 - 1 = 1$$",
              semi: "$$2(1) - 2\\left(\\frac{1}{2}\\right) = 2 - 1 = 1$$",
              en: "Using $\\tan 45^\\circ = 1$ and $\\sin 30^\\circ = \\dfrac{1}{2}$:\n$$2(1) - 2\\left(\\frac{1}{2}\\right) = 2 - 1 = 1$$",
            },
          ],
          finalAnswer: {
            mr: "पर्याय **(B) $1$**",
            semi: "पर्याय **(B) $1$**",
            en: "Option **(B) $1$**",
          },
          markingScheme: {
            mr: "अचूक पर्याय अक्षर **(B)** लिहिल्यास **१ गुण**.",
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
          id: "2022-geo-1b-1",
          label: "(i)",
          marks: 1,
          chapterRef: {
            mr: "प्र. २ • 45°-45°-90° त्रिकोण",
            semi: "Ch. 2 • 45°-45°-90° Theorem",
            en: "Ch. 2 • 45°-45°-90° Triangle Theorem",
          },
          type: "solve",
          diagram: "2022-geo-q1b-1-right",
          prompt: {
            mr: "$\\triangle ABC$ मध्ये $\\angle ABC = 90^\\circ,\\ \\angle BAC = \\angle BCA = 45^\\circ$. जर $AC = 9\\sqrt{2}$ असेल, तर $AB$ ची किंमत काढा.",
            semi: "$\\triangle ABC$ मध्ये $\\angle B = 90^\\circ,\\ \\angle A = \\angle C = 45^\\circ$ आणि $AC = 9\\sqrt{2}$, तर $AB$ काढा.",
            en: "In $\\triangle ABC$, $\\angle ABC = 90^\\circ,\\ \\angle BAC = \\angle BCA = 45^\\circ$. If $AC = 9\\sqrt{2}$, then find the value of $AB$.",
          },
          answerChecks: [
            { label: { mr: "$AB =$", semi: "$AB =$", en: "$AB =$" }, accepted: ["9"] },
          ],
          solutionSteps: [
            {
              mr: "$\\triangle ABC$ हा $45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ त्रिकोण आहे.\n$45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ त्रिकोणाच्या प्रमेयानुसार:\n$$AB = \\frac{1}{\\sqrt{2}} AC = \\frac{1}{\\sqrt{2}} \\times 9\\sqrt{2} = 9$$",
              semi: "By $45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ theorem: $AB = \\frac{1}{\\sqrt{2}} \\times 9\\sqrt{2} = 9$.",
              en: "By $45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ triangle theorem:\n$$AB = \\frac{1}{\\sqrt{2}} AC = \\frac{1}{\\sqrt{2}} \\times 9\\sqrt{2} = 9$$",
            },
          ],
          finalAnswer: {
            mr: "$AB = \\mathbf{9}$",
            semi: "$AB = \\mathbf{9}$",
            en: "$AB = \\mathbf{9}$",
          },
          markingScheme: {
            mr: "$45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ गुणधर्म: **½ गुण** • उत्तर $AB = 9$: **½ गुण**.",
            semi: "Theorem: **½ Mark** • $AB = 9$: **½ Mark**.",
            en: "½ Mark for $45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ property • ½ Mark for $AB = 9$.",
          },
        },
        {
          id: "2022-geo-1b-2",
          label: "(ii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (एकरूप जीवा व कंस)",
            semi: "Ch. 3 • Circle (Congruent Chords)",
            en: "Ch. 3 • Circle (Congruent Chords)",
          },
          type: "solve",
          prompt: {
            mr: "'$O$' केंद्र असलेल्या वर्तुळाच्या जीवा $AB$ व जीवा $CD$ एकरूप आहेत. जर $m(\\text{कंस } AB) = 120^\\circ$, तर $m(\\text{कंस } CD)$ काढा.",
            semi: "'$O$' केंद्र असलेल्या वर्तुळाच्या जीवा $AB \\cong$ जीवा $CD$. जर $m(\\text{arc } AB) = 120^\\circ$, तर $m(\\text{arc } CD)$ काढा.",
            en: "Chord $AB$ and chord $CD$ of a circle with centre $O$ are congruent. If $m(\\text{arc } AB) = 120^\\circ$, then find $m(\\text{arc } CD)$.",
          },
          answerChecks: [
            { label: { mr: "$m(\\text{कंस } CD)$ (°)", semi: "$m(\\text{arc } CD)$ (°)", en: "$m(\\text{arc } CD)$ (°)" }, accepted: ["120", "120°"] },
          ],
          solutionSteps: [
            {
              mr: "एकाच वर्तुळाच्या एकरूप जीवांचे संगत कंस एकरूप असतात:\n$$\\text{जीवा } AB \\cong \\text{जीवा } CD \\implies m(\\text{कंस } CD) = m(\\text{कंस } AB) = 120^\\circ$$",
              semi: "Corresponding arcs of congruent chords are congruent $\\implies m(\\text{arc } CD) = 120^\\circ$.",
              en: "Corresponding arcs of congruent chords of a circle are congruent:\n$$m(\\text{arc } CD) = m(\\text{arc } AB) = 120^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "$m(\\text{कंस } CD) = \\mathbf{120^\\circ}$",
            semi: "$m(\\text{arc } CD) = \\mathbf{120^\\circ}$",
            en: "$m(\\text{arc } CD) = \\mathbf{120^\\circ}$",
          },
          markingScheme: {
            mr: "संगत कंस एकरूपता गुणधर्म: **½ गुण** • उत्तर $120^\\circ$: **½ गुण**.",
            semi: "Property: **½ Mark** • $120^\\circ$: **½ Mark**.",
            en: "½ Mark for stating congruent chords property • ½ Mark for $120^\\circ$.",
          },
        },
        {
          id: "2022-geo-1b-3",
          label: "(iii)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ५ • मध्यगा संपात बिंदूचे सूत्र",
            semi: "Ch. 5 • Centroid Formula",
            en: "Ch. 5 • Centroid Formula",
          },
          type: "solve",
          prompt: {
            mr: "$(4, -3),\\ (7, 5),\\ (-2, 1)$ हे त्रिकोणाच्या शिरोबिंदूंचे निर्देशक आहेत, तर त्रिकोणाच्या मध्यगा संपात बिंदूचा $Y$-निर्देशक काढा.",
            semi: "$(4, -3),\\ (7, 5),\\ (-2, 1)$ शिरोबिंदू असलेल्या त्रिकोणाच्या Centroid चा $Y$-coordinate काढा.",
            en: "Find the $Y$-coordinate of the centroid of a triangle whose vertices are $(4, -3),\\ (7, 5)$ and $(-2, 1)$.",
          },
          answerChecks: [
            { label: { mr: "$Y$-निर्देशक", semi: "$Y$-coordinate", en: "$Y$-coordinate" }, accepted: ["1"] },
          ],
          solutionSteps: [
            {
              mr: "येथे $y_1 = -3,\\ y_2 = 5,\\ y_3 = 1$. मध्यगा संपात बिंदूच्या सूत्रानुसार:\n$$y = \\frac{y_1 + y_2 + y_3}{3} = \\frac{-3 + 5 + 1}{3} = \\frac{3}{3} = 1$$",
              semi: "$$y = \\frac{-3 + 5 + 1}{3} = \\frac{3}{3} = 1$$",
              en: "Using the centroid formula for $Y$-coordinate:\n$$y = \\frac{y_1 + y_2 + y_3}{3} = \\frac{-3 + 5 + 1}{3} = \\frac{3}{3} = 1$$",
            },
          ],
          finalAnswer: {
            mr: "मध्यगा संपात बिंदूचा $Y$-निर्देशक $= \\mathbf{1}$",
            semi: "$Y$-coordinate of centroid $= \\mathbf{1}$",
            en: "$Y$-coordinate of the centroid is **$1$**.",
          },
          markingScheme: {
            mr: "सूत्र मांडणी: **½ गुण** • उत्तर $1$: **½ गुण**.",
            semi: "Formula: **½ Mark** • Answer $1$: **½ Mark**.",
            en: "½ Mark for centroid formula • ½ Mark for $y = 1$.",
          },
        },
        {
          id: "2022-geo-1b-4",
          label: "(iv)",
          marks: 1,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती",
            semi: "Ch. 6 • Trigonometry",
            en: "Ch. 6 • Trigonometry",
          },
          type: "solve",
          prompt: {
            mr: "जर $\\sin\\theta = \\cos\\theta$, तर $\\theta$ चे माप किती?",
            semi: "जर $\\sin\\theta = \\cos\\theta$, तर $\\theta$ चे माप किती?",
            en: "If $\\sin\\theta = \\cos\\theta$, then what will be the measure of angle $\\theta$?",
          },
          answerChecks: [
            { label: { mr: "$\\theta$ (°)", semi: "$\\theta$ (°)", en: "$\\theta$ (°)" }, accepted: ["45", "45°"] },
          ],
          solutionSteps: [
            {
              mr: "$\\sin\\theta = \\cos\\theta \\implies \\dfrac{\\sin\\theta}{\\cos\\theta} = 1 \\implies \\tan\\theta = 1$.\nपरंतु $\\tan 45^\\circ = 1$, म्हणून **$\\theta = 45^\\circ$**.",
              semi: "$\\tan\\theta = 1 \\implies \\theta = 45^\\circ$.",
              en: "Since $\\sin\\theta = \\cos(90^\\circ - \\theta)$, we get $\\cos\\theta = \\cos(90^\\circ - \\theta) \\implies \\theta = 90^\\circ - \\theta \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$.",
            },
          ],
          finalAnswer: {
            mr: "$\\theta = \\mathbf{45^\\circ}$",
            semi: "$\\theta = \\mathbf{45^\\circ}$",
            en: "Measure of angle $\\theta$ is **$45^\\circ$**.",
          },
          markingScheme: {
            mr: "नित्यसंबंध मांडणी: **½ गुण** • उत्तर $45^\\circ$: **½ गुण**.",
            semi: "Method: **½ Mark** • $45^\\circ$: **½ Mark**.",
            en: "½ Mark for relation • ½ Mark for $\\theta = 45^\\circ$.",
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
          id: "2022-geo-2a-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • समरूपतेची बा-को-बा कसोटी",
            semi: "Ch. 1 • SAS Test of Similarity",
            en: "Ch. 1 • SAS Test of Similarity",
          },
          type: "activity",
          diagram: "2022-geo-q2a-1-bowtie",
          prompt: {
            mr: "वरील आकृतीत रेख $AC$ आणि रेख $BD$ परस्परांना $P$ बिंदूत छेदतात. जर $\\dfrac{AP}{CP} = \\dfrac{BP}{DP}$, तर $\\triangle ABP \\sim \\triangle CDP$ दाखवण्यासाठी खालील कृती पूर्ण करा :",
            semi: "आकृतीत रेख $AC$ व $BD$ एकमेकांना $P$ मध्ये छेदतात व $\\frac{AP}{CP} = \\frac{BP}{DP}$, तर $\\triangle ABP \\sim \\triangle CDP$ दाखवण्याची कृती पूर्ण करा :",
            en: "In the above figure, seg $AC$ and seg $BD$ intersect each other in point $P$. If $\\dfrac{AP}{CP} = \\dfrac{BP}{DP}$, then complete the following activity to prove $\\triangle ABP \\sim \\triangle CDP$ :",
          },
          activityLines: [
            {
              template: {
                mr: "$\\triangle ABP$ व $\\triangle CDP$ मध्ये,",
                semi: "In $\\triangle ABP$ and $\\triangle CDP$,",
                en: "In $\\triangle ABP$ and $\\triangle CDP$,",
              },
            },
            {
              template: {
                mr: "$\\dfrac{AP}{CP} = \\dfrac{BP}{DP}$  --- [[box:0]]",
                semi: "$\\dfrac{AP}{CP} = \\dfrac{BP}{DP}$  --- [[box:0]]",
                en: "$\\dfrac{AP}{CP} = \\dfrac{BP}{DP}$  --- [[box:0]]",
              },
            },
            {
              template: {
                mr: "$\\angle APB \\cong$ [[box:1]]  (विरुद्ध कोन)",
                semi: "$\\angle APB \\cong$ [[box:1]]  (Vertically opposite angles)",
                en: "$\\angle APB \\cong$ [[box:1]]  (Vertically opposite angles)",
              },
            },
            {
              template: {
                mr: "$\\therefore$ [[box:2]] $\\sim \\triangle CDP$  (समरूपतेची [[box:3]] कसोटी)",
                semi: "$\\therefore$ [[box:2]] $\\sim \\triangle CDP$  ([[box:3]] test of similarity)",
                en: "$\\therefore$ [[box:2]] $\\sim \\triangle CDP$  ([[box:3]] test of similarity)",
              },
            },
          ],
          activityBoxes: [
            { mr: "दिलेले", semi: "Given", en: "Given" },
            { mr: "$\\angle CPD$", semi: "$\\angle CPD$", en: "$\\angle CPD$" },
            { mr: "$\\triangle ABP$", semi: "$\\triangle ABP$", en: "$\\triangle ABP$" },
            { mr: "बा-को-बा", semi: "SAS", en: "SAS" },
          ],
          activityBoxChoices: [
            [
              { mr: "दिलेले", semi: "Given", en: "Given" },
              { mr: "रचना", semi: "Construction", en: "Construction" },
              { mr: "साध्य", semi: "To prove", en: "To prove" },
              { mr: "समान बाजू", semi: "Equal sides", en: "Equal sides" },
            ],
            [
              { mr: "$\\angle CPD$", semi: "$\\angle CPD$", en: "$\\angle CPD$" },
              { mr: "$\\angle DCP$", semi: "$\\angle DCP$", en: "$\\angle DCP$" },
              { mr: "$\\angle ABP$", semi: "$\\angle ABP$", en: "$\\angle ABP$" },
              { mr: "$\\angle BPC$", semi: "$\\angle BPC$", en: "$\\angle BPC$" },
            ],
            [
              { mr: "$\\triangle ABP$", semi: "$\\triangle ABP$", en: "$\\triangle ABP$" },
              { mr: "$\\triangle BAP$", semi: "$\\triangle BAP$", en: "$\\triangle BAP$" },
              { mr: "$\\triangle PAB$", semi: "$\\triangle PAB$", en: "$\\triangle PAB$" },
              { mr: "$\\triangle APB$", semi: "$\\triangle APB$", en: "$\\triangle APB$" },
            ],
            [
              { mr: "बा-को-बा", semi: "SAS", en: "SAS" },
              { mr: "को-को", semi: "AA", en: "AA" },
              { mr: "बा-बा-बा", semi: "SSS", en: "SSS" },
              { mr: "कर्ण-भुजा", semi: "Hypotenuse-Side", en: "Hypotenuse-Side" },
            ],
          ],
          solutionSteps: [
            {
              mr: "दोन्ही त्रिकोणांत दोन संगत बाजू प्रमाणात असून त्यांच्यामधील कोन $\\angle APB \\cong \\angle CPD$ एकरूप आहे, म्हणून समरूपतेच्या **बा-को-बा (SAS)** कसोटीने $\\triangle ABP \\sim \\triangle CDP$.",
              semi: "Ratio $\\frac{AP}{CP} = \\frac{BP}{DP}$ (Given) व included angles $\\angle APB \\cong \\angle CPD$ (Vertically opposite) असल्याने **SAS test** नुसार त्रिकोण समरूप आहेत.",
              en: "Two pairs of corresponding sides are proportional (Given) and the included vertically opposite angles $\\angle APB \\cong \\angle CPD$ are congruent; hence $\\triangle ABP \\sim \\triangle CDP$ by **SAS test**.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `दिलेले`, `∠CPD`, `△ABP`, `बा-को-बा`",
            semi: "Boxes: `Given`, `∠CPD`, `△ABP`, `SAS`",
            en: "Boxes: `Given`, `∠CPD`, `△ABP`, `SAS`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (४ $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct box: **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct box (4 × ½ = **2 Marks**).",
          },
        },
        {
          id: "2022-geo-2a-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे प्रमेय",
            semi: "Ch. 2 • Pythagoras Theorem",
            en: "Ch. 2 • Pythagoras Theorem",
          },
          type: "activity",
          diagram: "2022-geo-q2a-2-rect",
          prompt: {
            mr: "वरील आकृतीत $\\square ABCD$ हा आयत आहे. जर $AB = 5,\\ AC = 13$, तर बाजू $BC$ ची लांबी काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "आकृतीत आयत $\\square ABCD$ मध्ये $AB = 5,\\ AC = 13$, तर $BC$ काढण्याची कृती पूर्ण करा :",
            en: "In the above figure $\\square ABCD$ is a rectangle. If $AB = 5,\\ AC = 13$, then complete the following activity to find $BC$ :",
          },
          activityLines: [
            {
              template: {
                mr: "$\\triangle ABC$ हा [[box:0]] त्रिकोण आहे.",
                semi: "$\\triangle ABC$ is a [[box:0]] triangle.",
                en: "$\\triangle ABC$ is a [[box:0]] triangle.",
              },
            },
            {
              template: {
                mr: "$\\therefore$ पायथागोरसच्या प्रमेयानुसार, $AB^2 + BC^2 = AC^2$",
                semi: "$\\therefore$ By Pythagoras theorem, $AB^2 + BC^2 = AC^2$",
                en: "$\\therefore$ By Pythagoras theorem, $AB^2 + BC^2 = AC^2$",
              },
            },
            {
              template: {
                mr: "$\\therefore 25 + BC^2 =$ [[box:1]]",
                semi: "$\\therefore 25 + BC^2 =$ [[box:1]]",
                en: "$\\therefore 25 + BC^2 =$ [[box:1]]",
              },
            },
            {
              template: {
                mr: "$\\therefore BC^2 =$ [[box:2]]",
                semi: "$\\therefore BC^2 =$ [[box:2]]",
                en: "$\\therefore BC^2 =$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$\\therefore BC =$ [[box:3]]",
                semi: "$\\therefore BC =$ [[box:3]]",
                en: "$\\therefore BC =$ [[box:3]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "काटकोन", semi: "right-angled", en: "right-angled" },
            { mr: "169", semi: "169", en: "169" },
            { mr: "144", semi: "144", en: "144" },
            { mr: "12", semi: "12", en: "12" },
          ],
          activityBoxChoices: [
            [
              { mr: "काटकोन", semi: "right-angled", en: "right-angled" },
              { mr: "समभुज", semi: "equilateral", en: "equilateral" },
              { mr: "समद्विभुज", semi: "isosceles", en: "isosceles" },
              { mr: "विशालकोन", semi: "obtuse-angled", en: "obtuse-angled" },
            ],
            [
              { mr: "169", semi: "169", en: "169" },
              { mr: "26", semi: "26", en: "26" },
              { mr: "194", semi: "194", en: "194" },
              { mr: "144", semi: "144", en: "144" },
            ],
            [
              { mr: "144", semi: "144", en: "144" },
              { mr: "194", semi: "194", en: "194" },
              { mr: "12", semi: "12", en: "12" },
              { mr: "125", semi: "125", en: "125" },
            ],
            [
              { mr: "12", semi: "12", en: "12" },
              { mr: "14", semi: "14", en: "14" },
              { mr: "8", semi: "8", en: "8" },
              { mr: "18", semi: "18", en: "18" },
            ],
          ],
          solutionSteps: [
            {
              mr: "आयताचा प्रत्येक कोन $90^\\circ$ असल्याने $\\triangle ABC$ काटकोन त्रिकोण आहे. $5^2 + BC^2 = 13^2 \\implies BC^2 = 169 - 25 = 144 \\implies BC = 12$.",
              semi: "$25 + BC^2 = 169 \\implies BC^2 = 144 \\implies BC = 12$.",
              en: "Each angle of a rectangle is $90^\\circ$, so $\\triangle ABC$ is right-angled. $25 + BC^2 = 169 \\implies BC^2 = 144 \\implies BC = 12$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `काटकोन`, `169`, `144`, `12` ($BC = 12$)",
            semi: "Boxes: `right-angled`, `169`, `144`, `12`",
            en: "Boxes: `right-angled`, `169`, `144`, `12`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (४ $\\times$ ½ $=$ **२ गुण**).",
            semi: "Each correct box: **½ Mark** (4 × ½ = **2 Marks**).",
            en: "½ Mark for each correct box (4 × ½ = **2 Marks**).",
          },
        },
        {
          id: "2022-geo-2a-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती (नित्यसमानता)",
            semi: "Ch. 6 • Trigonometry (Identity)",
            en: "Ch. 6 • Trigonometry (Identity)",
          },
          type: "activity",
          prompt: {
            mr: "$\\cot\\theta + \\tan\\theta = \\text{cosec}\\,\\theta \\times \\sec\\theta$ हे सिद्ध करण्यासाठी खालील कृती पूर्ण करा :",
            semi: "सिद्ध करा: $\\cot\\theta + \\tan\\theta = \\text{cosec}\\,\\theta \\times \\sec\\theta$ :",
            en: "Complete the following activity to prove : $\\cot\\theta + \\tan\\theta = \\text{cosec}\\,\\theta \\times \\sec\\theta$ :",
          },
          activityLines: [
            {
              template: {
                mr: "डावी बाजू $= \\cot\\theta + \\tan\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta} +$ [[frac:[[box:0]]|$\\cos\\theta$]]",
                semi: "L.H.S. $= \\cot\\theta + \\tan\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta} +$ [[frac:[[box:0]]|$\\cos\\theta$]]",
                en: "L.H.S. $= \\cot\\theta + \\tan\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta} +$ [[frac:[[box:0]]|$\\cos\\theta$]]",
              },
            },
            {
              template: {
                mr: "$=$ [[frac:[[box:1]] $+$ $\\sin^2\\theta$|$\\sin\\theta \\times \\cos\\theta$]]",
                semi: "$=$ [[frac:[[box:1]] $+$ $\\sin^2\\theta$|$\\sin\\theta \\times \\cos\\theta$]]",
                en: "$=$ [[frac:[[box:1]] $+$ $\\sin^2\\theta$|$\\sin\\theta \\times \\cos\\theta$]]",
              },
            },
            {
              template: {
                mr: "$= \\dfrac{1}{\\sin\\theta \\times \\cos\\theta}$  ($\\because$ [[box:2]])",
                semi: "$= \\dfrac{1}{\\sin\\theta \\times \\cos\\theta}$  ($\\because$ [[box:2]])",
                en: "$= \\dfrac{1}{\\sin\\theta \\times \\cos\\theta}$  ($\\because$ [[box:2]])",
              },
            },
            {
              template: {
                mr: "$= \\dfrac{1}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta} =$ [[box:3]] $\\times \\sec\\theta =$ उजवी बाजू",
                semi: "$= \\dfrac{1}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta} =$ [[box:3]] $\\times \\sec\\theta =$ R.H.S.",
                en: "$= \\dfrac{1}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta} =$ [[box:3]] $\\times \\sec\\theta =$ R.H.S.",
              },
            },
          ],
          activityBoxes: [
            { mr: "$\\sin\\theta$", semi: "$\\sin\\theta$", en: "$\\sin\\theta$" },
            { mr: "$\\cos^2\\theta$", semi: "$\\cos^2\\theta$", en: "$\\cos^2\\theta$" },
            { mr: "$\\sin^2\\theta + \\cos^2\\theta = 1$", semi: "$\\sin^2\\theta + \\cos^2\\theta = 1$", en: "$\\sin^2\\theta + \\cos^2\\theta = 1$" },
            { mr: "$\\text{cosec}\\,\\theta$", semi: "$\\text{cosec}\\,\\theta$", en: "$\\text{cosec}\\,\\theta$" },
          ],
          activityBoxChoices: [
            [
              { mr: "$\\sin\\theta$", semi: "$\\sin\\theta$", en: "$\\sin\\theta$" },
              { mr: "$\\cos\\theta$", semi: "$\\cos\\theta$", en: "$\\cos\\theta$" },
              { mr: "$\\tan\\theta$", semi: "$\\tan\\theta$", en: "$\\tan\\theta$" },
              { mr: "$1$", semi: "$1$", en: "$1$" },
            ],
            [
              { mr: "$\\cos^2\\theta$", semi: "$\\cos^2\\theta$", en: "$\\cos^2\\theta$" },
              { mr: "$\\cos\\theta$", semi: "$\\cos\\theta$", en: "$\\cos\\theta$" },
              { mr: "$1$", semi: "$1$", en: "$1$" },
              { mr: "$\\sec^2\\theta$", semi: "$\\sec^2\\theta$", en: "$\\sec^2\\theta$" },
            ],
            [
              { mr: "$\\sin^2\\theta + \\cos^2\\theta = 1$", semi: "$\\sin^2\\theta + \\cos^2\\theta = 1$", en: "$\\sin^2\\theta + \\cos^2\\theta = 1$" },
              { mr: "$1 + \\tan^2\\theta = \\sec^2\\theta$", semi: "$1 + \\tan^2\\theta = \\sec^2\\theta$", en: "$1 + \\tan^2\\theta = \\sec^2\\theta$" },
              { mr: "$1 + \\cot^2\\theta = \\text{cosec}^2\\theta$", semi: "$1 + \\cot^2\\theta = \\text{cosec}^2\\theta$", en: "$1 + \\cot^2\\theta = \\text{cosec}^2\\theta$" },
              { mr: "$\\tan\\theta \\cdot \\cot\\theta = 1$", semi: "$\\tan\\theta \\cdot \\cot\\theta = 1$", en: "$\\tan\\theta \\cdot \\cot\\theta = 1$" },
            ],
            [
              { mr: "$\\text{cosec}\\,\\theta$", semi: "$\\text{cosec}\\,\\theta$", en: "$\\text{cosec}\\,\\theta$" },
              { mr: "$\\sec\\theta$", semi: "$\\sec\\theta$", en: "$\\sec\\theta$" },
              { mr: "$\\sin\\theta$", semi: "$\\sin\\theta$", en: "$\\sin\\theta$" },
              { mr: "$\\cot\\theta$", semi: "$\\cot\\theta$", en: "$\\cot\\theta$" },
            ],
          ],
          solutionSteps: [
            {
              mr: "$\\frac{\\cos\\theta}{\\sin\\theta} + \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta\\cos\\theta} = \\frac{1}{\\sin\\theta} \\times \\frac{1}{\\cos\\theta} = \\text{cosec}\\,\\theta \\times \\sec\\theta$.",
              semi: "Since $\\sin^2\\theta + \\cos^2\\theta = 1$, L.H.S. simplifies to $\\text{cosec}\\,\\theta \\times \\sec\\theta$.",
              en: "Cross-multiplying and applying $\\sin^2\\theta + \\cos^2\\theta = 1$ gives $\\frac{1}{\\sin\\theta} \\times \\frac{1}{\\cos\\theta} = \\text{cosec}\\,\\theta \\times \\sec\\theta$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `sinθ`, `cos²θ`, `sin²θ + cos²θ = 1`, `cosecθ`",
            semi: "Boxes: `sinθ`, `cos²θ`, `sin²θ + cos²θ = 1`, `cosecθ`",
            en: "Boxes: `sinθ`, `cos²θ`, `sin²θ + cos²θ = 1`, `cosecθ`",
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
          id: "2022-geo-2b-1",
          label: "(i)",
          marks: 2,
          chapterRef: {
            mr: "प्र. १ • समरूप त्रिकोणांच्या क्षेत्रफळांचे प्रमेय",
            semi: "Ch. 1 • Areas of Similar Triangles",
            en: "Ch. 1 • Areas of Similar Triangles",
          },
          type: "solve",
          prompt: {
            mr: "जर $\\triangle ABC \\sim \\triangle PQR$, $AB : PQ = 4 : 5$ आणि $A(\\triangle PQR) = 125\\text{ सेमी}^2$ असेल, तर $A(\\triangle ABC)$ काढा.",
            semi: "$\\triangle ABC \\sim \\triangle PQR$, $AB : PQ = 4 : 5$ व $A(\\triangle PQR) = 125\\text{ cm}^2$, तर $A(\\triangle ABC)$ काढा.",
            en: "If $\\triangle ABC \\sim \\triangle PQR$, $AB : PQ = 4 : 5$ and $A(\\triangle PQR) = 125\\text{ cm}^2$, then find $A(\\triangle ABC)$.",
          },
          answerChecks: [
            { label: { mr: "$A(\\triangle ABC)$ (सेमी²)", semi: "$A(\\triangle ABC)$ (cm²)", en: "$A(\\triangle ABC)$ (cm²)" }, accepted: ["80", "80 cm²", "80 sq.cm", "80 चौ. सेमी"] },
          ],
          solutionSteps: [
            {
              mr: "समरूप त्रिकोणांच्या क्षेत्रफळांच्या प्रमेयानुसार:\n$$\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2}$$",
              semi: "$$\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2}$$",
              en: "By theorem of areas of similar triangles:\n$$\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2}$$",
            },
            {
              mr: "$$\\frac{A(\\triangle ABC)}{125} = \\left(\\frac{4}{5}\\right)^2 = \\frac{16}{25} \\implies A(\\triangle ABC) = \\frac{16 \\times 125}{25} = 16 \\times 5 = 80\\text{ सेमी}^2$$",
              semi: "$$A(\\triangle ABC) = \\frac{16}{25} \\times 125 = 80\\text{ cm}^2$$",
              en: "$$\\frac{A(\\triangle ABC)}{125} = \\frac{16}{25} \\implies A(\\triangle ABC) = 16 \\times 5 = 80\\text{ cm}^2$$",
            },
          ],
          finalAnswer: {
            mr: "$A(\\triangle ABC) = \\mathbf{80\\text{ सेमी}^2}$",
            semi: "$A(\\triangle ABC) = \\mathbf{80\\text{ cm}^2}$",
            en: "$A(\\triangle ABC) = \\mathbf{80\\text{ cm}^2}$",
          },
          markingScheme: {
            mr: "क्षेत्रफळांचे प्रमेय: **१ गुण** • आकडेमोड व $80\\text{ सेमी}^2$: **१ गुण**.",
            semi: "Theorem: **1 Mark** • Calculation & $80\\text{ cm}^2$: **1 Mark**.",
            en: "1 Mark for area ratio theorem • 1 Mark for $80\\text{ cm}^2$.",
          },
        },
        {
          id: "2022-geo-2b-2",
          label: "(ii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ३ • छेदिकांचे बाह्यछेदन",
            semi: "Ch. 3 • External Secants",
            en: "Ch. 3 • Secants Intersecting Outside",
          },
          type: "solve",
          diagram: "2022-geo-q2b-2-secants",
          prompt: {
            mr: "वरील आकृतीत, $m(\\text{कंस } DXE) = 105^\\circ,\\ m(\\text{कंस } AYC) = 47^\\circ$, तर $\\angle DBE$ चे माप काढा.",
            semi: "आकृतीत $m(\\text{arc } DXE) = 105^\\circ,\\ m(\\text{arc } AYC) = 47^\\circ$, तर $\\angle DBE$ काढा.",
            en: "In the above figure, $m(\\text{arc } DXE) = 105^\\circ,\\ m(\\text{arc } AYC) = 47^\\circ$, then find the measure of $\\angle DBE$.",
          },
          answerChecks: [
            { label: { mr: "$\\angle DBE$ (°)", semi: "$\\angle DBE$ (°)", en: "$\\angle DBE$ (°)" }, accepted: ["29", "29°"] },
          ],
          solutionSteps: [
            {
              mr: "वर्तुळाच्या दोन छेदिका वर्तुळाच्या बाह्यभागात $B$ बिंदूत छेदतात, म्हणून अंतरखंडित कंसांच्या गुणधर्मानुसार:\n$$m\\angle DBE = \\frac{1}{2}\\ [m(\\text{कंस } DXE) - m(\\text{कंस } AYC)]$$",
              semi: "$$m\\angle DBE = \\frac{1}{2}[m(\\text{arc } DXE) - m(\\text{arc } AYC)]$$",
              en: "Since two secants intersect outside the circle at point $B$:\n$$m\\angle DBE = \\frac{1}{2}\\ [m(\\text{arc } DXE) - m(\\text{arc } AYC)]$$",
            },
            {
              mr: "$$m\\angle DBE = \\frac{1}{2}(105^\\circ - 47^\\circ) = \\frac{1}{2} \\times 58^\\circ = 29^\\circ$$",
              semi: "$$m\\angle DBE = \\frac{1}{2}(58^\\circ) = 29^\\circ$$",
              en: "$$m\\angle DBE = \\frac{1}{2}(105^\\circ - 47^\\circ) = \\frac{1}{2} \\times 58^\\circ = 29^\\circ$$",
            },
          ],
          finalAnswer: {
            mr: "$m\\angle DBE = \\mathbf{29^\\circ}$",
            semi: "$m\\angle DBE = \\mathbf{29^\\circ}$",
            en: "Measure of $\\angle DBE$ is **$29^\\circ$**.",
          },
          markingScheme: {
            mr: "सूत्र: **१ गुण** • वजाबाकी व उत्तर $29^\\circ$: **१ गुण**.",
            semi: "Formula: **1 Mark** • $29^\\circ$: **1 Mark**.",
            en: "1 Mark for formula • 1 Mark for $29^\\circ$.",
          },
        },
        {
          id: "2022-geo-2b-3",
          label: "(iii)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना (केंद्र वापरून स्पर्शिका)",
            semi: "Ch. 4 • Tangent using Centre",
            en: "Ch. 4 • Tangent Using Centre",
          },
          type: "solve",
          prompt: {
            mr: "$3.2$ सेमी त्रिज्या व '$O$' केंद्र असलेले वर्तुळ काढा. वर्तुळावर कोणताही एक बिंदू $P$ घ्या. वर्तुळकेंद्राचा वापर करून बिंदू $P$ मधून वर्तुळाला स्पर्शिका काढा.",
            semi: "$3.2\\text{ cm}$ त्रिज्या व केंद्र $O$ असलेल्या वर्तुळावरील $P$ बिंदूतून वर्तुळकेंद्राचा वापर करून tangent काढा.",
            en: "Draw a circle of radius $3.2\\text{ cm}$ and centre '$O$'. Take any point $P$ on it. Draw tangent to the circle through point $P$ using the centre of the circle.",
          },
          solutionDiagram: "2022-geo-q2b-3-tangent-sol",
          solutionSteps: [
            {
              mr: "१. केंद्र $O$ व त्रिज्या $3.2$ सेमी घेऊन एक वर्तुळ काढा आणि वर्तुळावर कोणताही बिंदू $P$ घ्या.",
              semi: "1. Draw circle of radius $3.2\\text{ cm}$ with centre $O$ and mark point $P$ on it.",
              en: "1. Draw a circle of radius $3.2\\text{ cm}$ with centre $O$ and take any point $P$ on the circle.",
            },
            {
              mr: "२. किरण $OP$ काढून तो वर्तुळाबाहेर वाढवा.",
              semi: "2. Draw ray $OP$ extending outside the circle.",
              en: "2. Draw ray $OP$ extending outside the circle.",
            },
            {
              mr: "३. कंपासच्या साहाय्याने $P$ च्या दोन्ही बाजूंस किरण $OP$ वर समान अंतरावर कंस मारा आणि त्या बिंदूंचा लंबदुभाजक रेषा $l$ काढा. ही रेषा $l$ ही बिंदू $P$ मधून जाणारी इष्ट **स्पर्शिका** होय.",
              semi: "3. Construct perpendicular line $l \\perp$ ray $OP$ at point $P$; line $l$ is the required tangent.",
              en: "3. Mark two equidistant arcs on ray $OP$ on either side of $P$, and construct the perpendicular bisector line $l$ through $P$. Line $l$ is the required tangent.",
            },
          ],
          finalAnswer: {
            mr: "$P$ बिंदूत $OP$ ला लंब रेषा $l$ ही अपेक्षित स्पर्शिका आहे.",
            semi: "Perpendicular line $l$ through $P$ is the required tangent.",
            en: "Line $l \\perp$ ray $OP$ at point $P$ is the required tangent.",
          },
          markingScheme: {
            mr: "$3.2$ सेमी वर्तुळ व किरण $OP$: **१ गुण** • $P$ बिंदूवरील लंब स्पर्शिका रचना: **१ गुण**.",
            semi: "Circle & ray $OP$: **1 Mark** • Tangent at $P$: **1 Mark**.",
            en: "1 Mark for circle & ray $OP$ • 1 Mark for perpendicular tangent at $P$.",
          },
        },
        {
          id: "2022-geo-2b-4",
          label: "(iv)",
          marks: 2,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमितीय नित्यसमानता",
            semi: "Ch. 6 • Trigonometric Identity",
            en: "Ch. 6 • Trigonometric Identity",
          },
          type: "solve",
          prompt: {
            mr: "जर $\\sin\\theta = \\dfrac{11}{61}$, तर नित्यसमानतेचा उपयोग करून $\\cos\\theta$ ची किंमत काढा.",
            semi: "जर $\\sin\\theta = \\dfrac{11}{61}$, तर identity वापरून $\\cos\\theta$ काढा.",
            en: "If $\\sin\\theta = \\dfrac{11}{61}$, then find the value of $\\cos\\theta$ using the trigonometric identity.",
          },
          answerChecks: [
            { label: { mr: "$\\cos\\theta =$", semi: "$\\cos\\theta =$", en: "$\\cos\\theta =$" }, accepted: ["60/61"] },
          ],
          solutionSteps: [
            {
              mr: "त्रिकोणमितीय नित्यसमानतेनुसार:\n$$\\sin^2\\theta + \\cos^2\\theta = 1$$",
              semi: "$$\\sin^2\\theta + \\cos^2\\theta = 1$$",
              en: "Using the identity $\\sin^2\\theta + \\cos^2\\theta = 1$:",
            },
            {
              mr: "$$\\left(\\frac{11}{61}\\right)^2 + \\cos^2\\theta = 1 \\implies \\cos^2\\theta = 1 - \\frac{121}{3721} = \\frac{3721 - 121}{3721} = \\frac{3600}{3721}$$",
              semi: "$$\\cos^2\\theta = 1 - \\frac{121}{3721} = \\frac{3600}{3721}$$",
              en: "$$\\left(\\frac{11}{61}\\right)^2 + \\cos^2\\theta = 1 \\implies \\cos^2\\theta = 1 - \\frac{121}{3721} = \\frac{3600}{3721}$$",
            },
            {
              mr: "दोन्ही बाजूंचे वर्गमूळ घेऊन: $\\cos\\theta = \\dfrac{60}{61}$.",
              semi: "$$\\cos\\theta = \\frac{60}{61}$$",
              en: "Taking positive square root (acute $\\theta$):\n$$\\cos\\theta = \\frac{60}{61}$$",
            },
          ],
          finalAnswer: {
            mr: "$\\cos\\theta = \\mathbf{\\dfrac{60}{61}}$",
            semi: "$\\cos\\theta = \\mathbf{\\dfrac{60}{61}}$",
            en: "$\\cos\\theta = \\mathbf{\\dfrac{60}{61}}$",
          },
          markingScheme: {
            mr: "$\\sin^2\\theta + \\cos^2\\theta = 1$ व किंमत ठेवणे: **१ गुण** • उत्तर $\\frac{60}{61}$: **१ गुण**.",
            semi: "Identity setup: **1 Mark** • $\\frac{60}{61}$: **1 Mark**.",
            en: "1 Mark for identity substitution • 1 Mark for $\\cos\\theta = \\frac{60}{61}$.",
          },
        },
        {
          id: "2022-geo-2b-5",
          label: "(v)",
          marks: 2,
          chapterRef: {
            mr: "प्र. २ • पायथागोरस प्रमेयाचा व्यत्यास",
            semi: "Ch. 2 • Converse of Pythagoras Theorem",
            en: "Ch. 2 • Converse of Pythagoras",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle ABC$ मध्ये $AB = 9$ सेमी, $BC = 40$ सेमी, $AC = 41$ सेमी, तर $\\triangle ABC$ हा काटकोन त्रिकोण आहे की नाही? ते सकारण लिहा.",
            semi: "$\\triangle ABC$ मध्ये $AB = 9,\\ BC = 40,\\ AC = 41\\text{ cm}$, तर $\\triangle ABC$ right-angled triangle आहे का ते सकारण लिहा.",
            en: "In $\\triangle ABC$, $AB = 9\\text{ cm},\\ BC = 40\\text{ cm},\\ AC = 41\\text{ cm}$. State whether $\\triangle ABC$ is a right-angled triangle or not. Write reason.",
          },
          solutionSteps: [
            {
              mr: "येथे सर्वात मोठी बाजू $AC = 41$ सेमी आहे.\n$$AC^2 = 41^2 = 1681 \\quad \\text{--- (I)}$$",
              semi: "Longest side: $AC^2 = 41^2 = 1681$.",
              en: "Here the longest side is $AC = 41\\text{ cm}$:\n$$AC^2 = 41^2 = 1681 \\quad \\text{--- (I)}$$",
            },
            {
              mr: "इतर दोन बाजूंच्या वर्गांची बेरीज:\n$$AB^2 + BC^2 = 9^2 + 40^2 = 81 + 1600 = 1681 \\quad \\text{--- (II)}$$",
              semi: "$$AB^2 + BC^2 = 9^2 + 40^2 = 81 + 1600 = 1681$$",
              en: "Sum of squares of remaining two sides:\n$$AB^2 + BC^2 = 9^2 + 40^2 = 81 + 1600 = 1681 \\quad \\text{--- (II)}$$",
            },
            {
              mr: "विधान (I) व (II) वरून $AC^2 = AB^2 + BC^2$, म्हणून पायथागोरस प्रमेयाच्या व्यत्यासानुसार **$\\triangle ABC$ हा काटकोन त्रिकोण आहे**.",
              semi: "$AC^2 = AB^2 + BC^2 \\implies$ Converse of Pythagoras theorem नुसार **होय, काटकोन त्रिकोण आहे**.",
              en: "From (I) and (II), $AC^2 = AB^2 + BC^2$. Therefore, by the **converse of Pythagoras theorem**, $\\triangle ABC$ **is a right-angled triangle**.",
            },
          ],
          finalAnswer: {
            mr: "**होय**, $\\triangle ABC$ हा काटकोन त्रिकोण आहे (कारण $41^2 = 9^2 + 40^2$, पायथागोरसचा व्यत्यास).",
            semi: "**Yes**, $\\triangle ABC$ is a right-angled triangle (Converse of Pythagoras theorem).",
            en: "**Yes**, $\\triangle ABC$ is a right-angled triangle (by converse of Pythagoras theorem).",
          },
          markingScheme: {
            mr: "तिन्ही बाजूंचे वर्ग काढून बेरीज दाखवणे: **१ गुण** • व्यत्यासाचे कारण व होकारार्थी निष्कर्ष: **१ गुण**.",
            semi: "Squares check: **1 Mark** • Reason & Yes: **1 Mark**.",
            en: "1 Mark for checking $AC^2 = AB^2 + BC^2$ • 1 Mark for reason & conclusion.",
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
          id: "2022-geo-3a-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (आंतरखंडित जीवा व कंस)",
            semi: "Ch. 3 • Circle (Intersecting Chords)",
            en: "Ch. 3 • Circle (Intersecting Chords)",
          },
          type: "activity",
          diagram: "2022-geo-q3a-1-chords",
          prompt: {
            mr: "वरील आकृतीत जीवा $PQ$ आणि जीवा $RS$ एकमेकींना बिंदू $T$ मध्ये छेदतात. जर $\\angle STQ = 58^\\circ$ आणि $\\angle PSR = 24^\\circ$, तर $\\angle STQ = \\dfrac{1}{2}[m(\\text{कंस } PR) + m(\\text{कंस } SQ)]$ या विधानाचा पडताळा घेण्यासाठी कृती पूर्ण करा :",
            semi: "आकृतीत जीवा $PQ$ व $RS$ बिंदू $T$ मध्ये छेदतात. $\\angle STQ = 58^\\circ$, $\\angle PSR = 24^\\circ$, तर खालील कृती पूर्ण करा :",
            en: "In the above figure, chord $PQ$ and chord $RS$ intersect each other at point $T$. If $\\angle STQ = 58^\\circ$ and $\\angle PSR = 24^\\circ$, then complete the activity to verify $\\angle STQ = \\dfrac{1}{2}[m(\\text{arc } PR) + m(\\text{arc } SQ)]$ :",
          },
          activityLines: [
            {
              template: {
                mr: "$\\triangle PTS$ मध्ये, $\\angle SPQ = \\angle STQ -$ [[box:0]]  (त्रिकोणाच्या बाह्यकोनाचे प्रमेय)",
                semi: "In $\\triangle PTS$, $\\angle SPQ = \\angle STQ -$ [[box:0]]  (Exterior angle theorem)",
                en: "In $\\triangle PTS$, $\\angle SPQ = \\angle STQ -$ [[box:0]]  (Exterior angle theorem)",
              },
            },
            {
              template: {
                mr: "$\\therefore \\angle SPQ = 34^\\circ$",
                semi: "$\\therefore \\angle SPQ = 34^\\circ$",
                en: "$\\therefore \\angle SPQ = 34^\\circ$",
              },
            },
            {
              template: {
                mr: "$\\therefore m(\\text{कंस } QS) = 2 \\times$ [[box:1]] $^\\circ = 68^\\circ$  ([[box:2]])",
                semi: "$\\therefore m(\\text{arc } QS) = 2 \\times$ [[box:1]] $^\\circ = 68^\\circ$  ([[box:2]])",
                en: "$\\therefore m(\\text{arc } QS) = 2 \\times$ [[box:1]] $^\\circ = 68^\\circ$  ([[box:2]])",
              },
            },
            {
              template: {
                mr: "तसेच $m(\\text{कंस } PR) = 2\\angle PSR =$ [[box:3]] $^\\circ$",
                semi: "Similarly, $m(\\text{arc } PR) = 2\\angle PSR =$ [[box:3]] $^\\circ$",
                en: "Similarly, $m(\\text{arc } PR) = 2\\angle PSR =$ [[box:3]] $^\\circ$",
              },
            },
            {
              template: {
                mr: "$\\therefore \\dfrac{1}{2}[m(\\text{कंस } QS) + m(\\text{कंस } PR)] = \\dfrac{1}{2} \\times$ [[box:4]] $^\\circ = 58^\\circ$  --- (I)",
                semi: "$\\therefore \\dfrac{1}{2}[m(\\text{arc } QS) + m(\\text{arc } PR)] = \\dfrac{1}{2} \\times$ [[box:4]] $^\\circ = 58^\\circ$  --- (I)",
                en: "$\\therefore \\dfrac{1}{2}[m(\\text{arc } QS) + m(\\text{arc } PR)] = \\dfrac{1}{2} \\times$ [[box:4]] $^\\circ = 58^\\circ$  --- (I)",
              },
            },
            {
              template: {
                mr: "परंतु $\\angle STQ = 58^\\circ$  --- (II) [दिलेले] $\\implies \\dfrac{1}{2}[m(\\text{कंस } PR) + m(\\text{कंस } QS)] = \\angle$ [[box:5]]",
                semi: "But $\\angle STQ = 58^\\circ$  --- (II) [Given] $\\implies \\dfrac{1}{2}[m(\\text{arc } PR) + m(\\text{arc } QS)] = \\angle$ [[box:5]]",
                en: "But $\\angle STQ = 58^\\circ$  --- (II) [Given] $\\implies \\dfrac{1}{2}[m(\\text{arc } PR) + m(\\text{arc } QS)] = \\angle$ [[box:5]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$\\angle PSR$", semi: "$\\angle PSR$", en: "$\\angle PSR$" },
            { mr: "34", semi: "34", en: "34" },
            { mr: "अंतर्लिखित कोनाचे प्रमेय", semi: "Inscribed angle theorem", en: "Inscribed angle theorem" },
            { mr: "48", semi: "48", en: "48" },
            { mr: "116", semi: "116", en: "116" },
            { mr: "STQ", semi: "STQ", en: "STQ" },
          ],
          activityBoxChoices: [
            [
              { mr: "$\\angle PSR$", semi: "$\\angle PSR$", en: "$\\angle PSR$" },
              { mr: "$\\angle SPQ$", semi: "$\\angle SPQ$", en: "$\\angle SPQ$" },
              { mr: "$\\angle PTQ$", semi: "$\\angle PTQ$", en: "$\\angle PTQ$" },
              { mr: "$\\angle PQR$", semi: "$\\angle PQR$", en: "$\\angle PQR$" },
            ],
            [
              { mr: "34", semi: "34", en: "34" },
              { mr: "24", semi: "24", en: "24" },
              { mr: "58", semi: "58", en: "58" },
              { mr: "68", semi: "68", en: "68" },
            ],
            [
              { mr: "अंतर्लिखित कोनाचे प्रमेय", semi: "Inscribed angle theorem", en: "Inscribed angle theorem" },
              { mr: "बाह्यकोनाचे प्रमेय", semi: "Exterior angle theorem", en: "Exterior angle theorem" },
              { mr: "चक्रीय चौकोन प्रमेय", semi: "Cyclic quadrilateral theorem", en: "Cyclic quadrilateral theorem" },
              { mr: "जीवा प्रमेय", semi: "Chord theorem", en: "Chord theorem" },
            ],
            [
              { mr: "48", semi: "48", en: "48" },
              { mr: "24", semi: "24", en: "24" },
              { mr: "68", semi: "68", en: "68" },
              { mr: "34", semi: "34", en: "34" },
            ],
            [
              { mr: "116", semi: "116", en: "116" },
              { mr: "106", semi: "106", en: "106" },
              { mr: "126", semi: "126", en: "126" },
              { mr: "58", semi: "58", en: "58" },
            ],
            [
              { mr: "STQ", semi: "STQ", en: "STQ" },
              { mr: "PTS", semi: "PTS", en: "PTS" },
              { mr: "PSR", semi: "PSR", en: "PSR" },
              { mr: "SPQ", semi: "SPQ", en: "SPQ" },
            ],
          ],
          solutionSteps: [
            {
              mr: "बाह्यकोन प्रमेय: $\\angle SPQ = 58^\\circ - 24^\\circ = 34^\\circ$.",
              semi: "$\\angle SPQ = 58^\\circ - 24^\\circ = 34^\\circ$.",
              en: "By exterior angle theorem on $\\triangle PTS$: $\\angle SPQ = 58^\\circ - 24^\\circ = 34^\\circ$.",
            },
            {
              mr: "अंतर्लिखित कोन प्रमेय: $m(\\text{कंस } QS) = 2(34^\\circ) = 68^\\circ$, $m(\\text{कंस } PR) = 2(24^\\circ) = 48^\\circ$. म्हणून $\\frac{1}{2}(68^\\circ + 48^\\circ) = \\frac{116^\\circ}{2} = 58^\\circ = \\angle STQ$.",
              semi: "$68^\\circ + 48^\\circ = 116^\\circ \\implies \\frac{116^\\circ}{2} = 58^\\circ = \\angle STQ$.",
              en: "$m(\\text{arc } QS) = 68^\\circ$, $m(\\text{arc } PR) = 48^\\circ$, and $\\frac{1}{2}(68^\\circ + 48^\\circ) = \\frac{116^\\circ}{2} = 58^\\circ = \\angle STQ$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `∠PSR`, `34`, `अंतर्लिखित कोनाचे प्रमेय`, `48`, `116`, `STQ`",
            semi: "Boxes: `∠PSR`, `34`, `Inscribed angle theorem`, `48`, `116`, `STQ`",
            en: "Boxes: `∠PSR`, `34`, `Inscribed angle theorem`, `48`, `116`, `STQ`",
          },
          markingScheme: {
            mr: "प्रत्येक अचूक चौकटीसाठी **½ गुण** (६ $\\times$ ½ $=$ **३ गुण**).",
            semi: "Each correct box: **½ Mark** (6 × ½ = **3 Marks**).",
            en: "½ Mark for each correct box (6 × ½ = **3 Marks**).",
          },
        },
        {
          id: "2022-geo-3a-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ५ • रेषाखंडाच्या विभाजनाचे सूत्र",
            semi: "Ch. 5 • Section Formula",
            en: "Ch. 5 • Section Formula",
          },
          type: "activity",
          diagram: "2022-geo-q3a-2-section",
          prompt: {
            mr: "जर $P$ हा बिंदू $A(4, -3)$ आणि $B(8, 5)$ यांना जोडणाऱ्या रेषाखंडाचे $3 : 1$ या गुणोत्तरात विभाजन करत असेल, तर $P$ बिंदूचे निर्देशक काढण्यासाठी खालील कृती पूर्ण करा :",
            semi: "$P$ बिंदू $A(4, -3)$ व $B(8, 5)$ जोडणाऱ्या रेषाखंडाचे $3 : 1$ गुणोत्तरात विभाजन करतो, तर $P$ चे निर्देशक काढण्याची कृती पूर्ण करा :",
            en: "Complete the following activity to find the coordinates of point $P$ which divides seg $AB$ in the ratio $3 : 1$ where $A(4, -3)$ and $B(8, 5)$ :",
          },
          activityLines: [
            {
              template: {
                mr: "रेषाखंडाच्या विभाजनाच्या सूत्रानुसार, $x =$ [[frac:$mx_2 + nx_1$|[[box:0]]]]",
                semi: "By section formula, $x =$ [[frac:$mx_2 + nx_1$|[[box:0]]]]",
                en: "By section formula, $x =$ [[frac:$mx_2 + nx_1$|[[box:0]]]]",
              },
            },
            {
              template: {
                mr: "$\\therefore x = \\dfrac{3 \\times 8 + 1 \\times 4}{3 + 1} =$ [[frac:[[box:1]] $+\\ 4$|$4$]] $\\implies x =$ [[box:2]]",
                semi: "$\\therefore x = \\dfrac{3 \\times 8 + 1 \\times 4}{3 + 1} =$ [[frac:[[box:1]] $+\\ 4$|$4$]] $\\implies x =$ [[box:2]]",
                en: "$\\therefore x = \\dfrac{3 \\times 8 + 1 \\times 4}{3 + 1} =$ [[frac:[[box:1]] $+\\ 4$|$4$]] $\\implies x =$ [[box:2]]",
              },
            },
            {
              template: {
                mr: "$\\therefore y =$ [[frac:[[box:3]]|$m + n$]]",
                semi: "$\\therefore y =$ [[frac:[[box:3]]|$m + n$]]",
                en: "$\\therefore y =$ [[frac:[[box:3]]|$m + n$]]",
              },
            },
            {
              template: {
                mr: "$\\therefore y = \\dfrac{3 \\times 5 + 1 \\times (-3)}{3 + 1} =$ [[frac:[[box:4]] $-\\ 3$|$4$]] $\\implies y =$ [[box:5]]",
                semi: "$\\therefore y = \\dfrac{3 \\times 5 + 1 \\times (-3)}{3 + 1} =$ [[frac:[[box:4]] $-\\ 3$|$4$]] $\\implies y =$ [[box:5]]",
                en: "$\\therefore y = \\dfrac{3 \\times 5 + 1 \\times (-3)}{3 + 1} =$ [[frac:[[box:4]] $-\\ 3$|$4$]] $\\implies y =$ [[box:5]]",
              },
            },
          ],
          activityBoxes: [
            { mr: "$m + n$", semi: "$m + n$", en: "$m + n$" },
            { mr: "24", semi: "24", en: "24" },
            { mr: "7", semi: "7", en: "7" },
            { mr: "$my_2 + ny_1$", semi: "$my_2 + ny_1$", en: "$my_2 + ny_1$" },
            { mr: "15", semi: "15", en: "15" },
            { mr: "3", semi: "3", en: "3" },
          ],
          activityBoxChoices: [
            [
              { mr: "$m + n$", semi: "$m + n$", en: "$m + n$" },
              { mr: "$m - n$", semi: "$m - n$", en: "$m - n$" },
              { mr: "$2$", semi: "$2$", en: "$2$" },
              { mr: "$m \\times n$", semi: "$m \\times n$", en: "$m \\times n$" },
            ],
            [
              { mr: "24", semi: "24", en: "24" },
              { mr: "12", semi: "12", en: "12" },
              { mr: "11", semi: "11", en: "11" },
              { mr: "32", semi: "32", en: "32" },
            ],
            [
              { mr: "7", semi: "7", en: "7" },
              { mr: "6", semi: "6", en: "6" },
              { mr: "8", semi: "8", en: "8" },
              { mr: "28", semi: "28", en: "28" },
            ],
            [
              { mr: "$my_2 + ny_1$", semi: "$my_2 + ny_1$", en: "$my_2 + ny_1$" },
              { mr: "$my_1 + ny_2$", semi: "$my_1 + ny_2$", en: "$my_1 + ny_2$" },
              { mr: "$mx_2 + nx_1$", semi: "$mx_2 + nx_1$", en: "$mx_2 + nx_1$" },
              { mr: "$y_2 - y_1$", semi: "$y_2 - y_1$", en: "$y_2 - y_1$" },
            ],
            [
              { mr: "15", semi: "15", en: "15" },
              { mr: "8", semi: "8", en: "8" },
              { mr: "18", semi: "18", en: "18" },
              { mr: "12", semi: "12", en: "12" },
            ],
            [
              { mr: "3", semi: "3", en: "3" },
              { mr: "4", semi: "4", en: "4" },
              { mr: "12", semi: "12", en: "12" },
              { mr: "5", semi: "5", en: "5" },
            ],
          ],
          solutionSteps: [
            {
              mr: "$x = \\frac{3(8) + 1(4)}{3 + 1} = \\frac{24 + 4}{4} = \\frac{28}{4} = 7$ आणि $y = \\frac{3(5) + 1(-3)}{3 + 1} = \\frac{15 - 3}{4} = \\frac{12}{4} = 3$.",
              semi: "$x = \\frac{28}{4} = 7$, $y = \\frac{12}{4} = 3 \\implies P(7, 3)$.",
              en: "$x = \\frac{24 + 4}{4} = 7$ and $y = \\frac{15 - 3}{4} = 3$. So $P = (7, 3)$.",
            },
          ],
          finalAnswer: {
            mr: "चौकटी: `m+n`, `24`, `7`, `my₂+ny₁`, `15`, `3` ($P = (7, 3)$)",
            semi: "Boxes: `m+n`, `24`, `7`, `my₂+ny₁`, `15`, `3`",
            en: "Boxes: `m+n`, `24`, `7`, `my₂+ny₁`, `15`, `3`",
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
          id: "2022-geo-3b-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. १ • समरूप त्रिकोण",
            semi: "Ch. 1 • Similar Triangles",
            en: "Ch. 1 • Similar Triangles",
          },
          type: "solve",
          diagram: "2022-geo-q3b-1-sim",
          prompt: {
            mr: "वरील आकृतीत, $\\triangle ABC$ मध्ये रेख $XY \\parallel$ बाजू $AC$. जर $2AX = 3BX$ आणि $XY = 9$, तर $AC$ ची किंमत काढा.",
            semi: "$\\triangle ABC$ मध्ये $XY \\parallel AC$, $2AX = 3BX$ आणि $XY = 9$, तर $AC$ काढा.",
            en: "In $\\triangle ABC$, seg $XY \\parallel$ side $AC$. If $2AX = 3BX$ and $XY = 9$, then find the value of $AC$.",
          },
          answerChecks: [
            { label: { mr: "$AC =$", semi: "$AC =$", en: "$AC =$" }, accepted: ["22.5", "45/2"] },
          ],
          solutionSteps: [
            {
              mr: "दिलेले: $2AX = 3BX \\implies \\dfrac{AX}{BX} = \\dfrac{3}{2}$.\nयोगक्रियेने: $\\dfrac{AX + BX}{BX} = \\dfrac{3 + 2}{2} \\implies \\dfrac{BA}{BX} = \\dfrac{5}{2} \\quad \\text{--- (I)}$",
              semi: "$\\frac{AX}{BX} = \\frac{3}{2} \\implies \\frac{BA}{BX} = \\frac{5}{2}$ (Componendo).",
              en: "Given $2AX = 3BX \\implies \\dfrac{AX}{BX} = \\dfrac{3}{2}$. By componendo:\n$$\\frac{AX + BX}{BX} = \\frac{3 + 2}{2} \\implies \\frac{BA}{BX} = \\frac{5}{2} \\quad \\text{--- (I)}$$",
            },
            {
              mr: "$\\triangle BCA$ व $\\triangle BYX$ मध्ये $XY \\parallel AC$ असल्याने संगत कोन $\\angle BAC \\cong \\angle BXY$ आणि सामाईक कोन $\\angle B \\cong \\angle B$.\nम्हणून $\\triangle BCA \\sim \\triangle BYX$ (को-को कसोटी).",
              semi: "$\\triangle BCA \\sim \\triangle BYX$ (AA test since $XY \\parallel AC$).",
              en: "Since $XY \\parallel AC$, corresponding angles $\\angle BAC \\cong \\angle BXY$ and $\\angle B$ is common. Hence $\\triangle BCA \\sim \\triangle BYX$ (AA test).",
            },
            {
              mr: "संगत बाजू प्रमाणात असतात:\n$$\\frac{BA}{BX} = \\frac{AC}{XY} \\implies \\frac{5}{2} = \\frac{AC}{9} \\implies AC = \\frac{45}{2} = 22.5$$",
              semi: "$$\\frac{5}{2} = \\frac{AC}{9} \\implies AC = \\frac{45}{2} = 22.5$$",
              en: "Using corresponding sides of similar triangles:\n$$\\frac{BA}{BX} = \\frac{AC}{XY} \\implies \\frac{5}{2} = \\frac{AC}{9} \\implies AC = \\frac{45}{2} = 22.5$$",
            },
          ],
          finalAnswer: {
            mr: "$AC = \\mathbf{22.5}$",
            semi: "$AC = \\mathbf{22.5}$",
            en: "The value of $AC$ is **$22.5$**.",
          },
          markingScheme: {
            mr: "$\\frac{BA}{BX} = \\frac{5}{2}$: **१ गुण** • $\\triangle BCA \\sim \\triangle BYX$: **१ गुण** • $AC = 22.5$: **१ गुण**.",
            semi: "$\\frac{BA}{BX} = \\frac{5}{2}$: **1 Mark** • Similarity: **1 Mark** • $AC = 22.5$: **1 Mark**.",
            en: "1 Mark for $\\frac{BA}{BX} = \\frac{5}{2}$ • 1 Mark for AA similarity • 1 Mark for $AC = 22.5$.",
          },
        },
        {
          id: "2022-geo-3b-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ३ • चक्रीय चौकोनाचे प्रमेय",
            semi: "Ch. 3 • Cyclic Quadrilateral Theorem",
            en: "Ch. 3 • Cyclic Quadrilateral Theorem",
          },
          type: "solve",
          prompt: {
            mr: "सिद्ध करा : **'चक्रीय चौकोनाचे संमुख कोन परस्परांचे पूरककोन असतात.'**",
            semi: "प्रमेय सिद्ध करा (Prove that) : **'Opposite angles of a cyclic quadrilateral are supplementary.'**",
            en: "Prove that : **'Opposite angles of a cyclic quadrilateral are supplementary.'**",
          },
          solutionDiagram: "2022-geo-q3b-2-cyclic-sol",
          solutionSteps: [
            {
              mr: "**पक्ष:** $\\square ABCD$ हा चक्रीय चौकोन आहे.\n**साध्य:** $\\angle B + \\angle D = 180^\\circ$ आणि $\\angle A + \\angle C = 180^\\circ$.",
              semi: "**Given:** $\\square ABCD$ is cyclic. **To Prove:** $\\angle B + \\angle D = 180^\\circ,\\ \\angle A + \\angle C = 180^\\circ$.",
              en: "**Given:** $\\square ABCD$ is a cyclic quadrilateral.\n**To Prove:** $\\angle B + \\angle D = 180^\\circ$ and $\\angle A + \\angle C = 180^\\circ$.",
            },
            {
              mr: "**सिद्धता:** कंस $ADC$ हा कोन $\\angle ABC$ ने अंतर्लिखित केला आहे, आणि कंस $ABC$ हा कोन $\\angle ADC$ ने अंतर्लिखित केला आहे (अंतर्लिखित कोनाचे प्रमेय):\n$$m\\angle ABC = \\frac{1}{2}\\ m(\\text{कंस } ADC) \\quad \\text{--- (I)}$$\n$$m\\angle ADC = \\frac{1}{2}\\ m(\\text{कंस } ABC) \\quad \\text{--- (II)}$$",
              semi: "$$m\\angle B = \\frac{1}{2}m(\\text{arc } ADC), \\quad m\\angle D = \\frac{1}{2}m(\\text{arc } ABC)$$",
              en: "**Proof:** By inscribed angle theorem:\n$$m\\angle ABC = \\frac{1}{2}\\ m(\\text{arc } ADC) \\quad \\text{--- (I)}$$\n$$m\\angle ADC = \\frac{1}{2}\\ m(\\text{arc } ABC) \\quad \\text{--- (II)}$$",
            },
            {
              mr: "(I) व (II) ची बेरीज करू:\n$$m\\angle ABC + m\\angle ADC = \\frac{1}{2}\\ [m(\\text{कंस } ADC) + m(\\text{कंस } ABC)] = \\frac{1}{2} \\times 360^\\circ = 180^\\circ$$",
              semi: "$$m\\angle B + m\\angle D = \\frac{1}{2}(360^\\circ) = 180^\\circ$$",
              en: "Adding (I) and (II):\n$$m\\angle ABC + m\\angle ADC = \\frac{1}{2}\\ [m(\\text{arc } ADC) + m(\\text{arc } ABC)] = \\frac{1}{2}(360^\\circ) = 180^\\circ$$",
            },
            {
              mr: "चौकोनाच्या चारही कोनांची बेरीज $360^\\circ$ असल्याने $m\\angle A + m\\angle C = 360^\\circ - 180^\\circ = 180^\\circ$.",
              semi: "Similarly, $m\\angle A + m\\angle C = 360^\\circ - 180^\\circ = 180^\\circ$.",
              en: "Since sum of all four angles of a quadrilateral is $360^\\circ$, $m\\angle A + m\\angle C = 360^\\circ - 180^\\circ = 180^\\circ$.",
            },
          ],
          finalAnswer: {
            mr: "चक्रीय चौकोनाचे संमुख कोन परस्परांचे पूरककोन ($180^\\circ$) असतात, सिद्ध झाले.",
            semi: "Hence proved: $\\angle B + \\angle D = 180^\\circ$ and $\\angle A + \\angle C = 180^\\circ$.",
            en: "Hence proved that opposite angles of a cyclic quadrilateral are supplementary ($180^\\circ$).",
          },
          markingScheme: {
            mr: "आकृती, पक्ष व साध्य: **१ गुण** • अंतर्लिखित कोन प्रमेय व बेरीज $180^\\circ$: **१½ गुण** • दुसरी जोडी $180^\\circ$: **½ गुण**.",
            semi: "Figure + Given + To prove: **1 Mark** • Inscribed angle sum: **1½ Marks** • Second pair: **½ Mark**.",
            en: "1 Mark for figure, Given & To Prove • 1½ Marks for inscribed angle proof • ½ Mark for second pair.",
          },
        },
        {
          id: "2022-geo-3b-3",
          label: "(iii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना (वेगळे समरूप त्रिकोण)",
            semi: "Ch. 4 • Similar Triangles (Separate)",
            en: "Ch. 4 • Construction (Similar Triangles)",
          },
          type: "solve",
          prompt: {
            mr: "$\\triangle ABC \\sim \\triangle PQR$. $\\triangle ABC$ मध्ये $AB = 5.4$ सेमी, $BC = 4.2$ सेमी, $AC = 6.0$ सेमी, $AB : PQ = 3 : 2$, तर $\\triangle ABC$ आणि $\\triangle PQR$ ची रचना करा.",
            semi: "$\\triangle ABC \\sim \\triangle PQR$; $AB = 5.4,\\ BC = 4.2,\\ AC = 6.0\\text{ cm}$ व $AB : PQ = 3 : 2$, तर $\\triangle ABC$ व $\\triangle PQR$ काढा.",
            en: "$\\triangle ABC \\sim \\triangle PQR$. In $\\triangle ABC$, $AB = 5.4\\text{ cm},\\ BC = 4.2\\text{ cm},\\ AC = 6.0\\text{ cm}$, $AB : PQ = 3 : 2$, then construct $\\triangle ABC$ and $\\triangle PQR$.",
          },
          solutionDiagram: "2022-geo-q3b-3-construct-sol",
          solutionSteps: [
            {
              mr: "दोन्ही त्रिकोणांत एकही शिरोबिंदू सामाईक नाही, म्हणून आपण $\\triangle PQR$ च्या बाजूंचे माप काढू.\n$\\triangle ABC \\sim \\triangle PQR$ असल्याने:\n$$\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} = \\frac{3}{2}$$",
              semi: "No common vertex $\\implies \\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} = \\frac{3}{2}$.",
              en: "No vertex is common, so compute sides of $\\triangle PQR$:\n$$\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} = \\frac{3}{2}$$",
            },
            {
              mr: "$PQ = \\frac{2}{3} \\times 5.4 = 3.6$ सेमी,\n$QR = \\frac{2}{3} \\times 4.2 = 2.8$ सेमी,\n$PR = \\frac{2}{3} \\times 6.0 = 4.0$ सेमी.",
              semi: "$PQ = 3.6\\text{ cm}$, $QR = 2.8\\text{ cm}$, $PR = 4.0\\text{ cm}$.",
              en: "$PQ = \\frac{2}{3}(5.4) = 3.6\\text{ cm}$, $QR = \\frac{2}{3}(4.2) = 2.8\\text{ cm}$, $PR = \\frac{2}{3}(6.0) = 4.0\\text{ cm}$.",
            },
            {
              mr: "दिलेल्या मापांवरून स्वतंत्रपणे $\\triangle ABC$ ($5.4, 4.2, 6.0$ सेमी) आणि $\\triangle PQR$ ($3.6, 2.8, 4.0$ सेमी) कंपास व पट्टीने काढा.",
              semi: "Construct $\\triangle ABC$ and $\\triangle PQR$ separately with given lengths.",
              en: "Using a ruler and compass, draw $\\triangle ABC$ ($5.4, 4.2, 6.0\\text{ cm}$) and $\\triangle PQR$ ($3.6, 2.8, 4.0\\text{ cm}$) separately.",
            },
          ],
          finalAnswer: {
            mr: "$PQ = 3.6$ सेमी, $QR = 2.8$ सेमी, $PR = 4.0$ सेमी या मापांचा $\\triangle PQR$ व $\\triangle ABC$ ची रचना.",
            semi: "$PQ = 3.6,\\ QR = 2.8,\\ PR = 4.0\\text{ cm}$; both triangles constructed.",
            en: "Calculated $PQ = 3.6\\text{ cm},\\ QR = 2.8\\text{ cm},\\ PR = 4.0\\text{ cm}$ and constructed both triangles.",
          },
          markingScheme: {
            mr: "$PQ, QR, PR$ च्या किमती काढणे: **१½ गुण** • $\\triangle ABC$ व $\\triangle PQR$ अचूक रचना: **१½ गुण**.",
            semi: "Calculating sides: **1½ Marks** • Constructing both triangles: **1½ Marks**.",
            en: "1½ Marks for calculating $PQ, QR, PR$ • 1½ Marks for accurate construction of both triangles.",
          },
        },
        {
          id: "2022-geo-3b-4",
          label: "(iv)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ६ • त्रिकोणमिती (सिद्धता)",
            semi: "Ch. 6 • Trigonometry (Proof)",
            en: "Ch. 6 • Trigonometry (Identity Proof)",
          },
          type: "solve",
          prompt: {
            mr: "दाखवा की :\n$$\\frac{\\tan A}{(1 + \\tan^2 A)^2} + \\frac{\\cot A}{(1 + \\cot^2 A)^2} = \\sin A \\times \\cos A$$",
            semi: "Show that :\n$$\\frac{\\tan A}{(1 + \\tan^2 A)^2} + \\frac{\\cot A}{(1 + \\cot^2 A)^2} = \\sin A \\times \\cos A$$",
            en: "Show that :\n$$\\frac{\\tan A}{(1 + \\tan^2 A)^2} + \\frac{\\cot A}{(1 + \\cot^2 A)^2} = \\sin A \\times \\cos A$$",
          },
          solutionSteps: [
            {
              mr: "नित्यसमानता $1 + \\tan^2 A = \\sec^2 A$ व $1 + \\cot^2 A = \\text{cosec}^2 A$ वापरू:\n$$\\text{डावी बाजू} = \\frac{\\tan A}{(\\sec^2 A)^2} + \\frac{\\cot A}{(\\text{cosec}^2 A)^2} = \\frac{\\tan A}{\\sec^4 A} + \\frac{\\cot A}{\\text{cosec}^4 A}$$",
              semi: "$$\\text{LHS} = \\frac{\\tan A}{\\sec^4 A} + \\frac{\\cot A}{\\text{cosec}^4 A}$$",
              en: "Using $1 + \\tan^2 A = \\sec^2 A$ and $1 + \\cot^2 A = \\text{cosec}^2 A$:\n$$\\text{L.H.S.} = \\frac{\\tan A}{\\sec^4 A} + \\frac{\\cot A}{\\text{cosec}^4 A}$$",
            },
            {
              mr: "सर्व पदे $\\sin A$ व $\\cos A$ मध्ये रूपांतरित करून:\n$$= \\left(\\frac{\\sin A}{\\cos A} \\times \\cos^4 A\\right) + \\left(\\frac{\\cos A}{\\sin A} \\times \\sin^4 A\\right) = \\sin A \\cos^3 A + \\cos A \\sin^3 A$$",
              semi: "$$= \\sin A \\cos^3 A + \\cos A \\sin^3 A$$",
              en: "Converting all ratios into $\\sin A$ and $\\cos A$:\n$$= \\frac{\\sin A}{\\cos A} \\cdot \\cos^4 A + \\frac{\\cos A}{\\sin A} \\cdot \\sin^4 A = \\sin A \\cos^3 A + \\cos A \\sin^3 A$$",
            },
            {
              mr: "$\\sin A \\cos A$ सामाईक काढून:\n$$= \\sin A \\cos A (\\cos^2 A + \\sin^2 A) = \\sin A \\cos A \\times 1 = \\sin A \\times \\cos A = \\text{उजवी बाजू}$$",
              semi: "$$= \\sin A \\cos A (\\cos^2 A + \\sin^2 A) = \\sin A \\cos A = \\text{RHS}$$",
              en: "Factoring out $\\sin A \\cos A$ and using $\\sin^2 A + \\cos^2 A = 1$:\n$$= \\sin A \\cos A (\\cos^2 A + \\sin^2 A) = \\sin A \\times \\cos A = \\text{R.H.S.}$$",
            },
          ],
          finalAnswer: {
            mr: "$\\dfrac{\\tan A}{(1 + \\tan^2 A)^2} + \\dfrac{\\cot A}{(1 + \\cot^2 A)^2} = \\sin A \\times \\cos A$ सिद्ध झाले.",
            semi: "Hence proved: L.H.S. $= \\sin A \\times \\cos A$.",
            en: "Hence shown that $\\dfrac{\\tan A}{(1 + \\tan^2 A)^2} + \\dfrac{\\cot A}{(1 + \\cot^2 A)^2} = \\sin A \\times \\cos A$.",
          },
          markingScheme: {
            mr: "$\\sec^4 A$ व $\\text{cosec}^4 A$ मांडणी: **१ गुण** • $\\sin A, \\cos A$ रूपांतरण: **१ गुण** • सामाईक व सिद्धता: **१ गुण**.",
            semi: "Identities: **1 Mark** • sin/cos step: **1 Mark** • Final proof: **1 Mark**.",
            en: "1 Mark for $\\sec^2 A / \\text{cosec}^2 A$ substitution • 1 Mark for $\\sin A, \\cos A$ simplification • 1 Mark for final proof.",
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
          id: "2022-geo-4-1",
          label: "(i)",
          marks: 4,
          chapterRef: {
            mr: "प्र. १ • समरूपता (HOTS)",
            semi: "Ch. 1 • Similarity (HOTS)",
            en: "Ch. 1 • Similarity (HOTS)",
          },
          type: "solve",
          diagram: "2022-geo-q4-1-parallelogram",
          prompt: {
            mr: "$\\square ABCD$ हा समांतरभुज चौकोन आहे. बिंदू $P$ हा बाजू $CD$ चा मध्यबिंदू आहे. रेख $BP$ कर्ण $AC$ ला बिंदू $X$ मध्ये छेदतो, तर सिद्ध करा :\n$$3AX = 2AC$$",
            semi: "$\\square ABCD$ समांतरभुज चौकोन असून $P$ हा $CD$ चा मध्यबिंदू आहे. रेख $BP$ व $AC$ बिंदू $X$ मध्ये छेदतात, तर सिद्ध करा: $3AX = 2AC$.",
            en: "$\\square ABCD$ is a parallelogram. Point $P$ is the midpoint of side $CD$. Seg $BP$ intersects diagonal $AC$ at point $X$, then prove that :\n$$3AX = 2AC$$",
          },
          solutionSteps: [
            {
              mr: "$\\square ABCD$ हा समांतरभुज चौकोन असल्याने बाजू $AB \\parallel$ बाजू $DC$ आणि $AB = DC$.\nतसेच $P$ हा $CD$ चा मध्यबिंदू असल्याने $DC = 2CP \\implies AB = 2CP \\quad \\text{--- (I)}$.",
              semi: "$AB \\parallel CD$ and $AB = CD = 2CP$ (I).",
              en: "Since $\\square ABCD$ is a parallelogram, $AB \\parallel CD$ and $AB = CD$. As $P$ is midpoint of $CD$, $AB = CD = 2CP \\quad \\text{--- (I)}$.",
            },
            {
              mr: "$\\triangle ABX$ व $\\triangle CPX$ मध्ये:\n$\\angle BAX \\cong \\angle PCX$ (समांतर रेषा $AB \\parallel DC$ व छेदिका $AC$ चे व्युत्क्रम कोन)\n$\\angle AXB \\cong \\angle CXP$ (विरुद्ध कोन)\nम्हणून **$\\triangle ABX \\sim \\triangle CPX$** (को-को कसोटी).",
              semi: "$\\triangle ABX \\sim \\triangle CPX$ by AA test (alternate + vertically opposite angles).",
              en: "In $\\triangle ABX$ and $\\triangle CPX$: $\\angle BAX \\cong \\angle PCX$ (alternate interior angles for $AB \\parallel CD$) and $\\angle AXB \\cong \\angle CXP$ (vertically opposite). Thus $\\triangle ABX \\sim \\triangle CPX$ (AA test).",
            },
            {
              mr: "समरूप त्रिकोणांच्या संगत बाजूंचे गुणोत्तर:\n$$\\frac{AX}{CX} = \\frac{AB}{CP} = \\frac{2CP}{CP} = 2 \\implies AX = 2CX$$",
              semi: "$$\\frac{AX}{CX} = \\frac{AB}{CP} = 2 \\implies AX = 2CX$$",
              en: "By property of similar triangles:\n$$\\frac{AX}{CX} = \\frac{AB}{CP} = \\frac{2CP}{CP} = 2 \\implies AX = 2CX$$",
            },
            {
              mr: "आकृतीवरून $A\\text{-}X\\text{-}C$, म्हणून $CX = AC - AX$.\n$$AX = 2(AC - AX) = 2AC - 2AX \\implies AX + 2AX = 2AC \\implies \\mathbf{3AX = 2AC}$$",
              semi: "Put $CX = AC - AX$: $AX = 2(AC - AX) \\implies 3AX = 2AC$.",
              en: "Since $A\\text{-}X\\text{-}C$, $CX = AC - AX$:\n$$AX = 2(AC - AX) = 2AC - 2AX \\implies \\mathbf{3AX = 2AC}$$",
            },
          ],
          finalAnswer: {
            mr: "$3AX = 2AC$ सिद्ध झाले.",
            semi: "Hence proved: **$3AX = 2AC$**.",
            en: "Hence proved that **$3AX = 2AC$**.",
          },
          markingScheme: {
            mr: "$AB = 2CP$: **१ गुण** • $\\triangle ABX \\sim \\triangle CPX$: **१½ गुण** • $AX = 2CX$ व $3AX = 2AC$: **१½ गुण**.",
            semi: "$AB=2CP$: **1 Mark** • Similarity: **1½ Marks** • $3AX = 2AC$: **1½ Marks**.",
            en: "1 Mark for $AB=2CP$ • 1½ Marks for AA similarity • 1½ Marks for algebraic step $3AX = 2AC$.",
          },
        },
        {
          id: "2022-geo-4-2",
          label: "(ii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ३ • वर्तुळ (HOTS)",
            semi: "Ch. 3 • Circle (HOTS)",
            en: "Ch. 3 • Circle (HOTS)",
          },
          type: "solve",
          diagram: "2022-geo-q4-2-tangents",
          prompt: {
            mr: "वरील आकृतीत, $C$ केंद्र असलेल्या वर्तुळाला $A$ या बाह्यबिंदूतून $AB$ आणि $AD$ हे स्पर्शिकाखंड काढले आहेत, तर सिद्ध करा :\n$$\\angle A = \\frac{1}{2}\\ [m(\\text{कंस } BYD) - m(\\text{कंस } BXD)]$$",
            semi: "केंद्र $C$ असलेल्या वर्तुळाला $A$ मधून $AB, AD$ स्पर्शिकाखंड काढले आहेत, तर सिद्ध करा: $\\angle A = \\dfrac{1}{2}[m(\\text{arc } BYD) - m(\\text{arc } BXD)]$.",
            en: "In the above figure, seg $AB$ and seg $AD$ are tangent segments drawn to a circle with centre $C$ from exterior point $A$, then prove that :\n$$\\angle A = \\frac{1}{2}\\ [m(\\text{arc } BYD) - m(\\text{arc } BXD)]$$",
          },
          solutionSteps: [
            {
              mr: "स्पर्शिका प्रमेयानुसार त्रिज्या स्पर्शिकेला लंब असते: $\\angle ABC = 90^\\circ$ आणि $\\angle ADC = 90^\\circ$.",
              semi: "By tangent theorem: $\\angle ABC = \\angle ADC = 90^\\circ$.",
              en: "By tangent theorem, $\\angle ABC = \\angle ADC = 90^\\circ$.",
            },
            {
              mr: "चौकोन $ABCD$ मध्ये चारही कोनांची बेरीज $360^\\circ$:\n$$\\angle A + \\angle ABC + \\angle C + \\angle ADC = 360^\\circ \\implies \\angle A + 90^\\circ + \\angle C + 90^\\circ = 360^\\circ$$\n$$\\implies \\angle A + \\angle C = 180^\\circ$$",
              semi: "In $\\square ABCD$: $\\angle A + \\angle C = 180^\\circ$.",
              en: "Sum of angles of quadrilateral $ABCD$ is $360^\\circ$:\n$$\\angle A + 90^\\circ + \\angle C + 90^\\circ = 360^\\circ \\implies \\angle A + \\angle C = 180^\\circ$$",
            },
            {
              mr: "परंतु केंद्रीय कोनाचे माप $m\\angle C = m(\\text{कंस } BXD)$ असते:\n$$\\angle A + m(\\text{कंस } BXD) = 180^\\circ$$\nदोन्ही बाजूंना $2$ ने गुणून:\n$$2\\angle A + 2\\,m(\\text{कंस } BXD) = 360^\\circ \\quad \\text{--- (I)}$$",
              semi: "As $m\\angle C = m(\\text{arc } BXD)$, multiplying by $2$: $2\\angle A + 2\\,m(\\text{arc } BXD) = 360^\\circ$ (I).",
              en: "Since central angle $m\\angle C = m(\\text{arc } BXD)$, we get $\\angle A + m(\\text{arc } BXD) = 180^\\circ$. Multiplying by $2$:\n$$2\\angle A + 2\\,m(\\text{arc } BXD) = 360^\\circ \\quad \\text{--- (I)}$$",
            },
            {
              mr: "संपूर्ण वर्तुळाचे माप $m(\\text{कंस } BXD) + m(\\text{कंस } BYD) = 360^\\circ$ हे (I) मध्ये ठेवू:\n$$2\\angle A + 2\\,m(\\text{कंस } BXD) = m(\\text{कंस } BXD) + m(\\text{कंस } BYD)$$\n$$\\implies 2\\angle A = m(\\text{कंस } BYD) - m(\\text{कंस } BXD) \\implies \\angle A = \\frac{1}{2}[m(\\text{कंस } BYD) - m(\\text{कंस } BXD)]$$",
              semi: "$$2\\angle A = m(\\text{arc } BYD) - m(\\text{arc } BXD) \\implies \\angle A = \\frac{1}{2}[m(\\text{arc } BYD) - m(\\text{arc } BXD)]$$",
              en: "Since $m(\\text{arc } BXD) + m(\\text{arc } BYD) = 360^\\circ$, equating with (I):\n$$2\\angle A + 2\\,m(\\text{arc } BXD) = m(\\text{arc } BXD) + m(\\text{arc } BYD)$$\n$$\\implies \\angle A = \\frac{1}{2}\\ [m(\\text{arc } BYD) - m(\\text{arc } BXD)]$$",
            },
          ],
          finalAnswer: {
            mr: "$\\angle A = \\dfrac{1}{2}[m(\\text{कंस } BYD) - m(\\text{कंस } BXD)]$ सिद्ध झाले.",
            semi: "Hence proved: $\\angle A = \\dfrac{1}{2}[m(\\text{arc } BYD) - m(\\text{arc } BXD)]$.",
            en: "Hence proved that $\\angle A = \\dfrac{1}{2}[m(\\text{arc } BYD) - m(\\text{arc } BXD)]$.",
          },
          markingScheme: {
            mr: "$\\angle B=\\angle D=90^\\circ$ व $\\angle A+\\angle C=180^\\circ$: **१½ गुण** • $2\\angle A + 2m(\\text{कंस } BXD) = 360^\\circ$: **१ गुण** • अंतिम सिद्धता: **१½ गुण**.",
            semi: "$\\angle A + \\angle C = 180^\\circ$: **1½ Marks** • Arc relation: **1 Mark** • Proof: **1½ Marks**.",
            en: "1½ Marks for $\\angle A + \\angle C = 180^\\circ$ • 1 Mark for $360^\\circ$ equation • 1½ Marks for final deduction.",
          },
        },
        {
          id: "2022-geo-4-3",
          label: "(iii)",
          marks: 4,
          chapterRef: {
            mr: "प्र. ५ • निर्देशक भूमिती (HOTS)",
            semi: "Ch. 5 • Co-ordinate Geometry (HOTS)",
            en: "Ch. 5 • Co-ordinate Geometry (HOTS)",
          },
          type: "solve",
          prompt: {
            mr: "जर $D(-7, 6),\\ E(8, 5)$ आणि $F(2, -2)$ हे त्रिकोणाच्या बाजूंचे मध्यबिंदू असतील, तर त्या त्रिकोणाच्या मध्यगा संपात बिंदूचे निर्देशक काढा.",
            semi: "जर $D(-7, 6),\\ E(8, 5),\\ F(2, -2)$ हे त्रिकोणाच्या बाजूंचे midpoints असतील, तर त्या त्रिकोणाच्या Centroid चे निर्देशक काढा.",
            en: "Find the co-ordinates of centroid of a triangle if points $D(-7, 6),\\ E(8, 5)$ and $F(2, -2)$ are the mid-points of the sides of that triangle.",
          },
          answerChecks: [
            { label: { mr: "$x$-निर्देशक", semi: "$x$-coordinate", en: "$x$-coordinate" }, accepted: ["1"] },
            { label: { mr: "$y$-निर्देशक", semi: "$y$-coordinate", en: "$y$-coordinate" }, accepted: ["3"] },
          ],
          solutionSteps: [
            {
              mr: "समजा $\\triangle ABC$ चे शिरोबिंदू $A(x_1, y_1),\\ B(x_2, y_2),\\ C(x_3, y_3)$ असून बाजूंचे मध्यबिंदू $D(-7, 6),\\ E(8, 5),\\ F(2, -2)$ आहेत.",
              semi: "Let $D, E, F$ be midpoints of sides $AB, BC, AC$ of $\\triangle ABC$.",
              en: "Let vertices be $A(x_1, y_1),\\ B(x_2, y_2),\\ C(x_3, y_3)$, and midpoints of $AB, BC, AC$ be $D(-7, 6),\\ E(8, 5),\\ F(2, -2)$.",
            },
            {
              mr: "मध्यबिंदूच्या सूत्रानुसार: $\\dfrac{x_1+x_2}{2} = -7,\\ \\dfrac{x_2+x_3}{2} = 8,\\ \\dfrac{x_1+x_3}{2} = 2$.\nतिन्ही समीकरणांची बेरीज केल्यास: $x_1 + x_2 + x_3 = -7 + 8 + 2 = 3$.",
              semi: "Adding midpoint equations gives $x_1 + x_2 + x_3 = -7 + 8 + 2 = 3$.",
              en: "By midpoint formula: $x_1+x_2 = -14,\\ x_2+x_3 = 16,\\ x_1+x_3 = 4$. Adding all three:\n$$2(x_1 + x_2 + x_3) = 6 \\implies x_1 + x_2 + x_3 = 3$$",
            },
            {
              mr: "तसेच $y$-निर्देशकांसाठी: $y_1 + y_2 + y_3 = 6 + 5 + (-2) = 9$.",
              semi: "Similarly, $y_1 + y_2 + y_3 = 6 + 5 - 2 = 9$.",
              en: "Similarly for $y$-coordinates: $y_1+y_2 = 12,\\ y_2+y_3 = 10,\\ y_1+y_3 = -4 \\implies y_1 + y_2 + y_3 = 9$.",
            },
            {
              mr: "मध्यगा संपात बिंदू $G(x, y)$:\n$$x = \\frac{x_1 + x_2 + x_3}{3} = \\frac{3}{3} = 1, \\qquad y = \\frac{y_1 + y_2 + y_3}{3} = \\frac{9}{3} = 3$$",
              semi: "$$G = \\left(\\frac{3}{3}, \\frac{9}{3}\\right) = (1, 3)$$",
              en: "Therefore, coordinates of centroid $G(x, y)$ are:\n$$x = \\frac{x_1 + x_2 + x_3}{3} = \\frac{3}{3} = 1, \\qquad y = \\frac{y_1 + y_2 + y_3}{3} = \\frac{9}{3} = 3$$",
            },
          ],
          finalAnswer: {
            mr: "त्रिकोणाच्या मध्यगा संपात बिंदूचे निर्देशक **$(1, 3)$** आहेत.",
            semi: "Centroid $= \\mathbf{(1, 3)}$",
            en: "Coordinates of the centroid are **$(1, 3)$**.",
          },
          markingScheme: {
            mr: "मध्यबिंदू समीकरणे: **१½ गुण** • $x_1+x_2+x_3=3$ व $y_1+y_2+y_3=9$: **१½ गुण** • निर्देशक $(1, 3)$: **१ गुण**.",
            semi: "Midpoint eqns: **1½ Marks** • Sums $3, 9$: **1½ Marks** • $(1, 3)$: **1 Mark**.",
            en: "1½ Marks for midpoint equations • 1½ Marks for sums $3$ and $9$ • 1 Mark for centroid $(1, 3)$.",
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
          id: "2022-geo-5-1",
          label: "(i)",
          marks: 3,
          chapterRef: {
            mr: "प्र. २ • पायथागोरसचे त्रिकुट",
            semi: "Ch. 2 • Pythagorean Triplet",
            en: "Ch. 2 • Pythagorean Triplet",
          },
          type: "solve",
          prompt: {
            mr: "जर $a$ व $b$ या नैसर्गिक संख्या असतील आणि $a > b$. जर $(a^2 + b^2)$, $(a^2 - b^2)$ आणि $2ab$ या त्रिकोणाच्या बाजू असतील, तर सिद्ध करा की तो काटकोन त्रिकोण आहे. $a$ व $b$ ला योग्य किमती देऊन दोन पायथागोरसची त्रिकुटे मिळवा.",
            semi: "जर $a > b$ या नैसर्गिक संख्या असतील आणि त्रिकोणाच्या बाजू $(a^2+b^2), (a^2-b^2), 2ab$ असतील, तर तो काटकोन त्रिकोण सिद्ध करा व २ त्रिकुटे लिहा.",
            en: "If $a$ and $b$ are natural numbers and $a > b$. If $(a^2 + b^2),\\ (a^2 - b^2)$ and $2ab$ are the sides of the triangle, then prove that the triangle is right-angled. Find out two Pythagorean triplets by taking suitable values of $a$ and $b$.",
          },
          solutionSteps: [
            {
              mr: "येथे सर्वात मोठी बाजू $(a^2 + b^2)$ आहे.\n$$(a^2 + b^2)^2 = a^4 + 2a^2b^2 + b^4 \\quad \\text{--- (I)}$$",
              semi: "$$(a^2 + b^2)^2 = a^4 + 2a^2b^2 + b^4 \\text{ --- (I)}$$",
              en: "The largest side is $(a^2 + b^2)$:\n$$(a^2 + b^2)^2 = a^4 + 2a^2b^2 + b^4 \\quad \\text{--- (I)}$$",
            },
            {
              mr: "उरलेल्या दोन बाजूंच्या वर्गांची बेरीज:\n$$(a^2 - b^2)^2 + (2ab)^2 = (a^4 - 2a^2b^2 + b^4) + 4a^2b^2 = a^4 + 2a^2b^2 + b^4 \\quad \\text{--- (II)}$$",
              semi: "$$(a^2 - b^2)^2 + (2ab)^2 = a^4 + 2a^2b^2 + b^4 \\text{ --- (II)}$$",
              en: "Sum of squares of the other two sides:\n$$(a^2 - b^2)^2 + (2ab)^2 = (a^4 - 2a^2b^2 + b^4) + 4a^2b^2 = a^4 + 2a^2b^2 + b^4 \\quad \\text{--- (II)}$$",
            },
            {
              mr: "(I) व (II) वरून $(a^2 + b^2)^2 = (a^2 - b^2)^2 + (2ab)^2$, म्हणून पायथागोरसच्या व्यत्यासानुसार तो **काटकोन त्रिकोण आहे**.",
              semi: "By converse of Pythagoras theorem, the triangle is **right-angled**.",
              en: "From (I) and (II), $(a^2 + b^2)^2 = (a^2 - b^2)^2 + (2ab)^2$. By converse of Pythagoras theorem, it is a **right-angled triangle**.",
            },
            {
              mr: "**दोन त्रिकुटे:**\n१) $a = 2,\\ b = 1 \\implies (2^2+1^2,\\ 2^2-1^2,\\ 2(2)(1)) = \\mathbf{(5,\\ 3,\\ 4)}$\n२) $a = 3,\\ b = 2 \\implies (3^2+2^2,\\ 3^2-2^2,\\ 2(3)(2)) = \\mathbf{(13,\\ 5,\\ 12)}$",
              semi: "**Triplets:** $a=2, b=1 \\to (5, 3, 4)$; $a=3, b=2 \\to (13, 5, 12)$.",
              en: "**Two Pythagorean triplets:**\n1) For $a = 2, b = 1$: $(2^2+1^2, 2^2-1^2, 2\\cdot 2\\cdot 1) = \\mathbf{(5, 3, 4)}$\n2) For $a = 3, b = 2$: $(3^2+2^2, 3^2-2^2, 2\\cdot 3\\cdot 2) = \\mathbf{(13, 5, 12)}$",
            },
          ],
          finalAnswer: {
            mr: "काटकोन त्रिकोण सिद्ध • दोन पायथागोरस त्रिकुटे: **$(3, 4, 5)$** व **$(5, 12, 13)$** *(किंवा कोणतीही योग्य २ त्रिकुटे)*",
            semi: "Right-angled proved • Triplets: **$(3, 4, 5)$** and **$(5, 12, 13)$**",
            en: "Proved right-angled • Two triplets: **$(3, 4, 5)$** and **$(5, 12, 13)$**.",
          },
          markingScheme: {
            mr: "दोन्ही बाजूंचे वर्ग समान दाखवणे + व्यत्यास: **२ गुण** • दोन योग्य पायथागोरस त्रिकुटे: **१ गुण**.",
            semi: "Algebraic proof: **2 Marks** • Two triplets: **1 Mark**.",
            en: "2 Marks for algebraic proof & converse • 1 Mark for any two valid Pythagorean triplets.",
          },
        },
        {
          id: "2022-geo-5-2",
          label: "(ii)",
          marks: 3,
          chapterRef: {
            mr: "प्र. ४ • भौमितिक रचना (एककेंद्री वर्तुळे व स्पर्शिका)",
            semi: "Ch. 4 • Concentric Circles & Tangent",
            en: "Ch. 4 • Concentric Circles & Tangent",
          },
          type: "solve",
          prompt: {
            mr: "$3$ सेमी व $5$ सेमी त्रिज्या आणि केंद्र $O$ असलेली दोन एककेंद्री वर्तुळे काढा. मोठ्या वर्तुळावर कोणताही एक $A$ बिंदू घ्या. बिंदू $A$ मधून लहान वर्तुळाला स्पर्शिका काढा. त्या स्पर्शिकाखंडाची लांबी मोजा व लिहा. पायथागोरसच्या प्रमेयाचा उपयोग करून स्पर्शिकाखंडाची लांबी काढा.",
            semi: "$3\\text{ cm}$ व $5\\text{ cm}$ त्रिज्येची केंद्र $O$ असलेली दोन एककेंद्री वर्तुळे काढा. बाह्य वर्तुळावरील $A$ मधून आतील वर्तुळाला स्पर्शिका काढून तिची लांबी मोजा व पायथागोरसने पडताळा घ्या.",
            en: "Construct two concentric circles with centre $O$ with radii $3\\text{ cm}$ and $5\\text{ cm}$. Construct a tangent to a smaller circle from any point $A$ on the larger circle. Measure and write the length of the tangent segment. Calculate the length of the tangent segment using Pythagoras theorem.",
          },
          answerChecks: [
            { label: { mr: "स्पर्शिकाखंडाची लांबी (सेमी)", semi: "Length of tangent (cm)", en: "Tangent length (cm)" }, accepted: ["4", "4 cm", "4 सेमी"] },
          ],
          solutionDiagram: "2022-geo-q5-2-concentric-sol",
          solutionSteps: [
            {
              mr: "१. केंद्र $O$ व त्रिज्या $3$ सेमी आणि $5$ सेमी घेऊन दोन एककेंद्री वर्तुळे काढा. मोठ्या वर्तुळावर बिंदू $A$ घ्या व रेख $OA$ काढा.",
              semi: "1. Draw concentric circles ($r=3, 5\\text{ cm}$) centred at $O$; take point $A$ on the outer circle.",
              en: "1. Construct two concentric circles with centre $O$ and radii $3\\text{ cm}$ and $5\\text{ cm}$. Take point $A$ on the outer circle and join $OA$.",
            },
            {
              mr: "२. रेख $OA$ चा लंबदुभाजक काढून मध्यबिंदू $P$ मिळवा. $P$ केंद्र व $PO$ त्रिज्या घेऊन काढलेला कंस लहान वर्तुळाला $B$ बिंदूत छेदेल. किरण $AB$ ही स्पर्शिका काढा (मोजल्यास $AB = 4$ सेमी).",
              semi: "2. Bisect $OA$ at $P$; draw circle with centre $P$, radius $PO$ meeting inner circle at $B$. Join tangent $AB$ ($4\\text{ cm}$).",
              en: "2. Draw the perpendicular bisector of $OA$ to locate its midpoint $P$. With centre $P$ and radius $PO$, draw arcs cutting the smaller circle at $B$. Join tangent $AB$ (measured $AB = 4\\text{ cm}$).",
            },
            {
              mr: "३. **पायथागोरस प्रमेयाने पडताळा:** त्रिज्या $OB \\perp AB$, म्हणून $\\angle OBA = 90^\\circ$.\n$$AB^2 + OB^2 = OA^2 \\implies AB^2 + 3^2 = 5^2 \\implies AB^2 = 25 - 9 = 16 \\implies AB = 4\\text{ सेमी}$$",
              semi: "3. In right $\\triangle OBA$: $AB = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4\\text{ cm}$.",
              en: "3. By Pythagoras theorem in right $\\triangle OBA$ ($\\angle OBA = 90^\\circ$):\n$$AB^2 = OA^2 - OB^2 = 5^2 - 3^2 = 25 - 9 = 16 \\implies AB = 4\\text{ cm}$$",
            },
          ],
          finalAnswer: {
            mr: "स्पर्शिकाखंडाची लांबी $= \\mathbf{4\\text{ सेमी}}$",
            semi: "Length of tangent segment $= \\mathbf{4\\text{ cm}}$",
            en: "Length of the tangent segment is **$4\\text{ cm}$**.",
          },
          markingScheme: {
            mr: "एककेंद्री वर्तुळे व स्पर्शिका रचना: **१½ गुण** • मोजमाप $4$ सेमी: **½ गुण** • पायथागोरस पडताळा: **१ गुण**.",
            semi: "Construction: **1½ Marks** • Measured $4\\text{ cm}$: **½ Mark** • Pythagoras check: **1 Mark**.",
            en: "1½ Marks for concentric circles & tangent construction • ½ Mark for measured $4\\text{ cm}$ • 1 Mark for Pythagoras calculation.",
          },
        },
      ],
    },
  ],
};
