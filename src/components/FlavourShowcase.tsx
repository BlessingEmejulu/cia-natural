"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, type ProductItem } from "@/data/products";
import { ScallopedDivider, StarburstBadgeSvg } from "./SectionDividers";

interface FlavourShowcaseProps {
  onSelectFlavour: (productId: string) => void;
}

export function FlavourShowcase({ onSelectFlavour }: FlavourShowcaseProps) {
  return (
    <section id="flavours" className="relative scroll-mt-16 bg-cream pt-12 pb-0 sm:pt-16 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-accent inline-block rounded-full bg-gold/35 px-4 py-1 text-sm font-semibold italic text-forest">
            Four signature chills
          </span>
          <h2 className="mt-3 font-display text-3xl leading-[0.98] font-extrabold tracking-[-0.035em] text-forest uppercase sm:text-5xl lg:text-[3.7rem]">
            EXPLORE OUR FLAVOURS.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-forest/75 sm:text-base">
            From silky classic tigernut to vibrant banana blend, lively spiced
            ginger, and ruby hibiscus zobo — tap any flavour to start your order.
          </p>
        </motion.div>

        {/* Circular / Starburst Flavour Grid (Reference A inspired!) */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-7">
          {PRODUCTS.map((product, index) => (
            <FlavourCircleCard
              key={product.id}
              product={product}
              index={index}
              onSelect={() => onSelectFlavour(product.id)}
            />
          ))}
        </div>
      </div>

      {/* Crisp Scalloped Bottom Edge transitioning into Deep Teal Bestseller Section */}
      <ScallopedDivider topColor="#F8F3E9" bottomColor="#176B59" direction="up" />
    </section>
  );
}

function FlavourCircleCard({
  product,
  index,
  onSelect,
}: {
  product: ProductItem;
  index: number;
  onSelect: () => void;
}) {
  // Showcase alternate real bottle styles so visitors immediately feel both 35cl & 50cl character
  const displayBottle =
    product.id === "banana-blend"
      ? product.images["35cl"]
      : product.images["50cl"];

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover="hover"
      className="group flex flex-col items-center rounded-3xl p-2 text-center focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 focus-visible:outline-none"
    >
      {/* Circular White Container with Vivid Wavy Starburst Splash */}
      <div className="relative flex aspect-square w-full max-w-[265px] items-center justify-center rounded-full bg-white p-4 shadow-[0_14px_34px_rgba(38,59,49,0.08)] ring-1 ring-forest/6 transition-shadow duration-300 group-hover:shadow-[0_22px_44px_rgba(38,59,49,0.16)]">
        {/* Rotating Starburst Color Splash */}
        <motion.div
          variants={{
            hover: { rotate: 18, scale: 1.07 },
          }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="absolute inset-2.5 flex items-center justify-center"
        >
          <StarburstBadgeSvg
            color={product.accentBg}
            className="h-full w-full drop-shadow-xs"
          />
        </motion.div>

        {/* Product Bottle popping cleanly from center */}
        <motion.img
          src={displayBottle}
          alt={product.name}
          width={240}
          height={520}
          loading="lazy"
          variants={{
            hover: { y: -12, scale: 1.08, rotate: index % 2 === 0 ? -3 : 3 },
          }}
          transition={{ type: "spring", stiffness: 280, damping: 16 }}
          className="relative z-10 h-[76%] w-auto object-contain drop-shadow-[0_14px_18px_rgba(38,59,49,0.28)]"
        />

        {/* Floating Real Ingredient Cue Medallion (visually differentiates each blend!) */}
        <motion.div
          variants={{
            hover: { scale: 1.12, rotate: -6 },
          }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="absolute right-2 bottom-2 z-20 h-16 w-16 overflow-hidden rounded-full border-[3px] border-white bg-cream shadow-md"
        >
          <img
            src={product.ingredientAccentImage}
            alt={product.ingredientAccentAlt}
            width={64}
            height={64}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Concept photography tag strictly for Zobo as specified */}
        {product.isConceptPhoto && (
          <span className="absolute top-3 left-3 z-20 rounded-full bg-forest/85 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-cream uppercase backdrop-blur-xs">
            Concept Photo
          </span>
        )}
      </div>

      {/* Reference A Bracketed Uppercase Label */}
      <div className="mt-5 flex flex-col items-center">
        <span className="inline-flex items-center gap-1.5 font-display text-base font-extrabold tracking-[-0.01em] text-forest uppercase transition-colors group-hover:text-coral">
          <span className="font-sans font-medium text-forest/35">[</span>
          {product.bracketLabel}
          <span className="font-sans font-medium text-forest/35">]</span>
        </span>
        <p className="font-accent mt-1.5 max-w-[240px] text-[13px] leading-snug italic text-forest/80">
          {product.tagline}
        </p>
        <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-extrabold tracking-[0.1em] text-teal uppercase opacity-85 transition-all group-hover:translate-x-0.5 group-hover:text-coral group-hover:opacity-100">
          Pick this flavour
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </motion.button>
  );
}
