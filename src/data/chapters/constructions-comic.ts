import type { ChapterComicDeck } from "@/lib/comic-types";

export const GEOM4_COMIC_DECK: ChapterComicDeck = {
  chapterId: "constructions",
  coverBadge: "Sets 4.1–4.2 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: भौमितिक रचना (Constructions)",
    semi: "Comic Lecture: Constructions (Ch. 4)",
    en: "Comic Lecture: Geometric Constructions",
  },
  subtitle: {
    mr: "Balbharati पान ९१–९९ • मयूर व सियासोबत संपूर्ण रचना स्टेप्स + 3D",
    semi: "Balbharati pp. 91–99 • Similar Triangles, Circle Tangents & Bisector",
    en: "Balbharati pp. 91–99 • Complete Constructions Guide with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या रचनेला कोणती पद्धत व 3D लॅब वापरायची? (Ch. 4)",
    semi: "Method Selector (1-Glance Ch. 4 Cheat Map)",
    en: "Which Construction Method & 3D Lab to Pick? (Ch. 4)",
  },
  completedLabel: {
    mr: "प्रकरण ४ भौमितिक रचना कॉमिक लेक्चर पूर्ण — आता M1 ते M4 3D लॅब्स उघडा!",
    semi: "Ch. 4 Comic Lecture Completed — Explore M1–M4 3D Labs!",
    en: "Ch. 4 Comic Lecture Completed — Ready for M1–M4 3D Labs!",
  },
  pages: [
    {
      id: "geom4-p1",
      pageNumber: 1,
      topicShort: "No Common Δ",
      bookRef: "pp. 91–92, 96 • Ex 1 & PS 4.1 Q1, Q3",
      tag: {
        mr: "पान १ • एकही शिरोबिंदू सामाईक नसताना समरूप त्रिकोण रचना (4.1)",
        semi: "Page 1 • Distinct Vertices Similar Triangles (Set 4.1 Q1, Q3)",
        en: "Page 1 • Constructing Separate Similar Triangles",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur calculating scaled sides before compass construction",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia keeping angles unchanged in similar triangles",
      caption: {
        mr: "सरावसंच 4.1 सुरू करताना प्रथम 'सामाईक शिरोबिंदू आहे का?' ते पहा! जर △ABC ~ △LMN मध्ये एकही अक्षर सामाईक नसेल, तर आधी गुणोत्तर समीकरणातून दुसऱ्या त्रिकोणाच्या सर्व बाजू (किंवा बाकोबा बाजू + कोन) काढा, मग दोन वेगळे त्रिकोण काढा.",
        semi: "First check on every Set 4.1 question: 'Do both triangle names share a common letter?' Zero common letters (like △ABC ~ △LMN)? Calculate the scaled sides first using ratios, keep corresponding angles EXACTLY equal, and draw two separate triangles!",
        en: "No shared vertex letter (like △ABC ~ △LMN)? Compute all scaled sides first using equal ratios (keeping angles unchanged!), then draw both separate triangles.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, PS 4.1 Q3 मध्ये △RST ~ △XYZ, ∠RST = 40° आणि बाजूंचे गुणोत्तर RS/XY = 3/5 दिले आहे — तर कोन ∠XYZ सुद्धा 5/3 पटीने बदलायचा का?",
            semi: "Look at PS 4.1 Q3: △RST ~ △XYZ with ∠RST = 40° and RS/XY = 3/5. Should we multiply 40° by 5/3 when constructing △XYZ?!",
            en: "When sides scale by 5/3 in PS 4.1 Q3 (∠RST = 40°), should the angle change too?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "नाही सिया! समरूप त्रिकोणांमध्ये फक्त बाजू प्रमाणात वाढतात — संगत कोन नेहमी एकरूप (40° = 40°) राहतात! म्हणून ∠XYZ तंतोतंत 40° च घ्या.",
            semi: "NEVER! In similar triangles, ONLY side lengths scale by 5/3 — corresponding angles stay 100% CONGRUENT (so ∠XYZ = 40° too)!",
            en: "Never scale angles! Corresponding angles in similar triangles are always congruent (∠XYZ stays 40°), while sides scale by 5/3!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ९६ सरावसंच 4.1 Q1 • वेगळे त्रिकोण △ABC ~ △LMN (BC/MN = 5/4)",
          semi: "Textbook PS 4.1 Q1 • Computing Sides of Separate △LMN",
          en: "Textbook PS 4.1 Q1 • Finding All Sides Before Drawing △LMN",
        },
        steps: [
          {
            hint: {
              mr: "△ABC ~ △LMN असल्याने संगत बाजूंचे गुणोत्तर 5 : 4 मांडा (AB = 5.5, BC = 6, CA = 4.5):",
              semi: "Since △ABC ~ △LMN with BC/MN = 5/4, all side pairs share ratio 5/4:",
              en: "Write the corresponding side proportion (5/4):",
            },
            latex: String.raw`\frac{AB}{LM} = \frac{BC}{MN} = \frac{CA}{NL} = \frac{5}{4} \implies \frac{5.5}{LM} = \frac{6}{MN} = \frac{4.5}{NL} = \frac{5}{4}`,
          },
          {
            hint: {
              mr: "प्रत्येक बाजूला 4/5 ने गुणून (× 0.8) लहान △LMN च्या बाजू मिळवा:",
              semi: "Multiply each side of △ABC by 4/5 (= 0.8) to get △LMN sides:",
              en: "Compute LM, MN, and NL:",
            },
            latex: String.raw`LM = 4.4\text{ cm}, \qquad MN = 4.8\text{ cm}, \qquad NL = 3.6\text{ cm}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: पान ९३ ('अधिक माहितीसाठी') प्रमाणे जर एखादी बाजू 11.6/3 cm सारखी मोजता न येणारी असेल, तर रेषेचे ३ समान भाग करा; तसेच मुख्य रचनेपूर्वी बाजूंच्या मापांसह 'कच्ची आकृती' (Rough Figure) नक्की काढा — कच्च्या आकृतीला स्वतंत्र गुण असतात!",
        semi: "Exam Trap: NEVER skip the labelled Rough Figure (कच्ची आकृती) before your main construction — SSC examiners deduct up to 1 full mark if rough sketch with measures or scale arrows is missing!",
        en: "Exam Trap: Always draw a neat Rough Figure with dimensions before constructing, and keep corresponding angles unchanged when scaling sides!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: वेगळे समरूप त्रिकोण व PS 4.1 स्टेप्स",
          semi: "Open M1 3D: Separate Similar Triangles & Q1, Q3",
          en: "Open M1 3D: Similar Triangle Constructions",
        },
        href: "/books/geometry/constructions/similar-triangles/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • सरावसंच 4.1 Q3",
          semi: "Quick Check 1 • PS 4.1 Q3",
          en: "Quick Check 1 • Scaling Sides vs Angles",
        },
        prompt: {
          mr: "△RST ~ △XYZ मध्ये RS = 4.5 cm, ∠RST = 40°, ST = 5.7 cm आणि RS/XY = 3/5 दिले आहे, तर △XYZ मधील XY, YZ व ∠XYZ किती?",
          semi: "△RST ~ △XYZ with RS = 4.5 cm, ∠RST = 40°, ST = 5.7 cm and RS/XY = 3/5 (PS 4.1 Q3). Find XY, YZ & ∠XYZ!",
          en: "△RST ~ △XYZ: RS = 4.5, ∠RST = 40°, ST = 5.7, RS/XY = 3/5. Find XY, YZ & ∠XYZ.",
        },
        equationLatex: String.raw`\frac{4.5}{XY} = \frac{5.7}{YZ} = \frac{3}{5}, \qquad \angle XYZ \cong \angle RST`,
        options: [
          {
            id: "a",
            label: "XY = 7.5 cm, YZ = 9.5 cm, ∠XYZ = 40°",
            correct: true,
            feedback: {
              mr: "एकदम अचूक! 4.5×(5/3) = 7.5 cm, 5.7×(5/3) = 9.5 cm, आणि समरूपतेमुळे कोन ∠XYZ = 40° कायम राहतो!",
              semi: "Spot on! Both sides scale by 5/3 (7.5 cm, 9.5 cm) while ∠XYZ stays strictly 40°!",
              en: "Exact! XY = 7.5 cm, YZ = 9.5 cm, and corresponding angle ∠XYZ = 40°!",
            },
          },
          {
            id: "b",
            label: "XY = 7.5 cm, YZ = 9.5 cm, ∠XYZ = 66.7°",
            correct: false,
            feedback: {
              mr: "सापळ्यात अडकलात! कोन कधीच गुणोत्तराने गुणत नाहीत — समरूप त्रिकोणात संगत कोन तितकेच (40°) राहतात!",
              semi: "Trap! Never multiply angles by 5/3 — similar triangles keep exact angle equality (40°)!",
              en: "Never scale angles! Keep ∠XYZ = 40° untouched.",
            },
          },
          {
            id: "c",
            label: "XY = 2.7 cm, YZ = 3.42 cm, ∠XYZ = 40°",
            correct: false,
            feedback: {
              mr: "उलटे गुणले! RS : XY = 3 : 5 असल्याने XY मोठा (5 भाग, 4.5 × 5/3 = 7.5 cm) असणार!",
              semi: "Inverted ratio! Since RS/XY = 3/5, △XYZ is BIGGER (× 5/3 → 7.5 cm & 9.5 cm).",
              en: "RS/XY = 3/5 makes △XYZ bigger (5 parts vs 3): multiply by 5/3 → 7.5 cm & 9.5 cm.",
            },
          },
        ],
      },
    },
    {
      id: "geom4-p2",
      pageNumber: 2,
      topicShort: "Common Smaller",
      bookRef: "pp. 93–94, 96 • 5:3 Inside & PS 4.1 Q4",
      tag: {
        mr: "पान २ • सामाईक शिरोबिंदू: मूळ त्रिकोणाच्या आत लहान त्रिकोण (5:3 / 7:5)",
        semi: "Page 2 • Common Vertex: Smaller Triangle Inside (5:3 / 7:5)",
        en: "Page 2 • Common Vertex Construction (Smaller Inside)",
      },
      backdrop: "scene",
      sceneImage: "/comics/geom4/constructions-table-scene.webp",
      sceneAlt: "Mayur using compass on divided acute ray for nested similar triangles while Sia draws circle tangents",
      caption: {
        mr: "जेव्हा △PQR ~ △LTR किंवा △AMT ~ △AHE मध्ये एक अक्षर सामाईक असते (R किंवा A), तेव्हा कोणतीही आकडेमोड न करता BPT पद्धतीने थेट रचता येते! सामाईक शिरोबिंदूतून खाली लघुकोन किरण काढून मोठ्या संख्येइतके समान भाग करा.",
        semi: "Share one vertex (like R in △PQR ~ △LTR or A in △AMT ~ △AHE)? ZERO side arithmetic needed! Draw one acute auxiliary ray below the base from the common vertex, mark the MAX ratio number of equal compass arcs, and use parallel lines via BPT!",
        en: "One shared vertex letter? Skip side calculations! Draw an acute ray from the shared vertex, mark MAX(m, n) equal compass arcs, and transfer parallel lines cleanly!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहा सिया — सामाईक किरण नेहमी समोरच्या बाजूच्या 'खालच्या' दिशेला काढायचा असतो (पान ९४ टीप), म्हणजे वरती असलेल्या मूळ त्रिकोणाशी कंस मिसळत नाहीत!",
            semi: "Textbook Tip (p. 94): Always draw your divided ray on the OPPOSITE side of the base from the third vertex so construction arcs never clutter the main triangles!",
            en: "Draw the divided auxiliary ray on the opposite side of the base from the top vertex (p. 94) so arcs stay clean and legible!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि 'कोणत्या भागावरून कोणाला जोडायचे' याचा अचूक नियम: जो त्रिकोण आधी काढलेला आहे (दिलेला त्रिकोण), त्याच्या भागापासून शेवटचा बिंदू जोडायचा, मग दुसऱ्या भागातून समांतर रेषा!",
            semi: "And the golden rule for joining: ALWAYS connect the GIVEN triangle's mark number to its vertex first — then draw the parallel line from the TARGET triangle's mark number!",
            en: "Golden rule: Connect the GIVEN triangle's ratio number to its base endpoint first, then construct a parallel line from the TARGET triangle's ratio number!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ९६ सरावसंच 4.1 Q4 • सामाईक A सह लहान △AHE आत काढणे (AM/AH = 7/5)",
          semi: "Textbook p. 96 PS 4.1 Q4 • Smaller △AHE Inside Bigger △AMT (7 : 5)",
          en: "Textbook p. 96 PS 4.1 Q4 • Dividing Ray into 7 Parts for 7/5 Ratio",
        },
        steps: [
          {
            hint: {
              mr: "AM = 6.3, ∠TAM = 50°, AT = 5.6 चा मूळ △AMT काढा (AM/AH = 7/5 ⇒ △AMT मोठा ७ भाग, △AHE आत लहान ५ भाग):",
              semi: "Construct given △AMT; ray from A has max(7,5) = 7 equal arcs A₁…A₇:",
              en: "Draw given △AMT and mark 7 equal arcs A₁…A₇ on ray below AT:",
            },
            latex: String.raw`\frac{AT}{AE} = \frac{AM}{AH} = \frac{7}{5} \implies \text{Join } A_7\text{ to }T\text{ (given } \triangle AMT\text{ has 7 parts)}`,
          },
          {
            hint: {
              mr: "A₅ वरून A₇T ला समांतर रेषा काढून AT वर E मिळवा, मग E मधून TM ला समांतर रेषा काढून AM वर H मिळवा:",
              semi: "Draw A₅E ∥ A₇T to locate E on AT, then draw EH ∥ TM to locate H on AM:",
              en: "Draw parallel lines at A₅ and E to finish △AHE inside △AMT:",
            },
            latex: String.raw`A_5E \parallel A_7T,\qquad EH \parallel TM \implies \triangle AHE \text{ sits inside } \triangle AMT`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 4.1 Q4 मध्ये 7/5 पाहून अनेक विद्यार्थी 5:7 समजतात आणि △AHE बाहेर काढतात! अक्षरक्रम तपासा — दिलेला AM अंशात (7) व हवा असलेला AH छेदात (5) असल्याने △AHE हा मूळ त्रिकोणाच्या आत (लहान) येईल!",
        semi: "Exam Trap: Don't guess bigger/smaller blindly! Check which triangle belongs to the NUMERATOR vs DENOMINATOR: AM/AH = 7/5 makes given AM = 7 parts and target AH = 5 parts (smaller INSIDE!).",
        en: "Exam Trap: Match numerator & denominator carefully: AM/AH = 7/5 means given △AMT is 7 parts and constructed △AHE is 5 parts (smaller inside)!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: सामाईक शिरोबिंदू (लहान आत vs मोठा बाहेर)",
          semi: "Open M1 3D: Common Vertex Step-by-Step Animator",
          en: "Open M1 3D: Common Vertex Ratio Lab",
        },
        href: "/books/geometry/constructions/similar-triangles/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक २ • संकीर्ण ४ Q1(3)",
          semi: "Quick Check 2 • Problem Set 4 Q1(3)",
          en: "Quick Check 2 • Comparing Triangle Sizes",
        },
        prompt: {
          mr: "जर △ABC ~ △PQR आणि AB / PQ = 7 / 5 असेल, तर खालीलपैकी कोणते विधान सत्य आहे?",
          semi: "If △ABC ~ △PQR and AB / PQ = 7 / 5 (Set 4 Q1(3)), which triangle is bigger?",
          en: "If △ABC ~ △PQR and AB / PQ = 7 / 5, which statement is true?",
        },
        equationLatex: String.raw`\frac{AB}{PQ} = \frac{7}{5} > 1 \implies AB \;?\; PQ`,
        options: [
          {
            id: "a",
            label: "△ABC is bigger (△ABC मोठा आहे)",
            correct: true,
            feedback: {
              mr: "बरोबर! AB ला 7 तर PQ ला 5 प्रमाण असल्याने AB > PQ, म्हणून △ABC मोठा आहे!",
              semi: "Spot on! AB corresponds to 7 while PQ corresponds to 5 ⇒ △ABC is bigger!",
              en: "Exact! Since 7 > 5 and AB matches 7, △ABC is bigger!",
            },
          },
          {
            id: "b",
            label: "△PQR is bigger (△PQR मोठा आहे)",
            correct: false,
            feedback: {
              mr: "उलटे झाले! 7/5 > 1 म्हणजे अंश AB (7) हा छेद PQ (5) पेक्षा मोठा आहे ⇒ △ABC मोठा.",
              semi: "Check numerator vs denominator: 7/5 > 1 means AB (top) > PQ (bottom), so △ABC is bigger!",
              en: "AB/PQ = 7/5 > 1 means numerator triangle △ABC is bigger.",
            },
          },
          {
            id: "c",
            label: "Cannot be decided (ठरवता येत नाही)",
            correct: false,
            feedback: {
              mr: "बाजूंचे गुणोत्तर 7/5 ≠ 1 स्पष्ट दिले आहे — आकार नक्कीच ठरवता येतो (△ABC मोठा)!",
              semi: "The exact scale factor 7/5 clearly compares their sizes: △ABC is larger!",
              en: "Side ratio 7/5 directly determines size: △ABC is larger than △PQR.",
            },
          },
        ],
      },
    },
    {
      id: "geom4-p3",
      pageNumber: 3,
      topicShort: "Common Bigger",
      bookRef: "pp. 94–95, 99 • Ex 3, Bow-Tie & Set 4 Q7, Q8",
      tag: {
        mr: "पान ३ • बाहेर मोठा त्रिकोण (5:7, 6:5), Bow-Tie (आ. 4.6) व संकीर्ण ४",
        semi: "Page 3 • Bigger Triangle Outside (Ex 3, Set 4 Q7–Q8) & Bow-Tie",
        en: "Page 3 • Extending Sides for Larger Similar Triangles",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia tracing extended rays BA' and BC' for 5:7 construction",
      cutoutSide: "right",
      caption: {
        mr: "जेव्हा नवीन त्रिकोण मूळ त्रिकोणापेक्षा मोठा (जसे 5:7, 4:7 किंवा YZ:YQ = 6:5) असतो, तेव्हा मूळ त्रिकोणाच्या दोन्ही बाजू किरणाप्रमाणे पुढे वाढवून ठेवा! मोठ्या संख्येइतके समान भाग करा, आधी मूळ त्रिकोणाच्या संख्येला (जसे 4 किंवा 5) पायाशी जोडा, व शेवटच्या भागातून समांतर रेषा काढा.",
        semi: "Target triangle BIGGER than the given one (5:7, 4:7, or 6:5 in Set 4 Q7–8)? Extend BOTH rays from the common vertex first! Join the SMALLER given-triangle mark to its vertex, then slide parallel out to the LARGER target mark on the extended ray!",
        en: "Constructing a LARGER triangle? Extend the two rays from the common vertex first, join the smaller mark to the given base, and draw parallel out to the larger mark!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान ९४ वरचे 'विचार करूया (आकृती 4.6)' तर भारी आयडिया आहे — एकाच किरणावर पुढे-मागे न घेता सरळ शिरोबिंदू B च्या विरुद्ध बाजूने किरण वाढवून 'Bow-Tie' (बटरफ्लाय) समरूप त्रिकोणही काढता येतो!",
            semi: "Cool textbook variation (p. 94 Fig. 4.6 'Bow-Tie'): you can also extend BA & BC backwards through B to build an inverted similar △A'BC' via vertically opposite + alternate angles!",
            en: "Don't forget Fig. 4.6 (p. 94): flipping rays backwards through B makes an equally valid bow-tie △A'BC'!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "बरोबर! फक्त संकीर्ण ४ प्रश्न ७ (AC/LN = 4/7) मध्ये दिलेला कोणता व काढायचा कोणता ते पहा: △ABC मध्ये B सामाईक व AB, BC दिलेत ⇒ △ABC 4 भाग, △LBN 7 भाग मोठा! एकूण 7 भाग करून B4 ला C शी जोडा व B7 वरून समांतर काढा!",
            semi: "Sharp! Check Set 4 Q7 carefully: △ABC ~ △LBN with common B, AB = 5.1, BC = 4.8, AC/LN = 4/7. Mark 7 equal parts on the ray, join the 4th mark to C (given △ABC = 4 parts), and project parallel from the 7th mark to extended BC for N!",
            en: "In Set 4 Q7 (AC/LN = 4/7), mark 7 arcs on B's auxiliary ray, join B4 to C, then draw parallel from B7 to extended BC to locate N!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ९९ संकीर्ण ४ Q8 • सामाईक Y असलेला मोठा △XYZ बाहेर काढणे (YZ/YQ = 6/5)",
          semi: "Textbook p. 99 Set 4 Q8 • Extending Rays for △XYZ (Ratio 6 : 5)",
          en: "Textbook p. 99 Set 4 Q8 • Constructing Larger △XYZ Outside △PYQ",
        },
        steps: [
          {
            hint: {
              mr: "PY = 6.3, YQ = 7.2, PQ = 5.8 चा △PYQ काढून किरण YP व YQ पुढे वाढवा; खाली किरणावर 6 समान कंस (Y₁…Y₆) करा:",
              semi: "Construct △PYQ, extend rays YP & YQ, and mark max(6,5) = 6 equal arcs Y₁…Y₆:",
              en: "Draw △PYQ, extend both rays from Y, and mark 6 equal arcs:",
            },
            latex: String.raw`\frac{YZ}{YQ} = \frac{6}{5} \implies \text{Join } Y_5\text{ to }Q \text{ (given } \triangle PYQ\text{ has 5 parts)}`,
          },
          {
            hint: {
              mr: "Y₆ मधून Y₅Q ला समांतर रेषा काढून वाढवलेल्या YQ वर Z मिळवा, मग Z मधून QP ला समांतर रेषा काढून X मिळवा:",
              semi: "Draw Y₆Z ∥ Y₅Q to cut extended YQ at Z, then ZX ∥ QP to cut extended YP at X:",
              en: "Project parallel lines at Y₆ and Z to form △XYZ:",
            },
            latex: String.raw`Y_6Z \parallel Y_5Q,\qquad ZX \parallel QP \implies YZ = \frac{6}{5}(7.2) = 8.64\text{ cm}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 4.1 Q2 (PQ/LT = 3/4) व Set 4 Q7, Q8 मध्ये जर पायाचा शेवटचा भाग आधी 7 ला जोडला तर समांतर रेषा आत येईल आणि त्रिकोण लहान बनेल! नियम पक्का ठेवा: पहिल्यांदा नेहमी 'दिलेला त्रिकोण = जोडलेला बिंदू'.",
        semi: "Exam Trap: Connecting the outer mark (7 or 6) to the given vertex C/Q shrinks the triangle instead of enlarging it! ALWAYS join GIVEN-triangle mark (4 or 5) first, and slide outward along the extended base!",
        en: "Exam Trap: Join the GIVEN triangle's mark number to its vertex first — joining the target number backwards shrinks the figure by mistake!",
      },
      labLink: {
        label: {
          mr: "M1 3D लॅब: 5:7, 4:7, 6:5 व Bow-Tie अ‍ॅनिमेशन पहा",
          semi: "Open M1 3D: 5:7 / 6:5 & Bow-Tie Animator",
          en: "Open M1 3D: Larger Similar Triangles",
        },
        href: "/books/geometry/constructions/similar-triangles/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ३ • संकीर्ण ४ Q7",
          semi: "Quick Check 3 • Problem Set 4 Q7",
          en: "Quick Check 3 • Set 4 Q7 Compass Marks",
        },
        prompt: {
          mr: "△ABC ~ △LBN मध्ये AB = 5.1, ∠B = 40°, BC = 4.8 व AC/LN = 4/7 दिले असल्यास, B च्या किरणावर एकूण किती समान भाग कराल व कोणत्या भागाला C शी जोडाल?",
          semi: "In Set 4 Q7 (△ABC ~ △LBN with B common, AC/LN = 4/7), how many arcs do you mark on B's ray, and which mark connects to C?",
          en: "In Set 4 Q7 (AC/LN = 4/7, B common), how many equal arcs are marked on B's ray and which connects to C?",
        },
        equationLatex: String.raw`\frac{BC}{BN} = \frac{AC}{LN} = \frac{4}{7} \implies \text{Max parts} = 7,\quad C\text{ sits at }\;?`,
        options: [
          {
            id: "a",
            label: "7 parts; join B4 to C, parallel from B7",
            correct: true,
            feedback: {
              mr: "अचूक! एकूण 7 समान कंस करायचे, C हा 4 भागावर (B4–C जोडायचे) आणि N साठी B7 मधून समांतर रेषा काढायची!",
              semi: "Spot on! Mark 7 parts total, join B4 to C (given △ABC = 4), and draw parallel from B7 to get N!",
              en: "Exact! Mark 7 arcs, connect B4 to C, then project parallel from B7 to locate N!",
            },
          },
          {
            id: "b",
            label: "7 parts; join B7 to C, parallel from B4",
            correct: false,
            feedback: {
              mr: "असे केल्यास △LBN हा △ABC पेक्षा लहान बनेल! AC/LN = 4/7 मध्ये △LBN (7) मोठा आहे, म्हणून C ला B4 शी जोडा.",
              semi: "That would shrink △LBN inside △ABC! Since △ABC matches 4 and △LBN matches 7, join B4 to C!",
              en: "Joining B7 to C shrinks △LBN! Join B4 (numerator 4) to C, then slide out to B7.",
            },
          },
          {
            id: "c",
            label: "4 parts; join B4 to C only",
            correct: false,
            feedback: {
              mr: "N हा B पासून 7 व्या भागावर आहे, म्हणून किरणावर किमान 7 समान भाग हवेत!",
              semi: "Since BN requires 7 equal parts, you must mark MAX(4, 7) = 7 parts along the ray!",
              en: "You need max(4, 7) = 7 equal parts to locate N cleanly.",
            },
          },
        ],
      },
    },
    {
      id: "geom4-p4",
      pageNumber: 4,
      topicShort: "Tangent: Centre",
      bookRef: "pp. 96, 98–99 • Using Centre, PS 4.2 Q4 & Set 4 Q5",
      tag: {
        mr: "पान ४ • केंद्र वापरून स्पर्शिका रचना व व्यास-जीवा सापळा (4.2 Q1,Q4)",
        semi: "Page 4 • Tangent at Point Using Centre + Parallel Chords Trap",
        en: "Page 4 • Tangent Using Centre & Diameter Chord Trick",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur marking 90 degree perpendicular on extended radius ray CP",
      cutoutSide: "left",
      caption: {
        mr: "केंद्र C वापरून वर्तुळावरील बिंदू P वर स्पर्शिका काढायची तर सर्वप्रथम त्रिज्या CP चा किरण वर्तुळाबाहेर वाढवा (Ray CX)! मग P वर कंपास ठेवून डावीकडे-उजवीकडे समान कंस मारून त्यांचा लंबदुभाजक (90°) काढा — त्रिज्येला बाह्यटोकाशी लंब रेषा हीच स्पर्शिका असते.",
        semi: "Constructing a tangent at point P USING centre C: always extend radius CP outward into a long RAY CX first! Strike two equal arcs on either side of P along ray CX, then bisect them perpendicularly — a line ⊥ radius at its outer endpoint is the exact tangent!",
        en: "To draw a tangent at P using centre C: extend radius CP into ray CX, mark two equidistant arcs around P, and draw their perpendicular bisector!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "मुले कुठे अडकतात माहिती आहे का? फक्त रेख CP वर्तुळाआतच ठेवतात आणि P वर लंब काढायला पुढे रेषाच उरत नाही! नेहमी किरण CX वर्तुळाच्या बराच बाहेर वाढवा.",
            semi: "Top beginner mistake: stopping radius CP right on the circle rim! Extend ray CX nicely OUTSIDE the circle so you can strike equal compass arcs on BOTH sides of P!",
            en: "Always extend ray CP outward past P so your compass can cut equal arcs on both sides of P cleanly!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि PS 4.2 Q4 ची ट्रिक लक्षात ठेवा: त्रिज्या 3.3 cm व जीवा PQ = 6.6 cm दिली आहे — 2 × 3.3 = 6.6 ⇒ जीवा PQ हा 'व्यास' आहे! म्हणून P व Q वरच्या स्पर्शिका एकमेकींना 'समांतर' (Parallel) येतात!",
            semi: "And check PS 4.2 Q4: radius = 3.3 cm & chord PQ = 6.6 cm ⇒ PQ IS THE DIAMETER (2 × 3.3)! That forces the two tangents at P and Q to be strictly PARALLEL (both ⊥ PQ)!",
            en: "Spot PS 4.2 Q4's hidden clue: chord 6.6 cm = 2 × 3.3 cm radius ⇒ PQ is a diameter, so tangents at P and Q come out parallel!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ९८ सरावसंच 4.2 Q4 • त्रिज्या 3.3 cm व जीवा PQ = 6.6 cm च्या टोकांवरील स्पर्शिका",
          semi: "Textbook p. 98 PS 4.2 Q4 • Diameter Chord & Parallel Tangents Observation",
          en: "Textbook p. 98 PS 4.2 Q4 • Why Tangents at P & Q Are Parallel",
        },
        steps: [
          {
            hint: {
              mr: "प्रथम वर्तुळ काढा (त्रिज्या 3.3 cm); व्यास = 2 × 3.3 = 6.6 cm ⇒ केंद्र O मधून PQ काढा:",
              semi: "Recognise chord PQ = 6.6 cm equals 2 × r (diameter!), passing straight through centre:",
              en: "Identify PQ as diameter (2 × 3.3 = 6.6 cm):",
            },
            latex: String.raw`\text{Diameter} = 2r = 2(3.3) = 6.6\text{ cm} = l(PQ) \implies PQ\text{ passes through centre}`,
          },
          {
            hint: {
              mr: "P व Q दोन्ही टोकांवर किरण OP व OQ वाढवून लंब स्पर्शिका (90°) काढा; आंतरकोन 90° + 90° = 180° ⇒ समांतर!",
              semi: "Construct 90° tangents at P & Q along extended line PQ: interior angles 90° + 90° = 180° ⇒ Parallel!",
              en: "Observation: Tangents at P and Q are parallel:",
            },
            latex: String.raw`\angle = 90^\circ \text{ at both } P \text{ and } Q \implies 90^\circ + 90^\circ = 180^\circ \implies l_1 \parallel l_2`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 4.2 Q4 मध्ये स्पर्शिका काढून 'निरीक्षण लिहा' असे विचारलेले असते — सरळ 'दोन्ही स्पर्शिका परस्परांना समांतर आहेत (कारण PQ हा व्यास आहे)' ही ओळ नक्की लिहा! सेटस्क्वेअर वापरून नव्हे तर कंपासच्या कंसांनीच 90° काढा.",
        semi: "Exam Trap: Don't use a protractor/set-square for 90° in Board exams unless constructing a given arc angle like 100° (Set 4 Q5)! Always show compass bisection arcs, and write the 'parallel tangents' observation for Q4.",
        en: "Exam Trap: Always draw 90° with compass arcs (not a protractor!) and explicitly write 'The tangents are parallel' in PS 4.2 Q4!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: केंद्र वापरून स्पर्शिका व PS 4.2 Q1–Q5",
          semi: "Open M2 3D: Centre Tangent & Diameter Q4 Lab",
          en: "Open M2 3D: Tangent on Circle Lab",
        },
        href: "/books/geometry/constructions/tangent-on-circle/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ४ • संकीर्ण ४ Q1(1)",
          semi: "Quick Check 4 • Problem Set 4 Q1(1)",
          en: "Quick Check 4 • Tangents at One Point",
        },
        prompt: {
          mr: "वर्तुळावरील एका विशिष्ट बिंदूतून वर्तुळाला जास्तीत जास्त किती स्पर्शिका काढता येतात?",
          semi: "What is the number of tangents that can be drawn to a circle AT one point ON the circle (Set 4 Q1(1))?",
          en: "How many tangents can be drawn to a circle at a point on the circle?",
        },
        equationLatex: String.raw`P \in \text{Circle},\; l \perp \text{radius } CP \text{ at } P \implies \text{Count} = \;?`,
        options: [
          {
            id: "a",
            label: "1 (एकच)",
            correct: true,
            feedback: {
              mr: "अचूक! त्रिज्या CP च्या बाह्यटोकाशी बिंदू P वर एक व एकच लंब रेषा काढता येते ⇒ फक्त 1 स्पर्शिका!",
              semi: "Spot on! Only ONE perpendicular line can exist through P on radius CP ⇒ exactly 1 tangent!",
              en: "Exact! Only 1 tangent exists at a given point ON the circle (unlike 2 from an exterior point)!",
            },
          },
          {
            id: "b",
            label: "2 (दोन)",
            correct: false,
            feedback: {
              mr: "२ स्पर्शिका या वर्तुळाच्या 'बाह्य' बिंदूतून असतात (Q1(2))! वर्तुळावरील बिंदूतून फक्त 1 स्पर्शिका असते.",
              semi: "Careful! 2 tangents is for an EXTERNAL point (Set 4 Q1(2)) — a point ON the circle has only 1!",
              en: "2 applies to a point OUTSIDE the circle! A point ON the circle has only 1 tangent.",
            },
          },
          {
            id: "c",
            label: "Infinite (असंख्य)",
            correct: false,
            feedback: {
              mr: "वर्तुळाला एकूण असंख्य स्पर्शिका असू शकतात, पण दिलेल्या 'एका बिंदूतून' फक्त 1 स्पर्शिका जाते!",
              semi: "A circle has infinite points (so infinite tangents overall), but AT any ONE point there is strictly 1 tangent!",
              en: "At any single given point on the circle, there is only 1 unique tangent.",
            },
          },
        ],
      },
    },
    {
      id: "geom4-p5",
      pageNumber: 5,
      topicShort: "No Centre",
      bookRef: "pp. 97, 99 • Without Centre & Angle Copy",
      tag: {
        mr: "पान ५ • वर्तुळकेंद्राचा वापर न करता स्पर्शिका (PS 4.2 Q3 & Set 4 Q3)",
        semi: "Page 5 • Tangent Without Using Centre (Alternate Segment)",
        en: "Page 5 • Tangent Without Using Circle Centre",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia demonstrating SSS congruent angle copy without circle centre",
      cutoutSide: "right",
      caption: {
        mr: "जर प्रश्न 'केंद्राचा वापर न करता (Without using centre)' असा आला, तर केंद्रबिंदूला स्पर्शसुद्धा करायचे नाही! जीवा CB व समोरचा अंतर्लिखित कोन ∠BAC काढा, आणि स्पर्शिका-छेदिका कोन प्रमेयाच्या व्यत्यासाने ∠BCD ≅ ∠BAC हा एकरूप कोन नक्कल करा (△MAN ≅ △RCD — SSS).",
        semi: "Never mark or draw to the centre when 'Without using centre' is asked (PS 4.2 Q3, Set 4 Q3)! Instead, draw chord CB, pick opposite point A for inscribed ∠BAC, and compass-copy ∠BCD ≅ ∠BAC at contact point C via SSS congruence (△MAN ≅ △RCD)!",
        en: "When centre cannot be used, pick any chord CB and third point A, then copy inscribed ∠BAC onto point C as ∠BCD ≅ ∠BAC — proving line CD tangent by Converse of Tangent-Secant Theorem!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "कंपासच्या फक्त दोन पायऱ्या लक्षात ठेवा (पान ९७ आ. 4.12): (१) A वर ठेवून कोणतीही सोयीची त्रिज्या घेत कंस MN मारा व त्याच त्रिज्येने C वरून मोठा कंस आर-पर्यंत (R) काढा; (२) मग कंपासमध्ये d(MN) अंतर भरून R वरून D चाप मारा!",
            semi: "Just 2 compass radii needed (p. 97 Fig. 4.12): Radius #1 (any nice gap) cuts M–N at A AND swings arc R from C; Radius #2 measures exact gap d(MN) and cuts D from R!",
            en: "Only 2 compass settings (Fig. 4.12): Swing any convenient radius from A (marking M, N) and repeat from C (marking R); then copy gap MN from R to locate D!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "बरोबर! फक्त एक दक्षता: C वरून मारलेला कंस थोडा लांब वर्तुळाबाहेरपर्यंत काढा म्हणजे बिंदू D स्पष्ट बाहेर किंवा बाजूला मिळतो, आणि सरळ रेषा CD दोन्ही बाजूंनी बाणांसह वाढवता येते!",
            semi: "And remember PS 4.2 Q2 ('Draw circle radius 2.7 cm, tangent at any point'): if 'without centre' is NOT forced, you may use the fast centre ray ⊥ method, though angle-copy works anytime too!",
            en: "Swing the arc from C generously across chord CB toward the outside of the circle so intersection D stands cleanly away from C!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ९७ उदाहरण • △MAN ≅ △RCD (बाबाबा कसोटी) मधून केंद्राशिवाय स्पर्शिका CD",
          semi: "Textbook p. 97 Construction • Why Copying ∠MAN Guarantees Tangent CD",
          en: "Textbook p. 97 Proof Link • SSS Angle Copy + Converse Theorem",
        },
        steps: [
          {
            hint: {
              mr: "केंद्र A व समान त्रिज्या ⇒ AM = CR आणि AN = CD; त्यानंतर कंपास अंतर d(MN) = d(RD) घेतले:",
              semi: "Matching equal compass arcs makes AM = CR, AN = CD, and MN = RD:",
              en: "Compass construction enforces 3 equal side pairs:",
            },
            latex: String.raw`AM = CR,\quad AN = CD,\quad MN = RD \implies \triangle MAN \cong \triangle RCD\;(\text{SSS})`,
          },
          {
            hint: {
              mr: "एकरूप त्रिकोणांचे संगत कोन ∠BAC = ∠BCD; स्पर्शिका-छेदिका व्यत्यासाने रेषा CD हीच स्पर्शिका:",
              semi: "So ∠BAC = ∠BCD; by Converse of Tangent-Secant Angle Theorem, line CD is tangent at C:",
              en: "Equal angles prove line CD is tangent to the circle:",
            },
            latex: String.raw`\angle BCD = \angle BAC = \frac{1}{2}m(\text{arc }BC) \implies \text{line }CD \text{ is tangent at }C`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा (PS 4.2 Q3 / Set 4 Q3): अनेक विद्यार्थी केंद्र काढून वर्तुळ काढतात आणि चुकून त्याच केंद्रातून त्रिज्या जोडून स्पर्शिका काढतात — केंद्राचा उपयोग न करता म्हटले की केंद्रबिंदूला फक्त वर्तुळ काढण्यापुरतेच ठेवा, त्यातून रेषा काढल्यास शून्य मार्क मिळू शकतात!",
        semi: "Exam Trap: In 'Without using centre' questions, do NOT even draw a radius from the centre after drawing the circle! Mark ONLY chord CB + inscribed point A + arcs MN & RD, otherwise examiners mark the method invalid.",
        en: "Exam Trap: Never draw a radius from the centre in 'Without using centre' problems — draw ONLY chord CB, inscribed △ABC, and arcs MN / RD!",
      },
      labLink: {
        label: {
          mr: "M2 3D लॅब: केंद्राशिवाय स्पर्शिका अ‍ॅनिमेशन (PS 4.2 Q3)",
          semi: "Open M2 3D: Without-Centre Angle Copy Animator",
          en: "Open M2 3D: Without-Centre Tangent Lab",
        },
        href: "/books/geometry/constructions/tangent-on-circle/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ५ • पान ९७ रचना नियम",
          semi: "Quick Check 5 • Without-Centre Theorem Basis",
          en: "Quick Check 5 • Alternate Segment Construction",
        },
        prompt: {
          mr: "केंद्राचा वापर न करता बिंदू C वर स्पर्शिका CD काढताना आपण △MAN ≅ △RCD द्वारे ∠BCD ≅ ∠BAC बनवतो — रेषा CD ही स्पर्शिका का ठरते?",
          semi: "After copying ∠BCD ≅ ∠BAC without using the centre (p. 97), which theorem confirms line CD is a tangent?",
          en: "In without-centre tangent construction, making ∠BCD ≅ ∠BAC proves CD is tangent by which theorem?",
        },
        equationLatex: String.raw`\angle BCD \cong \angle BAC = \frac{1}{2}m(\text{arc }BC) \implies \text{line }CD\text{ is tangent}`,
        options: [
          {
            id: "a",
            label: "Converse of Tangent-Secant Angle Theorem (व्यत्यास)",
            correct: true,
            feedback: {
              mr: "अचूक! स्पर्शिका-छेदिका कोन प्रमेयाच्या व्यत्यासानुसार ∠BCD = ½ m(arc BC) असल्यास रेषा CD हीच स्पर्शिका ठरते!",
              semi: "Spot on! Making angle with chord equal to inscribed angle triggers Converse of Tangent-Secant Angle Theorem!",
              en: "Exact! Converse of Tangent-Secant Angle Theorem guarantees line CD is tangent at C!",
            },
          },
          {
            id: "b",
            label: "Tangent ⊥ Radius Theorem (लंब प्रमेय)",
            correct: false,
            feedback: {
              mr: "येथे केंद्रच वापरलेला नाही म्हणून त्रिज्या नाही! ∠BCD ≅ ∠BAC हा स्पर्शिका-छेदिका कोन प्रमेयाचा व्यत्यास वापरतो.",
              semi: "We didn't draw any radius at all! Without centre relies on Converse of Tangent-Secant Angle Theorem.",
              en: "No radius was used! It relies on Converse of Tangent-Secant Angle Theorem.",
            },
          },
          {
            id: "c",
            label: "Cyclic Quadrilateral Theorem (चक्रीय चौकोन)",
            correct: false,
            feedback: {
              mr: "बिंदू D वर्तुळावर नसून बाहेर आहे, त्यामुळे चक्रीय चौकोन लागू होत नाही — स्पर्शिका-छेदिका व्यत्यास योग्य.",
              semi: "Point D lies OUTSIDE the circle on tangent CD, not on the circle — Converse of Tangent-Secant applies.",
              en: "Point D is outside the circle, so Converse of Tangent-Secant Angle Theorem applies.",
            },
          },
        ],
      },
    },
    {
      id: "geom4-p6",
      pageNumber: 6,
      topicShort: "Outer Tangents",
      bookRef: "pp. 98–99 • Bisect OP, Semicircle & Set 4 Q4, Q6",
      tag: {
        mr: "पान ६ • बाह्यबिंदूतून २ स्पर्शिका: OP लंबदुभाजक + अर्धवर्तुळ (4.2 Q6, Q7)",
        semi: "Page 6 • External Point Tangents (OP Bisector + E-F-A Trick)",
        en: "Page 6 • Tangents from an Exterior Point (Set 4.2 & Set 4)",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur bisecting OP perpendicularly at M to find A and B",
      cutoutSide: "left",
      caption: {
        mr: "बाहेरील बिंदू P मधून वर्तुळाला २ स्पर्शिका काढायच्या असतील तर: (१) रेख OP चा अचूक लंबदुभाजक काढून मध्यबिंदू M मिळवा; (२) M केंद्र व OM त्रिज्या घेऊन सहाय्यक वर्तुळ (किंवा कंस) काढा जे मूळ वर्तुळाला A व B मध्ये छेदेल; (३) PA व PB जोडा — अर्धवर्तुळातील ∠OAP = ∠OBP = 90° असल्याने तंतोतंत स्पर्शिका मिळतात!",
        semi: "To draw TWO tangents from exterior point P to circle (O, r): (1) Draw perpendicular bisector of seg OP to locate exact midpoint M; (2) Sweep circle/arcs centred at M with radius OM cutting circle (O) at A and B; (3) Draw lines PA & PB — guaranteed 90° by Semicircle Angle Theorem!",
        en: "Bisect seg OP perpendicularly at M, draw circle/arcs with centre M and radius OM intersecting circle (O) at A and B, then draw tangents PA & PB!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहा सिया, संकीर्ण ४ मधले Q4 व Q6 हे दोन सुपर ट्रिकी प्रश्न आहेत! Q4 मध्ये 'व्यास 6.4 cm व केंद्रापासून अंतर व्यासाइतके (6.4 cm)' म्हटलेय — म्हणजे त्रिज्या 3.2 cm व अंतर 6.4 cm घ्या!",
            semi: "Watch two sneaky wording twists in Problem Set 4: In Q4, 'diameter = 6.4 cm & distance OR = diameter' means radius is HALF (r = 3.2 cm) while OR = 6.4 cm!",
            en: "In Set 4 Q4, diameter 6.4 cm means radius r = 3.2 cm while external distance OR = 6.4 cm!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि Q6 मध्ये (त्रिज्या 3.4 cm, केंद्र E, वर्तुळावरील बिंदू F, E-F-A आणि FA = 4.1 cm): F वर्तुळावर असल्याने बाह्य बिंदू A चे केंद्र E पासूनचे एकूण अंतर EA = 3.4 + 4.1 = 7.5 cm मिळते — 4.1 cm नाही!",
            semi: "AND in Set 4 Q6 ('centre E, r = 3.4 cm, F on circle, E-F-A, FA = 4.1 cm'): FA starts at the RIM F, so full centre distance EA = 3.4 + 4.1 = 7.5 cm (NEVER bisect 4.1 cm!)",
            en: "And in Set 4 Q6, since F lies ON the circle and E-F-A, distance from centre E to exterior point A is EA = EF + FA = 3.4 + 4.1 = 7.5 cm!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ९९ संकीर्ण ४ Q6 • E-F-A वरून एकूण केंद्र-अंतर EA व स्पर्शिका रचना",
          semi: "Textbook p. 99 Set 4 Q6 • Converting Rim Distance FA into Centre Distance EA",
          en: "Textbook p. 99 Set 4 Q6 • Total Distance EA Before Bisection",
        },
        steps: [
          {
            hint: {
              mr: "केंद्र E, त्रिज्या EF = 3.4 cm आणि E–F–A एकरेषीय असून FA = 4.1 cm ⇒ केंद्रापासून अंतर EA जोडा:",
              semi: "Since E–F–A are collinear and F sits on the circle (EF = r = 3.4 cm):",
              en: "Compute total centre-to-exterior distance EA = EF + FA:",
            },
            latex: String.raw`EA = EF + FA = 3.4 + 4.1 = 7.5\text{ cm}`,
          },
          {
            hint: {
              mr: "आता रेख EA (7.5 cm) चा लंबदुभाजक M काढा व त्रिज्या EM = 3.75 cm चे कंस काढून P, Q मिळवा:",
              semi: "Bisect seg EA at midpoint M (EM = 3.75 cm) and sweep arcs cutting (E, 3.4) at P, Q:",
              en: "Locate M via perpendicular bisector of EA, cut (E) at P & Q, join AP & AQ:",
            },
            latex: String.raw`EM = \frac{7.5}{2} = 3.75\text{ cm},\qquad AP = AQ \approx \sqrt{7.5^2 - 3.4^2} \approx 6.7\text{ cm}`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: बाह्य बिंदूची रचना झाल्यावर कधी-कधी मूळ वर्तुळावरचे बिंदू (A व B) न घेता मुले चुकून OP च्या लंबदुभाजकाच्या टोकांनाच स्पर्शिका जोडतात! लक्षात ठेवा: लंबदुभाजक फक्त मध्यबिंदू M देतो — A व B हे 'M केंद्र, OM त्रिज्या' च्या वर्तुळाचे मूळ वर्तुळाशी असलेले छेदनबिंदू असतात!",
        semi: "Exam Trap: Don't connect P to the perpendicular bisector's own top/bottom arc tips! The bisector ONLY gives midpoint M; you MUST place the compass at M (radius OM) to cut circle (O) at tangent points A and B!",
        en: "Exam Trap: Perpendicular bisector only locates midpoint M — you must then swing radius OM from M to cut the given circle at points A & B!",
      },
      labLink: {
        label: {
          mr: "M3 3D लॅब: बाह्यबिंदू स्पर्शिका व E-F-A अ‍ॅनिमेशन (4.2)",
          semi: "Open M3 3D: OP Bisector & External Tangents Lab",
          en: "Open M3 3D: External Tangents Animator",
        },
        href: "/books/geometry/constructions/tangent-from-outside/",
      },
      mission: {
        badge: {
          mr: "क्विक चेक ६ • संकीर्ण ४ Q6",
          semi: "Quick Check 6 • Problem Set 4 Q6",
          en: "Quick Check 6 • Set 4 Q6 Centre Distance",
        },
        prompt: {
          mr: "केंद्र E व त्रिज्या 3.4 cm च्या वर्तुळावर F बिंदू आहे. बिंदू A असा आहे की E–F–A व FA = 4.1 cm, तर A मधून स्पर्शिका काढण्यासाठी आपण कोणत्या लांबीचा लंबदुभाजक काढतो?",
          semi: "Circle (E, r = 3.4 cm) has F on circle, E–F–A, and FA = 4.1 cm (Set 4 Q6). Which segment's length do we bisect to construct tangents from A?",
          en: "Circle with centre E, r = 3.4 cm; F on circle, E-F-A, FA = 4.1 cm. What is length EA to bisect?",
        },
        equationLatex: String.raw`E - F - A \implies EA = EF + FA = \;?`,
        options: [
          {
            id: "a",
            label: "EA = 7.5 cm",
            correct: true,
            feedback: {
              mr: "अचूक! E–F–A असल्याने त्रिज्या EF (3.4) + बाह्य अंतर FA (4.1) = 7.5 cm चा लंबदुभाजक काढावा लागेल!",
              semi: "Spot on! E–F–A adds radius EF (3.4) + outside segment FA (4.1) = 7.5 cm!",
              en: "Exact! EA = EF + FA = 3.4 + 4.1 = 7.5 cm!",
            },
          },
          {
            id: "b",
            label: "4.1 cm",
            correct: false,
            feedback: {
              mr: "4.1 cm हे अंतर परिघावरील F पासून आहे, केंद्र E पासून नाही! नेहमी केंद्र ते बाह्यबिंदू EA = 3.4 + 4.1 = 7.5 cm घ्या.",
              semi: "Trap! 4.1 cm starts at F on the rim — you MUST add radius 3.4 cm to measure from centre E: 7.5 cm!",
              en: "4.1 cm is only FA from the rim! Bisect full segment EA from centre E = 3.4 + 4.1 = 7.5 cm.",
            },
          },
          {
            id: "c",
            label: "6.8 cm",
            correct: false,
            feedback: {
              mr: "6.8 cm हा फक्त व्यास झाला — प्रश्नात FA = 4.1 दिल्याने EA = 3.4 + 4.1 = 7.5 cm.",
              semi: "6.8 cm is 2r (diameter); here FA = 4.1 is given, so EA = 3.4 + 4.1 = 7.5 cm.",
              en: "EA = EF + FA = 3.4 + 4.1 = 7.5 cm.",
            },
          },
        ],
      },
    },
    {
      id: "geom4-p7",
      pageNumber: 7,
      topicShort: "Set 4 & Marks",
      bookRef: "pp. 96–99 • 100° Arc, Q1(2) & Exam Checklist",
      tag: {
        mr: "पान ७ • १००° कंस स्पर्शिका (Set 4 Q5) व पैकीच्या पैकी मार्क्स चेकलिस्ट",
        semi: "Page 7 • Set 4 Q5 (100° Arc Tangents) & Examiner Checklist",
        en: "Page 7 • Problem Set 4 Mastery & Board Scoring Checklist",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur checking 100 degree arc tangents angle at intersection",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia reviewing complete Ch. 4 constructions checklist",
      caption: {
        mr: "संकीर्ण ४ मधील प्रश्न ५ ('केंद्र P घेऊन 100° मापाचा कंस AB काढा व A, B बिंदूंतून स्पर्शिका काढा') हा प्रकरण ३ व ४ ची एकत्र कसोटी पाहतो: प्रथम त्रिज्या PA काढून कोनमापकाने ∠APB = 100° मोजा, मग किरण PA व PB पुढे वाढवून A व B वर लंब स्पर्शिका काढा!",
        semi: "Set 4 Q5 connects Ch. 3 & Ch. 4: draw circle (P), draw radius PA, measure central ∠APB = 100° with a protractor so m(arc AB) = 100°, then extend rays PA & PB and compass-construct 90° tangents at both A and B!",
        en: "Set 4 Q5 blends Ch. 3 & Ch. 4 cleanly: mark central ∠APB = 100° using radius PA + protractor (giving m(arc AB) = 100°), extend both radii, and construct 90° tangents at A & B!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मस्तच! आणि PS 4.2 Q5 ('त्रिज्या 3.4 cm, जीवा MN = 5.7 cm, M व N वरून स्पर्शिका') मध्ये जीवा व्यास नाही (5.7 < 6.8) म्हणून इथे M व N च्या स्पर्शिका वर्तुळाबाहेर छेदतात — दोन्हीसाठी 'किरण PM, PN वाढवून 90° लंब' हीच पद्धत वापरतात!",
            semi: "And look at PS 4.2 Q5 (r = 3.4 cm, chord MN = 5.7 cm): unlike Q4, MN < 6.8 cm so it's NOT a diameter! Still, extend BOTH radii PM & PN outward and construct 90° tangents at M & N (they intersect outside at equal lengths)!",
            en: "And in PS 4.2 Q5 (r = 3.4, chord MN = 5.7 ≠ diameter), extend both radii PM and PN and draw 90° tangents at M and N — they meet externally at equal lengths!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "शेवटचा बोर्ड सल्ला: कंपासची पेन्सिल टोकदार ठेवा, रचनेचे कोणतेही कंस रबरने पुसू नका, प्रत्येक रेषेला व किरणाला बाण (Arrows) द्या, आणि बाह्यबिंदूतून काढलेल्या दोनही स्पर्शिकांची लांबी पट्टीने एकसारखी येते का तपासा!",
            semi: "Final 100% Marks Checklist: sharp compass pencil, NEVER erase construction arcs, put arrowheads on every ray/tangent line, label Rough Figure, and verify PA = PB with your ruler!",
            en: "Final Exam Checklist: never erase construction arcs, always draw arrowheads on tangent lines/rays, add a labelled Rough Figure, and ruler-check PA = PB!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ९९ संकीर्ण ४ Q4 & Q5 • व्यासाच्या अंतरावरील स्पर्शिका लांबी व 100° कंस स्पर्शिका",
          semi: "Textbook p. 99 Set 4 Q4 & Q5 • Tangent Check Formula & 100° Arc",
          en: "Textbook p. 99 Set 4 Q4 & Q5 • Cross-Checking Constructed Lengths",
        },
        steps: [
          {
            hint: {
              mr: "Set 4 Q4 (व्यास = 6.4 cm ⇒ r = 3.2 cm, केंद्र अंतर OR = 6.4 cm): रचलेल्या स्पर्शिकेची अचूक लांबी पट्टीने तपासता यायला:",
              semi: "Set 4 Q4 (d = 6.4 ⇒ r = 3.2 cm, OR = 6.4 cm): verify your drawn tangents equal 3.2√3 cm:",
              en: "Predict exact tangent length for Set 4 Q4:",
            },
            latex: String.raw`RT = \sqrt{6.4^2 - 3.2^2} = 3.2\sqrt{3} \approx 5.5\text{ cm}\quad(\text{check } RT_1 = RT_2)`,
          },
          {
            hint: {
              mr: "Set 4 Q5 (कंस AB = 100° ⇒ केंद्रीय कोन ∠APB = 100°): A व B वरच्या स्पर्शिका T मध्ये भेटल्यास चौकोन PATB मध्ये:",
              semi: "Set 4 Q5: Since ∠PAT = ∠PBT = 90° and ∠APB = 100°, tangents meet at angle:",
              en: "Find intersection angle ∠ATB for Set 4 Q5:",
            },
            latex: String.raw`\angle ATB = 360^\circ - (90^\circ + 90^\circ + 100^\circ) = 80^\circ`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: PS 4.2 Q5 मध्ये M व N वरून स्पर्शिका काढताना विद्यार्थी कधी M व N ला स्पर्श करणाऱ्या बाह्य बिंदूचा लंबदुभाजक शोधतात! नाही — M व N बिंदू दिलेलेच असल्याने थेट 'किरण PM व PN वाढवून M, N वर ९०° लंब' काढायचे आहेत!",
        semi: "Exam Trap: Don't confuse 'Tangents AT two given rim points M & N' (PS 4.2 Q5 / Set 4 Q5 → extend PM, PN & draw 90°) with 'Tangents FROM one outside point P' (bisect OP)!",
        en: "Exam Trap: When points M & N ON the circle are given (PS 4.2 Q5, Set 4 Q5), extend radii PM & PN and draw 90° at M & N — no OP bisector needed!",
      },
      labLink: {
        label: {
          mr: "M4 3D लॅब: संपूर्ण संकीर्ण प्रश्नसंग्रह ४ (Q1–Q8)",
          semi: "Open M4 3D: Complete Problem Set 4 (Q1–Q8)",
          en: "Open M4 3D: Problem Set 4 Archive",
        },
        href: "/books/geometry/constructions/problem-set-4/",
      },
      mission: {
        badge: {
          mr: "फायनल चेक • संकीर्ण ४ Q5 व Q1(2)",
          semi: "Final Check • Set 4 Q5 Angle Check",
          en: "Final Check • Set 4 Q5 (100° Arc Tangents)",
        },
        prompt: {
          mr: "केंद्र P असलेल्या वर्तुळावर m(arc AB) = 100° घेऊन A व B मधून काढलेल्या स्पर्शिका जर बाहेर T बिंदूत भेटत असतील, तर ∠ATB चे माप किती?",
          semi: "In Set 4 Q5, m(arc AB) = 100° with centre P. If tangents constructed at A and B meet at T, what angle ∠ATB should your protractor verify?",
          en: "In Set 4 Q5, m(arc AB) = 100° around centre P. Tangents at A and B meet at T. Find ∠ATB.",
        },
        equationLatex: String.raw`m\angle APB = m(\text{arc }AB) = 100^\circ, \qquad \angle ATB = 360^\circ - 180^\circ - 100^\circ`,
        options: [
          {
            id: "a",
            label: "80°",
            correct: true,
            feedback: {
              mr: "अफलातून! ∠APB = 100° व स्पर्शिकांचे कोन 90° + 90° = 180° ⇒ ∠ATB = 180° − 100° = 80°!",
              semi: "Spot on! Since ∠PAT + ∠PBT = 180°, ∠ATB + ∠APB = 180° ⇒ 180° − 100° = 80°!",
              en: "Exact! ∠ATB = 180° − 100° = 80°!",
            },
          },
          {
            id: "b",
            label: "50°",
            correct: false,
            feedback: {
              mr: "50° हा निम्मा अंतर्लिखित कोन होईल — पण बाहेरील स्पर्शिका कोन नेहमी 180° − केंद्रीय कोन = 80° असतो!",
              semi: "50° is an inscribed angle (half), whereas external tangents supplement central ∠APB: 180° − 100° = 80°!",
              en: "50° would be inscribed on the circle! External tangent angle = 180° − 100° = 80°.",
            },
          },
          {
            id: "c",
            label: "100°",
            correct: false,
            feedback: {
              mr: "100° हा केंद्रावरचा कोन ∠APB आहे; बाहेरील कोन ∠ATB = 180° − 100° = 80°!",
              semi: "100° is central ∠APB; external angle ∠ATB supplements it to 180° ⇒ 80°!",
              en: "100° is central angle ∠APB; ∠ATB = 180° − 100° = 80°.",
            },
          },
        ],
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "दोन्ही समरूप त्रिकोणांत एकही अक्षर सामाईक नाही (4.1 Q1, Q3)",
        semi: "No Common Vertex Letter (△ABC ~ △LMN, 4.1 Q1/Q3)",
        en: "Distinct Vertices Similar Triangles (Set 4.1 Q1, Q3)",
      },
      method: {
        mr: "गुणोत्तराने बाजू काढा (कोन कायम!) व २ वेगळे △ → M1",
        semi: "Scale sides (keep ∠ equal!) & draw 2 separate Δs → M1",
        en: "Calculate scaled sides & draw separate Δs → M1",
      },
      href: "/books/geometry/constructions/similar-triangles/",
    },
    {
      situation: {
        mr: "एक अक्षर सामाईक: लहान आत (7:5) किंवा मोठा बाहेर (5:7, 6:5)",
        semi: "Common Vertex: Smaller Inside (7:5) or Larger Outside (4:7, 6:5)",
        en: "Common Vertex Ratio Constructions (Set 4.1 & Set 4 Q7–8)",
      },
      method: {
        mr: "MAX(m,n) समान भाग; प्रथम 'दिलेला △ = जोड' → M1",
        semi: "Mark MAX(m,n) arcs on bottom ray; join GIVEN first → M1",
        en: "Mark max(m,n) arcs & project parallel sides → M1",
      },
      href: "/books/geometry/constructions/similar-triangles/",
    },
    {
      situation: {
        mr: "वर्तुळावरील बिंदूवर स्पर्शिका (केंद्रासह vs केंद्राशिवाय)",
        semi: "Tangent at Rim Point: Using Centre vs Without Centre (4.2)",
        en: "Tangent at Point on Circle (With / Without Centre)",
      },
      method: {
        mr: "किरण CP वाढवून 90° | केंद्राशिवाय: ∠BCD ≅ ∠BAC → M2",
        semi: "Extend CP for 90° | No centre: SSS copy ∠BAC → M2",
        en: "Extend radius ray (90°) or SSS angle copy → M2",
      },
      href: "/books/geometry/constructions/tangent-on-circle/",
    },
    {
      situation: {
        mr: "बाह्य बिंदूतून २ स्पर्शिका (4.2 Q6–7, Set 4 Q4, Q6 E-F-A)",
        semi: "Tangents from Outside Point (OP Bisector & E-F-A Sum)",
        en: "External Point Tangents & Problem Set 4 (Q1–8)",
      },
      method: {
        mr: "OP लंबदुभाजक M → त्रिज्या OM ने कंस A, B → M3 / M4",
        semi: "Bisect OP at M → sweep OM to cut A, B → M3 / M4",
        en: "OP bisector M + semicircle arcs → M3 & M4",
      },
      href: "/books/geometry/constructions/tangent-from-outside/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: समरूप त्रिकोण रचना (4.1)",
        semi: "M1: Similar Triangles 3D (4.1)",
        en: "M1: Similar Triangles (4.1)",
      },
      href: "/books/geometry/constructions/similar-triangles/",
      primary: true,
    },
    {
      label: {
        mr: "M2: केंद्रासह/शिवाय स्पर्शिका 3D",
        semi: "M2: Tangent on Circle (2 Ways)",
        en: "M2: Tangent on Circle",
      },
      href: "/books/geometry/constructions/tangent-on-circle/",
    },
    {
      label: {
        mr: "M3: बाह्यबिंदू स्पर्शिका (4.2)",
        semi: "M3: External Tangents 3D (4.2)",
        en: "M3: External Tangents",
      },
      href: "/books/geometry/constructions/tangent-from-outside/",
    },
    {
      label: {
        mr: "M4: संकीर्ण ४ (Q1–Q8)",
        semi: "M4: Problem Set 4 (Q1–Q8)",
        en: "M4: Problem Set 4",
      },
      href: "/books/geometry/constructions/problem-set-4/",
    },
  ],
};
