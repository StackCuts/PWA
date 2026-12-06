"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { PythagorasM1Mode } from "@/data/chapters/pythagoras";
import { useLanguage } from "@/lib/i18n";

export interface PythagorasTripletStageProps {
  mode: PythagorasM1Mode;
  sideA: number;
  sideB: number;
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

function TrapeziumProofView({
  controlsRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const x = 0.92;
  const y = 0.68;
  const shift = -(x + y) / 2;
  const Ax = shift;
  const Ay = x;
  const Bx = shift;
  const By = 0;
  const Ex = shift + y;
  const Ey = 0;
  const Cx = shift + x + y;
  const Cy = 0;
  const Dx = shift + x + y;
  const Dy = y;

  const { leftGeo, rightGeo, midGeo } = useMemo(
    () => ({
      leftGeo: makePolyGeo([[Ax, Ay], [Bx, By], [Ex, Ey]], 0.08),
      rightGeo: makePolyGeo([[Ex, Ey], [Cx, Cy], [Dx, Dy]], 0.08),
      midGeo: makePolyGeo([[Ax, Ay], [Ex, Ey], [Dx, Dy]], 0.09),
    }),
    [Ax, Ay, Bx, By, Ex, Ey, Cx, Cy, Dx, Dy]
  );
  useEffect(
    () => () => {
      leftGeo.dispose();
      rightGeo.dispose();
      midGeo.dispose();
    },
    [leftGeo, rightGeo, midGeo]
  );

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={leftGeo}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.86} />
        </mesh>
        <mesh geometry={rightGeo}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.86} />
        </mesh>
        <mesh geometry={midGeo}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.78} />
        </mesh>
        <Line points={[[Ax, Ay, 0.1], [Bx, By, 0.1], [Cx, Cy, 0.1], [Dx, Dy, 0.1], [Ax, Ay, 0.1]]} color="#ffffff" lineWidth={2.5} />
        <Line points={[[Ax, Ay, 0.1], [Ex, Ey, 0.1], [Dx, Dy, 0.1]]} color="#fef08a" lineWidth={2.6} />

        <LabelSprite text="x" position={[Ax - 0.18, x / 2, 0.12]} bgColor="#0f766e" scale={[0.32, 0.2, 1]} />
        <LabelSprite text="y" position={[Cx + 0.18, y / 2, 0.12]} bgColor="#0f766e" scale={[0.32, 0.2, 1]} />
        <LabelSprite text="z" position={[(Ax + Ex) / 2 + 0.06, Ay * 0.55, 0.12]} bgColor="#b45309" scale={[0.3, 0.2, 1]} />
        <LabelSprite text="z" position={[(Dx + Ex) / 2 - 0.06, Dy * 0.55, 0.12]} bgColor="#b45309" scale={[0.3, 0.2, 1]} />
        <LabelSprite text="½(x+y)² = xy + ½z²" position={[0, Math.max(Ay, Dy) + 0.24, 0.12]} bgColor="#0f172a" scale={[1.45, 0.24, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.52, 0]} enablePan={false} minDistance={2.5} maxDistance={6.2} maxPolarAngle={Math.PI * 0.55} />
    </>
  );
}

function Tri306090View({
  sideB,
  controlsRef,
}: {
  sideB: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const hyp = Math.max(4, Math.min(20, Math.round(sideB)));
  const opp30 = hyp / 2;
  // Exact 30-60-90 aspect ratio: base / height = tan(30°) = 1/sqrt(3)
  const hH = 1.52;
  const hW = hH / Math.sqrt(3);
  const x0 = -0.44;
  const triGeo = useMemo(
    () => makePolyGeo([[x0, 0], [x0 + hW, 0], [x0, hH]], 0.09),
    [x0, hW, hH]
  );
  useEffect(() => () => triGeo.dispose(), [triGeo]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={triGeo}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.88} />
        </mesh>
        <Line points={[[x0, 0, 0.1], [x0 + hW, 0, 0.1], [x0, hH, 0.1], [x0, 0, 0.1]]} color="#99f6e4" lineWidth={2.5} />
        <Line points={[[x0, 0.16, 0.1], [x0 + 0.16, 0.16, 0.1], [x0 + 0.16, 0, 0.1]]} color="#fde047" lineWidth={2} />

        <LabelSprite text="30°" position={[x0 + 0.18, hH - 0.38, 0.12]} bgColor="#b45309" scale={[0.42, 0.2, 1]} />
        <LabelSprite text="60°" position={[x0 + hW - 0.28, 0.18, 0.12]} bgColor="#0369a1" scale={[0.42, 0.2, 1]} />
        <LabelSprite text={`Hyp = ${hyp}`} position={[x0 + hW * 0.65 + 0.15, hH * 0.56, 0.12]} bgColor="#0f172a" scale={[0.82, 0.23, 1]} />
        <LabelSprite text={`Opp 30° = ${opp30}`} position={[x0 + hW * 0.5, -0.19, 0.12]} bgColor="#047857" scale={[0.98, 0.22, 1]} />
        <LabelSprite text={`Opp 60° = ${opp30}√3`} position={[x0 - 0.45, hH * 0.5, 0.12]} bgColor="#0369a1" scale={[0.96, 0.22, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.68, 0]} enablePan={false} minDistance={2.6} maxDistance={6.4} maxPolarAngle={Math.PI * 0.55} />
    </>
  );
}

function Tri454590View({
  sideA,
  controlsRef,
}: {
  sideA: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const leg = Math.max(2, Math.min(14, Math.round(sideA)));
  const s = 1.28;
  const triGeo = useMemo(
    () => makePolyGeo([[-0.64, 0], [-0.64 + s, 0], [-0.64, s]], 0.09),
    [s]
  );
  useEffect(() => () => triGeo.dispose(), [triGeo]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={triGeo}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.88} />
        </mesh>
        <Line points={[[-0.64, 0, 0.1], [-0.64 + s, 0, 0.1], [-0.64, s, 0.1], [-0.64, 0, 0.1]]} color="#bae6fd" lineWidth={2.5} />
        <Line points={[[-0.64, 0.16, 0.1], [-0.48, 0.16, 0.1], [-0.48, 0, 0.1]]} color="#fde047" lineWidth={2} />

        <LabelSprite text="45°" position={[-0.42, s - 0.34, 0.12]} bgColor="#b45309" scale={[0.42, 0.2, 1]} />
        <LabelSprite text="45°" position={[-0.64 + s - 0.34, 0.18, 0.12]} bgColor="#b45309" scale={[0.42, 0.2, 1]} />
        <LabelSprite text={`Hyp = ${leg}√2`} position={[0.25, s * 0.62, 0.12]} bgColor="#0f172a" scale={[0.86, 0.23, 1]} />
        <LabelSprite text={`Base = ${leg}`} position={[0, -0.19, 0.12]} bgColor="#0369a1" scale={[0.72, 0.22, 1]} />
        <LabelSprite text={`Leg = ${leg}`} position={[-1.06, s * 0.5, 0.12]} bgColor="#0369a1" scale={[0.72, 0.22, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.62, 0]} enablePan={false} minDistance={2.5} maxDistance={6.2} maxPolarAngle={Math.PI * 0.55} />
    </>
  );
}

function TripletSquaresView({
  sideA,
  sideB,
  controlsRef,
}: {
  sideA: number;
  sideB: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const cVal = Math.hypot(sideA, sideB);
  const ratio = sideA / Math.max(0.1, sideB);
  const clampedRatio = Math.max(0.45, Math.min(2.1, ratio));
  const vb = 0.92;
  const va = vb * clampedRatio;
  // Normalize total extent so bottom square never clips below grid y=-0.35 and top stays in view
  const k = 1.48 / (va + vb);
  const aW = va * k;
  const bW = vb * k;

  const shiftX = -(aW - bW) * 0.22 - 0.18;
  const shiftY = Math.max(0.55, aW - 0.25);

  const { triGeo, sqAGeo, sqBGeo, sqCGeo } = useMemo(
    () => ({
      triGeo: makePolyGeo([[0, 0], [aW, 0], [0, bW]], 0.09),
      sqAGeo: makePolyGeo([[0, 0], [aW, 0], [aW, -aW], [0, -aW]], 0.06),
      sqBGeo: makePolyGeo([[0, 0], [0, bW], [-bW, bW], [-bW, 0]], 0.06),
      sqCGeo: makePolyGeo([[aW, 0], [aW + bW, aW], [bW, aW + bW], [0, bW]], 0.07),
    }),
    [aW, bW]
  );
  useEffect(
    () => () => {
      triGeo.dispose();
      sqAGeo.dispose();
      sqBGeo.dispose();
      sqCGeo.dispose();
    },
    [triGeo, sqAGeo, sqBGeo, sqCGeo]
  );

  const fmtSq = (v: number) => {
    const r = Math.round(v * 10) / 10;
    return Number.isInteger(r) ? r.toString() : r.toFixed(1);
  };

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <directionalLight position={[-4, 3, -3]} intensity={0.4} />
      <Grid position={[0, -0.35, 0]} args={[8, 8]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={8} />

      <group position={[shiftX, shiftY, 0]}>
        <mesh geometry={triGeo}>
          <meshStandardMaterial color="#0f766e" roughness={0.35} />
        </mesh>
        <mesh geometry={sqAGeo}>
          <meshStandardMaterial color="#10b981" roughness={0.4} transparent opacity={0.62} />
        </mesh>
        <mesh geometry={sqBGeo}>
          <meshStandardMaterial color="#0284c7" roughness={0.4} transparent opacity={0.62} />
        </mesh>
        <mesh geometry={sqCGeo}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.64} />
        </mesh>

        {/* Outlines */}
        <Line points={[[0, 0, 0.1], [aW, 0, 0.1], [0, bW, 0.1], [0, 0, 0.1]]} color="#ffffff" lineWidth={2.5} />
        <Line points={[[0, 0, 0.08], [aW, 0, 0.08], [aW, -aW, 0.08], [0, -aW, 0.08], [0, 0, 0.08]]} color="#6ee7b7" lineWidth={1.6} />
        <Line points={[[0, 0, 0.08], [0, bW, 0.08], [-bW, bW, 0.08], [-bW, 0, 0.08], [0, 0, 0.08]]} color="#7dd3fc" lineWidth={1.6} />
        <Line points={[[aW, 0, 0.09], [aW + bW, aW, 0.09], [bW, aW + bW, 0.09], [0, bW, 0.09], [aW, 0, 0.09]]} color="#fde68a" lineWidth={1.8} />

        {/* Square Area Labels */}
        <LabelSprite text={`a²=${fmtSq(sideA * sideA)}`} position={[aW / 2, -aW / 2, 0.11]} bgColor="#047857" scale={[0.74, 0.22, 1]} />
        <LabelSprite text={`b²=${fmtSq(sideB * sideB)}`} position={[-bW / 2, bW / 2, 0.11]} bgColor="#0369a1" scale={[0.74, 0.22, 1]} />
        <LabelSprite text={`c²=${fmtSq(cVal * cVal)}`} position={[(aW + bW) / 2, (aW + bW) / 2, 0.12]} bgColor="#b45309" scale={[0.8, 0.24, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0.15, 0.62, 0]} enablePan={false} minDistance={2.8} maxDistance={6.8} maxPolarAngle={Math.PI * 0.56} />
    </>
  );
}

function TripletScene({
  mode,
  sideA,
  sideB,
  controlsRef,
}: PythagorasTripletStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [mode, sideA, sideB, invalidate]);

  if (mode === "trapezium-proof") {
    return <TrapeziumProofView controlsRef={controlsRef} />;
  }
  if (mode === "tri306090") {
    return <Tri306090View sideB={sideB} controlsRef={controlsRef} />;
  }
  if (mode === "tri454590") {
    return <Tri454590View sideA={sideA} controlsRef={controlsRef} />;
  }
  return <TripletSquaresView sideA={sideA} sideB={sideB} controlsRef={controlsRef} />;
}

export function PythagorasTripletStage({
  mode,
  sideA,
  sideB,
}: PythagorasTripletStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const cVal = Math.hypot(sideA, sideB);
  const isIntTriplet = Number.isInteger(sideA) && Number.isInteger(sideB) && Number.isInteger(cVal);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-teal-200/80 bg-gradient-to-b from-slate-900 via-teal-950 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0.15, 0.85, 4.35], fov: 44 }}
      >
        <TripletScene
          mode={mode}
          sideA={sideA}
          sideB={sideB}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-118px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-teal-300">
          {mode === "triplet"
            ? `${sideA}² + ${sideB}² = ${Number.isInteger(cVal) ? `${cVal}²` : (cVal * cVal).toFixed(1)}`
            : mode === "tri306090"
              ? "30°-60°-90°: ½ Hyp & (√3/2) Hyp"
              : mode === "tri454590"
                ? "45°-45°-90°: Leg = (1/√2) Hyp"
                : "Trapezium Area Proof (x² + y² = z²)"}
        </div>
        {mode === "triplet" && (
          <div className="text-slate-300">
            {isIntTriplet
              ? `Pythagorean Triplet (${sideA}, ${sideB}, ${cVal}) ✓`
              : `Hypotenuse c ≈ ${cVal.toFixed(2)}`}
          </div>
        )}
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
