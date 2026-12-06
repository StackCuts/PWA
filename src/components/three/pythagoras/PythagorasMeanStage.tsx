"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { PythagorasM2Mode } from "@/data/chapters/pythagoras-mean";
import { useLanguage } from "@/lib/i18n";

export interface PythagorasMeanStageProps {
  mode: PythagorasM2Mode;
  ps: number;
  sr: number;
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

function ConverseView({
  pqrGeo,
  controlsRef,
}: {
  pqrGeo: THREE.BufferGeometry;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const abcGeo = useMemo(
    () =>
      makeTriGeo(
        [
          [-1.35, 0],
          [-0.3, 0],
          [-1.35, 1.15],
        ],
        0.08
      ),
    []
  );
  useEffect(() => () => abcGeo.dispose(), [abcGeo]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        {/* Left △ABC */}
        <mesh geometry={abcGeo}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.86} />
        </mesh>
        <Line points={[[-1.35, 0, 0.1], [-0.3, 0, 0.1], [-1.35, 1.15, 0.1], [-1.35, 0, 0.1]]} color="#99f6e4" lineWidth={2.5} />

        {/* Right △PQR constructed with ∠Q=90° */}
        <group position={[0.38, 0, 0]}>
          <mesh geometry={pqrGeo}>
            <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.86} />
          </mesh>
          <Line points={[[-0.08, 0, 0.1], [0.98, 0, 0.1], [-0.08, 1.15, 0.1], [-0.08, 0, 0.1]]} color="#bae6fd" lineWidth={2.5} />
          <Line points={[[-0.08, 0.16, 0.1], [0.08, 0.16, 0.1], [0.08, 0, 0.1]]} color="#fde047" lineWidth={2.2} />
        </group>

        <LabelSprite text="△ABC (AC²=AB²+BC²)" position={[-0.82, -0.2, 0.12]} bgColor="#0f766e" scale={[1.38, 0.22, 1]} />
        <LabelSprite text="△PQR (∠Q=90°)" position={[0.85, -0.2, 0.12]} bgColor="#0369a1" scale={[1.1, 0.22, 1]} />
        <LabelSprite text="≅ (SSS Test) ⇒ ∠B=90°" position={[0, 1.38, 0.12]} bgColor="#b45309" scale={[1.55, 0.24, 1]} />
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.58, 0]} enablePan={false} minDistance={2.6} maxDistance={6.4} maxPolarAngle={Math.PI * 0.55} />
    </>
  );
}

function MeanScene({
  mode,
  ps,
  sr,
  controlsRef,
}: PythagorasMeanStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [mode, ps, sr, invalidate]);

  // Thales theorem: keep PR = 2.6 centered along [-1.3, +1.3] at y=0.
  // For given PS and SR, Q rests exactly on semicircle: ∠PQR = 90° ALWAYS!
  const total = Math.max(1, ps + sr);
  const f = Math.max(0.18, Math.min(0.82, ps / total));
  const halfPR = 1.3;
  const px = -halfPR;
  const rx = halfPR;
  const sx = -halfPR + 2 * halfPR * f;
  // Semi-circle height h = sqrt(dist_P_S * dist_S_R)
  const qy = Math.sqrt((halfPR + sx) * (halfPR - sx));
  const qx = sx;
  const qsVal = Math.sqrt(ps * sr);

  const { leftGeo, rightGeo, pqrGeo } = useMemo(() => {
    return {
      leftGeo: makeTriGeo(
        [
          [px, 0],
          [sx, 0],
          [qx, qy],
        ],
        0.09
      ),
      rightGeo: makeTriGeo(
        [
          [sx, 0],
          [rx, 0],
          [qx, qy],
        ],
        0.07
      ),
      pqrGeo: makeTriGeo(
        [
          [-0.08, 0],
          [0.98, 0],
          [-0.08, 1.15],
        ],
        0.08
      ),
    };
  }, [px, sx, rx, qx, qy]);

  useEffect(
    () => () => {
      leftGeo.dispose();
      rightGeo.dispose();
      pqrGeo.dispose();
    },
    [leftGeo, rightGeo, pqrGeo]
  );

  // Mode: Converse of Pythagoras (Compare △ABC on left with right-constructed △PQR on right)
  if (mode === "converse") {
    return <ConverseView pqrGeo={pqrGeo} controlsRef={controlsRef} />;
  }

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <directionalLight position={[-4, 3, -3]} intensity={0.4} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group position={[0, 0.04, 0]}>
        {/* Sub-triangle 1 (Left PSQ) */}
        <mesh geometry={leftGeo}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.88} />
        </mesh>
        {/* Sub-triangle 2 (Right QSR) */}
        <mesh geometry={rightGeo}>
          <meshStandardMaterial color={mode === "pyth-proof" ? "#f59e0b" : "#0284c7"} roughness={0.35} transparent opacity={0.84} />
        </mesh>

        {/* Outer right-triangle PRQ boundary */}
        <Line points={[[px, 0, 0.1], [qx, qy, 0.1], [rx, 0, 0.1], [px, 0, 0.1]]} color="#ffffff" lineWidth={2.6} />

        {/* Glowing Altitude QS / BD */}
        <Line points={[[qx, qy, 0.11], [sx, 0, 0.11]]} color="#fde047" lineWidth={3.2} />
        {/* Right-angle marker at foot S/D */}
        <Line points={[[sx, 0.13, 0.11], [sx + 0.13, 0.13, 0.11], [sx + 0.13, 0, 0.11]]} color="#fde047" lineWidth={2} />

        {/* Labels: right-sim & pyth-proof follow △ABC with ∠B=90° and BD ⊥ AC; geom-mean follows △PQR with ∠Q=90° and QS ⊥ PR */}
        <LabelSprite text={mode === "geom-mean" ? "Q (90°)" : "B (90°)"} position={[qx, qy + 0.18, 0.12]} bgColor="#0f172a" scale={[0.65, 0.21, 1]} />
        <LabelSprite text={mode === "geom-mean" ? "P" : "A"} position={[px - 0.14, -0.02, 0.12]} bgColor="#0f766e" scale={[0.3, 0.2, 1]} />
        <LabelSprite text={mode === "geom-mean" ? "R" : "C"} position={[rx + 0.14, -0.02, 0.12]} bgColor="#0369a1" scale={[0.3, 0.2, 1]} />

        {mode === "geom-mean" && (
          <>
            <LabelSprite text={`PS=${ps}`} position={[(px + sx) / 2, -0.2, 0.12]} bgColor="#0f766e" scale={[0.65, 0.21, 1]} />
            <LabelSprite text={`SR=${sr}`} position={[(sx + rx) / 2, -0.2, 0.12]} bgColor="#0369a1" scale={[0.65, 0.21, 1]} />
            <LabelSprite text={`QS=${Number.isInteger(qsVal) ? qsVal : qsVal.toFixed(1)}`} position={[sx + 0.32, qy * 0.45, 0.13]} bgColor="#b45309" scale={[0.72, 0.22, 1]} />
          </>
        )}

        {mode === "right-sim" && (
          <>
            <LabelSprite text="△ADB" position={[(px + sx) / 2, qy * 0.35, 0.12]} bgColor="#047857" scale={[0.62, 0.2, 1]} />
            <LabelSprite text="△BDC" position={[(sx + rx) / 2, qy * 0.35, 0.12]} bgColor="#0369a1" scale={[0.62, 0.2, 1]} />
            <LabelSprite text="D" position={[sx, -0.18, 0.12]} bgColor="#b45309" scale={[0.3, 0.2, 1]} />
          </>
        )}

        {mode === "pyth-proof" && (
          <>
            <LabelSprite text="AB² = AD·AC" position={[(px + sx) / 2 - 0.1, qy * 0.42, 0.12]} bgColor="#047857" scale={[0.98, 0.21, 1]} />
            <LabelSprite text="BC² = DC·AC" position={[(sx + rx) / 2 + 0.1, qy * 0.42, 0.12]} bgColor="#b45309" scale={[0.98, 0.21, 1]} />
            <LabelSprite text="D" position={[sx, -0.18, 0.12]} bgColor="#0f172a" scale={[0.3, 0.2, 1]} />
          </>
        )}
      </group>

      <StageOrbitControls ref={controlsRef} makeDefault target={[0, 0.56, 0]} enablePan={false} minDistance={2.5} maxDistance={6.2} maxPolarAngle={Math.PI * 0.56} />
    </>
  );
}

export function PythagorasMeanStage({
  mode,
  ps,
  sr,
}: PythagorasMeanStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const qsVal = Math.sqrt(ps * sr);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-teal-200/80 bg-gradient-to-b from-slate-900 via-teal-950 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 0.85, 4.15], fov: 44 }}
      >
        <MeanScene mode={mode} ps={ps} sr={sr} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-118px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-teal-300">
          {mode === "geom-mean"
            ? `QS² = ${ps} × ${sr} = ${(ps * sr).toFixed(0)} ⇒ QS = ${Number.isInteger(qsVal) ? qsVal : qsVal.toFixed(2)}`
            : mode === "right-sim"
              ? "△ADB ~ △BDC ~ △ABC (AA Test)"
              : mode === "pyth-proof"
                ? "AB² + BC² = AC(AD + DC) = AC²"
                : "AC² = AB² + BC² ⇒ SSS ≅ ⇒ ∠B = 90°"}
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
