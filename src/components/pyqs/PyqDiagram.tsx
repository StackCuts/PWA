"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n";
import type { PyqDiagramId } from "@/lib/pyqs/types";

export function PyqDiagram({ id }: { id: PyqDiagramId }) {
  const { lang } = useLanguage();
  const isMr = lang === "mr";

  switch (id) {
    case "2024-alg-q2b1-rect":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 360 190"
            className="w-full max-w-[330px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Rectangle ABCD with labeled algebraic side lengths"
          >
            {/* Top label */}
            <text x="180" y="24" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold italic">
              2x + y + 8
            </text>
            {/* Bottom label */}
            <text x="180" y="176" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold italic">
              4x − y
            </text>
            {/* Left label */}
            <text x="48" y="102" textAnchor="end" className="fill-slate-900 text-[13px] font-semibold italic">
              2y
            </text>
            {/* Right label */}
            <text x="308" y="102" textAnchor="start" className="fill-slate-900 text-[13px] font-semibold italic">
              x + 4
            </text>

            {/* Corner labels */}
            <text x="58" y="42" className="fill-slate-900 text-[13px] font-bold">A</text>
            <text x="296" y="42" className="fill-slate-900 text-[13px] font-bold">B</text>
            <text x="296" y="160" className="fill-slate-900 text-[13px] font-bold">C</text>
            <text x="58" y="160" className="fill-slate-900 text-[13px] font-bold">D</text>

            {/* Rectangle */}
            <rect
              x="72"
              y="38"
              width="216"
              height="114"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="2"
            />

            {/* Right angle marks at all 4 corners */}
            <path d="M 72 50 L 84 50 L 84 38" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 276 38 L 276 50 L 288 50" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 276 152 L 276 140 L 288 140" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 72 140 L 84 140 L 84 152" fill="none" stroke="#0f172a" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case "2024-alg-q5-1-pie": {
      const cx = 150;
      const cy = 125;
      const r = 96;
      const deg = (d: number) => (d * Math.PI) / 180;
      const pt = (d: number, rad = r) => [
        cx + rad * Math.cos(deg(d)),
        cy + rad * Math.sin(deg(d)),
      ];

      // Angles matching official SSC March 2024 Q5(i) diagram clockwise from 3 o'clock (0 deg):
      // Football 45 deg: 0 -> 45
      // Hockey 100 deg: 45 -> 145
      // Cricket 160 deg: 145 -> 305
      // Kabaddi 55 deg: 305 -> 360
      const rays = [0, 45, 145, 305];

      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 300 250"
            className="w-full max-w-[290px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Pie diagram of sports expenditure: Cricket 160, Kabaddi 55, Football 45, Hockey 100 degrees"
          >
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            {rays.map((a) => {
              const [x, y] = pt(a);
              return (
                <line
                  key={a}
                  x1={cx}
                  y1={cy}
                  x2={x}
                  y2={y}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
              );
            })}
            <circle cx={cx} cy={cy} r="4.5" fill="#0f172a" />

            {/* Cricket 160° */}
            <g transform="translate(105, 86) rotate(-38)">
              <text x="0" y="0" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
                {isMr ? "क्रिकेट" : "Cricket"}
              </text>
              <text x="0" y="15" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
                160°
              </text>
            </g>

            {/* Kabaddi 55° */}
            <text x="206" y="96" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
              {isMr ? "कबड्डी" : "Kabaddi"}
            </text>
            <text x="206" y="112" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
              55°
            </text>

            {/* Football 45° */}
            <text x="206" y="146" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
              {isMr ? "फुटबॉल" : "Football"}
            </text>
            <text x="206" y="162" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
              45°
            </text>

            {/* Hockey 100° */}
            <text x="135" y="182" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
              {isMr ? "हॉकी" : "Hockey"}
            </text>
            <text x="135" y="198" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
              100°
            </text>
          </svg>
        </div>
      );
    }

    case "2024-alg-q4-2-polygon-sol": {
      // Plot: X = [10, 30, 50, 70, 90, 110], Y = [0, 25, 65, 80, 15, 0]
      const xMap = (val: number) => 46 + ((val - 10) / 100) * 260;
      const yMap = (val: number) => 176 - (val / 90) * 135;
      const pts: [number, number][] = [
        [10, 0],
        [30, 25],
        [50, 65],
        [70, 80],
        [90, 15],
        [110, 0],
      ];
      const polyStr = pts.map(([x, y]) => `${xMap(x)},${yMap(y)}`).join(" ");

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 340 218"
            className="w-full max-w-[330px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Frequency polygon for student marks percentage"
          >
            {/* Grid */}
            {[20, 40, 60, 80].map((v) => (
              <line
                key={v}
                x1="40"
                y1={yMap(v)}
                x2="318"
                y2={yMap(v)}
                stroke="#e2e8f0"
                strokeDasharray="3 3"
              />
            ))}
            {/* Axes */}
            <line x1="40" y1="24" x2="40" y2="176" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="40" y1="176" x2="322" y2="176" stroke="#0f172a" strokeWidth="1.6" />

            {/* Y labels */}
            {[0, 20, 40, 60, 80].map((v) => (
              <text key={v} x="34" y={yMap(v) + 4} textAnchor="end" className="fill-slate-600 text-[9px]">
                {v}
              </text>
            ))}
            {/* X labels */}
            {[10, 30, 50, 70, 90, 110].map((v) => (
              <text key={v} x={xMap(v)} y="191" textAnchor="middle" className="fill-slate-600 text-[9px]">
                {v}
              </text>
            ))}

            {/* Polygon */}
            <polyline
              fill="rgba(16, 185, 129, 0.1)"
              stroke="#059669"
              strokeWidth="2.4"
              points={polyStr}
            />
            {pts.map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <circle cx={xMap(x)} cy={yMap(y)} r="4" fill="#047857" stroke="#ffffff" strokeWidth="1.5" />
                <text
                  x={xMap(x)}
                  y={y === 0 ? yMap(y) - 8 : yMap(y) - 8}
                  textAnchor="middle"
                  className="fill-emerald-900 text-[8.5px] font-bold"
                >
                  ({x},{y})
                </text>
              </g>
            ))}

            <text x="180" y="209" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
              {isMr ? "वर्गमध्य (टक्केवारी)" : "Class Mark (Percentage)"}
            </text>
            <text x="14" y="18" className="fill-slate-700 text-[9px] font-semibold">
              {isMr ? "विद्यार्थी" : "Students"}
            </text>
          </svg>
        </div>
      );
    }

    case "2024-alg-q5-2-graph-sol": {
      // x in [-1, 5], y in [-1, 5] -> center (0,0) at (65, 155), scale 32px/unit
      const ox = 72;
      const oy = 158;
      const u = 30;
      const px = (x: number) => ox + x * u;
      const py = (y: number) => oy - y * u;

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 205"
            className="w-full max-w-[280px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Graph of x + y = 4 forming right isosceles triangle OAB"
          >
            {/* Grid lines */}
            {[1, 2, 3, 4, 5].map((n) => (
              <React.Fragment key={n}>
                <line x1={px(n)} y1="12" x2={px(n)} y2="185" stroke="#f1f5f9" />
                <line x1="30" y1={py(n)} x2="252" y2={py(n)} stroke="#f1f5f9" />
              </React.Fragment>
            ))}

            {/* Shaded triangle OAB */}
            <polygon
              points={`${px(0)},${py(0)} ${px(4)},${py(0)} ${px(0)},${py(4)}`}
              fill="rgba(37, 99, 235, 0.12)"
            />

            {/* Axes */}
            <line x1="30" y1={oy} x2="255" y2={oy} stroke="#0f172a" strokeWidth="1.6" />
            <line x1={ox} y1="12" x2={ox} y2="188" stroke="#0f172a" strokeWidth="1.6" />
            <text x="252" y={oy - 6} className="fill-slate-800 text-[10px] font-bold">X</text>
            <text x={ox + 8} y="20" className="fill-slate-800 text-[10px] font-bold">Y</text>

            {/* Line x + y = 4 passing through (-0.6, 4.6) to (4.6, -0.6) */}
            <line
              x1={px(-0.6)}
              y1={py(4.6)}
              x2={px(4.6)}
              y2={py(-0.6)}
              stroke="#2563eb"
              strokeWidth="2.4"
            />
            <text x={px(2.4)} y={py(2.4) - 6} className="fill-blue-700 text-[10px] font-bold">
              x + y = 4
            </text>

            {/* Key points */}
            <circle cx={px(0)} cy={py(0)} r="3.5" fill="#0f172a" />
            <text x={px(0) - 14} y={py(0) + 12} className="fill-slate-900 text-[9.5px] font-bold">O(0,0)</text>

            <circle cx={px(4)} cy={py(0)} r="4" fill="#1d4ed8" />
            <text x={px(4) - 4} y={py(0) + 14} className="fill-blue-900 text-[9.5px] font-bold">A(4,0)</text>

            <circle cx={px(0)} cy={py(4)} r="4" fill="#1d4ed8" />
            <text x={px(0) + 8} y={py(4) + 3} className="fill-blue-900 text-[9.5px] font-bold">B(0,4)</text>

            <circle cx={px(2)} cy={py(2)} r="3.5" fill="#059669" />
            <text x={px(2) + 8} y={py(2) + 4} className="fill-emerald-800 text-[9px] font-semibold">(2,2)</text>
          </svg>
        </div>
      );
    }

    case "2024-geo-q2a1-inscribed": {
      const cx = 140;
      const cy = 112;
      const r = 70;
      // B at -90 deg (top), A at 150 deg (lower-left), C at 30 deg (lower-right), X at 90 deg (bottom)
      const pt = (deg: number) => [
        cx + r * Math.cos((deg * Math.PI) / 180),
        cy + r * Math.sin((deg * Math.PI) / 180),
      ];
      const [bx, by] = pt(-90);
      const [ax, ay] = pt(150);
      const [cxp, cyp] = pt(30);
      const [xx, xy] = pt(90);
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 212"
            className="w-full max-w-[270px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Circle O with inscribed angle ABC = 60 degrees and central angle AOC"
          >
            <defs>
              <marker id="arrow-geo1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#0f172a" />
              </marker>
            </defs>
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            {/* Rays BA and BC extending past A and C */}
            <line x1={bx} y1={by} x2={ax - 18} y2={ay + 31} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#arrow-geo1)" />
            <line x1={bx} y1={by} x2={cxp + 18} y2={cyp + 31} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#arrow-geo1)" />
            {/* Central angle radii OA and OC */}
            <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#2563eb" strokeWidth="1.7" />
            <line x1={cx} y1={cy} x2={cxp} y2={cyp} stroke="#2563eb" strokeWidth="1.7" />
            <circle cx={cx} cy={cy} r="3" fill="#0f172a" />
            <circle cx={xx} cy={xy} r="2.8" fill="#0f172a" />
            <text x={cx + 5} y={cy - 6} className="fill-slate-900 text-[12px] font-bold">O</text>
            <text x={bx + 7} y={by - 6} className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x={ax - 16} y={ay + 3} className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x={cxp + 8} y={cyp + 3} className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x={xx} y={xy + 15} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">X</text>
          </svg>
        </div>
      );
    }

    case "2024-geo-q2a2-trig":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 175"
            className="w-full max-w-[265px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Right triangle ABC with angle B = 90 degrees and angle C = theta"
          >
            <polygon points="70,30 70,142 222,142" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <path d="M 70 128 L 84 128 L 84 142" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 192 142 A 30 30 0 0 1 198 124" fill="none" stroke="#2563eb" strokeWidth="1.6" />
            <text x="180" y="135" className="fill-blue-700 text-[12px] font-bold italic">θ°</text>
            <text x="64" y="25" className="fill-slate-900 text-[13px] font-bold">A</text>
            <text x="54" y="152" className="fill-slate-900 text-[13px] font-bold">B</text>
            <text x="228" y="152" className="fill-slate-900 text-[13px] font-bold">C</text>
          </svg>
        </div>
      );

    case "2024-geo-q2a3-shaded":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 260 200"
            className="w-full max-w-[245px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Square ABCD with inscribed circle and four shaded corner regions"
          >
            <defs>
              <pattern id="hatch-sq" width="7" height="7" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="7" stroke="#64748b" strokeWidth="1.4" />
              </pattern>
            </defs>
            <rect x="65" y="30" width="130" height="130" fill="url(#hatch-sq)" stroke="#0f172a" strokeWidth="2" />
            <circle cx="130" cy="95" r="65" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
            <text x="52" y="32" className="fill-slate-900 text-[13px] font-bold">A</text>
            <text x="200" y="32" className="fill-slate-900 text-[13px] font-bold">B</text>
            <text x="200" y="168" className="fill-slate-900 text-[13px] font-bold">C</text>
            <text x="52" y="168" className="fill-slate-900 text-[13px] font-bold">D</text>
            <text x="130" y="21" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">
              14 {isMr ? "सेमी" : "cm"}
            </text>
          </svg>
        </div>
      );

    case "2024-geo-q2b3-secants":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 290 200"
            className="w-full max-w-[285px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Circle with two secants from external point M intersecting arcs EF and NS"
          >
            <defs>
              <marker id="arrow-sec" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#0f172a" />
              </marker>
            </defs>
            <circle cx="185" cy="100" r="62" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            {/* Rays from M(38,100) along -18 deg and +18 deg */}
            <line x1="38" y1="100" x2="255" y2="29" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#arrow-sec)" />
            <line x1="38" y1="100" x2="255" y2="171" stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#arrow-sec)" />
            <circle cx="38" cy="100" r="3" fill="#0f172a" />
            <text x="23" y="104" className="fill-slate-900 text-[13px] font-bold">M</text>
            <text x="122" y="64" className="fill-slate-900 text-[12px] font-bold">E</text>
            <text x="215" y="34" className="fill-slate-900 text-[12px] font-bold">N</text>
            <text x="122" y="145" className="fill-slate-900 text-[12px] font-bold">F</text>
            <text x="215" y="176" className="fill-slate-900 text-[12px] font-bold">S</text>
          </svg>
        </div>
      );

    case "2024-geo-q3a1-bpt":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 290 190"
            className="w-full max-w-[275px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with angle bisector ray BD and segment DE parallel to BC"
          >
            <defs>
              <marker id="arrow-bpt" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#2563eb" />
              </marker>
            </defs>
            <polygon points="145,25 58,158 238,158" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            {/* E on AB at 46% from A, D on AC at 46% from A -> y = 86.2 */}
            <line x1="105" y1="86.2" x2="187.8" y2="86.2" stroke="#059669" strokeWidth="1.8" />
            {/* Angle bisector ray B(58,158) through D(187.8, 86.2) extending past D */}
            <line x1="58" y1="158" x2="245" y2="54.5" stroke="#2563eb" strokeWidth="1.7" markerEnd="url(#arrow-bpt)" />
            {/* Angle bisector arcs/dots */}
            <circle cx="84" cy="133" r="2.2" fill="#2563eb" />
            <circle cx="92" cy="149" r="2.2" fill="#2563eb" />
            <text x="145" y="18" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">A</text>
            <text x="44" y="166" className="fill-slate-900 text-[13px] font-bold">B</text>
            <text x="242" y="166" className="fill-slate-900 text-[13px] font-bold">C</text>
            <text x="89" y="88" className="fill-slate-900 text-[12px] font-bold">E</text>
            <text x="193" y="100" className="fill-slate-900 text-[12px] font-bold">D</text>
          </svg>
        </div>
      );

    case "2024-geo-q3a2-chords": {
      const cx = 145;
      const cy = 100;
      const r = 68;
      const pt = (deg: number) => [
        cx + r * Math.cos((deg * Math.PI) / 180),
        cy + r * Math.sin((deg * Math.PI) / 180),
      ];
      const [ax, ay] = pt(210);
      const [bx, by] = pt(68);
      const [cxp, cyp] = pt(145);
      const [dx, dy] = pt(-12);
      // Intersection E of AB and CD
      const denom = (ax - bx) * (cyp - dy) - (ay - by) * (cxp - dx);
      const ex =
        ((ax * by - ay * bx) * (cxp - dx) - (ax - bx) * (cxp * dy - cyp * dx)) / denom;
      const ey =
        ((ax * by - ay * bx) * (cyp - dy) - (ay - by) * (cxp * dy - cyp * dx)) / denom;

      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 198"
            className="w-full max-w-[265px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Circle with center P and intersecting chords AB and CD at E"
          >
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            {/* Chords AB and CD */}
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#0f172a" strokeWidth="1.8" />
            <line x1={cxp} y1={cyp} x2={dx} y2={dy} stroke="#0f172a" strokeWidth="1.8" />
            {/* Dashed construction AC and BD */}
            <line x1={ax} y1={ay} x2={cxp} y2={cyp} stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1={bx} y1={by} x2={dx} y2={dy} stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx={cx} cy={cy} r="3" fill="#0f172a" />
            <circle cx={ex} cy={ey} r="2.8" fill="#dc2626" />
            <text x={cx + 6} y={cy - 4} className="fill-slate-900 text-[12px] font-bold">P</text>
            <text x={ex - 2} y={ey - 8} className="fill-rose-700 text-[12px] font-bold">E</text>
            <text x={ax - 15} y={ay - 2} className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x={bx + 4} y={by + 14} className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x={cxp - 16} y={cyp + 8} className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x={dx + 7} y={dy + 2} className="fill-slate-900 text-[12px] font-bold">D</text>
          </svg>
        </div>
      );
    }

    case "2024-geo-q3b2-construct-sol":
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 330 165"
            className="w-full max-w-[320px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Rough sketch of similar triangles ABC and LMN with side ratio 5:4"
          >
            {/* Triangle ABC (larger) */}
            <polygon points="80,35 28,132 152,132" fill="rgba(16,185,129,0.08)" stroke="#0f172a" strokeWidth="1.8" />
            <path d="M 68 42 Q 80 28 92 42" fill="none" stroke="#059669" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="80" y="25" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">A</text>
            <text x="18" y="140" className="fill-slate-900 text-[11px] font-bold">B</text>
            <text x="155" y="140" className="fill-slate-900 text-[11px] font-bold">C</text>
            <text x="90" y="148" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">6 cm</text>
            <text x="34" y="84" className="fill-slate-700 text-[9.5px]">5.5</text>
            <text x="122" y="84" className="fill-slate-700 text-[9.5px]">4.5</text>

            {/* Triangle LMN (4/5 scale) */}
            <polygon points="244,54 202,132 302,132" fill="rgba(37,99,235,0.08)" stroke="#1d4ed8" strokeWidth="1.8" />
            <path d="M 234 60 Q 244 48 254 60" fill="none" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="244" y="45" textAnchor="middle" className="fill-blue-900 text-[11px] font-bold">L</text>
            <text x="192" y="140" className="fill-blue-900 text-[11px] font-bold">M</text>
            <text x="305" y="140" className="fill-blue-900 text-[11px] font-bold">N</text>
            <text x="252" y="148" textAnchor="middle" className="fill-blue-800 text-[9.5px] font-semibold">4.8 cm</text>
            <text x="206" y="92" className="fill-blue-800 text-[9.5px]">4.4</text>
            <text x="278" y="92" className="fill-blue-800 text-[9.5px]">3.6</text>
          </svg>
        </div>
      );

    case "2024-geo-q3b4-bpt-sol":
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 185"
            className="w-full max-w-[265px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Diagram for Basic Proportionality Theorem in triangle ABC"
          >
            <polygon points="140,22 52,158 228,158" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            {/* Line l parallel to BC at P(96, 90) and Q(184, 90) */}
            <line x1="60" y1="90" x2="220" y2="90" stroke="#059669" strokeWidth="1.8" />
            <text x="225" y="93" className="fill-emerald-700 text-[11px] font-bold italic">l</text>
            {/* Construction diagonals PC and BQ */}
            <line x1="96" y1="90" x2="228" y2="158" stroke="#2563eb" strokeWidth="1.4" strokeDasharray="4 3" />
            <line x1="52" y1="158" x2="184" y2="90" stroke="#2563eb" strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="140" y="16" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="40" y="166" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="233" y="166" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="80" y="86" className="fill-slate-900 text-[12px] font-bold">P</text>
            <text x="190" y="86" className="fill-slate-900 text-[12px] font-bold">Q</text>
          </svg>
        </div>
      );

    case "2024-geo-q4c-tangent-sol": {
      const cx = 105;
      const cy = 100;
      const r = 56;
      // Central angle 110 deg -> OA at -55 deg, OB at +55 deg -> meet at P on right!
      const rad = (55 * Math.PI) / 180;
      const ax = cx + r * Math.cos(-rad);
      const ay = cy + r * Math.sin(-rad);
      const bx = cx + r * Math.cos(rad);
      const by = cy + r * Math.sin(rad);
      // Tangent intersection P: OP = r / cos(55 deg)
      const px = cx + r / Math.cos(rad);
      const py = cy;
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 190"
            className="w-full max-w-[270px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Tangents PA and PB to circle O inclined at 70 degrees with central angle 110 degrees"
          >
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#2563eb" strokeWidth="1.6" />
            <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#2563eb" strokeWidth="1.6" />
            <line x1={ax} y1={ay} x2={px} y2={py} stroke="#059669" strokeWidth="2" />
            <line x1={bx} y1={by} x2={px} y2={py} stroke="#059669" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="3" fill="#0f172a" />
            <circle cx={px} cy={py} r="3" fill="#059669" />
            <text x={cx - 14} y={cy + 4} className="fill-slate-900 text-[12px] font-bold">O</text>
            <text x={ax - 2} y={ay - 8} className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x={bx - 2} y={by + 16} className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x={px + 8} y={py + 4} className="fill-emerald-900 text-[12px] font-bold">P</text>
            <text x={cx + 16} y={cy + 4} className="fill-blue-700 text-[10.5px] font-bold">110°</text>
            <text x={px - 34} y={py + 4} className="fill-emerald-800 text-[10.5px] font-bold">70°</text>
            <text x={cx - 4} y={cy - 26} className="fill-slate-600 text-[9.5px]">3 cm</text>
          </svg>
        </div>
      );
    }

    case "2024-geo-q5a-trap-sol":
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 175"
            className="w-full max-w-[265px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Trapezium ABCD with AB parallel to CD and diagonals intersecting at P"
          >
            {/* A(78,35), B(202,35), C(240,142), D(40,142) */}
            <polygon points="78,35 202,35 240,142 40,142" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <line x1="78" y1="35" x2="240" y2="142" stroke="#2563eb" strokeWidth="1.6" />
            <line x1="202" y1="35" x2="40" y2="142" stroke="#2563eb" strokeWidth="1.6" />
            {/* Exact intersection of AC & BD is at y = 35 + (124/324)*107 = 75.95, x = 140 */}
            <circle cx="140" cy="76" r="3.2" fill="#dc2626" />
            <text x="68" y="30" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="206" y="30" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="245" y="150" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="26" y="150" className="fill-slate-900 text-[12px] font-bold">D</text>
            <text x="140" y="65" textAnchor="middle" className="fill-rose-700 text-[12px] font-bold">P</text>
          </svg>
        </div>
      );

    case "2024-geo-q5b-circle-sol": {
      // Circle center O(125, 92), diameter AOC horizontal: A(60, 92), C(190, 92), tangent AT vertical at A
      const cx = 125;
      const cy = 92;
      const r = 64;
      const ax = cx - r;
      const ay = cy;
      const cxp = cx + r;
      const cyp = cy;
      // B on semicircle at -52 deg
      const bx = cx + r * Math.cos((-52 * Math.PI) / 180);
      const by = cy + r * Math.sin((-52 * Math.PI) / 180);
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 265 190"
            className="w-full max-w-[255px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Circle O with diameter AOC, chord AB, and tangent AT at A"
          >
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            <line x1={ax} y1={ay} x2={cxp} y2={cyp} stroke="#2563eb" strokeWidth="1.8" />
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#0f172a" strokeWidth="1.8" />
            <line x1={bx} y1={by} x2={cxp} y2={cyp} stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="3 3" />
            {/* Tangent AT vertical through A */}
            <line x1={ax} y1="22" x2={ax} y2="168" stroke="#059669" strokeWidth="2" />
            <path d={`M ${ax} ${ay - 12} L ${ax + 12} ${ay - 12} L ${ax + 12} ${ay}`} fill="none" stroke="#059669" strokeWidth="1.4" />
            <circle cx={cx} cy={cy} r="3" fill="#0f172a" />
            <text x={cx - 4} y={cy + 14} className="fill-slate-900 text-[12px] font-bold">O</text>
            <text x={ax - 15} y={ay + 4} className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x={cxp + 8} y={cyp + 4} className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x={bx + 2} y={by - 7} className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x={ax + 8} y="29" className="fill-emerald-800 text-[12px] font-bold">T</text>
          </svg>
        </div>
      );
    }

    case "2026-alg-q3b4-hist-sol": {
      // Heights 135-140:4, 140-145:12, 145-150:16, 150-155:8
      const baseX = 76;
      const baseY = 172;
      const barW = 48;
      const yScale = 7.2; // 16 * 7.2 = 115.2px
      const bars = [
        { label: "135–140", val: 4 },
        { label: "140–145", val: 12 },
        { label: "145–150", val: 16 },
        { label: "150–155", val: 8 },
      ];
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 320 212"
            className="w-full max-w-[310px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Histogram of student heights 135-155 cm with kink mark"
          >
            {/* Grid lines */}
            {[4, 8, 12, 16].map((v) => (
              <line
                key={v}
                x1="40"
                y1={baseY - v * yScale}
                x2="288"
                y2={baseY - v * yScale}
                stroke="#e2e8f0"
                strokeDasharray="3 3"
              />
            ))}

            {/* Axes + X-axis kink mark before 135 */}
            <line x1="40" y1="24" x2="40" y2={baseY} stroke="#0f172a" strokeWidth="1.7" />
            <path
              d={`M 40 ${baseY} L 48 ${baseY} L 53 ${baseY - 6} L 59 ${baseY + 6} L 64 ${baseY} L 292 ${baseY}`}
              fill="none"
              stroke="#0f172a"
              strokeWidth="1.7"
            />

            {/* Y labels */}
            {[0, 4, 8, 12, 16].map((v) => (
              <text key={v} x="33" y={baseY - v * yScale + 3} textAnchor="end" className="fill-slate-600 text-[9px]">
                {v}
              </text>
            ))}

            {/* Bars */}
            {bars.map((b, i) => {
              const x = baseX + i * barW;
              const h = b.val * yScale;
              const y = baseY - h;
              return (
                <g key={b.label}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    fill="rgba(16, 185, 129, 0.22)"
                    stroke="#047857"
                    strokeWidth="1.8"
                  />
                  <text
                    x={x + barW / 2}
                    y={y - 5}
                    textAnchor="middle"
                    className="fill-emerald-900 text-[9.5px] font-bold"
                  >
                    {b.val}
                  </text>
                </g>
              );
            })}

            {/* X ticks */}
            {["135", "140", "145", "150", "155"].map((tick, i) => (
              <text
                key={tick}
                x={baseX + i * barW}
                y={baseY + 13}
                textAnchor="middle"
                className="fill-slate-700 text-[9px] font-semibold"
              >
                {tick}
              </text>
            ))}

            <text x="172" y="203" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
              {isMr ? "उंची (सेमी)" : "Height (cm)"}
            </text>
            <text x="12" y="16" className="fill-slate-700 text-[9px] font-semibold">
              {isMr ? "विद्यार्थी" : "Students"}
            </text>
          </svg>
        </div>
      );
    }

    case "2026-alg-q5-1-pie-sol": {
      const cx = 148;
      const cy = 122;
      const r = 92;
      const deg = (d: number) => (d * Math.PI) / 180;
      const pt = (d: number, rad = r) => [
        cx + rad * Math.cos(deg(d)),
        cy + rad * Math.sin(deg(d)),
      ];
      // Sectors: Bicycle 126°, Bus 54°, Railway 108°, Rickshaw 72° (sum = 360°)
      const slices = [
        { start: -90, span: 126, color: "rgba(16, 185, 129, 0.16)", label: isMr ? "सायकल" : "Bicycle", degTxt: "126°" },
        { start: 36, span: 54, color: "rgba(37, 99, 235, 0.14)", label: isMr ? "बस" : "Bus", degTxt: "54°" },
        { start: 90, span: 108, color: "rgba(245, 158, 11, 0.18)", label: isMr ? "रेल्वे" : "Railway", degTxt: "108°" },
        { start: 198, span: 72, color: "rgba(168, 85, 247, 0.14)", label: isMr ? "रिक्षा" : "Rickshaw", degTxt: "72°" },
      ];

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 296 244"
            className="w-full max-w-[280px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Pie diagram of transport modes: Bicycle 126, Bus 54, Railway 108, Rickshaw 72 degrees"
          >
            {slices.map((s) => {
              const [sx, sy] = pt(s.start);
              const [ex, ey] = pt(s.start + s.span);
              const [lx, ly] = pt(s.start + s.span / 2, r * 0.58);
              const largeArc = s.span > 180 ? 1 : 0;
              return (
                <g key={s.label}>
                  <path
                    d={`M ${cx} ${cy} L ${sx} ${sy} A ${r} ${r} 0 ${largeArc} 1 ${ex} ${ey} Z`}
                    fill={s.color}
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  <text x={lx} y={ly - 3} textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
                    {s.label}
                  </text>
                  <text x={lx} y={ly + 11} textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
                    {s.degTxt}
                  </text>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r="4" fill="#0f172a" />
          </svg>
        </div>
      );
    }

    case "2026-geo-q2a1-tangent-secant": {
      const cx = 132;
      const cy = 118;
      const r = 56;
      // Tangent point S and secant P-Q-R matching PQ:QR = 3.6:6.4 visually
      const px = 216;
      const py = 38;
      const sx = 185;
      const sy = 135;
      const qx = 167;
      const qy = 75;
      const rx = 80;
      const ry = 140;
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 200"
            className="w-full max-w-[270px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Circle with external point P, tangent PS, and secant P-Q-R"
          >
            <defs>
              <marker id="arrow-26-ts" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#0f172a" />
              </marker>
            </defs>
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            {/* Tangent ray from P through S */}
            <line x1={px} y1={py} x2="175" y2="166" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#arrow-26-ts)" />
            {/* Secant ray from P through Q and R */}
            <line x1={px} y1={py} x2="54" y2="160" stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#arrow-26-ts)" />
            <circle cx={px} cy={py} r="3" fill="#0f172a" />
            <circle cx={sx} cy={sy} r="3" fill="#2563eb" />
            <circle cx={qx} cy={qy} r="3" fill="#0f172a" />
            <circle cx={rx} cy={ry} r="3" fill="#0f172a" />
            <text x={px + 7} y={py - 4} className="fill-slate-900 text-[12px] font-bold">P</text>
            <text x={sx + 9} y={sy + 4} className="fill-blue-800 text-[12px] font-bold">S</text>
            <text x={qx - 14} y={qy - 5} className="fill-slate-900 text-[12px] font-bold">Q</text>
            <text x={rx - 15} y={ry - 3} className="fill-slate-900 text-[12px] font-bold">R</text>
          </svg>
        </div>
      );
    }

    case "2026-geo-q2a3-shaded-square":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 205"
            className="w-full max-w-[270px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Square ABCD of side 7 cm with quarter-circle sector D-AXC and shaded outer region"
          >
            <defs>
              <pattern id="hatch-26-sq" width="7" height="7" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="7" stroke="#475569" strokeWidth="1.3" />
              </pattern>
            </defs>
            {/* Base square */}
            <rect x="66" y="28" width="140" height="140" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            {/* Shaded area outside sector D-AXC inside square ABCD */}
            <path
              d="M 66 28 L 66 168 L 206 168 A 140 140 0 0 1 66 28 Z"
              fill="url(#hatch-26-sq)"
              stroke="#0f172a"
              strokeWidth="1.7"
            />
            {/* Redraw sector arc */}
            <path d="M 66 28 A 140 140 0 0 0 206 168" fill="none" stroke="#2563eb" strokeWidth="2.1" />
            <circle cx="107" cy="127" r="2.8" fill="#2563eb" />
            <text x="53" y="31" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="213" y="31" className="fill-slate-900 text-[12px] font-bold">D</text>
            <text x="213" y="173" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="53" y="173" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="94" y="124" className="fill-blue-800 text-[11.5px] font-bold">X</text>
            <text x="215" y="102" className="fill-slate-900 text-[11.5px] font-semibold">
              {isMr ? "7 सेमी" : "7 cm"}
            </text>
          </svg>
        </div>
      );

    case "2026-geo-q2b1-bisector":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 185"
            className="w-full max-w-[270px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle MNP with angle bisector NQ, MN = 25, NP = 40, MQ = 14"
          >
            <polygon points="145,26 48,150 242,150" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            {/* Angle bisector NQ where MQ/QP = 25/40 = 5/8 */}
            <line x1="48" y1="150" x2="182.3" y2="73.7" stroke="#2563eb" strokeWidth="1.9" />
            {/* Equal angle markers (open circles) at N */}
            <circle cx="80" cy="142" r="3" fill="none" stroke="#2563eb" strokeWidth="1.5" />
            <circle cx="74" cy="127" r="3" fill="none" stroke="#2563eb" strokeWidth="1.5" />
            <circle cx="182.3" cy="73.7" r="2.8" fill="#0f172a" />
            <text x="145" y="19" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">M</text>
            <text x="36" y="156" className="fill-slate-900 text-[12px] font-bold">N</text>
            <text x="247" y="156" className="fill-slate-900 text-[12px] font-bold">P</text>
            <text x="190" y="72" className="fill-slate-900 text-[12px] font-bold">Q</text>
            <text x="82" y="84" className="fill-slate-900 text-[11.5px] font-semibold">25</text>
            <text x="145" y="167" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-semibold">40</text>
            <text x="171" y="48" className="fill-slate-900 text-[11.5px] font-semibold">14</text>
          </svg>
        </div>
      );

    case "2026-geo-q2b3-chords": {
      const cx = 140;
      const cy = 98;
      const r = 68;
      const pt = (d: number) => [
        cx + r * Math.cos((d * Math.PI) / 180),
        cy + r * Math.sin((d * Math.PI) / 180),
      ];
      const [mx, my] = pt(-138);
      const [nx, ny] = pt(8);
      const [rx, ry] = pt(168);
      const [sx, sy] = pt(-48);
      // Line-line intersection of MN and RS
      const denom = (mx - nx) * (ry - sy) - (my - ny) * (rx - sx);
      const dx = ((mx * ny - my * nx) * (rx - sx) - (mx - nx) * (rx * sy - ry * sx)) / denom;
      const dy = ((mx * ny - my * nx) * (ry - sy) - (my - ny) * (rx * sy - ry * sx)) / denom;
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 195"
            className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Circle with chords MN and RS intersecting at D"
          >
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <line x1={mx} y1={my} x2={nx} y2={ny} stroke="#0f172a" strokeWidth="1.8" />
            <line x1={rx} y1={ry} x2={sx} y2={sy} stroke="#0f172a" strokeWidth="1.8" />
            <circle cx={dx} cy={dy} r="3" fill="#2563eb" />
            <text x={mx - 15} y={my - 2} className="fill-slate-900 text-[12px] font-bold">M</text>
            <text x={nx + 7} y={ny + 4} className="fill-slate-900 text-[12px] font-bold">N</text>
            <text x={rx - 15} y={ry + 5} className="fill-slate-900 text-[12px] font-bold">R</text>
            <text x={sx + 7} y={sy - 3} className="fill-slate-900 text-[12px] font-bold">S</text>
            <text x={dx + 3} y={dy + 15} textAnchor="middle" className="fill-blue-800 text-[12px] font-bold">D</text>
          </svg>
        </div>
      );
    }

    case "2026-geo-q3a1-parallel":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 185"
            className="w-full max-w-[270px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with segment XY parallel to side AC"
          >
            <polygon points="150,24 46,154 242,154" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            {/* X on AB (BX/BA = 2/5), Y on BC (BY/BC = 2/5) */}
            <line x1="87.6" y1="102" x2="124.4" y2="154" stroke="#2563eb" strokeWidth="1.9" />
            {/* Parallel chevrons on XY and AC */}
            <polyline points="103,121 106,128 99,129" fill="none" stroke="#2563eb" strokeWidth="1.5" />
            <polyline points="193,81 196,88 189,89" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <text x="152" y="18" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="34" y="159" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="247" y="159" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="74" y="99" className="fill-blue-800 text-[12px] font-bold">X</text>
            <text x="124" y="170" textAnchor="middle" className="fill-blue-800 text-[12px] font-bold">Y</text>
          </svg>
        </div>
      );

    case "2026-geo-q3a2-right45":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 270 182"
            className="w-full max-w-[255px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Isosceles right triangle ABC with angle B = 90 degrees, AB = BC, and AC = root 8"
          >
            <polygon points="68,28 68,148 188,148" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <path d="M 68 134 L 82 134 L 82 148" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            {/* Double congruence ticks on AB and BC */}
            <line x1="62" y1="84" x2="74" y2="84" stroke="#2563eb" strokeWidth="1.6" />
            <line x1="62" y1="90" x2="74" y2="90" stroke="#2563eb" strokeWidth="1.6" />
            <line x1="125" y1="142" x2="125" y2="154" stroke="#2563eb" strokeWidth="1.6" />
            <line x1="131" y1="142" x2="131" y2="154" stroke="#2563eb" strokeWidth="1.6" />
            <text x="55" y="30" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="55" y="156" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="194" y="156" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="136" y="82" className="fill-slate-900 text-[12.5px] font-bold">√8</text>
          </svg>
        </div>
      );

    case "2026-geo-q3b1-tangent-sol":
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 185"
            className="w-full max-w-[270px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Circle O with congruent tangent segments PA and PB from external point P"
          >
            <circle cx="94" cy="92" r="56" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="94" y1="92" x2="117.6" y2="41.2" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="94" y1="92" x2="117.6" y2="142.8" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="94" y1="92" x2="226" y2="92" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="226" y1="92" x2="117.6" y2="41.2" stroke="#059669" strokeWidth="2" />
            <line x1="226" y1="92" x2="117.6" y2="142.8" stroke="#059669" strokeWidth="2" />
            {/* Right-angle marks at A and B */}
            <polyline points="113.5,50 122.4,54.2 126.5,45.3" fill="none" stroke="#0f172a" strokeWidth="1.4" />
            <polyline points="113.5,134 122.4,129.8 126.5,138.7" fill="none" stroke="#0f172a" strokeWidth="1.4" />
            <circle cx="94" cy="92" r="3" fill="#0f172a" />
            <circle cx="226" cy="92" r="3" fill="#0f172a" />
            <text x="80" y="96" className="fill-slate-900 text-[11.5px] font-bold">O</text>
            <text x="116" y="34" className="fill-slate-900 text-[11.5px] font-bold">A</text>
            <text x="116" y="158" className="fill-slate-900 text-[11.5px] font-bold">B</text>
            <text x="232" y="96" className="fill-slate-900 text-[11.5px] font-bold">P</text>
          </svg>
        </div>
      );

    case "2026-geo-q3b2-construct-sol":
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 185"
            className="w-full max-w-[270px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Construction of tangents from point P at 5.7 cm to circle of radius 3.5 cm"
          >
            {/* Main circle O (r=52) */}
            <circle cx="88" cy="94" r="52" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            {/* Construction circle centred at M(130.5, 94) with r=42.5 (scaled OP=85) */}
            <circle cx="130.5" cy="94" r="42.5" fill="none" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
            {/* Perpendicular bisector of OP */}
            <line x1="130.5" y1="32" x2="130.5" y2="156" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
            {/* Segment OP */}
            <line x1="88" y1="94" x2="173" y2="94" stroke="#475569" strokeWidth="1.5" />
            {/* Tangents PA and PB: A/B at x = 88 + 52^2/85 = 119.8, y = 94 +- 41.15 */}
            <line x1="173" y1="94" x2="104" y2="40" stroke="#059669" strokeWidth="2" />
            <line x1="173" y1="94" x2="104" y2="148" stroke="#059669" strokeWidth="2" />
            <circle cx="88" cy="94" r="2.8" fill="#0f172a" />
            <circle cx="130.5" cy="94" r="2.5" fill="#475569" />
            <circle cx="173" cy="94" r="2.8" fill="#0f172a" />
            <circle cx="119.8" cy="52.8" r="2.8" fill="#059669" />
            <circle cx="119.8" cy="135.2" r="2.8" fill="#059669" />
            <text x="76" y="98" className="fill-slate-900 text-[11px] font-bold">O</text>
            <text x="134" y="88" className="fill-slate-700 text-[10.5px] font-bold">M</text>
            <text x="179" y="98" className="fill-slate-900 text-[11px] font-bold">P</text>
            <text x="120" y="44" className="fill-emerald-800 text-[11px] font-bold">A</text>
            <text x="120" y="152" className="fill-emerald-800 text-[11px] font-bold">B</text>
            <text x="130" y="170" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
              {isMr ? "त्रिज्या = 3.5 सेमी • OP = 5.7 सेमी" : "r = 3.5 cm • OP = 5.7 cm"}
            </text>
          </svg>
        </div>
      );

    case "2026-geo-q4-1-construct-sol": {
      const ax = 48;
      const ay = 136;
      // AB = 6.3 cm -> 175px; AD = 4.5 cm -> 125px (5/7); angle A = 50°; AC = 5.6 cm -> 155px; AE = 4 cm -> 111px
      const bx = ax + 175;
      const by = ay;
      const dx = ax + 125;
      const dy = ay;
      const rad = (50 * Math.PI) / 180;
      const cxp = ax + 155 * Math.cos(rad);
      const cyp = ay - 155 * Math.sin(rad);
      const ex = ax + 111 * Math.cos(rad);
      const ey = ay - 111 * Math.sin(rad);
      const rayDeg = (30 * Math.PI) / 180;
      const step = 14.5;
      const pts = [1, 2, 3, 4, 5, 6, 7].map((i) => ({
        i,
        x: ax + i * step * Math.cos(rayDeg),
        y: ay + i * step * Math.sin(rayDeg),
      }));
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 218"
            className="w-full max-w-[270px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Construction of triangle ADE similar to triangle ABC with scale factor 5:7"
          >
            {/* Outer Triangle ABC */}
            <polygon
              points={`${ax},${ay} ${bx},${by} ${cxp},${cyp}`}
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            {/* Inner Triangle ADE highlighted */}
            <polygon
              points={`${ax},${ay} ${dx},${dy} ${ex},${ey}`}
              fill="rgba(16, 185, 129, 0.14)"
              stroke="#059669"
              strokeWidth="2"
            />
            {/* Acute construction ray below AB */}
            <line
              x1={ax}
              y1={ay}
              x2={ax + 124 * Math.cos(rayDeg)}
              y2={ay + 124 * Math.sin(rayDeg)}
              stroke="#64748b"
              strokeWidth="1.3"
            />
            {pts.map((p) => (
              <g key={p.i}>
                <circle cx={p.x} cy={p.y} r="2.2" fill="#475569" />
                <text x={p.x - 4} y={p.y + 11} className="fill-slate-600 text-[8.5px]">
                  A{p.i}
                </text>
              </g>
            ))}
            <line x1={pts[6].x} y1={pts[6].y} x2={bx} y2={by} stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1={pts[4].x} y1={pts[4].y} x2={dx} y2={dy} stroke="#059669" strokeWidth="1.4" strokeDasharray="3 2" />
            <text x={ax - 13} y={ay + 4} className="fill-slate-900 text-[11px] font-bold">A</text>
            <text x={bx + 5} y={by + 4} className="fill-slate-900 text-[11px] font-bold">B</text>
            <text x={cxp + 4} y={cyp - 2} className="fill-slate-900 text-[11px] font-bold">C</text>
            <text x={dx} y={dy - 6} textAnchor="middle" className="fill-emerald-800 text-[11px] font-bold">D</text>
            <text x={ex - 13} y={ey - 2} className="fill-emerald-800 text-[11px] font-bold">E</text>
            <text x={ax + 22} y={ay - 8} className="fill-blue-700 text-[9.5px] font-semibold">50°</text>
          </svg>
        </div>
      );
    }

    case "2026-geo-q5-1-circle-sol": {
      const cx = 140;
      const cy = 102;
      const r = 64;
      const pt = (d: number) => [cx + r * Math.cos((d * Math.PI) / 180), cy + r * Math.sin((d * Math.PI) / 180)];
      const [px, py] = pt(150);
      const [qx, qy] = pt(30);
      const [xx, xy] = pt(-95);
      const [yx, yy] = pt(90);
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 198"
            className="w-full max-w-[260px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Circle O with chord PQ, central angle POQ, inscribed angle PXQ on major arc, and PYQ on minor arc"
          >
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            <line x1={px} y1={py} x2={qx} y2={qy} stroke="#0f172a" strokeWidth="1.8" />
            {/* Central angle POQ */}
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="#2563eb" strokeWidth="1.6" />
            <line x1={cx} y1={cy} x2={qx} y2={qy} stroke="#2563eb" strokeWidth="1.6" />
            {/* Inscribed angles PXQ and PYQ */}
            <polyline points={`${px},${py} ${xx},${xy} ${qx},${qy}`} fill="none" stroke="#059669" strokeWidth="1.6" />
            <polyline points={`${px},${py} ${yx},${yy} ${qx},${qy}`} fill="none" stroke="#d97706" strokeWidth="1.6" />
            <circle cx={cx} cy={cy} r="3" fill="#0f172a" />
            <text x={cx + 6} y={cy - 4} className="fill-slate-900 text-[11px] font-bold">O</text>
            <text x={px - 14} y={py + 4} className="fill-slate-900 text-[11px] font-bold">P</text>
            <text x={qx + 7} y={qy + 4} className="fill-slate-900 text-[11px] font-bold">Q</text>
            <text x={xx} y={xy - 7} textAnchor="middle" className="fill-emerald-800 text-[11px] font-bold">X</text>
            <text x={yx} y={yy + 14} textAnchor="middle" className="fill-amber-700 text-[11px] font-bold">Y</text>
          </svg>
        </div>
      );
    }

    case "2026-geo-q5-2-eagles-sol":
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 320 198"
            className="w-full max-w-[310px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Two eagles at height 10 root 3 m viewed at 60 and 30 degree elevation angles: same-side 20 m or opposite-side 40 m"
          >
            {/* Case 1 (Top): Same side of boy B -> distance = 30 - 10 = 20 m */}
            <text x="10" y="15" className="fill-emerald-800 text-[9.5px] font-bold">
              {isMr ? "स्थिती १ (एकाच बाजूला): 30 − 10 = 20 मी" : "Case 1 (Same side): 30 − 10 = 20 m"}
            </text>
            <line x1="20" y1="84" x2="295" y2="84" stroke="#64748b" strokeWidth="1.5" />
            {/* B at 40, A (near) at 110, D (far) at 250 -> h=44 */}
            <line x1="40" y1="84" x2="110" y2="40" stroke="#2563eb" strokeWidth="1.6" />
            <line x1="40" y1="84" x2="250" y2="40" stroke="#059669" strokeWidth="1.6" />
            <line x1="110" y1="40" x2="110" y2="84" stroke="#94a3b8" strokeDasharray="3 2" />
            <line x1="250" y1="40" x2="250" y2="84" stroke="#94a3b8" strokeDasharray="3 2" />
            <line x1="110" y1="33" x2="250" y2="33" stroke="#0f172a" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="40" cy="84" r="2.8" fill="#0f172a" />
            <circle cx="110" cy="40" r="3" fill="#2563eb" />
            <circle cx="250" cy="40" r="3" fill="#059669" />
            <text x="36" y="96" className="fill-slate-900 text-[9px] font-bold">B</text>
            <text x="106" y="37" className="fill-blue-800 text-[9px] font-bold">E₁</text>
            <text x="255" y="37" className="fill-emerald-800 text-[9px] font-bold">E₂</text>
            <text x="180" y="29" textAnchor="middle" className="fill-slate-900 text-[9px] font-bold">20 m</text>
            <text x="53" y="67" className="fill-blue-700 text-[8.5px] font-semibold">60°</text>
            <text x="148" y="79" className="fill-emerald-700 text-[8.5px] font-semibold">30°</text>
            <text x="255" y="66" className="fill-slate-700 text-[8.5px]">10√3</text>

            {/* Case 2 (Bottom): Opposite sides of boy B -> distance = 10 + 30 = 40 m */}
            <text x="10" y="114" className="fill-emerald-800 text-[9.5px] font-bold">
              {isMr ? "स्थिती २ (विरुद्ध बाजूंना): 10 + 30 = 40 मी" : "Case 2 (Opposite sides): 10 + 30 = 40 m"}
            </text>
            <line x1="20" y1="184" x2="295" y2="184" stroke="#64748b" strokeWidth="1.5" />
            {/* E1 at 48, B at 112, E2 at 272 -> h=44 */}
            <line x1="112" y1="184" x2="48" y2="140" stroke="#2563eb" strokeWidth="1.6" />
            <line x1="112" y1="184" x2="272" y2="140" stroke="#059669" strokeWidth="1.6" />
            <line x1="48" y1="140" x2="48" y2="184" stroke="#94a3b8" strokeDasharray="3 2" />
            <line x1="272" y1="140" x2="272" y2="184" stroke="#94a3b8" strokeDasharray="3 2" />
            <line x1="48" y1="133" x2="272" y2="133" stroke="#0f172a" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="112" cy="184" r="2.8" fill="#0f172a" />
            <circle cx="48" cy="140" r="3" fill="#2563eb" />
            <circle cx="272" cy="140" r="3" fill="#059669" />
            <text x="109" y="195" className="fill-slate-900 text-[9px] font-bold">B</text>
            <text x="34" y="137" className="fill-blue-800 text-[9px] font-bold">E₁</text>
            <text x="276" y="137" className="fill-emerald-800 text-[9px] font-bold">E₂</text>
            <text x="160" y="129" textAnchor="middle" className="fill-slate-900 text-[9px] font-bold">40 m</text>
            <text x="72" y="179" className="fill-blue-700 text-[8.5px] font-semibold">60°</text>
            <text x="175" y="179" className="fill-emerald-700 text-[8.5px] font-semibold">30°</text>
          </svg>
        </div>
      );

    case "2025-alg-q4-3-hist-sol": {
      // Marks 0-10:25, 10-20:20, 20-30:30, 30-40:40, 40-50:65
      const baseX = 48;
      const baseY = 176;
      const barW = 46;
      const yScale = 2.05; // 65 * 2.05 = 133.25px
      const bars = [
        { label: "0–10", val: 25 },
        { label: "10–20", val: 20 },
        { label: "20–30", val: 30 },
        { label: "30–40", val: 40 },
        { label: "40–50", val: 65 },
      ];
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 320 214"
            className="w-full max-w-[310px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Histogram of Mathematics marks 0 to 50 with frequencies 25, 20, 30, 40, 65"
          >
            {[20, 40, 60].map((v) => (
              <line
                key={v}
                x1={baseX}
                y1={baseY - v * yScale}
                x2="294"
                y2={baseY - v * yScale}
                stroke="#e2e8f0"
                strokeDasharray="3 3"
              />
            ))}
            <line x1={baseX} y1="22" x2={baseX} y2={baseY} stroke="#0f172a" strokeWidth="1.7" />
            <line x1={baseX} y1={baseY} x2="296" y2={baseY} stroke="#0f172a" strokeWidth="1.7" />

            {[0, 20, 40, 60].map((v) => (
              <text key={v} x={baseX - 6} y={baseY - v * yScale + 3} textAnchor="end" className="fill-slate-600 text-[9px]">
                {v}
              </text>
            ))}

            {bars.map((b, i) => {
              const x = baseX + i * barW;
              const h = b.val * yScale;
              const y = baseY - h;
              return (
                <g key={b.label}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    fill="rgba(16, 185, 129, 0.22)"
                    stroke="#047857"
                    strokeWidth="1.8"
                  />
                  <text
                    x={x + barW / 2}
                    y={y - 4}
                    textAnchor="middle"
                    className="fill-emerald-900 text-[9.5px] font-bold"
                  >
                    {b.val}
                  </text>
                </g>
              );
            })}

            {["0", "10", "20", "30", "40", "50"].map((tick, i) => (
              <text
                key={tick}
                x={baseX + i * barW}
                y={baseY + 13}
                textAnchor="middle"
                className="fill-slate-700 text-[9px] font-semibold"
              >
                {tick}
              </text>
            ))}

            <text x="166" y="205" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
              {isMr ? "गुण" : "Marks"}
            </text>
            <text x="12" y="15" className="fill-slate-700 text-[9px] font-semibold">
              {isMr ? "विद्यार्थी" : "Students"}
            </text>
          </svg>
        </div>
      );
    }

    case "2025-alg-q5-1-graph-sol": {
      // x in [-1, 7], y in [-3, 9]; origin at (56, 168), u = 22px (x), uy = 17px (y)
      const ox = 58;
      const oy = 158;
      const ux = 29;
      const uy = 16;
      const px = (x: number) => ox + x * ux;
      const py = (y: number) => oy - y * uy;
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 300 218"
            className="w-full max-w-[290px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Graphs of 2x = y + 2 and 4x + 3y = 24 forming triangle ABC with X-axis of area 10"
          >
            {/* Subtle grid */}
            {[1, 2, 3, 4, 5, 6].map((gx) => (
              <line key={`gx-${gx}`} x1={px(gx)} y1="18" x2={px(gx)} y2="202" stroke="#f1f5f9" />
            ))}
            {[-2, 2, 4, 6, 8].map((gy) => (
              <line key={`gy-${gy}`} x1="22" y1={py(gy)} x2="275" y2={py(gy)} stroke="#f1f5f9" />
            ))}

            {/* Shaded triangle ABC: A(1,0), B(6,0), C(3,4) */}
            <polygon
              points={`${px(1)},${py(0)} ${px(6)},${py(0)} ${px(3)},${py(4)}`}
              fill="rgba(16, 185, 129, 0.16)"
            />
            {/* Height CM */}
            <line x1={px(3)} y1={py(4)} x2={px(3)} y2={py(0)} stroke="#047857" strokeWidth="1.3" strokeDasharray="3 3" />

            {/* Axes */}
            <line x1="20" y1={oy} x2="278" y2={oy} stroke="#0f172a" strokeWidth="1.6" />
            <line x1={ox} y1="16" x2={ox} y2="205" stroke="#0f172a" strokeWidth="1.6" />
            <text x="272" y={oy - 6} className="fill-slate-800 text-[9.5px] font-bold">X</text>
            <text x={ox + 6} y="22" className="fill-slate-800 text-[9.5px] font-bold">Y</text>

            {/* Line 1: y = 2x - 2 from (-0.5, -3) to (4.5, 7) */}
            <line x1={px(-0.5)} y1={py(-3)} x2={px(4.4)} y2={py(6.8)} stroke="#2563eb" strokeWidth="2" />
            <text x={px(3.5)} y={py(6.2)} className="fill-blue-700 text-[9px] font-bold">2x = y + 2</text>

            {/* Line 2: 4x + 3y = 24 from (-0.6, 8.8) to (6.9, -1.2) */}
            <line x1={px(-0.4)} y1={py(8.53)} x2={px(6.8)} y2={py(-1.07)} stroke="#059669" strokeWidth="2" />
            <text x={px(4.3)} y={py(2.8)} className="fill-emerald-800 text-[9px] font-bold">4x + 3y = 24</text>

            {/* Key points */}
            <circle cx={px(1)} cy={py(0)} r="3.5" fill="#1d4ed8" />
            <text x={px(1) - 10} y={py(0) + 13} className="fill-blue-900 text-[9px] font-bold">A(1,0)</text>

            <circle cx={px(6)} cy={py(0)} r="3.5" fill="#047857" />
            <text x={px(6) - 22} y={py(0) + 13} className="fill-emerald-900 text-[9px] font-bold">B(6,0)</text>

            <circle cx={px(3)} cy={py(4)} r="3.8" fill="#dc2626" />
            <text x={px(3) + 6} y={py(4) - 4} className="fill-rose-700 text-[9.5px] font-bold">C(3,4)</text>

            <text x={px(3) + 4} y={py(2)} className="fill-emerald-800 text-[8.5px] font-semibold">h=4</text>
          </svg>
        </div>
      );
    }

    case "2025-alg-q5-2-pie": {
      const cx = 148;
      const cy = 122;
      const r = 92;
      const deg = (d: number) => (d * Math.PI) / 180;
      const pt = (d: number, rad = r) => [
        cx + rad * Math.cos(deg(d)),
        cy + rad * Math.sin(deg(d)),
      ];
      // Sectors: B 30% (108°), O 45% (162°), AB 5% (18°), A 20% (72°)
      const slices = [
        { start: -90, span: 108, color: "rgba(37, 99, 235, 0.14)", label: "B", pct: "30%" },
        { start: 18, span: 162, color: "rgba(16, 185, 129, 0.16)", label: "O", pct: "45%" },
        { start: 180, span: 18, color: "rgba(245, 158, 11, 0.22)", label: "AB", pct: "5%" },
        { start: 198, span: 72, color: "rgba(168, 85, 247, 0.14)", label: "A", pct: "20%" },
      ];
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 296 244"
            className="w-full max-w-[280px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Pie diagram of blood groups: O 45%, B 30%, A 20%, AB 5%"
          >
            {slices.map((s) => {
              const [sx, sy] = pt(s.start);
              const [ex, ey] = pt(s.start + s.span);
              const radFrac = s.span < 25 ? 0.72 : 0.56;
              const [lx, ly] = pt(s.start + s.span / 2, r * radFrac);
              const largeArc = s.span > 180 ? 1 : 0;
              return (
                <g key={s.label}>
                  <path
                    d={`M ${cx} ${cy} L ${sx} ${sy} A ${r} ${r} 0 ${largeArc} 1 ${ex} ${ey} Z`}
                    fill={s.color}
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  <text
                    x={lx}
                    y={s.span < 25 ? ly + 3 : ly - 3}
                    textAnchor="middle"
                    className={`fill-slate-900 font-bold ${s.span < 25 ? "text-[9px]" : "text-[11px]"}`}
                  >
                    {s.span < 25 ? `${s.label} ${s.pct}` : s.label}
                  </text>
                  {s.span >= 25 && (
                    <text x={lx} y={ly + 12} textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
                      {s.pct}
                    </text>
                  )}
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r="4" fill="#0f172a" />
          </svg>
        </div>
      );
    }

    case "2025-geo-q1b1-tri":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 260 165"
            className="w-full max-w-[250px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with segment AD to D on base BC"
          >
            <polygon points="124,24 40,138 222,138" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <line x1="124" y1="24" x2="104" y2="138" stroke="#2563eb" strokeWidth="1.8" />
            <text x="124" y="18" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="27" y="144" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="104" y="153" textAnchor="middle" className="fill-blue-800 text-[12px] font-bold">D</text>
            <text x="227" y="144" className="fill-slate-900 text-[12px] font-bold">C</text>
          </svg>
        </div>
      );

    case "2025-geo-q1b2-geom-mean":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 270 168"
            className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Right triangle MNP with angle N = 90 degrees and altitude NQ to hypotenuse MP"
          >
            {/* Right triangle at N(62, 134): M(62, 34), P(212, 134); altitude foot Q on MP: t = 100^2/(100^2+150^2) = 10000/32500 = 4/13 -> Q(108.15, 64.77) */}
            <polygon points="62,34 62,134 212,134" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <line x1="62" y1="134" x2="108.2" y2="64.8" stroke="#2563eb" strokeWidth="1.8" />
            {/* Right-angle square at N */}
            <path d="M 62 120 L 76 120 L 76 134" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            {/* Right-angle square at Q along QM and QN */}
            <polyline points="101.8,55.5 92.6,61.7 99,71.2" fill="none" stroke="#2563eb" strokeWidth="1.4" />
            <text x="48" y="34" className="fill-slate-900 text-[12px] font-bold">M</text>
            <text x="48" y="142" className="fill-slate-900 text-[12px] font-bold">N</text>
            <text x="218" y="142" className="fill-slate-900 text-[12px] font-bold">P</text>
            <text x="114" y="59" className="fill-blue-800 text-[12px] font-bold">Q</text>
          </svg>
        </div>
      );

    case "2025-geo-q2a1-sector": {
      const cx = 140;
      const cy = 96;
      const r = 68;
      // P at center; A at 135 deg, B at 45 deg (angle APB = 90 deg at bottom)
      const [ax, ay] = [cx + r * Math.cos((135 * Math.PI) / 180), cy + r * Math.sin((135 * Math.PI) / 180)];
      const [bx, by] = [cx + r * Math.cos((45 * Math.PI) / 180), cy + r * Math.sin((45 * Math.PI) / 180)];
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 192"
            className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Circle P with chord AB subtending 90 degrees at centre P and minor arc AXB"
          >
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <path
              d={`M ${cx} ${cy} L ${ax} ${ay} A ${r} ${r} 0 0 0 ${bx} ${by} Z`}
              fill="rgba(37, 99, 235, 0.12)"
              stroke="#2563eb"
              strokeWidth="1.8"
            />
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#0f172a" strokeWidth="1.7" />
            {/* Right-angle mark at P rotated 45 deg down */}
            <polyline points="131,105 140,114 149,105" fill="none" stroke="#2563eb" strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r="3" fill="#0f172a" />
            <line x1={cx} y1={cy + r - 4} x2={cx} y2={cy + r + 4} stroke="#2563eb" strokeWidth="1.6" />
            <text x={cx} y={cy - 8} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">P</text>
            <text x={ax - 15} y={ay + 5} className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x={bx + 7} y={by + 5} className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x={cx} y={cy + r + 16} textAnchor="middle" className="fill-blue-800 text-[12px] font-bold">X</text>
          </svg>
        </div>
      );
    }

    case "2025-geo-q2a2-chords": {
      const cx = 140;
      const cy = 96;
      const r = 68;
      const pt = (d: number) => [cx + r * Math.cos((d * Math.PI) / 180), cy + r * Math.sin((d * Math.PI) / 180)];
      const [mx, my] = pt(-136);
      const [nx, ny] = pt(20);
      const [rx, ry] = pt(156);
      const [sx, sy] = pt(-42);
      const denom = (mx - nx) * (ry - sy) - (my - ny) * (rx - sx);
      const dx = ((mx * ny - my * nx) * (rx - sx) - (mx - nx) * (rx * sy - ry * sx)) / denom;
      const dy = ((mx * ny - my * nx) * (ry - sy) - (my - ny) * (rx * sy - ry * sx)) / denom;
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 192"
            className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Circle with chords MN and RS intersecting at D"
          >
            <circle cx={cx} cy={cy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <line x1={mx} y1={my} x2={nx} y2={ny} stroke="#0f172a" strokeWidth="1.8" />
            <line x1={rx} y1={ry} x2={sx} y2={sy} stroke="#0f172a" strokeWidth="1.8" />
            <circle cx={dx} cy={dy} r="3" fill="#2563eb" />
            <text x={mx - 15} y={my - 2} className="fill-slate-900 text-[12px] font-bold">M</text>
            <text x={nx + 7} y={ny + 5} className="fill-slate-900 text-[12px] font-bold">N</text>
            <text x={rx - 14} y={ry + 5} className="fill-slate-900 text-[12px] font-bold">R</text>
            <text x={sx + 7} y={sy - 3} className="fill-slate-900 text-[12px] font-bold">S</text>
            <text x={dx} y={dy + 15} textAnchor="middle" className="fill-blue-800 text-[12px] font-bold">D</text>
          </svg>
        </div>
      );
    }

    case "2025-geo-q2a3-tree":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 270 176"
            className="w-full max-w-[255px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Right triangle ABC with BC = 10 m and elevation angle BCA = 60 degrees"
          >
            <polygon points="196,26 196,144 62,144" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <path d="M 196 130 L 182 130 L 182 144" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 94 144 A 32 32 0 0 0 84 124" fill="none" stroke="#2563eb" strokeWidth="1.6" />
            <text x="198" y="21" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="202" y="150" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="48" y="150" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="95" y="135" className="fill-blue-700 text-[11px] font-bold">60°</text>
            <text x="129" y="162" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-semibold">
              {isMr ? "10 मी." : "10 m"}
            </text>
          </svg>
        </div>
      );

    case "2025-geo-q2b1-bpt":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 260 165"
            className="w-full max-w-[250px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with segment DE parallel to base BC"
          >
            <polygon points="122,22 44,142 216,142" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <line x1="92.8" y1="67" x2="157.3" y2="67" stroke="#2563eb" strokeWidth="1.8" />
            <text x="122" y="16" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="31" y="148" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="221" y="148" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="77" y="68" className="fill-blue-800 text-[12px] font-bold">D</text>
            <text x="164" y="68" className="fill-blue-800 text-[12px] font-bold">E</text>
          </svg>
        </div>
      );

    case "2025-geo-q2b2-306090":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 270 168"
            className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Right triangle RSP with angle S = 90 degrees, angle P = 30 degrees, and RP = 12"
          >
            <polygon points="62,32 62,138 220,138" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <path d="M 62 124 L 76 124 L 76 138" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 186 138 A 34 34 0 0 1 192 120" fill="none" stroke="#2563eb" strokeWidth="1.6" />
            <text x="54" y="27" className="fill-slate-900 text-[12px] font-bold">R</text>
            <text x="54" y="152" className="fill-slate-900 text-[12px] font-bold">S</text>
            <text x="226" y="144" className="fill-slate-900 text-[12px] font-bold">P</text>
            <text x="148" y="78" className="fill-slate-900 text-[12px] font-bold">12</text>
            <text x="172" y="131" className="fill-blue-700 text-[11px] font-bold">30°</text>
          </svg>
        </div>
      );

    case "2025-geo-q2b3-tangent": {
      const dx = 172;
      const dy = 96;
      const r = 56;
      const cx = 42;
      const cy = 96;
      // Tangent points A & B from C(42, 96) to D(172, 96), dist = 130, cos(a) = 56/130 = 0.4308 (64.5 deg)
      const [ax, ay] = [dx - (r * r) / 130, dy - r * Math.sqrt(1 - (r / 130) ** 2)];
      const [bx, by] = [dx - (r * r) / 130, dy + r * Math.sqrt(1 - (r / 130) ** 2)];
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 270 188"
            className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Circle D touching sides of angle ACB at A and B"
          >
            <defs>
              <marker id="arrow-25-tan" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#0f172a" />
              </marker>
            </defs>
            <circle cx={dx} cy={dy} r={r} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <line x1={dx} y1={dy} x2={ax} y2={ay} stroke="#2563eb" strokeWidth="1.6" />
            <line x1={dx} y1={dy} x2={bx} y2={by} stroke="#2563eb" strokeWidth="1.6" />
            <line x1={cx} y1={cy} x2={ax + 38} y2={ay - 18} stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#arrow-25-tan)" />
            <line x1={cx} y1={cy} x2={bx + 38} y2={by + 18} stroke="#0f172a" strokeWidth="1.8" markerEnd="url(#arrow-25-tan)" />
            <circle cx={dx} cy={dy} r="3" fill="#0f172a" />
            <text x={dx + 7} y={dy + 4} className="fill-slate-900 text-[12px] font-bold">D</text>
            <text x={cx - 14} y={cy + 4} className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x={ax - 6} y={ay - 10} className="fill-blue-800 text-[12px] font-bold">A</text>
            <text x={bx - 6} y={by + 17} className="fill-blue-800 text-[12px] font-bold">B</text>
          </svg>
        </div>
      );
    }

    case "2025-geo-q3a1-parallel":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 270 172"
            className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with segment XY parallel to side AC"
          >
            <polygon points="148,22 44,148 232,148" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            <line x1="85.6" y1="97.6" x2="119.2" y2="148" stroke="#2563eb" strokeWidth="1.9" />
            <text x="150" y="16" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="31" y="154" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="237" y="154" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="72" y="95" className="fill-blue-800 text-[12px] font-bold">X</text>
            <text x="119" y="164" textAnchor="middle" className="fill-blue-800 text-[12px] font-bold">Y</text>
          </svg>
        </div>
      );

    case "2025-geo-q3a2-rhombus":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 280 172"
            className="w-full max-w-[270px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Rhombus PQRS with diagonals PR and QS intersecting at T"
          >
            {/* Parallelogram/rhombus: P(84,32), S(214,32), R(184,136), Q(54,136) */}
            <polygon points="84,32 214,32 184,136 54,136" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            {/* Diagonals PR and QS intersecting at T(134, 84) */}
            <line x1="84" y1="32" x2="184" y2="136" stroke="#2563eb" strokeWidth="1.6" />
            <line x1="214" y1="32" x2="54" y2="136" stroke="#2563eb" strokeWidth="1.6" />
            {/* Congruency ticks on all 4 sides */}
            <line x1="149" y1="26" x2="149" y2="38" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="119" y1="130" x2="119" y2="142" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="63" y1="81" x2="75" y2="87" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="193" y1="81" x2="205" y2="87" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="134" cy="84" r="2.8" fill="#2563eb" />
            <text x="74" y="27" className="fill-slate-900 text-[12px] font-bold">P</text>
            <text x="219" y="27" className="fill-slate-900 text-[12px] font-bold">S</text>
            <text x="188" y="148" className="fill-slate-900 text-[12px] font-bold">R</text>
            <text x="41" y="146" className="fill-slate-900 text-[12px] font-bold">Q</text>
            <text x="134" y="74" textAnchor="middle" className="fill-blue-800 text-[11.5px] font-bold">T</text>
          </svg>
        </div>
      );

    case "2025-geo-q3b2-tangent-sol":
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 185"
            className="w-full max-w-[270px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Circle A with congruent tangent segments DP and DQ from external point D"
          >
            <circle cx="94" cy="92" r="56" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="94" y1="92" x2="117.6" y2="41.2" stroke="#0f172a" strokeWidth="1.6" strokeDasharray="3 2" />
            <line x1="94" y1="92" x2="117.6" y2="142.8" stroke="#0f172a" strokeWidth="1.6" strokeDasharray="3 2" />
            <line x1="94" y1="92" x2="226" y2="92" stroke="#64748b" strokeWidth="1.5" />
            <line x1="226" y1="92" x2="117.6" y2="41.2" stroke="#059669" strokeWidth="2" />
            <line x1="226" y1="92" x2="117.6" y2="142.8" stroke="#059669" strokeWidth="2" />
            <polyline points="113.5,50 122.4,54.2 126.5,45.3" fill="none" stroke="#0f172a" strokeWidth="1.4" />
            <polyline points="113.5,134 122.4,129.8 126.5,138.7" fill="none" stroke="#0f172a" strokeWidth="1.4" />
            <circle cx="94" cy="92" r="3" fill="#0f172a" />
            <circle cx="226" cy="92" r="3" fill="#0f172a" />
            <text x="80" y="96" className="fill-slate-900 text-[11.5px] font-bold">A</text>
            <text x="116" y="34" className="fill-slate-900 text-[11.5px] font-bold">P</text>
            <text x="116" y="158" className="fill-slate-900 text-[11.5px] font-bold">Q</text>
            <text x="232" y="96" className="fill-slate-900 text-[11.5px] font-bold">D</text>
          </svg>
        </div>
      );

    case "2025-geo-q3b3-construct-sol":
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 185"
            className="w-full max-w-[270px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Construction of tangents QR and QS from point Q at 7.3 cm to circle P of radius 4.1 cm"
          >
            {/* Circle P r=50, PQ = 50*(7.3/4.1) = 89 -> P(88, 94), Q(177, 94), M(132.5, 94) */}
            <circle cx="88" cy="94" r="50" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="132.5" cy="94" r="44.5" fill="none" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
            <line x1="132.5" y1="30" x2="132.5" y2="158" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="88" y1="94" x2="177" y2="94" stroke="#475569" strokeWidth="1.5" />
            {/* Intersection points R, S: x = 88 + 2500/89 = 116.09, y = 94 +- sqrt(2500 - 28.09^2) = 94 +- 41.36 */}
            <line x1="177" y1="94" x2="98" y2="39" stroke="#059669" strokeWidth="2" />
            <line x1="177" y1="94" x2="98" y2="149" stroke="#059669" strokeWidth="2" />
            <circle cx="88" cy="94" r="2.8" fill="#0f172a" />
            <circle cx="132.5" cy="94" r="2.5" fill="#475569" />
            <circle cx="177" cy="94" r="2.8" fill="#0f172a" />
            <circle cx="116.1" cy="52.6" r="2.8" fill="#059669" />
            <circle cx="116.1" cy="135.4" r="2.8" fill="#059669" />
            <text x="76" y="98" className="fill-slate-900 text-[11px] font-bold">P</text>
            <text x="139" y="88" className="fill-slate-700 text-[10.5px] font-bold">M</text>
            <text x="183" y="98" className="fill-slate-900 text-[11px] font-bold">Q</text>
            <text x="115" y="44" className="fill-emerald-800 text-[11px] font-bold">R</text>
            <text x="115" y="154" className="fill-emerald-800 text-[11px] font-bold">S</text>
            <text x="132" y="172" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
              {isMr ? "त्रिज्या = 4.1 सेमी • PQ = 7.3 सेमी" : "r = 4.1 cm • PQ = 7.3 cm"}
            </text>
          </svg>
        </div>
      );

    case "2025-geo-q4-1-sim":
      return (
        <div className="my-3 flex justify-center">
          <svg
            viewBox="0 0 260 168"
            className="w-full max-w-[250px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with DE parallel to BC where A is bottom-left, B is top, C is bottom-right"
          >
            {/* Matches question figure: B top, A bottom-left, C bottom-right; D on AB, E on AC */}
            <polygon points="90,26 42,142 216,142" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            {/* D at 45% from A toward B, E at 45% from A toward C -> DE || BC */}
            <line x1="66" y1="84" x2="129" y2="142" stroke="#2563eb" strokeWidth="1.9" />
            <text x="86" y="19" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="29" y="148" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="221" y="148" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="53" y="84" className="fill-blue-800 text-[12px] font-bold">D</text>
            <text x="129" y="157" textAnchor="middle" className="fill-blue-800 text-[12px] font-bold">E</text>
          </svg>
        </div>
      );

    case "2025-geo-q4-2-construct-sol":
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 320 175"
            className="w-full max-w-[310px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Construction of triangle ABC (3.6, 4, 4.2 cm) and larger similar triangle PQR (5.4, 6, 6.3 cm)"
          >
            {/* Left: ABC (BC = 4 -> 80px) */}
            <polygon points="56,64 26,136 106,136" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
            <text x="53" y="57" className="fill-slate-900 text-[10.5px] font-bold">A</text>
            <text x="16" y="141" className="fill-slate-900 text-[10.5px] font-bold">B</text>
            <text x="109" y="141" className="fill-slate-900 text-[10.5px] font-bold">C</text>
            <text x="20" y="96" className="fill-slate-700 text-[9px]">3.6</text>
            <text x="90" y="96" className="fill-slate-700 text-[9px]">4.2</text>
            <text x="66" y="150" textAnchor="middle" className="fill-slate-700 text-[9px]">
              {isMr ? "4 सेमी" : "4 cm"}
            </text>

            {/* Right: PQR (QR = 6 -> 120px) */}
            <polygon points="215,28 170,136 290,136" fill="rgba(16, 185, 129, 0.14)" stroke="#059669" strokeWidth="2" />
            <text x="212" y="21" className="fill-emerald-900 text-[10.5px] font-bold">P</text>
            <text x="159" y="141" className="fill-emerald-900 text-[10.5px] font-bold">Q</text>
            <text x="294" y="141" className="fill-emerald-900 text-[10.5px] font-bold">R</text>
            <text x="172" y="78" className="fill-emerald-800 text-[9px] font-semibold">5.4</text>
            <text x="263" y="78" className="fill-emerald-800 text-[9px] font-semibold">6.3</text>
            <text x="230" y="150" textAnchor="middle" className="fill-emerald-800 text-[9px] font-semibold">
              {isMr ? "6 सेमी" : "6 cm"}
            </text>
          </svg>
        </div>
      );

    case "2025-geo-q5-1-semi-sol": {
      // Rectangle ABCD: A(60, 42), B(228, 42), C(228, 168), D(60, 168) -> AB = 12 (168px), AD = 9 (126px), r = 63
      // Semicircle inside on AD: center M(60, 105), r=63; BD from B(228, 42) to D(60, 168)
      // Intersection X on BD satisfies BX = 9.6 / 15 = 0.64 of BD from B:
      // X = (228 + 0.64*(60-228), 42 + 0.64*(168-42)) = (120.48, 122.64)
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 205"
            className="w-full max-w-[270px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Rectangle ABCD with AB = 12 cm, AD = 9 cm, semicircle AXD on diameter AD cutting diagonal BD at X"
          >
            <rect x="60" y="42" width="168" height="126" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.9" />
            {/* Right-angle square at A */}
            <path d="M 60 56 L 74 56 L 74 42" fill="none" stroke="#0f172a" strokeWidth="1.4" />
            {/* Semicircle AXD inside on diameter AD (radius = 63, top A -> bottom D clockwise sweep=1) */}
            <path d="M 60 42 A 63 63 0 0 1 60 168" fill="rgba(16, 185, 129, 0.14)" stroke="#059669" strokeWidth="2" />
            {/* Diagonal BD */}
            <line x1="228" y1="42" x2="60" y2="168" stroke="#2563eb" strokeWidth="1.8" />
            <circle cx="120.5" cy="122.6" r="3.4" fill="#dc2626" />
            <text x="48" y="44" className="fill-slate-900 text-[11.5px] font-bold">A</text>
            <text x="234" y="44" className="fill-slate-900 text-[11.5px] font-bold">B</text>
            <text x="234" y="172" className="fill-slate-900 text-[11.5px] font-bold">C</text>
            <text x="48" y="172" className="fill-slate-900 text-[11.5px] font-bold">D</text>
            <text x="125" y="135" className="fill-rose-700 text-[11.5px] font-bold">X</text>
            <text x="144" y="34" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
              {isMr ? "12 सेमी" : "12 cm"}
            </text>
            <text x="36" y="108" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
              {isMr ? "9 सेमी" : "9 cm"}
            </text>
          </svg>
        </div>
      );
    }

    case "2023-alg-q4-2-polygon-sol": {
      const xMap = (val: number) => 68 + ((val - 100) / 1200) * 242;
      const yMap = (val: number) => 178 - (val / 500) * 140;
      const pts: [number, number][] = [
        [100, 0],
        [300, 240],
        [500, 300],
        [700, 450],
        [900, 350],
        [1100, 160],
        [1300, 0],
      ];
      const polyStr = pts.map(([x, y]) => `${xMap(x)},${yMap(y)}`).join(" ");

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 340 226"
            className="w-full max-w-[340px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Frequency polygon for monthly electricity bill"
          >
            {/* Horizontal grid */}
            {[100, 200, 300, 400, 500].map((v) => (
              <line
                key={v}
                x1="44"
                y1={yMap(v)}
                x2="320"
                y2={yMap(v)}
                stroke="#e2e8f0"
                strokeDasharray="3 3"
              />
            ))}
            {/* Axes with X-axis kink mark */}
            <line x1="44" y1="26" x2="44" y2="178" stroke="#0f172a" strokeWidth="1.6" />
            <path
              d="M44 178 L49 178 L52 173 L56 183 L59 178 L322 178"
              fill="none"
              stroke="#0f172a"
              strokeWidth="1.6"
            />
            <text x="38" y="191" textAnchor="end" className="fill-slate-700 text-[9px] font-bold">
              O
            </text>

            {/* Y labels */}
            {[0, 100, 200, 300, 400, 500].map((v) => (
              <text key={v} x="39" y={yMap(v) + 3.5} textAnchor="end" className="fill-slate-600 text-[8.5px]">
                {v}
              </text>
            ))}

            {/* X labels */}
            {[100, 300, 500, 700, 900, 1100, 1300].map((v) => (
              <text key={v} x={xMap(v)} y="193" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
                {v}
              </text>
            ))}

            {/* Polygon */}
            <polyline
              fill="rgba(16, 185, 129, 0.1)"
              stroke="#059669"
              strokeWidth="2.3"
              points={polyStr}
            />
            {pts.map(([x, y]) => {
              const dx = x === 900 || x === 1100 ? 8 : x === 1300 ? -4 : 0;
              return (
                <g key={`${x}-${y}`}>
                  <circle cx={xMap(x)} cy={yMap(y)} r="3.8" fill="#047857" stroke="#ffffff" strokeWidth="1.4" />
                  <text
                    x={xMap(x) + dx}
                    y={yMap(y) - 8}
                    textAnchor={x === 1300 ? "end" : "middle"}
                    className="fill-emerald-950 text-[8px] font-bold"
                  >
                    ({x},{y})
                  </text>
                </g>
              );
            })}

            <text x="184" y="213" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
              {isMr ? "वर्गमध्य : वीज बिले (₹)" : "Class Mark : Electricity Bill (₹)"}
            </text>
            <text x="12" y="16" className="fill-slate-700 text-[8.5px] font-semibold">
              {isMr ? "Y: कुटुंबे" : "Y: Families"}
            </text>
          </svg>
        </div>
      );
    }

    case "2023-alg-q5-1-graph-sol": {
      const xMap = (x: number) => 48 + (x + 1) * 40;
      const yMap = (y: number) => 162 - y * 36;

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 320 220"
            className="w-full max-w-[320px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Graph of x + 2y = 4 and triangle formed with axes"
          >
            {/* Grid */}
            {[-1, 0, 1, 2, 3, 4, 5].map((gx) => (
              <line
                key={`gx-${gx}`}
                x1={xMap(gx)}
                y1={yMap(3.2)}
                x2={xMap(gx)}
                y2={yMap(-0.8)}
                stroke="#e2e8f0"
                strokeDasharray="2 2"
              />
            ))}
            {[0, 1, 2, 3].map((gy) => (
              <line
                key={`gy-${gy}`}
                x1={xMap(-0.8)}
                y1={yMap(gy)}
                x2={xMap(5)}
                y2={yMap(gy)}
                stroke="#e2e8f0"
                strokeDasharray="2 2"
              />
            ))}

            {/* Shaded triangle OAB */}
            <polygon
              points={`${xMap(0)},${yMap(0)} ${xMap(4)},${yMap(0)} ${xMap(0)},${yMap(2)}`}
              fill="rgba(16, 185, 129, 0.16)"
            />

            {/* Coordinate axes */}
            <line x1={xMap(-0.8)} y1={yMap(0)} x2={xMap(5.1)} y2={yMap(0)} stroke="#0f172a" strokeWidth="1.6" />
            <line x1={xMap(0)} y1={yMap(3.3)} x2={xMap(0)} y2={yMap(-0.8)} stroke="#0f172a" strokeWidth="1.6" />

            {/* Tick labels */}
            {[1, 2, 3, 4, 5].map((x) => (
              <text key={`tx-${x}`} x={xMap(x)} y={yMap(0) + 12} textAnchor="middle" className="fill-slate-600 text-[9px]">
                {x}
              </text>
            ))}
            {[1, 2, 3].map((y) => (
              <text key={`ty-${y}`} x={xMap(0) - 7} y={yMap(y) + 3} textAnchor="end" className="fill-slate-600 text-[9px]">
                {y}
              </text>
            ))}
            <text x={xMap(0) - 6} y={yMap(0) + 12} textAnchor="end" className="fill-slate-700 text-[9px] font-bold">
              O(0,0)
            </text>
            <text x={xMap(5.1) + 4} y={yMap(0) + 3} className="fill-slate-700 text-[9.5px] font-bold">
              X
            </text>
            <text x={xMap(0) + 5} y={yMap(3.3) + 6} className="fill-slate-700 text-[9.5px] font-bold">
              Y
            </text>

            {/* Line x + 2y = 4 */}
            <line
              x1={xMap(-0.8)}
              y1={yMap(2.4)}
              x2={xMap(4.8)}
              y2={yMap(-0.4)}
              stroke="#059669"
              strokeWidth="2.4"
            />

            {/* Points */}
            <circle cx={xMap(0)} cy={yMap(2)} r="4" fill="#047857" stroke="#ffffff" strokeWidth="1.4" />
            <text x={xMap(0) + 8} y={yMap(2) - 5} className="fill-emerald-950 text-[9.5px] font-bold">
              B(0, 2)
            </text>

            <circle cx={xMap(2)} cy={yMap(1)} r="4" fill="#047857" stroke="#ffffff" strokeWidth="1.4" />
            <text x={xMap(2) + 8} y={yMap(1) - 6} className="fill-emerald-950 text-[9.5px] font-bold">
              (2, 1)
            </text>

            <circle cx={xMap(4)} cy={yMap(0)} r="4" fill="#047857" stroke="#ffffff" strokeWidth="1.4" />
            <text x={xMap(4) + 2} y={yMap(0) - 8} textAnchor="middle" className="fill-emerald-950 text-[9.5px] font-bold">
              A(4, 0)
            </text>

            <text x="208" y="42" className="fill-emerald-800 text-[10px] font-extrabold">
              x + 2y = 4
            </text>
            <text x="160" y="206" textAnchor="middle" className="fill-emerald-900 text-[10px] font-bold">
              {isMr ? "A(△AOB) = ½ × 4 × 2 = 4 चौ. एकक" : "Area(△AOB) = ½ × 4 × 2 = 4 sq. units"}
            </text>
          </svg>
        </div>
      );
    }

    case "2023-alg-q5-2-pie-sol": {
      const cx = 148;
      const cy = 104;
      const r = 80;
      const polar = (deg: number) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
      };
      const slicePath = (start: number, end: number) => {
        const [x1, y1] = polar(start);
        const [x2, y2] = polar(end);
        const largeArc = end - start > 180 ? 1 : 0;
        return `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
      };

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 300 212"
            className="w-full max-w-[300px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Pie diagram showing Pizza 140°, Burgers 120°, Chips 100°"
          >
            {/* Pizza: 0 -> 140 */}
            <path d={slicePath(0, 140)} fill="#fed7aa" stroke="#ea580c" strokeWidth="1.6" />
            {/* Burgers: 140 -> 260 */}
            <path d={slicePath(140, 260)} fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
            {/* Chips: 260 -> 360 */}
            <path d={slicePath(260, 360)} fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.6" />

            {/* Pizza label (mid 70°) */}
            <text x="192" y="88" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
              {isMr ? "पिझ्झा" : "Pizza"}
            </text>
            <text x="192" y="102" textAnchor="middle" className="fill-orange-900 text-[11px] font-extrabold">
              140°
            </text>

            {/* Burgers label (mid 200°) */}
            <text x="132" y="148" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
              {isMr ? "बर्गर" : "Burgers"}
            </text>
            <text x="132" y="162" textAnchor="middle" className="fill-sky-900 text-[11px] font-extrabold">
              120°
            </text>

            {/* Chips label (mid 310°) */}
            <text x="114" y="70" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
              {isMr ? "चिप्स्" : "Chips"}
            </text>
            <text x="114" y="84" textAnchor="middle" className="fill-emerald-900 text-[11px] font-extrabold">
              100°
            </text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q2a-1-inscribed": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 220 190"
            className="w-full max-w-[230px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Inscribed triangle LMN with angle L = 35 degrees"
          >
            <circle cx="110" cy="96" r="64" fill="none" stroke="#1e293b" strokeWidth="1.8" />
            <circle cx="110" cy="96" r="2.8" fill="#0f172a" />
            <polygon
              points="104,32.3 73.3,148.4 146.7,148.4"
              fill="rgba(59, 130, 246, 0.05)"
              stroke="#0f172a"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M 98 55 A 22 22 0 0 0 112.5 53.5" fill="none" stroke="#2563eb" strokeWidth="1.6" />
            <text x="108" y="72" textAnchor="middle" className="fill-blue-700 text-[11px] font-extrabold">
              35°
            </text>
            <text x="103" y="23" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
              L
            </text>
            <text x="61" y="160" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">
              M
            </text>
            <text x="158" y="160" textAnchor="start" className="fill-slate-900 text-[12px] font-bold">
              N
            </text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q2b-1-trapezium": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 146"
            className="w-full max-w-[280px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Trapezium ABCD with PQ parallel to AB and DC"
          >
            <polygon
              points="74,28 206,28 242,120 42,120"
              fill="rgba(59, 130, 246, 0.05)"
              stroke="#0f172a"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <line x1="56.2" y1="79" x2="226" y2="79" stroke="#2563eb" strokeWidth="1.8" />
            <text x="68" y="21" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">
              A
            </text>
            <text x="212" y="21" textAnchor="start" className="fill-slate-900 text-[12px] font-bold">
              B
            </text>
            <text x="45" y="83" textAnchor="end" className="fill-blue-800 text-[12px] font-bold">
              P
            </text>
            <text x="235" y="83" textAnchor="start" className="fill-blue-800 text-[12px] font-bold">
              Q
            </text>
            <text x="34" y="133" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">
              D
            </text>
            <text x="249" y="133" textAnchor="start" className="fill-slate-900 text-[12px] font-bold">
              C
            </text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q2b-3-arc": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 220 192"
            className="w-full max-w-[230px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Circle with centre C and concyclic points G, D, E, F"
          >
            <circle cx="110" cy="96" r="64" fill="none" stroke="#1e293b" strokeWidth="1.8" />
            <line x1="110" y1="96" x2="47" y2="84.9" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="110" y1="96" x2="98.9" y2="159" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="110" y1="96" x2="165.4" y2="128" stroke="#0f172a" strokeWidth="1.6" />
            <circle cx="110" cy="96" r="3" fill="#0f172a" />
            <circle cx="47" cy="84.9" r="3.2" fill="#0f172a" />
            <circle cx="98.9" cy="159" r="3.2" fill="#0f172a" />
            <circle cx="165.4" cy="128" r="3.2" fill="#0f172a" />
            <circle cx="155.3" cy="50.7" r="3.2" fill="#0f172a" />

            <text x="117" y="90" className="fill-slate-900 text-[11.5px] font-bold">
              C
            </text>
            <text x="36" y="86" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">
              D
            </text>
            <text x="96" y="176" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
              E
            </text>
            <text x="176" y="135" className="fill-slate-900 text-[12px] font-bold">
              F
            </text>
            <text x="164" y="45" className="fill-slate-900 text-[12px] font-bold">
              G
            </text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q2b-5-elevation-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 170"
            className="w-full max-w-[280px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Angle of elevation 45 degrees from 50m distance to temple top"
          >
            <polygon
              points="62,138 220,138 220,30"
              fill="rgba(16, 185, 129, 0.1)"
              stroke="#0f172a"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M 206 138 L 206 124 L 220 124" fill="none" stroke="#0f172a" strokeWidth="1.4" />
            <path d="M 88 138 A 26 26 0 0 0 82.8 123.7" fill="none" stroke="#059669" strokeWidth="1.6" />
            <text x="97" y="132" className="fill-emerald-800 text-[10.5px] font-bold">
              45°
            </text>
            <text x="228" y="30" className="fill-slate-900 text-[11.5px] font-bold">
              A
            </text>
            <text x="228" y="142" className="fill-slate-900 text-[11.5px] font-bold">
              B
            </text>
            <text x="50" y="142" className="fill-slate-900 text-[11.5px] font-bold">
              C
            </text>
            <text x="142" y="155" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
              {isMr ? "50 मी" : "50 m"}
            </text>
            <text x="230" y="88" className="fill-emerald-800 text-[10.5px] font-bold">
              {isMr ? "h = 50 मी" : "h = 50 m"}
            </text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q3a-1-bisector": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 176"
            className="w-full max-w-[290px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle PQR with median PM and angle bisectors MX and MY"
          >
            <polygon
              points="116,28 44,146 236,146"
              fill="rgba(59, 130, 246, 0.04)"
              stroke="#0f172a"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Median PM */}
            <line x1="116" y1="28" x2="140" y2="146" stroke="#0f172a" strokeWidth="1.6" />
            {/* Angle bisectors MX & MY */}
            <line x1="140" y1="146" x2="75.9" y2="93.7" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="140" y1="146" x2="182.8" y2="93.7" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Line XY extending past sides */}
            <line x1="50" y1="93.7" x2="228" y2="93.7" stroke="#059669" strokeWidth="1.6" />
            <polyline points="56,90 48,93.7 56,97.4" fill="none" stroke="#059669" strokeWidth="1.5" />
            <polyline points="222,90 230,93.7 222,97.4" fill="none" stroke="#059669" strokeWidth="1.5" />
            {/* Equal tick marks on QM & MR */}
            <line x1="89" y1="141" x2="89" y2="151" stroke="#0f172a" strokeWidth="1.4" />
            <line x1="93" y1="141" x2="93" y2="151" stroke="#0f172a" strokeWidth="1.4" />
            <line x1="187" y1="141" x2="187" y2="151" stroke="#0f172a" strokeWidth="1.4" />
            <line x1="191" y1="141" x2="191" y2="151" stroke="#0f172a" strokeWidth="1.4" />
            {/* Angle markers at M */}
            <circle cx="127" cy="127" r="2.2" fill="none" stroke="#2563eb" strokeWidth="1.2" />
            <circle cx="118" cy="138" r="2.2" fill="none" stroke="#2563eb" strokeWidth="1.2" />
            <text x="148" y="128" className="fill-rose-600 text-[9px] font-bold">×</text>
            <text x="157" y="139" className="fill-rose-600 text-[9px] font-bold">×</text>

            <text x="116" y="20" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
              P
            </text>
            <text x="35" y="152" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">
              Q
            </text>
            <text x="140" y="163" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
              M
            </text>
            <text x="245" y="152" className="fill-slate-900 text-[12px] font-bold">
              R
            </text>
            <text x="68" y="87" textAnchor="end" className="fill-emerald-900 text-[12px] font-bold">
              X
            </text>
            <text x="190" y="87" className="fill-emerald-900 text-[12px] font-bold">
              Y
            </text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q3a-2-midpoint": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 300 72"
            className="w-full max-w-[300px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Segment AB with midpoint P(x, y), A(-4, 2), B(6, 2)"
          >
            <line x1="46" y1="36" x2="254" y2="36" stroke="#0f172a" strokeWidth="2" />
            <circle cx="46" cy="36" r="3.8" fill="#0f172a" />
            <circle cx="150" cy="36" r="3.8" fill="#2563eb" />
            <circle cx="254" cy="36" r="3.8" fill="#0f172a" />
            {/* Midpoint tick marks */}
            <line x1="94" y1="31" x2="99" y2="41" stroke="#475569" strokeWidth="1.4" />
            <line x1="99" y1="31" x2="104" y2="41" stroke="#475569" strokeWidth="1.4" />
            <line x1="196" y1="31" x2="201" y2="41" stroke="#475569" strokeWidth="1.4" />
            <line x1="201" y1="31" x2="206" y2="41" stroke="#475569" strokeWidth="1.4" />

            <text x="150" y="21" textAnchor="middle" className="fill-blue-800 text-[11px] font-bold">
              P(x, y)
            </text>
            <text x="46" y="57" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
              A(-4, 2)
            </text>
            <text x="254" y="57" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
              B(6, 2)
            </text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q3b-1-apollonius-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 174"
            className="w-full max-w-[280px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with median AP"
          >
            <polygon
              points="108,30 44,142 236,142"
              fill="rgba(16, 185, 129, 0.08)"
              stroke="#0f172a"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <line x1="108" y1="30" x2="140" y2="142" stroke="#059669" strokeWidth="2" />
            <line x1="89" y1="137" x2="89" y2="147" stroke="#0f172a" strokeWidth="1.4" />
            <line x1="187" y1="137" x2="187" y2="147" stroke="#0f172a" strokeWidth="1.4" />
            <text x="108" y="21" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
              A
            </text>
            <text x="35" y="148" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">
              B
            </text>
            <text x="140" y="159" textAnchor="middle" className="fill-emerald-900 text-[12px] font-bold">
              P
            </text>
            <text x="245" y="148" className="fill-slate-900 text-[12px] font-bold">
              C
            </text>
            <text x="90" y="159" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
              BP = 9
            </text>
            <text x="190" y="159" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
              PC = 9
            </text>
            <text x="134" y="114" className="fill-emerald-800 text-[10px] font-bold">
              AP = 7
            </text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q3b-2-theorem-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 220 192"
            className="w-full max-w-[230px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Angles PQR and PSR inscribed in the same arc"
          >
            <circle cx="110" cy="96" r="64" fill="none" stroke="#1e293b" strokeWidth="1.8" />
            <circle cx="110" cy="96" r="2.6" fill="#0f172a" />
            {/* P(56,130), R(164,130), Q(66,49), S(148,44) */}
            <polyline points="56,130 66,49 164,130" fill="none" stroke="#059669" strokeWidth="1.8" />
            <polyline points="56,130 148,44 164,130" fill="none" stroke="#2563eb" strokeWidth="1.8" />
            {/* Highlight intercepted arc PTR */}
            <path d="M 56 130 A 64 64 0 0 0 164 130" fill="none" stroke="#d97706" strokeWidth="3" />
            <text x="116" y="95" className="fill-slate-700 text-[10.5px] font-bold">C</text>
            <text x="45" y="138" textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">P</text>
            <text x="174" y="138" className="fill-slate-900 text-[11.5px] font-bold">R</text>
            <text x="58" y="42" textAnchor="end" className="fill-emerald-900 text-[11.5px] font-bold">Q</text>
            <text x="155" y="38" className="fill-blue-900 text-[11.5px] font-bold">S</text>
            <text x="110" y="175" textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">T</text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q3b-3-tangent-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 184"
            className="w-full max-w-[280px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Parallel tangents l and m at endpoints P and Q of diameter PQ"
          >
            <circle cx="140" cy="92" r="54" fill="rgba(16, 185, 129, 0.06)" stroke="#1e293b" strokeWidth="1.8" />
            <circle cx="140" cy="92" r="2.8" fill="#0f172a" />
            {/* Diameter PQ */}
            <line x1="140" y1="38" x2="140" y2="146" stroke="#2563eb" strokeWidth="1.8" />
            {/* Parallel tangents l at P and m at Q */}
            <line x1="36" y1="38" x2="244" y2="38" stroke="#059669" strokeWidth="2" />
            <line x1="36" y1="146" x2="244" y2="146" stroke="#059669" strokeWidth="2" />
            {/* Right-angle markers */}
            <path d="M 140 50 L 152 50 L 152 38" fill="none" stroke="#0f172a" strokeWidth="1.4" />
            <path d="M 140 134 L 152 134 L 152 146" fill="none" stroke="#0f172a" strokeWidth="1.4" />

            <text x="147" y="96" className="fill-slate-900 text-[11px] font-bold">O</text>
            <text x="140" y="29" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">P</text>
            <text x="140" y="164" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">Q</text>
            <text x="252" y="42" className="fill-emerald-800 text-[11.5px] font-bold italic">l</text>
            <text x="252" y="150" className="fill-emerald-800 text-[11.5px] font-bold italic">m</text>
            <text x="132" y="72" textAnchor="end" className="fill-blue-800 text-[9.5px] font-semibold">
              {isMr ? "3.3 सेमी" : "3.3 cm"}
            </text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q4-1-sim-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 260 170"
            className="w-full max-w-[260px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with segment DE parallel to BC"
          >
            {/* Triangle ADE (area 1x) */}
            <polygon points="122,26 84,96 176,96" fill="rgba(16, 185, 129, 0.16)" stroke="none" />
            {/* Trapezium DBCE (area 2x) */}
            <polygon points="84,96 176,96 218,148 56,148" fill="rgba(245, 158, 11, 0.14)" stroke="none" />
            <polygon points="122,26 56,148 218,148" fill="none" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="84" y1="96" x2="176" y2="96" stroke="#059669" strokeWidth="1.8" />
            <text x="122" y="18" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">A</text>
            <text x="74" y="99" textAnchor="end" className="fill-emerald-900 text-[11.5px] font-bold">D</text>
            <text x="184" y="99" className="fill-emerald-900 text-[11.5px] font-bold">E</text>
            <text x="46" y="153" textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">B</text>
            <text x="226" y="153" className="fill-slate-900 text-[11.5px] font-bold">C</text>
            <text x="128" y="80" textAnchor="middle" className="fill-emerald-900 text-[9.5px] font-bold">1x</text>
            <text x="134" y="128" textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">2x</text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q4-2-construct-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 226"
            className="w-full max-w-[290px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Construction of triangle SVU similar to triangle SHR in ratio 5:3"
          >
            {/* Outer triangle SVU */}
            <polygon
              points="34,126 134,32.7 234,126"
              fill="rgba(59, 130, 246, 0.05)"
              stroke="#059669"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Inner triangle SHR */}
            <line x1="94" y1="70" x2="154" y2="126" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="34" y1="126" x2="262" y2="126" stroke="#64748b" strokeWidth="1.1" />
            <line x1="34" y1="126" x2="154" y2="14" stroke="#64748b" strokeWidth="1.1" />

            {/* Auxiliary ray SX with 5 equal parts */}
            <line x1="34" y1="126" x2="178" y2="216" stroke="#475569" strokeWidth="1.3" />
            {[1, 2, 3, 4, 5].map((k) => {
              const ax = 34 + k * 23.74;
              const ay = 126 + k * 14.84;
              return (
                <g key={k}>
                  <circle cx={ax} cy={ay} r="2.4" fill="#0f172a" />
                  <text x={ax - 4} y={ay + 13} textAnchor="middle" className="fill-slate-700 text-[8.5px] font-bold">
                    A{k}
                  </text>
                </g>
              );
            })}
            {/* Parallel guides A3R & A5U */}
            <line x1="105.2" y1="170.5" x2="154" y2="126" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="152.7" y1="200.2" x2="234" y2="126" stroke="#059669" strokeWidth="1.6" strokeDasharray="3 2" />

            <text x="23" y="130" textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">S</text>
            <text x="86" y="64" textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">H</text>
            <text x="128" y="25" textAnchor="end" className="fill-emerald-900 text-[11.5px] font-bold">V</text>
            <text x="155" y="118" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">R</text>
            <text x="238" y="118" className="fill-emerald-900 text-[11.5px] font-bold">U</text>
            <text x="182" y="218" className="fill-slate-700 text-[10px] font-bold">X</text>
          </svg>
        </div>
      );
    }

    case "2023-geo-q5-1-excircle": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 184"
            className="w-full max-w-[290px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with circle touching side BC at P and extended sides AB, AC at M, N"
          >
            {/* Excircle */}
            <circle cx="170.5" cy="92" r="46" fill="rgba(59, 130, 246, 0.04)" stroke="#1e293b" strokeWidth="1.8" />
            <circle cx="170.5" cy="92" r="2.6" fill="#0f172a" />
            {/* Diverging tangent rays AC-N and AB-M */}
            <line x1="36" y1="92" x2="256" y2="11.9" stroke="#0f172a" strokeWidth="1.7" />
            <line x1="36" y1="92" x2="256" y2="172.1" stroke="#0f172a" strokeWidth="1.7" />
            {/* Ray arrowheads */}
            <polyline points="248,10.5 258,11.2 251,18.2" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <polyline points="251,165.8 258,172.8 248,173.5" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            {/* Side BC touching circle at P */}
            <line x1="124.5" y1="59.8" x2="124.5" y2="124.2" stroke="#0f172a" strokeWidth="1.8" />
            {/* Contact dots P, N, M */}
            <circle cx="124.5" cy="92" r="3" fill="#2563eb" />
            <circle cx="154.8" cy="48.8" r="3" fill="#2563eb" />
            <circle cx="154.8" cy="135.2" r="3" fill="#2563eb" />

            <text x="26" y="96" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="119" y="51" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="119" y="139" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="114" y="96" textAnchor="end" className="fill-blue-800 text-[11.5px] font-bold">P</text>
            <text x="155" y="38" textAnchor="middle" className="fill-blue-800 text-[11.5px] font-bold">N</text>
            <text x="155" y="152" textAnchor="middle" className="fill-blue-800 text-[11.5px] font-bold">M</text>
          </svg>
        </div>
      );
    }

    case "2022-alg-q3b-1-graph-sol": {
      const xMap = (x: number) => 34 + (x + 5) * 27;
      const yMap = (y: number) => 152 - y * 23;

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 340 242"
            className="w-full max-w-[340px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Graph of x + 3y = 7 and 2x + y = -1 intersecting at (-2, 3)"
          >
            {/* Grid */}
            {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((gx) => (
              <line
                key={`gx-${gx}`}
                x1={xMap(gx)}
                y1={yMap(5)}
                x2={xMap(gx)}
                y2={yMap(-3)}
                stroke="#e2e8f0"
                strokeDasharray="2 2"
              />
            ))}
            {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((gy) => (
              <line
                key={`gy-${gy}`}
                x1={xMap(-5)}
                y1={yMap(gy)}
                x2={xMap(5)}
                y2={yMap(gy)}
                stroke="#e2e8f0"
                strokeDasharray="2 2"
              />
            ))}

            {/* Axes */}
            <line x1={xMap(-5.2)} y1={yMap(0)} x2={xMap(5.2)} y2={yMap(0)} stroke="#0f172a" strokeWidth="1.6" />
            <line x1={xMap(0)} y1={yMap(5.2)} x2={xMap(0)} y2={yMap(-3.2)} stroke="#0f172a" strokeWidth="1.6" />

            {/* Tick labels */}
            {[-4, -2, 2, 4].map((x) => (
              <text key={`tx-${x}`} x={xMap(x)} y={yMap(0) + 12} textAnchor="middle" className="fill-slate-600 text-[8.5px]">
                {x}
              </text>
            ))}
            {[-2, 2, 4].map((y) => (
              <text key={`ty-${y}`} x={xMap(0) - 6} y={yMap(y) + 3} textAnchor="end" className="fill-slate-600 text-[8.5px]">
                {y}
              </text>
            ))}
            <text x={xMap(0) - 6} y={yMap(0) + 12} textAnchor="end" className="fill-slate-700 text-[8.5px] font-bold">
              O
            </text>
            <text x={xMap(5.2) + 4} y={yMap(0) + 3} className="fill-slate-700 text-[9.5px] font-bold">X</text>
            <text x={xMap(0) + 5} y={yMap(5.2) + 4} className="fill-slate-700 text-[9.5px] font-bold">Y</text>

            {/* Line 1: x + 3y = 7 */}
            <line
              x1={xMap(-5)}
              y1={yMap(4)}
              x2={xMap(5)}
              y2={yMap(2 / 3)}
              stroke="#2563eb"
              strokeWidth="2.1"
            />
            {/* Line 2: 2x + y = -1 */}
            <line
              x1={xMap(-3)}
              y1={yMap(5)}
              x2={xMap(1)}
              y2={yMap(-3)}
              stroke="#059669"
              strokeWidth="2.1"
            />

            {/* Sample points */}
            <circle cx={xMap(1)} cy={yMap(2)} r="3.2" fill="#2563eb" />
            <circle cx={xMap(4)} cy={yMap(1)} r="3.2" fill="#2563eb" />
            <circle cx={xMap(0)} cy={yMap(-1)} r="3.2" fill="#059669" />

            {/* Intersection (-2, 3) */}
            <circle cx={xMap(-2)} cy={yMap(3)} r="4.8" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
            <text x={xMap(-2) + 8} y={yMap(3) - 6} className="fill-rose-800 text-[10px] font-extrabold">
              (-2, 3)
            </text>

            <text x={xMap(2.3)} y={yMap(2.2)} className="fill-blue-800 text-[9.5px] font-bold">
              x + 3y = 7
            </text>
            <text x={xMap(1.1)} y={yMap(-2.4)} className="fill-emerald-800 text-[9.5px] font-bold">
              2x + y = -1
            </text>
          </svg>
        </div>
      );
    }

    case "2022-alg-q4-3-isosceles-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 260 156"
            className="w-full max-w-[260px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Isosceles triangle with base 10 cm and congruent sides 7 cm"
          >
            <polygon
              points="130,30 44,116 216,116"
              fill="rgba(16, 185, 129, 0.08)"
              stroke="#0f172a"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Congruent tick marks on AB & AC */}
            <line x1="82" y1="68" x2="92" y2="78" stroke="#059669" strokeWidth="1.6" />
            <line x1="178" y1="68" x2="168" y2="78" stroke="#059669" strokeWidth="1.6" />

            <text x="130" y="21" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">A</text>
            <text x="35" y="122" textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">B</text>
            <text x="225" y="122" className="fill-slate-900 text-[11.5px] font-bold">C</text>
            <text x="76" y="70" textAnchor="end" className="fill-emerald-900 text-[9.5px] font-bold">
              {isMr ? "7 सेमी" : "7 cm"}
            </text>
            <text x="184" y="70" className="fill-emerald-900 text-[9.5px] font-bold">
              {isMr ? "7 सेमी" : "7 cm"}
            </text>
            <text x="130" y="136" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
              {isMr ? "पाया (x) = 10 सेमी" : "Base (x) = 10 cm"}
            </text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q1b-1-right": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 220 156"
            className="w-full max-w-[220px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Right triangle ABC right angled at B"
          >
            <polygon
              points="54,28 54,126 168,126"
              fill="rgba(59, 130, 246, 0.05)"
              stroke="#0f172a"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M 54 112 L 68 112 L 68 126" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <text x="54" y="19" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="43" y="134" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="176" y="134" className="fill-slate-900 text-[12px] font-bold">C</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q2a-1-bowtie": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 150"
            className="w-full max-w-[280px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Intersecting segments AC and BD at point P forming triangles ABP and CDP"
          >
            <polygon points="46,42 46,112 110,77" fill="rgba(59, 130, 246, 0.05)" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="228,22 228,132 110,77" fill="rgba(59, 130, 246, 0.05)" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            <text x="42" y="34" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="42" y="126" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="110" y="96" textAnchor="middle" className="fill-blue-800 text-[12px] font-bold">P</text>
            <text x="234" y="21" className="fill-slate-900 text-[12px] font-bold">D</text>
            <text x="234" y="140" className="fill-slate-900 text-[12px] font-bold">C</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q2a-2-rect": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 260 132"
            className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Rectangle ABCD with diagonal AC"
          >
            <rect x="44" y="28" width="172" height="76" fill="rgba(59, 130, 246, 0.05)" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="44" y1="104" x2="216" y2="28" stroke="#2563eb" strokeWidth="1.8" />
            <text x="36" y="24" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">D</text>
            <text x="223" y="24" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="223" y="114" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="36" y="114" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">C</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q2b-2-secants": {
      const cx = 172;
      const cy = 92;
      const r = 56;
      const bx = 34;
      const by = 92;
      const theta = (18 * Math.PI) / 180;
      const ux = Math.cos(theta);
      const uy = Math.sin(theta);
      const dx = cx - bx;
      const tMid = dx * ux;
      const perp = dx * uy;
      const half = Math.sqrt(r * r - perp * perp);
      const t1 = tMid - half;
      const t2 = tMid + half;
      const ax = bx + t1 * ux;
      const ay = by - t1 * uy;
      const dxPt = bx + t2 * ux;
      const dyPt = by - t2 * uy;
      const cxPt = ax;
      const cyPt = by + t1 * uy;
      const exPt = dxPt;
      const eyPt = by + t2 * uy;
      const tEnd = t2 + 28;
      const uEndX = bx + tEnd * ux;
      const uEndY = by - tEnd * uy;
      const lEndX = bx + tEnd * ux;
      const lEndY = by + tEnd * uy;

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 184"
            className="w-full max-w-[280px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Two secants from external point B intersecting circle at A, D and C, E"
          >
            <circle cx={cx} cy={cy} r={r} fill="rgba(59, 130, 246, 0.04)" stroke="#1e293b" strokeWidth="1.8" />
            <line x1={bx} y1={by} x2={uEndX} y2={uEndY} stroke="#0f172a" strokeWidth="1.7" />
            <line x1={bx} y1={by} x2={lEndX} y2={lEndY} stroke="#0f172a" strokeWidth="1.7" />
            {/* Arrowheads */}
            <polyline points={`${uEndX - 8},${uEndY - 1} ${uEndX},${uEndY} ${uEndX - 5},${uEndY + 7}`} fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <polyline points={`${lEndX - 5},${lEndY - 7} ${lEndX},${lEndY} ${lEndX - 8},${lEndY + 1}`} fill="none" stroke="#0f172a" strokeWidth="1.5" />

            {/* Tick marks Y & X on arcs */}
            <line x1={cx - r - 4} y1={cy} x2={cx - r + 4} y2={cy} stroke="#2563eb" strokeWidth="1.8" />
            <line x1={cx + r - 4} y1={cy} x2={cx + r + 4} y2={cy} stroke="#2563eb" strokeWidth="1.8" />

            <circle cx={bx} cy={by} r="2.8" fill="#0f172a" />
            <circle cx={ax} cy={ay} r="2.6" fill="#0f172a" />
            <circle cx={dxPt} cy={dyPt} r="2.6" fill="#0f172a" />
            <circle cx={cxPt} cy={cyPt} r="2.6" fill="#0f172a" />
            <circle cx={exPt} cy={eyPt} r="2.6" fill="#0f172a" />

            <text x={bx - 8} y={by + 4} textAnchor="end" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x={ax - 4} y={ay - 8} textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">A</text>
            <text x={dxPt + 2} y={dyPt - 9} className="fill-slate-900 text-[11.5px] font-bold">D</text>
            <text x={cxPt - 4} y={cyPt + 15} textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">C</text>
            <text x={exPt + 2} y={eyPt + 16} className="fill-slate-900 text-[11.5px] font-bold">E</text>
            <text x={cx - r - 11} y={cy + 4} textAnchor="end" className="fill-blue-800 text-[11px] font-bold">Y</text>
            <text x={cx + r + 10} y={cy + 4} className="fill-blue-800 text-[11px] font-bold">X</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q2b-3-tangent-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 260 176"
            className="w-full max-w-[260px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Construction of tangent through point P on circle using centre O"
          >
            <circle cx="96" cy="92" r="54" fill="rgba(16, 185, 129, 0.06)" stroke="#1e293b" strokeWidth="1.8" />
            <circle cx="96" cy="92" r="2.8" fill="#0f172a" />
            {/* Ray OP extended */}
            <line x1="96" y1="92" x2="216" y2="92" stroke="#2563eb" strokeWidth="1.7" />
            {/* Tangent perpendicular at P(150, 92) */}
            <line x1="150" y1="22" x2="150" y2="162" stroke="#059669" strokeWidth="2" />
            {/* Compass arc markers */}
            <path d="M 122 86 A 28 28 0 0 0 122 98" fill="none" stroke="#64748b" strokeWidth="1.3" />
            <path d="M 178 86 A 28 28 0 0 1 178 98" fill="none" stroke="#64748b" strokeWidth="1.3" />
            <path d="M 150 78 L 162 78 L 162 92" fill="none" stroke="#0f172a" strokeWidth="1.3" />

            <text x="88" y="96" textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">O</text>
            <text x="158" y="106" className="fill-emerald-900 text-[11.5px] font-bold">P</text>
            <text x="158" y="28" className="fill-emerald-800 text-[11px] font-bold italic">l</text>
            <text x="123" y="85" textAnchor="middle" className="fill-blue-800 text-[9.5px] font-semibold">
              {isMr ? "3.2 सेमी" : "3.2 cm"}
            </text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q3a-1-chords": {
      const cx = 114;
      const cy = 96;
      const r = 64;
      const pt = (deg: number) => {
        const rad = (deg * Math.PI) / 180;
        return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
      };
      const [sx, sy] = pt(-78);
      const [px, py] = pt(168);
      const [rx, ry] = pt(124);
      const [qx, qy] = pt(34);
      // Intersection T of PQ and RS
      const denom = (px - qx) * (ry - sy) - (py - qy) * (rx - sx);
      const tx = ((px * qy - py * qx) * (rx - sx) - (px - qx) * (rx * sy - ry * sx)) / denom;
      const ty = ((px * qy - py * qx) * (ry - sy) - (py - qy) * (rx * sy - ry * sx)) / denom;

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 228 190"
            className="w-full max-w-[230px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Intersecting chords PQ and RS at point T inside a circle"
          >
            <circle cx={cx} cy={cy} r={r} fill="rgba(59, 130, 246, 0.04)" stroke="#1e293b" strokeWidth="1.8" />
            <line x1={px} y1={py} x2={qx} y2={qy} stroke="#0f172a" strokeWidth="1.7" />
            <line x1={rx} y1={ry} x2={sx} y2={sy} stroke="#0f172a" strokeWidth="1.7" />
            <line x1={px} y1={py} x2={sx} y2={sy} stroke="#2563eb" strokeWidth="1.6" />
            <circle cx={tx} cy={ty} r="2.8" fill="#dc2626" />

            <text x={sx + 3} y={sy - 7} className="fill-slate-900 text-[12px] font-bold">S</text>
            <text x={px - 10} y={py + 4} textAnchor="end" className="fill-slate-900 text-[12px] font-bold">P</text>
            <text x={rx - 7} y={ry + 14} textAnchor="end" className="fill-slate-900 text-[12px] font-bold">R</text>
            <text x={qx + 8} y={qy + 12} className="fill-slate-900 text-[12px] font-bold">Q</text>
            <text x={tx + 6} y={ty + 15} className="fill-rose-700 text-[12px] font-bold">T</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q3a-2-section": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 300 72"
            className="w-full max-w-[300px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Segment AB divided by point P(x, y) in ratio 3:1"
          >
            <line x1="48" y1="36" x2="252" y2="36" stroke="#0f172a" strokeWidth="2" />
            <circle cx="48" cy="36" r="3.8" fill="#0f172a" />
            <circle cx="201" cy="36" r="3.8" fill="#2563eb" />
            <circle cx="252" cy="36" r="3.8" fill="#0f172a" />

            <text x="48" y="21" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">A</text>
            <text x="201" y="21" textAnchor="middle" className="fill-blue-800 text-[11.5px] font-bold">P</text>
            <text x="252" y="21" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">B</text>
            <text x="48" y="57" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-bold">(4, -3)</text>
            <text x="201" y="57" textAnchor="middle" className="fill-blue-800 text-[10.5px] font-bold">(x, y)</text>
            <text x="252" y="57" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-bold">(8, 5)</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q3b-1-sim": {
      // B(46, 140), C(222, 140), A(192, 32)
      // Since 2AX = 3BX => BX/BA = 2/5, BY/BC = 2/5 -> X = B + 0.4*(A-B), Y = B + 0.4*(C-B)
      // Wait diagram description says X closer to A? Wait math says 2AX = 3BX => AX/BX = 3/2 -> AX > BX, wait check both:
      // Actually B(46,140), A(192,32): if X is 0.4 from B -> (104.4, 96.8), wait no: BA/BX = 5/2 means BX = 2/5 BA, and Y on BC = 2/5 BC = (116.4, 140). Then XY || AC accurately!
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 260 168"
            className="w-full max-w-[260px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Triangle ABC with segment XY parallel to side AC"
          >
            <polygon points="192,30 44,138 220,138" fill="rgba(59, 130, 246, 0.05)" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="103.2" y1="94.8" x2="114.4" y2="138" stroke="#2563eb" strokeWidth="1.9" />
            <text x="196" y="23" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="35" y="144" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="228" y="144" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="94" y="88" textAnchor="end" className="fill-blue-800 text-[12px] font-bold">X</text>
            <text x="114" y="154" textAnchor="middle" className="fill-blue-800 text-[12px] font-bold">Y</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q3b-2-cyclic-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 220 190"
            className="w-full max-w-[225px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Cyclic quadrilateral ABCD inscribed in a circle"
          >
            <circle cx="110" cy="95" r="64" fill="rgba(16, 185, 129, 0.05)" stroke="#1e293b" strokeWidth="1.8" />
            <polygon
              points="76,41 164,62 152,143 54,126"
              fill="rgba(59, 130, 246, 0.08)"
              stroke="#059669"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <text x="69" y="33" textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">A</text>
            <text x="171" y="59" className="fill-slate-900 text-[11.5px] font-bold">B</text>
            <text x="160" y="155" className="fill-slate-900 text-[11.5px] font-bold">C</text>
            <text x="44" y="132" textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">D</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q3b-3-construct-sol": {
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 320 154"
            className="w-full max-w-[320px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Separate similar triangles ABC and PQR with ratio 3:2"
          >
            {/* Triangle ABC (larger 3x) */}
            <polygon points="84,32 36,120 156,120" fill="rgba(59, 130, 246, 0.07)" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            <text x="84" y="22" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">A</text>
            <text x="27" y="126" textAnchor="end" className="fill-slate-900 text-[11px] font-bold">B</text>
            <text x="163" y="126" className="fill-slate-900 text-[11px] font-bold">C</text>
            <text x="48" y="74" textAnchor="end" className="fill-slate-700 text-[9px] font-semibold">5.4</text>
            <text x="126" y="74" className="fill-slate-700 text-[9px] font-semibold">6.0</text>
            <text x="96" y="135" textAnchor="middle" className="fill-slate-700 text-[9px] font-semibold">4.2 cm</text>

            {/* Triangle PQR (smaller 2x) */}
            <polygon points="234,62 202,120 282,120" fill="rgba(16, 185, 129, 0.1)" stroke="#059669" strokeWidth="1.8" strokeLinejoin="round" />
            <text x="234" y="52" textAnchor="middle" className="fill-emerald-900 text-[11px] font-bold">P</text>
            <text x="195" y="126" textAnchor="end" className="fill-emerald-900 text-[11px] font-bold">Q</text>
            <text x="289" y="126" className="fill-emerald-900 text-[11px] font-bold">R</text>
            <text x="210" y="90" textAnchor="end" className="fill-emerald-800 text-[9px] font-bold">3.6</text>
            <text x="264" y="90" className="fill-emerald-800 text-[9px] font-bold">4.0</text>
            <text x="242" y="135" textAnchor="middle" className="fill-emerald-800 text-[9px] font-bold">2.8 cm</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q4-1-parallelogram": {
      // A(74, 34), D(234, 34), C(196, 126), B(36, 126)
      // Midpoint P of CD = (215, 80)
      // Intersection X of AC (74,34 -> 196,126) and BP (36,126 -> 215,80): t = 2/3 along AC => (155.3, 95.3)
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 270 156"
            className="w-full max-w-[270px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Parallelogram ABCD with midpoint P of CD and segments AC, BP meeting at X"
          >
            <polygon points="74,34 234,34 196,126 36,126" fill="rgba(59, 130, 246, 0.05)" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="74" y1="34" x2="196" y2="126" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="36" y1="126" x2="215" y2="80" stroke="#2563eb" strokeWidth="1.7" />
            {/* Tick marks on DP & PC */}
            <line x1="220" y1="55" x2="230" y2="59" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="200" y1="101" x2="210" y2="105" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="155.3" cy="95.3" r="2.8" fill="#dc2626" />
            <circle cx="215" cy="80" r="2.8" fill="#2563eb" />

            <text x="68" y="27" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="242" y="34" className="fill-slate-900 text-[12px] font-bold">D</text>
            <text x="225" y="84" className="fill-blue-800 text-[12px] font-bold">P</text>
            <text x="204" y="138" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="27" y="136" textAnchor="end" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="155" y="113" textAnchor="middle" className="fill-rose-700 text-[11.5px] font-bold">X</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q4-2-tangents": {
      const cx = 172;
      const cy = 92;
      const r = 56;
      const ax = 36;
      const ay = 92;
      const d = cx - ax;
      const sinA = r / d;
      const cosA = Math.sqrt(1 - sinA * sinA);
      const tLen = Math.sqrt(d * d - r * r);
      const bx = ax + tLen * cosA;
      const by = ay - tLen * sinA;
      const dxPt = bx;
      const dyPt = ay + tLen * sinA;
      const rayEnd = tLen + 46;
      const uEndX = ax + rayEnd * cosA;
      const uEndY = ay - rayEnd * sinA;
      const lEndX = uEndX;
      const lEndY = ay + rayEnd * sinA;

      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 280 184"
            className="w-full max-w-[280px] rounded-xl border border-slate-200 bg-white p-2"
            role="img"
            aria-label="Two tangents AB and AD from external point A to circle with centre C"
          >
            <circle cx={cx} cy={cy} r={r} fill="rgba(59, 130, 246, 0.04)" stroke="#1e293b" strokeWidth="1.8" />
            <line x1={ax} y1={ay} x2={uEndX} y2={uEndY} stroke="#0f172a" strokeWidth="1.7" />
            <line x1={ax} y1={ay} x2={lEndX} y2={lEndY} stroke="#0f172a" strokeWidth="1.7" />
            <polyline points={`${uEndX - 8},${uEndY + 1} ${uEndX},${uEndY} ${uEndX - 4},${uEndY + 8}`} fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <polyline points={`${lEndX - 4},${lEndY - 8} ${lEndX},${lEndY} ${lEndX - 8},${lEndY - 1}`} fill="none" stroke="#0f172a" strokeWidth="1.5" />
            {/* Radii CB & CD */}
            <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#2563eb" strokeWidth="1.5" />
            <line x1={cx} y1={cy} x2={dxPt} y2={dyPt} stroke="#2563eb" strokeWidth="1.5" />
            {/* Arc ticks X & Y */}
            <line x1={cx - r - 4} y1={cy} x2={cx - r + 4} y2={cy} stroke="#059669" strokeWidth="1.8" />
            <line x1={cx + r - 4} y1={cy} x2={cx + r + 4} y2={cy} stroke="#059669" strokeWidth="1.8" />

            <circle cx={cx} cy={cy} r="2.8" fill="#0f172a" />
            <circle cx={bx} cy={by} r="2.6" fill="#0f172a" />
            <circle cx={dxPt} cy={dyPt} r="2.6" fill="#0f172a" />

            <text x={ax - 8} y={ay + 4} textAnchor="end" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x={bx - 2} y={by - 10} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x={dxPt - 2} y={dyPt + 18} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">D</text>
            <text x={cx + 8} y={cy + 4} className="fill-slate-900 text-[11.5px] font-bold">C</text>
            <text x={cx - r - 11} y={cy + 4} textAnchor="end" className="fill-emerald-800 text-[11px] font-bold">X</text>
            <text x={cx + r + 10} y={cy + 4} className="fill-emerald-800 text-[11px] font-bold">Y</text>
          </svg>
        </div>
      );
    }

    case "2022-geo-q5-2-concentric-sol": {
      // Concentric circles at O(110, 96): r_inner = 36 (3cm), r_outer = 60 (5cm)
      // A on right of outer circle (170, 96). OB = 3cm, OA = 5cm -> cos(O) = 3/5 = 0.6, sin(O) = 0.8
      // B = (110 + 36*0.6, 96 - 36*0.8) = (131.6, 67.2)
      return (
        <div className="my-2 flex justify-center">
          <svg
            viewBox="0 0 230 184"
            className="w-full max-w-[235px] rounded-xl border border-emerald-200 bg-white p-2"
            role="img"
            aria-label="Concentric circles with radii 3 cm and 5 cm and tangent segment AB = 4 cm"
          >
            <circle cx="105" cy="92" r="64" fill="rgba(59, 130, 246, 0.04)" stroke="#1e293b" strokeWidth="1.7" />
            <circle cx="105" cy="92" r="38.4" fill="rgba(16, 185, 129, 0.08)" stroke="#059669" strokeWidth="1.7" />
            {/* OA radius = 5cm, OB radius = 3cm, AB tangent = 4cm */}
            <line x1="105" y1="92" x2="169" y2="92" stroke="#475569" strokeWidth="1.4" strokeDasharray="3 2" />
            <line x1="105" y1="92" x2="128" y2="61.3" stroke="#2563eb" strokeWidth="1.5" />
            <line x1="169" y1="92" x2="115.75" y2="52.06" stroke="#059669" strokeWidth="2" />
            {/* Right-angle marker at B */}
            <circle cx="128" cy="61.3" r="2.6" fill="#059669" />
            <circle cx="105" cy="92" r="2.6" fill="#0f172a" />
            <circle cx="169" cy="92" r="2.8" fill="#0f172a" />

            <text x="97" y="96" textAnchor="end" className="fill-slate-900 text-[11.5px] font-bold">O</text>
            <text x="177" y="96" className="fill-slate-900 text-[11.5px] font-bold">A</text>
            <text x="131" y="51" className="fill-emerald-900 text-[11.5px] font-bold">B</text>
            <text x="138" y="104" textAnchor="middle" className="fill-slate-700 text-[9px] font-semibold">
              {isMr ? "5 सेमी" : "5 cm"}
            </text>
            <text x="110" y="75" textAnchor="end" className="fill-blue-800 text-[9px] font-semibold">3</text>
            <text x="155" y="70" className="fill-emerald-800 text-[9.5px] font-bold">
              {isMr ? "4 सेमी" : "4 cm"}
            </text>
          </svg>
        </div>
      );
    }
  }
}
