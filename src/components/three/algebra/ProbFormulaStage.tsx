"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { ProbM4Mode } from "@/data/chapters/probability-m4";

export interface ProbFormulaStageProps {
  mode: ProbM4Mode;
  jarPreset: number;      // 0=4 Balls (3W+1B), 1=Chocolates (5S+6C+2P), 2=Balloons (2R+3B+4G), 3=9 Balls (3R+3W+3G)
  towelInLake: boolean;   // Q9: toggle showing towel drop inside 14m circular lake vs on 77x50m garden lawn
  specialSubMode: number; // 0=1-8 Spinner (Q10), 1=Letter Die {A,B,C,D,E,A} (Q7), 2={0..5}^2 Product=0 (Q16*)
  spinNumIdx: number;     // 0..7 for 1..8 Spinner
  scalePreset: number;    // 0=0..1 Bounds, 1=Q2 Basketball, 2=Q14 Kabaddi Complement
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
      ctx.fillText(text, cw / 2, ch / 2 + 1, cw - 24);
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
  size = [0.95, 0.28],
  fontPx = 42,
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

// Mode 1: Translucent Jar of Spheres (p.122 3W+1B, Ex.4 Chocolates, Q5 Balloons, Q12 9 Balls)
function JarBallsView({ jarPreset }: { jarPreset: number }) {
  const configs = [
    {
      banner: "p.122 Bag (n=4): White = 3/4 (75%) | Black = 1/4",
      groups: [
        { label: "3 White (3/4)", count: 3, color: "#f8fafc" },
        { label: "1 Black (1/4)", count: 1, color: "#334155" },
      ],
    },
    {
      banner: "Ex.4 Box (n=13): Coffee 6/13 | Peppermint 2/13",
      groups: [
        { label: "5 Strawb (5/13)", count: 5, color: "#f43f5e" },
        { label: "6 Coffee (6/13)", count: 6, color: "#b45309" },
        { label: "2 Mint (2/13)", count: 2, color: "#10b981" },
      ],
    },
    {
      banner: "PS 5 Q5 Balloons (n=9): R=2/9, B=1/3, G=4/9",
      groups: [
        { label: "2 Red (2/9)", count: 2, color: "#ef4444" },
        { label: "3 Blue (1/3)", count: 3, color: "#3b82f6" },
        { label: "4 Green (4/9)", count: 4, color: "#22c55e" },
      ],
    },
    {
      banner: "PS 5 Q12 Balls (n=9): R=1/3, NotR=2/3, R∪W=2/3",
      groups: [
        { label: "3 Red (1/3)", count: 3, color: "#ef4444" },
        { label: "3 White (1/3)", count: 3, color: "#f8fafc" },
        { label: "3 Green (1/3)", count: 3, color: "#22c55e" },
      ],
    },
  ];
  const cfg = configs[jarPreset] ?? configs[0];

  const allBalls: { color: string }[] = [];
  cfg.groups.forEach((g) => {
    for (let i = 0; i < g.count; i++) allBalls.push({ color: g.color });
  });

  return (
    <group>
      <FacePlate
        text={cfg.banner}
        position={[0, 2.38, 0]}
        size={[4.35, 0.36]}
        bgColor="#1e1b4b"
        borderColor="#a78bfa"
        fontPx={42}
      />

      {/* Base Plinth */}
      <RoundedBox args={[4.4, 0.12, 2.0]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" />
      </RoundedBox>

      {/* Glass Jar Container on Left */}
      <group position={[-0.95, 0.92, 0]}>
        <RoundedBox args={[1.85, 1.75, 1.25]} radius={0.12}>
          <meshStandardMaterial
            color="#38bdf8"
            transparent
            opacity={0.14}
            roughness={0.2}
          />
        </RoundedBox>
        {allBalls.map((b, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = -0.58 + col * 0.38;
          const y = -0.56 + row * 0.36;
          const z = (i % 2 === 0 ? -0.18 : 0.18);
          return (
            <mesh key={i} position={[x, y, z]}>
              <sphereGeometry args={[0.16, 18, 18]} />
              <meshStandardMaterial color={b.color} roughness={0.3} />
            </mesh>
          );
        })}
      </group>

      {/* Fraction Breakdown Bars on Right */}
      {cfg.groups.map((g, gi) => {
        const y = 1.45 - gi * 0.56;
        return (
          <group key={g.label} position={[1.22, y, 0]}>
            <RoundedBox args={[0.36, 0.36, 0.36]} radius={0.06} position={[-0.85, 0, 0]}>
              <meshStandardMaterial color={g.color} />
            </RoundedBox>
            <FacePlate
              text={g.label}
              position={[0.25, 0, 0]}
              size={[1.65, 0.34]}
              bgColor="#0f172a"
              borderColor={g.color}
              fontPx={40}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 2: PS 5 Q9 Geometric Probability — 77m x 50m Garden + 14m Circular Lake
function GardenLakeView({ towelInLake }: { towelInLake: boolean }) {
  // Garden aspect 77:50 => 3.85 x 2.50 units (1 unit = 20 m -> r=7m = 0.35 units)
  // Scale lake slightly visible (0.52 visual radius labeled r=7m, 154m²)
  const towelPos: [number, number, number] = towelInLake ? [0.08, 0.18, 0.05] : [-1.25, 0.18, 0.65];

  return (
    <group>
      <FacePlate
        text="PS 5 Q9: Lake (154 m²) ÷ Garden (3850 m²) = 1/25 (4%)"
        position={[0, 2.38, 0]}
        size={[4.35, 0.36]}
        bgColor="#065f46"
        borderColor="#34d399"
        fontPx={42}
      />

      <group rotation={[0.42, 0, 0]} position={[0, 0.55, 0.2]}>
        {/* Rectangular Garden 77m x 50m */}
        <RoundedBox args={[3.85, 0.14, 2.5]} radius={0.04} position={[0, 0, 0]}>
          <meshStandardMaterial color="#15803d" roughness={0.65} />
        </RoundedBox>

        {/* Circular Lake (d=14m, r=7m) */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.58, 0.58, 0.04, 32]} />
          <meshStandardMaterial color="#0284c7" emissive="#0369a1" emissiveIntensity={0.35} />
        </mesh>

        {/* Fallen Towel Marker */}
        <RoundedBox
          args={[0.42, 0.08, 0.28]}
          radius={0.02}
          position={towelPos}
          rotation={[0, 0.35, 0]}
        >
          <meshStandardMaterial
            color={towelInLake ? "#fde047" : "#f43f5e"}
            emissive={towelInLake ? "#ca8a04" : "#be123c"}
            emissiveIntensity={0.45}
          />
        </RoundedBox>

        <FacePlate
          text={towelInLake ? "Towel in Lake (1/25 ✓)" : "Towel on Lawn (24/25)"}
          position={[towelPos[0], towelPos[1] + 0.38, towelPos[2]]}
          size={[1.8, 0.28]}
          bgColor={towelInLake ? "#064e3b" : "#881337"}
          borderColor={towelInLake ? "#fde047" : "#fda4af"}
          fontPx={38}
        />

        <FacePlate
          text="77 m × 50 m = 3850 m²"
          position={[0, 0.22, 1.54]}
          size={[2.1, 0.28]}
          bgColor="#0f172a"
          borderColor="#34d399"
          fontPx={40}
        />
        <FacePlate
          text="Lake r=7m (154 m²)"
          position={[0, 0.22, -1.52]}
          size={[1.75, 0.28]}
          bgColor="#0c4a6e"
          borderColor="#38bdf8"
          fontPx={38}
        />
      </group>
    </group>
  );
}

// Mode 3: 1-8 Spinner (Q10), Letter Die (Q7), {0..5}^2 Product=0 (Q16*)
const SPIN_8_COLOURS = [
  "#ef4444", "#f97316", "#eab308", "#22c55e",
  "#14b8a6", "#3b82f6", "#6366f1", "#a855f7",
];

function SpinnerSpecialView({
  specialSubMode,
  spinNumIdx,
}: {
  specialSubMode: number;
  spinNumIdx: number;
}) {
  if (specialSubMode === 0) {
    const sectorAngle = (Math.PI * 2) / 8;
    const activeNum = spinNumIdx + 1;
    const arrowRotZ = -spinNumIdx * sectorAngle;
    return (
      <group>
        <FacePlate
          text={`PS 5 Q10 (1..8): #${activeNum} | P(Odd)=1/2 | P(>2)=3/4 | P(<9)=1`}
          position={[0, 2.42, 0]}
          size={[4.45, 0.36]}
          bgColor="#1e1b4b"
          borderColor="#a78bfa"
          fontPx={38}
        />
        <RoundedBox args={[3.8, 0.12, 1.5]} radius={0.05} position={[0, -0.18, 0]}>
          <meshStandardMaterial color="#1e293b" />
        </RoundedBox>
        <group position={[0, 1.08, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.96, 0.96, 0.12, 36]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          {SPIN_8_COLOURS.map((hex, i) => {
            const midAngle = Math.PI / 2 - i * sectorAngle;
            const arcLen = sectorAngle - 0.04;
            const startAngle = midAngle - arcLen / 2;
            const lx = Math.cos(midAngle) * 1.12;
            const ly = Math.sin(midAngle) * 1.12;
            const lit = i === spinNumIdx;
            return (
              <group key={i}>
                <mesh position={[0, 0, 0.075]}>
                  <ringGeometry args={[0.14, 0.88, 12, 1, startAngle, arcLen]} />
                  <meshStandardMaterial
                    color={hex}
                    emissive={lit ? hex : "#000000"}
                    emissiveIntensity={lit ? 0.45 : 0}
                    side={THREE.DoubleSide}
                  />
                </mesh>
                <FacePlate
                  text={`${i + 1}`}
                  position={[lx, ly, 0.15]}
                  size={[0.36, 0.24]}
                  bgColor={lit ? "#0f172a" : "#1e293b"}
                  borderColor={lit ? "#fde047" : hex}
                  fontPx={46}
                />
              </group>
            );
          })}
          <group position={[0, 0, 0.16]} rotation={[0, 0, arrowRotZ]}>
            <mesh position={[0, 0.25, 0]}>
              <boxGeometry args={[0.08, 0.5, 0.06]} />
              <meshStandardMaterial color="#fde047" />
            </mesh>
            <mesh position={[0, 0.58, 0]}>
              <coneGeometry args={[0.13, 0.22, 16]} />
              <meshStandardMaterial color="#fde047" />
            </mesh>
          </group>
        </group>
      </group>
    );
  }

  if (specialSubMode === 1) {
    // PS 5 Q7: Faces {A, B, C, D, E, A}
    const faces = ["A", "B", "C", "D", "E", "A"];
    return (
      <group>
        <FacePlate
          text="PS 5 Q7 Die {A,B,C,D,E,A}: P(A) = 2/6 = 1/3 | P(D) = 1/6"
          position={[0, 2.4, 0]}
          size={[4.4, 0.36]}
          bgColor="#1e1b4b"
          borderColor="#fde047"
          fontPx={40}
        />
        <RoundedBox args={[4.8, 0.12, 2.0]} radius={0.05} position={[0, -0.06, 0]}>
          <meshStandardMaterial color="#1e293b" />
        </RoundedBox>
        {faces.map((f, idx) => {
          const x = -1.65 + idx * 0.66;
          const isA = f === "A";
          const isD = f === "D";
          const h = isA ? 1.25 : isD ? 0.95 : 0.62;
          const col = isA ? "#10b981" : isD ? "#f59e0b" : "#334155";
          return (
            <group key={idx} position={[x, 0, 0]}>
              <RoundedBox args={[0.5, h, 0.52]} radius={0.05} position={[0, h / 2, 0]}>
                <meshStandardMaterial
                  color={col}
                  emissive={isA || isD ? col : "#000000"}
                  emissiveIntensity={0.35}
                />
              </RoundedBox>
              <FacePlate
                text={f}
                position={[0, h + 0.22, 0]}
                size={[0.44, 0.28]}
                bgColor="#0f172a"
                borderColor={isA ? "#34d399" : isD ? "#fde047" : "#64748b"}
                fontPx={52}
              />
            </group>
          );
        })}
      </group>
    );
  }

  // PS 5 Q16*: {0,1,2,3,4,5}^2 -> Product = 0 has 11/36
  return (
    <group>
      <FacePlate
        text="PS 5 Q16★ {0..5}²: Row 0 (6) + Col 0 (5) = 11/36 Zero Product!"
        position={[0, 2.42, 0]}
        size={[4.45, 0.36]}
        bgColor="#065f46"
        borderColor="#fde047"
        fontPx={39}
      />
      <RoundedBox args={[4.4, 0.14, 3.6]} radius={0.06} position={[0, -0.07, 0]}>
        <meshStandardMaterial color="#0f172a" />
      </RoundedBox>
      <group rotation={[0.32, 0, 0]} position={[0, 0.45, 0.1]}>
        {[0, 1, 2, 3, 4, 5].map((r, ri) =>
          [0, 1, 2, 3, 4, 5].map((c, ci) => {
            const x = -1.5 + ci * 0.6;
            const z = -1.25 + ri * 0.5;
            const zeroProd = r === 0 || c === 0;
            const h = zeroProd ? 0.72 : 0.16;
            const col = r === 0 && c === 0 ? "#fde047" : zeroProd ? "#10b981" : "#334155";
            return (
              <group key={`${r}-${c}`} position={[x, 0, z]}>
                <RoundedBox args={[0.48, h, 0.4]} radius={0.04} position={[0, h / 2, 0]}>
                  <meshStandardMaterial
                    color={col}
                    emissive={zeroProd ? col : "#000000"}
                    emissiveIntensity={0.35}
                  />
                </RoundedBox>
                {zeroProd && (
                  <FacePlate
                    text={`${r},${c}`}
                    position={[0, h + 0.16, 0]}
                    size={[0.42, 0.22]}
                    bgColor="#0f172a"
                    borderColor="#fde047"
                    fontPx={44}
                  />
                )}
              </group>
            );
          })
        )}
      </group>
    </group>
  );
}

// Mode 4: Probability Scale 0 -> 1 (p.125 Bounds, Q2 Basketball, Q14 Kabaddi Complement)
function ProbScaleView({ scalePreset }: { scalePreset: number }) {
  const configs = [
    {
      banner: "p.125 Bounds: 0 ≤ P(E) ≤ 1 (0% to 100%) — Never > 1!",
      bars: [
        { lbl: "Impossible (0)", p: 0.06, col: "#f43f5e", x: -1.5 },
        { lbl: "Chit 1/40 (2.5%)", p: 0.18, col: "#38bdf8", x: -0.5 },
        { lbl: "Coin 1/2 (50%)", p: 1.0, col: "#a78bfa", x: 0.5 },
        { lbl: "Sure 1 (100%)", p: 1.85, col: "#10b981", x: 1.5 },
      ],
    },
    {
      banner: "PS 5 Q2 Basketball: Vasim (0.83) > John (0.80) > Akash (0.58)",
      bars: [
        { lbl: "Akash 58%", p: 1.08, col: "#f97316", x: -1.2 },
        { lbl: "John 4/5=80%", p: 1.48, col: "#3b82f6", x: 0.0 },
        { lbl: "Vasim 0.83 ✓", p: 1.65, col: "#10b981", x: 1.2 },
      ],
    },
    {
      banner: "PS 5 Q14 Kabaddi (200): Like 135/200 + Dislike 65/200 = 1",
      bars: [
        { lbl: "Like 27/40 (67.5%)", p: 1.35, col: "#3b82f6", x: -0.95 },
        { lbl: "Dislike 13/40 (32.5%)", p: 0.72, col: "#eab308", x: 0.95 },
      ],
    },
  ];
  const cfg = configs[scalePreset] ?? configs[0];

  return (
    <group>
      <FacePlate
        text={cfg.banner}
        position={[0, 2.4, 0]}
        size={[4.4, 0.36]}
        bgColor="#1e1b4b"
        borderColor="#34d399"
        fontPx={41}
      />
      <RoundedBox args={[4.6, 0.12, 2.0]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" />
      </RoundedBox>
      {cfg.bars.map((b) => (
        <group key={b.lbl} position={[b.x, 0, 0]}>
          <RoundedBox args={[0.72, b.p, 0.65]} radius={0.06} position={[0, b.p / 2, 0]}>
            <meshStandardMaterial color={b.col} emissive={b.col} emissiveIntensity={0.3} />
          </RoundedBox>
          <FacePlate
            text={b.lbl}
            position={[0, b.p + 0.24, 0.08]}
            size={[1.28, 0.28]}
            bgColor="#0f172a"
            borderColor={b.col}
            fontPx={34}
          />
        </group>
      ))}
    </group>
  );
}

function ProbFormulaInner({
  mode,
  jarPreset,
  towelInLake,
  specialSubMode,
  spinNumIdx,
  scalePreset,
  controlsRef,
}: ProbFormulaStageProps & {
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
    controls.object.position.set(0.1 * pf, 0.9 + 1.15 * pf, 8.0 * pf);
    controls.target.set(0, 0.9, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate, gl]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [jarPreset, towelInLake, specialSubMode, spinNumIdx, scalePreset, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "jar-balls" && <JarBallsView jarPreset={jarPreset} />}
      {mode === "garden-lake" && <GardenLakeView towelInLake={towelInLake} />}
      {mode === "spinner-special" && (
        <SpinnerSpecialView
          specialSubMode={specialSubMode}
          spinNumIdx={spinNumIdx}
        />
      )}
      {mode === "prob-scale" && <ProbScaleView scalePreset={scalePreset} />}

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

export function ProbFormulaStage(props: ProbFormulaStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "jar-balls"
      ? "Probability Jar"
      : props.mode === "garden-lake"
        ? "Garden & Lake (Q9)"
        : props.mode === "spinner-special"
          ? props.specialSubMode === 0
            ? "1–8 Wheel (Q10)"
            : props.specialSubMode === 1
              ? "Letter Die (Q7)"
              : "{0..5}² = 11/36 (Q16★)"
          : "0 ≤ P(E) ≤ 1 Scale";

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      className="border-violet-200/80 bg-gradient-to-b from-slate-950 via-violet-950/60 to-slate-950"
      inlineHeightClass="h-[340px] sm:h-[420px]"
      hudTopLeft={
        <span className="rounded-lg bg-slate-950/75 px-2.5 py-1 text-[11px] font-extrabold text-violet-200 border border-violet-400/25">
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
        camera={{ position: [0.1, 2.05, 8.0], fov: 42 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ProbFormulaInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
