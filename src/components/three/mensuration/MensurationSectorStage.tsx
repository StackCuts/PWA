"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export interface MensurationSectorStageProps {
  thetaDeg: number;
  radius: number;
}

function LabelSprite({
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

function SectorScene({
  thetaDeg,
  radius,
  controlsRef,
}: {
  thetaDeg: number;
  radius: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [thetaDeg, radius, invalidate]);

  const R = 0.65 + (radius / 25) * 0.68;
  const rad = (thetaDeg * Math.PI) / 180;
  const midA = rad / 2;

  const sectorGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.absarc(0, 0, R, 0, rad, false);
    shape.lineTo(0, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: false,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [R, rad]);

  const majorGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.absarc(0, 0, R, rad, Math.PI * 2, false);
    shape.lineTo(0, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: false,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [R, rad]);

  useEffect(() => () => sectorGeo.dispose(), [sectorGeo]);
  useEffect(() => () => majorGeo.dispose(), [majorGeo]);

  // Glowing Arc Line points (on top face of minor sector slice)
  const arcPts = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = [];
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const a = (rad * i) / steps;
      pts.push([R * Math.cos(a), 0.16, -R * Math.sin(a)]);
    }
    return pts;
  }, [R, rad]);

  // Pop minor sector outward slightly along mid-angle so students feel the pizza slice
  const offsetDist = 0.12;
  const ox = offsetDist * Math.cos(midA);
  const oz = -offsetDist * Math.sin(midA);

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 7, 5]} intensity={1.15} />
      <directionalLight position={[-4, 3, -4]} intensity={0.45} color="#93c5fd" />

      {/* Major Sector Base */}
      <mesh geometry={majorGeo} position={[0, -0.02, 0]}>
        <meshStandardMaterial
          color="#cbd5e1"
          transparent
          opacity={0.72}
          roughness={0.35}
        />
      </mesh>

      {/* Highlighted Minor Sector Slice */}
      <group position={[ox, 0.04, oz]}>
        <mesh geometry={sectorGeo}>
          <meshStandardMaterial
            color="#3b82f6"
            transparent
            opacity={0.84}
            roughness={0.22}
          />
        </mesh>

        {/* Radii Lines & Glowing Orange Arc */}
        <Line
          points={[
            [0, 0.16, 0],
            [R, 0.16, 0],
          ]}
          color="#059669"
          lineWidth={3}
        />
        <Line
          points={[
            [0, 0.16, 0],
            [R * Math.cos(rad), 0.16, -R * Math.sin(rad)],
          ]}
          color="#059669"
          lineWidth={3}
        />
        <Line points={arcPts} color="#f97316" lineWidth={4} />

        <LabelSprite
          text={`θ=${thetaDeg}°`}
          bgColor="#1d4ed8"
          position={[R * 0.42 * Math.cos(midA), 0.3, -R * 0.42 * Math.sin(midA)]}
        />
        <LabelSprite
          text="Arc (l)"
          bgColor="#ea580c"
          position={[R * 1.16 * Math.cos(midA), 0.25, -R * 1.16 * Math.sin(midA)]}
        />
        <LabelSprite
          text={`r=${radius}`}
          bgColor="#059669"
          position={[R * 0.55, 0.24, 0.24]}
        />
      </group>

      <Grid
        position={[0, -0.05, 0]}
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
        minDistance={2.4}
        maxDistance={7}
        maxPolarAngle={Math.PI * 0.48}
      />
    </>
  );
}

export function MensurationSectorStage({
  thetaDeg,
  radius,
}: MensurationSectorStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [resetting, setResetting] = useState(false);

  const handleReset = () => {
    controlsRef.current?.reset();
    setResetting((v) => !v);
  };

  const pi = 3.14;
  const arcLen = (thetaDeg / 360) * 2 * pi * radius;
  const area = (thetaDeg / 360) * pi * radius * radius;
  const perim = arcLen + 2 * radius;

  return (
    <div className="relative h-[38dvh] min-h-[250px] max-h-[345px] w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-100 via-blue-50/40 to-slate-100 select-none">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-2.5">
        <span className="rounded-full border border-blue-200 bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-blue-950 shadow-xs">
          θ = {thetaDeg}° • r = {radius} cm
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
          <span className="rounded-full bg-blue-700/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            Area = {area.toFixed(1)} cm²
          </span>
          <span className="rounded-full bg-orange-600/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            l = {arcLen.toFixed(1)} cm
          </span>
          <span className="rounded-full bg-emerald-600/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            {t({
              mr: `परिमिती = ${perim.toFixed(1)}`,
              semi: `Perim = ${perim.toFixed(1)}`,
              en: `Perim = ${perim.toFixed(1)}`,
            })}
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
          camera={{ position: [0.3, 2.35, 2.6], fov: 42 }}
        >
          <SectorScene
            thetaDeg={thetaDeg}
            radius={radius}
            controlsRef={controlsRef}
          />
        </Canvas>
      </div>
    </div>
  );
}
