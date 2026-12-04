"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Languages,
  ShieldCheck,
  Smartphone,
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

  const highlights = [
    {
      icon: WifiOff,
      title: t({
        mr: "ऑफलाइन चालते",
        semi: "Offline चालते",
        en: "Works Offline",
      }),
      desc: t({
        mr: "एकदा चॅप्टर सेव्ह केल्यावर इंटरनेटशिवाय संध्याकाळी अभ्यास करा.",
        semi: "एकदा Chapter डाउनलोड केला की इंटरनेटशिवाय अभ्यास करा.",
        en: "Download chapters once and study anytime without internet.",
      }),
    },
    {
      icon: Languages,
      title: t({
        mr: "मराठी + Semi-English",
        semi: "मराठी + Semi-English + EN",
        en: "Marathi + Semi-English + EN",
      }),
      desc: t({
        mr: "एका क्लिकमध्ये भाषा बदला — सोप्या मराठीत गणितीय संकल्पना समजा.",
        semi: "एका क्लिकमध्ये भाषा बदला — English terms सोबत मराठीत स्पष्टीकरण.",
        en: "1-tap toggle tailored for Maharashtra Marathi & Semi-English medium.",
      }),
    },
    {
      icon: Smartphone,
      title: t({
        mr: "हलके ॲप (PWA)",
        semi: "असली App सारखे PWA",
        en: "App-Like PWA",
      }),
      desc: t({
        mr: "Play Store शिवाय थेट ब्राउझरमधून होम स्क्रीनवर इन्स्टॉल करा.",
        semi: "Play Store शिवाय थेट Chrome मधून फोनवर इन्स्टॉल करा.",
        en: "Install straight from Chrome to your home screen in seconds.",
      }),
    },
    {
      icon: ShieldCheck,
      title: t({
        mr: "पालकांचा विश्वास",
        semi: "100% सुरक्षित व जाहिरातमुक्त",
        en: "Ad-Free & Parent Safe",
      }),
      desc: t({
        mr: "कोणत्याही जाहिराती नाहीत; फक्त इयत्ता १० वी SSC गणितावर लक्ष.",
        semi: "कोणत्याही जाहिराती नाहीत — फक्त 10th SSC Maths अभ्यासासाठी.",
        en: "Zero ads or distractions, focused purely on Class 10th SSC Maths.",
      }),
    },
  ];

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-5xl px-4 pt-6 pb-10 sm:pt-10">
          <div className="grid min-w-0 items-center gap-6 lg:grid-cols-2">
            <div className="min-w-0 space-y-4">
              <Badge variant="default" className="px-3 py-1 text-xs">
                {t(UI_COPY.heroBadge)}
              </Badge>

              <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                {t(UI_COPY.heroTitle)}
              </h1>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {t(UI_COPY.heroSubtitle)}
              </p>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
                <Link href="/login" className="w-full sm:w-auto">
                  <Button size="lg" variant="accent" className="w-full sm:w-auto">
                    {t(UI_COPY.startFreeTrial)}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>

                <Link href="/home" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    {t(UI_COPY.openAppDemo)}
                  </Button>
                </Link>

                {!isStandalone && (
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={() => void promptInstall()}
                    className="w-full sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    {t(UI_COPY.installApp)}
                  </Button>
                )}
              </div>
            </div>

            {/* Interactive 3D Hero Preview */}
            <div className="min-w-0 w-full space-y-2">
              <SampleConeStageLoader compact radius={3} height={4} />
              <p className="text-center text-xs font-medium text-slate-500">
                {t({
                  mr: "वरचा 3D शंकू फिरवून पहा व Real-Life बटण दाबून तपासा!",
                  semi: "वरचा 3D Cone फिरवून पहा आणि Real-Life बटण वापरून पहा!",
                  en: "Live interactive preview — drag to rotate & toggle Real-Life mode!",
                })}
              </p>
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
                <Link href="/learn/demo">
                  <Button
                    size="lg"
                    variant="accent"
                    className="w-full sm:w-auto"
                  >
                    {t({
                      mr: "सॅम्पल 3D धडा पहा",
                      semi: "Sample 3D Lesson पहा",
                      en: "Try Sample 3D Lesson",
                    })}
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
