"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type UserStage =
  | "guest"
  | "trial_new"
  | "trial_active"
  | "trial_expired"
  | "paid_pro";

export interface StudentProfile {
  name: string;
  district: string;
  referral: string;
}

interface DemoStateContextValue {
  stage: UserStage;
  setStage: (stage: UserStage) => void;
  profile: StudentProfile;
  setProfile: (profile: StudentProfile) => void;
  markLessonStarted: () => void;
}

const DemoStateContext = createContext<DemoStateContextValue | null>(null);

const STAGE_KEY = "ganit3d_demo_stage_v2";
const PROFILE_KEY = "ganit3d_demo_profile_v2";

export const STAGE_LABELS: Record<
  UserStage,
  { short: string; title: string; desc: string }
> = {
  guest: {
    short: "Guest",
    title: "Guest (Not Logged In)",
    desc: "Shows Google Sign-In & 7-Day Free Trial activation card.",
  },
  trial_new: {
    short: "New Trial",
    title: "7-Day Trial Active (Day 1)",
    desc: "Guides student to start their first 3D lesson (no Resume button).",
  },
  trial_active: {
    short: "Studying",
    title: "7-Day Trial Active (Studying)",
    desc: "Shows Continue Studying (Resume) card + remaining trial days.",
  },
  trial_expired: {
    short: "Expired",
    title: "Trial Expired (Upgrade Needed)",
    desc: "Shows ₹900 Unlock banner (₹800 with ₹100 coupon) & locked books.",
  },
  paid_pro: {
    short: "Pro Active",
    title: "Pro Active (Full Access)",
    desc: "Clean Pro dashboard with all 13 chapters unlocked.",
  },
};

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const [stage, setStageState] = useState<UserStage>("guest");
  const [profile, setProfileState] = useState<StudentProfile>({
    name: "",
    district: "Maharashtra",
    referral: "",
  });

  useEffect(() => {
    try {
      // Clear legacy v1 keys so old cached "trial_active" / sample profiles reset cleanly
      window.localStorage.removeItem("ganit3d_demo_stage");
      window.localStorage.removeItem("ganit3d_demo_profile");

      const savedStage = window.localStorage.getItem(STAGE_KEY) as UserStage | null;
      if (savedStage && savedStage in STAGE_LABELS) {
        setStageState(savedStage);
      }
      const rawProfile = window.localStorage.getItem(PROFILE_KEY);
      if (rawProfile) {
        const parsed = JSON.parse(rawProfile) as Partial<StudentProfile>;
        setProfileState((prev) => ({
          name: parsed.name ?? prev.name,
          district: parsed.district || prev.district,
          referral: parsed.referral || prev.referral,
        }));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setStage = (next: UserStage) => {
    setStageState(next);
    try {
      window.localStorage.setItem(STAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const setProfile = (next: StudentProfile) => {
    setProfileState(next);
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const markLessonStarted = () => {
    if (stage === "trial_new") {
      setStage("trial_active");
    }
  };

  return (
    <DemoStateContext.Provider
      value={{ stage, setStage, profile, setProfile, markLessonStarted }}
    >
      {children}
    </DemoStateContext.Provider>
  );
}

export function useDemoState() {
  const ctx = useContext(DemoStateContext);
  if (!ctx) {
    throw new Error("useDemoState must be used inside DemoStateProvider");
  }
  return ctx;
}
