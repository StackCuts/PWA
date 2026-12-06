"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { Alg1M4Mode } from "@/data/chapters/linear-applications";

export interface AlgApplicationsStageProps {
  mode: Alg1M4Mode;
  streamY: number; // 1..6 km/hr stream speed slider for river-boat (default 4 -> p.23 Ex. 3)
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

function Swap1XView() {
  // Textbook p. 17 Ex. (1): 4/x + 5/y = 7 -> 1/x=m, 1/y=n -> 4m + 5n = 7 -> (1/3, -1)
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      {/* LEFT: Non-linear Denominator Pedestals */}
      <group position={[-1.02, 0, 0]} rotation={[0, 0.12, 0]}>
        <FacePlate
          text="Not Linear (Deg -1)"
          position={[0, 1.76, 0.04]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          size={[1.08, 0.18]}
          fontPx={40}
        />
        <RoundedBox args={[0.88, 0.36, 0.24]} radius={0.035} position={[0, 1.32, 0]}>
          <meshStandardMaterial color="#be123c" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text="4 / x"
          position={[0, 1.32, 0.125]}
          bgColor="#881337"
          borderColor="#fda4af"
          size={[0.66, 0.22]}
          fontPx={56}
        />

        <RoundedBox args={[0.88, 0.36, 0.24]} radius={0.035} position={[0, 0.72, 0]}>
          <meshStandardMaterial color="#be123c" roughness={0.35} />
        </RoundedBox>
        <FacePlate
          text="5 / y"
          position={[0, 0.72, 0.125]}
          bgColor="#881337"
          borderColor="#fda4af"
          size={[0.66, 0.22]}
          fontPx={56}
        />
      </group>

      {/* CENTER: Glowing Substitution Gate Arch (1/x -> m, 1/y -> n) */}
      <group position={[-0.22, 1.02, 0]}>
        <RoundedBox args={[0.14, 1.18, 0.28]} radius={0.03} position={[0, 0, -0.06]}>
          <meshStandardMaterial color="#6d28d9" emissive="#4c1d95" emissiveIntensity={0.35} />
        </RoundedBox>
        <FacePlate
          text="1/x=m, 1/y=n"
          position={[0, 0.72, 0.10]}
          bgColor="#5b21b6"
          borderColor="#ddd6fe"
          size={[0.82, 0.18]}
          fontPx={40}
        />
      </group>

      <SwapArc
        start={[-0.56, 1.32, 0.08]}
        control={[-0.08, 1.48, 0.22]}
        end={[0.38, 1.28, 0.08]}
        color="#38bdf8"
        lineWidth={4.5}
      />
      <SwapArc
        start={[-0.56, 0.72, 0.08]}
        control={[-0.06, 0.92, 0.22]}
        end={[0.84, 1.10, 0.14]}
        color="#34d399"
        lineWidth={4.5}
      />

      {/* RIGHT: Transformed Clean Linear Equation 4m + 5n = 7 */}
      <group position={[0.82, 0, 0]} rotation={[0, -0.10, 0]}>
        <FacePlate
          text="Linear Form ✓ (Deg 1)"
          position={[0, 1.76, 0.04]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[1.24, 0.18]}
          fontPx={42}
        />

        <RoundedBox args={[1.44, 0.08, 0.36]} radius={0.02} position={[0, 0.96, 0]}>
          <meshStandardMaterial color="#065f46" roughness={0.45} />
        </RoundedBox>

        <RoundedBox args={[0.42, 0.32, 0.22]} radius={0.03} position={[-0.48, 1.18, 0]}>
          <meshStandardMaterial color="#0284c7" />
        </RoundedBox>
        <FacePlate
          text="4m"
          position={[-0.48, 1.18, 0.115]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          size={[0.36, 0.22]}
          fontPx={54}
        />

        <RoundedBox args={[0.44, 0.32, 0.22]} radius={0.03} position={[0.0, 1.18, 0]}>
          <meshStandardMaterial color="#059669" />
        </RoundedBox>
        <FacePlate
          text="+ 5n"
          position={[0.0, 1.18, 0.115]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[0.38, 0.22]}
          fontPx={52}
        />

        <RoundedBox args={[0.42, 0.32, 0.22]} radius={0.03} position={[0.48, 1.18, 0]}>
          <meshStandardMaterial color="#d97706" />
        </RoundedBox>
        <FacePlate
          text="= 7"
          position={[0.48, 1.18, 0.115]}
          bgColor="#b45309"
          borderColor="#fef08a"
          size={[0.36, 0.22]}
          fontPx={52}
        />

        {/* Angled Back-Substitution Result Plaque */}
        <group position={[0, 0.38, 0.22]} rotation={[-0.42, 0, 0]}>
          <RoundedBox args={[1.44, 0.34, 0.12]} radius={0.03}>
            <meshStandardMaterial color="#312e81" />
          </RoundedBox>
          <FacePlate
            text="m=3, n=-1 ⇒ x=1/3, y=-1"
            position={[0, 0, 0.065]}
            bgColor="#1e1b4b"
            borderColor="#fef08a"
            size={[1.38, 0.26]}
            fontPx={40}
          />
        </group>
      </group>
    </>
  );
}

function BoatMesh3D({
  x,
  y,
  z,
  dir,
  color,
}: {
  x: number;
  y: number;
  z: number;
  dir: 1 | -1;
  color: string;
}) {
  return (
    <group position={[x, y, z]}>
      {/* Hull body */}
      <RoundedBox args={[0.46, 0.14, 0.22]} radius={0.03}>
        <meshStandardMaterial color={color} roughness={0.35} />
      </RoundedBox>
      {/* Bow cone */}
      <mesh
        position={[dir * 0.29, 0, 0]}
        rotation={[0, 0, dir === 1 ? -Math.PI / 2 : Math.PI / 2]}
      >
        <coneGeometry args={[0.095, 0.18, 16]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      {/* Cabin */}
      <RoundedBox args={[0.18, 0.11, 0.16]} radius={0.02} position={[-dir * 0.05, 0.11, 0]}>
        <meshStandardMaterial color="#e2e8f0" />
      </RoundedBox>
    </group>
  );
}

function RiverBoatView({ streamY }: { streamY: number }) {
  // Textbook p. 23 Ex. 3: Boat still water x = 8 km/hr, stream y (default 4 km/hr)
  const stillX = 8;
  const downSpd = stillX + streamY;
  const upSpd = Math.max(1, stillX - streamY);
  const totalHrs = (16 / upSpd + 24 / downSpd).toFixed(1).replace(/\.0$/, "");

  const downLen = 0.5 + downSpd * 0.08;
  const upLen = 0.5 + upSpd * 0.08;

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      {/* Glowing Blue Flowing Water Channel */}
      <RoundedBox args={[3.2, 0.10, 1.38]} radius={0.03} position={[0, 0.68, 0]}>
        <meshStandardMaterial color="#0369a1" transparent opacity={0.82} roughness={0.2} />
      </RoundedBox>
      {/* Stream current chevrons flowing RIGHT */}
      {[-0.95, 0, 0.95].map((cx) => (
        <SwapArc
          key={`cur-${cx}`}
          start={[cx - 0.22, 0.75, 0.45]}
          control={[cx, 0.76, 0.45]}
          end={[cx + 0.22, 0.75, 0.45]}
          color="#bae6fd"
          lineWidth={3}
        />
      ))}

      <FacePlate
        text={`Stream Current y = ${streamY} km/hr → (Boat Still x = 8)`}
        position={[0, 1.88, 0.04]}
        bgColor="#1e293b"
        borderColor="#7dd3fc"
        size={[2.32, 0.19]}
        fontPx={42}
      />

      {/* DOWNSTREAM LANE (Back, riding WITH stream -> Fast!) */}
      <group position={[0, 1.38, -0.18]}>
        <BoatMesh3D x={-0.74} y={0} z={0} dir={1} color="#10b981" />
        <SwapArc
          start={[-0.32, 0, 0]}
          control={[-0.32 + downLen * 0.5, 0.06, 0]}
          end={[-0.32 + downLen, 0, 0]}
          color="#34d399"
          lineWidth={5.5}
        />
        <FacePlate
          text={`Downstream (x + y) = 8 + ${streamY} = ${downSpd} km/h`}
          position={[0.42, 0.20, 0.06]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          size={[1.64, 0.17]}
          fontPx={40}
        />
      </group>

      {/* UPSTREAM LANE (Front, fighting stream -> Slower!) */}
      <group position={[0, 0.92, 0.16]}>
        <BoatMesh3D x={0.74} y={0} z={0} dir={-1} color="#f43f5e" />
        <SwapArc
          start={[0.32, 0, 0]}
          control={[0.32 - upLen * 0.5, 0.06, 0]}
          end={[0.32 - upLen, 0, 0]}
          color="#fb7185"
          lineWidth={5.5}
        />
        <FacePlate
          text={`Upstream (x − y) = 8 − ${streamY} = ${upSpd} km/h`}
          position={[-0.42, 0.22, 0.06]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          size={[1.64, 0.17]}
          fontPx={40}
        />
      </group>

      {/* Angled Result Plinth */}
      <group position={[0, 0.26, 0.50]} rotation={[-0.46, 0, 0]}>
        <RoundedBox args={[2.54, 0.24, 0.10]} radius={0.03}>
          <meshStandardMaterial color={streamY === 4 ? "#854d0e" : "#312e81"} />
        </RoundedBox>
        <FacePlate
          text={`16km Up + 24km Down = ${totalHrs} hrs${streamY === 4 ? " (Ex.3 = 6 hrs ✓)" : ""}`}
          position={[0, 0, 0.055]}
          bgColor={streamY === 4 ? "#713f12" : "#1e1b4b"}
          borderColor="#fef08a"
          size={[2.46, 0.19]}
          fontPx={40}
        />
      </group>
    </>
  );
}

function RectSidesView() {
  // Textbook Set 1.5 Q2: Opposite sides of a rectangle are equal -> L=40, B=16, P=112, Area=640
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text="Set 1.5 Q2: Opposite Sides of Rectangle Equal!"
        position={[0, 1.90, 0.02]}
        bgColor="#312e81"
        borderColor="#c7d2fe"
        size={[2.22, 0.18]}
        fontPx={42}
      />

      {/* 3D Extruded Rectangle Enclosure */}
      <group position={[0, 1.00, 0]}>
        {/* Interior Semi-Transparent Area Floor */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[2.02, 0.94]} />
          <meshStandardMaterial color="#0284c7" opacity={0.28} transparent />
        </mesh>

        {/* Top Length Wall */}
        <RoundedBox args={[2.20, 0.12, 0.18]} radius={0.025} position={[0, 0.50, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.3} />
        </RoundedBox>
        <FacePlate
          text="Top: 2x + y + 8 (= 40)"
          position={[0, 0.62, 0.10]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          size={[1.24, 0.17]}
          fontPx={42}
        />

        {/* Bottom Length Wall */}
        <RoundedBox args={[2.20, 0.12, 0.18]} radius={0.025} position={[0, -0.50, 0]}>
          <meshStandardMaterial color="#0284c7" roughness={0.3} />
        </RoundedBox>
        <FacePlate
          text="Bot: 4x − y (= 40)"
          position={[0, -0.62, 0.10]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          size={[1.14, 0.17]}
          fontPx={42}
        />

        {/* Left Breadth Wall */}
        <RoundedBox args={[0.12, 1.06, 0.18]} radius={0.025} position={[-1.06, 0, 0]}>
          <meshStandardMaterial color="#059669" roughness={0.3} />
        </RoundedBox>
        <FacePlate
          text="2y (16)"
          position={[-1.18, 0, 0.12]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[0.56, 0.17]}
          fontPx={44}
        />

        {/* Right Breadth Wall */}
        <RoundedBox args={[0.12, 1.06, 0.18]} radius={0.025} position={[1.06, 0, 0]}>
          <meshStandardMaterial color="#059669" roughness={0.3} />
        </RoundedBox>
        <FacePlate
          text="x+4 (16)"
          position={[1.18, 0, 0.12]}
          bgColor="#047857"
          borderColor="#6ee7b7"
          size={[0.58, 0.17]}
          fontPx={44}
        />

        {/* Interior Equality Calipers + Result */}
        <Line
          points={[
            [0, 0.42, 0.04],
            [0, -0.42, 0.04],
          ]}
          color="#7dd3fc"
          lineWidth={2.2}
          dashed
          dashSize={0.05}
          gapSize={0.04}
        />
        <Line
          points={[
            [-0.96, 0, 0.04],
            [0.96, 0, 0.04],
          ]}
          color="#6ee7b7"
          lineWidth={2.2}
          dashed
          dashSize={0.05}
          gapSize={0.04}
        />
        <FacePlate
          text="x=12, y=8 ⇒ L=40, B=16"
          position={[0, 0.02, 0.08]}
          bgColor="#0f172a"
          borderColor="#fef08a"
          size={[1.26, 0.19]}
          fontPx={40}
        />
      </group>

      {/* Front Angled Result Desk */}
      <group position={[0, 0.16, 0.34]} rotation={[-0.48, 0, 0]}>
        <RoundedBox args={[2.32, 0.22, 0.10]} radius={0.03}>
          <meshStandardMaterial color="#065f46" />
        </RoundedBox>
        <FacePlate
          text="Perimeter = 112 units  |  Area = 640 sq. units ✓"
          position={[0, 0, 0.055]}
          bgColor="#064e3b"
          borderColor="#fef08a"
          size={[2.24, 0.18]}
          fontPx={40}
        />
      </group>
    </>
  );
}

function RoadMeetView() {
  // Textbook PS 1 Q7(6★): 30 km A-B highway -> Toward meet 20 min (x+y=90) vs Chase 3 hrs (x-y=10)
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 6, 5]} intensity={1.15} />
      <StageBaseFloor />

      <FacePlate
        text="PS 1 Q7(6★): Hamid (50 km/h) & Joseph (40 km/h) | AB = 30 km"
        position={[0, 1.92, 0.02]}
        bgColor="#312e81"
        borderColor="#c7d2fe"
        size={[2.68, 0.18]}
        fontPx={38}
      />

      {/* UPPER DECK (z=-0.12, y=1.34): Case 1 — Toward Each Other in 20 min (=1/3 hr) */}
      <group position={[0, 1.32, -0.10]}>
        <RoundedBox args={[2.86, 0.08, 0.38]} radius={0.02} position={[0, -0.10, 0]}>
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </RoundedBox>

        {/* Town A & B Markers */}
        <RoundedBox args={[0.14, 0.28, 0.14]} radius={0.02} position={[-1.28, 0.08, 0]}>
          <meshStandardMaterial color="#0284c7" />
        </RoundedBox>
        <FacePlate
          text="A"
          position={[-1.28, 0.30, 0.05]}
          bgColor="#0369a1"
          borderColor="#7dd3fc"
          size={[0.20, 0.16]}
          fontPx={46}
        />

        <RoundedBox args={[0.14, 0.28, 0.14]} radius={0.02} position={[1.28, 0.08, 0]}>
          <meshStandardMaterial color="#d97706" />
        </RoundedBox>
        <FacePlate
          text="B"
          position={[1.28, 0.30, 0.05]}
          bgColor="#b45309"
          borderColor="#fcd34d"
          size={[0.20, 0.16]}
          fontPx={46}
        />

        {/* Two bikes racing TOWARD center */}
        <BoatMesh3D x={-0.64} y={0.04} z={0} dir={1} color="#38bdf8" />
        <BoatMesh3D x={0.64} y={0.04} z={0} dir={-1} color="#facc15" />

        {/* Meet Beacon at Center */}
        <mesh position={[0, 0.12, 0]}>
          <sphereGeometry args={[0.075, 18, 18]} />
          <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.65} />
        </mesh>

        <FacePlate
          text="Toward (20 min): x + y = 90"
          position={[0, 0.36, 0.06]}
          bgColor="#065f46"
          borderColor="#6ee7b7"
          size={[1.54, 0.17]}
          fontPx={40}
        />
      </group>

      {/* LOWER DECK (z=+0.18, y=0.66): Case 2 — Same Direction Chase in 3 hrs */}
      <group position={[0, 0.68, 0.16]}>
        <RoundedBox args={[2.86, 0.08, 0.38]} radius={0.02} position={[0, -0.10, 0]}>
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </RoundedBox>

        {/* Both heading RIGHT (Hamid chasing Joseph ahead by 30km) */}
        <BoatMesh3D x={-0.76} y={0.04} z={0} dir={1} color="#38bdf8" />
        <SwapArc
          start={[-0.36, 0.06, 0]}
          control={[0.04, 0.16, 0.06]}
          end={[0.38, 0.06, 0]}
          color="#fb7185"
          lineWidth={4.5}
        />
        <BoatMesh3D x={0.78} y={0.04} z={0} dir={1} color="#facc15" />

        <FacePlate
          text="Same-Dir Chase (3 hrs): x − y = 10"
          position={[0, 0.30, 0.06]}
          bgColor="#9f1239"
          borderColor="#fda4af"
          size={[1.76, 0.17]}
          fontPx={40}
        />
      </group>

      {/* Result Wedge */}
      <group position={[0, 0.18, 0.44]} rotation={[-0.46, 0, 0]}>
        <RoundedBox args={[2.46, 0.22, 0.10]} radius={0.03}>
          <meshStandardMaterial color="#854d0e" />
        </RoundedBox>
        <FacePlate
          text="2x = 100 ⇒ Hamid 50 km/h, Joseph 40 km/h ✓"
          position={[0, 0, 0.055]}
          bgColor="#713f12"
          borderColor="#fef08a"
          size={[2.38, 0.18]}
          fontPx={40}
        />
      </group>
    </>
  );
}

function AppsScene({
  mode,
  streamY,
  controlsRef,
}: AlgApplicationsStageProps & {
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
  }, [streamY, invalidate]);

  return (
    <>
      {mode === "river-boat" ? (
        <RiverBoatView streamY={streamY} />
      ) : mode === "rect-sides" ? (
        <RectSidesView />
      ) : mode === "road-meet" ? (
        <RoadMeetView />
      ) : (
        <Swap1XView />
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

export function AlgApplicationsStage(props: AlgApplicationsStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const hudTitle =
    props.mode === "river-boat"
      ? `Boat: Down ${8 + props.streamY} vs Up ${Math.max(1, 8 - props.streamY)} km/h`
      : props.mode === "rect-sides"
        ? "Rectangle Sides: L=40, B=16"
        : props.mode === "road-meet"
          ? "30 km Meet: x+y=90 & x−y=10"
          : "Swap 1/x → m, 1/y → n (Ex. 1)";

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
        <AppsScene {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
