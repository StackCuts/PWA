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
    mr: "इयत्ता १० वी गणित आता 3D मध्ये पहा, अनुभवा आणि पक्के समजा!",
    semi: "10th SSC Maths आता 3D मध्ये पहा आणि सहज समजा!",
    en: "See, Rotate & Master 10th SSC Maths in Interactive 3D",
  },
  heroSubtitle: {
    mr: "महाराष्ट्र बोर्ड (Algebra व Geometry) चे अवघड प्रश्न आणि सूत्रे सोप्या मराठी ऑडिओसह — इंटरनेटशिवायही अभ्यास करा.",
    semi: "Algebra आणि Geometry चे कठीण concepts आता 3D मॉडेल्स आणि 60-सेकंद Audio सह — ऑफलाइनही चालते.",
    en: "Master Maharashtra SSC Algebra & Geometry with interactive 3D models and 60-sec audio — works even offline.",
  },
  startFreeTrial: {
    mr: "७ दिवस मोफत सुरू करा",
    semi: "7-Day Free Trial सुरू करा",
    en: "Start 7-Day Free Trial",
  },
  openAppDemo: {
    mr: "संपूर्ण 3D डेमो पहा",
    semi: "Full 3D Demo पहा",
    en: "Try Full 3D Demo",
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
