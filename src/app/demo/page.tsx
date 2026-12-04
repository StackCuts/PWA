"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  HelpCircle,
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  XCircle,
} from "lucide-react";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { SampleConeStageLoader } from "@/components/three/SampleConeStageLoader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UI_COPY, useLanguage } from "@/lib/i18n";

type DrawerTab = "learn" | "play" | "quiz";

export default function PublicDemoPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>("learn");
  const [radius, setRadius] = useState(3);
  const [height, setHeight] = useState(4);
  const [step, setStep] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const slantHeight = Math.sqrt(radius * radius + height * height);
  const volume = (Math.PI * radius * radius * height) / 3;
  const curvedSurface = Math.PI * radius * slantHeight;

  const steps = [
    {
      title: {
        mr: "पायरी १: शंकू (Cone) म्हणजे काय?",
        semi: "Step 1: शंकू (Cone) ची ओळख",
        en: "Step 1: Understanding a Right Circular Cone",
      },
      body: {
        mr: "शंकूला खाली एक वर्तुळाकार पाया (त्रिज्या r) आणि वर एक टोक असते. उंची (h) ही केंद्रातून थेट वरच्या टोकापर्यंत असते.",
        semi: "Cone ला खालच्या बाजूला circular base (Radius r) आणि वर एक apex असतो. Perpendicular Height (h) मध्यभागी सरळ असते.",
        en: "A right circular cone has a circular base of radius r and a perpendicular height h from center to apex.",
      },
    },
    {
      title: {
        mr: "पायरी २: तिरकस उंची (Slant Height l)",
        semi: "Step 2: तिरकस उंची (Slant Height l)",
        en: "Step 2: Slant Height via Pythagoras",
      },
      body: {
        mr: "पायथागोरस प्रमेयानुसार, तिरकस उंची l = √(r² + h²). स्लायडर टॅबमध्ये r आणि h बदलून हे प्रत्यक्ष पहा!",
        semi: "Pythagoras theorem नुसार Slant Height l = √(r² + h²). 'Sliders' टॅबमध्ये r आणि h बदलून live पहा!",
        en: "By Pythagoras theorem, slant height l = √(r² + h²). Switch to the Sliders tab to adjust r and h live!",
      },
    },
  ];

  const quizOptions = [
    { label: "l = 5 cm", correct: true },
    { label: "l = 7 cm", correct: false },
    { label: "l = 12 cm", correct: false },
    { label: "l = 25 cm", correct: false },
  ];

  return (
    <div className="min-h-dvh bg-slate-100/70 text-slate-900 flex flex-col">
      {/* Dedicated Public Demo Top Bar — Always returns straight to Landing (/) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-xl items-center justify-between gap-2 px-3.5">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/"
              aria-label="Back to landing page"
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 notranslate"
              translate="no"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Back</span>
            </Link>
            <span className="truncate text-sm font-extrabold text-slate-900">
              {t({
                mr: "मोफत 3D डेमो • शंकू",
                semi: "Free 3D Demo • Cone",
                en: "Free 3D Demo • Cone",
              })}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <LanguageSwitcher compact />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl flex-1 space-y-3 p-3 sm:p-4">
        {/* Interactive 3D Stage */}
        <SampleConeStageLoader radius={radius} height={height} />

        {/* Audio Bar */}
        <div className="rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setIsPlayingAudio((v) => !v)}
                aria-label="Play audio explanation"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white shadow-xs cursor-pointer transition active:scale-95"
              >
                {isPlayingAudio ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                )}
              </button>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900">
                  {t({
                    mr: "ऑडिओ स्पष्टीकरण • 0:42",
                    semi: "Audio Explanation • 0:42",
                    en: "Audio Explanation • 0:42",
                  })}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {isPlayingAudio
                    ? t({
                        mr: "“शंकूचा पाया वर्तुळाकार (r) व उंची (h) असते...”",
                        semi: "“हा Cone आहे — याची Radius r आणि Height h पहा...”",
                        en: "“Notice how circular base radius r & height h form the cone...”",
                      })
                    : t({
                        mr: "संकल्पना ऐकण्यासाठी Play दाबा",
                        semi: "30-60s ऑडिओ ऐकण्यासाठी Play दाबा",
                        en: "Tap Play to hear bite-sized explanation",
                      })}
                </p>
              </div>
            </div>
            <Volume2 className="h-4 w-4 shrink-0 text-slate-400" />
          </div>
          {isPlayingAudio && (
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-2/5 rounded-full bg-blue-600 transition-all" />
            </div>
          )}
        </div>

        {/* 3-Tab Control Drawer */}
        <Card className="overflow-hidden border-slate-200/90 shadow-xs">
          <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-100/80 p-1 gap-1">
            {[
              {
                id: "learn" as DrawerTab,
                icon: BookOpen,
                label: t({ mr: "समजून घ्या", semi: "Concepts", en: "Concepts" }),
              },
              {
                id: "play" as DrawerTab,
                icon: SlidersHorizontal,
                label: t({ mr: "बदलून पहा", semi: "Sliders", en: "Sliders" }),
              },
              {
                id: "quiz" as DrawerTab,
                icon: HelpCircle,
                label: t({ mr: "सराव", semi: "Quiz", en: "Quiz" }),
              },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <CardContent className="p-4">
            {tab === "learn" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {steps.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Step ${idx + 1}`}
                        onClick={() => setStep(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          step === idx ? "w-6 bg-blue-700" : "w-2 bg-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={step === 0}
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                    >
                      Prev
                    </Button>
                    <Button
                      size="sm"
                      variant="default"
                      disabled={step === steps.length - 1}
                      onClick={() =>
                        setStep((s) => Math.min(steps.length - 1, s + 1))
                      }
                    >
                      Next
                    </Button>
                  </div>
                </div>
                <h2 className="text-sm font-extrabold text-slate-900">
                  {t(steps[step].title)}
                </h2>
                <p className="text-xs leading-relaxed text-slate-600">
                  {t(steps[step].body)}
                </p>
                <div className="rounded-xl border border-blue-100 bg-blue-50/80 p-3 text-xs font-bold text-blue-900">
                  l = √(r² + h²) &nbsp;•&nbsp; CSA = π r l &nbsp;•&nbsp; V = ⅓ π r² h
                </div>
              </div>
            )}

            {tab === "play" && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-800">
                    <span>
                      {t({
                        mr: "त्रिज्या (Radius r)",
                        semi: "Radius (r)",
                        en: "Radius (r)",
                      })}
                    </span>
                    <span className="rounded-md bg-orange-50 px-2 py-0.5 text-orange-600">
                      {radius} cm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={4.5}
                    step={0.5}
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="mt-2 h-2 w-full accent-orange-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-800">
                    <span>
                      {t({
                        mr: "उंची (Height h)",
                        semi: "Height (h)",
                        en: "Height (h)",
                      })}
                    </span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-emerald-700">
                      {height} cm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={6}
                    step={0.5}
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="mt-2 h-2 w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center border border-slate-200/80">
                  <div>
                    <p className="text-[10px] font-semibold text-slate-500">
                      Slant (l)
                    </p>
                    <p className="text-sm font-extrabold text-slate-900">
                      {slantHeight.toFixed(2)} cm
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-500">
                      CSA (πrl)
                    </p>
                    <p className="text-sm font-extrabold text-blue-700">
                      {curvedSurface.toFixed(1)} cm²
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-500">
                      Volume
                    </p>
                    <p className="text-sm font-extrabold text-emerald-700">
                      {volume.toFixed(1)} cm³
                    </p>
                  </div>
                </div>
              </div>
            )}

            {tab === "quiz" && (
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-900">
                  {t({
                    mr: "प्रश्न: जर शंकूची त्रिज्या r = 3 cm आणि उंची h = 4 cm असेल, तर तिरकस उंची (l) किती?",
                    semi: "Q: जर Cone चा Radius r = 3 cm आणि Height h = 4 cm असेल, तर Slant Height (l) किती?",
                    en: "Q: If a cone has radius r = 3 cm and height h = 4 cm, find its slant height (l).",
                  })}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {quizOptions.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedOption(idx)}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-bold cursor-pointer ${
                          picked
                            ? opt.correct
                              ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                              : "border-rose-400 bg-rose-50 text-rose-800"
                            : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {picked &&
                          (opt.correct ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <XCircle className="h-4 w-4 text-rose-600" />
                          ))}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <p className="rounded-xl bg-blue-50 p-2.5 text-xs text-blue-900">
                    l = √(3² + 4²) = √(9 + 16) = √25 = <strong>5 cm</strong>.
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Public Demo Conversion Card */}
        <Card className="border-blue-200 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="text-xs font-extrabold">
                {t({
                  mr: "हा नमुना आवडला का?",
                  semi: "हा Sample Demo आवडला का?",
                  en: "Liked this 3D sample?",
                })}
              </p>
              <p className="text-[11px] text-blue-100">
                {t({
                  mr: "सर्व १३ प्रकरणांसाठी ७ दिवस मोफत ट्रायल सुरू करा.",
                  semi: "सर्व 13 Chapters साठी 7-Day Free Trial सुरू करा.",
                  en: "Start your 7-Day Free Trial for all 13 chapters.",
                })}
              </p>
            </div>
            <Link href="/login" className="shrink-0">
              <Button size="sm" variant="accent">
                {t(UI_COPY.startFreeTrial)}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
