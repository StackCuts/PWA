"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AppLanguage, useLanguage } from "@/lib/i18n";
import { useDemoState } from "@/lib/demo-state";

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

export default function OnboardingPage() {
  const router = useRouter();
  const { lang, setLang, t } = useLanguage();
  const { setProfile, setStage } = useDemoState();
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [referral, setReferral] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile({ name, district, referral });
    setStage("trial_new");
    router.push("/home");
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
                  mr: "विद्यार्थ्याचे नाव",
                  semi: "Student Name (नाव)",
                  en: "Student Name",
                })}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                placeholder="e.g. Rahul Patil"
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

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t({
                  mr: "रेफरल / कूपन कोड (ऐच्छिक)",
                  semi: "Referral / Ambassador Code (Optional)",
                  en: "Referral / Ambassador Code (Optional)",
                })}
              </label>
              <input
                type="text"
                value={referral}
                onChange={(e) => setReferral(e.target.value.toUpperCase())}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm uppercase focus:border-blue-600 focus:outline-none"
                placeholder="e.g. DEMO100"
              />
            </div>

            <Button type="submit" size="lg" variant="accent" className="w-full">
              {t({
                mr: "७ दिवस मोफत ट्रायल सुरू करा",
                semi: "Start 7-Day Free Trial",
                en: "Start 7-Day Free Trial",
              })}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
