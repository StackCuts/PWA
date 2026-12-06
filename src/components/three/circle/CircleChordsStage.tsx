"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CircleM3Mode } from "@/data/chapters/circle-chords";
import { useLanguage } from "@/lib/i18n";

export interface CircleChordsStageProps {
  mode: CircleM3Mode;
  param: number; // angle 35..115 or segment 3..9 depending on mode
}

function LabelSprite({
  text,
  position,
  bgColor = "#0f172a",
  scale = [0.76, 0.24, 1],
}: {
  text: string;
  position: [number, number, number];
  bgColor?: string;
  scale?: [number, number, number];
}) {
  const sw = scale[0];
  const sh = scale[1];
  const texture = useMemo(() => {
    const ch = 88;
    const cw = Math.max(96, Math.round(ch * (sw / Math.max(0.1, sh))));
    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(6, 6, cw - 12, ch - 12, 20);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 32px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, cw / 2, ch / 2 + 1, cw - 24);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor, sw, sh]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={scale}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function circleRimPoints(cx: number, cy: number, r: number, z = 0.08, segs = 64) {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segs; i++) {
    const th = (i / segs) * Math.PI * 2;
    pts.push([cx + r * Math.cos(th), cy + r * Math.sin(th), z]);
  }
  return pts;
}

function arcPoints(
  cx: number,
  cy: number,
  r: number,
  degStart: number,
  degEnd: number,
  z = 0.1,
  segs = 32
) {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segs; i++) {
    const deg = degStart + ((degEnd - degStart) * i) / segs;
    const th = (deg * Math.PI) / 180;
    pts.push([cx + r * Math.cos(th), cy + r * Math.sin(th), z]);
  }
  return pts;
}

function TangentSecantAngleView({ angleDeg }: { angleDeg: number }) {
  // Textbook Fig. 3.65: B at bottom (-90°), horizontal tangent BC to right,
  // chord BA intercepts arc ADB of measure 2*angleDeg => polar A = -90° + 2*angleDeg
  const theta = Math.max(35, Math.min(115, angleDeg));
  const R = 0.92;
  const cy = 1.04;
  const degB = -90;
  const degA = -90 + 2 * theta;
  const degT = 165; // fixed point on alternate arc opposite to arc ADB

  const pt = (d: number): [number, number] => [
    R * Math.cos((d * Math.PI) / 180),
    cy + R * Math.sin((d * Math.PI) / 180),
  ];

  const [bx, by] = pt(degB);
  const [ax, ay] = pt(degA);
  const [tx, ty] = pt(degT);

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.06, 56), [R]);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(0, cy, R, 0.08), [cy, R]);
  const hiArc = useMemo(
    () => arcPoints(0, cy, R + 0.015, degB, degA, 0.11),
    [cy, R, degB, degA]
  );

  // Small angle arc at B from horizontal right (0°) to chord B->A
  const chordDirDeg = (Math.atan2(ay - by, ax - bx) * 180) / Math.PI;
  const tangentAngArc = useMemo(
    () => arcPoints(bx, by, 0.28, 0, chordDirDeg, 0.12, 16),
    [bx, by, chordDirDeg]
  );

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid
        position={[0, -0.04, 0]}
        args={[7, 7]}
        cellSize={0.5}
        cellColor="#cbd5e1"
        sectionColor="#94a3b8"
        fadeDistance={7}
      />

      <group>
        <mesh geometry={discGeo} position={[0, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.34} />
        </mesh>
        <Line points={rim} color="#7dd3fc" lineWidth={2.2} />
        <Line points={hiArc} color="#fbbf24" lineWidth={4} />

        {/* Horizontal Tangent E-B-C at bottom */}
        <Line points={[[-1.32, by, 0.11], [1.32, by, 0.11]]} color="#fbbf24" lineWidth={3} />
        {/* Chord BA & inscribed alternate angle ATB */}
        <Line points={[[bx, by, 0.12], [ax, ay, 0.12]]} color="#ffffff" lineWidth={3} />
        <Line points={[[ax, ay, 0.11], [tx, ty, 0.11], [bx, by, 0.11]]} color="#34d399" lineWidth={2.8} />
        <Line points={tangentAngArc} color="#fbbf24" lineWidth={2.5} />

        <LabelSprite text="A" position={[ax + 0.15, ay + 0.1, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="B" position={[bx, by - 0.16, 0.13]} bgColor="#b45309" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="C" position={[1.38, by - 0.14, 0.13]} bgColor="#b45309" scale={[0.28, 0.2, 1]} />
        <LabelSprite text={`T (${theta.toFixed(0)}°)`} position={[tx - 0.22, ty + 0.08, 0.13]} bgColor="#047857" scale={[0.64, 0.2, 1]} />
        <LabelSprite
          text={`∠ABC = ∠ATB = ${theta.toFixed(0)}° (arc ${(2 * theta).toFixed(0)}°)`}
          position={[0, cy - R - 0.42, 0.13]}
          bgColor="#0f172a"
          scale={[1.85, 0.21, 1]}
        />
      </group>
    </>
  );
}

function InternalChordsView({ aeVal }: { aeVal: number }) {
  // Textbook Fig. 3.67 / Set 3.5 Q2 / PS 3 Q1(7): Chords AB & CD intersect internally at E
  // Fix EB = 6, CE = 4 => ED = (ae * 6) / 4 = 1.5 * ae
  const ae = Math.max(3, Math.min(9, aeVal));
  const eb = 6;
  const ce = 4;
  const ed = (ae * eb) / ce;

  const R = 0.92;
  const cy = 0.98;
  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.06, 56), [R]);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(0, cy, R, 0.08), [cy, R]);

  // Vary intersection point E slightly with `ae` along chord A->B while keeping points exact on circle
  const degA = 148;
  const degB = -24;
  const degC = -132;
  const degD = 32;
  const pt = (d: number): [number, number] => [
    R * Math.cos((d * Math.PI) / 180),
    cy + R * Math.sin((d * Math.PI) / 180),
  ];
  const [ax, ay] = pt(degA);
  const [bx, by] = pt(degB);
  const shift = ((ae - 6) / 6) * 14;
  const [cx, cyP] = pt(degC + shift);
  const [dx, dy] = pt(degD - shift * 0.6);

  // Exact intersection E of AB and CD
  const denom = (ax - bx) * (cyP - dy) - (ay - by) * (cx - dx);
  const t = ((ax - cx) * (cyP - dy) - (ay - cyP) * (cx - dx)) / denom;
  const ex = ax + t * (bx - ax);
  const ey = ay + t * (by - ay);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid
        position={[0, -0.04, 0]}
        args={[7, 7]}
        cellSize={0.5}
        cellColor="#cbd5e1"
        sectionColor="#94a3b8"
        fadeDistance={7}
      />

      <group>
        <mesh geometry={discGeo} position={[0, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.34} />
        </mesh>
        <Line points={rim} color="#7dd3fc" lineWidth={2.2} />

        {/* Chord AB & Chord CD */}
        <Line points={[[ax, ay, 0.11], [bx, by, 0.11]]} color="#fbbf24" lineWidth={3.2} />
        <Line points={[[cx, cyP, 0.11], [dx, dy, 0.11]]} color="#34d399" lineWidth={3.2} />
        {/* Dashed auxiliary similarity chords AC & BD */}
        <Line points={[[ax, ay, 0.1], [cx, cyP, 0.1]]} color="#94a3b8" lineWidth={1.8} dashed dashSize={0.06} gapSize={0.04} />
        <Line points={[[bx, by, 0.1], [dx, dy, 0.1]]} color="#94a3b8" lineWidth={1.8} dashed dashSize={0.06} gapSize={0.04} />

        <LabelSprite text="A" position={[ax - 0.15, ay + 0.08, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="B" position={[bx + 0.15, by - 0.06, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="C" position={[cx - 0.14, cyP - 0.1, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="D" position={[dx + 0.15, dy + 0.08, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="E" position={[ex, ey + 0.17, 0.13]} bgColor="#be123c" scale={[0.28, 0.2, 1]} />
        <LabelSprite
          text={`AE(${ae.toFixed(1).replace(/\.0$/, "")})×EB(${eb}) = CE(${ce})×ED(${ed.toFixed(1).replace(/\.0$/, "")})`}
          position={[0, cy - R - 0.22, 0.13]}
          bgColor="#0f172a"
          scale={[1.95, 0.21, 1]}
        />
      </group>
    </>
  );
}

function ExternalChordsView({ param }: { param: number }) {
  // Textbook Fig. 3.68 / Fig. 3.80 (Set 3.5 Q4: PQ = 6, QR = 10, PS = 8 -> PT = 12, TS = 4)
  const pq = Math.max(3, Math.min(9, param));
  const R = 0.88;
  const cy = 0.98;
  const offsetX = -0.3;

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.06, 56), [R]);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(offsetX, cy, R, 0.08), [offsetX, cy, R]);

  // Secants meeting outside at P (to the right of circle)
  const pxLocal = 1.46;
  const halfSpreadDeg = 16 + (pq - 3) * 1.1;
  const solveSecant = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);
    const Bcoef = 2 * pxLocal * cosA;
    const Ccoef = pxLocal * pxLocal - R * R;
    const discr = Math.sqrt(Math.max(0.01, Bcoef * Bcoef - 4 * Ccoef));
    const tNear = (Bcoef - discr) / 2;
    const tFar = (Bcoef + discr) / 2;
    return {
      near: [offsetX + pxLocal - tNear * cosA, cy + tNear * sinA] as [number, number],
      far: [offsetX + pxLocal - tFar * cosA, cy + tFar * sinA] as [number, number],
    };
  };

  const upper = solveSecant(halfSpreadDeg);
  const lower = solveSecant(-halfSpreadDeg + 3);
  const px = offsetX + pxLocal;

  // Dynamic numeric identity matching PQ * PR = PS * PT (keep PR = PQ + 10, PS = 8)
  const pr = pq + 10;
  const ptLen = (pq * pr) / 8;

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid
        position={[0, -0.04, 0]}
        args={[7, 7]}
        cellSize={0.5}
        cellColor="#cbd5e1"
        sectionColor="#94a3b8"
        fadeDistance={7}
      />

      <group>
        <mesh geometry={discGeo} position={[offsetX, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.34} />
        </mesh>
        <Line points={rim} color="#7dd3fc" lineWidth={2.2} />

        {/* Upper secant P-S-T and lower secant P-Q-R */}
        <Line points={[[upper.far[0], upper.far[1], 0.11], [px, cy, 0.11]]} color="#fbbf24" lineWidth={3} />
        <Line points={[[lower.far[0], lower.far[1], 0.11], [px, cy, 0.11]]} color="#34d399" lineWidth={3} />
        {/* Dashed auxiliary chords (similarity △PTR ~ △PSQ or △ADE ~ △CBE) */}
        <Line points={[[upper.far[0], upper.far[1], 0.1], [lower.near[0], lower.near[1], 0.1]]} color="#94a3b8" lineWidth={1.7} dashed dashSize={0.06} gapSize={0.04} />
        <Line points={[[lower.far[0], lower.far[1], 0.1], [upper.near[0], upper.near[1], 0.1]]} color="#94a3b8" lineWidth={1.7} dashed dashSize={0.06} gapSize={0.04} />

        <LabelSprite text="T" position={[upper.far[0] - 0.14, upper.far[1] + 0.1, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="S" position={[upper.near[0] + 0.04, upper.near[1] + 0.15, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="R" position={[lower.far[0] - 0.14, lower.far[1] - 0.1, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="Q" position={[lower.near[0] + 0.04, lower.near[1] - 0.15, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="P" position={[px + 0.16, cy, 0.13]} bgColor="#be123c" scale={[0.28, 0.2, 1]} />
        <LabelSprite
          text={`PQ(${pq.toFixed(1).replace(/\.0$/, "")})×PR(${pr.toFixed(1).replace(/\.0$/, "")}) = PS(8)×PT(${ptLen.toFixed(1).replace(/\.0$/, "")})`}
          position={[0, cy - R - 0.22, 0.13]}
          bgColor="#0f172a"
          scale={[2.05, 0.21, 1]}
        />
      </group>
    </>
  );
}

function TangentSecantSegView({ param }: { param: number }) {
  // Textbook Fig. 3.69 / Fig. 3.77: Exterior point E on left (or P on right), tangent ET, secant E-A-B
  // Adjust exterior distance smoothly based on `param` (3..9) while keeping ET strictly tangent (OT ⊥ ET)
  const clamped = Math.max(3, Math.min(9, param));
  const R = 0.88;
  const cy = 0.98;
  const cx = 0.28;
  const distE = 1.25 + (clamped - 3) * 0.065; // 1.25..1.64 from circle center to E (left)
  const ex = cx - distE;
  const ey = cy;

  // Exact tangent point T (lower half): cos(alpha) = R / distE
  const alpha = Math.acos(R / distE);
  const tx = cx - R * Math.cos(alpha);
  const ty = cy - R * Math.sin(alpha);

  // Secant ray upward through circle at A and B
  const tilt = (20 * Math.PI) / 180;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  const Bcoef = 2 * distE * cosT;
  const Ccoef = distE * distE - R * R;
  const discr = Math.sqrt(Math.max(0.01, Bcoef * Bcoef - 4 * Ccoef));
  const tNear = (Bcoef - discr) / 2;
  const tFar = (Bcoef + discr) / 2;
  const ax = ex + tNear * cosT;
  const ay = ey + tNear * sinT;
  const bx = ex + tFar * cosT;
  const by = ey + tFar * sinT;

  // Right angle marker at T (radius C-T ⊥ tangent E-T)
  const tLen = Math.hypot(ex - tx, ey - ty);
  const ux = (ex - tx) / tLen;
  const uy = (ey - ty) / tLen;
  const vx = (cx - tx) / R;
  const vy = (cy - ty) / R;
  const sz = 0.12;

  // Sample textbook ratio: keep PT = 12 when PQ = 8 -> PS = 18; generally PT = sqrt(PQ * (PQ+10))
  const eaNum = clamped;
  const abNum = 10;
  const ebNum = eaNum + abNum;
  const etNum = Math.sqrt(eaNum * ebNum);

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.06, 56), [R]);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(cx, cy, R, 0.08), [cx, cy, R]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid
        position={[0, -0.04, 0]}
        args={[7, 7]}
        cellSize={0.5}
        cellColor="#cbd5e1"
        sectionColor="#94a3b8"
        fadeDistance={7}
      />

      <group>
        <mesh geometry={discGeo} position={[cx, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.34} />
        </mesh>
        <Line points={rim} color="#7dd3fc" lineWidth={2.2} />

        {/* Radius C-T + Secant E-A-B + Tangent E-T */}
        <Line points={[[cx, cy, 0.1], [tx, ty, 0.1]]} color="#94a3b8" lineWidth={2} dashed dashSize={0.06} gapSize={0.04} />
        <Line points={[[ex, ey, 0.11], [bx, by, 0.11]]} color="#34d399" lineWidth={3.2} />
        <Line points={[[ex, ey, 0.11], [tx, ty, 0.11]]} color="#fbbf24" lineWidth={3.2} />
        <Line
          points={[
            [tx + ux * sz, ty + uy * sz, 0.12],
            [tx + ux * sz + vx * sz, ty + uy * sz + vy * sz, 0.12],
            [tx + vx * sz, ty + vy * sz, 0.12],
          ]}
          color="#fde047"
          lineWidth={2}
        />

        <LabelSprite text="E" position={[ex - 0.15, ey, 0.13]} bgColor="#be123c" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="A" position={[ax - 0.06, ay + 0.15, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="B" position={[bx + 0.14, by + 0.08, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="T (90°)" position={[tx - 0.04, ty - 0.18, 0.13]} bgColor="#b45309" scale={[0.56, 0.19, 1]} />
        <LabelSprite
          text={`EA(${eaNum.toFixed(1).replace(/\.0$/, "")})×EB(${ebNum.toFixed(1).replace(/\.0$/, "")}) ≈ ET² (${etNum.toFixed(1).replace(/\.0$/, "")}²)`}
          position={[0, cy - R - 0.26, 0.13]}
          bgColor="#0f172a"
          scale={[2.05, 0.21, 1]}
        />
      </group>
    </>
  );
}

function ChordsScene({
  mode,
  param,
  controlsRef,
}: CircleChordsStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera, invalidate } = useThree();

  useEffect(() => {
    camera.position.set(0, 1.04, 4.72);
    controlsRef.current?.target.set(0, 1.0, 0);
    controlsRef.current?.update();
    controlsRef.current?.saveState();
    invalidate();
  }, [mode, camera, controlsRef, invalidate]);

  useEffect(() => {
    invalidate();
  }, [param, invalidate]);

  return (
    <>
      {mode === "internal-chords" ? (
        <InternalChordsView aeVal={param} />
      ) : mode === "external-chords" ? (
        <ExternalChordsView param={param} />
      ) : mode === "tangent-secant-segment" ? (
        <TangentSecantSegView param={param} />
      ) : (
        <TangentSecantAngleView angleDeg={param} />
      )}
      <StageOrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 1.0, 0]}
        enablePan={false}
        minDistance={2.5}
        maxDistance={6.6}
        maxPolarAngle={Math.PI * 0.49}
      />
    </>
  );
}

export function CircleChordsStage({ mode, param }: CircleChordsStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const deg = Math.max(35, Math.min(115, param));
  const seg = Math.max(3, Math.min(9, param));
  const ptVal = Math.sqrt(seg * (seg + 10));

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-b from-slate-900 via-sky-950 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.04, 4.72], fov: 44 }}
      >
        <ChordsScene mode={mode} param={param} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-sky-300">
          {mode === "tangent-secant-angle"
            ? `∠ABC = ½ m(arc ${(2 * deg).toFixed(0)}°) = ${deg.toFixed(0)}° = ∠ATB`
            : mode === "internal-chords"
              ? `Inside Chords: AE(${seg.toFixed(1).replace(/\.0$/, "")})×6 = 4×ED(${((seg * 6) / 4).toFixed(1).replace(/\.0$/, "")})`
              : mode === "external-chords"
                ? `Outside Chords: PQ(${seg.toFixed(1).replace(/\.0$/, "")})×PR(${(seg + 10).toFixed(1).replace(/\.0$/, "")}) = 8×PT(${((seg * (seg + 10)) / 8).toFixed(1).replace(/\.0$/, "")})`
                : `Tangent-Secant: EA×EB = ET² ≈ ${ptVal.toFixed(1)}²`}
        </div>
      </div>

      {/* Top-Right Controls */}
      <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? "Shrink 3D canvas" : "Expand 3D canvas"}
          className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-slate-800 shadow-xs hover:bg-white cursor-pointer"
        >
          {expanded ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
        </button>
        <button
          type="button"
          onClick={() => controlsRef.current?.reset()}
          aria-label="Reset 3D view"
          className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-800 shadow-xs hover:bg-white cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          {t({ mr: "रीसेट", semi: "Reset", en: "Reset" })}
        </button>
      </div>
    </div>
  );
}
