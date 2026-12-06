"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line, RoundedBox } from "@react-three/drei";
import { Hand, Maximize2, Minimize2, RotateCcw } from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  StageOrbitControls,
  type StageInteractionMode,
} from "@/components/three/StageOrbitControls";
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
  borderColor = "#e2e8f0",
  scale = [0.64, 0.17, 1],
}: {
  text: string;
  position: [number, number, number];
  bgColor?: string;
  borderColor?: string;
  scale?: [number, number, number];
}) {
  const sw = scale[0];
  const sh = scale[1];
  const texture = useMemo(() => {
    const ch = 112;
    const cw = Math.max(128, Math.round(ch * (sw / Math.max(0.08, sh))));
    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(5, 5, cw - 10, ch - 10, 22);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = borderColor;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 44px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, cw / 2, ch / 2 + 1, cw - 24);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor, borderColor, sw, sh]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={scale}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

/** Clip ax + by = c to rectangle [xMin, xMax] x [yMin, yMax]. */
function clipLine(
  a: number,
  b: number,
  c: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number
): [[number, number], [number, number]] | null {
  const pts: [number, number][] = [];
  const eps = 1e-6;
  if (Math.abs(b) > eps) {
    const yL = (c - a * xMin) / b;
    if (yL >= yMin - eps && yL <= yMax + eps) pts.push([xMin, yL]);
    const yR = (c - a * xMax) / b;
    if (yR >= yMin - eps && yR <= yMax + eps) pts.push([xMax, yR]);
  }
  if (Math.abs(a) > eps) {
    const xB = (c - b * yMin) / a;
    if (xB >= xMin - eps && xB <= xMax + eps) pts.push([xB, yMin]);
    const xT = (c - b * yMax) / a;
    if (xT >= xMin - eps && xT <= xMax + eps) pts.push([xT, yMax]);
  }
  const uniq: [number, number][] = [];
  for (const p of pts) {
    if (!uniq.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-4)) {
      uniq.push(p);
    }
  }
  if (uniq.length < 2) return null;
  uniq.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  return [uniq[0], uniq[uniq.length - 1]];
}

function AxesBoard({
  originX,
  originY,
  width,
  height,
  xMin,
  xMax,
  yMin,
  yMax,
  xZeroMath,
  yZeroMath,
  scale,
}: {
  originX: number;
  originY: number;
  width: number;
  height: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xZeroMath: number;
  yZeroMath: number;
  scale: number;
}) {
  const toW = (mx: number, my: number, z = 0): [number, number, number] => [
    originX + (mx - xZeroMath) * scale,
    originY + (my - yZeroMath) * scale,
    z,
  ];

  const xGridTicks: number[] = [];
  for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) xGridTicks.push(gx);
  const yGridTicks: number[] = [];
  for (let gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) yGridTicks.push(gy);

  return (
    <group>
      {/* Backlit Slate Coordinate Board */}
      <RoundedBox
        args={[width + 0.14, height + 0.14, 0.06]}
        radius={0.03}
        position={[originX, originY, -0.05]}
      >
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>
      <mesh position={[originX, originY, -0.018]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color="#172554" opacity={0.58} transparent />
      </mesh>

      {/* Grid lines */}
      {xGridTicks.map((gx) => (
        <Line
          key={`gx-${gx}`}
          points={[toW(gx, yMin, -0.005), toW(gx, yMax, -0.005)]}
          color={gx === 0 ? "#cbd5e1" : "#334155"}
          lineWidth={gx === 0 ? 2.2 : 0.9}
        />
      ))}
      {yGridTicks.map((gy) => (
        <Line
          key={`gy-${gy}`}
          points={[toW(xMin, gy, -0.005), toW(xMax, gy, -0.005)]}
          color={gy === 0 ? "#cbd5e1" : "#334155"}
          lineWidth={gy === 0 ? 2.2 : 0.9}
        />
      ))}

      {/* Axis labels */}
      <LabelSprite
        text="X"
        position={toW(xMax + 0.12, 0, 0.05)}
        bgColor="#1e293b"
        borderColor="#94a3b8"
        scale={[0.16, 0.13, 1]}
      />
      <LabelSprite
        text="Y"
        position={toW(0, yMax + 0.14, 0.05)}
        bgColor="#1e293b"
        borderColor="#94a3b8"
        scale={[0.16, 0.13, 1]}
      />
    </group>
  );
}

function BalanceCancelView({ k }: { k: number }) {
  // Textbook Ex. 1 (p.2): (I) 5x - 3y = 8 vs k * (3x + y = 2)
  // Combined pencil: (5 + 3k)x + (k - 3)y = 8 + 2k passes through (1, -1) & becomes vertical x = 1 at k = 3!
  const matched = k === 3;
  const cx = -0.68;
  const cy = 0.96;
  const s = 0.29;
  const xMin = -1.2;
  const xMax = 2.8;
  const yMin = -2.4;
  const yMax = 2.4;
  const xMid = 0.8;
  const yMid = 0;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    cx + (mx - xMid) * s,
    cy + (my - yMid) * s,
    z,
  ];

  const line1 = clipLine(5, -3, 8, xMin, xMax, yMin, yMax);
  const line2 = clipLine(3, 1, 2, xMin, xMax, yMin, yMax);
  const combLine = clipLine(5 + 3 * k, k - 3, 8 + 2 * k, xMin, xMax, yMin, yMax);
  const solW = toW(1, -1, 0.09);

  // Seesaw tilt from uncancelled y residual (k - 3)
  const tilt = Math.max(-0.26, Math.min(0.26, (3 - k) * 0.1));

  return (
    <>
      <ambientLight intensity={0.88} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, 0.0, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      {/* LEFT: 3D XY Rotating Pencil Graph */}
      <group>
        <AxesBoard
          originX={cx}
          originY={cy}
          width={(xMax - xMin) * s}
          height={(yMax - yMin) * s}
          xMin={xMin}
          xMax={xMax}
          yMin={yMin}
          yMax={yMax}
          xZeroMath={xMid}
          yZeroMath={yMid}
          scale={s}
        />

        {line1 && (
          <Line
            points={[toW(line1[0][0], line1[0][1], 0.025), toW(line1[1][0], line1[1][1], 0.025)]}
            color="#38bdf8"
            lineWidth={3}
          />
        )}
        {line2 && (
          <Line
            points={[toW(line2[0][0], line2[0][1], 0.04), toW(line2[1][0], line2[1][1], 0.04)]}
            color="#34d399"
            lineWidth={3}
          />
        )}
        {combLine && (
          <Line
            points={[toW(combLine[0][0], combLine[0][1], 0.065), toW(combLine[1][0], combLine[1][1], 0.065)]}
            color={matched ? "#facc15" : "#fb923c"}
            lineWidth={matched ? 5.2 : 3.6}
          />
        )}

        {/* Solution Point (1, -1) + drop projections */}
        <Line
          points={[toW(1, 0, 0.02), toW(1, -1, 0.02), toW(0, -1, 0.02)]}
          color="#fbbf24"
          lineWidth={1.6}
          dashed
          dashSize={0.04}
          gapSize={0.03}
        />
        <mesh position={solW}>
          <sphereGeometry args={[0.058, 24, 24]} />
          <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.6} />
        </mesh>
        {matched && (
          <mesh position={solW}>
            <torusGeometry args={[0.105, 0.012, 12, 32]} />
            <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.8} />
          </mesh>
        )}

        <LabelSprite
          text="Eq.I: 5x-3y=8"
          position={[cx - 0.36, cy + 0.82, 0.1]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[0.62, 0.15, 1]}
        />
        <LabelSprite
          text="(1, -1)"
          position={[solW[0] + 0.24, solW[1] - 0.04, 0.12]}
          bgColor="#854d0e"
          borderColor="#fde047"
          scale={[0.38, 0.14, 1]}
        />
        <LabelSprite
          text={matched ? "k=3 ⇒ Vertical x=1 (0y!)" : `k=${k} Line Rotates`}
          position={[cx + 0.32, cy + 0.82, 0.1]}
          bgColor={matched ? "#a16207" : "#9a3412"}
          borderColor={matched ? "#fef08a" : "#fdba74"}
          scale={[0.7, 0.15, 1]}
        />
      </group>

      {/* RIGHT: Physical 3D Zero-Pair Seesaw Balance */}
      <group position={[0.82, 0.02, 0.08]}>
        {/* Pedestal Base & Fulcrum Cone */}
        <RoundedBox args={[1.22, 0.08, 0.42]} radius={0.02} position={[0, 0.06, 0]}>
          <meshStandardMaterial color="#1e293b" metalness={0.35} roughness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0.28, 0]}>
          <coneGeometry args={[0.15, 0.38, 4]} />
          <meshStandardMaterial
            color={matched ? "#eab308" : "#64748b"}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, 0.49, 0]}>
          <sphereGeometry args={[0.052, 20, 20]} />
          <meshStandardMaterial color={matched ? "#fde047" : "#94a3b8"} />
        </mesh>

        {/* Pivoting Balance Beam */}
        <group position={[0, 0.51, 0]} rotation={[0, 0, tilt]}>
          <RoundedBox args={[1.2, 0.052, 0.14]} radius={0.018}>
            <meshStandardMaterial
              color={matched ? "#10b981" : "#38bdf8"}
              metalness={0.3}
              roughness={0.35}
            />
          </RoundedBox>

          {/* Left Pan: y-variable weights (-3y vs +ky) + (5+3k)x cube */}
          <group position={[-0.41, 0.14, 0]}>
            <RoundedBox args={[0.38, 0.03, 0.26]} radius={0.01} position={[0, -0.09, 0]}>
              <meshStandardMaterial color="#334155" />
            </RoundedBox>
            {/* 5+3k x block */}
            <RoundedBox args={[0.22, 0.16, 0.18]} radius={0.02} position={[-0.08, 0.02, 0]}>
              <meshStandardMaterial color="#2563eb" />
            </RoundedBox>
            {/* -3y & +ky zero-pair blocks */}
            <RoundedBox
              args={[0.14, 0.14, 0.14]}
              radius={0.02}
              position={[0.1, matched ? 0.02 : 0.09, 0]}
            >
              <meshStandardMaterial
                color={matched ? "#fde047" : "#f43f5e"}
                emissive={matched ? "#ca8a04" : "#000000"}
                emissiveIntensity={matched ? 0.5 : 0}
              />
            </RoundedBox>
            <LabelSprite
              text={matched ? "14x + 0y" : `${5 + 3 * k}x ${k - 3 >= 0 ? "+" : ""}${k - 3}y`}
              position={[0, 0.26, 0.06]}
              bgColor="#1e3a8a"
              borderColor="#93c5fd"
              scale={[0.62, 0.15, 1]}
            />
          </group>

          {/* Right Pan: Constant Target (8 + 2k) */}
          <group position={[0.41, 0.14, 0]}>
            <RoundedBox args={[0.38, 0.03, 0.26]} radius={0.01} position={[0, -0.09, 0]}>
              <meshStandardMaterial color="#334155" />
            </RoundedBox>
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 0.16, 20]} />
              <meshStandardMaterial color="#059669" />
            </mesh>
            <LabelSprite
              text={`= ${8 + 2 * k}`}
              position={[0, 0.26, 0.06]}
              bgColor="#065f46"
              borderColor="#6ee7b7"
              scale={[0.42, 0.15, 1]}
            />
          </group>
        </group>

        <LabelSprite
          text={matched ? "BALANCED! 14x=14 ⇒ x=1" : `Tilted: ${k - 3}y Leftover (Set k=3)`}
          position={[0, 1.24, 0.08]}
          bgColor={matched ? "#047857" : "#9f1239"}
          borderColor={matched ? "#6ee7b7" : "#fda4af"}
          scale={[0.88, 0.15, 1]}
        />
      </group>
    </>
  );
}

function SwappedTrickView() {
  // Textbook Ex. 3 (pp.3–4): 15x + 17y = 21 & 17x + 15y = 11 -> (-2, 3)
  // ADD (÷32) -> x + y = 1 (slope -1); SUB (÷2) -> -x + y = 5 (slope +1) => EXACT 90 deg perpendicular lines!
  const cx = -0.68;
  const cy = 1.04;
  const s = 0.31;
  const xMin = -4.5;
  const xMax = 0.5;
  const yMin = 0.5;
  const yMax = 5.5;
  const xMid = -2;
  const yMid = 3;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    cx + (mx - xMid) * s,
    cy + (my - yMid) * s,
    z,
  ];

  const orig1 = clipLine(15, 17, 21, xMin, xMax, yMin, yMax);
  const orig2 = clipLine(17, 15, 11, xMin, xMax, yMin, yMax);
  const addL = clipLine(1, 1, 1, xMin, xMax, yMin, yMax);
  const subL = clipLine(-1, 1, 5, xMin, xMax, yMin, yMax);
  const solW = toW(-2, 3, 0.11);

  return (
    <>
      <ambientLight intensity={0.88} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, 0.0, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      {/* LEFT: 3D Acute 7.2° Original Cross vs Orthogonal 90° ADD+SUB Lines */}
      <group>
        <AxesBoard
          originX={cx}
          originY={cy}
          width={(xMax - xMin) * s}
          height={(yMax - yMin) * s}
          xMin={xMin}
          xMax={xMax}
          yMin={yMin}
          yMax={yMax}
          xZeroMath={xMid}
          yZeroMath={yMid}
          scale={s}
        />

        {/* Cramped ~7.2 deg original lines */}
        {orig1 && (
          <Line
            points={[toW(orig1[0][0], orig1[0][1], 0.025), toW(orig1[1][0], orig1[1][1], 0.025)]}
            color="#fb7185"
            lineWidth={2.3}
            dashed
            dashSize={0.05}
            gapSize={0.03}
          />
        )}
        {orig2 && (
          <Line
            points={[toW(orig2[0][0], orig2[0][1], 0.03), toW(orig2[1][0], orig2[1][1], 0.03)]}
            color="#38bdf8"
            lineWidth={2.3}
            dashed
            dashSize={0.05}
            gapSize={0.03}
          />
        )}

        {/* Perpendicular ADD & SUB lines */}
        {addL && (
          <Line
            points={[toW(addL[0][0], addL[0][1], 0.065), toW(addL[1][0], addL[1][1], 0.065)]}
            color="#34d399"
            lineWidth={4.2}
          />
        )}
        {subL && (
          <Line
            points={[toW(subL[0][0], subL[0][1], 0.075), toW(subL[1][0], subL[1][1], 0.075)]}
            color="#facc15"
            lineWidth={4.2}
          />
        )}

        {/* 90 deg right-angle bracket at (-2, 3) rotated 45 deg between slopes +1 and -1 */}
        <Line
          points={[
            toW(-2 + 0.35, 3 + 0.35, 0.09),
            toW(-2, 3 + 0.7, 0.09),
            toW(-2 - 0.35, 3 + 0.35, 0.09),
          ]}
          color="#ffffff"
          lineWidth={2.5}
        />

        <mesh position={solW}>
          <sphereGeometry args={[0.062, 24, 24]} />
          <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.65} />
        </mesh>
        <LabelSprite
          text="(-2, 3) 90°"
          position={[solW[0] + 0.36, solW[1] + 0.06, 0.14]}
          bgColor="#854d0e"
          borderColor="#fde047"
          scale={[0.48, 0.15, 1]}
        />
        <LabelSprite
          text="Tight 7° Pair → Clean 90° Cross!"
          position={[cx, cy + 0.9, 0.12]}
          bgColor="#0f172a"
          borderColor="#34d399"
          scale={[1.18, 0.16, 1]}
        />
      </group>

      {/* RIGHT: 3D Swap Mechanism Diagram */}
      <group position={[1.05, 0.96, 0.08]}>
        <RoundedBox args={[0.52, 0.24, 0.16]} radius={0.03} position={[-0.3, 0.42, 0]}>
          <meshStandardMaterial color="#be123c" />
        </RoundedBox>
        <RoundedBox args={[0.52, 0.24, 0.16]} radius={0.03} position={[0.3, 0.42, 0]}>
          <meshStandardMaterial color="#0369a1" />
        </RoundedBox>
        <LabelSprite text="15x+17y=21" position={[-0.3, 0.42, 0.12]} bgColor="#9f1239" scale={[0.56, 0.14, 1]} />
        <LabelSprite text="17x+15y=11" position={[0.3, 0.42, 0.12]} bgColor="#075985" scale={[0.56, 0.14, 1]} />

        <Line points={[[-0.3, 0.28, 0.04], [0.3, -0.08, 0.04]]} color="#facc15" lineWidth={2.5} />
        <Line points={[[0.3, 0.28, 0.04], [-0.3, -0.08, 0.04]]} color="#34d399" lineWidth={2.5} />

        <RoundedBox args={[0.58, 0.24, 0.16]} radius={0.03} position={[-0.3, -0.22, 0]}>
          <meshStandardMaterial color="#047857" />
        </RoundedBox>
        <RoundedBox args={[0.58, 0.24, 0.16]} radius={0.03} position={[0.3, -0.22, 0]}>
          <meshStandardMaterial color="#b45309" />
        </RoundedBox>
        <LabelSprite text="ADD: x+y=1" position={[-0.3, -0.22, 0.12]} bgColor="#065f46" borderColor="#6ee7b7" scale={[0.56, 0.14, 1]} />
        <LabelSprite text="SUB: -x+y=5" position={[0.3, -0.22, 0.12]} bgColor="#92400e" borderColor="#fde047" scale={[0.58, 0.14, 1]} />
        <LabelSprite text="Sum ÷32, Diff ÷2 ⇒ (-2, 3)" position={[0, -0.58, 0.12]} bgColor="#1e293b" scale={[0.96, 0.15, 1]} />
      </group>
    </>
  );
}

function SubstitutionFlowView() {
  // Textbook p.2 Method II: Follow Line II (y = 2 - 3x) in 3D until error height |5x - 3(2-3x) - 8| drops to 0 at (1, -1)!
  const s = 0.44;
  const xZero = 0.65;
  const yZero = 0.0;
  const toFloor = (mx: number, my: number, h = 0): [number, number, number] => [
    (mx - xZero) * s,
    0.12 + h,
    -(my - yZero) * s,
  ];

  const l1 = clipLine(5, -3, 8, -0.5, 1.9, -2.5, 2.5);
  const l2 = clipLine(3, 1, 2, -0.5, 1.9, -2.5, 2.5);

  const errorPts: [number, number, number][] = [];
  const sampleXs = [-0.2, 0.0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.45];
  for (const xv of sampleXs) {
    const yv = 2 - 3 * xv;
    const err = Math.abs(14 * xv - 14);
    const h = Math.min(1.28, err * 0.085);
    errorPts.push(toFloor(xv, yv, h));
  }

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 7, 4]} intensity={1.05} />
      <Grid
        position={[0, 0.06, 0]}
        args={[7, 7]}
        cellSize={s}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      {/* Horizontal 3D XY Plane */}
      <group>
        <mesh position={[0.1, 0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.5, 2.4]} />
          <meshStandardMaterial color="#0f172a" opacity={0.85} transparent />
        </mesh>

        {/* Axes on the table */}
        <Line points={[toFloor(-0.6, 0, 0.01), toFloor(2.1, 0, 0.01)]} color="#94a3b8" lineWidth={1.6} />
        <Line points={[toFloor(0, -2.5, 0.01), toFloor(0, 2.5, 0.01)]} color="#94a3b8" lineWidth={1.6} />

        {/* Line I (flat Sky Blue) & Line II (flat Emerald) */}
        {l1 && (
          <Line
            points={[toFloor(l1[0][0], l1[0][1], 0.02), toFloor(l1[1][0], l1[1][1], 0.02)]}
            color="#38bdf8"
            lineWidth={3.6}
          />
        )}
        {l2 && (
          <Line
            points={[toFloor(l2[0][0], l2[0][1], 0.025), toFloor(l2[1][0], l2[1][1], 0.025)]}
            color="#34d399"
            lineWidth={3.8}
          />
        )}

        {/* 3D Substitution Error Curtain along y = 2 - 3x */}
        <Line points={errorPts} color="#f59e0b" lineWidth={4} />
        {[-0.1, 0.0, 0.5, 1.0, 1.4].map((xv) => {
          const yv = 2 - 3 * xv;
          const err = Math.abs(14 * xv - 14);
          const h = Math.min(1.28, err * 0.085);
          const isZero = Math.abs(xv - 1) < 1e-4;
          return (
            <group key={xv}>
              <Line
                points={[toFloor(xv, yv, 0.02), toFloor(xv, yv, h)]}
                color={isZero ? "#fde047" : "#fb7185"}
                lineWidth={isZero ? 3.5 : 2.2}
              />
              <mesh position={toFloor(xv, yv, h)}>
                <sphereGeometry args={[isZero ? 0.072 : 0.042, 18, 18]} />
                <meshStandardMaterial
                  color={isZero ? "#facc15" : "#fb7185"}
                  emissive={isZero ? "#ca8a04" : "#be123c"}
                  emissiveIntensity={0.5}
                />
              </mesh>
            </group>
          );
        })}

        <LabelSprite
          text="Substitute y = 2 − 3x"
          position={toFloor(-0.05, 1.75, 1.08)}
          bgColor="#047857"
          borderColor="#6ee7b7"
          scale={[0.82, 0.15, 1]}
        />
        <LabelSprite
          text="Error |14x−14| drops to 0!"
          position={toFloor(0.5, 0.5, 0.84)}
          bgColor="#9f1239"
          borderColor="#fda4af"
          scale={[0.96, 0.16, 1]}
        />
        <LabelSprite
          text="ZERO GAP: (1, -1)"
          position={toFloor(1.15, -1.0, 0.25)}
          bgColor="#854d0e"
          borderColor="#fde047"
          scale={[0.72, 0.16, 1]}
        />
        <LabelSprite
          text="5x − 3y = 8"
          position={toFloor(1.65, 0.5, 0.16)}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[0.56, 0.14, 1]}
        />
      </group>
    </>
  );
}

function LinearTestView() {
  // Textbook p.1 Table: 4 Mini 3D Coordinate Exhibit Pedestals showing real curve geometry!
  // 1) √2x - √5y = 16 -> Straight line (Valid Linear ✓)
  // 2) 3x² - 7y = 13 -> Bent Parabola (Degree 2 ✗)
  // 3) 4xy - 5y = 8  -> Split Hyperbola (Degree 2 xy ✗)
  // 4) 0x + 6y - 3 = 0 -> Horizontal Single-Variable Rail (a=0 ✗)
  const cards = useMemo(() => {
    const s = 0.28;
    const mkLine = (fn: (x: number) => number, xs: number[]): [number, number, number][] =>
      xs.map((x) => [x * s, fn(x) * s, 0.045]);

    const parabolaPts = mkLine((x) => 0.85 * x * x - 0.55, [-1.05, -0.8, -0.55, -0.3, 0, 0.3, 0.55, 0.8, 1.05]);
    const hypLeft = mkLine((x) => 0.35 / x, [-1.1, -0.8, -0.55, -0.35]);
    const hypRight = mkLine((x) => 0.35 / x, [0.35, 0.55, 0.8, 1.1]);
    const linearPts: [number, number, number][] = [
      [-1.05 * s, -0.85 * s, 0.045],
      [1.05 * s, 0.85 * s, 0.045],
    ];
    const flatPts: [number, number, number][] = [
      [-1.1 * s, 0.45 * s, 0.045],
      [1.1 * s, 0.45 * s, 0.045],
    ];

    return { linearPts, parabolaPts, hypLeft, hypRight, flatPts };
  }, []);

  const pedestals = [
    {
      x: -1.44,
      rotY: 0.14,
      ringCol: "#10b981",
      title: "√2x−√5y=16 ✓",
      sub: "Straight Line (deg=1)",
      bg: "#065f46",
      border: "#6ee7b7",
      type: "linear" as const,
    },
    {
      x: -0.48,
      rotY: 0.05,
      ringCol: "#f43f5e",
      title: "3x²−7y=13 ✗",
      sub: "Curved Parabola (deg=2)",
      bg: "#9f1239",
      border: "#fda4af",
      type: "parabola" as const,
    },
    {
      x: 0.48,
      rotY: -0.05,
      ringCol: "#f43f5e",
      title: "4/x+5/y=4 ✗",
      sub: "Hyperbola Split (xy)",
      bg: "#9f1239",
      border: "#fda4af",
      type: "hyperbola" as const,
    },
    {
      x: 1.44,
      rotY: -0.14,
      ringCol: "#f59e0b",
      title: "0x+6y−3=0 ✗",
      sub: "Flat a=0 (1 variable)",
      bg: "#92400e",
      border: "#fcd34d",
      type: "flat" as const,
    },
  ];

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, 0.0, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      {pedestals.map((p) => (
        <group key={p.title} position={[p.x, 0.96, 0]} rotation={[0, p.rotY, 0]}>
          {/* Mini 3D Coordinate Frame */}
          <RoundedBox args={[0.78, 0.78, 0.06]} radius={0.03} position={[0, 0, -0.03]}>
            <meshStandardMaterial color="#0f172a" roughness={0.6} />
          </RoundedBox>
          <Line points={[[-0.33, 0, 0.01], [0.33, 0, 0.01]]} color="#475569" lineWidth={1.3} />
          <Line points={[[0, -0.33, 0.01], [0, 0.33, 0.01]]} color="#475569" lineWidth={1.3} />

          {/* Plotted Curve */}
          {p.type === "linear" && (
            <Line points={cards.linearPts} color="#34d399" lineWidth={4.2} />
          )}
          {p.type === "parabola" && (
            <Line points={cards.parabolaPts} color="#fb7185" lineWidth={4.2} />
          )}
          {p.type === "hyperbola" && (
            <>
              <Line points={cards.hypLeft} color="#fb7185" lineWidth={4} />
              <Line points={cards.hypRight} color="#fb7185" lineWidth={4} />
              <Line
                points={[[0, -0.32, 0.02], [0, 0.32, 0.02]]}
                color="#facc15"
                lineWidth={1.5}
                dashed
                dashSize={0.03}
                gapSize={0.025}
              />
            </>
          )}
          {p.type === "flat" && (
            <Line points={cards.flatPts} color="#fbbf24" lineWidth={4.2} />
          )}

          {/* Cylindrical Pedestal Stand */}
          <mesh position={[0, -0.58, 0]}>
            <cylinderGeometry args={[0.26, 0.3, 0.08, 24]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, -0.53, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.23, 0.28, 28]} />
            <meshStandardMaterial color={p.ringCol} emissive={p.ringCol} emissiveIntensity={0.45} />
          </mesh>

          <LabelSprite
            text={p.title}
            position={[0, 0.56, 0.08]}
            bgColor={p.bg}
            borderColor={p.border}
            scale={[0.76, 0.16, 1]}
          />
          <LabelSprite
            text={p.sub}
            position={[0, -0.78, 0.08]}
            bgColor="#0f172a"
            borderColor={p.border}
            scale={[0.78, 0.14, 1]}
          />
        </group>
      ))}
    </>
  );
}

function EliminationScene({
  mode,
  scaleK,
  interactionMode,
  controlsRef,
}: AlgEliminationStageProps & {
  interactionMode: StageInteractionMode;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { size, invalidate } = useThree();
  const rawAspect = size.width / Math.max(1, size.height);
  const distScale =
    rawAspect < 0.92 ? Number((0.96 / Math.max(0.4, rawAspect)).toFixed(2)) : 1;

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;

    if (mode === "substitution-flow") {
      cam.position.set(1.8 * distScale, 2.15 * distScale, 2.85 * distScale);
      controls.target.set(0.1, 0.5, 0.05);
    } else if (mode === "linear-test") {
      cam.position.set(0, 1.02, 4.45 * distScale);
      controls.target.set(0, 0.9, 0);
    } else {
      cam.position.set(0, 1.04, 4.35 * distScale);
      controls.target.set(0, 0.88, 0);
    }
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, distScale, controlsRef, invalidate]);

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
      <StageOrbitControls
        ref={controlsRef}
        interactionMode={interactionMode}
        minDistance={0.45}
        maxDistance={12}
        maxPolarAngle={Math.PI * 0.54}
      />
    </>
  );
}

export function AlgEliminationStage(props: AlgEliminationStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [interactionMode, setInteractionMode] =
    useState<StageInteractionMode>("rotate");

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  return (
    <>
      {expanded && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs"
          onClick={() => setExpanded(false)}
          aria-hidden="true"
        />
      )}
      <div
        className={`overflow-hidden border border-indigo-200/80 bg-gradient-to-b from-slate-900 via-blue-950/65 to-slate-900 shadow-inner transition-all duration-200 ${
          expanded
            ? "fixed inset-2 sm:inset-5 z-[60] h-auto rounded-3xl shadow-2xl"
            : "relative w-full h-[350px] sm:h-[440px] rounded-2xl"
        }`}
      >
        <Canvas
          frameloop="demand"
          dpr={[1, 2]}
          camera={{ position: [0, 1.04, 4.35], fov: 44 }}
        >
          <EliminationScene
            {...props}
            interactionMode={interactionMode}
            controlsRef={controlsRef}
          />
        </Canvas>

        {/* Top-Left HUD */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-156px)] sm:max-w-[calc(100%-220px)] rounded-xl bg-slate-950/80 px-2.5 py-1 text-[10px] sm:text-[11px] text-white backdrop-blur-sm">
          <div className="truncate font-bold text-blue-300">
            {props.mode === "swapped-trick"
              ? "Ex. 3: Tight 7° Swapped Lines → 90° Orthogonal Cross (-2, 3)"
              : props.mode === "substitution-flow"
                ? "Method II: Error Curtain Along y = 2 − 3x Drops to 0 at (1, -1)"
                : props.mode === "linear-test"
                  ? "Page 1 Exhibits: Linear Straight Line vs Parabola / Hyperbola / Flat"
                  : `Line Pencil + Zero-Pair Seesaw (k = ${props.scaleK}${
                      props.scaleK === 3 ? " → Vertical x=1!" : ""
                    })`}
          </div>
        </div>

        {/* Top-Right Controls: Move/Pan toggle + Fullscreen Expand + Reset */}
        <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setInteractionMode((m) => (m === "rotate" ? "pan" : "rotate"))
            }
            aria-label={
              interactionMode === "pan"
                ? "Switch drag to rotate mode"
                : "Switch drag to move and pan mode"
            }
            aria-pressed={interactionMode === "pan"}
            title={
              interactionMode === "pan"
                ? "Move/Pan active (Drag anywhere to scroll)"
                : "Click to Move/Pan around with drag (or double-click any spot to center)"
            }
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-xs transition cursor-pointer ${
              interactionMode === "pan"
                ? "bg-indigo-600 text-white ring-2 ring-indigo-300"
                : "bg-white/95 text-slate-800 hover:bg-white"
            }`}
          >
            <Hand className="h-3 w-3" />
            <span className="hidden sm:inline">
              {interactionMode === "pan"
                ? t({ mr: "सरकवा ✓", semi: "Move ✓", en: "Move ✓" })
                : t({ mr: "सरकवा", semi: "Move", en: "Move" })}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? "Shrink 3D canvas" : "Expand 3D canvas"}
            className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-800 shadow-xs hover:bg-white cursor-pointer"
          >
            {expanded ? (
              <Minimize2 className="h-3 w-3" />
            ) : (
              <Maximize2 className="h-3 w-3" />
            )}
            <span className="hidden sm:inline">
              {expanded
                ? t({ mr: "लहान करा", semi: "Exit Full", en: "Exit Full" })
                : t({ mr: "मोठी स्क्रीन", semi: "Full View", en: "Full View" })}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              controlsRef.current?.reset();
              setInteractionMode("rotate");
            }}
            aria-label="Reset 3D view"
            className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-800 shadow-xs hover:bg-white cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            {t({ mr: "रीसेट", semi: "Reset", en: "Reset" })}
          </button>
        </div>
      </div>
    </>
  );
}
