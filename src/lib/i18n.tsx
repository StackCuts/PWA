"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type AppLanguage = "mr" | "semi" | "en";

export interface LocalizedText {
  mr: string;
  semi: string;
  en: string;
}

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "ganit3d_lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>("semi");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as AppLanguage | null;
      if (saved === "mr" || saved === "semi" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const setLang = (next: AppLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
  };

  const t = (text: LocalizedText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

export const UI_COPY = {
  brandName: {
    mr: "गणित3D SSC",
    semi: "Ganit3D SSC",
    en: "Ganit3D SSC",
  },
  heroBadge: {
    mr: "महाराष्ट्र बोर्ड इयत्ता १० वी (SSC)",
    semi: "Maharashtra Board Class 10th (SSC)",
    en: "Maharashtra Board Class 10th (SSC)",
  },
  heroTitle: {
    mr: "दहावीचे गणित आता रट्टा नाही — 3D मध्ये फिरवून पहा व समजा!",
    semi: "10th SSC Maths आता रट्टा नाही — 3D मध्ये फिरवून पहा आणि समजा!",
    en: "Master 10th SSC Maths Visually — Rotate, Slide & Understand in 3D!",
  },
  heroSubtitle: {
    mr: "इंटरनेट नसतानाही चालणारे अतिशय हलके 3D ॲप. मराठी, Semi-English आणि English मध्ये उपलब्ध.",
    semi: "ऑफलाइन चालणारे ultra-lightweight 3D PWA App. Marathi, Semi-English आणि English मध्ये सोपे स्पष्टीकरण.",
    en: "Ultra-lightweight offline-ready 3D learning PWA built for Maharashtra Class 10th students.",
  },
  startFreeTrial: {
    mr: "७ दिवस मोफत सुरू करा",
    semi: "7-Day Free Trial सुरू करा",
    en: "Start 7-Day Free Trial",
  },
  openAppDemo: {
    mr: "ॲप लेआउट पहा",
    semi: "App Layout पहा",
    en: "Preview App Layout",
  },
  installApp: {
    mr: "फोनवर ॲप इन्स्टॉल करा",
    semi: "Install App (होम स्क्रीनवर जोडा)",
    en: "Install App on Home Screen",
  },
  installedLabel: {
    mr: "ॲप इन्स्टॉल आहे",
    semi: "App Installed",
    en: "App Installed",
  },
  navLearn: {
    mr: "अभ्यास",
    semi: "अभ्यास (Learn)",
    en: "Learn",
  },
  navPractice: {
    mr: "सराव",
    semi: "प्रॅक्टिस (Quiz)",
    en: "Practice",
  },
  navProfile: {
    mr: "प्रोफाइल",
    semi: "प्रोफाइल (Profile)",
    en: "Profile",
  },
  trialBadge: {
    mr: "७ दिवस फ्री ट्रायल",
    semi: "7-Day Trial Active",
    en: "7-Day Trial Active",
  },
  onlineLabel: {
    mr: "ऑनलाइन",
    semi: "Online",
    en: "Online",
  },
  offlineLabel: {
    mr: "ऑफलाइन मोड",
    semi: "Offline Ready",
    en: "Offline Ready",
  },
} as const;
