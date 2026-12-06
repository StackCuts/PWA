"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw, Scissors } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export interface MensurationFrustumStageProps {
  r1: number;
  r2: number;
  h: number;
  sliceCone: boolean;
  onToggleSlice?: () => void;
}

function DimPill({
  text,
  bgColor = "#0f172a",
  position,
}: {
  text: string;
  bgColor?: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 160;
    canvas.height = 68;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(6, 6, 148, 56, 20);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 28px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 80, 35);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.56, 0.24, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function FrustumScene({
  r1,
  r2,
  h,
  sliceCone,
  controlsRef,
}: {
  r1: number;
  r2: number;
  h: number;
  sliceCone: boolean;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [r1, r2, h, sliceCone, invalidate]);

  // Scale sliders smoothly inside canvas
  const scale = 0.055;
  const rad1 = Math.max(0.45, Math.min(1.15, r1 * scale));
  const rad2 = Math.max(0.22, Math.min(rad1 - 0.14, r2 * scale));
  const heightW = Math.max(0.55, Math.min(1.35, h * 0.048));
  const baseY = -0.88;

  // Height of cut-off small top cone by similar triangles
  const coneTopH = Math.min(0.85, (heightW * rad2) / Math.max(0.15, rad1 - rad2));
  const sliceGap = sliceCone ? 0.26 : 0;

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 7, 6]} intensity={1.15} />
      <directionalLight position={[-4, 2, -4]} intensity={0.45} color="#93c5fd" />

      {/* Lower Frustum Body */}
      <group position={[0, baseY + heightW / 2, 0]}>
        <mesh>
          <cylinderGeometry args={[rad2, rad1, heightW, 40]} />
          <meshStandardMaterial
            color="#f97316"
            transparent
            opacity={0.78}
            roughness={0.28}
          />
        </mesh>

        {/* Internal right triangle showing h, (r1-r2) and slant height l */}
        <Line
          points={[
            [0, heightW / 2, 0],
            [rad2, heightW / 2, 0],
            [rad1, -heightW / 2, 0],
            [0, -heightW / 2, 0],
            [0, heightW / 2, 0],
          ]}
          color="#0f172a"
          lineWidth={2.5}
        />
        <Line
          points={[
            [rad2, heightW / 2, 0],
            [rad2, -heightW / 2, 0],
          ]}
          color="#10b981"
          lineWidth={3}
          dashed
          dashScale={12}
          dashSize={0.5}
          gapSize={0.3}
        />

        {/* Radius & Height sprites */}
        <DimPill text={`r1=${r1}`} bgColor="#c2410c" position={[rad1 * 0.52, -heightW / 2 - 0.16, 0.15]} />
        <DimPill text={`r2=${r2}`} bgColor="#2563eb" position={[-rad2 * 0.65, heightW / 2 + 0.14, 0.15]} />
        <DimPill text={`h=${h}`} bgColor="#059669" position={[-0.36, 0, 0.15]} />
        <DimPill
          text={`l=${Math.hypot(h, r1 - r2).toFixed(1)}`}
          bgColor="#7c3aed"
          position={[(rad1 + rad2) * 0.5 + 0.34, 0.05, 0.15]}
        />
      </group>

      {/* Cut-off Small Top Cone (animated/offset when Slice Cone is ON) */}
      {sliceCone && (
        <group position={[0, baseY + heightW + sliceGap + coneTopH / 2, 0]}>
          <mesh>
            <coneGeometry args={[rad2, coneTopH, 36]} />
            <meshStandardMaterial
              color="#64748b"
              transparent
              opacity={0.38}
              roughness={0.35}
            />
          </mesh>
          <DimPill text="Cut Cone" bgColor="#334155" position={[rad2 + 0.36, 0, 0]} />
        </group>
      )}

      <Grid
        position={[0, baseY - 0.02, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellThickness={0.6}
        cellColor="#cbd5e1"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#94a3b8"
        fadeDistance={10}
      />

      <StageOrbitControls
        ref={controlsRef}
        target={[0, sliceCone ? 0.18 : -0.1, 0]}
        enablePan={false}
        minDistance={2.8}
        maxDistance={7.5}
        maxPolarAngle={Math.PI * 0.55}
      />
    </>
  );
}

export function MensurationFrustumStage({
  r1,
  r2,
  h,
  sliceCone,
  onToggleSlice,
}: MensurationFrustumStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [resetting, setResetting] = useState(false);

  const handleReset = () => {
    controlsRef.current?.reset();
    setResetting((v) => !v);
  };

  const pi = 3.14;
  const l = Math.hypot(h, r1 - r2);
  const csa = pi * l * (r1 + r2);
  const vol = (pi * h * (r1 * r1 + r2 * r2 + r1 * r2)) / 3;
  const litres = vol / 1000;

  return (
    <div className="relative h-[38dvh] min-h-[250px] max-h-[345px] w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-amber-50/40 via-slate-50 to-slate-100 select-none">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-2.5">
        <span className="rounded-full border border-orange-200 bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-orange-950 shadow-xs">
          l = {l.toFixed(1)} cm • r₁={r1}, r₂={r2}
        </span>

        <div className="flex items-center gap-1.5">
          {onToggleSlice && (
            <button
              type="button"
              onClick={onToggleSlice}
              className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs hover:bg-blue-700 cursor-pointer"
            >
              <Scissors className="h-3 w-3" />
              <span>
                {sliceCone
                  ? t({ mr: "एकत्र करा", semi: "Join Cone", en: "Join" })
                  : t({ mr: "शंकू कापा", semi: "Slice Cone", en: "Slice Cone" })}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset 3D view"
            data-reset={resetting}
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-xs backdrop-blur-sm hover:bg-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 z-10 flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-1">
          <span className="rounded-full bg-emerald-600/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            CSA = {csa.toFixed(0)} cm²
          </span>
          <span className="rounded-full bg-blue-700/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            V = {vol.toFixed(0)} cm³ ({litres.toFixed(2)} L)
          </span>
        </div>

        <span className="rounded-full bg-slate-900/70 px-2 py-0.5 text-[10px] font-medium text-white">
          360° Rotate
        </span>
      </div>

      <div className="h-full w-full min-w-0 touch-none">
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          style={{ width: "100%", height: "100%" }}
          camera={{ position: [1.5, 1.1, 3.7], fov: 42 }}
        >
          <FrustumScene
            r1={r1}
            r2={r2}
            h={h}
            sliceCone={sliceCone}
            controlsRef={controlsRef}
          />
        </Canvas>
      </div>
    </div>
  );
}
