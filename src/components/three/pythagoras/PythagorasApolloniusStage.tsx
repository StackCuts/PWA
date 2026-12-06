"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { PythagorasM3Mode } from "@/data/chapters/pythagoras-apollonius";
import { useLanguage } from "@/lib/i18n";

export interface PythagorasApolloniusStageProps {
  mode: PythagorasM3Mode;
  shift: number; // -1.1 to +1.1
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

function makeTriGeo(pts: [number, number][], depth = 0.08) {
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => {
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
}

function RectInteriorView({
  shift,
  controlsRef,
}: {
  shift: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const W = 2.4;
  const H = 1.44;
  const px = -W / 2;
  const py = H;
  const qx = W / 2;
  const qy = H;
  const rx = W / 2;
  const ry = 0;
  const sx = -W / 2;
  const sy = 0;
  const tx = Math.max(-0.85, Math.min(0.85, shift * 0.72));
  const ty = 0.56;

  const rectGeo = useMemo(
    () => makeTriGeo([[px, py], [sx, sy], [rx, ry], [qx, qy]], 0.06),
    [px, py, sx, sy, rx, ry, qx, qy]
  );

  useEffect(() => () => rectGeo.dispose(), [rectGeo]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={rectGeo}>
          <meshStandardMaterial color="#0f766e" roughness={0.4} transparent opacity={0.35} />
        </mesh>
        <Line points={[[px, py, 0.08], [qx, qy, 0.08], [rx, ry, 0.08], [sx, sy, 0.08], [px, py, 0.08]]} color="#ffffff" lineWidth={2.5} />
        {/* Dashed AB || SR through T */}
        <Line points={[[px, ty, 0.09], [qx, ty, 0.09]]} color="#fde047" lineWidth={2.2} dashed dashSize={0.07} gapSize={0.04} />

        {/* Emerald pair: TS and TQ */}
        <Line points={[[tx, ty, 0.1], [sx, sy, 0.1]]} color="#34d399" lineWidth={3} />
        <Line points={[[tx, ty, 0.1], [qx, qy, 0.1]]} color="#34d399" lineWidth={3} />
        {/* Amber pair: TP and TR */}
        <Line points={[[tx, ty, 0.1], [px, py, 0.1]]} color="#fbbf24" lineWidth={3} />
        <Line points={[[tx, ty, 0.1], [rx, ry, 0.1]]} color="#fbbf24" lineWidth={3} />

        <LabelSprite text="P" position={[px - 0.15, py + 0.1, 0.12]} scale={[0.28, 0.2, 1]} />
        <LabelSprite text="Q" position={[qx + 0.15, qy + 0.1, 0.12]} bgColor="#047857" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="R" position={[rx + 0.15, ry - 0.05, 0.12]} scale={[0.28, 0.2, 1]} />
        <LabelSprite text="S" position={[sx - 0.15, sy - 0.05, 0.12]} bgColor="#047857" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="A" position={[px - 0.15, ty, 0.12]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="B" position={[qx + 0.15, ty, 0.12]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="T" position={[tx, ty + 0.17, 0.12]} bgColor="#b45309" scale={[0.28, 0.2, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.68, 0]} enablePan={false} minDistance={2.6} maxDistance={6.4} maxPolarAngle={Math.PI * 0.56} />
    </>
  );
}

function ApolloniusScene({
  mode,
  shift,
  controlsRef,
}: PythagorasApolloniusStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [mode, shift, invalidate]);

  // Shared △ABC / median / obtuse geometry (always computed unconditionally for Rule-of-Hooks safety)
  const ay = 1.38;
  const bx = -1.1;
  const cx = mode === "obtuse" ? 0.52 : 1.1;
  const ax =
    mode === "obtuse"
      ? 1.15
      : mode === "acute"
        ? 0.35 + shift * 0.4
        : Math.max(-0.95, Math.min(0.95, shift * 0.9));

  const dx = ax;
  const mx = (bx + cx) / 2;

  const triGeo = useMemo(
    () =>
      makeTriGeo(
        [
          [ax, ay],
          [bx, 0],
          [cx, 0],
        ],
        0.09
      ),
    [ax, bx, cx]
  );

  useEffect(() => () => triGeo.dispose(), [triGeo]);

  if (mode === "rect-interior") {
    return <RectInteriorView shift={shift} controlsRef={controlsRef} />;
  }

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <directionalLight position={[-4, 3, -3]} intensity={0.4} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={triGeo}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.85} />
        </mesh>
        <Line points={[[ax, ay, 0.1], [bx, 0, 0.1], [cx, 0, 0.1], [ax, ay, 0.1]]} color="#ffffff" lineWidth={2.5} />

        {/* Dashed Extension for Obtuse mode */}
        {mode === "obtuse" && (
          <Line points={[[cx, 0, 0.1], [dx, 0, 0.1]]} color="#fbbf24" lineWidth={2.5} dashed dashSize={0.07} gapSize={0.04} />
        )}

        {/* Altitude AD */}
        <Line
          points={[[ax, ay, 0.11], [dx, 0, 0.11]]}
          color={mode === "apollonius" ? "#94a3b8" : "#fde047"}
          lineWidth={mode === "apollonius" ? 1.8 : 2.8}
          dashed={mode === "apollonius"}
          dashSize={0.07}
          gapSize={0.04}
        />

        {/* Right angle mark at D */}
        <Line points={[[dx, 0.13, 0.11], [dx - 0.13, 0.13, 0.11], [dx - 0.13, 0, 0.11]]} color="#fde047" lineWidth={1.8} />

        {/* Median AM in Apollonius mode */}
        {mode === "apollonius" && (
          <>
            <Line points={[[ax, ay, 0.12], [mx, 0, 0.12]]} color="#fbbf24" lineWidth={3.2} />
            <LabelSprite
              text={Math.abs(dx - mx) < 0.05 ? "M=D" : "M"}
              position={[mx, -0.19, 0.13]}
              bgColor="#b45309"
              scale={[Math.abs(dx - mx) < 0.05 ? 0.56 : 0.3, 0.2, 1]}
            />
          </>
        )}

        <LabelSprite text="A" position={[ax, ay + 0.18, 0.13]} bgColor="#0f172a" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="B" position={[bx - 0.14, -0.04, 0.13]} bgColor="#0f766e" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="C" position={[cx + (mode === "obtuse" ? 0 : 0.14), mode === "obtuse" ? -0.2 : -0.04, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        {!(mode === "apollonius" && Math.abs(dx - mx) < 0.05) && (
          <LabelSprite
            text="D"
            position={[
              dx + (mode === "obtuse" ? 0.15 : 0),
              mode === "apollonius" && Math.abs(dx - mx) < 0.36 ? -0.37 : -0.2,
              0.13,
            ]}
            bgColor="#334155"
            scale={[0.28, 0.2, 1]}
          />
        )}
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.6, 0]} enablePan={false} minDistance={2.5} maxDistance={6.2} maxPolarAngle={Math.PI * 0.56} />
    </>
  );
}

export function PythagorasApolloniusStage({
  mode,
  shift,
}: PythagorasApolloniusStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  // Compute live scaled values for Apollonius identity check (BC=12, BM=6)
  const bx = -6;
  const cx = 6;
  const mx = 0;
  const ay = 6;
  const ax = Math.max(-5, Math.min(5, shift * 5));
  const ab2 = (ax - bx) ** 2 + ay ** 2;
  const ac2 = (ax - cx) ** 2 + ay ** 2;
  const am2 = (ax - mx) ** 2 + ay ** 2;
  const bm2 = 36;
  const lhs = ab2 + ac2;
  const rhs = 2 * am2 + 2 * bm2;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-teal-200/80 bg-gradient-to-b from-slate-900 via-teal-950 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 0.88, 4.2], fov: 44 }}
      >
        <ApolloniusScene mode={mode} shift={shift} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-118px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-teal-300">
          {mode === "apollonius"
            ? `AB²+AC² = ${lhs.toFixed(0)} | 2AM²+2BM² = ${rhs.toFixed(0)} ✓`
            : mode === "acute"
              ? "Acute ∠C ⇒ AB² = BC² + AC² − 2BC·DC"
              : mode === "obtuse"
                ? "Obtuse ∠C ⇒ AB² = BC² + AC² + 2BC·CD"
                : "Interior T ⇒ TS² + TQ² = TP² + TR²"}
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
