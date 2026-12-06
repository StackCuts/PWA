"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CircleM1Mode } from "@/data/chapters/circle";
import { useLanguage } from "@/lib/i18n";

export interface CircleTangentStageProps {
  mode: CircleM1Mode;
  r1: number;
  r2: number;
  dist: number; // for tangent-90: leg AB; for tangent-segments: centre distance d
  highlightDirectTangent?: boolean; // Set 3.2 Q5* direct common tangent CD visual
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

const fmt = (v: number) => {
  const r = Math.round(v * 10) / 10;
  return Number.isInteger(r) ? r.toString() : r.toFixed(1);
};

function Tangent90View({
  r1,
  dist,
}: {
  r1: number;
  dist: number;
}) {
  const R = 0.68;
  const cx = -0.45;
  const cy = R + 0.26; // keep tangent line + labels safely above grid y = -0.06
  const ax = cx;
  const ay = cy - R;
  const abScale = Math.max(0.95, Math.min(1.55, (dist / Math.max(1, r1)) * R));
  const bx = ax + abScale;
  const by = ay;

  const { discGeo, ringGeo } = useMemo(() => {
    return {
      discGeo: new THREE.CylinderGeometry(R, R, 0.07, 48),
      ringGeo: new THREE.TorusGeometry(R, 0.02, 12, 56),
    };
  }, [R]);
  useEffect(
    () => () => {
      discGeo.dispose();
      ringGeo.dispose();
    },
    [discGeo, ringGeo]
  );

  const rim = useMemo(() => circleRimPoints(cx, cy, R, 0.08), [cx, cy, R]);
  const hypVal = Math.hypot(r1, dist);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.06, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[cx, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.42} />
        </mesh>
        <mesh geometry={ringGeo} position={[cx, cy, 0.04]}>
          <meshStandardMaterial color="#7dd3fc" roughness={0.3} />
        </mesh>
        <Line points={rim} color="#bae6fd" lineWidth={2.2} />

        {/* Tangent Line through A and B */}
        <Line points={[[ax - 0.72, ay, 0.09], [bx + 0.45, ay, 0.09]]} color="#ffffff" lineWidth={2.8} />
        {/* Radius CA */}
        <Line points={[[cx, cy, 0.1], [ax, ay, 0.1]]} color="#34d399" lineWidth={3} />
        {/* Hypotenuse CB */}
        <Line points={[[cx, cy, 0.1], [bx, by, 0.1]]} color="#fbbf24" lineWidth={2.8} dashed dashSize={0.07} gapSize={0.04} />
        {/* Right-angle marker at A */}
        <Line points={[[ax, ay + 0.14, 0.11], [ax + 0.14, ay + 0.14, 0.11], [ax + 0.14, ay, 0.11]]} color="#fde047" lineWidth={2.2} />

        <LabelSprite text="C" position={[cx - 0.15, cy + 0.08, 0.13]} bgColor="#0f172a" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="A (90°)" position={[ax - 0.3, ay - 0.15, 0.13]} bgColor="#047857" scale={[0.56, 0.2, 1]} />
        <LabelSprite text="B" position={[bx + 0.2, by - 0.15, 0.13]} bgColor="#b45309" scale={[0.28, 0.2, 1]} />
        <LabelSprite text={`r=${fmt(r1)}`} position={[cx - 0.34, (cy + ay) / 2, 0.13]} bgColor="#047857" scale={[0.56, 0.2, 1]} />
        <LabelSprite text={`AB=${fmt(dist)}`} position={[(ax + bx) / 2, ay - 0.16, 0.13]} bgColor="#0369a1" scale={[0.64, 0.2, 1]} />
        <LabelSprite text={`BC=${hypVal.toFixed(1)}`} position={[(cx + bx) / 2 + 0.28, (cy + by) / 2 + 0.12, 0.13]} bgColor="#b45309" scale={[0.72, 0.2, 1]} />
      </group>
    </>
  );
}

function TangentSegmentsView({
  r1,
  dist,
}: {
  r1: number;
  dist: number;
}) {
  const safeDist = Math.max(r1 + 1, dist);
  const R = 0.66;
  const cx = -0.62;
  const cy = 0.82;
  const dVis = Math.max(1.05, Math.min(2.15, (safeDist / Math.max(1, r1)) * R));
  const dx = cx + dVis;
  const dy = cy;

  const cosA = R / dVis;
  const sinA = Math.sqrt(Math.max(0.01, 1 - cosA * cosA));
  const px = cx + R * cosA;
  const py = cy + R * sinA;
  const qx = px;
  const qy = cy - R * sinA;

  // Unit vectors for 90 deg marker at P
  const radUnitX = cosA;
  const radUnitY = sinA;
  const tanLen = Math.hypot(dx - px, dy - py);
  const tanUnitX = (dx - px) / tanLen;
  const tanUnitY = (dy - py) / tanLen;
  const sz = 0.12;

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.07, 48), [R]);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(cx, cy, R, 0.08), [cx, cy, R]);
  const segLen = Math.sqrt(Math.max(0, safeDist * safeDist - r1 * r1));

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[cx, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.4} />
        </mesh>
        <Line points={rim} color="#bae6fd" lineWidth={2.4} />

        {/* Radii OP & OQ */}
        <Line points={[[cx, cy, 0.1], [px, py, 0.1]]} color="#94a3b8" lineWidth={2} dashed dashSize={0.06} gapSize={0.04} />
        <Line points={[[cx, cy, 0.1], [qx, qy, 0.1]]} color="#94a3b8" lineWidth={2} dashed dashSize={0.06} gapSize={0.04} />
        {/* Bisector OD */}
        <Line points={[[cx, cy, 0.09], [dx, dy, 0.09]]} color="#fbbf24" lineWidth={2} dashed dashSize={0.06} gapSize={0.04} />

        {/* Equal Tangent Segments DP & DQ */}
        <Line points={[[px, py, 0.11], [dx, dy, 0.11]]} color="#38bdf8" lineWidth={3.2} />
        <Line points={[[qx, qy, 0.11], [dx, dy, 0.11]]} color="#34d399" lineWidth={3.2} />

        {/* Right-angle marker at P */}
        <Line
          points={[
            [px - radUnitX * sz, py - radUnitY * sz, 0.12],
            [px - radUnitX * sz + tanUnitX * sz, py - radUnitY * sz + tanUnitY * sz, 0.12],
            [px + tanUnitX * sz, py + tanUnitY * sz, 0.12],
          ]}
          color="#fde047"
          lineWidth={2}
        />

        <LabelSprite text="O" position={[cx - 0.14, cy, 0.13]} bgColor="#0f172a" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="P" position={[px, py + 0.18, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="Q" position={[qx, qy - 0.18, 0.13]} bgColor="#047857" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="D" position={[dx + 0.16, dy, 0.13]} bgColor="#b45309" scale={[0.28, 0.2, 1]} />
        <LabelSprite text={`DP = ${segLen.toFixed(1)}`} position={[(px + dx) / 2 + 0.08, (py + dy) / 2 + 0.18, 0.13]} bgColor="#0369a1" scale={[0.84, 0.2, 1]} />
        <LabelSprite text={`DQ = ${segLen.toFixed(1)}`} position={[(qx + dx) / 2 + 0.08, (qy + dy) / 2 - 0.18, 0.13]} bgColor="#047857" scale={[0.84, 0.2, 1]} />
      </group>
    </>
  );
}

function ExternalTouchView({
  r1,
  r2,
  highlightDirectTangent = false,
}: {
  r1: number;
  r2: number;
  highlightDirectTangent?: boolean;
}) {
  const maxSpan = 2.65;
  const sc = maxSpan / Math.max(4, 2 * (r1 + r2));
  const visR1 = Math.max(0.28, r1 * sc);
  const visR2 = Math.max(0.28, r2 * sc);
  const startX = -(visR1 + visR2);
  const ax = startX + visR1;
  const cx = ax + visR1;
  const bx = cx + visR2;
  const cy = Math.max(visR1, visR2) + 0.28; // keep bottom labels safely above grid
  const tanHalfH = Math.min(0.95, Math.max(visR1, visR2) + 0.2);

  // Exact direct common tangent geometry for Q5* (C on circle A, D on circle B)
  const sinTh = (visR1 - visR2) / (visR1 + visR2);
  const cosTh = Math.sqrt(Math.max(0.01, 1 - sinTh * sinTh));
  const cTopX = ax + visR1 * sinTh;
  const cTopY = cy + visR1 * cosTh;
  const dTopX = bx + visR2 * sinTh;
  const dTopY = cy + visR2 * cosTh;
  // M on BD (perpendicular from A to BD ⇒ rectangle ACDM): B + (visR2 - visR1)*(sinTh, cosTh)
  const mx = bx + (visR2 - visR1) * sinTh;
  const my = cy + (visR2 - visR1) * cosTh;

  const { geo1, geo2 } = useMemo(
    () => ({
      geo1: new THREE.CylinderGeometry(visR1, visR1, 0.07, 48),
      geo2: new THREE.CylinderGeometry(visR2, visR2, 0.07, 48),
    }),
    [visR1, visR2]
  );
  useEffect(
    () => () => {
      geo1.dispose();
      geo2.dispose();
    },
    [geo1, geo2]
  );

  const rim1 = useMemo(() => circleRimPoints(ax, cy, visR1, 0.08), [ax, cy, visR1]);
  const rim2 = useMemo(() => circleRimPoints(bx, cy, visR2, 0.08), [bx, cy, visR2]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={geo1} position={[ax, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.45} />
        </mesh>
        <mesh geometry={geo2} position={[bx, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.45} />
        </mesh>
        <Line points={rim1} color="#7dd3fc" lineWidth={2.5} />
        <Line points={rim2} color="#5eead4" lineWidth={2.5} />

        {/* Line joining centres A-E-B & Transverse Common Tangent */}
        <Line points={[[ax, cy, 0.11], [bx, cy, 0.11]]} color="#fbbf24" lineWidth={3} />
        <Line points={[[cx, cy - tanHalfH, 0.1], [cx, cy + tanHalfH, 0.1]]} color="#fb7185" lineWidth={2.2} dashed dashSize={0.07} gapSize={0.04} />

        {highlightDirectTangent && (
          <>
            {/* Direct common tangent CD + perpendicular radii AC, BD + construction AM */}
            <Line points={[[cTopX - 0.25 * cosTh, cTopY + 0.25 * sinTh, 0.12], [dTopX + 0.25 * cosTh, dTopY - 0.25 * sinTh, 0.12]]} color="#38bdf8" lineWidth={3} />
            <Line points={[[ax, cy, 0.11], [cTopX, cTopY, 0.11]]} color="#bae6fd" lineWidth={2} />
            <Line points={[[bx, cy, 0.11], [dTopX, dTopY, 0.11]]} color="#99f6e4" lineWidth={2} />
            <Line points={[[ax, cy, 0.11], [mx, my, 0.11]]} color="#34d399" lineWidth={2.4} dashed dashSize={0.06} gapSize={0.04} />
            <LabelSprite text="C" position={[cTopX - 0.1, cTopY + 0.16, 0.13]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="D" position={[dTopX + 0.1, dTopY + 0.16, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
          </>
        )}

        <LabelSprite text="A" position={[ax - 0.04, cy + 0.15, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="B" position={[bx + 0.04, cy + 0.15, 0.13]} bgColor="#047857" scale={[0.28, 0.2, 1]} />
        <LabelSprite text={highlightDirectTangent ? "E" : "C"} position={[cx, cy - 0.19, 0.13]} bgColor="#be123c" scale={[0.28, 0.2, 1]} />
        <LabelSprite text={`R=${fmt(r1)}`} position={[(ax + cx) / 2, cy - visR1 - 0.15, 0.13]} bgColor="#0369a1" scale={[0.62, 0.2, 1]} />
        <LabelSprite text={`r=${fmt(r2)}`} position={[(cx + bx) / 2, cy - visR2 - 0.15, 0.13]} bgColor="#047857" scale={[0.62, 0.2, 1]} />
      </group>
    </>
  );
}

function InternalTouchView({
  r1,
  r2,
}: {
  r1: number;
  r2: number;
}) {
  const isEqual = Math.abs(r1 - r2) < 0.05;
  const rBig = Math.max(r1, r2);
  const rSmall = Math.min(r1, r2);
  const visBig = 0.92;
  const visSmall = isEqual
    ? visBig
    : Math.max(0.24, Math.min(0.86, (rSmall / Math.max(0.5, rBig)) * visBig));
  const ax = 0;
  const cy = visBig + 0.18;
  const cx = visBig; // right extreme contact point
  const bx = isEqual ? ax : cx - visSmall;

  const { geoBig, geoSmall } = useMemo(
    () => ({
      geoBig: new THREE.CylinderGeometry(visBig, visBig, 0.05, 56),
      geoSmall: new THREE.CylinderGeometry(visSmall, visSmall, 0.08, 48),
    }),
    [visBig, visSmall]
  );
  useEffect(
    () => () => {
      geoBig.dispose();
      geoSmall.dispose();
    },
    [geoBig, geoSmall]
  );

  const rim1 = useMemo(() => circleRimPoints(ax, cy, visBig, 0.08), [ax, cy, visBig]);
  const rim2 = useMemo(() => circleRimPoints(bx, cy, visSmall, 0.1), [bx, cy, visSmall]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={geoBig} position={[ax, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.32} />
        </mesh>
        <mesh geometry={geoSmall} position={[bx, cy, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.48} />
        </mesh>
        <Line points={rim1} color="#7dd3fc" lineWidth={2.5} />
        <Line points={rim2} color="#fcd34d" lineWidth={2.6} />

        {/* Collinear A-B-C + Common Tangent at C */}
        <Line points={[[ax, cy, 0.12], [cx, cy, 0.12]]} color="#fde047" lineWidth={3} />
        <Line points={[[cx, cy - 0.95, 0.12], [cx, cy + 0.95, 0.12]]} color="#fb7185" lineWidth={2.2} dashed dashSize={0.07} gapSize={0.04} />

        {isEqual ? (
          <LabelSprite text="A = B (d=0)" position={[ax - 0.04, cy + 0.18, 0.13]} bgColor="#0369a1" scale={[0.82, 0.21, 1]} />
        ) : (
          <>
            <LabelSprite text="A" position={[ax - 0.16, cy + 0.14, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
            <LabelSprite
              text="B"
              position={[bx + (bx - ax < 0.22 ? 0.12 : 0), cy + (bx - ax < 0.22 ? 0.26 : 0.16), 0.13]}
              bgColor="#b45309"
              scale={[0.28, 0.2, 1]}
            />
          </>
        )}
        <LabelSprite text="C" position={[cx + 0.16, cy, 0.13]} bgColor="#be123c" scale={[0.28, 0.2, 1]} />
        <LabelSprite
          text={`d(A,B) = ${fmt(Math.abs(rBig - rSmall))}`}
          position={[(ax + bx) / 2, cy - 0.28, 0.13]}
          bgColor="#0f172a"
          scale={[0.98, 0.21, 1]}
        />
      </group>
    </>
  );
}

function CircleScene({
  mode,
  r1,
  r2,
  dist,
  highlightDirectTangent,
  controlsRef,
}: CircleTangentStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera, invalidate } = useThree();

  useEffect(() => {
    camera.position.set(0.05, 0.92, 4.25);
    controlsRef.current?.target.set(
      mode === "internal-touch" ? 0.1 : mode === "tangent-segments" ? 0.1 : 0,
      mode === "internal-touch" ? 0.96 : 0.72,
      0
    );
    controlsRef.current?.update();
    controlsRef.current?.saveState();
    invalidate();
  }, [mode, camera, controlsRef, invalidate]);

  useEffect(() => {
    invalidate();
  }, [r1, r2, dist, highlightDirectTangent, invalidate]);

  return (
    <>
      {mode === "tangent-segments" ? (
        <TangentSegmentsView r1={r1} dist={dist} />
      ) : mode === "external-touch" ? (
        <ExternalTouchView
          r1={r1}
          r2={r2}
          highlightDirectTangent={highlightDirectTangent}
        />
      ) : mode === "internal-touch" ? (
        <InternalTouchView r1={r1} r2={r2} />
      ) : (
        <Tangent90View r1={r1} dist={dist} />
      )}
      <StageOrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 0.72, 0]}
        enablePan={false}
        minDistance={2.5}
        maxDistance={6.2}
        maxPolarAngle={Math.PI * 0.49}
      />
    </>
  );
}

export function CircleTangentStage({
  mode,
  r1,
  r2,
  dist,
  highlightDirectTangent = false,
}: CircleTangentStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const safeDist = Math.max(r1 + 1, dist);
  const segLen = Math.sqrt(Math.max(0, safeDist * safeDist - r1 * r1));
  const hypVal = Math.hypot(r1, dist);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-b from-slate-900 via-sky-950 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0.05, 0.92, 4.25], fov: 44 }}
      >
        <CircleScene
          mode={mode}
          r1={r1}
          r2={r2}
          dist={dist}
          highlightDirectTangent={highlightDirectTangent}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-118px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-sky-300">
          {mode === "tangent-90"
            ? `CA⊥AB (90°) ⇒ BC = √(${fmt(r1)}²+${fmt(dist)}²) = ${hypVal.toFixed(1)}`
            : mode === "tangent-segments"
              ? `DP = DQ = √(${fmt(safeDist)}²−${fmt(r1)}²) = ${segLen.toFixed(1)}`
              : mode === "external-touch"
                ? `External Touch: d(A,B) = ${fmt(r1)}+${fmt(r2)} = ${fmt(r1 + r2)}`
                : `Internal Touch: d(A,B) = |${fmt(r1)}−${fmt(r2)}| = ${fmt(Math.abs(r1 - r2))}`}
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
