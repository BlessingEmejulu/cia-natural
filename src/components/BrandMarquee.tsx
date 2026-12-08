"use client";

import React from "react";
import { BRAND } from "@/data/brand";

const PILL_STYLES = [
  "bg-gold text-forest",
  "bg-teal text-cream",
  "bg-lime text-forest",
  "bg-coral text-white",
  "bg-forest text-cream",
  "bg-cream-deep text-forest border border-forest/15",
];

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-3">
      {BRAND.marqueeItems.map((label, idx) => (
        <span
          key={`${label}-${idx}`}
          className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase shadow-xs sm:px-5 sm:py-2 sm:text-xs ${
            PILL_STYLES[idx % PILL_STYLES.length]
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
          {label}
        </span>
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <div
      aria-label="Cia Natural highlights"
      className="relative overflow-hidden bg-cream py-5 sm:py-6"
    >
      <div className="animate-cia-marquee flex w-max items-center gap-3">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </div>
  );
}
