"use client";

import React, { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND, buildQuickWhatsAppUrl } from "@/data/brand";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Desktop Left Nav (Zesta centered-brand symmetry) */}
        <nav aria-label="Primary left" className="hidden items-center gap-7 md:flex">
          {BRAND.navLinksLeft.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-extrabold tracking-[0.12em] text-forest uppercase transition-colors hover:text-coral focus-visible:rounded focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Left Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-cream text-forest transition-colors hover:border-coral hover:text-coral md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Center Authentic Brand Identity */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-xl px-1 py-0.5 focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
          aria-label="Cia Natural Home"
        >
          <span className="relative flex h-11 w-9 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
            <img
              src="/images/products/cia-label-badge.webp"
              alt="Cia Natural authentic label emblem"
              width={36}
              height={44}
              className="h-11 w-auto object-contain drop-shadow-sm"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-[-0.03em] text-forest uppercase sm:text-xl">
              CIA NATURAL
            </span>
            <span className="font-accent text-[11px] font-semibold italic tracking-wide text-forest/65">
              Uli Campus
            </span>
          </span>
        </a>

        {/* Desktop Right Nav + WhatsApp Pill */}
        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Primary right" className="flex items-center gap-7">
            {BRAND.navLinksRight.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-extrabold tracking-[0.12em] text-forest uppercase transition-colors hover:text-coral focus-visible:rounded focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={buildQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-xs font-extrabold tracking-[0.12em] text-white uppercase shadow-[0_8px_20px_rgba(217,91,80,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral-deep hover:shadow-[0_12px_24px_rgba(217,91,80,0.42)] focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Right Quick WhatsApp Icon */}
        <a
          href={buildQuickWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-coral text-white shadow-[0_6px_16px_rgba(217,91,80,0.35)] transition-colors hover:bg-coral-deep md:hidden"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-forest/10 bg-cream md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {[...BRAND.navLinksLeft, ...BRAND.navLinksRight].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-extrabold tracking-widest text-forest uppercase transition-colors hover:bg-cream-deep hover:text-coral"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-semibold text-forest/40">→</span>
                </a>
              ))}
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-coral px-5 py-3 text-xs font-extrabold tracking-widest text-white uppercase shadow-[0_10px_22px_rgba(217,91,80,0.35)]"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
