"use client";

import React from "react";
import { BOTTLE_SIZES, type BottleSizeId } from "@/data/products";

interface BottleSizeSectionProps {
  onPickSize: (size: BottleSizeId) => void;
}

export function BottleSizeSection({ onPickSize }: BottleSizeSectionProps) {
  const sizes = [BOTTLE_SIZES["35cl"], BOTTLE_SIZES["50cl"]];

  return (
    <section
      id="sizes"
      className="scroll-mt-16 bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-forest uppercase sm:text-6xl">
            Pick your bottle.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-forest/75 sm:text-lg">
            Every flavour comes in two real bottles: our slim ribbed 35cl with
            the blue cap, or our larger rounded 50cl with the black cap.
          </p>
        </div>

        {/* Side-by-Side Unboxed Real Studio Bottle Photographs */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:mt-14 lg:gap-14">
          {sizes.map((spec) => (
            <article key={spec.id} className="group flex flex-col">
              <div className="aspect-[4/4.5] overflow-hidden rounded-2xl bg-cream-deep">
                <img
                  src={spec.imageStudio}
                  alt={`Cia Natural ${spec.title} — ${spec.capNote}`}
                  width={960}
                  height={1192}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-forest uppercase sm:text-3xl">
                    {spec.title}
                  </h3>
                  <p className="font-accent mt-0.5 text-sm italic text-teal">
                    {spec.capNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onPickSize(spec.id)}
                  className="shrink-0 text-sm font-bold text-coral transition-colors hover:text-forest focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
                >
                  Order {spec.label} →
                </button>
              </div>

              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-forest/78">
                {spec.description}
              </p>
            </article>
          ))}
        </div>

        {/* Full-Width Real Splash Action Photograph (Zero Overlay Clutter) */}
        <figure className="mt-16 lg:mt-20">
          <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-cream-deep sm:aspect-[21/10]">
            <img
              src="/images/products/bottle-35cl-splash.webp"
              alt="Cia Natural 35cl ribbed tigernut bottle with creamy milk splash and floating tigernuts"
              width={1400}
              height={781}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-forest/65 sm:text-sm">
            <span>
              Natural tigernut cream settles when deeply chilled — shake well
              before opening.
            </span>
            <span className="font-accent italic text-forest/80">
              Keep frozen · Shake and take
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
