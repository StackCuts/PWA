import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <h1 className="text-2xl font-extrabold text-slate-900">
          About Ganit3D SSC &amp; Contact Us
        </h1>
        <Card>
          <CardContent className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
            <p>
              <strong>Ganit3D SSC</strong> is an educational technology initiative
              focused on helping Maharashtra State Board (SSC) Class 10th
              students visualize and master Mathematics using lightweight,
              offline-ready interactive 3D models in Marathi, Semi-English, and
              English.
            </p>
            <p>
              Our mission is to make conceptual STEM learning accessible across
              rural and semi-urban Maharashtra without requiring expensive
              hardware or continuous high-speed internet.
            </p>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-1 text-xs sm:text-sm">
              <p className="font-bold text-slate-900">Business &amp; Support Details</p>
              <p>Entity Name: Ganit3D SSC (Sole Proprietorship)</p>
              <p>Support Email: support@ganit3d.in (placeholder)</p>
              <p>Support Phone / WhatsApp: +91-90000-00000 (placeholder)</p>
              <p>Location: Maharashtra, India</p>
            </div>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
