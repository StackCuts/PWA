"use client";

import React, { useEffect, useState } from "react";
import { Hand, Maximize2, Minimize2, RotateCcw } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { StageInteractionMode } from "@/components/three/StageOrbitControls";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export interface StageViewportShellProps {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  className?: string;
  inlineHeightClass?: string;
  hudTopLeft?: React.ReactNode;
  hudBottom?: React.ReactNode;
  extraTopRight?: React.ReactNode;
  onReset?: () => void;
  children: React.ReactNode;
}

export function StageViewportShell({
  controlsRef,
  className = "border-slate-200 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900",
  inlineHeightClass = "h-[320px] sm:h-[400px]",
  hudTopLeft,
  hudBottom,
  extraTopRight,
  onReset,
  children,
}: StageViewportShellProps) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [interactionMode, setInteractionMode] =
    useState<StageInteractionMode>("rotate");

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  const handleReset = () => {
    controlsRef.current?.reset();
    setInteractionMode("rotate");
    onReset?.();
  };

  return (
    <>
      {expanded && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs"
          onClick={() => setExpanded(false)}
          aria-hidden="true"
        />
      )}

      <div
        data-stage-mode={interactionMode}
        className={cn(
          "w-full min-w-0 overflow-hidden border shadow-inner select-none",
          className,
          expanded
            ? "fixed inset-2 sm:inset-5 z-[60] h-auto w-auto rounded-3xl shadow-2xl"
            : cn("relative rounded-2xl", inlineHeightClass)
        )}
      >
        <div className="h-full w-full min-w-0 touch-none">{children}</div>

        {/* Top Bar: Left HUD + Right Unified Controls (Move / Extra / Full View / Reset) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-2 p-2.5">
          <div className="min-w-0 max-w-[calc(100%-144px)] sm:max-w-[calc(100%-230px)]">
            {hudTopLeft}
          </div>

          <div className="pointer-events-auto flex shrink-0 items-center gap-1.5">
            {extraTopRight}

            <button
              type="button"
              onClick={() =>
                setInteractionMode((m) => (m === "rotate" ? "pan" : "rotate"))
              }
              aria-label={
                interactionMode === "pan"
                  ? "Switch drag to rotate mode"
                  : "Switch drag to move and pan mode"
              }
              aria-pressed={interactionMode === "pan"}
              title={
                interactionMode === "pan"
                  ? "Move/Pan active (Drag or 2-finger scroll in all directions)"
                  : "Move/Pan tool (or double-click any spot to center)"
              }
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-xs transition cursor-pointer",
                interactionMode === "pan"
                  ? "bg-indigo-600 text-white ring-2 ring-indigo-300"
                  : "border border-slate-200/80 bg-white/95 text-slate-800 hover:bg-white"
              )}
            >
              <Hand className="h-3 w-3" />
              <span className="hidden sm:inline">
                {interactionMode === "pan"
                  ? t({ mr: "सरकवा ✓", semi: "Move ✓", en: "Move ✓" })
                  : t({ mr: "सरकवा", semi: "Move", en: "Move" })}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? "Shrink 3D canvas" : "Expand 3D canvas"}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-800 shadow-xs hover:bg-white cursor-pointer"
            >
              {expanded ? (
                <Minimize2 className="h-3 w-3" />
              ) : (
                <Maximize2 className="h-3 w-3" />
              )}
              <span className="hidden sm:inline">
                {expanded
                  ? t({ mr: "लहान करा", semi: "Exit Full", en: "Exit Full" })
                  : t({ mr: "मोठी स्क्रीन", semi: "Full View", en: "Full View" })}
              </span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset 3D view"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-800 shadow-xs hover:bg-white cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              {t({ mr: "रीसेट", semi: "Reset", en: "Reset" })}
            </button>
          </div>
        </div>

        {/* Optional Bottom HUD (for Trig / Mensuration live formulas) */}
        {hudBottom && (
          <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 z-20 flex flex-wrap items-center justify-between gap-1.5">
            {hudBottom}
          </div>
        )}
      </div>
    </>
  );
}
