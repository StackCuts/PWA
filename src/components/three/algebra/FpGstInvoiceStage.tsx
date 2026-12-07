"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { FpM1Mode } from "@/data/chapters/financial-planning";

export interface FpGstInvoiceStageProps {
  mode: FpM1Mode;
  unifyPct: number;       // 0..100 funnel compression (10 old taxes -> 1 GST)
  gstinPreset: number;    // 0=27 MH, 1=24 GJ, 2=04 CH (UTGST)
  gstinZone: number;      // 1..5 anatomical spotlight on 15-char GSTIN
  invoicePreset: number;  // 0=Custom/Laptop 50k-10%@18%, 1=Washer 40k-5%@28%, 2=AC Reverse 51.2k@28%, 3=ToyCar Reverse 1770@18%
  discountPct: number;    // 0..20
  gstSlab: number;        // 0 | 5 | 12 | 18 | 28
  peelPct: number;        // 0..100 reverse-tax visual peel separator
  activeSlabIdx: number;  // 0..4 (0%, 5%, 12%, 18%, 28%)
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
  size = [0.9, 0.2],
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

const LEGACY_TAXES = [
  { name: "Excise", x: -2.1, y: 2.12, z: 0.3, color: "#f43f5e" },
  { name: "VAT", x: -1.15, y: 2.22, z: -0.3, color: "#fb923c" },
  { name: "Service Tax", x: -0.2, y: 2.28, z: 0.4, color: "#a855f7" },
  { name: "CST", x: 0.85, y: 2.22, z: -0.3, color: "#ec4899" },
  { name: "Custom", x: 1.95, y: 2.12, z: 0.25, color: "#eab308" },
  { name: "Octroi", x: -1.9, y: 1.64, z: -0.22, color: "#f97316" },
  { name: "Entertain", x: -0.85, y: 1.72, z: 0.28, color: "#e11d48" },
  { name: "Luxury", x: 0.25, y: 1.75, z: -0.25, color: "#8b5cf6" },
  { name: "CVD", x: 1.25, y: 1.7, z: 0.3, color: "#d97706" },
  { name: "SAD", x: 2.1, y: 1.62, z: -0.22, color: "#dc2626" },
  { name: "Cess", x: 0.0, y: 1.38, z: 0.52, color: "#ef4444" },
];

// Mode 1: p.81 "One Nation, One Tax" Collector Funnel
function SubsumedFunnelView({ unifyPct }: { unifyPct: number }) {
  const t = Math.min(1, Math.max(0, unifyPct / 100));

  return (
    <group>
      <FacePlate
        text={
          t >= 0.95
            ? "11 Legacy Taxes Unified → 1 GST (CGST + SGST) ✓"
            : `Pre-GST Consolidation (${unifyPct}%): 11 Taxes Entering Funnel`
        }
        position={[0, 2.72, 0]}
        size={[5.15, 0.3]}
        bgColor={t >= 0.95 ? "#065f46" : "#0e7490"}
        borderColor={t >= 0.95 ? "#6ee7b7" : "#67e8f9"}
        fontPx={38}
      />

      {/* Base Platform */}
      <RoundedBox args={[5.8, 0.12, 2.5]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>

      {/* Funnel Cone + Throat */}
      <mesh position={[0, 1.15, 0]} rotation={[Math.PI, 0, 0]}>
        <cylinderGeometry args={[0.26, 1.55, 0.95, 24, 1, true]} />
        <meshStandardMaterial
          color="#0891b2"
          transparent
          opacity={0.45}
          side={THREE.DoubleSide}
          roughness={0.25}
        />
      </mesh>
      <Line
        points={[
          [-1.55, 1.62, 0],
          [-0.26, 0.68, 0],
          [0.26, 0.68, 0],
          [1.55, 1.62, 0],
        ]}
        color="#22d3ee"
        lineWidth={2.5}
      />

      {/* Golden Unified GST Reservoir at Base */}
      <RoundedBox
        args={[2.4 + t * 0.4, 0.48 + t * 0.16, 1.15]}
        radius={0.08}
        position={[0, 0.3, 0]}
      >
        <meshStandardMaterial
          color={t >= 0.95 ? "#10b981" : "#0284c7"}
          emissive={t >= 0.95 ? "#047857" : "#0369a1"}
          emissiveIntensity={0.25 + t * 0.25}
        />
      </RoundedBox>
      <FacePlate
        text={
          t >= 0.95
            ? "ONE GST = CGST + SGST (1 Jul 2017)"
            : `GST Tank Filling: ${Math.round(t * 100)}%`
        }
        position={[0, 0.32, 0.65]}
        size={[2.3, 0.22]}
        bgColor={t >= 0.95 ? "#064e3b" : "#0f172a"}
        borderColor="#fde047"
        fontPx={34}
      />

      {/* Legacy tax tokens descending along curved funnel paths */}
      {LEGACY_TAXES.map((tax, idx) => {
        const px = tax.x * (1 - t * 0.92);
        const py = tax.y * (1 - t) + 0.55 * t;
        const pz = tax.z * (1 - t * 0.92);
        const s = 1 - t * 0.55;
        return (
          <group key={tax.name} position={[px, py, pz]} scale={[s, s, s]}>
            <mesh>
              <cylinderGeometry args={[0.2, 0.2, 0.09, 16]} />
              <meshStandardMaterial
                color={tax.color}
                emissive={tax.color}
                emissiveIntensity={0.22}
              />
            </mesh>
            {t < 0.72 && (
              <FacePlate
                text={tax.name}
                position={[0, 0.2, 0.12]}
                size={[0.78, 0.2]}
                bgColor="#1e293b"
                borderColor={tax.color}
                fontPx={idx % 2 === 0 ? 36 : 34}
              />
            )}
          </group>
        );
      })}
    </group>
  );
}

const GSTIN_SAMPLES = [
  {
    code: "27ABCDE1234H1Z5",
    state: "27 = Maharashtra",
    pan: "ABCDE1234H (10-Char PAN)",
    reg: "1 = 1 Registration",
    def: "Z = Uniform Default",
    chk: "5 = Checksum Digit ✓",
  },
  {
    code: "24ABCDE1234H1Z1",
    state: "24 = Gujarat",
    pan: "ABCDE1234H (10-Char PAN)",
    reg: "1 = 1 Registration",
    def: "Z = Uniform Default",
    chk: "1 = Checksum Digit ✓",
  },
  {
    code: "04AAAAA5555B1Z9",
    state: "04 = Chandigarh (UTGST)",
    pan: "AAAAA5555B (10-Char PAN)",
    reg: "1 = 1 Registration",
    def: "Z = Uniform Default",
    chk: "9 = Checksum Digit ✓",
  },
];

// Mode 2: p.82 15-Digit GSTIN Barcode Decoder Card
function GstinScannerView({
  gstinPreset,
  gstinZone,
}: {
  gstinPreset: number;
  gstinZone: number;
}) {
  const sample = GSTIN_SAMPLES[gstinPreset] ?? GSTIN_SAMPLES[0];
  const chars = sample.code.split("");

  const getZone = (idx: number) => {
    if (idx < 2) return 1;
    if (idx < 12) return 2;
    if (idx === 12) return 3;
    if (idx === 13) return 4;
    return 5;
  };

  const zoneColors: Record<number, string> = {
    1: "#6366f1", // State Code
    2: "#10b981", // 10-char PAN
    3: "#f59e0b", // Registration #
    4: "#64748b", // Uniform Z
    5: "#06b6d4", // Checksum
  };

  const zoneText =
    gstinZone === 1
      ? `Zone 1 (Digits 1–2): ${sample.state}`
      : gstinZone === 2
        ? `Zone 2 (Chars 3–12): ${sample.pan}`
        : gstinZone === 3
          ? `Zone 3 (Char 13): ${sample.reg}`
          : gstinZone === 4
            ? `Zone 4 (Char 14): ${sample.def}`
            : `Zone 5 (Char 15): ${sample.chk}`;

  return (
    <group>
      <FacePlate
        text={zoneText}
        position={[0, 2.68, 0]}
        size={[5.15, 0.26]}
        bgColor="#0f172a"
        borderColor={zoneColors[gstinZone] ?? "#38bdf8"}
        fontPx={34}
      />

      {/* 3D Trader Card Backdrop */}
      <RoundedBox args={[5.5, 1.5, 0.16]} radius={0.08} position={[0, 0.95, -0.14]}>
        <meshStandardMaterial color="#0f172a" roughness={0.45} metalness={0.25} />
      </RoundedBox>
      <FacePlate
        text="15-Char GSTIN (Mandatory Above ₹20 Lakh Turnover)"
        position={[0, 1.5, 0.02]}
        size={[4.95, 0.24]}
        bgColor="#1e293b"
        borderColor="#475569"
        fontPx={34}
      />

      {/* 15 Individual Character Tiles */}
      {chars.map((ch, idx) => {
        const z = getZone(idx);
        const active = z === gstinZone;
        const x = -2.38 + idx * 0.34;
        const y = active ? 1.06 : 0.9;
        const tileZ = active ? 0.2 : 0.04;
        const col = zoneColors[z];

        return (
          <group key={`${idx}-${ch}`} position={[x, y, tileZ]}>
            <RoundedBox args={[0.3, 0.5, 0.12]} radius={0.04}>
              <meshStandardMaterial
                color={active ? col : "#1e293b"}
                emissive={active ? col : "#000000"}
                emissiveIntensity={active ? 0.35 : 0}
              />
            </RoundedBox>
            <FacePlate
              text={ch}
              position={[0, 0, 0.08]}
              size={[0.28, 0.4]}
              bgColor={active ? col : "#1e293b"}
              borderColor={active ? "#fde047" : col}
              fontPx={62}
            />
          </group>
        );
      })}

      {/* Bottom Code Comparison: Goods HSN vs Service SAC */}
      <FacePlate
        text="Goods → HSN (210690)"
        position={[-1.25, 0.14, 0.1]}
        size={[2.35, 0.28]}
        bgColor="#0369a1"
        borderColor="#7dd3fc"
        fontPx={38}
      />
      <FacePlate
        text="Service → SAC (9961–63)"
        position={[1.25, 0.14, 0.1]}
        size={[2.35, 0.28]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={38}
      />
    </group>
  );
}

// Mode 3: Invoice Layer Stack (Discount + Taxable + CGST + SGST) & Reverse-Tax 100/(100+r) Peeler
function InvoiceStackView({
  invoicePreset,
  discountPct,
  gstSlab,
  peelPct,
}: {
  invoicePreset: number;
  discountPct: number;
  gstSlab: number;
  peelPct: number;
}) {
  const isReverseAC = invoicePreset === 2;
  const isReverseToy = invoicePreset === 3;
  const isReverse = isReverseAC || isReverseToy;

  const printedOrTotal =
    invoicePreset === 0
      ? 50000
      : invoicePreset === 1
        ? 40000
        : invoicePreset === 2
          ? 51200
          : 1770;
  const effectiveGst =
    invoicePreset === 2
      ? 28
      : invoicePreset === 3
        ? 18
        : gstSlab;
  const effectiveDisc = isReverse ? 0 : discountPct;

  const taxable = isReverse
    ? Math.round((printedOrTotal * 100) / (100 + effectiveGst))
    : Math.round(printedOrTotal * (1 - effectiveDisc / 100));
  const totalGst = Math.round((taxable * effectiveGst) / 100);
  const cgst = Math.round((totalGst / 2) * 100) / 100;
  const sgst = Math.round((totalGst / 2) * 100) / 100;
  const grandTotal = isReverse ? printedOrTotal : taxable + totalGst;

  const baseH = 1.12;
  const gstH = Math.max(0.06, (effectiveGst / 28) * 0.56);
  const cgstH = effectiveGst === 0 ? 0.04 : gstH / 2;
  const sgstH = effectiveGst === 0 ? 0.04 : gstH / 2;
  const peelOffset = (peelPct / 100) * 0.28;
  const cgstCenterY = baseH + peelOffset + cgstH / 2 + 0.02;
  const sgstCenterY = baseH + peelOffset * 1.45 + cgstH + sgstH / 2 + 0.04;
  const cgstLabelY = cgstCenterY;
  const sgstLabelY = Math.max(cgstLabelY + 0.26, sgstCenterY);

  return (
    <group>
      <RoundedBox args={[5.8, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={
          isReverse
            ? `Reverse Tax: Taxable/Total = 100/${100 + effectiveGst} ⇒ ₹${taxable.toLocaleString("en-IN")} + ₹${totalGst.toLocaleString("en-IN")} GST`
            : `Taxable ₹${taxable.toLocaleString("en-IN")} + GST ${effectiveGst}% (₹${totalGst.toLocaleString("en-IN")}) = ₹${grandTotal.toLocaleString("en-IN")}`
        }
        position={[0, 2.68, 0]}
        size={[5.15, 0.3]}
        bgColor={isReverse ? "#7c2d12" : "#065f46"}
        borderColor={isReverse ? "#fdba74" : "#6ee7b7"}
        fontPx={36}
      />

      {/* Central Stacked Price Pillar */}
      <group position={[-0.6, 0, 0]}>
        {/* Base Taxable Emerald Block */}
        <RoundedBox args={[1.3, baseH, 1.05]} radius={0.06} position={[0, baseH / 2, 0]}>
          <meshStandardMaterial color="#10b981" emissive="#047857" emissiveIntensity={0.22} />
        </RoundedBox>
        <FacePlate
          text={`Taxable (100%): ₹${taxable.toLocaleString("en-IN")}`}
          position={[1.82, baseH / 2, 0.1]}
          size={[2.25, 0.28]}
          bgColor="#064e3b"
          borderColor="#6ee7b7"
          fontPx={38}
        />

        {/* CGST Cap */}
        <RoundedBox
          args={[1.3, cgstH, 1.05]}
          radius={0.05}
          position={[0, cgstCenterY, 0]}
        >
          <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={0.3} />
        </RoundedBox>
        <FacePlate
          text={`CGST (${effectiveGst / 2}%): ₹${cgst.toLocaleString("en-IN")}`}
          position={[1.82, cgstLabelY, 0.1]}
          size={[2.25, 0.26]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          fontPx={38}
        />

        {/* SGST Cap */}
        <RoundedBox
          args={[1.3, sgstH, 1.05]}
          radius={0.05}
          position={[0, sgstCenterY, 0]}
        >
          <meshStandardMaterial color="#f59e0b" emissive="#b45309" emissiveIntensity={0.3} />
        </RoundedBox>
        <FacePlate
          text={`SGST (${effectiveGst / 2}%): ₹${sgst.toLocaleString("en-IN")}`}
          position={[1.82, sgstLabelY, 0.1]}
          size={[2.25, 0.26]}
          bgColor="#92400e"
          borderColor="#fde047"
          fontPx={38}
        />

        {/* Ghost Outline when Discount > 0 or Reverse Peel > 0 */}
        {effectiveDisc > 0 && (
          <FacePlate
            text={`−${effectiveDisc}% Disc First!`}
            position={[-1.08, baseH / 2, 0.15]}
            size={[1.55, 0.26]}
            bgColor="#881337"
            borderColor="#fda4af"
            fontPx={36}
          />
        )}
        {isReverse && (
          <FacePlate
            text={`÷ ${100 + effectiveGst} (NOT −${effectiveGst}%)`}
            position={[-1.08, baseH + peelOffset + 0.2, 0.15]}
            size={[1.65, 0.26]}
            bgColor="#7c2d12"
            borderColor="#fdba74"
            fontPx={36}
          />
        )}
      </group>
    </group>
  );
}

const SLAB_SHELVES = [
  { rate: 0, title: "0% Nil", items: "Food, Milk, Salt, Books", color: "#10b981" },
  { rate: 5, title: "5% Low", items: "LPG, Tea, Rail/Bus, Sweets", color: "#06b6d4" },
  { rate: 12, title: "12% Std-I", items: "Butter, Ghee, Mobiles", color: "#3b82f6" },
  { rate: 18, title: "18% Std-II", items: "Laptop, Courier, Brokerage", color: "#6366f1" },
  { rate: 28, title: "28% High", items: "AC, Washer, Car, 5★ Hotel", color: "#f59e0b" },
];

// Mode 4: pp.84-85 5 Official GST Slabs Showcase
function SlabShelfView({ activeSlabIdx }: { activeSlabIdx: number }) {
  const active = SLAB_SHELVES[activeSlabIdx] ?? SLAB_SHELVES[3];
  const sampleTax = active.rate * 10; // on Rs 1,000

  return (
    <group>
      <RoundedBox args={[5.2, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`${active.title}: ${active.items} (On ₹1000 ⇒ ₹${sampleTax / 2}+₹${sampleTax / 2})`}
        position={[0, 2.68, 0]}
        size={[4.85, 0.32]}
        bgColor="#0f172a"
        borderColor={active.color}
        fontPx={34}
      />

      {SLAB_SHELVES.map((s, idx) => {
        const x = -1.8 + idx * 0.9;
        const h = 0.42 + idx * 0.34;
        const isLit = idx === activeSlabIdx;
        return (
          <group key={s.rate} position={[x, 0, 0]}>
            <RoundedBox args={[0.72, h, 0.8]} radius={0.06} position={[0, h / 2, 0]}>
              <meshStandardMaterial
                color={isLit ? s.color : "#334155"}
                emissive={isLit ? s.color : "#000000"}
                emissiveIntensity={isLit ? 0.35 : 0}
              />
            </RoundedBox>
            <FacePlate
              text={`${s.rate}%`}
              position={[0, h + 0.24, 0]}
              size={[0.74, 0.27]}
              bgColor={isLit ? "#0f172a" : "#1e293b"}
              borderColor={isLit ? "#fde047" : s.color}
              fontPx={46}
            />
          </group>
        );
      })}

      {/* Excluded Note */}
      <FacePlate
        text="Outside GST: Electricity, Petrol, Diesel"
        position={[0, 0.14, 1.05]}
        size={[3.5, 0.28]}
        bgColor="#881337"
        borderColor="#fda4af"
        fontPx={39}
      />
    </group>
  );
}

function FpGstInvoiceInner({
  mode,
  unifyPct,
  gstinPreset,
  gstinZone,
  invoicePreset,
  discountPct,
  gstSlab,
  peelPct,
  activeSlabIdx,
  controlsRef,
}: FpGstInvoiceStageProps & {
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
    controls.object.position.set(0.1 * pf, 0.9 + 1.15 * pf, 7.8 * pf);
    controls.target.set(0, 0.9, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate, gl]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [
    unifyPct,
    gstinPreset,
    gstinZone,
    invoicePreset,
    discountPct,
    gstSlab,
    peelPct,
    activeSlabIdx,
    invalidate,
  ]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "subsumed-funnel" && <SubsumedFunnelView unifyPct={unifyPct} />}
      {mode === "gstin-scanner" && (
        <GstinScannerView gstinPreset={gstinPreset} gstinZone={gstinZone} />
      )}
      {mode === "invoice-stack" && (
        <InvoiceStackView
          invoicePreset={invoicePreset}
          discountPct={discountPct}
          gstSlab={gstSlab}
          peelPct={peelPct}
        />
      )}
      {mode === "slab-shelf" && <SlabShelfView activeSlabIdx={activeSlabIdx} />}

      <StageOrbitControls
        ref={controlsRef}
        minDistance={2.2}
        maxDistance={26}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}

export function FpGstInvoiceStage(props: FpGstInvoiceStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "subsumed-funnel"
      ? `One Nation One Tax (${props.unifyPct}%)`
      : props.mode === "gstin-scanner"
        ? `15-Char GSTIN Zone ${props.gstinZone}/5`
        : props.mode === "invoice-stack"
          ? props.invoicePreset >= 2
            ? "Reverse GST Peeler: 100/(100+r)"
            : `Taxable + ${props.gstSlab}% GST`
          : `GST Slab Shelf: ${SLAB_SHELVES[props.activeSlabIdx]?.rate ?? 18}%`;

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      inlineHeightClass="h-[340px] sm:h-[420px]"
      className="border-cyan-200/80 bg-gradient-to-b from-slate-900 via-cyan-950/60 to-slate-900"
      hudTopLeft={
        <div className="rounded-xl bg-slate-950/80 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-cyan-300 backdrop-blur-sm truncate">
          {hudTitle}
        </div>
      }
    >
      <Canvas
        frameloop="demand"
        gl={{ preserveDrawingBuffer: true, antialias: true }}
        dpr={[1, 2]}
        camera={{ position: [0.1, 2.05, 7.8], fov: 44 }}
      >
        <FpGstInvoiceInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
