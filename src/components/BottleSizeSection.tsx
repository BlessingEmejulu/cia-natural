"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { BOTTLE_SIZES, type BottleSizeId } from "@/data/products";

interface BottleSizeSectionProps {
  onPickSize: (size: BottleSizeId) => void;
}

export function BottleSizeSection({ onPickSize }: BottleSizeSectionProps) {
  const [focusedSize, setFocusedSize] = useState<BottleSizeId>("50cl");

  const size35 = BOTTLE_SIZES["35cl"];
  const size50 = BOTTLE_SIZES["50cl"];

  return (
    <section id="sizes" className="relative scroll-mt-16 bg-cream py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-accent inline-block rounded-full bg-lime/45 px-4 py-1 text-sm font-semibold italic text-forest">
            Two real bottles
          </span>
          <h2 className="mt-3 font-display text-3xl leading-[0.98] font-extrabold tracking-[-0.035em] text-forest uppercase sm:text-5xl lg:text-[3.7rem]">
            YOUR SIP. YOUR SIZE.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-forest/75 sm:text-base">
            Whether you want the slim ribbed blue-cap bottle for class runs or
            the generous rounded black-cap bottle for full refreshment, every
            pour stays chilled and unmistakable.
          </p>
        </motion.div>

        {/* Side-by-Side Real Bottle Comparison Stage */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:items-stretch">
          {/* 35CL BOTTLE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            onMouseEnter={() => setFocusedSize("35cl")}
            className={`relative flex flex-col justify-between overflow-hidden rounded-[2.25rem] border-2 p-6 transition-all duration-300 sm:p-8 lg:col-span-6 ${
              focusedSize === "35cl"
                ? "border-teal bg-white shadow-[0_24px_50px_rgba(23,107,89,0.14)]"
                : "border-forest/10 bg-white/80 shadow-[0_12px_30px_rgba(38,59,49,0.06)]"
            }`}
          >
            {/* Background organic accent blob */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-52 w-52 rounded-full bg-lime/30 blur-2xl"
            />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 text-xs font-bold tracking-[0.08em] text-teal uppercase">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: size35.capHex }}
                  />
                  {size35.capColor}
                </span>
                <h3 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.035em] text-forest uppercase sm:text-5xl">
                  35CL
                </h3>
                <p className="font-accent text-sm font-medium italic text-forest/70">
                  {size35.subtitle}
                </p>
              </div>
              <span className="rounded-2xl bg-cream px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] text-forest uppercase">
                Slim Ribbed
              </span>
            </div>

            {/* Prominent REAL 35cl Bottle */}
            <div className="relative z-10 my-6 flex h-[310px] items-end justify-center sm:h-[360px]">
              <div
                aria-hidden="true"
                className="absolute bottom-2 h-8 w-44 rounded-full bg-forest/15 blur-md"
              />
              <motion.img
                animate={{
                  y: focusedSize === "35cl" ? -8 : 0,
                  scale: focusedSize === "35cl" ? 1.04 : 1,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                src={size35.imageCutout}
                alt="Cia Natural 35cl slim ribbed plastic bottle with blue cap"
                width={341}
                height={1020}
                loading="lazy"
                className="relative z-10 h-[84%] w-auto object-contain drop-shadow-[0_20px_28px_rgba(38,59,49,0.22)]"
              />
            </div>

            <div className="relative z-10 space-y-4">
              <p className="text-sm leading-relaxed text-forest/80">
                {size35.bestFor}
              </p>
              <ul className="space-y-2">
                {size35.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs font-semibold text-forest/85"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-forest">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onPickSize("35cl")}
                className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-teal px-6 py-3 text-xs font-extrabold tracking-[0.12em] text-cream uppercase shadow-sm transition-colors hover:bg-coral"
              >
                Order 35cl Bottles
              </button>
            </div>
          </motion.div>

          {/* 50CL BOTTLE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            onMouseEnter={() => setFocusedSize("50cl")}
            className={`relative flex flex-col justify-between overflow-hidden rounded-[2.25rem] border-2 p-6 transition-all duration-300 sm:p-8 lg:col-span-6 ${
              focusedSize === "50cl"
                ? "border-coral bg-white shadow-[0_24px_50px_rgba(217,91,80,0.16)]"
                : "border-forest/10 bg-white/80 shadow-[0_12px_30px_rgba(38,59,49,0.06)]"
            }`}
          >
            {/* Background organic accent blob */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full bg-gold/40 blur-2xl"
            />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-1 text-xs font-bold tracking-[0.08em] text-forest uppercase">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: size50.capHex }}
                  />
                  {size50.capColor}
                </span>
                <h3 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.035em] text-forest uppercase sm:text-5xl">
                  50CL
                </h3>
                <p className="font-accent text-sm font-medium italic text-forest/70">
                  {size50.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-2xl bg-coral px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] text-cream uppercase">
                <Sparkles className="h-3 w-3 text-gold" />
                Most Popular
              </span>
            </div>

            {/* Prominent REAL 50cl Bottle (tallest relative scale) */}
            <div className="relative z-10 my-6 flex h-[310px] items-end justify-center sm:h-[360px]">
              <div
                aria-hidden="true"
                className="absolute bottom-2 h-8 w-52 rounded-full bg-forest/18 blur-md"
              />
              <motion.img
                animate={{
                  y: focusedSize === "50cl" ? -8 : 0,
                  scale: focusedSize === "50cl" ? 1.04 : 1,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                src={size50.imageCutout}
                alt="Cia Natural 50cl larger rounded plastic bottle with black cap"
                width={479}
                height={1020}
                loading="lazy"
                className="relative z-10 h-[96%] w-auto object-contain drop-shadow-[0_22px_30px_rgba(38,59,49,0.24)]"
              />
            </div>

            <div className="relative z-10 space-y-4">
              <p className="text-sm leading-relaxed text-forest/80">
                {size50.bestFor}
              </p>
              <ul className="space-y-2">
                {size50.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs font-semibold text-forest/85"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-forest">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onPickSize("50cl")}
                className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-coral px-6 py-3 text-xs font-extrabold tracking-[0.12em] text-cream uppercase shadow-sm transition-colors hover:bg-teal"
              >
                Order 50cl Bottles
              </button>
            </div>
          </motion.div>
        </div>

        {/* Wide Editorial Action Banner Featuring the Authentic 35cl Splash Photograph */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-10 overflow-hidden rounded-[2.25rem] border border-forest/10 bg-cream-deep shadow-md"
        >
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-[16/9]">
              <img
                src="/images/products/bottle-35cl-splash.webp"
                alt="Cia Natural 35cl bottle in motion with creamy tigernut milk splash and floating tigernuts"
                width={1400}
                height={781}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <span className="font-accent inline-block rounded-full bg-gold px-3.5 py-1 text-xs font-semibold italic text-forest">
                Shake &amp; take ritual
              </span>
              <h3 className="mt-3 font-display text-2xl leading-[1.02] font-extrabold tracking-[-0.035em] text-forest uppercase sm:text-3xl">
                SERVED ICE-COLD. NEVER WATERED DOWN.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-forest/75">
                Keep your bottle frozen or deeply chilled, give it a hearty
                shake before opening, and enjoy thick, fresh flavour crafted
                right here in Uli Campus.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
