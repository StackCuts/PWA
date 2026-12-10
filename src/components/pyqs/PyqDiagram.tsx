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
  }
}
