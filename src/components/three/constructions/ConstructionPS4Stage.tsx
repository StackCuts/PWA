"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { ConstM4Mode } from "@/data/chapters/constructions-ps4";
import { useLanguage } from "@/lib/i18n";

export interface ConstructionPS4StageProps {
  mode: ConstM4Mode;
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

function arcPts(
  cx: number,
  cy: number,
  r: number,
  degStart: number,
  degEnd: number,
  z = 0.1,
  segs = 24
): [number, number, number][] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segs; i++) {
    const rad = ((degStart + ((degEnd - degStart) * i) / segs) * Math.PI) / 180;
    pts.push([cx + r * Math.cos(rad), cy + r * Math.sin(rad), z]);
  }
  return pts;
}

function Q2InsideMidpointView({ step }: { step: number }) {
  // PS 4 Q2: Centre O, r = 3.5 cm, OP = 5.7 cm => OM = 2.85 < 3.5 (midpoint INSIDE circle)
  const ox = -0.5;
  const oy = 1.02;
  const R = 0.8; // 3.5 cm -> 0.80 => 5.7 cm -> 1.303
  const d = 1.303;
  const px = ox + d;
  const mx = ox + d / 2;
  const rAux = d / 2;
  const ax = ox + (R * R) / d;
  const ay = oy + R * Math.sqrt(1 - (R / d) * (R / d));
  const by = oy - R * Math.sqrt(1 - (R / d) * (R / d));

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), []);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const mainRim = useMemo(() => circleRimPoints(ox, oy, R, 0.08), [ox, oy, R]);
  const auxRim = useMemo(() => circleRimPoints(mx, oy, rAux, 0.09), [mx, oy, rAux]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[ox, oy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <Line points={mainRim} color="#fcd34d" lineWidth={2.6} />
        <LabelSprite text="O" position={[ox - 0.14, oy, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="P (5.7)" position={[px + 0.3, oy, 0.14]} bgColor="#be123c" scale={[0.56, 0.19, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[ox, oy, 0.1], [px, oy, 0.1]]} color="#ffffff" lineWidth={2.2} dashed dashSize={0.06} gapSize={0.04} />
            <Line points={[[mx, oy - 0.85, 0.1], [mx, oy + 0.85, 0.1]]} color="#94a3b8" lineWidth={2.0} />
            <LabelSprite text="M (2.85)" position={[mx + 0.1, oy - 0.18, 0.14]} bgColor="#334155" scale={[0.6, 0.19, 1]} />
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={auxRim} color="#38bdf8" lineWidth={2.2} dashed dashSize={0.07} gapSize={0.04} />
            <LabelSprite text="A" position={[ax - 0.05, ay + 0.14, 0.14]} bgColor="#0369a1" scale={[0.25, 0.18, 1]} />
            <LabelSprite text="B" position={[ax - 0.05, by - 0.14, 0.14]} bgColor="#0369a1" scale={[0.25, 0.18, 1]} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[ax, ay, 0.12], [px, oy, 0.12], [ax, by, 0.12]]} color="#34d399" lineWidth={3.4} />
            <LabelSprite text="Q2: r=3.5, OP=5.7 ⇒ PA=PB≈4.50" position={[0, -0.02, 0.14]} bgColor="#0f172a" scale={[2.0, 0.2, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function Q3NoCentreView({ step }: { step: number }) {
  // PS 4 Q3: Point A at bottom (-90°), chord AB & inscribed ∠ACB copied as ∠BAD without centre
  const cy = 1.04;
  const R = 0.8;
  const pt = (d: number): [number, number] => [
    R * Math.cos((d * Math.PI) / 180),
    cy + R * Math.sin((d * Math.PI) / 180),
  ];
  const [cxP, cyP] = pt(138);
  const [bx, by] = pt(32);
  const [ax, ay] = pt(-90);

  const dirCA = (Math.atan2(ay - cyP, ax - cxP) * 180) / Math.PI;
  const dirCB = (Math.atan2(by - cyP, bx - cxP) * 180) / Math.PI;
  const dirAB = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
  const arcC = useMemo(() => arcPts(cxP, cyP, 0.34, dirCA - 8, dirCB + 8, 0.1), [cxP, cyP, dirCA, dirCB]);
  const arcA = useMemo(() => arcPts(ax, ay, 0.34, -10, dirAB + 8, 0.1), [ax, ay, dirAB]);

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), []);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(0, cy, R, 0.08), [cy, R]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[0, cy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.26} />
        </mesh>
        <Line points={rim} color="#fcd34d" lineWidth={2.4} />
        <LabelSprite text="A" position={[ax - 0.15, ay + 0.1, 0.14]} bgColor="#b45309" scale={[0.25, 0.18, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[cxP, cyP, 0.1], [bx, by, 0.1], [ax, ay, 0.1], [cxP, cyP, 0.1]]} color="#ffffff" lineWidth={2.5} />
            <LabelSprite text="C" position={[cxP - 0.14, cyP + 0.08, 0.14]} bgColor="#0369a1" scale={[0.25, 0.18, 1]} />
            <LabelSprite text="B" position={[bx + 0.14, by + 0.06, 0.14]} bgColor="#0369a1" scale={[0.25, 0.18, 1]} />
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={arcC} color="#38bdf8" lineWidth={2.2} />
            <Line points={arcA} color="#fb7185" lineWidth={2.2} />
            <LabelSprite text="D" position={[ax + 0.56, ay + 0.12, 0.14]} bgColor="#be123c" scale={[0.25, 0.18, 1]} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[-1.24, ay, 0.12], [1.24, ay, 0.12]]} color="#34d399" lineWidth={3.4} />
            <LabelSprite text="Q3: ∠BAD ≅ ∠ACB (No Centre!)" position={[0, -0.02, 0.14]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function DiameterMidpointView({ step }: { step: number }) {
  // PS 4 Q4: diameter = 6.4 => r = 3.2, OR = 6.4 => midpoint M is right ON circle rim!
  const ox = -0.68;
  const oy = 1.02;
  const R = 0.72;
  const rx = ox + 2 * R; // +0.76
  const mx = ox + R; // exactly ON rim!
  const rAux = R;
  const ax = ox + R / 2;
  const ay = oy + R * Math.sqrt(3) * 0.5;
  const by = oy - R * Math.sqrt(3) * 0.5;

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), []);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const mainRim = useMemo(() => circleRimPoints(ox, oy, R, 0.08), [ox, oy, R]);
  const auxRim = useMemo(() => circleRimPoints(mx, oy, rAux, 0.09), [mx, oy, rAux]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[ox, oy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <Line points={mainRim} color="#fcd34d" lineWidth={2.6} />
        <LabelSprite text="O" position={[ox - 0.14, oy, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />
        <LabelSprite text="R (6.4)" position={[rx + 0.3, oy, 0.14]} bgColor="#be123c" scale={[0.56, 0.19, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[ox, oy, 0.1], [rx, oy, 0.1]]} color="#ffffff" lineWidth={2.2} dashed dashSize={0.06} gapSize={0.04} />
            <Line points={[[mx, oy - 0.85, 0.1], [mx, oy + 0.85, 0.1]]} color="#94a3b8" lineWidth={2.0} />
            <LabelSprite text="M (on rim!)" position={[mx + 0.34, oy - 0.18, 0.14]} bgColor="#334155" scale={[0.78, 0.19, 1]} />
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={auxRim} color="#38bdf8" lineWidth={2.2} dashed dashSize={0.07} gapSize={0.04} />
            <LabelSprite text="A" position={[ax - 0.06, ay + 0.15, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="B" position={[ax - 0.06, by - 0.15, 0.14]} bgColor="#0369a1" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[ax, ay, 0.12], [rx, oy, 0.12], [ax, by, 0.12]]} color="#34d399" lineWidth={3.4} />
            <LabelSprite text="Q4: Dia=6.4 ⇒ r=3.2, M ON rim" position={[0, -0.02, 0.14]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function Arc100TangentsView({ step }: { step: number }) {
  // PS 4 Q5: Centre P, arc AB = 100° (+50° and -50°), tangents at A and B meet at Q (80°)
  const px = -0.58;
  const py = 1.02;
  const R = 0.78;
  const half = (50 * Math.PI) / 180;
  const ax = px + R * Math.cos(half);
  const ay = py + R * Math.sin(half);
  const bx = px + R * Math.cos(-half);
  const by = py + R * Math.sin(-half);
  const qx = px + R / Math.cos(half); // meets on axis!

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), []);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const rim = useMemo(() => circleRimPoints(px, py, R, 0.08), [px, py, R]);
  const arcAngle = useMemo(() => arcPts(px, py, 0.28, -50, 50, 0.11), [px, py]);
  const highlightArc = useMemo(() => arcPts(px, py, R, -50, 50, 0.11), [px, py, R]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[px, py, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <Line points={rim} color="#fcd34d" lineWidth={2.4} />
        <LabelSprite text="P" position={[px - 0.14, py, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[px, py, 0.1], [ax, ay, 0.1]]} color="#ffffff" lineWidth={2.4} />
            <Line points={[[px, py, 0.1], [bx, by, 0.1]]} color="#ffffff" lineWidth={2.4} />
            <Line points={arcAngle} color="#fde047" lineWidth={2.2} />
            <Line points={highlightArc} color="#38bdf8" lineWidth={3.2} />
            <LabelSprite text="100°" position={[px + 0.38, py, 0.14]} bgColor="#0369a1" scale={[0.42, 0.19, 1]} />
            <LabelSprite text="A" position={[ax - 0.04, ay + 0.15, 0.14]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
            <LabelSprite text="B" position={[bx - 0.04, by - 0.15, 0.14]} bgColor="#047857" scale={[0.26, 0.19, 1]} />
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={[[ax, ay, 0.11], [ax + 0.48 * Math.cos(half), ay + 0.48 * Math.sin(half), 0.11]]} color="#94a3b8" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.03} />
            <Line points={[[bx, by, 0.11], [bx + 0.48 * Math.cos(-half), by + 0.48 * Math.sin(-half), 0.11]]} color="#94a3b8" lineWidth={1.8} dashed dashSize={0.05} gapSize={0.03} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[ax, ay, 0.12], [qx, py, 0.12], [bx, by, 0.12]]} color="#34d399" lineWidth={3.4} />
            <LabelSprite text="80°" position={[qx + 0.22, py, 0.14]} bgColor="#be123c" scale={[0.38, 0.19, 1]} />
            <LabelSprite text="Q5: Arc AB = 100° ⇒ Tangents meet at 80°" position={[0, -0.02, 0.14]} bgColor="#0f172a" scale={[2.05, 0.2, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function CollinearEFATangentsView({ step }: { step: number }) {
  // PS 4 Q6: Centre E, r = 3.4, F on rim, A collinear with E-F-A, FA = 4.1 => EA = 7.5 cm
  const ex = -0.86;
  const ey = 1.02;
  const R = 0.72; // scale: 3.4 cm = 0.72 => 7.5 cm = 1.588
  const d = 1.588;
  const fx = ex + R;
  const axPos = ex + d;
  const mx = ex + d / 2; // 3.75 cm scale -> slightly outside F!
  const rAux = d / 2;

  const bx = ex + (R * R) / d;
  const byTop = ey + R * Math.sqrt(1 - (R / d) * (R / d));
  const byBot = ey - R * Math.sqrt(1 - (R / d) * (R / d));

  const discGeo = useMemo(() => new THREE.CylinderGeometry(R, R, 0.05, 56), []);
  useEffect(() => () => discGeo.dispose(), [discGeo]);
  const mainRim = useMemo(() => circleRimPoints(ex, ey, R, 0.08), [ex, ey, R]);
  const auxRim = useMemo(() => circleRimPoints(mx, ey, rAux, 0.09), [mx, ey, rAux]);

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <mesh geometry={discGeo} position={[ex, ey, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <Line points={mainRim} color="#fcd34d" lineWidth={2.6} />
        <LabelSprite text="E" position={[ex - 0.14, ey, 0.14]} bgColor="#b45309" scale={[0.26, 0.19, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[ex, ey, 0.11], [axPos, ey, 0.11]]} color="#ffffff" lineWidth={2.6} />
            <LabelSprite text="F" position={[fx - 0.08, ey + 0.15, 0.14]} bgColor="#0369a1" scale={[0.25, 0.18, 1]} />
            <LabelSprite text="A (7.5)" position={[axPos + 0.28, ey, 0.14]} bgColor="#be123c" scale={[0.56, 0.19, 1]} />
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={[[mx, ey - 0.85, 0.1], [mx, ey + 0.85, 0.1]]} color="#94a3b8" lineWidth={1.8} />
            <Line points={auxRim} color="#38bdf8" lineWidth={2.2} dashed dashSize={0.07} gapSize={0.04} />
            <LabelSprite text="M" position={[mx + 0.1, ey - 0.16, 0.14]} bgColor="#334155" scale={[0.25, 0.18, 1]} />
            <LabelSprite text="B" position={[bx - 0.04, byTop + 0.14, 0.14]} bgColor="#0369a1" scale={[0.25, 0.18, 1]} />
            <LabelSprite text="C" position={[bx - 0.04, byBot - 0.14, 0.14]} bgColor="#0369a1" scale={[0.25, 0.18, 1]} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[bx, byTop, 0.12], [axPos, ey, 0.12], [bx, byBot, 0.12]]} color="#34d399" lineWidth={3.4} />
            <LabelSprite text="Q6: E-F-A ⇒ EA = 3.4 + 4.1 = 7.5" position={[0, -0.02, 0.14]} bgColor="#0f172a" scale={[1.95, 0.2, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function SimilarQ7Q8View({ step }: { step: number }) {
  // PS 4 Q7: △ABC ~ △LBN (4:7 common B) / Q8: △PYQ ~ △XYZ (5:6 common Y)
  const b: [number, number] = [-1.2, 0.62];
  const c: [number, number] = [0.18, 0.62];
  const a: [number, number] = [-0.26, 1.24];

  const n: [number, number] = [b[0] + (c[0] - b[0]) * 1.65, b[1]];
  const l: [number, number] = [b[0] + (a[0] - b[0]) * 1.65, b[1] + (a[1] - b[1]) * 1.65];

  const ticks = [1, 2, 3, 4, 5, 6, 7].map((k) => {
    const d = k * 0.28;
    const rad = (-22 * Math.PI) / 180;
    return [b[0] + d * Math.cos(rad), b[1] + d * Math.sin(rad)] as [number, number];
  });

  return (
    <>
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 6, 5]} intensity={1.0} />
      <Grid position={[0, -0.04, 0]} args={[7, 7]} cellSize={0.5} cellColor="#cbd5e1" sectionColor="#94a3b8" fadeDistance={7} />

      <group>
        <Line points={[[b[0], b[1], 0.09], [c[0], c[1], 0.09], [a[0], a[1], 0.09], [b[0], b[1], 0.09]]} color="#fcd34d" lineWidth={3} />
        <LabelSprite text="B (or Y)" position={[b[0] - 0.18, b[1], 0.13]} bgColor="#b45309" scale={[0.56, 0.19, 1]} />
        <LabelSprite text="C (4)" position={[c[0], c[1] + 0.14, 0.13]} bgColor="#b45309" scale={[0.42, 0.19, 1]} />
        <LabelSprite text="A" position={[a[0] - 0.14, a[1] + 0.06, 0.13]} bgColor="#b45309" scale={[0.25, 0.18, 1]} />

        {step >= 2 && (
          <>
            <Line points={[[c[0], c[1], 0.09], [n[0] + 0.2, n[1], 0.09]]} color="#94a3b8" lineWidth={2.0} />
            <Line points={[[a[0], a[1], 0.09], [l[0] + 0.12, l[1] + 0.12, 0.09]]} color="#94a3b8" lineWidth={2.0} />
            <Line points={[[b[0], b[1], 0.08], [ticks[6][0] + 0.14, ticks[6][1] - 0.05, 0.08]]} color="#94a3b8" lineWidth={1.8} />
            {ticks.map((pt, i) => (
              <Line
                key={i}
                points={[[pt[0] - 0.03, pt[1] + 0.04, 0.09], [pt[0] + 0.03, pt[1] - 0.04, 0.09]]}
                color={i === 3 || i === 6 ? "#34d399" : "#e2e8f0"}
                lineWidth={2}
              />
            ))}
          </>
        )}

        {step >= 3 && (
          <>
            <Line points={[[ticks[3][0], ticks[3][1], 0.1], [c[0], c[1], 0.1]]} color="#38bdf8" lineWidth={2.0} dashed dashSize={0.05} gapSize={0.04} />
            <Line points={[[ticks[6][0], ticks[6][1], 0.1], [n[0], n[1], 0.1]]} color="#34d399" lineWidth={2.4} />
            <LabelSprite text="N (7)" position={[n[0] + 0.1, n[1] - 0.15, 0.13]} bgColor="#047857" scale={[0.44, 0.19, 1]} />
          </>
        )}

        {step >= 4 && (
          <>
            <Line points={[[n[0], n[1], 0.12], [l[0], l[1], 0.12], [b[0], b[1], 0.12], [n[0], n[1], 0.12]]} color="#34d399" lineWidth={3.4} />
            <LabelSprite text="L" position={[l[0] - 0.14, l[1] + 0.08, 0.13]} bgColor="#047857" scale={[0.25, 0.18, 1]} />
            <LabelSprite text="Q7 (4:7) & Q8 (5:6): Outer △ via Parallel Line" position={[0.05, -0.02, 0.13]} bgColor="#0f172a" scale={[2.1, 0.2, 1]} />
          </>
        )}
      </group>
    </>
  );
}

function PS4Scene({
  mode,
  buildStep,
  controlsRef,
}: ConstructionPS4StageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera, invalidate } = useThree();

  useEffect(() => {
    camera.position.set(0, 1.0, 4.78);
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
      {mode === "ps4-q2-inside" ? (
        <Q2InsideMidpointView step={buildStep} />
      ) : mode === "ps4-q3-nocenter" ? (
        <Q3NoCentreView step={buildStep} />
      ) : mode === "ps4-q5-arc100" ? (
        <Arc100TangentsView step={buildStep} />
      ) : mode === "ps4-q6-collinear" ? (
        <CollinearEFATangentsView step={buildStep} />
      ) : mode === "ps4-q7-q8-similar" ? (
        <SimilarQ7Q8View step={buildStep} />
      ) : (
        <DiameterMidpointView step={buildStep} />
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

export function ConstructionPS4Stage({
  mode,
  buildStep,
}: ConstructionPS4StageProps) {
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
        camera={{ position: [0, 1.0, 4.78], fov: 44 }}
      >
        <PS4Scene
          mode={mode}
          buildStep={clampedStep}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top-Left HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-128px)] flex flex-col gap-0.5 rounded-xl bg-slate-950/80 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-amber-300">
          {mode === "ps4-q2-inside"
            ? `Step ${clampedStep}/4 • Q2: r = 3.5 cm, OP = 5.7 cm`
            : mode === "ps4-q3-nocenter"
              ? `Step ${clampedStep}/4 • Q3: Tangent at A Without Centre`
              : mode === "ps4-q5-arc100"
                ? `Step ${clampedStep}/4 • Q5: Arc AB = 100° ⇒ Angle = 80°`
                : mode === "ps4-q6-collinear"
                  ? `Step ${clampedStep}/4 • Q6: E-F-A ⇒ EA = 7.5 cm`
                  : mode === "ps4-q7-q8-similar"
                    ? `Step ${clampedStep}/4 • Q7 (4:7) & Q8 (5:6)`
                    : `Step ${clampedStep}/4 • Q4: Dia = 6.4 ⇒ M ON Circle`}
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
