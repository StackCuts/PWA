"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { OrbitControls, type OrbitControlsProps } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export interface StageOrbitControlsProps
  extends Omit<OrbitControlsProps, "target"> {
  target?: [number, number, number];
}

export const StageOrbitControls = React.forwardRef<
  OrbitControlsImpl,
  StageOrbitControlsProps
>(function StageOrbitControls(
  {
    target,
    minDistance,
    maxDistance,
    zoomSpeed = 1.15,
    panSpeed = 0.85,
    enablePan: _ignoredLegacyPan,
    zoomToCursor = true,
    screenSpacePanning = true,
    makeDefault = true,
    ...rest
  },
  forwardedRef
) {
  void _ignoredLegacyPan;
  const localRef = useRef<OrbitControlsImpl | null>(null);

  const setRefs = useCallback(
    (node: OrbitControlsImpl | null) => {
      localRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef && "current" in forwardedRef) {
        (
          forwardedRef as React.MutableRefObject<OrbitControlsImpl | null>
        ).current = node;
      }
    },
    [forwardedRef]
  );

  const hasTarget = target !== undefined;
  const tx = target?.[0] ?? 0;
  const ty = target?.[1] ?? 0;
  const tz = target?.[2] ?? 0;

  useEffect(() => {
    if (!hasTarget || !localRef.current) return;
    localRef.current.target.set(tx, ty, tz);
    localRef.current.update();
    localRef.current.saveState();
  }, [hasTarget, tx, ty, tz]);

  const effectiveMinDistance =
    minDistance !== undefined ? Math.min(minDistance, 0.55) : 0.45;
  const effectiveMaxDistance =
    maxDistance !== undefined ? Math.max(maxDistance, 8.5) : 8.5;

  return (
    <OrbitControls
      ref={setRefs}
      makeDefault={makeDefault}
      zoomToCursor={zoomToCursor}
      screenSpacePanning={screenSpacePanning}
      enablePan
      zoomSpeed={zoomSpeed}
      panSpeed={panSpeed}
      minDistance={effectiveMinDistance}
      maxDistance={effectiveMaxDistance}
      {...rest}
    />
  );
});
