"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  Pause,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Volume2,
  WifiOff,
} from "lucide-react";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { SampleConeStageLoader } from "@/components/three/SampleConeStageLoader";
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
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(18);

  const slantHeight = Math.sqrt(radius * radius + height * height);
  const volume = (Math.PI * radius * radius * height) / 3;

  useEffect(() => {
    if (!audioPlaying) return;
    const id = window.setInterval(() => {
      setAudioProgress((prev) => {
        if (prev >= 100) {
          setAudioPlaying(false);
          return 0;
        }
        return prev + 4;
      });
    }, 350);
    return () => window.clearInterval(id);
  }, [audioPlaying]);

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
        mr: "इयत्ता १० वी SSC बोर्डाच्या दोन्ही पुस्तकांतील कठीण संकल्पना 3D मध्ये पहा.",
        semi: "10th SSC बोर्डाच्या दोन्ही पुस्तकांतील कठीण Chapters 3D मध्ये पहा.",
        en: "Interactive 3D lessons aligned with both Maharashtra SSC Maths books.",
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
      icon: WifiOff,
      title: t({
        mr: "इंटरनेटशिवायही अभ्यास (Offline)",
        semi: "Offline चालते — इंटरनेटची चिंता नाही",
        en: "Works Without Internet",
      }),
      desc: t({
        mr: "एकदा चॅप्टर सेव्ह केल्यावर संध्याकाळी नेटवर्क नसतानाही अखंड अभ्यास करा.",
        semi: "एकदा Chapter सेव्ह केला की गावात किंवा संध्याकाळी नेटवर्कशिवायही शिका.",
        en: "Save chapters once and study smoothly anytime with zero internet.",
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
                <Link href="/login" className="w-full sm:w-auto">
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
                  <Link href="/learn/demo?from=landing" className="w-full sm:w-auto">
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

              {/* Sample Bite-Sized Audio Preview Bar */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => setAudioPlaying((v) => !v)}
                      aria-label={
                        audioPlaying ? "Pause sample audio" : "Play sample audio"
                      }
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white shadow-xs transition active:scale-95 cursor-pointer"
                    >
                      {audioPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-slate-900">
                        {t({
                          mr: "ऑडिओ उदाहरण ऐका (शंकू • 0:38)",
                          semi: "Sample Audio पहा (शंकू • 0:38)",
                          en: "Preview Audio Guide (Cone • 0:38)",
                        })}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {audioPlaying
                          ? t({
                              mr: "“शंकूचा पाया वर्तुळाकार (r) व उंची (h) असते...”",
                              semi: "“हा Cone आहे — याची Radius r आणि Height h पहा...”",
                              en: "“Notice how circular base radius r & height h form the cone...”",
                            })
                          : t({
                              mr: "लॉगिनशिवाय Play दाबून ऑडिओ कसा दिसेल ते पहा",
                              semi: "प्रत्येक 3D आकृतीसोबत असे Audio स्पष्टीकरण मिळेल",
                              en: "Tap Play to preview how audio guides look inside lessons",
                            })}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/learn/demo?from=landing"
                    className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-blue-700 hover:bg-blue-100"
                  >
                    {t({
                      mr: "पूर्ण धडा पहा →",
                      semi: "Full Lesson →",
                      en: "Full Lesson →",
                    })}
                  </Link>
                </div>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${audioProgress}%` }}
                  />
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
                    mr: "७ दिवस मोफत ट्रायल",
                    semi: "7-Day Free Trial",
                    en: "7-Day Free Trial",
                  })}
                </span>
                <h2 className="text-xl font-extrabold sm:text-2xl">
                  {t({
                    mr: "संपूर्ण वर्षाचा अभ्यास फक्त ₹९०० मध्ये",
                    semi: "संपूर्ण वर्षभराचा 3D कोर्स — ₹900 / वर्ष",
                    en: "Full Academic Year Access at ₹900 / Year",
                  })}
                </h2>
                <ul className="space-y-1 text-xs text-blue-100 sm:text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    {t({
                      mr: "स्टुडंट अँबेसेडर कूपन कोड वापरल्यास ₹१०० सवलत (फक्त ₹८००!)",
                      semi: "Ambassador Coupon Code वर त्वरित ₹100 डिस्काउंट (फक्त ₹800!)",
                      en: "Get ₹100 instant discount with Ambassador Coupon (Pay only ₹800!)",
                    })}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    {t({
                      mr: "UPI / GPay / PhonePe द्वारे झटपट अ‍ॅक्टिव्हेशन",
                      semi: "UPI / GPay / PhonePe पेमेंटनंतर 2 सेकंदात अनलॉक",
                      en: "Instant auto-activation via UPI / GPay / PhonePe",
                    })}
                  </li>
                </ul>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                <Link href="/login">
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
