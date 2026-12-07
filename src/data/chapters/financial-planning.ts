import type { LocalizedText } from "@/lib/i18n";

export interface FpConceptStep {
  id: string;
  title: LocalizedText;
  formula: string;
  explanation: LocalizedText;
}

export interface FpQuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface AlgCh4ModuleMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  pagesRef: string;
  href: string;
  isReady: boolean;
}

export type FpM1Mode =
  | "subsumed-funnel"
  | "gstin-scanner"
  | "invoice-stack"
  | "slab-shelf";

export interface FpM1Problem {
  id: string;
  code: string;
  category: "set41" | "examples";
  marks: 2 | 3 | 4;
  presetMode: FpM1Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const ALGEBRA_CH4_STORY_SLIDES: {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  line: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
}[] = [
  {
    id: "alg4-story-1",
    tag: {
      mr: "प्रसंग १ • एक देश, एक कर, एक बाजार (पान ८१–८३)",
      semi: "Scene 1 • One Nation, One Tax & Tax Invoice",
      en: "Scene 1 • GST Introduction & Tax Invoice",
    },
    title: {
      mr: "१ जुलै २०१७ पासून सर्व जुने कर एकत्र येऊन फक्त GST आला!",
      semi: "10+ Pre-2017 Taxes Unified Into One GST = CGST + SGST!",
      en: "Excise, VAT, CST & Service Tax Unified into GST",
    },
    line: {
      mr: "प्रत्येक बिलावर व्यापाऱ्याचा 15-अंकाक्षरी GSTIN, वस्तूंसाठी HSN (तर सेवांसाठी SAC) कोड आणि केंद्र व राज्याचा समान कर (CGST = SGST) असतो.",
      semi: "Every Tax Invoice carries a 15-char GSTIN (State 27 + 10-char PAN + 1Z5), HSN for Goods or SAC for Services, and equal CGST + SGST!",
      en: "GST is split equally between Central Govt (CGST) and State Govt (SGST) across 0%, 5%, 12%, 18%, and 28% slabs.",
    },
    ctaLabel: {
      mr: "M1: GST व कर बीजक (4.1)",
      semi: "Launch M1 Tax Invoice 3D",
      en: "Start M1: GST & Invoice",
    },
    ctaHref: "/books/algebra/financial-planning/gst-invoice/",
  },
  {
    id: "alg4-story-2",
    tag: {
      mr: "प्रसंग २ • व्यवसाय साखळी व ITC वजावट (पान ८८–९६)",
      semi: "Scene 2 • Trading Chain & ITC Tax Offset",
      en: "Scene 2 • B2B/B2C Chain & Input Tax Credit",
    },
    title: {
      mr: "प्रत्येक व्यापारी फक्त आपल्या नफ्यावरच (Output − ITC) कर भरतो!",
      semi: "GST Payable = Output Tax Collected − Input Tax Paid (ITC)!",
      en: "Cascading Eliminated via Input Tax Credit (ITC)",
    },
    line: {
      mr: "उत्पादकापासून ग्राहकापर्यंतच्या B2B व B2C व्यवहारांत आधी भरलेला कर वजा करून उरलेलाच कर सरकारला दिला जातो (अंतिम भार ग्राहकावर).",
      semi: "Across Manufacturer → Wholesaler → Retailer → Consumer, each dealer deducts input tax paid and remits only the net value-added tax.",
      en: "Because dealers claim ITC on purchases, tax-on-tax cascading vanishes across the trading chain.",
    },
    ctaLabel: {
      mr: "M2: साखळी व ITC (4.2)",
      semi: "Launch M2 Chain & ITC",
      en: "Start M2: Chain & ITC",
    },
    ctaHref: "/books/algebra/financial-planning/trading-chain-itc/",
  },
  {
    id: "alg4-story-3",
    tag: {
      mr: "प्रसंग ३ • शेअर्स: दर्शनी किंमत vs बाजारभाव (पान ९८–१०३)",
      semi: "Scene 3 • Shares, Dividend-on-FV & Rate of Return",
      en: "Scene 3 • FV, MV, Dividend & Rate of Return",
    },
    title: {
      mr: "लाभांश नेहमी दर्शनी किमतीवर (FV) मोजतात, बाजारभावावर नाही!",
      semi: "Invested = Shares × MV, But Dividend Always Computes on FV!",
      en: "Sum Invested Uses MV; Dividend Uses Face Value (FV)",
    },
    line: {
      mr: "बाजारभाव MV > FV असल्यास शेअर अधिमूल्यावर (Premium), तर MV < FV असल्यास अवमूल्यावर (Discount) असतो. परताव्याचा दर = (एकूण लाभांश ÷ गुंतवणूक) × 100.",
      semi: "Premium (MV>FV), At Par (MV=FV), Discount (MV<FV). Rate of Return compares total dividend directly against money actually invested.",
      en: "Compare two companies by calculating true Rate of Return (RoR) rather than raw dividend percentage alone.",
    },
    ctaLabel: {
      mr: "M3: शेअर्स व लाभांश (4.3)",
      semi: "Launch M3 Shares 3D",
      en: "Start M3: Shares & RoR",
    },
    ctaHref: "/books/algebra/financial-planning/shares-dividend/",
  },
  {
    id: "alg4-story-4",
    tag: {
      mr: "प्रसंग ४ • दलाली, म्युच्युअल फंड व SIP (पान १०३–११२)",
      semi: "Scene 4 • Brokerage (+18% GST), NAV & SIP",
      en: "Scene 4 • Share Trading, Mutual Funds & SIP",
    },
    title: {
      mr: "दलाली बाजारभावावर व त्यावर 18% GST; तर SIP ने जोखीम घटते!",
      semi: "Buy Adds Brokerage+GST; Sell Subtracts! SIP Smooths Market Swings!",
      en: "Brokerage, 18% Tax on Services, Mutual Fund NAV & SIP",
    },
    line: {
      mr: "म्युच्युअल फंडात एका युनिटची किंमत म्हणजे NAV = एकूण निधी ÷ युनिट्स. दरमहा ठराविक SIP गुंतवणूक दीर्घकाळात बाजारातील चढ-उतारापासून संरक्षण देते.",
      semi: "Mutual Fund Units = Sum Invested ÷ NAV. Monthly Systematic Investment Plans (SIP) build disciplined wealth over 3–15 years.",
      en: "Understand Demat/Trading accounts, 18% GST on brokerage, Mutual Fund NAV, and SIP wealth building.",
    },
    ctaLabel: {
      mr: "M4: दलाली, MF व संकीर्ण 4B",
      semi: "Launch M4 Brokerage & MF",
      en: "Start M4: Brokerage & MF",
    },
    ctaHref: "/books/algebra/financial-planning/brokerage-mf-ps4b/",
  },
];

export const ALGEBRA_CH4_MODULES: AlgCh4ModuleMeta[] = [
  {
    id: "gst-invoice",
    number: 1,
    title: {
      mr: "GST परिचय, GSTIN व कर बीजक",
      semi: "GST Basics, GSTIN & Tax Invoice",
      en: "GST Intro, GSTIN & Tax Invoice",
    },
    subtitle: {
      mr: "10 जुने कर → GST, HSN/SAC, कर स्लॅब व सरावसंच 4.1 (Q1–Q7)",
      semi: "Funnel, 15-Char GSTIN, Reverse Tax Peeler & Set 4.1",
      en: "Tax Slabs, Reverse GST & All Practice Set 4.1 Solutions",
    },
    pagesRef: "Pages 81–87 • Set 4.1",
    href: "/books/algebra/financial-planning/gst-invoice/",
    isReady: true,
  },
  {
    id: "trading-chain-itc",
    number: 2,
    title: {
      mr: "व्यवसाय साखळी, ITC व संकीर्ण 4A",
      semi: "Trading Chain, ITC, IGST & PS 4A",
      en: "Trading Chain, ITC & Problem Set 4A",
    },
    subtitle: {
      mr: "B2B/B2C, इनपुट टॅक्स क्रेडिट, आपसमेळ योजना, सरावसंच 4.2 व 4A",
      semi: "Watch Conveyor, Output − ITC Piston, IGST & PS 4A",
      en: "B2B/B2C, ITC, Composition, IGST & All Set 4.2 / PS 4A",
    },
    pagesRef: "Pages 87–96, 109–111 • Set 4.2 & 4A",
    href: "/books/algebra/financial-planning/trading-chain-itc/",
    isReady: true,
  },
  {
    id: "shares-dividend",
    number: 3,
    title: {
      mr: "शेअर्स, लाभांश व परताव्याचा दर",
      semi: "Shares (FV vs MV), Dividend & RoR",
      en: "Shares, Dividend & Rate of Return",
    },
    subtitle: {
      mr: "BSE/NSE, प्रीमियम/अवमूल्य, FV वर लाभांश व सरावसंच 4.3",
      semi: "Dividend-on-FV Laser Lock, Portfolio & Set 4.3",
      en: "BSE/NSE, FV vs MV, Dividend & All Set 4.3 Solutions",
    },
    pagesRef: "Pages 97–103 • Set 4.3",
    href: "/books/algebra/financial-planning/shares-dividend/",
    isReady: true,
  },
  {
    id: "brokerage-mf-ps4b",
    number: 4,
    title: {
      mr: "दलाली, म्युच्युअल फंड, SIP व संकीर्ण 4B",
      semi: "Brokerage, MF, SIP & PS 4B",
      en: "Brokerage, Mutual Funds, SIP & PS 4B",
    },
    subtitle: {
      mr: "दलालीवरील 18% GST, NAV युनिट्स, SIP व संकीर्ण 4B (4.4–4B)",
      semi: "Buy/Sell Broker Gate, NAV Pool, SIP Wave & PS 4B",
      en: "18% Tax on Brokerage, MF NAV, SIP & All Set 4.4 / PS 4B",
    },
    pagesRef: "Pages 103–112 • Set 4.4 & 4B",
    href: "/books/algebra/financial-planning/brokerage-mf-ps4b/",
    isReady: true,
  },
];

export const FP_M1_CONCEPTS: (FpConceptStep & { linkedMode: FpM1Mode })[] = [
  {
    id: "fp-m1-c1",
    linkedMode: "subsumed-funnel",
    title: {
      mr: "१. ‘एक देश, एक कर, एक बाजार’ — GST प्रणाली (पान ८१)",
      semi: "1. ‘One Nation, One Tax, One Market’ (1 July 2017)",
      en: "1. Introduction to Goods & Services Tax (GST)",
    },
    formula:
      "\\begin{gathered} \\text{Excise + VAT + Service + CST + \\dots} \\\\ \\implies \\text{Unified GST (1 July 2017)} \\\\ \\text{GST Rate} = \\text{CGST Rate} + \\text{SGST Rate} \\end{gathered}",
    explanation: {
      mr: "१ जुलै २०१७ पूर्वी राज्यागणिक Excise, VAT, Custom, Octroi, Entertainment, Service Tax असे अनेक कर होते. ते सर्व रद्द करून वस्तू व सेवांच्या खरेदी-विक्रीवर ‘GST’ ही एकच करप्रणाली लागू झाली. प्रत्येक व्यवहारात CGST (केंद्र) = SGST (राज्य) समान असतो (केंद्रशासित प्रदेशांत SGST ऐवजी UTGST).",
      semi: "Since 1 July 2017, 10+ fragmented indirect taxes merged into GST! Inside any state, tax splits strictly 50–50 into CGST (Central Govt) and SGST (State Govt; UTGST in Union Territories). Slide Unify % above!",
      en: "GST unified state and central indirect taxes under one national regime, splitting equally into CGST and SGST/UTGST.",
    },
  },
  {
    id: "fp-m1-c2",
    linkedMode: "gstin-scanner",
    title: {
      mr: "२. कर बीजकातील १५-अंकाक्षरी GSTIN व HSN/SAC कोड (पान ८२–८४)",
      semi: "2. 15-Char GSTIN Barcode + HSN (Goods) vs SAC (Services)",
      en: "2. 15-Digit GSTIN Structure & HSN / SAC Codes",
    },
    formula:
      "\\begin{gathered} \\underbrace{27}_{\\text{State}}\\ \\underbrace{\\text{ABCDE1234H}}_{\\text{10-char PAN}}\\ \\underbrace{1}_{\\text{Reg}}\\ \\underbrace{Z}_{\\text{Def}}\\ \\underbrace{5}_{\\text{Check}} \\\\ \\text{Goods} \\to \\text{HSN} \\quad | \\quad \\text{Services} \\to \\text{SAC} \\end{gathered}",
    explanation: {
      mr: "मागील वर्षात उलाढाल ₹20 लाखापेक्षा जास्त असल्यास GSTIN बंधनकारक असतो. या 15 अंकाक्षरांत पहिले 2 अंक राज्य संकेतांक (महाराष्ट्र = 27), पुढील 10 अंकाक्षरे PAN, नंतर नोंदणी (1), Z व शेवटी तपासणी अंक/अक्षर (Checksum, उदा. 5 किंवा A) असतो. वस्तूंना HSN तर सेवांना SAC कोड देतात.",
      semi: "Mandatory for dealers above ₹20 lakh turnover: 27 (Maharashtra) + 10-char firm PAN + 1 (registration) + Z (default) + Checksum digit/letter (e.g., 5 or A). Goods bills use HSN codes; service bills use SAC codes!",
      en: "GSTIN embeds the 2-digit state code (27 = Maharashtra), 10-character PAN, registration count, Z default, and a checksum digit or letter.",
    },
  },
  {
    id: "fp-m1-c3",
    linkedMode: "invoice-stack",
    title: {
      mr: "३. करपात्र किंमत, सूट व करासह एकूण किंमत (पान ८६–८७)",
      semi: "3. Discount First → Taxable Value; Reverse Tax Peeler 100/(100+r)",
      en: "3. Discount Before GST & Reverse Taxable Value Formula",
    },
    formula:
      "\\begin{gathered} \\text{Taxable} = \\text{Printed} - \\text{Discount} \\\\ \\text{Invoice} = \\text{Taxable} + \\text{GST} \\\\ \\frac{\\text{Taxable Value}}{\\text{Total Value}} = \\frac{100}{100 + r} \\end{gathered}",
    explanation: {
      mr: "लक्षात ठेवा: (१) सूट दिल्यास आधी छापील किमतीतून सूट वजा करून ‘करपात्र किंमत’ काढतात व त्यावरच GST लावतात. (२) जर बिलाची एकूण (करासह) किंमत दिली असेल (उदा. Toy Car ₹1770, AC ₹51,200), तर सरळ r% वजा करू नका — तर x / Total = 100 / (100 + r) या गुणोत्तराने करपात्र किंमत काढा!",
      semi: "Two golden exam rules: (1) Always subtract Discount FIRST to get Taxable Value, then add GST! (2) When total price WITH GST is given (like Toy Car ₹1770 @18%), never subtract 18% of 1770 — use Taxable / Total = 100 / (100 + r)!",
      en: "Discount always applies before GST. When extracting taxable value from an inclusive invoice price, multiply by 100/(100 + GST%).",
    },
  },
  {
    id: "fp-m1-c4",
    linkedMode: "slab-shelf",
    title: {
      mr: "४. GST चे ५ दर स्लॅब व कक्षेबाहेरील वस्तू (पान ८४–८५)",
      semi: "4. Five Official GST Slabs (0%, 5%, 12%, 18%, 28%) & Exclusions",
      en: "4. Official GST Rate Slabs & Excluded Items",
    },
    formula:
      "\\begin{gathered} 0\\%\\ (\\text{Zero}) \\to 5\\%\\ (\\text{Low}) \\to 12\\%\\ (\\text{Std I}) \\\\ 18\\%\\ (\\text{Most}) \\to 28\\%\\ (\\text{Luxury}) \\end{gathered}",
    explanation: {
      mr: "अन्नधान्य, फळे, दूध, मीठ, शिक्षण-आरोग्य यांवर 0%; LPG सिलिंडर, चहा, रेल्वे/बस वर 5%; लोणी, तूप, मोबाईल वर 12%; संगणक, कुरिअर, ब्रोकरेज वर 18% (सर्वाधिक वस्तू); तर AC, वॉशिंग मशीन, कार, ५-स्टार हॉटेल वर 28% GST असतो. वीज, पेट्रोल व डीझेल GST च्या कक्षेत नाहीत!",
      semi: "Slide through all 5 supermarket shelves above! Remember: most electronics/services fall in 18% (9%+9%), daily essentials in 0%–5%, luxury AC/washing machines in 28%, while Electricity, Petrol & Diesel are outside GST!",
      en: "Essential food stays at 0%, daily fuels/transport at 5%, consumer goods at 12%–18%, luxury at 28%; electricity, petrol and diesel are outside GST.",
    },
  },
];

export const FP_M1_PROBLEMS: FpM1Problem[] = [
  // ── Practice Set 4.1 (Page 87, Q1–Q7) ──
  {
    id: "ps41-q1-q2",
    code: "4.1 • Q1 & Q2",
    category: "set41",
    marks: 2,
    presetMode: "slab-shelf",
    prompt: {
      mr: "सरावसंच 4.1 प्रश्न 1 व 2: (1) ‘पावन मेडिकल्स’ मधील काही औषधांवर GST दर 12% असल्यास CGST व SGST दर किती? (2) एका वस्तूवरील CGST दर 9% असल्यास SGST व GST दर किती?",
      semi: "Set 4.1 Q1 & Q2: (1) Pawan Medical medicines GST 12% ⇒ CGST & SGST rates; (2) CGST 9% ⇒ SGST & GST rates.",
      en: "Practice Set 4.1 Q1 & Q2: Splitting GST & Reconstructing GST from CGST.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q1: GST} = 12\\% \\\\ \\implies \\text{CGST}=?,\\ \\text{SGST}=? \\\\ \\text{Q2: CGST} = 9\\% \\\\ \\implies \\text{SGST}=?,\\ \\text{GST}=? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q1: केंद्राचा कर (CGST) व राज्याचा कर (SGST) नेहमी समान म्हणजेच एकूण GST च्या निम्मे असतात.",
          semi: "Q1: CGST and SGST are always equal halves of GST (12% ÷ 2 = 6% each).",
          en: "Q1: Divide GST rate by 2 to get CGST and SGST.",
        },
        latex:
          "\\begin{gathered} \\text{Q1: } \\text{CGST} = \\text{SGST} = \\frac{12\\%}{2} = 6\\% \\end{gathered}",
      },
      {
        hint: {
          mr: "Q2: CGST = SGST = 9%. म्हणून एकूण GST = CGST + SGST = 9% + 9% = 18%.",
          semi: "Q2: Since SGST = CGST = 9%, total GST = 9% + 9% = 18%.",
          en: "Q2: SGST = 9% and total GST = 18%.",
        },
        latex:
          "\\begin{gathered} \\text{Q2: } \\text{SGST} = 9\\% \\\\ \\text{GST} = 9\\% + 9\\% = 18\\% \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q1: CGST} = 6\\%,\\ \\text{SGST} = 6\\% \\\\ \\text{Q2: SGST} = 9\\%,\\ \\text{GST} = 18\\% \\end{gathered}",
  },
  {
    id: "ps41-q3-q4",
    code: "4.1 • Q3 & Q4",
    category: "set41",
    marks: 3,
    presetMode: "invoice-stack",
    prompt: {
      mr: "सरावसंच 4.1 प्रश्न 3 व 4: (3) ‘मे. रियल पेंट’ने प्रत्येकी ₹2,800 करपात्र किमतीचे 2 डबे लस्टर पेंट विकले (GST 28%) तर CGST व SGST काढा. (4) रिस्टवॉच बेल्ट करपात्र ₹586, GST 18% तर ग्राहकास किंमत किती?",
      semi: "Set 4.1 Q3 & Q4: (3) Real Paint sold 2 tins @ ₹2,800 each (28% GST) ⇒ CGST & SGST; (4) Watch belt ₹586 + 18% GST.",
      en: "Practice Set 4.1 Q3 & Q4: Multi-unit Paint Tax & Wrist Watch Belt Price.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q3: } 2\\text{ tins}\\times\\text{Rs.\\ }2800,\\ \\text{GST}=28\\% \\\\ \\text{Q4: Taxable}=\\text{Rs.\\ }586,\\ \\text{GST}=18\\% \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q3: लक्षात ठेवा — 2 डबे आहेत! म्हणून एकूण करपात्र किंमत = 2 × 2800 = ₹5,600. 28% GST चे निम्मे म्हणजे CGST = SGST = 14%.",
          semi: "Q3 Trap: Watch out for 2 tins! Total taxable value = 2 × 2800 = ₹5,600. CGST = SGST = 14%.",
          en: "Q3: Compute total taxable value for 2 tins first (₹5,600), then apply 14% each.",
        },
        latex:
          "\\begin{gathered} \\text{Taxable} = 2\\times 2800 = \\text{Rs.\\ }5600 \\\\ \\text{CGST} = \\frac{14}{100}\\times 5600 = \\text{Rs.\\ }784 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q3: म्हणून SGST = ₹784. आता Q4 (बेल्ट): 18% दराने GST = (18/100) × 586 = ₹105.48.",
          semi: "Q3: SGST = ₹784 also. For Q4 Belt: 18% of 586 = ₹105.48 GST.",
          en: "Q3 gives SGST = ₹784. Q4 calculates 18% GST on ₹586.",
        },
        latex:
          "\\begin{gathered} \\text{Q4 GST} = \\frac{18}{100}\\times 586 = \\text{Rs.\\ }105.48 \\\\ \\text{Price} = 586 + 105.48 = \\text{Rs.\\ }691.48 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q3: CGST = SGST = Rs.\\ }784 \\\\ \\text{Q4: Customer Price = Rs.\\ }691.48 \\end{gathered}",
  },
  {
    id: "ps41-q5-toy",
    code: "4.1 • Q5",
    category: "set41",
    marks: 3,
    presetMode: "invoice-stack",
    prompt: {
      mr: "सरावसंच 4.1 प्रश्न 5: खेळण्यातील एका रिमोट कंट्रोल कारची GST करासह एकूण किंमत ₹1,770 आहे (GST दर 18%). तर त्या कारची करपात्र किंमत, CGST व SGST काढा.",
      semi: "Set 4.1 Q5: Remote-controlled toy car costs ₹1,770 WITH 18% GST. Find taxable value, CGST & SGST.",
      en: "Practice Set 4.1 Q5: Reverse GST Calculation on ₹1,770 Toy Car.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Total (with 18\\% GST)} = \\text{Rs.\\ }1770 \\\\ \\text{Taxable} = x,\\ \\text{CGST}=?,\\ \\text{SGST}=? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "करपात्र किंमत x मानू. 18% GST मुळे ₹100 करपात्र किमतीची करासह किंमत ₹118 होते. गुणोत्तर x / 1770 = 100 / 118 वापरा.",
          semi: "Let taxable value = x. Because GST is 18%, ₹100 becomes ₹118 with GST! Set ratio x / 1770 = 100 / 118.",
          en: "Set up constant ratio: Taxable / Total = 100 / 118.",
        },
        latex:
          "\\begin{gathered} \\frac{x}{1770} = \\frac{100}{118} \\\\ x = \\frac{1770\\times 100}{118} = 15\\times 100 = 1500 \\end{gathered}",
      },
      {
        hint: {
          mr: "करपात्र किंमत = ₹1,500. म्हणून एकूण GST = 1770 − 1500 = ₹270 ⇒ CGST = SGST = 270 ÷ 2 = ₹135.",
          semi: "Taxable = ₹1,500 ⇒ Total GST = 1770 − 1500 = ₹270 ⇒ CGST = SGST = ₹135!",
          en: "Total GST is ₹270, split into ₹135 CGST and ₹135 SGST.",
        },
        latex:
          "\\begin{gathered} \\text{Total GST} = 1770 - 1500 = 270 \\\\ \\text{CGST} = \\text{SGST} = \\frac{270}{2} = \\text{Rs.\\ }135 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Taxable = Rs.\\ }1500 \\\\ \\text{CGST = SGST = Rs.\\ }135 \\end{gathered}",
  },
  {
    id: "ps41-q6-ac",
    code: "4.1 • Q6",
    category: "set41",
    marks: 4,
    presetMode: "invoice-stack",
    prompt: {
      mr: "सरावसंच 4.1 प्रश्न 6: ‘टीपटॉप इलेक्ट्रॉनिक्स’ने दीड टनाचा AC करासह ₹51,200 ला पुरवला (CGST दर 14%). कर बीजकातील सर्व ६ बाबी काढा: (1) SGST दर (2) GST दर (3) करपात्र किंमत (4) एकूण GST (5) CGST (6) SGST.",
      semi: "Set 4.1 Q6: Tiptop Electronics 1.5T AC cost ₹51,200 (with GST), CGST = 14%. Find all 6 invoice items!",
      en: "Practice Set 4.1 Q6: Complete 6-Part Reverse GST on ₹51,200 AC.",
    },
    statementLatex:
      "\\begin{gathered} \\text{AC Total} = \\text{Rs.\\ }51,200,\\ \\text{CGST}=14\\% \\\\ \\text{Find (1)..(6) in Tax Invoice} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) SGST दर = CGST दर = 14%; (2) एकूण GST दर = 14% + 14% = 28%.",
          semi: "(1) SGST rate = 14%; (2) Total GST rate = 14% + 14% = 28%.",
          en: "First determine SGST rate (14%) and total GST rate (28%).",
        },
        latex:
          "\\begin{gathered} \\text{(1) SGST} = 14\\% \\\\ \\text{(2) Total GST} = 28\\% \\end{gathered}",
      },
      {
        hint: {
          mr: "(3) करपात्र किंमत x मानू: 28% GST मुळे ₹100 चे ₹128 होतात ⇒ x / 51200 = 100 / 128 ⇒ x = ₹40,000.",
          semi: "(3) At 28% GST, ₹100 becomes ₹128 ⇒ x = (51200 × 100) / 128 = 400 × 100 = ₹40,000!",
          en: "(3) Taxable value x = 51200 × 100 / 128 = ₹40,000.",
        },
        latex:
          "\\begin{gathered} \\frac{x}{51200} = \\frac{100}{128} \\\\ \\implies x = 400\\times 100 = \\text{Rs.\\ }40,000 \\end{gathered}",
      },
      {
        hint: {
          mr: "(4) एकूण GST = 51,200 − 40,000 = ₹11,200; (5) CGST = 11,200 ÷ 2 = ₹5,600; (6) SGST = ₹5,600.",
          semi: "(4) Total GST = 51200 − 40000 = ₹11,200; (5) CGST = ₹5,600; (6) SGST = ₹5,600.",
          en: "Subtract taxable value from total to find total GST, CGST, and SGST.",
        },
        latex:
          "\\begin{gathered} \\text{(4) GST} = 51200 - 40000 = 11,200 \\\\ \\text{(5) CGST} = \\text{(6) SGST} = \\text{Rs.\\ }5,600 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Taxable = Rs.\\ }40,000 \\\\ \\text{GST = Rs.\\ }11,200 \\\\ \\text{CGST = SGST = Rs.\\ }5,600 \\end{gathered}",
  },
  {
    id: "ps41-q7-washer",
    code: "4.1 • Q7",
    category: "set41",
    marks: 3,
    presetMode: "invoice-stack",
    prompt: {
      mr: "सरावसंच 4.1 प्रश्न 7: प्रसादने ₹40,000 छापील किमतीचे वॉशिंग मशीन 5% सूट घेऊन विकत घेतले. GST दर 28% असल्यास मशीनची खरेदी किंमत, CGST व SGST काढा.",
      semi: "Set 4.1 Q7: Prasad bought ₹40,000 Washing Machine with 5% discount + 28% GST. Find purchase price, CGST & SGST.",
      en: "Practice Set 4.1 Q7: Discount Followed by 28% GST on Washing Machine.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Printed} = \\text{Rs.\\ }40,000,\\ \\text{Disc}=5\\% \\\\ \\text{GST} = 28\\% \\\\ \\implies \\text{Price, CGST, SGST} = ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "पायरी 1: आधी 5% सूट वजा करा ⇒ सूट = (5/100) × 40,000 = ₹2,000 ⇒ करपात्र किंमत = 40,000 − 2,000 = ₹38,000.",
          semi: "Step 1: Discount = 5% of 40,000 = ₹2,000 ⇒ Taxable Value = 40,000 − 2,000 = ₹38,000!",
          en: "Subtract 5% discount (₹2,000) to obtain ₹38,000 taxable value.",
        },
        latex:
          "\\begin{gathered} \\text{Discount} = \\frac{5}{100}\\times 40000 = 2000 \\\\ \\text{Taxable} = 40000 - 2000 = 38,000 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी 2: 28% GST मध्ये CGST = SGST = 14% ⇒ CGST = (14/100) × 38,000 = ₹5,320 व SGST = ₹5,320.",
          semi: "Step 2: 14% CGST on ₹38,000 = ₹5,320; SGST = ₹5,320 (Total GST = ₹10,640).",
          en: "CGST = SGST = 14% of ₹38,000 = ₹5,320.",
        },
        latex:
          "\\begin{gathered} \\text{CGST} = \\frac{14}{100}\\times 38000 = 5,320 \\\\ \\text{SGST} = 5,320,\\ \\text{Total GST} = 10,640 \\end{gathered}",
      },
      {
        hint: {
          mr: "पायरी 3: खरेदी किंमत = करपात्र किंमत + एकूण GST = 38,000 + 10,640 = ₹48,640.",
          semi: "Step 3: Purchase Price = 38,000 + 10,640 = ₹48,640.",
          en: "Add ₹10,640 GST to ₹38,000 to get ₹48,640.",
        },
        latex: "\\text{Price} = 38000 + 10640 = \\text{Rs.\\ }48,640",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Purchase = Rs.\\ }48,640 \\\\ \\text{CGST = SGST = Rs.\\ }5,320 \\end{gathered}",
  },

  // ── Textbook Invoices & Solved Examples (Pages 82–86) ──
  {
    id: "ex41-invoices-p82-83",
    code: "p.82–83 • Invoices",
    category: "examples",
    marks: 4,
    presetMode: "gstin-scanner",
    prompt: {
      mr: "पान ८२–८३ नमुना कर बीजके: (1) ‘A to Z Sweet Mart’ (HSN वस्तू बिल, ₹723.40) रिकाम्या चौकटी; (2) ‘आहार सोनेरी / Food Junction’ (SAC सेवा बिल, ₹157.50) पूर्ण करा.",
      semi: "pp. 82–83 Sample Tax Invoices: Fill all boxes of (1) Sweet Mart Goods Bill (HSN, ₹723.40) & (2) Food Junction Service Bill (SAC, ₹157.50).",
      en: "Textbook pp. 82–83: Goods Invoice (HSN) & Service Invoice (SAC) Boxes.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Goods (p.82): Sweet Mart} \\\\ \\text{Pedhe, Choc, Ice, Bread, Butter} \\\\ \\text{Service (p.83): Coffee 20,} \\\\ \\text{Tea 10, Dosa }2\\times 60 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Sweet Mart (p.83 चौकटी): पेढे CGST ₹5 व SGST दर 2.5% (एकूण ₹10); चॉकलेट 28% (एकूण कर ₹22.40); आइस्क्रीम 18% (एकूण किंमत ₹236); लोणी CGST 6% + SGST 6% = 12%. एकूण बिल = ₹723.40!",
          semi: "Sweet Mart Boxes: Pedhe [₹5], [2.5%]; Chocolate [28%], [₹22.40]; Ice-cream [18%], [₹236]; Butter [6%], [6%], [12%]. Bill Total = ₹723.40!",
          en: "Verify every fill-in box from the p. 82–83 Goods Tax Invoice.",
        },
        latex:
          "\\begin{gathered} \\text{Pedhe: Rs.\\ }5,\\ 2.5\\% \\\\ \\text{Choc: }28\\%,\\ \\text{Rs.\\ }22.40 \\\\ \\text{Ice: }18\\%,\\ \\text{Rs.\\ }236 \\\\ \\text{Butter: }6\\%+6\\%=12\\% \\end{gathered}",
      },
      {
        hint: {
          mr: "सेवा बिल (आहार सोनेरी / Food Junction, p.83): Coffee ₹20 (SAC 9961/9963: 0.50+0.50), Masala Tea ₹10 (SAC 9963: 2.5% = 0.25 + 0.25), Masala Dosa 2×₹60=₹120 (SAC 9962/9963: 2.5% = 3.00 + 3.00). करपात्र एकूण = ₹150, CGST = ₹3.75, SGST = ₹3.75 ⇒ Grand Total = ₹157.50!",
          semi: "Service Invoice (SAC 9961–9963): Coffee 20 (0.50+0.50), Tea 10 (0.25+0.25), Dosa 120 (3.00+3.00) ⇒ Taxable = ₹150, CGST = ₹3.75, SGST = ₹3.75 ⇒ Grand Total = ₹157.50!",
          en: "Service invoice total taxable = ₹150 + ₹3.75 CGST + ₹3.75 SGST = ₹157.50.",
        },
        latex:
          "\\begin{gathered} \\text{Taxable}=20+10+120=150 \\\\ \\text{CGST}=\\text{SGST}=0.50+0.25+3 \\\\ = 3.75 \\\\ \\text{Grand Total} = \\text{Rs.\\ }157.50 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Goods Total = Rs.\\ }723.40 \\\\ \\text{Service Total = Rs.\\ }157.50 \\end{gathered}",
  },
  {
    id: "ex41-solved-1-2",
    code: "p.86 • Ex.(1–2)",
    category: "examples",
    marks: 3,
    presetMode: "slab-shelf",
    prompt: {
      mr: "सोडवलेली उदा. (1) व (2) (पान ८६): (1) आरती गॅस LPG सिलिंडर ₹545 वर 5% GST; (2) नाशिक ते नागपूर कुरिअर एकूण ₹590 (करपात्र ₹500, CGST=SGST=₹45) तर GST दर काढा.",
      semi: "Solved Ex.(1) & (2) (p.86): (1) Arati Gas LPG ₹545 @5% GST; (2) Courier ₹500 taxable, CGST=SGST=₹45 ⇒ find GST%.",
      en: "Textbook Ex. (1) & (2): LPG Cylinder Rounding & Courier GST Rate.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(1): LPG Rs.\\ }545,\\ 5\\% \\\\ \\text{Ex.(2): Taxable }500 \\\\ \\text{CGST}=\\text{SGST}=\\text{Rs.\\ }45 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Ex.(1): 5% चा निम्मा CGST = 2.5% ⇒ (2.5/100)×545 = 13.625 ≈ ₹13.63 (राऊंडिंग!). SGST = ₹13.63. एकूण भरणा = 545 + 13.63 + 13.63 = ₹572.26; एजन्सीचा कर = ₹27.26.",
          semi: "Ex.(1): 2.5% of 545 = 13.625 ≈ ₹13.63 each! Total consumer pays = ₹572.26; Agency pays total GST = ₹27.26.",
          en: "Ex.(1): Round 13.625 to ₹13.63 each, giving ₹572.26 total.",
        },
        latex:
          "\\begin{gathered} \\text{CGST}=\\frac{2.5}{100}\\times 545\\approx 13.63 \\\\ \\text{Total}=545+2(13.63) \\\\ = \\text{Rs.\\ }572.26 \\end{gathered}",
      },
      {
        hint: {
          mr: "Ex.(2): एकूण GST = 45 + 45 = ₹90 ⇒ GST दर = (90/500) × 100 = 18%.",
          semi: "Ex.(2): Total GST = 45 + 45 = ₹90 ⇒ GST Rate = (90/500) × 100 = 18%.",
          en: "Ex.(2): Total tax ₹90 on ₹500 equals 18%.",
        },
        latex:
          "\\begin{gathered} \\text{Total GST} = 45+45 = 90 \\\\ \\text{Rate} = \\frac{90}{500}\\times 100 = 18\\% \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.(1): Rs.\\ }572.26\\ (\\text{GST Rs.\\ }27.26) \\\\ \\text{Ex.(2): Rate of GST} = 18\\% \\end{gathered}",
  },
  {
    id: "ex41-solved-3",
    code: "p.86 • Ex.(3)",
    category: "examples",
    marks: 3,
    presetMode: "invoice-stack",
    prompt: {
      mr: "सोडवलेले उदा. (3) (पान ८६): श्रीकर यांनी ₹50,000 छापील किमतीचा लॅपटॉप 10% सूट घेऊन खरेदी केला (GST 18%). दुकानदाराने आकारलेला CGST, SGST व एकूण किंमत काढा.",
      semi: "Solved Ex.(3) (p.86): Shreekar Laptop printed ₹50,000, 10% discount, 18% GST. Find CGST, SGST & amount paid.",
      en: "Textbook Ex. (3): Laptop Discount + 18% GST Calculation.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Printed} = \\text{Rs.\\ }50,000 \\\\ \\text{Disc}=10\\%,\\ \\text{GST}=18\\% \\\\ \\implies \\text{CGST, SGST, Total}=? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "प्रथम सूट काढू: ₹50,000 वर 10% = ₹5,000 ⇒ करपात्र किंमत = 50,000 − 5,000 = ₹45,000.",
          semi: "Discount = 10% of 50,000 = ₹5,000 ⇒ Taxable value = 50,000 − 5,000 = ₹45,000.",
          en: "Compute discounted taxable value: ₹45,000.",
        },
        latex:
          "\\begin{gathered} \\text{Discount} = 10\\%\\text{ of }50,000 = 5,000 \\\\ \\text{Taxable} = 50,000 - 5,000 = 45,000 \\end{gathered}",
      },
      {
        hint: {
          mr: "18% GST म्हणजे CGST = SGST = 9% ⇒ 45,000 वर 9% = ₹4,050 प्रत्येक; एकूण = 45,000 + 4,050 + 4,050 = ₹53,100.",
          semi: "CGST = SGST = 9% of ₹45,000 = ₹4,050 each ⇒ Total paid = 45,000 + 4,050 + 4,050 = ₹53,100!",
          en: "Add ₹4,050 CGST and ₹4,050 SGST to get ₹53,100.",
        },
        latex:
          "\\begin{gathered} \\text{CGST} = \\frac{9}{100}\\times 45000 = 4050 \\\\ \\text{Total} = 45000 + 4050 + 4050 = 53,100 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{CGST = SGST = Rs.\\ }4,050 \\\\ \\text{Shreekar Paid = Rs.\\ }53,100 \\end{gathered}",
  },
  {
    id: "ex41-act3-p85",
    code: "p.85 • Act. III",
    category: "examples",
    marks: 2,
    presetMode: "slab-shelf",
    prompt: {
      mr: "कृती III (पान ८५): तक्त्यातील सेवांचे SAC कोड व वस्तूंचे HSN कोड यांनुसार GST चे दर पूर्ण करा (परीक्षेत पाठ करण्याची गरज नाही, संदर्भासाठी).",
      semi: "Activity III (p.85): Complete GST rates for Services (SAC) and Goods (HSN) from the slab chart.",
      en: "Textbook p.85 Activity III: Service SAC & Goods HSN GST Rate Table.",
    },
    statementLatex:
      "\\begin{gathered} \\text{SAC: Rail, Air, Forex, Broker} \\\\ \\text{HSN: Paint, Bearing, Speedo, Potato} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "सेवा (SAC): रेल्वे (996511) = 5%, विमान इकॉनॉमी (996411) = 5%, टॅक्सी (996423) = 5%, चलन विनिमय (997157) = 18%, ब्रोकर (997152) = 18%, ५-स्टार हॉटेल (9963) = 28%.",
          semi: "Services (SAC): Railway 996511 (5%), Airways Economy 996411 (5%), Taxi 996423 (5%), Forex 997157 (18%), Brokerage 997152 (18%), 5-Star Hotel 9963 (28%).",
          en: "Rail/Air(Eco)/Taxi fall in 5%, Forex/Brokerage in 18%, 5-Star Hotel in 28%.",
        },
        latex:
          "\\begin{gathered} \\text{Rail, Air(Eco), Taxi} \\to 5\\% \\\\ \\text{Forex, Brokerage} \\to 18\\% \\\\ \\text{5-Star Hotel (9963)} \\to 28\\% \\end{gathered}",
      },
      {
        hint: {
          mr: "वस्तू (HSN): ड्युलक्स पेंट (3208) = 28%, बॉलबेअरिंग (84821011) = 28%, स्पीडोमीटर (8714) = 28%, बटाटे (0701) = 0%.",
          semi: "Goods (HSN): Dulux Paint 3208 (28%), Ball bearing 84821011 (28%), Speedometer 8714 (28%), Potatoes 0701 (0%).",
          en: "Paint, Bearing & Speedometer are 28%; Potatoes are 0%.",
        },
        latex:
          "\\begin{gathered} \\text{Paint, Bearing, Speedo} \\to 28\\% \\\\ \\text{Potatoes (0701)} \\to 0\\% \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Activity III Table Completed}",
  },
];

export const FP_M1_QUIZ: FpQuizQuestion[] = [
  {
    id: "alg4-m1-q1",
    question: {
      mr: "भारतात GST प्रणाली कोणत्या तारखेपासून लागू करण्यात आली?",
      semi: "GST system was introduced across India from which date?",
      en: "PS 4A MCQ (3): GST came into effect across India from:",
    },
    options: [
      { mr: "31 मार्च 2017", semi: "31st March 2017", en: "31st March 2017" },
      { mr: "1 एप्रिल 2017", semi: "1st April 2017", en: "1st April 2017" },
      { mr: "1 जानेवारी 2017", semi: "1st January 2017", en: "1st January 2017" },
      { mr: "1 जुलै 2017", semi: "1st July 2017", en: "1st July 2017" },
    ],
    correctIndex: 3,
    explanation: {
      mr: "१ जुलै २०१७ पासून भारतात ‘एक देश, एक कर, एक बाजार’ म्हणजेच GST लागू झाला.",
      semi: "1st July 2017 marks the launch of GST across India.",
      en: "GST came into effect nationwide on 1st July 2017.",
    },
  },
  {
    id: "alg4-m1-q2",
    question: {
      mr: "व्यापाऱ्याच्या GSTIN मध्ये एकूण किती अंकाक्षरे (alpha-numerals) असतात?",
      semi: "How many alpha-numerals are there in a GSTIN?",
      en: "PS 4A MCQ (5): Total characters in a GSTIN code:",
    },
    options: [
      { mr: "10", semi: "10", en: "10" },
      { mr: "15", semi: "15", en: "15" },
      { mr: "16", semi: "16", en: "16" },
      { mr: "12", semi: "12", en: "12" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "PAN मध्ये 10 तर GSTIN मध्ये 15 अंकाक्षरे (2 राज्य + 10 PAN + 3 अतिरिक्त) असतात; महाराष्ट्राचा राज्य संकेतांक 27 आहे.",
      semi: "GSTIN has 15 characters (2 state code + 10-digit PAN + 3 chars)!",
      en: "GSTIN has 15 alpha-numerals (State 2 + PAN 10 + 3).",
    },
  },
  {
    id: "alg4-m1-q3",
    question: {
      mr: "सेवा पुरवल्याच्या कर बीजकामध्ये (Tax Invoice) सेवांच्या वर्गीकरणासाठी कोणता कोड वापरतात?",
      semi: "Which classification code appears in a Tax Invoice for Services?",
      en: "Which code classifies Services in a GST tax invoice?",
    },
    options: [
      { mr: "HSN Code", semi: "HSN Code", en: "HSN Code" },
      { mr: "SAC Code", semi: "SAC Code", en: "SAC Code" },
      { mr: "PAN Code", semi: "PAN Code", en: "PAN Code" },
      { mr: "IFSC Code", semi: "IFSC Code", en: "IFSC Code" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "वस्तूंसाठी HSN (Harmonized System of Nomenclature) तर सेवांसाठी SAC (Service Accounting Code) वापरतात.",
      semi: "Goods use HSN, whereas Services (restaurants, courier, brokers) use SAC!",
      en: "Service Accounting Code (SAC) is used on service invoices.",
    },
  },
  {
    id: "alg4-m1-q4",
    question: {
      mr: "18% GST दराने एका खेळण्यातील कारची करासह किंमत ₹1,770 आहे, तर तिची करपात्र किंमत किती?",
      semi: "If total price including 18% GST is ₹1,770, what is the taxable value?",
      en: "Set 4.1 Q5: Total with 18% GST = ₹1,770 ⇒ Taxable value:",
    },
    options: [
      { mr: "₹1,451.40", semi: "₹1,451.40", en: "₹1,451.40" },
      { mr: "₹1,500", semi: "₹1,500", en: "₹1,500" },
      { mr: "₹1,480", semi: "₹1,480", en: "₹1,480" },
      { mr: "₹1,600", semi: "₹1,600", en: "₹1,600" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "करपात्र किंमत = (1770 × 100) / 118 = 15 × 100 = ₹1,500 (सरळ 18% वजा करू नका!).",
      semi: "Never subtract 18% directly! Use 1770 × 100 / 118 = ₹1,500!",
      en: "x = (1770 × 100) / 118 = ₹1,500.",
    },
  },
];
