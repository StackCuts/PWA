"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BookOpenText,
  CheckCircle2,
  ChevronDown,
  Crown,
  Download,
  FileCheck2,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Volume2,
} from "lucide-react";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { SampleConeStageLoader } from "@/components/three/SampleConeStageLoader";
import { AudioGuideCard } from "@/components/ui/AudioGuideCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { SSC_BOOKS } from "@/lib/curriculum";
import { UI_COPY, useLanguage } from "@/lib/i18n";
import { PRICING_CONFIG, SITE_CONFIG } from "@/lib/site-config";

type SyllabusTab = "algebra" | "geometry" | "pyqs";

const PYQ_YEARS = [
  { year: "2022", label: "March 2022 (Algebra + Geometry)", free: true },
  { year: "2023", label: "March 2023 (Algebra + Geometry)", free: false },
  { year: "2024", label: "March 2024 (Algebra + Geometry)", free: false },
  { year: "2025", label: "March 2025 (Algebra + Geometry)", free: false },
  { year: "2026", label: "March 2026 (Algebra + Geometry)", free: false },
];

export default function LandingPage() {
  const { t } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();
  const [radius, setRadius] = useState(3);
  const [height, setHeight] = useState(4);
  const [syllabusTab, setSyllabusTab] = useState<SyllabusTab>("algebra");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const slantHeight = Math.sqrt(radius * radius + height * height);
  const volume = (Math.PI * radius * radius * height) / 3;

  const algebraBook = SSC_BOOKS.find((b) => b.id === "algebra") ?? SSC_BOOKS[0];
  const geometryBook = SSC_BOOKS.find((b) => b.id === "geometry") ?? SSC_BOOKS[1];

  const freeStarters = [
    {
      badge: "FREE • Algebra Ch. 1",
      title: t({
        mr: "दोन चलांतील रेषीय समीकरणे",
        semi: "Linear Equations in Two Variables",
        en: "Linear Equations in Two Variables",
      }),
      desc: t({
        mr: "3D आलेख, क्रेमर पद्धत, शाब्दिक उदाहरणे आणि सराव गेम मोफत पहा.",
        semi: "3D Graph, Cramer's Rule, Word Problems व Game मोफत तपासा.",
        en: "Explore 3D Graphs, Balance Lab, Cramer's Rule & Practice Game free.",
      }),
      href: "/books/algebra/linear-equations/",
      accent: "border-indigo-200 bg-indigo-50/60 text-indigo-800",
    },
    {
      badge: "FREE • Geometry Ch. 1",
      title: t({
        mr: "समरूपता (Similarity)",
        semi: "Similarity (समरूपता)",
        en: "Similarity",
      }),
      desc: t({
        mr: "प्रमाणाचे मूलभूत प्रमेय (BPT), कोनदुभाजक व क्षेत्रफळाचे गुणोत्तर 3D मध्ये पहा.",
        semi: "BPT Theorem, Angle Bisector आणि Areas Ratio 3D मॉडेल्ससह पहा.",
        en: "Inspect BPT, Triangle Similarity Tests & Area Ratios in interactive 3D.",
      }),
      href: "/books/geometry/similarity/",
      accent: "border-emerald-200 bg-emerald-50/60 text-emerald-800",
    },
    {
      badge: "FREE • Board Paper 2022",
      title: t({
        mr: "मार्च २०२२ बोर्ड प्रश्नपत्रिका",
        semi: "March 2022 SSC Papers (Study + Test)",
        en: "March 2022 Board Papers (Part I & II)",
      }),
      desc: t({
        mr: "उत्तरांसह वाचन (Study Mode) किंवा टाइमर टेस्ट (Exam Mode) मोफत सोडवा.",
        semi: "Step-by-step Solutions (Study) किंवा Live Exam Test Mode अनुभवा.",
        en: "Try both Study Mode with solutions and Exam Test Mode completely free.",
      }),
      href: "/books/pyqs/",
      accent: "border-amber-200 bg-amber-50/60 text-amber-900",
    },
    {
      badge: "FREE • Ch. 1 Comic + Notes",
      title: t({
        mr: "प्रकरण १ कॉमिक लेक्चर व नोट्स",
        semi: "Ch. 1 Comic Lecture & Exam Notes",
        en: "Ch. 1 Comic Lecture & Exam Notes",
      }),
      desc: t({
        mr: "गोष्टीच्या रूपात गणित शिका — सोडवलेली उदाहरणे, बोर्डाच्या चुका (Traps) व ३D लिंक मोफत पहा.",
        semi: "Storyline + Blackboard Worked Sums + Exam Traps आणि हाय-प्रोबॅबिलिटी नोट्स मोफत वाचा.",
        en: "Learn via interactive comic pages with worked sums, exam traps & high-probability notes free.",
      }),
      href: "/books/algebra/linear-equations/comic/",
      accent: "border-rose-200 bg-rose-50/60 text-rose-800",
    },
  ];

  const howItHelps = [
    {
      step: "1",
      title: t({
        mr: "कॉमिक स्टोरी व 3D मध्ये पहा",
        semi: "Comic Story आणि 3D मध्ये पहा",
        en: "Read Comic Story & See in 3D",
      }),
      desc: t({
        mr: "कठीण प्रकरणे आधी गोष्टीच्या कॉमिकमधून समजा आणि मग आकृती बोटाने 3D मध्ये फिरवून पहा.",
        semi: "प्रत्येक प्रकरण आधी सोप्या कॉमिक लेक्चरमधून समजा आणि नंतर आकृती 3D मध्ये फिरवून पहा.",
        en: "Grasp tough concepts through 7-page comic lectures first, then rotate 3D models from every angle.",
      }),
    },
    {
      step: "2",
      title: t({
        mr: "स्लायडर व ऑडिओने सूत्र पक्के करा",
        semi: "Sliders आणि Audio ने सूत्र तपासा",
        en: "Experiment Live & Hear Audio",
      }),
      desc: t({
        mr: "r किंवा h बदलताच आकृती व उत्तर लगेच बदलते; मराठी व Semi-English ऑडिओमुळे सूत्र पाठ करावे लागत नाही!",
        semi: "r किंवा h बदलताच आकार आणि उत्तर बदलते; सोप्या ऑडिओमुळे रट्टा मारायची गरज राहत नाही!",
        en: "Adjust sliders to watch formulas update live alongside bite-sized Marathi & Semi-English audio.",
      }),
    },
    {
      step: "3",
      title: t({
        mr: "एक्झाम नोट्स, गेम व बोर्ड PYQs सोडवा",
        semi: "Exam Notes, Game आणि PYQs सोडवा",
        en: "Revise Notes, Play & Solve PYQs",
      }),
      desc: t({
        mr: "परीक्षा नोट्स, ६०-सेकंद गेम आणि २०२२–२०२६ च्या १० बोर्ड प्रश्नपत्रिकांनी पक्की तयारी करा.",
        semi: "हाय-प्रोबॅबिलिटी नोट्स, मिनी-गेम आणि 2022–2026 बोर्ड पेपर्स सोडवून आत्मविश्वास वाढवा.",
        en: "Lock in full marks using Board Exam Notes, 60-sec games, and 2022–2026 solved PYQ papers.",
      }),
    },
  ];

  const highlights = [
    {
      icon: BookOpen,
      title: t({
        mr: "१३ प्रकरणे • ५२ 3D मॉड्यूल्स",
        semi: "13 Chapters • 52 3D Modules",
        en: "All 13 SSC Chapters (52 3D Labs)",
      }),
      desc: t({
        mr: "बीजगणित (६) व भूमिती (७) दोन्ही पुस्तकांचा १००% Balbharati उत्तरसूची आधारित अभ्यास.",
        semi: "Algebra (6) आणि Geometry (7) दोन्ही पुस्तकांचे 100% Balbharati उत्तरसूचीनुसार कव्हरेज.",
        en: "Complete Algebra (6) & Geometry (7) coverage 100% verified against Balbharati answer keys.",
      }),
    },
    {
      icon: BookOpenText,
      title: t({
        mr: "१३ फुल-पेज कॉमिक लेक्चर्स",
        semi: "13 Interactive Comic Lectures",
        en: "13 Full-Page Comic Lectures",
      }),
      desc: t({
        mr: "बोरिंग लेक्चरऐवजी स्वाइप करता येणारे कॉमिक पेजेस — सोडवलेली उदाहरणे, Exam Traps व Quick Checks.",
        semi: "मयूर आणि सियाच्या गोष्टीतून संपूर्ण प्रकरण — Worked Sums, Exam Traps आणि थेट 3D लॅब लिंक्स.",
        en: "Swipeable full-page story lectures with blackboard sums, exam traps, quick checks & 3D lab links.",
      }),
    },
    {
      icon: FileCheck2,
      title: t({
        mr: "१३ परीक्षा नोट्स + ५ वर्षांचे PYQs",
        semi: "13 Exam Notes + 2022–2026 PYQs",
        en: "13 Exam Notes & 5-Yr Board PYQs",
      }),
      desc: t({
        mr: "प्रकरणानुसार हाय-प्रोबॅबिलिटी सूत्रे/प्रमेये नोट्स आणि २०२२–२०२६ चे १० बोर्ड पेपर्स उत्तरांसह.",
        semi: "हाय-प्रोबॅबिलिटी Exam Notes (भाग १ व २) + 2022–2026 चे 10 Board Papers (Study + Test Mode).",
        en: "Chapter-wise high-probability notes & theorems plus 10 solved SSC Board papers (2022–2026).",
      }),
    },
    {
      icon: Volume2,
      title: t({
        mr: "मराठी ऑडिओ, गेम्स व वेगवान ॲप",
        semi: "मराठी Audio, Games व Fast App",
        en: "Audio Guides, Games & Ad-Free PWA",
      }),
      desc: t({
        mr: "३ भाषा स्विच (मराठी/Semi/EN), प्रत्येक प्रकरणात गेम, शून्य जाहिराती आणि कमी डेटा वापर.",
        semi: "3 भाषा सपोर्ट, प्रत्येक प्रकरणात क्विझ गेम, 100% Ad-Free आणि खूप कमी डेटा वापरणारे वेगवान वेब ॲप.",
        en: "Switch Marathi/Semi/English anytime, play chapter sprint games, and study ad-free on mobile data.",
      }),
    },
  ];

  const parentFaqs = [
    {
      q: t({
        mr: "हे ॲप मुलांच्या अभ्यासासाठी सुरक्षित व जाहिरातमुक्त आहे का?",
        semi: "हे App विद्यार्थ्यांसाठी सुरक्षित आणि जाहिरातमुक्त (Ad-Free) आहे का?",
        en: "Is Abhyas3D safe and distraction-free for students?",
      }),
      a: t({
        mr: "होय. अभ्यास 3D मध्ये कोणतीही जाहिरात, सोशल मीडिया किंवा अनावश्यक लिंक्स नाहीत — फक्त इयत्ता १० वी SSC गणित आणि बोर्ड प्रश्नपत्रिका आहेत.",
        semi: "होय, 100% Ad-Free! येथे कोणत्याही जाहिराती किंवा लक्ष विचलित करणारे कंटेंट नाहीत — फक्त Class 10th SSC अभ्यास आहे.",
        en: "Yes, 100% ad-free and distraction-free — strictly focused on Class 10th Maharashtra SSC Maths & Board PYQs.",
      }),
    },
    {
      q: t({
        mr: "पैसे भरल्यानंतर दर महिन्याला आपोआप पैसे कट होतील का?",
        semi: "Payment केल्यावर दर महिन्याला Auto-Renewal ने पैसे कट होतील का?",
        en: "Will there be any automatic monthly charges or renewal?",
      }),
      a: t({
        mr: `नाही, अजिबात नाही! ही फक्त एकदाच भरायची फी (₹${PRICING_CONFIG.boardRevisionPrice} किंवा कूपन कोडने ₹${PRICING_CONFIG.boardDiscountedPrice}) आहे. एकदा पेमेंट केल्यावर ३० एप्रिल २०२७ पर्यंत कोणताही अतिरिक्त चार्ज लागत नाही.`,
        semi: `बिलकुल नाही! ही One-Time Payment (₹${PRICING_CONFIG.boardRevisionPrice}, किंवा कूपन कोडने ₹${PRICING_CONFIG.boardDiscountedPrice}) आहे — ३० एप्रिल २०२७ पर्यंत कोणतेही Auto-Renewal नाही.`,
        en: `No auto-renewal at all. It is a strictly 1-time payment (₹${PRICING_CONFIG.boardRevisionPrice}, or ₹${PRICING_CONFIG.boardDiscountedPrice} with an ambassador coupon) valid until April 30, 2027.`,
      }),
    },
    {
      q: t({
        mr: "खरेदी करण्यापूर्वी आम्ही मोफत तपासून पाहू शकतो का?",
        semi: "घेण्यापूर्वी आम्ही मोफत Demo पाहू शकतो का?",
        en: "Can parents & students test the app for free before paying?",
      }),
      a: t({
        mr: "होय! बीजगणित प्रकरण १ (Linear Equations), भूमिती प्रकरण १ (Similarity) आणि मार्च २०२२ चे बोर्ड पेपर्स कायमचे मोफत आहेत. आवडल्यास नंतरच पास घ्या.",
        semi: "होय! Algebra Ch. 1, Geometry Ch. 1 आणि March 2022 चे दोन्ही Papers कायमचे मोफत आहेत. आधी वापरून पहा आणि खात्री पटल्यावरच अनलॉक करा.",
        en: "Yes! Algebra Ch. 1, Geometry Ch. 1, and March 2022 Board Papers are Free Forever so you can inspect the quality first.",
      }),
    },
    {
      q: t({
        mr: "पेमेंट किंवा लॉगिन करताना काही मदत लागल्यास संपर्क कसा करावा?",
        semi: "Payment किंवा Login मध्ये मदत लागल्यास थेट संपर्क कसा करावा?",
        en: "What if we need help with login or activation?",
      }),
      a: t({
        mr: `तुम्ही थेट ${SITE_CONFIG.supportPhoneDisplay} वर WhatsApp किंवा कॉल करू शकता (${SITE_CONFIG.supportHours}). आम्ही पेमेंट व खाते तपासून लगेच मदत करतो.`,
        semi: `तुम्ही थेट ${SITE_CONFIG.supportPhoneDisplay} वर Call / WhatsApp करू शकता (${SITE_CONFIG.supportHours}).`,
        en: `You can reach us directly via Call or WhatsApp at ${SITE_CONFIG.supportPhoneDisplay} (${SITE_CONFIG.supportHours}).`,
      }),
    },
  ];

  const activeBook = syllabusTab === "geometry" ? geometryBook : algebraBook;

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Section */}
        <section className="border-b border-slate-200/70 bg-gradient-to-b from-blue-50/80 via-white to-slate-50">
          <div className="mx-auto max-w-5xl px-4 pt-6 pb-8 sm:pt-10 sm:pb-10">
            <div className="grid min-w-0 items-center gap-7 lg:grid-cols-2">
              <div className="min-w-0 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default" className="px-3 py-1 text-xs">
                    {t(UI_COPY.heroBadge)}
                  </Badge>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {t({
                      mr: "१००% जाहिरातमुक्त",
                      semi: "100% Ad-Free",
                      en: "100% Ad-Free",
                    })}
                  </span>
                </div>

                <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                  {t(UI_COPY.heroTitle)}
                </h1>

                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  {t(UI_COPY.heroSubtitle)}
                </p>

                {/* Key Numbers Strip */}
                <div className="grid grid-cols-3 gap-2 pt-0.5">
                  <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-center shadow-2xs">
                    <p className="text-sm font-extrabold text-blue-800">13 Ch.</p>
                    <p className="text-[10px] font-semibold text-slate-500">52 3D Labs + Comics</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-center shadow-2xs">
                    <p className="text-sm font-extrabold text-indigo-700">13 + 10</p>
                    <p className="text-[10px] font-semibold text-slate-500">Notes &amp; 22–26 PYQs</p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-2.5 py-2 text-center shadow-2xs">
                    <p className="text-sm font-extrabold text-emerald-700">₹249–299</p>
                    <p className="text-[10px] font-semibold text-emerald-700">Ch. 1 Free Forever</p>
                  </div>
                </div>

                {/* Clean Hero CTA Row */}
                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
                  <Link href="/home" className="w-full sm:w-auto">
                    <Button size="lg" variant="accent" className="w-full sm:w-auto shadow-sm">
                      {t(UI_COPY.startFreeTrial)}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>

                  {!isStandalone ? (
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => void promptInstall()}
                      className="w-full sm:w-auto bg-white"
                    >
                      <Download className="h-4 w-4" />
                      {t(UI_COPY.installApp)}
                    </Button>
                  ) : (
                    <Link href="/books/pyqs/" className="w-full sm:w-auto">
                      <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white">
                        {t({
                          mr: "मोफत २०२२ PYQ पहा",
                          semi: "Try 2022 PYQ Free",
                          en: "Try 2022 PYQ Free",
                        })}
                      </Button>
                    </Link>
                  )}
                </div>

                <p className="text-[11px] font-medium text-slate-500">
                  {t({
                    mr: "मोफत प्रकरणे पाहण्यासाठी कार्ड किंवा लॉगिन अनिवार्य नाही • थेट सुरू करा.",
                    semi: "Ch. 1 आणि 2022 PYQ लगेच तपासा — No credit card required.",
                    en: "Instant free access to Ch. 1 & 2022 PYQs — no card required.",
                  })}
                </p>
              </div>

              {/* Interactive 3D + Inline Sliders + Audio Sample */}
              <div className="min-w-0 w-full space-y-2.5">
                <SampleConeStageLoader compact radius={radius} height={height} />

                <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-blue-700" />
                      {t({
                        mr: "स्लायडर हलवून स्वतः पहा:",
                        semi: "Sliders हलवून बदल पहा:",
                        en: "Try Live 3D Sliders:",
                      })}
                    </span>
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-800 tabular-nums">
                      l = {slantHeight.toFixed(1)} cm • V = {volume.toFixed(1)} cm³
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-slate-700">
                        <span>Radius (r)</span>
                        <span className="text-orange-600 tabular-nums">{radius} cm</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={4.5}
                        step={0.5}
                        value={radius}
                        onChange={(e) => setRadius(Number(e.target.value))}
                        aria-label="Cone Radius"
                        className="mt-1 h-2 w-full accent-orange-500 cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-slate-700">
                        <span>Height (h)</span>
                        <span className="text-emerald-600 tabular-nums">{height} cm</span>
                      </div>
                      <input
                        type="range"
                        min={2}
                        max={6}
                        step={0.5}
                        value={height}
                        onChange={(e) => setHeight(Number(e.target.value))}
                        aria-label="Cone Height"
                        className="mt-1 h-2 w-full accent-emerald-600 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <AudioGuideCard
                  src="/audio/mensuration/m1-solids.mp3"
                  fallbackDuration="1:02"
                  ariaLabel="Play real Marathi sample audio"
                  title={t({
                    mr: "ऑडिओ उदाहरण ऐका (मराठी + Semi-English)",
                    semi: "Real Audio Preview (मराठी + Semi-English)",
                    en: "Real Audio Guide Preview (Marathi + Semi-English)",
                  })}
                  idleSubtitle={t({
                    mr: "Play दाबून खरा मराठी ऑडिओ ऐका",
                    semi: "प्रत्येक 3D धड्यासोबत असा खरा Audio मिळेल — Play दाबा!",
                    en: "Tap Play to hear a real chapter audio guide",
                  })}
                  playingSubtitle={t({
                    mr: "“शंकू, वृत्तचिती व गोल यांच्या ३D आकृत्या व सूत्रे...”",
                    semi: "“Cone, Cylinder आणि Sphere चे 3D आकार व formulas...”",
                    en: "“Exploring 3D Cone, Cylinder & Sphere surfaces and volumes...”",
                  })}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Try Free Right Now (3 Instant Previews for Parents & Students) */}
        <section className="mx-auto max-w-5xl px-4 py-6">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {t({
                  mr: "खरेदीपूर्वी मोफत अनुभव घ्या",
                  semi: "घेण्यापूर्वी Free मध्ये तपासून पहा",
                  en: "Try Free Before You Decide",
                })}
              </p>
              <h2 className="text-lg font-extrabold text-slate-900">
                {t({
                  mr: "हे ४ भाग आताच १ क्लिकमध्ये मोफत पहा",
                  semi: "हे 4 भाग आताच Free मध्ये उघडून पहा",
                  en: "Open These 4 Free Starter Previews Now",
                })}
              </h2>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {freeStarters.map((item) => (
              <Link key={item.href} href={item.href} className="group block min-w-0">
                <Card className="h-full min-w-0 border-slate-200/90 bg-white transition hover:border-blue-400 hover:shadow-md">
                  <CardContent className="flex h-full flex-col justify-between p-4 space-y-3">
                    <div className="space-y-2">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${item.accent}`}
                      >
                        {item.badge}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-blue-700">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                      {t({
                        mr: "मोफत उघडा",
                        semi: "Open Free",
                        en: "Open Free",
                      })}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* How 3D Helps You Study */}
        <section className="mx-auto max-w-5xl px-4 py-2">
          <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-xs space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                {t({
                  mr: "अभ्यासात कशी मदत होईल?",
                  semi: "यामुळे अभ्यासात कशी मदत होते?",
                  en: "How This Helps You Score More",
                })}
              </p>
              <h2 className="text-lg font-extrabold text-slate-900">
                {t({
                  mr: "३ सोप्या पायऱ्यांत अवघड गणित पक्के करा",
                  semi: "3 सोप्या पायऱ्यांत कठीण Chapters सोपे करा",
                  en: "Understand Tough Chapters in 3 Simple Steps",
                })}
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {howItHelps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 space-y-1.5"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Complete 13-Chapter Syllabus + 5-Year PYQ Showcase */}
        <section className="mx-auto max-w-5xl px-4 py-6">
          <Card className="min-w-0 overflow-hidden border-slate-200/90 bg-white shadow-xs">
            <CardContent className="min-w-0 p-4 sm:p-5 space-y-4">
              <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {t({
                      mr: "संपूर्ण SSC गणित अभ्यासक्रम",
                      semi: "Complete SSC Syllabus & Papers",
                      en: "Complete SSC Syllabus & Papers",
                    })}
                  </p>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {t({
                      mr: "१३ प्रकरणे + २०२२–२०२६ बोर्ड प्रश्नपत्रिका",
                      semi: "13 Chapters + 2022–2026 Board Papers",
                      en: "All 13 Chapters + 5-Year Board PYQs",
                    })}
                  </h2>
                </div>

                <div className="grid w-full grid-cols-3 rounded-xl border border-slate-200 bg-slate-100 p-1 sm:inline-flex sm:w-auto">
                  {(
                    [
                      { id: "algebra", label: "Algebra (6)" },
                      { id: "geometry", label: "Geometry (7)" },
                      { id: "pyqs", label: "PYQs (22–26)" },
                    ] as { id: SyllabusTab; label: string }[]
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSyllabusTab(tab.id)}
                      className={`truncate rounded-lg px-2 py-1.5 text-[11px] sm:px-3 sm:text-xs font-bold cursor-pointer transition ${
                        syllabusTab === tab.id
                          ? "bg-white text-blue-800 shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {syllabusTab === "pyqs" ? (
                <div className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {PYQ_YEARS.map((item) => (
                    <Link
                      key={item.year}
                      href={item.free ? "/books/pyqs/" : "/upgrade"}
                      className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 hover:border-blue-300 transition"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-extrabold text-slate-900">
                          {item.label}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          Study Mode + Interactive Test Mode
                        </p>
                      </div>
                      {item.free ? (
                        <Badge variant="success" className="shrink-0 text-[10px]">
                          FREE
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="shrink-0 gap-1 text-[10px] border-amber-300 bg-amber-50 text-amber-900">
                          <Lock className="h-2.5 w-2.5" />
                          Pass
                        </Badge>
                      )}
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="grid min-w-0 gap-2.5 sm:grid-cols-2">
                  {activeBook.chapters.map((ch) => (
                    <Link
                      key={ch.id}
                      href={ch.number === 1 ? ch.href : "/upgrade"}
                      className="flex min-w-0 items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3 hover:border-blue-300 transition"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2.5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${ch.accentBg} ${ch.accentText}`}
                        >
                          {String(ch.number).padStart(2, "0")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-extrabold text-slate-900">
                            {t(ch.title)}
                          </p>
                          <p className="truncate text-[11px] text-slate-500">
                            {ch.topicsCount} 3D Labs • Comic • Exam Notes • Game
                          </p>
                        </div>
                      </div>
                      {ch.number === 1 ? (
                        <Badge variant="success" className="shrink-0 text-[10px]">
                          <Sparkles className="h-2.5 w-2.5" />
                          FREE
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="shrink-0 gap-1 text-[10px] border-amber-300 bg-amber-50 text-amber-900">
                          <Lock className="h-2.5 w-2.5" />
                          Pass
                        </Badge>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Highlights Grid */}
        <section className="mx-auto max-w-5xl px-4 py-2">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="border-slate-200/80">
                  <CardContent className="p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-sm font-bold text-slate-900">{item.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Parent Trust & FAQ Section */}
        <section className="mx-auto max-w-5xl px-4 py-6">
          <Card className="border-slate-200/90 bg-white shadow-xs">
            <CardContent className="p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {t({
                      mr: "पालकांचे प्रश्न व खात्री",
                      semi: "Parents FAQ & Direct Support",
                      en: "For Parents: Common Questions",
                    })}
                  </p>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {t({
                      mr: "पालकांच्या मनातील सर्व शंकांचे स्पष्ट उत्तर",
                      semi: "पालकांच्या महत्त्वाच्या प्रश्नांची स्पष्ट उत्तरे",
                      en: "Clear Answers Before You Unlock",
                    })}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp Support
                  </a>
                  <a
                    href={SITE_CONFIG.supportPhoneHref}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {SITE_CONFIG.supportPhoneDisplay}
                  </a>
                </div>
              </div>

              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200/80">
                {parentFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className="p-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-2 text-left text-xs sm:text-sm font-extrabold text-slate-900 cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">{faq.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Simple Pricing Preview */}
        <section className="mx-auto max-w-5xl px-4 py-4 pb-12">
          <Card className="overflow-hidden border-blue-200 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
            <CardContent className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center">
              <div className="space-y-2.5">
                <span className="inline-block rounded-full bg-orange-500 px-3 py-0.5 text-xs font-bold">
                  {t({
                    mr: "पहिले प्रकरण व २०२२ पेपर मोफत",
                    semi: "Ch. 1 + 2022 PYQ कायमचे मोफत",
                    en: "Free Starter: Ch. 1 + 2022 PYQs",
                  })}
                </span>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-lg font-bold text-blue-200 line-through sm:text-xl">
                    ₹{PRICING_CONFIG.annualRegularPrice}
                  </span>
                  <h2 className="text-xl font-extrabold sm:text-2xl">
                    {t({
                      mr: `SSC २०२७ बोर्ड पास — फक्त ₹${PRICING_CONFIG.boardRevisionPrice}!`,
                      semi: `SSC 2027 बोर्ड पास — फक्त ₹${PRICING_CONFIG.boardRevisionPrice}!`,
                      en: `SSC 2027 Board Exam Pass — ₹${PRICING_CONFIG.boardRevisionPrice}`,
                    })}
                  </h2>
                </div>
                <ul className="space-y-1.5 text-xs text-blue-100 sm:text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
                    {t({
                      mr: `स्टुडंट अँबेसेडर कूपन कोड वापरल्यास ₹${PRICING_CONFIG.couponDiscount} सवलत (फक्त ₹${PRICING_CONFIG.boardDiscountedPrice}!)`,
                      semi: `Ambassador Coupon Code वर त्वरित ₹${PRICING_CONFIG.couponDiscount} डिस्काउंट (फक्त ₹${PRICING_CONFIG.boardDiscountedPrice}!)`,
                      en: `Get ₹${PRICING_CONFIG.couponDiscount} instant discount with Ambassador Coupon (Pay only ₹${PRICING_CONFIG.boardDiscountedPrice}!)`,
                    })}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
                    {t({
                      mr: `सर्व १३ प्रकरणे (५२ 3D लॅब, १३ कॉमिक्स, १३ नोट्स) व २०२२–२०२६ PYQs (${PRICING_CONFIG.boardPassValidity})`,
                      semi: `13 Chapters (52 3D Labs + 13 Comics + 13 Exam Notes) व 2022–2026 PYQs (${PRICING_CONFIG.boardPassValidity})`,
                      en: `All 13 Chapters (52 3D Labs, 13 Comic Lectures, 13 Exam Notes) + 2022–2026 PYQs (${PRICING_CONFIG.boardPassValidity})`,
                    })}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
                    {t({
                      mr: "UPI / GPay / PhonePe द्वारे झटपट अ‍ॅक्टिव्हेशन • Zero Auto-Renewal",
                      semi: "UPI / GPay / PhonePe पेमेंटनंतर लगेच अनलॉक • Zero Auto-Renewal",
                      en: "Instant activation via UPI / GPay / PhonePe • Zero Auto-Renewal",
                    })}
                  </li>
                </ul>
              </div>
              <div className="flex shrink-0 flex-col gap-2.5">
                <Link href="/upgrade">
                  <Button size="lg" variant="accent" className="w-full sm:w-auto">
                    <Crown className="h-4 w-4" />
                    {t({
                      mr: `बोर्ड पास अनलॉक करा (₹${PRICING_CONFIG.boardRevisionPrice})`,
                      semi: `Unlock Board Pass (₹${PRICING_CONFIG.boardRevisionPrice})`,
                      en: `Unlock Board Pass (₹${PRICING_CONFIG.boardRevisionPrice})`,
                    })}
                  </Button>
                </Link>
                <Link href="/home">
                  <Button
                    size="default"
                    variant="outline"
                    className="w-full bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white"
                  >
                    {t(UI_COPY.startFreeTrial)}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link
                  href="/pricing"
                  className="text-center text-xs font-medium text-blue-100 underline underline-offset-4 hover:text-white"
                >
                  {t({
                    mr: "सर्व प्लॅन तपशील पहा",
                    semi: "Pricing तपशील पहा",
                    en: "View full pricing details",
                  })}
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
