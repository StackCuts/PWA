import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Privacy Policy
        </h1>
        <Card>
          <CardContent className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
            <p>
              Ganit3D SSC respects the privacy of students and parents. This
              policy explains what minimal information we collect and how we
              protect it.
            </p>
            <h2 className="font-bold text-slate-900">1. Information Collected</h2>
            <p>
              When signing in with Google, we collect basic account details
              (name, email address) along with onboarding preferences (district,
              preferred learning medium, and optional referral code).
            </p>
            <h2 className="font-bold text-slate-900">2. Payments &amp; Security</h2>
            <p>
              All online payments are processed securely by RBI-authorized
              payment partners (Razorpay / Cashfree). We do not store card
              numbers, UPI PINs, or banking passwords on our servers.
            </p>
            <h2 className="font-bold text-slate-900">3. No Third-Party Ads</h2>
            <p>
              We do not show third-party advertisements or sell student data to
              external marketers.
            </p>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
