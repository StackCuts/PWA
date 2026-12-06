"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import type { SimilarityBptMode } from "@/data/chapters/similarity-bpt";
import { useLanguage } from "@/lib/i18n";

export interface SimilarityBptStageProps {
  mode: SimilarityBptMode;
  splitPct: number; // 25 to 75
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
    canvas.width = 216;
    canvas.height = 68;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(6, 6, 204, 56, 20);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 24px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 108, 35, 190);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.7, 0.22, 1]}>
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

function BptScene({
  mode,
  splitPct,
  controlsRef,
}: SimilarityBptStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [mode, splitPct, invalidate]);

  const f = splitPct / 100; // fraction from top/left

  // BPT Triangle coordinates
  const Ax = -0.15;
  const Ay = 1.48;
  const Bx = -1.25;
  const By = 0;
  const Cx = 1.25;
  const Cy = 0;

  const Px = Ax + f * (Bx - Ax);
  const Py = Ay + f * (By - Ay);
  const Qx = Ax + f * (Cx - Ax);
  const Qy = Ay + f * (Cy - Ay);

  // Angle Bisector Triangle coordinates (CA vs CB scaled by f)
  const bisApexX = -0.45 + (f - 0.5) * 0.9;
  const bisApexY = 1.42;
  const bisLeftX = -1.2;
  const bisRightX = 1.2;
  const lenLeft = Math.hypot(bisApexX - bisLeftX, bisApexY);
  const lenRight = Math.hypot(bisRightX - bisApexX, bisApexY);
  const eRatio = lenLeft / (lenLeft + lenRight);
  const Ex = bisLeftX + eRatio * (bisRightX - bisLeftX);

  const { topGeo, botGeo, leftTriGeo, rightTriGeo } = useMemo(() => {
    const tGeo = makePolyGeo(
      [
        [Ax, Ay],
        [Px, Py],
        [Qx, Qy],
      ],
      0.09
    );
    const bGeo = makePolyGeo(
      [
        [Px, Py],
        [Bx, By],
        [Cx, Cy],
        [Qx, Qy],
      ],
      0.07
    );
    const lGeo = makePolyGeo(
      [
        [bisApexX, bisApexY],
        [bisLeftX, 0],
        [Ex, 0],
      ],
      0.09
    );
    const rGeo = makePolyGeo(
      [
        [bisApexX, bisApexY],
        [Ex, 0],
        [bisRightX, 0],
      ],
      0.07
    );
    return {
      topGeo: tGeo,
      botGeo: bGeo,
      leftTriGeo: lGeo,
      rightTriGeo: rGeo,
    };
  }, [Px, Py, Qx, Qy, bisApexX, Ex]);

  useEffect(
    () => () => {
      topGeo.dispose();
      botGeo.dispose();
      leftTriGeo.dispose();
      rightTriGeo.dispose();
    },
    [topGeo, botGeo, leftTriGeo, rightTriGeo]
  );

  // 3 Parallel Lines heights: top y=1.42, mid y = 1.42 * (1 - f), bot y = 0
  const yTop = 1.42;
  const yMid = yTop * (1 - f);
  const xOnT1 = (y: number) => -0.95 + (y / yTop) * 0.42;
  const xOnT2 = (y: number) => 0.95 - (y / yTop) * 0.32;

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

      {mode === "bpt" && (
        <group position={[0, 0.04, 0]}>
          <mesh geometry={topGeo}>
            <meshStandardMaterial color="#059669" roughness={0.4} transparent opacity={0.9} />
          </mesh>
          <mesh geometry={botGeo}>
            <meshStandardMaterial color="#6366f1" roughness={0.45} transparent opacity={0.78} />
          </mesh>
          {/* Parallel line PQ & base BC */}
          <Line
            points={[
              [Px - 0.35, Py, 0.1],
              [Qx + 0.35, Qy, 0.1],
            ]}
            color="#fde047"
            lineWidth={3.5}
          />
          <Line
            points={[
              [Bx, By, 0.1],
              [Cx, Cy, 0.1],
            ]}
            color="#38bdf8"
            lineWidth={3}
          />
          <LabelSprite text="PQ || BC" bgColor="#0f766e" position={[0, Py + 0.18, 0.12]} />
          <LabelSprite
            text={`AP/PB = ${(f / (1 - f)).toFixed(2)}`}
            bgColor="#4338ca"
            position={[-0.95, 0.88, 0.12]}
          />
          <LabelSprite
            text={`AQ/QC = ${(f / (1 - f)).toFixed(2)}`}
            bgColor="#047857"
            position={[0.92, 0.88, 0.12]}
          />
        </group>
      )}

      {mode === "bisector" && (
        <group position={[0, 0.04, 0]}>
          <mesh geometry={leftTriGeo}>
            <meshStandardMaterial color="#059669" roughness={0.4} transparent opacity={0.88} />
          </mesh>
          <mesh geometry={rightTriGeo}>
            <meshStandardMaterial color="#ea580c" roughness={0.4} transparent opacity={0.82} />
          </mesh>
          {/* Glowing Angle Bisector Ray CE */}
          <Line
            points={[
              [bisApexX, bisApexY, 0.11],
              [Ex, -0.14, 0.11],
            ]}
            color="#fde047"
            lineWidth={3.5}
          />
          <LabelSprite
            text={`CA/CB = ${(lenLeft / lenRight).toFixed(2)}`}
            bgColor="#0f172a"
            position={[bisApexX, bisApexY + 0.22, 0.12]}
          />
          <LabelSprite
            text={`AE/EB = ${(eRatio / (1 - eRatio)).toFixed(2)}`}
            bgColor="#047857"
            position={[Ex, -0.25, 0.12]}
          />
        </group>
      )}

      {mode === "parallels" && (
        <group position={[0, 0.04, 0]}>
          {/* 3 Parallel Horizontal Rails l, m, n */}
          {[yTop, yMid, 0].map((y, idx) => (
            <Line
              key={idx}
              points={[
                [-1.45, y, 0.04],
                [1.45, y, 0.04],
              ]}
              color={idx === 1 ? "#fde047" : "#38bdf8"}
              lineWidth={idx === 1 ? 3.5 : 3}
            />
          ))}
          {/* Transversal t1 (A-B-C) */}
          <Line
            points={[
              [xOnT1(0) - 0.05, -0.15, 0.08],
              [xOnT1(yTop) + 0.05, yTop + 0.15, 0.08],
            ]}
            color="#34d399"
            lineWidth={3.5}
          />
          {/* Transversal t2 (P-Q-R) */}
          <Line
            points={[
              [xOnT2(0) + 0.05, -0.15, 0.08],
              [xOnT2(yTop) - 0.05, yTop + 0.15, 0.08],
            ]}
            color="#fb923c"
            lineWidth={3.5}
          />
          <LabelSprite
            text={`AB/BC = ${(f / (1 - f)).toFixed(2)}`}
            bgColor="#047857"
            position={[-0.95, 0.72, 0.12]}
          />
          <LabelSprite
            text={`PQ/QR = ${(f / (1 - f)).toFixed(2)}`}
            bgColor="#c2410c"
            position={[0.98, 0.72, 0.12]}
          />
        </group>
      )}

      <StageOrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 0.72, 0]}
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

export function SimilarityBptStage({
  mode,
  splitPct,
}: SimilarityBptStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);
  const f = splitPct / 100;
  const ratio = (f / (1 - f)).toFixed(2);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 shadow-inner transition-all ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.0, 4.05], fov: 44 }}
      >
        <BptScene mode={mode} splitPct={splitPct} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left Live HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-1 rounded-xl bg-slate-950/75 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-emerald-300">
          {mode === "bpt"
            ? t({
                mr: "BPT: PQ || BC ⇒ AP/PB = AQ/QC",
                semi: "BPT: PQ || BC ⇒ AP/PB = AQ/QC",
                en: "BPT: PQ || BC ⇒ AP/PB = AQ/QC",
              })
            : mode === "bisector"
              ? t({
                  mr: "कोनदुभाजक: CA/CB = AE/EB",
                  semi: "Angle Bisector: CA/CB = AE/EB",
                  en: "Angle Bisector: CA/CB = AE/EB",
                })
              : t({
                  mr: "३ समांतर रेषा: AB/BC = PQ/QR",
                  semi: "3 Parallels: AB/BC = PQ/QR",
                  en: "3 Parallels: AB/BC = PQ/QR",
                })}
        </div>
        <div className="font-semibold text-amber-200 tabular-nums">
          {mode === "bisector"
            ? `Split Point E adjusts to keep both ratios identical`
            : `Both Intercept Ratios Locked Equal = ${ratio}`}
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
