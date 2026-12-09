import type { LocalizedText } from "@/lib/i18n";
import type { FpConceptStep, FpQuizQuestion } from "./financial-planning";

export type FpM4Mode =
  | "broker-gate"
  | "profit-balance"
  | "mf-nav-slicer"
  | "sip-wave";

export interface FpM4Problem {
  id: string;
  code: string;
  category: "set44" | "examples" | "ps4b";
  marks: 2 | 3 | 4;
  presetMode: FpM4Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const FP_M4_CONCEPTS: (FpConceptStep & { linkedMode: FpM4Mode })[] = [
  {
    id: "fp-m4-c1",
    linkedMode: "broker-gate",
    title: {
      mr: "१. शेअर दलाली, 18% GST व डिमॅट खाते (SEBI/NSDL/CDSL, पान १०३–१०५)",
      semi: "1. Share Brokerage on MV (+18% GST), Demat & Contract Note",
      en: "1. Brokerage Services, 18% GST & Demat/Trading Accounts",
    },
    formula:
      "\\begin{gathered} \\text{Buy}=\\text{MV}+\\text{Brok}+18\\%\\text{ GST} \\\\ \\text{Sell}=\\text{MV}-\\text{Brok}-18\\%\\text{ GST} \\\\ \\text{Brok} \\propto \\text{MV}\\ (\\text{Never FV}) \\end{gathered}",
    explanation: {
      mr: "दलाल SEBI (1992) अंतर्गत नोंदणीकृत असतात व दलाली (SAC 997152) नेहमी बाजारभावावर (MV) आकारतात; तसेच दलालीवर 18% GST (9% CGST + 9% SGST) लागतो. शेअर्स ठेवण्यासाठी Demat खाते (NSDL/CDSL अंतर्गत DP कडे), खरेदी-विक्रीसाठी Trading खाते व पैशांसाठी बँकेचे सेव्हींग खाते जोडलेले असते. खरेदी करताना दलाली व GST मिळवतात, तर विक्री करताना वजा करतात!",
      semi: "Brokers governed by SEBI (1992) charge brokerage (SAC 997152) on Market Value (MV) + 18% GST (9% CGST + 9% SGST)! You need Demat (NSDL/CDSL via DP) + Trading + linked Savings Bank accounts. BUY adds Brokerage+GST; SELL subtracts them!",
      en: "SEBI-registered brokers levy brokerage (SAC 997152) on MV plus 18% GST across Demat, Trading, and linked Savings accounts.",
    },
  },
  {
    id: "fp-m4-c2",
    linkedMode: "profit-balance",
    title: {
      mr: "२. खरेदी-विक्री व्यवहारातील निव्वळ नफा किंवा तोटा (पान १०६–१०७)",
      semi: "2. Net Gain / Loss Including Brokerage, Dividend & GST",
      en: "2. Computing Net Profit or Loss in Multi-Step Share Trades",
    },
    formula:
      "\\begin{gathered} \\text{Income}=\\text{Net Sale}+\\text{Dividend} \\\\ \\text{Net P/L}=\\text{Income}-\\text{Outlay} \\\\ (\\text{Activity p.107: }-\\text{Rs.\\ }451.92) \\end{gathered}",
    explanation: {
      mr: "नलिनीताई (उदा. ५) यांच्याप्रमाणे संपूर्ण व्यवहाराचा हिशेब करताना: एकूण खर्च = खरेदी रक्कम + दलाली (+ GST), तर एकूण आवक = (विक्री − दलाली − GST) + लाभांश (FV वर). उदा.(5) मध्ये GST नसल्यास ₹444 तोटा, तर पान १०७ कृतीत 18% GST (₹4.32 + ₹3.60 = ₹7.92) धरल्यास एकूण ₹451.92 तोटा होतो!",
      semi: "Compare Total Outlay vs (Net Sale Proceeds + FV Dividend). In Textbook Ex.(5), Nalinitai incurs ₹444 loss without GST; adding 18% GST on brokerage (₹7.92 in p.107 Activity) increases net loss to ₹451.92!",
      en: "Always keep dividend linked to FV and deduct sell brokerage/GST cleanly when computing net P/L.",
    },
  },
  {
    id: "fp-m4-c3",
    linkedMode: "mf-nav-slicer",
    title: {
      mr: "३. म्युच्युअल फंड (AMC), विविधीकरण व NAV सूत्र (पान १०७–१०८)",
      semi: "3. Mutual Funds, Risk Diversification & Net Asset Value (NAV)",
      en: "3. Mutual Funds (AMC), Equity/Debt Mix & NAV Units",
    },
    formula:
      "\\begin{gathered} \\text{Fund Value}=\\text{NAV}\\times\\text{Units} \\\\ \\text{Units}=\\frac{\\text{Sum Invested}}{\\text{NAV}} \\\\ \\text{ELSS}\\implies\\text{Sec 80C Tax Save} \\end{gathered}",
    explanation: {
      mr: "AMC (असेट मॅनेजमेंट कंपनी) अनेक गुंतवणूकदारांचे पैसे एकत्र करून Equity, Debt व Balanced फंडांत विविधीकरणाने गुंतवतात, ज्यामुळे जोखीम कमी होते. शेअर्सऐवजी येथे ‘युनिट्स’ मिळतात आणि एका युनिटच्या बाजारकिमतीला नक्त मालमत्ता मूल्य (NAV = Net Asset Value) म्हणतात. ELSS सारख्या फंडांत आयकर कलम 80C अंतर्गत करसवलत मिळते.",
      semi: "An Asset Management Company (AMC) pools funds across Equity, Debt & Balanced assets for lower diversified risk. Investors receive Units priced at Net Asset Value (NAV = नक्त मालमत्ता मूल्य = Total Fund ÷ Units). ELSS funds qualify for Sec 80C tax deduction!",
      en: "Asset Management Companies (AMCs) pool investments into Equity, Debt & Balanced funds priced by NAV (Net Asset Value).",
    },
  },
  {
    id: "fp-m4-c4",
    linkedMode: "sip-wave",
    title: {
      mr: "४. SIP (Systematic Investment Plan) व दीर्घकालीन बचत शिस्त (पान १०८)",
      semi: "4. SIP Discipline & Rupee-Cost Averaging Across Market Swings",
      en: "4. Systematic Investment Plan (SIP) & Inflation Protection",
    },
    formula:
      "\\begin{gathered} \\text{Monthly SIP}=\\text{Fixed Rs.} \\\\ \\text{Low NAV} \\implies \\text{More Units} \\\\ \\text{Horizon}: 3\\text{--}15\\text{ Years} \\end{gathered}",
    explanation: {
      mr: "एकदम मोठी रक्कम गुंतवण्याऐवजी दरमहा किंवा तिमाहीत ठराविक रक्कम (उदा. ₹500/महिना) म्युच्युअल फंडात गुंतवण्यास ‘नियमित आवर्ती गुंतवणूक योजना’ (SIP) म्हणतात. बाजाराचा NAV घसरल्यावर त्याच रकमेत जास्त युनिट्स मिळतात! किमान ३–५ वर्षे व उत्तम परताव्यासाठी १०–१५ वर्षे गुंतवणूक ठेवल्यास महागाईवर मात करून उत्तम लाभ मिळतो.",
      semi: "Investing a fixed sum monthly/quarterly via Systematic Investment Plan (SIP / नियमित आवर्ती गुंतवणूक योजना) builds saving discipline and buys MORE units whenever NAV dips! A 3–5 yr minimum (10–15 yr ideal) horizon smooths volatility.",
      en: "SIP (Systematic Investment Plan) spreads fixed investments over 3–15 years, buying more units during market dips.",
    },
  },
];

export const FP_M4_PROBLEMS: FpM4Problem[] = [
  // ── Practice Set 4.4 (Page 109, Q1–Q5) ──
  {
    id: "ps44-q1-q2",
    code: "4.4 • Q1 & Q2",
    category: "set44",
    marks: 3,
    presetMode: "broker-gate",
    prompt: {
      mr: "सरावसंच 4.4 प्रश्न 1 व 2: (1) शेअरचा MV ₹200 व दलाली 0.3% तर खरेदी किंमत काढा; (2) MV ₹1,000 व दलाली 0.1% असताना शेअर विकून किती रुपये मिळतील?",
      semi: "Set 4.4 Q1 & Q2: (1) MV ₹200, Brok 0.3% ⇒ Buy price; (2) MV ₹1,000, Brok 0.1% ⇒ Net sale received.",
      en: "Practice Set 4.4 Q1 (Buy +Brok) & Q2 (Sell −Brok).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q1 (Buy): MV}=200,\\ 0.3\\% \\\\ \\text{Q2 (Sell): MV}=1000,\\ 0.1\\% \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q1 (खरेदी): दलाली = 200 × (0.3/100) = ₹0.60 ⇒ खरेदी किंमत = 200 + 0.60 = ₹200.60.",
          semi: "Q1 (Buy): Brok = 0.3% of 200 = ₹0.60 ⇒ Purchase price = 200 + 0.60 = ₹200.60.",
          en: "Q1: Purchase price is ₹200.60.",
        },
        latex:
          "\\begin{gathered} \\text{Brok}=0.3\\%\\times 200=0.60 \\\\ \\text{Buy}=200+0.60=\\text{Rs.\\ }200.60 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q2 (विक्री): दलाली = 1000 × (0.1/100) = ₹1 ⇒ मिळणारी रक्कम = 1000 − 1 = ₹999.",
          semi: "Q2 (Sell): Brok = 0.1% of 1000 = ₹1 ⇒ Received = 1000 − 1 = ₹999.",
          en: "Q2: Net amount received after sale is ₹999.",
        },
        latex:
          "\\begin{gathered} \\text{Brok}=0.1\\%\\times 1000=1 \\\\ \\text{Sell}=1000-1=\\text{Rs.\\ }999 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q1 Buy: Rs.\\ }200.60 \\\\ \\text{Q2 Sell: Rs.\\ }999 \\end{gathered}",
  },
  {
    id: "ps44-q3-contract",
    code: "4.4 • Q3 (Note)",
    category: "set44",
    marks: 4,
    presetMode: "broker-gate",
    prompt: {
      mr: "सरावसंच 4.4 प्रश्न 3 (शेअर खरेदी-विक्रीचे विवरणपत्र / करारपत्रक): (1) 100 B (MV ₹45, दलाली 0.2%, CGST/SGST 9% प्रत्येकी); (2) 75 S (MV ₹200, दलाली 0.2%, CGST/SGST 9% प्रत्येकी).",
      semi: "Set 4.4 Q3 Contract Note (Brok 0.2%, 9% CGST + 9% SGST): Row 1: 100 B @ ₹45; Row 2: 75 S @ ₹200.",
      en: "Practice Set 4.4 Q3: Complete Buy & Sell Contract Note Rows.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Row 1: }100\\text{ B @ }45\\ (0.2\\%+18\\%) \\\\ \\text{Row 2: }75\\text{ S @ }200\\ (0.2\\%+18\\%) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "ओळ 1 (खरेदी B): एकूण किंमत = 100×45 = ₹4,500; दलाली (0.2%) = ₹9; CGST = ₹0.81, SGST = ₹0.81 ⇒ एकूण भरणा = 4500 + 9 + 1.62 = ₹4,510.62!",
          semi: "Row 1 (Buy): Total = ₹4,500; Brok = ₹9; CGST = ₹0.81, SGST = ₹0.81 ⇒ Total Cost = ₹4,510.62!",
          en: "Buy Row 1 totals ₹4,510.62.",
        },
        latex:
          "\\begin{gathered} 4500+9+0.81+0.81 \\\\ =\\text{Rs.\\ }4,510.62\\ (\\text{Buy}) \\end{gathered}",
      },
      {
        hint: {
          mr: "ओळ 2 (विक्री S): एकूण किंमत = 75×200 = ₹15,000; दलाली (0.2%) = ₹30; CGST = ₹2.70, SGST = ₹2.70 ⇒ हातात येणारी रक्कम = 15000 − 30 − 5.40 = ₹14,964.60!",
          semi: "Row 2 (Sell): Total = ₹15,000; Brok = ₹30; CGST = ₹2.70, SGST = ₹2.70 ⇒ Net Received = ₹14,964.60!",
          en: "Sell Row 2 nets ₹14,964.60.",
        },
        latex:
          "\\begin{gathered} 15000-30-2.70-2.70 \\\\ =\\text{Rs.\\ }14,964.60\\ (\\text{Sell}) \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Row 1 (B): Rs.\\ }4,510.62 \\\\ \\text{Row 2 (S): Rs.\\ }14,964.60 \\end{gathered}",
  },
  {
    id: "ps44-q4-desai",
    code: "4.4 • Q4",
    category: "set44",
    marks: 3,
    presetMode: "broker-gate",
    prompt: {
      mr: "सरावसंच 4.4 प्रश्न 4: श्रीमती देसाई यांनी ₹100 FV चे शेअर्स MV ₹50 असताना विकले तेव्हा त्यांना ₹4,988.20 मिळाले. दलाली 0.2% व त्यावर 18% GST असेल तर किती शेअर्स विकले?",
      semi: "Set 4.4 Q4: Smt. Desai sold shares at MV ₹50 receiving ₹4,988.20 (Brok 0.2%, GST 18%). Find share count.",
      en: "Practice Set 4.4 Q4: Smt. Desai's Shares Sold After Brok & GST.",
    },
    statementLatex:
      "\\begin{gathered} \\text{MV}=50,\\ \\text{Net}=4988.20 \\\\ \\text{Brok}=0.2\\%,\\ \\text{GST}=18\\% \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "1 शेअरमागे दलाली = 50 × 0.2/100 = ₹0.10; दलालीवर 18% GST = 0.10 × 18/100 = ₹0.018.",
          semi: "Brokerage/sh = 0.2% of 50 = ₹0.10; GST on brokerage = 18% of 0.10 = ₹0.018.",
          en: "Per-share brokerage ₹0.10 and GST ₹0.018.",
        },
        latex:
          "\\begin{gathered} \\text{Brok/sh}=0.10,\\ \\text{GST}=0.018 \\\\ \\text{Sell/sh}=50-0.118=49.882 \\end{gathered}",
      },
      {
        hint: {
          mr: "विकलेल्या शेअर्सची संख्या = 4,988.20 ÷ 49.882 = 100 शेअर्स!",
          semi: "Number of shares sold = 4,988.20 ÷ 49.882 = 100 shares!",
          en: "Smt. Desai sold 100 shares.",
        },
        latex:
          "\\begin{gathered} \\text{Shares}=\\frac{4988.20}{49.882} \\\\ = 100\\text{ shares} \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Shares Sold} = 100\\text{ shares}",
  },
  {
    id: "ps44-q5-dsouza",
    code: "4.4 • Q5",
    category: "set44",
    marks: 4,
    presetMode: "profit-balance",
    prompt: {
      mr: "सरावसंच 4.4 प्रश्न 5: मिस्टर डीसोझा यांनी ₹50 FV चे 200 शेअर्स ₹100 अधिमूल्याने घेतले. 50% लाभांश घेतल्यावर 100 शेअर्स ₹10 अवमूल्याने व 100 शेअर्स ₹75 अधिमूल्याने विकले (प्रत्येक व्यवहारात ₹20 दलाली). नफा की तोटा?",
      semi: "Set 4.4 Q5: D'souza bought 200 shares (FV 50, Prem 100), got 50% Div, sold 100@Disc 10 & 100@Prem 75 (₹20 flat brok each trade). Gain or Loss?",
      en: "Practice Set 4.4 Q5: Mr. D'souza's Complete Trade Gain/Loss.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Buy: }200\\times 150 + 20,\\ \\text{Div}=50\\% \\\\ \\text{Sell: }100\\times 40 + 100\\times 125 - 40 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "खरेदी खर्च: MV = 50+100 = ₹150 ⇒ 200×150 + ₹20 दलाली = ₹30,020. लाभांश (FV ₹50 वर 50% = ₹25/शेअर): 200×25 = ₹5,000.",
          semi: "Buy outlay = 200×150 + ₹20 = ₹30,020. Dividend on FV 50 = ₹25/sh ⇒ 200×25 = ₹5,000.",
          en: "Outlay ₹30,020; Dividend ₹5,000.",
        },
        latex:
          "\\begin{gathered} \\text{Outlay}=30,000+20=30,020 \\\\ \\text{Div}=200\\times 25=5,000 \\end{gathered}",
      },
      {
        hint: {
          mr: "विक्री (दोन व्यवहार, प्रत्येकी ₹20 वजा): 100×(50−10) − 20 = ₹3,980; 100×(50+75) − 20 = ₹12,480 ⇒ एकूण आवक = 3,980 + 12,480 + 5,000 = ₹21,460.",
          semi: "Sales: (100×40 − 20) + (100×125 − 20) = ₹16,460 ⇒ Income = 16,460 + 5,000 = ₹21,460.",
          en: "Total net receipts equal ₹21,460.",
        },
        latex:
          "\\begin{gathered} \\text{Sales}=3980+12480=16,460 \\\\ \\text{Income}=16460+5000=21,460 \\end{gathered}",
      },
      {
        hint: {
          mr: "निव्वळ तोटा = 30,020 − 21,460 = ₹8,560 तोटा!",
          semi: "Net Loss = 30,020 − 21,460 = ₹8,560!",
          en: "Mr. D'souza incurred a loss of ₹8,560.",
        },
        latex:
          "\\begin{gathered} \\text{Loss}=30020-21460 \\\\ = \\text{Rs.\\ }8,560 \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Net Loss} = \\text{Rs.\\ }8,560",
  },

  // ── Textbook Solved Examples (Pages 103–108) ──
  {
    id: "ex44-ex1to3-bashir",
    code: "p.103–105 • Ex.(1–3)",
    category: "examples",
    marks: 3,
    presetMode: "broker-gate",
    prompt: {
      mr: "पान १०३–१०५ उदा.(1–3): उदा.(1) 100 शेअर्स MV ₹150, दलाली 0.5% खरेदी/विक्री; उदा.(2) 18% GST करारपत्रक; उदा.(3) बशीरखान 100 शेअर्स MV ₹40, दलाली 0.5%, GST 18%.",
      semi: "pp.103–105 Ex.(1) 100@150 (0.5%); Ex.(2) Contract Note (+18% GST); Ex.(3) Bashirkhan 100@40 (+0.5%+18%).",
      en: "Textbook Ex.(1)–(3): Brokerage & Bashirkhan's Purchase.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(1): }100\\times 150\\ (0.5\\%) \\\\ \\text{Bashir: }100\\times 40+0.5\\%+18\\% \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "उदा.(1): खरेदी 100×150.75 = ₹15,075; विक्री 100×149.25 = ₹14,925. उदा.(2): ₹75 दलालीवर 18% GST = ₹13.50 (6.75+6.75) ⇒ ₹15,088.50.",
          semi: "Ex.(1): Buy ₹15,075, Sell ₹14,925. Ex.(2): +18% GST on ₹75 = ₹13.50 (6.75+6.75) ⇒ ₹15,088.50.",
          en: "Ex.(1) ₹15,075 / ₹14,925; Ex.(2) ₹15,088.50.",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(1): }15,075\\ /\\ 14,925 \\\\ \\text{Ex.(2): }15075+13.50=15,088.50 \\end{gathered}",
      },
      {
        hint: {
          mr: "उदा.(3) बशीरखान: शेअर मूल्य ₹4,000 + दलाली ₹20 + 18% GST ₹3.60 = ₹4,023.60!",
          semi: "Ex.(3) Bashirkhan: Shares ₹4,000 + Brok ₹20 + GST ₹3.60 = ₹4,023.60!",
          en: "Bashirkhan paid ₹4,023.60.",
        },
        latex:
          "\\begin{gathered} \\text{Bashir: }4000+20+3.60 \\\\ = \\text{Rs.\\ }4,023.60 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.(2): Rs.\\ }15,088.50 \\\\ \\text{Bashirkhan: Rs.\\ }4,023.60 \\end{gathered}",
  },
  {
    id: "ex44-ex4-ex5-act",
    code: "p.105–107 • Ex.(4–5)+Act",
    category: "examples",
    marks: 4,
    presetMode: "profit-balance",
    prompt: {
      mr: "पान १०५–१०७: उदा.(4) पंकजराव ₹1,25,295 गुंतवणूक (MV 125, दलाली 0.2%, GST 18%); उदा.(5) नलिनीताई ₹6,024 गुंतवणूक (MV 60→50, 60% लाभांश, दलाली 0.4%) व कृती (GST 18%).",
      semi: "pp.105–107: Ex.(4) Pankajrao ₹1,25,295 (MV 125, 0.2%, 18%); Ex.(5) Nalinitai Loss ₹444 vs p.107 Activity (+18% GST) ₹451.92!",
      en: "Textbook Ex.(4) Pankajrao & Ex.(5) Nalinitai + p.107 Activity.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(4): }125295\\div 125.295 \\\\ \\text{Ex.(5): Loss }444\\text{ vs }+18\\%\\text{ GST} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "उदा.(4) पंकजराव: 1 शेअर खर्च = 125 + 0.25 (दलाली) + 0.045 (GST) = ₹125.295 ⇒ शेअर्स = 1,25,295 ÷ 125.295 = 1,000 शेअर्स (दलाली ₹250, GST ₹45).",
          semi: "Ex.(4) Cost/sh = 125 + 0.25 + 0.045 = ₹125.295 ⇒ 1,25,295 ÷ 125.295 = 1,000 shares (Brok ₹250, GST ₹45).",
          en: "Pankajrao bought 1,000 shares (Brok ₹250, GST ₹45).",
        },
        latex:
          "\\begin{gathered} \\text{Shares}=\\frac{125295}{125.295}=1,000 \\\\ \\text{Brok}=250,\\ \\text{GST}=45 \\end{gathered}",
      },
      {
        hint: {
          mr: "उदा.(5) नलिनीताई: 100 शेअर्स (6024/60.24); विक्री = 100×49.80 = ₹4,980; लाभांश = 100×6 = ₹600 ⇒ आवक ₹5,580 ⇒ तोटा ₹444.",
          semi: "Ex.(5) Nalinitai (no GST): 100 shares; Net sale ₹4,980 + Div ₹600 = ₹5,580 ⇒ Loss = 6024 − 5580 = ₹444.",
          en: "Without GST, Nalinitai's loss is ₹444.",
        },
        latex:
          "\\begin{gathered} \\text{Income}=4980+600=5,580 \\\\ \\text{Loss}=6024-5580=\\text{Rs.\\ }444 \\end{gathered}",
      },
      {
        hint: {
          mr: "पान १०७ कृती (18% GST सह!): खरेदी दलाली ₹24 वर GST = ₹4.32; विक्री दलाली ₹20 वर GST = ₹3.60 ⇒ एकूण अतिरिक्त GST = ₹7.92 ⇒ निव्वळ तोटा = 444 + 7.92 = ₹451.92!",
          semi: "p.107 Activity (with 18% GST!): Buy brok GST ₹4.32 + Sell brok GST ₹3.60 = ₹7.92 ⇒ Loss = 444 + 7.92 = ₹451.92!",
          en: "Adding ₹7.92 GST raises net loss to ₹451.92.",
        },
        latex:
          "\\begin{gathered} \\text{Extra GST}=4.32+3.60=7.92 \\\\ \\text{New Loss}=444+7.92=451.92 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.(4): }1000,\\ 250,\\ 45 \\\\ \\text{Ex.(5): }444\\ |\\ \\text{Act: Rs.\\ }451.92 \\end{gathered}",
  },
  {
    id: "ex44-mf-ex1-2",
    code: "p.108 • MF Ex.(1–2)",
    category: "examples",
    marks: 2,
    presetMode: "mf-nav-slicer",
    prompt: {
      mr: "पान १०८ म्युच्युअल फंड उदाहरणे: (1) एकूण निधी ₹200 कोटी व 8 कोटी युनिट्स असतील तर एका युनिटचे NAV काढा; (2) NAV ₹25 असल्यास ₹10,000 मध्ये किती युनिट्स मिळतील?",
      semi: "p.108 Mutual Fund Ex.(1–2): (1) ₹200 Cr / 8 Cr units ⇒ NAV?; (2) ₹10,000 at NAV ₹25 ⇒ Units?",
      en: "Textbook p.108 Mutual Fund Solved Examples (1) & (2).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(1): }\\frac{200\\text{ Cr}}{8\\text{ Cr}} \\quad | \\quad \\text{Ex.(2): }\\frac{10000}{25} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "उदा.(1): NAV = एकूण निधी ÷ युनिट्स = 200 कोटी ÷ 8 कोटी = ₹25 प्रति युनिट.",
          semi: "Ex.(1): NAV = Total Value ÷ Units = 200 Cr ÷ 8 Cr = ₹25 per unit.",
          en: "NAV is ₹25 per unit.",
        },
        latex: "\\text{NAV}=\\frac{200}{8}=\\text{Rs.\\ }25\\text{/unit}",
      },
      {
        hint: {
          mr: "उदा.(2): युनिट्स संख्या = गुंतवणूक ÷ NAV = 10,000 ÷ 25 = 400 युनिट्स.",
          semi: "Ex.(2): Allotted Units = 10,000 ÷ 25 = 400 units!",
          en: "400 units will be allotted.",
        },
        latex: "\\text{Units}=\\frac{10000}{25}=400\\text{ units}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.(1) NAV: Rs.\\ }25 \\\\ \\text{Ex.(2) Units: }400\\text{ units} \\end{gathered}",
  },

  // ── Problem Set 4B (Pages 111–112, Q1–Q11★) ──
  {
    id: "ps4b-q1-mcqs",
    code: "4B • Q1(1–5)",
    category: "ps4b",
    marks: 4,
    presetMode: "mf-nav-slicer",
    prompt: {
      mr: "संकीर्ण 4B प्रश्न 1 (1–5 MCQ): FV 100/MV 75; FV 10 लाभांश 50%; MF NAV ₹10.65 (500 युनिट्स); दलालीवर GST दर; खरेदीवेळी दलाली/GST.",
      semi: "PS 4B Q1 (1–5 MCQs): All 5 official textbook MCQs verified.",
      en: "Problem Set 4B Q1 (1–5): Official Textbook MCQs.",
    },
    statementLatex:
      "\\begin{gathered} \\text{(1) FV 100, MV 75}\\to\\text{Disc 25} \\\\ \\text{(2) 50\\% of FV 10}\\to\\text{Rs.5} \\\\ \\text{(3) }10.65\\times 500\\to 5325 \\\\ \\text{(4) Brok GST}\\to 18\\% \\\\ \\text{(5) Buying}\\to\\text{Added to MV} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) B (₹25 अवमूल्य); (2) B (₹5 लाभांश FV वर); (3) A (10.65 × 500 = ₹5,325).",
          semi: "(1) B (Discount ₹25), (2) B (₹5 on FV), (3) A (10.65 × 500 = 5325).",
          en: "MCQs (1)–(3): B, B, A.",
        },
        latex: "\\text{(1) B,\\ (2) B,\\ (3) A (5325)}",
      },
      {
        hint: {
          mr: "(4) दलालीवर GST 18% ⇒ (C). (5) खरेदी करताना दलाली व GST बाजारभावात मिळवतात ⇒ (A).",
          semi: "(4) C (18% GST on brokerage), (5) A (added to MV on buying).",
          en: "MCQs (4)–(5): C, A.",
        },
        latex: "\\text{(4) C (18\\%),\\ (5) A (Added)}",
      },
    ],
    answerLatex: "\\text{1B,\\ 2B,\\ 3A,\\ 4C,\\ 5A}",
  },
  {
    id: "ps4b-q2to5",
    code: "4B • Q2–Q5",
    category: "ps4b",
    marks: 4,
    presetMode: "broker-gate",
    prompt: {
      mr: "संकीर्ण 4B प्रश्न 2–5: (2) FV 100, Prem 30, Brok 0.3% खरेदी; (3) प्रशांत 50@180, FV 100, 40% लाभांश RoR; (4) 300 शेअर्स (FV 100) ₹30 अवमूल्याने विक्री; (5) ₹60,000 मध्ये MV 120 शेअर्स.",
      semi: "PS 4B Q2–Q5: (2) Prem 30 + 0.3% brok; (3) Prashant RoR; (4) 300 shares @ Disc ₹30; (5) ₹60k ÷ MV 120.",
      en: "Problem Set 4B Q2, Q3, Q4 & Q5 Solutions.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q2: }130+0.3\\%,\\ \\text{Q3: }40\\text{ on }180 \\\\ \\text{Q4: }300\\times 70,\\ \\text{Q5: }60000\\div 120 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q2: MV = 100+30 = ₹130 + 0.3% दलाली (₹0.39) = ₹130.39. Q3: प्रशांत गुंतवणूक = 50×180 = ₹9,000, लाभांश = 50×40 = ₹2,000 ⇒ RoR = (2000/9000)×100 = 22.22%.",
          semi: "Q2: MV ₹130 + ₹0.39 = ₹130.39. Q3: Div ₹2,000 / Inv ₹9,000 × 100 = 22.22%!",
          en: "Q2: ₹130.39; Q3: 22.22%.",
        },
        latex:
          "\\begin{gathered} \\text{Q2}=130+0.39=\\text{Rs.\\ }130.39 \\\\ \\text{Q3}=\\frac{2000}{9000}\\times 100=22.22\\% \\end{gathered}",
      },
      {
        hint: {
          mr: "Q4: विक्री भाव = 100 − 30 = ₹70 ⇒ मिळाले = 300×70 = ₹21,000. Q5: शेअर्स = 60,000 ÷ 120 = 500 शेअर्स.",
          semi: "Q4: MV = 100 − 30 = ₹70 ⇒ 300×70 = ₹21,000. Q5: 60,000 ÷ 120 = 500 shares.",
          en: "Q4: ₹21,000; Q5: 500 shares.",
        },
        latex:
          "\\begin{gathered} \\text{Q4}=300\\times 70=\\text{Rs.\\ }21,000 \\\\ \\text{Q5}=\\frac{60000}{120}=500\\text{ shares} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q2: }130.39 \\quad | \\quad \\text{Q3: }22.22\\%\\ (\\approx 22.2\\%) \\\\ \\text{Q4: }21,000 \\quad | \\quad \\text{Q5: }500 \\end{gathered}",
  },
  {
    id: "ps4b-q6-q7",
    code: "4B • Q6 & Q7",
    category: "ps4b",
    marks: 4,
    presetMode: "profit-balance",
    prompt: {
      mr: "संकीर्ण 4B प्रश्न 6 व 7: (6) मीता अग्रवाल ₹10,200 (MV 100) ⇒ 60 शेअर्स ₹125 ला व उरलेले ₹90 ला विकले (दलाली 0.1% प्रत्येक वेळी); (7) FV 100: Co.A (₹132, 12%) की Co.B (₹144, 16%) फायदेशीर?",
      semi: "PS 4B Q6 & Q7: (6) Smt. Mita Agrawal ₹10,200@100, sold 60@125 & rest@90 (0.1% brok); (7) Co.A (132, 12%) vs Co.B (144, 16%).",
      en: "Problem Set 4B Q6 (Mita Profit) & Q7 (Company Comparison).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q6: }102\\text{ sh}\\to 60@125+42@90 \\\\ \\text{Q7: A}(12\\%@132)\\text{ vs B}(16\\%@144) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q6 (मीता अग्रवाल — खरेदी + विक्री दोन्हीवर 0.1% दलाली): शेअर्स = 10,200 ÷ 100 = 102; खरेदी दलाली (0.1% × 10,200) = ₹10.20 ⇒ एकूण खरेदी खर्च = ₹10,210.20. विक्री = 60×125 + 42×90 = ₹11,280 − 0.1% विक्री दलाली (₹11.28) = ₹11,268.72 ⇒ निव्वळ नफा = 11,268.72 − 10,210.20 = ₹1,058.52!",
          semi: "Q6 (Mita — 0.1% brokerage on BOTH buy & sell): 102 shares; Buy outlay = 10,200 + 10.20 = ₹10,210.20. Net sale = (60×125 + 42×90) − 11.28 = ₹11,268.72 ⇒ Profit = 11,268.72 − 10,210.20 = ₹1,058.52!",
          en: "Q6 Profit after both 0.1% buy and sell brokerages is ₹1,058.52.",
        },
        latex:
          "\\begin{gathered} \\text{Buy}=10200+10.20=10,210.20 \\\\ \\text{Sale}=11280-11.28=11,268.72 \\\\ \\text{Profit}=\\text{Rs.\\ }1,058.52 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q7 (FV = ₹100): Co.A RoR = (12/132)×100 = 9.09%; Co.B RoR = (16/144)×100 = 11.11% ⇒ कंपनी B जास्त फायदेशीर!",
          semi: "Q7: Co.A RoR = (12/132)×100 = 9.09%; Co.B RoR = (16/144)×100 = 11.11% ⇒ Company B is more profitable!",
          en: "Company B (11.11%) beats Company A (9.09%).",
        },
        latex:
          "\\begin{gathered} \\text{A}=9.09\\%,\\ \\text{B}=11.11\\% \\\\ \\implies \\text{Company B better} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q6 Profit: Rs.\\ }1,058.52 \\\\ \\text{Q7: Company B (11.11\\%)} \\end{gathered}",
  },
  {
    id: "ps4b-q8to10-star",
    code: "4B • Q8★–Q10★",
    category: "ps4b",
    marks: 4,
    presetMode: "broker-gate",
    prompt: {
      mr: "संकीर्ण 4B स्टार Q8★–Q10★: (8★) आदित्य संघवी ₹50,118 (MV 50, Brok 0.2%, GST 18%); (9★) बाटलीवाला विक्री ₹30,350 व खरेदी ₹69,650 (Brok 0.1%, GST 18%); (10★) अरुणा ठक्कर 100@1200 (Brok 0.3%, GST 18%).",
      semi: "PS 4B Star Q8★–Q10★: (8★) Sanghavi ₹50,118 shares; (9★) Batliwala ₹1L trades tax+brok; (10★) Aruna Thakkar 100@1200.",
      en: "Problem Set 4B Star Q8★, Q9★ & Q10★ Solutions.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q8}\\star:\\ 50118\\div 50.118 \\\\ \\text{Q9}\\star:\\ 30350+69650=1,00,000 \\\\ \\text{Q10}\\star:\\ 100\\times 1200\\ (0.3\\%+18\\%) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q8★ संघवी: 1 शेअर खर्च = 50 + 0.10 + 0.018 = ₹50.118 ⇒ शेअर्स = 50,118 ÷ 50.118 = 1,000 शेअर्स!",
          semi: "Q8★ Sanghavi: Cost/sh = 50 + 0.10 + 0.018 = ₹50.118 ⇒ 50,118 ÷ 50.118 = 1,000 shares!",
          en: "Sanghavi purchased 1,000 shares.",
        },
        latex:
          "\\begin{gathered} \\text{Q8}\\star\\ \\text{Cost/sh}=50.118 \\\\ \\text{Shares}=\\frac{50118}{50.118}=1,000 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q9★ बाटलीवाला: एकूण उलाढाल = 30,350 + 69,650 = ₹1,00,000 ⇒ दलाली (0.1%) = ₹100; GST (18%) = ₹18 ⇒ एकूण खर्च = ₹118!",
          semi: "Q9★ Batliwala: Total turnover = 30,350 + 69,650 = ₹1,00,000 ⇒ Brok = ₹100 + GST ₹18 = ₹118 total expenditure!",
          en: "Batliwala's total brokerage + GST is ₹118.",
        },
        latex:
          "\\begin{gathered} \\text{Q9}\\star\\ \\text{Brok}=100,\\ \\text{GST}=18 \\\\ \\text{Total Spent}=\\text{Rs.\\ }118 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q10★ अरुणा ठक्कर: (1) निव्वळ रक्कम = 100×1200 = ₹1,20,000; (2) दलाली (0.3%) = ₹360; (3) GST (18%) = ₹64.80; (4) एकूण रक्कम = ₹1,20,424.80!",
          semi: "Q10★ Aruna: (1) Net = ₹1,20,000; (2) Brok = ₹360; (3) GST = ₹64.80; (4) Total Paid = ₹1,20,424.80!",
          en: "Aruna Thakkar paid ₹1,20,424.80 in total.",
        },
        latex:
          "\\begin{gathered} 1,20,000 + 360 + 64.80 \\\\ = \\text{Rs.\\ }1,20,424.80 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q8}\\star:\\ 1,000 \\quad | \\quad \\text{Q9}\\star:\\ \\text{Rs.\\ }118 \\\\ \\text{Q10}\\star:\\ \\text{Rs.\\ }1,20,424.80 \\end{gathered}",
  },
  {
    id: "ps4b-q11-star",
    code: "4B • Q11★",
    category: "ps4b",
    marks: 4,
    presetMode: "profit-balance",
    prompt: {
      mr: "संकीर्ण 4B प्रश्न 11★: अनघा दोशी यांनी ₹100 FV चे 22 शेअर्स MV ₹660 ने घेतले. 20% लाभांश घेतल्यावर सर्व शेअर्स MV ₹650 ला विकले (दलाली 0.1% प्रत्येक वेळी). शेकडा नफा वा तोटा (पूर्णांकात) काढा.",
      semi: "PS 4B Q11★: Anagha Doshi bought 22 shares (FV 100) @ MV 660, took 20% dividend, sold all @ MV 650 (0.1% brok each trade). Profit/Loss %?",
      en: "Problem Set 4B Q11★: Smt. Anagha Doshi's Trade Return %.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Buy: }22\\times 660+0.1\\%,\\ \\text{Div}=20\\% \\\\ \\text{Sell: }22\\times 650-0.1\\% \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "खरेदी + 0.1% दलाली: 22×660 = ₹14,520 + ₹14.52 = ₹14,534.52. (टीप: केवळ 22×660 = ₹14,520 ला सम इन्व्हेस्टेड म्हटले तरी दलालीसह एकूण खर्च ₹14,534.52 होतो).",
          semi: "Buy outlay: Share value = 22×660 = ₹14,520 + 0.1% brok (₹14.52) = ₹14,534.52.",
          en: "Total buy cost with 0.1% brokerage is ₹14,534.52.",
        },
        latex:
          "\\begin{gathered} \\text{Outlay}=14520+14.52 \\\\ = \\text{Rs.\\ }14,534.52 \\end{gathered}",
      },
      {
        hint: {
          mr: "लाभांश (FV ₹100 वर 20% = ₹20): 22×20 = ₹440. विक्री: 22×650 = ₹14,300 − ₹14.30 दलाली = ₹14,285.70 ⇒ एकूण आवक = 14,285.70 + 440 = ₹14,725.70.",
          semi: "Dividend = 22×20 = ₹440. Net Sale = 14,300 − 14.30 = ₹14,285.70 ⇒ Total Income = ₹14,725.70.",
          en: "Total receipts equal ₹14,725.70.",
        },
        latex:
          "\\begin{gathered} \\text{Div}=440,\\ \\text{Sale}=14,285.70 \\\\ \\text{Income}=14,725.70 \\end{gathered}",
      },
      {
        hint: {
          mr: "नफा = 14,725.70 − 14,534.52 = ₹191.18 ⇒ शेकडा नफा = (191.18 / 14,534.52) × 100 = 1.32% ≈ 1% नफा!",
          semi: "Profit = 14,725.70 − 14,534.52 = ₹191.18 ⇒ Profit % = (191.18 / 14,534.52)×100 = 1.32% ≈ 1% profit!",
          en: "She earned ~1% profit (nearest integer).",
        },
        latex:
          "\\begin{gathered} \\text{Profit}=191.18 \\\\ \\%=\\frac{191.18}{14534.52}\\times 100\\approx 1\\% \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Invested}=14,520\\ (14,534.52) \\\\ \\text{Profit} \\approx 1\\%\\ (\\text{Rs.\\ }191.18) \\end{gathered}",
  },
];

export const FP_M4_QUIZ: FpQuizQuestion[] = [
  {
    id: "alg4-m4-q1",
    question: {
      mr: "शेअर्सच्या खरेदी-विक्रीतील दलालीवर आकारल्या जाणाऱ्या GST चा दर किती असतो?",
      semi: "PS 4B Q1(4): What is the rate of GST levied on share brokerage?",
      en: "Rate of GST on share brokerage services:",
    },
    options: [
      { mr: "5%", semi: "5%", en: "5%" },
      { mr: "12%", semi: "12%", en: "12%" },
      { mr: "18%", semi: "18%", en: "18%" },
      { mr: "28%", semi: "28%", en: "28%" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "दलाल देत असलेल्या सेवांवर 18% GST (9% CGST + 9% SGST) आकारतात.",
      semi: "Brokerage is a financial service taxed at 18% (9% CGST + 9% SGST)!",
      en: "18% GST applies to brokerage.",
    },
  },
  {
    id: "alg4-m4-q2",
    question: {
      mr: "शेअर्स विकत घेताना एका शेअरची एकूण किंमत काढण्यासाठी दलाली व GST बाजारभावात (MV) ___.",
      semi: "PS 4B Q1(5): When buying a share, brokerage and GST are ___ the Market Value (MV).",
      en: "At purchase, Brokerage & GST are ___ Market Value:",
    },
    options: [
      { mr: "मिळवतात (+ Added)", semi: "Added (+)", en: "Added to MV" },
      { mr: "वजा करतात (− Subtracted)", semi: "Subtracted (−)", en: "Subtracted from MV" },
      { mr: "गुणतात (×)", semi: "Multiplied", en: "Multiplied" },
      { mr: "भागाकार करतात (÷)", semi: "Divided", en: "Divided" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "खरेदीवेळी आपल्याला दलाली व GST जास्त भरावा लागतो (MV + Brok + GST), तर विक्रीवेळी ते वजा होतात.",
      semi: "Buy cost ADDS Brokerage + GST to MV; sell proceeds SUBTRACT them!",
      en: "Purchase adds brokerage and GST to MV.",
    },
  },
  {
    id: "alg4-m4-q3",
    question: {
      mr: "एका म्युच्युअल फंडाचे एका युनिटचे NAV ₹10.65 असेल, तर 500 युनिट्स घेण्यासाठी किती रुपये लागतील?",
      semi: "PS 4B Q1(3): If NAV of one Mutual Fund unit is ₹10.65, amount needed for 500 units is:",
      en: "Cost of 500 Mutual Fund units at NAV ₹10.65:",
    },
    options: [
      { mr: "₹5,325", semi: "₹5,325", en: "₹5,325" },
      { mr: "₹5,235", semi: "₹5,235", en: "₹5,235" },
      { mr: "₹5,32,500", semi: "₹5,32,500", en: "₹5,32,500" },
      { mr: "₹53,250", semi: "₹53,250", en: "₹53,250" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "एकूण रक्कम = NAV × युनिट्स = 10.65 × 500 = ₹5,325.",
      semi: "Amount = NAV × Units = 10.65 × 500 = ₹5,325!",
      en: "10.65 × 500 = ₹5,325.",
    },
  },
  {
    id: "alg4-m4-q4",
    question: {
      mr: "कोणत्या योजनेतील म्युच्युअल फंड गुंतवणूक आयकर कलम 80C अंतर्गत करसवलतीस पात्र ठरते?",
      semi: "Which type of Mutual Fund qualifies for tax deduction under Section 80C?",
      en: "Section 80C tax deduction applies to which Mutual Fund?",
    },
    options: [
      { mr: "ELSS (Equity Linked Savings Scheme)", semi: "ELSS", en: "ELSS" },
      { mr: "Liquid Fund", semi: "Liquid Fund", en: "Liquid Fund" },
      { mr: "Fixed Deposit", semi: "Fixed Deposit", en: "Fixed Deposit" },
      { mr: "Gold ETF", semi: "Gold ETF", en: "Gold ETF" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "पान १०८ नुसार ELSS (Equity Linked Savings Scheme) मधील गुंतवणूक आयकर कलम 80C खाली वजावटीस पात्र असते.",
      semi: "As noted on textbook p. 108, ELSS investments are deductible under Section 80C!",
      en: "ELSS qualifies for Section 80C deduction.",
    },
  },
];
