import type { LocalizedText } from "@/lib/i18n";
import type { FpConceptStep, FpQuizQuestion } from "./financial-planning";

export type FpM2Mode =
  | "watch-chain"
  | "itc-deductor"
  | "composition-compare"
  | "igst-waterfall";

export interface FpM2Problem {
  id: string;
  code: string;
  category: "set42" | "ps4a" | "examples";
  marks: 2 | 3 | 4;
  presetMode: FpM2Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const FP_M2_CONCEPTS: (FpConceptStep & { linkedMode: FpM2Mode })[] = [
  {
    id: "fp-m2-c1",
    linkedMode: "watch-chain",
    title: {
      mr: "१. व्यवसाय साखळी (B2B व B2C) व अप्रत्यक्ष कर (पान ८७–८९)",
      semi: "1. Trading Chain (B2B vs B2C) & Indirect Tax Burden",
      en: "1. Supply-Chain GST Flow: Manufacturer to Consumer",
    },
    formula:
      "\\begin{gathered} \\text{B2B: GSTIN} \\to \\text{GSTIN} \\\\ \\text{B2C: GSTIN} \\to \\text{Consumer} \\\\ \\text{Total Govt Tax} = \\text{Final Output} \\end{gathered}",
    explanation: {
      mr: "दोन GSTIN धारक व्यापाऱ्यांमधील व्यवहारास B2B तर शेवटच्या ग्राहकाशी होणाऱ्या व्यवहारास B2C म्हणतात. घड्याळ साखळीत उत्पादक (₹24) + घाऊक व्यापारी (₹12) + किरकोळ व्यापारी (₹12) यांनी मिळून भरलेला ₹48 कर शेवटी ग्राहकानेच (₹448) दिला — म्हणून GST हा अप्रत्यक्ष कर आहे!",
      semi: "Sales between two registered dealers are B2B; final sale to a consumer is B2C. In the Watch chain (₹200 → ₹300 → ₹400 @12%), traders remit ₹24 + ₹12 + ₹12 = ₹48, all borne by the buyer (₹448)!",
      en: "B2B trades claim ITC downstream, while B2C completes the chain where the end consumer bears the entire net tax.",
    },
  },
  {
    id: "fp-m2-c2",
    linkedMode: "itc-deductor",
    title: {
      mr: "२. इनपुट टॅक्स क्रेडिट (ITC) व देय GST सूत्र (पान ८९–९३)",
      semi: "2. Input Tax Credit (ITC) & GST Payable Formula",
      en: "2. Computing GST Payable via Input Tax Credit (ITC)",
    },
    formula:
      "\\begin{gathered} \\text{GST Payable} = \\text{Output Tax} - \\text{ITC} \\\\ \\text{CGST} = \\text{SGST} = \\frac{\\text{Payable}}{2} \\\\ \\text{If Output} \\le \\text{ITC} \\implies \\text{Pay } 0 \\end{gathered}",
    explanation: {
      mr: "खरेदीवर भरलेला कर म्हणजे ‘इनपुट टॅक्स’ (ITC) आणि विक्रीवर गोळा केलेला कर म्हणजे ‘आऊटपुट टॅक्स’. शासनाकडे कर भरताना गोळा केलेल्या करातून भरलेला कर वजा करतात. जर Output = ITC तर देय कर ₹0; जर Output < ITC तर उरलेले क्रेडिट पुढच्या महिन्यासाठी शिल्लक राहते!",
      semi: "Tax paid on purchase = Input Tax (ITC); tax collected on sale = Output Tax. Deduct ITC from Output! If Output == ITC, payable is ₹0; if Output < ITC, excess credit carries forward with ₹0 cash due!",
      en: "Traders subtract Input Tax Credit from Output Tax so tax is effectively paid only on value added.",
    },
  },
  {
    id: "fp-m2-c3",
    linkedMode: "composition-compare",
    title: {
      mr: "३. आपसमेळ योजना (Composition Scheme < ₹1.5 कोटी, पान ९४–९५)",
      semi: "3. Composition Scheme (< ₹1.5 Cr) & UTGST Rule",
      en: "3. Composition Dealers (1% / 5%) & Union Territory Tax",
    },
    formula:
      "\\begin{gathered} \\text{Mfg/Trader: } 1\\%\\ (0.5\\%+0.5\\%) \\\\ \\text{Restaurant: } 5\\%\\ (2.5\\%+2.5\\%) \\\\ \\text{Bill of Supply (No ITC)} \\end{gathered}",
    explanation: {
      mr: "₹20 लाख ते ₹1.5 कोटी उलाढाल असणारे व्यापारी दर ३ महिन्यांनी साधा कर (उत्पादक/विक्रेते 1%, उपाहारगृहे 5%) भरतात. त्यांना ग्राहकाकडून कर घेता येत नाही (Bill of Supply देतात), ITC मिळत नाही व आंतरराज्यीय विक्री करता येत नाही. टीप: केंद्रशासित प्रदेशांत (उदा. चंदीगड) SGST ऐवजी UTGST असतो.",
      semi: "Dealers under ₹1.5 Cr opting for Composition issue a Bill of Supply (cannot collect tax or claim ITC, quarterly returns, no inter-state sale). Note: Union Territories like Chandigarh charge UTGST instead of SGST!",
      en: "Composition dealers pay a flat 1% or 5% without ITC; Union Territories collect CGST + UTGST.",
    },
  },
  {
    id: "fp-m2-c4",
    linkedMode: "igst-waterfall",
    title: {
      mr: "४. आंतरराज्यीय व्यवहार: IGST क्रेडिट वापरण्याचा क्रम (पान ९५–९६)",
      semi: "4. Inter-State IGST Credit Priority Rule (IGST → CGST → SGST)",
      en: "4. Inter-State IGST Set-Off Sequence",
    },
    formula:
      "\\begin{gathered} \\text{IGST ITC} \\to \\text{1st IGST} \\\\ \\to \\text{2nd CGST} \\to \\text{3rd SGST} \\end{gathered}",
    explanation: {
      mr: "दोन राज्यांमध्ये (Inter-state) खरेदी-विक्री केल्यास केंद्राकडे संपूर्ण IGST भरतात. उदाहरणार्थ, महाराष्ट्रातील M ने पंजाबच्या P कडून ₹5,600 IGST देऊन वस्तू आणली व राज्यात ₹7,000 (CGST ₹3,500 + SGST ₹3,500) गोळा केले, तर क्रेडिट प्रथम IGST (₹0), नंतर CGST (₹3,500), व उरलेले ₹2,100 SGST साठी वापरतात ⇒ देय SGST = ₹1,400!",
      semi: "Inter-state purchases attract central IGST. When offsetting ₹5,600 IGST credit against local ₹3,500 CGST + ₹3,500 SGST, clear IGST (0) first, CGST (3,500) second, then apply remaining ₹2,100 to SGST ⇒ Pay ₹1,400 SGST!",
      en: "IGST credit offsets IGST first, then CGST, and whatever remains offsets SGST.",
    },
  },
];

export const FP_M2_PROBLEMS: FpM2Problem[] = [
  // ── Practice Set 4.2 (Pages 93–94, Q1–Q7) ──
  {
    id: "ps42-q1-q2",
    code: "4.2 • Q1 & Q2",
    category: "set42",
    marks: 3,
    presetMode: "itc-deductor",
    prompt: {
      mr: "सरावसंच 4.2 प्रश्न 1 व 2: (1) चेतना स्टोअर्सने खरेदीवर ₹1,00,500 व विक्रीवर ₹1,22,500 GST गोळा केला तर देय GST काढा. (2) नझमाने ₹12,500 दिले व ₹14,750 गोळा केले तर ITC व देय GST काढा.",
      semi: "Set 4.2 Q1 & Q2: (1) Chetana Store ITC ₹1,00,500, Output ₹1,22,500 ⇒ Payable; (2) Nazama ITC ₹12,500, Output ₹14,750.",
      en: "Practice Set 4.2 Q1 & Q2: Direct Output Tax − ITC Subtraction.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q1: Out}=1,22,500,\\ \\text{In}=1,00,500 \\\\ \\text{Q2: Out}=14,750,\\ \\text{In}=12,500 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q1: चेतना स्टोअर्सचा देय GST = आऊटपुट टॅक्स − इनपुट टॅक्स (ITC) = 1,22,500 − 1,00,500 = ₹22,000.",
          semi: "Q1: Chetana GST payable = 1,22,500 − 1,00,500 = ₹22,000.",
          en: "Q1: Subtract Input from Output to get ₹22,000.",
        },
        latex:
          "\\begin{gathered} \\text{Q1 Payable} = 122500 - 100500 \\\\ = \\text{Rs.\\ }22,000 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q2: नझमा यांचे ITC = खरेदीवरील कर = ₹12,500; देय GST = 14,750 − 12,500 = ₹2,250.",
          semi: "Q2: Nazama ITC = ₹12,500; GST payable = 14,750 − 12,500 = ₹2,250.",
          en: "Q2: ITC is ₹12,500 and Payable GST is ₹2,250.",
        },
        latex:
          "\\begin{gathered} \\text{Q2 ITC} = \\text{Rs.\\ }12,500 \\\\ \\text{Payable} = 14750 - 12500 = \\text{Rs.\\ }2,250 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q1: Rs.\\ }22,000 \\\\ \\text{Q2: ITC Rs.\\ }12,500 \\\\ \\text{Payable = Rs.\\ }2,250 \\end{gathered}",
  },
  {
    id: "ps42-q3-amir",
    code: "4.2 • Q3",
    category: "set42",
    marks: 3,
    presetMode: "watch-chain",
    prompt: {
      mr: "सरावसंच 4.2 प्रश्न 3: अमीर एन्टरप्राइझने ₹3,800 GST भरला व अकबरी ब्रदर्सकडून ₹4,100 गोळा केला. मयंक फूड कॉर्नरने अकबरी ब्रदर्सला ₹4,500 GST दिला. प्रत्येक व्यवहारातील देय GST, CGST व SGST काढा.",
      semi: "Set 4.2 Q3: Amir paid ₹3800, collected ₹4100 from Akbari Bros; Akbari collected ₹4500 from Mayank. Find payable CGST & SGST at each stage.",
      en: "Practice Set 4.2 Q3: 2-Stage Sauce Bottle Trading Chain.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Amir: In }3800,\\ \\text{Out }4100 \\\\ \\text{Akbari: In }4100,\\ \\text{Out }4500 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "अमीर एन्टरप्राइझ: देय GST = 4100 − 3800 = ₹300 ⇒ CGST = ₹150 व SGST = ₹150.",
          semi: "Stage 1 (Amir Enterprise): GST payable = 4100 − 3800 = ₹300 ⇒ CGST = ₹150, SGST = ₹150.",
          en: "Amir pays ₹300 total (₹150 CGST + ₹150 SGST).",
        },
        latex:
          "\\begin{gathered} \\text{Amir GST} = 4100 - 3800 = 300 \\\\ \\text{CGST} = \\text{SGST} = \\text{Rs.\\ }150 \\end{gathered}",
      },
      {
        hint: {
          mr: "अकबरी ब्रदर्स: देय GST = 4500 − 4100 = ₹400 ⇒ CGST = ₹200 व SGST = ₹200. (टीप: मयंक फूड कॉर्नरने फक्त खरेदीवर ₹4,500 भरले आहेत; पुढील विक्री दिलेली नाही.)",
          semi: "Stage 2 (Akbari Bros): GST payable = 4500 − 4100 = ₹400 ⇒ CGST = ₹200, SGST = ₹200. (Mayank only paid ₹4,500 on purchase; no onward sale is given.)",
          en: "Akbari Bros pays ₹400 total (₹200 CGST + ₹200 SGST); Mayank is the buyer with no resale stated.",
        },
        latex:
          "\\begin{gathered} \\text{Akbari GST} = 4500 - 4100 = 400 \\\\ \\text{CGST} = \\text{SGST} = \\text{Rs.\\ }200 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Amir: GST 300, CGST=SGST=Rs.\\ }150 \\\\ \\text{Akbari: GST 400, CGST=SGST=Rs.\\ }200 \\end{gathered}",
  },
  {
    id: "ps42-q4-q5",
    code: "4.2 • Q4 & Q5",
    category: "set42",
    marks: 3,
    presetMode: "composition-compare",
    prompt: {
      mr: "सरावसंच 4.2 प्रश्न 4 व 5: (4) चंदीगड (संघराज्य) मलिक गॅस एजन्सीने ₹24,500 ला टाक्या घेऊन ₹26,500 ला विकल्या (5% GST) तर देय GST, CGST व UTGST; (5) मे. ब्युटी प्रॉडक्ट्सने ₹6,000 वर 18% देऊन ₹10,000 ला विकले तर कर बीजकातील CGST व SGST.",
      semi: "Set 4.2 Q4 & Q5: (4) Chandigarh UT Malik Gas ₹24.5k→₹26.5k @5% (CGST & UTGST); (5) Beauty Products ₹6k→₹10k @18% tax INVOICE amounts.",
      en: "Practice Set 4.2 Q4 (UTGST) & Q5 (Invoice Tax vs Payable Trap).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q4 (UT): } 24,500 \\to 26,500\\ (5\\%) \\\\ \\text{Q5 (Invoice): Sale }10,000\\ (18\\%) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q4 (चंदीगड UT): ITC = 5% × 24,500 = ₹1,225; Output = 5% × 26,500 = ₹1,325 ⇒ देय GST = ₹100 ⇒ CGST = ₹50 व UTGST = ₹50!",
          semi: "Q4 (Chandigarh UT): ITC = ₹1,225, Output = ₹1,325 ⇒ Payable GST = ₹100 ⇒ CGST = ₹50, UTGST = ₹50!",
          en: "Q4 uses UTGST instead of SGST: ₹50 CGST and ₹50 UTGST.",
        },
        latex:
          "\\begin{gathered} \\text{In}=1225,\\ \\text{Out}=1325 \\\\ \\text{Payable}=100 \\\\ \\text{CGST}=\\text{UTGST}=\\text{Rs.\\ }50 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q5 (सावधान!): प्रश्नात ‘तयार केलेल्या कर बीजकात’ दाखवलेला CGST व SGST विचारला आहे (देय कर नव्हे)! म्हणून विक्री ₹10,000 वर 9% CGST = ₹900 आणि 9% SGST = ₹900 (टीप: देय कर ₹360 असेल).",
          semi: "Q5 Exam Trap! Question asks CGST & SGST shown ON THE TAX INVOICE issued to customer (on ₹10,000 sale), NOT net payable (₹360)! So 9% of ₹10,000 = ₹900 each!",
          en: "Tax invoice shows 9% CGST and 9% SGST on the ₹10,000 sale = ₹900 each.",
        },
        latex:
          "\\begin{gathered} \\text{Q5 Invoice: } 9\\%\\text{ of }10,000 \\\\ \\text{CGST} = \\text{SGST} = \\text{Rs.\\ }900 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q4: CGST = UTGST = Rs.\\ }50 \\\\ \\text{Q5: Invoice CGST=SGST=Rs.\\ }900 \\end{gathered}",
  },
  {
    id: "ps42-q6-q7",
    code: "4.2 • Q6 & Q7",
    category: "set42",
    marks: 4,
    presetMode: "watch-chain",
    prompt: {
      mr: "सरावसंच 4.2 प्रश्न 6 व 7: (6) दुकानदार ते ग्राहक (B2C) कर बीजक: मोबाइल बॅटरी ₹200 (12%, HSN 8507) व हेडफोन ₹750 (18%, HSN 8518); (7) B2B कर बीजक: 100 पेन्सिल बॉक्स ₹20 (HSN 3924, 12%) व 50 जिग सॉ पझल्स ₹100 (HSN 9503, 12%).",
      semi: "Set 4.2 Q6 & Q7: Compute totals for (6) B2C Battery+Headphone invoice & (7) B2B Pencil Boxes+Puzzles invoice.",
      en: "Practice Set 4.2 Q6 (B2C Invoice) & Q7 (B2B Invoice).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q6 (B2C): }200(12\\%)+750(18\\%) \\\\ \\text{Q7: }100\\times 20+50\\times 100\\ (12\\%) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q6 (B2C): पुरवठादार नाव, पत्ता, राज्य, तारीख, बीजक क्र. व GSTIN नोंदवा. बॅटरी = ₹200 (+12+12=₹224); हेडफोन = ₹750 (+67.50+67.50=₹885) ⇒ एकूण B2C बिल = ₹1,109 (CGST=SGST=₹79.50).",
          semi: "Q6 (B2C Header: Supplier, Address, State, Date, Invoice No., GSTIN): Battery ₹224 + Headphone ₹885 ⇒ Grand Total = ₹1,109 (CGST = SGST = ₹79.50).",
          en: "Fill B2C header fields; Q6 invoice totals ₹1,109.",
        },
        latex:
          "\\begin{gathered} \\text{Q6: } 224 + 885 = \\text{Rs.\\ }1,109 \\\\ (\\text{CGST}=\\text{SGST}=\\text{Rs.\\ }79.50) \\end{gathered}",
      },
      {
        hint: {
          mr: "Q7 (B2B): पुरवठादार व प्राप्तकर्ता दोन्हीचे GSTIN/पत्ता नोंदवा! पेन्सिल बॉक्स = ₹2,000 (+120+120=₹2,240); पझल्स = ₹5,000 (+300+300=₹5,600) ⇒ एकूण B2B बिल = ₹7,840.",
          semi: "Q7 (B2B Header: both Supplier & Recipient GSTIN): Boxes ₹2,000 (+240) + Puzzles ₹5,000 (+600) ⇒ Taxable ₹7,000 + CGST ₹420 + SGST ₹420 = ₹7,840!",
          en: "Include both GSTIN headers; Q7 B2B invoice totals ₹7,840.",
        },
        latex:
          "\\begin{gathered} \\text{Q7 Taxable}=2000+5000=7000 \\\\ \\text{Total}=7000+840=\\text{Rs.\\ }7,840 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q6 (B2C): Rs.\\ }1,109 \\\\ \\text{Q7 (B2B): Rs.\\ }7,840 \\end{gathered}",
  },

  // ── Textbook Solved Examples (Pages 90–92, 96) ──
  {
    id: "ex42-solved-1to3",
    code: "p.90–91 • Ex.(1–3)",
    category: "examples",
    marks: 4,
    presetMode: "itc-deductor",
    prompt: {
      mr: "सोडवलेली उदा. (1–3) (पान ९०–९१): (1) रोहित ₹6500 → ₹8000; (2) जय केमिकल्स ₹8000 → ₹10,000 करपात्र (18%); (3) जय केमिकल्स ₹8000 (करासह) → ₹10,000 (करासह) 18% GST.",
      semi: "Solved Ex.(1–3) (pp.90–91): (1) Rohit ₹6500→₹8000; (2) Jay Chem Taxable ₹8k→₹10k @18%; (3) Inclusive ₹8k→₹10k @18%!",
      en: "Textbook Ex. (1)–(3): Direct ITC vs GST-Inclusive Purchase & Sale.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(1): In }6500,\\ \\text{Out }8000 \\\\ \\text{Ex.(2): }8000\\to 10000\\ (18\\%) \\\\ \\text{Ex.(3): Incl. }8000\\to 10000 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Ex.(1): देय = 8000−6500 = ₹1,500 (CGST=SGST=₹750). Ex.(2): In=1440, Out=1800 ⇒ देय = ₹360 (CGST=SGST=₹180).",
          semi: "Ex.(1): 8000−6500 = ₹1,500 (₹750 each). Ex.(2): 1800−1440 = ₹360 (₹180 each).",
          en: "Ex.(1) gives ₹750 each; Ex.(2) gives ₹180 each.",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(1): CGST}=\\text{SGST}=\\text{Rs.\\ }750 \\\\ \\text{Ex.(2): } 1800-1440=360 \\\\ \\implies \\text{CGST}=\\text{SGST}=\\text{Rs.\\ }180 \\end{gathered}",
      },
      {
        hint: {
          mr: "Ex.(3) करासह किंमती!: x = 8000×100/118 = ₹6779.66 ⇒ ITC = ₹1220.34; y = 10000×100/118 = ₹8474.58 ⇒ Output = ₹1525.42.",
          semi: "Ex.(3) Inclusive Trap!: Taxable buy = 6779.66 (ITC = 1220.34); Taxable sale = 8474.58 (Output = 1525.42).",
          en: "Extract taxable values using 100/118 first in Ex.(3).",
        },
        latex:
          "\\begin{gathered} \\text{ITC}=8000-6779.66=1220.34 \\\\ \\text{Out}=10000-8474.58=1525.42 \\end{gathered}",
      },
      {
        hint: {
          mr: "Ex.(3): देय GST = 1525.42 − 1220.34 = ₹305.08 ⇒ CGST = SGST = ₹152.54!",
          semi: "Ex.(3): Payable = 1525.42 − 1220.34 = ₹305.08 ⇒ CGST = SGST = ₹152.54!",
          en: "Half of ₹305.08 gives ₹152.54 each.",
        },
        latex:
          "\\begin{gathered} \\text{Payable} = 305.08 \\\\ \\text{CGST}=\\text{SGST}=\\text{Rs.\\ }152.54 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.(1): Rs.\\ }750,\\ \\text{Ex.(2): Rs.\\ }180 \\\\ \\text{Ex.(3): Rs.\\ }152.54\\text{ each} \\end{gathered}",
  },
  {
    id: "ex42-cycle-igst",
    code: "p.92,96 • Cycle & IGST",
    category: "examples",
    marks: 4,
    presetMode: "igst-waterfall",
    prompt: {
      mr: "पान ९२ (सायकल कृती उदा. ४) व पान ९६ (आंतरराज्यीय IGST): (A) सायकल ₹4000 → ₹4800 → ₹5200 (12% GST); (B) व्यापारी M (MH) यांनी P (PB) कडून ₹5600 IGST देऊन स्थानिक ₹7000 (CGST ₹3500 + SGST ₹3500) गोळा केले.",
      semi: "p.92 Cycle Chain Ex.(4) (₹4k→₹4.8k→₹5.2k @12%) & p.96 IGST Waterfall (M bought from Punjab ₹5,600 IGST, sold locally ₹7,000 GST).",
      en: "Textbook p. 92 Cycle Chain & p. 96 Inter-State IGST Credit Cascade.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Cycle: } 4000\\to 4800\\to 5200\\ (12\\%) \\\\ \\text{IGST In }5600\\text{ vs }3500+3500 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "सायकल साखळी: उत्पादक देय = ₹480 (240+240); घाऊक = 576−480 = ₹96 (48+48); दुकानदार = 624−576 = ₹48 (24+24); एकूण = ₹624 (312+312).",
          semi: "Cycle Boxes: Mfg ₹480 (240+240); Wholesaler 576−480=₹96 (48+48); Retailer 624−576=₹48 (24+24); Total = ₹624!",
          en: "Cycle chain totals ₹624 (CGST ₹312 + SGST ₹312).",
        },
        latex:
          "\\begin{gathered} \\text{Mfg: }480,\\ \\text{Whol: }96,\\ \\text{Ret: }48 \\\\ \\text{Total} = 624\\ (312+312) \\end{gathered}",
      },
      {
        hint: {
          mr: "IGST वजावट (p.96): ₹5,600 IGST क्रेडिट प्रथम IGST (₹0), नंतर CGST (₹3,500 वापरून देय ₹0), उरलेले ₹2,100 SGST साठी ⇒ देय SGST = 3500 − 2100 = ₹1,400!",
          semi: "IGST Priority Rule: ₹5,600 clears CGST (₹3,500 used → ₹0 due), leaving ₹2,100 for SGST ⇒ Payable SGST = 3500 − 2100 = ₹1,400!",
          en: "Remaining ₹2,100 offsets SGST leaving ₹1,400 SGST payable.",
        },
        latex:
          "\\begin{gathered} \\text{CGST Due} = 3500 - 3500 = 0 \\\\ \\text{SGST Due} = 3500 - 2100 = \\text{Rs.\\ }1,400 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Cycle GST: Rs.\\ }624\\ (312+312) \\\\ \\text{IGST Cascade: SGST Rs.\\ }1,400 \\end{gathered}",
  },

  // ── Problem Set 4A (Pages 109–111, Q1–Q10★) ──
  {
    id: "ps4a-q1-mcqs",
    code: "4A • Q1(1–6)",
    category: "ps4a",
    marks: 4,
    presetMode: "composition-compare",
    prompt: {
      mr: "संकीर्ण 4A प्रश्न 1 (1–6 MCQ): जीवनावश्यक दर, केंद्र कर, GST तारीख, स्टील भांडी SGST, GSTIN अंकाक्षरे व B2B.",
      semi: "Problem Set 4A Q1 (1–6 MCQs): All 6 textbook multiple-choice questions verified.",
      en: "Problem Set 4A Q1 (1–6): Official Textbook MCQs.",
    },
    statementLatex:
      "\\begin{gathered} \\text{(1) Essential }\\to 0\\%\\text{ (C)} \\\\ \\text{(2) Intra Central }\\to\\text{CGST (B)} \\\\ \\text{(3) Start Date }\\to\\text{1 Jul 17 (D)} \\\\ \\text{(4) 18\\% SGST }\\to 9\\%\\text{ (B)} \\\\ \\text{(5) GSTIN Len }\\to 15\\text{ (A)} \\\\ \\text{(6) Dealer-Dealer }\\to\\text{B2B (B)} \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) जीवनावश्यक वस्तूंवर 0% ⇒ (C). (2) एका राज्यातील केंद्राचा कर CGST ⇒ (B). (3) १ जुलै २०१७ ⇒ (D).",
          semi: "(1) C (0% essential), (2) B (CGST within state), (3) D (1st July 2017).",
          en: "MCQs (1)–(3): C, B, D.",
        },
        latex:
          "\\begin{gathered} \\text{(1) C (0\\%),\\ (2) B (CGST)} \\\\ \\text{(3) D (1 Jul 2017)} \\end{gathered}",
      },
      {
        hint: {
          mr: "(4) 18% पैकी निम्मा SGST = 9% ⇒ (B). (5) GSTIN मध्ये 15 अंकाक्षरे ⇒ (A). (6) नोंदणीकृत ते नोंदणीकृत = B2B ⇒ (B).",
          semi: "(4) B (9% SGST), (5) A (15 chars in GSTIN), (6) B (B2B).",
          en: "MCQs (4)–(6): B, A, B.",
        },
        latex: "\\text{(4) B (9\\%),\\ (5) A (15),\\ (6) B (B2B)}",
      },
    ],
    answerLatex: "\\text{1C,\\ 2B,\\ 3D,\\ 4B,\\ 5A,\\ 6B}",
  },
  {
    id: "ps4a-q2to4",
    code: "4A • Q2–Q4",
    category: "ps4a",
    marks: 4,
    presetMode: "itc-deductor",
    prompt: {
      mr: "संकीर्ण 4A प्रश्न 2, 3 व 4: (2) ₹25,000 शोपीसवर 10% सूट + 28% GST; (3) ₹1,000 ड्रेसवर 5% सूट + 5% GST; (4) सुरत (गुजरात) ते राजकोट (गुजरात) ₹2.5 लाख कापड 5% GST.",
      semi: "PS 4A Q2–Q4: (2) ₹25k showpiece −10% disc + 28% GST; (3) ₹1k dress −5% disc + 5% GST; (4) Surat→Rajkot ₹2.5L @5%.",
      en: "Problem Set 4A Q2, Q3 & Q4 Solutions.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q2: }25,000-10\\%\\ (+28\\%) \\\\ \\text{Q3: }1,000-5\\%\\ (+5\\%) \\\\ \\text{Q4: }2,50,000\\times 5\\% \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q2: करपात्र = 25,000−2,500 = ₹22,500. 28% GST = ₹6,300 (CGST ₹3,150 + SGST ₹3,150) ⇒ एकूण बिल = ₹28,800.",
          semi: "Q2: Taxable = ₹22,500; 28% GST = ₹6,300 (CGST ₹3,150 + SGST ₹3,150) ⇒ Invoice = ₹28,800.",
          en: "Q2: ₹22,500 + ₹6,300 = ₹28,800.",
        },
        latex:
          "\\begin{gathered} \\text{Q2: } 22500 + 3150 + 3150 \\\\ = \\text{Rs.\\ }28,800 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q3: करपात्र = 1000−50 = ₹950 ⇒ 5% GST = ₹47.50 ⇒ ड्रेसची किंमत = ₹997.50. Q4: सुरत-राजकोट दोन्ही गुजरातमध्ये ⇒ 5% × 2,50,000 = ₹12,500 (CGST ₹6,250 + SGST ₹6,250).",
          semi: "Q3: Taxable = ₹950 + 5% (₹47.50) = ₹997.50. Q4: Both in Gujarat ⇒ 5% × 2,50,000 = ₹12,500 (CGST = SGST = ₹6,250)!",
          en: "Q3 gives ₹997.50; Q4 gives ₹12,500 (CGST ₹6,250 + SGST ₹6,250).",
        },
        latex:
          "\\begin{gathered} \\text{Q3: } 950 + 47.50 = \\text{Rs.\\ }997.50 \\\\ \\text{Q4: } 0.05\\times 250000 = \\text{Rs.\\ }12,500 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q2: Rs.\\ }28,800\\ (3150+3150) \\\\ \\text{Q3: Rs.\\ }997.50,\\ \\text{Q4: Rs.\\ }12,500 \\end{gathered}",
  },
  {
    id: "ps4a-q5to7",
    code: "4A • Q5–Q7",
    category: "ps4a",
    marks: 4,
    presetMode: "itc-deductor",
    prompt: {
      mr: "संकीर्ण 4A प्रश्न 5, 6 व 7: (5) मल्होत्रा सोलार ₹85k→₹90k (5%); (6) Z-सिक्युरिटी ₹64,500 (18%, ITC ₹1550); (7) वॉकीटॉकी करासह ₹84,000 (12% GST) करपात्र किंमत व CGST/SGST.",
      semi: "PS 4A Q5–Q7: (5) Malhotra Solar ₹85k→₹90k @5%; (6) Z-Security ₹64.5k @18% (ITC ₹1550); (7) Walky-Talky ₹84k (with 12% GST).",
      en: "Problem Set 4A Q5, Q6 & Q7 Solutions.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q5: }85k\\to 90k\\ (5\\%) \\\\ \\text{Q6: }64.5k\\ (18\\%),\\ \\text{ITC}=1550 \\\\ \\text{Q7: Total }84,000\\ (12\\%) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q5: ITC = 5% × 85,000 = ₹4,250; Output = 5% × 90,000 = ₹4,500 ⇒ देय GST = ₹250.",
          semi: "Q5: ITC = ₹4,250, Output = ₹4,500 ⇒ GST payable = ₹250.",
          en: "Q5: ₹4,500 − ₹4,250 = ₹250.",
        },
        latex:
          "\\begin{gathered} \\text{Q5: ITC}=4250 \\\\ \\text{Payable}=\\text{Rs.\\ }250 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q6: Output = 18% × 64,500 = ₹11,610; ITC = ₹1,550 ⇒ देय GST = 11,610 − 1,550 = ₹10,060 ⇒ CGST = SGST = ₹5,030.",
          semi: "Q6: Output = ₹11,610, ITC = ₹1,550 ⇒ Payable = ₹10,060 ⇒ CGST = SGST = ₹5,030.",
          en: "Q6: ₹5,030 CGST and ₹5,030 SGST.",
        },
        latex:
          "\\begin{gathered} \\text{Q6: } 11610 - 1550 = 10,060 \\\\ \\text{CGST}=\\text{SGST}=\\text{Rs.\\ }5,030 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q7: 12% GST सह ₹84,000 ⇒ करपात्र = (84,000 × 100) / 112 = ₹75,000 ⇒ एकूण GST = ₹9,000 (CGST = SGST = ₹4,500).",
          semi: "Q7: Taxable = 84,000 × 100 / 112 = ₹75,000 ⇒ GST = ₹9,000 (CGST = SGST = ₹4,500).",
          en: "Q7: Taxable value ₹75,000; CGST = SGST = ₹4,500.",
        },
        latex:
          "\\begin{gathered} \\text{Q7 Taxable}=\\frac{84000\\times 100}{112}=75,000 \\\\ \\text{CGST}=\\text{SGST}=\\text{Rs.\\ }4,500 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q5: Rs.\\ }250,\\ \\text{Q6: Rs.\\ }5,030\\text{ ea.} \\\\ \\text{Q7: Taxbl }75,000\\ (4500+4500) \\end{gathered}",
  },
  {
    id: "ps4a-q8-q9-star",
    code: "4A • Q8★ & Q9★",
    category: "ps4a",
    marks: 4,
    presetMode: "watch-chain",
    prompt: {
      mr: "संकीर्ण 4A स्टार प्रश्न 8★ व 9★: (8★) विद्युत साहित्य ₹1.5L → ₹1.8L → ₹2.2L (18% GST); (9★) अण्णा पाटील (ठाणे) ₹14,000 → वसई दुकानदार ₹16,800 (28% GST).",
      semi: "PS 4A Star Q8★ & Q9★: (8★) Electric Goods 1.5L→1.8L→2.2L @18%; (9★) Anna Patil Thane ₹14k→Vasai ₹16.8k @28%.",
      en: "Problem Set 4A Star Q8★ & Q9★ Multi-Stage Chains.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q8}\\star:\\ 1.5\\text{L}\\to 1.8\\text{L}\\to 2.2\\text{L}\\ (18\\%) \\\\ \\text{Q9}\\star:\\ 14,000\\to 16,800\\ (28\\%) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q8★ ठोक व्यापारी: खरेदी कर (ITC) = 18% × 1.5L = ₹27,000; विक्री कर बीजक = ₹32,400 (CGST ₹16,200 + SGST ₹16,200) ⇒ देय = ₹5,400 (₹2,700 + ₹2,700).",
          semi: "Q8★ Wholesaler: Purchase tax (ITC) = ₹27,000; Sale Invoice = ₹32,400 (16,200 each); Payable = 32,400 − 27,000 = ₹5,400 (CGST ₹2,700 + SGST ₹2,700).",
          en: "Q8★ Wholesaler invoice shows ₹16,200 each; pays ₹2,700 CGST + ₹2,700 SGST.",
        },
        latex:
          "\\begin{gathered} \\text{Q8 Whol Inv: }16200+16200 \\\\ \\text{Pay: }2700+2700=\\text{Rs.\\ }5,400 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q8★ किरकोळ: Output = 18% × 2,20,000 = ₹39,600 (19,800 + 19,800) ⇒ देय = 39,600 − 32,400 = ₹7,200 (₹3,600 + ₹3,600).",
          semi: "Q8★ Retailer: Invoice ₹39,600 (19,800 each); Payable = 39,600 − 32,400 = ₹7,200 (₹3,600 each).",
          en: "Q8★ Retailer pays ₹3,600 CGST + ₹3,600 SGST.",
        },
        latex:
          "\\begin{gathered} \\text{Q8 Ret Inv: }19800+19800 \\\\ \\text{Pay: }3600+3600=\\text{Rs.\\ }7,200 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q9★ (28%): (1) अण्णा पाटील (₹14,000): CGST = SGST = ₹1,960; (2) वसई दुकानदार (₹16,800): CGST = SGST = ₹2,352; (3) वसई देय = 2352 − 1960 = ₹392 प्रत्येक!",
          semi: "Q9★ (28%): (1) Anna ₹1,960 each; (2) Vasai ₹2,352 each; (3) Vasai payable = 2,352 − 1,960 = ₹392 CGST + ₹392 SGST!",
          en: "Q9★: Anna ₹1,960 each, Vasai ₹2,352 each, Vasai payable ₹392 each.",
        },
        latex:
          "\\begin{gathered} \\text{Q9 (1) }1960,\\ \\text{(2) }2352 \\\\ \\text{(3) Pay CGST}=\\text{SGST}=\\text{Rs.\\ }392 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q8}\\star:\\ \\text{Whol }2700,\\ \\text{Ret }3600 \\\\ \\text{Q9}\\star:\\ \\text{Payable Rs.\\ }392\\text{ each} \\end{gathered}",
  },
  {
    id: "ps4a-q10-star",
    code: "4A • Q10★",
    category: "ps4a",
    marks: 4,
    presetMode: "watch-chain",
    prompt: {
      mr: "संकीर्ण 4A प्रश्न 10★ (साखळी कृती, पान १११): उत्पादक/ठोक ₹5,000 → वितरक ₹6,000 → रिटेलर ₹6,500 → ग्राहक (12% GST). (1) विवरणपत्र (2) ग्राहकाची किंमत (3) B2B व B2C बीजके.",
      semi: "PS 4A Q10★ Chain (p.111): ₹5,000 → ₹6,000 → ₹6,500 → Consumer @12% GST. Statement, consumer price & B2B/B2C.",
      en: "Problem Set 4A Q10★ Complete 3-Invoice Trading Chain.",
    },
    statementLatex:
      "\\begin{gathered} 5000\\xrightarrow{\\text{I}} 6000\\xrightarrow{\\text{II}} 6500\\xrightarrow{\\text{III}}\\text{User} \\\\ (\\text{GST} = 12\\%) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "कर बीजक I, II, III: बीजक I (₹5,000) = CGST ₹300 + SGST ₹300 (₹600); बीजक II (₹6,000) = ₹360 + ₹360 (₹720); बीजक III (₹6,500) = ₹390 + ₹390 (₹780).",
          semi: "Tax Invoices: Invoice I (₹5k) = ₹600 (300+300); Invoice II (₹6k) = ₹720 (360+360); Invoice III (₹6.5k) = ₹780 (390+390)!",
          en: "Tax Invoices I, II & III carry ₹600, ₹720 & ₹780 total GST respectively.",
        },
        latex:
          "\\begin{gathered} \\text{Inv I: }300+300,\\ \\text{II: }360+360 \\\\ \\text{Inv III: }390+390=\\text{Rs.\\ }780 \\end{gathered}",
      },
      {
        hint: {
          mr: "(1) देय कर विवरण: ठोक/उत्पादक ₹600 (300+300); वितरक = 720−600 = ₹120 (60+60); रिटेलर = 780−720 = ₹60 (30+30); एकूण भरणा = ₹780 (CGST ₹390 + SGST ₹390).",
          semi: "(1) Payable Statement: Wholesaler ₹600 (300+300); Distributor ₹120 (60+60); Retailer ₹60 (30+30); Total = ₹780 (390+390).",
          en: "Statement of payable GST: 600 + 120 + 60 = ₹780.",
        },
        latex:
          "\\begin{gathered} \\text{Whol: }300+300,\\ \\text{Dist: }60+60 \\\\ \\text{Ret: }30+30 \\implies \\text{Total }=780 \\end{gathered}",
      },
      {
        hint: {
          mr: "(2) ग्राहकास पडलेली किंमत = 6,500 + 12% GST (780) = ₹7,280. (3) बीजक I व II हे B2B तर बीजक III हे B2C आहे.",
          semi: "(2) Consumer pays = 6,500 + 780 = ₹7,280. (3) Tax Invoices I & II are B2B; Invoice III is B2C!",
          en: "Consumer pays ₹7,280; I & II are B2B, III is B2C.",
        },
        latex:
          "\\begin{gathered} \\text{Consumer} = 6500+780=7280 \\\\ \\text{I, II: B2B} \\quad | \\quad \\text{III: B2C} \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Total GST}=780\\ (390+390) \\\\ \\text{Consumer}=\\text{Rs.\\ }7,280 \\end{gathered}",
  },
];

export const FP_M2_QUIZ: FpQuizQuestion[] = [
  {
    id: "alg4-m2-q1",
    question: {
      mr: "जेव्हा आऊटपुट टॅक्स ₹14,750 व इनपुट टॅक्स (ITC) ₹12,500 असेल, तर देय GST किती?",
      semi: "Set 4.2 Q2: If Output Tax = ₹14,750 and ITC = ₹12,500, find GST payable:",
      en: "Set 4.2 Q2: Output ₹14,750 − ITC ₹12,500 =",
    },
    options: [
      { mr: "₹1,125", semi: "₹1,125", en: "₹1,125" },
      { mr: "₹2,250", semi: "₹2,250", en: "₹2,250" },
      { mr: "₹27,250", semi: "₹27,250", en: "₹27,250" },
      { mr: "₹12,500", semi: "₹12,500", en: "₹12,500" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "देय GST = Output − ITC = 14,750 − 12,500 = ₹2,250.",
      semi: "GST payable = 14,750 − 12,500 = ₹2,250!",
      en: "Output minus ITC gives ₹2,250.",
    },
  },
  {
    id: "alg4-m2-q2",
    question: {
      mr: "चंदीगडसारख्या केंद्रशासित प्रदेशात राज्य कर (SGST) ऐवजी कोणता कर आकारला जातो?",
      semi: "In Union Territories like Chandigarh, which tax replaces SGST?",
      en: "Set 4.2 Q4: What replaces SGST in Union Territories?",
    },
    options: [
      { mr: "IGST", semi: "IGST", en: "IGST" },
      { mr: "UTGST", semi: "UTGST", en: "UTGST" },
      { mr: "CGST", semi: "CGST", en: "CGST" },
      { mr: "VAT", semi: "VAT", en: "VAT" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "केंद्रशासित प्रदेशांत CGST सोबत SGST ऐवजी UTGST (Union Territory GST) आकारतात.",
      semi: "Union Territories levy CGST + UTGST!",
      en: "UTGST (Union Territory GST) replaces SGST.",
    },
  },
  {
    id: "alg4-m2-q3",
    question: {
      mr: "आपसमेळ योजनेतील (Composition Scheme) उत्पादक व विक्रेत्यांसाठी GST चा दर किती असतो?",
      semi: "What is the Composition Scheme GST rate for Manufacturers & Traders?",
      en: "Composition rate for Manufacturers & Traders (Turnover < ₹1.5 Cr):",
    },
    options: [
      { mr: "1% (0.5% + 0.5%)", semi: "1% (0.5% + 0.5%)", en: "1% (0.5% + 0.5%)" },
      { mr: "5% (2.5% + 2.5%)", semi: "5% (2.5% + 2.5%)", en: "5% (2.5% + 2.5%)" },
      { mr: "12% (6% + 6%)", semi: "12% (6% + 6%)", en: "12% (6% + 6%)" },
      { mr: "18% (9% + 9%)", semi: "18% (9% + 9%)", en: "18% (9% + 9%)" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "उत्पादक व विक्रेत्यांसाठी 1% (0.5% CGST + 0.5% SGST) तर उपाहारगृहांसाठी 5% दर असतो (ITC मिळत नाही).",
      semi: "Manufacturers/traders pay 1% (0.5%+0.5%); restaurants pay 5%.",
      en: "Traders & manufacturers under Composition pay 1%.",
    },
  },
  {
    id: "alg4-m2-q4",
    question: {
      mr: "खरेदीवेळी भरलेल्या IGST चे क्रेडिट वापरण्याचा अचूक प्राधान्यक्रम कोणता?",
      semi: "What is the correct priority order for utilising IGST input tax credit?",
      en: "p. 96 Rule: Order of availing IGST credit against output liabilities:",
    },
    options: [
      { mr: "SGST → CGST → IGST", semi: "SGST → CGST → IGST", en: "SGST → CGST → IGST" },
      { mr: "CGST → SGST → IGST", semi: "CGST → SGST → IGST", en: "CGST → SGST → IGST" },
      { mr: "IGST → CGST → SGST", semi: "IGST → CGST → SGST", en: "IGST → CGST → SGST" },
      { mr: "IGST → SGST → CGST", semi: "IGST → SGST → CGST", en: "IGST → SGST → CGST" },
    ],
    correctIndex: 2,
    explanation: {
      mr: "पान ९६ नियमानुसार IGST क्रेडिट प्रथम IGST साठी, नंतर CGST साठी व शेवटी उरलेले SGST साठी वापरतात.",
      semi: "Always clear IGST first, CGST second, and SGST last!",
      en: "Priority is IGST → CGST → SGST.",
    },
  },
];
