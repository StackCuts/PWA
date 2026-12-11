import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/site-config";

export default function ShippingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Shipping &amp; Digital Delivery Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: {SITE_CONFIG.policyLastUpdated}
          </p>
        </div>
        <Card>
          <CardContent className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
            <p>
              <strong>{SITE_CONFIG.brandName}</strong> is a 100% digital Progressive Web App (PWA)
              and online educational service. We do <strong>not</strong> ship physical textbooks,
              DVDs, or courier packages, so there are <strong>₹0 shipping charges</strong>.
            </p>
            <h2 className="font-bold text-slate-900">1. Instant Online Activation</h2>
            <p>
              Once your payment is completed successfully on Razorpay, access to the purchased
              digital pass (interactive 3D chapters, trilingual audio guides, practice sets, and
              board PYQ vault) is activated digitally on your registered account immediately (typically
              within a few seconds).
            </p>
            <h2 className="font-bold text-slate-900">2. Delayed Activation Support</h2>
            <p>
              In rare cases of unstable mobile networks, if your account does not reflect Pro
              access within 15 minutes of payment, please reach out to{" "}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-semibold text-blue-700 underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>{" "}
              or{" "}
              <a
                href={SITE_CONFIG.supportPhoneHref}
                className="font-semibold text-blue-700 underline"
              >
                {SITE_CONFIG.supportPhoneDisplay}
              </a>{" "}
              with your Payment ID. Our team will verify and activate your digital access within
              24 hours.
            </p>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
