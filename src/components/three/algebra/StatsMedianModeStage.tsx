"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { StatsM2Mode } from "@/data/chapters/statistics-m2";

export interface StatsMedianModeStageProps {
  mode: StatsM2Mode;
  withLuxuryOutlier: boolean; // hotel_skew toggle (₹500 VIP suite)
  continuousMode: boolean;    // continuous_gap ±0.5 toggle
  sampleIdx: number;          // 0..2 preset problem dataset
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

// Mode 1: Hotel Meal Price Outlier Demo (p. 139)
function HotelSkewView({ withLuxuryOutlier }: { withLuxuryOutlier: boolean }) {
  const baseRates = [40, 45, 60, 65, 70, 80, 80, 90, 100];
  const rates = withLuxuryOutlier ? [...baseRates, 500] : baseRates;
  const mean = Math.round(rates.reduce((a, b) => a + b, 0) / rates.length);
  const startX = -2.25;
  const stepX = withLuxuryOutlier ? 0.5 : 0.56;

  return (
    <group>
      <FacePlate
        text={
          withLuxuryOutlier
            ? `With ₹500 VIP: Mean=₹${mean} (Skewed!) vs Median=₹75 ✓`
            : "Without ₹500: Mean=₹70 & Median=₹70 Align!"
        }
        position={[0, 2.42, 0]}
        size={[4.6, 0.42]}
        bgColor={withLuxuryOutlier ? "#881337" : "#064e3b"}
        borderColor={withLuxuryOutlier ? "#fda4af" : "#6ee7b7"}
        fontPx={46}
      />

      {/* Base Plinth */}
      <RoundedBox args={[5.4, 0.12, 2.4]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {rates.map((r, i) => {
        const wx = startX + i * stepX;
        const h = r >= 500 ? 1.82 : 0.16 + (r / 100) * 0.58;
        const isMedianZone = withLuxuryOutlier ? i === 4 || i === 5 : i === 4;
        const isOutlier = r >= 500;
        const col = isOutlier ? "#f43f5e" : isMedianZone ? "#14b8a6" : "#38bdf8";
        return (
          <group key={i}>
            <RoundedBox
              args={[0.36, h, 0.42]}
              radius={0.04}
              position={[wx, h / 2, 0]}
            >
              <meshStandardMaterial
                color={col}
                emissive={isOutlier ? "#be123c" : isMedianZone ? "#0f766e" : "#000000"}
                emissiveIntensity={isOutlier || isMedianZone ? 0.3 : 0}
                roughness={0.3}
              />
            </RoundedBox>
            {(isMedianZone || isOutlier || i === 0) && (
              <FacePlate
                text={`₹${r}`}
                position={[wx, h + 0.19, 0.08]}
                size={[0.68, 0.25]}
                bgColor={isOutlier ? "#881337" : "#042f2e"}
                borderColor={isOutlier ? "#fda4af" : "#5eead4"}
                fontPx={46}
              />
            )}
          </group>
        );
      })}

      {/* Median & Mean Floor Callouts */}
      <FacePlate
        text={withLuxuryOutlier ? "Median ~₹70-80 ✓" : "Median = ₹70 ✓"}
        position={[startX + 4.5 * stepX, 0.15, 0.85]}
        size={[1.65, 0.29]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={46}
      />
      {withLuxuryOutlier && (
        <FacePlate
          text="Mean=₹113 (Past ₹100!)"
          position={[startX + 8.1 * stepX, 1.35, 0.42]}
          size={[1.95, 0.30]}
          bgColor="#881337"
          borderColor="#fda4af"
          fontPx={44}
        />
      )}
    </group>
  );
}

// Mode 2: Closing the Continuous Boundary Gap (±0.5)
function ContinuousGapView({ continuousMode }: { continuousMode: boolean }) {
  const bins = [
    { disc: "200–209", cont: "199.5–209.5", fi: 4 },
    { disc: "210–219", cont: "209.5–219.5", fi: 14 },
    { disc: "220–229", cont: "219.5–229.5", fi: 26 },
    { disc: "230–239", cont: "229.5–239.5", fi: 10 },
    { disc: "240–249", cont: "239.5–249.5", fi: 6 },
  ];
  const barWidth = continuousMode ? 0.94 : 0.72;
  const maxFi = 26;

  return (
    <group>
      <FacePlate
        text={
          continuousMode
            ? "Continuous (±0.5): Zero Gaps! Class Mark Stays Same ✓"
            : "Inclusive Classes (200-209, 210-219): Empty Gaps Appear!"
        }
        position={[0, 2.42, 0]}
        size={[4.6, 0.42]}
        bgColor={continuousMode ? "#064e3b" : "#713f12"}
        borderColor={continuousMode ? "#34d399" : "#fde047"}
        fontPx={44}
      />

      <RoundedBox args={[5.4, 0.12, 2.4]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {bins.map((b, i) => {
        const wx = -1.9 + i * 0.95;
        const h = 0.24 + (b.fi / maxFi) * 1.1;
        return (
          <group key={b.disc}>
            <RoundedBox
              args={[barWidth, h, 0.56]}
              radius={continuousMode ? 0.02 : 0.04}
              position={[wx, h / 2, 0]}
            >
              <meshStandardMaterial
                color={continuousMode ? "#14b8a6" : "#38bdf8"}
                roughness={0.3}
              />
            </RoundedBox>
            {!continuousMode && i < bins.length - 1 && (
              <RoundedBox args={[0.14, 0.16, 0.62]} radius={0.02} position={[wx + 0.475, 0.08, 0]}>
                <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={0.45} />
              </RoundedBox>
            )}
            <FacePlate
              text={continuousMode ? b.cont : b.disc}
              position={[wx, 0.14, i % 2 === 0 ? 0.80 : 1.12]}
              size={[0.96, 0.30]}
              bgColor={continuousMode ? "#042f2e" : "#1e293b"}
              borderColor={continuousMode ? "#5eead4" : "#94a3b8"}
              fontPx={42}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 3: Cumulative Frequency Staircase & N/2 Horizontal Laser Slice
function MedianStaircaseView({ sampleIdx }: { sampleIdx: number }) {
  const cfg =
    sampleIdx === 2
      ? {
          title: "Ex.2 (p.144): N=71 ⇒ N/2=35.5 in 30–40 (Median=37.5)",
          N: 71,
          medIdx: 3,
          cfPrev: 22,
          bins: [
            { lbl: "0-10", cf: 3 },
            { lbl: "10-20", cf: 10 },
            { lbl: "20-30", cf: 22 },
            { lbl: "30-40", cf: 40 },
            { lbl: "40-50", cf: 54 },
            { lbl: "50-60", cf: 71 },
          ],
        }
      : sampleIdx === 1
        ? {
            title: "Ex.1 (p.143): N=60 ⇒ N/2=30 in 219.5–229.5 (Med=224.12)",
            N: 60,
            medIdx: 2,
            cfPrev: 18,
            bins: [
              { lbl: "204.5", cf: 4 },
              { lbl: "214.5", cf: 18 },
              { lbl: "224.5", cf: 44 },
              { lbl: "234.5", cf: 54 },
              { lbl: "244.5", cf: 60 },
            ],
          }
        : {
            title: "Exam (p.141): N=100 ⇒ N/2=50 in 40–60 (Median=57.33)",
            N: 100,
            medIdx: 2,
            cfPrev: 24,
            bins: [
              { lbl: "0-20", cf: 4 },
              { lbl: "20-40", cf: 24 },
              { lbl: "40-60", cf: 54 },
              { lbl: "60-80", cf: 94 },
              { lbl: "80-100", cf: 100 },
            ],
          };

  const count = cfg.bins.length;
  const maxH = 1.55;
  const nHalfY = (0.5) * maxH;

  return (
    <group>
      <FacePlate
        text={cfg.title}
        position={[0, 2.42, 0]}
        size={[4.6, 0.42]}
        bgColor="#042f2e"
        borderColor="#2dd4bf"
        fontPx={43}
      />

      <RoundedBox args={[5.4, 0.12, 2.4]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {/* Horizontal Glowing N/2 Laser Plane */}
      <RoundedBox args={[4.9, 0.03, 0.85]} radius={0.01} position={[0, nHalfY, 0]}>
        <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.6} />
      </RoundedBox>
      <FacePlate
        text={`N/2 = ${cfg.N / 2}`}
        position={[-2.25, nHalfY + 0.16, 0.48]}
        size={[1.05, 0.28]}
        bgColor="#713f12"
        borderColor="#fde047"
        fontPx={46}
      />

      {cfg.bins.map((b, i) => {
        const wx = -1.8 + (i / Math.max(1, count - 1)) * 3.6;
        const h = 0.12 + (b.cf / cfg.N) * (maxH - 0.12);
        const isMed = i === cfg.medIdx;
        const isPrev = i === cfg.medIdx - 1;
        return (
          <group key={b.lbl}>
            <RoundedBox
              args={[0.56, h, 0.56]}
              radius={0.04}
              position={[wx, h / 2, 0]}
            >
              <meshStandardMaterial
                color={isMed ? "#10b981" : isPrev ? "#38bdf8" : "#475569"}
                emissive={isMed ? "#059669" : "#000000"}
                emissiveIntensity={isMed ? 0.35 : 0}
                roughness={0.3}
              />
            </RoundedBox>
            <FacePlate
              text={isPrev ? `cf=${b.cf}` : `${b.cf}`}
              position={[wx, h + 0.18, 0.1]}
              size={[0.78, 0.25]}
              bgColor={isMed ? "#065f46" : isPrev ? "#075985" : "#1e293b"}
              borderColor={isMed ? "#6ee7b7" : isPrev ? "#7dd3fc" : "#94a3b8"}
              fontPx={44}
            />
            <FacePlate
              text={b.lbl}
              position={[wx, 0.14, 0.85]}
              size={[0.76, 0.25]}
              bgColor="#1e293b"
              borderColor="#cbd5e1"
              fontPx={38}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 4: Modal Class Peak & Diagonal Cross-Lines (f0, f1, f2)
function ModePeakView({ sampleIdx }: { sampleIdx: number }) {
  const cfg =
    sampleIdx === 2
      ? {
          title: "PS 6.3 Q2 Units: Modal 60–80 ⇒ Mode = 72",
          bins: [
            { lbl: "20-40", f: 50 },
            { lbl: "40-60", f: 70 },
            { lbl: "60-80", f: 100 },
            { lbl: "80-100", f: 80 },
            { lbl: "100-120", f: 17 },
          ],
          modalIdx: 2,
          modeOffsetNorm: (100 - 70) / (200 - 70 - 80) - 0.5,
        }
      : sampleIdx === 1
        ? {
            title: "PS 6.3 Q1 Fat %: Modal 4–5 ⇒ Mode = 4.33%",
            bins: [
              { lbl: "2-3", f: 30 },
              { lbl: "3-4", f: 70 },
              { lbl: "4-5", f: 80 },
              { lbl: "5-6", f: 60 },
              { lbl: "6-7", f: 20 },
            ],
            modalIdx: 2,
            modeOffsetNorm: (80 - 70) / (160 - 70 - 60) - 0.5,
          }
        : {
            title: "Ex.1 (p.147): f₀=58, f₁=70, f₂=42 ⇒ Mode = 10.6",
            bins: [
              { lbl: "6-8", f: 43 },
              { lbl: "8-10", f: 58 },
              { lbl: "10-12", f: 70 },
              { lbl: "12-14", f: 42 },
              { lbl: "14-16", f: 27 },
            ],
            modalIdx: 2,
            modeOffsetNorm: (70 - 58) / (140 - 58 - 42) - 0.5,
          };

  const maxF = Math.max(...cfg.bins.map((b) => b.f));
  const barW = 0.78;
  const heights = cfg.bins.map((b) => 0.25 + (b.f / maxF) * 1.25);
  const xs = cfg.bins.map((_, i) => (i - 2) * 0.8);
  const m = cfg.modalIdx;
  const xL = xs[m] - barW / 2;
  const xR = xs[m] + barW / 2;
  const h0 = heights[m - 1];
  const h1 = heights[m];
  const h2 = heights[m + 1];
  const modeX = xs[m] + cfg.modeOffsetNorm * barW;

  return (
    <group>
      <FacePlate
        text={cfg.title}
        position={[0, 2.42, 0]}
        size={[4.6, 0.42]}
        bgColor="#042f2e"
        borderColor="#6ee7b7"
        fontPx={43}
      />

      <RoundedBox args={[5.4, 0.12, 2.4]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {cfg.bins.map((b, i) => {
        const isF1 = i === m;
        const isF0 = i === m - 1;
        const isF2 = i === m + 1;
        const h = heights[i];
        const col = isF1 ? "#10b981" : isF0 ? "#38bdf8" : isF2 ? "#f59e0b" : "#475569";
        return (
          <group key={b.lbl}>
            <RoundedBox
              args={[barW, h, 0.52]}
              radius={0.03}
              position={[xs[i], h / 2, 0]}
            >
              <meshStandardMaterial
                color={col}
                emissive={isF1 ? "#059669" : "#000000"}
                emissiveIntensity={isF1 ? 0.35 : 0}
                roughness={0.3}
              />
            </RoundedBox>
            <FacePlate
              text={isF1 ? `f₁=${b.f}` : isF0 ? `f₀=${b.f}` : isF2 ? `f₂=${b.f}` : `${b.f}`}
              position={[xs[i], h + 0.2, 0]}
              size={[0.76, 0.25]}
              bgColor={isF1 ? "#064e3b" : "#0f172a"}
              borderColor={isF1 ? "#6ee7b7" : isF0 ? "#7dd3fc" : "#fcd34d"}
              fontPx={44}
            />
            <FacePlate
              text={b.lbl}
              position={[xs[i], 0.14, 0.85]}
              size={[0.72, 0.24]}
              bgColor="#1e293b"
              borderColor="#cbd5e1"
              fontPx={38}
            />
          </group>
        );
      })}

      {/* 3D Cross-Lines Visualizing Geometric Mode Formula */}
      <Line
        points={[
          [xL, h1, 0.3],
          [xR, h2, 0.3],
        ]}
        color="#fde047"
        lineWidth={3}
      />
      <Line
        points={[
          [xL, h0, 0.3],
          [xR, h1, 0.3],
        ]}
        color="#fde047"
        lineWidth={3}
      />
      {/* Vertical Drop Line to Floor Axis */}
      <Line
        points={[
          [modeX, 0, 0.32],
          [modeX, h1 * 0.92, 0.32],
        ]}
        color="#fb7185"
        lineWidth={3}
      />
      <mesh position={[modeX, 0.05, 0.32]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial color="#fb7185" emissive="#e11d48" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function StatsMedianModeInner({
  mode,
  withLuxuryOutlier,
  continuousMode,
  sampleIdx,
  controlsRef,
}: StatsMedianModeStageProps & {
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
  }, [mode, withLuxuryOutlier, continuousMode, sampleIdx, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "hotel_skew" && (
        <HotelSkewView withLuxuryOutlier={withLuxuryOutlier} />
      )}
      {mode === "continuous_gap" && (
        <ContinuousGapView continuousMode={continuousMode} />
      )}
      {mode === "median_staircase" && (
        <MedianStaircaseView sampleIdx={sampleIdx} />
      )}
      {mode === "mode_peak" && <ModePeakView sampleIdx={sampleIdx} />}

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

export function StatsMedianModeStage(props: StatsMedianModeStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "hotel_skew"
      ? props.withLuxuryOutlier
        ? "Hotel Skew (Mean ₹113)"
        : "No Outlier (Aligned)"
      : props.mode === "continuous_gap"
        ? props.continuousMode
          ? "Continuous ±0.5 ✓"
          : "Inclusive Gaps"
        : props.mode === "median_staircase"
          ? "Cumulative cf & N/2"
          : "Modal Cross-Lines (f₀,f₁,f₂)";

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
        <StatsMedianModeInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
