"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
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

/** 3D surface-mounted plaque that rotates and depth-sorts cleanly with its geometry. */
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

/** Smooth 3D cubic-bezier arch tube with arrowhead cone for column/term swaps. */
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
        <coneGeometry args={[0.045, 0.12, 16]} />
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

function CrossDetView({ topLeftA }: { topLeftA: number }) {
  // Textbook p. 10 Ex. (1): |a 3 ; 7 9| = (a * 9) - (3 * 7)
  const b = 3;
  const c = 7;
  const d = 9;
  const ad = topLeftA * d; // -18..63
  const bc = b * c; // 21
  const val = ad - bc;

  // Scale towers around zero-baseline y=0.72 so positive towers rise & negative values hang below!
  const baselineY = 0.72;
  const unitH = 0.0135; // 63 * 0.0135 = 0.85 height max
  const adH = Math.max(0.14, Math.abs(ad) * unitH);
  const adSign = ad >= 0 ? 1 : -1;
  const bcH = bc * unitH; // ~0.28
  const valH = Math.max(0.14, Math.abs(val) * unitH);
  const valSign = val >= 0 ? 1 : -1;

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      {/* LEFT SCULPTURE: 3D Determinant Matrix Pedestal & Layered Cross Diagonals */}
      <group position={[-0.78, 0.94, 0]} rotation={[0, 0.14, 0]}>
        <RoundedBox args={[1.46, 0.14, 0.44]} radius={0.03} position={[0, -0.78, 0]}>
          <meshStandardMaterial color="#1e293b" metalness={0.3} roughness={0.5} />
        </RoundedBox>

        {/* Left & Right 3D Metallic Bars |  | */}
        <RoundedBox args={[0.075, 1.32, 0.20]} radius={0.02} position={[-0.62, 0, 0]}>
          <meshStandardMaterial color="#e2e8f0" metalness={0.55} roughness={0.25} />
        </RoundedBox>
        <RoundedBox args={[0.075, 1.32, 0.20]} radius={0.02} position={[0.62, 0, 0]}>
          <meshStandardMaterial color="#e2e8f0" metalness={0.55} roughness={0.25} />
        </RoundedBox>

        {/* Primary Diagonal 3D Tube (a -> d) crossing clearly through center gap */}
        <SwapArc
          start={[-0.20, 0.21, 0.07]}
          control={[0, 0.01, 0.09]}
          end={[0.20, -0.21, 0.07]}
          color="#34d399"
          lineWidth={5}
        />

        {/* Secondary Diagonal 3D Tube (b -> c) crossing behind at z=0.04 */}
        <SwapArc
          start={[0.20, 0.21, 0.04]}
          control={[0, 0.01, 0.04]}
          end={[-0.20, -0.21, 0.04]}
          color="#fb7185"
          lineWidth={5}
        />

        {/* 4 Thick Extruded Number Cubes with Surface FacePlates */}
        {[
          { x: -0.34, y: 0.32, txt: `a = ${topLeftA}`, bg: "#0369a1", bd: "#fef08a", cube: "#0284c7" },
          { x: 0.34, y: 0.32, txt: `b = ${b}`, bg: "#9f1239", bd: "#fda4af", cube: "#be123c" },
          { x: -0.34, y: -0.32, txt: `c = ${c}`, bg: "#9f1239", bd: "#fda4af", cube: "#be123c" },
          { x: 0.34, y: -0.32, txt: `d = ${d}`, bg: "#065f46", bd: "#6ee7b7", cube: "#047857" },
        ].map((item) => (
          <group key={item.txt} position={[item.x, item.y, 0]}>
            <RoundedBox args={[0.42, 0.36, 0.20]} radius={0.035}>
              <meshStandardMaterial color={item.cube} roughness={0.35} metalness={0.15} />
            </RoundedBox>
            <FacePlate
              text={item.txt}
              position={[0, 0, 0.105]}
              bgColor={item.bg}
              borderColor={item.bd}
              size={[0.38, 0.22]}
              fontPx={50}
            />
          </group>
        ))}

        <FacePlate
          text="|a b; c d| = ad − bc"
          position={[0, 0.80, 0.04]}
          bgColor="#1e293b"
          borderColor="#7dd3fc"
          size={[1.24, 0.20]}
          fontPx={46}
        />
        <FacePlate
          text="2 Rows × 2 Cols (Deg 2)"
          position={[0, -0.78, 0.225]}
          bgColor="#0f172a"
          borderColor="#94a3b8"
          size={[1.28, 0.14]}
          fontPx={40}
        />
      </group>

      {/* RIGHT SCULPTURE: 3D Magnitude Comparison Towers (+ad vs -bc vs Net A) */}
      <group position={[0.84, 0, 0]} rotation={[0, -0.14, 0]}>
        {/* Zero Baseline Deck */}
        <RoundedBox args={[1.56, 0.04, 0.44]} radius={0.015} position={[0, baselineY, 0]}>
          <meshStandardMaterial color="#cbd5e1" metalness={0.4} roughness={0.3} />
        </RoundedBox>
        <FacePlate
          text="0"
          position={[-0.86, baselineY, 0.14]}
          bgColor="#1e293b"
          borderColor="#94a3b8"
          size={[0.18, 0.14]}
          fontPx={40}
        />

        {/* Bar 1: +ad */}
        <RoundedBox
          args={[0.32, adH, 0.26]}
          radius={0.03}
          position={[-0.48, baselineY + adSign * (adH / 2), 0]}
        >
          <meshStandardMaterial color={ad >= 0 ? "#10b981" : "#f43f5e"} roughness={0.3} />
        </RoundedBox>
        <FacePlate
          text={`ad=${ad}`}
          position={[-0.48, baselineY + adSign * (adH + 0.14), 0.06]}
          bgColor={ad >= 0 ? "#065f46" : "#9f1239"}
          borderColor="#6ee7b7"
          size={[0.46, 0.18]}
          fontPx={44}
        />

        {/* Bar 2: -bc = -21 (always downward minus) */}
        <RoundedBox
          args={[0.32, bcH, 0.26]}
          radius={0.03}
          position={[0, baselineY - bcH / 2, 0]}
        >
          <meshStandardMaterial color="#e11d48" roughness={0.3} />
        </RoundedBox>
        <FacePlate
          text="-bc=-21"
          position={[0, baselineY - bcH - 0.14, 0.06]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          size={[0.48, 0.18]}
          fontPx={42}
        />

        {/* Bar 3: Net Result A = ad - bc */}
        <RoundedBox
          args={[0.34, valH, 0.28]}
          radius={0.035}
          position={[0.48, baselineY + valSign * (valH / 2), 0]}
        >
          <meshStandardMaterial
            color={val === 24 ? "#eab308" : "#6366f1"}
            emissive={val === 24 ? "#a16207" : "#3730a3"}
            emissiveIntensity={0.35}
            roughness={0.25}
          />
        </RoundedBox>
        <FacePlate
          text={`A=${val}${val === 24 ? " ✓" : ""}`}
          position={[0.48, baselineY + valSign * (valH + 0.16), 0.08]}
          bgColor={val === 24 ? "#854d0e" : "#3730a3"}
          borderColor="#fef08a"
          size={[0.50, 0.20]}
          fontPx={46}
        />

        <FacePlate
          text={`(${topLeftA}×9) − (3×7) = ${val}`}
          position={[0, 1.70, 0.02]}
          bgColor="#1e293b"
          borderColor="#fef08a"
          size={[1.26, 0.20]}
          fontPx={44}
        />
      </group>
    </>
  );
}

function MatrixPrismColumn({
  x,
  yCenter,
  z = 0,
  header,
  topVal,
  botVal,
  cubeColor,
  bgColor,
  borderColor,
  dimmed = false,
}: {
  x: number;
  yCenter: number;
  z?: number;
  header: string;
  topVal: string;
  botVal: string;
  cubeColor: string;
  bgColor: string;
  borderColor: string;
  dimmed?: boolean;
}) {
  return (
    <group position={[x, yCenter, z]}>
      {/* Main 3D Prism Pillar */}
      <RoundedBox args={[0.36, 0.96, 0.26]} radius={0.035}>
        <meshStandardMaterial
          color={dimmed ? "#1e293b" : cubeColor}
          transparent
          opacity={dimmed ? 0.38 : 0.96}
          roughness={0.35}
          metalness={0.15}
        />
      </RoundedBox>
      <FacePlate
        text={header}
        position={[0, 0.60, 0.05]}
        bgColor={dimmed ? "#1e293b" : bgColor}
        borderColor={dimmed ? "#64748b" : borderColor}
        size={[0.34, 0.16]}
        fontPx={44}
      />
      <FacePlate
        text={topVal}
        position={[0, 0.22, 0.135]}
        bgColor="#0f172a"
        borderColor={dimmed ? "#475569" : borderColor}
        size={[0.30, 0.20]}
        fontPx={56}
      />
      <FacePlate
        text={botVal}
        position={[0, -0.22, 0.135]}
        bgColor="#0f172a"
        borderColor={dimmed ? "#475569" : borderColor}
        size={[0.30, 0.20]}
        fontPx={56}
      />
    </group>
  );
}

function CramerSwapView({ detFocus }: { detFocus: CramerDetFocus }) {
  // Textbook p. 14 Solved Ex.: 5x + 3y = -11 ; 2x + 4y = -10
  const col1 =
    detFocus === "Dx"
      ? { header: "c→a", top: "-11", bot: "-10", cube: "#d97706", bg: "#b45309", bd: "#fcd34d" }
      : { header: "col a", top: "5", bot: "2", cube: "#0284c7", bg: "#0369a1", bd: "#7dd3fc" };
  const col2 =
    detFocus === "Dy"
      ? { header: "c→b", top: "-11", bot: "-10", cube: "#d97706", bg: "#b45309", bd: "#fcd34d" }
      : { header: "col b", top: "3", bot: "4", cube: "#059669", bg: "#047857", bd: "#6ee7b7" };

  const titleBadge =
    detFocus === "D"
      ? "D = [a | b] (Omit c)"
      : detFocus === "Dx"
        ? "Dx = [c | b] (c swaps a)"
        : "Dy = [a | c] (c swaps b)";

  const resultLine =
    detFocus === "D"
      ? "D = 20 − 6 = 14 (≠ 0 ✓)"
      : detFocus === "Dx"
        ? "Dx = -14 ⇒ x = -14/14 = -1"
        : "Dy = -28 ⇒ y = -28/14 = -2";

  // Elevated 3D parabolic flight arc from source column `c` (`x=-0.42`) into its target slot!
  const arcTargetX = detFocus === "Dx" ? 0.56 : 1.06;

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      {/* LEFT GROUP: Source Columns (a, b, c) */}
      <group position={[0, 0, 0]}>
        <RoundedBox args={[1.44, 0.10, 0.42]} radius={0.03} position={[-0.86, 0.36, 0]}>
          <meshStandardMaterial color="#1e293b" metalness={0.35} roughness={0.4} />
        </RoundedBox>
        <FacePlate
          text="5x+3y=-11 | 2x+4y=-10"
          position={[-0.86, 0.36, 0.215]}
          bgColor="#0f172a"
          borderColor="#94a3b8"
          size={[1.38, 0.14]}
          fontPx={38}
        />
        <FacePlate
          text="Source Columns (a, b, c)"
          position={[-0.86, 1.90, 0.05]}
          bgColor="#1e293b"
          borderColor="#cbd5e1"
          size={[1.28, 0.18]}
          fontPx={42}
        />

        <MatrixPrismColumn
          x={-1.30}
          yCenter={0.94}
          header="a"
          topVal="5"
          botVal="2"
          cubeColor="#0284c7"
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          dimmed={detFocus === "Dx"}
        />
        <MatrixPrismColumn
          x={-0.86}
          yCenter={0.94}
          header="b"
          topVal="3"
          botVal="4"
          cubeColor="#059669"
          bgColor="#047857"
          borderColor="#6ee7b7"
          dimmed={detFocus === "Dy"}
        />
        <MatrixPrismColumn
          x={-0.42}
          yCenter={0.94}
          header="c"
          topVal="-11"
          botVal="-10"
          cubeColor="#d97706"
          bgColor="#b45309"
          borderColor="#fcd34d"
          dimmed={detFocus === "D"}
        />
      </group>

      {/* High 3D Replacement Flight Arc (when Dx or Dy swaps c into Determinant) */}
      {detFocus !== "D" ? (
        <SwapArc
          start={[-0.42, 1.65, 0.06]}
          control={[(arcTargetX - 0.42) / 2, 1.82, 0.22]}
          end={[arcTargetX, 1.66, 0.06]}
          color="#fbbf24"
          lineWidth={4.5}
        />
      ) : (
        <SwapArc
          start={[-0.14, 0.96, 0.08]}
          control={[0.04, 1.08, 0.14]}
          end={[0.20, 0.96, 0.08]}
          color="#38bdf8"
          lineWidth={4}
        />
      )}

      {/* RIGHT GROUP: 3D Swapped Determinant Cage & Angled Desk Plaque */}
      <group position={[0, 0, 0]}>
        <FacePlate
          text={titleBadge}
          position={[0.82, 1.90, 0.05]}
          bgColor={detFocus === "D" ? "#3730a3" : "#92400e"}
          borderColor="#fef08a"
          size={[1.28, 0.19]}
          fontPx={42}
        />

        {/* Determinant metallic bars | | */}
        <RoundedBox args={[0.055, 1.12, 0.22]} radius={0.015} position={[0.28, 0.94, 0]}>
          <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.25} />
        </RoundedBox>
        <RoundedBox args={[0.055, 1.12, 0.22]} radius={0.015} position={[1.36, 0.94, 0]}>
          <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.25} />
        </RoundedBox>

        <MatrixPrismColumn
          x={0.56}
          yCenter={0.94}
          header={col1.header}
          topVal={col1.top}
          botVal={col1.bot}
          cubeColor={col1.cube}
          bgColor={col1.bg}
          borderColor={col1.bd}
        />
        <MatrixPrismColumn
          x={1.06}
          yCenter={0.94}
          header={col2.header}
          topVal={col2.top}
          botVal={col2.bot}
          cubeColor={col2.cube}
          bgColor={col2.bg}
          borderColor={col2.bd}
        />

        {/* Angled 3D Result Desk Wedge in Front (tilted -0.42 rad) */}
        <group position={[0.82, 0.22, 0.28]} rotation={[-0.45, 0, 0]}>
          <RoundedBox args={[1.44, 0.24, 0.14]} radius={0.03}>
            <meshStandardMaterial color={detFocus === "D" ? "#312e81" : "#065f46"} />
          </RoundedBox>
          <FacePlate
            text={resultLine}
            position={[0, 0, 0.075]}
            bgColor={detFocus === "D" ? "#312e81" : "#065f46"}
            borderColor="#fef08a"
            size={[1.38, 0.20]}
            fontPx={40}
          />
        </group>
      </group>
    </>
  );
}

function TermBlock3D({
  x,
  y,
  z,
  text,
  cubeColor,
  bgColor,
  borderColor,
  width = 0.44,
}: {
  x: number;
  y: number;
  z: number;
  text: string;
  cubeColor: string;
  bgColor: string;
  borderColor: string;
  width?: number;
}) {
  return (
    <group position={[x, y, z]}>
      <RoundedBox args={[width, 0.30, 0.22]} radius={0.035}>
        <meshStandardMaterial color={cubeColor} roughness={0.32} metalness={0.15} />
      </RoundedBox>
      <FacePlate
        text={text}
        position={[0, 0, 0.115]}
        bgColor={bgColor}
        borderColor={borderColor}
        size={[width - 0.04, 0.24]}
        fontPx={50}
      />
    </group>
  );
}

function StdFormTrapView() {
  // Textbook p. 14 Act 1: RAW upper deck (y + 2x - 19 = 0) -> swaps & crosses `=` bridge into LOWER 3D column trays (2x + 1y = 19; 2x - 3y = -3)
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      {/* UPPER TIER (z = -0.18, y = 1.48): Raw Disordered Equation 1 */}
      <group position={[0, 0, -0.16]}>
        <RoundedBox args={[2.94, 0.08, 0.34]} radius={0.02} position={[0, 1.24, 0]}>
          <meshStandardMaterial color="#450a0a" roughness={0.55} />
        </RoundedBox>
        <FacePlate
          text="RAW ❌ y + 2x − 19 = 0 (Mixed Terms!)"
          position={[-0.08, 1.94, 0.08]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          size={[2.02, 0.19]}
          fontPx={42}
        />

        {/* Misaligned raw term blocks */}
        <TermBlock3D
          x={-1.08}
          y={1.44}
          z={0}
          text="+1y"
          cubeColor="#059669"
          bgColor="#047857"
          borderColor="#fda4af"
        />
        <TermBlock3D
          x={-0.50}
          y={1.44}
          z={0}
          text="+2x"
          cubeColor="#0284c7"
          bgColor="#0369a1"
          borderColor="#fda4af"
        />
        <TermBlock3D
          x={0.10}
          y={1.44}
          z={0}
          text="−19"
          cubeColor="#d97706"
          bgColor="#b45309"
          borderColor="#fde047"
        />
        {/* Golden '=' Pillar Barrier */}
        <RoundedBox args={[0.10, 0.42, 0.28]} radius={0.02} position={[0.56, 1.44, 0]}>
          <meshStandardMaterial color="#facc15" metalness={0.35} roughness={0.3} />
        </RoundedBox>
        <FacePlate
          text="="
          position={[0.56, 1.44, 0.145]}
          bgColor="#854d0e"
          borderColor="#fef08a"
          size={[0.18, 0.20]}
          fontPx={56}
        />
        <TermBlock3D
          x={1.06}
          y={1.44}
          z={0}
          text="0"
          cubeColor="#334155"
          bgColor="#1e293b"
          borderColor="#94a3b8"
          width={0.36}
        />
      </group>

      {/* 3D SWAP & SIGN-FLIP RAILS bridging Upper -> Lower Tier */}
      {/* +2x moves forward & LEFT into x-column */}
      <SwapArc
        start={[-0.50, 1.28, -0.05]}
        control={[-0.86, 1.08, 0.24]}
        end={[-1.08, 0.90, 0.16]}
        color="#38bdf8"
        lineWidth={4.5}
      />
      {/* +1y moves forward & RIGHT into y-column */}
      <SwapArc
        start={[-1.08, 1.28, -0.10]}
        control={[-0.78, 1.05, 0.04]}
        end={[-0.50, 0.90, 0.16]}
        color="#34d399"
        lineWidth={4.5}
      />
      {/* -19 jumps OVER '=' pillar to become +19 on RHS! */}
      <SwapArc
        start={[0.10, 1.58, -0.02]}
        control={[0.62, 1.72, 0.20]}
        end={[1.06, 0.90, 0.18]}
        color="#fbbf24"
        lineWidth={4.5}
      />

      {/* LOWER TIER (z = +0.16): Aligned Column Trays a(x) | b(y) | = | c */}
      <group position={[0, 0, 0.16]}>
        <RoundedBox args={[2.94, 0.08, 0.44]} radius={0.02} position={[0, 0.22, 0]}>
          <meshStandardMaterial color="#052e16" roughness={0.55} />
        </RoundedBox>

        {/* Row 1 (Eq 1 aligned): 2x + 1y = 19 */}
        <TermBlock3D
          x={-1.08}
          y={0.72}
          z={0}
          text="+2x"
          cubeColor="#0284c7"
          bgColor="#0369a1"
          borderColor="#7dd3fc"
        />
        <TermBlock3D
          x={-0.50}
          y={0.72}
          z={0}
          text="+1y"
          cubeColor="#059669"
          bgColor="#047857"
          borderColor="#6ee7b7"
        />
        <TermBlock3D
          x={1.06}
          y={0.72}
          z={0}
          text="+19"
          cubeColor="#d97706"
          bgColor="#b45309"
          borderColor="#fef08a"
        />

        {/* Row 2 (Eq 2 aligned): 2x - 3y = -3 */}
        <TermBlock3D
          x={-1.08}
          y={0.40}
          z={0}
          text="+2x"
          cubeColor="#0284c7"
          bgColor="#0369a1"
          borderColor="#7dd3fc"
        />
        <TermBlock3D
          x={-0.50}
          y={0.40}
          z={0}
          text="−3y"
          cubeColor="#059669"
          bgColor="#047857"
          borderColor="#6ee7b7"
        />
        <TermBlock3D
          x={1.06}
          y={0.40}
          z={0}
          text="-3"
          cubeColor="#d97706"
          bgColor="#b45309"
          borderColor="#fef08a"
        />

        {/* Aligned '=' Spine Divider */}
        <RoundedBox args={[0.10, 0.64, 0.24]} radius={0.02} position={[0.56, 0.56, 0]}>
          <meshStandardMaterial color="#10b981" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text="="
          position={[0.56, 0.72, 0.125]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          size={[0.16, 0.18]}
          fontPx={52}
        />
        <FacePlate
          text="="
          position={[0.56, 0.40, 0.125]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          size={[0.16, 0.18]}
          fontPx={52}
        />

        {/* Slanted Result Desk Plaque in front */}
        <group position={[0.02, 0.12, 0.34]} rotation={[-0.50, 0, 0]}>
          <RoundedBox args={[2.56, 0.22, 0.10]} radius={0.025}>
            <meshStandardMaterial color="#065f46" />
          </RoundedBox>
          <FacePlate
            text="Aligned ✓ a=(2,2), b=(1,-3) ⇒ D = -6 − 2 = -8"
            position={[0, 0, 0.055]}
            bgColor="#064e3b"
            borderColor="#fef08a"
            size={[2.48, 0.18]}
            fontPx={42}
          />
        </group>
      </group>
    </>
  );
}

function MiniXYPlane3D({
  xPos,
  title,
  eqLabel,
  subLabel,
  badgeBg,
  badgeBorder,
  isParallel,
}: {
  xPos: number;
  title: string;
  eqLabel: string;
  subLabel: string;
  badgeBg: string;
  badgeBorder: string;
  isParallel: boolean;
}) {
  return (
    <group position={[xPos, 0.94, 0]} rotation={[0, xPos < 0 ? 0.16 : -0.16, 0]}>
      {/* Slanted 3D Graph Table Surface */}
      <group rotation={[-0.14, 0, 0]}>
        <RoundedBox args={[1.38, 1.16, 0.08]} radius={0.035} position={[0, 0, -0.04]}>
          <meshStandardMaterial color="#0f172a" roughness={0.55} />
        </RoundedBox>
        <mesh position={[0, 0, 0.005]}>
          <planeGeometry args={[1.24, 1.02]} />
          <meshStandardMaterial color="#172554" opacity={0.7} transparent />
        </mesh>

        {/* Mini XY grid & glowing Axes */}
        {[-0.4, -0.2, 0, 0.2, 0.4].map((offset) => (
          <React.Fragment key={`g-${offset}`}>
            <Line
              points={[
                [offset, -0.48, 0.012],
                [offset, 0.48, 0.012],
              ]}
              color={offset === 0 ? "#cbd5e1" : "#334155"}
              lineWidth={offset === 0 ? 2.2 : 0.9}
            />
            <Line
              points={[
                [-0.58, offset, 0.012],
                [0.58, offset, 0.012],
              ]}
              color={offset === 0 ? "#cbd5e1" : "#334155"}
              lineWidth={offset === 0 ? 2.2 : 0.9}
            />
          </React.Fragment>
        ))}

        {!isParallel ? (
          /* Case 1: Braided Coincident 3D Tube + Marker Beads along x + 2y = 4 */
          <>
            <Line
              points={[
                [-0.52, 0.30, 0.055],
                [0.52, -0.22, 0.055],
              ]}
              color="#38bdf8"
              lineWidth={6.5}
            />
            <Line
              points={[
                [-0.50, 0.29, 0.085],
                [0.50, -0.21, 0.085],
              ]}
              color="#facc15"
              lineWidth={2.8}
              dashed
              dashSize={0.06}
              gapSize={0.045}
            />
            {[
              [-0.36, 0.22],
              [0, 0.04],
              [0.36, -0.14],
            ].map(([bx, by], i) => (
              <mesh key={`pt-${i}`} position={[bx, by, 0.08]}>
                <sphereGeometry args={[0.042, 16, 16]} />
                <meshStandardMaterial color="#fef08a" emissive="#eab308" emissiveIntensity={0.6} />
              </mesh>
            ))}
          </>
        ) : (
          /* Case 2: Raised Parallel 3D Railway Tracks + Gap Tie-Bars */
          <>
            <Line
              points={[
                [-0.52, 0.04, 0.065],
                [0.52, 0.36, 0.065],
              ]}
              color="#34d399"
              lineWidth={5}
            />
            <Line
              points={[
                [-0.52, -0.28, 0.065],
                [0.52, 0.04, 0.065],
              ]}
              color="#fb7185"
              lineWidth={5}
            />
            {[-0.28, 0, 0.28].map((gx, i) => (
              <Line
                key={`tie-${i}`}
                points={[
                  [gx, gx * (0.32 / 1.04) + 0.20, 0.055],
                  [gx, gx * (0.32 / 1.04) - 0.12, 0.055],
                ]}
                color="#fde047"
                lineWidth={2.2}
                dashed
                dashSize={0.04}
                gapSize={0.03}
              />
            ))}
          </>
        )}
      </group>

      {/* Top Header Plate attached above the table */}
      <FacePlate
        text={title}
        position={[0, 0.72, 0.04]}
        bgColor={badgeBg}
        borderColor={badgeBorder}
        size={[1.34, 0.19]}
        fontPx={42}
      />

      {/* Equation Strip mounted near top of graph frame */}
      <FacePlate
        text={eqLabel}
        position={[0, 0.48, 0.10]}
        rotation={[-0.14, 0, 0]}
        bgColor="#0f172a"
        borderColor={badgeBorder}
        size={[1.22, 0.17]}
        fontPx={40}
      />

      {/* Angled Result Wedge below the graph */}
      <group position={[0, -0.66, 0.18]} rotation={[-0.45, 0, 0]}>
        <RoundedBox args={[1.34, 0.24, 0.10]} radius={0.03}>
          <meshStandardMaterial color={badgeBg} />
        </RoundedBox>
        <FacePlate
          text={subLabel}
          position={[0, 0, 0.055]}
          bgColor={badgeBg}
          borderColor="#fef08a"
          size={[1.28, 0.19]}
          fontPx={42}
        />
      </group>
    </group>
  );
}

function ZeroDCheckView() {
  // Textbook p. 16 "Let's think": What if D = 0?
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text="When D = 0 (p.16): Coincident (∞) vs Parallel (0)"
        position={[0, 1.88, 0]}
        bgColor="#312e81"
        borderColor="#c7d2fe"
        size={[2.46, 0.19]}
        fontPx={44}
      />

      <MiniXYPlane3D
        xPos={-0.84}
        title="Case 1: D=0, Dx=Dy=0"
        eqLabel="x+2y=4 ; 3x+6y=12"
        subLabel="Same Line ⇒ ∞ Sols"
        badgeBg="#0369a1"
        badgeBorder="#7dd3fc"
        isParallel={false}
      />

      <MiniXYPlane3D
        xPos={0.84}
        title="Case 2: D=0, Dx=8 ≠ 0"
        eqLabel="x−2y=4 ; 2x−4y=12"
        subLabel="Parallel ⇒ 0 Sols (∅)"
        badgeBg="#9f1239"
        badgeBorder="#fda4af"
        isParallel
      />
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
    cam.position.set(0, 1.12, 4.75);
    controls.target.set(0, 0.92, 0);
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
      ? props.detFocus === "D"
        ? "Cramer: D = [a | b] = 14"
        : props.detFocus === "Dx"
          ? "Cramer: Dx = [c | b] = -14"
          : "Cramer: Dy = [a | c] = -28"
      : props.mode === "std-form-trap"
        ? "Rewrite ax + by = c First"
        : props.mode === "zero-d-check"
          ? "D = 0: Coincident vs Parallel"
          : `Det: a = ${props.topLeftA} ⇒ A = ${props.topLeftA * 9 - 21}`;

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
        camera={{ position: [0, 1.12, 4.75], fov: 44 }}
      >
        <CramerScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
