"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { ProbM2Mode } from "@/data/chapters/probability-m2";

export interface ProbSampleSpaceStageProps {
  mode: ProbM2Mode;
  diceGridMode: number;    // 0 = 2 Dice (36), 1 = Doublets (6), 2 = Sum=7 (6), 3 = Coin+Die (12)
  treePreset: number;      // 0 = 1 Coin (2), 1 = 2 Coins (4), 2 = 3 Coins (8), 3 = {2,3,5} 2-digits (6)
  spinnerIdx: number;      // 0..5 Red, Orange, Yellow, Blue, Green, Purple
  sceneSubMode: number;    // 0 = Mar 2019 Calendar, 1 = 2B+2G Road Safety Committee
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

// Mode 1: 6x6 Two-Dice Matrix (36) & 2x6 Coin+Die Matrix (12)
function DiceGridView({ diceGridMode }: { diceGridMode: number }) {
  if (diceGridMode === 3) {
    // 1 Coin + 1 Die (PS 5.2 Q1(1)) -> 12 Outcomes
    const rows = [
      { label: "H", z: -0.45, color: "#7c3aed" },
      { label: "T", z: 0.45, color: "#0d9488" },
    ];
    return (
      <group>
        <FacePlate
          text="PS 5.2 Q1(1): 1 Coin + 1 Die ⇒ n(S) = 12"
          position={[0, 2.52, 0]}
          size={[4.3, 0.38]}
          bgColor="#1e1b4b"
          borderColor="#a78bfa"
          fontPx={45}
        />
        <RoundedBox args={[4.75, 0.12, 2.2]} radius={0.05} position={[0, -0.06, 0]}>
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </RoundedBox>
        {rows.map((row) =>
          [1, 2, 3, 4, 5, 6].map((d, ci) => {
            const x = -1.68 + ci * 0.67;
            return (
              <group key={`${row.label}${d}`} position={[x, 0, row.z]}>
                <RoundedBox args={[0.56, 0.48, 0.56]} radius={0.06} position={[0, 0.24, 0]}>
                  <meshStandardMaterial color={row.color} emissive={row.color} emissiveIntensity={0.25} />
                </RoundedBox>
                <FacePlate
                  text={`${row.label}${d}`}
                  position={[0, 0.62, 0]}
                  size={[0.48, 0.28]}
                  bgColor="#0f172a"
                  borderColor="#fde047"
                  fontPx={50}
                />
              </group>
            );
          })
        )}
      </group>
    );
  }

  const banner = [
    "2 Dice / 1 Die Twice ⇒ 6×6 Grid: n(S) = 36",
    "Highlighted: 6 Doublets {(1,1)…(6,6)}",
    "Highlighted: 6 Pairs with Sum = 7",
  ][diceGridMode] ?? "2 Dice Sample Space (36)";

  return (
    <group>
      <FacePlate
        text={banner}
        position={[0, 2.52, 0]}
        size={[4.35, 0.38]}
        bgColor="#1e1b4b"
        borderColor="#a78bfa"
        fontPx={45}
      />
      <RoundedBox args={[4.4, 0.14, 3.6]} radius={0.06} position={[0, -0.07, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>

      {/* Tilted 6x6 Grid so every row/col is visible clearly */}
      <group rotation={[0.32, 0, 0]} position={[0, 0.48, 0.1]}>
        {[1, 2, 3, 4, 5, 6].map((r, ri) =>
          [1, 2, 3, 4, 5, 6].map((c, ci) => {
            const x = -1.5 + ci * 0.6;
            const z = -1.25 + ri * 0.5;
            const isLit =
              diceGridMode === 0 ||
              (diceGridMode === 1 && r === c) ||
              (diceGridMode === 2 && r + c === 7);
            const h = isLit ? (diceGridMode === 0 ? 0.35 : 0.72) : 0.16;
            const col =
              diceGridMode === 1 && r === c
                ? "#10b981"
                : diceGridMode === 2 && r + c === 7
                  ? "#f59e0b"
                  : isLit
                    ? "#7c3aed"
                    : "#334155";
            return (
              <group key={`${r}-${c}`} position={[x, 0, z]}>
                <RoundedBox args={[0.48, h, 0.4]} radius={0.04} position={[0, h / 2, 0]}>
                  <meshStandardMaterial
                    color={col}
                    emissive={isLit && diceGridMode > 0 ? col : "#000000"}
                    emissiveIntensity={0.4}
                  />
                </RoundedBox>
                {isLit && (diceGridMode > 0 || (r === 1 && c === 1) || (r === 6 && c === 6)) && (
                  <FacePlate
                    text={`${r},${c}`}
                    position={[0, h + 0.16, 0]}
                    size={[0.42, 0.22]}
                    bgColor="#0f172a"
                    borderColor="#fde047"
                    fontPx={46}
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

// Mode 2: Coins Tree (2, 4, 8) & 2-Digit {2,3,5} Non-Repeating (6)
function CoinTreeView({ treePreset }: { treePreset: number }) {
  if (treePreset === 3) {
    // PS 5.2 Q1(2): {23, 25, 32, 35, 52, 53}
    const nums = [
      { v: "23", x: -1.65, col: "#7c3aed" },
      { v: "25", x: -0.99, col: "#7c3aed" },
      { v: "32", x: -0.33, col: "#2563eb" },
      { v: "35", x: 0.33, col: "#2563eb" },
      { v: "52", x: 0.99, col: "#059669" },
      { v: "53", x: 1.65, col: "#059669" },
    ];
    return (
      <group>
        <FacePlate
          text="PS 5.2 Q1(2): Digits {2,3,5} No Repeat ⇒ n(S) = 6"
          position={[0, 2.52, 0]}
          size={[4.35, 0.38]}
          bgColor="#1e1b4b"
          borderColor="#34d399"
          fontPx={44}
        />
        <RoundedBox args={[4.8, 0.12, 2.1]} radius={0.05} position={[0, -0.06, 0]}>
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </RoundedBox>
        {nums.map((n) => (
          <group key={n.v} position={[n.x, 0, 0]}>
            <RoundedBox args={[0.52, 1.1, 0.56]} radius={0.06} position={[0, 0.55, 0]}>
              <meshStandardMaterial color={n.col} emissive={n.col} emissiveIntensity={0.25} />
            </RoundedBox>
            <FacePlate
              text={n.v}
              position={[0, 0.62, 0.31]}
              size={[0.44, 0.36]}
              bgColor="#0f172a"
              borderColor="#fde047"
              fontPx={56}
            />
          </group>
        ))}
      </group>
    );
  }

  const outcomes =
    treePreset === 0
      ? ["H", "T"]
      : treePreset === 1
        ? ["HH", "HT", "TH", "TT"]
        : ["HHH", "HHT", "HTH", "THH", "HTT", "THT", "TTH", "TTT"];

  const banner = [
    "1 Coin: S = {H, T} ⇒ n(S) = 2",
    "2 Coins / 1 Twice: {HH, HT, TH, TT} ⇒ n(S) = 4",
    "3 Coins / 1 Thrice: 2³ = 8 Sample Points",
  ][treePreset];

  const spread = treePreset === 0 ? 2.2 : treePreset === 1 ? 3.2 : 3.92;
  const stepX = outcomes.length > 1 ? spread / (outcomes.length - 1) : 0;

  return (
    <group>
      <FacePlate
        text={banner}
        position={[0, 2.52, 0]}
        size={[4.35, 0.38]}
        bgColor="#1e1b4b"
        borderColor="#a78bfa"
        fontPx={44}
      />
      <RoundedBox args={[4.9, 0.12, 2.1]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </RoundedBox>

      {/* Root node */}
      <mesh position={[0, 2.05, 0]}>
        <sphereGeometry args={[0.18, 20, 20]} />
        <meshStandardMaterial color="#fde047" />
      </mesh>

      {outcomes.map((out, i) => {
        const x = -spread / 2 + i * stepX;
        const hCount = out.split("").filter((ch) => ch === "H").length;
        const col = hCount >= 2 ? "#7c3aed" : hCount === 1 ? "#2563eb" : "#0d9488";
        const boxW = treePreset === 2 ? 0.44 : 0.68;
        return (
          <group key={out}>
            <Line
              points={[
                [0, 2.05, 0],
                [x, 0.96, 0],
              ]}
              color="#94a3b8"
              lineWidth={2}
            />
            <RoundedBox
              args={[boxW, 0.85, 0.5]}
              radius={0.05}
              position={[x, 0.425, 0]}
            >
              <meshStandardMaterial color={col} />
            </RoundedBox>
            <FacePlate
              text={out}
              position={[x, 1.08, 0.12]}
              size={[treePreset === 2 ? 0.5 : 0.68, 0.28]}
              bgColor="#0f172a"
              borderColor="#fde047"
              fontPx={treePreset === 2 ? 42 : 48}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 3: PS 5.2 Q2 Six-Colour Spinning Arrow Disc
const SPINNER_COLOURS = [
  { name: "Red", mr: "लाल", hex: "#ef4444" },
  { name: "Orange", mr: "केशरी", hex: "#f97316" },
  { name: "Yellow", mr: "पिवळा", hex: "#eab308" },
  { name: "Blue", mr: "निळा", hex: "#3b82f6" },
  { name: "Green", mr: "हिरवा", hex: "#22c55e" },
  { name: "Purple", mr: "जांभळा", hex: "#a855f7" },
];

function ColourSpinnerView({ spinnerIdx }: { spinnerIdx: number }) {
  const active = SPINNER_COLOURS[spinnerIdx] ?? SPINNER_COLOURS[0];
  const sectorAngle = (Math.PI * 2) / 6;
  // Angle in XY disc plane: 0 is +Y (Red), going clockwise (-angle in Z)
  const arrowRotZ = -spinnerIdx * sectorAngle;

  return (
    <group>
      <FacePlate
        text={`PS 5.2 Q2 Spinner: ${active.name} (${active.mr}) • n(S) = 6`}
        position={[0, 2.5, 0]}
        size={[4.35, 0.36]}
        bgColor="#0f172a"
        borderColor={active.hex}
        fontPx={43}
      />

      {/* Base Stand */}
      <RoundedBox args={[3.8, 0.12, 1.6]} radius={0.05} position={[0, -0.22, 0]}>
        <meshStandardMaterial color="#1e293b" />
      </RoundedBox>

      {/* Tilted Disc Wheel Facing Viewer */}
      <group position={[0, 1.08, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.94, 0.94, 0.12, 36]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {SPINNER_COLOURS.map((sc, i) => {
          const midAngle = Math.PI / 2 - i * sectorAngle;
          const arcLen = sectorAngle - 0.04;
          const startAngle = midAngle - arcLen / 2;
          const rPos = 1.07;
          const lx = Math.cos(midAngle) * rPos;
          const ly = Math.sin(midAngle) * rPos;
          const lit = i === spinnerIdx;
          return (
            <group key={sc.name}>
              <mesh position={[0, 0, 0.075]}>
                <ringGeometry args={[0.14, 0.86, 16, 1, startAngle, arcLen]} />
                <meshStandardMaterial
                  color={sc.hex}
                  emissive={lit ? sc.hex : "#000000"}
                  emissiveIntensity={lit ? 0.45 : 0}
                  side={THREE.DoubleSide}
                />
              </mesh>
              <FacePlate
                text={sc.name}
                position={[lx, ly, 0.15]}
                size={[0.72, 0.24]}
                bgColor={lit ? "#0f172a" : "#1e293b"}
                borderColor={lit ? "#fde047" : sc.hex}
                fontPx={39}
              />
            </group>
          );
        })}

        {/* Rotating Pointer Arrow */}
        <group position={[0, 0, 0.16]} rotation={[0, 0, arrowRotZ]}>
          <mesh position={[0, 0.25, 0]}>
            <boxGeometry args={[0.08, 0.5, 0.06]} />
            <meshStandardMaterial color="#fde047" emissive="#ca8a04" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0, 0.58, 0]}>
            <coneGeometry args={[0.13, 0.22, 16]} />
            <meshStandardMaterial color="#fde047" emissive="#ca8a04" emissiveIntensity={0.4} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.11, 0.11, 0.1, 20]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

// Mode 4: PS 5.2 Q3 (March 2019 Calendar) & Q4 (2B+2G Committee)
function CalendarCommitteeView({ sceneSubMode }: { sceneSubMode: number }) {
  if (sceneSubMode === 0) {
    // March 2019 Calendar Board (1 Mar = Fri -> index 4 of M T W T F S S)
    const daysHeader = ["M", "T", "W", "T", "F", "S", "S"];
    const multiMap: Record<number, string> = {
      5: "5 Tue",
      10: "10 Sun",
      15: "15 Fri",
      20: "20 Wed",
      25: "25 Mon",
      30: "30 Sat",
    };

    return (
      <group>
        <FacePlate
          text="PS 5.2 Q3: Mar 2019 Dates ÷5 ⇒ 6 Days (Tue,Sun,Fri,Wed,Mon,Sat)"
          position={[0, 2.52, 0]}
          size={[4.45, 0.38]}
          bgColor="#065f46"
          borderColor="#34d399"
          fontPx={42}
        />
        <RoundedBox args={[4.4, 2.08, 0.18]} radius={0.06} position={[0, 1.08, -0.1]}>
          <meshStandardMaterial color="#0f172a" />
        </RoundedBox>

        {daysHeader.map((dh, ci) => (
          <FacePlate
            key={`hdr-${ci}`}
            text={dh}
            position={[-1.65 + ci * 0.55, 1.88, 0.04]}
            size={[0.46, 0.24]}
            bgColor="#1e1b4b"
            borderColor="#a78bfa"
            fontPx={44}
          />
        ))}

        {Array.from({ length: 31 }).map((_, idx) => {
          const date = idx + 1;
          // 1st Mar = col 4 (Friday)
          const cell = idx + 4;
          const col = cell % 7;
          const row = Math.floor(cell / 7);
          const x = -1.65 + col * 0.55;
          const y = 1.54 - row * 0.33;
          const isMult5 = date % 5 === 0;
          return (
            <group key={date} position={[x, y, isMult5 ? 0.1 : 0.02]}>
              <RoundedBox args={[0.45, 0.26, isMult5 ? 0.14 : 0.06]} radius={0.03}>
                <meshStandardMaterial
                  color={isMult5 ? "#10b981" : "#334155"}
                  emissive={isMult5 ? "#059669" : "#000000"}
                  emissiveIntensity={isMult5 ? 0.45 : 0}
                />
              </RoundedBox>
              <FacePlate
                text={isMult5 ? multiMap[date] : `${date}`}
                position={[0, 0, isMult5 ? 0.09 : 0.04]}
                size={[0.44, 0.22]}
                bgColor={isMult5 ? "#064e3b" : "#1e293b"}
                borderColor={isMult5 ? "#fde047" : "#475569"}
                fontPx={isMult5 ? 36 : 44}
              />
            </group>
          );
        })}
      </group>
    );
  }

  // PS 5.2 Q4: 2 Boys (B1, B2) + 2 Girls (G1, G2) -> 6 pairs
  const nodes = [
    { id: "B1", pos: [-1.45, 1.55, 0] as [number, number, number], col: "#3b82f6" },
    { id: "B2", pos: [1.45, 1.55, 0] as [number, number, number], col: "#2563eb" },
    { id: "G1", pos: [-1.45, 0.45, 0] as [number, number, number], col: "#ec4899" },
    { id: "G2", pos: [1.45, 0.45, 0] as [number, number, number], col: "#db2777" },
  ];
  const chords: { a: [number, number, number]; b: [number, number, number]; col: string }[] = [
    { a: nodes[0].pos, b: nodes[1].pos, col: "#60a5fa" }, // B1B2
    { a: nodes[2].pos, b: nodes[3].pos, col: "#f472b6" }, // G1G2
    { a: nodes[0].pos, b: nodes[2].pos, col: "#fde047" }, // B1G1
    { a: nodes[0].pos, b: nodes[3].pos, col: "#fde047" }, // B1G2
    { a: nodes[1].pos, b: nodes[2].pos, col: "#fde047" }, // B2G1
    { a: nodes[1].pos, b: nodes[3].pos, col: "#fde047" }, // B2G2
  ];

  return (
    <group>
      <FacePlate
        text="PS 5.2 Q4: Committee of 2 (B1,B2,G1,G2) ⇒ 6 Pairs"
        position={[0, 2.52, 0]}
        size={[4.4, 0.38]}
        bgColor="#1e1b4b"
        borderColor="#f472b6"
        fontPx={44}
      />
      <RoundedBox args={[4.4, 0.12, 1.8]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" />
      </RoundedBox>

      {chords.map((ch, idx) => (
        <Line key={idx} points={[ch.a, ch.b]} color={ch.col} lineWidth={3} />
      ))}

      {nodes.map((nd) => (
        <group key={nd.id} position={nd.pos}>
          <mesh>
            <sphereGeometry args={[0.24, 20, 20]} />
            <meshStandardMaterial color={nd.col} emissive={nd.col} emissiveIntensity={0.35} />
          </mesh>
          <FacePlate
            text={nd.id}
            position={[0, 0.42, 0]}
            size={[0.62, 0.28]}
            bgColor="#0f172a"
            borderColor={nd.col}
            fontPx={48}
          />
        </group>
      ))}

      <FacePlate
        text="(a) B1B2 (1)  |  (b) G1G2 (1)  |  (c) Mixed (4)"
        position={[0, 0.18, 0.65]}
        size={[3.9, 0.32]}
        bgColor="#0f172a"
        borderColor="#fde047"
        fontPx={40}
      />
    </group>
  );
}

function ProbSampleSpaceInner({
  mode,
  diceGridMode,
  treePreset,
  spinnerIdx,
  sceneSubMode,
  controlsRef,
}: ProbSampleSpaceStageProps & {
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
  }, [diceGridMode, treePreset, spinnerIdx, sceneSubMode, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "dice-grid" && <DiceGridView diceGridMode={diceGridMode} />}
      {mode === "coin-tree" && <CoinTreeView treePreset={treePreset} />}
      {mode === "colour-spinner" && (
        <ColourSpinnerView spinnerIdx={spinnerIdx} />
      )}
      {mode === "calendar-committee" && (
        <CalendarCommitteeView sceneSubMode={sceneSubMode} />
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

export function ProbSampleSpaceStage(props: ProbSampleSpaceStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "dice-grid"
      ? props.diceGridMode === 3
        ? "Coin + Die (n=12)"
        : "2 Dice 6×6 Grid (n=36)"
      : props.mode === "coin-tree"
        ? props.treePreset === 3
          ? "{2,3,5} 2-Digit (n=6)"
          : `${[1, 2, 3][props.treePreset] ?? 2} Coin Tree`
        : props.mode === "colour-spinner"
          ? "6-Colour Disc (n=6)"
          : props.sceneSubMode === 0
            ? "March 2019 Calendar"
            : "Road Safety 2B+2G (6)";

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
        <ProbSampleSpaceInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
