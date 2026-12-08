"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { ProbM3Mode } from "@/data/chapters/probability-m3";

export interface ProbEventsStageProps {
  mode: ProbM3Mode;
  subsetPreset: number;     // 0=3Coins A(>=2H,4), 1=3Coins B(NoH,1), 2=3Coins C(2nd H,4), 3=Coin+Die A(H&Odd,3), 4=Coin+Die B(Even,6), 5={0..5} 2-Digit >50 (4 of 25)
  diceEventPreset: number;  // 0=PrimeSum(15), 1=Mult5(7), 2=Sum25(0), 3=d1<d2(15), 4=Mult6(6), 5=Sum>=10(6), 6=Doublets(6)
  commEventPreset: number;  // 0=A >=1W(7), 1=B 1M+1W(6), 2=C MenOnly(3), 3=D <=1G(9)
  eventTypePreset: number;  // 0=Certain, 1=Impossible, 2=Simple, 3=Complement, 4=MutuallyExcl, 5=Exhaustive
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

// Mode 1: Event A ⊆ S Subset Plinth (3 Coins & Coin+Die)
const THREE_COINS = ["HHH", "HHT", "HTH", "THH", "HTT", "THT", "TTH", "TTT"];
const COIN_DIE = [
  "H1", "H2", "H3", "H4", "H5", "H6",
  "T1", "T2", "T3", "T4", "T5", "T6",
];

const DIGITS_25 = [
  "10", "12", "13", "14", "15",
  "20", "21", "23", "24", "25",
  "30", "31", "32", "34", "35",
  "40", "41", "42", "43", "45",
  "50", "51", "52", "53", "54",
];

function SubsetTrayView({ subsetPreset }: { subsetPreset: number }) {
  if (subsetPreset === 5) {
    // PS 5.3 Q1(4): 25 2-digit numbers from {0..5} without repetition -> > 50 = {51,52,53,54}
    return (
      <group>
        <FacePlate
          text="5.3 Q1(4) C: > 50 from {0..5} ⇒ {51,52,53,54} (4 of 25)"
          position={[0, 2.48, 0]}
          size={[4.35, 0.36]}
          bgColor="#065f46"
          borderColor="#34d399"
          fontPx={41}
        />
        <RoundedBox args={[4.4, 0.14, 3.2]} radius={0.05} position={[0, -0.07, 0]}>
          <meshStandardMaterial color="#0f172a" />
        </RoundedBox>
        <group rotation={[0.32, 0, 0]} position={[0, 0.44, 0.08]}>
          {DIGITS_25.map((numStr, idx) => {
            const row = Math.floor(idx / 5);
            const col = idx % 5;
            const x = -1.36 + col * 0.68;
            const z = -1.04 + row * 0.52;
            const gt50 = Number(numStr) > 50;
            const h = gt50 ? 0.72 : 0.22;
            return (
              <group key={numStr} position={[x, 0, z]}>
                <RoundedBox args={[0.52, h, 0.4]} radius={0.04} position={[0, h / 2, 0]}>
                  <meshStandardMaterial
                    color={gt50 ? "#10b981" : "#334155"}
                    emissive={gt50 ? "#059669" : "#000000"}
                    emissiveIntensity={gt50 ? 0.45 : 0}
                  />
                </RoundedBox>
                {(gt50 || idx % 5 === 0) && (
                  <FacePlate
                    text={numStr}
                    position={[0, h + 0.16, 0]}
                    size={[0.42, 0.22]}
                    bgColor={gt50 ? "#064e3b" : "#1e293b"}
                    borderColor={gt50 ? "#fde047" : "#475569"}
                    fontPx={44}
                  />
                )}
              </group>
            );
          })}
        </group>
      </group>
    );
  }

  const isCoinDie = subsetPreset >= 3;
  const items = isCoinDie ? COIN_DIE : THREE_COINS;

  const isInEvent = (item: string) => {
    if (subsetPreset === 0) return item.split("").filter((c) => c === "H").length >= 2;
    if (subsetPreset === 1) return item === "TTT";
    if (subsetPreset === 2) return item[1] === "H";
    if (subsetPreset === 3) return item[0] === "H" && ["1", "3", "5"].includes(item[1]);
    return ["2", "4", "6"].includes(item[1]);
  };

  const banner = [
    "5.3 Q1(3) A: ≥ 2 Heads ⇒ 4 of 8 Lifted (A ⊆ S)",
    "5.3 Q1(3) B: No Head {TTT} ⇒ Simple Event n=1",
    "5.3 Q1(3) C: Head on 2nd Coin ⇒ n(C) = 4",
    "5.3 Q1(6) A: H & Odd {H1,H3,H5} ⇒ n(A) = 3 of 12",
    "5.3 Q1(6) B: H/T & Even ⇒ n(B) = 6 of 12",
  ][subsetPreset] ?? "Event Subset A ⊆ S";

  return (
    <group>
      <FacePlate
        text={banner}
        position={[0, 2.34, 0]}
        size={[4.3, 0.36]}
        bgColor="#065f46"
        borderColor="#34d399"
        fontPx={42}
      />

      {/* Base Sample Space Tray S */}
      <RoundedBox args={[4.7, 0.14, 2.4]} radius={0.05} position={[0, -0.07, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>

      {items.map((item, idx) => {
        const lit = isInEvent(item);
        const cols = isCoinDie ? 6 : 4;
        const row = Math.floor(idx / cols);
        const col = idx % cols;
        const x = isCoinDie ? -1.68 + col * 0.67 : -1.35 + col * 0.9;
        const z = row === 0 ? -0.48 : 0.48;
        const yLift = lit ? 0.52 : 0.0;
        const h = lit ? 0.62 : 0.32;
        return (
          <group key={item} position={[x, yLift, z]}>
            <RoundedBox args={[isCoinDie ? 0.52 : 0.68, h, 0.52]} radius={0.05} position={[0, h / 2, 0]}>
              <meshStandardMaterial
                color={lit ? "#10b981" : "#334155"}
                emissive={lit ? "#059669" : "#000000"}
                emissiveIntensity={lit ? 0.4 : 0}
              />
            </RoundedBox>
            <FacePlate
              text={item}
              position={[0, h + 0.18, 0.08]}
              size={[isCoinDie ? 0.48 : 0.62, 0.25]}
              bgColor={lit ? "#064e3b" : "#1e293b"}
              borderColor={lit ? "#fde047" : "#64748b"}
              fontPx={isCoinDie ? 42 : 46}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 2: 6x6 Two-Dice Events Filter (Solved Ex. 4 & PS 5.3 Q1(2))
const PRIMES = new Set([2, 3, 5, 7, 11]);

function DiceEventsView({ diceEventPreset }: { diceEventPreset: number }) {
  const matchCell = (r: number, c: number) => {
    const sum = r + c;
    if (diceEventPreset === 0) return PRIMES.has(sum);
    if (diceEventPreset === 1) return sum % 5 === 0;
    if (diceEventPreset === 2) return sum === 25;
    if (diceEventPreset === 3) return r < c;
    if (diceEventPreset === 4) return sum % 6 === 0;
    if (diceEventPreset === 5) return sum >= 10;
    return r === c;
  };

  const banner = [
    "Ex.4(i): Sum is Prime (2,3,5,7,11) ⇒ n(E) = 15",
    "Ex.4(ii): Sum Multiple of 5 (5,10) ⇒ n(F) = 7",
    "Ex.4(iii): Sum = 25 ⇒ Impossible ∅, n(G) = 0!",
    "Ex.4(iv): 1st Die < 2nd Die ⇒ n(H) = 15",
    "5.3 Q1(2)A: Sum Multiple of 6 (6,12) ⇒ n(A) = 6",
    "5.3 Q1(2)B: Sum Min 10 (10,11,12) ⇒ n(B) = 6",
    "5.3 Q1(2)C: Same Digit (Doublets) ⇒ n(C) = 6",
  ][diceEventPreset] ?? "Two-Dice Events";

  return (
    <group>
      <FacePlate
        text={banner}
        position={[0, 2.5, 0]}
        size={[4.4, 0.38]}
        bgColor={diceEventPreset === 2 ? "#881337" : "#1e1b4b"}
        borderColor={diceEventPreset === 2 ? "#fda4af" : "#34d399"}
        fontPx={43}
      />
      <RoundedBox args={[4.4, 0.14, 3.6]} radius={0.06} position={[0, -0.07, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>

      <group rotation={[0.32, 0, 0]} position={[0, 0.45, 0.1]}>
        {[1, 2, 3, 4, 5, 6].map((r, ri) =>
          [1, 2, 3, 4, 5, 6].map((c, ci) => {
            const x = -1.5 + ci * 0.6;
            const z = -1.25 + ri * 0.5;
            const lit = matchCell(r, c);
            const h = lit ? 0.68 : 0.16;
            const col = lit ? "#10b981" : "#334155";
            return (
              <group key={`${r}-${c}`} position={[x, 0, z]}>
                <RoundedBox args={[0.48, h, 0.4]} radius={0.04} position={[0, h / 2, 0]}>
                  <meshStandardMaterial
                    color={col}
                    emissive={lit ? "#059669" : "#000000"}
                    emissiveIntensity={lit ? 0.4 : 0}
                  />
                </RoundedBox>
                {lit && (
                  <FacePlate
                    text={`${r},${c}`}
                    position={[0, h + 0.16, 0]}
                    size={[0.42, 0.22]}
                    bgColor="#064e3b"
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

// Mode 3: 3M + 2W / 3B + 2G Committee Network (n(S) = 10)
const COMM_NODES = [
  { id: "M1/B1", isWoman: false, pos: [-1.5, 1.68, 0] as [number, number, number], col: "#3b82f6" },
  { id: "M2/B2", isWoman: false, pos: [0.0, 1.82, 0] as [number, number, number], col: "#2563eb" },
  { id: "M3/B3", isWoman: false, pos: [1.5, 1.68, 0] as [number, number, number], col: "#1d4ed8" },
  { id: "W1/G1", isWoman: true, pos: [-0.95, 0.42, 0] as [number, number, number], col: "#ec4899" },
  { id: "W2/G2", isWoman: true, pos: [0.95, 0.42, 0] as [number, number, number], col: "#db2777" },
];

function CommitteeNetworkView({ commEventPreset }: { commEventPreset: number }) {
  const edges: { i: number; j: number; womenCount: number }[] = [];
  for (let i = 0; i < COMM_NODES.length; i++) {
    for (let j = i + 1; j < COMM_NODES.length; j++) {
      const wc = (COMM_NODES[i].isWoman ? 1 : 0) + (COMM_NODES[j].isWoman ? 1 : 0);
      edges.push({ i, j, womenCount: wc });
    }
  }

  const edgeMatches = (wc: number) => {
    if (commEventPreset === 0) return wc >= 1; // At least 1W/G (7)
    if (commEventPreset === 1) return wc === 1; // 1M & 1W (6)
    if (commEventPreset === 2) return wc === 0; // Men/Boys Only (3)
    return wc <= 1; // At most 1G (9)
  };

  const banner = [
    "Event A (≥ 1 Woman/Girl): 7 of 10 Lit",
    "Event B (1 Man + 1 Woman): 6 of 10 Lit",
    "Event C (Men/Boys Only): 3 of 10 Lit",
    "Event D (At Most 1 Girl ≤1): 9 of 10 Lit",
  ][commEventPreset] ?? "Committee Pairs (n=10)";

  return (
    <group>
      <FacePlate
        text={banner}
        position={[0, 2.5, 0]}
        size={[4.35, 0.38]}
        bgColor="#1e1b4b"
        borderColor="#f472b6"
        fontPx={44}
      />
      <RoundedBox args={[4.4, 0.12, 1.8]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" />
      </RoundedBox>

      {edges.map((e, idx) => {
        const lit = edgeMatches(e.womenCount);
        return (
          <Line
            key={idx}
            points={[COMM_NODES[e.i].pos, COMM_NODES[e.j].pos]}
            color={lit ? "#34d399" : "#334155"}
            lineWidth={lit ? 4 : 1.5}
          />
        );
      })}

      {COMM_NODES.map((nd) => (
        <group key={nd.id} position={nd.pos}>
          <mesh>
            <sphereGeometry args={[0.21, 18, 18]} />
            <meshStandardMaterial color={nd.col} emissive={nd.col} emissiveIntensity={0.35} />
          </mesh>
          <FacePlate
            text={nd.id}
            position={[0, nd.isWoman ? -0.34 : 0.36, 0]}
            size={[0.8, 0.25]}
            bgColor="#0f172a"
            borderColor={nd.col}
            fontPx={40}
          />
        </group>
      ))}
    </group>
  );
}

// Mode 4: p.118 "For More Information" — 6 Types of Events on 1 Die {1..6}
function EventTypesView({ eventTypePreset }: { eventTypePreset: number }) {
  const configs = [
    {
      banner: "(i) Certain Event: Die ∈ {1..6} ⇒ All 6 Match",
      colorA: "#10b981",
      litSet: [1, 2, 3, 4, 5, 6],
      altSet: [] as number[],
      tag: "A = S (Sure Event!)",
    },
    {
      banner: "(ii) Impossible Event: Die > 6 ⇒ ∅ (0 Match)",
      colorA: "#f43f5e",
      litSet: [] as number[],
      altSet: [] as number[],
      tag: "A = ∅ (0 Elements)",
    },
    {
      banner: "(iii) Simple Event: Getting {6} ⇒ Exactly 1 Point",
      colorA: "#eab308",
      litSet: [6],
      altSet: [] as number[],
      tag: "n(A) = 1 (Elementary)",
    },
    {
      banner: "(iv) Complement: Even {2,4,6} & A' = Odd {1,3,5}",
      colorA: "#3b82f6",
      litSet: [2, 4, 6],
      altSet: [1, 3, 5],
      tag: "A ∪ A' = S, A ∩ A' = ∅",
    },
    {
      banner: "(v) Mutually Exclusive: {1,2} & {5,6} No Overlap",
      colorA: "#a855f7",
      litSet: [1, 2],
      altSet: [5, 6],
      tag: "A ∩ B = ∅",
    },
    {
      banner: "(vi) Exhaustive: {1..4} ∪ {4..6} Covers S",
      colorA: "#14b8a6",
      litSet: [1, 2, 3],
      altSet: [5, 6],
      bothSet: [4],
      tag: "A ∪ B = S (4 in Both!)",
    },
  ];
  const cfg = configs[eventTypePreset] ?? configs[0];
  const bothSet = "bothSet" in cfg ? (cfg.bothSet as number[]) : [];

  return (
    <group>
      <FacePlate
        text={cfg.banner}
        position={[0, 2.5, 0]}
        size={[4.45, 0.38]}
        bgColor="#0f172a"
        borderColor={cfg.colorA}
        fontPx={42}
      />
      <RoundedBox args={[4.85, 0.12, 2.0]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" />
      </RoundedBox>

      {[1, 2, 3, 4, 5, 6].map((n, idx) => {
        const x = -1.65 + idx * 0.66;
        const inBoth = bothSet.includes(n);
        const inA = cfg.litSet.includes(n);
        const inB = cfg.altSet.includes(n);
        const h = inBoth || inA || inB ? 1.1 : 0.38;
        const col = inBoth ? "#fde047" : inA ? cfg.colorA : inB ? "#f97316" : "#334155";
        return (
          <group key={n} position={[x, 0, 0]}>
            <RoundedBox args={[0.5, h, 0.56]} radius={0.05} position={[0, h / 2, 0]}>
              <meshStandardMaterial
                color={col}
                emissive={inBoth || inA || inB ? col : "#000000"}
                emissiveIntensity={0.35}
              />
            </RoundedBox>
            <FacePlate
              text={`${n}`}
              position={[0, h + 0.22, 0]}
              size={[0.42, 0.28]}
              bgColor="#0f172a"
              borderColor={inBoth || inA ? "#fde047" : inB ? "#fb923c" : "#64748b"}
              fontPx={48}
            />
          </group>
        );
      })}

      <FacePlate
        text={cfg.tag}
        position={[0, 0.18, 0.72]}
        size={[2.6, 0.3]}
        bgColor="#0f172a"
        borderColor={cfg.colorA}
        fontPx={42}
      />
    </group>
  );
}

function ProbEventsInner({
  mode,
  subsetPreset,
  diceEventPreset,
  commEventPreset,
  eventTypePreset,
  controlsRef,
}: ProbEventsStageProps & {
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
  }, [subsetPreset, diceEventPreset, commEventPreset, eventTypePreset, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "subset-tray" && <SubsetTrayView subsetPreset={subsetPreset} />}
      {mode === "dice-events" && (
        <DiceEventsView diceEventPreset={diceEventPreset} />
      )}
      {mode === "committee-network" && (
        <CommitteeNetworkView commEventPreset={commEventPreset} />
      )}
      {mode === "event-types" && (
        <EventTypesView eventTypePreset={eventTypePreset} />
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

export function ProbEventsStage(props: ProbEventsStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "subset-tray"
      ? "Event Subset A ⊆ S"
      : props.mode === "dice-events"
        ? "Two-Dice Event Filter"
        : props.mode === "committee-network"
          ? "3M+2W Committee (10)"
          : "6 Event Types";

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
        <ProbEventsInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
