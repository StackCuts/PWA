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
  krinkPct?: number;       // 0..100 smooth Krink origin folding slider
  barsOpacityPct?: number; // 0..100 histogram bar fade slider in polygon_with_bars
  polyStepCount?: number;  // 1..N step-by-step vertex reveal slider in polygon_direct
  datasetIdx: number;      // 0..4 preset dataset
  focusVertex: number;     // 0..7 vertex highlight in polygon_reader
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
function GraphGridBackdrop({
  showKrink,
  krinkPct,
}: {
  showKrink: boolean;
  krinkPct?: number;
}) {
  const horiz = [0.4, 0.8, 1.2, 1.6];
  const vert = [-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8];
  const kRatio =
    typeof krinkPct === "number"
      ? THREE.MathUtils.clamp(krinkPct / 100, 0, 1)
      : showKrink
        ? 1
        : 0;
  const displayKrink = showKrink && kRatio > 0.05;
  const zigzagRight = THREE.MathUtils.lerp(-1.68, -1.92, kRatio);
  const zigzagLeft = -2.42;
  const spanZ = zigzagRight - zigzagLeft;

  return (
    <group>
      {/* Plinth Base */}
      <RoundedBox args={[5.75, 0.12, 2.55]} radius={0.05} position={[0, -0.06, 0]}>
        <meshStandardMaterial color="#0f172a" roughness={0.65} />
      </RoundedBox>

      {/* Subtle Back Grid Panel */}
      {horiz.map((y) => (
        <Line
          key={`h-${y}`}
          points={[
            [-2.52, y, -0.34],
            [2.48, y, -0.34],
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

      {/* Glowing X and Y Axes shifted cleanly left to -2.56 so Krink (~) never touches Y-axis */}
      <Line
        points={[
          [-2.6, 0.01, 0.34],
          [2.52, 0.01, 0.34],
        ]}
        color="#94a3b8"
        lineWidth={2.5}
      />
      <Line
        points={[
          [-2.56, 0.0, 0.34],
          [-2.56, 1.9, 0.34],
        ]}
        color="#94a3b8"
        lineWidth={2.5}
      />

      {/* Glowing Amber Krink Mark (~) Near Origin */}
      {displayKrink && (
        <group>
          <Line
            points={[
              [zigzagLeft, 0.02, 0.38],
              [zigzagLeft + spanZ * 0.25, 0.14 * kRatio + 0.02, 0.38],
              [zigzagLeft + spanZ * 0.5, -0.08 * kRatio + 0.02, 0.38],
              [zigzagLeft + spanZ * 0.75, 0.14 * kRatio + 0.02, 0.38],
              [zigzagRight, 0.02, 0.38],
            ]}
            color="#f59e0b"
            lineWidth={3.5}
          />
          <FacePlate
            text="Krink (~)"
            position={[-2.08, 0.44, 0.04]}
            size={[0.88, 0.26]}
            bgColor="#78350f"
            borderColor="#fbbf24"
            fontPx={43}
          />
        </group>
      )}
    </group>
  );
}

// Mode 1: Continuous Histogram + Krink Mark
function HistogramKrinkView({
  showKrink,
  krinkPct,
  datasetIdx,
}: {
  showKrink: boolean;
  krinkPct?: number;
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

  const kRatio =
    typeof krinkPct === "number"
      ? THREE.MathUtils.clamp(krinkPct / 100, 0, 1)
      : showKrink
        ? 1
        : 0;
  const count = ds.bins.length;
  const maxF = Math.max(...ds.bins.map((b) => b.f));
  const barW = THREE.MathUtils.lerp(0.56, count === 4 ? 0.84 : 0.72, 0.35 + kRatio * 0.65);
  const expandShift = (1 - kRatio) * 0.34;
  const startX = -((count - 1) * barW) / 2 + 0.32 + expandShift;

  return (
    <group>
      <FacePlate
        text={ds.title}
        position={[0, 2.42, 0]}
        size={[4.65, 0.42]}
        bgColor="#042f2e"
        borderColor="#2dd4bf"
        fontPx={43}
      />
      <GraphGridBackdrop showKrink={showKrink} krinkPct={krinkPct} />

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
              position={[wx, h + 0.19, 0.1]}
              size={[0.64, 0.27]}
              bgColor="#0f172a"
              borderColor="#5eead4"
              fontPx={48}
            />
            <FacePlate
              text={b.lbl}
              position={[wx, 0.14, i % 2 === 0 ? 0.72 : 1.16]}
              size={[0.84, 0.28]}
              bgColor="#1e293b"
              borderColor="#94a3b8"
              fontPx={44}
            />
          </group>
        );
      })}
    </group>
  );
}

// Mode 2 & 3: Polygon With Bars (Fig 6.2) vs Direct Coordinates (Fig 6.3 / PS 6.5 / Fig 6.5)
function PolygonView({
  withBars,
  showKrink,
  krinkPct,
  barsOpacityPct = 55,
  polyStepCount,
  datasetIdx,
}: {
  withBars: boolean;
  showKrink: boolean;
  krinkPct?: number;
  barsOpacityPct?: number;
  polyStepCount?: number;
  datasetIdx: number;
}) {
  const modeIdx = ((datasetIdx % 4) + 4) % 4;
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
        : !withBars && modeIdx === 3
          ? {
              title: "Fig 6.5 Weights (p.156): (17.5,0)..(21.5,19)..(24.5,0)",
              marks: [17.5, 18.5, 19.5, 20.5, 21.5, 22.5, 23.5, 24.5],
              freqs: [0, 4, 13, 15, 19, 17, 6, 0],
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
  const startX = -1.38;
  const spanX = 3.55;
  const stepX = spanX / Math.max(1, count - 1);

  const points3D: [number, number, number][] = ds.freqs.map((f, i) => [
    startX + i * stepX,
    f === 0 ? 0.04 : 0.16 + (f / maxF) * 1.42,
    0.18,
  ]);
  const visibleLimit =
    withBars || typeof polyStepCount !== "number"
      ? count
      : THREE.MathUtils.clamp(polyStepCount, 1, count);
  const barAlpha = THREE.MathUtils.clamp(barsOpacityPct / 100, 0, 1);

  return (
    <group>
      <FacePlate
        text={ds.title}
        position={[0, 2.42, 0]}
        size={[4.68, 0.42]}
        bgColor="#042f2e"
        borderColor="#38bdf8"
        fontPx={41}
      />
      <GraphGridBackdrop showKrink={showKrink} krinkPct={krinkPct} />

      {/* Translucent Histogram Bars Controlled by Opacity Slider */}
      {withBars &&
        barAlpha > 0.04 &&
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
                opacity={barAlpha * 0.72}
                roughness={0.35}
              />
            </RoundedBox>
          );
        })}

      {/* Luminous Polygonal Line up to visibleLimit */}
      {visibleLimit >= 2 && (
        <Line points={points3D.slice(0, visibleLimit)} color="#fde047" lineWidth={3.5} />
      )}

      {/* Vertex Spheres & Staggered Non-Overlapping Coordinates */}
      {points3D.slice(0, visibleLimit).map(([px, py, pz], i) => {
        const isZero = ds.freqs[i] === 0;
        const isLastActive = !withBars && visibleLimit < count && i === visibleLimit - 1;
        // Alternate downward vs upward on interior shallow slopes, avoiding collision with a lower right neighbor
        const nextPy = i < count - 1 ? points3D[i + 1][1] : 0;
        const nextAboveY = ds.freqs[i + 1] === 0 ? 0.14 : nextPy + 0.22;
        const collidesBelowWithNext =
          i < count - 1 && py > nextPy && py - 0.30 - nextAboveY < 0.27;
        const placeBelow =
          !isZero &&
          !collidesBelowWithNext &&
          py > 0.65 &&
          i % 2 === 1 &&
          i !== 1 &&
          ds.freqs[i] < maxF;
        const labelY = isZero
          ? 0.14
          : placeBelow
            ? Math.max(0.45, py - 0.30)
            : Math.min(1.88, py + 0.22);
        const labelZ = isZero ? (i === 0 ? 0.78 : 0.96) : placeBelow ? 0.34 : 0.26;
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
              <sphereGeometry args={[isLastActive ? 0.095 : isZero ? 0.065 : 0.075, 16, 16]} />
              <meshStandardMaterial
                color={isLastActive ? "#fb923c" : isZero ? "#fb7185" : "#fde047"}
                emissive={isZero ? "#e11d48" : "#eab308"}
                emissiveIntensity={isLastActive ? 0.85 : 0.55}
              />
            </mesh>
            <FacePlate
              text={`(${ds.marks[i]},${ds.freqs[i]})`}
              position={[px, labelY, labelZ]}
              size={[count >= 8 ? 0.84 : 0.92, 0.26]}
              bgColor={isLastActive ? "#7c2d12" : isZero ? "#881337" : "#0f172a"}
              borderColor={isLastActive ? "#fdba74" : isZero ? "#fda4af" : "#fde047"}
              fontPx={count >= 8 ? 41 : 43}
            />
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
  const startX = -1.34;
  const stepX = 3.55 / Math.max(1, count - 1);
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
        size={[4.68, 0.42]}
        bgColor="#1e1b4b"
        borderColor="#fde047"
        fontPx={41}
      />
      <GraphGridBackdrop showKrink={datasetIdx === 1} />

      <Line points={coords} color="#38bdf8" lineWidth={3.2} />

      {coords.map(([px, py, pz], i) => {
        const pt = ds.pts[i];
        const isFocus = i === clampedFocus;
        // Clamp callout vertically & horizontally so Pt 1 and Pt 7/8 NEVER touch Krink (~) or bottom X labels!
        const calloutX = THREE.MathUtils.clamp(px, -1.05, 1.45);
        const calloutY = Math.max(0.86, Math.min(1.92, py + 0.28));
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
                position={[calloutX, calloutY, 0.38]}
                size={[1.55, 0.32]}
                bgColor="#713f12"
                borderColor="#fde047"
                fontPx={46}
              />
            )}
            <FacePlate
              text={`${pt.x}`}
              position={[px, 0.14, i % 2 === 0 ? 0.74 : 1.12]}
              size={[0.70, 0.28]}
              bgColor={isFocus ? "#042f2e" : "#1e293b"}
              borderColor={isFocus ? "#fde047" : "#64748b"}
              fontPx={48}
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
  krinkPct,
  barsOpacityPct,
  polyStepCount,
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
  }, [mode, showKrink, krinkPct, barsOpacityPct, polyStepCount, datasetIdx, focusVertex, invalidate]);

  return (
    <>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.1} />
      <directionalLight position={[-5, 4, -4]} intensity={0.45} />

      {mode === "histogram_krink" && (
        <HistogramKrinkView showKrink={showKrink} krinkPct={krinkPct} datasetIdx={datasetIdx} />
      )}
      {mode === "polygon_with_bars" && (
        <PolygonView
          withBars={true}
          showKrink={showKrink}
          barsOpacityPct={barsOpacityPct}
          datasetIdx={0}
        />
      )}
      {mode === "polygon_direct" && (
        <PolygonView
          withBars={false}
          showKrink={showKrink}
          polyStepCount={polyStepCount}
          datasetIdx={datasetIdx}
        />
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
