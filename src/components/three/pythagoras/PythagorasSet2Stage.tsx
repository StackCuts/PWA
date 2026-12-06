"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { PythagorasM4Mode } from "@/data/chapters/pythagoras-ps2";
import { useLanguage } from "@/lib/i18n";

export interface PythagorasSet2StageProps {
  mode: PythagorasM4Mode;
  splitPct: number; // interactive highlight control (e.g. centroid / partition view)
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

function makePolyGeo(pts: [number, number][], depth = 0.08) {
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => {
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
}

function Equilateral13View({
  controlsRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const baseW = 2.4;
  const h = (Math.sqrt(3) / 2) * baseW; // ~2.08 -> scale to ~1.5
  const s = 1.5 / h;
  const qx = (-baseW / 2) * s;
  const rx = (baseW / 2) * s;
  const py = 1.5;
  const tx = 0;
  const sx = qx + (rx - qx) / 3; // QS = 1/3 QR

  const triGeo = useMemo(
    () => makePolyGeo([[0, py], [qx, 0], [rx, 0]], 0.08),
    [qx, rx]
  );
  useEffect(() => () => triGeo.dispose(), [triGeo]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={triGeo}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.84} />
        </mesh>
        <Line points={[[0, py, 0.1], [qx, 0, 0.1], [rx, 0, 0.1], [0, py, 0.1]]} color="#ffffff" lineWidth={2.5} />
        <Line points={[[0, py, 0.11], [tx, 0, 0.11]]} color="#fde047" lineWidth={2.6} dashed dashSize={0.07} gapSize={0.04} />
        <Line points={[[0, py, 0.12], [sx, 0, 0.12]]} color="#f59e0b" lineWidth={3} />
        <Line points={[[sx, 0, 0.13], [tx, 0, 0.13]]} color="#fb7185" lineWidth={4} />

        <LabelSprite text="P" position={[0, py + 0.16, 0.13]} bgColor="#0f172a" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="Q" position={[qx - 0.14, -0.04, 0.13]} bgColor="#0f766e" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="S" position={[sx, -0.2, 0.13]} bgColor="#b45309" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="T" position={[tx + 0.04, -0.2, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="R" position={[rx + 0.14, -0.04, 0.13]} bgColor="#0f766e" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="ST = QR/6" position={[sx + 0.3, 0.28, 0.14]} bgColor="#be123c" scale={[0.82, 0.21, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.68, 0]} enablePan={false} minDistance={2.5} maxDistance={6.2} maxPolarAngle={Math.PI * 0.56} />
    </>
  );
}

function Trapezium15View({
  controlsRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  // Scale AB=25 -> 2.4, h=12 -> 1.15, AD=BC=15, DC=7 -> 0.67
  const sc = 2.4 / 25;
  const ax = -12.5 * sc;
  const bx = 12.5 * sc;
  const dx = -3.5 * sc;
  const cx = 3.5 * sc;
  const dy = 12 * sc;

  const trapGeo = useMemo(
    () => makePolyGeo([[dx, dy], [cx, dy], [bx, 0], [ax, 0]], 0.08),
    [ax, bx, cx, dx, dy]
  );
  useEffect(() => () => trapGeo.dispose(), [trapGeo]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={trapGeo}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.78} />
        </mesh>
        <Line points={[[ax, 0, 0.1], [dx, dy, 0.1], [cx, dy, 0.1], [bx, 0, 0.1], [ax, 0, 0.1]]} color="#ffffff" lineWidth={2.5} />
        {/* Diagonals BD and AC */}
        <Line points={[[bx, 0, 0.11], [dx, dy, 0.11]]} color="#fde047" lineWidth={2.5} />
        <Line points={[[ax, 0, 0.11], [cx, dy, 0.11]]} color="#fde047" lineWidth={2.5} />
        {/* Height h = 12 */}
        <Line points={[[dx, dy, 0.12], [dx, 0, 0.12]]} color="#34d399" lineWidth={2.4} dashed dashSize={0.07} gapSize={0.04} />

        <LabelSprite text="D" position={[dx - 0.19, dy + 0.11, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="C" position={[cx + 0.19, dy + 0.11, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="A" position={[ax - 0.14, -0.04, 0.13]} bgColor="#0f766e" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="B" position={[bx + 0.14, -0.04, 0.13]} bgColor="#0f766e" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="DC=7" position={[0, dy + 0.23, 0.13]} bgColor="#0f172a" scale={[0.58, 0.2, 1]} />
        <LabelSprite text="h=12" position={[dx - 0.25, dy * 0.45, 0.13]} bgColor="#047857" scale={[0.56, 0.2, 1]} />
        <LabelSprite text="AB = 25" position={[0, -0.2, 0.13]} bgColor="#0f766e" scale={[0.72, 0.21, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.56, 0]} enablePan={false} minDistance={2.5} maxDistance={6.2} maxPolarAngle={Math.PI * 0.56} />
    </>
  );
}

function Centroid21View({
  controlsRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const bx = -0.85;
  const cx = 0.85;
  const ay = 1.48;
  const gy = ay / 3; // centroid G is 1/3 above base (AG = 2/3, GD = 1/3)

  const triGeo = useMemo(() => makePolyGeo([[0, ay], [bx, 0], [cx, 0]], 0.08), [bx, cx]);
  useEffect(() => () => triGeo.dispose(), [triGeo]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={triGeo}>
          <meshStandardMaterial color="#0f766e" roughness={0.35} transparent opacity={0.85} />
        </mesh>
        <Line points={[[0, ay, 0.1], [bx, 0, 0.1], [cx, 0, 0.1], [0, ay, 0.1]]} color="#ffffff" lineWidth={2.5} />
        {/* Upper AG = 8 cm (2 parts) in Amber */}
        <Line points={[[0, ay, 0.12], [0, gy, 0.12]]} color="#fbbf24" lineWidth={3.5} />
        {/* Lower GD = 4 cm (1 part) in Sky */}
        <Line points={[[0, gy, 0.12], [0, 0, 0.12]]} color="#38bdf8" lineWidth={3.5} />

        <LabelSprite text="A" position={[0, ay + 0.16, 0.13]} bgColor="#0f172a" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="G (Centroid)" position={[0.42, gy, 0.13]} bgColor="#b45309" scale={[0.92, 0.21, 1]} />
        <LabelSprite text="AG = 8 (2/3)" position={[-0.48, (ay + gy) / 2, 0.13]} bgColor="#b45309" scale={[0.88, 0.21, 1]} />
        <LabelSprite text="GD = 4 (1/3)" position={[-0.48, gy / 2, 0.13]} bgColor="#0369a1" scale={[0.88, 0.21, 1]} />
        <LabelSprite text="Base = 10" position={[0, -0.2, 0.13]} bgColor="#047857" scale={[0.78, 0.21, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.68, 0]} enablePan={false} minDistance={2.5} maxDistance={6.2} maxPolarAngle={Math.PI * 0.56} />
    </>
  );
}

function MedianRightsView({
  controlsRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const ax = -0.75;
  const bx = -0.75;
  const by = 1.38;
  const cx = 1.05;
  const mx = (ax + bx) / 2;
  const my = by / 2;
  const lx = (ax + cx) / 2;
  const ly = 0;

  const triGeo = useMemo(() => makePolyGeo([[bx, by], [ax, 0], [cx, 0]], 0.08), [ax, bx, cx]);
  useEffect(() => () => triGeo.dispose(), [triGeo]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={triGeo}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.84} />
        </mesh>
        <Line points={[[bx, by, 0.1], [ax, 0, 0.1], [cx, 0, 0.1], [bx, by, 0.1]]} color="#ffffff" lineWidth={2.5} />
        <Line points={[[ax, 0.16, 0.1], [ax + 0.16, 0.16, 0.1], [ax + 0.16, 0, 0.1]]} color="#fde047" lineWidth={2} />
        {/* Median BL & CM */}
        <Line points={[[bx, by, 0.12], [lx, ly, 0.12]]} color="#34d399" lineWidth={3} />
        <Line points={[[cx, 0, 0.12], [mx, my, 0.12]]} color="#fbbf24" lineWidth={3} />

        <LabelSprite text="B" position={[bx - 0.14, by + 0.08, 0.13]} bgColor="#0f172a" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="A (90°)" position={[ax - 0.25, -0.04, 0.13]} bgColor="#047857" scale={[0.56, 0.2, 1]} />
        <LabelSprite text="C" position={[cx + 0.14, -0.04, 0.13]} bgColor="#0f766e" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="M" position={[mx - 0.15, my, 0.13]} bgColor="#b45309" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="L" position={[lx, -0.19, 0.13]} bgColor="#047857" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="4(BL²+CM²) = 5BC²" position={[0.45, by * 0.72, 0.13]} bgColor="#0f172a" scale={[1.38, 0.22, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.62, 0]} enablePan={false} minDistance={2.5} maxDistance={6.2} maxPolarAngle={Math.PI * 0.56} />
    </>
  );
}

function Set2Scene({
  mode,
  splitPct,
  controlsRef,
}: PythagorasSet2StageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();
  useEffect(() => {
    invalidate();
  }, [mode, splitPct, invalidate]);

  if (mode === "trapezium-15") return <Trapezium15View controlsRef={controlsRef} />;
  if (mode === "centroid-21") return <Centroid21View controlsRef={controlsRef} />;
  if (mode === "median-rights") return <MedianRightsView controlsRef={controlsRef} />;
  return <Equilateral13View controlsRef={controlsRef} />;
}

export function PythagorasSet2Stage({
  mode,
  splitPct,
}: PythagorasSet2StageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-teal-200/80 bg-gradient-to-b from-slate-900 via-teal-950 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 0.88, 4.25], fov: 44 }}
      >
        <Set2Scene mode={mode} splitPct={splitPct} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-118px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-teal-300">
          {mode === "equilateral-13"
            ? "Q7★ & Q16★: ST = QR/6 ⇒ 9PS² = 7PQ²"
            : mode === "trapezium-15"
              ? "Q15: BD=20, h=12, DC=7 ⇒ Area = 192"
              : mode === "centroid-21"
                ? "Q14★: AD = 12 ⇒ Centroid AG = 8 cm"
                : "Q11★: 4(BL² + CM²) = 5 BC²"}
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
