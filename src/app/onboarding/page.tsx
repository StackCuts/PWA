"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AppLanguage, useLanguage } from "@/lib/i18n";
import { useDemoState } from "@/lib/demo-state";
import { useAuth } from "@/lib/auth-context";

const DISTRICTS = [
  "Pune",
  "Satara",
  "Nashik",
  "Kolhapur",
  "Chh. Sambhajinagar",
  "Nagpur",
  "Solapur",
  "Ahmednagar",
  "Thane",
  "Sangli",
  "Amravati",
  "Other Maharashtra",
];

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

export default function OnboardingPage() {
  const router = useRouter();
  const { lang, setLang, t } = useLanguage();
  const { stage, setProfile, setStage } = useDemoState();
  const { user, authReady, hasProfile, isAdmin, saveProfile } = useAuth();
  const [nameInput, setNameInput] = useState<string | null>(null);
  const [phoneInput, setPhoneInput] = useState("");
  const [district, setDistrict] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Name is pre-filled from the Google account until the student edits it.
  const name = nameInput ?? user?.displayName ?? "";

  // Signed-in admin or student who already finished onboarding -> skip setup.
  useEffect(() => {
    if (authReady && user && (hasProfile === true || isAdmin) && !saving) {
      const next = getSafeNextPath();
      if (typeof window !== "undefined") {
        window.sessionStorage.removeItem("abhyas3d_post_login_next");
      }
      router.replace(next ?? "/home");
    }
  }, [authReady, user, hasProfile, isAdmin, saving, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim();
    const digits = phoneInput.replace(/\D/g, "");
    const normalizedPhone =
      digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;

    if (!finalName) return;
    if (normalizedPhone.length !== 10) {
      setSaveError(
        t({
          mr: "कृपया १० अंकी वैध मोबाईल नंबर टाका.",
          semi: "कृपया 10-digit Mobile Number टाका.",
          en: "Please enter a valid 10-digit mobile number.",
        }),
      );
      return;
    }

    if (user) {
      setSaving(true);
      setSaveError(null);
      try {
        await saveProfile({
          name: finalName,
          phone: normalizedPhone,
          district,
          referral: "",
          lang,
        });
      } catch {
        setSaving(false);
        setSaveError(
          t({
            mr: "प्रोफाइल सेव्ह होऊ शकले नाही. इंटरनेट तपासा व पुन्हा प्रयत्न करा.",
            semi: "Profile save होऊ शकले नाही. Internet check करा आणि पुन्हा try करा.",
            en: "Could not save your profile. Check your internet and try again.",
          }),
        );
        return;
      }
    }
    setProfile({ name: finalName, phone: normalizedPhone, district, referral: "" });
    if (stage !== "paid_pro") setStage("trial_new");
    const next = getSafeNextPath();
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem("abhyas3d_post_login_next");
    }
    router.push(next ?? "/home");
  };

  return (
    <div className="min-h-dvh flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-md">
        <CardContent className="p-6">
          <div className="mb-4 flex items-center gap-2 text-blue-700">
            <UserCheck className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {t({
                mr: "२० सेकंदांचा सेटअप",
                semi: "20-Second Setup",
                en: "20-Second Setup",
              })}
            </span>
          </div>

          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "तुमची माहिती भरा",
              semi: "स्टुडंट प्रोफाइल सेट करा",
              en: "Set up your Student Profile",
            })}
          </h1>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t({
                  mr: "विद्यार्थ्याचे पूर्ण नाव",
                  semi: "Student Name (विद्यार्थ्याचे नाव)",
                  en: "Student Full Name",
                })}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setNameInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                placeholder="e.g. Rahul Patil"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                {t({
                  mr: "पालकांच्या Google अकाउंटचे नाव असल्यास विद्यार्थ्याचे नाव लिहा.",
                  semi: "पालकांचे नाव दिसत असल्यास विद्यार्थ्याचे नाव लिहा.",
                  en: "If your parent's name appears, replace it with the student's name.",
                })}
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t({
                  mr: "मोबाईल / WhatsApp नंबर (१० अंक)",
                  semi: "Mobile / WhatsApp Number (10 Digits)",
                  en: "Mobile / WhatsApp Number",
                })}
              </label>
              <input
                type="tel"
                inputMode="numeric"
                required
                value={phoneInput}
                onChange={(e) => {
                  setPhoneInput(e.target.value);
                  setSaveError(null);
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                placeholder="e.g. 9876543210"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t({
                  mr: "जिल्हा (District)",
                  semi: "जिल्हा (District)",
                  en: "District",
                })}
              </label>
              <select
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              >
                <option value="" disabled>
                  {t({
                    mr: "तुमचा जिल्हा निवडा",
                    semi: "Select your District",
                    en: "Select your District",
                  })}
                </option>
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t({
                  mr: "शाळेचे माध्यम (Medium)",
                  semi: "अभ्यासाचे माध्यम (Medium)",
                  en: "Preferred Medium",
                })}
              </label>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "mr", label: "मराठी" },
                    { id: "semi", label: "Semi-Eng" },
                    { id: "en", label: "English" },
                  ] as { id: AppLanguage; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLang(opt.id)}
                    className={`rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                      lang === opt.id
                        ? "border-blue-700 bg-blue-50 text-blue-800"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {saveError && (
              <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-[11px] font-medium text-red-700">
                {saveError}
              </p>
            )}

            <Button type="submit" size="lg" variant="accent" className="w-full" disabled={saving}>
              {t({
                mr: "मोफत अभ्यास सुरू करा",
                semi: "Start Free Learning",
                en: "Start Free Learning",
              })}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
