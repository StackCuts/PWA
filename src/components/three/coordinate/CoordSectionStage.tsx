"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CoordM2Mode } from "@/data/chapters/coordinate-section";
import { useLanguage } from "@/lib/i18n";

export interface CoordSectionStageProps {
  mode: CoordM2Mode;
  ratioM: number;
  ratioN: number;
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

function SectionRatioView({ m, n }: { m: number; n: number }) {
  // Textbook Fig. 5.13: A(-1, 7)? Even cleaner: A=(3,5), B=(7,9) or general P dividing A..B in m:n!
  const ax = -1.25;
  const ay = 0.7;
  const bx = 1.25;
  const by = 1.48;
  const t = m / Math.max(1, m + n);
  const px = ax + (bx - ax) * t;
  const py = ay + (by - ay) * t;
  const baseLineY = 0.28;

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Parallel projection lines down to horizontal line (Fig 5.13) */}
        <Line points={[[-1.55, baseLineY, 0.06], [1.55, baseLineY, 0.06]]} color="#818cf8" lineWidth={1.8} />
        <Line points={[[ax, ay, 0.08], [ax, baseLineY, 0.08]]} color="#94a3b8" lineWidth={1.7} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[[px, py, 0.08], [px, baseLineY, 0.08]]} color="#fde047" lineWidth={2.0} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[[bx, by, 0.08], [bx, baseLineY, 0.08]]} color="#94a3b8" lineWidth={1.7} dashed dashSize={0.05} gapSize={0.03} />

        {/* Seg AP (m) and PB (n) */}
        <Line points={[[ax, ay, 0.11], [px, py, 0.11]]} color="#34d399" lineWidth={3.8} />
        <Line points={[[px, py, 0.11], [bx, by, 0.11]]} color="#38bdf8" lineWidth={3.8} />

        <mesh position={[px, py, 0.13]}>
          <sphereGeometry args={[0.06, 18, 18]} />
          <meshStandardMaterial color="#fde047" />
        </mesh>

        <LabelSprite text="A(x₁,y₁)" position={[ax, ay + 0.18, 0.14]} bgColor="#1d4ed8" scale={[0.66, 0.19, 1]} />
        <LabelSprite text={`P(${m}:${n})`} position={[px, py + 0.19, 0.15]} bgColor="#be123c" scale={[0.66, 0.19, 1]} />
        <LabelSprite text="B(x₂,y₂)" position={[bx, by + 0.16, 0.14]} bgColor="#0369a1" scale={[0.66, 0.19, 1]} />
        <LabelSprite
          text={`AC ∥ PQ ∥ BD ⇒ AP:PB = ${m}:${n}`}
          position={[0, -0.02, 0.15]}
          bgColor="#0f172a"
          scale={[1.95, 0.2, 1]}
        />
      </group>
    </>
  );
}

function MidpointDiameterView() {
  // Set 5.2 Q4: Circle centre P(-2, 0), diameter AB with A(2, -3) & B(-6, 3)
  const ox = 0.26;
  const oy = 0.96;
  const sc = 0.15;
  const pt = (x: number, y: number): [number, number, number] => [ox + x * sc, oy + y * sc, 0.11];
  const a = pt(2, -3);
  const b = pt(-6, 3);
  const px = ox - 2 * sc;
  const py = oy;
  const p: [number, number, number] = [px, py, 0.11];
  const R = 5 * sc;

  const rim = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 64; i++) {
      const th = (i / 64) * Math.PI * 2;
      pts.push([px + R * Math.cos(th), py + R * Math.sin(th), 0.08]);
    }
    return pts;
  }, [px, py, R]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <Line points={[[ox - 1.5, oy, 0.06], [ox + 1.0, oy, 0.06]]} color="#818cf8" lineWidth={1.5} />
        <Line points={[[ox, oy - 0.68, 0.06], [ox, oy + 0.72, 0.06]]} color="#818cf8" lineWidth={1.5} />
        <Line points={rim} color="#38bdf8" lineWidth={2.2} />
        <Line points={[a, b]} color="#34d399" lineWidth={3.4} />

        <mesh position={[p[0], p[1], 0.13]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#fde047" />
        </mesh>

        <LabelSprite text="P(-2,0)" position={[p[0] + 0.12, p[1] + 0.18, 0.14]} bgColor="#be123c" scale={[0.62, 0.18, 1]} />
        <LabelSprite text="A(2,-3)" position={[a[0] + 0.34, a[1] - 0.06, 0.14]} bgColor="#1d4ed8" scale={[0.62, 0.18, 1]} />
        <LabelSprite text="B(-6,3)" position={[b[0] - 0.34, b[1] + 0.08, 0.14]} bgColor="#047857" scale={[0.62, 0.18, 1]} />
        <LabelSprite text="Q4: P = Midpoint(AB) ⇒ B(-6, 3)" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
      </group>
    </>
  );
}

function TrisectionView() {
  // Textbook Ex. 4 (p. 114): A(2,-2) -> P(-1,0) -> Q(-4,2) -> B(-7,4)
  const ax = 1.15;
  const ay = 0.52;
  const bx = -1.15;
  const by = 1.48;
  const p: [number, number, number] = [ax + (bx - ax) / 3, ay + (by - ay) / 3, 0.12];
  const q: [number, number, number] = [ax + (2 * (bx - ax)) / 3, ay + (2 * (by - ay)) / 3, 0.12];

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <Line points={[[ax, ay, 0.1], p]} color="#34d399" lineWidth={3.6} />
        <Line points={[p, q]} color="#fde047" lineWidth={3.6} />
        <Line points={[q, [bx, by, 0.1]]} color="#38bdf8" lineWidth={3.6} />

        {[
          [ax, ay, 0.13],
          p,
          q,
          [bx, by, 0.13],
        ].map((pt, i) => (
          <mesh key={i} position={[pt[0], pt[1], 0.13]}>
            <sphereGeometry args={[0.052, 16, 16]} />
            <meshStandardMaterial color={i === 1 || i === 2 ? "#fb7185" : "#60a5fa"} />
          </mesh>
        ))}

        <LabelSprite text="A" position={[ax + 0.15, ay - 0.06, 0.14]} bgColor="#1d4ed8" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="P (1:2)" position={[p[0] + 0.24, p[1] + 0.16, 0.14]} bgColor="#be123c" scale={[0.56, 0.19, 1]} />
        <LabelSprite text="Q (2:1)" position={[q[0] - 0.24, q[1] - 0.16, 0.14]} bgColor="#be123c" scale={[0.56, 0.19, 1]} />
        <LabelSprite text="B" position={[bx - 0.15, by + 0.06, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="AP = PQ = QB (Equal 1/3 Parts)" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
      </group>
    </>
  );
}

function CentroidView() {
  // Textbook Fig. 5.16: △ABC with 3 medians meeting at G(x,y) 2:1!
  const a: [number, number, number] = [0.08, 1.46, 0.1];
  const b: [number, number, number] = [-1.18, 0.46, 0.1];
  const c: [number, number, number] = [1.18, 0.56, 0.1];
  const d: [number, number, number] = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, 0.1];
  const e: [number, number, number] = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, 0.1];
  const f: [number, number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.1];
  const g: [number, number, number] = [
    (a[0] + b[0] + c[0]) / 3,
    (a[1] + b[1] + c[1]) / 3,
    0.13,
  ];

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <Line points={[a, b, c, a]} color="#34d399" lineWidth={3.2} />
        <Line points={[a, d]} color="#fde047" lineWidth={2.2} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[b, e]} color="#38bdf8" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[c, f]} color="#38bdf8" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.03} />

        <mesh position={g}>
          <sphereGeometry args={[0.06, 18, 18]} />
          <meshStandardMaterial color="#f43f5e" />
        </mesh>

        <LabelSprite text="A(x₁,y₁)" position={[a[0], a[1] + 0.15, 0.14]} bgColor="#1d4ed8" scale={[0.64, 0.18, 1]} />
        <LabelSprite text="B(x₂,y₂)" position={[b[0] - 0.1, b[1] - 0.15, 0.14]} bgColor="#1d4ed8" scale={[0.64, 0.18, 1]} />
        <LabelSprite text="C(x₃,y₃)" position={[c[0] + 0.1, c[1] - 0.15, 0.14]} bgColor="#1d4ed8" scale={[0.64, 0.18, 1]} />
        <LabelSprite text="G (2:1)" position={[g[0] + 0.34, g[1] + 0.08, 0.15]} bgColor="#be123c" scale={[0.56, 0.18, 1]} />
        <LabelSprite text="D" position={[d[0], d[1] - 0.15, 0.14]} bgColor="#334155" scale={[0.25, 0.18, 1]} />
        <LabelSprite text="G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[2.0, 0.2, 1]} />
      </group>
    </>
  );
}

function SectionScene({
  mode,
  ratioM,
  ratioN,
  controlsRef,
}: CoordSectionStageProps & {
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
  }, [ratioM, ratioN, invalidate]);

  return (
    <>
      {mode === "midpoint" ? (
        <MidpointDiameterView />
      ) : mode === "trisection" ? (
        <TrisectionView />
      ) : mode === "centroid" ? (
        <CentroidView />
      ) : (
        <SectionRatioView m={ratioM} n={ratioN} />
      )}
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

export function CoordSectionStage(props: CoordSectionStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-slate-900 via-indigo-950/65 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.0, 4.76], fov: 44 }}
      >
        <SectionScene {...props} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-indigo-300">
          {props.mode === "midpoint"
            ? "Midpoint (m=n): Centre P of Diameter AB"
            : props.mode === "trisection"
              ? "Trisection: 3 Equal Parts (1:2 & 2:1)"
              : props.mode === "centroid"
                ? "Centroid G: Medians Split 2:1"
                : `Section Division Ratio: m : n = ${props.ratioM} : ${props.ratioN}`}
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
