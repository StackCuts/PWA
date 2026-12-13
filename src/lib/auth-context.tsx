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

const ADMIN_EMAILS = new Set(["imayur1588@outlook.com", "mayur.18@outlook.com"]);

function isClientAdminEmail(email?: string | null): boolean {
  return Boolean(email && ADMIN_EMAILS.has(email.trim().toLowerCase()));
}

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
  /** true when signed-in account has Admin privileges */
  isAdmin: boolean;
  signInWithGoogle: () => Promise<SignInResult>;
  signOut: () => Promise<void>;
  saveProfile: (input: ProfileInput) => Promise<void>;
  getIdToken: () => Promise<string | null>;
  refreshUserState: () => Promise<void>;
  registerPreSignOut: (fn: () => Promise<void>) => () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface UserDocData {
  name?: string;
  phone?: string;
  district?: string;
  referral?: string;
  role?: string;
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
  const [isAdmin, setIsAdmin] = useState(false);
  const preSignOutHooksRef = useRef<Set<() => Promise<void>>>(new Set());

  const registerPreSignOut = useCallback((fn: () => Promise<void>) => {
    preSignOutHooksRef.current.add(fn);
    return () => {
      preSignOutHooksRef.current.delete(fn);
    };
  }, []);

  /** Reads users/{uid} and mirrors server-owned state (role, profile, isPro) into app state. */
  const syncFromServer = useCallback(async (u: User): Promise<boolean | null> => {
    const adminByEmail = isClientAdminEmail(u.email);
    try {
      const snap = await getDoc(doc(getFirebaseDb(), "users", u.uid));
      const { setStage, setProfile } = demoRef.current;
      if (!snap.exists()) {
        if (adminByEmail) {
          setIsAdmin(true);
          setStage("paid_pro");
          setProfile({
            name: u.displayName || "Admin",
            phone: "",
            district: "Maharashtra",
            referral: "",
          });
          setHasProfile(true);
          void u
            .getIdToken()
            .then((token) =>
              fetch("/api/admin/bootstrap", {
                method: "POST",
                headers: { Authorization: `Bearer ${token}` },
              }),
            )
            .catch(() => {});
          return true;
        }
        setIsAdmin(false);
        setStage("trial_new");
        setHasProfile(false);
        return false;
      }
      const data = snap.data() as UserDocData;
      const adminUser = data.role === "admin" || adminByEmail;
      setIsAdmin(adminUser);
      setProfile({
        name: data.name ?? (adminUser ? u.displayName || "Admin" : ""),
        phone: data.phone ?? "",
        district: data.district || "Maharashtra",
        referral: data.referral ?? "",
      });
      if (adminUser || isProActive(data)) {
        setStage("paid_pro");
      } else {
        // Server truth: never allow stale/spoofed local paid_pro for signed-in users.
        setStage("trial_new");
      }
      if (adminByEmail && data.role !== "admin") {
        void u
          .getIdToken()
          .then((token) =>
            fetch("/api/admin/bootstrap", {
              method: "POST",
              headers: { Authorization: `Bearer ${token}` },
            }),
          )
          .catch(() => {});
      }
      setHasProfile(true);
      return true;
    } catch {
      // Offline / rules / transient error: keep local state, treat profile as unknown.
      if (adminByEmail) setIsAdmin(true);
      setHasProfile(null);
      return null;
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getFirebaseAuth(), (u) => {
      setUser(u);
      if (!u) {
        setHasProfile(null);
        setIsAdmin(false);
        if (demoRef.current.stage === "paid_pro") {
          demoRef.current.setStage("guest");
        }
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
    setIsAdmin(false);
    // Do not leave a previous student's Pro/profile on a shared device.
    demoRef.current.setStage("guest");
    demoRef.current.setProfile({ name: "", phone: "", district: "Maharashtra", referral: "" });
  }, []);

  const getIdToken = useCallback(async (): Promise<string | null> => {
    const u = getFirebaseAuth().currentUser;
    if (!u) return null;
    return u.getIdToken();
  }, []);

  const refreshUserState = useCallback(async () => {
    const u = getFirebaseAuth().currentUser;
    if (!u) return;
    await syncFromServer(u);
  }, [syncFromServer]);

  const saveProfile = useCallback(
    async (input: ProfileInput) => {
      const u = getFirebaseAuth().currentUser;
      if (!u) throw new Error("Not signed in");
      const ref = doc(getFirebaseDb(), "users", u.uid);
      const base = {
        name: input.name.trim().slice(0, 60),
        phone: (input.phone ?? "").trim().replace(/[^0-9+ -]/g, "").slice(0, 20),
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
      isAdmin,
      signInWithGoogle,
      signOut,
      saveProfile,
      getIdToken,
      refreshUserState,
      registerPreSignOut,
    }),
    [
      user,
      authReady,
      hasProfile,
      isAdmin,
      signInWithGoogle,
      signOut,
      saveProfile,
      getIdToken,
      refreshUserState,
      registerPreSignOut,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
