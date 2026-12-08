"use client";

import React from "react";
import { BRAND, buildQuickWhatsAppUrl } from "@/data/brand";
import { PRODUCTS } from "@/data/products";

interface FooterProps {
  onSelectDrink: (productId: string) => void;
}

export function Footer({ onSelectDrink }: FooterProps) {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/products/cia-label-badge.webp"
                alt="Cia Natural authentic label emblem"
                width={42}
                height={52}
                loading="lazy"
                className="h-12 w-auto object-contain"
              />
              <div>
                <p className="font-display text-2xl font-extrabold tracking-[-0.03em] text-cream uppercase">
                  Cia <span className="text-gold">Natural</span>
                </p>
                <p className="font-accent text-sm italic text-cream/80">
                  {BRAND.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
              Creamy tigernut drinks and spiced hibiscus zobo, bottled chilled
              in {BRAND.location}.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.12em] text-gold uppercase">
              Drinks
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onSelectDrink(p.id)}
                    className="text-left transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-[0.12em] text-gold uppercase">
              Order
            </h3>
            <p className="mt-4 text-sm text-cream/80">{BRAND.location}</p>
            <p className="mt-1 text-sm text-cream/80">
              {BRAND.displayPhone} · {BRAND.secondaryPhone}
            </p>
            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[42px] items-center rounded-full bg-coral px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-gold hover:text-forest focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-cream/12 pt-6 text-xs text-cream/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}.
          </p>
          <p>{BRAND.storageNote}</p>
        </div>
      </div>
    </footer>
  );
}
