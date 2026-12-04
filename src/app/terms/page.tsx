import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Terms &amp; Conditions
        </h1>
        <Card>
          <CardContent className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
            <p>
              By accessing or installing the Ganit3D SSC Progressive Web App,
              you agree to the following terms of use:
            </p>
            <h2 className="font-bold text-slate-900">1. Personal Educational License</h2>
            <p>
              Each paid subscription grants non-transferable access for one
              student account on their family/personal device for the specified
              Maharashtra Class 10th SSC academic year.
            </p>
            <h2 className="font-bold text-slate-900">2. 7-Day Free Trial</h2>
            <p>
              New users receive a 7-day trial window to evaluate the 3D visuals,
              language options, and offline playback before choosing to upgrade.
            </p>
            <h2 className="font-bold text-slate-900">3. Content Ownership</h2>
            <p>
              All 3D visualizations, audio explanations, quizzes, and UI assets
              belong to Ganit3D SSC and may not be redistributed commercially.
            </p>
          </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
