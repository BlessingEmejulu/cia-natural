"use client";

import React from "react";
import { INGREDIENTS } from "@/data/products";

export function IngredientSection() {
  return (
    <section
      id="ingredients"
      className="scroll-mt-16 bg-cream-deep py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-forest uppercase sm:text-6xl">
            What goes{" "}
            <span className="font-accent font-semibold normal-case italic text-teal">
              inside.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-forest/75 sm:text-lg">
            Four whole ingredients you actually recognise. Nothing artificial.
          </p>
        </div>

        {/* Borderless Staggered Ingredient Strip — Zero Wireframe Boxes */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {INGREDIENTS.map((item, idx) => (
            <div
              key={item.id}
              className={idx % 2 === 1 ? "lg:mt-10" : undefined}
            >
              <div className="aspect-square overflow-hidden rounded-2xl bg-cream">
                <img
                  src={item.image}
                  alt={item.name}
                  width={720}
                  height={720}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-extrabold tracking-[-0.025em] text-forest uppercase">
                    {item.name}
                  </h3>
                  <span className="font-accent text-xs italic text-teal">
                    {item.subtitle}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-forest/75">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
