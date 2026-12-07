"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { FpM3Mode } from "@/data/chapters/financial-m3";

export interface FpSharesStageProps {
  mode: FpM3Mode;
  fv: number;           // 10, 25, 75, 100
  mv: number;           // 5..200 (mode 1 & 2)
  divRate: number;      // 5..40 % (mode 2)
  portfolioId: number;  // 0=Neel (24,450), 1=Joseph (37,040)
  focusCo: number;      // 0=All, 1=A, 2=B, 3=C
  compAMv: number;      // 40..200 (mode 4 RoR comparator)
  compADiv: number;     // 5..30 %
  compBMv: number;      // 40..200
  compBDiv: number;     // 5..30 %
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
  bgColor = "#0f172a",
  borderColor = "#e2e8f0",
  size = [1.0, 0.2],
  fontPx = 34,
}: {
  text: string;
  position: [number, number, number];
  bgColor?: string;
  borderColor?: string;
  size?: [number, number];
  fontPx?: number;
}) {
  const tex = usePillTexture(text, bgColor, borderColor, size[0], size[1], fontPx);
  return (
    <mesh position={position}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={tex} transparent side={THREE.DoubleSide} />
    </mesh>
  );
}

// Mode 1: Engraved Share Certificate (FV) vs Fluctuating Stock Market Tower (MV)
function FvMvMeterView({ fv, mv }: { fv: number; mv: number }) {
  const diff = mv - fv;
  const maxVal = Math.max(120, fv, mv);
  const fvH = Math.max(0.28, (fv / maxVal) * 1.68);
  const mvH = Math.max(0.24, (mv / maxVal) * 1.68);
  const status = diff > 0 ? "PREMIUM" : diff < 0 ? "DISCOUNT" : "AT PAR";
  const statusColor =
    diff > 0 ? "#10b981" : diff < 0 ? "#f43f5e" : "#38bdf8";
  const bannerBg = diff > 0 ? "#065f46" : diff < 0 ? "#881337" : "#0369a1";
  const centerY = Math.max(0.85, Math.max(fvH, mvH) * 0.55 + 0.35);

  return (
    <group>
      <RoundedBox args={[5.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>

      <FacePlate
        text={
          diff > 0
            ? `MV ₹${mv} > FV ₹${fv} ⇒ Premium ₹${diff} ▲`
            : diff < 0
              ? `MV ₹${mv} < FV ₹${fv} ⇒ Discount ₹${Math.abs(diff)} ▼`
              : `MV ₹${mv} = FV ₹${fv} ⇒ At Par (=)`
        }
        position={[0, 2.62, 0]}
        size={[4.95, 0.36]}
        bgColor={bannerBg}
        borderColor="#e2e8f0"
        fontPx={46}
      />

      {/* Left: Engraved Gold Share Certificate (Fixed FV) */}
      <group position={[-1.5, 0, 0]}>
        <RoundedBox args={[1.3, fvH, 0.85]} radius={0.06} position={[0, fvH / 2, 0]}>
          <meshStandardMaterial color="#f59e0b" emissive="#92400e" emissiveIntensity={0.28} />
        </RoundedBox>
        <FacePlate
          text={`Cert FV: ₹${fv}`}
          position={[0, fvH + 0.26, 0.1]}
          size={[1.7, 0.32]}
          bgColor="#78350f"
          borderColor="#fde047"
          fontPx={45}
        />
        <FacePlate
          text="Printed (Locked)"
          position={[0, 0.14, 1.05]}
          size={[1.8, 0.28]}
          bgColor="#1e293b"
          borderColor="#fde047"
          fontPx={41}
        />
      </group>

      {/* Center Trend Arrow / Equals Signifier */}
      <group position={[0, centerY, 0]}>
        {diff !== 0 ? (
          <mesh rotation={[0, 0, diff > 0 ? 0 : Math.PI]}>
            <coneGeometry args={[0.24, 0.46, 16]} />
            <meshStandardMaterial color={statusColor} emissive={statusColor} emissiveIntensity={0.35} />
          </mesh>
        ) : (
          <RoundedBox args={[0.52, 0.15, 0.24]} radius={0.04}>
            <meshStandardMaterial color="#38bdf8" emissive="#0369a1" emissiveIntensity={0.35} />
          </RoundedBox>
        )}
        <FacePlate
          text={diff === 0 ? "AT PAR" : `${status} ₹${Math.abs(diff)}`}
          position={[0, -0.42, 0.15]}
          size={[1.4, 0.29]}
          bgColor="#0f172a"
          borderColor={statusColor}
          fontPx={41}
        />
      </group>

      {/* Right: Stock Market Ticker Tower (Live MV) */}
      <group position={[1.5, 0, 0]}>
        <RoundedBox args={[1.3, mvH, 0.85]} radius={0.06} position={[0, mvH / 2, 0]}>
          <meshStandardMaterial color={statusColor} emissive={bannerBg} emissiveIntensity={0.32} />
        </RoundedBox>
        <FacePlate
          text={`Market MV: ₹${mv}`}
          position={[0, mvH + 0.26, 0.1]}
          size={[1.78, 0.32]}
          bgColor={bannerBg}
          borderColor="#e2e8f0"
          fontPx={45}
        />
        <FacePlate
          text="Live Price (BSE/NSE)"
          position={[0, 0.14, 1.05]}
          size={[1.85, 0.28]}
          bgColor="#1e293b"
          borderColor={statusColor}
          fontPx={40}
        />
      </group>
    </group>
  );
}

// Mode 2: Golden Laser Rule — Dividend Locks to FV, While Investment & RoR Move With MV
function DividendFvLockView({
  fv,
  mv,
  divRate,
}: {
  fv: number;
  mv: number;
  divRate: number;
}) {
  const divPerShare = +((fv * divRate) / 100).toFixed(2);
  const ror = +((divPerShare / Math.max(1, mv)) * 100).toFixed(2);
  const maxRef = Math.max(150, fv, mv);
  const fvH = Math.max(0.32, (fv / maxRef) * 1.66);
  const mvH = Math.max(0.28, (mv / maxRef) * 1.66);
  const stackCoins = Math.max(1, Math.min(6, Math.round(divPerShare / 5)));

  return (
    <group>
      <RoundedBox args={[5.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>

      <FacePlate
        text={`Div = ${divRate}% of FV ₹${fv} = ₹${divPerShare}/sh | RoR = ${ror}%`}
        position={[0, 2.62, 0]}
        size={[5.05, 0.36]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={44}
      />

      {/* Left: Face Value Anchor */}
      <group position={[-1.78, 0, 0]}>
        <RoundedBox args={[1.0, fvH, 0.82]} radius={0.05} position={[0, fvH / 2, 0]}>
          <meshStandardMaterial color="#f59e0b" emissive="#92400e" emissiveIntensity={0.3} />
        </RoundedBox>
        <FacePlate
          text={`FV ₹${fv} (Lock)`}
          position={[0, fvH + 0.26, 0.1]}
          size={[1.5, 0.31]}
          bgColor="#78350f"
          borderColor="#fde047"
          fontPx={43}
        />
      </group>

      {/* Golden Laser Beam Locking Dividend to FV */}
      <Line
        points={[
          [-1.28, fvH * 0.65, 0],
          [-0.08, stackCoins * 0.14 + 0.18, 0],
        ]}
        color="#fde047"
        lineWidth={3}
      />

      {/* Center: Dividend Coin Stack */}
      <group position={[0, 0, 0]}>
        {Array.from({ length: stackCoins }).map((_, idx) => (
          <mesh key={idx} position={[0, 0.12 + idx * 0.17, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 0.12, 24]} />
            <meshStandardMaterial color="#fbbf24" emissive="#b45309" emissiveIntensity={0.35} />
          </mesh>
        ))}
        <FacePlate
          text={`Div = ₹${divPerShare}/sh`}
          position={[0, stackCoins * 0.17 + 0.36, 0.1]}
          size={[1.5, 0.31]}
          bgColor="#92400e"
          borderColor="#fde047"
          fontPx={43}
        />
        <FacePlate
          text="Always on FV!"
          position={[0, 0.14, 1.05]}
          size={[1.45, 0.28]}
          bgColor="#78350f"
          borderColor="#fde047"
          fontPx={39}
        />
      </group>

      {/* Right: MV Cost Pillar (Only Investment Moves When MV Changes) */}
      <group position={[1.78, 0, 0]}>
        <RoundedBox args={[1.0, mvH, 0.82]} radius={0.05} position={[0, mvH / 2, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={0.3} />
        </RoundedBox>
        <FacePlate
          text={`MV ₹${mv} | RoR ${ror}%`}
          position={[0, mvH + 0.26, 0.1]}
          size={[1.6, 0.31]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          fontPx={41}
        />
        <FacePlate
          text="Invest = n × MV"
          position={[0, 0.14, 1.05]}
          size={[1.58, 0.28]}
          bgColor="#0f172a"
          borderColor="#38bdf8"
          fontPx={39}
        />
      </group>
    </group>
  );
}

const PORTFOLIOS = [
  {
    name: "Neel (Ex.4 p.101)",
    total: 24450,
    companies: [
      { code: "Co. A", detail: "350 × ₹17", amt: 5950, color: "#0ea5e9" },
      { code: "Co. B", detail: "2750 × ₹4", amt: 11000, color: "#10b981" },
      { code: "Co. C", detail: "50 × ₹150", amt: 7500, color: "#f59e0b" },
    ],
  },
  {
    name: "Joseph (4.3 Q3)",
    total: 37040,
    companies: [
      { code: "Co. A", detail: "200 × ₹20", amt: 4000, color: "#0ea5e9" },
      { code: "Co. B", detail: "45 × ₹500", amt: 22500, color: "#10b981" },
      { code: "Co. C", detail: "1 × ₹10,540", amt: 10540, color: "#f59e0b" },
    ],
  },
];

// Mode 3: Multi-Company Portfolio Skyline
function PortfolioSkylineView({
  portfolioId,
  focusCo,
}: {
  portfolioId: number;
  focusCo: number;
}) {
  const pf = PORTFOLIOS[portfolioId] ?? PORTFOLIOS[0];
  const maxAmt = Math.max(...pf.companies.map((c) => c.amt));

  return (
    <group>
      <RoundedBox args={[5.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`${pf.name} Total = ₹${pf.total.toLocaleString("en-IN")}`}
        position={[0, 2.62, 0]}
        size={[4.85, 0.36]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={46}
      />

      {pf.companies.map((co, i) => {
        const x = (i - 1) * 1.72;
        const h = Math.max(0.32, (co.amt / maxAmt) * 1.66);
        const lit = focusCo === 0 || focusCo === i + 1;
        return (
          <group key={co.code} position={[x, 0, 0]}>
            <RoundedBox args={[1.0, h, 0.82]} radius={0.05} position={[0, h / 2, 0]}>
              <meshStandardMaterial
                color={lit ? co.color : "#334155"}
                emissive={lit ? co.color : "#000000"}
                emissiveIntensity={lit ? 0.22 : 0}
              />
            </RoundedBox>
            <FacePlate
              text={`${co.code}: ₹${co.amt.toLocaleString("en-IN")}`}
              position={[0, h + 0.26, 0.1]}
              size={[1.6, 0.31]}
              bgColor={lit ? "#0f172a" : "#1e293b"}
              borderColor={lit ? co.color : "#64748b"}
              fontPx={42}
            />
            <FacePlate
              text={co.detail}
              position={[0, 0.14, 1.05]}
              size={[1.5, 0.28]}
              bgColor="#1e293b"
              borderColor={co.color}
              fontPx={40}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 4: Rate of Return Comparator (Co. A vs Co. B, same FV = ₹100)
function RorDuelView({
  compAMv,
  compADiv,
  compBMv,
  compBDiv,
}: {
  compAMv: number;
  compADiv: number;
  compBMv: number;
  compBDiv: number;
}) {
  const rorA = +((compADiv / Math.max(1, compAMv)) * 100).toFixed(2);
  const rorB = +((compBDiv / Math.max(1, compBMv)) * 100).toFixed(2);
  const maxRor = Math.max(20, rorA, rorB);
  const hA = Math.max(0.28, (rorA / maxRor) * 1.66);
  const hB = Math.max(0.28, (rorB / maxRor) * 1.66);
  const aWins = rorA > rorB;
  const bWins = rorB > rorA;

  return (
    <group>
      <RoundedBox args={[5.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>

      <FacePlate
        text={
          aWins
            ? `Same FV ₹100: Co. A Wins (${rorA}% vs ${rorB}%)!`
            : bWins
              ? `Same FV ₹100: Co. B Wins (${rorB}% vs ${rorA}%)!`
              : `Same FV ₹100: Tie! Both Yield ${rorA}%`
        }
        position={[0, 2.62, 0]}
        size={[4.95, 0.36]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={44}
      />

      {/* Company A */}
      <group position={[-1.48, 0, 0]}>
        <RoundedBox args={[1.22, hA, 0.85]} radius={0.06} position={[0, hA / 2, 0]}>
          <meshStandardMaterial
            color={aWins ? "#10b981" : "#0ea5e9"}
            emissive={aWins ? "#047857" : "#0369a1"}
            emissiveIntensity={0.3}
          />
        </RoundedBox>
        <FacePlate
          text={`Co. A: ${rorA}%${aWins ? " ★" : ""}`}
          position={[0, hA + 0.26, 0.1]}
          size={[1.72, 0.32]}
          bgColor={aWins ? "#065f46" : "#0369a1"}
          borderColor={aWins ? "#6ee7b7" : "#7dd3fc"}
          fontPx={43}
        />
        <FacePlate
          text={`${compADiv}% @ MV ₹${compAMv}`}
          position={[0, 0.14, 1.05]}
          size={[1.75, 0.28]}
          bgColor="#1e293b"
          borderColor="#7dd3fc"
          fontPx={40}
        />
      </group>

      <FacePlate
        text="VS"
        position={[0, 0.9, 0.1]}
        size={[0.6, 0.32]}
        bgColor="#1e293b"
        borderColor="#94a3b8"
        fontPx={45}
      />

      {/* Company B */}
      <group position={[1.48, 0, 0]}>
        <RoundedBox args={[1.22, hB, 0.85]} radius={0.06} position={[0, hB / 2, 0]}>
          <meshStandardMaterial
            color={bWins ? "#10b981" : "#f59e0b"}
            emissive={bWins ? "#047857" : "#92400e"}
            emissiveIntensity={0.3}
          />
        </RoundedBox>
        <FacePlate
          text={`Co. B: ${rorB}%${bWins ? " ★" : ""}`}
          position={[0, hB + 0.26, 0.1]}
          size={[1.72, 0.32]}
          bgColor={bWins ? "#065f46" : "#92400e"}
          borderColor={bWins ? "#6ee7b7" : "#fde047"}
          fontPx={43}
        />
        <FacePlate
          text={`${compBDiv}% @ MV ₹${compBMv}`}
          position={[0, 0.14, 1.05]}
          size={[1.75, 0.28]}
          bgColor="#1e293b"
          borderColor="#fde047"
          fontPx={40}
        />
      </group>
    </group>
  );
}

function FpSharesInner({
  mode,
  fv,
  mv,
  divRate,
  portfolioId,
  focusCo,
  compAMv,
  compADiv,
  compBMv,
  compBDiv,
  controlsRef,
}: FpSharesStageProps & {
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
    const rawAspect = gl.domElement.clientWidth / Math.max(1, gl.domElement.clientHeight);
    const pf = rawAspect < 0.92 ? Number((0.96 / Math.max(0.4, rawAspect)).toFixed(2)) : 1;
    controls.object.position.set(0.1 * pf, 0.85 + 1.2 * pf, 8.2 * pf);
    controls.target.set(0, 0.85, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate, gl]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [fv, mv, divRate, portfolioId, focusCo, compAMv, compADiv, compBMv, compBDiv, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "fv-mv-meter" && <FvMvMeterView fv={fv} mv={mv} />}
      {mode === "dividend-fv-lock" && (
        <DividendFvLockView fv={fv} mv={mv} divRate={divRate} />
      )}
      {mode === "portfolio-skyline" && (
        <PortfolioSkylineView portfolioId={portfolioId} focusCo={focusCo} />
      )}
      {mode === "ror-duel" && (
        <RorDuelView
          compAMv={compAMv}
          compADiv={compADiv}
          compBMv={compBMv}
          compBDiv={compBDiv}
        />
      )}

      <StageOrbitControls
        ref={controlsRef}
        minDistance={2.2}
        maxDistance={26}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}

export function FpSharesStage(props: FpSharesStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "fv-mv-meter"
      ? `FV ₹${props.fv} vs MV ₹${props.mv}`
      : props.mode === "dividend-fv-lock"
        ? `Dividend ${props.divRate}% on FV ₹${props.fv}`
        : props.mode === "portfolio-skyline"
          ? `${PORTFOLIOS[props.portfolioId]?.name ?? "Portfolio"}`
          : `RoR Duel (Co.A vs Co.B)`;

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      inlineHeightClass="h-[340px] sm:h-[420px]"
      className="border-cyan-200/80 bg-gradient-to-b from-slate-900 via-teal-950/60 to-slate-900"
      hudTopLeft={
        <div className="rounded-xl bg-slate-950/80 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-emerald-300 backdrop-blur-sm truncate">
          {hudTitle}
        </div>
      }
    >
      <Canvas
        frameloop="demand"
        gl={{ preserveDrawingBuffer: true, antialias: true }}
        dpr={[1, 2]}
        camera={{ position: [0.1, 2.05, 8.2], fov: 44 }}
      >
        <FpSharesInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
