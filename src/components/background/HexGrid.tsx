"use client";
import { useMemo } from "react";

export function HexGrid() {
  const hexagons = useMemo(() => {
    const items = [];
    const size = 30;
    const rows = 20;
    const cols = 30;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * size * 1.5;
        const y = row * size * Math.sqrt(3) + (col % 2 ? size * Math.sqrt(3) / 2 : 0);
        items.push({ x, y, delay: (row + col) * 0.02 });
      }
    }
    return items;
  }, []);

  return (
    <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
      <defs>
        <pattern id="hexPattern" width="45" height="52" patternUnits="userSpaceOnUse">
          <path
            d="M22.5 0 L45 13 L45 39 L22.5 52 L0 39 L0 13 Z"
            fill="none"
            stroke="rgba(251, 191, 36, 2.9)"
            strokeWidth="1.0"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hexPattern)" />
    </svg>
  );
}
