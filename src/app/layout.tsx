import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { DemoStateProvider } from "@/lib/demo-state";
import { AuthProvider } from "@/lib/auth-context";
import { ProgressProvider } from "@/lib/progress-store";
import { ProgressSyncProvider } from "@/lib/progress-sync";
import { PwaProvider } from "@/components/pwa/PwaRegistrar";

export const metadata: Metadata = {
  title: "Abhyas3D — Interactive 3D Learning PWA for Class 10th SSC",
  description:
    "Lightweight offline-capable 3D Learning app for Maharashtra State Board (SSC) Class 10th students in Marathi, Semi-English & English.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Abhyas3D",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E3A8A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr" className="h-full antialiased" suppressHydrationWarning>
      <body
        className="min-h-full bg-slate-50 text-slate-900 font-sans"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <DemoStateProvider>
            <AuthProvider>
              <ProgressProvider>
                <ProgressSyncProvider>
                  <PwaProvider>{children}</PwaProvider>
                </ProgressSyncProvider>
              </ProgressProvider>
            </AuthProvider>
          </DemoStateProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
