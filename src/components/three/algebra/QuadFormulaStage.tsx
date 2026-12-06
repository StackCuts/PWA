"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg2M3Mode } from "@/data/chapters/quadratic-m3";

export interface QuadFormulaStageProps {
  mode: Alg2M3Mode;
  fmA: number;   // 1..2 lead coeff
  fmB: number;   // -6..6 coeff b
  fmC: number;   // -4..4 const c
  lineK: number; // -2..4 for p.42 y = 2x + k vs y = x²
  discC: number; // 0..7 for y = x² - 4x + c (Δ = 16 - 4c)
  alpha: number; // -5..5 root alpha
  beta: number;  // -5..5 root beta
}

function usePillTexture(
  text: string,
  bgColor: string,
  borderColor: string,
  sw: number,
  sh: number,
  fontPx = 44
) {
  const texture = useMemo(() => {
    const ch = 128;
    const cw = Math.max(128, Math.round(ch * (sw / Math.max(0.08, sh))));
    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(6, 6, cw - 12, ch - 12, 24);
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = borderColor;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = `bold ${fontPx}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, cw / 2, ch / 2 + 1, cw - 28);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor, borderColor, sw, sh, fontPx]);

  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function FacePlate({
  text,
  position,
  rotation = [0, 0, 0],
  bgColor = "#0f172a",
  borderColor = "#e2e8f0",
  size = [0.76, 0.18],
  fontPx = 44,
}: {
  text: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  bgColor?: string;
  borderColor?: string;
  size?: [number, number];
  fontPx?: number;
}) {
  const tex = usePillTexture(text, bgColor, borderColor, size[0], size[1], fontPx);
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={tex} transparent side={THREE.DoubleSide} />
    </mesh>
  );
}

function StageBaseFloor() {
  return (
    <group position={[0, -0.02, 0]}>
      <RoundedBox args={[4.4, 0.08, 2.2]} radius={0.03} position={[0, -0.02, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.75} metalness={0.15} />
      </RoundedBox>
      <gridHelper args={[4.2, 14, "#6366f1", "#1e293b"]} position={[0, 0.025, 0]} />
    </group>
  );
}

function fmtSigned(n: number, suffix: string): string {
  if (n === 0) return "";
  return n > 0 ? ` + ${n}${suffix}` : ` − ${Math.abs(n)}${suffix}`;
}

function FormulaMachineView({
  fmA,
  fmB,
  fmC,
}: {
  fmA: number;
  fmB: number;
  fmC: number;
}) {
  const delta = fmB * fmB - 4 * fmA * fmC;
  const axisX = -fmB / (2 * fmA);
  const spread = delta >= 0 ? Math.sqrt(delta) / (2 * fmA) : 0;
  const r1 = axisX - spread;
  const r2 = axisX + spread;

  const bx = -0.62;
  const by = 0.96;
  const sx = 0.18;
  const sy = 0.072;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    bx + mx * sx,
    by + my * sy,
    z,
  ];

  const curvePts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -4.8; x <= 4.81; x += 0.12) {
      const y = fmA * x * x + fmB * x + fmC;
      if (y >= -8.0 && y <= 8.5) {
        arr.push([bx + x * sx, by + y * sy, 0.04]);
      }
    }
    return arr;
  }, [fmA, fmB, fmC, bx, by, sx, sy]);

  const eqLabel = `${fmA === 1 ? "" : fmA}x²${fmtSigned(fmB, "x")}${fmtSigned(fmC, "")} = 0`;
  const vertexY = fmA * axisX * axisX + fmB * axisX + fmC;

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`${eqLabel}   |   Axis: -b/(2a) = ${axisX.toFixed(1)}   |   Δ = ${delta}`}
        position={[0, 1.94, 0.02]}
        bgColor={delta >= 0 ? "#065f46" : "#881337"}
        borderColor={delta > 0 ? "#6ee7b7" : delta === 0 ? "#fde047" : "#fda4af"}
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: Live Parabola with Symmetry Axis -b/2a & Spread Arms ±√Δ/2a */}
      <group rotation={[-0.06, 0.08, 0]}>
        <RoundedBox args={[1.92, 1.48, 0.08]} radius={0.035} position={[bx, by, -0.045]}>
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </RoundedBox>
        <mesh position={[bx, by, -0.002]}>
          <planeGeometry args={[1.80, 1.36]} />
          <meshStandardMaterial color="#172554" opacity={0.68} transparent />
        </mesh>

        <Line points={[toW(-4.8, 0, 0.015), toW(4.8, 0, 0.015)]} color="#f8fafc" lineWidth={2.5} />
        <Line points={[toW(0, -8, 0.012), toW(0, 8.2, 0.012)]} color="#94a3b8" lineWidth={1.8} />

        {/* Dashed Symmetry Axis x = -b/(2a) */}
        {Math.abs(axisX) <= 4.6 && (
          <Line
            points={[toW(axisX, -7.8, 0.03), toW(axisX, 8.0, 0.03)]}
            color="#c4b5fd"
            lineWidth={2.2}
            dashed
            dashSize={0.05}
            gapSize={0.04}
          />
        )}

        {/* Vertex Dot */}
        {Math.abs(axisX) <= 4.6 && vertexY >= -7.8 && vertexY <= 8.0 && (
          <mesh position={toW(axisX, vertexY, 0.06)}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#a78bfa" />
          </mesh>
        )}

        {curvePts.length > 1 && (
          <Line
            points={curvePts}
            color={delta >= 0 ? "#38bdf8" : "#fb7185"}
            lineWidth={4.5}
          />
        )}

        {/* Golden Spread Arms ±√Δ/(2a) from Center Axis to Roots */}
        {delta > 0 && Math.abs(axisX) <= 4.6 && (
          <>
            <Line
              points={[toW(Math.max(-4.6, r1), 0, 0.055), toW(Math.min(4.6, r2), 0, 0.055)]}
              color="#fde047"
              lineWidth={4.2}
            />
            {[r1, r2].map(
              (rx, idx) =>
                Math.abs(rx) <= 4.7 && (
                  <mesh key={`fm-rt-${idx}`} position={toW(rx, 0, 0.075)}>
                    <sphereGeometry args={[0.058, 18, 18]} />
                    <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.65} />
                  </mesh>
                )
            )}
          </>
        )}

        {delta === 0 && Math.abs(axisX) <= 4.7 && (
          <mesh position={toW(axisX, 0, 0.08)}>
            <sphereGeometry args={[0.068, 18, 18]} />
            <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.75} />
          </mesh>
        )}
      </group>

      {/* RIGHT: Live Quadratic Formula Pedestal */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.28, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color="#1e1b4b" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`Center: -b/2a = ${axisX.toFixed(1)}`}
          position={[0, 0.36, 0.105]}
          bgColor="#0f172a"
          borderColor="#c4b5fd"
          size={[1.14, 0.20]}
          fontPx={40}
        />
        <FacePlate
          text={
            delta >= 0
              ? `Spread: ±√${delta} / ${2 * fmA} = ±${spread.toFixed(2)}`
              : `Δ = ${delta} < 0  (No √Δ!)`
          }
          position={[0, 0.04, 0.105]}
          bgColor={delta >= 0 ? "#854d0e" : "#9f1239"}
          borderColor={delta >= 0 ? "#fde047" : "#fda4af"}
          size={[1.14, 0.22]}
          fontPx={34}
        />
        <FacePlate
          text={
            delta > 0
              ? `Roots: ${r2.toFixed(2)}, ${r1.toFixed(2)} ✓`
              : delta === 0
                ? `Equal: x = ${axisX.toFixed(2)} ✓`
                : "Not Real Roots ✗"
          }
          position={[0, -0.32, 0.105]}
          bgColor={delta >= 0 ? "#047857" : "#881337"}
          borderColor={delta >= 0 ? "#6ee7b7" : "#fda4af"}
          size={[1.14, 0.22]}
          fontPx={36}
        />
      </group>
    </>
  );
}

function ParabolaLineView({ lineK }: { lineK: number }) {
  // Textbook p. 42: y = x² intersected by y = 2x + k (k=3 gives exact (-1, 1) and (3, 9))
  const disc4 = 1 + lineK; // from x² - 2x - k = 0 -> x = 1 ± √(1+k)
  const hasReal = disc4 >= 0;
  const r1 = hasReal ? 1 - Math.sqrt(disc4) : 0;
  const r2 = hasReal ? 1 + Math.sqrt(disc4) : 0;

  const bx = -0.62;
  const by = 0.96;
  const sx = 0.24;
  const sy = 0.092;
  const yZero = 4.2;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    bx + mx * sx,
    by + (my - yZero) * sy,
    z,
  ];

  const parabolaPts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -3.3; x <= 3.41; x += 0.12) {
      const y = x * x;
      if (y <= 10.6) {
        arr.push([bx + x * sx, by + (y - yZero) * sy, 0.04]);
      }
    }
    return arr;
  }, [bx, by, sx, sy, yZero]);

  const linePts = useMemo<[number, number, number][]>(() => {
    const xMin = Math.max(-3.25, (-2.7 - lineK) / 2);
    const xMax = Math.min(3.35, (10.5 - lineK) / 2);
    if (xMin >= xMax) return [];
    const yMin = 2 * xMin + lineK;
    const yMax = 2 * xMax + lineK;
    return [
      [bx + xMin * sx, by + (yMin - yZero) * sy, 0.045],
      [bx + xMax * sx, by + (yMax - yZero) * sy, 0.045],
    ];
  }, [lineK, bx, by, sx, sy, yZero]);

  const kLabel = lineK >= 0 ? `+ ${lineK}` : `− ${Math.abs(lineK)}`;

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`p.42 Graph: Parabola y = x²   ∩   Line y = 2x ${kLabel}`}
        position={[0, 1.94, 0.02]}
        bgColor={lineK === 3 ? "#065f46" : "#1e293b"}
        borderColor={lineK === 3 ? "#fde047" : "#7dd3fc"}
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: Dual Curve Intersection Board */}
      <group rotation={[-0.06, 0.08, 0]}>
        <RoundedBox args={[1.92, 1.50, 0.08]} radius={0.035} position={[bx, by, -0.045]}>
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </RoundedBox>
        <mesh position={[bx, by, -0.002]}>
          <planeGeometry args={[1.80, 1.38]} />
          <meshStandardMaterial color="#172554" opacity={0.68} transparent />
        </mesh>

        <Line points={[toW(-3.3, 0, 0.015), toW(3.4, 0, 0.015)]} color="#f8fafc" lineWidth={2.5} />
        <Line points={[toW(0, -2.8, 0.012), toW(0, 10.5, 0.012)]} color="#94a3b8" lineWidth={1.8} />
        <Line points={parabolaPts} color="#38bdf8" lineWidth={4.5} />
        {linePts.length > 1 && <Line points={linePts} color="#fde047" lineWidth={3.8} />}

        {/* Intersection Balls & Vertical Drop Lines to Roots on X-axis */}
        {hasReal &&
          (disc4 === 0 ? [r1] : [r1, r2]).map((rx, idx) => {
            const ry = rx * rx;
            if (ry > 10.5 || Math.abs(rx) > 3.4) return null;
            return (
              <group key={`pl-${idx}`}>
                <mesh position={toW(rx, ry, 0.08)}>
                  <sphereGeometry args={[0.062, 18, 18]} />
                  <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.7} />
                </mesh>
                <Line
                  points={[toW(rx, 0, 0.05), toW(rx, ry, 0.05)]}
                  color="#6ee7b7"
                  lineWidth={2}
                  dashed
                  dashSize={0.04}
                  gapSize={0.03}
                />
              </group>
            );
          })}
      </group>

      {/* RIGHT: Graphical Intersection Summary */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.28, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color={hasReal ? "#1e1b4b" : "#4c0519"} roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`x² = 2x ${kLabel}`}
          position={[0, 0.36, 0.105]}
          bgColor="#0f172a"
          borderColor="#fde047"
          size={[1.14, 0.20]}
          fontPx={42}
        />
        <FacePlate
          text={
            lineK === 3
              ? "Cuts at (-1, 1) & (3, 9)"
              : disc4 === 0
                ? "Tangent at (1, 1) ✓"
                : hasReal
                  ? `Cuts at x=${r1.toFixed(1)}, ${r2.toFixed(1)}`
                  : "Line Misses Parabola ✗"
          }
          position={[0, 0.04, 0.105]}
          bgColor={hasReal ? "#047857" : "#9f1239"}
          borderColor={hasReal ? "#6ee7b7" : "#fda4af"}
          size={[1.14, 0.21]}
          fontPx={36}
        />
        <FacePlate
          text={
            hasReal
              ? disc4 === 0
                ? "Equal Root: x = 1"
                : `Roots: ${r1.toFixed(1)}, ${r2.toFixed(1)} ✓`
              : "No Real Roots (Δ < 0)"
          }
          position={[0, -0.32, 0.105]}
          bgColor={lineK === 3 ? "#854d0e" : hasReal ? "#312e81" : "#881337"}
          borderColor={hasReal ? "#fde047" : "#fda4af"}
          size={[1.14, 0.22]}
          fontPx={36}
        />
      </group>
    </>
  );
}

function DiscriminantWaveView({ discC }: { discC: number }) {
  // Interactive parabola y = x² - 4x + c => Δ = 16 - 4c (>0 for c<4, =0 at c=4, <0 for c>4)
  const delta = 16 - 4 * discC;
  const bx = -0.80;
  const by = 0.96;
  const sx = 0.28;
  const sy = 0.09;
  const xZero = 2.0;
  const yZero = 1.6;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    bx + (mx - xZero) * sx,
    by + (my - yZero) * sy,
    z,
  ];

  const parabolaPts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -0.8; x <= 4.81; x += 0.12) {
      const y = x * x - 4 * x + discC;
      if (y >= -4.8 && y <= 8.2) {
        arr.push([bx + (x - xZero) * sx, by + (y - yZero) * sy, 0.04]);
      }
    }
    return arr;
  }, [discC, bx, by, sx, sy, xZero, yZero]);

  const color = delta > 0 ? "#10b981" : delta === 0 ? "#eab308" : "#f43f5e";
  const rHalf = delta > 0 ? Math.sqrt(delta) / 2 : 0;

  // 3D Δ Gauge Bar centered around y = 0.96 (Δ=0 ring)
  const barVal = Math.max(-0.52, Math.min(0.52, (delta / 16) * 0.52));

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`x² − 4x + ${discC} = 0   ⇒   Δ = 16 − 4(${discC}) = ${delta}`}
        position={[0, 1.94, 0.02]}
        bgColor={delta > 0 ? "#065f46" : delta === 0 ? "#854d0e" : "#881337"}
        borderColor={color}
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: Lifting / Dropping Parabola vs X-axis (y = 0) */}
      <group rotation={[-0.06, 0.08, 0]}>
        <RoundedBox args={[1.66, 1.48, 0.08]} radius={0.035} position={[bx, by, -0.045]}>
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </RoundedBox>
        <mesh position={[bx, by, -0.002]}>
          <planeGeometry args={[1.56, 1.36]} />
          <meshStandardMaterial color="#172554" opacity={0.68} transparent />
        </mesh>

        <Line points={[toW(-0.8, 0, 0.015), toW(4.8, 0, 0.015)]} color="#f8fafc" lineWidth={2.8} />
        <Line points={[toW(0, -4.6, 0.012), toW(0, 8.0, 0.012)]} color="#94a3b8" lineWidth={1.8} />
        <Line points={parabolaPts} color={color} lineWidth={4.5} />

        {delta > 0 &&
          [2 - rHalf, 2 + rHalf].map((rx, idx) => (
            <mesh key={`dw-${idx}`} position={toW(rx, 0, 0.075)}>
              <sphereGeometry args={[0.058, 18, 18]} />
              <meshStandardMaterial color="#fde047" emissive="#10b981" emissiveIntensity={0.65} />
            </mesh>
          ))}
        {delta === 0 && (
          <mesh position={toW(2, 0, 0.08)}>
            <sphereGeometry args={[0.068, 18, 18]} />
            <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.85} />
          </mesh>
        )}
      </group>

      {/* MIDDLE: 3D Discriminant Zero-Gauge Bar */}
      <group position={[0.24, 0.96, 0]}>
        <mesh>
          <cylinderGeometry args={[0.11, 0.11, 1.16, 20]} />
          <meshStandardMaterial color="#334155" transparent opacity={0.28} />
        </mesh>
        {/* Zero Plane Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.15, 0.016, 12, 28]} />
          <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.65} />
        </mesh>
        {/* Live Δ Fill Column above/below 0 */}
        <mesh position={[0, barVal / 2, 0]}>
          <cylinderGeometry args={[0.085, 0.085, Math.max(0.06, Math.abs(barVal)), 18]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
        </mesh>
        <FacePlate
          text="Δ = 0"
          position={[0, -0.72, 0.08]}
          bgColor="#854d0e"
          borderColor="#fde047"
          size={[0.42, 0.15]}
          fontPx={42}
        />
      </group>

      {/* RIGHT: Discriminant Nature Readout */}
      <group position={[1.18, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.24, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color="#1e1b4b" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={delta > 0 ? "Δ > 0" : delta === 0 ? "Δ = 0" : "Δ < 0"}
          position={[0, 0.36, 0.105]}
          bgColor={delta > 0 ? "#047857" : delta === 0 ? "#854d0e" : "#9f1239"}
          borderColor={color}
          size={[1.10, 0.22]}
          fontPx={48}
        />
        <FacePlate
          text={
            delta > 0
              ? "Real & Unequal ✓"
              : delta === 0
                ? "Real & Equal ✓"
                : "Not Real Roots ✗"
          }
          position={[0, 0.04, 0.105]}
          bgColor="#0f172a"
          borderColor={color}
          size={[1.12, 0.21]}
          fontPx={38}
        />
        <FacePlate
          text={
            delta > 0
              ? "Cuts X-Axis at 2 pts"
              : delta === 0
                ? "Touches Vertex (2, 0)"
                : "Floats Above X-Axis"
          }
          position={[0, -0.32, 0.105]}
          bgColor="#312e81"
          borderColor="#a5b4fc"
          size={[1.12, 0.20]}
          fontPx={34}
        />
      </group>
    </>
  );
}

function VietaFrameView({ alpha, beta }: { alpha: number; beta: number }) {
  const sum = alpha + beta;
  const prod = alpha * beta;
  const mid = sum / 2;

  const bx = -0.62;
  const by = 0.96;
  const sx = 0.155;
  const sy = 0.056;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    bx + mx * sx,
    by + my * sy,
    z,
  ];

  const parabolaPts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -5.4; x <= 5.41; x += 0.15) {
      const y = (x - alpha) * (x - beta);
      if (y >= -10.5 && y <= 11.5) {
        arr.push([bx + x * sx, by + y * sy, 0.04]);
      }
    }
    return arr;
  }, [alpha, beta, bx, by, sx, sy]);

  const bTerm = sum === 0 ? "" : sum > 0 ? ` − ${sum}x` : ` + ${Math.abs(sum)}x`;
  const cTerm = prod === 0 ? "" : prod > 0 ? ` + ${prod}` : ` − ${Math.abs(prod)}`;

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`Roots α=${alpha}, β=${beta}   ⇒   x²${bTerm}${cTerm} = 0`}
        position={[0, 1.94, 0.02]}
        bgColor="#065f46"
        borderColor="#fde047"
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: Unique Parabola Forced Through Pinned Roots α and β */}
      <group rotation={[-0.06, 0.08, 0]}>
        <RoundedBox args={[1.92, 1.48, 0.08]} radius={0.035} position={[bx, by, -0.045]}>
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </RoundedBox>
        <mesh position={[bx, by, -0.002]}>
          <planeGeometry args={[1.80, 1.36]} />
          <meshStandardMaterial color="#172554" opacity={0.68} transparent />
        </mesh>

        <Line points={[toW(-5.5, 0, 0.015), toW(5.5, 0, 0.015)]} color="#f8fafc" lineWidth={2.5} />
        <Line points={[toW(0, -10.2, 0.012), toW(0, 11.2, 0.012)]} color="#94a3b8" lineWidth={1.8} />
        {parabolaPts.length > 1 && <Line points={parabolaPts} color="#38bdf8" lineWidth={4.5} />}

        {/* Midpoint symmetry line */}
        <Line
          points={[toW(mid, -10, 0.025), toW(mid, 10.5, 0.025)]}
          color="#c4b5fd"
          lineWidth={2}
          dashed
          dashSize={0.04}
          gapSize={0.03}
        />

        {/* α and β Pinned Root Spheres */}
        {[alpha, beta].map((rx, idx) => (
          <mesh key={`vf-${idx}`} position={toW(rx, 0, 0.078)}>
            <sphereGeometry args={[0.064, 18, 18]} />
            <meshStandardMaterial
              color={idx === 0 ? "#34d399" : "#fde047"}
              emissive={idx === 0 ? "#059669" : "#eab308"}
              emissiveIntensity={0.7}
            />
          </mesh>
        ))}
      </group>

      {/* RIGHT: Vieta Relations & Equation Builder */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.28, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color="#1e1b4b" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`Sum α+β = ${sum}  (-b/a)`}
          position={[0, 0.36, 0.105]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[1.14, 0.20]}
          fontPx={38}
        />
        <FacePlate
          text={`Prod α×β = ${prod}  (c/a)`}
          position={[0, 0.04, 0.105]}
          bgColor="#854d0e"
          borderColor="#fde047"
          size={[1.14, 0.20]}
          fontPx={38}
        />
        <FacePlate
          text={`x²${bTerm}${cTerm} = 0`}
          position={[0, -0.32, 0.105]}
          bgColor="#312e81"
          borderColor="#a5b4fc"
          size={[1.16, 0.23]}
          fontPx={38}
        />
      </group>
    </>
  );
}

function QuadFormulaScene({
  mode,
  fmA,
  fmB,
  fmC,
  lineK,
  discC,
  alpha,
  beta,
  controlsRef,
}: QuadFormulaStageProps & {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;
    cam.position.set(0, 1.12, 5.05);
    controls.target.set(0, 0.92, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate]);

  useEffect(() => {
    invalidate();
  }, [fmA, fmB, fmC, lineK, discC, alpha, beta, invalidate]);

  return (
    <>
      {mode === "parabola-line" ? (
        <ParabolaLineView lineK={lineK} />
      ) : mode === "discriminant-wave" ? (
        <DiscriminantWaveView discC={discC} />
      ) : mode === "vieta-frame" ? (
        <VietaFrameView alpha={alpha} beta={beta} />
      ) : (
        <FormulaMachineView fmA={fmA} fmB={fmB} fmC={fmC} />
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

export function QuadFormulaStage(props: QuadFormulaStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const delta = props.fmB * props.fmB - 4 * props.fmA * props.fmC;
  const discVal = 16 - 4 * props.discC;

  const hudTitle =
    props.mode === "parabola-line"
      ? `y=x² vs y=2x${props.lineK >= 0 ? `+${props.lineK}` : props.lineK}`
      : props.mode === "discriminant-wave"
        ? `Δ = ${discVal} (${
            discVal > 0 ? "Real & Unequal" : discVal === 0 ? "Real & Equal" : "Not Real"
          })`
        : props.mode === "vieta-frame"
          ? `α=${props.alpha}, β=${props.beta} ⇒ Sum=${props.alpha + props.beta}, Prod=${props.alpha * props.beta}`
          : `Formula: Δ=${delta}, Axis=${(-props.fmB / (2 * props.fmA)).toFixed(1)}`;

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
        camera={{ position: [0, 1.12, 5.05], fov: 44 }}
      >
        <QuadFormulaScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
