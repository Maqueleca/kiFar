"use client";

import React, { useState } from "react";

export interface SplineDataPoint {
  label: string;
  value: number; // e.g. in thousands or actual amounts
  formattedValue?: string;
}

interface SplineAreaChartProps {
  data?: SplineDataPoint[];
  height?: number;
  highlightIndex?: number;
}

const defaultSalesData: SplineDataPoint[] = [
  { label: "Seg", value: 4.2, formattedValue: "4.200 Kz" },
  { label: "Ter", value: 12.8, formattedValue: "12.800 Kz" },
  { label: "Qua", value: 7.5, formattedValue: "7.500 Kz" },
  { label: "Qui", value: 24.6, formattedValue: "24.600 Kz" },
  { label: "Sex", value: 8.9, formattedValue: "8.900 Kz" },
  { label: "Sáb", value: 14.2, formattedValue: "14.200 Kz" },
  { label: "Dom", value: 6.1, formattedValue: "6.100 Kz" },
];

export function SplineAreaChart({
  data = defaultSalesData,
  height = 140,
  highlightIndex = 3, // default on peak (Thu)
}: SplineAreaChartProps) {
  const [activeIdx, setActiveIdx] = useState<number>(highlightIndex);

  const width = 280;
  const paddingLeft = 32;
  const paddingRight = 16;
  const paddingTop = 15;
  const paddingBottom = 22;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const maxValue = Math.max(...data.map((d) => d.value), 30);
  const minValue = 0;

  // Calculate points
  const points = data.map((d, i) => {
    const x = paddingLeft + (i / (data.length - 1)) * chartWidth;
    const y = paddingTop + chartHeight - ((d.value - minValue) / (maxValue - minValue)) * chartHeight;
    return { x, y, data: d };
  });

  // Build smooth bezier curve
  const createSplinePath = (pts: { x: number; y: number }[]) => {
    if (pts.length < 2) return "";
    let path = `M ${pts[0].x},${pts[0].y}`;

    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i === 0 ? 0 : i - 1];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2 >= pts.length ? pts.length - 1 : i + 2];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;

      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
    }
    return path;
  };

  const linePath = createSplinePath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x},${paddingTop + chartHeight} L ${points[0].x},${paddingTop + chartHeight} Z`;

  const activePoint = points[activeIdx] || points[0];

  return (
    <div
      className="relative mx-auto w-full max-w-[360px]"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full overflow-visible select-none"
      >
        <defs>
          <linearGradient id="splineAreaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00c49f" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#00c49f" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Y Axis Guide Lines & Labels */}
        {[30, 15, 10, 5, 0].map((val) => {
          const y = paddingTop + chartHeight - (val / maxValue) * chartHeight;
          return (
            <g key={val}>
              <line
                x1={paddingLeft}
                y1={y}
                x2={width - paddingRight}
                y2={y}
                stroke="#f0f5f3"
                strokeWidth="1"
              />
              <text
                x={paddingLeft - 6}
                y={y + 3}
                textAnchor="end"
                className="text-[8px] fill-[#8da69f] font-mono"
              >
                {val}K
              </text>
            </g>
          );
        })}

        {/* Gradient Area */}
        <path d={areaPath} fill="url(#splineAreaGradient)" />

        {/* Spline Line */}
        <path
          d={linePath}
          fill="none"
          stroke="#00c49f"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Highlighted vertical guideline on active point */}
        <line
          x1={activePoint.x}
          y1={activePoint.y}
          x2={activePoint.x}
          y2={paddingTop + chartHeight}
          stroke="#00c49f"
          strokeWidth="1.5"
          strokeDasharray="2 2"
          opacity="0.8"
        />

        {/* Active Point Circle */}
        <circle
          cx={activePoint.x}
          cy={activePoint.y}
          r={5.5}
          fill="#00c49f"
          stroke="#ffffff"
          strokeWidth="2"
          className="shadow-sm transition-all duration-150"
        />
        <circle
          cx={activePoint.x}
          cy={activePoint.y}
          r={2}
          fill="#ffffff"
        />

        {/* X Axis Clickable Points and Labels */}
        {points.map((pt, idx) => {
          const isActive = idx === activeIdx;
          return (
            <g
              key={idx}
              className="cursor-pointer"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
            >
              {/* Invisible touch/hover target */}
              <rect
                x={pt.x - 12}
                y={paddingTop}
                width={24}
                height={chartHeight + 18}
                fill="transparent"
              />

              {/* Day Label */}
              <text
                x={pt.x}
                y={height - 4}
                textAnchor="middle"
                className={`text-[9px] transition-colors ${
                  isActive ? "fill-[#03362a] font-bold" : "fill-[#8da69f] font-medium"
                }`}
              >
                {pt.data.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Floating Tooltip Indicator */}
      <div className="absolute right-2 top-0 flex items-center gap-1.5 rounded-full bg-forest-900/90 px-2 py-0.5 text-[9px] font-semibold text-white shadow-sm">
        <span>{activePoint.data.label}:</span>
        <span className="text-mint-400 font-bold">{activePoint.data.formattedValue || `${activePoint.data.value}K`}</span>
      </div>
    </div>
  );
}
