"use client";

import React from "react";
import { BRAND } from "@/data/brand";

const PILL_STYLES = [
  "bg-gold text-forest",
  "bg-teal text-cream",
  "bg-lime text-forest",
  "bg-coral text-cream",
  "bg-forest text-cream",
  "bg-cream-deep text-forest border border-forest/15",
];

export function BrandMarquee() {
  const repeated = [...BRAND.marqueeItems, ...BRAND.marqueeItems];

  return (
    <div
      aria-label="Cia Natural highlights"
      className="relative overflow-hidden bg-cream py-5 sm:py-6"
    >
      <div className="animate-cia-marquee flex w-max items-center gap-3">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase shadow-xs sm:px-5 sm:py-2 sm:text-xs ${
              PILL_STYLES[idx % PILL_STYLES.length]
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
