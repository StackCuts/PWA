"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw } from "lucide-react";
import type { AppSceneId } from "@/data/chapters/trigonometry-applications";
import { useLanguage } from "@/lib/i18n";

export interface TrigApplicationsStageProps {
  scene: AppSceneId;
  angleDeg: number;
}

function VertexBadge({
  label,
  bgColor = "#0f172a",
  position,
}: {
  label: string;
  bgColor?: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 88;
    canvas.height = 88;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.beginPath();
      ctx.arc(44, 44, 34, 0, Math.PI * 2);
      ctx.fillStyle = bgColor;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 38px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 44, 46);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [label, bgColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.24, 0.24, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function EdgeCylinder({
  start,
  end,
  color,
  radius = 0.036,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  radius?: number;
}) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { position: mid, quaternion: quat, length: len };
  }, [start, end]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[radius, radius, length, 14]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.08} />
    </mesh>
  );
}

function BrokenTreeScene({ angleDeg }: { angleDeg: number }) {
  const rad = (angleDeg * Math.PI) / 180;
  // Normalize total original height (x + y) so dashed top A always fits in frame
  const ratioX = Math.tan(rad);
  const ratioY = 1 / Math.cos(rad);
  const maxOrigH = 1.85;
  const maxBaseW = 1.6;
  const scale = Math.min(maxOrigH / (ratioX + ratioY), maxBaseW);

  const bd = scale;
  const x = bd * ratioX;
  const y = bd * ratioY;

  const baseY = -0.95;
  const bx = -bd * 0.45;
  const dx = bx + bd;

  const B: [number, number, number] = [bx, baseY, 0];
  const C: [number, number, number] = [bx, baseY + x, 0];
  const D: [number, number, number] = [dx, baseY, 0];
  const A: [number, number, number] = [bx, baseY + x + y, 0];

  const rightPts: [number, number, number][] = [
    [bx, baseY + 0.16, 0.06],
    [bx + 0.16, baseY + 0.16, 0.06],
    [bx + 0.16, baseY, 0.06],
  ];

  const arcPts = useMemo<[number, number, number][]>(() => {
    const r = Math.min(0.36, bd * 0.35);
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI - (rad * i) / 14;
      pts.push([dx + r * Math.cos(a), baseY + r * Math.sin(a), 0.06]);
    }
    return pts;
  }, [dx, baseY, bd, rad]);

  return (
    <>
      {/* Standing trunk BC */}
      <EdgeCylinder start={B} end={C} color="#059669" radius={0.055} />
      {/* Fallen branch CD */}
      <EdgeCylinder start={C} end={D} color="#d97706" radius={0.048} />
      {/* Ground distance BD */}
      <EdgeCylinder start={B} end={D} color="#ea580c" radius={0.03} />

      {/* Dashed Ghost upright original upper tree CA */}
      <Line
        points={[C, A]}
        color="#10b981"
        lineWidth={2.5}
        dashed
        dashScale={12}
        dashSize={0.6}
        gapSize={0.4}
      />

      {/* Fallen treetop foliage cone at D */}
      <mesh position={[dx - 0.08, baseY + 0.11, -0.14]} rotation={[0, 0, -Math.PI * 0.4]}>
        <coneGeometry args={[0.18, 0.36, 12]} />
        <meshStandardMaterial color="#10b981" transparent opacity={0.82} />
      </mesh>

      <Line points={rightPts} color="#0f172a" lineWidth={2} />
      <Line points={arcPts} color="#eab308" lineWidth={3.5} />

      <VertexBadge label="A" bgColor="#059669" position={[A[0] - 0.16, A[1], 0.1]} />
      <VertexBadge label="C" position={[C[0] - 0.16, C[1], 0.1]} />
      <VertexBadge label="B" position={[B[0] - 0.16, B[1] - 0.08, 0.1]} />
      <VertexBadge label="D" position={[D[0] + 0.16, D[1] - 0.06, 0.1]} />

      <Grid
        position={[0, baseY - 0.04, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellThickness={0.6}
        cellColor="#cbd5e1"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#94a3b8"
        fadeDistance={10}
      />
    </>
  );
}

function TwoBuildingsScene({ angleDeg }: { angleDeg: number }) {
  const rad = (angleDeg * Math.PI) / 180;
  const tanT = Math.tan(rad);

  const h1 = 0.62;
  const maxExtra = 1.15;
  let roadW = 1.7;
  let extra = roadW * tanT;
  if (extra > maxExtra) {
    extra = maxExtra;
    roadW = extra / tanT;
  }

  const baseY = -0.92;
  const x1 = -roadW / 2;
  const x2 = roadW / 2;

  const B: [number, number, number] = [x1, baseY, 0];
  const A: [number, number, number] = [x1, baseY + h1, 0];
  const D: [number, number, number] = [x2, baseY, 0];
  const C: [number, number, number] = [x2, baseY + h1, 0];
  const E: [number, number, number] = [x2, baseY + h1 + extra, 0];

  const arcPts = useMemo<[number, number, number][]>(() => {
    const r = Math.min(0.38, roadW * 0.35);
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 14; i++) {
      const a = (rad * i) / 14;
      pts.push([A[0] + r * Math.cos(a), A[1] + r * Math.sin(a), 0.06]);
    }
    return pts;
  }, [A, roadW, rad]);

  return (
    <>
      {/* Building 1 Prism */}
      <mesh position={[x1 - 0.12, baseY + h1 / 2, -0.18]}>
        <boxGeometry args={[0.28, h1, 0.28]} />
        <meshStandardMaterial color="#64748b" transparent opacity={0.65} />
      </mesh>
      {/* Building 2 Prism */}
      <mesh position={[x2 + 0.12, baseY + (h1 + extra) / 2, -0.18]}>
        <boxGeometry args={[0.32, h1 + extra, 0.3]} />
        <meshStandardMaterial color="#475569" transparent opacity={0.65} />
      </mesh>

      <EdgeCylinder start={B} end={A} color="#0284c7" radius={0.036} />
      <EdgeCylinder start={D} end={E} color="#10b981" radius={0.038} />
      <EdgeCylinder start={B} end={D} color="#475569" radius={0.032} />
      <EdgeCylinder start={A} end={E} color="#2563eb" radius={0.038} />

      {/* Dashed horizontal bridge A -> C */}
      <Line
        points={[A, C]}
        color="#f97316"
        lineWidth={3}
        dashed
        dashScale={10}
        dashSize={0.5}
        gapSize={0.3}
      />

      <Line points={arcPts} color="#eab308" lineWidth={3.5} />

      <VertexBadge label="A" position={[A[0] - 0.16, A[1] + 0.08, 0.1]} />
      <VertexBadge label="B" position={[B[0] - 0.16, B[1] - 0.06, 0.1]} />
      <VertexBadge label="C" bgColor="#ea580c" position={[C[0] + 0.18, C[1], 0.1]} />
      <VertexBadge label="D" position={[D[0] + 0.18, D[1] - 0.06, 0.1]} />
      <VertexBadge label="E" bgColor="#059669" position={[E[0] + 0.18, E[1] + 0.1, 0.1]} />

      <Grid
        position={[0, baseY - 0.04, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellThickness={0.6}
        cellColor="#cbd5e1"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#94a3b8"
        fadeDistance={10}
      />
    </>
  );
}

function KiteFlightScene({ angleDeg }: { angleDeg: number }) {
  const rad = (angleDeg * Math.PI) / 180;
  const hyp = 2.05;
  const h = hyp * Math.sin(rad);
  const d = hyp * Math.cos(rad);

  const baseY = -0.82;
  const C: [number, number, number] = [-d / 2, baseY, 0];
  const B: [number, number, number] = [d / 2, baseY, 0];
  const A: [number, number, number] = [d / 2, baseY + h, 0];

  const arcPts = useMemo<[number, number, number][]>(() => {
    const r = Math.min(0.42, d * 0.35);
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 14; i++) {
      const a = (rad * i) / 14;
      pts.push([C[0] + r * Math.cos(a), C[1] + r * Math.sin(a), 0.06]);
    }
    return pts;
  }, [C, d, rad]);

  return (
    <>
      <EdgeCylinder start={B} end={A} color="#10b981" radius={0.036} />
      <EdgeCylinder start={C} end={B} color="#f97316" radius={0.034} />
      <EdgeCylinder start={C} end={A} color="#2563eb" radius={0.042} />

      {/* Kite Diamond */}
      <mesh position={[A[0], A[1] + 0.05, -0.08]} rotation={[0, 0, Math.PI * 0.25]}>
        <boxGeometry args={[0.24, 0.24, 0.05]} />
        <meshStandardMaterial color="#e11d48" roughness={0.3} />
      </mesh>

      <Line points={arcPts} color="#eab308" lineWidth={3.5} />

      <VertexBadge label="A" bgColor="#e11d48" position={[A[0] + 0.18, A[1] + 0.1, 0.1]} />
      <VertexBadge label="B" position={[B[0] + 0.16, B[1] - 0.08, 0.1]} />
      <VertexBadge label="C" position={[C[0] - 0.18, C[1] - 0.06, 0.1]} />

      <Grid
        position={[0, baseY - 0.04, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellThickness={0.6}
        cellColor="#cbd5e1"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#94a3b8"
        fadeDistance={10}
      />
    </>
  );
}

function ApplicationsCanvasScene({
  scene,
  angleDeg,
  controlsRef,
}: {
  scene: AppSceneId;
  angleDeg: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [scene, angleDeg, invalidate]);

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 7, 6]} intensity={1.15} />
      <directionalLight position={[-4, 2, -4]} intensity={0.45} color="#93c5fd" />

      {scene === "broken-tree" && <BrokenTreeScene angleDeg={angleDeg} />}
      {scene === "two-buildings" && <TwoBuildingsScene angleDeg={angleDeg} />}
      {scene === "kite-flight" && <KiteFlightScene angleDeg={angleDeg} />}

      <StageOrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={3}
        maxDistance={7.5}
        maxPolarAngle={Math.PI * 0.54}
      />
    </>
  );
}

export function TrigApplicationsStage({
  scene,
  angleDeg,
}: TrigApplicationsStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [resetting, setResetting] = useState(false);

  const handleReset = () => {
    controlsRef.current?.reset();
    setResetting((v) => !v);
  };

  const sceneBadgeText =
    scene === "broken-tree"
      ? t({
          mr: `मोडलेले झाड: एकूण उंची = x + y (${angleDeg}°)`,
          semi: `Broken Tree: Height = x + y (${angleDeg}°)`,
          en: `Broken Tree: Height = x + y (${angleDeg}°)`,
        })
      : scene === "two-buildings"
        ? t({
            mr: `दोन इमारती: वरची उंची = d × tan ${angleDeg}°`,
            semi: `Two Buildings: Extra = d·tan ${angleDeg}°`,
            en: `Two Buildings: Extra Height = d·tan ${angleDeg}°`,
          })
        : t({
            mr: `कर्ण (दोरा / शिडी): sin ${angleDeg}° = उंची / कर्ण`,
            semi: `Hypotenuse (Kite / Plane): sin ${angleDeg}° = h / AC`,
            en: `Hypotenuse Scene: sin ${angleDeg}° = Height / Path`,
          });

  const bottomHint =
    scene === "broken-tree"
      ? t({
          mr: "हिरवा = उभा भाग (x) • केशरी = मोडलेला कर्ण (y)",
          semi: "Green = Stump (x) • Amber = Broken Top (y)",
          en: "Green = Standing (x) • Amber = Broken (y)",
        })
      : scene === "two-buildings"
        ? t({
            mr: "आडवी रेषा AC ∥ जमीन BD • वर त्रिकोण ΔECA",
            semi: "Dashed AC = Eye Level • Upper Triangle ΔECA",
            en: "Dashed AC = Horizontal • Triangle ΔECA above",
          })
        : t({
            mr: "हिरवा = लंब उंची • निळा = कर्ण (दोरा / मार्ग)",
            semi: "Green = Vertical Height • Blue = Hypotenuse",
            en: "Green = Vertical Height • Blue = Slanted Path",
          });

  return (
    <div className="relative h-[38dvh] min-h-[250px] max-h-[345px] w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-50 via-blue-50/40 to-slate-100 select-none">
      {/* Top Overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-2.5">
        <span className="rounded-full border border-blue-200 bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-blue-950 shadow-xs">
          {sceneBadgeText}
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

      {/* Bottom Legend */}
      <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 z-10 flex flex-wrap items-center justify-between gap-1.5">
        <span className="rounded-full bg-slate-900/90 px-2.5 py-1 text-[10px] font-bold text-white shadow-xs">
          {bottomHint}
        </span>
        <span className="rounded-full bg-slate-900/70 px-2 py-0.5 text-[10px] font-medium text-white">
          360° Rotate
        </span>
      </div>

      <div className="h-full w-full min-w-0 touch-none">
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          style={{ width: "100%", height: "100%" }}
          camera={{ position: [0.15, 0.3, 4.45], fov: 42 }}
        >
          <ApplicationsCanvasScene
            scene={scene}
            angleDeg={angleDeg}
            controlsRef={controlsRef}
          />
        </Canvas>
      </div>
    </div>
  );
}
