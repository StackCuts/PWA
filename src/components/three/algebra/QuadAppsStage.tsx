"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Extrude, Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg2M4Mode } from "@/data/chapters/quadratic-m4";

export interface QuadAppsStageProps {
  mode: Alg2M4Mode;
  kandX: number;  // 2..8 m breadth (solved x=5 => 5,12,13 Pythagoras)
  trainV: number; // 25..60 km/h step 5 (solved v=45 => saves 48 min!)
  trapX: number;  // 5..9 cm AB=x in Trapezium ABCD (solved x=7 => Area=33 cm²)
  tapX: number;   // 1..6 h larger tap alone (solved x=3 => 2/3 + 2/6 = 100% Full!)
}

function usePillTexture(
  text: string,
  bgColor: string,
  borderColor: string,
  sw: number,
  sh: number,
  fontPx = 42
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
  fontPx = 42,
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

function KandachalView({ kandX }: { kandX: number }) {
  // Textbook p.50 Onion Storehouse: breadth=x, length=x+7, diagonal=x+8
  const len = kandX + 7;
  const diag = kandX + 8;
  const lhs = kandX * kandX + len * len;
  const rhs = diag * diag;
  const isSolved = lhs === rhs; // exact at x = 5 (5² + 12² = 13² = 169)

  const boxW = 0.85 + ((len - 9) / 6) * 0.70;  // ~0.85..1.55
  const boxH = 0.44 + ((kandX - 2) / 6) * 0.56; // ~0.44..1.00
  const accent = isSolved ? "#10b981" : lhs < rhs ? "#38bdf8" : "#f43f5e";

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`p.50 Kandachal: ${kandX}² + ${len}² = ${lhs}   vs   ${diag}² = ${rhs}`}
        position={[0, 1.94, 0.02]}
        bgColor={isSolved ? "#065f46" : "#1e293b"}
        borderColor={isSolved ? "#fde047" : accent}
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: Extruded 3D Onion Storehouse Base + Pythagoras Diagonal */}
      <group position={[-0.72, 0.94, 0]} rotation={[-0.12, 0.12, 0]}>
        <RoundedBox args={[boxW, boxH, 0.24]} radius={0.03} position={[0, 0, -0.10]}>
          <meshStandardMaterial color={isSolved ? "#064e3b" : "#1e293b"} roughness={0.6} />
        </RoundedBox>
        {/* Outer perimeter timber beams */}
        <Line
          points={[
            [-boxW / 2, -boxH / 2, 0.04],
            [boxW / 2, -boxH / 2, 0.04],
            [boxW / 2, boxH / 2, 0.04],
            [-boxW / 2, boxH / 2, 0.04],
            [-boxW / 2, -boxH / 2, 0.04],
          ]}
          color="#7dd3fc"
          lineWidth={3}
        />
        {/* Highlighted Right Triangle Bottom + Left Legs */}
        <Line
          points={[
            [-boxW / 2, boxH / 2, 0.06],
            [-boxW / 2, -boxH / 2, 0.06],
            [boxW / 2, -boxH / 2, 0.06],
          ]}
          color="#34d399"
          lineWidth={4.5}
        />
        {/* Golden Diagonal Hypotenuse (x + 8) */}
        <Line
          points={[
            [-boxW / 2, boxH / 2, 0.075],
            [boxW / 2, -boxH / 2, 0.075],
          ]}
          color={isSolved ? "#fde047" : "#fbbf24"}
          lineWidth={5}
        />
        <FacePlate
          text={`Len = ${len} m`}
          position={[0, -boxH / 2 - 0.14, 0.08]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          size={[0.80, 0.15]}
          fontPx={40}
        />
        <FacePlate
          text={`x=${kandX}m`}
          position={[-boxW / 2 - 0.20, 0, 0.08]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[0.38, 0.15]}
          fontPx={42}
        />
        <FacePlate
          text={`Diag=${diag}m`}
          position={[0.04, 0.06, 0.10]}
          bgColor="#854d0e"
          borderColor="#fde047"
          size={[0.68, 0.16]}
          fontPx={40}
        />
      </group>

      {/* RIGHT: Pythagoras Equality Pedestal */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.28, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color={isSolved ? "#064e3b" : "#1e1b4b"} roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`${kandX}² + ${len}² = ${lhs}`}
          position={[0, 0.36, 0.105]}
          bgColor="#0f172a"
          borderColor="#6ee7b7"
          size={[1.14, 0.20]}
          fontPx={42}
        />
        <FacePlate
          text={`Hypotenuse ${diag}² = ${rhs}`}
          position={[0, 0.04, 0.105]}
          bgColor="#854d0e"
          borderColor="#fde047"
          size={[1.14, 0.21]}
          fontPx={38}
        />
        <FacePlate
          text={isSolved ? "5, 12, 13 SOLVED ✓!" : `Diff LHS−RHS = ${lhs - rhs}`}
          position={[0, -0.32, 0.105]}
          bgColor={isSolved ? "#047857" : "#9f1239"}
          borderColor={isSolved ? "#fde047" : "#fda4af"}
          size={[1.14, 0.22]}
          fontPx={38}
        />
      </group>
    </>
  );
}

function TrainSpeedView({ trainV }: { trainV: number }) {
  // Textbook p.51: 360 km distance; t1 = 360/v, t2 = 360/(v+5), saved = (t1 - t2)*60 min vs 48 min
  const t1 = 360 / trainV;
  const t2 = 360 / (trainV + 5);
  const savedMin = Math.round((t1 - t2) * 60);
  const isSolved = savedMin === 48; // exact at v = 45 km/h (48 min!)

  const trackW = 1.66;
  // Normalize faster train progress relative to slower train completing 360 km: ratio t2 / t1 = v / (v+5)
  const slowPos = -trackW / 2 + (trainV / 65) * trackW;
  const fastPos = -trackW / 2 + ((trainV + 5) / 65) * trackW;
  const fillFrac = Math.min(1.15, savedMin / 48);

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`360 km: v=${trainV} vs v+5=${trainV + 5} km/h ⇒ Saves ${savedMin} min`}
        position={[0, 1.94, 0.02]}
        bgColor={isSolved ? "#065f46" : "#1e293b"}
        borderColor={isSolved ? "#fde047" : "#7dd3fc"}
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: Dual Railway Tracks + Moving 3D Trains */}
      <group position={[-0.74, 0.96, 0]}>
        <RoundedBox args={[1.82, 1.24, 0.08]} radius={0.035} position={[0, 0, -0.05]}>
          <meshStandardMaterial color="#0f172a" />
        </RoundedBox>
        {/* Top Track: Normal Speed v */}
        <RoundedBox args={[trackW, 0.06, 0.06]} radius={0.01} position={[0, 0.26, 0.02]}>
          <meshStandardMaterial color="#334155" />
        </RoundedBox>
        <RoundedBox args={[0.32, 0.18, 0.14]} radius={0.03} position={[slowPos * 0.72, 0.36, 0.06]}>
          <meshStandardMaterial color="#0284c7" />
        </RoundedBox>
        <FacePlate
          text={`Normal: ${trainV} km/h (${t1.toFixed(1)}h)`}
          position={[0, 0.54, 0.08]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          size={[1.48, 0.16]}
          fontPx={38}
        />

        {/* Bottom Track: Faster Speed v + 5 */}
        <RoundedBox args={[trackW, 0.06, 0.06]} radius={0.01} position={[0, -0.26, 0.02]}>
          <meshStandardMaterial color="#334155" />
        </RoundedBox>
        <RoundedBox args={[0.32, 0.18, 0.14]} radius={0.03} position={[fastPos * 0.72, -0.16, 0.06]}>
          <meshStandardMaterial color={isSolved ? "#eab308" : "#10b981"} />
        </RoundedBox>
        <FacePlate
          text={`Faster: ${trainV + 5} km/h (${t2.toFixed(1)}h)`}
          position={[0, -0.44, 0.08]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[1.48, 0.16]}
          fontPx={38}
        />
      </group>

      {/* MIDDLE: 48-Minute Target Clock Bar */}
      <group position={[0.34, 0.38, 0]}>
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.10, 0.10, 1.12, 18]} />
          <meshStandardMaterial color="#334155" transparent opacity={0.3} />
        </mesh>
        <mesh position={[0, (fillFrac * 0.85) / 2, 0]}>
          <cylinderGeometry args={[0.08, 0.08, Math.max(0.08, fillFrac * 0.85), 18]} />
          <meshStandardMaterial color={isSolved ? "#10b981" : savedMin > 48 ? "#f43f5e" : "#38bdf8"} />
        </mesh>
        {/* 48 min target ring */}
        <mesh position={[0, 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.14, 0.016, 10, 24]} />
          <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.65} />
        </mesh>
        <FacePlate text="48m" position={[0, 1.24, 0.06]} bgColor="#854d0e" borderColor="#fde047" size={[0.38, 0.15]} fontPx={42} />
      </group>

      {/* RIGHT: Time-Difference Pedestal */}
      <group position={[1.22, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.18, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color={isSolved ? "#064e3b" : "#1e1b4b"} roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`Δt = ${t1.toFixed(2)} − ${t2.toFixed(2)}h`}
          position={[0, 0.36, 0.105]}
          bgColor="#0f172a"
          borderColor="#c7d2fe"
          size={[1.06, 0.20]}
          fontPx={36}
        />
        <FacePlate
          text={`Saved = ${savedMin} min`}
          position={[0, 0.04, 0.105]}
          bgColor={isSolved ? "#047857" : "#854d0e"}
          borderColor="#fde047"
          size={[1.06, 0.21]}
          fontPx={40}
        />
        <FacePlate
          text={isSolved ? "v = 45 km/h ✓!" : "Target = 48 min"}
          position={[0, -0.32, 0.105]}
          bgColor={isSolved ? "#854d0e" : "#9f1239"}
          borderColor={isSolved ? "#fde047" : "#fda4af"}
          size={[1.06, 0.21]}
          fontPx={38}
        />
      </group>
    </>
  );
}

function TrapeziumView({ trapX }: { trapX: number }) {
  // Set 2.6 Q10★: AB = x, CD = 2x + 1, height h = x - 4, AD = BC = x - 2, Area = ½(3x+1)(x-4) vs 33
  const cd = 2 * trapX + 1;
  const hVal = trapX - 4;
  const slant = trapX - 2;
  const area = 0.5 * (trapX + cd) * hVal;
  const isSolved = area === 33; // exact at x = 7

  // Dynamic 2D shape extruded into 3D
  const botW = 0.70 + (cd / 20) * 0.90;
  const topW = 0.32 + (trapX / 10) * 0.45;
  const hVis = 0.25 + (hVal / 5) * 0.72;

  const trapShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-botW / 2, -hVis / 2);
    s.lineTo(botW / 2, -hVis / 2);
    s.lineTo(topW / 2, hVis / 2);
    s.lineTo(-topW / 2, hVis / 2);
    s.closePath();
    return s;
  }, [botW, topW, hVis]);

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`Trapezium ABCD: ½(${trapX} + ${cd}) × ${hVal} = ${area} cm²  (Target 33)`}
        position={[0, 1.94, 0.02]}
        bgColor={isSolved ? "#065f46" : "#1e293b"}
        borderColor={isSolved ? "#fde047" : "#7dd3fc"}
        size={[2.68, 0.18]}
        fontPx={36}
      />

      {/* LEFT: Extruded 3D Isosceles Trapezium ABCD + Altitude AM */}
      <group position={[-0.72, 0.96, 0]} rotation={[0, 0.10, 0]}>
        <Extrude args={[trapShape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015 }]} position={[0, 0, -0.08]}>
          <meshStandardMaterial color={isSolved ? "#047857" : "#0284c7"} roughness={0.35} />
        </Extrude>
        {/* Dashed perpendicular height drop AM */}
        <Line
          points={[
            [-topW / 2, hVis / 2, 0.10],
            [-topW / 2, -hVis / 2, 0.10],
          ]}
          color="#fde047"
          lineWidth={3.2}
          dashed
          dashSize={0.04}
          gapSize={0.03}
        />
        <FacePlate text={`AB = ${trapX}`} position={[0, hVis / 2 + 0.16, 0.10]} bgColor="#1e1b4b" borderColor="#a5b4fc" size={[0.64, 0.15]} fontPx={40} />
        <FacePlate text={`CD = ${cd}`} position={[0, -hVis / 2 - 0.16, 0.10]} bgColor="#0369a1" borderColor="#7dd3fc" size={[0.72, 0.15]} fontPx={40} />
        <FacePlate text={`h=${hVal}`} position={[-topW / 2 - 0.18, 0, 0.11]} bgColor="#854d0e" borderColor="#fde047" size={[0.36, 0.14]} fontPx={42} />
      </group>

      {/* RIGHT: Trapezium Sides & Area Pedestal */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.28, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color={isSolved ? "#064e3b" : "#1e1b4b"} roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`x = ${trapX} ⇒ h=${hVal}, Leg=${slant}`}
          position={[0, 0.36, 0.105]}
          bgColor="#0f172a"
          borderColor="#a5b4fc"
          size={[1.14, 0.20]}
          fontPx={38}
        />
        <FacePlate
          text={`Area = ${area} cm²`}
          position={[0, 0.04, 0.105]}
          bgColor={isSolved ? "#047857" : "#4338ca"}
          borderColor="#fde047"
          size={[1.14, 0.21]}
          fontPx={42}
        />
        <FacePlate
          text={isSolved ? "AB=7, CD=15, AD=5 ✓!" : `Need Area = 33 cm²`}
          position={[0, -0.32, 0.105]}
          bgColor={isSolved ? "#854d0e" : "#9f1239"}
          borderColor={isSolved ? "#fde047" : "#fda4af"}
          size={[1.14, 0.21]}
          fontPx={36}
        />
      </group>
    </>
  );
}

function DualTapsView({ tapX }: { tapX: number }) {
  // PS 2 Q15★: Larger tap = x h, Smaller tap = x + 3 h. Combined fill in 2 hours = 2/x + 2/(x+3) vs 1.0 (100% full!)
  const smallT = tapX + 3;
  const fillFrac = 2 / tapX + 2 / smallT;
  const pct = Math.round(fillFrac * 100);
  const isSolved = pct === 100; // exact at x = 3 (2/3 + 2/6 = 1.00 = 100%)

  const tankH = 1.06;
  const waterH = Math.max(0.08, Math.min(tankH + 0.08, fillFrac * tankH));

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text={`After 2 hrs: 2/${tapX} + 2/${smallT} = ${pct}% Full  (Target 100%)`}
        position={[0, 1.94, 0.02]}
        bgColor={isSolved ? "#065f46" : "#1e293b"}
        borderColor={isSolved ? "#fde047" : "#7dd3fc"}
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: Dual Overhead Pipes + Translucent Cylindrical Tank */}
      <group position={[-0.68, 0.92, 0]}>
        {/* Left Pipe: Large Tap (x hr) */}
        <mesh position={[-0.30, 0.66, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.34, 16]} />
          <meshStandardMaterial color="#0284c7" />
        </mesh>
        <FacePlate text={`Large ${tapX}h`} position={[-0.44, 0.86, 0.08]} bgColor="#0369a1" borderColor="#7dd3fc" size={[0.56, 0.15]} fontPx={38} />

        {/* Right Pipe: Small Tap (x + 3 hr) */}
        <mesh position={[0.30, 0.66, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.34, 16]} />
          <meshStandardMaterial color="#d97706" />
        </mesh>
        <FacePlate text={`Small ${smallT}h`} position={[0.44, 0.86, 0.08]} bgColor="#b45309" borderColor="#fde047" size={[0.56, 0.15]} fontPx={38} />

        {/* Tank Outer Cylinder */}
        <mesh position={[0, -0.04, 0]}>
          <cylinderGeometry args={[0.48, 0.48, tankH, 28]} />
          <meshStandardMaterial color="#1e293b" transparent opacity={0.32} />
        </mesh>
        {/* Dynamic Water Column */}
        <mesh position={[0, -0.04 - tankH / 2 + waterH / 2, 0]}>
          <cylinderGeometry args={[0.44, 0.44, waterH, 28]} />
          <meshStandardMaterial
            color={isSolved ? "#10b981" : fillFrac > 1 ? "#f43f5e" : "#38bdf8"}
            transparent
            opacity={0.82}
          />
        </mesh>
        {/* 100% Rim Target Ring */}
        <mesh position={[0, -0.04 + tankH / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.50, 0.018, 12, 32]} />
          <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.65} />
        </mesh>
        <FacePlate
          text={`${pct}%`}
          position={[0, -0.06, 0.49]}
          bgColor={isSolved ? "#047857" : "#0f172a"}
          borderColor={isSolved ? "#fde047" : "#7dd3fc"}
          size={[0.46, 0.19]}
          fontPx={46}
        />
      </group>

      {/* RIGHT: Dual-Tap Rate Readout */}
      <group position={[1.14, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.28, 1.24, 0.20]} radius={0.04}>
          <meshStandardMaterial color={isSolved ? "#064e3b" : "#1e1b4b"} roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text={`1h Rate: 1/${tapX} + 1/${smallT}`}
          position={[0, 0.36, 0.105]}
          bgColor="#0f172a"
          borderColor="#7dd3fc"
          size={[1.14, 0.20]}
          fontPx={38}
        />
        <FacePlate
          text={`In 2 hrs = ${pct}% Full`}
          position={[0, 0.04, 0.105]}
          bgColor={isSolved ? "#047857" : "#854d0e"}
          borderColor="#fde047"
          size={[1.14, 0.21]}
          fontPx={40}
        />
        <FacePlate
          text={isSolved ? "3h & 6h EXACT ✓!" : pct > 100 ? "Overflows (> 100%)" : "Not Full (< 100%)"}
          position={[0, -0.32, 0.105]}
          bgColor={isSolved ? "#854d0e" : "#9f1239"}
          borderColor={isSolved ? "#fde047" : "#fda4af"}
          size={[1.14, 0.21]}
          fontPx={36}
        />
      </group>
    </>
  );
}

function QuadAppsScene({
  mode,
  kandX,
  trainV,
  trapX,
  tapX,
  controlsRef,
}: QuadAppsStageProps & {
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
  }, [kandX, trainV, trapX, tapX, invalidate]);

  return (
    <>
      {mode === "train-speed" ? (
        <TrainSpeedView trainV={trainV} />
      ) : mode === "trapezium" ? (
        <TrapeziumView trapX={trapX} />
      ) : mode === "dual-taps" ? (
        <DualTapsView tapX={tapX} />
      ) : (
        <KandachalView kandX={kandX} />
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

export function QuadAppsStage(props: QuadAppsStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const savedMin = Math.round((360 / props.trainV - 360 / (props.trainV + 5)) * 60);
  const trapArea = 0.5 * (props.trapX + (2 * props.trapX + 1)) * (props.trapX - 4);
  const tapPct = Math.round((2 / props.tapX + 2 / (props.tapX + 3)) * 100);

  const hudTitle =
    props.mode === "train-speed"
      ? `v=${props.trainV} km/h ⇒ Saves ${savedMin} min${savedMin === 48 ? " ✓" : ""}`
      : props.mode === "trapezium"
        ? `AB=${props.trapX} cm ⇒ Area=${trapArea} cm²${trapArea === 33 ? " ✓" : ""}`
        : props.mode === "dual-taps"
          ? `Taps ${props.tapX}h, ${props.tapX + 3}h ⇒ ${tapPct}%${tapPct === 100 ? " ✓" : ""}`
          : `x=${props.kandX}m ⇒ (${props.kandX}, ${props.kandX + 7}, ${props.kandX + 8})${
              props.kandX === 5 ? " ✓" : ""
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
        camera={{ position: [0, 1.12, 5.05], fov: 44 }}
      >
        <QuadAppsScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
