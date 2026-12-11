import Link from "next/link";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/site-config";

export default function AboutPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <h1 className="text-2xl font-extrabold text-slate-900">
          About {SITE_CONFIG.brandName}
        </h1>
        <Card>
          <CardContent className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
            <p>
              <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.marathiBrandName}) is an
              educational technology platform built for Maharashtra State Board (SSC) Class 10th
              students. We transform abstract Mathematics and upcoming Science concepts into
              lightweight, offline-capable interactive 3D visualizations with clear audio explanations
              in Marathi, Semi-English, and English, alongside 5 years of solved SSC Board exam
              papers (PYQs).
            </p>
            <p>
              Our mission is to make high-clarity STEM learning affordable and accessible on
              everyday mobile devices across rural and urban Maharashtra without requiring expensive
              hardware or continuous high-speed internet.
            </p>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-1.5 text-xs sm:text-sm">
              <p className="font-bold text-slate-900">Business &amp; Support Details</p>
              <p>
                <strong>Brand / Entity:</strong> {SITE_CONFIG.legalEntity}
              </p>
              <p>
                <strong>Official Website:</strong>{" "}
                <a
                  href={SITE_CONFIG.websiteUrl}
                  className="text-blue-700 underline underline-offset-2"
                >
                  {SITE_CONFIG.websiteUrl}
                </a>
              </p>
              <p>
                <strong>Support Email:</strong>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="text-blue-700 underline underline-offset-2"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
              </p>
              <p>
                <strong>Support Phone / WhatsApp:</strong>{" "}
                <a
                  href={SITE_CONFIG.supportPhoneHref}
                  className="text-blue-700 underline underline-offset-2"
                >
                  {SITE_CONFIG.supportPhoneDisplay}
                </a>
              </p>
              <p>
                <strong>Operating Location:</strong> {SITE_CONFIG.operatingAddress}
              </p>
            </div>
            <p className="text-xs text-slate-500">
              Need help with access, billing, or technical issues? Visit our{" "}
              <Link href="/contact" className="font-semibold text-blue-700 underline">
                Contact Us
              </Link>{" "}
              page.
            </p>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
