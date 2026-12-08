"use client";

import React, { useState } from "react";
import { PRODUCTS, type BottleSizeId } from "@/data/products";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { BrandMarquee } from "./BrandMarquee";
import { FlavourShowcase } from "./FlavourShowcase";
import { BestsellerSection } from "./BestsellerSection";
import { BottleSizeSection } from "./BottleSizeSection";
import { IngredientSection } from "./IngredientSection";
import { OrderSection } from "./OrderSection";
import { Footer } from "./Footer";

export function CiaNaturalExperience() {
  const [selectedProductId, setSelectedProductId] = useState<string>(
    PRODUCTS[0].id
  );
  const [selectedSize, setSelectedSize] = useState<BottleSizeId>("50cl");
  const [selectionVersion, setSelectionVersion] = useState(0);

  const scrollToOrder = (productId?: string, size?: BottleSizeId) => {
    if (productId) setSelectedProductId(productId);
    if (size) setSelectedSize(size);
    setSelectionVersion((v) => v + 1);

    const el = document.getElementById("order");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-cream text-forest">
      <a
        href="#main-content"
        className="sr-only fixed top-3 left-3 z-[60] rounded-full bg-forest px-4 py-2 text-xs font-extrabold tracking-wider text-cream uppercase shadow-lg focus:not-sr-only focus:ring-2 focus:ring-gold focus:outline-none"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <BrandMarquee />
        <FlavourShowcase
          onSelectFlavour={(productId) => scrollToOrder(productId, selectedSize)}
        />
        <BestsellerSection
          onPrefillOrder={(productId, size) => scrollToOrder(productId, size)}
        />
        <BottleSizeSection
          onPickSize={(size) => scrollToOrder(selectedProductId, size)}
        />
        <IngredientSection />
        <OrderSection
          externalProductId={selectedProductId}
          externalSize={selectedSize}
          selectionVersion={selectionVersion}
        />
      </main>
      <Footer onSelectDrink={(productId) => scrollToOrder(productId, selectedSize)} />
    </div>
  );
}
