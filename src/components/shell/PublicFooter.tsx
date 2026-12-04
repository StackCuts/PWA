"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export function PublicFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-white py-8 text-sm text-slate-600">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-bold text-slate-900">Ganit3D SSC</p>
            <p className="mt-1 text-xs text-slate-500">
              {t({
                mr: "महाराष्ट्र राज्य माध्यमिक परीक्षा (SSC) इयत्ता १० वी गणित 3D लर्निंग अ‍ॅप.",
                semi: "Maharashtra SSC Class 10th साठी Interactive 3D Maths Learning App.",
                en: "Interactive 3D Maths Learning App for Maharashtra Class 10th SSC.",
              })}
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
            <Link href="/about" className="hover:text-blue-700">
              About &amp; Contact
            </Link>
            <Link href="/pricing" className="hover:text-blue-700">
              Pricing
            </Link>
            <Link href="/privacy" className="hover:text-blue-700">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-blue-700">
              Terms
            </Link>
            <Link href="/refund" className="hover:text-blue-700">
              Refund Policy
            </Link>
          </nav>
        </div>
        <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-400">
          © {new Date().getFullYear()} Ganit3D SSC • Built for Maharashtra Students
        </p>
      </div>
    </footer>
  );
}
