"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { SimilarityScaleAreaMode } from "@/data/chapters/similarity-areas";
import { useLanguage } from "@/lib/i18n";

export interface SimilarityScaleAreaStageProps {
  mode: SimilarityScaleAreaMode;
  k: number; // 2, 3, or 4
}

function LabelSprite({
  text,
  position,
  bgColor = "#0f172a",
  fgColor = "#ffffff",
  scale = [0.68, 0.25, 1],
}: {
  text: string;
  position: [number, number, number];
  bgColor?: string;
  fgColor?: string;
  scale?: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 112;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(10, 12, 380, 88, 22);
      ctx.fill();
      ctx.fillStyle = fgColor;
      ctx.font = "bold 36px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 200, 56, 352);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor, fgColor]);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return (
    <sprite position={position} scale={scale}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function FlatTri({
  ax,
  ay,
  bx,
  by,
  cx,
  cy,
  color,
  opacity = 0.65,
  z = 0,
}: {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  cx: number;
  cy: number;
  color: string;
  opacity?: number;
  z?: number;
}) {
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const verts = new Float32Array([ax, ay, z, bx, by, z, cx, cy, z]);
    g.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    g.computeVertexNormals();
    return g;
  }, [ax, ay, bx, by, cx, cy, z]);

  useEffect(() => () => geom.dispose(), [geom]);

  return (
    <mesh geometry={geom}>
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function FlatQuad({
  p1,
  p2,
  p3,
  p4,
  color,
  opacity = 0.55,
  z = 0,
}: {
  p1: [number, number];
  p2: [number, number];
  p3: [number, number];
  p4: [number, number];
  color: string;
  opacity?: number;
  z?: number;
}) {
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const verts = new Float32Array([
      p1[0],
      p1[1],
      z,
      p2[0],
      p2[1],
      z,
      p3[0],
      p3[1],
      z,
      p1[0],
      p1[1],
      z,
      p3[0],
      p3[1],
      z,
      p4[0],
      p4[1],
      z,
    ]);
    g.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    g.computeVertexNormals();
    return g;
  }, [p1, p2, p3, p4, z]);

  useEffect(() => () => geom.dispose(), [geom]);

  return (
    <mesh geometry={geom}>
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/** Generates k×k grid subdivisions inside triangle (ax,ay)-(bx,by)-(cx,cy) to show k² area tiling */
function TiledSimilarGridLines({
  ax,
  ay,
  bx,
  by,
  cx,
  cy,
  n,
  color = "#b45309",
}: {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  cx: number;
  cy: number;
  n: number;
  color?: string;
}) {
  const segs: [[number, number, number], [number, number, number]][] = [];
  const lerp = (x0: number, y0: number, x1: number, y1: number, t: number): [number, number, number] => [
    x0 + (x1 - x0) * t,
    y0 + (y1 - y0) * t,
    0.015,
  ];
  for (let i = 1; i < n; i++) {
    const t = i / n;
    // Horizontal lines parallel to BC
    segs.push([lerp(ax, ay, bx, by, t), lerp(ax, ay, cx, cy, t)]);
    // Slanted lines parallel to AC
    segs.push([lerp(ax, ay, bx, by, t), lerp(bx, by, cx, cy, 1 - t)]);
    // Slanted lines parallel to AB
    segs.push([lerp(ax, ay, cx, cy, t), lerp(cx, cy, bx, by, 1 - t)]);
  }
  return (
    <>
      {segs.map((pts, idx) => (
        <Line key={idx} points={pts} color={color} lineWidth={1.6} />
      ))}
    </>
  );
}

function ScaleAreaScene({
  mode,
  k,
  controlsRef,
}: {
  mode: SimilarityScaleAreaMode;
  k: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();
  useEffect(() => {
    invalidate();
  }, [mode, k, invalidate]);

  const n = Math.max(2, Math.min(4, Math.round(k)));

  // Trapezium mode (Ex. 3 & Q11)
  if (mode === "ps1-trapezium") {
    const ax = -0.82;
    const ay = 1.18;
    const bx = 0.82;
    const by = 1.18;
    const dx = -1.38;
    const dy = -0.04;
    const cx = 1.38;
    const cy = -0.04;
    // Diagonals AC and BD intersect at P: yP = 1.18 * 1.38 / (0.82+1.38) ≈ 0.74
    const py = 0.728;
    const px = 0;

    return (
      <>
        <ambientLight intensity={0.95} />
        {/* Trapezium base outline */}
        <Line
          points={[
            [ax, ay, 0],
            [bx, by, 0],
            [cx, cy, 0],
            [dx, dy, 0],
            [ax, ay, 0],
          ]}
          color="#334155"
          lineWidth={2}
        />
        {/* Upper similar triangle APB */}
        <FlatTri ax={ax} ay={ay} bx={bx} by={by} cx={px} cy={py} color="#10b981" opacity={0.62} z={0.005} />
        {/* Lower similar triangle CPD */}
        <FlatTri ax={dx} ay={dy} bx={cx} by={cy} cx={px} cy={py} color="#f59e0b" opacity={0.58} z={0.005} />
        {/* Diagonals */}
        <Line points={[[ax, ay, 0.015], [cx, cy, 0.015]]} color="#047857" lineWidth={2.5} />
        <Line points={[[bx, by, 0.015], [dx, dy, 0.015]]} color="#b45309" lineWidth={2.5} />

        <LabelSprite text="A" position={[ax - 0.16, ay + 0.12, 0.04]} scale={[0.28, 0.2, 1]} />
        <LabelSprite text="B" position={[bx + 0.16, by + 0.12, 0.04]} scale={[0.28, 0.2, 1]} />
        <LabelSprite text="P" position={[0, py + 0.18, 0.04]} bgColor="#047857" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="D" position={[dx - 0.16, dy, 0.04]} scale={[0.28, 0.2, 1]} />
        <LabelSprite text="C" position={[cx + 0.16, cy, 0.04]} scale={[0.28, 0.2, 1]} />
        <LabelSprite
          text="A(APB)/A(CPD) = AB²/CD²"
          position={[0, 1.54, 0.04]}
          bgColor="#047857"
          scale={[1.65, 0.28, 1]}
        />

        <Grid position={[0, -0.1, 0]} args={[8, 6]} cellSize={0.5} cellThickness={0.5} cellColor="#cbd5e1" sectionSize={2} sectionThickness={0.9} sectionColor="#94a3b8" fadeDistance={9} />
        <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.65, 0]} enablePan={false} minDistance={2.8} maxDistance={7.0} maxPolarAngle={Math.PI * 0.56} />
      </>
    );
  }

  // Set 1.4 Q7 Nested △FDE & △FPQ (3x vs 2x -> 9 - 4 = 5 subtriangles!)
  if (mode === "set14-q7") {
    const fx = 0;
    const fy = 1.44;
    const dx = -1.25;
    const dy = 0;
    const ex = 1.25;
    const ey = 0;
    // PF = 2/3 of DF -> PQ at t = 2/3 down from F
    const t = 2 / 3;
    const px = fx + (dx - fx) * t;
    const py = fy + (dy - fy) * t;
    const qx = fx + (ex - fx) * t;
    const qy = fy + (ey - fy) * t;

    return (
      <>
        <ambientLight intensity={0.95} />
        {/* Lower Quad DPQE (5 tiles = 25 sq.units) */}
        <FlatQuad p1={[px, py]} p2={[qx, qy]} p3={[ex, ey]} p4={[dx, dy]} color="#f59e0b" opacity={0.58} z={0.004} />
        {/* Upper △FPQ (4 tiles = 20 sq.units) */}
        <FlatTri ax={fx} ay={fy} bx={px} by={py} cx={qx} cy={qy} color="#10b981" opacity={0.68} z={0.008} />
        {/* 3x3 = 9 subtriangle lines */}
        <TiledSimilarGridLines ax={fx} ay={fy} bx={dx} by={dy} cx={ex} cy={ey} n={3} color="#1e293b" />
        {/* Outer outline + PQ */}
        <Line points={[[fx, fy, 0.02], [dx, dy, 0.02], [ex, ey, 0.02], [fx, fy, 0.02]]} color="#0f172a" lineWidth={2.8} />
        <Line points={[[px, py, 0.03], [qx, qy, 0.03]]} color="#047857" lineWidth={3} />

        <LabelSprite text="F" position={[fx, fy + 0.17, 0.04]} scale={[0.26, 0.2, 1]} />
        <LabelSprite text="P" position={[px - 0.16, py + 0.04, 0.04]} bgColor="#047857" scale={[0.26, 0.2, 1]} />
        <LabelSprite text="Q" position={[qx + 0.16, qy + 0.04, 0.04]} bgColor="#047857" scale={[0.26, 0.2, 1]} />
        <LabelSprite text="D" position={[dx - 0.14, dy, 0.04]} bgColor="#b45309" scale={[0.26, 0.2, 1]} />
        <LabelSprite text="E" position={[ex + 0.14, ey, 0.04]} bgColor="#b45309" scale={[0.26, 0.2, 1]} />
        <LabelSprite text="4 tiles = 20" position={[0, 0.78, 0.05]} bgColor="#047857" scale={[0.92, 0.23, 1]} />
        <LabelSprite text="5 tiles = 25" position={[0, 0.22, 0.05]} bgColor="#b45309" scale={[0.92, 0.23, 1]} />

        <Grid position={[0, -0.05, 0]} args={[8, 6]} cellSize={0.5} cellThickness={0.5} cellColor="#cbd5e1" sectionSize={2} sectionThickness={0.9} sectionColor="#94a3b8" fadeDistance={9} />
        <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.68, 0]} enablePan={false} minDistance={2.8} maxDistance={7.0} maxPolarAngle={Math.PI * 0.56} />
      </>
    );
  }

  // Default sides-square or altitude-square: Unit △ABC vs k-scaled △PQR showing n² congruent tiles!
  const uW = 0.52;
  const uH = 0.44;
  // Normalize big triangle height so it stays crisp around y = 0..1.42
  const bigH = 1.38;
  const bigW = 1.56;
  const smallH = bigH / n;
  const smallW = bigW / n;

  const sCenterX = -1.05;
  const bCenterX = 0.52;

  return (
    <>
      <ambientLight intensity={0.95} />

      {/* Left: Unit 1x △ABC (1 tile) */}
      <FlatTri
        ax={sCenterX}
        ay={smallH}
        bx={sCenterX - smallW / 2}
        by={0}
        cx={sCenterX + smallW / 2}
        cy={0}
        color="#10b981"
        opacity={0.7}
      />
      <Line
        points={[
          [sCenterX, smallH, 0.015],
          [sCenterX - smallW / 2, 0, 0.015],
          [sCenterX + smallW / 2, 0, 0.015],
          [sCenterX, smallH, 0.015],
        ]}
        color="#047857"
        lineWidth={2.8}
      />

      {/* Right: Scaled k× △PQR tiled with n² congruent triangles */}
      <FlatTri
        ax={bCenterX}
        ay={bigH}
        bx={bCenterX - bigW / 2}
        by={0}
        cx={bCenterX + bigW / 2}
        cy={0}
        color="#f59e0b"
        opacity={0.56}
      />
      <TiledSimilarGridLines
        ax={bCenterX}
        ay={bigH}
        bx={bCenterX - bigW / 2}
        by={0}
        cx={bCenterX + bigW / 2}
        cy={0}
        n={n}
        color="#92400e"
      />
      <Line
        points={[
          [bCenterX, bigH, 0.02],
          [bCenterX - bigW / 2, 0, 0.02],
          [bCenterX + bigW / 2, 0, 0.02],
          [bCenterX, bigH, 0.02],
        ]}
        color="#b45309"
        lineWidth={3}
      />

      {/* Show glowing altitudes in altitude-square mode */}
      {mode === "altitude-square" && (
        <>
          <Line points={[[sCenterX, smallH, 0.03], [sCenterX, 0, 0.03]]} color="#0284c7" lineWidth={3} dashed dashSize={0.07} gapSize={0.04} />
          <Line points={[[bCenterX, bigH, 0.03], [bCenterX, 0, 0.03]]} color="#0284c7" lineWidth={3} dashed dashSize={0.07} gapSize={0.04} />
          <LabelSprite text="h₁" position={[sCenterX + 0.16, smallH * 0.5, 0.05]} bgColor="#0284c7" scale={[0.32, 0.2, 1]} />
          <LabelSprite text={`h₂ = ${n}h₁`} position={[bCenterX + 0.36, bigH * 0.48, 0.05]} bgColor="#0284c7" scale={[0.68, 0.22, 1]} />
        </>
      )}

      <LabelSprite text="1× (1 tile)" position={[sCenterX, Math.max(0.5, smallH + 0.2), 0.04]} bgColor="#047857" scale={[0.78, 0.23, 1]} />
      <LabelSprite
        text={`${n}× side ⇒ ${n * n} tiles!`}
        position={[bCenterX, bigH + 0.19, 0.04]}
        bgColor="#b45309"
        scale={[1.42, 0.26, 1]}
      />
      <LabelSprite text={`b₁ = 1`} position={[sCenterX, -0.16, 0.04]} bgColor="#047857" scale={[0.56, 0.21, 1]} />
      <LabelSprite text={`b₂ = ${n}`} position={[bCenterX, -0.16, 0.04]} bgColor="#b45309" scale={[0.56, 0.21, 1]} />

      {/* Reference spacing markers using uW/uH check */}
      {uW > 0 && uH > 0 && (
        <Grid position={[0, -0.04, 0]} args={[8, 6]} cellSize={0.5} cellThickness={0.5} cellColor="#cbd5e1" sectionSize={2} sectionThickness={0.9} sectionColor="#94a3b8" fadeDistance={9} />
      )}
      <StageOrbitControls
        ref={controlsRef}
        makeDefault
        target={[-0.1, 0.62, 0]}
        enablePan={false}
        minDistance={2.8}
        maxDistance={7.0}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}

export function SimilarityScaleAreaStage({
  mode,
  k,
}: SimilarityScaleAreaStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const n = Math.max(2, Math.min(4, Math.round(k)));

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-emerald-200/80 bg-gradient-to-b from-slate-50 to-amber-50/40 shadow-inner transition-all duration-200 ${
        expanded ? "h-80 sm:h-96" : "h-64 sm:h-72"
      }`}
    >
      {/* Top-Left Live HUD */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
          {mode === "set14-q7"
            ? "Set 1.4 Q7: 9 − 4 = 5 tiles"
            : mode === "ps1-trapezium"
              ? "Trapezium: △APB ~ △CPD (AA)"
              : mode === "altitude-square"
                ? `A₁/A₂ = h₁²/h₂² = 1 : ${n * n}`
                : `A₁/A₂ = s₁²/s₂² = 1 : ${n * n}`}
        </span>
      </div>

      {/* Top-Right Controls */}
      <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? "Shrink 3D canvas" : "Expand 3D canvas"}
          className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-700 shadow-xs hover:bg-slate-50 cursor-pointer"
        >
          {expanded ? (
            <Minimize2 className="h-3 w-3" />
          ) : (
            <Maximize2 className="h-3 w-3" />
          )}
        </button>
        <button
          type="button"
          onClick={() => controlsRef.current?.reset()}
          aria-label="Reset 3D view"
          className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-700 shadow-xs hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          {t({ mr: "रीसेट", semi: "Reset", en: "Reset" })}
        </button>
      </div>

      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 0.9, 4.2], fov: 44 }}
      >
        <ScaleAreaScene mode={mode} k={n} controlsRef={controlsRef} />
      </Canvas>
    </div>
  );
}
