"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, SlidersHorizontal } from "lucide-react";
import { buildQuickWhatsAppUrl } from "@/data/brand";
import { PRODUCTS, type BottleSizeId, type ProductItem } from "@/data/products";
import { DripDivider } from "./SectionDividers";

interface BestsellerSectionProps {
  onPrefillOrder: (productId: string, size: BottleSizeId) => void;
}

export function BestsellerSection({ onPrefillOrder }: BestsellerSectionProps) {
  return (
    <section id="bestsellers" className="relative scroll-mt-16 bg-teal text-cream">
      <div className="bg-teal-pattern relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Section Header (Reference A bold left heading + editorial badge right) */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <span className="font-accent inline-block rounded-full border border-gold/40 bg-gold/15 px-4 py-1 text-sm font-semibold italic text-gold">
              Uli Campus lineup
            </span>
            <h2 className="mt-3 font-display text-3xl leading-[0.98] font-extrabold tracking-[-0.035em] text-white uppercase sm:text-5xl lg:text-[3.7rem]">
              OUR FAVOURITE SIPS.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="max-w-md text-sm leading-relaxed text-cream/85 sm:text-base"
          >
            Switch between <strong className="text-gold">35cl</strong> and{" "}
            <strong className="text-gold">50cl</strong> on any bottle below to
            preview your size and order straight on WhatsApp.
          </motion.p>
        </div>

        {/* Editorial Beverage Poster Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {PRODUCTS.map((product, idx) => (
            <BestsellerPosterCard
              key={product.id}
              product={product}
              index={idx}
              onPrefillOrder={onPrefillOrder}
            />
          ))}
        </div>
      </div>

      {/* Playful Liquid-Inspired Dripping Divider (Reference B Dippin' Donuts!) */}
      <DripDivider
        dripColor="#176B59"
        highlightColor="rgba(240, 196, 106, 0.32)"
        underColor="#F8F3E9"
      />
    </section>
  );
}

function BestsellerPosterCard({
  product,
  index,
  onPrefillOrder,
}: {
  product: ProductItem;
  index: number;
  onPrefillOrder: (productId: string, size: BottleSizeId) => void;
}) {
  const [selectedSize, setSelectedSize] = useState<BottleSizeId>("50cl");

  const activeImage = product.images[selectedSize];
  const priceLabel = product.pricePlaceholders[selectedSize];

  return (
    <motion.article
      initial={{ opacity: 0, y: 38 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-cream/20 bg-teal-dark/65 p-5 shadow-[0_20px_45px_rgba(9,42,34,0.34)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/55"
    >
      {/* Decorative Editorial Pattern Watermark Behind Bottle */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute top-10 -right-8 h-56 w-56 opacity-[0.09] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
      >
        <path
          d="M120 10 L146 78 L218 68 L166 118 L210 184 L138 164 L112 232 L92 162 L20 176 L72 122 L30 56 L100 78 Z"
          fill={product.accentBg}
        />
      </svg>

      {/* Top Poster Metadata Row */}
      <div className="relative z-10 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase"
            style={{
              backgroundColor: product.accentBg,
              color: product.accentText,
            }}
          >
            {product.badgeLabel ?? product.category}
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-xl border border-cream/20 bg-cream/10 px-2.5 py-0.5 text-right text-[10px] font-bold tracking-[0.06em] text-gold uppercase">
            {priceLabel}
          </span>
        </div>
        <h3 className="mt-1 font-display text-[1.45rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-white uppercase">
          {product.shortName}
        </h3>
      </div>

      {/* Center Bottle Stage with Subtle Glow + Real Size Swapping */}
      <div className="relative z-10 my-5 flex h-[245px] items-center justify-center">
        {/* Soft colored halo */}
        <div
          aria-hidden="true"
          className="absolute h-44 w-44 rounded-full opacity-25 blur-2xl transition-transform duration-500 group-hover:scale-125"
          style={{ backgroundColor: product.accentBg }}
        />

        {/* Animated Bottle Switcher */}
        <AnimatePresence mode="wait">
          <motion.img
            key={`${product.id}-${selectedSize}`}
            src={activeImage}
            alt={`${product.name} (${selectedSize})`}
            width={240}
            height={520}
            loading="lazy"
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: selectedSize === "35cl" ? 0.93 : 1,
            }}
            exit={{ opacity: 0, y: -12, scale: 0.9 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="relative z-10 h-full w-auto max-w-[175px] object-contain drop-shadow-[0_18px_24px_rgba(7,34,27,0.52)] transition-transform duration-300 group-hover:-translate-y-2"
          />
        </AnimatePresence>

        {/* Floating Ingredient Accent Medallion */}
        <div className="absolute right-1 bottom-2 z-20 h-12 w-12 overflow-hidden rounded-full border-2 border-cream/85 shadow-lg">
          <img
            src={product.ingredientAccentImage}
            alt={product.ingredientAccentAlt}
            width={48}
            height={48}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        {product.isConceptPhoto && (
          <span className="absolute bottom-2 left-0 z-20 rounded-full bg-forest/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-cream/90 uppercase">
            Concept
          </span>
        )}
      </div>

      {/* Bottom Details & Animated Size Selector */}
      <div className="relative z-10 flex flex-col gap-4">
        <p className="text-xs leading-relaxed text-cream/85">
          {product.description}
        </p>

        {/* Animated 35cl / 50cl Pill Selector */}
        <div
          role="group"
          aria-label={`Select bottle size for ${product.name}`}
          className="grid grid-cols-2 gap-1.5 rounded-full border border-cream/15 bg-forest/55 p-1"
        >
          {(["35cl", "50cl"] as BottleSizeId[]).map((size) => {
            const isActive = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`relative min-h-[38px] rounded-full text-xs font-extrabold tracking-[0.1em] uppercase transition-colors ${
                  isActive ? "text-forest" : "text-cream/75 hover:text-cream"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`size-pill-${product.id}`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gold shadow-sm"
                  />
                )}
                <span className="relative z-10">{size}</span>
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            href={buildQuickWhatsAppUrl(product.name, selectedSize)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-coral px-4 py-2.5 text-xs font-extrabold tracking-wider text-cream uppercase shadow-md transition-colors hover:bg-cream hover:text-forest"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            Order {selectedSize}
          </motion.a>
          <button
            type="button"
            onClick={() => onPrefillOrder(product.id, selectedSize)}
            title="Customize quantity in order form"
            aria-label={`Customize ${product.name} ${selectedSize} order`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/25 bg-cream/10 text-cream transition-colors hover:border-gold hover:bg-gold hover:text-forest"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
