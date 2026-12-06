"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg1M2Mode } from "@/data/chapters/linear-graphical";

export interface AlgGraphStageProps {
  mode: Alg1M2Mode;
  probeX: number; // -1..5 integer scanner for graphical intersection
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
    const cw = Math.max(120, Math.round(ch * (sw / Math.max(0.08, sh))));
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

function XYGraphBoard({
  originX,
  originY,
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
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xZeroMath: number;
  yZeroMath: number;
  scale: number;
}) {
  const width = (xMax - xMin) * scale;
  const height = (yMax - yMin) * scale;
  const toW = (mx: number, my: number, z = 0): [number, number, number] => [
    originX + (mx - xZeroMath) * scale,
    originY + (my - yZeroMath) * scale,
    z,
  ];

  const xTicks: number[] = [];
  for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) xTicks.push(gx);
  const yTicks: number[] = [];
  for (let gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) yTicks.push(gy);

  return (
    <group>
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

      {xTicks.map((gx) => (
        <Line
          key={`gx-${gx}`}
          points={[toW(gx, yMin, -0.005), toW(gx, yMax, -0.005)]}
          color={gx === 0 ? "#e2e8f0" : "#334155"}
          lineWidth={gx === 0 ? 2.4 : 0.9}
        />
      ))}
      {yTicks.map((gy) => (
        <Line
          key={`gy-${gy}`}
          points={[toW(xMin, gy, -0.005), toW(xMax, gy, -0.005)]}
          color={gy === 0 ? "#e2e8f0" : "#334155"}
          lineWidth={gy === 0 ? 2.4 : 0.9}
        />
      ))}

      <LabelSprite
        text="X"
        position={toW(xMax + 0.25, 0, 0.05)}
        bgColor="#1e293b"
        borderColor="#94a3b8"
        scale={[0.17, 0.14, 1]}
      />
      <LabelSprite
        text="Y"
        position={toW(0, yMax + 0.28, 0.05)}
        bgColor="#1e293b"
        borderColor="#94a3b8"
        scale={[0.17, 0.14, 1]}
      />
    </group>
  );
}

function IntersectSolveView({ probeX }: { probeX: number }) {
  // Textbook p. 7 Ex.: x + y = 4 & 2x - y = 2 -> meet at (2, 2)
  const cx = -0.62;
  const cy = 0.94;
  const s = 0.195;
  const xMin = -2;
  const xMax = 6;
  const yMin = -4.5;
  const yMax = 5.5;
  const xMid = 2;
  const yMid = 0.5;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    cx + (mx - xMid) * s,
    cy + (my - yMid) * s,
    z,
  ];

  const l1 = clipLine(1, 1, 4, xMin, xMax, yMin, yMax);
  const l2 = clipLine(2, -1, 2, xMin, xMax, yMin, yMax);

  const l1Pts: [number, number][] = [
    [-1, 5],
    [1, 3],
    [4, 0],
    [6, -2],
  ];
  const l2Pts: [number, number][] = [
    [-1, -4],
    [0, -2],
    [1, 0],
    [3, 4],
  ];

  const y1Val = 4 - probeX;
  const y2Val = 2 * probeX - 2;
  const matched = probeX === 2;
  const clampedY1 = Math.max(yMin, Math.min(yMax, y1Val));
  const clampedY2 = Math.max(yMin, Math.min(yMax, y2Val));
  const solW = toW(2, 2, 0.09);

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, -0.08, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      {/* LEFT: Full p.7 XY Graph with 4 Ordered Pairs per Equation */}
      <group>
        <XYGraphBoard
          originX={cx}
          originY={cy}
          xMin={xMin}
          xMax={xMax}
          yMin={yMin}
          yMax={yMax}
          xZeroMath={xMid}
          yZeroMath={yMid}
          scale={s}
        />

        {l1 && (
          <Line
            points={[toW(l1[0][0], l1[0][1], 0.03), toW(l1[1][0], l1[1][1], 0.03)]}
            color="#38bdf8"
            lineWidth={3.4}
          />
        )}
        {l2 && (
          <Line
            points={[toW(l2[0][0], l2[0][1], 0.045), toW(l2[1][0], l2[1][1], 0.045)]}
            color="#34d399"
            lineWidth={3.4}
          />
        )}

        {/* 4 ordered pairs for x + y = 4 */}
        {l1Pts.map(([px, py]) => (
          <mesh key={`l1-${px}`} position={toW(px, py, 0.06)}>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.45} />
          </mesh>
        ))}

        {/* 4 ordered pairs for 2x - y = 2 */}
        {l2Pts.map(([px, py]) => (
          <mesh key={`l2-${px}`} position={toW(px, py, 0.06)}>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.45} />
          </mesh>
        ))}

        {/* Vertical Scanner Line at x = probeX */}
        <Line
          points={[toW(probeX, yMin, 0.07), toW(probeX, yMax, 0.07)]}
          color={matched ? "#fde047" : "#fb923c"}
          lineWidth={matched ? 3.2 : 2.0}
          dashed
          dashSize={0.06}
          gapSize={0.04}
        />
        <mesh position={toW(probeX, clampedY1, 0.09)}>
          <sphereGeometry args={[0.052, 18, 18]} />
          <meshStandardMaterial color={matched ? "#facc15" : "#7dd3fc"} />
        </mesh>
        <mesh position={toW(probeX, clampedY2, 0.095)}>
          <sphereGeometry args={[0.052, 18, 18]} />
          <meshStandardMaterial color={matched ? "#facc15" : "#6ee7b7"} />
        </mesh>

        {/* Glowing Intersection Beacon (2, 2) */}
        <mesh position={solW}>
          <sphereGeometry args={[0.065, 24, 24]} />
          <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.7} />
        </mesh>
        {matched && (
          <mesh position={solW}>
            <torusGeometry args={[0.115, 0.014, 12, 32]} />
            <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.85} />
          </mesh>
        )}

        <LabelSprite
          text="x + y = 4"
          position={[cx - 0.52, cy + 1.08, 0.1]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[0.62, 0.16, 1]}
        />
        <LabelSprite
          text="2x − y = 2"
          position={[cx + 0.42, cy + 1.08, 0.1]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          scale={[0.64, 0.16, 1]}
        />
        <LabelSprite
          text="(2, 2)"
          position={[solW[0] + 0.25, solW[1] + 0.04, 0.12]}
          bgColor="#854d0e"
          borderColor="#fde047"
          scale={[0.38, 0.15, 1]}
        />
      </group>

      {/* RIGHT: Live Probe Table Comparator Card */}
      <group position={[0.92, 0.94, 0.08]}>
        <RoundedBox args={[1.18, 1.48, 0.08]} radius={0.04} position={[0, 0, -0.04]}>
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </RoundedBox>
        <LabelSprite
          text={`Scan x = ${probeX}`}
          position={[0, 0.54, 0.08]}
          bgColor="#1e293b"
          borderColor="#94a3b8"
          scale={[0.74, 0.17, 1]}
        />

        {/* Bar comparison height */}
        <RoundedBox args={[0.96, 0.24, 0.06]} radius={0.025} position={[0, 0.24, 0.02]}>
          <meshStandardMaterial color="#0284c7" />
        </RoundedBox>
        <LabelSprite
          text={`Line I: y₁ = 4−(${probeX}) = ${y1Val}`}
          position={[0, 0.24, 0.09]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[0.96, 0.16, 1]}
        />

        <RoundedBox args={[0.96, 0.24, 0.06]} radius={0.025} position={[0, -0.06, 0.02]}>
          <meshStandardMaterial color="#059669" />
        </RoundedBox>
        <LabelSprite
          text={`Line II: y₂ = 2(${probeX})−2 = ${y2Val}`}
          position={[0, -0.06, 0.09]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          scale={[0.96, 0.16, 1]}
        />

        <LabelSprite
          text={matched ? "MATCH! Soln (2, 2)" : `Gap |y₁−y₂| = ${Math.abs(y1Val - y2Val)}`}
          position={[0, -0.44, 0.09]}
          bgColor={matched ? "#a16207" : "#9f1239"}
          borderColor={matched ? "#fef08a" : "#fda4af"}
          scale={[0.98, 0.18, 1]}
        />
      </group>
    </>
  );
}

function AxesParallelView() {
  // Textbook p. 6: y = 2 (0x + y = 2, || X-axis) & x = 2 (x + 0y = 2, || Y-axis) meeting at (2, 2)
  const cx = -0.58;
  const cy = 0.92;
  const s = 0.21;
  const xMin = -4;
  const xMax = 5;
  const yMin = -4;
  const yMax = 4;
  const xMid = 0.5;
  const yMid = 0;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    cx + (mx - xMid) * s,
    cy + (my - yMid) * s,
    z,
  ];

  const interW = toW(2, 2, 0.09);

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, -0.06, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      <group>
        <XYGraphBoard
          originX={cx}
          originY={cy}
          xMin={xMin}
          xMax={xMax}
          yMin={yMin}
          yMax={yMax}
          xZeroMath={xMid}
          yZeroMath={yMid}
          scale={s}
        />

        {/* Line y = 2 (Parallel to X-axis) */}
        <Line
          points={[toW(xMin, 2, 0.04), toW(xMax, 2, 0.04)]}
          color="#34d399"
          lineWidth={4.2}
        />
        {[-3, 1, 4].map((px) => (
          <mesh key={`hx-${px}`} position={toW(px, 2, 0.06)}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#34d399" />
          </mesh>
        ))}

        {/* Line x = 2 (Parallel to Y-axis) */}
        <Line
          points={[toW(2, yMin, 0.05), toW(2, yMax, 0.05)]}
          color="#facc15"
          lineWidth={4.2}
        />
        {[-3, 1, 3].map((py) => (
          <mesh key={`vy-${py}`} position={toW(2, py, 0.065)}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#facc15" />
          </mesh>
        ))}

        {/* 90-degree square corner at (2, 2) */}
        <Line
          points={[
            toW(2 - 0.55, 2, 0.075),
            toW(2 - 0.55, 2 - 0.55, 0.075),
            toW(2, 2 - 0.55, 0.075),
          ]}
          color="#ffffff"
          lineWidth={2.4}
        />
        <mesh position={interW}>
          <sphereGeometry args={[0.068, 22, 22]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.7} />
        </mesh>

        <LabelSprite
          text="y = 2 (∥ X-axis)"
          position={toW(-1.8, 2.75, 0.1)}
          bgColor="#047857"
          borderColor="#6ee7b7"
          scale={[0.84, 0.16, 1]}
        />
        <LabelSprite
          text="x = 2 (∥ Y-axis)"
          position={toW(3.4, -2.5, 0.1)}
          bgColor="#a16207"
          borderColor="#fde047"
          scale={[0.84, 0.16, 1]}
        />
        <LabelSprite
          text="(2, 2) 90°"
          position={[interW[0] + 0.3, interW[1] + 0.24, 0.12]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[0.5, 0.16, 1]}
        />
      </group>

      {/* Right Explanatory Cards */}
      <group position={[1.0, 0.92, 0.08]}>
        <RoundedBox args={[1.05, 0.36, 0.08]} radius={0.03} position={[0, 0.34, 0]}>
          <meshStandardMaterial color="#065f46" />
        </RoundedBox>
        <LabelSprite
          text="0x + y = 2 ⇒ y fixed at 2"
          position={[0, 0.34, 0.09]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          scale={[0.96, 0.17, 1]}
        />

        <RoundedBox args={[1.05, 0.36, 0.08]} radius={0.03} position={[0, -0.22, 0]}>
          <meshStandardMaterial color="#92400e" />
        </RoundedBox>
        <LabelSprite
          text="x + 0y = 2 ⇒ x fixed at 2"
          position={[0, -0.22, 0.09]}
          bgColor="#a16207"
          borderColor="#fde047"
          scale={[0.96, 0.17, 1]}
        />
      </group>
    </>
  );
}

function CoincidentParallelView() {
  // Left Board (p.9): Coincident x+2y=4 & 3x+6y=12 | Right Board (p.10): Parallel x-2y=4 & 2x-4y=12
  const s = 0.17;

  // Left board helpers (x ∈ [-4, 5], y ∈ [-2, 5])
  const lCx = -0.92;
  const lCy = 0.92;
  const toL = (mx: number, my: number, z = 0.03): [number, number, number] => [
    lCx + (mx - 0.5) * s,
    lCy + (my - 1.5) * s,
    z,
  ];
  const coincLine = clipLine(1, 2, 4, -4, 5, -2, 5);

  // Right board helpers (x ∈ [-1, 7], y ∈ [-4, 3])
  const rCx = 0.92;
  const rCy = 0.92;
  const toR = (mx: number, my: number, z = 0.03): [number, number, number] => [
    rCx + (mx - 3) * s,
    rCy + (my + 0.5) * s,
    z,
  ];
  const par1 = clipLine(1, -2, 4, -1, 7, -4, 3);
  const par2 = clipLine(2, -4, 12, -1, 7, -4, 3);

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, -0.06, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      {/* LEFT BOARD: Coincident Single Line (p. 9) */}
      <group>
        <XYGraphBoard
          originX={lCx}
          originY={lCy}
          xMin={-4}
          xMax={5}
          yMin={-2}
          yMax={5}
          xZeroMath={0.5}
          yZeroMath={1.5}
          scale={s}
        />
        {coincLine && (
          <>
            <Line
              points={[toL(coincLine[0][0], coincLine[0][1], 0.03), toL(coincLine[1][0], coincLine[1][1], 0.03)]}
              color="#38bdf8"
              lineWidth={5.2}
            />
            <Line
              points={[toL(coincLine[0][0], coincLine[0][1], 0.065), toL(coincLine[1][0], coincLine[1][1], 0.065)]}
              color="#facc15"
              lineWidth={3.0}
              dashed
              dashSize={0.07}
              gapSize={0.05}
            />
          </>
        )}
        {[
          [-2, 3],
          [0, 2],
          [2, 1],
          [4, 0],
        ].map(([px, py]) => (
          <mesh key={`c-${px}`} position={toL(px, py, 0.08)}>
            <sphereGeometry args={[0.038, 14, 14]} />
            <meshStandardMaterial color="#fde047" />
          </mesh>
        ))}

        <LabelSprite
          text="Coincident (p.9): Same Line!"
          position={[lCx, lCy + 0.88, 0.1]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[1.05, 0.16, 1]}
        />
        <LabelSprite
          text="1/3 = 2/6 = 4/12 (∞ Sols)"
          position={[lCx, lCy - 0.88, 0.1]}
          bgColor="#854d0e"
          borderColor="#fde047"
          scale={[1.02, 0.16, 1]}
        />
      </group>

      {/* RIGHT BOARD: Parallel Lines Never Meet (p. 10) */}
      <group>
        <XYGraphBoard
          originX={rCx}
          originY={rCy}
          xMin={-1}
          xMax={7}
          yMin={-4}
          yMax={3}
          xZeroMath={3}
          yZeroMath={-0.5}
          scale={s}
        />
        {par1 && (
          <Line
            points={[toR(par1[0][0], par1[0][1], 0.04), toR(par1[1][0], par1[1][1], 0.04)]}
            color="#34d399"
            lineWidth={3.8}
          />
        )}
        {par2 && (
          <Line
            points={[toR(par2[0][0], par2[0][1], 0.04), toR(par2[1][0], par2[1][1], 0.04)]}
            color="#fb7185"
            lineWidth={3.8}
          />
        )}
        {/* Vertical separation markers showing never meeting */}
        {[2, 4].map((px) => (
          <Line
            key={`gap-${px}`}
            points={[toR(px, (px - 4) / 2, 0.055), toR(px, (2 * px - 12) / 4, 0.055)]}
            color="#fde047"
            lineWidth={2}
            dashed
            dashSize={0.03}
            gapSize={0.025}
          />
        ))}

        <LabelSprite
          text="Parallel (p.10): Never Meet!"
          position={[rCx, rCy + 0.88, 0.1]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          scale={[1.05, 0.16, 1]}
        />
        <LabelSprite
          text="1/2 = -2/-4 ≠ 4/12 (0 Sols)"
          position={[rCx, rCy - 0.88, 0.1]}
          bgColor="#0f172a"
          borderColor="#fda4af"
          scale={[1.05, 0.16, 1]}
        />
      </group>
    </>
  );
}

function FourPointsRuleView() {
  // Textbook p. 5-6: 2x - y = 4 -> 4 collinear points (-1,-6), (0,-4), (2,0), (3,2) + 1 wrong point (1, 0.5) exposed immediately!
  const cx = -0.58;
  const cy = 0.94;
  const s = 0.18;
  const xMin = -2;
  const xMax = 4;
  const yMin = -7;
  const yMax = 3;
  const xMid = 1;
  const yMid = -2;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    cx + (mx - xMid) * s,
    cy + (my - yMid) * s,
    z,
  ];

  const mainLine = clipLine(2, -1, 4, xMin, xMax, yMin, yMax);
  const validPts: [number, number][] = [
    [-1, -6],
    [0, -4],
    [2, 0],
    [3, 2],
  ];

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, -0.06, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      <group>
        <XYGraphBoard
          originX={cx}
          originY={cy}
          xMin={xMin}
          xMax={xMax}
          yMin={yMin}
          yMax={yMax}
          xZeroMath={xMid}
          yZeroMath={yMid}
          scale={s}
        />

        {mainLine && (
          <Line
            points={[toW(mainLine[0][0], mainLine[0][1], 0.04), toW(mainLine[1][0], mainLine[1][1], 0.04)]}
            color="#34d399"
            lineWidth={3.8}
          />
        )}

        {/* 4 Valid Collinear Green Points */}
        {validPts.map(([px, py]) => (
          <mesh key={`v-${px}`} position={toW(px, py, 0.07)}>
            <sphereGeometry args={[0.048, 18, 18]} />
            <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.5} />
          </mesh>
        ))}

        {/* Outlier Mistake Point at (1, 0.5) vs true (1, -2) */}
        <mesh position={toW(1, 0.5, 0.08)}>
          <sphereGeometry args={[0.056, 18, 18]} />
          <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={0.7} />
        </mesh>
        <Line
          points={[toW(1, 0.5, 0.06), toW(1, -2, 0.06)]}
          color="#fb7185"
          lineWidth={2.5}
          dashed
          dashSize={0.05}
          gapSize={0.03}
        />

        <LabelSprite
          text="4 Collinear Check Points"
          position={[cx, cy + 1.12, 0.1]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          scale={[1.0, 0.16, 1]}
        />
        <LabelSprite
          text="Wrong Pt! Caught"
          position={toW(1, 1.55, 0.12)}
          bgColor="#9f1239"
          borderColor="#fda4af"
          scale={[0.7, 0.15, 1]}
        />
      </group>

      {/* RIGHT: Integer vs Fraction Tip Card (p. 6 & p. 8 Let's think) */}
      <group position={[0.92, 0.94, 0.08]}>
        <RoundedBox args={[1.18, 0.36, 0.08]} radius={0.03} position={[0, 0.38, 0]}>
          <meshStandardMaterial color="#065f46" />
        </RoundedBox>
        <LabelSprite
          text="Why 4 Points? 3 confirm!"
          position={[0, 0.38, 0.09]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          scale={[1.08, 0.16, 1]}
        />

        <RoundedBox args={[1.18, 0.36, 0.08]} radius={0.03} position={[0, -0.04, 0]}>
          <meshStandardMaterial color="#1d4ed8" />
        </RoundedBox>
        <LabelSprite
          text="Pick Integers (2,3),(5,8) ✓"
          position={[0, -0.04, 0.09]}
          bgColor="#1e40af"
          borderColor="#93c5fd"
          scale={[1.08, 0.16, 1]}
        />

        <RoundedBox args={[1.18, 0.36, 0.08]} radius={0.03} position={[0, -0.46, 0]}>
          <meshStandardMaterial color="#9f1239" />
        </RoundedBox>
        <LabelSprite
          text="Avoid (1/5, 0), (1, 4/3) ✗"
          position={[0, -0.46, 0.09]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          scale={[1.08, 0.16, 1]}
        />
      </group>
    </>
  );
}

function GraphScene({
  mode,
  probeX,
  controlsRef,
}: AlgGraphStageProps & {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;
    cam.position.set(0, 1.04, 4.35);
    controls.target.set(0, 0.9, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate]);

  useEffect(() => {
    invalidate();
  }, [probeX, invalidate]);

  return (
    <>
      {mode === "axes-parallel" ? (
        <AxesParallelView />
      ) : mode === "coincident-parallel" ? (
        <CoincidentParallelView />
      ) : mode === "four-points-rule" ? (
        <FourPointsRuleView />
      ) : (
        <IntersectSolveView probeX={probeX} />
      )}
      <StageOrbitControls
        ref={controlsRef}
        minDistance={0.45}
        maxDistance={12}
        maxPolarAngle={Math.PI * 0.54}
      />
    </>
  );
}

export function AlgGraphStage(props: AlgGraphStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const hudTitle =
    props.mode === "axes-parallel"
      ? "Page 6: y = 2 (∥ X-axis) & x = 2 (∥ Y-axis) Cross at (2, 2)"
      : props.mode === "coincident-parallel"
        ? "Pages 9–10: Coincident Same Line (∞) vs Parallel Tracks (No Sol)"
        : props.mode === "four-points-rule"
          ? "Page 6 & 8: Why 4 Integer Collinear Points Expose Outliers"
          : `Graphical Intersection: Scan x = ${props.probeX}${
              props.probeX === 2 ? " → Exact Meet (2, 2)!" : ""
            }`;

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      inlineHeightClass="h-[340px] sm:h-[420px]"
      className="border-indigo-200/80 bg-gradient-to-b from-slate-900 via-blue-950/65 to-slate-900"
      hudTopLeft={
        <div className="rounded-xl bg-slate-950/80 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-blue-300 backdrop-blur-sm truncate">
          {hudTitle}
        </div>
      }
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.04, 4.35], fov: 44 }}
      >
        <GraphScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
