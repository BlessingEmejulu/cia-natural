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
    <section
      id="flavours"
      className="relative scroll-mt-16 bg-cream pt-14 pb-0 sm:pt-18 lg:pt-22"
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        {/* Centered Bold Uppercase Zesta Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-accent inline-block rounded-full border border-forest/15 bg-white px-4 py-1 text-sm font-semibold italic text-forest/80">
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

        {/* Zesta Circular Starburst Flavour Row */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-6 sm:gap-7 lg:mt-12 lg:grid-cols-4">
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

      {/* Crisp Scalloped Bottom Edge into Deep Teal Bestseller Section */}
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
      className="group flex flex-col items-center rounded-3xl p-2 text-center focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
    >
      {/* Circular White Badge with Subtle Starburst */}
      <div className="relative flex aspect-square w-full max-w-[205px] items-center justify-center rounded-full bg-white p-3.5 shadow-[0_12px_28px_rgba(38,59,49,0.08)] ring-1 ring-forest/6 transition-shadow duration-300 group-hover:shadow-[0_18px_36px_rgba(38,59,49,0.14)]">
        <motion.div
          variants={{ hover: { rotate: 18, scale: 1.07 } }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="absolute inset-2 flex items-center justify-center"
        >
          <StarburstBadgeSvg
            color={product.accentBg}
            className="h-full w-full drop-shadow-xs"
          />
        </motion.div>

        <motion.img
          src={displayBottle}
          alt={product.name}
          width={280}
          height={600}
          loading="lazy"
          variants={{
            hover: { y: -10, scale: 1.07, rotate: index % 2 === 0 ? -3 : 3 },
          }}
          transition={{ type: "spring", stiffness: 280, damping: 16 }}
          className="relative z-10 h-[74%] w-auto object-contain drop-shadow-[0_12px_16px_rgba(38,59,49,0.25)]"
        />

        {/* Real Ingredient Cue Medallion */}
        <motion.div
          variants={{ hover: { scale: 1.12, rotate: -6 } }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="absolute right-1.5 bottom-1.5 z-20 h-12 w-12 overflow-hidden rounded-full border-[3px] border-white bg-cream shadow-md sm:h-13 sm:w-13"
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

        {product.isConceptPhoto && (
          <span className="absolute top-3 left-3 z-20 rounded-full bg-forest/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-cream uppercase">
            Concept Photo
          </span>
        )}
      </div>

      {/* Zesta Bracketed Uppercase Label */}
      <div className="mt-5 flex flex-col items-center">
        <span className="inline-flex items-center gap-1.5 font-display text-base font-extrabold tracking-[-0.01em] text-forest uppercase transition-colors group-hover:text-coral">
          <span className="font-sans font-medium text-forest/35">[</span>
          {product.bracketLabel}
          <span className="font-sans font-medium text-forest/35">]</span>
        </span>
        <p className="font-accent mt-1.5 max-w-[240px] text-[13px] leading-snug italic text-forest/80">
          {product.tagline}
        </p>
        <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-forest px-3.5 py-1.5 text-[10px] font-extrabold tracking-[0.1em] text-cream uppercase shadow-xs transition-all group-hover:bg-coral">
          Pick flavour
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </motion.button>
  );
}
