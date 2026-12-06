"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { ConstM2Mode } from "@/data/chapters/constructions-on-circle";
import { useLanguage } from "@/lib/i18n";

export interface ConstructionOnCircleStageProps {
  mode: ConstM2Mode;
  buildStep: number; // 1..4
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

function arcPts(
  cx: number,
  cy: number,
  r: number,
  degStart: number,
  degEnd: number,
  z = 0.1,
  segs = 22
): [number, number, number][] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segs; i++) {
    const rad = ((degStart + ((degEnd - degStart) * i) / segs) * Math.PI) / 180;
    pts.push([cx + r * Math.cos(rad), cy + r * Math.sin(rad), z]);
  }
  return pts;
}

function WithCentreView({ step }: { step: number }) {
  // Textbook Fig. 4.10 (p. 96): Circle centre C(-0.35, 0.98), radius 0.85, point P on right, ray CX
  const cx = -0.35;
  const cy = 0.98;
  const R = 0.85;
  const px = cx + R; // 0.50
  const py = cy;
  const xx = px + 0.82;

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), []);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(cx, cy, R, 0.08), [cx, cy, R]);
  const arcL = useMemo(() => arcPts(px, py, 0.34, 150, 210, 0.1), [px, py]);
  const arcR = useMemo(() => arcPts(px, py, 0.34, -30, 30, 0.1), [px, py]);
  const topBisL = useMemo(() => arcPts(px - 0.34, py, 0.72, 42, 74, 0.1), [px, py]);
  const topBisR = useMemo(() => arcPts(px + 0.34, py, 0.72, 106, 138, 0.1), [px, py]);
  const botBisL = useMemo(() => arcPts(px - 0.34, py, 0.72, -74, -42, 0.1), [px, py]);
  const botBisR = useMemo(() => arcPts(px + 0.34, py, 0.72, -138, -106, 0.1), [px, py]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[cx, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <Line points={rim} color="#fcd34d" lineWidth={2.4} />
        <LabelSprite text="C" position={[cx - 0.14, cy, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="P" position={[px - 0.13, py - 0.15, 0.14]} bgColor="#047857" scale={[0.26, 0.19, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[cx, cy, 0.1], [xx, py, 0.1]]} color="#ffffff" lineWidth={2.6} />
            <LabelSprite text="X" position={[xx + 0.13, py, 0.14]} bgColor="#334155" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={arcL} color="#38bdf8" lineWidth={2} />
            <Line points={arcR} color="#38bdf8" lineWidth={2} />
            <Line points={topBisL} color="#94a3b8" lineWidth={1.7} />
            <Line points={topBisR} color="#94a3b8" lineWidth={1.7} />
            <Line points={botBisL} color="#94a3b8" lineWidth={1.7} />
            <Line points={botBisR} color="#94a3b8" lineWidth={1.7} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[px, py - 0.88, 0.12], [px, py + 0.88, 0.12]]} color="#34d399" lineWidth={3.4} />
            <Line points={[[px - 0.12, py, 0.13], [px - 0.12, py + 0.12, 0.13], [px, py + 0.12, 0.13]]} color="#fde047" lineWidth={2.2} />
            <LabelSprite text="l (90°)" position={[px + 0.28, py + 0.72, 0.14]} bgColor="#047857" scale={[0.56, 0.2, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function WithoutCentreView({ step }: { step: number }) {
  // Textbook Fig. 4.12 (p. 97): Inscribed △ABC with C at bottom (-90°), copy ∠BAC = ∠BCD
  const cx = 0;
  const cy = 1.02;
  const R = 0.88;
  const pt = (d: number): [number, number] => [
    cx + R * Math.cos((d * Math.PI) / 180),
    cy + R * Math.sin((d * Math.PI) / 180),
  ];

  const [ax, ay] = pt(138);
  const [bx, by] = pt(32);
  const [pxC, pyC] = pt(-90); // C at bottom

  const dirAC = (Math.atan2(pyC - ay, pxC - ax) * 180) / Math.PI;
  const dirAB = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
  const dirCB = (Math.atan2(by - pyC, bx - pxC) * 180) / Math.PI;

  const arcA = useMemo(() => arcPts(ax, ay, 0.36, dirAC - 8, dirAB + 8, 0.1), [ax, ay, dirAC, dirAB]);
  const arcC = useMemo(() => arcPts(pxC, pyC, 0.36, -12, dirCB + 8, 0.1), [pxC, pyC, dirCB]);
  // Angle BAC in degrees: arc at C spans from dirCB backward to tangent angle (0 deg! Wait: tangent at bottom (-90) is horizontal 0°!)
  // Actually let's check inscribed ∠BAC cleanly: B is at 32°, C is at -90° => central arc BC = 122° => ∠BAC = 61°, and tangent at C = 0°, so dirCB = 61°! EXACT!
  const rx = pxC + 0.36 * Math.cos((dirCB * Math.PI) / 180);
  const ry = pyC + 0.36 * Math.sin((dirCB * Math.PI) / 180);
  const dxD = pxC + 0.36;
  const dyD = pyC;
  const arcD = useMemo(() => arcPts(rx, ry, Math.hypot(dxD - rx, dyD - ry), -110, -40, 0.1), [rx, ry, dxD, dyD]);

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), []);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(cx, cy, R, 0.08), [cx, cy, R]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[cx, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.26} />
        </mesh>
        <Line points={rim} color="#fcd34d" lineWidth={2.4} />
        <LabelSprite text="C" position={[pxC, pyC - 0.15, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[ax, ay, 0.1], [bx, by, 0.1], [pxC, pyC, 0.1], [ax, ay, 0.1]]} color="#ffffff" lineWidth={2.6} />
            <LabelSprite text="A" position={[ax - 0.15, ay + 0.1, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="B" position={[bx + 0.15, by + 0.06, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={arcA} color="#38bdf8" lineWidth={2.2} />
            <Line points={arcC} color="#38bdf8" lineWidth={2.2} />
            <Line points={arcD} color="#fb7185" lineWidth={2.2} />
            <LabelSprite text="M" position={[ax + 0.44, ay + 0.02, 0.14]} bgColor="#334155" scale={[0.24, 0.18, 1]} />
            <LabelSprite text="N" position={[ax + 0.14, ay - 0.42, 0.14]} bgColor="#334155" scale={[0.24, 0.18, 1]} />
            <LabelSprite text="R" position={[rx - 0.14, ry + 0.1, 0.14]} bgColor="#be123c" scale={[0.24, 0.18, 1]} />
            <LabelSprite text="D" position={[dxD + 0.14, dyD - 0.14, 0.14]} bgColor="#be123c" scale={[0.24, 0.18, 1]} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[-1.28, pyC, 0.12], [1.28, pyC, 0.12]]} color="#34d399" lineWidth={3.4} />
            <LabelSprite text="△MAN ≅ △RCD ⇒ ∠BCD ≅ ∠BAC" position={[0, pyC - 0.36, 0.14]} bgColor="#0f172a" scale={[2.1, 0.21, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function DiameterParallelView({ step }: { step: number }) {
  // Set 4.2 Q4: r = 3.3 cm, diameter PQ = 6.6 cm => Parallel tangents at P and Q
  const R = 0.86;
  const cy = 1.02;
  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), []);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(0, cy, R, 0.08), []);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[0, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <Line points={rim} color="#fcd34d" lineWidth={2.4} />
        <LabelSprite text="O" position={[0, cy + 0.13, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[-R, cy, 0.11], [R, cy, 0.11]]} color="#ffffff" lineWidth={3} />
            <LabelSprite text="P" position={[-R - 0.16, cy, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="Q" position={[R + 0.16, cy, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={[[-R, cy - 0.85, 0.12], [-R, cy + 0.85, 0.12]]} color="#34d399" lineWidth={3.2} />
            <Line points={[[-R + 0.12, cy, 0.13], [-R + 0.12, cy + 0.12, 0.13], [-R, cy + 0.12, 0.13]]} color="#fde047" lineWidth={2} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[R, cy - 0.85, 0.12], [R, cy + 0.85, 0.12]]} color="#34d399" lineWidth={3.2} />
            <Line points={[[R - 0.12, cy, 0.13], [R - 0.12, cy + 0.12, 0.13], [R, cy + 0.12, 0.13]]} color="#fde047" lineWidth={2} />
            <LabelSprite text="PQ = 6.6 (Diameter) ⇒ l₁ ∥ l₂" position={[0, cy - R - 0.24, 0.14]} bgColor="#0f172a" scale={[1.95, 0.21, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function ChordIntersectView({ step }: { step: number }) {
  // Set 4.2 Q5: r = 3.4, chord MN = 5.7 (< 6.8 diameter) -> tangents intersect outside
  const R = 0.84;
  const cx = -0.32;
  const cy = 1.02;
  // sin(halfAngle) = (5.7/2) / 3.4 = 2.85 / 3.4 = 0.838 -> alpha ≈ 57°
  const alpha = (57 * Math.PI) / 180;
  const mx = cx + R * Math.cos(alpha);
  const my = cy + R * Math.sin(alpha);
  const nx = cx + R * Math.cos(-alpha);
  const ny = cy + R * Math.sin(-alpha);
  // Tangents meet along horizontal axis at P = (cx + R / cos(alpha), cy)
  const px = cx + R / Math.cos(alpha);
  const py = cy;

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), []);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(cx, cy, R, 0.08), [cx, cy, R]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[cx, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <Line points={rim} color="#fcd34d" lineWidth={2.4} />
        <LabelSprite text="O" position={[cx - 0.14, cy, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[mx, my, 0.11], [nx, ny, 0.11]]} color="#ffffff" lineWidth={3} />
            <LabelSprite text="M" position={[mx - 0.04, my + 0.16, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="N" position={[nx - 0.04, ny - 0.16, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={[[cx, cy, 0.1], [mx, my, 0.1]]} color="#94a3b8" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.04} />
            <Line points={[[cx, cy, 0.1], [nx, ny, 0.1]]} color="#94a3b8" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.04} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[mx, my, 0.12], [px, py, 0.12], [nx, ny, 0.12]]} color="#34d399" lineWidth={3.2} />
            <LabelSprite text="P" position={[px + 0.15, py, 0.14]} bgColor="#be123c" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="MN=5.7 < 6.8 ⇒ Tangents Meet!" position={[0, cy - R - 0.24, 0.14]} bgColor="#0f172a" scale={[1.95, 0.21, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function OnCircleScene({
  mode,
  buildStep,
  controlsRef,
}: ConstructionOnCircleStageProps & {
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
  }, [buildStep, invalidate]);

  return (
    <>
      {mode === "without-centre" ? (
        <WithoutCentreView step={buildStep} />
      ) : mode === "diameter-parallel" ? (
        <DiameterParallelView step={buildStep} />
      ) : mode === "chord-intersect" ? (
        <ChordIntersectView step={buildStep} />
      ) : (
        <WithCentreView step={buildStep} />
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

export function ConstructionOnCircleStage({
  mode,
  buildStep,
}: ConstructionOnCircleStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const clampedStep = Math.max(1, Math.min(4, Math.round(buildStep)));

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-amber-200/80 bg-gradient-to-b from-slate-900 via-amber-950/50 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.04, 4.72], fov: 44 }}
      >
        <OnCircleScene
          mode={mode}
          buildStep={clampedStep}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-amber-300">
          {mode === "without-centre"
            ? `Step ${clampedStep}/4 • No Centre: Copy ∠BAC ≅ ∠BCD`
            : mode === "diameter-parallel"
              ? `Step ${clampedStep}/4 • Q4: Diameter PQ ⇒ Parallel Tangents`
              : mode === "chord-intersect"
                ? `Step ${clampedStep}/4 • Q5: Chord 5.7 < 6.8 ⇒ Intersect at P`
                : `Step ${clampedStep}/4 • Using Centre: Ray CP ⊥ Tangent l`}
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
