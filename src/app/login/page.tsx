"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Box, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";
import { useAuth } from "@/lib/auth-context";

function getSafeNextPath(): string | null {
  if (typeof window === "undefined") return null;
  const paramNext = new URLSearchParams(window.location.search).get("next");
  const storedNext = window.sessionStorage.getItem("abhyas3d_post_login_next");
  const candidate = (paramNext || storedNext || "").trim();
  if (
    candidate.startsWith("/") &&
    !candidate.startsWith("//") &&
    !candidate.startsWith("/login") &&
    !candidate.startsWith("/onboarding")
  ) {
    return candidate;
  }
  return null;
}

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const { user, authReady, hasProfile, signInWithGoogle } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Already signed in (e.g. opened /login again) -> go straight to the right place.
  useEffect(() => {
    if (authReady && user && !busy) {
      const next = getSafeNextPath();
      if (hasProfile === false) {
        if (next && typeof window !== "undefined") {
          window.sessionStorage.setItem("abhyas3d_post_login_next", next);
        }
        router.replace(next ? `/onboarding?next=${encodeURIComponent(next)}` : "/onboarding");
      } else {
        if (typeof window !== "undefined") {
          window.sessionStorage.removeItem("abhyas3d_post_login_next");
        }
        router.replace(next ?? "/home");
      }
    }
  }, [authReady, user, hasProfile, busy, router]);

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setError(null);
    const res = await signInWithGoogle();
    if (res.ok) {
      const next = getSafeNextPath();
      if (res.hasProfile === false) {
        if (next && typeof window !== "undefined") {
          window.sessionStorage.setItem("abhyas3d_post_login_next", next);
        }
        router.push(next ? `/onboarding?next=${encodeURIComponent(next)}` : "/onboarding");
      } else {
        if (typeof window !== "undefined") {
          window.sessionStorage.removeItem("abhyas3d_post_login_next");
        }
        router.push(next ?? "/home");
      }
      return;
    }
    setBusy(false);
    if (res.cancelled) return;
    if (res.code === "auth/popup-blocked") {
      setError(
        t({
          mr: "पॉपअप ब्लॉक झाला आहे. ब्राउझरमध्ये पॉपअप परवानगी द्या व पुन्हा प्रयत्न करा.",
          semi: "Popup block झाला आहे. Browser मध्ये popup allow करा आणि पुन्हा try करा.",
          en: "Popup was blocked. Allow popups for this site and try again.",
        }),
      );
    } else if (res.code === "auth/network-request-failed") {
      setError(
        t({
          mr: "इंटरनेट कनेक्शन तपासा व पुन्हा प्रयत्न करा.",
          semi: "Internet connection check करा आणि पुन्हा try करा.",
          en: "Check your internet connection and try again.",
        }),
      );
    } else if (res.code === "auth/unauthorized-domain") {
      setError("This domain is not authorized for sign-in yet (auth/unauthorized-domain).");
    } else {
      setError(
        t({
          mr: "लॉगिन अयशस्वी झाले. पुन्हा प्रयत्न करा.",
          semi: "Login fail झाले. पुन्हा try करा.",
          en: "Sign-in failed. Please try again.",
        }) + ` (${res.code})`,
      );
    }
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-slate-50 p-4">
      <div className="mb-6 flex w-full max-w-sm items-center justify-between">
        <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-slate-900">
          ← {t({ mr: "होम", semi: "Home", en: "Home" })}
        </Link>
        <LanguageSwitcher compact />
      </div>

      <Card className="w-full max-w-sm shadow-md">
        <CardContent className="p-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-900 to-blue-600 text-white shadow-sm">
            <Box className="h-7 w-7" />
          </div>

          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "अभ्यास 3D मध्ये स्वागत आहे",
              semi: "Abhyas3D मध्ये स्वागत आहे",
              en: "Welcome to Abhyas3D",
            })}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {t({
              mr: "फोनवरील Google अकाउंटने १ क्लिकमध्ये लॉगिन करा.",
              semi: "फोनमधील Google Account ने 1-Click मध्ये लॉगिन करा.",
              en: "Sign in with 1 tap using the Google Account on this phone.",
            })}
          </p>

          <Button
            size="lg"
            variant="outline"
            onClick={handleGoogleSignIn}
            disabled={busy}
            className="mt-6 w-full border-slate-300 bg-white font-bold text-slate-800 hover:bg-slate-50"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            {busy ? "Signing in…" : "Continue with Google"}
          </Button>

          {error && (
            <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-[11px] font-medium text-red-700">
              {error}
            </p>
          )}

          <p className="mt-3 rounded-xl bg-blue-50 px-3 py-2 text-[11px] font-medium text-blue-800">
            <ShieldCheck className="mr-1 inline h-3.5 w-3.5" />
            {t({
              mr: "सुरक्षित लॉगिन • प्रगती व पेमेंट सुरक्षित सेव्ह राहते",
              semi: "Secure 1-Tap Login • तुमची प्रगती सुरक्षित राहते",
              en: "Secure 1-Tap Login • Keeps your progress safely saved",
            })}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
