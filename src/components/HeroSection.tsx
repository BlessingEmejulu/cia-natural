"use client";

import React, { useRef } from "react";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { BRAND, buildQuickWhatsAppUrl } from "@/data/brand";
import { ScallopedDivider } from "./SectionDividers";

const HEADLINE_LINES: string[][] = [
  ["GOODNESS", "IN"],
  ["EVERY", "SIP."],
];

const SUPPORTING_COPY =
  "Discover our collection of creamy tigernut blends and bold, refreshing zobo drinks.";

function BurstStrokes({ side }: { side: "left" | "right" }) {
  const d =
    side === "left"
      ? "M40 40 L18 22 M42 24 L20 6 M26 44 L6 36"
      : "M8 40 L30 22 M6 24 L28 6 M22 44 L42 36";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`pointer-events-none absolute top-[-0.16em] h-[0.42em] w-[0.42em] text-white ${
        side === "left" ? "left-[-0.44em]" : "right-[-0.44em]"
      }`}
    >
      <path d={d} stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function HeroCta({
  href,
  children,
  variant,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant: "solid" | "outline";
  external?: boolean;
}) {
  const base =
    "inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-7 text-xs font-extrabold tracking-[0.12em] uppercase transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cream/50";
  const styles =
    variant === "solid"
      ? "bg-forest text-white shadow-[0_14px_30px_rgba(22,38,31,0.42)] ring-2 ring-white/20 hover:bg-teal hover:shadow-[0_18px_36px_rgba(22,38,31,0.5)]"
      : "border-2 border-white bg-white/12 text-white backdrop-blur-xs hover:bg-white hover:text-forest";
  return (
    <motion.a
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${styles}`}
    >
      {children}
    </motion.a>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Bottle sinks behind the scalloped edge as you scroll; splash drifts the other way.
  const bottleY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const splashY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  let wordIndex = 0;

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-coral text-cream"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 60% at 50% 62%, #E36A5E 0%, #D95B50 55%, #CB4A40 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#F8F3E9 2px, transparent 2px)",
          backgroundSize: "34px 34px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
        {/* Giant full-width headline */}
        <h1
          aria-label="Goodness in every sip."
          className="text-center font-display text-[clamp(3rem,10.6vw,9.6rem)] leading-[0.86] font-extrabold tracking-[-0.045em] text-white uppercase drop-shadow-[0_6px_22px_rgba(120,25,18,0.2)]"
        >
          {HEADLINE_LINES.map((line, lineIdx) => (
            <span key={lineIdx} className="block">
              <span className="relative inline-block">
                {lineIdx === 0 && <BurstStrokes side="left" />}
                {lineIdx === 0 && <BurstStrokes side="right" />}
                {line.map((word) => {
                  const idx = wordIndex++;
                  return (
                    <motion.span
                      key={word}
                      aria-hidden="true"
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.07 * idx, ease: [0.22, 1, 0.36, 1] }}
                      className="mr-[0.18em] inline-block last:mr-0"
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </span>
            </span>
          ))}
        </h1>

        {/* Mobile & tablet: copy + CTAs under the headline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-5 flex flex-col items-center gap-4 text-center lg:hidden"
        >
          <p className="max-w-xs text-[11px] leading-relaxed font-medium tracking-[0.1em] text-cream/90 uppercase">
            {SUPPORTING_COPY}
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <HeroCta href="#flavours" variant="outline">
              Explore our drinks
              <ArrowDownRight className="h-4 w-4" />
            </HeroCta>
            <HeroCta href={buildQuickWhatsAppUrl()} variant="solid" external>
              <MessageCircle className="h-4 w-4" />
              Order on WhatsApp
            </HeroCta>
          </div>
        </motion.div>

        {/* Product stage: one bottle, centred, cut off by the scalloped edge */}
        <div className="relative mt-3 flex h-[390px] items-end justify-center sm:h-[480px] lg:mt-2 lg:h-[540px]">
          {/* Desktop: small copy left */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="absolute top-4 left-0 z-30 hidden max-w-[250px] text-left lg:block"
          >
            <span className="font-accent text-base font-semibold text-white italic">
              {BRAND.location}
            </span>
            <p className="mt-2 text-[11px] leading-relaxed font-medium tracking-[0.1em] text-cream/90 uppercase">
              {SUPPORTING_COPY}
            </p>
          </motion.div>

          {/* Desktop: CTAs right */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="absolute top-4 right-0 z-30 hidden flex-col items-end gap-2.5 lg:flex"
          >
            <HeroCta href="#flavours" variant="outline">
              Explore our drinks
              <ArrowDownRight className="h-4 w-4" />
            </HeroCta>
            <HeroCta href={buildQuickWhatsAppUrl()} variant="solid" external>
              <MessageCircle className="h-4 w-4" />
              Order on WhatsApp
            </HeroCta>
          </motion.div>

          {/* Splash, fruit and floating tigernuts behind the bottle */}
          <motion.div
            style={{ y: splashY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-[-10%] top-[2%] bottom-[6%] z-0 flex items-center justify-center"
          >
            <img
              src="/images/hero/hero-splash-burst.webp"
              alt=""
              width={1376}
              height={768}
              fetchPriority="high"
              className="w-full max-w-[920px] object-contain drop-shadow-[0_18px_28px_rgba(92,18,12,0.2)] select-none"
            />
          </motion.div>

          {/* The bottle */}
          <motion.div
            style={{ y: bottleY }}
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 -mb-[70px] sm:-mb-[90px] lg:-mb-[110px]"
          >
            <motion.img
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              src="/images/products/bottle-50cl-cutout.webp"
              alt="Cia Natural 50cl Tiger Nut Drink bottle"
              width={564}
              height={1200}
              fetchPriority="high"
              className="h-[400px] w-auto object-contain drop-shadow-[0_28px_40px_rgba(58,12,8,0.45)] sm:h-[500px] lg:h-[600px]"
            />
          </motion.div>
        </div>
      </div>

      {/* Scalloped edge drawn over the bottle's base */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
        <ScallopedDivider topColor="transparent" bottomColor="#F8F3E9" direction="up" />
      </div>
    </section>
  );
}
