"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg2M2Mode } from "@/data/chapters/quadratic-m2";

export interface QuadSquareStageProps {
  mode: Alg2M2Mode;
  squareB: number;    // 2..10 (even steps): x² + bx + (b/2)²
  tilePct: number;    // 0..100 (%): corner square lock-in progress
  guessP: number;     // -15..15: factor split guess p (with q = b - p)
  splitEqIdx: number; // 0 | 1 | 2: preset for splitting middle term
  constK: number;     // -4..9: x² = k parabola vs horizontal line intersection
  divStage: number;   // 0..3: step progression when lead coeff a != 1
  divEqIdx: number;   // 0 | 1: preset for Set 2.3 / p.38 Ex(1)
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

function SquareTileView({ squareB, tilePct }: { squareB: number; tilePct: number }) {
  const halfB = squareB / 2;
  const kVal = halfB * halfB;
  const t = Math.max(0, Math.min(1, tilePct / 100));
  const isComplete = tilePct >= 95;

  const xSide = 0.72;
  const bSide = 0.24 + (halfB / 5) * 0.36; // grows visually as b increases (2..10)
  const gap = 0.03;
  const totalW = xSide + gap + bSide;
  const leftX = -0.68 - totalW / 2;
  const topY = 0.98 + totalW / 2;

  const targetCornerPos = useMemo<[number, number, number]>(
    () => [leftX + xSide + gap + bSide / 2, topY - xSide - gap - bSide / 2, 0],
    [leftX, xSide, gap, bSide, topY]
  );

  const cornerTilePos = useMemo(() => {
    const start = new THREE.Vector3(leftX + totalW + 0.38, topY + 0.16, 0.44);
    const ctrl = new THREE.Vector3(leftX + totalW + 0.25, topY - xSide * 0.4, 0.56);
    const end = new THREE.Vector3(...targetCornerPos);
    const curve = new THREE.QuadraticBezierCurve3(start, ctrl, end);
    const p = curve.getPoint(t);
    return [p.x, p.y, p.z] as [number, number, number];
  }, [leftX, totalW, topY, xSide, targetCornerPos, t]);

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`Completing Square: x² + ${squareB}x + (${halfB})² = (x + ${halfB})²`}
        position={[0, 1.94, 0.02]}
        bgColor={isComplete ? "#065f46" : "#1e293b"}
        borderColor={isComplete ? "#fde047" : "#a5b4fc"}
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: 3D Geometric Square Area Tiles */}
      <group rotation={[0, 0.08, 0]}>
        {/* Back frame glowing gold once square is completed */}
        <RoundedBox
          args={[totalW + 0.14, totalW + 0.14, 0.06]}
          radius={0.03}
          position={[leftX + totalW / 2, topY - totalW / 2, -0.09]}
        >
          <meshStandardMaterial
            color={isComplete ? "#065f46" : "#1e293b"}
            emissive={isComplete ? "#059669" : "#000000"}
            emissiveIntensity={isComplete ? 0.35 : 0}
          />
        </RoundedBox>

        {/* Tile 1: x × x = x² */}
        <group position={[leftX + xSide / 2, topY - xSide / 2, 0]}>
          <RoundedBox args={[xSide, xSide, 0.12]} radius={0.025}>
            <meshStandardMaterial color="#3730a3" roughness={0.35} />
          </RoundedBox>
          <FacePlate
            text="x²"
            position={[0, 0, 0.065]}
            bgColor="#312e81"
            borderColor="#a5b4fc"
            size={[0.38, 0.24]}
            fontPx={56}
          />
        </group>

        {/* Tile 2: (b/2) × x */}
        <group position={[leftX + xSide + gap + bSide / 2, topY - xSide / 2, 0]}>
          <RoundedBox args={[bSide, xSide, 0.12]} radius={0.025}>
            <meshStandardMaterial color="#0284c7" roughness={0.35} />
          </RoundedBox>
          <FacePlate
            text={`${halfB}x`}
            position={[0, 0, 0.065]}
            bgColor="#0369a1"
            borderColor="#7dd3fc"
            size={[Math.max(0.24, bSide * 0.84), 0.20]}
            fontPx={46}
          />
        </group>

        {/* Tile 3: x × (b/2) */}
        <group position={[leftX + xSide / 2, topY - xSide - gap - bSide / 2, 0]}>
          <RoundedBox args={[xSide, bSide, 0.12]} radius={0.025}>
            <meshStandardMaterial color="#059669" roughness={0.35} />
          </RoundedBox>
          <FacePlate
            text={`${halfB}x`}
            position={[0, 0, 0.065]}
            bgColor="#047857"
            borderColor="#6ee7b7"
            size={[0.38, Math.max(0.18, bSide * 0.80)]}
            fontPx={46}
          />
        </group>

        {/* Missing Corner Socket Wireframe Indicator */}
        {!isComplete && (
          <group position={targetCornerPos}>
            <RoundedBox args={[bSide - 0.02, bSide - 0.02, 0.04]} radius={0.02}>
              <meshStandardMaterial color="#854d0e" transparent opacity={0.38} />
            </RoundedBox>
            <FacePlate
              text="?"
              position={[0, 0, 0.028]}
              bgColor="#78350f"
              borderColor="#fde047"
              size={[Math.max(0.20, bSide * 0.65), Math.max(0.18, bSide * 0.65)]}
              fontPx={48}
            />
          </group>
        )}

        {/* Flying Corner Tile: (b/2)² */}
        <group position={cornerTilePos}>
          <RoundedBox args={[bSide, bSide, 0.14]} radius={0.025}>
            <meshStandardMaterial
              color="#eab308"
              emissive="#ca8a04"
              emissiveIntensity={isComplete ? 0.55 : 0.25}
            />
          </RoundedBox>
          <FacePlate
            text={`+${kVal}`}
            position={[0, 0, 0.075]}
            bgColor="#854d0e"
            borderColor="#fef08a"
            size={[Math.max(0.24, bSide * 0.84), Math.max(0.18, bSide * 0.72)]}
            fontPx={44}
          />
        </group>
      </group>

      {/* RIGHT: Live Algebra Result Pedestal */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.26, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color={isComplete ? "#064e3b" : "#312e81"} roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`x² + ${squareB}x  (Half b/2 = ${halfB})`}
          position={[0, 0.36, 0.105]}
          bgColor="#0f172a"
          borderColor="#c7d2fe"
          size={[1.14, 0.20]}
          fontPx={38}
        />
        <FacePlate
          text={`Add k = (${halfB})² = ${kVal}`}
          position={[0, 0.04, 0.105]}
          bgColor="#854d0e"
          borderColor="#fde047"
          size={[1.14, 0.22]}
          fontPx={42}
        />
        <FacePlate
          text={isComplete ? `(x + ${halfB})² Complete ✓!` : `Snap Tile: ${tilePct}%`}
          position={[0, -0.32, 0.105]}
          bgColor={isComplete ? "#047857" : "#4338ca"}
          borderColor={isComplete ? "#6ee7b7" : "#c7d2fe"}
          size={[1.14, 0.22]}
          fontPx={38}
        />
      </group>
    </>
  );
}

const SPLIT_PRESETS = [
  { eq: "x² − 15x + 54 = 0", b: -15, c: 54 },
  { eq: "x² + x − 20 = 0", b: 1, c: -20 },
  { eq: "x² + 8x − 48 = 0", b: 8, c: -48 },
];

function fmtFactor(val: number): string {
  return val >= 0 ? `(x + ${val})` : `(x − ${Math.abs(val)})`;
}

function SplitMiddleView({
  guessP,
  splitEqIdx,
}: {
  guessP: number;
  splitEqIdx: number;
}) {
  const spec = SPLIT_PRESETS[splitEqIdx] ?? SPLIT_PRESETS[0];
  const q = spec.b - guessP;
  const prod = guessP * q;
  const isMatch = prod === spec.c;
  const tiltRad = isMatch ? 0 : Math.max(-0.28, Math.min(0.28, (spec.c - prod) * 0.008));

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`${spec.eq}   ⇒   Need p+q=${spec.b},  p×q=${spec.c}`}
        position={[0, 1.94, 0.02]}
        bgColor={isMatch ? "#065f46" : "#1e293b"}
        borderColor={isMatch ? "#fde047" : "#a5b4fc"}
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: 3D Product Balance Scale (p×q vs Target c) */}
      <group position={[-0.66, 0.92, 0]}>
        {/* Central Fulcrum Pillar */}
        <mesh position={[0, -0.44, 0]}>
          <coneGeometry args={[0.16, 0.56, 20]} />
          <meshStandardMaterial color={isMatch ? "#10b981" : "#64748b"} />
        </mesh>

        {/* Tilting Beam */}
        <group position={[0, -0.14, 0]} rotation={[0, 0, tiltRad]}>
          <RoundedBox args={[1.66, 0.07, 0.12]} radius={0.02}>
            <meshStandardMaterial
              color={isMatch ? "#eab308" : "#38bdf8"}
              emissive={isMatch ? "#ca8a04" : "#000000"}
              emissiveIntensity={0.4}
            />
          </RoundedBox>

          {/* Left Weight Box: p × q */}
          <group position={[-0.62, 0.30, 0]}>
            <RoundedBox args={[0.66, 0.44, 0.18]} radius={0.03}>
              <meshStandardMaterial color={isMatch ? "#047857" : "#0284c7"} />
            </RoundedBox>
            <FacePlate
              text={`p=${guessP}, q=${q}`}
              position={[0, 0.11, 0.095]}
              bgColor="#0f172a"
              borderColor="#7dd3fc"
              size={[0.60, 0.15]}
              fontPx={38}
            />
            <FacePlate
              text={`p×q = ${prod}`}
              position={[0, -0.09, 0.095]}
              bgColor={isMatch ? "#065f46" : "#1e293b"}
              borderColor={isMatch ? "#fde047" : "#fda4af"}
              size={[0.60, 0.16]}
              fontPx={40}
            />
          </group>

          {/* Right Target Weight Box: c */}
          <group position={[0.62, 0.30, 0]}>
            <RoundedBox args={[0.62, 0.44, 0.18]} radius={0.03}>
              <meshStandardMaterial color="#4338ca" />
            </RoundedBox>
            <FacePlate
              text="Target ac"
              position={[0, 0.11, 0.095]}
              bgColor="#1e1b4b"
              borderColor="#c7d2fe"
              size={[0.56, 0.15]}
              fontPx={38}
            />
            <FacePlate
              text={`c = ${spec.c}`}
              position={[0, -0.09, 0.095]}
              bgColor="#312e81"
              borderColor="#fde047"
              size={[0.56, 0.16]}
              fontPx={42}
            />
          </group>
        </group>
      </group>

      {/* RIGHT: Live Factor Split Pedestal */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.26, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color={isMatch ? "#064e3b" : "#312e81"} roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`Sum: (${guessP}) + (${q}) = ${spec.b} ✓`}
          position={[0, 0.36, 0.105]}
          bgColor="#0f172a"
          borderColor="#6ee7b7"
          size={[1.14, 0.20]}
          fontPx={38}
        />
        <FacePlate
          text={isMatch ? `Product = ${spec.c} EXACT ✓!` : `Product = ${prod} ≠ ${spec.c}`}
          position={[0, 0.04, 0.105]}
          bgColor={isMatch ? "#047857" : "#9f1239"}
          borderColor={isMatch ? "#fde047" : "#fda4af"}
          size={[1.14, 0.22]}
          fontPx={38}
        />
        <FacePlate
          text={
            isMatch
              ? `${fmtFactor(guessP)}${fmtFactor(q)} = 0 ✓`
              : `Slide p to hit p×q = ${spec.c}`
          }
          position={[0, -0.32, 0.105]}
          bgColor={isMatch ? "#854d0e" : "#1e1b4b"}
          borderColor={isMatch ? "#fde047" : "#a5b4fc"}
          size={[1.14, 0.22]}
          fontPx={36}
        />
      </group>
    </>
  );
}

function SpecialFactorsView({ constK }: { constK: number }) {
  // Interactive x² = constK (-4..9) showing why 2 real roots for k>0, 1 for k=0, 0 for k<0
  const bx = -0.62;
  const by = 0.96;
  const sx = 0.24;
  const sy = 0.09;
  const yZero = 4.2;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    bx + mx * sx,
    by + (my - yZero) * sy,
    z,
  ];

  const parabolaPts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -3.1; x <= 3.11; x += 0.12) {
      const y = x * x;
      if (y <= 9.8) {
        arr.push([bx + x * sx, by + (y - yZero) * sy, 0.04]);
      }
    }
    return arr;
  }, [bx, by, sx, sy, yZero]);

  const rootX = constK >= 0 ? Math.sqrt(constK) : 0;
  const rootLabel =
    constK > 0
      ? Number.isInteger(rootX)
        ? `x = ±${rootX} ✓`
        : `x = ±√${constK} ✓`
      : constK === 0
        ? "x = 0 (Equal Root)"
        : "No Real Roots ✗";

  const statusColor = constK > 0 ? "#10b981" : constK === 0 ? "#eab308" : "#f43f5e";

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`Special Form: x² = ${constK}   (y = x² vs y = ${constK})`}
        position={[0, 1.94, 0.02]}
        bgColor="#1e293b"
        borderColor={statusColor}
        size={[2.56, 0.18]}
        fontPx={40}
      />

      {/* LEFT: y = x² Parabola vs Sliding y = k Horizontal Line */}
      <group rotation={[-0.06, 0.08, 0]}>
        <RoundedBox args={[1.88, 1.48, 0.08]} radius={0.035} position={[bx, by, -0.045]}>
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </RoundedBox>
        <mesh position={[bx, by, -0.002]}>
          <planeGeometry args={[1.76, 1.36]} />
          <meshStandardMaterial color="#172554" opacity={0.68} transparent />
        </mesh>

        {/* X-Axis y = 0 & Y-Axis x = 0 */}
        <Line points={[toW(-3.2, 0, 0.015), toW(3.2, 0, 0.015)]} color="#f8fafc" lineWidth={2.5} />
        <Line points={[toW(0, -4.2, 0.012), toW(0, 9.6, 0.012)]} color="#94a3b8" lineWidth={1.8} />

        {/* Fixed Parabola y = x² */}
        <Line points={parabolaPts} color="#38bdf8" lineWidth={4.5} />

        {/* Sliding Horizontal Line y = constK */}
        <Line
          points={[toW(-3.1, constK, 0.05), toW(3.1, constK, 0.05)]}
          color={statusColor}
          lineWidth={4}
        />

        {/* Real Intersections */}
        {constK > 0 &&
          [-rootX, rootX].map((rx, idx) => (
            <group key={`sp-rt-${idx}`}>
              <mesh position={toW(rx, constK, 0.08)}>
                <sphereGeometry args={[0.062, 18, 18]} />
                <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.7} />
              </mesh>
              <Line
                points={[toW(rx, 0, 0.04), toW(rx, constK, 0.04)]}
                color="#fde047"
                lineWidth={2}
                dashed
                dashSize={0.04}
                gapSize={0.03}
              />
            </group>
          ))}
        {constK === 0 && (
          <mesh position={toW(0, 0, 0.08)}>
            <sphereGeometry args={[0.068, 18, 18]} />
            <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.75} />
          </mesh>
        )}
      </group>

      {/* RIGHT: Special Form Rules Card */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.26, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color="#1e1b4b" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={rootLabel}
          position={[0, 0.36, 0.105]}
          bgColor={constK > 0 ? "#047857" : constK === 0 ? "#854d0e" : "#9f1239"}
          borderColor={statusColor}
          size={[1.14, 0.22]}
          fontPx={42}
        />
        <FacePlate
          text={
            constK > 0
              ? `(x+√${constK})(x−√${constK}) = 0`
              : constK === 0
                ? "Touches vertex (0, 0)"
                : "x² ≥ 0 never hits negative!"
          }
          position={[0, 0.04, 0.105]}
          bgColor="#0f172a"
          borderColor="#a5b4fc"
          size={[1.14, 0.20]}
          fontPx={34}
        />
        <FacePlate
          text="Trap: 3y²=15y ⇒ y(3y−15)=0 ✓"
          position={[0, -0.32, 0.105]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          size={[1.14, 0.21]}
          fontPx={34}
        />
      </group>
    </>
  );
}

const DIV_PRESETS = [
  {
    title: "p.38 Ex(1): 5x² − 4x − 3 = 0  (a = 5)",
    stages: [
      "Step 0 (Raw): 5x² − 4x − 3 = 0",
      "Step 1 (÷5): x² − (4/5)x − 3/5 = 0",
      "Step 2 (+4/25): (x − 2/5)² = 19/25",
      "Step 3 (±√): x = (2 ± √19) / 5 ✓",
    ],
    leadA: "a = 5",
    halfSq: "k = (2/5)² = 4/25",
    roots: "x = (2 ± √19)/5",
  },
  {
    title: "Set 2.3 Q4: 9y² − 12y + 2 = 0  (a = 9)",
    stages: [
      "Step 0 (Raw): 9y² − 12y + 2 = 0",
      "Step 1 (÷9): y² − (4/3)y + 2/9 = 0",
      "Step 2 (+4/9): (y − 2/3)² = 2/9",
      "Step 3 (±√): y = (2 ± √2) / 3 ✓",
    ],
    leadA: "a = 9",
    halfSq: "k = (2/3)² = 4/9",
    roots: "y = (2 ± √2)/3",
  },
];

function DivideByAView({ divStage, divEqIdx }: { divStage: number; divEqIdx: number }) {
  const spec = DIV_PRESETS[divEqIdx] ?? DIV_PRESETS[0];

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={spec.title}
        position={[0, 1.94, 0.02]}
        bgColor="#1e293b"
        borderColor="#a5b4fc"
        size={[2.46, 0.18]}
        fontPx={40}
      />

      {/* LEFT: 4-Tier Pipeline Stepped Blocks Highlighting Active Stage */}
      <group position={[-0.64, 0.96, 0]} rotation={[0, 0.08, 0]}>
        {spec.stages.map((txt, idx) => {
          const isCurrent = idx === divStage;
          const isPast = idx < divStage;
          const yPos = 0.56 - idx * 0.38;
          return (
            <group key={txt} position={[0, yPos, isCurrent ? 0.10 : 0]}>
              <RoundedBox args={[1.66, 0.28, 0.16]} radius={0.03}>
                <meshStandardMaterial
                  color={isCurrent ? "#4f46e5" : isPast ? "#059669" : "#334155"}
                  emissive={isCurrent ? "#4338ca" : "#000000"}
                  emissiveIntensity={isCurrent ? 0.45 : 0}
                />
              </RoundedBox>
              <FacePlate
                text={txt}
                position={[0, 0, 0.085]}
                bgColor={isCurrent ? "#312e81" : isPast ? "#065f46" : "#0f172a"}
                borderColor={isCurrent ? "#fde047" : isPast ? "#6ee7b7" : "#64748b"}
                size={[1.58, 0.22]}
                fontPx={34}
              />
            </group>
          );
        })}
      </group>

      {/* RIGHT: Live Lead-Coeff Anchor Pedestal */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.24, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color="#1e1b4b" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={divStage === 0 ? `Problem: ${spec.leadA} ≠ 1` : "Lead Coeff Scaled to 1 ✓"}
          position={[0, 0.36, 0.105]}
          bgColor={divStage >= 1 ? "#047857" : "#9f1239"}
          borderColor={divStage >= 1 ? "#6ee7b7" : "#fda4af"}
          size={[1.12, 0.21]}
          fontPx={38}
        />
        <FacePlate
          text={divStage >= 2 ? spec.halfSq : "Next: Compute k = (b/2a)²"}
          position={[0, 0.04, 0.105]}
          bgColor={divStage >= 2 ? "#854d0e" : "#0f172a"}
          borderColor="#fde047"
          size={[1.12, 0.21]}
          fontPx={38}
        />
        <FacePlate
          text={divStage >= 3 ? spec.roots : `Stage ${divStage} / 3`}
          position={[0, -0.32, 0.105]}
          bgColor={divStage >= 3 ? "#065f46" : "#312e81"}
          borderColor={divStage >= 3 ? "#fde047" : "#a5b4fc"}
          size={[1.12, 0.21]}
          fontPx={38}
        />
      </group>
    </>
  );
}

function QuadSquareScene({
  mode,
  squareB,
  tilePct,
  guessP,
  splitEqIdx,
  constK,
  divStage,
  divEqIdx,
  controlsRef,
}: QuadSquareStageProps & {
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
  }, [squareB, tilePct, guessP, splitEqIdx, constK, divStage, divEqIdx, invalidate]);

  return (
    <>
      {mode === "split-middle" ? (
        <SplitMiddleView guessP={guessP} splitEqIdx={splitEqIdx} />
      ) : mode === "special-factors" ? (
        <SpecialFactorsView constK={constK} />
      ) : mode === "divide-by-a" ? (
        <DivideByAView divStage={divStage} divEqIdx={divEqIdx} />
      ) : (
        <SquareTileView squareB={squareB} tilePct={tilePct} />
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

export function QuadSquareStage(props: QuadSquareStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const spec = SPLIT_PRESETS[props.splitEqIdx] ?? SPLIT_PRESETS[0];
  const q = spec.b - props.guessP;

  const hudTitle =
    props.mode === "split-middle"
      ? `p=${props.guessP}, q=${q} ⇒ p×q=${props.guessP * q}${
          props.guessP * q === spec.c ? " ✓!" : ` (Need ${spec.c})`
        }`
      : props.mode === "special-factors"
        ? `x² = ${props.constK} ⇒ ${
            props.constK > 0
              ? "2 Real Roots ✓"
              : props.constK === 0
                ? "x = 0"
                : "No Real Roots ✗"
          }`
        : props.mode === "divide-by-a"
          ? `÷a Method: Stage ${props.divStage} / 3`
          : `Complete (x+${props.squareB / 2})² (${props.tilePct}%)`;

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
        <QuadSquareScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
