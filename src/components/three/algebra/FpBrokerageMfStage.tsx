"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { FpM4Mode } from "@/data/chapters/financial-m4";

export interface FpBrokerageMfStageProps {
  mode: FpM4Mode;
  side: "buy" | "sell";
  mv: number;             // 40, 50, 150, 200
  brokPct: number;        // 0.1..0.5
  includeGst: boolean;    // Nalinitai / Contract GST toggle
  tradePreset: number;    // 0=Nalinitai, 1=D'souza, 2=Mita, 3=Anagha
  nav: number;            // 10..50
  investAmt: number;      // 5000..25000
  sipMonthly: number;     // 500..3000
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
  size = [1.0, 0.25],
  fontPx = 40,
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

function fmtRupees(val: number) {
  const rounded2 = Math.round(val * 100) / 100;
  if (Math.abs(val - rounded2) > 0.0004) return val.toFixed(3);
  if (Number.isInteger(rounded2)) return rounded2.toLocaleString("en-IN");
  return rounded2.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Mode 1: Broker Toll Gate (Buy adds Brok + 18% GST; Sell subtracts Brok + 18% GST)
function BrokerGateView({
  side,
  mv,
  brokPct,
  includeGst,
}: {
  side: "buy" | "sell";
  mv: number;
  brokPct: number;
  includeGst: boolean;
}) {
  const brok = (mv * brokPct) / 100;
  const gst = includeGst ? 0.18 * brok : 0;
  const totalPerShare =
    side === "buy" ? mv + brok + gst : mv - brok - gst;

  const isBuy = side === "buy";
  const mvBarH = 0.72 + Math.min(0.88, (mv / 300) * 0.88);
  const brokBarH = 0.28 + (brokPct / 0.5) * 0.34;
  const gstBarH = includeGst ? 0.24 + (brokPct / 0.5) * 0.16 : 0;
  const resBarH = isBuy ? Math.min(1.75, mvBarH + brokBarH * 0.35 + gstBarH * 0.2) : Math.max(0.45, mvBarH - brokBarH * 0.3);

  return (
    <group>
      <RoundedBox args={[5.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`${isBuy ? "BUY (B)" : "SELL (S)"}: MV ₹${mv} ${isBuy ? "+" : "−"} ₹${fmtRupees(brok)} Brok ${includeGst ? `${isBuy ? "+" : "−"} ₹${fmtRupees(gst)} GST` : ""} = ₹${fmtRupees(totalPerShare)}`}
        position={[0, 2.6, 0]}
        size={[5.05, 0.36]}
        bgColor={isBuy ? "#065f46" : "#881337"}
        borderColor={isBuy ? "#6ee7b7" : "#fda4af"}
        fontPx={39}
      />

      {/* Base Share MV Column */}
      <group position={[-1.72, 0, 0]}>
        <RoundedBox args={[1.05, mvBarH, 0.82]} radius={0.05} position={[0, mvBarH / 2, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={0.28} />
        </RoundedBox>
        <FacePlate
          text={`Share MV: ₹${mv}`}
          position={[0, mvBarH + 0.26, 0.1]}
          size={[1.6, 0.31]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          fontPx={42}
        />
        <FacePlate
          text="Brok Base (SEBI)"
          position={[0, 0.14, 1.05]}
          size={[1.6, 0.28]}
          bgColor="#1e293b"
          borderColor="#38bdf8"
          fontPx={39}
        />
      </group>

      <FacePlate
        text={isBuy ? "+" : "−"}
        position={[-0.84, 0.72, 0.1]}
        size={[0.42, 0.3]}
        bgColor={isBuy ? "#065f46" : "#881337"}
        borderColor="#e2e8f0"
        fontPx={56}
      />

      {/* Brokerage + 18% GST Gate */}
      <group position={[0.04, 0, 0]}>
        <RoundedBox args={[1.0, brokBarH, 0.82]} radius={0.05} position={[0, brokBarH / 2, 0]}>
          <meshStandardMaterial color="#f59e0b" emissive="#b45309" emissiveIntensity={0.28} />
        </RoundedBox>
        {includeGst && (
          <RoundedBox args={[1.0, gstBarH, 0.82]} radius={0.04} position={[0, brokBarH + gstBarH / 2 + 0.03, 0]}>
            <meshStandardMaterial color="#8b5cf6" emissive="#5b21b6" emissiveIntensity={0.3} />
          </RoundedBox>
        )}
        <FacePlate
          text={`Brok ${brokPct}% + ${includeGst ? "18% GST" : "No GST"}`}
          position={[0, brokBarH + gstBarH + 0.3, 0.1]}
          size={[1.72, 0.29]}
          bgColor="#78350f"
          borderColor="#fde047"
          fontPx={38}
        />
        <FacePlate
          text={`Fee: ₹${fmtRupees(brok + gst)}/sh`}
          position={[0, 0.14, 1.05]}
          size={[1.6, 0.28]}
          bgColor="#1e293b"
          borderColor="#fde047"
          fontPx={38}
        />
      </group>

      <FacePlate
        text="="
        position={[0.92, 0.72, 0.1]}
        size={[0.42, 0.3]}
        bgColor="#1e293b"
        borderColor="#94a3b8"
        fontPx={56}
      />

      {/* Final Contract Price / Share */}
      <group position={[1.76, 0, 0]}>
        <RoundedBox
          args={[1.05, resBarH, 0.82]}
          radius={0.05}
          position={[0, resBarH / 2, 0]}
        >
          <meshStandardMaterial
            color={isBuy ? "#10b981" : "#f43f5e"}
            emissive={isBuy ? "#047857" : "#9f1239"}
            emissiveIntensity={0.28}
          />
        </RoundedBox>
        <FacePlate
          text={`${isBuy ? "Pay" : "Net"} ₹${fmtRupees(totalPerShare)}`}
          position={[0, resBarH + 0.26, 0.1]}
          size={[1.6, 0.31]}
          bgColor={isBuy ? "#065f46" : "#881337"}
          borderColor="#e2e8f0"
          fontPx={41}
        />
        <FacePlate
          text="Contract Note (1 sh)"
          position={[0, 0.14, 1.05]}
          size={[1.62, 0.28]}
          bgColor="#1e293b"
          borderColor={isBuy ? "#6ee7b7" : "#fda4af"}
          fontPx={38}
        />
      </group>
    </group>
  );
}

// Mode 2: Multi-Trade Profit / Loss Balance (Outlay vs Net Sale + Dividend)
function ProfitBalanceView({
  tradePreset,
  includeGst,
}: {
  tradePreset: number;
  includeGst: boolean;
}) {
  const presets = [
    {
      name: includeGst ? "Nalinitai +18% GST" : "Nalinitai (Ex.5)",
      outlay: includeGst ? 6028.32 : 6024,
      sale: includeGst ? 4976.4 : 4980,
      div: 600,
    },
    {
      name: "D'souza (4.4 Q5)",
      outlay: 30020,
      sale: 16460,
      div: 5000,
    },
    {
      name: "Mita (4B Q6)",
      outlay: 10210.2,
      sale: 11268.72,
      div: 0,
    },
    {
      name: "Anagha (4B Q11★)",
      outlay: 14534.52,
      sale: 14285.7,
      div: 440,
    },
  ];
  const cfg = presets[tradePreset] ?? presets[0];
  const income = +(cfg.sale + cfg.div).toFixed(2);
  const diff = +(income - cfg.outlay).toFixed(2);
  const isGain = diff >= 0;
  const maxRef = Math.max(cfg.outlay, income, 1);
  const outH = Math.max(0.35, (cfg.outlay / maxRef) * 1.66);
  const saleH = Math.max(0.28, (cfg.sale / maxRef) * 1.66);
  const divH = cfg.div > 0 ? Math.max(0.14, (cfg.div / maxRef) * 1.66) : 0;

  return (
    <group>
      <RoundedBox args={[5.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`${cfg.name}: ${isGain ? `PROFIT +₹${fmtRupees(diff)}` : `LOSS −₹${fmtRupees(Math.abs(diff))}`}`}
        position={[0, 2.6, 0]}
        size={[4.95, 0.36]}
        bgColor={isGain ? "#065f46" : "#881337"}
        borderColor={isGain ? "#6ee7b7" : "#fda4af"}
        fontPx={43}
      />

      {/* Left Pillar: Total Buy Outlay */}
      <group position={[-1.4, 0, 0]}>
        <RoundedBox args={[1.2, outH, 0.85]} radius={0.05} position={[0, outH / 2, 0]}>
          <meshStandardMaterial color="#f43f5e" emissive="#9f1239" emissiveIntensity={0.25} />
        </RoundedBox>
        <FacePlate
          text={`Outlay: ₹${fmtRupees(cfg.outlay)}`}
          position={[0, outH + 0.26, 0.1]}
          size={[1.85, 0.31]}
          bgColor="#881337"
          borderColor="#fda4af"
          fontPx={40}
        />
        <FacePlate
          text="Buy + Brok"
          position={[0, 0.14, 1.05]}
          size={[1.45, 0.28]}
          bgColor="#1e293b"
          borderColor="#fda4af"
          fontPx={40}
        />
      </group>

      {/* Center P/L Pill */}
      <FacePlate
        text={isGain ? `+₹${fmtRupees(diff)}` : `−₹${fmtRupees(Math.abs(diff))}`}
        position={[0, 0.92, 0.1]}
        size={[1.25, 0.31]}
        bgColor={isGain ? "#065f46" : "#881337"}
        borderColor="#fde047"
        fontPx={42}
      />

      {/* Right Pillar: Net Sale + Golden Dividend Cap */}
      <group position={[1.4, 0, 0]}>
        <RoundedBox args={[1.2, saleH, 0.85]} radius={0.05} position={[0, saleH / 2, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={0.25} />
        </RoundedBox>
        {divH > 0 && (
          <RoundedBox
            args={[1.2, divH, 0.85]}
            radius={0.04}
            position={[0, saleH + divH / 2 + 0.02, 0]}
          >
            <meshStandardMaterial color="#fbbf24" emissive="#b45309" emissiveIntensity={0.35} />
          </RoundedBox>
        )}
        <FacePlate
          text={`Income: ₹${fmtRupees(income)}`}
          position={[0, saleH + divH + 0.26, 0.1]}
          size={[1.85, 0.31]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          fontPx={40}
        />
        <FacePlate
          text={cfg.div > 0 ? `Sale + Div ₹${cfg.div}` : "Net Sale Proceeds"}
          position={[0, 0.14, 1.05]}
          size={[1.7, 0.28]}
          bgColor="#1e293b"
          borderColor="#fde047"
          fontPx={38}
        />
      </group>
    </group>
  );
}

// Mode 3: Mutual Fund AMC Diversification Pool & NAV Unit Slicer
function MfNavSlicerView({
  nav,
  investAmt,
}: {
  nav: number;
  investAmt: number;
}) {
  const units = +(investAmt / Math.max(0.01, nav)).toFixed(1);
  const poolH = Math.max(0.42, (nav / 50) * 1.55);
  const bars = Math.min(8, Math.max(1, Math.round(units / 100)));

  return (
    <group>
      <RoundedBox args={[5.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`₹${investAmt.toLocaleString("en-IN")} ÷ NAV ₹${fmtRupees(nav)} = ${units} Units`}
        position={[0, 2.6, 0]}
        size={[5.0, 0.36]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={42}
      />

      {/* Left: Diversified AMC Pool (Equity + Debt + Balanced) */}
      <group position={[-1.48, 0, 0]}>
        <RoundedBox args={[1.3, poolH * 0.45, 0.85]} radius={0.04} position={[0, poolH * 0.225, 0]}>
          <meshStandardMaterial color="#0ea5e9" />
        </RoundedBox>
        <RoundedBox args={[1.3, poolH * 0.35, 0.85]} radius={0.04} position={[0, poolH * 0.625, 0]}>
          <meshStandardMaterial color="#10b981" />
        </RoundedBox>
        <RoundedBox args={[1.3, poolH * 0.2, 0.85]} radius={0.04} position={[0, poolH * 0.9, 0]}>
          <meshStandardMaterial color="#f59e0b" />
        </RoundedBox>
        <FacePlate
          text={`AMC Pool | NAV ₹${fmtRupees(nav)}`}
          position={[0, poolH + 0.26, 0.1]}
          size={[1.8, 0.31]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          fontPx={40}
        />
        <FacePlate
          text="Equity + Debt + Bal"
          position={[0, 0.14, 1.05]}
          size={[1.7, 0.28]}
          bgColor="#1e293b"
          borderColor="#6ee7b7"
          fontPx={38}
        />
      </group>

      <Line
        points={[
          [-0.8, poolH * 0.55, 0],
          [0.35, 0.55, 0],
        ]}
        color="#38bdf8"
        lineWidth={3}
      />

      {/* Right: Allotted Units Grid */}
      <group position={[1.25, 0, 0]}>
        {Array.from({ length: bars }).map((_, idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          return (
            <RoundedBox
              key={idx}
              args={[0.42, 0.42, 0.42]}
              radius={0.05}
              position={[(col - 1.5) * 0.5, 0.24 + row * 0.48, 0]}
            >
              <meshStandardMaterial color="#10b981" emissive="#047857" emissiveIntensity={0.28} />
            </RoundedBox>
          );
        })}
        <FacePlate
          text={`${units} Units`}
          position={[0, (bars > 4 ? 1.15 : 0.72) + 0.28, 0.1]}
          size={[1.5, 0.31]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          fontPx={43}
        />
        <FacePlate
          text="80C Tax Save (ELSS)"
          position={[0, 0.14, 1.05]}
          size={[1.75, 0.28]}
          bgColor="#1e293b"
          borderColor="#fde047"
          fontPx={38}
        />
      </group>
    </group>
  );
}

// Mode 4: SIP 6-Month NAV Wave (Fixed Rupee SIP Buys More Units on Dips!)
function SipWaveView({ sipMonthly }: { sipMonthly: number }) {
  const navs = [25, 20, 12.5, 20, 25, 40];
  const months = ["M1", "M2", "Dip", "M4", "M5", "Peak"];
  const unitsPerMonth = navs.map((n) => +(sipMonthly / n).toFixed(1));
  const totalUnits = +unitsPerMonth.reduce((a, b) => a + b, 0).toFixed(1);
  const maxUnits = Math.max(...unitsPerMonth);

  return (
    <group>
      <RoundedBox args={[5.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`SIP ₹${sipMonthly}/mo × 6 = ${totalUnits} Total Units (More Units on Dip!)`}
        position={[0, 2.6, 0]}
        size={[5.05, 0.36]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={40}
      />

      {navs.map((nv, i) => {
        const x = (i - 2.5) * 0.84;
        const u = unitsPerMonth[i];
        const barH = Math.max(0.28, (u / maxUnits) * 1.66);
        const isDip = nv === 12.5;
        return (
          <group key={months[i]} position={[x, 0, 0]}>
            <RoundedBox args={[0.54, barH, 0.62]} radius={0.05} position={[0, barH / 2, 0]}>
              <meshStandardMaterial
                color={isDip ? "#10b981" : "#0ea5e9"}
                emissive={isDip ? "#047857" : "#0369a1"}
                emissiveIntensity={isDip ? 0.4 : 0.2}
              />
            </RoundedBox>
            <FacePlate
              text={`${months[i]}: ${u}u`}
              position={[0, barH + 0.24, 0.1]}
              size={[0.78, 0.27]}
              bgColor={isDip ? "#065f46" : "#0369a1"}
              borderColor={isDip ? "#fde047" : "#7dd3fc"}
              fontPx={37}
            />
            <FacePlate
              text={`₹${nv}`}
              position={[0, 0.14, 1.02]}
              size={[0.74, 0.26]}
              bgColor="#1e293b"
              borderColor={isDip ? "#6ee7b7" : "#475569"}
              fontPx={38}
            />
          </group>
        );
      })}
    </group>
  );
}

function FpBrokerageMfInner({
  mode,
  side,
  mv,
  brokPct,
  includeGst,
  tradePreset,
  nav,
  investAmt,
  sipMonthly,
  controlsRef,
}: FpBrokerageMfStageProps & {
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
  }, [side, mv, brokPct, includeGst, tradePreset, nav, investAmt, sipMonthly, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "broker-gate" && (
        <BrokerGateView
          side={side}
          mv={mv}
          brokPct={brokPct}
          includeGst={includeGst}
        />
      )}
      {mode === "profit-balance" && (
        <ProfitBalanceView tradePreset={tradePreset} includeGst={includeGst} />
      )}
      {mode === "mf-nav-slicer" && (
        <MfNavSlicerView nav={nav} investAmt={investAmt} />
      )}
      {mode === "sip-wave" && <SipWaveView sipMonthly={sipMonthly} />}

      <StageOrbitControls
        ref={controlsRef}
        minDistance={2.2}
        maxDistance={26}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}

export function FpBrokerageMfStage(props: FpBrokerageMfStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "broker-gate"
      ? `${props.side === "buy" ? "Buy (+)" : "Sell (−)"} MV ₹${props.mv} @ ${props.brokPct}%`
      : props.mode === "profit-balance"
        ? `Trade Net P/L Scale`
        : props.mode === "mf-nav-slicer"
          ? `Mutual Fund NAV ₹${props.nav}`
          : `SIP Monthly Wave (₹${props.sipMonthly})`;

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
        <FpBrokerageMfInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
