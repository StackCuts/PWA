"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export type RatioHighlight =
  | "all"
  | "sin"
  | "cos"
  | "tan"
  | "cosec"
  | "sec"
  | "cot";

export interface TrigTriangleStageProps {
  angleDeg: number;
  highlight?: RatioHighlight;
}

function getActiveSides(highlight: RatioHighlight) {
  switch (highlight) {
    case "sin":
    case "cosec":
      return { opp: true, adj: false, hyp: true };
    case "cos":
    case "sec":
      return { opp: false, adj: true, hyp: true };
    case "tan":
    case "cot":
      return { opp: true, adj: true, hyp: false };
    default:
      return { opp: true, adj: true, hyp: true };
  }
}

/** Pure CanvasTexture 3D vertex badge ("A", "B", "C") with zero React root overhead. */
function VertexBadge({
  label,
  position,
}: {
  label: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 96;
    canvas.height = 96;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.beginPath();
      ctx.arc(48, 48, 38, 0, Math.PI * 2);
      ctx.fillStyle = "#0f172a";
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 44px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 48, 50);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [label]);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return (
    <sprite position={position} scale={[0.32, 0.32, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function EdgeCylinder({
  start,
  end,
  color,
  radius,
  opacity = 1,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  radius: number;
  opacity?: number;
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
      <cylinderGeometry args={[radius, radius, length, 16]} />
      <meshStandardMaterial
        color={color}
        transparent={opacity < 1}
        opacity={opacity}
        roughness={0.3}
        metalness={0.08}
      />
    </mesh>
  );
}

function TriangleScene({
  angleDeg,
  highlight,
  controlsRef,
}: {
  angleDeg: number;
  highlight: RatioHighlight;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [angleDeg, highlight, invalidate]);

  const rad = (angleDeg * Math.PI) / 180;
  const hypLen = 2.6;
  const oppLen = hypLen * Math.sin(rad);
  const adjLen = hypLen * Math.cos(rad);

  const baseY = -0.92;
  const bx = -adjLen / 2;
  const cx = adjLen / 2;

  const B: [number, number, number] = [bx, baseY, 0];
  const C: [number, number, number] = [cx, baseY, 0];
  const A: [number, number, number] = [bx, baseY + oppLen, 0];

  const active = getActiveSides(highlight);

  const triangleGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(B[0], B[1]);
    shape.lineTo(C[0], C[1]);
    shape.lineTo(A[0], A[1]);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -0.07);
    return geo;
  }, [A, B, C]);

  const rightMarkerPts = useMemo<[number, number, number][]>(() => {
    const s = Math.min(0.26, oppLen * 0.35, adjLen * 0.35);
    return [
      [bx, baseY + s, 0.09],
      [bx + s, baseY + s, 0.09],
      [bx + s, baseY, 0.09],
    ];
  }, [bx, baseY, oppLen, adjLen]);

  const angleArcPts = useMemo<[number, number, number][]>(() => {
    const arcR = Math.min(0.5, adjLen * 0.45, hypLen * 0.35);
    const pts: [number, number, number][] = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const a = Math.PI - (rad * i) / steps;
      pts.push([cx + arcR * Math.cos(a), baseY + arcR * Math.sin(a), 0.09]);
    }
    return pts;
  }, [cx, baseY, rad, adjLen]);

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 7, 6]} intensity={1.15} />
      <directionalLight position={[-4, 2, -4]} intensity={0.45} color="#93c5fd" />

      <mesh geometry={triangleGeo}>
        <meshStandardMaterial
          color="#dbeafe"
          transparent
          opacity={0.72}
          roughness={0.25}
          metalness={0.05}
        />
      </mesh>

      {/* AB (Opposite) — Emerald */}
      <EdgeCylinder
        start={B}
        end={A}
        color="#10b981"
        radius={active.opp ? 0.055 : 0.03}
        opacity={active.opp ? 1 : 0.3}
      />

      {/* BC (Adjacent) — Orange */}
      <EdgeCylinder
        start={B}
        end={C}
        color="#f97316"
        radius={active.adj ? 0.055 : 0.03}
        opacity={active.adj ? 1 : 0.3}
      />

      {/* AC (Hypotenuse) — Cobalt Blue */}
      <EdgeCylinder
        start={C}
        end={A}
        color="#2563eb"
        radius={active.hyp ? 0.055 : 0.03}
        opacity={active.hyp ? 1 : 0.3}
      />

      {/* Vertex Labels A, B, C */}
      <VertexBadge label="A" position={[A[0] - 0.2, A[1] + 0.16, 0.12]} />
      <VertexBadge label="B" position={[B[0] - 0.2, B[1] - 0.1, 0.12]} />
      <VertexBadge label="C" position={[C[0] + 0.22, C[1] - 0.05, 0.12]} />

      <Line points={rightMarkerPts} color="#0f172a" lineWidth={2} />
      <Line points={angleArcPts} color="#eab308" lineWidth={3} />

      <Grid
        position={[0, baseY - 0.08, 0]}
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
        maxPolarAngle={Math.PI * 0.52}
      />
    </>
  );
}

export function TrigTriangleStage({
  angleDeg,
  highlight = "all",
}: TrigTriangleStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [resetting, setResetting] = useState(false);

  const handleReset = () => {
    controlsRef.current?.reset();
    setResetting((v) => !v);
  };

  const rad = (angleDeg * Math.PI) / 180;
  const oppVal = (10 * Math.sin(rad)).toFixed(1);
  const adjVal = (10 * Math.cos(rad)).toFixed(1);

  return (
    <div className="relative h-[38dvh] min-h-[245px] max-h-[340px] w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-100 via-blue-50/40 to-slate-100 select-none">
      {/* Top Overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-2.5">
        <span className="rounded-full border border-amber-200 bg-amber-50/95 px-2.5 py-1 text-xs font-extrabold text-amber-900 shadow-xs">
          △ABC • ∠C (θ) = {angleDeg}° • ∠B = 90°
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

      {/* Bottom Devanagari-Safe Side Legend with AB, BC, AC */}
      <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 z-10 flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-1">
          <span className="rounded-full bg-emerald-600/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            {t({
              mr: `AB (संमुख)=${oppVal}`,
              semi: `AB (Opp)=${oppVal}`,
              en: `AB (Opp)=${oppVal}`,
            })}
          </span>
          <span className="rounded-full bg-orange-500/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            {t({
              mr: `BC (लगतची)=${adjVal}`,
              semi: `BC (Adj)=${adjVal}`,
              en: `BC (Adj)=${adjVal}`,
            })}
          </span>
          <span className="rounded-full bg-blue-700/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            {t({
              mr: "AC (कर्ण)=10.0",
              semi: "AC (Hyp)=10.0",
              en: "AC (Hyp)=10.0",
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
          camera={{ position: [0.25, 0.4, 4.75], fov: 42 }}
        >
          <TriangleScene
            angleDeg={angleDeg}
            highlight={highlight}
            controlsRef={controlsRef}
          />
        </Canvas>
      </div>
    </div>
  );
}
