"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg3M3Mode } from "@/data/chapters/arithmetic-m3";

export interface ApSumGaussStageProps {
  mode: Alg3M3Mode;
  gaussN: number;     // 4..8 terms in Gauss pairing rectangle
  mergePct: number;   // 0..100% folding inverted copy onto ascending staircase
  tileN: number;      // 1..6 for odd square / even rectangle
  tileKind: "odd" | "even";
  actStep: number;    // 1..17 symmetric pairs (sum = actStep * 140 up to 2380)
  symD: number;       // 1..5 for (a-d, a, a+d) balance
  symPreset: "q7" | "q6";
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

// Mode 1: Gauss Inverted Staircase Lock (2*Sn = n * (1 + n))
function GaussPairingView({
  gaussN,
  mergePct,
}: {
  gaussN: number;
  mergePct: number;
}) {
  const t = mergePct / 100;
  const maxTotal = gaussN + 1;
  const unitH = 1.9 / maxTotal;
  const sumSn = (gaussN * (gaussN + 1)) / 2;

  return (
    <group>
      <RoundedBox args={[7.2, 0.12, 2.2]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`Gauss 2·Sn = ${gaussN} × (${1} + ${gaussN}) = ${
          gaussN * maxTotal
        }  ⇒  Sn = ${sumSn}`}
        position={[0, 2.6, 0]}
        size={[5.1, 0.25]}
        bgColor={t > 0.9 ? "#065f46" : "#0369a1"}
        borderColor={t > 0.9 ? "#6ee7b7" : "#7dd3fc"}
        fontPx={34}
      />

      {Array.from({ length: gaussN }, (_, i) => {
        const valAsc = i + 1;
        const valDesc = gaussN - i;
        const hAsc = valAsc * unitH;
        const hDesc = valDesc * unitH;
        const spacing = 6.0 / gaussN;
        const x = -((gaussN - 1) * spacing) / 2 + i * spacing;
        const w = spacing * 0.82;

        // Inverted staircase smoothly descends from y = 2.15 + offset down to flush top y = hAsc
        const targetYCenter = hAsc + hDesc / 2 + 0.015;
        const startYCenter = 2.05 - hDesc / 2;
        const yDescCenter = startYCenter + (targetYCenter - startYCenter) * t;

        return (
          <group key={i}>
            {/* Original Ascending Emerald Column */}
            <RoundedBox args={[w, hAsc, 0.56]} radius={0.04} position={[x, hAsc / 2, 0]}>
              <meshStandardMaterial color="#10b981" roughness={0.3} />
            </RoundedBox>

            {/* Reversed Amber Mirror Column dropping flush onto top */}
            <RoundedBox args={[w, hDesc, 0.56]} radius={0.04} position={[x, yDescCenter, 0]}>
              <meshStandardMaterial
                color="#f59e0b"
                emissive="#b45309"
                emissiveIntensity={t > 0.9 ? 0.25 : 0.05}
              />
            </RoundedBox>

            <FacePlate
              text={`${valAsc}+${valDesc}`}
              position={[x, -0.22, 0.7]}
              size={[Math.min(0.8, spacing * 0.95), 0.16]}
              bgColor="#1e293b"
              borderColor={t > 0.9 ? "#6ee7b7" : "#fbbf24"}
              fontPx={36}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 2: Odd L-Gnomon Square (n²) vs Even Rectangle n(n+1)
function OddEvenTilesView({
  tileN,
  tileKind,
}: {
  tileN: number;
  tileKind: "odd" | "even";
}) {
  const totalCols = tileKind === "odd" ? tileN : tileN + 1;
  const totalRows = tileN;
  const sumVal = tileKind === "odd" ? tileN * tileN : tileN * (tileN + 1);
  const cell = 0.42;

  return (
    <group>
      <RoundedBox args={[6.4, 0.12, 3.6]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={
          tileKind === "odd"
            ? `Odd Sum 1+3+...+${2 * tileN - 1} = ${tileN}² = ${sumVal}`
            : `Even Sum 2+4+...+${2 * tileN} = ${tileN}×${tileN + 1} = ${sumVal}`
        }
        position={[0, 2.55, 0]}
        size={[4.8, 0.25]}
        bgColor={tileKind === "odd" ? "#4338ca" : "#0369a1"}
        borderColor={tileKind === "odd" ? "#a5b4fc" : "#7dd3fc"}
        fontPx={34}
      />

      {Array.from({ length: totalRows }, (_, r) =>
        Array.from({ length: totalCols }, (_, c) => {
          const x = (c - (totalCols - 1) / 2) * cell;
          const y = 0.22 + r * cell;
          const isOuter =
            tileKind === "odd"
              ? Math.max(r, c) + 1 === tileN
              : r === tileN - 1 || c === totalCols - 1;

          return (
            <RoundedBox
              key={`${r}-${c}`}
              args={[cell * 0.88, cell * 0.88, 0.34]}
              radius={0.04}
              position={[x, y, 0]}
            >
              <meshStandardMaterial
                color={
                  isOuter
                    ? "#fbbf24"
                    : tileKind === "odd"
                      ? "#6366f1"
                      : "#0ea5e9"
                }
                emissive={isOuter ? "#b45309" : "#000000"}
                emissiveIntensity={isOuter ? 0.35 : 0}
              />
            </RoundedBox>
          );
        })
      )}
    </group>
  );
}

// Mode 3: Set 3.3 Q5 Between 1 & 140 ÷ 4 -> 17 symmetric pairs summing to 140 each (17 × 140 = 2380)
function ActivityFlowView({ actStep }: { actStep: number }) {
  const pairsCount = Math.min(17, Math.max(1, actStep));
  const pairs = useMemo(
    () =>
      Array.from({ length: 17 }, (_, i) => {
        const left = 4 * (i + 1);
        return { idx: i + 1, left, right: 140 - left };
      }),
    []
  );
  const currentPair = pairs[pairsCount - 1];

  return (
    <group>
      <RoundedBox args={[7.4, 0.12, 2.2]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`Pairs Lit: ${pairsCount}/17 (n=${pairsCount * 2}) ⇒ Sum = ${pairsCount}×140 = ${
          pairsCount * 140
        }`}
        position={[0, 2.68, 0]}
        size={[5.4, 0.25]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={33}
      />

      {pairs.map((p, idx) => {
        const x = -3.2 + idx * 0.4;
        const hL = (p.left / 140) * 1.85;
        const hR = (p.right / 140) * 1.85;
        const active = idx < pairsCount;
        const isCurrent = idx === pairsCount - 1;
        return (
          <group key={p.idx} position={[x, 0, 0]}>
            <RoundedBox args={[0.3, hL, 0.45]} radius={0.03} position={[0, hL / 2, 0]}>
              <meshStandardMaterial
                color={isCurrent ? "#38bdf8" : active ? "#0284c7" : "#334155"}
                emissive={isCurrent ? "#0369a1" : "#000000"}
                emissiveIntensity={isCurrent ? 0.35 : 0}
              />
            </RoundedBox>
            <RoundedBox
              args={[0.3, hR, 0.45]}
              radius={0.03}
              position={[0, hL + hR / 2 + 0.02, 0]}
            >
              <meshStandardMaterial
                color={isCurrent ? "#fde047" : active ? "#f59e0b" : "#475569"}
                emissive={isCurrent ? "#b45309" : "#000000"}
                emissiveIntensity={isCurrent ? 0.35 : 0}
              />
            </RoundedBox>
          </group>
        );
      })}

      {/* Floating badge above active pair */}
      <FacePlate
        text={`Pair #${currentPair.idx}: ${currentPair.left}+${currentPair.right}=140`}
        position={[Math.max(-2.1, Math.min(2.1, -3.2 + (pairsCount - 1) * 0.4)), 2.18, 0.22]}
        size={[1.65, 0.2]}
        bgColor="#064e3b"
        borderColor="#6ee7b7"
        fontPx={33}
      />
    </group>
  );
}

// Mode 4: Symmetric Balance — Q7★ (a-d, a, a+d) OR Q6★ (S_55 = 3300 ⇒ middle t_28 = 60)
function ConsecutiveSymView({
  symD,
  symPreset,
}: {
  symD: number;
  symPreset: "q7" | "q6";
}) {
  if (symPreset === "q6") {
    const q6Nodes = [
      { label: "t1 = 60−27d", h: 0.72, color: "#0ea5e9" },
      { label: "t14 = 60−14d", h: 0.96, color: "#0ea5e9" },
      { label: "t28 = 60 ★", h: 1.25, color: "#10b981" },
      { label: "t42 = 60+14d", h: 1.54, color: "#f59e0b" },
      { label: "t55 = 60+27d", h: 1.78, color: "#f59e0b" },
    ];
    return (
      <group>
        <RoundedBox args={[6.4, 0.14, 1.4]} radius={0.04} position={[0, 0.25, 0]}>
          <meshStandardMaterial color="#475569" roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0.06, 0]}>
          <coneGeometry args={[0.35, 0.35, 3]} />
          <meshStandardMaterial color="#10b981" />
        </mesh>

        <FacePlate
          text="Set 3.3 Q6★: S55 = 55 × t28 = 3300 ⇒ Middle t28 = 60"
          position={[0, 2.68, 0]}
          size={[5.35, 0.25]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          fontPx={32}
        />

        {q6Nodes.map((nd, i) => {
          const x = -2.4 + i * 1.2;
          return (
            <group key={nd.label} position={[x, 0.32, 0]}>
              <RoundedBox args={[0.64, nd.h, 0.64]} radius={0.05} position={[0, nd.h / 2, 0]}>
                <meshStandardMaterial color={nd.color} />
              </RoundedBox>
              <FacePlate
                text={nd.label}
                position={[0, nd.h + 0.22, 0]}
                size={[1.08, 0.19]}
                bgColor={i === 2 ? "#064e3b" : "#0f172a"}
                borderColor={i === 2 ? "#6ee7b7" : "#fde047"}
                fontPx={33}
              />
            </group>
          );
        })}

        {/* Average line showing outer pairs pivot around t28 = 60 */}
        <Line
          points={[
            [-2.4, 0.32 + 0.72, 0.42],
            [2.4, 0.32 + 1.78, 0.42],
          ]}
          color="#34d399"
          lineWidth={2.5}
        />
      </group>
    );
  }

  const a = 9;
  const terms = [a - symD, a, a + symD];
  const scale = 1.8 / 15;

  return (
    <group>
      {/* Balance beam */}
      <RoundedBox args={[5.4, 0.14, 1.4]} radius={0.04} position={[0, 0.25, 0]}>
        <meshStandardMaterial color="#475569" roughness={0.4} />
      </RoundedBox>
      <mesh position={[0, 0.06, 0]}>
        <coneGeometry args={[0.35, 0.35, 3]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>

      <FacePlate
        text={`(${a}−${symD}) + ${a} + (${a}+${symD}) = 3×${a} = 27   |   Set 3.3 Q7★`}
        position={[0, 2.64, 0]}
        size={[5.1, 0.25]}
        bgColor="#1e1b4b"
        borderColor="#a5b4fc"
        fontPx={33}
      />

      {terms.map((val, i) => {
        const x = -1.7 + i * 1.7;
        const h = Math.max(0.25, val * scale);
        return (
          <group key={i} position={[x, 0.32, 0]}>
            <RoundedBox args={[0.78, h, 0.78]} radius={0.05} position={[0, h / 2, 0]}>
              <meshStandardMaterial
                color={i === 1 ? "#10b981" : i === 0 ? "#0ea5e9" : "#f59e0b"}
              />
            </RoundedBox>
            <FacePlate
              text={
                i === 0
                  ? `a−d=${val}`
                  : i === 1
                    ? `a=${val}`
                    : `a+d=${val}`
              }
              position={[0, h + 0.24, 0]}
              size={[1.05, 0.2]}
              bgColor="#0f172a"
              borderColor={i === 1 ? "#6ee7b7" : "#fde047"}
              fontPx={36}
            />
          </group>
        );
      })}
      <Line
        points={[
          [-1.7, 0.32 + terms[0] * scale, 0.42],
          [1.7, 0.32 + terms[2] * scale, 0.42],
        ]}
        color="#34d399"
        lineWidth={2.5}
      />
      <FacePlate
        text={`(−${symD}) + (+${symD}) = 0`}
        position={[0, 0.32 + terms[1] * scale + 0.56, 0.45]}
        size={[1.55, 0.18]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={33}
      />
    </group>
  );
}

function ApSumGaussInner({
  mode,
  gaussN,
  mergePct,
  tileN,
  tileKind,
  actStep,
  symD,
  symPreset,
  controlsRef,
}: ApSumGaussStageProps & {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.object.position.set(0.1, 2.05, 6.8);
    controls.target.set(0, 0.85, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [
    gaussN,
    mergePct,
    tileN,
    tileKind,
    actStep,
    symD,
    symPreset,
    invalidate,
  ]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "gauss-pairing" && (
        <GaussPairingView gaussN={gaussN} mergePct={mergePct} />
      )}
      {mode === "odd-even-tiles" && (
        <OddEvenTilesView tileN={tileN} tileKind={tileKind} />
      )}
      {mode === "activity-flow" && (
        <ActivityFlowView actStep={actStep} />
      )}
      {mode === "consecutive-sym" && (
        <ConsecutiveSymView symD={symD} symPreset={symPreset} />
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

export function ApSumGaussStage(props: ApSumGaussStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "gauss-pairing"
      ? `Gauss Lock (${props.mergePct}%): n=${props.gaussN} ⇒ Sn=${(props.gaussN * (props.gaussN + 1)) / 2}`
      : props.mode === "odd-even-tiles"
        ? props.tileKind === "odd"
          ? `Odd Square n=${props.tileN} ⇒ ${props.tileN * props.tileN}`
          : `Even Rect ${props.tileN}×${props.tileN + 1} ⇒ ${props.tileN * (props.tileN + 1)}`
        : props.mode === "activity-flow"
          ? `Pairs ${props.actStep}/17 (n=${props.actStep * 2}) ⇒ S=${props.actStep * 140}`
          : props.symPreset === "q6"
            ? "Q6★: S55 = 55×60 = 3300 ⇒ t28 = 60"
            : `Symmetric Balance (a=9, d=${props.symD})`;

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      inlineHeightClass="h-[340px] sm:h-[420px]"
      className="border-sky-200/80 bg-gradient-to-b from-slate-900 via-emerald-950/55 to-slate-900"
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
        camera={{ position: [0.1, 2.05, 6.8], fov: 44 }}
      >
        <ApSumGaussInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
