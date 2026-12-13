"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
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
import { UI_COPY, useLanguage } from "@/lib/i18n";

export default function LandingPage() {
  const { t } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();
  const [radius, setRadius] = useState(3);
  const [height, setHeight] = useState(4);

  const slantHeight = Math.sqrt(radius * radius + height * height);
  const volume = (Math.PI * radius * radius * height) / 3;

  const howItHelps = [
    {
      step: "1",
      title: t({
        mr: "डोळ्यांसमोर 3D पहा",
        semi: "आकृती 3D मध्ये फिरवून पहा",
        en: "Visualize in 3D",
      }),
      desc: t({
        mr: "पुस्तकातील चपट्या चित्रांऐवजी शंकूची उंची (h) व तिरकस उंची (l) समोर स्पष्ट दिसते.",
        semi: "पुस्तकातील 2D चित्रांऐवजी Cone ची उंची (h) आणि तिरकस उंची (l) स्वतः फिरवून पहा.",
        en: "Rotate models to clearly see height (h), radius (r), and slant height (l) instead of flat drawings.",
      }),
    },
    {
      step: "2",
      title: t({
        mr: "स्लायडरने स्वतः प्रयोग करा",
        semi: "Sliders ने सूत्र स्वतः तपासा",
        en: "Experiment Live",
      }),
      desc: t({
        mr: "r किंवा h बदलताच आकृती व सूत्राचे उत्तर लगेच बदलते — त्यामुळे सूत्र पाठ करावे लागत नाही!",
        semi: "r किंवा h बदलल्यावर आकार आणि उत्तर कसे बदलते ते लगेच दिसते — रट्टा मारायची गरज नाही!",
        en: "Change r or h and watch the shape and formula answer update live — zero rote memorization.",
      }),
    },
    {
      step: "3",
      title: t({
        mr: "ऑडिओ ऐका व सराव करा",
        semi: "60s Audio ऐका आणि Quiz सोडवा",
        en: "Listen & Solve MCQs",
      }),
      desc: t({
        mr: "मराठी व Semi-English ऑडिओ ऐकून बोर्ड पॅटर्न प्रश्न सोडवा आणि परीक्षेत आत्मविश्वास मिळवा.",
        semi: "सोप्या मराठी/Semi-English ऑडिओनंतर लगेच SSC बोर्ड पॅटर्न MCQs सोडवा.",
        en: "Hear 60-sec Marathi/English audio guides and practice SSC board-pattern MCQs.",
      }),
    },
  ];

  const highlights = [
    {
      icon: BookOpen,
      title: t({
        mr: "Algebra + Geometry पूर्ण अभ्यास",
        semi: "Algebra + Geometry (दोन्ही पुस्तके)",
        en: "Complete Algebra & Geometry",
      }),
      desc: t({
        mr: "इयत्ता १० वी SSC बोर्डाच्या दोन्ही पुस्तकांतील संकल्पना 3D मध्ये व ५ वर्षांचे बोर्ड पेपर्स.",
        semi: "10th SSC Algebra + Geometry 3D Chapters आणि 5-Year Board PYQs (2022–2026).",
        en: "Interactive 3D lessons for both SSC Maths books plus 5-year solved Board PYQs.",
      }),
    },
    {
      icon: Volume2,
      title: t({
        mr: "सोपा मराठी व Semi-English ऑडिओ",
        semi: "60-सेकंद मराठी / Semi-English Audio",
        en: "Bite-Sized Marathi & English Audio",
      }),
      desc: t({
        mr: "लांब कंटाळवाण्या व्हिडिओऐवजी प्रत्येक आकृतीसोबत छोटे व स्पष्ट ऑडिओ स्पष्टीकरण.",
        semi: "प्रत्येक 3D स्टेपसोबत मराठी, Semi-English किंवा English मध्ये सोपे स्पष्टीकरण.",
        en: "Clear 30–60 second audio guides paired directly with each 3D model.",
      }),
    },
    {
      icon: Smartphone,
      title: t({
        mr: "कमी डेटा, वेगवान मोबाइल ॲप",
        semi: "कमी Data, Fast Mobile App",
        en: "Lightweight Mobile Web App",
      }),
      desc: t({
        mr: "मोठ्या व्हिडिओऐवजी हलके 3D मॉडेल्स — कमी नेटवर्कमध्येही झटपट चालतात.",
        semi: "जड Video पेक्षा ९०% कमी डेटा — सामान्य नेटवर्कवरही सहज व वेगवान चालते.",
        en: "Loads fast on everyday mobile internet and uses far less data than heavy video lectures.",
      }),
    },
    {
      icon: ShieldCheck,
      title: t({
        mr: "जाहिरातमुक्त व थेट फोनवर इन्स्टॉल",
        semi: "100% सुरक्षित व जाहिरातमुक्त",
        en: "Ad-Free & Instant Phone Install",
      }),
      desc: t({
        mr: "कोणत्याही जाहिराती नाहीत; थेट Chrome मधून होम स्क्रीनवर सुरक्षित ॲप जोडा.",
        semi: "कोणत्याही जाहिराती नाहीत — फक्त अभ्यासावर लक्ष, थेट Chrome मधून Install.",
        en: "Zero ads or distractions; installs directly on your home screen.",
      }),
    },
  ];

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-5xl px-4 pt-5 pb-8 sm:pt-10">
          <div className="grid min-w-0 items-center gap-6 lg:grid-cols-2">
            <div className="min-w-0 space-y-3.5">
              <Badge variant="default" className="px-3 py-1 text-xs">
                {t(UI_COPY.heroBadge)}
              </Badge>

              <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                {t(UI_COPY.heroTitle)}
              </h1>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {t(UI_COPY.heroSubtitle)}
              </p>

              {/* Clean 2-Button Hero CTA Row */}
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
                <Link href="/home" className="w-full sm:w-auto">
                  <Button size="lg" variant="accent" className="w-full sm:w-auto">
                    {t(UI_COPY.startFreeTrial)}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>

                {!isStandalone ? (
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => void promptInstall()}
                    className="w-full sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    {t(UI_COPY.installApp)}
                  </Button>
                ) : (
                  <Link href="/demo" className="w-full sm:w-auto">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                      {t(UI_COPY.openAppDemo)}
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            {/* Interactive 3D + Inline Sliders + Audio Sample (Zero Login Needed) */}
            <div className="min-w-0 w-full space-y-2.5">
              <SampleConeStageLoader compact radius={radius} height={height} />

              {/* Inline Live Sliders Card — Experiment right on Landing Page! */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-blue-700" />
                    {t({
                      mr: "स्लायडर हलवून स्वतः पहा:",
                      semi: "Sliders हलवून बदल पहा:",
                      en: "Try Live Sliders:",
                    })}
                  </span>
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                    l = {slantHeight.toFixed(1)} cm • V = {volume.toFixed(1)} cm³
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-slate-700">
                      <span>Radius (r)</span>
                      <span className="text-orange-600">{radius} cm</span>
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
                      <span className="text-emerald-600">{height} cm</span>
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

              {/* Real Marathi + Semi-English Audio Sample */}
              <div className="space-y-2">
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
                    mr: "लॉगिनशिवाय Play दाबून खरा मराठी ऑडिओ ऐका",
                    semi: "प्रत्येक 3D धड्यासोबत असा खरा Audio मिळेल — Play दाबा!",
                    en: "Tap Play to hear a real chapter audio guide without login",
                  })}
                  playingSubtitle={t({
                    mr: "“शंकू, वृत्तचिती व गोल यांच्या ३D आकृत्या व सूत्रे...”",
                    semi: "“Cone, Cylinder आणि Sphere चे 3D आकार व formulas...”",
                    en: "“Exploring 3D Cone, Cylinder & Sphere surfaces and volumes...”",
                  })}
                />
                <div className="flex justify-end">
                  <Link
                    href="/books/geometry/similarity/"
                    className="inline-flex items-center gap-1 rounded-xl bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100 transition"
                  >
                    {t({
                      mr: "मोफत Ch. 1 (समरूपता) पहा →",
                      semi: "Open Free Ch. 1 (Similarity) →",
                      en: "Open Free Ch. 1 (Similarity) →",
                    })}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How 3D Helps You Study (3-Step Clarity Section) */}
        <section className="mx-auto max-w-5xl px-4 py-4">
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
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Highlights Grid */}
        <section className="mx-auto max-w-5xl px-4 py-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="border-slate-200/80">
                  <CardContent className="p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-sm font-bold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Simple Pricing Preview */}
        <section className="mx-auto max-w-5xl px-4 py-8 pb-12">
          <Card className="overflow-hidden border-blue-200 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
            <CardContent className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-orange-500 px-3 py-0.5 text-xs font-bold">
                  {t({
                    mr: "पहिले प्रकरण व २०२२ पेपर मोफत",
                    semi: "Ch. 1 + 2022 PYQ कायमचे मोफत",
                    en: "Free Starter: Ch. 1 + 2022 PYQs",
                  })}
                </span>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-lg font-bold text-blue-200 line-through sm:text-xl">
                    ₹799
                  </span>
                  <h2 className="text-xl font-extrabold sm:text-2xl">
                    {t({
                      mr: "SSC २०२७ बोर्ड पास — फक्त ₹२९९!",
                      semi: "SSC 2027 बोर्ड पास — फक्त ₹299!",
                      en: "SSC 2027 Board Exam Pass — ₹299",
                    })}
                  </h2>
                </div>
                <ul className="space-y-1 text-xs text-blue-100 sm:text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
                    {t({
                      mr: "स्टुडंट अँबेसेडर कूपन कोड वापरल्यास ₹५० सवलत (फक्त ₹२४९!)",
                      semi: "Ambassador Coupon Code वर त्वरित ₹50 डिस्काउंट (फक्त ₹249!)",
                      en: "Get ₹50 instant discount with Ambassador Coupon (Pay only ₹249!)",
                    })}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
                    {t({
                      mr: "सर्व १३ प्रकरणे व २०२२–२०२६ बोर्ड प्रश्नपत्रिका (मार्च २०२७ परीक्षेपर्यंत) • पूर्ण वर्ष पास: ₹७९९",
                      semi: "All 13 Chapters + 2022–2026 PYQs (Valid till March 2027) • 2027–28 Full Year: ₹799",
                      en: "All 13 Chapters + 2022–2026 PYQs (Valid till March 2027) • Full Year Pass (2027–28): ₹799",
                    })}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
                    {t({
                      mr: "UPI / GPay / PhonePe द्वारे झटपट अ‍ॅक्टिव्हेशन",
                      semi: "UPI / GPay / PhonePe पेमेंटनंतर 2 सेकंदात अनलॉक",
                      en: "Instant auto-activation via UPI / GPay / PhonePe",
                    })}
                  </li>
                </ul>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                <Link href="/home">
                  <Button
                    size="lg"
                    variant="accent"
                    className="w-full sm:w-auto"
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
