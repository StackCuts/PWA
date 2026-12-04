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

const STAGE_KEY = "ganit3d_demo_stage";
const PROFILE_KEY = "ganit3d_demo_profile";

export const STAGE_LABELS: Record<
  UserStage,
  { short: string; title: string; desc: string }
> = {
  guest: {
    short: "Stage 0: Guest",
    title: "Not Logged In (Pre-Trial)",
    desc: "Shows 1-click Google Sign-In & 7-Day Free Trial activation CTA.",
  },
  trial_new: {
    short: "Stage 1A: New",
    title: "7-Day Trial Active (Day 1 — Fresh Student)",
    desc: "No Resume button yet — guides student to start their first 3D lesson.",
  },
  trial_active: {
    short: "Stage 1B: Active",
    title: "7-Day Trial Active (Studying)",
    desc: "Shows Continue Studying (Resume) card + remaining trial days.",
  },
  trial_expired: {
    short: "Stage 2: Expired",
    title: "Trial Expired (Payment Needed)",
    desc: "Shows ₹199 Unlock banner, Ambassador discount info & locked books.",
  },
  paid_pro: {
    short: "Stage 3: Pro",
    title: "Paid / Pro Active (Unlocked)",
    desc: "Zero trial/payment prompts — clean Pro dashboard & all 13 chapters unlocked.",
  },
};

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const [stage, setStageState] = useState<UserStage>("trial_new");
  const [profile, setProfileState] = useState<StudentProfile>({
    name: "Aarav Patil",
    district: "Satara",
    referral: "",
  });

  useEffect(() => {
    try {
      const savedStage = window.localStorage.getItem(STAGE_KEY) as UserStage | null;
      if (savedStage && savedStage in STAGE_LABELS) {
        setStageState(savedStage);
      }
      const rawProfile = window.localStorage.getItem(PROFILE_KEY);
      if (rawProfile) {
        const parsed = JSON.parse(rawProfile) as Partial<StudentProfile>;
        setProfileState((prev) => ({
          name: parsed.name || prev.name,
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
