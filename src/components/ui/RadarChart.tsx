"use client";

import React, { useState } from "react";

export interface RadarDataPoint {
  label: string;
  value: number; // 0 to 100
  rawValue?: string | number;
}

interface RadarChartProps {
  data?: RadarDataPoint[];
  size?: number;
}

const defaultData: RadarDataPoint[] = [
  { label: "Analgésicos", value: 85, rawValue: "85%" },
  { label: "Antibióticos", value: 65, rawValue: "65%" },
  { label: "Cardiovascular", value: 75, rawValue: "75%" },
  { label: "Digestivos", value: 90, rawValue: "90%" },
  { label: "Vitaminas", value: 60, rawValue: "60%" },
  { label: "Respiratório", value: 70, rawValue: "70%" },
];

export function RadarChart({ data = defaultData, size = 220 }: RadarChartProps) {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const numAxes = data.length;
  // The canvas is wider than the radar itself so long labels remain inside the card on mobile.
  const canvasWidth = size + 80;
  const centerX = canvasWidth / 2;
  const centerY = size / 2;
  const radius = size * 0.35;
  const levels = [0.25, 0.5, 0.75, 1];

  // Helper function to get coordinates for a given axis index and normalized value (0 to 1)
  const getCoordinates = (index: number, val: number, offsetRadius = radius) => {
    const angle = (Math.PI * 2 / numAxes) * index - Math.PI / 2;
    const r = offsetRadius * val;
    return {
      x: centerX + r * Math.cos(angle),
      y: centerY + r * Math.sin(angle),
    };
  };

  // Generate web polygon paths for levels
  const levelPaths = levels.map((lvl) => {
    const points = Array.from({ length: numAxes }).map((_, i) => {
      const { x, y } = getCoordinates(i, lvl);
      return `${x},${y}`;
    });
    return points.join(" ");
  });

  // Generate data polygon points
  const dataPoints = data.map((d, i) => getCoordinates(i, Math.min(Math.max(d.value / 100, 0.1), 1)));
  const dataPathString = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-1">
      <svg
        width={canvasWidth}
        height={size}
        viewBox={`0 0 ${canvasWidth} ${size}`}
        className="h-auto w-full select-none"
        style={{ maxWidth: canvasWidth }}
      >
        <defs>
          <linearGradient id="radarAreaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00c49f" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.10" />
          </linearGradient>
        </defs>

        {/* Concentric grid web polygons */}
        {levelPaths.map((pts, idx) => (
          <polygon
            key={idx}
            points={pts}
            fill="none"
            stroke="#d5e5e0"
            strokeWidth={idx === levels.length - 1 ? "1.5" : "1"}
            strokeDasharray={idx === levels.length - 1 ? undefined : "2 2"}
          />
        ))}

        {/* Axis radial spokes */}
        {Array.from({ length: numAxes }).map((_, i) => {
          const outer = getCoordinates(i, 1);
          return (
            <line
              key={i}
              x1={centerX}
              y1={centerY}
              x2={outer.x}
              y2={outer.y}
              stroke="#d5e5e0"
              strokeWidth="1"
            />
          );
        })}

        {/* Filled Data Polygon */}
        <polygon
          points={dataPathString}
          fill="url(#radarAreaGradient)"
          stroke="#00c49f"
          strokeWidth="2"
          strokeLinejoin="round"
          className="transition-all duration-300"
        />

        {/* Data Points / Markers */}
        {dataPoints.map((pt, i) => {
          const isHovered = hoveredPoint === i;
          return (
            <g key={i} className="cursor-pointer">
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 5.5 : 3.5}
                fill="#ffffff"
                stroke="#00c49f"
                strokeWidth={isHovered ? "2.5" : "2"}
                className="transition-all duration-200"
                onMouseEnter={() => setHoveredPoint(i)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={1.5}
                fill="#00c49f"
              />
            </g>
          );
        })}

        {/* Axis Labels */}
        {data.map((d, i) => {
          const labelCoord = getCoordinates(i, 1.26);
          const isTop = i === 0;
          const isBottom = i === Math.floor(numAxes / 2);
          const isRight = labelCoord.x > centerX + 8;
          const isLeft = labelCoord.x < centerX - 8;

          let textAnchor: "start" | "middle" | "end" = "middle";
          if (isRight && !isTop && !isBottom) textAnchor = "start";
          if (isLeft && !isTop && !isBottom) textAnchor = "end";

          return (
            <text
              key={i}
              x={labelCoord.x}
              y={labelCoord.y + (isTop ? -4 : isBottom ? 7 : 3)}
              textAnchor={textAnchor}
              className="text-[9px] fill-[#51746c] font-medium transition-colors hover:fill-[#03362a]"
            >
              {d.label}
            </text>
          );
        })}
      </svg>

      {/* Interactive Tooltip Badge */}
      {hoveredPoint !== null && (
        <div className="absolute bottom-0 bg-forest-900 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-pill transition-all animate-fade-in pointer-events-none">
          {data[hoveredPoint].label}: {data[hoveredPoint].rawValue || `${data[hoveredPoint].value}%`}
        </div>
      )}
    </div>
  );
}
