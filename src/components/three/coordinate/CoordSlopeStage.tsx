"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CoordM3Mode } from "@/data/chapters/coordinate-slope";
import { useLanguage } from "@/lib/i18n";

export interface CoordSlopeStageProps {
  mode: CoordM3Mode;
  angleDeg: number;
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

function SlopeRatioView({ angleDeg }: { angleDeg: number }) {
  // Textbook Fig. 5.23: line PQ tilted at theta, right triangle P-R-Q with PR = x2-x1, QR = y2-y1!
  const px = -0.95;
  const py = 0.56;
  const rad = (Math.min(75, Math.max(15, angleDeg === 90 ? 60 : angleDeg > 90 ? 180 - angleDeg : angleDeg)) * Math.PI) / 180;
  const dx = 1.65 * Math.cos(rad);
  const dy = 1.02 * Math.sin(rad);
  const qx = px + Math.max(0.42, dx);
  const qy = Math.min(1.5, py + Math.max(0.24, dy));
  const rx = qx;
  const ry = py;
  const runVal = ((qx - px) * 3).toFixed(1);
  const riseVal = ((qy - py) * 3).toFixed(1);
  const slopeVal = ((qy - py) / Math.max(0.01, qx - px)).toFixed(2);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Base XY frame */}
        <Line points={[[-1.6, 0.34, 0.06], [1.6, 0.34, 0.06]]} color="#818cf8" lineWidth={1.6} />
        <Line points={[[-1.18, 0.22, 0.06], [-1.18, 1.56, 0.06]]} color="#818cf8" lineWidth={1.6} />

        {/* Right triangle legs PR (horizontal run) & QR (vertical rise) */}
        <Line points={[[px, py, 0.1], [rx, ry, 0.1]]} color="#34d399" lineWidth={2.6} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[[rx, ry, 0.1], [qx, qy, 0.1]]} color="#38bdf8" lineWidth={2.6} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[[px, py, 0.12], [qx, qy, 0.12]]} color="#fde047" lineWidth={4.0} />

        <mesh position={[px, py, 0.13]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#fb7185" />
        </mesh>
        <mesh position={[qx, qy, 0.13]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#38bdf8" />
        </mesh>

        <LabelSprite text="P(x₁,y₁)" position={[px - 0.18, py - 0.15, 0.14]} bgColor="#be123c" scale={[0.64, 0.18, 1]} />
        <LabelSprite text="Q(x₂,y₂)" position={[qx + 0.12, qy + 0.15, 0.14]} bgColor="#0369a1" scale={[0.64, 0.18, 1]} />
        <LabelSprite text={`Δx = ${runVal}`} position={[(px + rx) / 2, ry - 0.14, 0.14]} bgColor="#047857" scale={[0.64, 0.18, 1]} />
        <LabelSprite text={`Δy = ${riseVal}`} position={[rx + 0.34, (ry + qy) / 2, 0.14]} bgColor="#1d4ed8" scale={[0.64, 0.18, 1]} />
        <LabelSprite
          text={`m = (y₂−y₁)/(x₂−x₁) = ${slopeVal}`}
          position={[0, -0.02, 0.15]}
          bgColor="#0f172a"
          scale={[1.95, 0.2, 1]}
        />
      </group>
    </>
  );
}

function AngleTanView({ angleDeg }: { angleDeg: number }) {
  const ox = 0;
  const oy = 0.72;
  const isVertical = angleDeg === 90;
  const rad = (angleDeg * Math.PI) / 180;
  const len = 0.88;
  const xEnd = isVertical ? 0 : len * Math.cos(rad);
  const yEnd = isVertical ? 0.78 : len * Math.sin(rad);
  const lineColor = isVertical
    ? "#f59e0b"
    : angleDeg === 0
      ? "#38bdf8"
      : angleDeg < 90
        ? "#34d399"
        : "#fb7185";

  const arcPts = useMemo(() => {
    const pts: [number, number, number][] = [];
    const steps = 28;
    const r = 0.36;
    const clampedEnd = Math.max(0.05, rad);
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * clampedEnd;
      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a), 0.11]);
    }
    return pts;
  }, [ox, oy, rad]);

  const tanLabel = isVertical
    ? "tan 90° = Undefined"
    : angleDeg === 30
      ? "tan 30° = 1/√3 ≈ 0.58"
      : angleDeg === 45
        ? "tan 45° = 1.00"
        : angleDeg === 60
          ? "tan 60° = √3 ≈ 1.73"
          : `tan ${angleDeg}° = ${Math.tan(rad).toFixed(2)}`;

  const p1: [number, number, number] = isVertical
    ? [ox, oy - 0.38, 0.12]
    : [ox - xEnd * 0.45, oy - yEnd * 0.45, 0.12];
  const p2: [number, number, number] = isVertical
    ? [ox, oy + 0.78, 0.12]
    : [ox + xEnd, Math.min(1.56, Math.max(0.32, oy + yEnd)), 0.12];

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Axes */}
        <Line points={[[-1.65, oy, 0.06], [1.65, oy, 0.06]]} color="#818cf8" lineWidth={1.7} />
        <Line points={[[ox, 0.24, 0.06], [ox, 1.56, 0.06]]} color="#818cf8" lineWidth={1.7} />

        {/* Tilted Line */}
        <Line points={[p1, p2]} color={lineColor} lineWidth={4.0} />
        {angleDeg > 0 && <Line points={arcPts} color="#fde047" lineWidth={2.4} />}

        <LabelSprite text={`θ = ${angleDeg}°`} position={[0.54, oy + 0.24, 0.14]} bgColor="#1e293b" scale={[0.58, 0.18, 1]} />
        <LabelSprite
          text={isVertical ? "Vertical (Undef.)" : angleDeg === 0 ? "Horizontal (m=0)" : angleDeg < 90 ? "Acute (+Slope)" : "Obtuse (−Slope)"}
          position={[angleDeg >= 90 ? 0.72 : -0.78, 1.38, 0.14]}
          bgColor={angleDeg < 90 ? "#047857" : angleDeg === 90 ? "#b45309" : "#be123c"}
          scale={[0.88, 0.19, 1]}
        />
        <LabelSprite text={tanLabel} position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
      </group>
    </>
  );
}

function AxesSlopeView() {
  // Textbook Fig. 5.22: line m || X-axis (slope = 0) & line l || Y-axis (slope undefined)
  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* X and Y axes */}
        <Line points={[[-1.55, 0.52, 0.06], [1.55, 0.52, 0.06]]} color="#818cf8" lineWidth={1.6} />
        <Line points={[[0.05, 0.24, 0.06], [0.05, 1.56, 0.06]]} color="#818cf8" lineWidth={1.6} />

        {/* Horizontal line m || X-axis */}
        <Line points={[[-1.45, 1.18, 0.12], [1.45, 1.18, 0.12]]} color="#34d399" lineWidth={3.8} />
        {/* Vertical line l || Y-axis */}
        <Line points={[[0.92, 0.28, 0.12], [0.92, 1.54, 0.12]]} color="#fb7185" lineWidth={3.8} dashed dashSize={0.07} gapSize={0.04} />

        <LabelSprite text="Line ∥ X-axis (m = 0)" position={[-0.78, 1.36, 0.14]} bgColor="#047857" scale={[1.05, 0.19, 1]} />
        <LabelSprite text="∥ Y-axis (÷0!)" position={[0.92, 0.78, 0.14]} bgColor="#be123c" scale={[0.84, 0.19, 1]} />
        <LabelSprite text="m(X-axis) = 0  •  m(Y-axis) = Undefined" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
      </group>
    </>
  );
}

function ParallelParallelogramView() {
  // Ex. 4 (p.121): A(6,1), B(8,2), C(9,4), D(7,3) -> m(AB)=m(CD)=1/2, m(BC)=m(DA)=2!
  const mapPt = (x: number, y: number): [number, number, number] => [
    -1.15 + (x - 6) * 0.72,
    0.46 + (y - 1) * 0.34,
    0.11,
  ];
  const a = mapPt(6, 1);
  const b = mapPt(8, 2);
  const c = mapPt(9, 4);
  const d = mapPt(7, 3);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Opposite pair AB & CD (emerald, m = 1/2) */}
        <Line points={[a, b]} color="#34d399" lineWidth={3.8} />
        <Line points={[c, d]} color="#34d399" lineWidth={3.8} />
        {/* Opposite pair BC & DA (sky, m = 2) */}
        <Line points={[b, c]} color="#38bdf8" lineWidth={3.8} />
        <Line points={[d, a]} color="#38bdf8" lineWidth={3.8} />

        {[a, b, c, d].map((pt, i) => (
          <mesh key={i} position={[pt[0], pt[1], 0.13]}>
            <sphereGeometry args={[0.052, 16, 16]} />
            <meshStandardMaterial color="#fde047" />
          </mesh>
        ))}

        <LabelSprite text="A(6,1)" position={[a[0] - 0.18, a[1] - 0.13, 0.14]} bgColor="#1d4ed8" scale={[0.52, 0.18, 1]} />
        <LabelSprite text="B(8,2)" position={[b[0] + 0.25, b[1] - 0.12, 0.14]} bgColor="#047857" scale={[0.52, 0.18, 1]} />
        <LabelSprite text="C(9,4)" position={[c[0] + 0.18, c[1] + 0.12, 0.14]} bgColor="#0369a1" scale={[0.52, 0.18, 1]} />
        <LabelSprite text="D(7,3)" position={[d[0] - 0.25, d[1] + 0.12, 0.14]} bgColor="#be123c" scale={[0.52, 0.18, 1]} />
        <LabelSprite text="m(AB)=m(CD)=1/2  &  m(BC)=m(DA)=2" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[2.0, 0.2, 1]} />
      </group>
    </>
  );
}

function SlopeScene({
  mode,
  angleDeg,
  controlsRef,
}: CoordSlopeStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera, invalidate } = useThree();

  useEffect(() => {
    camera.position.set(0, 1.0, 4.76);
    controlsRef.current?.target.set(0, 0.96, 0);
    controlsRef.current?.update();
    controlsRef.current?.saveState();
    invalidate();
  }, [mode, camera, controlsRef, invalidate]);

  useEffect(() => {
    invalidate();
  }, [angleDeg, invalidate]);

  return (
    <>
      {mode === "angle-tan" ? (
        <AngleTanView angleDeg={angleDeg} />
      ) : mode === "axes-slope" ? (
        <AxesSlopeView />
      ) : mode === "parallel-check" ? (
        <ParallelParallelogramView />
      ) : (
        <SlopeRatioView angleDeg={angleDeg} />
      )}
      <StageOrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 0.96, 0]}
        enablePan={false}
        minDistance={2.5}
        maxDistance={6.6}
        maxPolarAngle={Math.PI * 0.49}
      />
    </>
  );
}

export function CoordSlopeStage(props: CoordSlopeStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-slate-900 via-indigo-950/65 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.0, 4.76], fov: 44 }}
      >
        <SlopeScene {...props} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-indigo-300">
          {props.mode === "angle-tan"
            ? `Inclination θ = ${props.angleDeg}° • m = tan θ`
            : props.mode === "axes-slope"
              ? "Axes Slopes: Horizontal (0) vs Vertical (Undefined)"
              : props.mode === "parallel-check"
                ? "Parallel Lines Proof (Ex. 4): m₁ = m₂"
                : "Slope Formula: Rise (Δy) ÷ Run (Δx)"}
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
