import { Mail, MapPin, Phone, Clock, Globe } from "lucide-react";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/site-config";

export default function ContactPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Contact Us — {SITE_CONFIG.brandName}
          </h1>
          <p className="text-sm text-slate-600">
            We are happy to assist students, parents, and teachers with subscriptions, payment
            confirmations, or technical support.
          </p>
        </div>

        <Card>
          <CardContent className="space-y-5 p-6 text-sm text-slate-700">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <Mail className="h-4 w-4 text-blue-700" />
                  Email Support
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="block font-bold text-slate-900 hover:text-blue-700 break-all"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
                <p className="text-xs text-slate-500">
                  For billing receipts, refunds, and general inquiries
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <Phone className="h-4 w-4 text-emerald-600" />
                  Phone &amp; WhatsApp
                </p>
                <a
                  href={SITE_CONFIG.supportPhoneHref}
                  className="block font-bold text-slate-900 hover:text-blue-700"
                >
                  {SITE_CONFIG.supportPhoneDisplay}
                </a>
                <p className="text-xs text-slate-500">
                  Call or WhatsApp for quick student &amp; parent assistance
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <Clock className="h-4 w-4 text-amber-600" />
                  Support Hours
                </p>
                <p className="font-semibold text-slate-900">{SITE_CONFIG.supportHours}</p>
                <p className="text-xs text-slate-500">
                  Typical email response time: within 24–48 business hours
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <MapPin className="h-4 w-4 text-rose-600" />
                  Operating Address
                </p>
                <p className="font-semibold text-slate-900">{SITE_CONFIG.legalEntity}</p>
                <p className="text-xs text-slate-600">{SITE_CONFIG.operatingAddress}</p>
              </div>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-xs leading-relaxed text-slate-700 flex items-start gap-2.5">
              <Globe className="h-4 w-4 shrink-0 text-blue-700 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Official Platform URL</p>
                <p>
                  {SITE_CONFIG.brandName} operates officially at{" "}
                  <a
                    href={SITE_CONFIG.websiteUrl}
                    className="font-semibold text-blue-700 underline underline-offset-2"
                  >
                    {SITE_CONFIG.websiteUrl}
                  </a>
                  . For payment-related queries, please include your registered email address and
                  Razorpay Payment ID / Order Reference.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
