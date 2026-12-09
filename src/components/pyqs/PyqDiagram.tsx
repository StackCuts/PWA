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
  }
}
