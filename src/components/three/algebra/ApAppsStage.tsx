"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg3M4Mode } from "@/data/chapters/arithmetic-m4";

export interface ApAppsStageProps {
  mode: Alg3M4Mode;
  spiralK: number;    // 1..13 semicircles (143 cm at k=13)
  venueType: "auditorium" | "trees";
  venueRows: number;  // 1..27 auditorium or 1..25 trees
  loanView: "loan" | "kargil";
  loanStep: number;   // 1..20 months or 1..6 days
  crossN: number;     // 10..20 crossing slider for PS3 Q5 (hits at 16)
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
  fontPx = 38,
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

// Mode 1: 13-Semicircle Alternating-Center (A & B) Spiral Track (p.76 Ex.4)
function SpiralSemicirclesView({ spiralK }: { spiralK: number }) {
  const scale = 0.235; // lowered & scaled cleanly so k=13 clears banner at y=2.82
  const yAxis = 0.8;
  const arcs = useMemo(() => {
    const out: { pts: [number, number, number][]; color: string }[] = [];
    const palette = ["#38bdf8", "#34d399", "#fbbf24", "#f472b6"];
    for (let k = 1; k <= spiralK; k++) {
      const r = 0.5 * k * scale;
      const isOdd = k % 2 === 1;
      const cx = isOdd ? 0 : 0.5 * scale;
      const pts: [number, number, number][] = [];
      const segs = 28;
      for (let s = 0; s <= segs; s++) {
        const theta = isOdd
          ? (s / segs) * Math.PI
          : Math.PI + (s / segs) * Math.PI;
        pts.push([cx + r * Math.cos(theta), yAxis + r * Math.sin(theta), 0]);
      }
      out.push({ pts, color: palette[(k - 1) % palette.length] });
    }
    return out;
  }, [spiralK]);

  // Exact sum of lengths in cm (pi = 22/7 for k=13 -> 143 cm)
  const totalCoeff = (spiralK * (spiralK + 1)) / 4; // coefficient of pi
  const totalCm = Math.round(((totalCoeff * 22) / 7) * 10) / 10;

  return (
    <group>
      <Line
        points={[
          [-3.2, yAxis, 0],
          [3.2, yAxis, 0],
        ]}
        color="#475569"
        lineWidth={2}
      />
      <mesh position={[0, yAxis, 0]}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshStandardMaterial color="#fde047" />
      </mesh>
      <FacePlate
        text="A"
        position={[-0.14, yAxis - 0.16, 0.1]}
        size={[0.22, 0.14]}
        bgColor="#78350f"
        borderColor="#fde047"
        fontPx={34}
      />
      <mesh position={[0.5 * scale, yAxis, 0]}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshStandardMaterial color="#38bdf8" />
      </mesh>
      <FacePlate
        text="B"
        position={[0.5 * scale + 0.14, yAxis - 0.16, 0.1]}
        size={[0.22, 0.14]}
        bgColor="#0369a1"
        borderColor="#7dd3fc"
        fontPx={34}
      />
      <FacePlate
        text={`Semicircles k=${spiralK}/13 | Total = ${totalCm} cm${
          spiralK === 13 ? " (143 cm ✓)" : ""
        }`}
        position={[0, 2.82, 0]}
        size={[5.1, 0.25]}
        bgColor={spiralK === 13 ? "#065f46" : "#0369a1"}
        borderColor={spiralK === 13 ? "#6ee7b7" : "#7dd3fc"}
        fontPx={34}
      />
      {arcs.map((a, idx) => (
        <Line key={idx} points={a.pts} color={a.color} lineWidth={3.5} />
      ))}
    </group>
  );
}

// Mode 2: Sloped 27-Row Auditorium OR 25-Row Triangular Tree Plantation (with discrete pine trees)
function AuditoriumTreesView({
  venueType,
  venueRows,
}: {
  venueType: "auditorium" | "trees";
  venueRows: number;
}) {
  const maxR = venueType === "auditorium" ? 27 : 25;
  const clamped = Math.min(maxR, venueRows);
  const displayStep = 3; // sample tiers cleanly in 3D so all stay sharp
  const rowsToShow = useMemo(() => {
    const arr: number[] = [];
    for (let r = 1; r <= clamped; r += displayStep) arr.push(r);
    if (arr[arr.length - 1] !== clamped) arr.push(clamped);
    return arr;
  }, [clamped]);

  const seatsAtR =
    venueType === "auditorium" ? 20 + (clamped - 1) * 2 : clamped;
  const sumAll =
    venueType === "auditorium"
      ? (clamped / 2) * (40 + (clamped - 1) * 2)
      : (clamped * (clamped + 1)) / 2;

  return (
    <group>
      <RoundedBox args={[7.2, 0.12, 3.6]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={
          venueType === "auditorium"
            ? `Row ${clamped}/27: ${seatsAtR} seats | Total S(${clamped}) = ${sumAll}`
            : `Row ${clamped}/25: ${clamped} trees | Total S(${clamped}) = ${sumAll}`
        }
        position={[0, 2.7, 0]}
        size={[5.1, 0.25]}
        bgColor="#065f46"
        borderColor="#6ee7b7"
        fontPx={34}
      />

      {rowsToShow.map((r, idx) => {
        const z = 1.2 - (r / maxR) * 2.4;
        const y = (r / maxR) * 1.45;
        const widthRatio =
          venueType === "auditorium"
            ? (20 + (r - 1) * 2) / 72
            : r / 25;
        const w = Math.max(0.45, widthRatio * 5.6);
        const isLast = idx === rowsToShow.length - 1;

        if (venueType === "trees") {
          const treeSlots = Math.max(1, Math.min(13, Math.round((r / 25) * 13)));
          const spread = Math.max(0.32, (r / 25) * 5.2);
          return (
            <group key={r} position={[0, y, z]}>
              <RoundedBox args={[spread + 0.35, 0.06, 0.2]} radius={0.02} position={[0, 0.03, 0]}>
                <meshStandardMaterial color="#3f2e21" />
              </RoundedBox>
              {Array.from({ length: treeSlots }, (_, ti) => {
                const tx =
                  treeSlots === 1
                    ? 0
                    : -spread / 2 + (ti / (treeSlots - 1)) * spread;
                return (
                  <group key={ti} position={[tx, 0.06, 0]}>
                    <mesh position={[0, 0.07, 0]}>
                      <cylinderGeometry args={[0.024, 0.032, 0.14, 8]} />
                      <meshStandardMaterial color="#78350f" />
                    </mesh>
                    <mesh position={[0, 0.23, 0]}>
                      <coneGeometry args={[0.11, 0.28, 7]} />
                      <meshStandardMaterial
                        color={isLast ? "#fbbf24" : "#10b981"}
                        emissive={isLast ? "#b45309" : "#047857"}
                        emissiveIntensity={isLast ? 0.35 : 0.18}
                      />
                    </mesh>
                  </group>
                );
              })}
            </group>
          );
        }

        return (
          <RoundedBox
            key={r}
            args={[w, 0.14, 0.22]}
            radius={0.03}
            position={[0, y + 0.08, z]}
          >
            <meshStandardMaterial
              color={isLast ? "#fbbf24" : "#0ea5e9"}
            />
          </RoundedBox>
        );
      })}
    </group>
  );
}

// Mode 3: Ajay Loan Declining EMI OR Kargil Thermometer Scale
function LoanKargilView({
  loanView,
  loanStep,
}: {
  loanView: "loan" | "kargil";
  loanStep: number;
}) {
  if (loanView === "kargil") {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const temps = [-20, -25, -30, -35, -40, -45];
    const activeD = Math.min(6, loanStep);
    return (
      <group>
        <mesh position={[0, 1.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.0, 2.0]} />
          <meshStandardMaterial color="#1e293b" transparent opacity={0.55} />
        </mesh>
        <FacePlate
          text={`Kargil ${days[activeD - 1]}: ${temps[activeD - 1]}°C (d = −5°C)`}
          position={[0, 2.55, 0]}
          size={[4.5, 0.25]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          fontPx={34}
        />
        {temps.map((temp, i) => {
          const x = -2.5 + i * 1.0;
          const h = (Math.abs(temp) / 45) * 1.7;
          const isCurrent = i + 1 === activeD;
          return (
            <group key={days[i]} position={[x, 1.8, 0]}>
              <RoundedBox args={[0.56, h, 0.56]} radius={0.05} position={[0, -h / 2, 0]}>
                <meshStandardMaterial
                  color={isCurrent ? "#fbbf24" : i === 2 ? "#a855f7" : "#38bdf8"}
                />
              </RoundedBox>
              <FacePlate
                text={`${days[i]} ${temp}°`}
                position={[0, -h - 0.22, 0]}
                size={[0.88, 0.18]}
                bgColor="#0f172a"
                borderColor={isCurrent ? "#fde047" : "#7dd3fc"}
                fontPx={34}
              />
            </group>
          );
        })}
      </group>
    );
  }

  // Loan repayment: Ajay Sharma 30,500 descending -1500 to n=20
  const m = Math.min(20, Math.max(1, loanStep));
  const cumulative = (m / 2) * (61000 + (m - 1) * -1500);
  const paidThisMonth = 30500 + (m - 1) * -1500;
  const visible = [1, 5, 10, 15, m]
    .filter((v, idx, a) => a.indexOf(v) === idx)
    .sort((a, b) => a - b);
  const spacing = 1.15;
  const startX = -((visible.length - 1) * spacing) / 2;

  return (
    <group>
      <RoundedBox args={[7.2, 0.12, 2.2]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`Month ${m}/20: Paid ₹${paidThisMonth.toLocaleString("en-IN")} | Total = ₹${cumulative.toLocaleString("en-IN")}`}
        position={[0, 2.58, 0]}
        size={[5.4, 0.25]}
        bgColor={cumulative === 325000 ? "#065f46" : "#92400e"}
        borderColor={cumulative === 325000 ? "#6ee7b7" : "#fde047"}
        fontPx={32}
      />
      {visible.map((mo, idx) => {
        const pay = 30500 - (mo - 1) * 1500;
        const h = Math.max(0.18, (pay / 30500) * 1.9);
        const x = startX + idx * spacing;
        const isCurrent = mo === m;
        return (
          <group key={mo} position={[x, 0, 0]}>
            <RoundedBox args={[0.62, h, 0.62]} radius={0.05} position={[0, h / 2, 0]}>
              <meshStandardMaterial
                color={isCurrent ? "#10b981" : "#f59e0b"}
              />
            </RoundedBox>
            <FacePlate
              text={`M${mo}: ₹${pay.toLocaleString("en-IN")}`}
              position={[0, h + 0.22, 0]}
              size={[1.02, 0.19]}
              bgColor="#0f172a"
              borderColor={isCurrent ? "#6ee7b7" : "#fbbf24"}
              fontPx={32}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 4: PS3 Q5 Two Crossing A.P. Lines (9,7,5... & 24,21,18... hitting at n=16, -21)
function Ps3ProofsView({ crossN }: { crossN: number }) {
  const t1 = 9 + (crossN - 1) * -2;
  const t2 = 24 + (crossN - 1) * -3;
  const isHit = crossN === 16;

  // Map n = 10..20 onto X [-2.5..2.5], term [-35..-5] onto Y [0.2..2.2]
  const mapX = (n: number) => -2.5 + ((n - 10) / 10) * 5.0;
  const mapY = (val: number) => 0.3 + ((val + 35) / 30) * 1.8;

  const line1Pts: [number, number, number][] = [
    [mapX(10), mapY(9 - 9 * 2), 0],
    [mapX(20), mapY(9 - 19 * 2), 0],
  ];
  const line2Pts: [number, number, number][] = [
    [mapX(10), mapY(24 - 9 * 3), 0],
    [mapX(20), mapY(24 - 19 * 3), 0],
  ];

  return (
    <group>
      <RoundedBox args={[7.2, 0.12, 2.0]} radius={0.04} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </RoundedBox>
      <FacePlate
        text={`n=${crossN}: AP1=${t1} vs AP2=${t2}${isHit ? "  ⇒ EQUAL (−21 ✓)!" : ""}`}
        position={[0, 2.58, 0]}
        size={[5.1, 0.25]}
        bgColor={isHit ? "#065f46" : "#1e1b4b"}
        borderColor={isHit ? "#6ee7b7" : "#a5b4fc"}
        fontPx={34}
      />

      <Line points={line1Pts} color="#38bdf8" lineWidth={3.5} />
      <Line points={line2Pts} color="#fbbf24" lineWidth={3.5} />

      <mesh position={[mapX(crossN), mapY(t1), 0.08]}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color={isHit ? "#34d399" : "#38bdf8"} />
      </mesh>
      <mesh position={[mapX(crossN), mapY(t2), 0.08]}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color={isHit ? "#34d399" : "#fbbf24"} />
      </mesh>

      <FacePlate
        text={isHit ? "n=16, t=-21" : `Δ=${t1 - t2}`}
        position={[mapX(crossN), Math.max(mapY(t1), mapY(t2)) + 0.34, 0.2]}
        size={[1.15, 0.2]}
        bgColor={isHit ? "#065f46" : "#0f172a"}
        borderColor={isHit ? "#6ee7b7" : "#e2e8f0"}
        fontPx={36}
      />
    </group>
  );
}

function ApAppsInner({
  mode,
  spiralK,
  venueType,
  venueRows,
  loanView,
  loanStep,
  crossN,
  controlsRef,
}: ApAppsStageProps & {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.object.position.set(0.1, 2.15, 6.9);
    controls.target.set(0, 0.9, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate]);

  useEffect(() => {
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [
    spiralK,
    venueType,
    venueRows,
    loanView,
    loanStep,
    crossN,
    invalidate,
  ]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "spiral-semicircles" && (
        <SpiralSemicirclesView spiralK={spiralK} />
      )}
      {mode === "auditorium-trees" && (
        <AuditoriumTreesView
          venueType={venueType}
          venueRows={venueRows}
        />
      )}
      {mode === "loan-kargil" && (
        <LoanKargilView loanView={loanView} loanStep={loanStep} />
      )}
      {mode === "ps3-proofs" && <Ps3ProofsView crossN={crossN} />}

      <StageOrbitControls
        ref={controlsRef}
        minDistance={2.2}
        maxDistance={13}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}

export function ApAppsStage(props: ApAppsStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "spiral-semicircles"
      ? `Spiral Arcs k=${props.spiralK}/13`
      : props.mode === "auditorium-trees"
        ? `${props.venueType === "auditorium" ? "Auditorium" : "Trees"} Rows=${props.venueRows}`
        : props.mode === "loan-kargil"
          ? props.loanView === "kargil"
            ? "Kargil Mon–Sat Temp Scale"
            : `Loan Payoff Month ${props.loanStep}/20`
          : `Crossing A.P.s (n=${props.crossN})`;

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
        camera={{ position: [0.1, 2.15, 6.9], fov: 44 }}
      >
        <ApAppsInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
