"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw, Scissors } from "lucide-react";
import type { SegmentMode } from "@/data/chapters/mensuration-segments";
import { useLanguage } from "@/lib/i18n";

export interface MensurationSegmentStageProps {
  mode: SegmentMode;
  thetaDeg: number;
  radius: number;
}

function LabelSprite({
  text,
  bgColor = "#0f172a",
  position,
}: {
  text: string;
  bgColor?: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 176;
    canvas.height = 68;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(6, 6, 164, 56, 20);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 26px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 88, 35);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, bgColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[0.62, 0.24, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function SegmentScene({
  mode,
  thetaDeg,
  radius,
  separateTriangle,
  controlsRef,
}: {
  mode: SegmentMode;
  thetaDeg: number;
  radius: number;
  separateTriangle: boolean;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [mode, thetaDeg, radius, separateTriangle, invalidate]);

  const R = 0.72 + (radius / 25) * 0.56;
  const effTheta = mode === "hexagon" ? 60 : Math.min(Math.max(thetaDeg, 20), 150);
  const rad = (effTheta * Math.PI) / 180;
  const midA = rad / 2;

  // Minor Segment Shape = Arc minus Triangle chord
  const minorSegmentGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(R, 0);
    shape.absarc(0, 0, R, 0, rad, false);
    shape.lineTo(R, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: false,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [R, rad]);

  // Major Segment Shape = Chord back around major arc
  const majorSegmentGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(R * Math.cos(rad), R * Math.sin(rad));
    shape.absarc(0, 0, R, rad, Math.PI * 2, false);
    shape.lineTo(R * Math.cos(rad), R * Math.sin(rad));
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: false,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [R, rad]);

  // Triangle OAB Shape (can be lifted to visualize Sector − Triangle)
  const triangleGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(R, 0);
    shape.lineTo(R * Math.cos(rad), R * Math.sin(rad));
    shape.lineTo(0, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.11,
      bevelEnabled: false,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [R, rad]);

  // Regular Hexagon Shape (for Ex. 3 mode)
  const hexagonGeo = useMemo(() => {
    const shape = new THREE.Shape();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const x = R * Math.cos(a);
      const y = R * Math.sin(a);
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.13,
      bevelEnabled: false,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [R]);

  // Full Circle Disc (for Hexagon background or base outline)
  const fullDiscGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, R, 0, Math.PI * 2, false);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: false,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [R]);

  useEffect(
    () => () => {
      minorSegmentGeo.dispose();
      majorSegmentGeo.dispose();
      triangleGeo.dispose();
      hexagonGeo.dispose();
      fullDiscGeo.dispose();
    },
    [minorSegmentGeo, majorSegmentGeo, triangleGeo, hexagonGeo, fullDiscGeo]
  );

  // Remember rotateX(-PI/2) maps (x, y) -> (x, 0, -y)
  const pBx = R * Math.cos(rad);
  const pBz = -R * Math.sin(rad);

  const liftY = separateTriangle ? 0.56 : 0.01;
  const minorPop = mode === "minor" ? 0.05 : 0;

  return (
    <>
      <ambientLight intensity={0.78} />
      <directionalLight position={[4, 7, 5]} intensity={1.0} />
      <directionalLight position={[-4, 3, -4]} intensity={0.45} />

      <Grid
        args={[7, 7]}
        position={[0, -0.02, 0]}
        cellSize={0.5}
        cellColor="#cbd5e1"
        sectionColor="#94a3b8"
        fadeDistance={7}
      />

      {mode === "hexagon" ? (
        <group position={[0, 0.02, 0]}>
          {/* Outer Circle with 6 shaded Minor Segments in Orange */}
          <mesh geometry={fullDiscGeo}>
            <meshStandardMaterial color="#f97316" roughness={0.45} />
          </mesh>
          {/* Inscribed Regular Hexagon */}
          <mesh
            geometry={hexagonGeo}
            position={[0, separateTriangle ? 0.45 : 0.03, 0]}
          >
            <meshStandardMaterial color="#4f46e5" roughness={0.4} />
          </mesh>
          {/* 6 Hexagon Radial Spokes */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i * Math.PI) / 3;
            return (
              <Line
                key={i}
                points={[
                  [0, separateTriangle ? 0.6 : 0.18, 0],
                  [R * Math.cos(a), separateTriangle ? 0.6 : 0.18, -R * Math.sin(a)],
                ]}
                color="#e0e7ff"
                lineWidth={1.6}
              />
            );
          })}
          <LabelSprite
            text="6 Segments"
            bgColor="#ea580c"
            position={[0, 0.28, -R - 0.12]}
          />
          <LabelSprite
            text={`Side = ${radius}`}
            bgColor="#4338ca"
            position={[0, separateTriangle ? 0.78 : 0.34, 0]}
          />
        </group>
      ) : (
        <group position={[0, 0.02, 0]}>
          {/* Major Segment Body */}
          <mesh geometry={majorSegmentGeo} position={[0, 0, 0]}>
            <meshStandardMaterial
              color={mode === "major" ? "#0d9488" : "#cbd5e1"}
              roughness={0.5}
              transparent
              opacity={mode === "major" ? 0.94 : 0.55}
            />
          </mesh>

          {/* Minor Segment Cap (Highlighted Orange) */}
          <mesh
            geometry={minorSegmentGeo}
            position={[
              Math.cos(midA) * minorPop,
              0.03,
              -Math.sin(midA) * minorPop,
            ]}
          >
            <meshStandardMaterial color="#ea580c" roughness={0.35} />
          </mesh>

          {/* Chord AB Glowing White-Gold Line */}
          <Line
            points={[
              [R + Math.cos(midA) * minorPop, 0.19, -Math.sin(midA) * minorPop],
              [pBx + Math.cos(midA) * minorPop, 0.19, pBz - Math.sin(midA) * minorPop],
            ]}
            color="#fef08a"
            lineWidth={3}
          />

          {/* Triangle OAB (Lifts Up when "Subtract Δ" is toggled!) */}
          <group position={[0, liftY, 0]}>
            <mesh geometry={triangleGeo}>
              <meshStandardMaterial
                color="#4f46e5"
                roughness={0.4}
                transparent
                opacity={separateTriangle ? 0.88 : 0.92}
              />
            </mesh>
            <Line
              points={[
                [0, 0.13, 0],
                [R, 0.13, 0],
                [pBx, 0.13, pBz],
                [0, 0.13, 0],
              ]}
              color="#c7d2fe"
              lineWidth={2}
            />
            <LabelSprite
              text="Δ OAB"
              bgColor="#4338ca"
              position={[
                R * 0.48 * Math.cos(midA),
                0.28,
                -R * 0.48 * Math.sin(midA),
              ]}
            />
          </group>

          {/* Segment & Angle Labels */}
          <LabelSprite
            text={`θ = ${effTheta}°`}
            bgColor="#0f172a"
            position={[0.1, 0.34, 0.2]}
          />
          <LabelSprite
            text={mode === "major" ? "Major Seg" : "Minor Seg"}
            bgColor={mode === "major" ? "#0f766e" : "#c2410c"}
            position={
              mode === "major"
                ? [-R * 0.52 * Math.cos(midA), 0.25, R * 0.52 * Math.sin(midA)]
                : [R * 1.02 * Math.cos(midA), 0.28, -R * 1.02 * Math.sin(midA)]
            }
          />
        </group>
      )}

      <StageOrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={2.2}
        maxDistance={5.2}
        maxPolarAngle={Math.PI / 2 - 0.04}
        onChange={() => invalidate()}
      />
    </>
  );
}

export function MensurationSegmentStage({
  mode,
  thetaDeg,
  radius,
}: MensurationSegmentStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [separateTriangle, setSeparateTriangle] = useState(true);

  const effTheta = mode === "hexagon" ? 60 : Math.min(Math.max(thetaDeg, 20), 150);
  const sinVal = Math.sin((effTheta * Math.PI) / 180);

  const circleArea = 3.14 * radius * radius;
  const sectorArea = (effTheta / 360) * circleArea;
  const triArea = 0.5 * radius * radius * sinVal;
  const minorSegArea = Math.max(0, sectorArea - triArea);
  const majorSegArea = Math.max(0, circleArea - minorSegArea);
  const sixSegments = 6 * minorSegArea;

  return (
    <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 shadow-inner">
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0.3, 2.35, 2.25], fov: 44 }}
      >
        <SegmentScene
          mode={mode}
          thetaDeg={thetaDeg}
          radius={radius}
          separateTriangle={separateTriangle}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top-Left Live Measurements HUD */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1 rounded-xl bg-slate-950/75 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
        <div className="font-bold text-orange-300">
          {mode === "hexagon"
            ? t({
                mr: `षट्कोन बाजू = ${radius} सेमी • 6 बाहेरील भाग`,
                semi: `Hexagon (r = ${radius} cm) • Circle − Hexagon`,
                en: `Inscribed Hexagon (side = r = ${radius})`,
              })
            : `Sector = ${sectorArea.toFixed(1)} • Δ = ${triArea.toFixed(1)} cm²`}
        </div>
        <div className="font-semibold text-teal-200 tabular-nums">
          {mode === "hexagon"
            ? `Circle = ${circleArea.toFixed(1)} • 6 Segs ≈ ${sixSegments.toFixed(1)} cm²`
            : mode === "major"
              ? `Major Seg = ${majorSegArea.toFixed(1)} • Minor = ${minorSegArea.toFixed(1)} cm²`
              : `Minor Seg = Sector − Δ ≈ ${minorSegArea.toFixed(2)} cm²`}
        </div>
      </div>

      {/* Top-Right Subtract Δ Toggle + Reset View */}
      <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setSeparateTriangle((v) => !v)}
          className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold shadow cursor-pointer transition ${
            separateTriangle
              ? "bg-orange-600 text-white hover:bg-orange-500"
              : "bg-slate-800/90 text-slate-200 hover:bg-slate-700"
          }`}
        >
          <Scissors className="h-3 w-3" />
          {mode === "hexagon"
            ? t({ mr: "षट्कोन वेगळा", semi: "Lift Hex", en: "Lift Hex" })
            : separateTriangle
              ? t({ mr: "△ वजा करा", semi: "− Δ Lift", en: "− Δ Lift" })
              : t({ mr: "जोडून पहा", semi: "Join Δ", en: "Join Δ" })}
        </button>

        <button
          type="button"
          onClick={() => controlsRef.current?.reset()}
          aria-label="Reset 3D camera"
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800/90 text-slate-200 hover:bg-slate-700 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
