"use client";

import { cn } from "@/lib/cn";

interface SparklineProps {
  data: number[];
  className?: string;
  height?: number;
}

export function Sparkline({ data, className, height = 40 }: SparklineProps) {
  if (data.length < 2) {
    return (
      <svg
        viewBox={`0 0 100 ${height}`}
        className={cn("w-full", className)}
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1={height / 2}
          x2="100"
          y2={height / 2}
          stroke="var(--accent)"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      </svg>
    );
  }

  const max = Math.max(...data, 1);
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = height - (v / max) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} 100,${height}`;

  return (
    <svg
      viewBox={`0 0 100 ${height}`}
      className={cn("w-full", className)}
      preserveAspectRatio="none"
    >
      <polygon
        points={areaPoints}
        fill="var(--accent)"
        fillOpacity="0.15"
      />
      <polyline
        points={points}
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
