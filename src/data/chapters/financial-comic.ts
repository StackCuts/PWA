import type { ChapterComicDeck } from "@/lib/comic-types";

export const ALG4_COMIC_DECK: ChapterComicDeck = {
  chapterId: "financial-planning",
  coverBadge: "Sets 4.1–4.4 Lecture",
  title: {
    mr: "कॉमिक लेक्चर: अर्थनियोजन (Financial Planning)",
    semi: "Comic Lecture: Financial Planning (Ch. 4)",
    en: "Comic Lecture: Financial Planning",
  },
  subtitle: {
    mr: "Balbharati पान ८१–११२ • GST, ITC, शेअर्स व म्युच्युअल फंड + 3D जोड",
    semi: "Balbharati pp. 81–112 • GST, ITC, Shares, Brokerage & MF + 3D Bridge",
    en: "Balbharati pp. 81–112 • GST, ITC, Shares & Mutual Funds with Mayur & Sia",
  },
  summaryTitle: {
    mr: "कोणत्या आर्थिक प्रश्नाला कोणती पद्धत व 3D लॅब वापरायची? (Ch. 4)",
    semi: "Method Selector (1-Glance Ch. 4 Cheat Map)",
    en: "Which Formula & 3D Lab to Pick? (Ch. 4)",
  },
  completedLabel: {
    mr: "प्रकरण ४ कॉमिक लेक्चर पूर्ण झाले!",
    semi: "Ch. 4 Comic Lecture Completed!",
    en: "Ch. 4 Comic Lecture Completed!",
  },
  pages: [
    {
      id: "alg4-p1",
      pageNumber: 1,
      topicShort: "4.1 GST Bill",
      bookRef: "pp. 81–87 • Tax Invoice",
      tag: {
        mr: "पान १ • कर बीजक, GSTIN आणि CGST = SGST",
        semi: "Page 1 • Tax Invoice, HSN/SAC & 50–50 GST Split",
        en: "Page 1 • GST Tax Invoice, HSN/SAC & 50–50 Split",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur explaining Tax Invoice and 50-50 CGST/SGST split",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia pointing to GST bill breakdown",
      caption: {
        mr: "संपूर्ण भारतात एकच अप्रत्यक्ष कर — GST! वस्तूंवर HSN कोड आणि सेवांवर SAC कोड असतो (पान ८३–८४). विक्री किमतीवर (करपात्र किंमत) लागणारा GST नेहमी अर्धा केंद्राला (CGST) व अर्धा राज्याला (SGST) जातो.",
        semi: "India uses One Nation, One Tax: GST! Goods carry HSN codes; Services carry SAC codes (pp. 83–84). Inside every state invoice, CGST and SGST are always strictly 50%–50% equal!",
        en: "Goods use HSN codes and services use SAC codes. Inside an intra-state Tax Invoice, CGST always equals SGST (each half of GST).",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "मयूर, बिलावर १५ अंकी GSTIN लिहिलाय — त्याचा अर्थ काय? आणि करपात्र किंमत व एकूण किंमत यात फरक काय?",
            semi: "Look at this 15-character GSTIN on p. 82! And why does the bill show 'Taxable Value' separately from 'Total Invoice Value'?",
            en: "Why does a Tax Invoice show a 15-char GSTIN and separate Taxable Value from Total Value?",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "पहिली २ अक्षरे राज्य (27 = महाराष्ट्र) व पुढची १० तुमचा PAN! ज्यावर कर लागतो ती 'करपात्र किंमत', आणि कर मिळवून जे ग्राहक देतो ती 'एकूण किंमत'!",
            semi: "First 2 digits = State Code (27 = Maharashtra) + 10-char PAN! GST is charged ONLY on Taxable Value (after subtracting discount), NEVER on MRP before discount!",
            en: "First 2 digits mark State (27 = MH) followed by 10-char PAN! Taxable Value is the discounted base price before adding CGST + SGST.",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ८६ उदाहरण १ • आरती गॅस एजन्सी LPG सिलेंडर (करपात्र Rs. 545, GST 5%)",
          semi: "Textbook p. 86 Ex (1) • Splitting 5% GST Into 2.5% CGST & 2.5% SGST",
          en: "Textbook p. 86 Ex (1) • LPG Cylinder Tax Invoice Calculation",
        },
        steps: [
          {
            hint: {
              mr: "GST दर = 5% असल्याने CGST = 2.5% आणि SGST = 2.5% घ्या:",
              semi: "GST = 5% ⇒ split equally into CGST = 2.5% and SGST = 2.5%:",
              en: "Split 5% GST equally (2.5% each) on Taxable Value Rs. 545:",
            },
            latex: String.raw`\text{CGST} = \frac{2.5}{100} \times 545 = 13.625 \approx \text{Rs. } 13.63,\qquad \text{SGST} = \text{Rs. } 13.63`,
          },
          {
            hint: {
              mr: "ग्राहकाने भरलेली एकूण रक्कम = करपात्र किंमत + CGST + SGST:",
              semi: "Total bill paid by customer = Taxable Value + CGST + SGST:",
              en: "Add Taxable Value + CGST + SGST for Total Invoice Amount:",
            },
            latex: String.raw`\text{Total} = 545 + 13.63 + 13.63 = \text{Rs. } 572.26`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: दुकानात सूट (Discount) दिल्यास आधी मूळ किमतीतून सूट वजा करा, मगच उरलेल्या करपात्र किमतीवर GST काढा! (संकीर्ण 4A Q2).",
        semi: "Exam Trap: Whenever a shop gives a discount (PS 4A Q2), subtract discount from printed price FIRST to get Taxable Value, then apply GST!",
        en: "Exam Trap: Always deduct discount first to get Taxable Value, then compute GST on that reduced price!",
      },
      labLink: {
        label: {
          mr: "3D लॅब: 15-अंकी GSTIN, कर स्लॅब व उलट करपात्र लॅब (M1)",
          semi: "3D Lab: 15-Char GSTIN, Slabs & Reverse Tax Peeler (M1)",
          en: "Open 3D Lab: GST Invoice & Practice Set 4.1 (M1)",
        },
        href: "/books/algebra/financial-planning/gst-invoice/",
      },
    },
    {
      id: "alg4-p2",
      pageNumber: 2,
      topicShort: "4.2 ITC Chain",
      bookRef: "pp. 88–92 • Input Tax Credit",
      tag: {
        mr: "पान २ • व्यवसाय साखळी, ITC वजावट व उलटा कर",
        semi: "Page 2 • Trading Chain, ITC Offset & Reverse Taxable",
        en: "Page 2 • Trading Chain, Input Tax Credit (ITC) & Reverse GST",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur explaining Input Tax Credit subtraction",
      cutoutSide: "left",
      caption: {
        mr: "उत्पादकापासून किरकोळ विक्रेत्यापर्यंत एकाच घड्याळावर तीनदा पूर्ण कर का पडत नाही? कारण प्रत्येक व्यापारी खरेदीवेळी भरलेला कर (Input Tax / ITC) विक्रीवेळी जमा केलेल्या करातून (Output Tax) वजा करतो!",
        semi: "Why isn't the same watch taxed three times? Every GSTIN dealer deducts Input Tax paid on purchase (ITC) from Output Tax collected on sale — paying the govt ONLY Output Tax − ITC!",
        en: "To prevent double taxation across a trading chain, dealers pay only Net GST Payable = Output Tax − Input Tax Credit (ITC).",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "एक सुवर्णसूत्र पक्के करा: सरकारला भरायचा कर (Payable GST) = Output Tax − ITC! मग उरलेल्या रकमेचे दोन समान भाग CGST व SGST.",
            semi: "One golden formula: Payable GST = Output Tax (on sale) − ITC (tax paid on purchase). Then divide Payable GST by 2 for CGST & SGST!",
            en: "One rule rules 4.2: Payable GST = Output Tax − ITC, then split half-and-half into Payable CGST & SGST.",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "amber",
          text: {
            mr: "आणि पान ९१ वरचा सर्वात महत्त्वाचा प्रश्न: बिलात GST सह एकूण रक्कम दिली असेल तर करपात्र किंमत थेट x = Total × 100/(100 + r) नेच काढा!",
            semi: "And watch out for p. 91 Reverse GST! When the given figure ALREADY includes 18% GST, find taxable value via ratio 100 : (100 + r), NEVER subtract 18% of total!",
            en: "Never subtract r% directly from Total Price! When GST is included, solve Taxable / Total = 100 / (100 + r)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ९० उदाहरण १ • रोहित (रिटेलर): खरेदी GST Rs. 6500, विक्री GST Rs. 8000",
          semi: "Textbook p. 90 Ex (1) • Output Tax − ITC & Splitting Payable GST",
          en: "Textbook p. 90 Ex (1) • Computing ITC & Payable CGST/SGST",
        },
        steps: [
          {
            hint: {
              mr: "खरेदीवरील Input Tax = ITC = Rs. 6500 आणि विक्रीवरील Output Tax = Rs. 8000:",
              semi: "Input Tax (ITC) = Rs. 6500, Output Tax = Rs. 8000:",
              en: "Subtract ITC from Output Tax:",
            },
            latex: String.raw`\text{GST Payable} = \text{Output Tax} - \text{ITC} = 8000 - 6500 = \text{Rs. } 1500`,
          },
          {
            hint: {
              mr: "देय CGST व SGST प्रत्येकी अर्धा:",
              semi: "Split Payable GST equally into CGST and SGST:",
              en: "Divide by 2 for Payable CGST & SGST:",
            },
            latex: String.raw`\text{Payable CGST} = \text{Payable SGST} = \frac{1500}{2} = \text{Rs. } 750`,
          },
        ],
      },
      mission: {
        badge: {
          mr: "क्विक चेक १ • पान ९१ उलटा GST सापळा!",
          semi: "Quick Check 1 • Balbharati p. 91 Reverse Taxable Trap",
          en: "Quick Check 1 • Recovering Taxable Value From Total Price",
        },
        prompt: {
          mr: "जय केमिकल्सने 18% GST सहित एकूण Rs. 10,000 ला वस्तू विकली. तर मूळ करपात्र किंमत कशी काढाल?",
          semi: "Jay Chemicals sold soap for a TOTAL (GST-included) of Rs. 10,000 at 18% GST (p. 91 Ex 2). How do you find Taxable Value y?",
          en: "If Total Invoice Value (including 18% GST) is Rs. 10,000, what is Taxable Value y?",
        },
        equationLatex: String.raw`\frac{\text{Taxable } y}{10000} = \frac{100}{100 + 18}`,
        options: [
          {
            id: "a",
            label: "10000 − 18% of 10000 = Rs. 8200",
            correct: false,
            feedback: {
              mr: "मोठा सापळा! 18% करपात्र किमतीवर लागला होता, 10,000 वर नाही — म्हणून 8200 चुकते!",
              semi: "Classic trap! 18% was added ON Taxable Value y, NOT taken off 10,000!",
              en: "Trap! 18% applies to the original Taxable Value, never subtract 18% directly from Total Value.",
            },
          },
          {
            id: "b",
            label: "10000 × 100 / 118 = Rs. 8474.58",
            correct: true,
            feedback: {
              mr: "परफेक्ट! करपात्र किंमत Rs. 8474.58 आणि त्यावर 18% GST = Rs. 1525.42 मिळून बरोबर 10,000 होते!",
              semi: "Exact! Taxable = Rs. 8474.58 + 18% GST (Rs. 1525.42) = Rs. 10,000!",
              en: "Spot on! Taxable = Rs. 8474.58 and Output Tax = 10000 − 8474.58 = Rs. 1525.42!",
            },
          },
          {
            id: "c",
            label: "10000 × 118 / 100 = Rs. 11800",
            correct: false,
            feedback: {
              mr: "उलटे झाले! 10,000 मध्ये कर आधीच समाविष्ट आहे, करपात्र किंमत नेहमी कमी असावी.",
              semi: "Backwards! Taxable value must be LESS than the tax-included total Rs. 10,000.",
              en: "Flipped ratio! Taxable Value is always smaller than Total Value.",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: व्यवसाय साखळी, Output−ITC व संकीर्ण 4A (M2)",
          semi: "3D Lab: Trading Conveyor, Output−ITC Piston & PS 4A (M2)",
          en: "Open 3D Lab: Trading Chain, ITC & Problem Set 4A (M2)",
        },
        href: "/books/algebra/financial-planning/trading-chain-itc/",
      },
    },
    {
      id: "alg4-p3",
      pageNumber: 3,
      topicShort: "B2B & IGST",
      bookRef: "pp. 89, 92–96 • B2B / IGST",
      tag: {
        mr: "पान ३ • B2B, B2C, आपसमेळ योजना व आंतरराज्य IGST",
        semi: "Page 3 • B2B vs B2C, Composition Scheme & Interstate IGST",
        en: "Page 3 • B2B/B2C, Composition Scheme & IGST Rules",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia explaining B2B, B2C, Composition Scheme and IGST",
      cutoutSide: "right",
      caption: {
        mr: "पान ८९ आणि ९५–९६ वरचे ४ छोटे नियम १–२ मार्कांच्या प्रश्नांत येतात: GSTIN ते GSTIN व्यवहार = B2B, शेवटचा ग्राहक = B2C, आंतरराज्य व्यापारात CGST/SGST न होता एकच IGST लागतो, आणि आपसमेळ (Composition) व्यापारी ITC घेऊ शकत नाहीत!",
        semi: "Master the 4 high-yield definitions (pp. 89, 95–96): GSTIN↔GSTIN = B2B; GSTIN→Consumer = B2C; Interstate trade uses single IGST (not CGST/SGST); Composition dealers pay fixed small % without Tax Invoice or ITC!",
        en: "Know the four definitions: B2B (two GSTIN holders), B2C (final consumer), Composition Scheme (no ITC / no tax invoice), and Interstate IGST.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि पान ९२ चे सायकल उदाहरण पहा: उत्पादकाने ४००० → घाऊक ४८०० → किरकोळ ५२०० ला विकली (१२% GST). पूर्ण साखळीत सरकारला एकूण कर किती मिळेल?",
            semi: "Check p. 92 Cycle Chain: Maker 4000 → Wholesaler 4800 → Retailer 5200 at 12% GST. Do you know the fastest check for total govt tax?",
            en: "Look at p. 92 Cycle Chain (4000 → 4800 → 5200 at 12% GST): notice a cool sanity-check property!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "प्रत्येक पायरीवर फक्त नफ्यावरचा कर भरला जातो (480 + 96 + 48 = Rs. 624), आणि ती रक्कम शेवटच्या ग्राहकाने भरलेल्या १२% × ५२०० = Rs. 624 इतकीच असते!",
            semi: "Govt receives 480 + 96 + 48 = Rs. 624 across the chain — which equals EXACTLY 12% of the final consumer's Rs. 5200! Zero double tax!",
            en: "Sum of net tax paid by every stage (480 + 96 + 48 = 624) ALWAYS equals final retail GST (12% of 5200 = Rs. 624)!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान ९२ उदाहरण ४ • सायकल साखळी (4000 → 4800 → 5200) @ 12% GST पडताळणी",
          semi: "Textbook p. 92 Ex (4) • Chain Net GST = Final Consumer GST Check",
          en: "Textbook p. 92 Ex (4) • Verifying Chain Taxes Equal Final GST",
        },
        steps: [
          {
            hint: {
              mr: "प्रत्येक टप्प्यावर देय GST = Output Tax − ITC:",
              semi: "Net Payable GST at Maker, Wholesaler & Retailer:",
              en: "Compute Net GST Payable at all 3 stages:",
            },
            latex: String.raw`\text{Maker: } 480,\qquad \text{Wholesaler: } 576 - 480 = 96,\qquad \text{Retailer: } 624 - 576 = 48`,
          },
          {
            hint: {
              mr: "पडताळा: तिन्ही टप्प्यांची बेरीज बरोबर अंतिम किरकोळ GST (624) इतकी येते!",
              semi: "Check: sum of all 3 stages MUST equal Retailer's Output Tax (Rs. 624):",
              en: "Sanity check total tax received by govt:",
            },
            latex: String.raw`480 + 96 + 48 = \text{Rs. } 624 \quad (\text{CGST } 312 + \text{SGST } 312)`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: विक्रेता व खरेदीदार वेगवेगळ्या राज्यांत असतील (उदा. पुणे ते अहमदाबाद) तर फक्त एकच IGST काढा; निम्मे CGST/SGST करू नका!",
        semi: "Exam Trap: Interstate trade (two different states) charges 100% as IGST — never split an interstate bill into CGST & SGST!",
        en: "Exam Trap: Interstate trade uses a single IGST head, NOT separate CGST + SGST!",
      },
    },
    {
      id: "alg4-p4",
      pageNumber: 4,
      topicShort: "4.3 Shares",
      bookRef: "pp. 97–102 • FV vs MV & RoR",
      tag: {
        mr: "पान ४ • शेअर्स: दर्शनी किंमत (FV) विरुद्ध बाजारभाव (MV)",
        semi: "Page 4 • Golden Rule: Invest on MV, Compute Dividend on FV!",
        en: "Page 4 • Shares, Face Value vs Market Value & Dividend",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur holding rule card separating Face Value from Market Value",
      cutoutSide: "left",
      caption: {
        mr: "कंपनी शेअर प्रमाणपत्रावर जी किंमत छापलेली असते ती दर्शनी किंमत (FV), आणि शेअर बाजारात (BSE/NSE) रोज जी किंमत चालते तो बाजारभाव (MV). जर MV > FV तर शेअर अधिमूल्यावर (Premium), आणि MV < FV तर अवमूल्यावर (Discount) असतो!",
        semi: "Every share has a fixed printed Face Value (FV) and a fluctuating stock-market price (MV). MV > FV = Premium; MV = FV = At Par; MV < FV = Discount. Never mix up which value goes into which formula!",
        en: "Invested money depends on Market Value (MV), but company dividend is ALWAYS a percentage of printed Face Value (FV)!",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "चैप्टर ४ मधला सर्वात महत्त्वाचा नियम: आपण पैसे मोजताना MV पाहतो (गुंतवणूक = n × MV), पण कंपनी लाभांश नेहमी FV वरच देते!",
            semi: "Number 1 exam rule for Shares: You BUY at MV (Invested = n × MV), BUT the company pays Dividend ONLY on FV (Dividend = D% × FV)!",
            en: "Golden Rule: Sum Invested = Shares × MV, while Dividend = D% × FV (NEVER D% × MV!).",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "आणि मग आपल्या खऱ्या गुंतवणुकीवर किती टक्के फायदा झाला ते 'परताव्याचा दर' (Rate of Return) सांगतो: (एकूण लाभांश ÷ एकूण गुंतवणूक) × 100!",
            semi: "And your true earning percentage is Rate of Return (RoR) = (Total Dividend ÷ Sum Invested) × 100!",
            en: "Then compare real profitability using Rate of Return = (Dividend Income / Sum Invested) × 100!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १०२ उदाहरण ६ • 50 शेअर्स, FV = Rs. 10, MV = Rs. 25, लाभांश 30%",
          semi: "Textbook p. 102 Ex (6) • Separating MV (Invested) From FV (Dividend)",
          en: "Textbook p. 102 Ex (6) • Sum Invested, Dividend & Rate of Return",
        },
        steps: [
          {
            hint: {
              mr: "१) गुंतवणूक बाजारभावावर (MV = 25), तर लाभांश दर्शनी किमतीवर (FV = 10):",
              semi: "1) Use MV = 25 for Sum Invested, but FV = 10 for Dividend:",
              en: "Compute Sum Invested (via MV) and Dividend (via FV):",
            },
            latex: String.raw`\text{Invested} = 50 \times 25 = \text{Rs. } 1250,\qquad \text{Dividend} = 50 \times \left(\frac{30}{100}\times 10\right) = \text{Rs. } 150`,
          },
          {
            hint: {
              mr: "२) परताव्याचा दर (RoR) एकूण लाभांशाची एकूण गुंतवणुकीशी तुलना करतो:",
              semi: "2) Rate of Return compares Rs. 150 profit against Rs. 1250 invested:",
              en: "Calculate Rate of Return on Sum Invested:",
            },
            latex: String.raw`\text{Rate of Return} = \frac{150}{1250} \times 100 = 12\%`,
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: FV vs MV तुलना व सरावसंच 4.3 सिम्युलेटर (M3)",
          semi: "3D Lab: Dividend-on-FV Laser Lock & Set 4.3 (M3)",
          en: "Open 3D Lab: Shares, Dividend & RoR Simulator (M3)",
        },
        href: "/books/algebra/financial-planning/shares-dividend/",
      },
    },
    {
      id: "alg4-p5",
      pageNumber: 5,
      topicShort: "RoR Compare",
      bookRef: "p. 103 • Best Investment",
      tag: {
        mr: "पान ५ • दोन कंपन्यांची तुलना: जास्त लाभांश नेहमी फायदेशीर नसतो!",
        semi: "Page 5 • Comparing Two Companies via Rate of Return (Set 4.3 Q6)",
        en: "Page 5 • Comparing Investments (Set 4.3 Q6)",
      },
      backdrop: "notebook",
      cutoutImage: "/comics/characters/sia-eureka.webp",
      cutoutAlt: "Sia warning not to judge companies by dividend rate alone",
      cutoutSide: "right",
      caption: {
        mr: "सरावसंच ४.३ प्रश्न ६ मध्ये कंपनी A १६% लाभांश देते (MV = 80) आणि कंपनी B २०% लाभांश देते (MV = 120), दोन्हींची FV समान आहे. फक्त २०% पाहून कंपनी B निवडू नका — आधी परताव्याचा दर (RoR) काढा!",
        semi: "In Set 4.3 Q6 (equal FV), Company A pays 16% dividend at MV = 80, while Company B pays 20% at MV = 120. Never pick blindly on headline dividend % — compare Rate of Return!",
        en: "Higher declared dividend % does NOT always mean higher profit when Market Values differ — compare true Rate of Return (RoR)!",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "जेव्हा दोन्ही कंपन्यांची दर्शनी किंमत (FV) समान असते, तेव्हा सोप्या मानकासाठी FV = Rs. 100 माना — म्हणजे १६% लाभांश = थेट Rs. 16 आणि २०% = Rs. 20!",
            semi: "Smart exam shortcut when both shares have the same FV: assume FV = Rs. 100! Dividend immediately becomes Rs. 16 and Rs. 20!",
            en: "Neat shortcut when FVs are equal: assume FV = Rs. 100 so dividend per share directly equals D%!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "बघूया! कंपनी A मध्ये Rs. 80 ला Rs. 16 मिळतात (20% परतावा), तर कंपनी B मध्ये Rs. 120 ला Rs. 20 (फक्त 16.67%)! म्हणजे स्वस्त MV मुळे कंपनी A अधिक फायदेशीर ठरली!",
            semi: "Look! Company A pays Rs. 16 on MV 80 (20% return!), whereas Company B pays Rs. 20 on MV 120 (only 16.67%) — Company A wins clearly!",
            en: "Company A returns 16/80 = 20%, beating Company B's 20/120 = 16.67%!",
          },
        },
      ],
      mission: {
        badge: {
          mr: "क्विक चेक २ • सरावसंच ४.३ प्रश्न ६",
          semi: "Quick Check 2 • Set 4.3 Q6 Investment Showdown",
          en: "Quick Check 2 • Which Company Gives Better Return?",
        },
        prompt: {
          mr: "दोन्ही कंपन्यांची FV = Rs. 100 मानल्यास, कोणती गुंतवणूक अधिक फायदेशीर आहे?",
          semi: "Taking FV = Rs. 100 for both: Company A (16% div, MV = 80) vs Company B (20% div, MV = 120):",
          en: "Comparing Company A (16%, MV 80) vs Company B (20%, MV 120) with equal FV:",
        },
        equationLatex: String.raw`\text{RoR}_A = \frac{16}{80}\times 100 = 20\% \quad\text{vs}\quad \text{RoR}_B = \frac{20}{120}\times 100 = 16.67\%`,
        options: [
          {
            id: "a",
            label: "Company B (because 20% dividend > 16% dividend)",
            correct: false,
            feedback: {
              mr: "सापळा! २०% लाभांश मिळवण्यासाठी तब्बल Rs. 120 गुंतवावे लागत आहेत — परताव्याचा दर १६.६७% च पडतो!",
              semi: "Trap! Company B costs 50% more to buy (MV 120 vs 80), shrinking your actual return to 16.67%!",
              en: "Wait — B charges MV 120 for Rs. 20 dividend, yielding only 16.67%!",
            },
          },
          {
            id: "b",
            label: "Company A (20% actual RoR > 16.67%)",
            correct: true,
            feedback: {
              mr: "बरोबर! प्रती शेअर गुंतवणुकीनुसार कंपनी A चा परताव्याचा दर 20% > 16.67% जास्त आहे!",
              semi: "Spot on! Comparing Dividend ÷ MV shows Company A returns 20% vs B's 16.67%!",
              en: "Correct! Company A yields 20% RoR versus 16.67% for Company B.",
            },
          },
          {
            id: "c",
            label: "Both give equal profit",
            correct: false,
            feedback: {
              mr: "20% आणि 16.67% समान नाहीत — विभाजन तपासा.",
              semi: "20% and 16.67% aren't equal — always divide Dividend by MV!",
              en: "Not equal: 16/80 = 0.20 whereas 20/120 ≈ 0.1667.",
            },
          },
        ],
      },
    },
    {
      id: "alg4-p6",
      pageNumber: 6,
      topicShort: "4.4 Brokerage",
      bookRef: "pp. 104–106 • Brokerage + 18% GST",
      tag: {
        mr: "पान ६ • शेअर दलाली व दलालीवर 18% GST",
        semi: "Page 6 • Share Contract Note: Buying (+) vs Selling (−)",
        en: "Page 6 • Brokerage on MV & 18% GST on Brokerage",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur pointing out 18% GST applies ONLY on brokerage fee",
      cutoutSide: "left",
      caption: {
        mr: "शेअर्स विकत घेताना किंवा विकताना दलालाला बाजारभावावर (MV) ठराविक % दलाली द्यावी लागते, आणि ही सेवा असल्याने फक्त दलालीच्या रकमेवर 18% GST (9% CGST + 9% SGST) लागतो (पान १०४–१०५)!",
        semi: "Brokerage is ALWAYS calculated on Market Value (MV), and because broking is a service, 18% GST (9% CGST + 9% SGST) is levied ONLY on the brokerage fee — NOT on the whole share value!",
        en: "Brokerage % runs on MV, and 18% GST runs ONLY on the brokerage amount (9% CGST + 9% SGST).",
      },
      bubbles: [
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "blue",
          text: {
            mr: "सर्वात मोठी काळजी: शेअर्स खरेदी (Buy) करताना दलाली + 18% GST बाजारभावात मिळवतात (+), पण विक्री (Sell) करताना दोन्ही रकमा वजा करतात (−)!",
            semi: "Watch Buy vs Sell signs (p. 104)! BUYING adds Brokerage + 18% GST to total cost; SELLING subtracts BOTH Brokerage & 18% GST from your payout!",
            en: "Buy price = Total MV + Brokerage + 18% GST. Sale proceeds = Total MV − Brokerage − 18% GST!",
          },
        },
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "amber",
          text: {
            mr: "आणि 18% GST कसा काढतात? कधीही 100 शेअर्सच्या Rs. 15,000 किमतीवर 18% लावू नका — फक्त Rs. 75 च्या दलालीवर 18% लावायचा असतो (Rs. 13.50)!",
            semi: "Yes! On 100 shares worth Rs. 15,000 with Rs. 75 brokerage (p. 105 Ex 2), 18% GST applies ONLY to Rs. 75 (= Rs. 13.50), NEVER to Rs. 15,000!",
            en: "Always compute 18% GST on the tiny brokerage fee (e.g. Rs. 75 → Rs. 13.50), never on Rs. 15,000!",
          },
        },
      ],
      workedExample: {
        title: {
          mr: "पान १०५ उदाहरण २ • 100 शेअर्स (Buy) @ MV Rs. 150, दलाली 0.5%, GST 18%",
          semi: "Textbook p. 105 Ex (2) • Complete Buy Contract Note Calculation",
          en: "Textbook p. 105 Ex (2) • Buy Contract Note With Brokerage & GST",
        },
        steps: [
          {
            hint: {
              mr: "१) एकूण किंमत = 100 × 150 = Rs. 15,000. त्यावर 0.5% दलाली काढा:",
              semi: "1) Share price = 100 × 150 = Rs. 15,000; Brokerage = 0.5% of 15,000:",
              en: "Compute Share Value & 0.5% Brokerage:",
            },
            latex: String.raw`\text{Brokerage} = \frac{0.5}{100}\times 15000 = \text{Rs. } 75`,
          },
          {
            hint: {
              mr: "२) फक्त Rs. 75 दलालीवर 18% GST (CGST 9% + SGST 9%) काढून खरेदीत मिळवा:",
              semi: "2) Compute 18% GST ON Rs. 75 (9% + 9% = Rs. 6.75 + Rs. 6.75) and ADD:",
              en: "Add Brokerage & 18% GST on Brokerage to Share Value:",
            },
            latex: String.raw`\text{GST} = 0.18 \times 75 = \text{Rs. } 13.50 \implies \text{Total Buy} = 15000 + 75 + 13.50 = \text{Rs. } 15088.50`,
          },
        ],
      },
      examTrap: {
        mr: "परीक्षा सापळा: शेअर्स विकताना (Sell) बरेच विद्यार्थी दलाली व GST जोडून उत्तर वाढवतात! विक्रीनंतर हातात मिळणारी रक्कम नेहमी बाजारभावापेक्षा कमी (MV − Brokerage − GST) असते.",
        semi: "Exam Trap: On a SHARE SALE, net cash received is ALWAYS LESS than MV: subtract BOTH Brokerage AND 18% GST!",
        en: "Exam Trap: Selling always reduces proceeds: Net Received = MV − Brokerage − GST on Brokerage.",
      },
    },
    {
      id: "alg4-p7",
      pageNumber: 7,
      topicShort: "MF & PS 4B",
      bookRef: "pp. 107–112 • NAV, SIP & PS 4B",
      tag: {
        mr: "पान ७ • म्युच्युअल फंड (NAV), SIP व अर्थनियोजन महातक्ता",
        semi: "Page 7 • Mutual Fund Units, SIP & Complete Ch. 4 Cheat Map",
        en: "Page 7 • Mutual Funds (NAV), SIP & Method Selector",
      },
      backdrop: "chalkboard",
      cutoutImage: "/comics/characters/mayur-glasses.webp",
      cutoutAlt: "Mayur celebrating Chapter 4 Financial Planning mastery",
      cutoutSide: "duo",
      secondaryCutoutImage: "/comics/characters/sia-eureka.webp",
      secondaryCutoutAlt: "Sia celebrating Chapter 4 mastery",
      caption: {
        mr: "एखाद्याला एकाच कंपनीची मोठी जोखीम नको असेल तर अनेक लोक मिळून तज्ज्ञांकडे पैसे गुंतवतात — तोच म्युच्युअल फंड (MF)! एका युनिटची किंमत म्हणजे NAV (Net Asset Value) आणि दरमहा नियमित गुंतवणूक म्हणजे SIP (पान १०७–१०८).",
        semi: "Mutual Funds pool savings across many companies under expert fund managers (pp. 107–108): Units = Sum Invested ÷ NAV, while monthly SIPs average out market ups and downs over time!",
        en: "Mutual Funds diversify risk via Units = Sum Invested ÷ NAV, and Systematic Investment Plans (SIPs) discipline monthly saving.",
      },
      bubbles: [
        {
          speaker: "Sia (सिया)",
          align: "right",
          tone: "emerald",
          text: {
            mr: "म्युच्युअल फंडात फक्त दोनच मुख्य सूत्रे: मिळणारी युनिट्स = एकूण गुंतवणूक ÷ एका युनिटचे NAV, आणि जर Exit Load असेल तर विकताना NAV मधून वजा करतात!",
            semi: "MF math stays super clean: Units = Sum Invested ÷ NAV! And always double-check Buying (+) vs Selling (−) brokerage traps in PS 4B!",
            en: "Mutual Fund Units = Sum Invested ÷ NAV! Pair that with clean Buy (+) vs Sell (−) signs to breeze through PS 4B!",
          },
        },
        {
          speaker: "Mayur (मयूर)",
          align: "left",
          tone: "amber",
          text: {
            mr: "कमाल केलंत! अर्थनियोजन संपूर्ण धडा पक्का झाला — आता शेवटचा शेअर-विक्री चेक सोडवा आणि M1–M4 3D लॅब्स व परीक्षा नोट्स पहा!",
            semi: "Ch. 4 complete! Nail the quick Sale check below, then jump straight into any 3D Lab or Ch. 4 Board Exam Notes!",
            en: "Chapter 4 unlocked! Clear the final check below and explore any 3D Lab (M1–M4) or Board Exam Notes!",
          },
        },
      ],
      mission: {
        badge: {
          mr: "अंतिम मिशन • सरावसंच ४.४ प्रश्न २ (शेअर विक्री सापळा)",
          semi: "Final Check • Set 4.4 Q2 Selling Value Check",
          en: "Final Check • Net Amount Received on Share Sale",
        },
        prompt: {
          mr: "बाजारभाव Rs. 1000 चा १ शेअर 0.1% दलाली देऊन विकल्यास (GST न पकडता, Set 4.4 Q2) हातात किती रुपये येतील?",
          semi: "A share of MV = Rs. 1000 is SOLD with 0.1% brokerage (ignoring GST here as in Set 4.4 Q2). How much cash is received?",
          en: "When selling a share at MV = Rs. 1000 paying 0.1% brokerage (Set 4.4 Q2), what is the net amount received?",
        },
        equationLatex: String.raw`\text{Brokerage} = 0.1\% \text{ of } 1000 = \text{Rs. } 1 \implies \text{Sale Proceeds} = \;?`,
        options: [
          {
            id: "a",
            label: "Rs. 1001  (1000 + 1)",
            correct: false,
            feedback: {
              mr: "सापळा! तुम्ही शेअर विकत (Sell) आहात — दलाल स्वतःचे Rs. 1 कापून घेईल, देणार नाही!",
              semi: "Wrong sign! On a SALE, the broker deducts Rs. 1 from Rs. 1000 — never adds it!",
              en: "Opposite sign! Selling deducts brokerage from Rs. 1000, giving less than MV.",
            },
          },
          {
            id: "b",
            label: "Rs. 999  (1000 − 1)",
            correct: true,
            feedback: {
              mr: "एकदम बरोबर! विक्री रक्कम = बाजारभाव − दलाली = 1000 − 1 = Rs. 999 (आणि GST असल्यास तोही वजा होतो!).",
              semi: "Spot on! Selling proceeds = MV − Brokerage = 1000 − 1 = Rs. 999!",
              en: "Exact! Net amount received after sale = 1000 − 1 = Rs. 999.",
            },
          },
          {
            id: "c",
            label: "Rs. 900  (10% instead of 0.1%)",
            correct: false,
            feedback: {
              mr: "टक्केवारी तपासा: 0.1% म्हणजे 0.1/100 × 1000 = फक्त Rs. 1 (Rs. 100 नाही).",
              semi: "Decimal trap! 0.1% of 1000 = (0.1/100) × 1000 = Rs. 1, NOT Rs. 100!",
              en: "Check percent decimal: 0.1% of 1000 equals Rs. 1, not Rs. 100.",
            },
          },
        ],
      },
      labLink: {
        label: {
          mr: "3D लॅब: दलाली, 18% GST, MF NAV, SIP व संकीर्ण 4B (M4)",
          semi: "3D Lab: Buy/Sell Broker Gate, NAV Pool, SIP & PS 4B (M4)",
          en: "Open 3D Lab: Brokerage, Mutual Funds & PS 4B (M4)",
        },
        href: "/books/algebra/financial-planning/brokerage-mf-ps4b/",
      },
    },
  ],
  summaryDecisionRows: [
    {
      situation: {
        mr: "कर बीजक, सूट व CGST = SGST (4.1)",
        semi: "Tax Invoice, Discount first, CGST = SGST (4.1)",
        en: "Tax Invoice, HSN/SAC & CGST = SGST (4.1)",
      },
      method: {
        mr: "करपात्र किंमतीवर GST ÷ 2 → M1 3D",
        semi: "Discount first, split GST 50–50 → M1 3D",
        en: "Split GST equally on Taxable Value → M1",
      },
      href: "/books/algebra/financial-planning/gst-invoice/",
    },
    {
      situation: {
        mr: "व्यवसाय साखळी ITC, उलटा GST व IGST (4.2)",
        semi: "Output−ITC, Reverse 100/(100+r) & IGST (4.2)",
        en: "Trading Chain ITC, Reverse GST & IGST (4.2)",
      },
      method: {
        mr: "Payable = Output − ITC → M2 3D",
        semi: "Payable = Output − ITC • B2B/IGST → M2",
        en: "Deduct ITC & check interstate IGST → M2",
      },
      href: "/books/algebra/financial-planning/trading-chain-itc/",
    },
    {
      situation: {
        mr: "शेअर्स गुंतवणूक (MV), लाभांश (FV) व तुलना (4.3)",
        semi: "Invested on MV, Dividend on FV, RoR Compare (4.3)",
        en: "Shares MV/FV, Dividend & Company RoR (4.3)",
      },
      method: {
        mr: "गुंतवणूक MV वर, लाभांश FV वर → M3 3D",
        semi: "Dividend on FV ÷ MV×100 RoR → M3 3D",
        en: "Compute RoR = (Dividend/Invested)×100 → M3",
      },
      href: "/books/algebra/financial-planning/shares-dividend/",
    },
    {
      situation: {
        mr: "दलालीवर 18% GST व म्युच्युअल फंड NAV/SIP (4.4)",
        semi: "Buy (+) / Sell (−) Brokerage + 18% GST & NAV (4.4)",
        en: "Brokerage + 18% GST & Mutual Fund Units (4.4)",
      },
      method: {
        mr: "Buy (+), Sell (−), Units = गुंतवणूक÷NAV → M4",
        semi: "GST on brokerage only & Units = Sum÷NAV → M4",
        en: "Check Buy/Sell signs & Units = Sum÷NAV → M4",
      },
      href: "/books/algebra/financial-planning/brokerage-mf-ps4b/",
    },
  ],
  nextLinks: [
    {
      label: {
        mr: "M1: GST व कर बीजक 3D",
        semi: "M1: GST Invoice 3D",
        en: "M1: GST & Tax Invoice",
      },
      href: "/books/algebra/financial-planning/gst-invoice/",
      primary: true,
    },
    {
      label: {
        mr: "M2: व्यवसाय साखळी व ITC",
        semi: "M2: Trading Chain & ITC",
        en: "M2: ITC & PS 4A",
      },
      href: "/books/algebra/financial-planning/trading-chain-itc/",
    },
    {
      label: {
        mr: "M3: शेअर्स, लाभांश व RoR",
        semi: "M3: Shares & Dividend",
        en: "M3: Shares & RoR",
      },
      href: "/books/algebra/financial-planning/shares-dividend/",
    },
    {
      label: {
        mr: "M4: दलाली, MF व संकीर्ण 4B",
        semi: "M4: Brokerage, MF & PS 4B",
        en: "M4: Brokerage & MF",
      },
      href: "/books/algebra/financial-planning/brokerage-mf-ps4b/",
    },
  ],
};
