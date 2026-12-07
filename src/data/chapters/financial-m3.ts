import type { LocalizedText } from "@/lib/i18n";
import type { FpConceptStep, FpQuizQuestion } from "./financial-planning";

export type FpM3Mode =
  | "fv-mv-meter"
  | "dividend-fv-lock"
  | "portfolio-skyline"
  | "ror-duel";

export interface FpM3Problem {
  id: string;
  code: string;
  category: "set43" | "examples";
  marks: 2 | 3 | 4;
  presetMode: FpM3Mode;
  prompt: LocalizedText;
  statementLatex: string;
  steps: { hint: LocalizedText; latex: string }[];
  answerLatex: string;
}

export const FP_M3_CONCEPTS: (FpConceptStep & { linkedMode: FpM3Mode })[] = [
  {
    id: "fp-m3-c1",
    linkedMode: "fv-mv-meter",
    title: {
      mr: "१. शेअर्स, BSE/NSE व दर्शनी किंमत (FV) vs बाजारभाव (MV) (पान ९८–१००)",
      semi: "1. Shares, Stock Exchanges (BSE/NSE) & FV vs MV",
      en: "1. Shares, Stock Exchanges, Face Value (FV) & Market Value (MV)",
    },
    formula:
      "\\begin{gathered} \\text{MV} > \\text{FV} \\implies \\text{Premium} \\\\ \\text{MV} = \\text{FV} \\implies \\text{At Par} \\\\ \\text{MV} < \\text{FV} \\implies \\text{Discount} \\end{gathered}",
    explanation: {
      mr: "भारतीय कंपनी कायदा 1956 नुसार प्रवर्तक (Promoters) लिमिटेड कंपनी स्थापतात; तिच्या भांडवलाच्या लहान भागाला ‘शेअर’ व मालकास ‘भागधारक’ (शेअर सर्टिफिकेट धारक) म्हणतात. प्रमाणपत्रावरील किंमत म्हणजे दर्शनी किंमत (FV), तर सूचीबद्ध (Listed) शेअर बाजारातील किंमत म्हणजे बाजारभाव (MV). BSE (SENSEX: 30 शेअर्स, 1-1-1986) व NSE (NIFTY: 50 शेअर्स) हे मुख्य बाजार आहेत (▲ भाववाढ, ▼ भावघट दर्शवते). MV > FV ⇒ अधिमूल्य, MV = FV ⇒ सममूल्य, MV < FV ⇒ अवमूल्य.",
      semi: "Promoters register a Limited Company under the Indian Companies Act, 1956. Capital is split into equal Shares owned by Shareholders (with a Share Certificate). Printed value = Face Value (FV); live listed price = Market Value (MV). BSE SENSEX (30 stocks, 1-1-1986) & NSE NIFTY (50 stocks) lead India (▲ price up, ▼ price down). MV > FV is Premium, = At Par, < Discount!",
      en: "Promoters form Limited Companies under the Companies Act, 1956; BSE SENSEX (30 stocks, 1-1-1986) and NSE NIFTY (50 stocks) track listed market prices (MV) against printed Face Value (FV).",
    },
  },
  {
    id: "fp-m3-c2",
    linkedMode: "dividend-fv-lock",
    title: {
      mr: "२. सुवर्ण नियम: गुंतवणूक MV वर, पण लाभांश फक्त FV वर! (पान ९९–१००)",
      semi: "2. Golden Rule: Investment Uses MV, Dividend Locks to FV!",
      en: "2. Sum Invested (MV) vs Tax-Free Dividend (Always on FV)",
    },
    formula:
      "\\begin{gathered} \\text{Invested} = n \\times \\text{MV} \\\\ \\text{Shares }(n) = \\frac{\\text{Invested}}{\\text{MV}} \\\\ \\text{Div/share} = \\text{FV}\\times\\frac{\\text{Div}\\%}{100} \\end{gathered}",
    explanation: {
      mr: "शेअर घेताना आपण ‘बाजारभाव (MV)’ मोजतो (म्हणून एकूण गुंतवणूक = शेअर्स × MV). परंतु कंपनी नफ्यातून देत असलेला करमुक्त ‘लाभांश (Dividend)’ नेहमी दर्शनी किमतीवरच (FV) मोजतात, बाजारभावावर कधीही नाही! वरच्या 3D मॉडेलमध्ये MV स्लायडर बदलून पहा: गुंतवणूक बदलते, पण लाभांशाचे नाणे FV लाच लॉक राहते!",
      semi: "You buy shares at MV (Sum Invested = n × MV), but annual tax-free Dividend is ALWAYS calculated on Face Value (FV), NEVER on MV! Drag the MV slider above to watch Cost move while Dividend locks to FV!",
      en: "Sum invested uses live Market Value (n × MV), whereas tax-free annual dividend per share is always reckoned strictly on Face Value (FV).",
    },
  },
  {
    id: "fp-m3-c3",
    linkedMode: "portfolio-skyline",
    title: {
      mr: "३. विविध कंपन्यांतील एकूण गुंतवणूक (पान १०१–१०२)",
      semi: "3. Multi-Company Portfolio Total Investment",
      en: "3. Computing Total Investment Across Multiple Companies",
    },
    formula:
      "\\begin{gathered} \\text{Premium: } \\text{MV}=\\text{FV}+\\text{Prem} \\\\ \\text{Discount: } \\text{MV}=\\text{FV}-\\text{Disc} \\\\ \\text{Total} = \\sum (n_i \\times \\text{MV}_i) \\end{gathered}",
    explanation: {
      mr: "नील (उदा. ४) किंवा जोसेफ (4.3 Q3) यांच्याप्रमाणे एकाहून अधिक कंपन्यांत गुंतवणूक असल्यास प्रत्येक कंपनीचा अचूक बाजारभाव (MV = FV + अधिमूल्य किंवा FV − अवमूल्य) काढून त्यास शेअर्सच्या संख्येने गुणा व सर्व गुंतवणुकांची बेरीज करा.",
      semi: "For portfolios across Companies A, B & C, first find each company's MV (FV + Premium or FV − Discount), multiply by its share count, and add all amounts together.",
      en: "Compute each company's MV (adding Premium or subtracting Discount from FV), multiply by its shares, and sum across the portfolio.",
    },
  },
  {
    id: "fp-m3-c4",
    linkedMode: "ror-duel",
    title: {
      mr: "४. परताव्याचा दर (RoR) व फायदेशीर गुंतवणूक तुलना (पान १००, १०३)",
      semi: "4. Rate of Return (RoR) & Comparing Two Investments",
      en: "4. Rate of Return (RoR) & Profitability Comparison",
    },
    formula:
      "\\begin{gathered} \\text{RoR} = \\frac{\\text{Total Dividend}}{\\text{Sum Invested}}\\times 100 \\\\ \\text{1 Share: } \\frac{\\text{Div/share}}{\\text{MV}}\\times 100 \\end{gathered}",
    explanation: {
      mr: "प्रत्यक्ष मोजलेल्या पैशांवर (MV) वर्षभरात किती टक्के नफा मिळाला म्हणजे परताव्याचा दर (RoR). दोन कंपन्यांची तुलना करताना केवळ लाभांश % न पाहता RoR काढा! उदा. समान FV असताना 16% लाभांश व MV ₹80 (RoR = 20%) हे 20% लाभांश व MV ₹120 (RoR = 16.67%) पेक्षा जास्त फायदेशीर आहे!",
      semi: "Rate of Return measures actual yield on your invested MV! Never judge by Dividend % alone: for equal FV, 16% at MV ₹80 gives RoR = 20%, beating 20% at MV ₹120 (16.67%)!",
      en: "Compare investments accurately by computing Rate of Return (Dividend Income / Sum Invested × 100) rather than raw dividend rate alone.",
    },
  },
];

export const FP_M3_PROBLEMS: FpM3Problem[] = [
  // ── Practice Set 4.3 (Pages 102–103, Q1–Q6) ──
  {
    id: "ps43-q1-table",
    code: "4.3 • Q1",
    category: "set43",
    marks: 3,
    presetMode: "fv-mv-meter",
    prompt: {
      mr: "सरावसंच 4.3 प्रश्न 1 (तक्ता पूर्ण करा): (1) FV ₹100, सममूल्य (par) ⇒ MV?; (2) अधिमूल्य ₹500, MV ₹575 ⇒ FV?; (3) FV ₹10, MV ₹5 ⇒ मूल्यप्रकार?",
      semi: "Set 4.3 Q1 Table: (1) FV ₹100 at par ⇒ MV?; (2) Premium ₹500, MV ₹575 ⇒ FV?; (3) FV ₹10, MV ₹5 ⇒ Status?",
      en: "Practice Set 4.3 Q1: Fill the FV, Status & MV Table.",
    },
    statementLatex:
      "\\begin{gathered} \\text{(1) FV}=100,\\ \\text{Par} \\implies \\text{MV}=? \\\\ \\text{(2) Prem}=500,\\ \\text{MV}=575 \\implies \\text{FV}=? \\\\ \\text{(3) FV}=10,\\ \\text{MV}=5 \\implies ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "(1) सममूल्य (At Par) असताना MV = FV = ₹100. (2) अधिमूल्यासाठी MV = FV + 500 ⇒ 575 = FV + 500 ⇒ FV = ₹75.",
          semi: "(1) At par means MV = FV = ₹100. (2) FV = MV − Premium = 575 − 500 = ₹75.",
          en: "(1) MV = ₹100; (2) FV = ₹75.",
        },
        latex:
          "\\begin{gathered} \\text{(1) MV} = \\text{Rs.\\ }100 \\\\ \\text{(2) FV} = 575 - 500 = \\text{Rs.\\ }75 \\end{gathered}",
      },
      {
        hint: {
          mr: "(3) येथे MV (₹5) < FV (₹10) आहे ⇒ हा शेअर 10 − 5 = ₹5 अवमूल्यावर (Discount of ₹5) आहे.",
          semi: "(3) Here MV (₹5) < FV (₹10), so share is at a Discount of 10 − 5 = ₹5!",
          en: "(3) At discount of ₹5 (since MV < FV).",
        },
        latex:
          "\\begin{gathered} \\text{(3) } 10 - 5 = 5 \\\\ \\implies \\text{At discount of Rs.\\ }5 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{(1) Rs.\\ }100 \\quad | \\quad \\text{(2) Rs.\\ }75 \\\\ \\text{(3) Discount of Rs.\\ }5 \\end{gathered}",
  },
  {
    id: "ps43-q2-amol",
    code: "4.3 • Q2",
    category: "set43",
    marks: 3,
    presetMode: "dividend-fv-lock",
    prompt: {
      mr: "सरावसंच 4.3 प्रश्न 2: अमोल यांनी ₹100 दर्शनी किमतीचे 50 शेअर्स बाजारभाव ₹80 असताना विकत घेतले. कंपनीने 20% लाभांश दिला तर परताव्याचा दर (RoR) काढा.",
      semi: "Set 4.3 Q2: Mr. Amol bought 50 shares of FV ₹100 at MV ₹80. Company paid 20% dividend. Find Rate of Return.",
      en: "Practice Set 4.3 Q2: Mr. Amol's Rate of Return on Discount Shares.",
    },
    statementLatex:
      "\\begin{gathered} n = 50,\\ \\text{FV} = 100,\\ \\text{MV} = 80 \\\\ \\text{Dividend} = 20\\% \\implies \\text{RoR} = ? \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "एकूण गुंतवणूक = शेअर्स × बाजारभाव = 50 × 80 = ₹4,000. एक शेअर लाभांश = ₹100 चे 20% = ₹20 (FV वर!) ⇒ एकूण लाभांश = 50 × 20 = ₹1,000.",
          semi: "Sum invested = 50 × 80 = ₹4,000. Dividend/share = 20% of FV (₹100) = ₹20 ⇒ Total Dividend = 50 × 20 = ₹1,000!",
          en: "Invested ₹4,000 and total dividend on FV is ₹1,000.",
        },
        latex:
          "\\begin{gathered} \\text{Invested} = 50 \\times 80 = 4,000 \\\\ \\text{Div} = 50\\times 20 = 1,000 \\end{gathered}",
      },
      {
        hint: {
          mr: "परताव्याचा दर = (1,000 ÷ 4,000) × 100 = 25% (टीप: सवलतीत MV ₹80 ला घेतल्याने 20% पेक्षा जास्त म्हणजे 25% परतावा मिळाला!).",
          semi: "RoR = (1,000 / 4,000) × 100 = 25%! Buying at Discount boosted 20% dividend to 25% yield.",
          en: "Rate of return is 25%.",
        },
        latex:
          "\\begin{gathered} \\text{RoR} = \\frac{1000}{4000}\\times 100 \\\\ = 25\\% \\end{gathered}",
      },
    ],
    answerLatex: "\\text{Rate of Return (RoR)} = 25\\%",
  },
  {
    id: "ps43-q3-q4",
    code: "4.3 • Q3 & Q4",
    category: "set43",
    marks: 4,
    presetMode: "portfolio-skyline",
    prompt: {
      mr: "सरावसंच 4.3 प्रश्न 3 व 4: (3) जोसेफ: Co.A 200 (FV 2, Prem 18), Co.B 45 (MV 500), Co.C 1 (MV 10,540) एकूण गुंतवणूक; (4) देशपांडे यांनी ₹20,000 मध्ये FV 5 व Prem 20 चे किती शेअर्स घेतले?",
      semi: "Set 4.3 Q3 & Q4: (3) Joseph's total investment (Co. A, B, C); (4) Smt. Deshpande ₹20,000 at FV ₹5, Prem ₹20 ⇒ No. of shares?",
      en: "Practice Set 4.3 Q3 (Joseph Portfolio) & Q4 (Deshpande Shares).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q3: A}(200,\\text{MV }20),\\text{B}(45@500),\\text{C}(1@10540) \\\\ \\text{Q4: } 20,000\\div (5+20) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q3 (जोसेफ): A ची MV = 2+18 = ₹20 ⇒ 200×20 = ₹4,000; B = 45×500 = ₹22,500; C = 1×10,540 = ₹10,540.",
          semi: "Q3: Co.A MV = 2+18 = ₹20 ⇒ ₹4,000; Co.B = 45×500 = ₹22,500; Co.C = ₹10,540.",
          en: "Joseph invested ₹4,000 + ₹22,500 + ₹10,540.",
        },
        latex:
          "\\begin{gathered} A=4000,\\ B=22500,\\ C=10540 \\\\ \\text{Q3 Total} = \\text{Rs.\\ }37,040 \\end{gathered}",
      },
      {
        hint: {
          mr: "Q4 (देशपांडे): MV = FV + अधिमूल्य = 5 + 20 = ₹25. शेअर्स संख्या = 20,000 ÷ 25 = 800 शेअर्स!",
          semi: "Q4 (Deshpande): MV = 5 + 20 = ₹25. Number of shares = 20,000 ÷ 25 = 800 shares!",
          en: "Smt. Deshpande gets 800 shares.",
        },
        latex:
          "\\begin{gathered} \\text{MV} = 5 + 20 = 25 \\\\ \\text{Q4 Shares} = \\frac{20000}{25} = 800 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q3 Total: Rs.\\ }37,040 \\\\ \\text{Q4 Shares: }800\\text{ shares} \\end{gathered}",
  },
  {
    id: "ps43-q5-q6",
    code: "4.3 • Q5 & Q6",
    category: "set43",
    marks: 4,
    presetMode: "ror-duel",
    prompt: {
      mr: "सरावसंच 4.3 प्रश्न 5 व 6: (5) शांतीलाल 150 शेअर्स (FV 100, MV 120, 7% लाभांश) RoR काढा; (6) समान FV: Co.A (16%, MV 80) की Co.B (20%, MV 120) फायदेशीर?",
      semi: "Set 4.3 Q5 & Q6: (5) Shantilal 150 shares (FV 100, MV 120, 7% div) ⇒ RoR; (6) Which is better: Co.A (16%, MV 80) or Co.B (20%, MV 120)?",
      en: "Practice Set 4.3 Q5 (Shantilal) & Q6 (Company A vs B Profitability).",
    },
    statementLatex:
      "\\begin{gathered} \\text{Q5: } 150,\\ \\text{FV}=100,\\ \\text{MV}=120,\\ 7\\% \\\\ \\text{Q6: A}(16\\%,80)\\text{ vs B}(20\\%,120) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "Q5 (शांतीलाल): गुंतवणूक = 150×120 = ₹18,000; लाभांश = 150×7 = ₹1,050 ⇒ RoR = (1050÷18000)×100 = 35/6 = 5.83%!",
          semi: "Q5: Invested = 150×120 = ₹18,000; Dividend = 150×7 = ₹1,050 ⇒ RoR = 1050/180 = 35/6 = 5.83%!",
          en: "Q5 RoR is 5.83%.",
        },
        latex:
          "\\begin{gathered} \\text{Q5 RoR} = \\frac{1050}{18000}\\times 100 \\\\ = \\frac{35}{6} \\approx 5.83\\% \\end{gathered}",
      },
      {
        hint: {
          mr: "Q6 (समान FV = ₹100 मानू): Co.A RoR = (16÷80)×100 = 20%; Co.B RoR = (20÷120)×100 = 16.67% ⇒ कंपनी A जास्त फायदेशीर!",
          semi: "Q6 (Let FV = ₹100): Co.A RoR = (16/80)×100 = 20%; Co.B RoR = (20/120)×100 = 16.67% ⇒ Company A is more profitable!",
          en: "Company A (20%) beats Company B (16.67%).",
        },
        latex:
          "\\begin{gathered} \\text{Co.A: }\\frac{16}{80}\\times 100 = 20\\% \\\\ \\text{Co.B: }\\frac{20}{120}\\times 100 = 16.67\\% \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Q5: }5.83\\% \\\\ \\text{Q6: Company A is better} \\end{gathered}",
  },

  // ── Textbook Solved Examples (Pages 100–102) ──
  {
    id: "ex43-sum-ror1",
    code: "p.100 • Ex.(1–2) & RoR",
    category: "examples",
    marks: 3,
    presetMode: "dividend-fv-lock",
    prompt: {
      mr: "पान १०० सोडवलेली उदाहरणे: गुंतवणूक उदा.(1) 50 शेअर्स (FV 100, MV 120); उदा.(2) 50 शेअर्स (MV 50); व RoR उदा.(1) श्रीयश (FV 100, MV 120, 15% लाभांश).",
      semi: "p.100 Solved: Sum Ex.(1) 50@MV 120; Ex.(2) 50@MV 50; Shriyash RoR Ex.(1) FV 100, MV 120, 15% dividend.",
      en: "Textbook p.100: Sum Invested & Shriyash Rate of Return.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Sum Ex.(1): }50\\times 120,\\ \\text{Ex.(2): }50\\times 50 \\\\ \\text{Shriyash: }15\\text{ on MV }120 \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "उदा.(1): गुंतवणूक = 50×120 = ₹6,000. उदा.(2): गुंतवणूक = 50×50 = ₹2,500.",
          semi: "Sum Ex.(1) = 50×120 = ₹6,000; Sum Ex.(2) = 50×50 = ₹2,500.",
          en: "Total investments are ₹6,000 and ₹2,500.",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(1) Sum} = 50\\times 120 = \\text{Rs.\\ }6,000 \\\\ \\text{Ex.(2) Sum} = 50\\times 50 = \\text{Rs.\\ }2,500 \\end{gathered}",
      },
      {
        hint: {
          mr: "श्रीयश (RoR Ex.1): ₹120 गुंतवून ₹15 लाभांश मिळाला ⇒ (15/120) × 100 = 25/2 = 12.5%.",
          semi: "Shriyash: On ₹120 invested, he gets ₹15 ⇒ RoR = (15/120)×100 = 12.5%.",
          en: "Shriyash's Rate of Return is 12.5%.",
        },
        latex:
          "\\begin{gathered} \\text{RoR} = \\frac{15}{120}\\times 100 \\\\ = \\frac{25}{2} = 12.5\\% \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Sums: Rs.\\ }6,000,\\ \\text{Rs.\\ }2,500 \\\\ \\text{Shriyash RoR} = 12.5\\% \\end{gathered}",
  },
  {
    id: "ex43-ex2to4-neel",
    code: "p.101 • Ex.(2–4) Neel",
    category: "examples",
    marks: 4,
    presetMode: "portfolio-skyline",
    prompt: {
      mr: "पान १०१ उदा.(2–4): उदा.(2) FV 100, Prem 65; उदा.(3) तक्ता; उदा.(4) नीलभाई गुंतवणूक: A (350, FV 10, Prem 7), B (2750, FV 5, Disc 1), C (50, MV 150).",
      semi: "p.101 Ex.(2) MV=165; Ex.(3) Table; Ex.(4) Neel's 3-company portfolio: A(350@17), B(2750@4), C(50@150).",
      en: "Textbook p.101 Ex.(2)–(4): Neel's ₹24,450 Portfolio.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(2): FV }100+65 \\\\ \\text{Neel: A}(350\\times 17)+\\text{B}(2750\\times 4)+\\text{C}(50\\times 150) \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "उदा.(2): MV = 100+65 = ₹165. उदा.(3): (i) ₹17, (ii) अवमूल्य ₹9 (25−16), (iii) सममूल्य FV = ₹5.",
          semi: "Ex.(2): MV = ₹165. Ex.(3): (i) ₹17, (ii) Discount ₹9, (iii) FV = ₹5.",
          en: "Ex.(2) MV ₹165; Ex.(3) ₹17, Discount ₹9, FV ₹5.",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(2) MV}=165 \\\\ \\text{Ex.(3): }17,\\ \\text{Disc }9,\\ \\text{FV }5 \\end{gathered}",
      },
      {
        hint: {
          mr: "उदा.(4) नील: A = 350×17 = ₹5,950; B = 2750×4 = ₹11,000; C = 50×150 = ₹7,500 ⇒ एकूण = ₹24,450!",
          semi: "Ex.(4) Neel: A = ₹5,950 + B = ₹11,000 + C = ₹7,500 ⇒ Total = ₹24,450!",
          en: "Neel's total investment equals ₹24,450.",
        },
        latex:
          "\\begin{gathered} 5950 + 11000 + 7500 \\\\ = \\text{Rs.\\ }24,450 \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.(2): Rs.\\ }165,\\ \\text{Ex.(3): }17,9,5 \\\\ \\text{Neel Total: Rs.\\ }24,450 \\end{gathered}",
  },
  {
    id: "ex43-ex5-ex6",
    code: "p.101–102 • Ex.(5–6)",
    category: "examples",
    marks: 4,
    presetMode: "dividend-fv-lock",
    prompt: {
      mr: "पान १०१–१०२ उदा.(5–6): (5) स्मिता (कृती) ₹12,000 मध्ये FV 10 व Prem 2 चे किती शेअर्स?; (6) FV 10 चे 50 शेअर्स MV 25 ने घेतले, 30% लाभांश ⇒ गुंतवणूक, लाभांश व RoR.",
      semi: "pp.101–102 Ex.(5–6): (5) Smita ₹12,000 at FV 10, Prem 2 ⇒ Shares?; (6) 50 shares FV 10, MV 25, 30% div ⇒ Sum, Div & RoR.",
      en: "Textbook Ex.(5) Smita Activity & Ex.(6) Complete RoR.",
    },
    statementLatex:
      "\\begin{gathered} \\text{Ex.(5): }12000\\div (10+2) \\\\ \\text{Ex.(6): }50,\\ \\text{FV }10,\\ \\text{MV }25,\\ 30\\% \\end{gathered}",
    steps: [
      {
        hint: {
          mr: "उदा.(5) स्मिता कृती: MV = 10 + 2 = ₹12 ⇒ शेअर्स = 12,000 ÷ 12 = 1,000 शेअर्स.",
          semi: "Ex.(5) Smita: MV = 10 + 2 = ₹12 ⇒ Shares = 12,000 / 12 = 1,000 shares.",
          en: "Smita bought 1,000 shares.",
        },
        latex:
          "\\begin{gathered} \\text{Ex.(5) MV}=10+2=12 \\\\ \\text{Shares}=\\frac{12000}{12}=1,000 \\end{gathered}",
      },
      {
        hint: {
          mr: "उदा.(6): (1) गुंतवणूक = 25×50 = ₹1,250; (2) लाभांश = 10×(30/100) = ₹3/शेअर ⇒ एकूण = 50×3 = ₹150; (3) RoR = (150÷1250)×100 = 12%.",
          semi: "Ex.(6): Sum = 25×50 = ₹1,250; Div/share = 30% of 10 = ₹3 ⇒ Total Div = ₹150; RoR = (150/1250)×100 = 12%!",
          en: "Sum ₹1,250, Dividend ₹150, RoR 12%.",
        },
        latex:
          "\\begin{gathered} \\text{Sum}=1250,\\ \\text{Div}=50\\times 3=150 \\\\ \\text{RoR}=\\frac{150}{1250}\\times 100=12\\% \\end{gathered}",
      },
    ],
    answerLatex:
      "\\begin{gathered} \\text{Ex.(5): }1,000\\text{ shares} \\\\ \\text{Ex.(6): }1250,\\ 150,\\ 12\\% \\end{gathered}",
  },
];

export const FP_M3_QUIZ: FpQuizQuestion[] = [
  {
    id: "alg4-m3-q1",
    question: {
      mr: "ज्या शेअरची दर्शनी किंमत (FV) ₹100 व बाजारभाव (MV) ₹75 असेल, तो शेअर कसा आहे?",
      semi: "PS 4B Q1(1): If Face Value = ₹100 and Market Value = ₹75, the share is at:",
      en: "If FV = ₹100 and MV = ₹75, classify the share:",
    },
    options: [
      { mr: "₹175 अधिमूल्यावर", semi: "Premium of ₹175", en: "Premium of ₹175" },
      { mr: "₹25 अवमूल्यावर (Discount)", semi: "Discount of ₹25", en: "Discount of ₹25" },
      { mr: "₹25 अधिमूल्यावर (Premium)", semi: "Premium of ₹25", en: "Premium of ₹25" },
      { mr: "₹75 अवमूल्यावर", semi: "Discount of ₹75", en: "Discount of ₹75" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "MV (75) < FV (100) असल्याने शेअर 100 − 75 = ₹25 अवमूल्यावर (Discount) आहे.",
      semi: "Since MV < FV, Discount = FV − MV = 100 − 75 = ₹25!",
      en: "MV < FV means discount of 100 − 75 = ₹25.",
    },
  },
  {
    id: "alg4-m3-q2",
    question: {
      mr: "दर्शनी किंमत ₹10 असलेल्या शेअरवर कंपनीने 50% लाभांश जाहीर केला, तर प्रति शेअर लाभांश किती? (बाजारभाव ₹40)",
      semi: "PS 4B Q1(2): If FV = ₹10, MV = ₹40, and Dividend = 50%, what is the dividend per share?",
      en: "Dividend per share when FV = ₹10, MV = ₹40, Dividend = 50%:",
    },
    options: [
      { mr: "₹20", semi: "₹20", en: "₹20" },
      { mr: "₹5", semi: "₹5", en: "₹5" },
      { mr: "₹50", semi: "₹50", en: "₹50" },
      { mr: "₹15", semi: "₹15", en: "₹15" },
    ],
    correctIndex: 1,
    explanation: {
      mr: "लाभांश नेहमी दर्शनी किमतीवर (FV) मोजतात! ₹10 चे 50% = ₹5 प्रति शेअर (MV ₹40 वर नाही).",
      semi: "Dividend always locks to FV! 50% of ₹10 = ₹5 per share (never on MV ₹40)!",
      en: "Dividend = 50% of FV (₹10) = ₹5.",
    },
  },
  {
    id: "alg4-m3-q3",
    question: {
      mr: "भारतातील मुख्य निर्देशांक BSE SENSEX आणि NSE NIFTY अनुक्रमे किती कंपन्यांच्या शेअर्सवर आधारित असतात?",
      semi: "How many leading companies determine BSE SENSEX and NSE NIFTY respectively?",
      en: "Number of constituent stocks in BSE SENSEX and NSE NIFTY:",
    },
    options: [
      { mr: "30 व 50", semi: "30 and 50", en: "30 and 50" },
      { mr: "50 व 30", semi: "50 and 30", en: "50 and 30" },
      { mr: "100 व 50", semi: "100 and 50", en: "100 and 50" },
      { mr: "20 व 100", semi: "20 and 100", en: "20 and 100" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "BSE SENSEX मुख्य 30 कंपन्यांवर (1-1-1986 पासून), तर NSE NIFTY (NSE + FIFTY) मुख्य 50 कंपन्यांवर आधारलेला आहे.",
      semi: "SENSEX tracks 30 stocks (BSE) and NIFTY tracks 50 top companies (NSE)!",
      en: "SENSEX = 30 stocks; NIFTY = 50 stocks.",
    },
  },
  {
    id: "alg4-m3-q4",
    question: {
      mr: "समान FV असताना खालीलपैकी कोणती गुंतवणूक जास्त फायदेशीर आहे? Co.A: 16% लाभांश, MV ₹80 | Co.B: 20% लाभांश, MV ₹120",
      semi: "Set 4.3 Q6: Same FV — which is more profitable? A: 16% Div, MV ₹80 vs B: 20% Div, MV ₹120",
      en: "Set 4.3 Q6: Compare RoR for Co. A (16% @ MV ₹80) vs Co. B (20% @ MV ₹120):",
    },
    options: [
      { mr: "कंपनी A (RoR = 20%)", semi: "Company A (RoR = 20%)", en: "Company A (RoR = 20%)" },
      { mr: "कंपनी B (RoR = 20%)", semi: "Company B (RoR = 20%)", en: "Company B (RoR = 20%)" },
      { mr: "दोन्ही समान", semi: "Both Equal", en: "Both Equal" },
      { mr: "सांगता येत नाही", semi: "Cannot Determine", en: "Cannot Determine" },
    ],
    correctIndex: 0,
    explanation: {
      mr: "कंपनी A: (16/80)×100 = 20%; कंपनी B: (20/120)×100 = 16.67% ⇒ कंपनी A जास्त फायदेशीर!",
      semi: "Co.A RoR = 20% > Co.B RoR = 16.67%, so Company A wins!",
      en: "Co.A yields 20% vs Co.B's 16.67%.",
    },
  },
];
