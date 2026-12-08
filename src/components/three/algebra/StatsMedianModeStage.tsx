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
  withLuxuryOutlier: boolean; // hotel_skew toggle (VIP suite)
  vipPrice?: number;          // interactive VIP hotel slider ₹100..₹500
  continuousMode: boolean;    // continuous_gap ±0.5 toggle
  gapClosePct?: number;       // interactive gap closing slider 0..100%
  sampleIdx: number;          // 0..3 preset problem dataset
  cfPct?: number;             // interactive cumulative N*(cfPct/100) laser slider (default 50 = N/2)
  f0Shift?: number;           // interactive f0 neighbor adjuster in Mode Peak (default 0)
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

// Mode 1: Hotel Meal Price Outlier Demo (p. 139) with VIP Price Slider
function HotelSkewView({
  withLuxuryOutlier,
  vipPrice,
}: {
  withLuxuryOutlier: boolean;
  vipPrice?: number;
}) {
  const baseRates = [40, 45, 60, 65, 70, 80, 80, 90, 100];
  const vipVal =
    typeof vipPrice === "number" ? THREE.MathUtils.clamp(vipPrice, 100, 500) : 500;
  const showVip = withLuxuryOutlier;
  const rates = showVip ? [...baseRates, vipVal] : baseRates;
  const mean = Math.round((rates.reduce((a, b) => a + b, 0) / rates.length) * 10) / 10;
  const meanDisplay = Number.isInteger(mean) ? `${mean}` : mean.toFixed(1);
  const startX = -2.25;
  const stepX = showVip ? 0.5 : 0.56;
  const isSkewed = showVip && vipVal > 100;

  return (
    <group>
      <FacePlate
        text={
          isSkewed
            ? `VIP ₹${vipVal}: Mean=₹${meanDisplay} (Skewed!) vs Median=₹75 ✓`
            : showVip
              ? `10 Hotels ≤₹100: Mean=₹${meanDisplay} ≈ Median=₹75 ✓`
              : "Without VIP Hotel: Mean=₹70 & Median=₹70 Align!"
        }
        position={[0, 2.42, 0]}
        size={[4.68, 0.42]}
        bgColor={isSkewed ? "#881337" : "#064e3b"}
        borderColor={isSkewed ? "#fda4af" : "#6ee7b7"}
        fontPx={46}
      />

      {/* Base Plinth */}
      <RoundedBox args={[5.4, 0.12, 2.4]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {rates.map((r, i) => {
        const wx = startX + i * stepX;
        const h = r > 100 ? 0.74 + ((r - 100) / 400) * 1.10 : 0.16 + (r / 100) * 0.58;
        const isMedianZone = showVip ? i === 4 || i === 5 : i === 4;
        const isOutlier = showVip && i === 9;
        const col =
          isOutlier && r > 100 ? "#f43f5e" : isMedianZone ? "#14b8a6" : "#38bdf8";
        // Stagger adjacent median zone pills (₹70 vs ₹80) vertically so mobile stays crisp
        const pillY = h + (showVip && i === 5 ? 0.43 : 0.21);
        return (
          <group key={i}>
            <RoundedBox
              args={[0.36, h, 0.42]}
              radius={0.04}
              position={[wx, h / 2, 0]}
            >
              <meshStandardMaterial
                color={col}
                emissive={
                  isOutlier && r > 100 ? "#be123c" : isMedianZone ? "#0f766e" : "#000000"
                }
                emissiveIntensity={isOutlier || isMedianZone ? 0.3 : 0}
                roughness={0.3}
              />
            </RoundedBox>
            {(isMedianZone || isOutlier || i === 0) && (
              <FacePlate
                text={`₹${r}`}
                position={[wx, pillY, 0.10]}
                size={[0.74, 0.28]}
                bgColor={isOutlier && r > 100 ? "#881337" : "#042f2e"}
                borderColor={isOutlier && r > 100 ? "#fda4af" : "#5eead4"}
                fontPx={48}
              />
            )}
          </group>
        );
      })}

      {/* Median & Mean Floor Callouts */}
      <FacePlate
        text={showVip ? "Median = ₹75 ✓" : "Median = ₹70 ✓"}
        position={[startX + (isSkewed ? 3.4 : 4.3) * stepX, 0.16, 0.88]}
        size={[1.65, 0.31]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={48}
      />
      {isSkewed && (
        <FacePlate
          text={`Mean = ₹${meanDisplay} (Up!)`}
          position={[startX + 7.9 * stepX, 0.16, 0.88]}
          size={[1.8, 0.31]}
          bgColor="#881337"
          borderColor="#fda4af"
          fontPx={46}
        />
      )}
    </group>
  );
}

// Mode 2: Closing the Continuous Boundary Gap (±0.5) with Smooth Slider
function ContinuousGapView({
  continuousMode,
  gapClosePct,
}: {
  continuousMode: boolean;
  gapClosePct?: number;
}) {
  const bins = [
    { disc: "200–209", cont: "199.5–209.5", fi: 4 },
    { disc: "210–219", cont: "209.5–219.5", fi: 14 },
    { disc: "220–229", cont: "219.5–229.5", fi: 26 },
    { disc: "230–239", cont: "229.5–239.5", fi: 10 },
    { disc: "240–249", cont: "239.5–249.5", fi: 6 },
  ];
  const ratio =
    typeof gapClosePct === "number"
      ? THREE.MathUtils.clamp(gapClosePct / 100, 0, 1)
      : continuousMode
        ? 1
        : 0;
  const isContinuous = ratio >= 0.85;
  const barWidth = THREE.MathUtils.lerp(0.70, 0.95, ratio);
  const gapW = THREE.MathUtils.lerp(0.18, 0.02, ratio);
  const maxFi = 26;

  return (
    <group>
      <FacePlate
        text={
          isContinuous
            ? "Continuous (±0.5): Zero Gaps! Class Mark Unchanged ✓"
            : ratio > 0.05
              ? `Expanding Boundaries (${Math.round(ratio * 100)}%) ±0.5 → Closing Gaps`
              : "Inclusive Classes (200-209, 210-219): Empty Gaps!"
        }
        position={[0, 2.42, 0]}
        size={[4.68, 0.42]}
        bgColor={isContinuous ? "#064e3b" : "#713f12"}
        borderColor={isContinuous ? "#34d399" : "#fde047"}
        fontPx={44}
      />

      <RoundedBox args={[5.4, 0.12, 2.5]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {bins.map((b, i) => {
        const wx = -1.9 + i * 0.95;
        const h = 0.24 + (b.fi / maxFi) * 1.1;
        return (
          <group key={b.disc}>
            <RoundedBox
              args={[barWidth, h, 0.56]}
              radius={isContinuous ? 0.02 : 0.04}
              position={[wx, h / 2, 0]}
            >
              <meshStandardMaterial
                color={isContinuous ? "#14b8a6" : "#38bdf8"}
                roughness={0.3}
              />
            </RoundedBox>
            {!isContinuous && i < bins.length - 1 && (
              <RoundedBox args={[gapW, 0.16, 0.62]} radius={0.02} position={[wx + 0.475, 0.08, 0]}>
                <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={0.45} />
              </RoundedBox>
            )}
            <FacePlate
              text={isContinuous ? b.cont : b.disc}
              position={[wx, 0.14, i % 2 === 0 ? 0.80 : 1.18]}
              size={[1.04, 0.32]}
              bgColor={isContinuous ? "#042f2e" : "#1e293b"}
              borderColor={isContinuous ? "#5eead4" : "#94a3b8"}
              fontPx={46}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 3: Cumulative Frequency Staircase & Interactive Percentile / N/2 Laser Slice
function MedianStaircaseView({
  sampleIdx,
  cfPct,
}: {
  sampleIdx: number;
  cfPct?: number;
}) {
  const cfg =
    sampleIdx === 3
      ? {
          title: "PS 6.2 Q4 Bulbs: N=105 ⇒ N/2=52.5 in 50–60 (Med=52.75k)",
          N: 105,
          bins: [
            { lbl: "30-40", L: 30, h: 10, f: 12, cf: 12 },
            { lbl: "40-50", L: 40, h: 10, f: 35, cf: 47 },
            { lbl: "50-60", L: 50, h: 10, f: 20, cf: 67 },
            { lbl: "60-70", L: 60, h: 10, f: 15, cf: 82 },
            { lbl: "70-80", L: 70, h: 10, f: 8, cf: 90 },
            { lbl: "80-90", L: 80, h: 10, f: 7, cf: 97 },
            { lbl: "90-100", L: 90, h: 10, f: 8, cf: 105 },
          ],
        }
      : sampleIdx === 2
        ? {
            title: "Ex.2 (p.144): N=71 ⇒ N/2=35.5 in 30–40 (Median=37.5)",
            N: 71,
            bins: [
              { lbl: "0-10", L: 0, h: 10, f: 3, cf: 3 },
              { lbl: "10-20", L: 10, h: 10, f: 7, cf: 10 },
              { lbl: "20-30", L: 20, h: 10, f: 12, cf: 22 },
              { lbl: "30-40", L: 30, h: 10, f: 18, cf: 40 },
              { lbl: "40-50", L: 40, h: 10, f: 14, cf: 54 },
              { lbl: "50-60", L: 50, h: 10, f: 17, cf: 71 },
            ],
          }
        : sampleIdx === 1
          ? {
              title: "Ex.1 (p.143): N=60 ⇒ N/2=30 in 219.5–229.5 (Med=224.12)",
              N: 60,
              bins: [
                { lbl: "199.5-209.5", L: 199.5, h: 10, f: 4, cf: 4 },
                { lbl: "209.5-219.5", L: 209.5, h: 10, f: 14, cf: 18 },
                { lbl: "219.5-229.5", L: 219.5, h: 10, f: 26, cf: 44 },
                { lbl: "229.5-239.5", L: 229.5, h: 10, f: 10, cf: 54 },
                { lbl: "239.5-249.5", L: 239.5, h: 10, f: 6, cf: 60 },
              ],
            }
          : {
              title: "Exam (p.141): N=100 ⇒ N/2=50 in 40–60 (Median=57.33)",
              N: 100,
              bins: [
                { lbl: "0-20", L: 0, h: 20, f: 4, cf: 4 },
                { lbl: "20-40", L: 20, h: 20, f: 20, cf: 24 },
                { lbl: "40-60", L: 40, h: 20, f: 30, cf: 54 },
                { lbl: "60-80", L: 60, h: 20, f: 40, cf: 94 },
                { lbl: "80-100", L: 80, h: 20, f: 6, cf: 100 },
              ],
            };

  const count = cfg.bins.length;
  const maxH = 1.55;
  const pct = typeof cfPct === "number" ? THREE.MathUtils.clamp(cfPct, 10, 90) : 50;
  const targetK = (pct / 100) * cfg.N;
  const isMedianSlice = pct === 50;
  const activeIdx = Math.max(
    0,
    cfg.bins.findIndex((b) => b.cf >= targetK)
  );
  const activeBin = cfg.bins[activeIdx];
  const prevCf = activeIdx > 0 ? cfg.bins[activeIdx - 1].cf : 0;
  const estVal = activeBin.L + ((targetK - prevCf) / activeBin.f) * activeBin.h;
  const laserY = 0.12 + (pct / 100) * (maxH - 0.12);
  const staggerBottom = count >= 6 || sampleIdx === 1;

  return (
    <group>
      <FacePlate
        text={
          isMedianSlice
            ? cfg.title
            : `${pct}% Probe: k=${targetK.toFixed(1)} in ${activeBin.lbl} (cf=${prevCf}→${activeBin.cf}) ≈ ${estVal.toFixed(1)}`
        }
        position={[0, 2.42, 0]}
        size={[4.68, 0.42]}
        bgColor={isMedianSlice ? "#042f2e" : "#451a03"}
        borderColor={isMedianSlice ? "#2dd4bf" : "#fbbf24"}
        fontPx={43}
      />

      <RoundedBox args={[5.5, 0.12, 2.55]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {/* Horizontal Glowing Laser Plane placed BEHIND front label z-plane so it NEVER occludes cf pills! */}
      <RoundedBox args={[5.05, 0.035, 0.44]} radius={0.01} position={[0, laserY, -0.22]}>
        <meshStandardMaterial
          color={isMedianSlice ? "#fde047" : "#fb923c"}
          emissive={isMedianSlice ? "#eab308" : "#ea580c"}
          emissiveIntensity={0.65}
        />
      </RoundedBox>
      <FacePlate
        text={isMedianSlice ? `N/2 = ${cfg.N / 2}` : `${pct}% = ${targetK.toFixed(1)}`}
        position={[-2.22, laserY + 0.18, -0.22]}
        size={[1.15, 0.30]}
        bgColor="#713f12"
        borderColor="#fde047"
        fontPx={46}
      />

      {cfg.bins.map((b, i) => {
        const wx = -1.9 + (i / Math.max(1, count - 1)) * 3.8;
        const h = 0.12 + (b.cf / cfg.N) * (maxH - 0.12);
        const isHit = i === activeIdx;
        const isPrev = i === activeIdx - 1;
        return (
          <group key={b.lbl}>
            <RoundedBox
              args={[count >= 7 ? 0.44 : 0.54, h, 0.48]}
              radius={0.04}
              position={[wx, h / 2, 0]}
            >
              <meshStandardMaterial
                color={isHit ? "#10b981" : isPrev ? "#38bdf8" : "#475569"}
                emissive={isHit ? "#059669" : "#000000"}
                emissiveIntensity={isHit ? 0.35 : 0}
                roughness={0.3}
              />
            </RoundedBox>
            {/* Place cf badges cleanly in FRONT (z = 0.38) so laser beam behind NEVER slices them */}
            <FacePlate
              text={isPrev ? `cf=${b.cf}` : `${b.cf}`}
              position={[wx, h + 0.21, 0.38]}
              size={[count >= 7 ? 0.68 : 0.80, 0.28]}
              bgColor={isHit ? "#065f46" : isPrev ? "#075985" : "#1e293b"}
              borderColor={isHit ? "#6ee7b7" : isPrev ? "#7dd3fc" : "#94a3b8"}
              fontPx={48}
            />
            <FacePlate
              text={b.lbl}
              position={[wx, 0.14, staggerBottom ? (i % 2 === 0 ? 0.78 : 1.15) : 0.85]}
              size={[sampleIdx === 1 ? 0.98 : count >= 6 ? 0.78 : 0.82, 0.28]}
              bgColor="#1e293b"
              borderColor="#cbd5e1"
              fontPx={sampleIdx === 1 ? 42 : 44}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 4: Modal Class Peak & Diagonal Cross-Lines (f0, f1, f2) with Interactive f0 Balance Slider
function ModePeakView({
  sampleIdx,
  f0Shift = 0,
}: {
  sampleIdx: number;
  f0Shift?: number;
}) {
  const cfg =
    sampleIdx === 3
      ? {
          titlePrefix: "PS 6.3 Q4 Patients",
          L: 9.5,
          h: 5,
          unit: " yrs",
          bins: [
            { lbl: "0-4.5", f: 38 },
            { lbl: "4.5-9.5", f: 32 },
            { lbl: "9.5-14.5", f: 50 },
            { lbl: "14.5-19.5", f: 36 },
            { lbl: "19.5-24.5", f: 24 },
          ],
          modalIdx: 2,
        }
      : sampleIdx === 2
        ? {
            titlePrefix: "PS 6.3 Q2 Units",
            L: 60,
            h: 20,
            unit: "",
            bins: [
              { lbl: "20-40", f: 50 },
              { lbl: "40-60", f: 70 },
              { lbl: "60-80", f: 100 },
              { lbl: "80-100", f: 80 },
              { lbl: "100-120", f: 17 },
            ],
            modalIdx: 2,
          }
        : sampleIdx === 1
          ? {
              titlePrefix: "PS 6.3 Q1 Fat %",
              L: 4,
              h: 1,
              unit: "%",
              bins: [
                { lbl: "2-3", f: 30 },
                { lbl: "3-4", f: 70 },
                { lbl: "4-5", f: 80 },
                { lbl: "5-6", f: 60 },
                { lbl: "6-7", f: 20 },
              ],
              modalIdx: 2,
            }
          : {
              titlePrefix: "Ex.1 (p.147)",
              L: 10,
              h: 2,
              unit: "",
              bins: [
                { lbl: "6-8", f: 43 },
                { lbl: "8-10", f: 58 },
                { lbl: "10-12", f: 70 },
                { lbl: "12-14", f: 42 },
                { lbl: "14-16", f: 27 },
              ],
              modalIdx: 2,
            };

  const m = cfg.modalIdx;
  const f1 = cfg.bins[m].f;
  const f2 = cfg.bins[m + 1].f;
  const baseF0 = cfg.bins[m - 1].f;
  const effF0 = THREE.MathUtils.clamp(baseF0 + f0Shift, 5, f1 - 2);
  const effBins = cfg.bins.map((b, idx) =>
    idx === m - 1 ? { ...b, f: effF0 } : b
  );
  const denom = Math.max(1, 2 * f1 - effF0 - f2);
  const modeVal = cfg.L + ((f1 - effF0) / denom) * cfg.h;
  const modeStr = Number.isInteger(modeVal) ? `${modeVal}` : modeVal.toFixed(2);

  const maxF = Math.max(...effBins.map((b) => b.f));
  const barW = 0.78;
  const heights = effBins.map((b) => 0.25 + (b.f / maxF) * 1.25);
  const xs = effBins.map((_, i) => (i - 2) * 0.8);
  const xL = xs[m] - barW / 2;
  const xR = xs[m] + barW / 2;
  const h0 = heights[m - 1];
  const h1 = heights[m];
  const h2 = heights[m + 1];
  const interT = (f1 - effF0) / denom;
  const interY = h0 + interT * (h1 - h0);
  const modeX = xL + interT * barW;

  return (
    <group>
      <FacePlate
        text={`${cfg.titlePrefix}: f₀=${effF0}, f₁=${f1}, f₂=${f2} ⇒ Mode=${modeStr}${cfg.unit}`}
        position={[0, 2.42, 0]}
        size={[4.68, 0.42]}
        bgColor={f0Shift === 0 ? "#042f2e" : "#1e1b4b"}
        borderColor={f0Shift === 0 ? "#6ee7b7" : "#7dd3fc"}
        fontPx={43}
      />

      <RoundedBox args={[5.4, 0.12, 2.4]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {effBins.map((b, i) => {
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
              position={[xs[i], h + 0.21, 0]}
              size={[0.82, 0.28]}
              bgColor={isF1 ? "#064e3b" : "#0f172a"}
              borderColor={isF1 ? "#6ee7b7" : isF0 ? "#7dd3fc" : "#fcd34d"}
              fontPx={48}
            />
            <FacePlate
              text={b.lbl}
              position={[xs[i], 0.14, sampleIdx === 3 ? (i % 2 === 0 ? 0.78 : 1.12) : 0.85]}
              size={[sampleIdx === 3 ? 0.86 : 0.78, 0.28]}
              bgColor="#1e293b"
              borderColor="#cbd5e1"
              fontPx={43}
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
      {/* Exact Vertical Drop Line from Cross-Lines Intersection down to Floor Axis */}
      <Line
        points={[
          [modeX, 0, 0.32],
          [modeX, interY, 0.32],
        ]}
        color="#fb7185"
        lineWidth={3.5}
      />
      <mesh position={[modeX, interY, 0.32]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[modeX, 0.06, 0.32]}>
        <sphereGeometry args={[0.095, 16, 16]} />
        <meshStandardMaterial color="#fb7185" emissive="#e11d48" emissiveIntensity={0.75} />
      </mesh>
    </group>
  );
}

function StatsMedianModeInner({
  mode,
  withLuxuryOutlier,
  vipPrice,
  continuousMode,
  gapClosePct,
  sampleIdx,
  cfPct,
  f0Shift,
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
  }, [mode, withLuxuryOutlier, vipPrice, continuousMode, gapClosePct, sampleIdx, cfPct, f0Shift, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "hotel_skew" && (
        <HotelSkewView withLuxuryOutlier={withLuxuryOutlier} vipPrice={vipPrice} />
      )}
      {mode === "continuous_gap" && (
        <ContinuousGapView continuousMode={continuousMode} gapClosePct={gapClosePct} />
      )}
      {mode === "median_staircase" && (
        <MedianStaircaseView sampleIdx={sampleIdx} cfPct={cfPct} />
      )}
      {mode === "mode_peak" && (
        <ModePeakView sampleIdx={sampleIdx} f0Shift={f0Shift} />
      )}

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
