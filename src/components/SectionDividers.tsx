"use client";

import React from "react";

interface ScallopedDividerProps {
  topColor: string;
  bottomColor: string;
  direction?: "up" | "down";
  className?: string;
}

/**
 * Crisp repeating semicircular scalloped boundary inspired by Reference A (Zesta).
 */
export function ScallopedDivider({
  topColor,
  bottomColor,
  direction = "up",
  className = "",
}: ScallopedDividerProps) {
  const count = 24;
  const width = 1440;
  const step = width / count;
  const radius = step / 2;

  let path = "";
  if (direction === "up") {
    path = "M 0 36 ";
    for (let i = 0; i < count; i++) {
      const xEnd = (i + 1) * step;
      path += `A ${radius} ${radius} 0 0 1 ${xEnd} 36 `;
    }
    path += `L ${width} 44 L 0 44 Z`;
  } else {
    path = `M 0 0 L ${width} 0 L ${width} 8 `;
    for (let i = count; i > 0; i--) {
      const xEnd = (i - 1) * step;
      path += `A ${radius} ${radius} 0 0 1 ${xEnd} 8 `;
    }
    path += "Z";
  }

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none ${className}`}
      style={{ backgroundColor: direction === "up" ? topColor : bottomColor }}
    >
      <svg
        viewBox={`0 0 ${width} 44`}
        preserveAspectRatio="none"
        className="block h-[22px] w-full sm:h-[30px] md:h-[38px]"
      >
        <path d={path} fill={direction === "up" ? bottomColor : topColor} />
      </svg>
    </div>
  );
}

interface StarburstBadgeSvgProps {
  color: string;
  className?: string;
}

/**
 * Playful 14-point wavy starburst burst behind circular flavour bottles (Zesta reference).
 */
export function StarburstBadgeSvg({ color, className = "" }: StarburstBadgeSvgProps) {
  const points = 14;
  const cx = 100;
  const cy = 100;
  const outerR = 92;
  const innerR = 73;

  const coords: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    coords.push({
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    });
  }

  let d = "";
  const len = coords.length;
  for (let i = 0; i < len; i++) {
    const curr = coords[i];
    const next = coords[(i + 1) % len];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    if (i === 0) {
      const prev = coords[len - 1];
      const startX = (prev.x + curr.x) / 2;
      const startY = (prev.y + curr.y) / 2;
      d += `M ${startX.toFixed(1)} ${startY.toFixed(1)} `;
    }
    d += `Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)} `;
  }
  d += "Z";

  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d={d} fill={color} />
    </svg>
  );
}
