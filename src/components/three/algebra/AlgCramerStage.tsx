"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg1M3Mode, CramerDetFocus } from "@/data/chapters/linear-cramer";

export interface AlgCramerStageProps {
  mode: Alg1M3Mode;
  topLeftA: number; // -2..7 slider for cross-det mode (default 5 -> p.10 Ex 1)
  detFocus: CramerDetFocus; // D | Dx | Dy for cramer-swap mode
}

function LabelSprite({
  text,
  position,
  bgColor = "#0f172a",
  borderColor = "#e2e8f0",
  scale = [0.76, 0.17, 1],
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
      ctx.font = "bold 42px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, cw / 2, ch / 2 + 1, cw - 26);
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

function CrossDetView({ topLeftA }: { topLeftA: number }) {
  // Textbook p. 10 Ex. (1): |a  3 ; 7  9| = (a * 9) - (3 * 7)
  const b = 3;
  const c = 7;
  const d = 9;
  const ad = topLeftA * d;
  const bc = b * c; // 21
  const val = ad - bc;

  return (
    <>
      <ambientLight intensity={0.92} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, -0.06, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      {/* LEFT SIDE: 3D 2x2 Determinant Brackets & Diagonal Arrows */}
      <group>
        {/* Backing plate */}
        <RoundedBox args={[1.42, 1.38, 0.05]} radius={0.04} position={[-0.64, 0.96, -0.06]}>
          <meshStandardMaterial color="#0f172a" roughness={0.65} />
        </RoundedBox>

        {/* Left & Right Vertical Determinant Bars |  | */}
        <RoundedBox args={[0.055, 1.24, 0.08]} radius={0.015} position={[-1.24, 0.96, 0.02]}>
          <meshStandardMaterial color="#e2e8f0" metalness={0.35} roughness={0.3} />
        </RoundedBox>
        <RoundedBox args={[0.055, 1.24, 0.08]} radius={0.015} position={[-0.04, 0.96, 0.02]}>
          <meshStandardMaterial color="#e2e8f0" metalness={0.35} roughness={0.3} />
        </RoundedBox>

        {/* Primary Diagonal (a -> d) */}
        <Line
          points={[
            [-0.92, 1.24, 0.04],
            [-0.36, 0.68, 0.04],
          ]}
          color="#34d399"
          lineWidth={4.5}
        />
        <mesh position={[-0.36, 0.68, 0.045]} rotation={[0, 0, Math.PI * 0.75]}>
          <coneGeometry args={[0.055, 0.14, 16]} />
          <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.6} />
        </mesh>

        {/* Secondary Diagonal (b -> c) */}
        <Line
          points={[
            [-0.36, 1.24, 0.035],
            [-0.92, 0.68, 0.035],
          ]}
          color="#fb7185"
          lineWidth={4.5}
        />
        <mesh position={[-0.92, 0.68, 0.04]} rotation={[0, 0, -Math.PI * 0.75]}>
          <coneGeometry args={[0.055, 0.14, 16]} />
          <meshStandardMaterial color="#fb7185" emissive="#e11d48" emissiveIntensity={0.6} />
        </mesh>

        {/* Four 3D Entry Tiles */}
        <RoundedBox args={[0.38, 0.34, 0.08]} radius={0.03} position={[-0.92, 1.24, 0.03]}>
          <meshStandardMaterial color="#0284c7" emissive="#0369a1" emissiveIntensity={0.35} />
        </RoundedBox>
        <LabelSprite
          text={`a=${topLeftA}`}
          position={[-0.92, 1.24, 0.1]}
          bgColor="#0369a1"
          borderColor="#fef08a"
          scale={[0.42, 0.22, 1]}
        />

        <RoundedBox args={[0.38, 0.34, 0.08]} radius={0.03} position={[-0.36, 1.24, 0.03]}>
          <meshStandardMaterial color="#be123c" />
        </RoundedBox>
        <LabelSprite
          text={`b=${b}`}
          position={[-0.36, 1.24, 0.1]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          scale={[0.42, 0.22, 1]}
        />

        <RoundedBox args={[0.38, 0.34, 0.08]} radius={0.03} position={[-0.92, 0.68, 0.03]}>
          <meshStandardMaterial color="#be123c" />
        </RoundedBox>
        <LabelSprite
          text={`c=${c}`}
          position={[-0.92, 0.68, 0.1]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          scale={[0.42, 0.22, 1]}
        />

        <RoundedBox args={[0.38, 0.34, 0.08]} radius={0.03} position={[-0.36, 0.68, 0.03]}>
          <meshStandardMaterial color="#047857" />
        </RoundedBox>
        <LabelSprite
          text={`d=${d}`}
          position={[-0.36, 0.68, 0.1]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          scale={[0.42, 0.22, 1]}
        />

        <LabelSprite
          text="Determinant: |a b; c d|"
          position={[-0.64, 1.80, 0.1]}
          bgColor="#1e293b"
          borderColor="#7dd3fc"
          scale={[1.18, 0.18, 1]}
        />
        <LabelSprite
          text="Degree = 2 (2 Rows × 2 Cols)"
          position={[-0.64, 0.12, 0.1]}
          bgColor="#0f172a"
          borderColor="#94a3b8"
          scale={[1.22, 0.17, 1]}
        />
      </group>

      {/* RIGHT SIDE: Live ad - bc Evaluation Card */}
      <group position={[0.78, 0.96, 0]}>
        <RoundedBox args={[1.16, 1.38, 0.06]} radius={0.04} position={[0, 0, -0.04]}>
          <meshStandardMaterial color="#0f172a" roughness={0.65} />
        </RoundedBox>

        <LabelSprite
          text="Formula: (a×d) − (b×c)"
          position={[0, 0.52, 0.08]}
          bgColor="#1e293b"
          borderColor="#c7d2fe"
          scale={[1.06, 0.18, 1]}
        />

        <RoundedBox args={[1.02, 0.28, 0.06]} radius={0.03} position={[0, 0.22, 0.02]}>
          <meshStandardMaterial color="#047857" />
        </RoundedBox>
        <LabelSprite
          text={`ad = (${topLeftA})×9 = ${ad}`}
          position={[0, 0.22, 0.09]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          scale={[0.98, 0.18, 1]}
        />

        <RoundedBox args={[1.02, 0.28, 0.06]} radius={0.03} position={[0, -0.10, 0.02]}>
          <meshStandardMaterial color="#be123c" />
        </RoundedBox>
        <LabelSprite
          text={`−bc = −(3×7) = −${bc}`}
          position={[0, -0.10, 0.09]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          scale={[0.98, 0.18, 1]}
        />

        <RoundedBox args={[1.04, 0.32, 0.07]} radius={0.035} position={[0, -0.46, 0.03]}>
          <meshStandardMaterial color={val === 24 ? "#a16207" : "#4338ca"} />
        </RoundedBox>
        <LabelSprite
          text={`Value A = ${val}${val === 24 ? " (Ex.1 ✓)" : ""}`}
          position={[0, -0.46, 0.1]}
          bgColor={val === 24 ? "#854d0e" : "#3730a3"}
          borderColor="#fef08a"
          scale={[1.02, 0.19, 1]}
        />
      </group>
    </>
  );
}

function ColumnPillar({
  x,
  yCenter,
  header,
  topVal,
  botVal,
  color,
  borderColor,
  dimmed = false,
}: {
  x: number;
  yCenter: number;
  header: string;
  topVal: string;
  botVal: string;
  color: string;
  borderColor: string;
  dimmed?: boolean;
}) {
  return (
    <group position={[x, yCenter, 0]}>
      <RoundedBox args={[0.38, 0.92, 0.14]} radius={0.03} position={[0, 0, 0]}>
        <meshStandardMaterial
          color={dimmed ? "#1e293b" : color}
          transparent
          opacity={dimmed ? 0.38 : 0.95}
          roughness={0.4}
        />
      </RoundedBox>
      <LabelSprite
        text={header}
        position={[0, 0.58, 0.1]}
        bgColor={dimmed ? "#1e293b" : color}
        borderColor={dimmed ? "#64748b" : borderColor}
        scale={[0.32, 0.16, 1]}
      />
      <LabelSprite
        text={topVal}
        position={[0, 0.20, 0.1]}
        bgColor="#0f172a"
        borderColor={dimmed ? "#475569" : borderColor}
        scale={[0.32, 0.18, 1]}
      />
      <LabelSprite
        text={botVal}
        position={[0, -0.20, 0.1]}
        bgColor="#0f172a"
        borderColor={dimmed ? "#475569" : borderColor}
        scale={[0.32, 0.18, 1]}
      />
    </group>
  );
}

function CramerSwapView({ detFocus }: { detFocus: CramerDetFocus }) {
  // Textbook p. 14 Solved Ex.: 5x + 3y = -11 ; 2x + 4y = -10
  // Columns: a=[5, 2], b=[3, 4], c=[-11, -10]
  // D = |5 3; 2 4| = 14; Dx = |-11 3; -10 4| = -14; Dy = |5 -11; 2 -10| = -28
  const col1 =
    detFocus === "Dx"
      ? { header: "c (swapped)", top: "-11", bot: "-10", color: "#b45309", border: "#fcd34d" }
      : { header: "a (x-col)", top: "5", bot: "2", color: "#0369a1", border: "#7dd3fc" };
  const col2 =
    detFocus === "Dy"
      ? { header: "c (swapped)", top: "-11", bot: "-10", color: "#b45309", border: "#fcd34d" }
      : { header: "b (y-col)", top: "3", bot: "4", color: "#047857", border: "#6ee7b7" };

  const titleBadge =
    detFocus === "D"
      ? "D = [a | b] (Omit c)"
      : detFocus === "Dx"
        ? "Dx = [c | b] (c replaces a!)"
        : "Dy = [a | c] (c replaces b!)";

  const calcText =
    detFocus === "D"
      ? "D = 20 − 6 = 14"
      : detFocus === "Dx"
        ? "Dx = -44 − (-30) = -14"
        : "Dy = -50 − (-22) = -28";

  const ratioText =
    detFocus === "D"
      ? "Denominator D = 14 ≠ 0"
      : detFocus === "Dx"
        ? "x = Dx / D = -14 / 14 = -1 ✓"
        : "y = Dy / D = -28 / 14 = -2 ✓";

  return (
    <>
      <ambientLight intensity={0.92} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, -0.06, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      {/* LEFT SIDE: 3 Source Columns (a, b, c) */}
      <group>
        <LabelSprite
          text="Step 1: 3 Columns (a, b, c)"
          position={[-0.78, 1.80, 0.1]}
          bgColor="#1e293b"
          borderColor="#cbd5e1"
          scale={[1.18, 0.17, 1]}
        />

        <ColumnPillar
          x={-1.22}
          yCenter={0.96}
          header="col a"
          topVal="5"
          botVal="2"
          color="#0369a1"
          borderColor="#7dd3fc"
          dimmed={detFocus === "Dx"}
        />
        <ColumnPillar
          x={-0.78}
          yCenter={0.96}
          header="col b"
          topVal="3"
          botVal="4"
          color="#047857"
          borderColor="#6ee7b7"
          dimmed={detFocus === "Dy"}
        />
        <ColumnPillar
          x={-0.34}
          yCenter={0.96}
          header="col c"
          topVal="-11"
          botVal="-10"
          color="#b45309"
          borderColor="#fcd34d"
          dimmed={detFocus === "D"}
        />

        <LabelSprite
          text="5x+3y=-11 & 2x+4y=-10"
          position={[-0.78, 0.18, 0.1]}
          bgColor="#0f172a"
          borderColor="#94a3b8"
          scale={[1.22, 0.17, 1]}
        />
      </group>

      {/* Center Transition Arrow */}
      <group position={[-0.01, 0.96, 0.05]}>
        <Line
          points={[
            [-0.1, 0, 0],
            [0.12, 0, 0],
          ]}
          color="#fbbf24"
          lineWidth={3.5}
        />
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.048, 0.12, 16]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
      </group>

      {/* RIGHT SIDE: Swapped 2x2 Determinant */}
      <group>
        <LabelSprite
          text={titleBadge}
          position={[0.74, 1.80, 0.1]}
          bgColor={detFocus === "D" ? "#3730a3" : "#92400e"}
          borderColor="#fef08a"
          scale={[1.22, 0.18, 1]}
        />

        {/* Determinant vertical bars */}
        <RoundedBox args={[0.045, 1.06, 0.08]} radius={0.015} position={[0.20, 0.96, 0.02]}>
          <meshStandardMaterial color="#e2e8f0" metalness={0.35} />
        </RoundedBox>
        <RoundedBox args={[0.045, 1.06, 0.08]} radius={0.015} position={[1.28, 0.96, 0.02]}>
          <meshStandardMaterial color="#e2e8f0" metalness={0.35} />
        </RoundedBox>

        <ColumnPillar
          x={0.48}
          yCenter={0.96}
          header={col1.header}
          topVal={col1.top}
          botVal={col1.bot}
          color={col1.color}
          borderColor={col1.border}
        />
        <ColumnPillar
          x={1.00}
          yCenter={0.96}
          header={col2.header}
          topVal={col2.top}
          botVal={col2.bot}
          color={col2.color}
          borderColor={col2.border}
        />

        <LabelSprite
          text={calcText}
          position={[0.74, 0.30, 0.1]}
          bgColor="#1e293b"
          borderColor="#cbd5e1"
          scale={[1.18, 0.17, 1]}
        />
        <LabelSprite
          text={ratioText}
          position={[0.74, 0.08, 0.1]}
          bgColor={detFocus === "D" ? "#312e81" : "#065f46"}
          borderColor="#fef08a"
          scale={[1.22, 0.18, 1]}
        />
      </group>
    </>
  );
}

function StdFormTrapView() {
  // Textbook p. 14 Activity 1: y + 2x - 19 = 0 ; 2x - 3y + 3 = 0 -> 2x + y = 19 ; 2x - 3y = -3
  return (
    <>
      <ambientLight intensity={0.92} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, -0.06, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      {/* LEFT CARD: TRAP (Raw order) */}
      <group position={[-0.78, 0.96, 0]}>
        <RoundedBox args={[1.24, 1.38, 0.06]} radius={0.04} position={[0, 0, -0.04]}>
          <meshStandardMaterial color="#450a0a" roughness={0.65} />
        </RoundedBox>
        <LabelSprite
          text="TRAP ❌ Swapped Order"
          position={[0, 0.80, 0.09]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          scale={[1.18, 0.18, 1]}
        />
        <LabelSprite
          text="Eq 1:  y + 2x − 19 = 0"
          position={[0, 0.36, 0.09]}
          bgColor="#1e293b"
          borderColor="#fda4af"
          scale={[1.12, 0.17, 1]}
        />
        <LabelSprite
          text="Eq 2: 2x − 3y + 3 = 0"
          position={[0, 0.10, 0.09]}
          bgColor="#1e293b"
          borderColor="#fda4af"
          scale={[1.12, 0.17, 1]}
        />
        <LabelSprite
          text="Wrong Cols: (1, 2) vs (2, -3)"
          position={[0, -0.22, 0.09]}
          bgColor="#881337"
          borderColor="#fda4af"
          scale={[1.14, 0.17, 1]}
        />
        <LabelSprite
          text="Gives D = -7 (WRONG ❌)"
          position={[0, -0.50, 0.09]}
          bgColor="#9f1239"
          borderColor="#fef08a"
          scale={[1.12, 0.18, 1]}
        />
      </group>

      {/* Center Fix Arrow */}
      <group position={[0.02, 0.96, 0.05]}>
        <Line
          points={[
            [-0.1, 0, 0],
            [0.12, 0, 0],
          ]}
          color="#38bdf8"
          lineWidth={4}
        />
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.05, 0.13, 16]} />
          <meshStandardMaterial color="#38bdf8" />
        </mesh>
        <LabelSprite
          text="ax+by=c"
          position={[0, 0.24, 0.1]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[0.52, 0.16, 1]}
        />
      </group>

      {/* RIGHT CARD: CORRECT Aligned ax + by = c */}
      <group position={[0.82, 0.96, 0]}>
        <RoundedBox args={[1.24, 1.38, 0.06]} radius={0.04} position={[0, 0, -0.04]}>
          <meshStandardMaterial color="#052e16" roughness={0.65} />
        </RoundedBox>
        <LabelSprite
          text="CORRECT ✓ Aligned Columns"
          position={[0, 0.80, 0.09]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          scale={[1.20, 0.18, 1]}
        />
        <LabelSprite
          text="Eq 1:  2x + 1y = 19"
          position={[0, 0.36, 0.09]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[1.12, 0.17, 1]}
        />
        <LabelSprite
          text="Eq 2:  2x − 3y = -3"
          position={[0, 0.10, 0.09]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[1.12, 0.17, 1]}
        />
        <LabelSprite
          text="Cols: a=(2,2)  b=(1,-3)"
          position={[0, -0.22, 0.09]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          scale={[1.14, 0.17, 1]}
        />
        <LabelSprite
          text="D = -6 − 2 = -8 (Exact ✓)"
          position={[0, -0.50, 0.09]}
          bgColor="#a16207"
          borderColor="#fef08a"
          scale={[1.14, 0.18, 1]}
        />
      </group>
    </>
  );
}

function ZeroDCheckView() {
  // Textbook p. 16 "Let's think": What if D = 0?
  return (
    <>
      <ambientLight intensity={0.92} />
      <directionalLight position={[3, 6, 5]} intensity={1.05} />
      <Grid
        position={[0, -0.06, 0]}
        args={[8, 8]}
        cellSize={0.5}
        cellColor="#334155"
        sectionColor="#475569"
        fadeDistance={7}
      />

      <LabelSprite
        text="p.16 Think: What Happens When D = 0?"
        position={[0, 1.84, 0.1]}
        bgColor="#312e81"
        borderColor="#c7d2fe"
        scale={[1.88, 0.18, 1]}
      />

      {/* LEFT: D=0 AND Dx=Dy=0 -> Coincident (Infinite Solutions) */}
      <group position={[-0.78, 0.90, 0]}>
        <RoundedBox args={[1.34, 1.38, 0.06]} radius={0.04} position={[0, 0, -0.04]}>
          <meshStandardMaterial color="#0f172a" roughness={0.65} />
        </RoundedBox>
        <LabelSprite
          text="Case 1: D=0, Dx=0, Dy=0"
          position={[0, 0.52, 0.09]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          scale={[1.22, 0.17, 1]}
        />
        <LabelSprite
          text="x+2y=4 ; 3x+6y=12"
          position={[0, 0.28, 0.09]}
          bgColor="#1e293b"
          borderColor="#7dd3fc"
          scale={[1.16, 0.16, 1]}
        />

        {/* Two overlapping glowing collinear rods */}
        <Line
          points={[
            [-0.48, -0.14, 0.04],
            [0.48, 0.08, 0.04],
          ]}
          color="#38bdf8"
          lineWidth={6}
        />
        <Line
          points={[
            [-0.40, -0.12, 0.065],
            [0.40, 0.06, 0.065],
          ]}
          color="#facc15"
          lineWidth={2.5}
          dashed
          dashSize={0.05}
          gapSize={0.04}
        />

        <LabelSprite
          text="Coincident Single Line"
          position={[0, -0.32, 0.09]}
          bgColor="#1e293b"
          borderColor="#bae6fd"
          scale={[1.18, 0.16, 1]}
        />
        <LabelSprite
          text="∞ Infinitely Many Sols"
          position={[0, -0.54, 0.09]}
          bgColor="#0284c7"
          borderColor="#fef08a"
          scale={[1.20, 0.17, 1]}
        />
      </group>

      {/* RIGHT: D=0 AND Dx!=0 -> Parallel (0 Solutions) */}
      <group position={[0.78, 0.90, 0]}>
        <RoundedBox args={[1.34, 1.38, 0.06]} radius={0.04} position={[0, 0, -0.04]}>
          <meshStandardMaterial color="#0f172a" roughness={0.65} />
        </RoundedBox>
        <LabelSprite
          text="Case 2: D=0, Dx=8 ≠ 0"
          position={[0, 0.52, 0.09]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          scale={[1.22, 0.17, 1]}
        />
        <LabelSprite
          text="x−2y=4 ; 2x−4y=12"
          position={[0, 0.28, 0.09]}
          bgColor="#1e293b"
          borderColor="#fda4af"
          scale={[1.16, 0.16, 1]}
        />

        {/* Two separated parallel 3D rails */}
        <Line
          points={[
            [-0.48, -0.02, 0.05],
            [0.48, 0.16, 0.05],
          ]}
          color="#34d399"
          lineWidth={4.2}
        />
        <Line
          points={[
            [-0.48, -0.22, 0.05],
            [0.48, -0.04, 0.05],
          ]}
          color="#fb7185"
          lineWidth={4.2}
        />

        <LabelSprite
          text="Parallel Tracks (Never Meet)"
          position={[0, -0.34, 0.09]}
          bgColor="#1e293b"
          borderColor="#fda4af"
          scale={[1.22, 0.16, 1]}
        />
        <LabelSprite
          text="No Common Solution (∅)"
          position={[0, -0.54, 0.09]}
          bgColor="#be123c"
          borderColor="#fef08a"
          scale={[1.22, 0.17, 1]}
        />
      </group>
    </>
  );
}

function CramerScene({
  mode,
  topLeftA,
  detFocus,
  controlsRef,
}: AlgCramerStageProps & {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;
    cam.position.set(0, 1.04, 4.75);
    controls.target.set(0, 0.9, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate]);

  useEffect(() => {
    invalidate();
  }, [topLeftA, detFocus, invalidate]);

  return (
    <>
      {mode === "cramer-swap" ? (
        <CramerSwapView detFocus={detFocus} />
      ) : mode === "std-form-trap" ? (
        <StdFormTrapView />
      ) : mode === "zero-d-check" ? (
        <ZeroDCheckView />
      ) : (
        <CrossDetView topLeftA={topLeftA} />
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

export function AlgCramerStage(props: AlgCramerStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const hudTitle =
    props.mode === "cramer-swap"
      ? `Cramer Columns: Viewing ${props.detFocus} (5x+3y=-11, 2x+4y=-10)`
      : props.mode === "std-form-trap"
        ? "p.14 Trap Check: Rewrite as ax + by = c Before Determinants"
        : props.mode === "zero-d-check"
          ? "p.16 Singular Check: D = 0 → Coincident (∞) vs Parallel (0)"
          : `2×2 Determinant: a = ${props.topLeftA} ⇒ Value = ${
              props.topLeftA * 9 - 21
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
        camera={{ position: [0, 1.04, 4.75], fov: 44 }}
      >
        <CramerScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
