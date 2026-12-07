"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg3M1Mode } from "@/data/chapters/arithmetic-progression";

export interface ApSequenceStageProps {
  mode: Alg3M1Mode;
  patternN: number;    // 1..6 columns for p.55-56 dot/triangle patterns
  apA: number;         // -8..8 first term a
  apD: number;         // -4..4 common difference d
  compareIdx: number;  // 0..3 dataset (AP / Non-AP / GP / Cubes)
  compareTerms: number;// 3..5 visible terms
  ledgerMonth: number; // 1..12 month for Arifa vs Pranav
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

function FacePlate({
  text,
  position,
  rotation = [0, 0, 0],
  bgColor = "#0f172a",
  borderColor = "#e2e8f0",
  size = [0.76, 0.18],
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

const COMPARE_DATASETS = [
  {
    name: "A.P. (+3 each step)",
    terms: [1, 4, 7, 10, 13],
    isAp: true,
    note: "Constant d = +3",
  },
  {
    name: "Not A.P. (1,1,2,2,3)",
    terms: [1, 1, 2, 2, 3],
    isAp: false,
    note: "Gaps: 0, 1, 0, 1 (Mismatch!)",
  },
  {
    name: "Meera G.P. (×2)",
    terms: [10, 20, 40, 80, 160],
    isAp: false,
    note: "Doubles each step (×2)",
  },
  {
    name: "Cubes 1³, 2³, 3³, 4³",
    terms: [1, 8, 27, 64, 125],
    isAp: false,
    note: "Neither A.P. nor G.P.",
  },
];

function PatternBlocksScene({ patternN }: { patternN: number }) {
  // Textbook p.55-56: Left = L-shaped sphere clusters 1,3,5,7,9,11; Right = U-shaped triangle prisms 5,8,11,14,17,20
  const cols = useMemo(() => Array.from({ length: patternN }, (_, i) => i + 1), [patternN]);
  const lStarts = useMemo(() => [-3.55, -3.26, -2.88, -2.41, -1.85, -1.2], []);
  const uStarts = useMemo(() => [0.28, 0.65, 1.11, 1.65, 2.27, 2.98], []);

  return (
    <group>
      {/* Left Pedestal: L-shaped Circles 1, 3, 5, 7, 9, 11 (+2 new corner tips) */}
      <RoundedBox args={[3.55, 0.14, 2.4]} radius={0.04} position={[-2.05, 0, 0]}>
        <meshStandardMaterial color="#0c4a6e" roughness={0.5} />
      </RoundedBox>
      <FacePlate
        text={`L-Circles: 1, 3, 5... (+2) | n=${patternN} → ${2 * patternN - 1}`}
        position={[-2.05, 2.85, 0.1]}
        size={[3.15, 0.24]}
        bgColor="#0369a1"
        borderColor="#7dd3fc"
        fontPx={34}
      />
      {cols.map((k) => {
        const count = 2 * k - 1;
        const x0 = lStarts[k - 1] ?? -1.2;
        const step = 0.088;
        const isLatest = k === patternN;
        const coords: { col: number; row: number; isTip: boolean }[] = [];
        for (let r = 0; r < k; r++) {
          coords.push({ col: 0, row: r, isTip: r === k - 1 && k > 1 });
        }
        for (let c = 1; c < k; c++) {
          coords.push({ col: c, row: 0, isTip: c === k - 1 && k > 1 });
        }
        const centerX = x0 + ((k - 1) * step) / 2;
        const topY = 0.14 + (k - 1) * step + 0.25;

        return (
          <group key={`c-${k}`}>
            {coords.map((pt, idx) => {
              const isNewAdded = isLatest && pt.isTip;
              return (
                <mesh
                  key={idx}
                  position={[x0 + pt.col * step, 0.14 + pt.row * step, 0]}
                >
                  <sphereGeometry args={[0.042, 14, 14]} />
                  <meshStandardMaterial
                    color={isNewAdded ? "#fbbf24" : isLatest ? "#38bdf8" : "#0ea5e9"}
                    emissive={isNewAdded ? "#b45309" : "#0369a1"}
                    emissiveIntensity={isNewAdded ? 0.6 : 0.25}
                  />
                </mesh>
              );
            })}
            <FacePlate
              text={`${count}`}
              position={[centerX, Math.max(0.62, topY), 0.12]}
              size={[0.32, 0.17]}
              bgColor={isLatest ? "#92400e" : "#0f172a"}
              borderColor={isLatest ? "#fde047" : "#38bdf8"}
              fontPx={38}
            />
          </group>
        );
      })}

      {/* Right Pedestal: U-shaped Triangle Prisms 5, 8, 11, 14, 17, 20 (+3 each step) */}
      <RoundedBox args={[3.55, 0.14, 2.4]} radius={0.04} position={[2.05, 0, 0]}>
        <meshStandardMaterial color="#064e3b" roughness={0.5} />
      </RoundedBox>
      <FacePlate
        text={`U-Triangles: 5, 8, 11... (+3) | n=${patternN} → ${3 * patternN + 2}`}
        position={[2.05, 2.85, 0.1]}
        size={[3.2, 0.24]}
        bgColor="#047857"
        borderColor="#6ee7b7"
        fontPx={34}
      />
      {cols.map((k) => {
        const count = 3 * k + 2;
        const x0 = uStarts[k - 1] ?? 2.98;
        const stepX = 0.068;
        const stepY = 0.082;
        const isLatest = k === patternN;
        const tris: { col: number; row: number; isAdded: boolean }[] = [];
        for (let r = 0; r <= k; r++) {
          tris.push({ col: 0, row: r, isAdded: k > 1 && r === k });
        }
        for (let c = 1; c <= k; c++) {
          tris.push({ col: c, row: 0, isAdded: k > 1 && c === k });
        }
        for (let r = 0; r <= k; r++) {
          tris.push({ col: k + 1, row: r, isAdded: k > 1 && r === k });
        }
        const centerX = x0 + ((k + 1) * stepX) / 2;
        const topY = 0.15 + k * stepY + 0.26;

        return (
          <group key={`tr-${k}`}>
            {tris.map((pt, idx) => {
              const isNewAdded = isLatest && pt.isAdded;
              return (
                <mesh
                  key={idx}
                  position={[x0 + pt.col * stepX, 0.14 + pt.row * stepY, 0]}
                  rotation={[Math.PI / 2, 0, 0]}
                >
                  <cylinderGeometry args={[0.036, 0.036, 0.055, 3]} />
                  <meshStandardMaterial
                    color={isNewAdded ? "#fbbf24" : isLatest ? "#34d399" : "#10b981"}
                    emissive={isNewAdded ? "#b45309" : "#047857"}
                    emissiveIntensity={isNewAdded ? 0.6 : 0.25}
                  />
                </mesh>
              );
            })}
            <FacePlate
              text={`${count}`}
              position={[centerX, Math.max(0.65, topY), 0.12]}
              size={[0.34, 0.17]}
              bgColor={isLatest ? "#92400e" : "#064e3b"}
              borderColor={isLatest ? "#fde047" : "#6ee7b7"}
              fontPx={38}
            />
          </group>
        );
      })}
    </group>
  );
}

function StepStaircaseScene({ apA, apD }: { apA: number; apD: number }) {
  const terms = useMemo(
    () => Array.from({ length: 6 }, (_, i) => apA + i * apD),
    [apA, apD]
  );
  const maxAbs = useMemo(
    () => Math.max(8, ...terms.map((v) => Math.abs(v))),
    [terms]
  );
  const scale = 1.65 / maxAbs;
  const allNonPositive = useMemo(() => terms.every((v) => v <= 0), [terms]);
  const groupY = allNonPositive ? 0.82 : 0;

  return (
    <group position={[0, groupY, 0]}>
      {/* Zero reference plane */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.2, 2.2]} />
        <meshStandardMaterial
          color="#1e293b"
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>
      <Line
        points={[
          [-3.5, 0, 0.65],
          [3.5, 0, 0.65],
        ]}
        color="#64748b"
        lineWidth={2}
      />

      <FacePlate
        text={`a = ${apA}, d = ${apD >= 0 ? `+${apD}` : apD} (${
          apD > 0 ? "Ascending" : apD < 0 ? "Descending" : "Constant"
        })`}
        position={[0, 2.75 - groupY, 0]}
        size={[3.9, 0.25]}
        bgColor={apD > 0 ? "#0369a1" : apD < 0 ? "#9f1239" : "#854d0e"}
        borderColor={apD > 0 ? "#7dd3fc" : apD < 0 ? "#fda4af" : "#fde047"}
        fontPx={36}
      />

      {terms.map((val, idx) => {
        const x = -2.5 + idx * 1.0;
        const h = Math.max(0.08, Math.abs(val) * scale);
        const yCenter = val >= 0 ? h / 2 : -h / 2;
        const topY = val * scale;
        const isPos = val > 0;
        const isZero = val === 0;

        const barColor = isZero
          ? "#facc15"
          : isPos
            ? idx === 0
              ? "#6366f1"
              : "#0ea5e9"
            : "#f43f5e";

        const nextVal = idx < 5 ? terms[idx + 1] : null;
        const nextTopY = nextVal !== null ? nextVal * scale : topY;
        const riserY =
          apD === 0
            ? (val >= 0 ? topY + 0.52 : topY - 0.54)
            : (topY + nextTopY) / 2 + (val >= 0 || nextVal! >= 0 ? 0.26 : -0.26);

        return (
          <group key={idx}>
            <RoundedBox args={[0.56, h, 0.56]} radius={0.05} position={[x, yCenter, 0]}>
              <meshStandardMaterial
                color={barColor}
                roughness={0.3}
                metalness={0.12}
              />
            </RoundedBox>
            <FacePlate
              text={`t${idx + 1}=${val}`}
              position={[x, val >= 0 ? topY + 0.22 : topY - 0.25, 0.28]}
              size={[0.82, 0.19]}
              bgColor="#0f172a"
              borderColor={isPos ? "#7dd3fc" : isZero ? "#fde047" : "#fda4af"}
              fontPx={38}
            />

            {/* Step Riser Bridge connecting term k top to term k+1 top */}
            {nextVal !== null && (
              <group>
                <Line
                  points={[
                    [x + 0.28, topY, 0.1],
                    [x + 1.0 - 0.28, nextTopY, 0.1],
                  ]}
                  color={apD > 0 ? "#34d399" : apD < 0 ? "#fb7185" : "#fde047"}
                  lineWidth={3}
                />
                <FacePlate
                  text={apD >= 0 ? `+${apD}` : `${apD}`}
                  position={[x + 0.5, riserY, 0.16]}
                  size={[0.4, 0.17]}
                  bgColor="#1e293b"
                  borderColor={apD >= 0 ? "#34d399" : "#fda4af"}
                  fontPx={38}
                />
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}

function ApVsGpScene({
  compareIdx,
  compareTerms,
}: {
  compareIdx: number;
  compareTerms: number;
}) {
  const ds = COMPARE_DATASETS[compareIdx] ?? COMPARE_DATASETS[0];
  const terms = ds.terms.slice(0, compareTerms);
  const isCubes = compareIdx === 3;
  const maxVal = Math.max(8, ...terms);
  const scaleH = (val: number) =>
    isCubes
      ? Math.max(0.24, (Math.sqrt(val) / Math.sqrt(maxVal)) * 2.05)
      : Math.max(0.16, (val / maxVal) * 2.05);

  return (
    <group>
      <RoundedBox args={[7.2, 0.12, 2.2]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`${ds.name} — ${ds.note}`}
        position={[0, 2.68, 0]}
        size={[4.5, 0.25]}
        bgColor={ds.isAp ? "#065f46" : "#881337"}
        borderColor={ds.isAp ? "#6ee7b7" : "#fda4af"}
        fontPx={34}
      />

      {terms.map((val, idx) => {
        const spacing = 1.25;
        const startX = -((terms.length - 1) * spacing) / 2;
        const x = startX + idx * spacing;
        const h = scaleH(val);
        const nextVal = idx < terms.length - 1 ? terms[idx + 1] : null;
        const diff = nextVal !== null ? nextVal - val : null;
        const firstDiff = terms.length > 1 ? terms[1] - terms[0] : 0;
        const isMismatch = diff !== null && diff !== firstDiff;

        return (
          <group key={idx}>
            <RoundedBox args={[0.62, h, 0.62]} radius={0.06} position={[x, h / 2, 0]}>
              <meshStandardMaterial
                color={ds.isAp ? "#0ea5e9" : compareIdx === 2 ? "#f59e0b" : "#ec4899"}
                roughness={0.28}
              />
            </RoundedBox>
            <FacePlate
              text={`${val}`}
              position={[x, h + 0.2, 0]}
              size={[0.56, 0.2]}
              bgColor="#0f172a"
              borderColor={ds.isAp ? "#7dd3fc" : "#fde047"}
              fontPx={42}
            />
            {diff !== null && (
              <group>
                <Line
                  points={[
                    [x + 0.31, h, 0],
                    [x + spacing - 0.31, scaleH(nextVal!), 0],
                  ]}
                  color={isMismatch || !ds.isAp ? "#fb7185" : "#34d399"}
                  lineWidth={3}
                />
                <FacePlate
                  text={compareIdx === 2 ? "×2" : diff >= 0 ? `+${diff}` : `${diff}`}
                  position={[
                    x + spacing / 2,
                    (h + scaleH(nextVal!)) / 2 + 0.16,
                    0.18,
                  ]}
                  size={[0.54, 0.18]}
                  bgColor={ds.isAp ? "#064e3b" : "#881337"}
                  borderColor={ds.isAp ? "#6ee7b7" : "#fda4af"}
                  fontPx={38}
                />
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}

function ArifaPranavScene({ ledgerMonth }: { ledgerMonth: number }) {
  // Arifa (p.58): 100 * m (max 1200) -> +100/month
  // Pranav (p.59): max(0, 10000 - (m-1)*1000) -> -1000/month
  const arifaVal = ledgerMonth * 100;
  const pranavVal = Math.max(0, 10000 - (ledgerMonth - 1) * 1000);
  const arifaH = (arifaVal / 1200) * 1.95;
  const pranavH = Math.max(0.06, (pranavVal / 10000) * 1.95);
  const visibleMonths = Math.min(6, ledgerMonth);
  const startMonth = Math.max(1, ledgerMonth - 5);

  return (
    <group>
      <RoundedBox args={[7.3, 0.12, 2.4]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`Month ${ledgerMonth} | Arifa: ₹${arifaVal} (+100) | Pranav Due: ₹${pranavVal} (-1000)`}
        position={[0, 2.58, 0]}
        size={[5.4, 0.25]}
        bgColor="#0f172a"
        borderColor="#7dd3fc"
        fontPx={32}
      />

      {/* Left group: Arifa savings mini history + active pillar */}
      {Array.from({ length: visibleMonths }, (_, i) => {
        const m = startMonth + i;
        const val = m * 100;
        const h = (val / 1200) * 1.95;
        const isCurrent = m === ledgerMonth;
        const x = -3.0 + i * 0.48;
        return (
          <group key={`a-${m}`}>
            <RoundedBox args={[0.36, h, 0.45]} radius={0.04} position={[x, h / 2, 0]}>
              <meshStandardMaterial
                color={isCurrent ? "#10b981" : "#059669"}
                emissive={isCurrent ? "#047857" : "#000000"}
                emissiveIntensity={isCurrent ? 0.35 : 0}
              />
            </RoundedBox>
            {isCurrent && (
              <FacePlate
                text={`M${m}: ₹${arifaVal}`}
                position={[x, arifaH + 0.22, 0.25]}
                size={[1.05, 0.2]}
                bgColor="#065f46"
                borderColor="#6ee7b7"
                fontPx={36}
              />
            )}
          </group>
        );
      })}
      <FacePlate
        text="Arifa Saving (d=+100)"
        position={[-1.85, -0.25, 0.9]}
        size={[1.85, 0.2]}
        bgColor="#064e3b"
        borderColor="#34d399"
        fontPx={34}
      />

      {/* Right group: Pranav loan remaining mini history */}
      {Array.from({ length: visibleMonths }, (_, i) => {
        const m = startMonth + i;
        const val = Math.max(0, 10000 - (m - 1) * 1000);
        const h = Math.max(0.06, (val / 10000) * 1.95);
        const isCurrent = m === ledgerMonth;
        const x = 0.65 + i * 0.48;
        return (
          <group key={`p-${m}`}>
            <RoundedBox args={[0.36, h, 0.45]} radius={0.04} position={[x, h / 2, 0]}>
              <meshStandardMaterial
                color={val === 0 ? "#64748b" : isCurrent ? "#f59e0b" : "#d97706"}
                emissive={isCurrent && val > 0 ? "#b45309" : "#000000"}
                emissiveIntensity={isCurrent ? 0.35 : 0}
              />
            </RoundedBox>
            {isCurrent && (
              <FacePlate
                text={val === 0 ? (m === 11 ? "M11: ₹0 ✓" : "Paid off (M11)") : `M${m}: ₹${pranavVal}`}
                position={[x, pranavH + 0.22, 0.25]}
                size={[1.25, 0.2]}
                bgColor={val === 0 ? "#065f46" : "#92400e"}
                borderColor={val === 0 ? "#6ee7b7" : "#fde047"}
                fontPx={35}
              />
            )}
          </group>
        );
      })}
      <FacePlate
        text="Pranav Loan (d=-1000)"
        position={[1.85, -0.25, 0.9]}
        size={[1.85, 0.2]}
        bgColor="#78350f"
        borderColor="#fbbf24"
        fontPx={34}
      />
    </group>
  );
}

function ApSequenceInnerScene({
  mode,
  patternN,
  apA,
  apD,
  compareIdx,
  compareTerms,
  ledgerMonth,
  controlsRef,
}: ApSequenceStageProps & {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;
    const camPos: [number, number, number] =
      mode === "pattern-blocks"
        ? [0.1, 2.1, 6.7]
        : mode === "step-staircase"
          ? [0.0, 2.0, 7.0]
          : mode === "ap-vs-gp"
            ? [0.1, 2.1, 7.2]
            : [0.0, 2.0, 6.6];
    cam.position.set(...camPos);
    controls.target.set(0, 0.75, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [
    patternN,
    apA,
    apD,
    compareIdx,
    compareTerms,
    ledgerMonth,
    invalidate,
  ]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "pattern-blocks" && (
        <PatternBlocksScene patternN={patternN} />
      )}
      {mode === "step-staircase" && (
        <StepStaircaseScene apA={apA} apD={apD} />
      )}
      {mode === "ap-vs-gp" && (
        <ApVsGpScene
          compareIdx={compareIdx}
          compareTerms={compareTerms}
        />
      )}
      {mode === "arifa-pranav" && (
        <ArifaPranavScene ledgerMonth={ledgerMonth} />
      )}

      <StageOrbitControls
        ref={controlsRef}
        minDistance={2.2}
        maxDistance={13}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}

export function ApSequenceStage(props: ApSequenceStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "pattern-blocks"
      ? `Patterns (n=${props.patternN}): Circles ${2 * props.patternN - 1} (+2) | Triangles ${3 * props.patternN + 2} (+3)`
      : props.mode === "step-staircase"
        ? `A.P. Staircase: a=${props.apA}, d=${props.apD >= 0 ? `+${props.apD}` : props.apD}`
        : props.mode === "ap-vs-gp"
          ? `${COMPARE_DATASETS[props.compareIdx]?.name ?? "Comparison"}`
          : `Month ${props.ledgerMonth}: Arifa ₹${props.ledgerMonth * 100} | Pranav ₹${Math.max(0, 10000 - (props.ledgerMonth - 1) * 1000)}`;

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      inlineHeightClass="h-[340px] sm:h-[420px]"
      className="border-sky-200/80 bg-gradient-to-b from-slate-900 via-sky-950/65 to-slate-900"
      hudTopLeft={
        <div className="rounded-xl bg-slate-950/80 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-sky-300 backdrop-blur-sm truncate">
          {hudTitle}
        </div>
      }
    >
      <Canvas
        frameloop="demand"
        gl={{ preserveDrawingBuffer: true, antialias: true }}
        dpr={[1, 2]}
        camera={{ position: [0.1, 2.0, 6.8], fov: 44 }}
      >
        <ApSequenceInnerScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
