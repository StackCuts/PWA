"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { StatsM3Mode } from "@/data/chapters/statistics-m3";

export interface StatsGraphStageProps {
  mode: StatsM3Mode;
  showKrink: boolean;
  datasetIdx: number;   // 0..3 preset dataset
  focusVertex: number;  // 0..5 vertex highlight in polygon_reader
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
  rotation = [0, 0, 0],
  bgColor = "#0f172a",
  borderColor = "#e2e8f0",
  size = [1.0, 0.26],
  fontPx = 44,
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

// 3D Graph Backdrop Grid + Axes + Optional Krink (~) Origin Zig-Zag
function GraphGridBackdrop({ showKrink }: { showKrink: boolean }) {
  const horiz = [0.4, 0.8, 1.2, 1.6];
  const vert = [-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8];
  return (
    <group>
      {/* Plinth Base */}
      <RoundedBox args={[5.5, 0.12, 2.3]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {/* Subtle Back Grid Panel */}
      {horiz.map((y) => (
        <Line
          key={`h-${y}`}
          points={[
            [-2.4, y, -0.34],
            [2.4, y, -0.34],
          ]}
          color="#1e293b"
          lineWidth={1.2}
        />
      ))}
      {vert.map((x) => (
        <Line
          key={`v-${x}`}
          points={[
            [x, 0, -0.34],
            [x, 1.85, -0.34],
          ]}
          color="#1e293b"
          lineWidth={1.2}
        />
      ))}

      {/* Glowing X and Y Axes */}
      <Line
        points={[
          [-2.45, 0.01, 0.34],
          [2.45, 0.01, 0.34],
        ]}
        color="#94a3b8"
        lineWidth={2.5}
      />
      <Line
        points={[
          [-2.42, 0.0, 0.34],
          [-2.42, 1.9, 0.34],
        ]}
        color="#94a3b8"
        lineWidth={2.5}
      />

      {/* Glowing Amber Krink Mark (~) Near Origin */}
      {showKrink && (
        <group>
          <Line
            points={[
              [-2.35, 0.02, 0.38],
              [-2.23, 0.14, 0.38],
              [-2.11, -0.08, 0.38],
              [-1.99, 0.14, 0.38],
              [-1.87, 0.02, 0.38],
            ]}
            color="#f59e0b"
            lineWidth={3.5}
          />
          <FacePlate
            text="Krink (~)"
            position={[-2.14, 0.52, 0.48]}
            size={[0.96, 0.27]}
            bgColor="#78350f"
            borderColor="#fbbf24"
            fontPx={44}
          />
        </group>
      )}
    </group>
  );
}

// Mode 1: Continuous Histogram + Krink Mark
function HistogramKrinkView({
  showKrink,
  datasetIdx,
}: {
  showKrink: boolean;
  datasetIdx: number;
}) {
  const modeIdx = ((datasetIdx % 5) + 5) % 5;
  const ds =
    modeIdx === 1
      ? {
          title: "PS 6.4 Q1 Heights (cm): Continuous 135–155",
          bins: [
            { lbl: "135-140", f: 4 },
            { lbl: "140-145", f: 12 },
            { lbl: "145-150", f: 16 },
            { lbl: "150-155", f: 8 },
          ],
        }
      : modeIdx === 2
        ? {
            title: "PS 6.4 Q2 Jowar (±0.5): 1.5–11.5 Quintals",
            bins: [
              { lbl: "1.5-3.5", f: 30 },
              { lbl: "3.5-5.5", f: 50 },
              { lbl: "5.5-7.5", f: 55 },
              { lbl: "7.5-9.5", f: 40 },
              { lbl: "9.5-11.5", f: 20 },
            ],
          }
        : modeIdx === 3
          ? {
              title: "PS 6.4 Q3 Investments: 10–35 (Thousand ₹)",
              bins: [
                { lbl: "10-15", f: 30 },
                { lbl: "15-20", f: 50 },
                { lbl: "20-25", f: 60 },
                { lbl: "25-30", f: 55 },
                { lbl: "30-35", f: 15 },
              ],
            }
          : modeIdx === 4
            ? {
                title: "PS 6.4 Q4 Study Time: 60–160 (Minutes)",
                bins: [
                  { lbl: "60-80", f: 14 },
                  { lbl: "80-100", f: 20 },
                  { lbl: "100-120", f: 24 },
                  { lbl: "120-140", f: 22 },
                  { lbl: "140-160", f: 16 },
                ],
              }
            : {
                title: "Fig 6.1 NAV Ex (p.152): Continuous 7.5–17.5",
                bins: [
                  { lbl: "7.5-9.5", f: 20 },
                  { lbl: "9.5-11.5", f: 40 },
                  { lbl: "11.5-13.5", f: 30 },
                  { lbl: "13.5-15.5", f: 25 },
                  { lbl: "15.5-17.5", f: 15 },
                ],
              };

  const count = ds.bins.length;
  const maxF = Math.max(...ds.bins.map((b) => b.f));
  const barW = count === 4 ? 0.85 : 0.72;
  const startX = -((count - 1) * barW) / 2 + 0.28;

  return (
    <group>
      <FacePlate
        text={ds.title}
        position={[0, 2.42, 0]}
        size={[4.55, 0.40]}
        bgColor="#042f2e"
        borderColor="#2dd4bf"
        fontPx={43}
      />
      <GraphGridBackdrop showKrink={showKrink} />

      {ds.bins.map((b, i) => {
        const wx = startX + i * barW;
        const h = 0.2 + (b.f / maxF) * 1.35;
        const col = i % 2 === 0 ? "#14b8a6" : "#0284c7";
        return (
          <group key={b.lbl}>
            <RoundedBox
              args={[barW, h, 0.5]}
              radius={0.02}
              position={[wx, h / 2, 0]}
            >
              <meshStandardMaterial color={col} roughness={0.3} />
            </RoundedBox>
            <FacePlate
              text={`${b.f}`}
              position={[wx, h + 0.17, 0.1]}
              size={[0.6, 0.24]}
              bgColor="#0f172a"
              borderColor="#5eead4"
              fontPx={44}
            />
            <FacePlate
              text={b.lbl}
              position={[wx, 0.14, i % 2 === 0 ? 0.78 : 1.08]}
              size={[0.84, 0.25]}
              bgColor="#1e293b"
              borderColor="#94a3b8"
              fontPx={38}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 2 & 3: Polygon With Bars (Fig 6.2) vs Direct Coordinates (Fig 6.3 / PS 6.5)
function PolygonView({
  withBars,
  showKrink,
  datasetIdx,
}: {
  withBars: boolean;
  showKrink: boolean;
  datasetIdx: number;
}) {
  const modeIdx = ((datasetIdx % 3) + 3) % 3;
  const ds =
    !withBars && modeIdx === 1
      ? {
          title: "PS 6.5 Q2 Electricity Bills: (-100,0)..(500,450)..(1100,0)",
          marks: [-100, 100, 300, 500, 700, 900, 1100],
          freqs: [0, 240, 300, 450, 350, 160, 0],
        }
      : !withBars && modeIdx === 2
        ? {
            title: "PS 6.5 Q3 Result %: (25,0)..(65,65)..(105,0)",
            marks: [25, 35, 45, 55, 65, 75, 85, 95, 105],
            freqs: [0, 7, 33, 45, 65, 47, 18, 5, 0],
          }
        : {
            title: withBars
              ? "Fig 6.2 Polygon + Bars: Join Midpoints + Zero Flanks"
              : "Fig 6.3 Direct Polygon: Plot (6.5,0)..(10.5,40)..(18.5,0)",
            marks: [6.5, 8.5, 10.5, 12.5, 14.5, 16.5, 18.5],
            freqs: [0, 20, 40, 30, 25, 15, 0],
          };

  const count = ds.marks.length;
  const maxF = Math.max(...ds.freqs);
  const stepX = count > 7 ? 0.52 : 0.65;
  const startX = -((count - 1) * stepX) / 2 + 0.15;

  const points3D: [number, number, number][] = ds.freqs.map((f, i) => [
    startX + i * stepX,
    f === 0 ? 0.04 : 0.16 + (f / maxF) * 1.42,
    0.18,
  ]);

  return (
    <group>
      <FacePlate
        text={ds.title}
        position={[0, 2.42, 0]}
        size={[4.6, 0.40]}
        bgColor="#042f2e"
        borderColor="#38bdf8"
        fontPx={41}
      />
      <GraphGridBackdrop showKrink={showKrink} />

      {/* Optional Translucent Histogram Bars */}
      {withBars &&
        ds.freqs.map((f, i) => {
          if (f === 0) return null;
          const h = 0.16 + (f / maxF) * 1.42;
          return (
            <RoundedBox
              key={i}
              args={[stepX * 0.96, h, 0.44]}
              radius={0.02}
              position={[startX + i * stepX, h / 2, -0.02]}
            >
              <meshStandardMaterial
                color="#0d9488"
                transparent
                opacity={0.45}
                roughness={0.35}
              />
            </RoundedBox>
          );
        })}

      {/* Luminous Polygonal Line */}
      <Line points={points3D} color="#fde047" lineWidth={3.5} />

      {/* Vertex Spheres & Coordinates */}
      {points3D.map(([px, py, pz], i) => {
        const isZero = ds.freqs[i] === 0;
        return (
          <group key={i}>
            {!withBars && !isZero && (
              <Line
                points={[
                  [px, 0.01, pz],
                  [px, py, pz],
                ]}
                color="#38bdf8"
                lineWidth={1.6}
              />
            )}
            <mesh position={[px, py, pz]}>
              <sphereGeometry args={[isZero ? 0.065 : 0.075, 16, 16]} />
              <meshStandardMaterial
                color={isZero ? "#fb7185" : "#fde047"}
                emissive={isZero ? "#e11d48" : "#eab308"}
                emissiveIntensity={0.55}
              />
            </mesh>
            {(count <= 7 || i % 2 === 0 || isZero) && (
              <FacePlate
                text={`(${ds.marks[i]},${ds.freqs[i]})`}
                position={[
                  px,
                  isZero ? 0.14 : py + 0.20,
                  isZero ? (i === 0 ? 0.72 : 0.92) : 0.26,
                ]}
                size={[0.98, 0.28]}
                bgColor={isZero ? "#881337" : "#0f172a"}
                borderColor={isZero ? "#fda4af" : "#fde047"}
                fontPx={44}
              />
            )}
          </group>
        );
      })}
    </group>
  );
}

// Mode 4: Polygon Coordinate Reader (Fig 6.4 & PS 6.5 Q1 Fig 6.6)
function PolygonReaderView({
  datasetIdx,
  focusVertex,
}: {
  datasetIdx: number;
  focusVertex: number;
}) {
  const ds =
    datasetIdx === 1
      ? {
          title: "PS 6.5 Q1 (Fig 6.6 Marks): Read Coordinates & Classes",
          pts: [
            { cls: "20-30", x: 25, f: 0 },
            { cls: "30-40", x: 35, f: 20 },
            { cls: "40-50", x: 45, f: 40 },
            { cls: "50-60", x: 55, f: 50 },
            { cls: "60-70", x: 65, f: 60 },
            { cls: "70-80", x: 75, f: 35 },
            { cls: "80-90", x: 85, f: 15 },
            { cls: "90-100", x: 95, f: 0 },
          ],
        }
      : {
          title: "Ex.1 (Fig 6.4): Read Class Marks & Frequencies",
          pts: [
            { cls: "0-10", x: 5, f: 0 },
            { cls: "10-20", x: 15, f: 8 },
            { cls: "20-30", x: 25, f: 14 },
            { cls: "30-40", x: 35, f: 20 },
            { cls: "40-50", x: 45, f: 16 },
            { cls: "50-60", x: 55, f: 10 },
            { cls: "60-70", x: 65, f: 0 },
          ],
        };

  const count = ds.pts.length;
  const maxF = Math.max(...ds.pts.map((p) => p.f));
  const stepX = count > 7 ? 0.56 : 0.65;
  const startX = -((count - 1) * stepX) / 2 + 0.15;
  const clampedFocus = Math.min(count - 1, Math.max(0, focusVertex));
  const activePt = ds.pts[clampedFocus];

  const coords: [number, number, number][] = ds.pts.map((p, i) => [
    startX + i * stepX,
    p.f === 0 ? 0.04 : 0.16 + (p.f / maxF) * 1.42,
    0.18,
  ]);

  return (
    <group>
      <FacePlate
        text={`${ds.title.split(":")[0]} • Class ${activePt.cls}: (${activePt.x}, ${activePt.f})`}
        position={[0, 2.42, 0]}
        size={[4.6, 0.40]}
        bgColor="#1e1b4b"
        borderColor="#fde047"
        fontPx={41}
      />
      <GraphGridBackdrop showKrink={datasetIdx === 1} />

      <Line points={coords} color="#38bdf8" lineWidth={3.2} />

      {coords.map(([px, py, pz], i) => {
        const pt = ds.pts[i];
        const isFocus = i === clampedFocus;
        return (
          <group key={pt.x}>
            <Line
              points={[
                [px, 0.01, pz],
                [px, py, pz],
              ]}
              color={isFocus ? "#fde047" : "#475569"}
              lineWidth={isFocus ? 3 : 1.3}
            />
            <mesh position={[px, py, pz]}>
              <sphereGeometry args={[isFocus ? 0.105 : 0.065, 16, 16]} />
              <meshStandardMaterial
                color={isFocus ? "#fde047" : pt.f === 0 ? "#fb7185" : "#2dd4bf"}
                emissive={isFocus ? "#eab308" : "#000000"}
                emissiveIntensity={isFocus ? 0.65 : 0}
              />
            </mesh>
            {isFocus && (
              <FacePlate
                text={`${pt.cls} ⇒ (${pt.x}, ${pt.f})`}
                position={[px, Math.min(1.92, py + 0.25), 0.35]}
                size={[1.42, 0.30]}
                bgColor="#713f12"
                borderColor="#fde047"
                fontPx={44}
              />
            )}
            <FacePlate
              text={`${pt.x}`}
              position={[px, 0.14, i % 2 === 0 ? 0.72 : 1.02]}
              size={[0.56, 0.22]}
              bgColor={isFocus ? "#042f2e" : "#1e293b"}
              borderColor={isFocus ? "#fde047" : "#64748b"}
              fontPx={40}
            />
          </group>
        );
      })}
    </group>
  );
}

function StatsGraphInner({
  mode,
  showKrink,
  datasetIdx,
  focusVertex,
  controlsRef,
}: StatsGraphStageProps & {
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
  }, [mode, showKrink, datasetIdx, focusVertex, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "histogram_krink" && (
        <HistogramKrinkView showKrink={showKrink} datasetIdx={datasetIdx} />
      )}
      {mode === "polygon_with_bars" && (
        <PolygonView withBars={true} showKrink={showKrink} datasetIdx={0} />
      )}
      {mode === "polygon_direct" && (
        <PolygonView withBars={false} showKrink={showKrink} datasetIdx={datasetIdx} />
      )}
      {mode === "polygon_reader" && (
        <PolygonReaderView datasetIdx={datasetIdx % 2} focusVertex={focusVertex} />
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

export function StatsGraphStage(props: StatsGraphStageProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const hudTitle =
    props.mode === "histogram_krink"
      ? props.showKrink
        ? "Histogram + Krink (~)"
        : "Continuous Histogram"
      : props.mode === "polygon_with_bars"
        ? "Polygon With Bars"
        : props.mode === "polygon_direct"
          ? "Direct (xᵢ, fᵢ) Polygon"
          : "Polygon Reader (xᵢ ↔ fᵢ)";

  return (
    <StageViewportShell
      controlsRef={controlsRef}
      className="border-teal-200/80 bg-gradient-to-b from-slate-950 via-teal-950/60 to-slate-950"
      inlineHeightClass="h-[340px] sm:h-[420px]"
      hudTopLeft={
        <span className="rounded-lg bg-slate-950/75 px-2.5 py-1 text-[11px] font-extrabold text-teal-200 border border-teal-400/25">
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
        <StatsGraphInner {...props} controlsRef={controlsRef} />
      </Canvas>
    </StageViewportShell>
  );
}
