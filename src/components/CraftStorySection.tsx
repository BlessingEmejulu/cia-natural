"use client";

import React from "react";
import { BRAND, buildQuickWhatsAppUrl } from "@/data/brand";

export function CraftStorySection() {
  return (
    <section
      id="craft"
      className="scroll-mt-16 bg-teal py-20 text-cream sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Pull Statement + Human Story */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-white uppercase sm:text-5xl lg:col-span-7 lg:text-[4rem]">
            Keep it frozen.{" "}
            <span className="font-accent font-semibold normal-case italic text-gold">
              Shake it hard.
            </span>{" "}
            Pour it thick.
          </h2>
          <p className="text-base leading-relaxed text-cream/85 lg:col-span-5">
            We make our tigernut drinks and spicy zobo the straightforward way:
            whole soaked tigernuts, ripe bananas, freshly pressed ginger, and
            steeped hibiscus petals. No added sugar, no preservatives, and never
            watered down.
          </p>
        </div>

        {/* Clean Unboxed Poured-Glassware Photographic Diptych */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:gap-10">
          <figure>
            <div className="aspect-[4/4.6] overflow-hidden rounded-2xl bg-teal-dark">
              <img
                src="/images/editorial/tigernut-pour.webp"
                alt="Chilled creamy tigernut drink in a frosted glass beside whole tigernuts and banana slices"
                width={900}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-cream/80">
              <span className="font-semibold text-white">Tigernut blends</span>{" "}
              — Plain, Banana Blend, or Spicy with fresh ginger.
            </figcaption>
          </figure>

          <figure className="sm:mt-12">
            <div className="aspect-[4/4.6] overflow-hidden rounded-2xl bg-teal-dark">
              <img
                src="/images/editorial/zobo-pour.webp"
                alt="Ice-cold deep red hibiscus zobo poured in a fluted glass beside hibiscus flowers and fresh sliced ginger"
                width={900}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-cream/80">
              <span className="font-semibold text-white">Spicy Zobo</span> —
              deep crimson hibiscus steeped with warm ginger.
            </figcaption>
          </figure>
        </div>

        {/* Quiet Human Conversion Row */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-8">
          <p className="text-sm text-cream/85">
            Bottled chilled in {BRAND.location}. Ask what&apos;s cold right now.
          </p>
          <a
            href={buildQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center rounded-full bg-cream px-6 py-2.5 text-sm font-bold text-forest transition-colors hover:bg-gold focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            Message {BRAND.displayPhone} →
          </a>
        </div>
      </div>
    </section>
  );
}
