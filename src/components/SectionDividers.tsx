"use client";

import React from "react";

interface ScallopedDividerProps {
  /** Fill color of the section ABOVE the scalloped edge */
  topColor: string;
  /** Fill color of the section BELOW the scalloped edge */
  bottomColor: string;
  /** Direction of bumps: 'up' rises into topColor (Reference A), 'down' hangs into bottomColor */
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
  const step = width / count; // 60px per scallop
  const radius = step / 2; // 30px

  // Build smooth semicircular arc path
  let path = "";
  if (direction === "up") {
    // Bottom section rises as crisp upward bumps into the top section
    path = `M 0 36 `;
    for (let i = 0; i < count; i++) {
      const xEnd = (i + 1) * step;
      path += `A ${radius} ${radius} 0 0 1 ${xEnd} 36 `;
    }
    path += `L ${width} 44 L 0 44 Z`;
  } else {
    // Top section hangs down as downward scallops into bottom section
    path = `M 0 0 L ${width} 0 L ${width} 8 `;
    for (let i = count; i > 0; i--) {
      const xEnd = (i - 1) * step;
      path += `A ${radius} ${radius} 0 0 1 ${xEnd} 8 `;
    }
    path += `Z`;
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

interface DripDividerProps {
  /** Color of the dripping top layer */
  dripColor: string;
  /** Highlight sheen color on the drips */
  highlightColor?: string;
  /** Background color visible underneath the drips */
  underColor: string;
  className?: string;
}

/**
 * Playful glossy liquid-inspired dripping section divider inspired by Reference B (Dippin' Donuts).
 * Used selectively to separate the Deep Teal Bestsellers from the Bottle Size Showcase.
 */
export function DripDivider({
  dripColor,
  highlightColor = "rgba(255,255,255,0.22)",
  underColor,
  className = "",
}: DripDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none ${className}`}
      style={{ backgroundColor: underColor }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-[56px] w-full sm:h-[78px] md:h-[104px]"
      >
        {/* Soft drop shadow underneath liquid drip */}
        <path
          d="M0,0 L1440,0 L1440,36 C1398,36 1388,88 1350,88 C1312,88 1304,34 1260,34 C1214,34 1206,66 1172,66 C1136,66 1126,28 1076,28 C1028,28 1018,104 978,104 C938,104 928,38 876,38 C832,38 820,76 782,76 C744,76 734,30 682,30 C634,30 622,94 584,94 C544,94 532,36 482,36 C434,36 426,68 386,68 C346,68 336,28 286,28 C236,28 228,100 186,100 C144,100 134,36 86,36 C46,36 32,64 0,60 Z"
          fill="rgba(38, 59, 49, 0.14)"
          transform="translate(0, 7)"
        />
        {/* Primary liquid drip body */}
        <path
          d="M0,0 L1440,0 L1440,34 C1398,34 1388,84 1350,84 C1312,84 1304,32 1260,32 C1214,32 1206,62 1172,62 C1136,62 1126,26 1076,26 C1028,26 1018,100 978,100 C938,100 928,36 876,36 C832,36 820,72 782,72 C744,72 734,28 682,28 C634,28 622,90 584,90 C544,90 532,34 482,34 C434,34 426,64 386,64 C346,64 336,26 286,26 C236,26 228,96 186,96 C144,96 134,34 86,34 C46,34 32,60 0,56 Z"
          fill={dripColor}
        />
        {/* Subtle glossy specular highlights on the deepest drips */}
        <ellipse cx="186" cy="80" rx="10" ry="4" fill={highlightColor} />
        <ellipse cx="584" cy="74" rx="10" ry="4" fill={highlightColor} />
        <ellipse cx="978" cy="84" rx="11" ry="4" fill={highlightColor} />
        <ellipse cx="1350" cy="68" rx="9" ry="3.5" fill={highlightColor} />
      </svg>
    </div>
  );
}

interface StarburstBadgeSvgProps {
  color: string;
  className?: string;
}

/**
 * Playful 14-point wavy starburst burst behind circular flavour bottles (Reference A).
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

  // Smooth quadratic curves through midpoints for juicy playful organic points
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
