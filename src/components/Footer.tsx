import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND, buildQuickWhatsAppUrl } from "@/data/brand";
import { PRODUCTS } from "@/data/products";

export function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column with Authentic Label Emblem */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/products/cia-label-badge.png"
                alt="Cia Natural authentic label emblem"
                className="h-14 w-auto object-contain"
              />
              <div>
                <p className="font-display text-2xl font-extrabold tracking-[-0.03em] text-cream uppercase">
                  CIA <span className="text-gold">NATURAL</span>
                </p>
                <p className="font-accent text-sm font-semibold italic text-lime">
                  {BRAND.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
              Creamy tigernut blends and bold spicy zobo drinks crafted fresh
              for everyday chilled refreshment. {BRAND.storageNote}.
            </p>
          </div>

          {/* Drinks List */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-extrabold tracking-[0.14em] text-gold uppercase">
              Our Drinks
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <a
                    href="#bestsellers"
                    className="transition-colors hover:text-gold"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Campus Info */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-extrabold tracking-[0.14em] text-gold uppercase">
              Order &amp; Location
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/85">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-coral" />
                <span>{BRAND.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-lime" />
                <span>
                  {BRAND.displayPhone} · {BRAND.secondaryPhone}
                </span>
              </li>
            </ul>

            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-xs font-extrabold tracking-widest text-cream uppercase transition-colors hover:bg-gold hover:text-forest"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase">
            35cl &amp; 50cl · {BRAND.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
