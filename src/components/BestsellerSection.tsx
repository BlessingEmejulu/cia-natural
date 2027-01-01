"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, MessageCircle, SlidersHorizontal } from "lucide-react";
import { buildQuickWhatsAppUrl } from "@/data/brand";
import { PRODUCTS, type BottleSizeId, type ProductItem } from "@/data/products";

interface BestsellerSectionProps {
  onPrefillOrder: (productId: string, size: BottleSizeId) => void;
}

export function BestsellerSection({ onPrefillOrder }: BestsellerSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 24
      : 360;
    el.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="bestsellers"
      className="relative scroll-mt-16 bg-teal text-cream"
    >
      <div className="bg-teal-pattern relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Zesta Header: Bold Uppercase Left Heading + Circular Prev/Next Controls Right */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <span className="font-accent inline-block rounded-full border border-cream/25 bg-cream/10 px-4 py-1 text-sm font-semibold italic text-cream/90">
              Uli Campus lineup
            </span>
            <h2 className="mt-3 font-display text-3xl leading-[0.98] font-extrabold tracking-[-0.035em] text-white uppercase sm:text-5xl lg:text-[3.7rem]">
              OUR FAVOURITE SIPS.
            </h2>
          </motion.div>

          {/* Circular Carousel Arrows (Zesta signature control!) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll previous drinks"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-cream/40 bg-teal-dark/60 text-cream transition-all hover:border-cream hover:bg-cream hover:text-forest focus-visible:ring-2 focus-visible:ring-cream focus-visible:outline-none"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll next drinks"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-cream/40 bg-teal-dark/60 text-cream transition-all hover:border-cream hover:bg-cream hover:text-forest focus-visible:ring-2 focus-visible:ring-cream focus-visible:outline-none"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Compact Snap Carousel Track */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 sm:mt-10"
        >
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
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex w-[78vw] max-w-[295px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.75rem] border border-cream/25 bg-teal-dark/75 p-4.5 shadow-[0_16px_36px_rgba(9,42,34,0.3)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-cream/55 sm:w-[285px] lg:w-[calc((100%-60px)/4)]"
    >
      {/* Subtle Monochrome Starburst Watermark Behind Bottle */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute top-10 -right-8 h-48 w-48 opacity-[0.06] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
      >
        <path
          d="M120 10 L146 78 L218 68 L166 118 L210 184 L138 164 L112 232 L92 162 L20 176 L72 122 L30 56 L100 78 Z"
          fill="#F8F3E9"
        />
      </svg>

      {/* Top Row: Drink Name Left + Price Placeholder Right */}
      <div className="relative z-10 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-block whitespace-nowrap rounded-full border border-cream/25 bg-cream/10 px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.08em] text-cream uppercase">
            {product.badgeLabel ?? product.category}
          </span>
          <span className="shrink-0 whitespace-nowrap text-right text-[9.5px] font-bold tracking-[0.06em] text-cream/75 uppercase">
            {priceLabel}
          </span>
        </div>
        <h3 className="mt-0.5 font-display text-xl leading-[1.05] font-extrabold tracking-[-0.03em] text-white uppercase">
          {product.shortName}
        </h3>
      </div>

      {/* Center Compact Bottle Stage */}
      <div className="relative z-10 my-4 flex h-[195px] items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute h-36 w-36 rounded-full bg-cream/10 blur-2xl transition-transform duration-500 group-hover:scale-125"
        />

        <AnimatePresence mode="wait">
          <motion.img
            key={`${product.id}-${selectedSize}`}
            src={activeImage}
            alt={`${product.name} (${selectedSize})`}
            width={280}
            height={600}
            loading="lazy"
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: selectedSize === "35cl" ? 0.93 : 1,
            }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative z-10 h-full w-auto max-w-[140px] object-contain drop-shadow-[0_14px_20px_rgba(7,34,27,0.48)] transition-transform duration-300 group-hover:-translate-y-1.5"
          />
        </AnimatePresence>

        <div className="absolute right-1 bottom-1 z-20 h-11 w-11 overflow-hidden rounded-full border-2 border-cream/85 shadow-md">
          <img
            src={product.ingredientAccentImage}
            alt={product.ingredientAccentAlt}
            width={44}
            height={44}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        {product.isConceptPhoto && (
          <span className="absolute bottom-1 left-0 z-20 rounded-full bg-forest/90 px-2 py-0.5 text-[9px] font-bold tracking-wider text-cream/90 uppercase">
            Concept
          </span>
        )}
      </div>

      {/* Bottom Details, Compact 35cl/50cl Switcher & Emphasized Coral WhatsApp CTA */}
      <div className="relative z-10 flex flex-col gap-3">
        <p className="line-clamp-3 text-xs leading-relaxed text-cream/85">
          {product.description}
        </p>

        <div
          role="group"
          aria-label={`Select bottle size for ${product.name}`}
          className="grid grid-cols-2 gap-1 rounded-full border border-cream/15 bg-forest/55 p-1"
        >
          {(["35cl", "50cl"] as BottleSizeId[]).map((size) => {
            const isActive = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`relative min-h-[34px] rounded-full text-[11px] font-extrabold tracking-[0.1em] uppercase transition-colors ${
                  isActive ? "text-forest" : "text-cream/75 hover:text-cream"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`size-pill-${product.id}`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-cream shadow-sm"
                  />
                )}
                <span className="relative z-10">{size}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <motion.a
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            href={buildQuickWhatsAppUrl(product.name, selectedSize)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-coral px-4 py-2.5 text-xs font-extrabold tracking-[0.1em] text-white uppercase shadow-[0_10px_22px_rgba(217,91,80,0.42)] ring-1 ring-white/20 transition-all hover:bg-coral-deep"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            Order {selectedSize}
          </motion.a>
          <button
            type="button"
            onClick={() => onPrefillOrder(product.id, selectedSize)}
            title="Customize quantity in order form"
            aria-label={`Customize ${product.name} ${selectedSize} order`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/30 bg-cream/10 text-cream transition-colors hover:border-cream hover:bg-cream hover:text-forest"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
