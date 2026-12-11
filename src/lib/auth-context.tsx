"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { getFirebaseAuth, getFirebaseDb } from "@/lib/firebase";
import { useDemoState, type StudentProfile } from "@/lib/demo-state";

export type SignInResult =
  | { ok: true; hasProfile: boolean | null }
  | { ok: false; code: string; cancelled: boolean };

export interface ProfileInput extends StudentProfile {
  lang: "mr" | "semi" | "en";
}

interface AuthContextValue {
  /** Firebase user (null = guest / signed out) */
  user: User | null;
  /** false until Firebase has reported the initial auth state */
  authReady: boolean;
  /** true/false once known, null = unknown (signed out, or Firestore unreachable/offline) */
  hasProfile: boolean | null;
  signInWithGoogle: () => Promise<SignInResult>;
  signOut: () => Promise<void>;
  saveProfile: (input: ProfileInput) => Promise<void>;
  registerPreSignOut: (fn: () => Promise<void>) => () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface UserDocData {
  name?: string;
  district?: string;
  referral?: string;
  isPro?: boolean;
  validUntil?: { toMillis?: () => number };
}

function isProActive(data: UserDocData): boolean {
  if (data.isPro !== true) return false;
  const until = data.validUntil?.toMillis?.();
  return until === undefined || until > Date.now();
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const demo = useDemoState();
  const demoRef = useRef(demo);
  useEffect(() => {
    demoRef.current = demo;
  });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [hasProfile, setHasProfile] = useState<boolean | null>(null);
  const preSignOutHooksRef = useRef<Set<() => Promise<void>>>(new Set());

  const registerPreSignOut = useCallback((fn: () => Promise<void>) => {
    preSignOutHooksRef.current.add(fn);
    return () => {
      preSignOutHooksRef.current.delete(fn);
    };
  }, []);

  /** Reads users/{uid} and mirrors server-owned state (profile + isPro) into the local app state. */
  const syncFromServer = useCallback(async (u: User): Promise<boolean | null> => {
    try {
      const snap = await getDoc(doc(getFirebaseDb(), "users", u.uid));
      const { stage, setStage, setProfile } = demoRef.current;
      if (!snap.exists()) {
        setHasProfile(false);
        return false;
      }
      const data = snap.data() as UserDocData;
      setProfile({
        name: data.name ?? "",
        district: data.district || "Maharashtra",
        referral: data.referral ?? "",
      });
      if (isProActive(data)) {
        setStage("paid_pro");
      } else if (stage === "guest") {
        setStage("trial_new");
      }
      // NOTE (Phase 3C): once real Razorpay payments are wired, a signed-in user whose
      // server doc is NOT pro must be downgraded here. Until then the demo checkout still
      // sets paid_pro locally, so we deliberately never downgrade.
      setHasProfile(true);
      return true;
    } catch {
      // Offline / rules / transient error: keep local state, treat profile as unknown.
      setHasProfile(null);
      return null;
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getFirebaseAuth(), (u) => {
      setUser(u);
      if (!u) {
        setHasProfile(null);
        setAuthReady(true);
        return;
      }
      void syncFromServer(u).finally(() => setAuthReady(true));
    });
    return unsubscribe;
  }, [syncFromServer]);

  const signInWithGoogle = useCallback(async (): Promise<SignInResult> => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const cred = await signInWithPopup(getFirebaseAuth(), provider);
      const profileExists = await syncFromServer(cred.user);
      return { ok: true, hasProfile: profileExists };
    } catch (err) {
      const code = (err as { code?: string })?.code ?? "auth/unknown";
      return {
        ok: false,
        code,
        cancelled:
          code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request",
      };
    }
  }, [syncFromServer]);

  const signOut = useCallback(async () => {
    for (const hook of preSignOutHooksRef.current) {
      try {
        await hook();
      } catch {
        // Don't block sign-out if flush fails (e.g. offline)
      }
    }
    await firebaseSignOut(getFirebaseAuth());
    setHasProfile(null);
    // Do not leave a previous student's Pro/profile on a shared device.
    demoRef.current.setStage("guest");
    demoRef.current.setProfile({ name: "", district: "Maharashtra", referral: "" });
  }, []);

  const saveProfile = useCallback(
    async (input: ProfileInput) => {
      const u = getFirebaseAuth().currentUser;
      if (!u) throw new Error("Not signed in");
      const ref = doc(getFirebaseDb(), "users", u.uid);
      const base = {
        name: input.name.trim().slice(0, 60),
        district: input.district,
        referral: input.referral.trim().toUpperCase().slice(0, 20),
        lang: input.lang,
        updatedAt: serverTimestamp(),
      };
      if (hasProfile) {
        await updateDoc(ref, base);
      } else {
        await setDoc(ref, {
          ...base,
          ...(u.email ? { email: u.email } : {}),
          ...(u.photoURL && u.photoURL.length <= 500 ? { photoURL: u.photoURL } : {}),
          createdAt: serverTimestamp(),
        });
        setHasProfile(true);
      }
    },
    [hasProfile],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      authReady,
      hasProfile,
      signInWithGoogle,
      signOut,
      saveProfile,
      registerPreSignOut,
    }),
    [user, authReady, hasProfile, signInWithGoogle, signOut, saveProfile, registerPreSignOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
