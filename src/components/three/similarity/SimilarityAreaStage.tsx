"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import type { SimilarityAreaMode } from "@/data/chapters/similarity";
import { useLanguage } from "@/lib/i18n";

export interface SimilarityAreaStageProps {
  mode: SimilarityAreaMode;
  b1: number;
  h1: number;
  b2: number;
  h2: number;
}

function LabelSprite({
  text,
  bgColor = "#0f172a",
  position,
}: {
  text: string;
  bgColor?: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 224;
    canvas.height = 68;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(6, 6, 212, 56, 20);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 24px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 112, 35, 196);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.72, 0.22, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function makeTriGeometry(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  ax: number,
  ay: number,
  depth = 0.08
) {
  const shape = new THREE.Shape();
  shape.moveTo(x1, y1);
  shape.lineTo(x2, y2);
  shape.lineTo(ax, ay);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
  });
}

function AreaRatioScene({
  mode,
  b1,
  h1,
  b2,
  h2,
  controlsRef,
}: SimilarityAreaStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [mode, b1, h1, b2, h2, invalidate]);

  const S = 0.14;
  const effH2 =
    mode === "equal-height" || mode === "parallel-equal" ? h1 : h2;
  const effB2 =
    mode === "equal-base" || mode === "parallel-equal" ? b1 : b2;

  const w1 = b1 * S;
  const ht1 = h1 * S;
  const w2 = effB2 * S;
  const ht2 = effH2 * S;

  const { geo1, geo2, apex1, apex2, baseLinePts, parallelTopPts } = useMemo(() => {
    if (mode === "different") {
      const gap = 0.35;
      const totalW = w1 + gap + w2;
      const startX = -totalW / 2;
      const g1 = makeTriGeometry(
        startX,
        0,
        startX + w1,
        0,
        startX + w1 * 0.42,
        ht1,
        0.1
      );
      const x2Start = startX + w1 + gap;
      const g2 = makeTriGeometry(
        x2Start,
        0,
        x2Start + w2,
        0,
        x2Start + w2 * 0.45,
        ht2,
        0.1
      );
      return {
        geo1: g1,
        geo2: g2,
        apex1: [startX + w1 * 0.42, ht1, 0.05] as [number, number, number],
        apex2: [x2Start + w2 * 0.45, ht2, 0.05] as [number, number, number],
        baseLinePts: null,
        parallelTopPts: null,
      };
    }

    if (mode === "equal-height") {
      // Shared vertex A above collinear base B–D–C
      const totalW = w1 + w2;
      const startX = -totalW / 2;
      const midX = startX + w1;
      const endX = startX + totalW;
      const ax = startX + Math.min(w1 * 0.55, totalW * 0.45);
      const g1 = makeTriGeometry(startX, 0, midX, 0, ax, ht1, 0.1);
      const g2 = makeTriGeometry(midX, 0, endX, 0, ax, ht1, 0.08);
      return {
        geo1: g1,
        geo2: g2,
        apex1: [ax, ht1, 0.05] as [number, number, number],
        apex2: [ax, ht1, 0.05] as [number, number, number],
        baseLinePts: [
          [startX - 0.25, 0, 0.06],
          [endX + 0.25, 0, 0.06],
        ] as [number, number, number][],
        parallelTopPts: null,
      };
    }

    if (mode === "equal-base") {
      // Shared base AB, overlapping Z layers with two distinct heights
      const half = w1 / 2;
      const g1 = makeTriGeometry(-half, 0, half, 0, -half * 0.18, ht1, 0.09);
      const g2 = makeTriGeometry(-half, 0, half, 0, half * 0.3, ht2, 0.06);
      return {
        geo1: g1,
        geo2: g2,
        apex1: [-half * 0.18, ht1, 0.05] as [number, number, number],
        apex2: [half * 0.3, ht2, -0.05] as [number, number, number],
        baseLinePts: [
          [-half, 0, 0.1],
          [half, 0, 0.1],
        ] as [number, number, number][],
        parallelTopPts: null,
      };
    }

    // parallel-equal: Same base BC between two parallel horizontal rails!
    const half = w1 / 2;
    const g1 = makeTriGeometry(-half, 0, half, 0, -half * 0.35, ht1, 0.09);
    const g2 = makeTriGeometry(-half, 0, half, 0, half * 0.72, ht1, 0.06);
    return {
      geo1: g1,
      geo2: g2,
      apex1: [-half * 0.35, ht1, 0.05] as [number, number, number],
      apex2: [half * 0.72, ht1, -0.05] as [number, number, number],
      baseLinePts: [
        [-half - 0.5, 0, 0.08],
        [half + 0.5, 0, 0.08],
      ] as [number, number, number][],
      parallelTopPts: [
        [-half - 0.5, ht1, 0.08],
        [half + 0.5, ht1, 0.08],
      ] as [number, number, number][],
    };
  }, [mode, w1, ht1, w2, ht2]);

  useEffect(
    () => () => {
      geo1.dispose();
      geo2.dispose();
    },
    [geo1, geo2]
  );

  return (
    <>
      <ambientLight intensity={0.82} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <directionalLight position={[-4, 3, -3]} intensity={0.45} />

      <Grid
        args={[7, 7]}
        position={[0, -0.02, 0]}
        cellSize={0.5}
        cellColor="#cbd5e1"
        sectionColor="#94a3b8"
        fadeDistance={7}
      />

      <group position={[0, 0.04, 0]}>
        <mesh geometry={geo1} position={[0, 0, mode === "equal-base" || mode === "parallel-equal" ? 0.02 : 0]}>
          <meshStandardMaterial
            color="#059669"
            roughness={0.4}
            transparent
            opacity={0.88}
          />
        </mesh>

        <mesh geometry={geo2} position={[0, 0, mode === "equal-base" || mode === "parallel-equal" ? -0.08 : 0.01]}>
          <meshStandardMaterial
            color="#ea580c"
            roughness={0.4}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* Height perpendicular guides */}
        <Line
          points={[
            [apex1[0], apex1[1], apex1[2]],
            [apex1[0], 0, apex1[2]],
          ]}
          color="#fef08a"
          lineWidth={2.5}
          dashed
          dashSize={0.07}
          gapSize={0.05}
        />

        {(mode === "different" || mode === "equal-base") && (
          <Line
            points={[
              [apex2[0], apex2[1], apex2[2]],
              [apex2[0], 0, apex2[2]],
            ]}
            color="#fed7aa"
            lineWidth={2.5}
            dashed
            dashSize={0.07}
            gapSize={0.05}
          />
        )}

        {baseLinePts && (
          <Line points={baseLinePts} color="#0f172a" lineWidth={3} />
        )}

        {parallelTopPts && (
          <Line points={parallelTopPts} color="#0284c7" lineWidth={3} />
        )}

        {/* Dimension Sprites */}
        <LabelSprite
          text={`Δ1: b=${b1}, h=${h1}`}
          bgColor="#047857"
          position={[apex1[0] - (mode === "equal-height" ? 0.38 : 0), ht1 + 0.24, 0.1]}
        />
        <LabelSprite
          text={`Δ2: b=${effB2}, h=${effH2}`}
          bgColor="#c2410c"
          position={[apex2[0] + (mode === "equal-height" ? 0.45 : 0), effH2 * S + (mode === "equal-height" ? -0.15 : 0.24), -0.05]}
        />
      </group>

      <StageOrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 0.68, 0]}
        enableDamping
        dampingFactor={0.08}
        minDistance={2.4}
        maxDistance={6.2}
        maxPolarAngle={Math.PI / 2 - 0.03}
        onChange={() => invalidate()}
      />
    </>
  );
}

export function SimilarityAreaStage({
  mode,
  b1,
  h1,
  b2,
  h2,
}: SimilarityAreaStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const effH2 =
    mode === "equal-height" || mode === "parallel-equal" ? h1 : h2;
  const effB2 =
    mode === "equal-base" || mode === "parallel-equal" ? b1 : b2;

  const area1 = (b1 * h1) / 2;
  const area2 = (effB2 * effH2) / 2;
  const ratio = area2 > 0 ? area1 / area2 : 1;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 shadow-inner transition-all ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.05, 4.15], fov: 44 }}
      >
        <AreaRatioScene
          mode={mode}
          b1={b1}
          h1={h1}
          b2={b2}
          h2={h2}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top-Left Live Ratio HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-1 rounded-xl bg-slate-950/75 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-emerald-300">
          {mode === "equal-height"
            ? t({
                mr: "उंची समान (h₁ = h₂) ⇒ A₁/A₂ = b₁/b₂",
                semi: "Equal Height ⇒ A₁/A₂ = b₁/b₂",
                en: "Equal Height ⇒ A₁/A₂ = b₁/b₂",
              })
            : mode === "equal-base"
              ? t({
                  mr: "पाया समान (b₁ = b₂) ⇒ A₁/A₂ = h₁/h₂",
                  semi: "Equal Base ⇒ A₁/A₂ = h₁/h₂",
                  en: "Equal Base ⇒ A₁/A₂ = h₁/h₂",
                })
              : mode === "parallel-equal"
                ? t({
                    mr: "समांतर रेषा व समान पाया ⇒ A₁ = A₂ (1:1)",
                    semi: "Parallel + Same Base ⇒ Equal (1 : 1)",
                    en: "Parallel Lines + Same Base ⇒ 1 : 1",
                  })
                : `A₁/A₂ = (${b1}×${h1}) / (${effB2}×${effH2})`}
        </div>
        <div className="font-semibold text-amber-200 tabular-nums">
          A₁ = {area1.toFixed(1)} • A₂ = {area2.toFixed(1)} • Ratio ≈ {ratio.toFixed(2)}
        </div>
      </div>

      {/* Top-Right Expand & Reset Camera */}
      <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? "Shrink 3D canvas" : "Expand 3D canvas"}
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800/90 text-slate-200 hover:bg-slate-700 cursor-pointer"
        >
          {expanded ? (
            <Minimize2 className="h-3.5 w-3.5" />
          ) : (
            <Maximize2 className="h-3.5 w-3.5" />
          )}
        </button>
        <button
          type="button"
          onClick={() => controlsRef.current?.reset()}
          aria-label="Reset 3D camera"
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800/90 text-slate-200 hover:bg-slate-700 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
