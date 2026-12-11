import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/site-config";

export default function RefundPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: {SITE_CONFIG.policyLastUpdated}
          </p>
        </div>
        <Card>
          <CardContent className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
            <p>
              Because <strong>{SITE_CONFIG.brandName}</strong> provides{" "}
              <strong>Free Starter Access</strong> (Chapter 1 of Algebra &amp; Geometry plus March
              2022 SSC Board Papers with no time limit) to test device compatibility,
              Marathi/Semi-English/English audio, and 3D lessons before paying, digital course
              activations are non-refundable once the paid pass has been unlocked and accessed.
            </p>
            <h2 className="font-bold text-slate-900">1. No Auto-Renewal or Cancellation Needed</h2>
            <p>
              Our passes are one-time payments with <strong>zero auto-debit / auto-renewal</strong>.
              You will never be charged automatically after your academic period ends.
            </p>
            <h2 className="font-bold text-slate-900">
              2. Duplicate, Failed, or Unactivated Transactions
            </h2>
            <p>
              If money is debited from your UPI, card, or bank account due to a network error without
              activating your pass, or if you were accidentally charged twice, please email{" "}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-semibold text-blue-700 underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>{" "}
              or call/WhatsApp{" "}
              <a
                href={SITE_CONFIG.supportPhoneHref}
                className="font-semibold text-blue-700 underline"
              >
                {SITE_CONFIG.supportPhoneDisplay}
              </a>{" "}
              with your Razorpay Payment ID / Order reference.
            </p>
            <p>
              Verified duplicate or failed-activation charges are either activated promptly (if
              requested) or refunded in full within <strong>5–7 working days</strong> back to your
              original payment method.
            </p>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
