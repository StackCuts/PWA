"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Box, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const handleDemoGoogleSignIn = () => {
    router.push("/onboarding");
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
              mr: "Ganit3D मध्ये स्वागत आहे",
              semi: "Ganit3D SSC मध्ये स्वागत आहे",
              en: "Welcome to Ganit3D SSC",
            })}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {t({
              mr: "पालकांच्या फोनवरील Google अकाउंटने १ क्लिकमध्ये लॉगिन करा. SMS OTP ची गरज नाही.",
              semi: "फोनमधील Google Account ने 1-Click मध्ये लॉगिन करा. कोणताही SMS OTP नाही.",
              en: "Sign in with 1 tap using the Google Account on this phone. No SMS OTP needed.",
            })}
          </p>

          <Button
            size="lg"
            variant="outline"
            onClick={handleDemoGoogleSignIn}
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
            Continue with Google
          </Button>

          <p className="mt-3 rounded-xl bg-blue-50 px-3 py-2 text-[11px] font-medium text-blue-800">
            <ShieldCheck className="mr-1 inline h-3.5 w-3.5" />
            {t({
              mr: "Skeleton डेमो मोड: हे बटण दाबल्यास Onboarding स्क्रीन उघडेल.",
              semi: "Phase 0 Skeleton Mode: क्लिक केल्यावर Onboarding सेटअप दिसेल.",
              en: "Phase 0 Skeleton Mode: Clicking proceeds to quick Onboarding.",
            })}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
