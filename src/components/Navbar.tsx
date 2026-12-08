"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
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
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/96 backdrop-blur-xs">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Authentic Cia Natural Brand Mark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-md py-1 focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:outline-none"
          aria-label="Cia Natural Home"
        >
          <img
            src="/images/products/cia-label-badge.webp"
            alt="Cia Natural authentic bottle emblem"
            width={32}
            height={42}
            className="h-9 w-auto object-contain"
          />
          <span className="font-display text-lg font-extrabold tracking-[-0.03em] text-forest uppercase sm:text-xl">
            Cia <span className="text-coral">Natural</span>
          </span>
        </a>

        {/* Clean Uncluttered Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {BRAND.navLinks.slice(0, 4).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-forest/80 transition-colors hover:text-coral focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Direct WhatsApp Action */}
        <div className="hidden md:block">
          <a
            href={buildQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center rounded-full bg-forest px-5 py-2 text-xs font-bold tracking-[0.06em] text-cream uppercase transition-colors hover:bg-coral focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Order on WhatsApp
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={buildQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center rounded-full bg-forest px-4 text-xs font-bold text-cream"
          >
            Order
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-forest transition-colors hover:bg-cream-deep"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-forest/10 bg-cream md:hidden"
          >
            <div className="flex flex-col px-5 py-4">
              {BRAND.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] items-center text-base font-semibold text-forest transition-colors hover:text-coral"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-4 flex min-h-[48px] items-center justify-center rounded-full bg-coral px-5 py-3 text-sm font-bold text-white"
              >
                Order on WhatsApp · {BRAND.displayPhone}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
