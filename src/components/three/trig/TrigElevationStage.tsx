"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw } from "lucide-react";
import type { ElevationMode } from "@/data/chapters/trigonometry-elevation";
import { useLanguage } from "@/lib/i18n";

export interface TrigElevationStageProps {
  mode: ElevationMode;
  angleDeg: number;
  knownMeters: number;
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
    canvas.width = 96;
    canvas.height = 96;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.beginPath();
      ctx.arc(48, 48, 36, 0, Math.PI * 2);
      ctx.fillStyle = bgColor;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 40px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 48, 50);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [label, bgColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.25, 0.25, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function AnglePillBadge({
  text,
  position,
}: {
  text: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 160;
    canvas.height = 72;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ca8a04";
      ctx.beginPath();
      ctx.roundRect(6, 8, 148, 56, 22);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 30px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 80, 37);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.45, 0.2, 1]}>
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

function StylisedTree({
  x,
  baseY,
  height,
}: {
  x: number;
  baseY: number;
  height: number;
}) {
  const trunkH = height * 0.42;
  const crownH = height * 0.62;
  return (
    <group position={[x, baseY, -0.22]}>
      {/* Trunk */}
      <mesh position={[0, trunkH / 2, 0]}>
        <cylinderGeometry args={[0.055, 0.075, trunkH, 12]} />
        <meshStandardMaterial color="#92400e" roughness={0.7} />
      </mesh>
      {/* Foliage cone */}
      <mesh position={[0, trunkH + crownH * 0.42, 0]}>
        <coneGeometry args={[Math.min(0.36, height * 0.34), crownH, 14]} />
        <meshStandardMaterial
          color="#10b981"
          transparent
          opacity={0.78}
          roughness={0.45}
        />
      </mesh>
    </group>
  );
}

function StylisedBuilding({
  x,
  baseY,
  height,
}: {
  x: number;
  baseY: number;
  height: number;
}) {
  return (
    <group position={[x, baseY, -0.22]}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[0.38, height, 0.34]} />
        <meshStandardMaterial
          color="#64748b"
          transparent
          opacity={0.62}
          roughness={0.4}
        />
      </mesh>
      {/* Roof parapet */}
      <mesh position={[0, height + 0.03, 0]}>
        <boxGeometry args={[0.42, 0.06, 0.38]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>
    </group>
  );
}

function StylisedObserver({ x, y }: { x: number; y: number }) {
  return (
    <group position={[x, y, 0.1]}>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.05, 0.06, 0.16, 10]} />
        <meshStandardMaterial color="#1e3a8a" />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>
    </group>
  );
}

function StylisedVehicle({ x, baseY }: { x: number; baseY: number }) {
  return (
    <group position={[x, baseY, -0.15]}>
      <mesh position={[0, 0.07, 0]}>
        <boxGeometry args={[0.24, 0.1, 0.14]} />
        <meshStandardMaterial color="#dc2626" roughness={0.35} />
      </mesh>
      <mesh position={[0.07, 0.15, 0]}>
        <boxGeometry args={[0.08, 0.08, 0.1]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
    </group>
  );
}

function ElevationScene({
  mode,
  angleDeg,
  controlsRef,
}: {
  mode: ElevationMode;
  angleDeg: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [mode, angleDeg, invalidate]);

  const rad = (angleDeg * Math.PI) / 180;
  const tanT = Math.tan(rad);

  // Auto-fit into viewport at any angle (20° to 70°)
  const { worldD, worldH } = useMemo(() => {
    const maxW = 2.25;
    const maxH = 1.62;
    let d = maxW;
    let h = d * tanT;
    if (h > maxH) {
      h = maxH;
      d = h / tanT;
    }
    return { worldD: d, worldH: h };
  }, [tanT]);

  const baseY = -worldH / 2 - 0.12;
  const topY = baseY + worldH;

  // In Elevation: Observer at C (left), Tree AB on right
  // In Depression: Building AB (observer on roof A) on left, Scooter C on right, horizontal ray A -> M rightwards
  const B: [number, number, number] =
    mode === "elevation" ? [worldD / 2, baseY, 0] : [-worldD / 2, baseY, 0];
  const A: [number, number, number] =
    mode === "elevation" ? [worldD / 2, topY, 0] : [-worldD / 2, topY, 0];
  const C: [number, number, number] =
    mode === "elevation" ? [-worldD / 2, baseY, 0] : [worldD / 2, baseY, 0];
  const M: [number, number, number] = [worldD / 2, topY, 0];

  const triangleGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(B[0], B[1]);
    shape.lineTo(C[0], C[1]);
    shape.lineTo(A[0], A[1]);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: false,
    });
    geo.translate(0, 0, -0.04);
    return geo;
  }, [A, B, C]);

  useEffect(() => () => triangleGeo.dispose(), [triangleGeo]);

  // Right angle marker at B
  const rightMarkerPts = useMemo<[number, number, number][]>(() => {
    const s = Math.min(0.18, worldD * 0.25, worldH * 0.25);
    const dirX = mode === "elevation" ? -s : s;
    return [
      [B[0], baseY + s, 0.06],
      [B[0] + dirX, baseY + s, 0.06],
      [B[0] + dirX, baseY, 0.06],
    ];
  }, [B, baseY, mode, worldD, worldH]);

  // Elevation arc at C (from ground toward top A)
  const elevationArcPts = useMemo<[number, number, number][]>(() => {
    const arcR = Math.min(0.42, worldD * 0.35);
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 16; i++) {
      const a =
        mode === "elevation"
          ? (rad * i) / 16
          : Math.PI - (rad * i) / 16;
      pts.push([
        C[0] + arcR * Math.cos(a),
        C[1] + arcR * Math.sin(a),
        0.06,
      ]);
    }
    return pts;
  }, [C, mode, rad, worldD]);

  // Depression arc at A (between horizontal AM and line of vision AC)
  const depressionArcPts = useMemo<[number, number, number][]>(() => {
    const arcR = Math.min(0.42, worldD * 0.35);
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 16; i++) {
      const a = -(rad * i) / 16;
      pts.push([
        A[0] + arcR * Math.cos(a),
        A[1] + arcR * Math.sin(a),
        0.06,
      ]);
    }
    return pts;
  }, [A, rad, worldD]);

  const thetaTagPosC: [number, number, number] =
    mode === "elevation"
      ? [
          C[0] + Math.min(0.55, worldD * 0.45) * Math.cos(rad * 0.5),
          C[1] + Math.min(0.55, worldD * 0.45) * Math.sin(rad * 0.5) + 0.05,
          0.12,
        ]
      : [
          C[0] - Math.min(0.55, worldD * 0.45) * Math.cos(rad * 0.5),
          C[1] + Math.min(0.55, worldD * 0.45) * Math.sin(rad * 0.5) + 0.05,
          0.12,
        ];

  const thetaTagPosA: [number, number, number] = [
    A[0] + Math.min(0.56, worldD * 0.46) * Math.cos(-rad * 0.5),
    A[1] + Math.min(0.56, worldD * 0.46) * Math.sin(-rad * 0.5),
    0.12,
  ];

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 7, 6]} intensity={1.15} />
      <directionalLight position={[-4, 2, -4]} intensity={0.45} color="#93c5fd" />

      {/* Right Triangle Plane */}
      <mesh geometry={triangleGeo}>
        <meshStandardMaterial
          color="#dbeafe"
          transparent
          opacity={0.62}
          roughness={0.3}
        />
      </mesh>

      {/* Real-world 3D Scene Context */}
      {mode === "elevation" ? (
        <>
          <StylisedTree x={B[0]} baseY={baseY} height={worldH} />
          <StylisedObserver x={C[0]} y={baseY} />
        </>
      ) : (
        <>
          <StylisedBuilding x={B[0]} baseY={baseY} height={worldH} />
          <StylisedObserver x={A[0]} y={topY} />
          <StylisedVehicle x={C[0]} baseY={baseY} />
        </>
      )}

      {/* Height AB (Emerald), Base BC (Orange), Line of Vision AC (Cobalt) */}
      <EdgeCylinder start={B} end={A} color="#10b981" radius={0.04} />
      <EdgeCylinder start={B} end={C} color="#f97316" radius={0.04} />
      <EdgeCylinder start={C} end={A} color="#2563eb" radius={0.042} />

      {/* Horizontal Ray AM in Depression Mode */}
      {mode === "depression" && (
        <>
          <Line
            points={[A, M]}
            color="#f97316"
            lineWidth={3}
            dashed
            dashScale={10}
            dashSize={0.5}
            gapSize={0.3}
          />
          <Line points={depressionArcPts} color="#eab308" lineWidth={3.5} />
          <AnglePillBadge text={`${angleDeg}°`} position={thetaTagPosA} />
          <VertexBadge
            label="M"
            bgColor="#ea580c"
            position={[M[0] + 0.16, M[1], 0.1]}
          />
        </>
      )}

      <Line points={rightMarkerPts} color="#0f172a" lineWidth={2} />
      <Line points={elevationArcPts} color="#eab308" lineWidth={3.5} />
      <AnglePillBadge text={`${angleDeg}°`} position={thetaTagPosC} />

      {/* Vertex Labels A, B, C */}
      <VertexBadge
        label="A"
        position={[
          A[0] + (mode === "elevation" ? 0.16 : -0.18),
          A[1] + 0.12,
          0.12,
        ]}
      />
      <VertexBadge
        label="B"
        position={[
          B[0] + (mode === "elevation" ? 0.16 : -0.18),
          B[1] - 0.1,
          0.12,
        ]}
      />
      <VertexBadge
        label="C"
        position={[
          C[0] + (mode === "elevation" ? -0.18 : 0.18),
          C[1] - 0.08,
          0.12,
        ]}
      />

      <Grid
        position={[0, baseY - 0.05, 0]}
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
        minDistance={3}
        maxDistance={7.5}
        maxPolarAngle={Math.PI * 0.54}
      />
    </>
  );
}

export function TrigElevationStage({
  mode,
  angleDeg,
  knownMeters,
}: TrigElevationStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [resetting, setResetting] = useState(false);

  const handleReset = () => {
    controlsRef.current?.reset();
    setResetting((v) => !v);
  };

  const rad = (angleDeg * Math.PI) / 180;
  const tanT = Math.tan(rad);

  const heightMeters =
    mode === "elevation" ? knownMeters * tanT : knownMeters;
  const distMeters =
    mode === "elevation" ? knownMeters : knownMeters / tanT;

  return (
    <div className="relative h-[38dvh] min-h-[250px] max-h-[345px] w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-50 via-blue-50/40 to-slate-100 select-none">
      {/* Top Mode & Alternate Angle Callout */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-2.5">
        <span className="rounded-full border border-blue-200 bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-blue-950 shadow-xs">
          {mode === "elevation"
            ? t({
                mr: `उन्नत कोन ∠ACB = ${angleDeg}°`,
                semi: `Elevation ∠ACB = ${angleDeg}°`,
                en: `Elevation ∠ACB = ${angleDeg}°`,
              })
            : t({
                mr: `अवनत कोन ∠MAC = ∠ACB = ${angleDeg}°`,
                semi: `Depression ∠MAC = ∠ACB = ${angleDeg}°`,
                en: `Depression ∠MAC = ∠ACB = ${angleDeg}°`,
              })}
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

      {/* Bottom Live Measurements HUD */}
      <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 z-10 flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-1">
          <span className="rounded-full bg-emerald-600/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            {t({
              mr: `उंची AB = ${heightMeters.toFixed(1)} मी`,
              semi: `Height AB = ${heightMeters.toFixed(1)} m`,
              en: `Height AB = ${heightMeters.toFixed(1)} m`,
            })}
          </span>
          <span className="rounded-full bg-orange-500/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            {t({
              mr: `अंतर BC = ${distMeters.toFixed(1)} मी`,
              semi: `Distance BC = ${distMeters.toFixed(1)} m`,
              en: `Distance BC = ${distMeters.toFixed(1)} m`,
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
          camera={{ position: [0.15, 0.35, 4.45], fov: 42 }}
        >
          <ElevationScene
            mode={mode}
            angleDeg={angleDeg}
            controlsRef={controlsRef}
          />
        </Canvas>
      </div>
    </div>
  );
}
