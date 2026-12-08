"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { ProbM1Mode } from "@/data/chapters/probability";

export interface ProbExperimentStageProps {
  mode: ProbM1Mode;
  chitCount: number;    // 10..40 classroom plant chits
  pickPos: number;      // 0 = Aruna (1st), 1 = Middle, 2 = Zarina (Last)
  expType: number;      // 0 = 1 Coin, 1 = 2 Coins, 2 = 1 Die
  biasedMode: boolean;  // false = Fair (unbiased), true = Biased die
  dieFace: number;      // 1..6 active upper face
  cardFilter: number;   // 0 = All 52, 1 = Red 26, 2 = Black 26, 3 = Face 12, 4 = Aces 4
  ps51Item: number;     // 0 = Sites(8), 1 = Week(7), 2 = Cards(52), 3 = 10..20(11), 4 = Let's Think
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
  rotation = [0, 0, 0],
  bgColor = "#0f172a",
  borderColor = "#e2e8f0",
  size = [0.95, 0.22],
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

// Mode 1: p.113 & p.125 Classroom Plant-Chits Box (Aruna 1st vs Zarina Last)
function ChitBoxView({
  chitCount,
  pickPos,
}: {
  chitCount: number;
  pickPos: number;
}) {
  const visibleChits = Math.min(20, chitCount);
  const pct = ((1 / chitCount) * 100).toFixed(1);
  const students = [
    { idx: 0, name: `1st: Aruna (1/${chitCount})`, x: -1.6 },
    { idx: 1, name: `Mid: #${Math.round(chitCount / 2)} (1/${chitCount})`, x: 0.0 },
    { idx: 2, name: `Last: Zarina (1/${chitCount})`, x: 1.6 },
  ];

  return (
    <group>
      <FacePlate
        text={`Chits Box (N=${chitCount}) ⇒ 1/${chitCount} (${pct}%) Equal!`}
        position={[0, 2.75, 0]}
        size={[4.4, 0.42]}
        bgColor="#1e1b4b"
        borderColor="#a78bfa"
        fontPx={46}
      />

      {/* Classroom Table Plinth */}
      <RoundedBox args={[4.8, 0.12, 2.6]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </RoundedBox>

      {/* Wooden Chits Box */}
      <group position={[0, 0.36, -0.35]}>
        <RoundedBox args={[2.3, 0.65, 1.35]} radius={0.06}>
          <meshStandardMaterial color="#78350f" roughness={0.5} />
        </RoundedBox>
        <RoundedBox args={[2.1, 0.56, 1.15]} radius={0.04} position={[0, 0.08, 0]}>
          <meshStandardMaterial color="#451a03" roughness={0.7} />
        </RoundedBox>

        {/* Folded Plant Chits inside */}
        {Array.from({ length: visibleChits }).map((_, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = -0.72 + col * 0.36;
          const z = -0.36 + row * 0.24;
          const isBasil = i === (pickPos === 0 ? 0 : pickPos === 1 ? 9 : visibleChits - 1);
          return (
            <RoundedBox
              key={i}
              args={[0.26, 0.22, 0.16]}
              radius={0.03}
              position={[x, isBasil ? 0.52 : 0.28 + (i % 2) * 0.05, z]}
              rotation={[0.1, (i * 0.3) % 0.8, 0]}
            >
              <meshStandardMaterial
                color={isBasil ? "#10b981" : "#f8fafc"}
                emissive={isBasil ? "#059669" : "#000000"}
                emissiveIntensity={isBasil ? 0.45 : 0}
              />
            </RoundedBox>
          );
        })}

        <FacePlate
          text="Basil Chit (तुळस)"
          position={[0, 0.96, 0]}
          size={[1.65, 0.32]}
          bgColor="#065f46"
          borderColor="#34d399"
          fontPx={44}
        />
      </group>

      {/* 3 Student Pick Positions: Aruna (1st), Middle, Zarina (Last) */}
      {students.map((st) => {
        const active = st.idx === pickPos;
        const barH = 0.68;
        return (
          <group key={st.idx} position={[st.x, 0, 0.82]}>
            <RoundedBox
              args={[1.25, barH, 0.62]}
              radius={0.06}
              position={[0, barH / 2, 0]}
            >
              <meshStandardMaterial
                color={active ? "#7c3aed" : "#334155"}
                emissive={active ? "#6d28d9" : "#000000"}
                emissiveIntensity={active ? 0.4 : 0}
              />
            </RoundedBox>
            <FacePlate
              text={st.name}
              position={[0, barH + 0.24, 0.1]}
              size={[1.48, 0.34]}
              bgColor={active ? "#3b0764" : "#0f172a"}
              borderColor={active ? "#fde047" : "#94a3b8"}
              fontPx={42}
            />
          </group>
        );
      })}
    </group>
  );
}

// Helper: Pip layout on a 6-face die face (+Y top face & +Z front)
const PIP_COORDS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-0.28, 0.28], [0.28, -0.28]],
  3: [[-0.28, 0.28], [0, 0], [0.28, -0.28]],
  4: [[-0.28, 0.28], [0.28, 0.28], [-0.28, -0.28], [0.28, -0.28]],
  5: [[-0.28, 0.28], [0.28, 0.28], [0, 0], [-0.28, -0.28], [0.28, -0.28]],
  6: [
    [-0.28, 0.3], [0.28, 0.3],
    [-0.28, 0], [0.28, 0],
    [-0.28, -0.3], [0.28, -0.3],
  ],
};

// Mode 2: pp.114-116 Coin Tosses & Fair vs Biased Die
function CoinDieView({
  expType,
  biasedMode,
  dieFace,
}: {
  expType: number;
  biasedMode: boolean;
  dieFace: number;
}) {
  if (expType === 0) {
    // Single Coin: H vs T
    return (
      <group>
        <FacePlate
          text="Activity 1: 1 Coin Toss ⇒ Outcomes {H, T}"
          position={[0, 2.54, 0]}
          size={[4.4, 0.4]}
          bgColor="#1e1b4b"
          borderColor="#a78bfa"
          fontPx={46}
        />
        <RoundedBox args={[4.4, 0.12, 2.2]} radius={0.05} position={[0, -0.06, 0]}>
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </RoundedBox>

        {[
          { label: "Head (H / छाप) • 50%", short: "H", x: -1.1, col: "#eab308" },
          { label: "Tail (T / काटा) • 50%", short: "T", x: 1.1, col: "#38bdf8" },
        ].map((c) => (
          <group key={c.short} position={[c.x, 0.95, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.72, 0.72, 0.14, 32]} />
              <meshStandardMaterial color={c.col} metalness={0.45} roughness={0.3} />
            </mesh>
            <FacePlate
              text={c.short}
              position={[0, 0, 0.11]}
              size={[0.62, 0.62]}
              bgColor="#0f172a"
              borderColor="#fde047"
              fontPx={64}
            />
            <FacePlate
              text={c.label}
              position={[0, -0.78, 0.25]}
              size={[1.65, 0.27]}
              bgColor="#0f172a"
              borderColor={c.col}
              fontPx={34}
            />
          </group>
        ))}
      </group>
    );
  }

  if (expType === 1) {
    // Two Tosses: HH, HT, TH, TT (Activity 2)
    const pairs = [
      { txt: "HH", x: -1.65, col: "#7c3aed" },
      { txt: "HT", x: -0.55, col: "#2563eb" },
      { txt: "TH", x: 0.55, col: "#0d9488" },
      { txt: "TT", x: 1.65, col: "#059669" },
    ];
    return (
      <group>
        <FacePlate
          text="Activity 2: Coin Twice ⇒ {HH, HT, TH, TT}"
          position={[0, 2.54, 0]}
          size={[4.4, 0.4]}
          bgColor="#1e1b4b"
          borderColor="#38bdf8"
          fontPx={46}
        />
        <RoundedBox args={[4.8, 0.12, 2.2]} radius={0.05} position={[0, -0.06, 0]}>
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </RoundedBox>
        {pairs.map((p) => (
          <group key={p.txt} position={[p.x, 0, 0]}>
            <RoundedBox args={[0.82, 1.1, 0.62]} radius={0.06} position={[0, 0.55, 0]}>
              <meshStandardMaterial color={p.col} roughness={0.35} />
            </RoundedBox>
            <FacePlate
              text={p.txt}
              position={[0, 0.6, 0.34]}
              size={[0.64, 0.36]}
              bgColor="#0f172a"
              borderColor="#fde047"
              fontPx={44}
            />
            <FacePlate
              text="25% (1/4)"
              position={[0, 1.32, 0]}
              size={[0.85, 0.24]}
              bgColor="#0f172a"
              borderColor={p.col}
              fontPx={34}
            />
          </group>
        ))}
      </group>
    );
  }

  // Die View: Fair (Unbiased) vs Biased (p.115)
  const frontPips = PIP_COORDS[dieFace] ?? PIP_COORDS[1];
  const freqs = biasedMode
    ? [0.3, 0.25, 0.25, 0.3, 0.4, 1.8]
    : [0.82, 0.82, 0.82, 0.82, 0.82, 0.82];

  return (
    <group>
      <FacePlate
        text={
          biasedMode
            ? "Biased Die (असमतोल): Face 6 Skewed!"
            : `Fair Die (समतोल): Upper Face = ${dieFace} (1/6)`
        }
        position={[0, 2.75, 0]}
        size={[4.5, 0.42]}
        bgColor={biasedMode ? "#881337" : "#065f46"}
        borderColor={biasedMode ? "#fda4af" : "#34d399"}
        fontPx={44}
      />
      <RoundedBox args={[5.0, 0.12, 2.3]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </RoundedBox>

      {/* 3D Die Cube on the Left — active pips on UPPER (+Y) face! */}
      <group
        position={[-1.35, 0.72, 0]}
        rotation={[biasedMode ? 0.42 : 0.32, 0.28, biasedMode ? -0.22 : 0]}
      >
        <RoundedBox args={[1.12, 1.12, 1.12]} radius={0.12}>
          <meshStandardMaterial color="#f8fafc" roughness={0.25} />
        </RoundedBox>
        {/* Active upper-face pips on +Y */}
        {frontPips.map(([px, pz], i) => (
          <mesh key={`top-${i}`} position={[px, 0.57, -pz]}>
            <sphereGeometry args={[0.092, 16, 16]} />
            <meshStandardMaterial color={dieFace === 1 ? "#dc2626" : "#0f172a"} />
          </mesh>
        ))}
        {/* Adjacent +Z face pips (always 2 or 3 for realism) */}
        {(PIP_COORDS[dieFace === 2 ? 3 : 2] ?? PIP_COORDS[2]).map(([px, py], i) => (
          <mesh key={`front-${i}`} position={[px, py, 0.57]}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
        ))}
        {biasedMode && (
          <mesh position={[0.38, -0.38, 0.38]}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial color="#e11d48" emissive="#be123c" emissiveIntensity={0.5} />
          </mesh>
        )}
        <FacePlate
          text={biasedMode ? "Weighted Slug!" : `Upper: ${dieFace}`}
          position={[0, 0.92, 0]}
          size={[1.38, 0.32]}
          bgColor={biasedMode ? "#881337" : "#0f172a"}
          borderColor={biasedMode ? "#fda4af" : "#fde047"}
          fontPx={44}
        />
      </group>

      {/* 6 Frequency Bars on the Right */}
      {[1, 2, 3, 4, 5, 6].map((n, idx) => {
        const x = -0.15 + idx * 0.48;
        const h = freqs[idx];
        const isCurrent = n === dieFace;
        const col = biasedMode && n === 6 ? "#f43f5e" : isCurrent ? "#a78bfa" : "#334155";
        return (
          <group key={n} position={[x, 0, 0]}>
            <RoundedBox args={[0.36, h, 0.45]} radius={0.04} position={[0, h / 2, 0]}>
              <meshStandardMaterial
                color={col}
                emissive={isCurrent || (biasedMode && n === 6) ? col : "#000000"}
                emissiveIntensity={0.35}
              />
            </RoundedBox>
            <FacePlate
              text={`${n}`}
              position={[0, h + 0.2, 0]}
              size={[0.38, 0.28]}
              bgColor="#0f172a"
              borderColor={isCurrent ? "#fde047" : "#64748b"}
              fontPx={48}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 3: p.115 52-Playing-Cards Tree (26 Red + 26 Black, 12 Face Cards)
const CARD_SUITS = [
  { key: "heart", title: "♥ Heart (13)", x: -1.65, color: "#e11d48", isRed: true },
  { key: "diamond", title: "♦ Diamond (13)", x: -0.55, color: "#f43f5e", isRed: true },
  { key: "club", title: "♣ Club (13)", x: 0.55, color: "#38bdf8", isRed: false },
  { key: "spade", title: "♠ Spade (13)", x: 1.65, color: "#a78bfa", isRed: false },
];

function Cards52View({ cardFilter }: { cardFilter: number }) {
  const banner = [
    "52 Cards = 26 Red + 26 Black (4 Suits × 13)",
    "26 Red = 13 Heart (♥) + 13 Diamond (♦)",
    "26 Black = 13 Club (♣) + 13 Spade (♠)",
    "12 Face Cards = 4 King + 4 Queen + 4 Jack",
    "4 Aces (एक्का) = 1 per Suit (NOT Face)",
  ][cardFilter] ?? "52 Cards Breakdown";

  return (
    <group>
      <FacePlate
        text={banner}
        position={[0, 2.75, 0]}
        size={[4.5, 0.42]}
        bgColor="#0f172a"
        borderColor="#c084fc"
        fontPx={45}
      />
      <RoundedBox args={[4.85, 0.12, 2.3]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </RoundedBox>

      {CARD_SUITS.map((suit) => {
        const suitMatches =
          cardFilter === 0 ||
          (cardFilter === 1 && suit.isRed) ||
          (cardFilter === 2 && !suit.isRed) ||
          cardFilter === 3 ||
          cardFilter === 4;

        const faceLit = cardFilter === 0 || (cardFilter === 1 && suit.isRed) || (cardFilter === 2 && !suit.isRed) || cardFilter === 3;
        const numLit = cardFilter === 0 || (cardFilter === 1 && suit.isRed) || (cardFilter === 2 && !suit.isRed);
        const aceLit = cardFilter === 0 || (cardFilter === 1 && suit.isRed) || (cardFilter === 2 && !suit.isRed) || cardFilter === 4;

        return (
          <group key={suit.key} position={[suit.x, 0, 0]}>
            {/* Suit Plinth */}
            <RoundedBox args={[0.9, 0.24, 1.45]} radius={0.04} position={[0, 0.12, 0]}>
              <meshStandardMaterial
                color={suitMatches ? "#0f172a" : "#1e293b"}
              />
            </RoundedBox>

            {/* 9 Number Cards (2..10) */}
            <RoundedBox
              args={[0.72, 0.65, 0.36]}
              radius={0.04}
              position={[0, numLit ? 0.56 : 0.44, -0.4]}
            >
              <meshStandardMaterial
                color={numLit ? suit.color : "#334155"}
                opacity={numLit ? 1 : 0.45}
                transparent
              />
            </RoundedBox>

            {/* 3 Face Cards (K, Q, J) */}
            <RoundedBox
              args={[0.72, 0.78, 0.34]}
              radius={0.04}
              position={[0, cardFilter === 3 ? 1.25 : 0.65, 0.08]}
            >
              <meshStandardMaterial
                color={faceLit ? "#eab308" : "#334155"}
                emissive={cardFilter === 3 ? "#ca8a04" : "#000000"}
                emissiveIntensity={cardFilter === 3 ? 0.45 : 0}
                opacity={faceLit ? 1 : 0.45}
                transparent
              />
            </RoundedBox>

            {/* 1 Ace Card */}
            <RoundedBox
              args={[0.72, 0.44, 0.28]}
              radius={0.04}
              position={[0, cardFilter === 4 ? 1.2 : 0.46, 0.54]}
            >
              <meshStandardMaterial
                color={aceLit ? "#34d399" : "#334155"}
                emissive={cardFilter === 4 ? "#059669" : "#000000"}
                emissiveIntensity={cardFilter === 4 ? 0.45 : 0}
                opacity={aceLit ? 1 : 0.45}
                transparent
              />
            </RoundedBox>

            <FacePlate
              text={suit.title}
              position={[0, 1.92, 0]}
              size={[1.04, 0.32]}
              bgColor="#0f172a"
              borderColor={suit.color}
              fontPx={42}
            />
            <FacePlate
              text={
                cardFilter === 3
                  ? "K, Q, J (3)"
                  : cardFilter === 4
                    ? "Ace (1)"
                    : "9# + 3F + A"
              }
              position={[0, 0.16, 0.88]}
              size={[0.98, 0.28]}
              bgColor="#0f172a"
              borderColor="#fde047"
              fontPx={40}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 4: p.116 PS 5.1 Q1(1-4) + Let's Think Comparison
function Ps51CompareView({ ps51Item }: { ps51Item: number }) {
  if (ps51Item === 4) {
    // Let's Think: Die 1 (1/6) vs Coin Head (1/2)
    return (
      <group>
        <FacePlate
          text="Let's Think: Coin Head (1/2) > Die '1' (1/6)"
          position={[0, 2.75, 0]}
          size={[4.4, 0.42]}
          bgColor="#065f46"
          borderColor="#34d399"
          fontPx={46}
        />
        <RoundedBox args={[4.4, 0.12, 2.2]} radius={0.05} position={[0, -0.06, 0]}>
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </RoundedBox>

        <group position={[-1.1, 0, 0]}>
          <RoundedBox args={[0.9, 0.65, 0.8]} radius={0.06} position={[0, 0.325, 0]}>
            <meshStandardMaterial color="#f43f5e" />
          </RoundedBox>
          <FacePlate
            text="Die '1': 1/6 (16.7%)"
            position={[0, 0.98, 0]}
            size={[1.7, 0.34]}
            bgColor="#881337"
            borderColor="#fda4af"
            fontPx={44}
          />
        </group>

        <group position={[1.1, 0, 0]}>
          <RoundedBox args={[0.9, 1.95, 0.8]} radius={0.06} position={[0, 0.975, 0]}>
            <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.35} />
          </RoundedBox>
          <FacePlate
            text="Coin 'H': 1/2 (50%) ✓"
            position={[0, 2.25, 0]}
            size={[1.8, 0.34]}
            bgColor="#065f46"
            borderColor="#fde047"
            fontPx={44}
          />
        </group>
      </group>
    );
  }

  const bars = [
    { idx: 0, label: "Sites (8)", count: 8, h: 0.72, col: "#7c3aed" },
    { idx: 1, label: "Week (7)", count: 7, h: 0.64, col: "#2563eb" },
    { idx: 3, label: "10..20", count: 11, h: 0.96, col: "#10b981" },
    { idx: 2, label: "52 Deck", count: 52, h: 1.92, col: "#eab308" },
  ];

  const banners = [
    "PS 5.1 Q1(1): Ajintha..Anandavan ⇒ 8 Sites",
    "PS 5.1 Q1(2): Random Day of Week ⇒ 7",
    "PS 5.1 Q1(3): Card from Pack ⇒ 52",
    "PS 5.1 Q1(4): Cards 10..20 ⇒ 20−10+1 = 11!",
  ];

  return (
    <group>
      <FacePlate
        text={banners[ps51Item] ?? banners[0]}
        position={[0, 2.75, 0]}
        size={[4.45, 0.42]}
        bgColor="#1e1b4b"
        borderColor="#a78bfa"
        fontPx={46}
      />
      <RoundedBox args={[4.85, 0.12, 2.2]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </RoundedBox>

      {bars.map((b, i) => {
        const x = -1.65 + i * 1.1;
        const lit = b.idx === ps51Item;
        return (
          <group key={b.idx} position={[x, 0, 0]}>
            <RoundedBox args={[0.74, b.h, 0.74]} radius={0.06} position={[0, b.h / 2, 0]}>
              <meshStandardMaterial
                color={lit ? b.col : "#334155"}
                emissive={lit ? b.col : "#000000"}
                emissiveIntensity={lit ? 0.35 : 0}
              />
            </RoundedBox>
            <FacePlate
              text={`${b.count}`}
              position={[0, b.h + 0.24, 0]}
              size={[0.68, 0.32]}
              bgColor="#0f172a"
              borderColor={lit ? "#fde047" : "#64748b"}
              fontPx={50}
            />
            <FacePlate
              text={b.label}
              position={[0, 0.2, 0.6]}
              size={[1.0, 0.3]}
              bgColor="#0f172a"
              borderColor={lit ? b.col : "#475569"}
              fontPx={40}
            />
          </group>
        );
      })}
    </group>
  );
}

function ProbExperimentInner({
  mode,
  chitCount,
  pickPos,
  expType,
  biasedMode,
  dieFace,
  cardFilter,
  ps51Item,
  controlsRef,
}: ProbExperimentStageProps & {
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
    controls.object.position.set(0.1 * pf, 0.9 + 1.15 * pf, 7.8 * pf);
    controls.target.set(0, 0.9, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate, gl]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [chitCount, pickPos, expType, biasedMode, dieFace, cardFilter, ps51Item, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "chit-box" && (
        <ChitBoxView chitCount={chitCount} pickPos={pickPos} />
      )}
      {mode === "coin-die" && (
        <CoinDieView
          expType={expType}
          biasedMode={biasedMode}
          dieFace={dieFace}
        />
      )}
      {mode === "cards-52" && <Cards52View cardFilter={cardFilter} />}
      {mode === "ps51-compare" && <Ps51CompareView ps51Item={ps51Item} />}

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

export function ProbExperimentStage(props: ProbExperimentStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "chit-box"
      ? `Chit Box (1/${props.chitCount} Equal)`
      : props.mode === "coin-die"
        ? props.expType === 2
          ? props.biasedMode
            ? "Biased Die (असमतोल)"
            : `Fair Die (Face ${props.dieFace})`
          : props.expType === 1
            ? "2 Coin Tosses (4)"
            : "1 Coin Toss {H, T}"
        : props.mode === "cards-52"
          ? "52 Playing Cards Tree"
          : "PS 5.1 Possibility Lab";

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
        camera={{ position: [0.1, 2.05, 7.8], fov: 42 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ProbExperimentInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
