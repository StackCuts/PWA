"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { ConstM3Mode } from "@/data/chapters/constructions-outside";
import { useLanguage } from "@/lib/i18n";

export interface ConstructionFromOutsideStageProps {
  mode: ConstM3Mode;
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

function rightAngleCorner(
  ax: number,
  ay: number,
  ux: number,
  uy: number,
  vx: number,
  vy: number,
  sz = 0.11,
  z = 0.13
): [number, number, number][] {
  return [
    [ax + ux * sz, ay + uy * sz, z],
    [ax + (ux + vx) * sz, ay + (uy + vy) * sz, z],
    [ax + vx * sz, ay + vy * sz, z],
  ];
}

function ExternalTangentsView({
  step,
  mode,
}: {
  step: number;
  mode: ConstM3Mode;
}) {
  // Parametric circle (ox, oy, R) and exterior point (px, oy)
  const cfg =
    mode === "ps42-q6"
      ? {
          ox: -0.5,
          oy: 1.02,
          R: 0.78,
          d: 1.262, // ratio 5.5 / 3.4 * 0.78 = 1.262
          centreLabel: "P",
          extLabel: "Q (5.5)",
          banner: "Q6: PM = 2.75 < r = 3.4 (M inside!)",
        }
      : mode === "ps42-q7"
        ? {
            ox: -0.6,
            oy: 1.02,
            R: 0.8,
            d: 1.424, // ratio 7.3 / 4.1 * 0.80 = 1.424
            centreLabel: "O",
            extLabel: "P (7.3)",
            banner: "Q7: r=4.1, OP=7.3 ⇒ PA=PB≈6.04",
          }
        : mode === "semicircle-proof"
          ? {
              ox: -0.78,
              oy: 1.02,
              R: 0.68,
              d: 1.82,
              centreLabel: "O",
              extLabel: "P",
              banner: "Proof: ∠OAP = ∠OBP = 90° ⇒ PA=PB",
            }
          : {
              ox: -0.78,
              oy: 1.02,
              R: 0.68,
              d: 1.82,
              centreLabel: "O",
              extLabel: "P",
              banner: "Fig. 4.14: Bisector M → ⊙(M, OM)",
            };

  const { ox, oy, R, d } = cfg;
  const px = ox + d;
  const py = oy;
  const mx = ox + d / 2;
  const rAux = d / 2;

  // Exact tangent intersections A and B:
  const ax = ox + (R * R) / d;
  const ay = oy + R * Math.sqrt(Math.max(0.01, 1 - (R / d) * (R / d)));
  const bx = ax;
  const by = oy - R * Math.sqrt(Math.max(0.01, 1 - (R / d) * (R / d)));

  // Right angle corner unit vectors at A and B
  const lenAO = Math.hypot(ox - ax, oy - ay);
  const lenAP = Math.hypot(px - ax, py - ay);
  const uAOx = (ox - ax) / lenAO;
  const uAOy = (oy - ay) / lenAO;
  const uAPx = (px - ax) / lenAP;
  const uAPy = (py - ay) / lenAP;
  const cornerA = rightAngleCorner(ax, ay, uAOx, uAOy, uAPx, uAPy);

  const lenBO = Math.hypot(ox - bx, oy - by);
  const lenBP = Math.hypot(px - bx, py - by);
  const uBOx = (ox - bx) / lenBO;
  const uBOy = (oy - by) / lenBO;
  const uBPx = (px - bx) / lenBP;
  const uBPy = (py - by) / lenBP;
  const cornerB = rightAngleCorner(bx, by, uBOx, uBOy, uBPx, uBPy);

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), [R]);
  useEffect(() => () => discGeo.dispose(), [discGeo]);

  const mainRim = useMemo(() => circleRimPoints(ox, oy, R, 0.08), [ox, oy, R]);
  const auxRim = useMemo(() => circleRimPoints(mx, oy, rAux, 0.09, 64), [mx, oy, rAux]);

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
        {/* Step 1+: Main circle & exterior point */}
        <mesh geometry={discGeo} position={[ox, oy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <Line points={mainRim} color="#fcd34d" lineWidth={2.6} />
        <LabelSprite
          text={cfg.centreLabel}
          position={[ox - 0.14, oy, 0.14]}
          bgColor="#b45309"
          scale={[0.26, 0.19, 1]}
        />
        <LabelSprite
          text={cfg.extLabel}
          position={[px + (cfg.extLabel.length > 2 ? 0.28 : 0.14), py, 0.14]}
          bgColor="#be123c"
          scale={[cfg.extLabel.length > 2 ? 0.56 : 0.26, 0.19, 1]}
        />

        {/* Step 2+: Segment OP + Perpendicular Bisector + Midpoint M */}
        {step >= 2 && (
          <>
            <Line points={[[ox, oy, 0.1], [px, py, 0.1]]} color="#ffffff" lineWidth={2.2} dashed dashSize={0.06} gapSize={0.04} />
            <Line points={[[mx, oy - 0.84, 0.1], [mx, oy + 0.84, 0.1]]} color="#94a3b8" lineWidth={2.0} />
            <LabelSprite
              text="M"
              position={[mx, oy - 0.16, 0.14]}
              bgColor="#334155"
              scale={[0.25, 0.19, 1]}
            />
          </>
        )}

        {/* Step 3+: Auxiliary circle ⊙(M, OM) intersecting main circle at A and B */}
        {step >= 3 && (
          <>
            <Line points={auxRim} color="#38bdf8" lineWidth={2.2} dashed dashSize={0.07} gapSize={0.04} />
            <LabelSprite text="A" position={[ax - 0.04, ay + 0.14, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="B" position={[bx - 0.04, by - 0.14, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {/* Step 4: Tangents PA & PB + radii OA, OB + 90° proof markers */}
        {step >= 4 && (
          <>
            <Line points={[[ox, oy, 0.1], [ax, ay, 0.1]]} color="#fde047" lineWidth={2.0} dashed dashSize={0.04} gapSize={0.03} />
            <Line points={[[ox, oy, 0.1], [bx, by, 0.1]]} color="#fde047" lineWidth={2.0} dashed dashSize={0.04} gapSize={0.03} />
            <Line points={[[ax, ay, 0.12], [px, py, 0.12], [bx, by, 0.12]]} color="#34d399" lineWidth={3.4} />
            <Line points={cornerA} color="#fde047" lineWidth={2.2} />
            <Line points={cornerB} color="#fde047" lineWidth={2.2} />
            <LabelSprite
              text={cfg.banner}
              position={[0.05, -0.02, 0.14]}
              bgColor="#0f172a"
              scale={[1.85, 0.2, 1]}
            />
          </>
        )}
      </group>
    </>
  );
}

function OutsideScene({
  mode,
  buildStep,
  controlsRef,
}: ConstructionFromOutsideStageProps & {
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
  }, [buildStep, invalidate]);

  return (
    <>
      <ExternalTangentsView step={buildStep} mode={mode} />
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

export function ConstructionFromOutsideStage({
  mode,
  buildStep,
}: ConstructionFromOutsideStageProps) {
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
        camera={{ position: [0, 1.0, 4.76], fov: 44 }}
      >
        <OutsideScene
          mode={mode}
          buildStep={clampedStep}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-amber-300">
          {mode === "ps42-q6"
            ? `Step ${clampedStep}/4 • 4.2 Q6: r = 3.4 cm, PQ = 5.5 cm`
            : mode === "ps42-q7"
              ? `Step ${clampedStep}/4 • 4.2 Q7: r = 4.1 cm, OP = 7.3 cm`
              : mode === "semicircle-proof"
                ? `Step ${clampedStep}/4 • Proof: ∠OAP = ∠OBP = 90°`
                : `Step ${clampedStep}/4 • Fig. 4.14: Tangents from P`}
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
