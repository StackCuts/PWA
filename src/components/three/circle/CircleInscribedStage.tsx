"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line, OrbitControls } from "@react-three/drei";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CircleM2Mode } from "@/data/chapters/circle-inscribed";
import { useLanguage } from "@/lib/i18n";

export interface CircleInscribedStageProps {
  mode: CircleM2Mode;
  angle: number; // 40..150 depending on mode
  secantVariant?: "inside" | "outside";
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

function arcPoints(
  cx: number,
  cy: number,
  r: number,
  degStart: number,
  degEnd: number,
  z = 0.1,
  segs = 32
) {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segs; i++) {
    const deg = degStart + ((degEnd - degStart) * i) / segs;
    const th = (deg * Math.PI) / 180;
    pts.push([cx + r * Math.cos(th), cy + r * Math.sin(th), z]);
  }
  return pts;
}

function InscribedCentralView({ angle }: { angle: number }) {
  const arcDeg = Math.max(40, Math.min(150, angle));
  const halfDeg = arcDeg / 2;
  const R = 0.92;
  const cy = 1.02;

  // B and C along bottom symmetric around -90 deg
  const degB = -90 - halfDeg;
  const degC = -90 + halfDeg;
  const bx = R * Math.cos((degB * Math.PI) / 180);
  const by = cy + R * Math.sin((degB * Math.PI) / 180);
  const cx = R * Math.cos((degC * Math.PI) / 180);
  const cyPt = cy + R * Math.sin((degC * Math.PI) / 180);
  const ax = 0;
  const ay = cy + R;

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.06, 56), [R]);
  useEffect(() => () => discGeo.dispose(), [discGeo]);

  const rim = useMemo(() => circleRimPoints(0, cy, R, 0.08), [cy, R]);
  const hiArc = useMemo(() => arcPoints(0, cy, R + 0.015, degB, degC, 0.11), [cy, R, degB, degC]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[0, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.36} />
        </mesh>
        <Line points={rim} color="#7dd3fc" lineWidth={2.2} />
        <Line points={hiArc} color="#fbbf24" lineWidth={4} />

        {/* Central angle BOC */}
        <Line points={[[bx, by, 0.11], [0, cy, 0.11], [cx, cyPt, 0.11]]} color="#fbbf24" lineWidth={3} />
        {/* Inscribed angle BAC */}
        <Line points={[[bx, by, 0.12], [ax, ay, 0.12], [cx, cyPt, 0.12]]} color="#34d399" lineWidth={3} />

        <LabelSprite text={`A (${halfDeg.toFixed(0)}°)`} position={[0, ay + 0.16, 0.13]} bgColor="#047857" scale={[0.66, 0.2, 1]} />
        <LabelSprite text={`O (${arcDeg.toFixed(0)}°)`} position={[0, cy + 0.12, 0.13]} bgColor="#b45309" scale={[0.68, 0.2, 1]} />
        <LabelSprite text="B" position={[bx - 0.16, by - 0.04, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="C" position={[cx + 0.16, cyPt - 0.04, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text={`arc BC = ${arcDeg.toFixed(0)}°`} position={[0, cy - R - 0.16, 0.13]} bgColor="#0f172a" scale={[0.92, 0.2, 1]} />
      </group>
    </>
  );
}

function SameSemicircleView({ angle }: { angle: number }) {
  const posDeg = Math.max(42, Math.min(110, angle));
  const R = 0.92;
  const cy = 0.96;
  const px = -R;
  const qx = R;
  const rx = R * Math.cos((posDeg * Math.PI) / 180);
  const ry = cy + R * Math.sin((posDeg * Math.PI) / 180);
  // Fixed second point S on same semicircle to show congruent 90° angles
  const sDeg = 142;
  const sx = R * Math.cos((sDeg * Math.PI) / 180);
  const sy = cy + R * Math.sin((sDeg * Math.PI) / 180);

  // Exact right-angle corner at R (P-R ⟂ Q-R because PQ is diameter!)
  const pLen = Math.hypot(px - rx, cy - ry);
  const qLen = Math.hypot(qx - rx, cy - ry);
  const ux = (px - rx) / pLen;
  const uy = (cy - ry) / pLen;
  const vx = (qx - rx) / qLen;
  const vy = (cy - ry) / qLen;
  const sz = 0.13;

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
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.36} />
        </mesh>
        <Line points={rim} color="#7dd3fc" lineWidth={2.2} />

        {/* Diameter PQ */}
        <Line points={[[px, cy, 0.1], [qx, cy, 0.1]]} color="#fde047" lineWidth={3} />
        {/* Inscribed right angle at R */}
        <Line points={[[px, cy, 0.11], [rx, ry, 0.11], [qx, cy, 0.11]]} color="#34d399" lineWidth={3} />
        {/* Second inscribed angle at S (same arc = 90°) */}
        <Line points={[[px, cy, 0.1], [sx, sy, 0.1], [qx, cy, 0.1]]} color="#38bdf8" lineWidth={2.2} dashed dashSize={0.07} gapSize={0.04} />

        {/* Exact 90 deg marker at R */}
        <Line
          points={[
            [rx + ux * sz, ry + uy * sz, 0.12],
            [rx + ux * sz + vx * sz, ry + uy * sz + vy * sz, 0.12],
            [rx + vx * sz, ry + vy * sz, 0.12],
          ]}
          color="#fde047"
          lineWidth={2.2}
        />

        <LabelSprite text="P" position={[px - 0.15, cy, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="Q" position={[qx + 0.15, cy, 0.13]} bgColor="#0369a1" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="R (90°)" position={[rx + 0.14, ry + 0.16, 0.13]} bgColor="#047857" scale={[0.62, 0.2, 1]} />
        <LabelSprite text="S (90°)" position={[sx - 0.18, sy + 0.15, 0.13]} bgColor="#0369a1" scale={[0.62, 0.2, 1]} />
        <LabelSprite text="Same Semicircle ⇒ ∠R ≅ ∠S = 90°" position={[0, cy - R - 0.16, 0.13]} bgColor="#0f172a" scale={[1.85, 0.21, 1]} />
      </group>
    </>
  );
}

function CyclicQuadView({ angle }: { angle: number }) {
  const angA = Math.max(55, Math.min(115, angle));
  const angC = 180 - angA;
  const R = 0.9;
  const cy = 0.98;

  // Keep central arc DCB = 2 * angA so inscribed ∠DAB = angA & ∠DCB = 180 - angA
  const degB = -25;
  const degD = -25 + 2 * angA;
  const degC = -25 + angA;
  const degA = -138;

  const pt = (d: number): [number, number] => [
    R * Math.cos((d * Math.PI) / 180),
    cy + R * Math.sin((d * Math.PI) / 180),
  ];
  const [ax, ay] = pt(degA);
  const [bx, by] = pt(degB);
  const [cx, cyPt] = pt(degC);
  const [dx, dy] = pt(degD);

  // Exterior extension past C along D -> C (stays on middle-right, clear of top HUD)
  const dcLen = Math.hypot(cx - dx, cyPt - dy);
  const ex = cx + ((cx - dx) / dcLen) * 0.56;
  const ey = cyPt + ((cyPt - dy) / dcLen) * 0.56;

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

        {/* Cyclic Quad ABCD */}
        <Line points={[[ax, ay, 0.11], [bx, by, 0.11], [cx, cyPt, 0.11], [dx, dy, 0.11], [ax, ay, 0.11]]} color="#ffffff" lineWidth={2.8} />
        {/* Exterior extension E along D-C */}
        <Line points={[[cx, cyPt, 0.11], [ex, ey, 0.11]]} color="#fbbf24" lineWidth={2.8} dashed dashSize={0.07} gapSize={0.04} />

        <LabelSprite text={`A (${angA.toFixed(0)}°)`} position={[ax - 0.2, ay - 0.14, 0.13]} bgColor="#047857" scale={[0.64, 0.2, 1]} />
        <LabelSprite text="B" position={[bx + 0.15, by - 0.06, 0.13]} bgColor="#334155" scale={[0.28, 0.2, 1]} />
        <LabelSprite text={`C (${angC.toFixed(0)}°)`} position={[cx - 0.14, cyPt + 0.18, 0.13]} bgColor="#0369a1" scale={[0.68, 0.2, 1]} />
        <LabelSprite text="D" position={[dx - 0.16, dy + 0.1, 0.13]} bgColor="#334155" scale={[0.28, 0.2, 1]} />
        <LabelSprite text={`Ext = ${angA.toFixed(0)}°`} position={[ex + 0.2, ey - 0.08, 0.13]} bgColor="#b45309" scale={[0.76, 0.2, 1]} />
      </group>
    </>
  );
}

function SecantAnglesView({
  variant,
}: {
  variant: "inside" | "outside";
}) {
  const R = 0.92;
  const cy = 0.98;
  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.06, 56), [R]);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(0, cy, R, 0.08), [cy, R]);

  const pt = (deg: number): [number, number] => [
    R * Math.cos((deg * Math.PI) / 180),
    cy + R * Math.sin((deg * Math.PI) / 180),
  ];

  if (variant === "outside") {
    const [cx, cyP] = pt(132);
    const [bx, byP] = pt(30);
    const [ex, eyP] = pt(-138);
    const [dx, dyP] = pt(-32);
    // Intersection outside to the right (approx M = 1.68, cy - 0.02)
    // Extend secants B-C and D-E carefully or use two converging rays from exterior M(1.42, cy - 0.02)
    // Let's compute exact intersections with circle via horizontal symmetric lines from M(1.48, cy):
    const mx = 1.48;
    const my = cy;
    // Upper secant: slope -0.34 passes near y = cy + 0.5 -> intersections
    // Simpler: define 2 secants from M by symmetric angles +/- 18 deg? If angle alpha=20 deg from M(1.48, cy):
    // parametric ray from M: x = 1.48 - t cos a, y = cy ± t sin a -> (1.48 - t cos a)^2 + (t sin a)^2 = R^2
    // t^2 - 2.96 t cos a + (1.48^2 - R^2) = 0
    const alp = (20 * Math.PI) / 180;
    const cosA = Math.cos(alp);
    const Bcoef = 2 * mx * cosA;
    const Ccoef = mx * mx - R * R;
    const discr = Math.sqrt(Bcoef * Bcoef - 4 * Ccoef);
    const tNear = (Bcoef - discr) / 2;
    const tFar = (Bcoef + discr) / 2;
    const fx = mx - tNear * cosA;
    const fy = my - tNear * Math.sin(alp);
    const sx = mx - tFar * cosA;
    const sy = my - tFar * Math.sin(alp);
    const ex2 = mx - tNear * cosA;
    const ey2 = my + tNear * Math.sin(alp);
    const nx = mx - tFar * cosA;
    const ny = my + tFar * Math.sin(alp);

    return (
      <>
        <ambientLight intensity={0.86} />
        <directionalLight position={[3, 6, 5]} intensity={1.0} />
        <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

        <group>
          <mesh geometry={discGeo} position={[-0.25, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.34} />
          </mesh>
          <Line points={rim.map(([x, y, z]) => [x - 0.25, y, z] as [number, number, number])} color="#7dd3fc" lineWidth={2.2} />

          {/* Two external secants meeting at M (shifted -0.25) */}
          <Line points={[[nx - 0.25, ny, 0.11], [mx - 0.25, my, 0.11]]} color="#fbbf24" lineWidth={3} />
          <Line points={[[sx - 0.25, sy, 0.11], [mx - 0.25, my, 0.11]]} color="#34d399" lineWidth={3} />

          <LabelSprite text="N" position={[nx - 0.4, ny + 0.08, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
          <LabelSprite text="S" position={[sx - 0.4, sy - 0.08, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
          <LabelSprite text="E" position={[ex2 - 0.23, ey2 + 0.14, 0.13]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
          <LabelSprite text="F" position={[fx - 0.23, fy - 0.14, 0.13]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
          <LabelSprite text="M" position={[mx - 0.09, my, 0.13]} bgColor="#be123c" scale={[0.28, 0.2, 1]} />
          <LabelSprite text="∠NMS = ½(arc NS − arc EF)" position={[-0.1, cy - R - 0.16, 0.13]} bgColor="#0f172a" scale={[1.65, 0.21, 1]} />
        </group>
      </>
    );
  }

  // Inside intersecting chords (Fig. 3.61: A, E, C, D intersecting at B)
  const [ax, ay] = pt(132);
  const [cx, cyP] = pt(-28);
  const [ex, eyP] = pt(34);
  const [dx, dyP] = pt(-136);
  // Exact 2D line intersection of AC and ED
  const denom = (ax - cx) * (eyP - dyP) - (ay - cyP) * (ex - dx);
  const t = ((ax - ex) * (eyP - dyP) - (ay - eyP) * (ex - dx)) / denom;
  const bxI = ax + t * (cx - ax);
  const byI = ay + t * (cyP - ay);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[0, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} transparent opacity={0.36} />
        </mesh>
        <Line points={rim} color="#7dd3fc" lineWidth={2.2} />

        <Line points={[[ax, ay, 0.11], [cx, cyP, 0.11]]} color="#fbbf24" lineWidth={3} />
        <Line points={[[ex, eyP, 0.11], [dx, dyP, 0.11]]} color="#34d399" lineWidth={3} />

        <LabelSprite text="A" position={[ax - 0.14, ay + 0.1, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="E" position={[ex + 0.14, eyP + 0.1, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="C" position={[cx + 0.14, cyP - 0.08, 0.13]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="D" position={[dx - 0.14, dyP - 0.08, 0.13]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="B" position={[bxI, byI + 0.17, 0.13]} bgColor="#be123c" scale={[0.28, 0.2, 1]} />
        <LabelSprite text="∠ABE = ½(arc AE + arc DC)" position={[0, cy - R - 0.16, 0.13]} bgColor="#0f172a" scale={[1.65, 0.21, 1]} />
      </group>
    </>
  );
}

function InscribedScene({
  mode,
  angle,
  secantVariant = "inside",
  controlsRef,
}: CircleInscribedStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera, invalidate } = useThree();

  useEffect(() => {
    camera.position.set(0, 1.06, 4.65);
    controlsRef.current?.target.set(0, 1.04, 0);
    controlsRef.current?.update();
    controlsRef.current?.saveState();
    invalidate();
  }, [mode, camera, controlsRef, invalidate]);

  useEffect(() => {
    invalidate();
  }, [angle, secantVariant, invalidate]);

  return (
    <>
      {mode === "same-semicircle" ? (
        <SameSemicircleView angle={angle} />
      ) : mode === "cyclic-quad" ? (
        <CyclicQuadView angle={angle} />
      ) : mode === "secant-angles" ? (
        <SecantAnglesView variant={secantVariant} />
      ) : (
        <InscribedCentralView angle={angle} />
      )}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 1.04, 0]}
        enablePan={false}
        minDistance={2.5}
        maxDistance={6.6}
        maxPolarAngle={Math.PI * 0.49}
      />
    </>
  );
}

export function CircleInscribedStage({
  mode,
  angle,
  secantVariant = "inside",
}: CircleInscribedStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);

  const clampedArc = Math.max(40, Math.min(150, angle));
  const clampedCyc = Math.max(55, Math.min(115, angle));

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-b from-slate-900 via-sky-950 to-slate-900 shadow-inner transition-all duration-200 ${
        expanded ? "h-80" : "h-64"
      }`}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.06, 4.65], fov: 44 }}
      >
        <InscribedScene
          mode={mode}
          angle={angle}
          secantVariant={secantVariant}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-118px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-sky-300">
          {mode === "inscribed-central"
            ? `Inscribed ∠A = ½(${clampedArc.toFixed(0)}°) = ${(clampedArc / 2).toFixed(0)}°`
            : mode === "same-semicircle"
              ? "Same Arc Angles Congruent • Semicircle = 90°"
              : mode === "cyclic-quad"
                ? `Cyclic: ∠A(${clampedCyc.toFixed(0)}°) + ∠C(${(180 - clampedCyc).toFixed(0)}°) = 180°`
                : secantVariant === "outside"
                  ? "Outside (−): ½ [m(arc₁) − m(arc₂)]"
                  : "Inside (+): ½ [m(arc₁) + m(arc₂)]"}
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
