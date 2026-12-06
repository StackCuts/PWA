"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Box, RotateCcw, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export interface SampleConeStageProps {
  radius?: number;
  height?: number;
  compact?: boolean;
  showModeToggle?: boolean;
}

function ConeScene({
  radius,
  height,
  realLifeMode,
  controlsRef,
}: {
  radius: number;
  height: number;
  realLifeMode: boolean;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [radius, height, realLifeMode, invalidate]);

  // Scale down slightly so r=1..4.5, h=2..6 fits comfortably in view
  const r = radius * 0.42;
  const h = height * 0.42;

  const radiusLinePoints = useMemo<[number, number, number][]>(
    () => [
      [0, -h / 2, 0],
      [r, -h / 2, 0],
    ],
    [r, h]
  );

  const heightLinePoints = useMemo<[number, number, number][]>(
    () => [
      [0, -h / 2, 0],
      [0, h / 2, 0],
    ],
    [h]
  );

  const slantLinePoints = useMemo<[number, number, number][]>(
    () => [
      [r, -h / 2, 0],
      [0, h / 2, 0],
    ],
    [r, h]
  );

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 8, 6]} intensity={1.25} />
      <directionalLight position={[-4, 3, -5]} intensity={0.45} color="#93c5fd" />

      <group position={[0, 0.2, 0]}>
        {realLifeMode ? (
          /* Stylized Real-Life Traffic/Party Cone Placeholder */
          <group key="real-life-cone">
            <mesh position={[0, 0, 0]}>
              <coneGeometry args={[r, h, 48, 1]} />
              <meshStandardMaterial
                color="#f97316"
                transparent={false}
                opacity={1}
                roughness={0.4}
                metalness={0.05}
              />
            </mesh>
            <mesh position={[0, -h * 0.12, 0]}>
              <cylinderGeometry
                args={[r * 0.56, r * 0.72, h * 0.24, 48, 1, true]}
              />
              <meshStandardMaterial
                color="#f8fafc"
                roughness={0.25}
                metalness={0.1}
              />
            </mesh>
            <mesh position={[0, -h / 2 - 0.05, 0]}>
              <boxGeometry args={[r * 2.35, 0.1, r * 2.35]} />
              <meshStandardMaterial color="#ea580c" roughness={0.45} />
            </mesh>
          </group>
        ) : (
          /* Studio Math Geometry Mode */
          <group key="math-cone">
            <mesh position={[0, 0, 0]}>
              <coneGeometry args={[r, h, 48, 1]} />
              <meshStandardMaterial
                color="#2563eb"
                transparent
                opacity={0.72}
                roughness={0.22}
                metalness={0.12}
              />
            </mesh>
            <mesh position={[0, -h / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[Math.max(0.01, r - 0.03), r, 48]} />
              <meshBasicMaterial color="#1e3a8a" />
            </mesh>
          </group>
        )}

        {/* Color-coded Dimension Lines */}
        <Line points={radiusLinePoints} color="#f97316" lineWidth={3} />
        <Line points={heightLinePoints} color="#10b981" lineWidth={3} />
        <Line
          points={slantLinePoints}
          color="#1e293b"
          lineWidth={2}
          dashed
          dashSize={0.12}
          gapSize={0.08}
        />
      </group>

      <Grid
        position={[0, -h / 2 + 0.12, 0]}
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
        enablePan={false}
        minDistance={2.5}
        maxDistance={7.5}
        maxPolarAngle={Math.PI * 0.48}
      />
    </>
  );
}

export function SampleConeStage({
  radius = 3,
  height = 4,
  compact = false,
  showModeToggle = true,
}: SampleConeStageProps) {
  const { t } = useLanguage();
  const [realLifeMode, setRealLifeMode] = useState(false);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const slant = Math.sqrt(radius * radius + height * height).toFixed(1);

  const handleReset = () => {
    controlsRef.current?.reset();
  };

  return (
    <div
      className={`relative w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-100 via-blue-50/40 to-slate-100 select-none ${
        compact ? "h-64 sm:h-72" : "h-[46dvh] min-h-[280px] max-h-[420px]"
      }`}
    >
      {/* Top Stage Overlay Controls */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-2.5">
        {showModeToggle ? (
          <button
            type="button"
            onClick={() => setRealLifeMode((v) => !v)}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-xs backdrop-blur-sm transition hover:bg-white cursor-pointer"
          >
            {realLifeMode ? (
              <>
                <Box className="h-3.5 w-3.5 text-blue-700" />
                {t({
                  mr: "गणित मोड पहा",
                  semi: "Math Mode पहा",
                  en: "Switch to Math Mode",
                })}
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                {t({
                  mr: "खरे उदाहरण पहा",
                  semi: "Real-Life पहा",
                  en: "Real-Life View",
                })}
              </>
            )}
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset 3D camera"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/90 px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs backdrop-blur-sm hover:bg-white cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden xs:inline">Reset</span>
        </button>
      </div>

      {/* Devanagari-Safe Dimension HUD Legend */}
      <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 z-10 flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/95 px-2 py-0.5 text-[11px] font-bold text-white shadow-xs">
            {t({ mr: `त्रिज्या r=${radius}`, semi: `r = ${radius}`, en: `r = ${radius}` })}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2 py-0.5 text-[11px] font-bold text-white shadow-xs">
            {t({ mr: `उंची h=${height}`, semi: `h = ${height}`, en: `h = ${height}` })}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/90 px-2 py-0.5 text-[11px] font-bold text-white shadow-xs">
            {t({ mr: `तिरकस l=${slant}`, semi: `l = ${slant}`, en: `l = ${slant}` })}
          </span>
        </div>

        <span className="rounded-full bg-slate-900/70 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
          {t({
            mr: "बोटाने 360° फिरवा",
            semi: "360° Rotate",
            en: "Drag to Rotate",
          })}
        </span>
      </div>

      {/* Single Performance-Capped R3F Canvas */}
      <div className="h-full w-full min-w-0 touch-none">
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          style={{ width: "100%", height: "100%" }}
          camera={{ position: [3.2, 2.2, 3.6], fov: 42 }}
        >
          <ConeScene
            radius={radius}
            height={height}
            realLifeMode={realLifeMode}
            controlsRef={controlsRef}
          />
        </Canvas>
      </div>
    </div>
  );
}
