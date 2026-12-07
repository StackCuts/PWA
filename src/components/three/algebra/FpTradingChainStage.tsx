"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { FpM2Mode } from "@/data/chapters/financial-m2";

export interface FpTradingChainStageProps {
  mode: FpM2Mode;
  chainPreset: number;   // 0=Watch (200->300->400), 1=Cycle (4000->4800->5200), 2=PS4A Q10★ (5000->6000->6500)
  chainStage: number;    // 1..4 (Manufacturer -> Wholesaler -> Retailer -> Consumer)
  itcPreset: number;     // 0=Rohit (8k/6.5k), 1=Jay (1800/1440), 2=Inclusive (1525/1220), 3=Excess ITC (3500/4200)
  outputTax: number;     // 1000..10000
  inputTax: number;      // 500..9000
  compType: "trader" | "restaurant";
  compSalesLakh: number; // 1..10 Lakh quarterly sales
  igstPct: number;       // 0..100 cascade slider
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
  bgColor = "#0f172a",
  borderColor = "#e2e8f0",
  size = [0.9, 0.2],
  fontPx = 36,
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

const CHAIN_PRESETS = [
  { name: "Watch (12%)", prices: [200, 300, 400], gst: [24, 36, 48], net: [24, 12, 12], userPays: 448 },
  { name: "Cycle (12%)", prices: [4000, 4800, 5200], gst: [480, 576, 624], net: [480, 96, 48], userPays: 5824 },
  { name: "Q10★ (12%)", prices: [5000, 6000, 6500], gst: [600, 720, 780], net: [600, 120, 60], userPays: 7280 },
];

// Mode 1: pp.88,92,111 4-Stage Trading Chain Conveyor & Twin Govt Tanks
function WatchChainView({
  chainPreset,
  chainStage,
}: {
  chainPreset: number;
  chainStage: number;
}) {
  const cfg = CHAIN_PRESETS[chainPreset] ?? CHAIN_PRESETS[0];
  const cumGovtTax =
    chainStage === 1
      ? cfg.net[0]
      : chainStage === 2
        ? cfg.net[0] + cfg.net[1]
        : cfg.net[0] + cfg.net[1] + cfg.net[2];
  const totalTax = cfg.gst[2];
  const cgstFill = Math.max(0.08, (cumGovtTax / totalTax) * 0.95);
  const sgstFill = cgstFill;

  const nodes = [
    { label: "Mfg", price: `₹${cfg.prices[0]}`, net: `+₹${cfg.net[0]}`, kind: "B2B", x: -2.4 },
    { label: "Whol", price: `₹${cfg.prices[1]}`, net: `+₹${cfg.net[1]}`, kind: "B2B", x: -0.8 },
    { label: "Retail", price: `₹${cfg.prices[2]}`, net: `+₹${cfg.net[2]}`, kind: "B2C", x: 0.8 },
    { label: "Buyer", price: `₹${cfg.userPays}`, net: `Tax ₹${totalTax}`, kind: "End", x: 2.4 },
  ];

  const crateX = nodes[Math.min(3, Math.max(0, chainStage - 1))].x;

  return (
    <group>
      <RoundedBox args={[7.2, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`${cfg.name}: Govt Collected ₹${cumGovtTax} (CGST ₹${cumGovtTax / 2} + SGST ₹${cumGovtTax / 2})`}
        position={[0, 2.8, 0]}
        size={[5.35, 0.25]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={32}
      />

      {/* Conveyor Line */}
      <Line
        points={[
          [-2.4, 0.45, 0],
          [2.4, 0.45, 0],
        ]}
        color="#22d3ee"
        lineWidth={3}
      />

      {/* Moving Goods Package Crate */}
      <RoundedBox args={[0.38, 0.28, 0.38]} radius={0.04} position={[crateX, 0.65, 0.25]}>
        <meshStandardMaterial color="#fde047" emissive="#ca8a04" emissiveIntensity={0.45} />
      </RoundedBox>

      {/* 4 Shop Stations */}
      {nodes.map((nd, i) => {
        const visited = i + 1 <= chainStage;
        const active = i + 1 === chainStage;
        return (
          <group key={nd.label} position={[nd.x, 0, 0]}>
            <RoundedBox args={[0.92, 0.48, 0.85]} radius={0.05} position={[0, 0.24, 0]}>
              <meshStandardMaterial
                color={
                  active
                    ? "#0284c7"
                    : visited
                      ? i === 3
                        ? "#92400e"
                        : "#065f46"
                      : "#334155"
                }
              />
            </RoundedBox>
            <FacePlate
              text={`${nd.label} (${nd.kind})`}
              position={[0, 0.24, 0.46]}
              size={[0.88, 0.19]}
              bgColor="#0f172a"
              borderColor={active ? "#fde047" : "#38bdf8"}
              fontPx={33}
            />
            <FacePlate
              text={`${nd.price} | ${nd.net}`}
              position={[0, -0.26, 0.72]}
              size={[1.28, 0.18]}
              bgColor={visited ? "#064e3b" : "#1e293b"}
              borderColor={visited ? "#6ee7b7" : "#475569"}
              fontPx={32}
            />
            {i < 3 && visited && (
              <Line
                points={[
                  [0, 0.48, 0],
                  [nd.x < 0 ? -0.95 - nd.x : 0.95 - nd.x, 1.32, 0],
                ]}
                color="#34d399"
                lineWidth={2}
              />
            )}
          </group>
        );
      })}

      {/* Twin Govt Treasury Tanks at Top Center */}
      <group position={[-0.95, 1.32, 0]}>
        <RoundedBox args={[1.3, cgstFill, 0.75]} radius={0.05} position={[0, cgstFill / 2, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={0.3} />
        </RoundedBox>
        <FacePlate
          text={`CGST Treasury: ₹${cumGovtTax / 2}`}
          position={[0, cgstFill + 0.2, 0.1]}
          size={[1.7, 0.2]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          fontPx={33}
        />
      </group>
      <group position={[0.95, 1.32, 0]}>
        <RoundedBox args={[1.3, sgstFill, 0.75]} radius={0.05} position={[0, sgstFill / 2, 0]}>
          <meshStandardMaterial color="#f59e0b" emissive="#b45309" emissiveIntensity={0.3} />
        </RoundedBox>
        <FacePlate
          text={`SGST Treasury: ₹${cumGovtTax / 2}`}
          position={[0, sgstFill + 0.2, 0.1]}
          size={[1.7, 0.2]}
          bgColor="#92400e"
          borderColor="#fde047"
          fontPx={33}
        />
      </group>
    </group>
  );
}

// Mode 2: pp.90-93 Output Tax − ITC Piston Tank
function ItcDeductorView({
  outputTax,
  inputTax,
}: {
  outputTax: number;
  inputTax: number;
}) {
  const payable = Math.max(0, outputTax - inputTax);
  const excess = Math.max(0, inputTax - outputTax);
  const maxRef = Math.max(2000, outputTax, inputTax);
  const outH = Math.max(0.18, (outputTax / maxRef) * 1.9);
  const inH = Math.max(0.18, (inputTax / maxRef) * 1.9);
  const payH = Math.max(0.08, (payable / maxRef) * 1.9);

  return (
    <group>
      <RoundedBox args={[6.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={
          excess > 0
            ? `Output ₹${outputTax} < ITC ₹${inputTax} ⇒ Pay ₹0 (Credit ₹${excess} Carried!)`
            : `GST Payable = ₹${outputTax} − ₹${inputTax} = ₹${payable} (CGST ₹${payable / 2} + SGST ₹${payable / 2})`
        }
        position={[0, 2.75, 0]}
        size={[5.55, 0.25]}
        bgColor={excess > 0 ? "#92400e" : "#065f46"}
        borderColor={excess > 0 ? "#fde047" : "#6ee7b7"}
        fontPx={30}
      />

      {/* Output Collected Tank */}
      <group position={[-1.95, 0, 0]}>
        <RoundedBox args={[1.05, outH, 0.9]} radius={0.06} position={[0, outH / 2, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={0.25} />
        </RoundedBox>
        <FacePlate
          text={`Output: ₹${outputTax.toLocaleString("en-IN")}`}
          position={[0, outH + 0.24, 0.1]}
          size={[1.65, 0.21]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          fontPx={33}
        />
      </group>

      <FacePlate
        text="−"
        position={[-0.98, 0.85, 0.1]}
        size={[0.38, 0.28]}
        bgColor="#1e293b"
        borderColor="#94a3b8"
        fontPx={56}
      />

      {/* Input Tax Credit (ITC) Tank */}
      <group position={[0, 0, 0]}>
        <RoundedBox args={[1.05, inH, 0.9]} radius={0.06} position={[0, inH / 2, 0]}>
          <meshStandardMaterial color="#f59e0b" emissive="#b45309" emissiveIntensity={0.25} />
        </RoundedBox>
        <FacePlate
          text={`ITC Paid: ₹${inputTax.toLocaleString("en-IN")}`}
          position={[0, inH + 0.24, 0.1]}
          size={[1.65, 0.21]}
          bgColor="#92400e"
          borderColor="#fde047"
          fontPx={33}
        />
      </group>

      <FacePlate
        text="="
        position={[0.98, 0.85, 0.1]}
        size={[0.38, 0.28]}
        bgColor="#1e293b"
        borderColor="#94a3b8"
        fontPx={56}
      />

      {/* Payable Net Tank */}
      <group position={[1.95, 0, 0]}>
        <RoundedBox args={[1.05, payH, 0.9]} radius={0.06} position={[0, payH / 2, 0]}>
          <meshStandardMaterial
            color={payable === 0 ? "#64748b" : "#10b981"}
            emissive={payable === 0 ? "#000000" : "#047857"}
            emissiveIntensity={0.35}
          />
        </RoundedBox>
        <FacePlate
          text={payable === 0 ? "Cash Due: ₹0 ✓" : `Pay: ₹${payable.toLocaleString("en-IN")}`}
          position={[0, payH + 0.24, 0.1]}
          size={[1.65, 0.21]}
          bgColor={payable === 0 ? "#7c2d12" : "#065f46"}
          borderColor="#6ee7b7"
          fontPx={33}
        />
      </group>
    </group>
  );
}

// Mode 3: p.94 Regular Dealer vs Composition Shop Booth
function CompositionCompareView({
  compType,
  compSalesLakh,
}: {
  compType: "trader" | "restaurant";
  compSalesLakh: number;
}) {
  const rate = compType === "restaurant" ? 5 : 1;
  const salesRupees = compSalesLakh * 100000;
  const compTax = (salesRupees * rate) / 100;
  const regOutTax = (salesRupees * (compType === "restaurant" ? 5 : 18)) / 100;
  const compH = Math.max(0.18, (rate / 18) * 1.85);
  const regH = Math.max(0.35, ((compType === "restaurant" ? 5 : 18) / 18) * 1.85);

  return (
    <group>
      <RoundedBox args={[7.0, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`Quarterly Sales ₹${compSalesLakh}L | Composition ${rate}% = ₹${compTax.toLocaleString("en-IN")} (No ITC!)`}
        position={[0, 2.75, 0]}
        size={[5.45, 0.25]}
        bgColor="#7c2d12"
        borderColor="#fdba74"
        fontPx={31}
      />

      {/* Left: Regular Shop */}
      <group position={[-1.75, 0, 0]}>
        <RoundedBox args={[1.45, regH, 0.95]} radius={0.06} position={[0, regH / 2, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={0.25} />
        </RoundedBox>
        <FacePlate
          text={`Regular: Collects ${compType === "restaurant" ? 5 : 18}%`}
          position={[0, regH + 0.24, 0.1]}
          size={[2.3, 0.2]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          fontPx={32}
        />
        <FacePlate
          text={`Tax Invoice • Claims ITC ✓ (₹${regOutTax.toLocaleString("en-IN")})`}
          position={[0, -0.26, 0.72]}
          size={[2.6, 0.19]}
          bgColor="#064e3b"
          borderColor="#6ee7b7"
          fontPx={30}
        />
      </group>

      {/* Right: Composition Shop (< 1.5 Cr) */}
      <group position={[1.75, 0, 0]}>
        <RoundedBox args={[1.45, compH, 0.95]} radius={0.06} position={[0, compH / 2, 0]}>
          <meshStandardMaterial color="#f59e0b" emissive="#b45309" emissiveIntensity={0.3} />
        </RoundedBox>
        <FacePlate
          text={`Composition: Flat ${rate}% (${rate / 2}+${rate / 2})`}
          position={[0, compH + 0.24, 0.1]}
          size={[2.35, 0.2]}
          bgColor="#92400e"
          borderColor="#fde047"
          fontPx={31}
        />
        <FacePlate
          text="Bill of Supply • NO ITC ✗ • Same State"
          position={[0, -0.26, 0.72]}
          size={[2.65, 0.19]}
          bgColor="#881337"
          borderColor="#fda4af"
          fontPx={30}
        />
      </group>
    </group>
  );
}

// Mode 4: p.96 IGST Credit Cascade Tank (MH bought from PB ₹5,600 IGST -> Output ₹3,500 CGST + ₹3,500 SGST)
function IgstWaterfallView({ igstPct }: { igstPct: number }) {
  const t = igstPct / 100;
  const cgstCleared = Math.round(Math.min(1, Math.max(0, (t - 0.15) / 0.4)) * 3500);
  const sgstCleared = Math.round(Math.min(1, Math.max(0, (t - 0.55) / 0.45)) * 2100);
  const sgstCashDue = 3500 - sgstCleared;

  return (
    <group>
      <RoundedBox args={[7.2, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={
          t < 0.2
            ? "Punjab→MH Purchase: ₹5,600 IGST Credit Ready"
            : t < 0.6
              ? `Step 2: ₹${cgstCleared} Clears CGST (IGST Liability = ₹0)`
              : `Step 3: Remaining ₹${sgstCleared} Credit to SGST ⇒ Pay ₹${sgstCashDue} SGST ✓`
        }
        position={[0, 2.78, 0]}
        size={[5.5, 0.25]}
        bgColor={sgstCashDue === 1400 ? "#065f46" : "#4338ca"}
        borderColor={sgstCashDue === 1400 ? "#6ee7b7" : "#a5b4fc"}
        fontPx={30}
      />

      {/* Source Tank: IGST Credit ₹5,600 */}
      <group position={[-2.2, 0, 0]}>
        <RoundedBox args={[1.1, 1.6, 0.9]} radius={0.06} position={[0, 0.8, 0]}>
          <meshStandardMaterial color="#6366f1" emissive="#3730a3" emissiveIntensity={0.3} />
        </RoundedBox>
        <FacePlate
          text="IGST Credit: ₹5,600"
          position={[0, 1.85, 0.1]}
          size={[1.6, 0.21]}
          bgColor="#312e81"
          borderColor="#a5b4fc"
          fontPx={32}
        />
      </group>

      {/* Priority Gate 1: IGST Output = 0 */}
      <group position={[-0.45, 0, 0]}>
        <RoundedBox args={[0.85, 0.2, 0.85]} radius={0.04} position={[0, 0.1, 0]}>
          <meshStandardMaterial color="#334155" />
        </RoundedBox>
        <FacePlate
          text="1st IGST: ₹0"
          position={[0, 0.45, 0.1]}
          size={[1.15, 0.19]}
          bgColor="#1e293b"
          borderColor="#64748b"
          fontPx={31}
        />
      </group>

      {/* Priority Gate 2: CGST Output = ₹3,500 */}
      <group position={[0.95, 0, 0]}>
        <RoundedBox
          args={[0.92, 0.25 + (cgstCleared / 3500) * 1.1, 0.85]}
          radius={0.05}
          position={[0, (0.25 + (cgstCleared / 3500) * 1.1) / 2, 0]}
        >
          <meshStandardMaterial color={cgstCleared >= 3500 ? "#10b981" : "#0ea5e9"} />
        </RoundedBox>
        <FacePlate
          text={`2nd CGST: −₹${cgstCleared}`}
          position={[0, 1.62, 0.1]}
          size={[1.45, 0.2]}
          bgColor={cgstCleared >= 3500 ? "#065f46" : "#0369a1"}
          borderColor="#6ee7b7"
          fontPx={31}
        />
      </group>

      {/* Priority Gate 3: SGST Output = ₹3,500 (₹2,100 credit + ₹1,400 Cash!) */}
      <group position={[2.45, 0, 0]}>
        <RoundedBox
          args={[0.92, 0.25 + (sgstCleared / 3500) * 1.1, 0.85]}
          radius={0.05}
          position={[0, (0.25 + (sgstCleared / 3500) * 1.1) / 2, 0]}
        >
          <meshStandardMaterial color="#f59e0b" />
        </RoundedBox>
        <FacePlate
          text={`3rd SGST Due: ₹${sgstCashDue}`}
          position={[0, 1.62, 0.1]}
          size={[1.5, 0.2]}
          bgColor={sgstCashDue === 1400 ? "#065f46" : "#92400e"}
          borderColor="#fde047"
          fontPx={31}
        />
      </group>

      {/* Flow Lines */}
      <Line
        points={[
          [-1.65, 1.2, 0],
          [0.95, 1.2, 0],
          [2.45, 0.9, 0],
        ]}
        color="#38bdf8"
        lineWidth={3}
      />
    </group>
  );
}

function FpTradingChainInner({
  mode,
  chainPreset,
  chainStage,
  outputTax,
  inputTax,
  compType,
  compSalesLakh,
  igstPct,
  controlsRef,
}: FpTradingChainStageProps & {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.object.position.set(0.1, 2.05, 6.9);
    controls.target.set(0, 0.85, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [
    chainPreset,
    chainStage,
    outputTax,
    inputTax,
    compType,
    compSalesLakh,
    igstPct,
    invalidate,
  ]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "watch-chain" && (
        <WatchChainView chainPreset={chainPreset} chainStage={chainStage} />
      )}
      {mode === "itc-deductor" && (
        <ItcDeductorView outputTax={outputTax} inputTax={inputTax} />
      )}
      {mode === "composition-compare" && (
        <CompositionCompareView
          compType={compType}
          compSalesLakh={compSalesLakh}
        />
      )}
      {mode === "igst-waterfall" && <IgstWaterfallView igstPct={igstPct} />}

      <StageOrbitControls
        ref={controlsRef}
        minDistance={2.2}
        maxDistance={13}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}

export function FpTradingChainStage(props: FpTradingChainStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "watch-chain"
      ? `${CHAIN_PRESETS[props.chainPreset]?.name ?? "Chain"} Stage ${props.chainStage}/4`
      : props.mode === "itc-deductor"
        ? `ITC Engine: Out ₹${props.outputTax} − In ₹${props.inputTax}`
        : props.mode === "composition-compare"
          ? `Composition (${props.compType === "restaurant" ? "5%" : "1%"})`
          : `IGST Cascade (${props.igstPct}%)`;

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
        camera={{ position: [0.1, 2.05, 6.9], fov: 44 }}
      >
        <FpTradingChainInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
