"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg2M1Mode } from "@/data/chapters/quadratic-equations";

export interface QuadIntroStageProps {
  mode: Alg2M1Mode;
  probeX: number;     // -7..2 integer slider probing p(x) = x² + 5x - 6 (roots: -6, 1)
  plotX: number;      // 4..14 integer slider stretching Sanket's plot x × (x + 10)
  degA: number;       // -2..2 integer slider for leading coeff a (0 collapses parabola to line!)
  degN: number;       // 1 | 2 | 3 exponent slider (1=Linear, 2=Quadratic, 3=Cubic)
  swapPct: number;    // 0..100 (%) transposing RHS terms across '=' into standard form
  alignEqIdx: number; // 0 | 1 | 2 equation preset for Std Align
}

function usePillTexture(
  text: string,
  bgColor: string,
  borderColor: string,
  sw: number,
  sh: number,
  fontPx = 46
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
  fontPx = 46,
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

function SwapArc({
  start,
  control,
  end,
  color,
  lineWidth = 4,
}: {
  start: [number, number, number];
  control: [number, number, number];
  end: [number, number, number];
  color: string;
  lineWidth?: number;
}) {
  const pts = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(...control),
      new THREE.Vector3(...end)
    );
    return curve.getPoints(24).map((p) => [p.x, p.y, p.z] as [number, number, number]);
  }, [start, control, end]);

  const coneQuat = useMemo(() => {
    const p1 = new THREE.Vector3(...pts[pts.length - 2]);
    const p2 = new THREE.Vector3(...pts[pts.length - 1]);
    const dir = p2.clone().sub(p1).normalize();
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  }, [pts]);

  return (
    <group>
      <Line points={pts} color={color} lineWidth={lineWidth} />
      <mesh position={end} quaternion={coneQuat}>
        <coneGeometry args={[0.04, 0.11, 14]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

function StageBaseFloor() {
  return (
    <group position={[0, -0.02, 0]}>
      <RoundedBox args={[4.4, 0.08, 2.2]} radius={0.03} position={[0, -0.02, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.75} metalness={0.15} />
      </RoundedBox>
      <gridHelper args={[4.2, 14, "#3b82f6", "#1e293b"]} position={[0, 0.025, 0]} />
    </group>
  );
}

function PlotAreaView({ plotX }: { plotX: number }) {
  // Interactive p. 30 Plot: Breadth x (4..14) x Length (x+10) vs Target 200 m²
  const lenVal = plotX + 10;
  const area = plotX * lenVal;
  const diff = area - 200;
  const isSolved = diff === 0;

  // Map breadth 4..14 -> visual height 0.50..1.04, length 14..24 -> visual width 0.88..1.52
  const lenW = 0.88 + ((lenVal - 14) / 10) * 0.64;
  const brH = 0.50 + ((plotX - 4) / 10) * 0.54;

  // Area meter pillar height (max ~ 336 m² -> 1.20)
  const towerMaxH = 1.20;
  const fillH = Math.max(0.08, Math.min(towerMaxH, (area / 336) * towerMaxH));
  const targetY = 0.36 + (200 / 336) * towerMaxH;
  const accentColor = isSolved ? "#10b981" : diff < 0 ? "#0ea5e9" : "#f43f5e";

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`Plot: x=${plotX}m × (${plotX}+10)=${lenVal}m ⇒ Area = ${area} m²`}
        position={[0, 1.94, 0.02]}
        bgColor={isSolved ? "#065f46" : "#1e293b"}
        borderColor={isSolved ? "#fde047" : "#7dd3fc"}
        size={[2.60, 0.19]}
        fontPx={40}
      />

      {/* LEFT: Live Morphing 3D Garden Plot */}
      <group position={[-0.78, 0.94, 0]} rotation={[0, 0.10, 0]}>
        <RoundedBox args={[lenW, brH, 0.10]} radius={0.03} position={[0, 0, -0.05]}>
          <meshStandardMaterial
            color={isSolved ? "#065f46" : diff < 0 ? "#0c4a6e" : "#7f1d1d"}
            roughness={0.55}
          />
        </RoundedBox>
        {/* Top & Bottom Length Walls */}
        <RoundedBox args={[lenW + 0.06, 0.08, 0.16]} radius={0.02} position={[0, brH / 2, 0]}>
          <meshStandardMaterial color="#0284c7" />
        </RoundedBox>
        <RoundedBox args={[lenW + 0.06, 0.08, 0.16]} radius={0.02} position={[0, -brH / 2, 0]}>
          <meshStandardMaterial color="#0284c7" />
        </RoundedBox>
        {/* Left & Right Breadth Walls */}
        <RoundedBox args={[0.08, brH + 0.04, 0.16]} radius={0.02} position={[-lenW / 2, 0, 0]}>
          <meshStandardMaterial color={accentColor} />
        </RoundedBox>
        <RoundedBox args={[0.08, brH + 0.04, 0.16]} radius={0.02} position={[lenW / 2, 0, 0]}>
          <meshStandardMaterial color={accentColor} />
        </RoundedBox>

        <FacePlate
          text={`Length = ${lenVal} m`}
          position={[0, brH / 2 + 0.16, 0.09]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          size={[0.88, 0.16]}
          fontPx={44}
        />
        <FacePlate
          text={`x = ${plotX}`}
          position={[-lenW / 2 - 0.14, 0, 0.11]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[0.36, 0.16]}
          fontPx={46}
        />
        <FacePlate
          text={isSolved ? "200 m² ✓" : `${area} m²`}
          position={[0, 0.02, 0.06]}
          bgColor={isSolved ? "#065f46" : "#0f172a"}
          borderColor={isSolved ? "#fde047" : accentColor}
          size={[0.78, 0.20]}
          fontPx={46}
        />
      </group>

      {/* MIDDLE: Live 3D Area Gauge Tower vs 200 m² Gold Target Ring */}
      <group position={[0.24, 0, 0]}>
        <RoundedBox args={[0.34, 0.08, 0.34]} radius={0.02} position={[0, 0.32, 0]}>
          <meshStandardMaterial color="#1e293b" />
        </RoundedBox>
        {/* Translucent outer shell */}
        <mesh position={[0, 0.36 + towerMaxH / 2, 0]}>
          <cylinderGeometry args={[0.13, 0.13, towerMaxH, 20]} />
          <meshStandardMaterial color="#334155" transparent opacity={0.28} />
        </mesh>
        {/* Dynamic fill column */}
        <mesh position={[0, 0.36 + fillH / 2, 0]}>
          <cylinderGeometry args={[0.105, 0.105, fillH, 20]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={isSolved ? 0.55 : 0.25}
          />
        </mesh>
        {/* Target 200 m² Gold Ring */}
        <mesh position={[0, targetY, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.16, 0.018, 12, 32]} />
          <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.65} />
        </mesh>
        <FacePlate
          text="Target 200 m²"
          position={[0, 1.66, 0.08]}
          bgColor="#854d0e"
          borderColor="#fde047"
          size={[0.72, 0.15]}
          fontPx={40}
        />
      </group>

      {/* RIGHT: Live Algebraic Pedestal */}
      <group position={[1.18, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.24, 1.06, 0.20]} radius={0.04}>
          <meshStandardMaterial color="#312e81" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`${plotX}(${lenVal}) = ${area}`}
          position={[0, 0.30, 0.105]}
          bgColor="#1e1b4b"
          borderColor="#c7d2fe"
          size={[1.08, 0.20]}
          fontPx={44}
        />
        <FacePlate
          text={`x² + 10x − 200 = ${diff}`}
          position={[0, 0.00, 0.105]}
          bgColor={isSolved ? "#047857" : "#4338ca"}
          borderColor={isSolved ? "#fde047" : "#c7d2fe"}
          size={[1.14, 0.22]}
          fontPx={38}
        />
        <FacePlate
          text={isSolved ? "ROOT x = 10 ✓!" : diff < 0 ? "Too Small (< 200)" : "Too Big (> 200)"}
          position={[0, -0.30, 0.105]}
          bgColor={isSolved ? "#854d0e" : "#881337"}
          borderColor={isSolved ? "#fde047" : "#fda4af"}
          size={[1.08, 0.20]}
          fontPx={40}
        />
      </group>
    </>
  );
}

function DegreeCheckView({ degA, degN }: { degA: number; degN: number }) {
  // Interactive Degree & Coefficient Tester: y = degA * x^degN + 1.5x - 1
  const effDeg = degA === 0 ? 1 : degN;
  const isQuadratic = degA !== 0 && degN === 2;

  const bx = -0.62;
  const by = 0.96;
  const sx = 0.36;
  const sy = 0.082;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    bx + mx * sx,
    by + my * sy,
    z,
  ];

  const curvePts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -2.3; x <= 2.31; x += 0.1) {
      const y = degA * Math.pow(x, degN) + 1.5 * x - 1;
      if (y >= -7.5 && y <= 7.5) {
        arr.push([bx + x * sx, by + y * sy, 0.045]);
      }
    }
    return arr;
  }, [degA, degN, bx, by, sx, sy]);

  const ghostQuadPts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -2.3; x <= 2.31; x += 0.1) {
      const y = x * x + 1.5 * x - 1;
      if (y >= -7.5 && y <= 7.5) {
        arr.push([bx + x * sx, by + y * sy, 0.025]);
      }
    }
    return arr;
  }, [bx, by, sx, sy]);

  const curveColor = isQuadratic ? "#38bdf8" : effDeg === 1 ? "#fb923c" : "#fb7185";
  const eqTermStr =
    degA === 0
      ? "0x² + 1.5x − 1 = 0"
      : `${degA}x${degN === 1 ? "" : degN === 2 ? "²" : "³"} + 1.5x − 1 = 0`;
  const shapeLabel =
    degA === 0
      ? "a = 0 kills xⁿ ⇒ Straight Line!"
      : effDeg === 2
        ? degA > 0
          ? "a > 0 ⇒ U-Parabola (Deg 2) ✓"
          : "a < 0 ⇒ Down Parabola ✓"
        : effDeg === 3
          ? "Cubic S-Curve (Like Deg-3 Trap)"
          : "Linear Line (Only Deg 1)";

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`Equation: ${eqTermStr}   [a = ${degA}, Max Deg = ${effDeg}]`}
        position={[0, 1.94, 0.02]}
        bgColor={isQuadratic ? "#065f46" : "#881337"}
        borderColor={isQuadratic ? "#6ee7b7" : "#fda4af"}
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: Live Morphing Coordinate Graph */}
      <group rotation={[-0.06, 0.08, 0]}>
        <RoundedBox args={[1.88, 1.46, 0.08]} radius={0.035} position={[bx, by, -0.045]}>
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </RoundedBox>
        <mesh position={[bx, by, -0.002]}>
          <planeGeometry args={[1.76, 1.34]} />
          <meshStandardMaterial color="#172554" opacity={0.68} transparent />
        </mesh>

        <Line points={[toW(-2.3, 0, 0.015), toW(2.3, 0, 0.015)]} color="#f8fafc" lineWidth={2.5} />
        <Line points={[toW(0, -7.2, 0.012), toW(0, 7.2, 0.012)]} color="#94a3b8" lineWidth={1.8} />

        {/* Subtle reference parabola when collapsed/changed */}
        {!isQuadratic && (
          <Line
            points={ghostQuadPts}
            color="#475569"
            lineWidth={2}
            dashed
            dashSize={0.06}
            gapSize={0.04}
          />
        )}

        {/* Active Live Function Curve */}
        {curvePts.length > 1 && (
          <Line points={curvePts} color={curveColor} lineWidth={4.5} />
        )}

        <FacePlate
          text={isQuadratic ? "Parabola Shape ✓" : effDeg === 1 ? "Collapsed to Line!" : "Deg 3 S-Curve ✗"}
          position={[bx, by - 0.80, 0.05]}
          bgColor={isQuadratic ? "#047857" : "#9f1239"}
          borderColor={isQuadratic ? "#6ee7b7" : "#fda4af"}
          size={[1.48, 0.17]}
          fontPx={42}
        />
      </group>

      {/* RIGHT: Live Quadratic Rule Verdict Pedestal */}
      <group position={[1.12, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.32, 1.26, 0.20]} radius={0.04}>
          <meshStandardMaterial color={isQuadratic ? "#064e3b" : "#4c0519"} roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={isQuadratic ? "QUADRATIC ✓" : "NOT QUADRATIC ✗"}
          position={[0, 0.36, 0.105]}
          bgColor={isQuadratic ? "#047857" : "#9f1239"}
          borderColor={isQuadratic ? "#fde047" : "#fda4af"}
          size={[1.18, 0.22]}
          fontPx={44}
        />
        <FacePlate
          text={shapeLabel}
          position={[0, 0.04, 0.105]}
          bgColor="#0f172a"
          borderColor={curveColor}
          size={[1.20, 0.21]}
          fontPx={36}
        />
        <FacePlate
          text={`a ≠ 0 (${degA !== 0 ? "✓" : "✗"})  &  Deg=2 (${effDeg === 2 ? "✓" : "✗"})`}
          position={[0, -0.32, 0.105]}
          bgColor={isQuadratic ? "#065f46" : "#881337"}
          borderColor={isQuadratic ? "#6ee7b7" : "#fda4af"}
          size={[1.18, 0.22]}
          fontPx={38}
        />
      </group>
    </>
  );
}

function RootProbeView({ probeX }: { probeX: number }) {
  // Textbook p. 32: p(x) = x² + 5x - 6 (roots at x = -6 and x = 1; p(2) = 8)
  const pVal = probeX * probeX + 5 * probeX - 6;
  const isRoot = pVal === 0;

  const bx = -0.56;
  const by = 0.96;
  const sx = 0.18;
  const sy = 0.056;
  const xZero = -2.25;
  const yZero = -1.5;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    bx + (mx - xZero) * sx,
    by + (my - yZero) * sy,
    z,
  ];

  const parabolaPts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -7.0; x <= 2.2; x += 0.2) {
      const y = x * x + 5 * x - 6;
      if (y >= -13 && y <= 10.5) {
        arr.push([bx + (x - xZero) * sx, by + (y - yZero) * sy, 0.04]);
      }
    }
    return arr;
  }, [bx, by, sx, sy, xZero, yZero]);

  const clampedY = Math.max(-13, Math.min(10, pVal));

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      {/* LEFT: Tilted 3D Parabola Graph Table */}
      <group rotation={[-0.08, 0.10, 0]}>
        <RoundedBox args={[1.92, 1.50, 0.08]} radius={0.035} position={[bx, by, -0.045]}>
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </RoundedBox>
        <mesh position={[bx, by, -0.002]}>
          <planeGeometry args={[1.80, 1.38]} />
          <meshStandardMaterial color="#172554" opacity={0.68} transparent />
        </mesh>

        <Line points={[toW(-7, 0, 0.015), toW(2.4, 0, 0.015)]} color="#f8fafc" lineWidth={2.8} />
        <Line points={[toW(0, -13, 0.012), toW(0, 10, 0.012)]} color="#94a3b8" lineWidth={1.8} />
        <Line points={parabolaPts} color="#38bdf8" lineWidth={4.5} />

        {/* Fixed Root Markers (-6, 0) & (1, 0) */}
        {[-6, 1].map((rx) => (
          <mesh key={`rt-${rx}`} position={toW(rx, 0, 0.065)}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.5} />
          </mesh>
        ))}

        {/* Highlight ring when landed on a Root */}
        {isRoot && (
          <mesh position={toW(probeX, 0, 0.09)}>
            <torusGeometry args={[0.095, 0.016, 12, 24]} />
            <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.85} />
          </mesh>
        )}

        {/* Live Probe Dashed Line + Glowing Ball */}
        <Line
          points={[toW(probeX, 0, 0.055), toW(probeX, clampedY, 0.055)]}
          color={isRoot ? "#fde047" : "#fb7185"}
          lineWidth={2.8}
          dashed
          dashSize={0.04}
          gapSize={0.03}
        />
        <mesh position={toW(probeX, clampedY, 0.09)}>
          <sphereGeometry args={[0.068, 20, 20]} />
          <meshStandardMaterial
            color={isRoot ? "#fde047" : "#f43f5e"}
            emissive={isRoot ? "#eab308" : "#e11d48"}
            emissiveIntensity={0.7}
          />
        </mesh>

        <FacePlate
          text="y = x² + 5x − 6  (Crosses y=0 at -6 & 1)"
          position={[bx, by + 0.82, 0.05]}
          bgColor="#1e293b"
          borderColor="#7dd3fc"
          size={[1.76, 0.17]}
          fontPx={38}
        />
      </group>

      {/* RIGHT: Live Substitution Readout Card */}
      <group position={[1.16, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.18, 1.24, 0.18]} radius={0.04}>
          <meshStandardMaterial color={isRoot ? "#064e3b" : "#312e81"} roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`Test x = ${probeX}`}
          position={[0, 0.36, 0.095]}
          bgColor="#0f172a"
          borderColor="#c7d2fe"
          size={[1.04, 0.21]}
          fontPx={46}
        />
        <FacePlate
          text={`p(${probeX}) = ${pVal}`}
          position={[0, 0.04, 0.095]}
          bgColor={isRoot ? "#047857" : "#1e1b4b"}
          borderColor={isRoot ? "#6ee7b7" : "#818cf8"}
          size={[1.06, 0.24]}
          fontPx={48}
        />
        <FacePlate
          text={isRoot ? "p(x) = 0 ⇒ ROOT ✓!" : "p(x) ≠ 0 ⇒ NOT Root"}
          position={[0, -0.32, 0.095]}
          bgColor={isRoot ? "#854d0e" : "#881337"}
          borderColor={isRoot ? "#fde047" : "#fda4af"}
          size={[1.06, 0.22]}
          fontPx={38}
        />
      </group>
    </>
  );
}

interface AlignTermSpec {
  rawTxt: string;
  stdTxt: string;
  rawCube: string;
  stdCube: string;
  rawBg: string;
  stdBg: string;
  bd: string;
  start: [number, number, number];
  control: [number, number, number];
  end: [number, number, number];
  slotLabel: string;
  slotX: number;
}

const ALIGN_PRESETS: {
  rawBanner: string;
  stdBanner: string;
  eqCubePos: [number, number, number];
  terms: AlignTermSpec[];
}[] = [
  {
    rawBanner: "RAW: 2y = 10 − y²  →  ax² + bx + c = 0",
    stdBanner: "Standard: 1y² + 2y − 10 = 0  (a=1, b=2, c=-10 ✓)",
    eqCubePos: [-0.34, 1.44, -0.10],
    terms: [
      {
        rawTxt: "−y²",
        stdTxt: "+1y²",
        rawCube: "#be123c",
        stdCube: "#0284c7",
        rawBg: "#9f1239",
        stdBg: "#0369a1",
        bd: "#7dd3fc",
        start: [0.96, 1.44, -0.10],
        control: [0.02, 1.24, 0.34],
        end: [-0.96, 0.72, 0.14],
        slotLabel: "a = 1",
        slotX: -0.96,
      },
      {
        rawTxt: "+2y",
        stdTxt: "+2y",
        rawCube: "#059669",
        stdCube: "#059669",
        rawBg: "#047857",
        stdBg: "#047857",
        bd: "#6ee7b7",
        start: [-0.96, 1.44, -0.10],
        control: [-0.64, 1.10, 0.12],
        end: [-0.30, 0.72, 0.14],
        slotLabel: "b = 2",
        slotX: -0.30,
      },
      {
        rawTxt: "+10",
        stdTxt: "−10",
        rawCube: "#d97706",
        stdCube: "#b45309",
        rawBg: "#b45309",
        stdBg: "#9a3412",
        bd: "#fef08a",
        start: [0.30, 1.44, -0.10],
        control: [0.34, 1.14, 0.24],
        end: [0.36, 0.72, 0.14],
        slotLabel: "c = -10",
        slotX: 0.36,
      },
    ],
  },
  {
    rawBanner: "RAW: x² = 2x + 7  →  ax² + bx + c = 0",
    stdBanner: "Standard: 1x² − 2x − 7 = 0  (a=1, b=-2, c=-7 ✓)",
    eqCubePos: [-0.34, 1.44, -0.10],
    terms: [
      {
        rawTxt: "+1x²",
        stdTxt: "+1x²",
        rawCube: "#0284c7",
        stdCube: "#0284c7",
        rawBg: "#0369a1",
        stdBg: "#0369a1",
        bd: "#7dd3fc",
        start: [-0.96, 1.44, -0.10],
        control: [-0.96, 1.12, 0.12],
        end: [-0.96, 0.72, 0.14],
        slotLabel: "a = 1",
        slotX: -0.96,
      },
      {
        rawTxt: "+2x",
        stdTxt: "−2x",
        rawCube: "#059669",
        stdCube: "#be123c",
        rawBg: "#047857",
        stdBg: "#9f1239",
        bd: "#6ee7b7",
        start: [0.30, 1.44, -0.10],
        control: [-0.04, 1.24, 0.30],
        end: [-0.30, 0.72, 0.14],
        slotLabel: "b = -2",
        slotX: -0.30,
      },
      {
        rawTxt: "+7",
        stdTxt: "−7",
        rawCube: "#d97706",
        stdCube: "#b45309",
        rawBg: "#b45309",
        stdBg: "#9a3412",
        bd: "#fef08a",
        start: [0.96, 1.44, -0.10],
        control: [0.68, 1.14, 0.24],
        end: [0.36, 0.72, 0.14],
        slotLabel: "c = -7",
        slotX: 0.36,
      },
    ],
  },
  {
    rawBanner: "RAW: m² = 9  (Missing x term!) → b = 0",
    stdBanner: "Standard: 1m² + 0m − 9 = 0  (a=1, b=0, c=-9 ✓)",
    eqCubePos: [-0.14, 1.44, -0.10],
    terms: [
      {
        rawTxt: "+1m²",
        stdTxt: "+1m²",
        rawCube: "#0284c7",
        stdCube: "#0284c7",
        rawBg: "#0369a1",
        stdBg: "#0369a1",
        bd: "#7dd3fc",
        start: [-0.88, 1.44, -0.10],
        control: [-0.94, 1.12, 0.12],
        end: [-0.96, 0.72, 0.14],
        slotLabel: "a = 1",
        slotX: -0.96,
      },
      {
        rawTxt: "(0m)",
        stdTxt: "+0m",
        rawCube: "#475569",
        stdCube: "#059669",
        rawBg: "#334155",
        stdBg: "#047857",
        bd: "#6ee7b7",
        start: [-0.30, 1.05, 0.04],
        control: [-0.30, 0.90, 0.10],
        end: [-0.30, 0.72, 0.14],
        slotLabel: "b = 0",
        slotX: -0.30,
      },
      {
        rawTxt: "+9",
        stdTxt: "−9",
        rawCube: "#d97706",
        stdCube: "#b45309",
        rawBg: "#b45309",
        stdBg: "#9a3412",
        bd: "#fef08a",
        start: [0.58, 1.44, -0.10],
        control: [0.48, 1.18, 0.24],
        end: [0.36, 0.72, 0.14],
        slotLabel: "c = -9",
        slotX: 0.36,
      },
    ],
  },
];

function CoeffAlignView({
  swapPct,
  alignEqIdx,
}: {
  swapPct: number;
  alignEqIdx: number;
}) {
  const preset = ALIGN_PRESETS[alignEqIdx] ?? ALIGN_PRESETS[0];
  const t = Math.max(0, Math.min(1, swapPct / 100));
  const signFlipped = t >= 0.5;
  const isDone = swapPct >= 98;

  const movingPositions = useMemo(() => {
    return preset.terms.map((tm) => {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...tm.start),
        new THREE.Vector3(...tm.control),
        new THREE.Vector3(...tm.end)
      );
      const p = curve.getPoint(t);
      return [p.x, p.y, p.z] as [number, number, number];
    });
  }, [preset, t]);

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={preset.rawBanner}
        position={[0, 1.92, 0]}
        bgColor="#9f1239"
        borderColor="#fda4af"
        size={[2.32, 0.19]}
        fontPx={40}
      />

      {/* Stationary '=' Pivot Cube on Upper Raw Shelf */}
      <group position={preset.eqCubePos}>
        <RoundedBox args={[0.40, 0.28, 0.20]} radius={0.035}>
          <meshStandardMaterial color="#facc15" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text="="
          position={[0, 0, 0.105]}
          bgColor="#854d0e"
          borderColor="#fde047"
          size={[0.36, 0.20]}
          fontPx={52}
        />
      </group>

      {/* Swap Bezier Guide Arcs */}
      {preset.terms.map((tm) => (
        <SwapArc
          key={`arc-${tm.slotLabel}`}
          start={tm.start}
          control={tm.control}
          end={tm.end}
          color={tm.bd}
          lineWidth={3.5}
        />
      ))}

      {/* Live Flying Term Cubes Driven by swapPct Slider (0% -> 100%) */}
      {preset.terms.map((tm, i) => {
        const pos = movingPositions[i];
        const activeTxt = signFlipped ? tm.stdTxt : tm.rawTxt;
        const activeCube = signFlipped ? tm.stdCube : tm.rawCube;
        const activeBg = signFlipped ? tm.stdBg : tm.rawBg;
        return (
          <group key={`cube-${tm.slotLabel}`} position={pos}>
            <RoundedBox args={[0.48, 0.32, 0.22]} radius={0.035}>
              <meshStandardMaterial color={activeCube} roughness={0.35} />
            </RoundedBox>
            <FacePlate
              text={activeTxt}
              position={[0, 0, 0.115]}
              bgColor={activeBg}
              borderColor={tm.bd}
              size={[0.44, 0.22]}
              fontPx={48}
            />
          </group>
        );
      })}

      {/* LOWER TRAY BEZEL + SLOT SOCKETS + STATIC '= 0' RHS */}
      <group position={[0, 0.72, 0.14]}>
        <RoundedBox args={[2.86, 0.20, 0.34]} radius={0.025} position={[0.02, -0.27, 0.02]}>
          <meshStandardMaterial color="#052e16" />
        </RoundedBox>
        {preset.terms.map((tm) => (
          <FacePlate
            key={`slot-${tm.slotLabel}`}
            text={tm.slotLabel}
            position={[tm.slotX, -0.27, 0.195]}
            bgColor={isDone ? "#0f172a" : "#1e293b"}
            borderColor={tm.bd}
            size={[0.46, 0.15]}
            fontPx={38}
          />
        ))}
        {/* Static '= 0' RHS cube */}
        <group position={[1.00, 0, 0]}>
          <RoundedBox args={[0.48, 0.32, 0.22]} radius={0.035}>
            <meshStandardMaterial color="#334155" roughness={0.35} />
          </RoundedBox>
          <FacePlate
            text="= 0"
            position={[0, 0, 0.115]}
            bgColor="#1e293b"
            borderColor="#cbd5e1"
            size={[0.44, 0.22]}
            fontPx={48}
          />
          <FacePlate
            text="RHS"
            position={[0, -0.27, 0.195]}
            bgColor="#0f172a"
            borderColor="#cbd5e1"
            size={[0.46, 0.15]}
            fontPx={38}
          />
        </group>
      </group>

      <group position={[0, 0.14, 0.42]} rotation={[-0.45, 0, 0]}>
        <RoundedBox args={[2.44, 0.22, 0.10]} radius={0.025}>
          <meshStandardMaterial color={isDone ? "#065f46" : "#1e293b"} />
        </RoundedBox>
        <FacePlate
          text={isDone ? preset.stdBanner : `Slide RHS → LHS: ${swapPct}% moved across '='`}
          position={[0, 0, 0.055]}
          bgColor={isDone ? "#064e3b" : "#0f172a"}
          borderColor={isDone ? "#fef08a" : "#7dd3fc"}
          size={[2.36, 0.18]}
          fontPx={36}
        />
      </group>
    </>
  );
}

function QuadIntroScene({
  mode,
  probeX,
  plotX,
  degA,
  degN,
  swapPct,
  alignEqIdx,
  controlsRef,
}: QuadIntroStageProps & {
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
  }, [probeX, plotX, degA, degN, swapPct, alignEqIdx, invalidate]);

  return (
    <>
      {mode === "degree-check" ? (
        <DegreeCheckView degA={degA} degN={degN} />
      ) : mode === "root-probe" ? (
        <RootProbeView probeX={probeX} />
      ) : mode === "coeff-align" ? (
        <CoeffAlignView swapPct={swapPct} alignEqIdx={alignEqIdx} />
      ) : (
        <PlotAreaView plotX={plotX} />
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

export function QuadIntroStage(props: QuadIntroStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const pVal = props.probeX * props.probeX + 5 * props.probeX - 6;
  const plotArea = props.plotX * (props.plotX + 10);
  const effDeg = props.degA === 0 ? 1 : props.degN;
  const hudTitle =
    props.mode === "degree-check"
      ? `a=${props.degA}, Deg=${effDeg} ⇒ ${
          props.degA !== 0 && props.degN === 2 ? "Quadratic ✓" : "NOT Quadratic ✗"
        }`
      : props.mode === "root-probe"
        ? `Root Check x=${props.probeX} ⇒ p=${pVal}${pVal === 0 ? " ✓" : ""}`
        : props.mode === "coeff-align"
          ? `Transpose RHS→LHS (${props.swapPct}%)`
          : `Plot x=${props.plotX}m ⇒ Area=${plotArea} m²${plotArea === 200 ? " ✓" : ""}`;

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
        <QuadIntroScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
