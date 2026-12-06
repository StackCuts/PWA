"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg3M2Mode } from "@/data/chapters/arithmetic-m2";

export interface ApNthTermStageProps {
  mode: Alg3M2Mode;
  baseA: number;        // 1..8
  stepD: number;        // 1..5
  targetN: number;      // 1..7
  jumpPreset: number;   // 0=5,8,11..100, 1=Kabir 70+10(n-1), 2=Check 61
  jumpN: number;        // 1..15
  divMode: number;      // 0=2-digit ÷4 (22), 1=3-digit ÷5 (180), 2=10..250 ÷4 (60)
  divPct: number;       // 0..100
  bridgePct: number;    // 0..100
}

function usePillTexture(
  text: string,
  bgColor: string,
  borderColor: string,
  sw: number,
  sh: number,
  fontPx = 44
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
  size = [0.85, 0.2],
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

// Mode 1: Exact stacked anatomy a + (n - 1) d-bricks!
function FormulaBlocksView({
  baseA,
  stepD,
  targetN,
}: {
  baseA: number;
  stepD: number;
  targetN: number;
}) {
  const cols = useMemo(() => Array.from({ length: 7 }, (_, i) => i + 1), []);
  const maxTerm = baseA + 6 * stepD;
  const unitScale = 2.25 / Math.max(10, maxTerm);

  return (
    <group>
      <RoundedBox args={[7.2, 0.12, 2.2]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`t${targetN} = ${baseA} + (${targetN}−1)×${stepD} = ${
          baseA + (targetN - 1) * stepD
        }  [${targetN - 1} d-bricks!]`}
        position={[0, 2.7, 0]}
        size={[5.1, 0.25]}
        bgColor="#1e1b4b"
        borderColor="#a5b4fc"
        fontPx={34}
      />

      {cols.map((k) => {
        const x = -2.7 + (k - 1) * 0.9;
        const aH = baseA * unitScale;
        const dH = stepD * unitScale;
        const isActive = k === targetN;
        const totalVal = baseA + (k - 1) * stepD;
        const totalH = totalVal * unitScale;

        return (
          <group key={k} position={[x, 0, 0]}>
            {/* Indigo Base Block a */}
            <RoundedBox
              args={[0.56, Math.max(0.08, aH - 0.02), 0.56]}
              radius={0.04}
              position={[0, aH / 2, 0]}
            >
              <meshStandardMaterial
                color={isActive ? "#6366f1" : "#4338ca"}
                emissive={isActive ? "#3730a3" : "#000000"}
                emissiveIntensity={isActive ? 0.4 : 0}
              />
            </RoundedBox>

            {/* Exactly (k - 1) cyan d-bricks stacked on top of a! */}
            {Array.from({ length: k - 1 }, (_, b) => {
              const yBottom = aH + b * dH;
              const hBrick = Math.max(0.04, dH - 0.025);
              return (
                <RoundedBox
                  key={b}
                  args={[0.54, hBrick, 0.54]}
                  radius={0.03}
                  position={[0, yBottom + dH / 2, 0]}
                >
                  <meshStandardMaterial
                    color={isActive ? "#38bdf8" : "#0284c7"}
                    emissive={isActive ? "#0369a1" : "#000000"}
                    emissiveIntensity={isActive ? 0.4 : 0}
                  />
                </RoundedBox>
              );
            })}

            <FacePlate
              text={`t${k}=${totalVal}`}
              position={[0, totalH + 0.22, 0.25]}
              size={[0.78, 0.19]}
              bgColor={isActive ? "#92400e" : "#0f172a"}
              borderColor={isActive ? "#fde047" : "#7dd3fc"}
              fontPx={38}
            />
            <FacePlate
              text={`${k - 1}d`}
              position={[0, -0.24, 0.72]}
              size={[0.45, 0.16]}
              bgColor={isActive ? "#0369a1" : "#1e293b"}
              borderColor={isActive ? "#7dd3fc" : "#475569"}
              fontPx={34}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 2: Number-line Jump Arcs + Kabir 70..210 cm + 61 Fractional Miss!
function JumpArcsView({
  jumpPreset,
  jumpN,
}: {
  jumpPreset: number;
  jumpN: number;
}) {
  const isKabir = jumpPreset === 1;
  const isCheck61 = jumpPreset === 2;
  const a = isKabir ? 70 : 5;
  const d = isKabir ? 10 : 3;
  const val = a + (jumpN - 1) * d;

  const visibleCount = Math.min(jumpN, 8);
  const startIdx = Math.max(1, jumpN - visibleCount + 1);

  return (
    <group>
      {/* Rail */}
      <RoundedBox args={[7.2, 0.1, 1.8]} radius={0.04} position={[0, 0, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.5} />
      </RoundedBox>
      <Line
        points={[
          [-3.4, 0.08, 0],
          [3.4, 0.08, 0],
        ]}
        color="#38bdf8"
        lineWidth={3}
      />

      <FacePlate
        text={
          isCheck61
            ? `Check 61 in 5,8,11...: n = 59/3 = 19.67 (Between t19=59 & t20=62!)`
            : isKabir
              ? `Kabir Age ${jumpN} yrs ⇒ Height = 70 + (${jumpN}-1)×10 = ${val} cm`
              : `A.P. 5,8,11... | t${jumpN} = 5 + (${jumpN}-1)×3 = ${val}`
        }
        position={[0, 2.52, 0]}
        size={[5.4, 0.26]}
        bgColor={isCheck61 ? "#881337" : isKabir ? "#065f46" : "#0369a1"}
        borderColor={isCheck61 ? "#fda4af" : isKabir ? "#6ee7b7" : "#7dd3fc"}
        fontPx={32}
      />

      {Array.from({ length: visibleCount }, (_, i) => {
        const k = startIdx + i;
        const tVal = a + (k - 1) * d;
        const x = -2.8 + i * 0.8;
        const isCurrent = k === jumpN;
        const nextX = x + 0.8;

        const arcPts: [number, number, number][] = [];
        if (i < visibleCount - 1) {
          for (let s = 0; s <= 12; s++) {
            const u = s / 12;
            const ax = x + (nextX - x) * u;
            const ay = 0.25 + 0.65 * Math.sin(u * Math.PI);
            arcPts.push([ax, ay, 0]);
          }
        }

        const heightVal = isKabir ? 0.5 + (tVal / 220) * 1.35 : 0.35 + (k / 15) * 1.1;

        return (
          <group key={k}>
            <mesh position={[x, heightVal / 2 + 0.05, 0]}>
              <cylinderGeometry args={[0.14, 0.18, heightVal, 16]} />
              <meshStandardMaterial
                color={isCurrent ? "#fbbf24" : "#0ea5e9"}
                emissive={isCurrent ? "#b45309" : "#0284c7"}
                emissiveIntensity={isCurrent ? 0.45 : 0.2}
              />
            </mesh>
            <FacePlate
              text={`t${k}=${tVal}`}
              position={[x, heightVal + 0.28, 0.2]}
              size={[0.74, 0.19]}
              bgColor={isCurrent ? "#92400e" : "#0f172a"}
              borderColor={isCurrent ? "#fde047" : "#7dd3fc"}
              fontPx={36}
            />
            {arcPts.length > 0 && (
              <Line points={arcPts} color="#34d399" lineWidth={2.5} />
            )}
          </group>
        );
      })}

      {/* Missing 61 marker floating between t19 and t20 */}
      {isCheck61 && (
        <group position={[0.2, 1.5, 0.45]}>
          <mesh>
            <octahedronGeometry args={[0.22]} />
            <meshStandardMaterial color="#f43f5e" emissive="#be123c" emissiveIntensity={0.6} />
          </mesh>
          <FacePlate
            text="61 (n=19.67 ∉ N)"
            position={[0, 0.42, 0]}
            size={[1.45, 0.2]}
            bgColor="#9f1239"
            borderColor="#fda4af"
            fontPx={36}
          />
        </group>
      )}
    </group>
  );
}

// Mode 3: Divisibility Ribbon Counter (2-digit ÷4, 3-digit ÷5, 10..250 ÷4)
function DivisibilityGridView({
  divMode,
  divPct,
}: {
  divMode: number;
  divPct: number;
}) {
  const cfg =
    divMode === 0
      ? { title: "2-Digit ÷ 4: 12, 16, ..., 96", a: 12, d: 4, tn: 96, n: 22 }
      : divMode === 1
        ? { title: "3-Digit ÷ 5: 100, 105, ..., 995", a: 100, d: 5, tn: 995, n: 180 }
        : { title: "10 to 250 ÷ 4: 12, 16, ..., 248", a: 12, d: 4, tn: 248, n: 60 };

  const activeCount = Math.max(1, Math.round((divPct / 100) * cfg.n));
  const samples = [
    { label: "t1", val: cfg.a },
    { label: "t2", val: cfg.a + cfg.d },
    { label: "t3", val: cfg.a + 2 * cfg.d },
    { label: "t(n-1)", val: cfg.tn - cfg.d },
    { label: `t${cfg.n}`, val: cfg.tn },
  ];

  return (
    <group>
      <RoundedBox args={[7.2, 0.14, 2.2]} radius={0.04} position={[0, -0.07, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`${cfg.title} ⇒ Counted ${activeCount} / ${cfg.n} numbers`}
        position={[0, 2.52, 0]}
        size={[5.2, 0.25]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={33}
      />

      {samples.map((s, idx) => {
        const x = -2.4 + idx * 1.2;
        const h = 0.55 + idx * 0.34;
        const unlocked =
          idx === 0 || (idx / 4) * 100 <= divPct + 2;
        return (
          <group key={s.label} position={[x, 0, 0]}>
            <RoundedBox args={[0.7, h, 0.7]} radius={0.06} position={[0, h / 2, 0]}>
              <meshStandardMaterial
                color={unlocked ? "#10b981" : "#334155"}
                emissive={unlocked ? "#047857" : "#000000"}
                emissiveIntensity={unlocked ? 0.3 : 0}
              />
            </RoundedBox>
            <FacePlate
              text={`${s.label}=${s.val}`}
              position={[0, h + 0.24, 0]}
              size={[0.96, 0.2]}
              bgColor={unlocked ? "#064e3b" : "#1e293b"}
              borderColor={unlocked ? "#6ee7b7" : "#475569"}
              fontPx={36}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 4: Two-Term Bridge Solver (t10=25, t18=41 ⇒ 8d = 16 ⇒ d=2, a=7, t38=81)
function SimultaneousApView({ bridgePct }: { bridgePct: number }) {
  const stepRatio = bridgePct / 100;
  // Show key landmark terms: t1=7, t10=25, ..., t18=41, ..., t38=81
  const nodes = [
    { label: "a = t1 = 7", val: 7, h: 0.45, color: "#6366f1", activeAt: 0.45 },
    { label: "t10 = 25", val: 25, h: 1.0, color: "#0ea5e9", activeAt: 0 },
    { label: "t18 = 41", val: 41, h: 1.5, color: "#0ea5e9", activeAt: 0 },
    { label: "t38 = 81", val: 81, h: 2.1, color: "#10b981", activeAt: 0.8 },
  ];

  return (
    <group>
      <RoundedBox args={[7.2, 0.12, 2.2]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={
          bridgePct < 35
            ? "Step 1: t18 − t10 = 41 − 25 = 8d = 16"
            : bridgePct < 75
              ? "Step 2: d = 2 ⇒ Back-step 9d to a = 7"
              : "Step 3: Forward Jump t38 = 7 + 37(2) = 81 ✓"
        }
        position={[0, 2.58, 0]}
        size={[4.8, 0.25]}
        bgColor="#1e1b4b"
        borderColor="#fde047"
        fontPx={33}
      />

      {nodes.map((nd, i) => {
        const x = -2.25 + i * 1.5;
        const lit = stepRatio >= nd.activeAt;
        return (
          <group key={nd.label} position={[x, 0, 0]}>
            <RoundedBox args={[0.7, nd.h, 0.7]} radius={0.06} position={[0, nd.h / 2, 0]}>
              <meshStandardMaterial
                color={lit ? nd.color : "#334155"}
                emissive={lit ? nd.color : "#000000"}
                emissiveIntensity={lit ? 0.25 : 0}
              />
            </RoundedBox>
            <FacePlate
              text={lit ? nd.label : "Locked"}
              position={[0, nd.h + 0.24, 0]}
              size={[1.05, 0.2]}
              bgColor={lit ? "#0f172a" : "#1e293b"}
              borderColor={lit ? "#fde047" : "#475569"}
              fontPx={35}
            />
          </group>
        );
      })}

      {/* 8d bridge connecting t10 and t18 */}
      <Line
        points={[
          [-0.75, 1.0, 0.4],
          [0.75, 1.5, 0.4],
        ]}
        color="#fbbf24"
        lineWidth={3.5}
      />
      <FacePlate
        text="8d = 16 => d=2"
        position={[0, 1.45, 0.45]}
        size={[1.25, 0.19]}
        bgColor="#78350f"
        borderColor="#fde047"
        fontPx={34}
      />
    </group>
  );
}

function ApNthTermInner({
  mode,
  baseA,
  stepD,
  targetN,
  jumpPreset,
  jumpN,
  divMode,
  divPct,
  bridgePct,
  controlsRef,
}: ApNthTermStageProps & {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.object.position.set(0.1, 2.05, 6.9);
    controls.target.set(0, 0.8, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [
    baseA,
    stepD,
    targetN,
    jumpPreset,
    jumpN,
    divMode,
    divPct,
    bridgePct,
    invalidate,
  ]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "formula-blocks" && (
        <FormulaBlocksView
          baseA={baseA}
          stepD={stepD}
          targetN={targetN}
        />
      )}
      {mode === "jump-arcs" && (
        <JumpArcsView jumpPreset={jumpPreset} jumpN={jumpN} />
      )}
      {mode === "divisibility-grid" && (
        <DivisibilityGridView divMode={divMode} divPct={divPct} />
      )}
      {mode === "simultaneous-ap" && (
        <SimultaneousApView bridgePct={bridgePct} />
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

export function ApNthTermStage(props: ApNthTermStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "formula-blocks"
      ? `t${props.targetN} = ${props.baseA} + (${props.targetN - 1})×${props.stepD} = ${
          props.baseA + (props.targetN - 1) * props.stepD
        }`
      : props.mode === "jump-arcs"
        ? props.jumpPreset === 2
          ? "61 Test: n = 59/3 (Misses grid!)"
          : props.jumpPreset === 1
            ? `Kabir Age ${props.jumpN}: ${70 + (props.jumpN - 1) * 10} cm`
            : `Jump to n=${props.jumpN}: t=${5 + (props.jumpN - 1) * 3}`
        : props.mode === "divisibility-grid"
          ? `Divisibility Scan (${props.divPct}%)`
          : `Simultaneous Bridge (${props.bridgePct}%)`;

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      inlineHeightClass="h-[340px] sm:h-[420px]"
      className="border-sky-200/80 bg-gradient-to-b from-slate-900 via-indigo-950/65 to-slate-900"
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
        camera={{ position: [0.1, 2.05, 6.9], fov: 44 }}
      >
        <ApNthTermInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
