import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/site-config";

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="text-xs text-slate-500">
            Last Updated: {SITE_CONFIG.policyLastUpdated}
          </p>
        </div>
        <Card>
          <CardContent className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
            <p>
              <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.websiteUrl}) respects the
              privacy of students, parents, and educators. This Privacy Policy explains what minimal
              information we collect, how we use it, and how we protect it.
            </p>
            <h2 className="font-bold text-slate-900">1. Information Collected</h2>
            <p>
              When signing in or setting up your learning profile, we collect basic account details
              (name, email address, mobile number) along with learning preferences (district,
              preferred learning medium, chapter progress, and any ambassador/coupon code applied at
              checkout). Local learning progress is also stored securely in your device browser
              storage.
            </p>
            <h2 className="font-bold text-slate-900">2. Payments &amp; Security</h2>
            <p>
              All online payments are processed securely by RBI-authorized payment partners
              (Razorpay). We do not collect or store credit/debit card numbers, CVV codes, UPI
              PINs, or net-banking passwords on our servers.
            </p>
            <h2 className="font-bold text-slate-900">3. No Third-Party Ads or Data Sale</h2>
            <p>
              We do not display third-party advertisements and never sell or rent student or parent
              personal information to external marketers.
            </p>
            <h2 className="font-bold text-slate-900">4. Data Deletion &amp; Grievance Support</h2>
            <p>
              You may request access to, correction of, or deletion of your account data at any
              time by contacting us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-semibold text-blue-700 underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>{" "}
              or calling {SITE_CONFIG.supportPhoneDisplay} ({SITE_CONFIG.operatingAddress}).
            </p>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
