"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import type { SimilarityTestMode } from "@/data/chapters/similarity-tests";
import { useLanguage } from "@/lib/i18n";

export interface SimilarityTestsStageProps {
  mode: SimilarityTestMode;
  scale: number; // e.g. 0.6 to 2.2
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

function makeTriGeo(w: number, h: number, tilt = 0.25, depth = 0.09) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(w, 0);
  shape.lineTo(w * tilt, h);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
}

function TestsScene({
  mode,
  scale,
  controlsRef,
}: SimilarityTestsStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [mode, scale, invalidate]);

  const w1 = 0.85;
  const h1 = 0.65;
  const k = Math.min(2.1, Math.max(0.7, scale));
  const w2 = w1 * k;
  const h2 = h1 * k;
  const tilt = mode === "sas" || mode === "trap" ? 0.35 : 0.28;

  const { geo1, geo2, gapOffset } = useMemo(() => {
    const g1 = makeTriGeo(w1, h1, tilt, 0.09);
    // In trap mode, angle differs on non-included corner by altering tilt slightly!
    const g2 = makeTriGeo(
      w2,
      mode === "trap" ? h2 * 0.72 : h2,
      mode === "trap" ? 0.58 : tilt,
      0.09
    );
    const total = w1 + 0.35 + w2;
    return { geo1: g1, geo2: g2, gapOffset: -total / 2 };
  }, [w2, h2, tilt, mode]);

  useEffect(
    () => () => {
      geo1.dispose();
      geo2.dispose();
    },
    [geo1, geo2]
  );

  const x1 = gapOffset;
  const x2 = gapOffset + w1 + 0.35;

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
        {/* Left Reference Triangle */}
        <group position={[x1, 0, 0]}>
          <mesh geometry={geo1}>
            <meshStandardMaterial color="#059669" roughness={0.4} transparent opacity={0.9} />
          </mesh>
          <Line
            points={[
              [0, 0, 0.1],
              [w1, 0, 0.1],
              [w1 * tilt, h1, 0.1],
              [0, 0, 0.1],
            ]}
            color="#a7f3d0"
            lineWidth={2.5}
          />
          <LabelSprite
            text="Base △ (1×)"
            bgColor="#047857"
            position={[w1 / 2, -0.19, 0.1]}
          />
        </group>

        {/* Right Scaled Triangle */}
        <group position={[x2, 0, 0]}>
          <mesh geometry={geo2}>
            <meshStandardMaterial
              color={mode === "trap" ? "#e11d48" : "#0284c7"}
              roughness={0.4}
              transparent
              opacity={0.86}
            />
          </mesh>
          <Line
            points={[
              [0, 0, 0.1],
              [w2, 0, 0.1],
              [
                w2 * (mode === "trap" ? 0.58 : tilt),
                mode === "trap" ? h2 * 0.72 : h2,
                0.1,
              ],
              [0, 0, 0.1],
            ]}
            color={mode === "trap" ? "#fecdd3" : "#bae6fd"}
            lineWidth={2.5}
          />
          <LabelSprite
            text={
              mode === "trap"
                ? "Not Similar!"
                : `Scaled (${k.toFixed(1)}×)`
            }
            bgColor={mode === "trap" ? "#be123c" : "#0369a1"}
            position={[w2 / 2, -0.19, 0.1]}
          />
        </group>
      </group>

      <StageOrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 0.62, 0]}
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

export function SimilarityTestsStage({
  mode,
  scale,
}: SimilarityTestsStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 shadow-inner transition-all ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 0.9, 4.35], fov: 44 }}
      >
        <TestsScene mode={mode} scale={scale} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-1 rounded-xl bg-slate-950/75 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div
          className={`font-bold ${
            mode === "trap" ? "text-rose-300" : "text-emerald-300"
          }`}
        >
          {mode === "aa"
            ? t({
                mr: "AA कसोटी: २ कोन समान ⇒ त्रिकोण समरूप",
                semi: "AA Test: 2 Angles Equal ⇒ Similar",
                en: "AA Test: 2 ∠s Equal ⇒ Similar",
              })
            : mode === "sas"
              ? t({
                  mr: "SAS कसोटी: २ बाजू प्रमाणात + मधला कोन समान",
                  semi: "SAS Test: 2 Sides Ratio + Included ∠",
                  en: "SAS Test: 2 Sides Ratio + Included ∠",
                })
              : mode === "sss"
                ? t({
                    mr: "SSS कसोटी: तिन्ही बाजू एकाच k पटीत",
                    semi: `SSS Test: All 3 Sides × ${scale.toFixed(1)}`,
                    en: `SSS Test: All 3 Sides × ${scale.toFixed(1)}`,
                  })
                : t({
                    mr: "सापळा! कोन समाविष्ट नसेल तर SAS लागू नाही",
                    semi: "Trap! Non-included ∠ ⇒ NOT Similar!",
                    en: "Trap! Non-included ∠ ⇒ NOT Similar!",
                  })}
        </div>
        <div className="font-semibold text-amber-200 tabular-nums">
          Scale Factor k = {scale.toFixed(1)}× (Angles preserve shape)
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
