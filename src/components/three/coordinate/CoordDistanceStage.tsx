"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CoordM1Mode } from "@/data/chapters/coordinate";
import { useLanguage } from "@/lib/i18n";

export interface CoordDistanceStageProps {
  mode: CoordM1Mode;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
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

function AxesOverlay({
  ox,
  oy,
  xSpan = 1.65,
  yDown = 0.72,
  yUp = 0.95,
}: {
  ox: number;
  oy: number;
  xSpan?: number;
  yDown?: number;
  yUp?: number;
}) {
  return (
    <>
      <Line points={[[ox - xSpan, oy, 0.06], [ox + xSpan, oy, 0.06]]} color="#818cf8" lineWidth={1.6} />
      <Line points={[[ox, oy - yDown, 0.06], [ox, oy + yUp, 0.06]]} color="#818cf8" lineWidth={1.6} />
      <LabelSprite text="O" position={[ox - 0.11, oy - 0.11, 0.1]} bgColor="#312e81" scale={[0.22, 0.17, 1]} />
    </>
  );
}

function RightTriangleDistanceView({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  // Keep all coordinates inside safe mobile canvas bounds:
  // world y in [0.36, 1.56] (well clear of Top-Left HUD & Bottom Banner)
  const ox = 0;
  const oy = 0.96;
  const maxAbsX = Math.max(5, Math.abs(x1), Math.abs(x2));
  const maxAbsY = Math.max(4, Math.abs(y1), Math.abs(y2));
  const sc = Math.min(1.22 / maxAbsX, 0.58 / maxAbsY);

  const px1 = ox + x1 * sc;
  const py1 = oy + y1 * sc;
  const px2 = ox + x2 * sc;
  const py2 = oy + y2 * sc;

  // D(x2, y1) right angle corner
  const dx = px2;
  const dy = py1;
  const dist = Math.hypot(x2 - x1, y2 - y1);

  const sq = 0.085;
  const sx = px1 < px2 ? -1 : 1;
  const sy = py2 > py1 ? 1 : -1;
  const equalY = Math.abs(py1 - py2) < 0.01;
  const aPos: [number, number, number] = equalY
    ? [px1 - 0.24, py1 + 0.15, 0.15]
    : [px1 - 0.12, py1 + (py1 > py2 ? 0.15 : -0.15), 0.15];
  const bPos: [number, number, number] = equalY
    ? [px2 + 0.24, py2 - 0.15, 0.15]
    : [px2 + 0.12, py2 + (py2 > py1 ? 0.15 : -0.15), 0.15];

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <AxesOverlay ox={ox} oy={oy} xSpan={1.55} yDown={0.72} yUp={0.74} />

        {/* Horizontal & vertical legs + Hypotenuse */}
        <Line points={[[px1, py1, 0.1], [dx, dy, 0.1]]} color="#38bdf8" lineWidth={2.4} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[[dx, dy, 0.1], [px2, py2, 0.1]]} color="#38bdf8" lineWidth={2.4} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[[px1, py1, 0.12], [px2, py2, 0.12]]} color="#34d399" lineWidth={3.6} />

        {/* Right angle square at D when non-degenerate */}
        {Math.abs(x2 - x1) > 0 && Math.abs(y2 - y1) > 0 && (
          <Line
            points={[
              [dx + sx * sq, dy, 0.11],
              [dx + sx * sq, dy + sy * sq, 0.11],
              [dx, dy + sy * sq, 0.11],
            ]}
            color="#fde047"
            lineWidth={2}
          />
        )}

        <mesh position={[px1, py1, 0.13]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#60a5fa" />
        </mesh>
        <mesh position={[px2, py2, 0.13]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#34d399" />
        </mesh>

        <LabelSprite
          text={`A(${x1},${y1})`}
          position={aPos}
          bgColor="#1d4ed8"
          scale={[0.66, 0.19, 1]}
        />
        <LabelSprite
          text={`B(${x2},${y2})`}
          position={bPos}
          bgColor="#047857"
          scale={[0.66, 0.19, 1]}
        />
        <LabelSprite
          text={`Δx=${Math.abs(x2 - x1)}, Δy=${Math.abs(y2 - y1)} ⇒ d=${dist.toFixed(2)}`}
          position={[0, -0.02, 0.15]}
          bgColor="#0f172a"
          scale={[1.95, 0.2, 1]}
        />
      </group>
    </>
  );
}

function CollinearTestView() {
  // Textbook Ex. 2 (p. 104): A(-3, 2), B(1, -2), C(9, -10) -> Collinear!
  const ox = -0.35;
  const oy = 1.18;
  const sc = 0.115;
  const pt = (x: number, y: number): [number, number, number] => [ox + x * sc, oy + y * sc, 0.11];
  const a = pt(-3, 2);
  const b = pt(1, -2);
  const c = pt(9, -10);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <AxesOverlay ox={ox} oy={oy} xSpan={1.25} yDown={1.15} yUp={0.62} />
        <Line points={[a, b, c]} color="#34d399" lineWidth={3.4} />
        <LabelSprite text="A(-3,2)" position={[a[0] - 0.18, a[1] + 0.16, 0.14]} bgColor="#1d4ed8" scale={[0.62, 0.19, 1]} />
        <LabelSprite text="B(1,-2)" position={[b[0] + 0.34, b[1] + 0.12, 0.14]} bgColor="#0369a1" scale={[0.62, 0.19, 1]} />
        <LabelSprite text="C(9,-10)" position={[c[0] + 0.25, c[1] + 0.15, 0.14]} bgColor="#047857" scale={[0.66, 0.19, 1]} />
        <LabelSprite text="4√2 + 8√2 = 12√2 ⇒ Collinear!" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[1.85, 0.2, 1]} />
      </group>
    </>
  );
}

function SquareCheckView() {
  // Textbook Ex. 4 (p. 105): A(1, 7), B(4, 2), C(-1, -1), D(-4, 4)
  const ox = 0;
  const oy = 0.62;
  const sc = 0.155;
  const pt = (x: number, y: number): [number, number, number] => [ox + x * sc, oy + y * sc, 0.11];
  const a = pt(1, 7);
  const b = pt(4, 2);
  const c = pt(-1, -1);
  const d = pt(-4, 4);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <AxesOverlay ox={ox} oy={oy} xSpan={1.45} yDown={0.4} yUp={1.25} />
        <Line points={[a, b, c, d, a]} color="#34d399" lineWidth={3.2} />
        <Line points={[a, c]} color="#fde047" lineWidth={2} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[b, d]} color="#fde047" lineWidth={2} dashed dashSize={0.05} gapSize={0.03} />

        <LabelSprite text="A(1,7)" position={[a[0] + 0.16, a[1] + 0.14, 0.14]} bgColor="#047857" scale={[0.56, 0.18, 1]} />
        <LabelSprite text="B(4,2)" position={[b[0] + 0.34, b[1], 0.14]} bgColor="#047857" scale={[0.56, 0.18, 1]} />
        <LabelSprite text="C(-1,-1)" position={[c[0] + 0.08, c[1] - 0.15, 0.14]} bgColor="#047857" scale={[0.64, 0.18, 1]} />
        <LabelSprite text="D(-4,4)" position={[d[0] - 0.36, d[1], 0.14]} bgColor="#047857" scale={[0.58, 0.18, 1]} />
        <LabelSprite text="Sides = √34, Diagonals = √68 ⇒ Square" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[2.0, 0.2, 1]} />
      </group>
    </>
  );
}

function CircumcentreView() {
  // Textbook Ex. 6 (p. 106): A(-3,-4), B(-5,0), C(3,0), Circumcentre P(-1, -1/2), R = sqrt(16.25) ≈ 4.031
  const ox = 0.2;
  const oy = 1.06;
  const sc = 0.18;
  const pt = (x: number, y: number): [number, number, number] => [ox + x * sc, oy + y * sc, 0.11];
  const a = pt(-3, -4);
  const b = pt(-5, 0);
  const c = pt(3, 0);
  const p = pt(-1, -0.5);
  const R = Math.sqrt(16.25) * sc;

  const circleRim = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 64; i++) {
      const th = (i / 64) * Math.PI * 2;
      pts.push([p[0] + R * Math.cos(th), p[1] + R * Math.sin(th), 0.09]);
    }
    return pts;
  }, [p, R]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <AxesOverlay ox={ox} oy={oy} xSpan={1.45} yDown={0.85} yUp={0.85} />
        <Line points={circleRim} color="#38bdf8" lineWidth={2.2} />
        <Line points={[a, b, c, a]} color="#34d399" lineWidth={2.8} />
        <Line points={[p, a]} color="#fde047" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[p, b]} color="#fde047" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[p, c]} color="#fde047" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.03} />

        <LabelSprite text="P(-1,-0.5)" position={[p[0] + 0.1, p[1] + 0.16, 0.14]} bgColor="#be123c" scale={[0.76, 0.18, 1]} />
        <LabelSprite text="B(-5,0)" position={[b[0] - 0.3, b[1] + 0.08, 0.14]} bgColor="#1d4ed8" scale={[0.56, 0.18, 1]} />
        <LabelSprite text="C(3,0)" position={[c[0] + 0.28, c[1] + 0.08, 0.14]} bgColor="#1d4ed8" scale={[0.52, 0.18, 1]} />
        <LabelSprite text="A(-3,-4)" position={[a[0] - 0.15, a[1] - 0.14, 0.14]} bgColor="#1d4ed8" scale={[0.6, 0.18, 1]} />
        <LabelSprite text="PA² = PB² = PC² ⇒ P(-1, -1/2)" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
      </group>
    </>
  );
}

function CoordScene({
  mode,
  x1,
  y1,
  x2,
  y2,
  controlsRef,
}: CoordDistanceStageProps & {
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
  }, [x1, y1, x2, y2, invalidate]);

  return (
    <>
      {mode === "collinear-test" ? (
        <CollinearTestView />
      ) : mode === "square-check" ? (
        <SquareCheckView />
      ) : mode === "circumcentre" ? (
        <CircumcentreView />
      ) : (
        <RightTriangleDistanceView x1={x1} y1={y1} x2={x2} y2={y2} />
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

export function CoordDistanceStage(props: CoordDistanceStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const dist = Math.hypot(props.x2 - props.x1, props.y2 - props.y1);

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
        <CoordScene {...props} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-indigo-300">
          {props.mode === "collinear-test"
            ? "Ex. 2 (p. 104): Collinear Sum Test"
            : props.mode === "square-check"
              ? "Ex. 4 (p. 105): Equal Sides & Diagonals"
              : props.mode === "circumcentre"
                ? "Ex. 6 (p. 106): Equidistant Circumcentre"
                : `Distance AB = ${dist.toFixed(2)} units`}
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
