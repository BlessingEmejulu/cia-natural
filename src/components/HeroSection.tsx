"use client";

import React from "react";
import { motion } from "motion/react";
import { BRAND, buildQuickWhatsAppUrl } from "@/data/brand";

export function HeroSection() {
  return (
    <section id="top" className="relative bg-coral text-cream">
      <div className="grid min-h-[calc(100svh-68px)] max-h-[860px] grid-cols-1 lg:grid-cols-12">
        {/* Left Canvas: Confident Brand Poster Typography (No Masthead, No KPI Bar, No Pill Spam) */}
        <div className="order-2 flex flex-col justify-between px-5 py-10 sm:px-10 sm:py-12 lg:order-1 lg:col-span-6 lg:px-14 lg:py-14 xl:px-20">
          <p className="text-xs font-semibold tracking-[0.14em] text-cream/85 uppercase">
            {BRAND.location}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="my-8 lg:my-0"
          >
            <h1 className="font-display text-[clamp(3rem,7.2vw,6.2rem)] leading-[0.88] font-extrabold tracking-[-0.045em] text-white uppercase">
              GOODNESS
              <br />
              IN EVERY
              <br />
              SIP.
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-white/92 sm:text-lg">
              Cold, creamy tigernut blends and bold spiced zobo, bottled fresh
              with no sugar or preservatives.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-forest px-7 py-3 text-sm font-bold text-cream transition-colors hover:bg-cream hover:text-forest focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Order on WhatsApp
              </a>
              <a
                href="#drinks"
                className="inline-flex min-h-[52px] items-center justify-center px-2 text-sm font-semibold text-white underline decoration-white/45 underline-offset-8 transition-colors hover:decoration-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                See all 4 drinks ↓
              </a>
            </div>
          </motion.div>

          <p className="font-accent text-sm italic text-cream/85">
            Available chilled in 35cl and 50cl bottles. Keep frozen, shake well.
          </p>
        </div>

        {/* Right Canvas: Full-Bleed Real Sunlit Photograph of the Authentic Cia Natural Bottle */}
        <div className="relative order-1 aspect-[4/4.2] w-full overflow-hidden bg-cream-deep sm:aspect-[16/11] lg:order-2 lg:col-span-6 lg:aspect-auto lg:h-full">
          <img
            src="/images/products/bottle-50cl-studio.webp"
            alt="Cia Natural 50cl Tiger Nut Drink bottle resting on natural wood with whole tigernuts in warm sunlight"
            width={960}
            height={1192}
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
