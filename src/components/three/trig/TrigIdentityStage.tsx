"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw } from "lucide-react";
import type { IdentityId } from "@/data/chapters/trigonometry-identities";
import { useLanguage } from "@/lib/i18n";

export interface TrigIdentityStageProps {
  angleDeg: number;
  activeIdentity: IdentityId;
}

/** Pure CanvasTexture 3D vertex badge ("A", "B", "C") */
function VertexBadge({
  label,
  position,
}: {
  label: string;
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
      ctx.fillStyle = "#0f172a";
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 40px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 44, 46);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [label]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.25, 0.25, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

/** Pure CanvasTexture pill badge placed at the center of each Pythagoras square */
function SquareAreaBadge({
  text,
  bgColor,
  position,
}: {
  text: string;
  bgColor: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 200;
    canvas.height = 84;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(6, 10, 188, 64, 24);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 32px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 100, 44);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.58, 0.24, 1]}>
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

/** Extruded outward square attached to oriented segment P -> Q */
function PythagorasSquare({
  p,
  q,
  outwardNormal,
  color,
  opacity = 0.34,
}: {
  p: [number, number];
  q: [number, number];
  outwardNormal: [number, number];
  color: string;
  opacity?: number;
}) {
  const { geo, borderPts } = useMemo(() => {
    const dx = q[0] - p[0];
    const dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    const nx = outwardNormal[0] * len;
    const ny = outwardNormal[1] * len;

    const p3: [number, number] = [q[0] + nx, q[1] + ny];
    const p4: [number, number] = [p[0] + nx, p[1] + ny];

    const shape = new THREE.Shape();
    shape.moveTo(p[0], p[1]);
    shape.lineTo(q[0], q[1]);
    shape.lineTo(p3[0], p3[1]);
    shape.lineTo(p4[0], p4[1]);
    shape.closePath();

    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: false,
    });
    g.translate(0, 0, -0.05);

    const pts: [number, number, number][] = [
      [p[0], p[1], 0.04],
      [q[0], q[1], 0.04],
      [p3[0], p3[1], 0.04],
      [p4[0], p4[1], 0.04],
      [p[0], p[1], 0.04],
    ];
    return { geo: g, borderPts: pts };
  }, [p, q, outwardNormal]);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={opacity}
          roughness={0.35}
          metalness={0.05}
        />
      </mesh>
      <Line points={borderPts} color={color} lineWidth={2} />
    </group>
  );
}

function IdentityScene({
  angleDeg,
  activeIdentity,
  controlsRef,
}: {
  angleDeg: number;
  activeIdentity: IdentityId;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [angleDeg, activeIdentity, invalidate]);

  const rad = (angleDeg * Math.PI) / 180;
  const hypLen = 1.18;
  const oppLen = hypLen * Math.sin(rad);
  const adjLen = hypLen * Math.cos(rad);

  // Center the triangle slightly below center so all 3 outward squares stay inside view
  const bx = -adjLen * 0.45 - 0.1;
  const baseY = -0.22;

  const B: [number, number, number] = [bx, baseY, 0];
  const C: [number, number, number] = [bx + adjLen, baseY, 0];
  const A: [number, number, number] = [bx, baseY + oppLen, 0];

  // Outward unit normal of AC pointing away from B (up & right)
  const acOutward = useMemo<[number, number]>(() => {
    const ux = oppLen / hypLen;
    const uy = adjLen / hypLen;
    return [ux, uy];
  }, [oppLen, adjLen, hypLen]);

  const triangleGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(B[0], B[1]);
    shape.lineTo(C[0], C[1]);
    shape.lineTo(A[0], A[1]);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.1,
      bevelEnabled: false,
    });
    geo.translate(0, 0, -0.05);
    return geo;
  }, [A, B, C]);

  useEffect(() => () => triangleGeo.dispose(), [triangleGeo]);

  const rightMarkerPts = useMemo<[number, number, number][]>(() => {
    const s = Math.min(0.18, oppLen * 0.35, adjLen * 0.35);
    return [
      [bx, baseY + s, 0.06],
      [bx + s, baseY + s, 0.06],
      [bx + s, baseY, 0.06],
    ];
  }, [bx, baseY, oppLen, adjLen]);

  const angleArcPts = useMemo<[number, number, number][]>(() => {
    const arcR = Math.min(0.28, adjLen * 0.45, hypLen * 0.35);
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI - (rad * i) / 14;
      pts.push([C[0] + arcR * Math.cos(a), baseY + arcR * Math.sin(a), 0.06]);
    }
    return pts;
  }, [C, baseY, rad, adjLen, hypLen]);

  // Square centers for sprites
  const abCenter: [number, number, number] = [
    bx - oppLen * 0.5,
    baseY + oppLen * 0.5,
    0.09,
  ];
  const bcCenter: [number, number, number] = [
    bx + adjLen * 0.5,
    baseY - adjLen * 0.5,
    0.09,
  ];
  const acCenter: [number, number, number] = [
    (A[0] + C[0]) * 0.5 + acOutward[0] * hypLen * 0.5,
    (A[1] + C[1]) * 0.5 + acOutward[1] * hypLen * 0.5,
    0.09,
  ];

  const labels =
    activeIdentity === "pythagoras"
      ? { ab: "sin²θ", bc: "cos²θ", ac: "1" }
      : activeIdentity === "sec-tan"
        ? { ab: "tan²θ", bc: "1", ac: "sec²θ" }
        : { ab: "1", bc: "cot²θ", ac: "cosec²θ" };

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 6]} intensity={1.1} />
      <directionalLight position={[-4, 2, -4]} intensity={0.4} color="#93c5fd" />

      {/* Center right triangle */}
      <mesh geometry={triangleGeo}>
        <meshStandardMaterial
          color="#e2e8f0"
          transparent
          opacity={0.78}
          roughness={0.3}
        />
      </mesh>

      {/* Three outward Pythagoras Squares */}
      <PythagorasSquare
        p={[B[0], B[1]]}
        q={[A[0], A[1]]}
        outwardNormal={[-1, 0]}
        color="#10b981"
        opacity={0.32}
      />
      <PythagorasSquare
        p={[B[0], B[1]]}
        q={[C[0], C[1]]}
        outwardNormal={[0, -1]}
        color="#f97316"
        opacity={0.32}
      />
      <PythagorasSquare
        p={[A[0], A[1]]}
        q={[C[0], C[1]]}
        outwardNormal={acOutward}
        color="#2563eb"
        opacity={0.34}
      />

      {/* Triangle Edges */}
      <EdgeCylinder start={B} end={A} color="#059669" />
      <EdgeCylinder start={B} end={C} color="#ea580c" />
      <EdgeCylinder start={C} end={A} color="#1d4ed8" />

      {/* Square Labels */}
      <SquareAreaBadge text={labels.ab} bgColor="#059669" position={abCenter} />
      <SquareAreaBadge text={labels.bc} bgColor="#ea580c" position={bcCenter} />
      <SquareAreaBadge text={labels.ac} bgColor="#1d4ed8" position={acCenter} />

      {/* Vertex Labels A, B, C */}
      <VertexBadge label="A" position={[A[0] - 0.14, A[1] + 0.14, 0.1]} />
      <VertexBadge label="B" position={[B[0] - 0.15, B[1] - 0.12, 0.1]} />
      <VertexBadge label="C" position={[C[0] + 0.16, C[1] - 0.04, 0.1]} />

      <Line points={rightMarkerPts} color="#0f172a" lineWidth={2} />
      <Line points={angleArcPts} color="#eab308" lineWidth={3} />

      <Grid
        position={[0, baseY - adjLen - 0.18, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellThickness={0.55}
        cellColor="#cbd5e1"
        sectionSize={2}
        sectionThickness={0.9}
        sectionColor="#94a3b8"
        fadeDistance={10}
      />

      <StageOrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={3.2}
        maxDistance={7.5}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}

export function TrigIdentityStage({
  angleDeg,
  activeIdentity,
}: TrigIdentityStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [resetting, setResetting] = useState(false);

  const handleReset = () => {
    controlsRef.current?.reset();
    setResetting((v) => !v);
  };

  const rad = (angleDeg * Math.PI) / 180;
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const tn = Math.tan(rad);
  const ct = 1 / tn;
  const sc = 1 / c;
  const cs = 1 / s;

  const liveSumText =
    activeIdentity === "pythagoras"
      ? `${(s * s).toFixed(2)} + ${(c * c).toFixed(2)} = ${(s * s + c * c).toFixed(2)}`
      : activeIdentity === "sec-tan"
        ? `1.00 + ${(tn * tn).toFixed(2)} = ${(sc * sc).toFixed(2)}`
        : `1.00 + ${(ct * ct).toFixed(2)} = ${(cs * cs).toFixed(2)}`;

  const topTitle =
    activeIdentity === "pythagoras"
      ? "sin²θ + cos²θ = 1"
      : activeIdentity === "sec-tan"
        ? "1 + tan²θ = sec²θ"
        : "1 + cot²θ = cosec²θ";

  return (
    <div className="relative h-[38dvh] min-h-[250px] max-h-[345px] w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-100 via-blue-50/40 to-slate-100 select-none">
      {/* Top Overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-2.5">
        <span className="rounded-full border border-blue-200 bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-blue-900 shadow-xs">
          {topTitle} • θ = {angleDeg}°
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

      {/* Bottom Live Area Equality Pill */}
      <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 z-10 flex flex-wrap items-center justify-between gap-1.5">
        <span className="rounded-full bg-slate-900/90 px-3 py-1 text-[11px] font-extrabold text-white shadow-xs">
          {t({
            mr: `क्षेत्रफळ बेरीज: ${liveSumText}`,
            semi: `Area Check: ${liveSumText}`,
            en: `Area Check: ${liveSumText}`,
          })}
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
          camera={{ position: [0.15, 0.25, 4.9], fov: 42 }}
        >
          <IdentityScene
            angleDeg={angleDeg}
            activeIdentity={activeIdentity}
            controlsRef={controlsRef}
          />
        </Canvas>
      </div>
    </div>
  );
}
