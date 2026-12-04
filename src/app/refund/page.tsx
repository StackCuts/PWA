import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";

export default function RefundPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Refund &amp; Cancellation Policy
        </h1>
        <Card>
          <CardContent className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
            <p>
              Because Ganit3D SSC provides a complete{" "}
              <strong>7-Day Free Trial</strong> to evaluate compatibility and
              content quality on your device before purchasing, digital course
              activations are generally non-refundable once unlocked.
            </p>
            <h2 className="font-bold text-slate-900">
              Duplicate or Failed Transactions
            </h2>
            <p>
              If money is debited from your UPI/bank account due to a network
              error without activating your subscription, or if you were charged
              twice, please contact support@ganit3d.in with your Payment ID /
              Order reference. Verified duplicate/failed charges are refunded
              within 5–7 business days to the original payment source.
            </p>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
