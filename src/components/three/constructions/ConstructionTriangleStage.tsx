"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { ConstM1Mode } from "@/data/chapters/constructions";
import { useLanguage } from "@/lib/i18n";

export interface ConstructionTriangleStageProps {
  mode: ConstM1Mode;
  buildStep: number; // 1..4 animated construction phase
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

function arcPts(
  cx: number,
  cy: number,
  r: number,
  degStart: number,
  degEnd: number,
  z = 0.08,
  segs = 20
): [number, number, number][] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segs; i++) {
    const rad = ((degStart + ((degEnd - degStart) * i) / segs) * Math.PI) / 180;
    pts.push([cx + r * Math.cos(rad), cy + r * Math.sin(rad), z]);
  }
  return pts;
}

const EX1_B: [number, number] = [-1.45, 0.56];
const EX1_A: [number, number] = [-0.25, 0.56];
const EX1_C: [number, number] = [-0.95, 1.54];
const EX1_Q: [number, number] = [0.42, 0.56];
const EX1_P: [number, number] = [1.22, 0.56];
const EX1_R: [number, number] = [0.75, 1.22];

function NoCommonVertexView({ step }: { step: number }) {
  // Solved Ex. 1 (p. 92 Fig. 4.2): △ABC (left) & smaller △PQR (right) ratio 3:2
  const b = EX1_B;
  const a = EX1_A;
  const c = EX1_C;
  const q = EX1_Q;
  const p = EX1_P;
  const r = EX1_R;

  const cArc1 = useMemo(() => arcPts(EX1_B[0], EX1_B[1], 1.1, 45, 80, 0.07), []);
  const cArc2 = useMemo(() => arcPts(EX1_A[0], EX1_A[1], 1.2, 115, 145, 0.07), []);
  const rArc1 = useMemo(() => arcPts(EX1_Q[0], EX1_Q[1], 0.74, 45, 80, 0.07), []);
  const rArc2 = useMemo(() => arcPts(EX1_P[0], EX1_P[1], 0.81, 115, 145, 0.07), []);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Step 1+: △ABC with compass arcs at C */}
        <Line points={[[b[0], b[1], 0.09], [a[0], a[1], 0.09], [c[0], c[1], 0.09], [b[0], b[1], 0.09]]} color="#fcd34d" lineWidth={3} />
        <Line points={cArc1} color="#94a3b8" lineWidth={1.6} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={cArc2} color="#94a3b8" lineWidth={1.6} dashed dashSize={0.05} gapSize={0.03} />

        <LabelSprite text="B" position={[b[0] - 0.14, b[1] - 0.06, 0.12]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="A" position={[a[0] + 0.14, a[1] - 0.06, 0.12]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="C" position={[c[0], c[1] + 0.15, 0.12]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />

        {/* Step 2+: Side PQ computed base on right */}
        {step >= 2 && (
          <>
            <Line points={[[q[0], q[1], 0.1], [p[0], p[1], 0.1]]} color="#34d399" lineWidth={3.2} />
            <LabelSprite text="Q" position={[q[0] - 0.12, q[1] - 0.06, 0.12]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="P" position={[p[0] + 0.14, p[1] - 0.06, 0.12]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {/* Step 3+: Compass arcs at R */}
        {step >= 3 && (
          <>
            <Line points={rArc1} color="#38bdf8" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.03} />
            <Line points={rArc2} color="#38bdf8" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.03} />
            <LabelSprite text="R" position={[r[0], r[1] + 0.15, 0.12]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {/* Step 4: Completed △PQR */}
        {step >= 4 && (
          <Line points={[[q[0], q[1], 0.11], [r[0], r[1], 0.11], [p[0], p[1], 0.11]]} color="#34d399" lineWidth={3.2} />
        )}

        <LabelSprite text="PQ=3.6, QR=2.8, PR=4.0" position={[0, 0.14, 0.12]} bgColor="#0f172a" scale={[1.5, 0.21, 1]} />
      </group>
    </>
  );
}

function CommonSmallerView({ step }: { step: number }) {
  // Textbook Fig. 4.4–4.5 (Ex. 2): AB : A'B = 5 : 3 (△A'BC' INSIDE △ABC)
  const b: [number, number] = [-1.15, 0.72];
  const c: [number, number] = [1.15, 0.72];
  const a: [number, number] = [0.22, 1.72];

  const cPrime: [number, number] = [
    b[0] + (c[0] - b[0]) * 0.6,
    b[1] + (c[1] - b[1]) * 0.6,
  ];
  const aPrime: [number, number] = [
    b[0] + (a[0] - b[0]) * 0.6,
    b[1] + (a[1] - b[1]) * 0.6,
  ];

  // Lower ray T1..T5 at -19°
  const ticks = [1, 2, 3, 4, 5].map((k) => {
    const d = k * 0.34;
    const rad = (-19 * Math.PI) / 180;
    return [b[0] + d * Math.cos(rad), b[1] + d * Math.sin(rad)] as [number, number];
  });

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Step 1+: Original △ABC */}
        <Line points={[[b[0], b[1], 0.09], [c[0], c[1], 0.09], [a[0], a[1], 0.09], [b[0], b[1], 0.09]]} color="#fcd34d" lineWidth={3} />
        <LabelSprite text="B" position={[b[0] - 0.14, b[1], 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="C" position={[c[0] + 0.14, c[1], 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="A" position={[a[0], a[1] + 0.15, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />

        {/* Step 2+: Lower ray B->T5 with 5 equal compass ticks */}
        {step >= 2 && (
          <>
            <Line points={[[b[0], b[1], 0.08], [ticks[4][0] + 0.28, ticks[4][1] - 0.13, 0.08]]} color="#94a3b8" lineWidth={2} />
            {ticks.map((pt, i) => (
              <Line
                key={i}
                points={[[pt[0] - 0.04, pt[1] + 0.05, 0.09], [pt[0] + 0.04, pt[1] - 0.05, 0.09]]}
                color={i === 2 || i === 4 ? "#34d399" : "#e2e8f0"}
                lineWidth={2.2}
              />
            ))}
            <LabelSprite text="T₃" position={[ticks[2][0] - 0.06, ticks[2][1] - 0.15, 0.13]} bgColor="#047857" scale={[0.28, 0.19, 1]} />
            <LabelSprite text="T₅" position={[ticks[4][0] + 0.14, ticks[4][1] - 0.1, 0.13]} bgColor="#0369a1" scale={[0.28, 0.19, 1]} />
          </>
        )}

        {/* Step 3+: Parallel T5C and T3C' */}
        {step >= 3 && (
          <>
            <Line points={[[ticks[4][0], ticks[4][1], 0.1], [c[0], c[1], 0.1]]} color="#38bdf8" lineWidth={2.2} dashed dashSize={0.06} gapSize={0.04} />
            <Line points={[[ticks[2][0], ticks[2][1], 0.1], [cPrime[0], cPrime[1], 0.1]]} color="#34d399" lineWidth={2.5} />
            <LabelSprite text="C'" position={[cPrime[0] + 0.08, cPrime[1] - 0.14, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {/* Step 4: Parallel C'A' ∥ CA => △A'BC' */}
        {step >= 4 && (
          <>
            <Line points={[[cPrime[0], cPrime[1], 0.12], [aPrime[0], aPrime[1], 0.12]]} color="#34d399" lineWidth={3.4} />
            <Line points={[[b[0], b[1], 0.12], [cPrime[0], cPrime[1], 0.12]]} color="#34d399" lineWidth={3.4} />
            <Line points={[[b[0], b[1], 0.12], [aPrime[0], aPrime[1], 0.12]]} color="#34d399" lineWidth={3.4} />
            <LabelSprite text="A'" position={[aPrime[0] - 0.14, aPrime[1] + 0.1, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function CommonLargerView({ step }: { step: number }) {
  // Textbook Fig. 4.8 (Ex. 3): AB : A'B = 5 : 7 (△A'BC' ENCLOSES △ABC)
  const b: [number, number] = [-1.25, 0.66];
  const c: [number, number] = [0.45, 0.66];
  const a: [number, number] = [-0.28, 1.4];

  const cPrime: [number, number] = [
    b[0] + (c[0] - b[0]) * 1.4,
    b[1] + (c[1] - b[1]) * 1.4,
  ];
  const aPrime: [number, number] = [
    b[0] + (a[0] - b[0]) * 1.4,
    b[1] + (a[1] - b[1]) * 1.4,
  ];

  // Lower ray T1..T7 at -22 deg
  const ticks = [1, 2, 3, 4, 5, 6, 7].map((k) => {
    const d = k * 0.27;
    const rad = (-22 * Math.PI) / 180;
    return [b[0] + d * Math.cos(rad), b[1] + d * Math.sin(rad)] as [number, number];
  });

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Step 1+: Base △ABC */}
        <Line points={[[b[0], b[1], 0.09], [c[0], c[1], 0.09], [a[0], a[1], 0.09], [b[0], b[1], 0.09]]} color="#fcd34d" lineWidth={3} />
        <LabelSprite text="B" position={[b[0] - 0.14, b[1], 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="C (5)" position={[c[0], c[1] + 0.14, 0.13]} bgColor="#b45309" scale={[0.48, 0.19, 1]} />
        <LabelSprite text="A" position={[a[0] - 0.14, a[1] + 0.06, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />

        {/* Step 2+: Ray BC extended + Ray BA extended + 7 parts on ray */}
        {step >= 2 && (
          <>
            <Line points={[[c[0], c[1], 0.09], [cPrime[0] + 0.25, cPrime[1], 0.09]]} color="#94a3b8" lineWidth={2.2} />
            <Line points={[[a[0], a[1], 0.09], [aPrime[0] + 0.14, aPrime[1] + 0.14, 0.09]]} color="#94a3b8" lineWidth={2.2} />
            <Line points={[[b[0], b[1], 0.08], [ticks[6][0] + 0.16, ticks[6][1] - 0.06, 0.08]]} color="#94a3b8" lineWidth={1.8} />
            {ticks.map((pt, i) => (
              <Line
                key={i}
                points={[[pt[0] - 0.03, pt[1] + 0.04, 0.09], [pt[0] + 0.03, pt[1] - 0.04, 0.09]]}
                color={i === 4 || i === 6 ? "#34d399" : "#e2e8f0"}
                lineWidth={2}
              />
            ))}
          </>
        )}

        {/* Step 3+: Parallel join to locate C' at 7th part */}
        {step >= 3 && (
          <>
            <Line points={[[ticks[4][0], ticks[4][1], 0.1], [c[0], c[1], 0.1]]} color="#38bdf8" lineWidth={2.2} dashed dashSize={0.05} gapSize={0.04} />
            <Line points={[[ticks[6][0], ticks[6][1], 0.1], [cPrime[0], cPrime[1], 0.1]]} color="#34d399" lineWidth={2.4} />
            <LabelSprite text="C' (7)" position={[cPrime[0] + 0.08, cPrime[1] - 0.15, 0.13]} bgColor="#047857" scale={[0.5, 0.19, 1]} />
          </>
        )}

        {/* Step 4: Parallel C'A' ∥ CA => Larger △A'BC' */}
        {step >= 4 && (
          <>
            <Line points={[[cPrime[0], cPrime[1], 0.12], [aPrime[0], aPrime[1], 0.12]]} color="#34d399" lineWidth={3.4} />
            <Line points={[[b[0], b[1], 0.12], [cPrime[0], cPrime[1], 0.12]]} color="#34d399" lineWidth={3.4} />
            <Line points={[[b[0], b[1], 0.12], [aPrime[0], aPrime[1], 0.12]]} color="#34d399" lineWidth={3.4} />
            <LabelSprite text="A'" position={[aPrime[0] - 0.14, aPrime[1] + 0.1, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function BowtieAltView({ step }: { step: number }) {
  // Textbook Fig. 4.6 ("Let's think" p. 94): Opposite bowtie △A'BC' at vertex B (3:5 opposite)
  const b: [number, number] = [-0.12, 1.0];
  const a: [number, number] = [1.1, 1.78];
  const c: [number, number] = [1.05, 0.34];

  const aPrime: [number, number] = [
    b[0] - (a[0] - b[0]) * 0.65,
    b[1] - (a[1] - b[1]) * 0.65,
  ];
  const cPrime: [number, number] = [
    b[0] - (c[0] - b[0]) * 0.65,
    b[1] - (c[1] - b[1]) * 0.65,
  ];

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Step 1+: △ABC on right */}
        <Line points={[[b[0], b[1], 0.1], [a[0], a[1], 0.1], [c[0], c[1], 0.1], [b[0], b[1], 0.1]]} color="#fcd34d" lineWidth={3} />
        <LabelSprite text="B" position={[b[0], b[1] + 0.18, 0.13]} bgColor="#be123c" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="A" position={[a[0] + 0.14, a[1] + 0.06, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="C" position={[c[0] + 0.14, c[1] - 0.06, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />

        {/* Step 2+: Extend rays AB and CB past B to left */}
        {step >= 2 && (
          <>
            <Line points={[[b[0], b[1], 0.09], [aPrime[0] - 0.2, aPrime[1] - 0.12, 0.09]]} color="#94a3b8" lineWidth={2.2} dashed dashSize={0.06} gapSize={0.04} />
            <Line points={[[b[0], b[1], 0.09], [cPrime[0] - 0.2, cPrime[1] + 0.12, 0.09]]} color="#94a3b8" lineWidth={2.2} dashed dashSize={0.06} gapSize={0.04} />
          </>
        )}

        {/* Step 3+: Mark C' and A' at 3/5 parts on opposite rays */}
        {step >= 3 && (
          <>
            <LabelSprite text="C'" position={[cPrime[0] - 0.14, cPrime[1] + 0.12, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="A'" position={[aPrime[0] - 0.14, aPrime[1] - 0.1, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {/* Step 4: Completed opposite △A'BC' */}
        {step >= 4 && (
          <Line points={[[b[0], b[1], 0.12], [cPrime[0], cPrime[1], 0.12], [aPrime[0], aPrime[1], 0.12], [b[0], b[1], 0.12]]} color="#34d399" lineWidth={3.4} />
        )}

        <LabelSprite text="∠A'BC' ≅ ∠ABC (Opposite)" position={[0, 0.06, 0.13]} bgColor="#0f172a" scale={[1.65, 0.21, 1]} />
      </group>
    </>
  );
}

function ConstructionScene({
  mode,
  buildStep,
  controlsRef,
}: ConstructionTriangleStageProps & {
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
      {mode === "common-smaller" ? (
        <CommonSmallerView step={buildStep} />
      ) : mode === "common-larger" ? (
        <CommonLargerView step={buildStep} />
      ) : mode === "bowtie-alt" ? (
        <BowtieAltView step={buildStep} />
      ) : (
        <NoCommonVertexView step={buildStep} />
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

export function ConstructionTriangleStage({
  mode,
  buildStep,
}: ConstructionTriangleStageProps) {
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
        <ConstructionScene
          mode={mode}
          buildStep={clampedStep}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-amber-300">
          {mode === "no-common-vertex"
            ? `Step ${clampedStep}/4 • Distinct: Calculate sides → Construct △PQR`
            : mode === "common-smaller"
              ? `Step ${clampedStep}/4 • Smaller (5:3): Divide BC in 5, pick 3rd part C'`
              : mode === "common-larger"
                ? `Step ${clampedStep}/4 • Larger (5:7): Divide BC in 5, mark C' at 7th`
                : `Step ${clampedStep}/4 • Opposite Bowtie (Fig. 4.6): ∠A'BC'≅∠ABC`}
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
