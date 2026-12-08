"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { StatsM1Mode } from "@/data/chapters/statistics";

export interface StatsMeanStageProps {
  mode: StatsM1Mode;
  assumedIdx: number; // 0..4 (for Assumed Mean / Step Deviation Flag A)
  clubbed: boolean;   // false = 6 raw bins, true = 4 clubbed bins (p.137)
  datasetIdx: number; // 0 = PS 6.1 Q1 Study Time, 1 = PS 6.1 Q2 Toll / Daily Sale
}

function usePillTexture(
  text: string,
  bgColor: string,
  borderColor: string,
  sw: number,
  sh: number,
  fontPx = 40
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
  size = [0.95, 0.22],
  fontPx = 38,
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

// Seesaw Fulcrum Triangle + Calibrated Beam Helper
function SeesawBeam({
  fulcrumX,
  fulcrumLabel,
  beamWidth = 5.2,
}: {
  fulcrumX: number;
  fulcrumLabel: string;
  beamWidth?: number;
}) {
  return (
    <group>
      {/* Floor Plinth */}
      <RoundedBox args={[beamWidth + 0.8, 0.12, 2.5]} radius={0.05} position={[0, -0.44, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} metalness={0.25} />
      </RoundedBox>

      {/* Glowing Teal Fulcrum Cone at Exact Mean Xbar */}
      <mesh position={[fulcrumX, -0.14, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.26, 0.5, 4]} />
        <meshStandardMaterial
          color="#14b8a6"
          emissive="#0d9488"
          emissiveIntensity={0.45}
          roughness={0.25}
        />
      </mesh>
      <FacePlate
        text={fulcrumLabel}
        position={[fulcrumX, -0.44, 1.36]}
        size={[2.0, 0.34]}
        bgColor="#042f2e"
        borderColor="#2dd4bf"
        fontPx={50}
      />

      {/* Horizontal Calibrated Balance Beam */}
      <RoundedBox args={[beamWidth, 0.12, 1.35]} radius={0.04} position={[0, 0.14, 0]}>
        <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.45} />
      </RoundedBox>
    </group>
  );
}

// Mode 1: Direct Method Weighted Seesaw
function DirectMeanView({ datasetIdx }: { datasetIdx: number }) {
  const ds =
    datasetIdx === 1
      ? {
          title: "Ex (p.130): ∑xᵢfᵢ/N = 1265/50 = 25.3 hrs",
          fulcrumLabel: "Mean X̄ = 25.3",
          minX: 17,
          span: 20,
          mean: 25.3,
          bins: [
            { xi: 17, fi: 10 },
            { xi: 22, fi: 15 },
            { xi: 27, fi: 12 },
            { xi: 32, fi: 8 },
            { xi: 37, fi: 5 },
          ],
        }
      : {
          title: "PS 6.1 Q1: ∑xᵢfᵢ/N = 218/50 = 4.36 hrs",
          fulcrumLabel: "Mean X̄ = 4.36",
          minX: 1,
          span: 8,
          mean: 4.36,
          bins: [
            { xi: 1, fi: 7 },
            { xi: 3, fi: 18 },
            { xi: 5, fi: 12 },
            { xi: 7, fi: 10 },
            { xi: 9, fi: 3 },
          ],
        };

  const toWorldX = (x: number) => -2.0 + ((x - ds.minX) / ds.span) * 4.0;
  const maxFi = Math.max(...ds.bins.map((b) => b.fi));

  return (
    <group>
      <FacePlate
        text={ds.title}
        position={[0, 2.42, 0]}
        size={[4.55, 0.42]}
        bgColor="#042f2e"
        borderColor="#2dd4bf"
        fontPx={46}
      />
      <SeesawBeam fulcrumX={toWorldX(ds.mean)} fulcrumLabel={ds.fulcrumLabel} />

      {ds.bins.map((b, i) => {
        const wx = toWorldX(b.xi);
        const h = 0.22 + (b.fi / maxFi) * 0.92;
        const colors = ["#38bdf8", "#14b8a6", "#10b981", "#2dd4bf", "#06b6d4"];
        return (
          <group key={b.xi}>
            <RoundedBox
              args={[0.56, h, 0.56]}
              radius={0.05}
              position={[wx, 0.2 + h / 2, 0]}
            >
              <meshStandardMaterial
                color={colors[i % colors.length]}
                roughness={0.3}
                metalness={0.18}
              />
            </RoundedBox>
            <FacePlate
              text={`f=${b.fi}`}
              position={[wx, 0.2 + h + 0.19, 0]}
              size={[0.78, 0.28]}
              bgColor="#0f172a"
              borderColor="#5eead4"
              fontPx={48}
            />
            <FacePlate
              text={`x=${b.xi}`}
              position={[wx, 0.14, 0.82]}
              size={[0.82, 0.27]}
              bgColor="#1e293b"
              borderColor="#94a3b8"
              fontPx={46}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 2: Assumed Mean (A) — Flag Moves While Fulcrum Xbar Stays Fixed!
function AssumedMeanView({
  assumedIdx,
  datasetIdx,
}: {
  assumedIdx: number;
  datasetIdx: number;
}) {
  const bins =
    datasetIdx === 1
      ? [
          { xi: 220, fi: 5 },
          { xi: 260, fi: 10 },
          { xi: 300, fi: 15 },
          { xi: 340, fi: 12 },
          { xi: 380, fi: 8 },
        ]
      : [
          { xi: 350, fi: 80 },
          { xi: 450, fi: 110 },
          { xi: 550, fi: 120 },
          { xi: 650, fi: 70 },
          { xi: 750, fi: 40 },
        ];
  const clampedIdx = Math.min(bins.length - 1, Math.max(0, assumedIdx));
  const A = bins[clampedIdx].xi;
  const N = bins.reduce((s, b) => s + b.fi, 0);
  const sumFd = bins.reduce((s, b) => s + b.fi * (b.xi - A), 0);
  const dbar = sumFd / N;
  const meanX = A + dbar;
  const minX = bins[0].xi;
  const span = bins[bins.length - 1].xi - minX;
  const toWorldX = (x: number) => -2.0 + ((x - minX) / span) * 4.0;
  const maxFi = Math.max(...bins.map((b) => b.fi));

  const worldA = toWorldX(A);
  const worldMean = toWorldX(meanX);
  const shiftMid = (worldA + worldMean) / 2;
  const shiftLen = Math.max(0.06, Math.abs(worldMean - worldA));

  return (
    <group>
      <FacePlate
        text={`A=${A}, d̄=${dbar.toFixed(1)} ⇒ X̄ = A+d̄ = ${meanX.toFixed(1)}`}
        position={[0, 2.42, 0]}
        size={[4.6, 0.42]}
        bgColor="#1e1b4b"
        borderColor="#fde047"
        fontPx={46}
      />
      <SeesawBeam
        fulcrumX={worldMean}
        fulcrumLabel={`True X̄=${meanX.toFixed(1)}`}
      />

      {/* Golden Assumed Mean Flag Pole at selected A (clear above bars) */}
      <mesh position={[worldA, 1.02, -0.52]}>
        <cylinderGeometry args={[0.035, 0.035, 1.72, 12]} />
        <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.4} />
      </mesh>
      <FacePlate
        text={`Flag A=${A}`}
        position={[worldA, 1.94, -0.45]}
        size={[1.28, 0.30]}
        bgColor="#713f12"
        borderColor="#fde047"
        fontPx={48}
      />

      {/* Shift bridge from A to Xbar */}
      <RoundedBox args={[shiftLen, 0.06, 0.14]} radius={0.02} position={[shiftMid, -0.18, 0.48]}>
        <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.4} />
      </RoundedBox>

      {bins.map((b, i) => {
        const wx = toWorldX(b.xi);
        const h = 0.22 + (b.fi / maxFi) * 0.88;
        const di = b.xi - A;
        const barColor =
          di < 0 ? "#fb7185" : di === 0 ? "#fde047" : "#34d399";
        const pillBg =
          di < 0 ? "#881337" : di === 0 ? "#713f12" : "#064e3b";
        const pillBorder =
          di < 0 ? "#fda4af" : di === 0 ? "#fde047" : "#6ee7b7";
        return (
          <group key={b.xi}>
            <RoundedBox
              args={[0.56, h, 0.56]}
              radius={0.05}
              position={[wx, 0.2 + h / 2, 0]}
            >
              <meshStandardMaterial
                color={barColor}
                roughness={0.3}
                metalness={0.18}
                emissive={i === clampedIdx ? "#ca8a04" : "#000000"}
                emissiveIntensity={i === clampedIdx ? 0.3 : 0}
              />
            </RoundedBox>
            <FacePlate
              text={di === 0 ? "d=0" : `d=${di > 0 ? `+${di}` : di}`}
              position={[wx, 0.2 + h + 0.20, 0.12]}
              size={[0.92, 0.28]}
              bgColor={pillBg}
              borderColor={pillBorder}
              fontPx={46}
            />
            <FacePlate
              text={`x=${b.xi}`}
              position={[wx, 0.14, 0.82]}
              size={[0.88, 0.27]}
              bgColor="#1e293b"
              borderColor="#94a3b8"
              fontPx={46}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 3: Step Deviation — GCD Lens Divides d_i by g into Tiny Integers u_i
function StepDeviationView({
  assumedIdx,
  datasetIdx,
}: {
  assumedIdx: number;
  datasetIdx: number;
}) {
  const cfg =
    datasetIdx === 1
      ? {
          g: 1000,
          bins: [
            { xi: 1500, fi: 25 },
            { xi: 2500, fi: 45 },
            { xi: 3500, fi: 50 },
            { xi: 4500, fi: 30 },
          ],
        }
      : {
          g: 500,
          bins: [
            { xi: 250, fi: 35 },
            { xi: 750, fi: 28 },
            { xi: 1250, fi: 32 },
            { xi: 1750, fi: 15 },
            { xi: 2250, fi: 10 },
          ],
        };
  const clampedIdx = Math.min(cfg.bins.length - 1, Math.max(0, assumedIdx));
  const A = cfg.bins[clampedIdx].xi;
  const N = cfg.bins.reduce((s, b) => s + b.fi, 0);
  const sumFu = cfg.bins.reduce((s, b) => s + b.fi * ((b.xi - A) / cfg.g), 0);
  const ubar = sumFu / N;
  const meanX = A + ubar * cfg.g;
  const minX = cfg.bins[0].xi;
  const span = cfg.bins[cfg.bins.length - 1].xi - minX;
  const toWorldX = (x: number) => -1.9 + ((x - minX) / span) * 3.8;
  const maxFi = Math.max(...cfg.bins.map((b) => b.fi));

  return (
    <group>
      <FacePlate
        text={`g=${cfg.g}, ū=${ubar.toFixed(3)} ⇒ X̄ = A+ūg = ${meanX.toFixed(1)}`}
        position={[0, 2.42, 0]}
        size={[4.6, 0.42]}
        bgColor="#042f2e"
        borderColor="#34d399"
        fontPx={46}
      />
      <SeesawBeam
        fulcrumX={toWorldX(meanX)}
        fulcrumLabel={`X̄ = ₹${meanX.toFixed(1)}`}
      />

      {/* GCD Lens Badge */}
      <FacePlate
        text={`÷ GCD g = ${cfg.g}`}
        position={[toWorldX(A), 1.94, -0.45]}
        size={[1.6, 0.30]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={46}
      />

      {cfg.bins.map((b) => {
        const wx = toWorldX(b.xi);
        const h = 0.22 + (b.fi / maxFi) * 0.88;
        const ui = (b.xi - A) / cfg.g;
        const col = ui < 0 ? "#38bdf8" : ui === 0 ? "#fde047" : "#10b981";
        return (
          <group key={b.xi}>
            <RoundedBox
              args={[0.56, h, 0.56]}
              radius={0.05}
              position={[wx, 0.2 + h / 2, 0]}
            >
              <meshStandardMaterial color={col} roughness={0.3} metalness={0.2} />
            </RoundedBox>
            <FacePlate
              text={`u=${ui > 0 ? `+${ui}` : ui}`}
              position={[wx, 0.2 + h + 0.20, 0.12]}
              size={[0.84, 0.28]}
              bgColor={ui === 0 ? "#713f12" : "#0f172a"}
              borderColor={ui === 0 ? "#fde047" : "#6ee7b7"}
              fontPx={48}
            />
            <FacePlate
              text={`x=${b.xi}`}
              position={[wx, 0.14, 0.82]}
              size={[0.92, 0.27]}
              bgColor="#1e293b"
              borderColor="#94a3b8"
              fontPx={46}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 4: Low-Frequency Class Clubbing (p. 137 Flood Fund Ex.1)
function ClassClubbingView({ clubbed }: { clubbed: boolean }) {
  const bins = clubbed
    ? [
        { label: "0-1k", xi: 500, fi: 6, w: 0.96, merged: true },
        { label: "1-1.5k", xi: 1250, fi: 24, w: 0.52, merged: false },
        { label: "1.5-2k", xi: 1750, fi: 18, w: 0.52, merged: false },
        { label: "2-3k", xi: 2500, fi: 2, w: 0.96, merged: true },
      ]
    : [
        { label: "0-.5k", xi: 250, fi: 2, w: 0.42, merged: false },
        { label: ".5-1k", xi: 750, fi: 4, w: 0.42, merged: false },
        { label: "1-1.5k", xi: 1250, fi: 24, w: 0.52, merged: false },
        { label: "1.5-2k", xi: 1750, fi: 18, w: 0.52, merged: false },
        { label: "2-2.5k", xi: 2250, fi: 1, w: 0.42, merged: false },
        { label: "2.5-3k", xi: 2750, fi: 1, w: 0.42, merged: false },
      ];

  const toWorldX = (x: number) => -2.05 + ((x - 250) / 2500) * 4.1;
  const maxFi = 24;

  return (
    <group>
      <FacePlate
        text={
          clubbed
            ? "After Clubbing (4 Bins): g=250 ⇒ X̄ = ₹1390"
            : "Before Clubbing (6 Bins): Low f = 2, 4 & 1, 1"
        }
        position={[0, 2.42, 0]}
        size={[4.6, 0.42]}
        bgColor={clubbed ? "#064e3b" : "#1e1b4b"}
        borderColor={clubbed ? "#34d399" : "#fda4af"}
        fontPx={46}
      />
      <SeesawBeam
        fulcrumX={toWorldX(1390)}
        fulcrumLabel="X̄ = ₹1390"
        beamWidth={5.3}
      />

      {bins.map((b) => {
        const wx = toWorldX(b.xi);
        const h = 0.22 + (b.fi / maxFi) * 1.08;
        return (
          <group key={b.label}>
            <RoundedBox
              args={[b.w, h, 0.54]}
              radius={0.05}
              position={[wx, 0.2 + h / 2, 0]}
            >
              <meshStandardMaterial
                color={b.merged ? "#10b981" : b.fi <= 4 ? "#fb7185" : "#14b8a6"}
                emissive={b.merged ? "#059669" : "#000000"}
                emissiveIntensity={b.merged ? 0.35 : 0}
                roughness={0.3}
              />
            </RoundedBox>
            <FacePlate
              text={`f=${b.fi}`}
              position={[wx, 0.2 + h + 0.19, 0]}
              size={[0.74, 0.26]}
              bgColor={b.merged ? "#064e3b" : "#0f172a"}
              borderColor={b.merged ? "#6ee7b7" : "#94a3b8"}
              fontPx={46}
            />
            <FacePlate
              text={b.label}
              position={[wx, 0.14, 0.82]}
              size={[b.merged ? 0.96 : 0.72, 0.26]}
              bgColor="#1e293b"
              borderColor="#cbd5e1"
              fontPx={42}
            />
          </group>
        );
      })}
    </group>
  );
}

function StatsMeanInner({
  mode,
  assumedIdx,
  clubbed,
  datasetIdx,
  controlsRef,
}: StatsMeanStageProps & {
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
    controls.object.position.set(0.1 * pf, 0.9 + 1.15 * pf, 7.8 * pf);
    controls.target.set(0, 0.9, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate, gl]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [mode, assumedIdx, clubbed, datasetIdx, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "direct" && <DirectMeanView datasetIdx={datasetIdx} />}
      {mode === "assumed" && (
        <AssumedMeanView assumedIdx={assumedIdx} datasetIdx={datasetIdx} />
      )}
      {mode === "step" && (
        <StepDeviationView assumedIdx={assumedIdx} datasetIdx={datasetIdx} />
      )}
      {mode === "clubbing" && <ClassClubbingView clubbed={clubbed} />}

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

export function StatsMeanStage(props: StatsMeanStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "direct"
      ? "Direct Method Seesaw"
      : props.mode === "assumed"
        ? "Assumed Mean Flag (A)"
        : props.mode === "step"
          ? "Step Deviation (÷ GCD g)"
          : props.clubbed
            ? "Clubbed Bins (p.137)"
            : "Raw 6 Bins (p.137)";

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
        camera={{ position: [0.1, 2.05, 7.8], fov: 42 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <StatsMeanInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
