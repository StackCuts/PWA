"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useThree } from "@react-three/fiber";
import { OrbitControls, type OrbitControlsProps } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export type StageInteractionMode = "rotate" | "pan";

export interface StageOrbitControlsProps
  extends Omit<OrbitControlsProps, "target"> {
  target?: [number, number, number];
  interactionMode?: StageInteractionMode;
  autoPortraitFit?: boolean;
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
    panSpeed = 1.05,
    enablePan: _ignoredLegacyPan,
    zoomToCursor = true,
    screenSpacePanning = true,
    makeDefault = true,
    interactionMode,
    autoPortraitFit = true,
    ...rest
  },
  forwardedRef
) {
  void _ignoredLegacyPan;
  const localRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, scene, gl, size, invalidate } = useThree();
  const [domMode, setDomMode] = useState<StageInteractionMode>("rotate");
  const lastDistFactorRef = useRef(1);

  const activeMode: StageInteractionMode = interactionMode ?? domMode;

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

  // Sync with ancestor [data-stage-mode] set by StageViewportShell (bridges across R3F reconciler)
  useEffect(() => {
    const dom = gl.domElement;
    const host = dom?.closest("[data-stage-mode]") as HTMLElement | null;
    if (!host) return;
    const read = () => {
      const m = host.getAttribute("data-stage-mode");
      setDomMode(m === "pan" ? "pan" : "rotate");
    };
    read();
    const obs = new MutationObserver(read);
    obs.observe(host, {
      attributes: true,
      attributeFilter: ["data-stage-mode"],
    });
    return () => obs.disconnect();
  }, [gl]);

  const effectiveMinDistance =
    minDistance !== undefined ? Math.min(minDistance, 0.55) : 0.45;
  const effectiveMaxDistance =
    maxDistance !== undefined ? Math.max(maxDistance, 12) : 12;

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

  // Adjust camera radius smoothly when toggling portrait Full View on mobile (< 0.92 aspect)
  const rawAspect = size.width / Math.max(1, size.height);
  const portraitDistFactor = autoPortraitFit
    ? rawAspect < 0.92
      ? Number((0.96 / Math.max(0.4, rawAspect)).toFixed(2))
      : 1
    : 1;

  useEffect(() => {
    const controls = localRef.current;
    if (!controls) return;
    const prev = lastDistFactorRef.current;
    if (prev === portraitDistFactor) return;
    const ratio = portraitDistFactor / prev;
    const cam = controls.object;
    const offset = cam.position.clone().sub(controls.target).multiplyScalar(ratio);
    cam.position.copy(controls.target).add(offset);
    lastDistFactorRef.current = portraitDistFactor;
    controls.update();
    invalidate();
  }, [portraitDistFactor, invalidate]);

  const mouseButtons = useMemo(
    () =>
      activeMode === "pan"
        ? {
            LEFT: THREE.MOUSE.PAN,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.ROTATE,
          }
        : {
            LEFT: THREE.MOUSE.ROTATE,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.PAN,
          },
    [activeMode]
  );

  const touches = useMemo(
    () =>
      activeMode === "pan"
        ? {
            ONE: THREE.TOUCH.PAN,
            TWO: THREE.TOUCH.DOLLY_PAN,
          }
        : {
            ONE: THREE.TOUCH.ROTATE,
            TWO: THREE.TOUCH.DOLLY_PAN,
          },
    [activeMode]
  );

  useEffect(() => {
    const controls = localRef.current;
    if (!controls) return;
    controls.mouseButtons = mouseButtons;
    controls.touches = touches;
  }, [mouseButtons, touches]);

  // Double-click center+focus AND trackpad/wheel horizontal + vertical panning
  useEffect(() => {
    const dom = gl.domElement;
    if (!dom) return;

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const plane = new THREE.Plane();
    const camDir = new THREE.Vector3();
    const rightVec = new THREE.Vector3();
    const upVec = new THREE.Vector3();
    const offsetVec = new THREE.Vector3();
    const focusPt = new THREE.Vector3();

    const onDblClick = (e: MouseEvent) => {
      const controls = localRef.current;
      if (!controls) return;
      const rect = dom.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(scene.children, true);
      const validHit = hits.find((h) => {
        const obj = h.object as THREE.Mesh;
        if (!obj.visible) return false;
        const mat = obj.material as THREE.Material | undefined;
        if (mat && mat.type === "ShaderMaterial") return false;
        return true;
      });

      if (validHit) {
        focusPt.copy(validHit.point);
      } else {
        camera.getWorldDirection(camDir);
        plane.setFromNormalAndCoplanarPoint(camDir, controls.target);
        if (!raycaster.ray.intersectPlane(plane, focusPt)) return;
      }

      offsetVec.copy(camera.position).sub(controls.target);
      const currDist = offsetVec.length();
      const nextDist = Math.max(effectiveMinDistance, currDist * 0.72);
      offsetVec.normalize().multiplyScalar(nextDist);

      controls.target.copy(focusPt);
      camera.position.copy(focusPt).add(offsetVec);
      controls.update();
      invalidate();
    };

    const onWheelCapture = (e: WheelEvent) => {
      const controls = localRef.current;
      if (!controls) return;

      // Trackpad pinch-to-zoom arrives with ctrlKey=true -> let OrbitControls zoom at cursor
      const isPinchZoom = e.ctrlKey || e.metaKey;
      const isHorizontalSwipe =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0;
      const hostMode =
        interactionMode ??
        (dom.closest("[data-stage-mode]")?.getAttribute("data-stage-mode") ===
        "pan"
          ? "pan"
          : "rotate");

      // In Move/Pan mode: non-pinch 2-finger vertical AND horizontal scroll BOTH pan!
      // In Rotate mode: Shift+Wheel or horizontal swipe pans; vertical wheel zooms at cursor.
      const shouldPan =
        (hostMode === "pan" && !isPinchZoom) ||
        e.shiftKey ||
        isHorizontalSwipe;

      if (!shouldPan) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      if (camera instanceof THREE.PerspectiveCamera) {
        const dist = camera.position.distanceTo(controls.target);
        const factor =
          (2 * dist * Math.tan((camera.fov * Math.PI) / 360)) /
          Math.max(1, dom.clientHeight);
        rightVec.setFromMatrixColumn(camera.matrix, 0);
        upVec.setFromMatrixColumn(camera.matrix, 1);

        const moveX = e.deltaX * factor * 0.28;
        const moveY = e.deltaY * factor * 0.28;

        controls.target
          .addScaledVector(rightVec, moveX)
          .addScaledVector(upVec, -moveY);
        camera.position
          .addScaledVector(rightVec, moveX)
          .addScaledVector(upVec, -moveY);
        controls.update();
        invalidate();
      }
    };

    dom.addEventListener("dblclick", onDblClick);
    dom.addEventListener("wheel", onWheelCapture, {
      capture: true,
      passive: false,
    });
    return () => {
      dom.removeEventListener("dblclick", onDblClick);
      dom.removeEventListener("wheel", onWheelCapture, { capture: true });
    };
  }, [gl, camera, scene, invalidate, effectiveMinDistance, interactionMode]);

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
      mouseButtons={mouseButtons}
      touches={touches}
      {...rest}
    />
  );
});
