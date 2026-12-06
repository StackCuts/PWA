"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw } from "lucide-react";
import type { SolidShapeId } from "@/data/chapters/mensuration";
import { type LocalizedText, useLanguage } from "@/lib/i18n";

export interface MensurationSolidsStageProps {
  shape: SolidShapeId;
  radius: number;
  height: number;
}

function DimSprite({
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
    canvas.width = 176;
    canvas.height = 72;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(6, 8, 164, 56, 22);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 28px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 88, 37);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.62, 0.25, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function SolidScene({
  shape,
  radius,
  height,
  controlsRef,
}: {
  shape: SolidShapeId;
  radius: number;
  height: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [shape, radius, height, invalidate]);

  // Normalize sliders (radius: 2..10 -> ~0.4..1.05, height: 3..15 -> ~0.6..1.75)
  const r = 0.3 + (radius / 10) * 0.65;
  const h = 0.45 + (height / 15) * 1.15;
  const baseY = -0.82;

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 7, 6]} intensity={1.15} />
      <directionalLight position={[-4, 2, -4]} intensity={0.45} color="#93c5fd" />

      {shape === "cone" && (
        <group position={[0, baseY + h / 2, 0]}>
          <mesh>
            <coneGeometry args={[r, h, 36]} />
            <meshStandardMaterial
              color="#3b82f6"
              transparent
              opacity={0.78}
              roughness={0.25}
            />
          </mesh>
          <Line
            points={[
              [0, -h / 2, 0],
              [0, h / 2, 0],
              [r, -h / 2, 0],
              [0, -h / 2, 0],
            ]}
            color="#f59e0b"
            lineWidth={3}
          />
          <DimSprite text={`r=${radius}`} bgColor="#ea580c" position={[r * 0.55, -h / 2 - 0.16, 0.15]} />
          <DimSprite text={`h=${height}`} bgColor="#059669" position={[-0.4, 0, 0.15]} />
        </group>
      )}

      {shape === "cylinder" && (
        <group position={[0, baseY + h / 2, 0]}>
          <mesh>
            <cylinderGeometry args={[r, r, h, 36]} />
            <meshStandardMaterial
              color="#0284c7"
              transparent
              opacity={0.76}
              roughness={0.25}
            />
          </mesh>
          <Line
            points={[
              [0, h / 2 + 0.01, 0],
              [r, h / 2 + 0.01, 0],
            ]}
            color="#f97316"
            lineWidth={3}
          />
          <DimSprite text={`r=${radius}`} bgColor="#ea580c" position={[r * 0.55, h / 2 + 0.22, 0.1]} />
          <DimSprite text={`h=${height}`} bgColor="#059669" position={[r + 0.36, 0, 0]} />
        </group>
      )}

      {shape === "sphere" && (
        <group position={[0, baseY + r + 0.12, 0]}>
          <mesh>
            <sphereGeometry args={[r * 1.05, 32, 24]} />
            <meshStandardMaterial
              color="#7c3aed"
              transparent
              opacity={0.82}
              roughness={0.22}
            />
          </mesh>
          <Line
            points={[
              [0, 0, r * 1.06],
              [r * 1.05, 0, r * 1.06],
            ]}
            color="#f59e0b"
            lineWidth={3}
          />
          <DimSprite text={`r=${radius}`} bgColor="#ea580c" position={[r * 0.65, 0.24, r * 0.7]} />
        </group>
      )}

      {shape === "hemisphere" && (
        <group position={[0, baseY + 0.05, 0]}>
          <mesh>
            <sphereGeometry args={[r * 1.05, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#059669"
              transparent
              opacity={0.84}
              roughness={0.25}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Base circular disc */}
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[r * 1.05, 32]} />
            <meshStandardMaterial color="#10b981" transparent opacity={0.55} />
          </mesh>
          <DimSprite text={`r=${radius}`} bgColor="#ea580c" position={[r * 0.65, 0.12, r * 0.6]} />
        </group>
      )}

      {shape === "cuboid" && (
        <group position={[0, baseY + h / 2, 0]}>
          <mesh>
            <boxGeometry args={[r * 1.8, h, r * 1.25]} />
            <meshStandardMaterial
              color="#2563eb"
              transparent
              opacity={0.76}
              roughness={0.28}
            />
          </mesh>
          <DimSprite text={`l=${radius * 2}`} bgColor="#1d4ed8" position={[0, -h / 2 - 0.16, r * 0.65]} />
          <DimSprite text={`h=${height}`} bgColor="#059669" position={[r * 0.95 + 0.34, 0, 0]} />
        </group>
      )}

      {shape === "cube" && (
        <group position={[0, baseY + r * 0.85, 0]}>
          <mesh>
            <boxGeometry args={[r * 1.65, r * 1.65, r * 1.65]} />
            <meshStandardMaterial
              color="#0d9488"
              transparent
              opacity={0.8}
              roughness={0.25}
            />
          </mesh>
          <DimSprite text={`l=${radius}`} bgColor="#0f766e" position={[0, r * 0.95, r * 0.7]} />
        </group>
      )}

      {shape === "tent" && (
        <group position={[0, baseY, 0]}>
          {/* Cylinder bottom */}
          <mesh position={[0, h * 0.32, 0]}>
            <cylinderGeometry args={[r, r, h * 0.64, 32]} />
            <meshStandardMaterial color="#0284c7" transparent opacity={0.75} />
          </mesh>
          {/* Cone top */}
          <mesh position={[0, h * 0.64 + h * 0.28, 0]}>
            <coneGeometry args={[r, h * 0.56, 32]} />
            <meshStandardMaterial color="#f59e0b" transparent opacity={0.85} />
          </mesh>
          <DimSprite text="Cyl + Cone" bgColor="#1e3a8a" position={[r + 0.45, h * 0.55, 0]} />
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
        enablePan={false}
        minDistance={2.8}
        maxDistance={7.5}
        maxPolarAngle={Math.PI * 0.55}
      />
    </>
  );
}

export function MensurationSolidsStage({
  shape,
  radius,
  height,
}: MensurationSolidsStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [resetting, setResetting] = useState(false);

  const handleReset = () => {
    controlsRef.current?.reset();
    setResetting((v) => !v);
  };

  const pi = 3.14;
  const r = radius;
  const h = height;
  const slant = Math.sqrt(r * r + h * h);

  const { areaLabel, volLabel } = useMemo(() => {
    switch (shape) {
      case "cone":
        return {
          areaLabel: `TSA = ${(pi * r * (r + slant)).toFixed(1)}`,
          volLabel: `V = ${((pi * r * r * h) / 3).toFixed(1)}`,
        };
      case "cylinder":
        return {
          areaLabel: `TSA = ${(2 * pi * r * (r + h)).toFixed(1)}`,
          volLabel: `V = ${(pi * r * r * h).toFixed(1)}`,
        };
      case "sphere":
        return {
          areaLabel: `SA = ${(4 * pi * r * r).toFixed(1)}`,
          volLabel: `V = ${((4 * pi * r * r * r) / 3).toFixed(1)}`,
        };
      case "hemisphere":
        return {
          areaLabel: `TSA = ${(3 * pi * r * r).toFixed(1)}`,
          volLabel: `V = ${((2 * pi * r * r * r) / 3).toFixed(1)}`,
        };
      case "cuboid": {
        const l = r * 2;
        const b = r;
        return {
          areaLabel: `TSA = ${(2 * (l * b + b * h + l * h)).toFixed(0)}`,
          volLabel: `V = ${(l * b * h).toFixed(0)}`,
        };
      }
      case "cube":
        return {
          areaLabel: `TSA = ${(6 * r * r).toFixed(0)}`,
          volLabel: `V = ${(r * r * r).toFixed(0)}`,
        };
      case "tent":
        return {
          areaLabel: `CSA = ${(pi * r * (2 * h * 0.6 + Math.hypot(r, h * 0.4))).toFixed(1)}`,
          volLabel: `V = ${(pi * r * r * h * 0.73).toFixed(1)}`,
        };
    }
  }, [shape, r, h, slant]);

  const shapeTitleMap: Record<SolidShapeId, LocalizedText> = {
    cone: { mr: "शंकू (Cone)", semi: "Cone (शंकू)", en: "Cone" },
    cylinder: { mr: "वृत्तचिती (Cylinder)", semi: "Cylinder (वृत्तचिती)", en: "Cylinder" },
    sphere: { mr: "गोल (Sphere)", semi: "Sphere (गोल)", en: "Sphere" },
    hemisphere: { mr: "अर्धगोल (Hemisphere)", semi: "Hemisphere", en: "Hemisphere" },
    cuboid: { mr: "इष्टिकाचिती (Cuboid)", semi: "Cuboid (इष्टिकाचिती)", en: "Cuboid" },
    cube: { mr: "घन (Cube)", semi: "Cube (घन)", en: "Cube" },
    tent: { mr: "संमिश्र (Cyl + Cone)", semi: "Combined (Tent / Toy)", en: "Combined Solid" },
  };

  return (
    <div className="relative h-[38dvh] min-h-[250px] max-h-[345px] w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-100 via-blue-50/40 to-slate-100 select-none">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-2.5">
        <span className="rounded-full border border-blue-200 bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-blue-950 shadow-xs">
          {t(shapeTitleMap[shape])} • π≈3.14
        </span>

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

      <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 z-10 flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-1">
          <span className="rounded-full bg-emerald-600/95 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
            {areaLabel} cm²
          </span>
          <span className="rounded-full bg-blue-700/95 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
            {volLabel} cm³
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
          camera={{ position: [1.6, 1.35, 3.6], fov: 42 }}
        >
          <SolidScene
            shape={shape}
            radius={radius}
            height={height}
            controlsRef={controlsRef}
          />
        </Canvas>
      </div>
    </div>
  );
}
