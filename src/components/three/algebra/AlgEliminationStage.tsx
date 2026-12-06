"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line, OrbitControls, RoundedBox } from "@react-three/drei";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Alg1M1Mode } from "@/data/chapters/linear-equations";
import { useLanguage } from "@/lib/i18n";

export interface AlgEliminationStageProps {
  mode: Alg1M1Mode;
  scaleK: number;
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
      ctx.font = "bold 31px system-ui, -apple-system, sans-serif";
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

function BalanceCancelView({ k }: { k: number }) {
  // Textbook Ex. 1 (p.2): (I) 5x - 3y = 8  vs  k * (3x + y = 2)
  const matched = k === 3;
  const x2 = 3 * k;
  const y2 = k;
  const c2 = 2 * k;

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Top Row: Equation (I) 5x - 3y = 8 */}
        <Line points={[[-1.38, 1.24, 0.05], [1.38, 1.24, 0.05]]} color="#818cf8" lineWidth={2.2} />
        <RoundedBox args={[0.56, 0.24, 0.16]} radius={0.04} position={[-0.96, 1.28, 0.1]}>
          <meshStandardMaterial color="#3b82f6" />
        </RoundedBox>
        <RoundedBox args={[0.56, 0.24, 0.16]} radius={0.04} position={[-0.22, 1.28, 0.1]}>
          <meshStandardMaterial color={matched ? "#fde047" : "#f43f5e"} />
        </RoundedBox>
        <RoundedBox args={[0.52, 0.24, 0.16]} radius={0.04} position={[0.92, 1.28, 0.1]}>
          <meshStandardMaterial color="#10b981" />
        </RoundedBox>

        <LabelSprite text="5x" position={[-0.96, 1.28, 0.22]} bgColor="#1d4ed8" scale={[0.42, 0.17, 1]} />
        <LabelSprite text="-3y" position={[-0.22, 1.28, 0.22]} bgColor={matched ? "#b45309" : "#be123c"} scale={[0.44, 0.17, 1]} />
        <LabelSprite text="= 8" position={[0.92, 1.28, 0.22]} bgColor="#047857" scale={[0.42, 0.17, 1]} />

        {/* Bottom Row: Scaled Eq. (II): k(3x + y = 2) */}
        <Line points={[[-1.38, 0.64, 0.05], [1.38, 0.64, 0.05]]} color="#38bdf8" lineWidth={2.2} />
        <RoundedBox args={[0.56, 0.24, 0.16]} radius={0.04} position={[-0.96, 0.68, 0.1]}>
          <meshStandardMaterial color="#2563eb" />
        </RoundedBox>
        <RoundedBox args={[0.56, 0.24, 0.16]} radius={0.04} position={[-0.22, 0.68, 0.1]}>
          <meshStandardMaterial color={matched ? "#fde047" : "#34d399"} />
        </RoundedBox>
        <RoundedBox args={[0.52, 0.24, 0.16]} radius={0.04} position={[0.92, 0.68, 0.1]}>
          <meshStandardMaterial color="#059669" />
        </RoundedBox>

        <LabelSprite text={`${x2}x`} position={[-0.96, 0.68, 0.22]} bgColor="#1e40af" scale={[0.42, 0.17, 1]} />
        <LabelSprite text={`+${y2}y`} position={[-0.22, 0.68, 0.22]} bgColor={matched ? "#b45309" : "#047857"} scale={[0.44, 0.17, 1]} />
        <LabelSprite text={`= ${c2}`} position={[0.92, 0.68, 0.22]} bgColor="#065f46" scale={[0.42, 0.17, 1]} />

        {/* Vertical Zero-Pair Link on y-blocks */}
        <Line
          points={[[-0.22, 1.15, 0.14], [-0.22, 0.81, 0.14]]}
          color={matched ? "#fde047" : "#94a3b8"}
          lineWidth={matched ? 3.5 : 1.6}
          dashed={!matched}
          dashSize={0.05}
          gapSize={0.04}
        />
        <LabelSprite
          text={matched ? "ZERO PAIR! (-3y + 3y = 0)" : `Multiply Eq.II × ${k} (Try k=3)`}
          position={[0.1, 0.98, 0.24]}
          bgColor={matched ? "#b45309" : "#334155"}
          scale={[1.45, 0.18, 1]}
        />

        <LabelSprite
          text={matched ? `Sum: ${5 + x2}x = ${8 + c2} ⇒ x = 1, y = -1` : `${5 + x2}x + ${y2 - 3}y = ${8 + c2} (y not cancelled)`}
          position={[0, -0.02, 0.24]}
          bgColor="#0f172a"
          scale={[1.95, 0.2, 1]}
        />
      </group>
    </>
  );
}

function SwappedTrickView() {
  // Textbook Ex. 3 (pp.3–4): 15x + 17y = 21 & 17x + 15y = 11 -> Add & Subtract!
  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Top Pair Boxes showing swapped 15 & 17 */}
        <RoundedBox args={[1.38, 0.28, 0.14]} radius={0.05} position={[-0.75, 1.32, 0.1]}>
          <meshStandardMaterial color="#1e40af" />
        </RoundedBox>
        <RoundedBox args={[1.38, 0.28, 0.14]} radius={0.05} position={[0.75, 1.32, 0.1]}>
          <meshStandardMaterial color="#0f766e" />
        </RoundedBox>

        {/* Cross swap lines */}
        <Line points={[[-0.75, 1.18, 0.12], [-0.72, 0.84, 0.12]]} color="#fde047" lineWidth={2.5} />
        <Line points={[[0.75, 1.18, 0.12], [0.72, 0.84, 0.12]]} color="#38bdf8" lineWidth={2.5} />

        {/* Sum (÷32) and Diff (÷2) blocks */}
        <RoundedBox args={[1.38, 0.34, 0.16]} radius={0.05} position={[-0.72, 0.66, 0.1]}>
          <meshStandardMaterial color="#047857" />
        </RoundedBox>
        <RoundedBox args={[1.38, 0.34, 0.16]} radius={0.05} position={[0.72, 0.66, 0.1]}>
          <meshStandardMaterial color="#be123c" />
        </RoundedBox>

        <LabelSprite text="15x + 17y = 21" position={[-0.75, 1.32, 0.22]} bgColor="#1d4ed8" scale={[1.05, 0.19, 1]} />
        <LabelSprite text="17x + 15y = 11" position={[0.75, 1.32, 0.22]} bgColor="#0369a1" scale={[1.05, 0.19, 1]} />
        <LabelSprite text="ADD ÷32 ⇒ x + y = 1" position={[-0.72, 0.66, 0.22]} bgColor="#047857" scale={[1.18, 0.2, 1]} />
        <LabelSprite text="SUB ÷2 ⇒ -x + y = 5" position={[0.72, 0.66, 0.22]} bgColor="#be123c" scale={[1.18, 0.2, 1]} />
        <LabelSprite text="Zero Heavy Math! ⇒ (x, y) = (-2, 3)" position={[0, -0.02, 0.24]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
      </group>
    </>
  );
}

function SubstitutionFlowView() {
  // Textbook p.2 Method II: 3x + y = 2 -> y = (2 - 3x) -> 5x - 3(2 - 3x) = 8
  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <RoundedBox args={[2.25, 0.3, 0.14]} radius={0.05} position={[0, 1.34, 0.1]}>
          <meshStandardMaterial color="#1d4ed8" />
        </RoundedBox>
        <Line points={[[0, 1.18, 0.12], [0, 0.96, 0.12]]} color="#fde047" lineWidth={3.0} />
        <RoundedBox args={[2.45, 0.34, 0.16]} radius={0.05} position={[0, 0.78, 0.1]}>
          <meshStandardMaterial color="#047857" />
        </RoundedBox>

        <LabelSprite text="Step 1: 3x + y = 2 ⇒ y = 2 − 3x" position={[0, 1.34, 0.22]} bgColor="#1e40af" scale={[1.72, 0.2, 1]} />
        <LabelSprite text="Step 2: 5x − 3(2 − 3x) = 8 ⇒ 14x = 14" position={[0, 0.78, 0.22]} bgColor="#047857" scale={[1.92, 0.2, 1]} />
        <LabelSprite text="Exact Same Solution: x = 1, y = −1" position={[0, -0.02, 0.24]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
      </group>
    </>
  );
}

function LinearTestView() {
  // Textbook p.1 Table: 4 visual pillar blocks (Degree 1 real vs Degree 2 / xy / 1/x / 0x traps)
  const cards: { pos: [number, number, number]; h: number; col: string; lbl: string; bg: string }[] = [
    { pos: [-1.05, 0.78, 0.1], h: 0.78, col: "#10b981", lbl: "√2x−√5y=16 ✓", bg: "#047857" },
    { pos: [-0.35, 0.62, 0.1], h: 0.46, col: "#f43f5e", lbl: "3x²−7y=13 ✗", bg: "#be123c" },
    { pos: [0.35, 0.62, 0.1], h: 0.46, col: "#f43f5e", lbl: "4xy−5y=8 ✗", bg: "#be123c" },
    { pos: [1.05, 0.62, 0.1], h: 0.46, col: "#f43f5e", lbl: "4/x+5/y=4 ✗", bg: "#be123c" },
  ];

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {cards.map((c, i) => (
          <group key={i}>
            <RoundedBox args={[0.48, c.h, 0.24]} radius={0.04} position={c.pos}>
              <meshStandardMaterial color={c.col} />
            </RoundedBox>
            <LabelSprite
              text={c.lbl}
              position={[c.pos[0], c.pos[1] + c.h / 2 + 0.16, 0.2]}
              bgColor={c.bg}
              scale={[0.66, 0.18, 1]}
            />
          </group>
        ))}

        <LabelSprite text="Page 1 Rule: Degree = 1 & Both a, b ≠ 0" position={[0, -0.02, 0.24]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
      </group>
    </>
  );
}

function EliminationScene({
  mode,
  scaleK,
  controlsRef,
}: AlgEliminationStageProps & {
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
  }, [scaleK, invalidate]);

  return (
    <>
      {mode === "swapped-trick" ? (
        <SwappedTrickView />
      ) : mode === "substitution-flow" ? (
        <SubstitutionFlowView />
      ) : mode === "linear-test" ? (
        <LinearTestView />
      ) : (
        <BalanceCancelView k={scaleK} />
      )}
      <OrbitControls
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

export function AlgEliminationStage(props: AlgEliminationStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-slate-900 via-blue-950/65 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.0, 4.76], fov: 44 }}
      >
        <EliminationScene {...props} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-blue-300">
          {props.mode === "swapped-trick"
            ? "Swapped Coeffs (Ex. 3): Add + Subtract Trick"
            : props.mode === "substitution-flow"
              ? "Substitution Method II (p. 2): y = 2 − 3x"
              : props.mode === "linear-test"
                ? "Page 1 Table: Linear (deg=1) vs Traps"
                : `Balance Multiplier k = ${props.scaleK} (Match -3y at k=3)`}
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
