"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { INGREDIENTS, type IngredientStory } from "@/data/products";

export function IngredientSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle layered parallax between left and right columns
  const colEvenY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const colOddY = useTransform(scrollYProgress, [0, 1], [-14, 24]);

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden bg-cream-deep/75 py-16 sm:py-20 lg:py-28"
    >
      {/* Subtle decorative corner motif inspired by Reference B */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -left-16 h-64 w-64 rounded-full bg-gold/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-coral/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Asymmetric Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="font-accent inline-block rounded-full bg-teal px-4 py-1 text-sm font-semibold italic text-cream">
              Real pantry craft
            </span>
            <h2 className="mt-3 font-display text-3xl leading-[0.98] font-extrabold tracking-[-0.035em] text-forest uppercase sm:text-5xl lg:text-[3.7rem]">
              HONEST INGREDIENTS. BOLD FLAVOUR.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-sm leading-relaxed text-forest/75 sm:text-base lg:col-span-5"
          >
            Every bottle starts with whole ingredients you can recognise —
            golden tigernuts, sun-ripened bananas, zesty fresh ginger, and deep
            ruby hibiscus flowers blended for unmistakable taste and texture.
          </motion.p>
        </div>

        {/* Layered Editorial Collage Grid with Subtle Parallax */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {/* Left Column (Tigernuts + Fresh Ginger) */}
          <motion.div style={{ y: colEvenY }} className="flex flex-col gap-6 lg:gap-8">
            <IngredientEditorialCard item={INGREDIENTS[0]} index={0} />
            <IngredientEditorialCard item={INGREDIENTS[2]} index={2} />
          </motion.div>

          {/* Right Column Offset Downward for Editorial Magazine Rhythm (Bananas + Hibiscus) */}
          <motion.div
            style={{ y: colOddY }}
            className="flex flex-col gap-6 md:mt-12 lg:gap-8"
          >
            <IngredientEditorialCard item={INGREDIENTS[1]} index={1} />
            <IngredientEditorialCard item={INGREDIENTS[3]} index={3} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function IngredientEditorialCard({
  item,
  index,
}: {
  item: IngredientStory;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
      className="group overflow-hidden rounded-[2.25rem] border border-forest/10 bg-cream shadow-[0_16px_38px_rgba(38,59,49,0.08)] transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(38,59,49,0.14)]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-12">
        {/* Studio Macro Photograph */}
        <div className="relative aspect-square overflow-hidden bg-cream sm:col-span-5">
          <img
            src={item.image}
            alt={`${item.name} — ${item.localNote}`}
            width={720}
            height={720}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className="absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.08em] uppercase shadow-sm"
            style={{
              backgroundColor: item.accentColor,
              color: item.tagColor,
            }}
          >
            {item.role}
          </span>
        </div>

        {/* Editorial Sensory Copy */}
        <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
          <div>
            <p className="font-accent text-sm font-semibold italic text-teal">
              {item.localNote}
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em] text-forest uppercase sm:text-[1.7rem]">
              {item.name}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-forest/75">
              {item.sensoryNote}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {item.usedIn.map((drink) => (
              <span
                key={drink}
                className="rounded-full border border-forest/15 bg-white px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-forest uppercase"
              >
                {drink}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
