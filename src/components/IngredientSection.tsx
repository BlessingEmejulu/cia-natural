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

  const colEvenY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const colOddY = useTransform(scrollYProgress, [0, 1], [-12, 20]);

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden bg-cream-deep/65 py-16 sm:py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="font-accent inline-block rounded-full border border-forest/15 bg-white px-4 py-1 text-sm font-semibold italic text-forest/80">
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

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
          <motion.div style={{ y: colEvenY }} className="flex flex-col gap-5 lg:gap-6">
            <IngredientEditorialCard item={INGREDIENTS[0]} index={0} />
            <IngredientEditorialCard item={INGREDIENTS[2]} index={2} />
          </motion.div>

          <motion.div
            style={{ y: colOddY }}
            className="flex flex-col gap-5 md:mt-10 lg:gap-6"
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
      className="group overflow-hidden rounded-[1.75rem] border border-forest/10 bg-cream shadow-[0_12px_30px_rgba(38,59,49,0.07)] transition-shadow duration-300 hover:shadow-[0_18px_38px_rgba(38,59,49,0.12)]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-12">
        <div className="relative aspect-square overflow-hidden bg-cream sm:col-span-5">
          <img
            src={item.image}
            alt={`${item.name} — ${item.localNote}`}
            width={720}
            height={720}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded-full bg-cream/95 px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.08em] text-forest uppercase shadow-sm backdrop-blur-xs">
            {item.role}
          </span>
        </div>

        <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-5.5">
          <div>
            <p className="font-accent text-xs font-semibold italic text-teal">
              {item.localNote}
            </p>
            <h3 className="mt-1 font-display text-xl font-extrabold tracking-[-0.03em] text-forest uppercase sm:text-2xl">
              {item.name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-forest/75 sm:text-[13px]">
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
