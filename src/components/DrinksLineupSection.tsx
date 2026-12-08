"use client";

import React, { useState } from "react";
import { buildQuickWhatsAppUrl } from "@/data/brand";
import { PRODUCTS, type BottleSizeId, type ProductItem } from "@/data/products";

interface DrinksLineupSectionProps {
  onPrefillOrder: (productId: string, size: BottleSizeId) => void;
}

export function DrinksLineupSection({
  onPrefillOrder,
}: DrinksLineupSectionProps) {
  return (
    <section
      id="drinks"
      className="scroll-mt-16 bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Natural Human Heading — No Numbered Kicker, No Hairline Template */}
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-forest uppercase sm:text-6xl">
            Four drinks.{" "}
            <span className="font-accent font-semibold normal-case italic text-coral">
              Always cold.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-forest/75 sm:text-lg">
            Three rich tigernut blends and one spiced hibiscus zobo. Switch
            between 35cl and 50cl on any flavour and order straight on WhatsApp.
          </p>
        </div>

        {/* Open, Airy 2x2 Beverage Lookbook — Zero Wireframe Boxes */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-16 lg:gap-x-14 lg:gap-y-20">
          {PRODUCTS.map((product) => (
            <DrinkFeatureTile
              key={product.id}
              product={product}
              onPrefillOrder={onPrefillOrder}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function DrinkFeatureTile({
  product,
  onPrefillOrder,
}: {
  product: ProductItem;
  onPrefillOrder: (productId: string, size: BottleSizeId) => void;
}) {
  const [size, setSize] = useState<BottleSizeId>("50cl");

  const activeImage = product.images[size];

  return (
    <article className="group flex flex-col">
      {/* Tonal Warm Stage — Borderless, Tactile, Uncluttered */}
      <div
        className="relative flex aspect-[5/4] w-full items-center justify-center overflow-hidden rounded-2xl p-8 transition-colors duration-300 sm:p-10"
        style={{ backgroundColor: product.surfaceBg }}
      >
        <img
          src={activeImage}
          alt={`${product.name} in ${size} bottle`}
          width={280}
          height={600}
          loading="lazy"
          className={`w-auto object-contain drop-shadow-[0_22px_28px_rgba(30,50,41,0.2)] transition-transform duration-300 group-hover:-translate-y-1.5 ${
            size === "35cl" ? "h-[82%]" : "h-[90%]"
          }`}
        />

        {product.isConceptPhoto && (
          <span className="absolute right-4 bottom-4 text-[11px] font-medium text-forest/65">
            Temporary concept photo
          </span>
        )}
      </div>

      {/* Clean Editorial Product Info Directly on Cream */}
      <div className="mt-6 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-forest uppercase sm:text-3xl">
              {product.shortName}
            </h3>
            <span className="text-xs font-semibold text-forest/60">
              {product.pricePlaceholders[size]}
            </span>
          </div>

          <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-forest/78 sm:text-[15px]">
            {product.description}
          </p>

          <p className="font-accent mt-2 text-sm italic text-teal">
            {product.flavourSummary}
          </p>
        </div>

        {/* Inline Size Toggle + Direct Order Links */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-forest/12 pt-5">
          <div
            role="group"
            aria-label={`Choose bottle size for ${product.name}`}
            className="inline-flex items-center gap-1 rounded-full bg-cream-deep p-1"
          >
            {(["35cl", "50cl"] as BottleSizeId[]).map((s) => {
              const active = size === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`min-h-[36px] rounded-full px-4 text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none ${
                    active
                      ? "bg-forest text-cream"
                      : "text-forest/75 hover:text-forest"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onPrefillOrder(product.id, size)}
              className="text-xs font-semibold text-forest/75 transition-colors hover:text-forest focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
            >
              Add to form
            </button>
            <a
              href={buildQuickWhatsAppUrl(product.name, size)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-coral transition-colors hover:text-forest focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
            >
              Order {size} on WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
