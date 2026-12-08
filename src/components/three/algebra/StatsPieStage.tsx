"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { StatsM4Mode } from "@/data/chapters/statistics-m4";

export interface StatsPieStageProps {
  mode: StatsM4Mode;
  datasetIdx: number;    // 0..3 preset dataset
  activeSlice: number;   // 0..5 highlighted wedge
  sweepCount: number;    // 1..6 visible wedges in check_360 mode
}

interface PieSliceSpec {
  label: string;
  valueLabel: string;
  angleDeg: number;
  color: string;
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
  size = [1.0, 0.26],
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

// Single Extruded 3D Pie Wedge
function PieWedge({
  startDeg,
  angleDeg,
  radius,
  depth,
  color,
  lifted,
  label,
  valueLabel,
}: {
  startDeg: number;
  angleDeg: number;
  radius: number;
  depth: number;
  color: string;
  lifted: boolean;
  label: string;
  valueLabel: string;
}) {
  // Clockwise sweep starting from top (+Z / 12 o'clock on protractor)
  const startRad = Math.PI / 2 - (startDeg * Math.PI) / 180;
  const endRad = startRad - (angleDeg * Math.PI) / 180;
  const midRad = (startRad + endRad) / 2;

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.absarc(0, 0, radius, startRad, endRad, true);
    shape.lineTo(0, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.015,
      bevelThickness: 0.015,
      curveSegments: 28,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [radius, depth, startRad, endRad]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const popDist = lifted ? 0.16 : 0;
  const ox = Math.cos(midRad) * popDist;
  const oz = -Math.sin(midRad) * popDist;
  const oy = lifted ? 0.14 : 0;

  const lblRadius = radius * 0.45;
  const isBackSector = Math.sin(midRad) > 0.45;
  const lx = ox + Math.cos(midRad) * lblRadius;
  const lz = oz - Math.sin(midRad) * lblRadius + (isBackSector ? 0.42 : 0.22);
  const ly = 0.16 + depth + oy + (isBackSector ? 0.26 : 0.46);

  return (
    <group>
      <mesh geometry={geometry} position={[ox, 0.16 + oy, oz]}>
        <meshStandardMaterial
          color={color}
          emissive={lifted ? color : "#000000"}
          emissiveIntensity={lifted ? 0.28 : 0}
          roughness={0.32}
          metalness={0.14}
        />
      </mesh>
      {lifted && (
        <FacePlate
          text={`${label}: ${valueLabel} (${angleDeg}°)`}
          position={[lx, ly, lz]}
          size={[2.1, 0.34]}
          bgColor="#0f172a"
          borderColor="#fde047"
          fontPx={44}
        />
      )}
    </group>
  );
}

// Calibrated 0°–360° Protractor Ring Turntable + Active Sector Sweep Guides
function ProtractorBase({
  activeStartDeg,
  activeAngleDeg,
}: {
  activeStartDeg: number;
  activeAngleDeg: number;
}) {
  const ringPts = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      pts.push([Math.cos(a) * 1.92, 0.14, Math.sin(a) * 1.92]);
    }
    return pts;
  }, []);

  const { arcPts, startArmPts, endArmPts } = useMemo(() => {
    const startRad = Math.PI / 2 - (activeStartDeg * Math.PI) / 180;
    const spanRad = (activeAngleDeg * Math.PI) / 180;
    const endRad = startRad - spanRad;
    const segs = Math.max(12, Math.round(activeAngleDeg / 4));
    const arc: [number, number, number][] = [];
    for (let i = 0; i <= segs; i++) {
      const a = startRad - (i / segs) * spanRad;
      arc.push([Math.cos(a) * 2.02, 0.165, -Math.sin(a) * 2.02]);
    }
    return {
      arcPts: arc,
      startArmPts: [
        [0, 0.165, 0] as [number, number, number],
        [Math.cos(startRad) * 2.06, 0.165, -Math.sin(startRad) * 2.06] as [number, number, number],
      ],
      endArmPts: [
        [0, 0.165, 0] as [number, number, number],
        [Math.cos(endRad) * 2.06, 0.165, -Math.sin(endRad) * 2.06] as [number, number, number],
      ],
    };
  }, [activeStartDeg, activeAngleDeg]);

  return (
    <group>
      <RoundedBox args={[5.35, 0.14, 5.05]} radius={0.08} position={[0, 0.05, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} metalness={0.25} />
      </RoundedBox>
      <Line points={ringPts} color="#fbbf24" lineWidth={2.2} />
      {activeAngleDeg > 0 && (
        <>
          <Line points={arcPts} color="#38bdf8" lineWidth={4.5} />
          <Line points={startArmPts} color="#fde047" lineWidth={2.2} />
          <Line points={endArmPts} color="#38bdf8" lineWidth={2.6} />
        </>
      )}
      {[0, 90, 180, 270].map((deg) => {
        const rad = Math.PI / 2 - (deg * Math.PI) / 180;
        const rCard = deg === 0 ? 2.34 : deg === 180 ? 2.2 : 2.28;
        const px = Math.cos(rad) * rCard;
        const pz = -Math.sin(rad) * rCard;
        const py = deg === 0 ? 1.06 : deg === 180 ? 0.22 : 0.24;
        const rx = Math.cos(rad) * 1.92;
        const rz = -Math.sin(rad) * 1.92;
        const rot: [number, number, number] =
          deg === 0 ? [-0.25, 0, 0] : [0, 0, 0];
        const sz: [number, number] =
          deg === 0 ? [0.96, 0.28] : deg === 180 ? [0.80, 0.28] : [0.74, 0.28];
        return (
          <group key={deg}>
            <Line
              points={[
                [rx, 0.14, rz],
                [px, py - (deg === 0 ? 0.14 : 0.08), pz],
              ]}
              color="#fbbf24"
              lineWidth={1.6}
            />
            <FacePlate
              text={deg === 0 ? "0°/360°" : `${deg}°`}
              position={[px, py, pz]}
              rotation={rot}
              size={sz}
              bgColor="#1e293b"
              borderColor="#fbbf24"
              fontPx={44}
            />
          </group>
        );
      })}
    </group>
  );
}

const SLICE_PALETTE = [
  "#14b8a6",
  "#38bdf8",
  "#f59e0b",
  "#10b981",
  "#a78bfa",
  "#fb7185",
  "#22d3ee",
];

export function getPieConfig(mode: StatsM4Mode, datasetIdx: number): {
  title: string;
  slices: PieSliceSpec[];
} {
  if (mode === "angle_builder") {
    const idx = ((datasetIdx % 5) + 5) % 5;
    if (idx === 1) {
      return {
        title: "Ex.2 Electricity (60k): Factories 144°, Houses 84°...",
        slices: [
          { label: "Factories", valueLabel: "24k", angleDeg: 144, color: SLICE_PALETTE[0] },
          { label: "Houses", valueLabel: "14k", angleDeg: 84, color: SLICE_PALETTE[1] },
          { label: "Roads", valueLabel: "7k", angleDeg: 42, color: SLICE_PALETTE[2] },
          { label: "Shops", valueLabel: "5k", angleDeg: 30, color: SLICE_PALETTE[3] },
          { label: "Offices", valueLabel: "6k", angleDeg: 36, color: SLICE_PALETTE[4] },
          { label: "Others", valueLabel: "4k", angleDeg: 24, color: SLICE_PALETTE[5] },
        ],
      };
    }
    if (idx === 2) {
      return {
        title: "PS 6.6 Q1 Blood Donors (200): 1.8° per person",
        slices: [
          { label: "20-25y", valueLabel: "80", angleDeg: 144, color: SLICE_PALETTE[0] },
          { label: "25-30y", valueLabel: "60", angleDeg: 108, color: SLICE_PALETTE[1] },
          { label: "30-35y", valueLabel: "35", angleDeg: 63, color: SLICE_PALETTE[2] },
          { label: "35-40y", valueLabel: "25", angleDeg: 45, color: SLICE_PALETTE[3] },
        ],
      };
    }
    if (idx === 3) {
      return {
        title: "PS 6.6 Q3 Trees (360): 1 Tree = 1°",
        slices: [
          { label: "5th", valueLabel: "40", angleDeg: 40, color: SLICE_PALETTE[0] },
          { label: "6th", valueLabel: "50", angleDeg: 50, color: SLICE_PALETTE[1] },
          { label: "7th", valueLabel: "75", angleDeg: 75, color: SLICE_PALETTE[2] },
          { label: "8th", valueLabel: "50", angleDeg: 50, color: SLICE_PALETTE[3] },
          { label: "9th", valueLabel: "70", angleDeg: 70, color: SLICE_PALETTE[4] },
          { label: "10th", valueLabel: "75", angleDeg: 75, color: SLICE_PALETTE[5] },
        ],
      };
    }
    if (idx === 4) {
      return {
        title: "Misc Q17 Health (180 Women): 1 Woman = 2°",
        slices: [
          { label: "Healthy", valueLabel: "95", angleDeg: 190, color: SLICE_PALETTE[3] },
          { label: "Low Hb", valueLabel: "50", angleDeg: 100, color: SLICE_PALETTE[5] },
          { label: "Resp.", valueLabel: "25", angleDeg: 50, color: SLICE_PALETTE[2] },
          { label: "Cataract", valueLabel: "10", angleDeg: 20, color: SLICE_PALETTE[1] },
        ],
      };
    }
    return {
      title: "Ex.1 Bicycles (36): 1 Bicycle = 10°",
      slices: [
        { label: "White", valueLabel: "10", angleDeg: 100, color: SLICE_PALETTE[0] },
        { label: "Black", valueLabel: "9", angleDeg: 90, color: SLICE_PALETTE[1] },
        { label: "Blue", valueLabel: "6", angleDeg: 60, color: SLICE_PALETTE[2] },
        { label: "Grey", valueLabel: "7", angleDeg: 70, color: SLICE_PALETTE[3] },
        { label: "Red", valueLabel: "4", angleDeg: 40, color: SLICE_PALETTE[5] },
      ],
    };
  }

  if (mode === "reverse_reader") {
    const idx = ((datasetIdx % 4) + 4) % 4;
    if (idx === 1) {
      return {
        title: "PS 6.6 Q5 Town Workers (10,000): Score = (θ/360)×10k",
        slices: [
          { label: "Production", valueLabel: "2500 (25%)", angleDeg: 90, color: SLICE_PALETTE[0] },
          { label: "Const.", valueLabel: "2000", angleDeg: 72, color: SLICE_PALETTE[1] },
          { label: "Hotels", valueLabel: "2000", angleDeg: 72, color: SLICE_PALETTE[2] },
          { label: "Food", valueLabel: "1333", angleDeg: 48, color: SLICE_PALETTE[3] },
          { label: "Admin", valueLabel: "1000", angleDeg: 36, color: SLICE_PALETTE[4] },
          { label: "Agri+Elec", valueLabel: "1167", angleDeg: 42, color: SLICE_PALETTE[5] },
        ],
      };
    }
    if (idx === 2) {
      return {
        title: "PS 6.6 Q6 Invest (Shares 60° = ₹2000 ⇒ Total ₹12k)",
        slices: [
          { label: "Property", valueLabel: "₹4000", angleDeg: 120, color: SLICE_PALETTE[0] },
          { label: "Bank", valueLabel: "₹3000", angleDeg: 90, color: SLICE_PALETTE[1] },
          { label: "Shares", valueLabel: "₹2000", angleDeg: 60, color: SLICE_PALETTE[2] },
          { label: "Mutual", valueLabel: "₹2000", angleDeg: 60, color: SLICE_PALETTE[3] },
          { label: "Post", valueLabel: "₹1000", angleDeg: 30, color: SLICE_PALETTE[5] },
        ],
      };
    }
    if (idx === 3) {
      return {
        title: "Misc Q16 Games (1000): Cricket 225, Football 175",
        slices: [
          { label: "Cricket", valueLabel: "225", angleDeg: 81, color: SLICE_PALETTE[0] },
          { label: "Other", valueLabel: "200", angleDeg: 72, color: SLICE_PALETTE[1] },
          { label: "Football", valueLabel: "175", angleDeg: 63, color: SLICE_PALETTE[2] },
          { label: "Hockey", valueLabel: "150", angleDeg: 54, color: SLICE_PALETTE[3] },
          { label: "Kabaddi", valueLabel: "125", angleDeg: 45, color: SLICE_PALETTE[4] },
          { label: "Kho-kho", valueLabel: "125", angleDeg: 45, color: SLICE_PALETTE[5] },
        ],
      };
    }
    return {
      title: "Fig 6.11 Skilled Workers (90°=4500 ⇒ Total 18,000)",
      slices: [
        { label: "Others", valueLabel: "6900", angleDeg: 138, color: SLICE_PALETTE[4] },
        { label: "Production", valueLabel: "4500", angleDeg: 90, color: SLICE_PALETTE[0] },
        { label: "Const.", valueLabel: "3600", angleDeg: 72, color: SLICE_PALETTE[1] },
        { label: "Hotel", valueLabel: "1800", angleDeg: 36, color: SLICE_PALETTE[2] },
        { label: "Agri", valueLabel: "1200", angleDeg: 24, color: SLICE_PALETTE[3] },
      ],
    };
  }

  if (mode === "percent_to_angle") {
    const idx = ((datasetIdx % 4) + 4) % 4;
    if (idx === 1) {
      return {
        title: "PS 6.6 Q4 Fruit Demand (% × 3.6°)",
        slices: [
          { label: "Mango", valueLabel: "30%", angleDeg: 108, color: SLICE_PALETTE[2] },
          { label: "Apple", valueLabel: "25%", angleDeg: 90, color: SLICE_PALETTE[5] },
          { label: "Cheeku", valueLabel: "20%", angleDeg: 72, color: SLICE_PALETTE[0] },
          { label: "S.Lime", valueLabel: "15%", angleDeg: 54, color: SLICE_PALETTE[3] },
          { label: "Orange", valueLabel: "10%", angleDeg: 36, color: SLICE_PALETTE[1] },
        ],
      };
    }
    if (idx === 2) {
      return {
        title: "Misc Q14 Signal (1% = 3.6°, 40% = 1200 ⇒ 3000)",
        slices: [
          { label: "2-Wheelers", valueLabel: "40%", angleDeg: 144, color: SLICE_PALETTE[0] },
          { label: "Cars", valueLabel: "30%", angleDeg: 108, color: SLICE_PALETTE[1] },
          { label: "Tempos", valueLabel: "12%", angleDeg: 43.2, color: SLICE_PALETTE[2] },
          { label: "Auto", valueLabel: "10%", angleDeg: 36, color: SLICE_PALETTE[4] },
          { label: "Buses", valueLabel: "8%", angleDeg: 28.8, color: SLICE_PALETTE[5] },
        ],
      };
    }
    if (idx === 3) {
      return {
        title: "Misc Q15 Noise Pollution (% × 3.6° = 360°)",
        slices: [
          { label: "Traffic", valueLabel: "50%", angleDeg: 180, color: SLICE_PALETTE[5] },
          { label: "Industry", valueLabel: "20%", angleDeg: 72, color: SLICE_PALETTE[2] },
          { label: "Trains", valueLabel: "11%", angleDeg: 39.6, color: SLICE_PALETTE[1] },
          { label: "Const.", valueLabel: "10%", angleDeg: 36, color: SLICE_PALETTE[0] },
          { label: "Aircraft", valueLabel: "9%", angleDeg: 32.4, color: SLICE_PALETTE[4] },
        ],
      };
    }
    return {
      title: "Activity (p.163) Family Budget: 1% = 3.6°",
      slices: [
        { label: "Food", valueLabel: "40%", angleDeg: 144, color: SLICE_PALETTE[0] },
        { label: "Clothing", valueLabel: "20%", angleDeg: 72, color: SLICE_PALETTE[1] },
        { label: "Education", valueLabel: "20%", angleDeg: 72, color: SLICE_PALETTE[2] },
        { label: "Rent", valueLabel: "15%", angleDeg: 54, color: SLICE_PALETTE[3] },
        { label: "Other", valueLabel: "5%", angleDeg: 18, color: SLICE_PALETTE[5] },
      ],
    };
  }

  // check_360 mode
  if (((datasetIdx % 2) + 2) % 2 === 1) {
    return {
      title: "Misc Q18 Plantation (120 Trees): Sum = 360°",
      slices: [
        { label: "Behada", valueLabel: "28", angleDeg: 84, color: SLICE_PALETTE[0] },
        { label: "Kadunimb", valueLabel: "26", angleDeg: 78, color: SLICE_PALETTE[1] },
        { label: "Arjun", valueLabel: "24", angleDeg: 72, color: SLICE_PALETTE[2] },
        { label: "Bakul", valueLabel: "22", angleDeg: 66, color: SLICE_PALETTE[3] },
        { label: "Karanj", valueLabel: "20", angleDeg: 60, color: SLICE_PALETTE[4] },
      ],
    };
  }
  return {
    title: "PS 6.6 Q2 Marks (400): Clockwise Sum = 360°",
    slices: [
      { label: "Math", valueLabel: "90", angleDeg: 81, color: SLICE_PALETTE[0] },
      { label: "Sci", valueLabel: "80", angleDeg: 72, color: SLICE_PALETTE[1] },
      { label: "Marathi", valueLabel: "70", angleDeg: 63, color: SLICE_PALETTE[2] },
      { label: "SocSci", valueLabel: "60", angleDeg: 54, color: SLICE_PALETTE[3] },
      { label: "English", valueLabel: "50", angleDeg: 45, color: SLICE_PALETTE[4] },
      { label: "Hindi", valueLabel: "50", angleDeg: 45, color: SLICE_PALETTE[5] },
    ],
  };
}

export function getPieSliceCount(mode: StatsM4Mode, datasetIdx: number): number {
  return getPieConfig(mode, datasetIdx).slices.length;
}

export function getPieSliceDetails(
  mode: StatsM4Mode,
  datasetIdx: number,
  sliceIdx: number
): {
  label: string;
  valueLabel: string;
  angleDeg: number;
  startDeg: number;
  endDeg: number;
  count: number;
} {
  const cfg = getPieConfig(mode, datasetIdx);
  const count = cfg.slices.length;
  const clamped = Math.min(count - 1, Math.max(0, sliceIdx));
  const startDeg = cfg.slices
    .slice(0, clamped)
    .reduce((acc, s) => acc + s.angleDeg, 0);
  const s = cfg.slices[clamped];
  return {
    label: s.label,
    valueLabel: s.valueLabel,
    angleDeg: s.angleDeg,
    startDeg,
    endDeg: startDeg + s.angleDeg,
    count,
  };
}

function StatsPieInner({
  mode,
  datasetIdx,
  activeSlice,
  sweepCount,
  controlsRef,
}: StatsPieStageProps & {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);
  const gl = useThree((s) => s.gl);
  const prevModeRef = useRef(mode);

  useEffect(() => {
    if (prevModeRef.current === mode) return;
    prevModeRef.current = mode;
    const controls = controlsRef.current;
    if (!controls) return;
    const rawAspect =
      gl.domElement.clientWidth / Math.max(1, gl.domElement.clientHeight);
    const pf =
      rawAspect < 0.92 ? Number((0.96 / Math.max(0.4, rawAspect)).toFixed(2)) : 1;
    controls.object.position.set(0.1 * pf, 2.35 * pf, 6.9 * pf);
    controls.target.set(0, 0.9, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate, gl]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [mode, datasetIdx, activeSlice, sweepCount, invalidate]);

  const cfg = getPieConfig(mode, datasetIdx);
  const visibleCount =
    mode === "check_360"
      ? Math.min(cfg.slices.length, Math.max(1, sweepCount))
      : cfg.slices.length;
  const clampedSlice = Math.min(visibleCount - 1, Math.max(0, activeSlice));
  const visibleSlices = cfg.slices.slice(0, visibleCount);
  const startAngles = visibleSlices.map((_, i) =>
    visibleSlices.slice(0, i).reduce((acc, prev) => acc + prev.angleDeg, 0)
  );
  const cumulativeDeg = visibleSlices.reduce((s, w) => s + w.angleDeg, 0);
  const activeLiftedIdx = mode === "check_360" ? visibleCount - 1 : clampedSlice;
  const activeStartDeg = startAngles[activeLiftedIdx] ?? 0;
  const activeAngleDeg = visibleSlices[activeLiftedIdx]?.angleDeg ?? 0;

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      <FacePlate
        text={
          mode === "check_360"
            ? `${cfg.title.split(":")[0]} • Drawn: ${cumulativeDeg.toFixed(1)}° / 360°`
            : cfg.title
        }
        position={[0, 2.54, 0]}
        size={[4.6, 0.40]}
        bgColor={cumulativeDeg >= 359.9 ? "#042f2e" : "#713f12"}
        borderColor={cumulativeDeg >= 359.9 ? "#2dd4bf" : "#fde047"}
        fontPx={41}
      />

      <group position={[0, 0.2, 0]} rotation={[0.25, 0, 0]}>
        <ProtractorBase
          activeStartDeg={activeStartDeg}
          activeAngleDeg={activeAngleDeg}
        />
        {visibleSlices.map((s, idx) => {
          const lifted = idx === activeLiftedIdx;
          return (
            <PieWedge
              key={s.label}
              startDeg={startAngles[idx]}
              angleDeg={s.angleDeg}
              radius={1.55}
              depth={lifted ? 0.48 : 0.28}
              color={s.color}
              lifted={lifted}
              label={s.label}
              valueLabel={s.valueLabel}
            />
          );
        })}
      </group>

      <StageOrbitControls
        ref={controlsRef}
        target={[0, 0.9, 0]}
        minDistance={2.2}
        maxDistance={26}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}

export function StatsPieStage(props: StatsPieStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "angle_builder"
      ? "Central Angle θ Builder"
      : props.mode === "reverse_reader"
        ? "Angle-to-Count Decoder"
        : props.mode === "percent_to_angle"
          ? "Percent (% × 3.6°) Ring"
          : "360° Clockwise Closure";

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      className="border-teal-200/80 bg-gradient-to-b from-slate-950 via-teal-950/60 to-slate-950"
      inlineHeightClass="h-[340px] sm:h-[420px]"
      hudTopLeft={
        <span className="rounded-lg bg-slate-950/75 px-2.5 py-1 text-[11px] font-extrabold text-teal-200 border border-teal-400/25">
          {hudTitle}
        </span>
      }
      onReset={() => {
        if (controlsRef.current) {
          controlsRef.current.target.set(0, 0.9, 0);
          controlsRef.current.update();
        }
      }}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0.1, 2.35, 6.9], fov: 42 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <StatsPieInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
