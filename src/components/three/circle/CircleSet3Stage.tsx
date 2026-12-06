"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CircleM4Mode } from "@/data/chapters/circle-set3";
import { useLanguage } from "@/lib/i18n";

export interface CircleSet3StageProps {
  mode: CircleM4Mode;
  param: number;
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

function Q6TouchingMsView({ innerR }: { innerR: number }) {
  // Textbook Fig. 3.86 (PS 3 Q6): Outer circle M (R=9), smaller circle N (r=2.5, adjustable 2.0..4.0)
  // Scale: 9 cm -> R = 1.05 units
  const rSmallVal = Math.max(2.0, Math.min(4.0, innerR));
  const Rcm = 9;
  const sc = 1.05 / Rcm;
  const R = 1.05;
  const r = rSmallVal * sc;
  const cy = 0.94;
  const mx = 0;
  const my = cy;

  // Touch point T at top-left 142 deg
  const degT = 142;
  const radT = (degT * Math.PI) / 180;
  const tx = mx + R * Math.cos(radT);
  const ty = my + R * Math.sin(radT);
  // N on segment MT at distance R - r from M
  const mn = R - r;
  const nx = mx + mn * Math.cos(radT);
  const ny = my + mn * Math.sin(radT);

  // Tangent from M to inner circle (N, r) touches inner circle at S:
  // sin(delta) = r / mn, cos(delta) = sqrt(mn^2 - r^2) / mn
  const ms = Math.sqrt(Math.max(0.01, mn * mn - r * r));
  const sinD = r / mn;
  const cosD = ms / mn;
  // Rotate ray M->N clockwise by delta to get ray M->S->R
  const uMNx = Math.cos(radT);
  const uMNy = Math.sin(radT);
  const uMRx = uMNx * cosD + uMNy * sinD;
  const uMRy = -uMNx * sinD + uMNy * cosD;

  const sx = mx + ms * uMRx;
  const sy = my + ms * uMRy;
  const rx = mx + R * uMRx;
  const ry = my + R * uMRy;

  // Right angle marker at S (N-S ⊥ M-S)
  const ux = (mx - sx) / ms;
  const uy = (my - sy) / ms;
  const vx = (nx - sx) / r;
  const vy = (ny - sy) / r;
  const sz = 0.09;

  const outerGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), [R]);
  const innerGeo = useMemo(() => new THREE.CylinderGeometry(r, r, 0.07, 48), [r]);
  useEffect(() => () => outerGeo.dispose(), [outerGeo]);
  useEffect(() => () => innerGeo.dispose(), [innerGeo]);

  const outerRim = useMemo(() => circleRimPoints(mx, my, R, 0.08), [mx, my, R]);
  const innerRim = useMemo(() => circleRimPoints(nx, ny, r, 0.1), [nx, ny, r]);

  const mnCm = (Rcm - rSmallVal).toFixed(1).replace(".0", "");
  const msCm = Math.sqrt(Math.max(0, (Rcm - rSmallVal) ** 2 - rSmallVal ** 2));
  const srCm = Rcm - msCm;

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={outerGeo} position={[mx, my, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <mesh geometry={innerGeo} position={[nx, ny, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#10b981" roughness={0.35} transparent opacity={0.38} />
        </mesh>
        <Line points={outerRim} color="#7dd3fc" lineWidth={2.2} />
        <Line points={innerRim} color="#34d399" lineWidth={2.4} />

        {/* Line of centres M-N-T & radius M-S-R & N-S */}
        <Line points={[[mx, my, 0.11], [tx, ty, 0.11]]} color="#fbbf24" lineWidth={2.6} />
        <Line points={[[mx, my, 0.12], [rx, ry, 0.12]]} color="#ffffff" lineWidth={3} />
        <Line points={[[nx, ny, 0.12], [sx, sy, 0.12]]} color="#34d399" lineWidth={2.4} />
        <Line
          points={[
            [sx + ux * sz, sy + uy * sz, 0.13],
            [sx + ux * sz + vx * sz, sy + uy * sz + vy * sz, 0.13],
            [sx + vx * sz, sy + vy * sz, 0.13],
          ]}
          color="#fde047"
          lineWidth={2}
        />

        <LabelSprite text="M" position={[mx + 0.14, my - 0.12, 0.14]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="N" position={[nx - 0.14, ny - 0.12, 0.14]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="T" position={[tx - 0.14, ty + 0.08, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="S (90°)" position={[sx + 0.24, sy - 0.04, 0.14]} bgColor="#b45309" scale={[0.56, 0.19, 1]} />
        <LabelSprite text="R" position={[rx + 0.14, ry + 0.06, 0.14]} bgColor="#334155" scale={[0.26, 0.19, 1]} />
        <LabelSprite
          text={`MN=${mnCm}, MS≈${msCm.toFixed(1)}, SR≈${srCm.toFixed(1)}`}
          position={[0, my - R - 0.22, 0.14]}
          bgColor="#0f172a"
          scale={[1.85, 0.21, 1]}
        />
      </group>
    </>
  );
}

function Q9ChordRadiusView() {
  // Textbook Fig. 3.89 (PS 3 Q9): Tangent l at bottom P, Q midpoint of OP, chord RS ∥ l (RS=12)
  const R = 0.96;
  const cy = 1.02;
  const px = 0;
  const py = cy - R;
  const qy = cy - R / 2;
  const halfRS = Math.sqrt(R * R - (R / 2) ** 2); // R * sqrt(3)/2

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.06, 56), [R]);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(0, cy, R, 0.08), [cy, R]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[0, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.34} />
        </mesh>
        <Line points={rim} color="#7dd3fc" lineWidth={2.2} />

        {/* Tangent line l at P, Parallel chord R-S, Radius O-Q-P, Right triangle radius O-R */}
        <Line points={[[-1.35, py, 0.11], [1.35, py, 0.11]]} color="#fbbf24" lineWidth={3} />
        <Line points={[[-halfRS, qy, 0.11], [halfRS, qy, 0.11]]} color="#34d399" lineWidth={3} />
        <Line points={[[0, cy, 0.11], [px, py, 0.11]]} color="#ffffff" lineWidth={2.6} />
        <Line points={[[0, cy, 0.12], [-halfRS, qy, 0.12]]} color="#38bdf8" lineWidth={2.8} />
        <Line points={[[0, qy + 0.11, 0.13], [-0.11, qy + 0.11, 0.13], [-0.11, qy, 0.13]]} color="#fde047" lineWidth={2} />

        <LabelSprite text="O" position={[0.14, cy + 0.08, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="Q" position={[0.14, qy + 0.1, 0.14]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="P" position={[px, py - 0.15, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="R" position={[-halfRS - 0.15, qy, 0.14]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="S" position={[halfRS + 0.15, qy, 0.14]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="OQ=r/2, RQ=6 ⇒ r = 4√3" position={[0, py - 0.43, 0.14]} bgColor="#0f172a" scale={[1.85, 0.21, 1]} />
      </group>
    </>
  );
}

function Q22CommonTangentView() {
  // Textbook Fig. 3.100 (PS 3 Q22★): Two intersecting circles (O1 left, O2 right) meeting at S & R,
  // with common external tangent PQ along the bottom!
  const cy = 1.06;
  const r1 = 0.72;
  const r2 = 0.72;
  const cx1 = -0.52;
  const cx2 = 0.52;
  // Intersection points S (top) and R (bottom): x = 0, y = cy ± sqrt(r^2 - cx1^2)
  const h = Math.sqrt(r1 * r1 - cx1 * cx1);
  const sx = 0;
  const sy = cy + h;
  const rx = 0;
  const ry = cy - h;
  // Equal radii -> bottom horizontal tangent touches at P(cx1, cy - r1) and Q(cx2, cy - r2)
  const px = cx1;
  const py = cy - r1;
  const qx = cx2;
  const qy = cy - r2;

  const g1 = useMemo(() => new THREE.CylinderGeometry(r1, r1, 0.05, 48), [r1]);
  const g2 = useMemo(() => new THREE.CylinderGeometry(r2, r2, 0.05, 48), [r2]);
  useEffect(() => () => g1.dispose(), [g1]);
  useEffect(() => () => g2.dispose(), [g2]);
  const rim1 = useMemo(() => circleRimPoints(cx1, cy, r1, 0.08), [cx1, cy, r1]);
  const rim2 = useMemo(() => circleRimPoints(cx2, cy, r2, 0.08), [cx2, cy, r2]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={g1} position={[cx1, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <mesh geometry={g2} position={[cx2, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0d9488" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <Line points={rim1} color="#7dd3fc" lineWidth={2.2} />
        <Line points={rim2} color="#5eead4" lineWidth={2.2} />

        {/* Common tangent PQ, common chord SR, triangles △PSQ and △PRQ */}
        <Line points={[[px - 0.35, py, 0.11], [qx + 0.35, qy, 0.11]]} color="#fbbf24" lineWidth={3.2} />
        <Line points={[[sx, sy, 0.11], [rx, ry, 0.11]]} color="#fde047" lineWidth={2.2} dashed dashSize={0.06} gapSize={0.04} />
        <Line points={[[px, py, 0.12], [sx, sy, 0.12], [qx, qy, 0.12]]} color="#34d399" lineWidth={2.6} />
        <Line points={[[px, py, 0.12], [rx, ry, 0.12], [qx, qy, 0.12]]} color="#ffffff" lineWidth={2.6} />

        <LabelSprite text="S" position={[sx, sy + 0.16, 0.14]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="R" position={[rx, ry + 0.16, 0.14]} bgColor="#334155" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="P" position={[px, py - 0.16, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="Q" position={[qx, qy - 0.16, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="∠PRQ + ∠PSQ = 180°" position={[0, py - 0.45, 0.14]} bgColor="#0f172a" scale={[1.65, 0.21, 1]} />
      </group>
    </>
  );
}

function Q25OrthocentreView() {
  // Textbook Fig. 3.103 (PS 3 Q25★): Acute △ABC, altitudes AD, BE, CF meeting at O, plus pedal △DEF
  const ax = -0.25;
  const ay = 1.84;
  const bx = -1.15;
  const by = 0.22;
  const cx = 1.18;
  const cy = 0.22;

  // Altitude feet exact projection formulas:
  const proj = (px: number, py: number, x1: number, y1: number, x2: number, y2: number): [number, number] => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const t = ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy);
    return [x1 + t * dx, y1 + t * dy];
  };
  const [dxP, dyP] = proj(ax, ay, bx, by, cx, cy); // D on BC
  const [exP, eyP] = proj(bx, by, ax, ay, cx, cy); // E on AC
  const [fxP, fyP] = proj(cx, cy, ax, ay, bx, by); // F on AB

  // Orthocentre O = intersection of AD (vertical x = ax) and BE
  const ox = ax;
  const oy = by + ((eyP - by) * (ox - bx)) / (exP - bx);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        {/* Outer △ABC */}
        <Line points={[[ax, ay, 0.1], [bx, by, 0.1], [cx, cy, 0.1], [ax, ay, 0.1]]} color="#7dd3fc" lineWidth={2.8} />
        {/* Altitudes AD, BE, CF */}
        <Line points={[[ax, ay, 0.11], [dxP, dyP, 0.11]]} color="#94a3b8" lineWidth={2} />
        <Line points={[[bx, by, 0.11], [exP, eyP, 0.11]]} color="#94a3b8" lineWidth={2} />
        <Line points={[[cx, cy, 0.11], [fxP, fyP, 0.11]]} color="#94a3b8" lineWidth={2} />
        {/* Pedal △DEF highlighted in gold + Orthocentre dot */}
        <Line points={[[dxP, dyP, 0.12], [exP, eyP, 0.12], [fxP, fyP, 0.12], [dxP, dyP, 0.12]]} color="#fbbf24" lineWidth={3.2} />
        <mesh position={[ox, oy, 0.12]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color="#f43f5e" />
        </mesh>

        <LabelSprite text="A" position={[ax, ay + 0.14, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="B" position={[bx - 0.14, by - 0.04, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="C" position={[cx + 0.14, cy - 0.04, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="D" position={[dxP, dyP - 0.16, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="E" position={[exP + 0.16, eyP + 0.06, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="F" position={[fxP - 0.16, fyP + 0.06, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="O (Incentre)" position={[ox + 0.3, oy - 0.26, 0.14]} bgColor="#be123c" scale={[0.78, 0.2, 1]} />
      </group>
    </>
  );
}

function Set3Scene({
  mode,
  param,
  controlsRef,
}: CircleSet3StageProps & {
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
  }, [param, invalidate]);

  return (
    <>
      {mode === "q9-chord-radius" ? (
        <Q9ChordRadiusView />
      ) : mode === "q22-common-tangent" ? (
        <Q22CommonTangentView />
      ) : mode === "q25-orthocentre" ? (
        <Q25OrthocentreView />
      ) : (
        <Q6TouchingMsView innerR={param} />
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

export function CircleSet3Stage({ mode, param }: CircleSet3StageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const rSmall = Math.max(2.0, Math.min(4.0, param));
  const mnVal = 9 - rSmall;
  const msVal = Math.sqrt(Math.max(0, mnVal * mnVal - rSmall * rSmall));

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-b from-slate-900 via-sky-950 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.04, 4.72], fov: 44 }}
      >
        <Set3Scene mode={mode} param={param} controlsRef={controlsRef} />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-sky-300">
          {mode === "q6-touching-ms"
            ? `Q6: R=9, r=${rSmall.toFixed(1)} ⇒ MN=${mnVal.toFixed(1)}, MS≈${msVal.toFixed(1)}`
            : mode === "q9-chord-radius"
              ? "Q9: OQ = r/2, RQ = 6 ⇒ r = 4√3"
              : mode === "q22-common-tangent"
                ? "Q22★: Common Tangent ⇒ ∠PRQ + ∠PSQ = 180°"
                : "Q25★: Orthocentre O = Incentre of △DEF"}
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
