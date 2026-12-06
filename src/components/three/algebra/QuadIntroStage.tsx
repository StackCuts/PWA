"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg2M1Mode } from "@/data/chapters/quadratic-equations";

export interface QuadIntroStageProps {
  mode: Alg2M1Mode;
  probeX: number; // -7..2 integer slider probing p(x) = x² + 5x - 6 (roots at -6 and 1)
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
  fontPx = 46,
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

function SwapArc({
  start,
  control,
  end,
  color,
  lineWidth = 4,
}: {
  start: [number, number, number];
  control: [number, number, number];
  end: [number, number, number];
  color: string;
  lineWidth?: number;
}) {
  const pts = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(...control),
      new THREE.Vector3(...end)
    );
    return curve.getPoints(24).map((p) => [p.x, p.y, p.z] as [number, number, number]);
  }, [start, control, end]);

  const coneQuat = useMemo(() => {
    const p1 = new THREE.Vector3(...pts[pts.length - 2]);
    const p2 = new THREE.Vector3(...pts[pts.length - 1]);
    const dir = p2.clone().sub(p1).normalize();
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  }, [pts]);

  return (
    <group>
      <Line points={pts} color={color} lineWidth={lineWidth} />
      <mesh position={end} quaternion={coneQuat}>
        <coneGeometry args={[0.044, 0.12, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

function StageBaseFloor() {
  return (
    <group position={[0, -0.02, 0]}>
      <RoundedBox args={[4.4, 0.08, 2.2]} radius={0.03} position={[0, -0.02, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.75} metalness={0.15} />
      </RoundedBox>
      <gridHelper args={[4.2, 14, "#3b82f6", "#1e293b"]} position={[0, 0.025, 0]} />
    </group>
  );
}

function PlotAreaView() {
  // Textbook p. 30 Plot Example: Area = x(x + 10) = 200 -> x² + 10x - 200 = 0 (x = 10, Length = 20)
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text="p.30 Plot: Area = x(x + 10) = 200 m²"
        position={[0, 1.92, 0.02]}
        bgColor="#1e293b"
        borderColor="#7dd3fc"
        size={[2.24, 0.19]}
        fontPx={42}
      />

      {/* Left 3D Garden Plot */}
      <group position={[-0.64, 0.96, 0]} rotation={[0, 0.12, 0]}>
        <RoundedBox args={[1.64, 0.96, 0.12]} radius={0.03} position={[0, 0, -0.06]}>
          <meshStandardMaterial color="#064e3b" roughness={0.55} />
        </RoundedBox>
        {/* Top & Bottom Length Walls */}
        <RoundedBox args={[1.68, 0.10, 0.18]} radius={0.02} position={[0, 0.48, 0]}>
          <meshStandardMaterial color="#0284c7" />
        </RoundedBox>
        <RoundedBox args={[1.68, 0.10, 0.18]} radius={0.02} position={[0, -0.48, 0]}>
          <meshStandardMaterial color="#0284c7" />
        </RoundedBox>
        {/* Left & Right Breadth Walls */}
        <RoundedBox args={[0.10, 0.98, 0.18]} radius={0.02} position={[-0.82, 0, 0]}>
          <meshStandardMaterial color="#10b981" />
        </RoundedBox>
        <RoundedBox args={[0.10, 0.98, 0.18]} radius={0.02} position={[0.82, 0, 0]}>
          <meshStandardMaterial color="#10b981" />
        </RoundedBox>

        <FacePlate
          text="Length = (x + 10) m"
          position={[0, 0.62, 0.09]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          size={[1.08, 0.17]}
          fontPx={42}
        />
        <FacePlate
          text="x"
          position={[-0.96, 0, 0.09]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[0.24, 0.17]}
          fontPx={50}
        />
        <FacePlate
          text="Area = 200 m²"
          position={[0, 0.02, 0.06]}
          bgColor="#065f46"
          borderColor="#fef08a"
          size={[1.06, 0.22]}
          fontPx={46}
        />
      </group>

      <SwapArc
        start={[0.24, 1.00, 0.06]}
        control={[0.42, 1.16, 0.18]}
        end={[0.60, 1.00, 0.06]}
        color="#fbbf24"
        lineWidth={4.5}
      />

      {/* Right Algebraic Result Card Pedestal */}
      <group position={[1.04, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.10, 1.02, 0.20]} radius={0.04}>
          <meshStandardMaterial color="#312e81" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text="x² + 10x = 200"
          position={[0, 0.28, 0.105]}
          bgColor="#1e1b4b"
          borderColor="#c7d2fe"
          size={[0.96, 0.20]}
          fontPx={44}
        />
        <FacePlate
          text="x² + 10x − 200 = 0"
          position={[0, 0.00, 0.105]}
          bgColor="#4338ca"
          borderColor="#fef08a"
          size={[1.02, 0.22]}
          fontPx={40}
        />
        <FacePlate
          text="a=1, b=10, c=-200 ✓"
          position={[0, -0.30, 0.105]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          size={[0.98, 0.19]}
          fontPx={38}
        />
      </group>
    </>
  );
}

function DegreeCheckView() {
  // Textbook pp. 31 & 34: Valid Degree-2 Quadratics vs Degree-3 Non-Quadratic Traps
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text="Quadratic Rule: 1 Var, Whole Index, Max Deg = 2 (a ≠ 0)"
        position={[0, 1.92, 0]}
        bgColor="#1e293b"
        borderColor="#c7d2fe"
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* LEFT: VALID QUADRATICS */}
      <group position={[-0.84, 0.94, 0]} rotation={[0, 0.12, 0]}>
        <FacePlate
          text="QUADRATIC ✓ (Degree 2)"
          position={[0, 0.66, 0.08]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[1.34, 0.19]}
          fontPx={42}
        />
        <RoundedBox args={[1.38, 0.42, 0.22]} radius={0.035} position={[0, 0.24, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text="3x² − 5x + 3 = 0  (a=3)"
          position={[0, 0.24, 0.115]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          size={[1.28, 0.24]}
          fontPx={42}
        />

        <RoundedBox args={[1.38, 0.46, 0.22]} radius={0.035} position={[0, -0.32, 0]}>
          <meshStandardMaterial color="#059669" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text="x + 1/x = -2 → x²+2x+1=0 ✓"
          position={[0, -0.32, 0.115]}
          bgColor="#065f46"
          borderColor="#fef08a"
          size={[1.32, 0.24]}
          fontPx={38}
        />
      </group>

      {/* RIGHT: NON-QUADRATIC TRAPS */}
      <group position={[0.84, 0.94, 0]} rotation={[0, -0.12, 0]}>
        <FacePlate
          text="NOT QUADRATIC ✗ (Deg ≠ 2)"
          position={[0, 0.66, 0.08]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          size={[1.38, 0.19]}
          fontPx={42}
        />
        <RoundedBox args={[1.38, 0.42, 0.22]} radius={0.035} position={[0, 0.24, 0]}>
          <meshStandardMaterial color="#be123c" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text="m³ − 5m² + 4 = 0  (Deg 3)"
          position={[0, 0.24, 0.115]}
          bgColor="#881337"
          borderColor="#fda4af"
          size={[1.28, 0.24]}
          fontPx={40}
        />

        <RoundedBox args={[1.38, 0.46, 0.22]} radius={0.035} position={[0, -0.32, 0]}>
          <meshStandardMaterial color="#be123c" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text="y²+1/y=2 → y³−2y+1=0 ✗"
          position={[0, -0.32, 0.115]}
          bgColor="#881337"
          borderColor="#fda4af"
          size={[1.32, 0.24]}
          fontPx={38}
        />
      </group>
    </>
  );
}

function RootProbeView({ probeX }: { probeX: number }) {
  // Textbook p. 32: p(x) = x² + 5x - 6 (roots at x = -6 and x = 1; p(2) = 8)
  const pVal = probeX * probeX + 5 * probeX - 6;
  const isRoot = pVal === 0;

  // Map math coords x in [-7, 2.5], y in [-13, 10] onto left 3D graph board
  const bx = -0.56;
  const by = 0.96;
  const sx = 0.18;
  const sy = 0.056;
  const xZero = -2.25;
  const yZero = -1.5;

  const toW = (mx: number, my: number, z = 0.03): [number, number, number] => [
    bx + (mx - xZero) * sx,
    by + (my - yZero) * sy,
    z,
  ];

  const parabolaPts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -7.0; x <= 2.2; x += 0.2) {
      const y = x * x + 5 * x - 6;
      if (y >= -13 && y <= 10.5) {
        arr.push([bx + (x - xZero) * sx, by + (y - yZero) * sy, 0.04]);
      }
    }
    return arr;
  }, [bx, by, sx, sy, xZero, yZero]);

  const clampedY = Math.max(-13, Math.min(10, pVal));

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      {/* LEFT: Tilted 3D Parabola Graph Table */}
      <group rotation={[-0.08, 0.10, 0]}>
        <RoundedBox args={[1.92, 1.50, 0.08]} radius={0.035} position={[bx, by, -0.045]}>
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </RoundedBox>
        <mesh position={[bx, by, -0.002]}>
          <planeGeometry args={[1.80, 1.38]} />
          <meshStandardMaterial color="#172554" opacity={0.68} transparent />
        </mesh>

        {/* X-Axis (y=0) highlighted bright white */}
        <Line points={[toW(-7, 0, 0.015), toW(2.4, 0, 0.015)]} color="#f8fafc" lineWidth={2.8} />
        {/* Y-Axis (x=0) */}
        <Line points={[toW(0, -13, 0.012), toW(0, 10, 0.012)]} color="#94a3b8" lineWidth={1.8} />

        {/* Parabola y = x² + 5x - 6 */}
        <Line points={parabolaPts} color="#38bdf8" lineWidth={4.5} />

        {/* Both Fixed Root Markers (-6, 0) & (1, 0) */}
        {[-6, 1].map((rx) => (
          <mesh key={`rt-${rx}`} position={toW(rx, 0, 0.065)}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.5} />
          </mesh>
        ))}

        {/* Live Probe Dashed Line + Glowing Ball */}
        <Line
          points={[toW(probeX, 0, 0.055), toW(probeX, clampedY, 0.055)]}
          color={isRoot ? "#fde047" : "#fb7185"}
          lineWidth={2.8}
          dashed
          dashSize={0.04}
          gapSize={0.03}
        />
        <mesh position={toW(probeX, clampedY, 0.09)}>
          <sphereGeometry args={[0.068, 20, 20]} />
          <meshStandardMaterial
            color={isRoot ? "#fde047" : "#f43f5e"}
            emissive={isRoot ? "#eab308" : "#e11d48"}
            emissiveIntensity={0.7}
          />
        </mesh>

        <FacePlate
          text="y = x² + 5x − 6  (Crosses y=0 at -6 & 1)"
          position={[bx, by + 0.82, 0.05]}
          bgColor="#1e293b"
          borderColor="#7dd3fc"
          size={[1.76, 0.17]}
          fontPx={38}
        />
      </group>

      {/* RIGHT: Live p(x) Evaluation Card */}
      <group position={[0.96, 0.96, 0]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[1.18, 1.18, 0.18]} radius={0.04}>
          <meshStandardMaterial color={isRoot ? "#064e3b" : "#4c0519"} roughness={0.4} />
        </RoundedBox>
        <FacePlate
          text={`Test x = ${probeX}`}
          position={[0, 0.36, 0.095]}
          bgColor="#1e293b"
          borderColor="#c7d2fe"
          size={[0.98, 0.20]}
          fontPx={46}
        />
        <FacePlate
          text={`p(${probeX}) = ${pVal}`}
          position={[0, 0.04, 0.095]}
          bgColor={isRoot ? "#047857" : "#9f1239"}
          borderColor="#fef08a"
          size={[1.04, 0.24]}
          fontPx={48}
        />
        <FacePlate
          text={isRoot ? "p(x) = 0 ⇒ ROOT ✓!" : "p(x) ≠ 0 ⇒ NOT Root"}
          position={[0, -0.32, 0.095]}
          bgColor={isRoot ? "#854d0e" : "#881337"}
          borderColor="#fef08a"
          size={[1.08, 0.20]}
          fontPx={40}
        />
      </group>
    </>
  );
}

function CoeffAlignView() {
  // Textbook p. 31 / Set 2.1 Q3(1): 2y = 10 - y² -> y² + 2y - 10 = 0 (a=1, b=2, c=-10)
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text="RAW: 2y = 10 − y²  →  ax² + bx + c = 0"
        position={[0, 1.92, 0.04]}
        bgColor="#9f1239"
        borderColor="#fda4af"
        size={[2.06, 0.19]}
        fontPx={42}
      />

      {/* UPPER RAW BLOCKS: [2y] [=] [10] [-y²] */}
      <group position={[0, 1.44, -0.12]}>
        {[
          { x: -0.96, txt: "+2y", bg: "#047857", cube: "#059669" },
          { x: -0.36, txt: "=", bg: "#854d0e", cube: "#facc15" },
          { x: 0.28, txt: "+10", bg: "#b45309", cube: "#d97706" },
          { x: 0.94, txt: "−y²", bg: "#0369a1", cube: "#0284c7" },
        ].map((item) => (
          <group key={item.txt} position={[item.x, 0, 0]}>
            <RoundedBox args={[0.46, 0.30, 0.22]} radius={0.035}>
              <meshStandardMaterial color={item.cube} roughness={0.35} />
            </RoundedBox>
            <FacePlate
              text={item.txt}
              position={[0, 0, 0.115]}
              bgColor={item.bg}
              borderColor="#fda4af"
              size={[0.42, 0.22]}
              fontPx={50}
            />
          </group>
        ))}
      </group>

      {/* Swap Rails crossing '=' into a, b, c slots */}
      <SwapArc start={[0.94, 1.28, -0.06]} control={[0.02, 1.12, 0.24]} end={[-0.96, 0.92, 0.14]} color="#38bdf8" lineWidth={4.5} />
      <SwapArc start={[-0.96, 1.28, -0.10]} control={[-0.64, 1.06, 0.04]} end={[-0.30, 0.92, 0.14]} color="#34d399" lineWidth={4.5} />
      <SwapArc start={[0.28, 1.28, -0.08]} control={[0.32, 1.08, 0.14]} end={[0.36, 0.92, 0.14]} color="#fbbf24" lineWidth={4.5} />

      {/* LOWER ALIGNED BLOCKS: [1y²] [+2y] [-10] [= 0] */}
      <group position={[0, 0.72, 0.14]}>
        <RoundedBox args={[2.86, 0.20, 0.34]} radius={0.025} position={[0.02, -0.27, 0.02]}>
          <meshStandardMaterial color="#052e16" />
        </RoundedBox>
        {[
          { x: -0.96, top: "a = 1", bot: "+1y²", cube: "#0284c7", bg: "#0369a1", bd: "#7dd3fc" },
          { x: -0.30, top: "b = 2", bot: "+2y", cube: "#059669", bg: "#047857", bd: "#6ee7b7" },
          { x: 0.36, top: "c = -10", bot: "−10", cube: "#d97706", bg: "#b45309", bd: "#fef08a" },
          { x: 1.00, top: "RHS", bot: "= 0", cube: "#334155", bg: "#1e293b", bd: "#cbd5e1" },
        ].map((slot) => (
          <group key={slot.top} position={[slot.x, 0, 0]}>
            <RoundedBox args={[0.48, 0.32, 0.22]} radius={0.035}>
              <meshStandardMaterial color={slot.cube} roughness={0.35} />
            </RoundedBox>
            <FacePlate text={slot.bot} position={[0, 0, 0.115]} bgColor={slot.bg} borderColor={slot.bd} size={[0.44, 0.22]} fontPx={48} />
            <FacePlate text={slot.top} position={[0, -0.27, 0.195]} bgColor="#0f172a" borderColor={slot.bd} size={[0.46, 0.15]} fontPx={38} />
          </group>
        ))}
      </group>

      <group position={[0, 0.14, 0.42]} rotation={[-0.45, 0, 0]}>
        <RoundedBox args={[2.32, 0.22, 0.10]} radius={0.025}>
          <meshStandardMaterial color="#065f46" />
        </RoundedBox>
        <FacePlate
          text="Standard: 1y² + 2y − 10 = 0  (a=1, b=2, c=-10 ✓)"
          position={[0, 0, 0.055]}
          bgColor="#064e3b"
          borderColor="#fef08a"
          size={[2.24, 0.18]}
          fontPx={38}
        />
      </group>
    </>
  );
}

function QuadIntroScene({
  mode,
  probeX,
  controlsRef,
}: QuadIntroStageProps & {
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;
    cam.position.set(0, 1.12, 4.75);
    controls.target.set(0, 0.92, 0);
    controls.update();
    controls.saveState();
    invalidate();
  }, [mode, controlsRef, invalidate]);

  useEffect(() => {
    invalidate();
  }, [probeX, invalidate]);

  return (
    <>
      {mode === "degree-check" ? (
        <DegreeCheckView />
      ) : mode === "root-probe" ? (
        <RootProbeView probeX={probeX} />
      ) : mode === "coeff-align" ? (
        <CoeffAlignView />
      ) : (
        <PlotAreaView />
      )}
      <StageOrbitControls
        ref={controlsRef}
        minDistance={0.45}
        maxDistance={12}
        maxPolarAngle={Math.PI * 0.54}
      />
    </>
  );
}

export function QuadIntroStage(props: QuadIntroStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const pVal = props.probeX * props.probeX + 5 * props.probeX - 6;
  const hudTitle =
    props.mode === "degree-check"
      ? "Degree-2 Test: Valid vs Deg 3 Traps"
      : props.mode === "root-probe"
        ? `Root Check x=${props.probeX} ⇒ p=${pVal}${pVal === 0 ? " ✓" : ""}`
        : props.mode === "coeff-align"
          ? "Standard Form: ax² + bx + c = 0"
          : "p.30 Plot: x(x+10) = 200";

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      inlineHeightClass="h-[340px] sm:h-[420px]"
      className="border-indigo-200/80 bg-gradient-to-b from-slate-900 via-blue-950/65 to-slate-900"
      hudTopLeft={
        <div className="rounded-xl bg-slate-950/80 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-blue-300 backdrop-blur-sm truncate">
          {hudTitle}
        </div>
      }
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 1.12, 4.75], fov: 44 }}
      >
        <QuadIntroScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
