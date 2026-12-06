"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CoordM4Mode } from "@/data/chapters/coordinate-ps5";
import { useLanguage } from "@/lib/i18n";

export interface CoordProblemSet5StageProps {
  mode: CoordM4Mode;
  variant: 1 | 2 | 3;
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

function AxisCutView() {
  // PS 5 Q4: A(3,8), B(-9,3) cut by Y-axis at P(0, 27/4) -> 1:3 ratio!
  const yAxisX = 0.25;
  const a: [number, number, number] = [yAxisX + 0.55, 1.4, 0.11];
  const b: [number, number, number] = [yAxisX - 1.45, 0.54, 0.11];
  const t = 3 / 12;
  const p: [number, number, number] = [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    0.13,
  ];

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* XY axes */}
        <Line points={[[-1.65, 0.34, 0.06], [1.55, 0.34, 0.06]]} color="#818cf8" lineWidth={1.6} />
        <Line points={[[yAxisX, 0.22, 0.06], [yAxisX, 1.56, 0.06]]} color="#f59e0b" lineWidth={2.2} />

        {/* Seg AP (1 part) & PB (3 parts) */}
        <Line points={[a, p]} color="#34d399" lineWidth={3.8} />
        <Line points={[p, b]} color="#38bdf8" lineWidth={3.8} />

        <mesh position={p}>
          <sphereGeometry args={[0.058, 18, 18]} />
          <meshStandardMaterial color="#fde047" />
        </mesh>

        <LabelSprite text="A(3,8)" position={[a[0] + 0.28, a[1] + 0.08, 0.14]} bgColor="#047857" scale={[0.56, 0.18, 1]} />
        <LabelSprite text="P(0,y) [x=0]" position={[p[0] + 0.38, p[1] - 0.16, 0.14]} bgColor="#be123c" scale={[0.72, 0.18, 1]} />
        <LabelSprite text="B(-9,3)" position={[b[0] + 0.08, b[1] - 0.16, 0.14]} bgColor="#0369a1" scale={[0.6, 0.18, 1]} />
        <LabelSprite text="Q4: Y-axis (x=0) splits AB in 1 : 3" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
      </group>
    </>
  );
}

function CircleCentreView() {
  // PS 5 Q20: Centre O(3,-2), R=5, passing through P(6,-6), Q(3,-7), R(3,3)
  const ox = 0;
  const oy = 0.88;
  const sc = 0.112;
  const pt = (x: number, y: number): [number, number, number] => [
    ox + (x - 3) * sc,
    oy + (y + 2) * sc,
    0.11,
  ];
  const R = 5 * sc;
  const o: [number, number, number] = [ox, oy, 0.13];
  const p = pt(6, -6);
  const q = pt(3, -7);
  const r = pt(3, 3);

  const rim = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 64; i++) {
      const th = (i / 64) * Math.PI * 2;
      pts.push([ox + R * Math.cos(th), oy + R * Math.sin(th), 0.08]);
    }
    return pts;
  }, [ox, oy, R]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <Line points={rim} color="#38bdf8" lineWidth={2.4} />
        <Line points={[o, p]} color="#fde047" lineWidth={2.5} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[o, q]} color="#fde047" lineWidth={2.5} dashed dashSize={0.05} gapSize={0.03} />
        <Line points={[o, r]} color="#fde047" lineWidth={2.5} dashed dashSize={0.05} gapSize={0.03} />

        {[p, q, r].map((ptPos, idx) => (
          <mesh key={idx} position={[ptPos[0], ptPos[1], 0.13]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial color="#34d399" />
          </mesh>
        ))}
        <mesh position={o}>
          <sphereGeometry args={[0.058, 18, 18]} />
          <meshStandardMaterial color="#f43f5e" />
        </mesh>

        <LabelSprite text="O(3,-2)" position={[o[0] - 0.34, o[1] + 0.08, 0.14]} bgColor="#be123c" scale={[0.58, 0.18, 1]} />
        <LabelSprite text="R(3,3)" position={[r[0] + 0.3, r[1] + 0.04, 0.14]} bgColor="#047857" scale={[0.54, 0.18, 1]} />
        <LabelSprite text="P(6,-6)" position={[p[0] + 0.34, p[1] - 0.02, 0.14]} bgColor="#0369a1" scale={[0.56, 0.18, 1]} />
        <LabelSprite text="Q(3,-7)" position={[q[0] - 0.34, q[1] - 0.02, 0.14]} bgColor="#1d4ed8" scale={[0.56, 0.18, 1]} />
        <LabelSprite text="Q20: OP = OQ = OR = 5 ⇒ Centre (3,-2)" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[2.0, 0.2, 1]} />
      </group>
    </>
  );
}

function FivePartsView() {
  // PS 5 Q19★: A(20,10)-P(16,12)-Q(12,14)-R(8,16)-S(4,18)-B(0,20)
  const ax = -1.25;
  const ay = 0.48;
  const bx = 1.25;
  const by = 1.38;
  const ptAt = (k: number): [number, number, number] => [
    ax + ((bx - ax) * k) / 5,
    ay + ((by - ay) * k) / 5,
    0.12,
  ];
  const pts = [0, 1, 2, 3, 4, 5].map(ptAt);
  const labels = ["A(20,10)", "P(16,12)", "Q(12,14)", "R(8,16)", "S(4,18)", "B(0,20)"];

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {[0, 1, 2, 3, 4].map((idx) => (
          <Line
            key={idx}
            points={[pts[idx], pts[idx + 1]]}
            color={idx % 2 === 0 ? "#34d399" : "#38bdf8"}
            lineWidth={3.6}
          />
        ))}

        {pts.map((ptPos, i) => (
          <mesh key={i} position={[ptPos[0], ptPos[1], 0.13]}>
            <sphereGeometry args={[i === 2 || i === 4 ? 0.056 : 0.044, 16, 16]} />
            <meshStandardMaterial color={i === 2 || i === 4 ? "#fde047" : "#fb7185"} />
          </mesh>
        ))}

        {pts.map((ptPos, i) => (
          <LabelSprite
            key={i}
            text={labels[i]}
            position={[ptPos[0], ptPos[1] + (i % 2 === 0 ? 0.16 : -0.16), 0.14]}
            bgColor={i === 2 || i === 4 ? "#b45309" : i === 3 ? "#be123c" : "#1d4ed8"}
            scale={[0.56, 0.16, 1]}
          />
        ))}

        <LabelSprite text="Q19★: R = mid(QS) = (8,16), Step (-4,+2)" position={[0, -0.02, 0.15]} bgColor="#0f172a" scale={[2.0, 0.2, 1]} />
      </group>
    </>
  );
}

function ParallelogramThreeView({ variant }: { variant: 1 | 2 | 3 }) {
  // PS 5 Q21★: Given A(5,6), B(1,-2), C(3,-2) -> D1(7,6), D2(-1,-10), D3(3,6)
  const mapPt = (x: number, y: number): [number, number, number] => [
    (x - 3) * 0.27,
    0.92 + (y + 2) * 0.056,
    0.11,
  ];
  const a = mapPt(5, 6);
  const b = mapPt(1, -2);
  const c = mapPt(3, -2);

  const dCoords: Record<1 | 2 | 3, { x: number; y: number; tag: string; order: [number, number, number][] }> = {
    1: { x: 7, y: 6, tag: "D₁(7,6)", order: [a, b, c, mapPt(7, 6), a] },
    2: { x: -1, y: -10, tag: "D₂(-1,-10)", order: [a, b, mapPt(-1, -10), c, a] },
    3: { x: 3, y: 6, tag: "D₃(3,6)", order: [a, mapPt(3, 6), b, c, a] },
  };
  const chosen = dCoords[variant];
  const d = mapPt(chosen.x, chosen.y);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Base given △ABC outline faint */}
        <Line points={[a, b, c, a]} color="#818cf8" lineWidth={1.6} dashed dashSize={0.04} gapSize={0.03} />
        {/* Active parallelogram */}
        <Line points={chosen.order} color="#34d399" lineWidth={3.6} />

        {[a, b, c].map((ptPos, i) => (
          <mesh key={i} position={[ptPos[0], ptPos[1], 0.13]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial color="#38bdf8" />
          </mesh>
        ))}
        <mesh position={[d[0], d[1], 0.14]}>
          <sphereGeometry args={[0.058, 18, 18]} />
          <meshStandardMaterial color="#fde047" />
        </mesh>

        <LabelSprite text="A(5,6)" position={[a[0] + 0.16, a[1] + 0.13, 0.14]} bgColor="#1d4ed8" scale={[0.5, 0.17, 1]} />
        <LabelSprite text="B(1,-2)" position={[b[0] - 0.34, b[1] + 0.08, 0.14]} bgColor="#0369a1" scale={[0.52, 0.17, 1]} />
        <LabelSprite text="C(3,-2)" position={[c[0] + 0.32, c[1] - 0.08, 0.14]} bgColor="#047857" scale={[0.52, 0.17, 1]} />
        <LabelSprite
          text={chosen.tag}
          position={[d[0] + (chosen.x >= 5 ? 0.32 : -0.32), d[1] + (chosen.y < -5 ? 0.12 : 0.14), 0.15]}
          bgColor="#be123c"
          scale={[0.64, 0.18, 1]}
        />
        <LabelSprite
          text={`Q21★ Case ${variant}: ${chosen.tag}`}
          position={[0, -0.02, 0.15]}
          bgColor="#0f172a"
          scale={[1.95, 0.2, 1]}
        />
      </group>
    </>
  );
}

function ProblemSet5Scene({
  mode,
  variant,
  controlsRef,
}: CoordProblemSet5StageProps & {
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
  }, [variant, invalidate]);

  return (
    <>
      {mode === "circle-centre" ? (
        <CircleCentreView />
      ) : mode === "five-parts" ? (
        <FivePartsView />
      ) : mode === "parallelogram-three" ? (
        <ParallelogramThreeView variant={variant} />
      ) : (
        <AxisCutView />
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

export function CoordProblemSet5Stage(props: CoordProblemSet5StageProps) {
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
        <ProblemSet5Scene {...props} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-indigo-300">
          {props.mode === "circle-centre"
            ? "Q20: Circle Centre O(3,-2) Passing P, Q, R"
            : props.mode === "five-parts"
              ? "Q19★: Five Equal Parts via Q & S"
              : props.mode === "parallelogram-three"
                ? `Q21★: Parallelogram Case ${props.variant} of 3`
                : "Q4: Y-Axis Intersection (x = 0) Split"}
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
