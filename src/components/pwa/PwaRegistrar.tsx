"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface PwaContextValue {
  canInstall: boolean;
  isStandalone: boolean;
  isOnline: boolean;
  promptInstall: () => Promise<"accepted" | "dismissed" | "manual">;
  showManualGuide: boolean;
  setShowManualGuide: (v: boolean) => void;
}

const PwaContext = createContext<PwaContextValue | null>(null);

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [showManualGuide, setShowManualGuide] = useState(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;
    setIsStandalone(standalone);

    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);

    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => reg.update().catch(() => {}))
        .catch(() => {
          // Silent in dev/preview if sw.js is absent
        });
    }

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const promptInstall = async (): Promise<"accepted" | "dismissed" | "manual"> => {
    if (!deferredPrompt) {
      setShowManualGuide(true);
      return "manual";
    }
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    return outcome;
  };

  return (
    <PwaContext.Provider
      value={{
        canInstall: Boolean(deferredPrompt),
        isStandalone,
        isOnline,
        promptInstall,
        showManualGuide,
        setShowManualGuide,
      }}
    >
      {children}
      {showManualGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => setShowManualGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-slate-900">
              फोनवर ॲप इन्स्टॉल कसे करावे? / How to Install
            </h3>
            <ol className="mt-3 space-y-2 text-sm text-slate-600 list-decimal pl-5">
              <li>
                <strong>Android (Chrome):</strong> उजव्या कोपऱ्यातील{" "}
                <span className="font-semibold text-slate-900">⋮ (Menu)</span>{" "}
                दाबा आणि{" "}
                <span className="font-semibold text-blue-700">
                  &ldquo;Install app&rdquo; / &ldquo;Add to Home screen&rdquo;
                </span>{" "}
                निवडा.
              </li>
              <li>
                <strong>iPhone (Safari):</strong> Share आयकॉन दाबा आणि{" "}
                <span className="font-semibold text-blue-700">
                  &ldquo;Add to Home Screen&rdquo;
                </span>{" "}
                निवडा.
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowManualGuide(false)}
              className="mt-4 w-full rounded-xl bg-blue-700 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              समजले / Got it
            </button>
          </div>
        </div>
      )}
    </PwaContext.Provider>
  );
}

export function usePwaInstall() {
  const ctx = useContext(PwaContext);
  if (!ctx) {
    throw new Error("usePwaInstall must be used inside PwaProvider");
  }
  return ctx;
}
