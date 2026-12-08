"use client";

import React, { useRef } from "react";
import { ArrowDownRight, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { BRAND, buildQuickWhatsAppUrl } from "@/data/brand";
import { ScallopedDivider } from "./SectionDividers";

const HEADLINE_WORDS = ["GOODNESS", "IN", "EVERY", "SIP."];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Subtle editorial parallax layers
  const bottleY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const splashY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const sideBottleY = useTransform(scrollYProgress, [0, 1], [0, -54]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-coral text-cream"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 75% 65% at 50% 54%, #E46B5F 0%, #D95B50 58%, #CD4D42 100%)",
      }}
    >
      {/* Subtle repeating decorative dots inspired by Reference B */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(#F8F3E9 2px, transparent 2px)",
          backgroundSize: "34px 34px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-7 pb-0 sm:px-6 sm:pt-10 lg:px-8 lg:pt-11">
        {/* Top micro-bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-3 flex flex-wrap items-center justify-center gap-2 sm:mb-4"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/30 bg-cream/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-cream uppercase backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5 text-gold" />
            {BRAND.location}
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-cream/30 bg-cream/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-cream uppercase backdrop-blur-xs sm:inline-flex">
            <Sparkles className="h-3.5 w-3.5 text-lime" />
            Tigernut Blends &amp; Spicy Zobo
          </span>
        </motion.div>

        {/* OVERSIZED REFERENCE-A UPPERCASE DISPLAY HEADLINE */}
        <div className="relative mx-auto max-w-6xl text-center">
          {/* Playful 3-ray burst accents flanking the giant headline (nodding to Reference A) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="pointer-events-none absolute -top-2 -left-1 hidden h-10 w-10 text-gold md:block lg:-left-4 lg:h-12 lg:w-12"
          >
            <path
              d="M36 38 L16 20 M38 26 L12 10 M24 40 L8 32"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="pointer-events-none absolute -top-2 -right-1 hidden h-10 w-10 text-gold md:block lg:-right-4 lg:h-12 lg:w-12"
          >
            <path
              d="M12 38 L32 20 M10 26 L36 10 M24 40 L40 32"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>

          <h1
            aria-label="GOODNESS IN EVERY SIP."
            className="font-display text-[clamp(2.8rem,9.8vw,7.4rem)] leading-[0.88] font-extrabold tracking-[-0.04em] text-white uppercase drop-shadow-[0_6px_22px_rgba(120,25,18,0.22)]"
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 36, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.08 * idx,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mr-[0.22em] inline-block last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* HERO COMPOSITION STAGE: Desktop wide 3-column / Mobile stacked with prominent bottle */}
        <div className="relative mt-4 grid grid-cols-1 items-end gap-6 lg:mt-2 lg:grid-cols-12 lg:gap-4">
          {/* LEFT EDITORIAL COPY + ROTATING NATURAL SEAL (Order 2 on mobile, Order 1 on desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="relative z-30 order-2 flex flex-col items-center pb-8 text-center lg:order-1 lg:col-span-3 lg:items-start lg:pb-16 lg:text-left"
          >
            <span className="font-accent mb-2 inline-block rounded-full bg-forest/25 px-3.5 py-0.5 text-base font-semibold italic text-white backdrop-blur-xs sm:text-lg">
              Creamy, chilled &amp; real —
            </span>
            <p className="max-w-xs text-sm leading-relaxed font-medium text-white sm:text-base">
              Discover our collection of creamy tigernut blends and bold,
              refreshing zobo drinks.
            </p>

            {/* Mobile CTAs sit neatly right under supporting copy */}
            <div className="mt-5 flex w-full max-w-sm flex-col gap-3 sm:flex-row sm:justify-center lg:hidden">
              <a
                href="#flavours"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-xs font-extrabold tracking-[0.12em] text-forest uppercase shadow-lg transition-transform active:scale-95"
              >
                Explore Our Drinks
                <ArrowDownRight className="h-4 w-4 text-coral" />
              </a>
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border-2 border-cream/80 bg-teal px-6 py-3 text-xs font-extrabold tracking-[0.12em] text-cream uppercase shadow-lg transition-transform active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </a>
            </div>

            {/* Playful Rotating Seal Stamp (Desktop) */}
            <div className="mt-8 hidden items-center gap-4 lg:flex">
              <div className="relative flex h-24 w-24 items-center justify-center">
                <svg
                  viewBox="0 0 120 120"
                  className="animate-cia-spin-slow h-full w-full text-gold"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="ciaSealCircle"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text className="fill-current font-sans text-[10.5px] font-bold tracking-[0.2em] uppercase">
                    <textPath href="#ciaSealCircle" startOffset="0%">
                      100% NATURAL • SHAKE &amp; TAKE • CHILLED •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute flex h-11 w-11 items-center justify-center rounded-full bg-cream font-display text-xs font-extrabold text-teal shadow-md">
                  CIA
                </span>
              </div>
              <div className="text-left">
                <p className="font-accent text-sm font-semibold italic text-white">
                  Chilled Fresh
                </p>
                <p className="text-xs font-medium text-cream/95">35cl &amp; 50cl Bottles</p>
              </div>
            </div>
          </motion.div>

          {/* CENTER OVERSIZED BEVERAGE BOTTLE & DYNAMIC SPLASH STAGE (Order 1 on mobile!) */}
          <div className="relative order-1 flex min-h-[340px] items-end justify-center sm:min-h-[430px] lg:order-2 lg:col-span-6 lg:min-h-[490px]">
            {/* Full-bleed Dynamic Creamy Splash + Floating Tigernuts + Fruit Burst */}
            <motion.div
              style={{ y: splashY }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-[-10%] bottom-5 z-0 flex items-center justify-center sm:inset-x-[-12%] sm:bottom-6 lg:inset-x-[-16%] lg:bottom-8"
            >
              <img
                src="/images/hero/hero-splash-burst.webp"
                alt="Dynamic creamy tigernut milk splash with flying tigernuts, banana slices, ginger, and hibiscus petals"
                width={1376}
                height={768}
                fetchPriority="high"
                className="w-full max-w-[740px] object-contain drop-shadow-[0_18px_28px_rgba(92,18,12,0.22)] select-none"
              />
            </motion.div>

            {/* Supporting REAL 35cl Slim Ribbed Bottle peeking playfully on the left-back */}
            <motion.div
              style={{ y: sideBottleY }}
              initial={{ opacity: 0, x: -30, rotate: -18 }}
              animate={{ opacity: 1, x: 0, rotate: -11 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute bottom-6 left-[8%] z-10 sm:left-[14%] lg:left-[10%]"
            >
              <motion.img
                animate={{ y: [0, -9, 0], rotate: [-11, -9, -11] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
                src="/images/products/bottle-35cl-cutout.webp"
                alt="Cia Natural 35cl slim ribbed tigernut bottle with blue cap"
                width={341}
                height={1020}
                className="h-[205px] w-auto object-contain drop-shadow-[0_22px_28px_rgba(55,14,10,0.42)] sm:h-[265px] lg:h-[315px]"
              />
            </motion.div>

            {/* Supporting Spicy Zobo Concept Bottle peeking playfully on the right-back */}
            <motion.div
              style={{ y: sideBottleY }}
              initial={{ opacity: 0, x: 30, rotate: 18 }}
              animate={{ opacity: 1, x: 0, rotate: 11 }}
              transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute right-[8%] bottom-6 z-10 sm:right-[14%] lg:right-[10%]"
            >
              <motion.img
                animate={{ y: [0, -11, 0], rotate: [11, 9, 11] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                src="/images/products/zobo-concept-cutout.webp"
                alt="Cia Natural Spicy Zobo concept bottle"
                width={374}
                height={1020}
                className="h-[200px] w-auto object-contain drop-shadow-[0_22px_28px_rgba(55,14,10,0.45)] sm:h-[260px] lg:h-[310px]"
              />
            </motion.div>

            {/* DOMINANT CENTRAL REAL 50CL CIA NATURAL BOTTLE */}
            <motion.div
              style={{ y: bottleY }}
              initial={{ opacity: 0, y: 65, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 -mb-3 flex justify-center sm:-mb-4"
            >
              <motion.img
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                src="/images/products/bottle-50cl-cutout.webp"
                alt="Cia Natural 50cl Tiger Nut Drink bottle with authentic Cia Natural label"
                width={479}
                height={1020}
                fetchPriority="high"
                className="h-[310px] w-auto object-contain drop-shadow-[0_28px_40px_rgba(58,12,8,0.46)] sm:h-[395px] lg:h-[460px]"
              />
            </motion.div>
          </div>

          {/* RIGHT DESKTOP CTA STACK (Order 3) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="relative z-30 order-3 hidden flex-col items-end pb-16 text-right lg:col-span-3 lg:flex"
          >
            <div className="mb-5 flex flex-col items-end gap-1.5">
              <span className="rounded-full bg-gold px-3.5 py-1 text-[11px] font-extrabold tracking-[0.1em] text-forest uppercase shadow-sm">
                4 Signature Flavours
              </span>
              <span className="font-accent text-sm font-medium italic text-cream/90">
                Keep Frozen · Shake &amp; Take
              </span>
            </div>

            <div className="flex w-full max-w-[240px] flex-col gap-3">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#flavours"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 text-xs font-extrabold tracking-[0.12em] text-forest uppercase shadow-[0_12px_28px_rgba(90,18,12,0.28)] transition-colors hover:bg-gold"
              >
                Explore Our Drinks
                <ArrowDownRight className="h-4 w-4 text-coral" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-cream/80 bg-teal px-6 py-3.5 text-xs font-extrabold tracking-[0.12em] text-cream uppercase shadow-[0_12px_28px_rgba(12,60,49,0.3)] transition-colors hover:bg-forest"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Iconic Scalloped Bottom Edge transitioning cleanly into Cream #F8F3E9 */}
      <ScallopedDivider topColor="transparent" bottomColor="#F8F3E9" direction="up" className="relative z-30" />
    </section>
  );
}
