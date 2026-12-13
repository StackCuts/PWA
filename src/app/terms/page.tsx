import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/site-config";

export default function TermsPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-slate-900">Terms &amp; Conditions</h1>
          <p className="text-xs text-slate-500">
            Last Updated: {SITE_CONFIG.policyLastUpdated}
          </p>
        </div>
        <Card>
          <CardContent className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
            <p>
              By accessing, registering on, or installing the{" "}
              <strong>{SITE_CONFIG.brandName}</strong> Progressive Web App ({SITE_CONFIG.websiteUrl}),
              you agree to the following Terms &amp; Conditions:
            </p>
            <h2 className="font-bold text-slate-900">1. Personal Educational License</h2>
            <p>
              Each paid pass grants a personal, non-transferable license for one student account on
              their personal or family device for the validity period specified at checkout (such
              as the SSC 2027 Board Exam Pass valid till April 30, 2027, or a Full Academic Year
              Pass for the upcoming batch).
            </p>
            <h2 className="font-bold text-slate-900">2. Free Starter Access &amp; Transparent Pricing</h2>
            <p>
              New users can freely evaluate Chapter 1 of Algebra &amp; Geometry as well as the
              March 2022 SSC Board Papers with no expiry limit before purchasing a pass. All listed
              prices are in Indian Rupees (INR) with no hidden fees and no automatic recurring
              charges.
            </p>
            <h2 className="font-bold text-slate-900">3. Digital Service Delivery</h2>
            <p>
              {SITE_CONFIG.brandName} provides 100% digital educational content delivered
              immediately online within the app upon account activation. No physical goods are
              shipped.
            </p>
            <h2 className="font-bold text-slate-900">4. Content Ownership</h2>
            <p>
              All 3D visualizations, audio explanations, interactive practice modules, PYQ
              walkthroughs, and UI assets belong to {SITE_CONFIG.brandName} and may not be copied,
              scraped, or redistributed commercially.
            </p>
            <h2 className="font-bold text-slate-900">5. Governing Law &amp; Support</h2>
            <p>
              These terms are governed by the laws of India, with jurisdiction in Maharashtra,
              India. For questions, contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-semibold text-blue-700 underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>{" "}
              or {SITE_CONFIG.supportPhoneDisplay}.
            </p>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
