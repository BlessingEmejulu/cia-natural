"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import {
  BRAND,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from "@/data/brand";
import { PRODUCTS, type BottleSizeId } from "@/data/products";

const orderSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name is a bit too long."),
  productId: z.string().min(1, "Please select a Cia Natural drink."),
  size: z.enum(["35cl", "50cl"]),
  quantity: z
    .number({ invalid_type_error: "Enter a valid bottle quantity." })
    .int("Quantity must be a whole number.")
    .min(1, "Order at least 1 bottle.")
    .max(100, "For orders above 100 bottles, please message us directly."),
  message: z.string().max(260, "Keep your note under 260 characters.").optional(),
});

type OrderFormValues = z.infer<typeof orderSchema>;

interface OrderSectionProps {
  externalProductId: string;
  externalSize: BottleSizeId;
  selectionVersion: number;
}

export function OrderSection({
  externalProductId,
  externalSize,
  selectionVersion,
}: OrderSectionProps) {
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      customerName: "",
      productId: PRODUCTS[0].id,
      size: "50cl",
      quantity: 2,
      message: "",
    },
  });

  // Sync external flavour/size clicks from FlavourShowcase, Bestsellers, or BottleSizes
  useEffect(() => {
    if (selectionVersion > 0) {
      setValue("productId", externalProductId, { shouldValidate: true });
      setValue("size", externalSize, { shouldValidate: true });
      setLastWhatsAppUrl(null);
    }
  }, [externalProductId, externalSize, selectionVersion, setValue]);

  const watchedProductId = watch("productId");
  const watchedSize = watch("size");
  const watchedQuantity = watch("quantity");
  const watchedName = watch("customerName");
  const watchedMessage = watch("message");

  const activeProduct =
    PRODUCTS.find((p) => p.id === watchedProductId) ?? PRODUCTS[0];

  const previewText = buildWhatsAppOrderMessage({
    customerName: watchedName.trim() || "[Your Name]",
    productName: activeProduct.name,
    size: watchedSize,
    quantity: Number.isFinite(watchedQuantity) && watchedQuantity > 0 ? watchedQuantity : 1,
    message: watchedMessage,
  });

  const onSubmit = (values: OrderFormValues) => {
    const product =
      PRODUCTS.find((p) => p.id === values.productId) ?? PRODUCTS[0];
    const text = buildWhatsAppOrderMessage({
      customerName: values.customerName,
      productName: product.name,
      size: values.size,
      quantity: values.quantity,
      message: values.message,
    });
    const url = buildWhatsAppUrl(text);
    setLastWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const adjustQuantity = (delta: number) => {
    const current = Number(watchedQuantity) || 1;
    const next = Math.min(100, Math.max(1, current + delta));
    setValue("quantity", next, { shouldValidate: true });
  };

  return (
    <section
      id="order"
      className="relative scroll-mt-16 overflow-hidden bg-cream py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="font-accent inline-flex items-center gap-1.5 rounded-full bg-coral/15 px-4 py-1 text-sm font-semibold italic text-coral">
            <MessageCircle className="h-3.5 w-3.5" />
            Direct WhatsApp ordering
          </span>
          <h2 className="mt-3 font-display text-3xl leading-[0.98] font-extrabold tracking-[-0.035em] text-forest uppercase sm:text-5xl lg:text-[3.5rem]">
            YOUR NEXT FAVOURITE SIP IS ONE MESSAGE AWAY.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-forest/75 sm:text-base">
            Build your chilled bottle order below and launch a pre-filled
            WhatsApp chat with our {BRAND.location} team ({BRAND.displayPhone}).
          </p>
        </motion.div>

        {/* Reference B Inspired Split: Floating Product Visual Left + Colorful Rounded Order Builder Right */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Live Bottle Preview over Organic Golden Blob */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center lg:col-span-5"
          >
            <div className="relative flex w-full max-w-[400px] flex-col items-center justify-center rounded-[2.5rem] bg-white p-8 shadow-[0_24px_55px_rgba(38,59,49,0.09)] ring-1 ring-forest/8">
              {/* Organic decorative backdrop shape */}
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-[42%_58%_54%_46%/48%_44%_56%_52%] opacity-45 transition-colors duration-500"
                style={{ backgroundColor: activeProduct.accentBg }}
              />

              {/* Live Selected Bottle */}
              <div className="relative z-10 flex h-[280px] items-center justify-center sm:h-[310px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeProduct.id}-${watchedSize}`}
                    src={activeProduct.images[watchedSize]}
                    alt={`${activeProduct.name} ${watchedSize}`}
                    width={479}
                    height={1020}
                    loading="lazy"
                    initial={{ opacity: 0, y: 18, scale: 0.9, rotate: -6 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: -3 }}
                    exit={{ opacity: 0, y: -16, scale: 0.92, rotate: 6 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    className="h-full w-auto object-contain drop-shadow-[0_22px_28px_rgba(38,59,49,0.28)]"
                  />
                </AnimatePresence>

                {/* Live Quantity Badge */}
                <motion.div
                  key={watchedQuantity}
                  initial={{ scale: 0.75 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-0 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-coral text-cream shadow-lg ring-4 ring-white"
                >
                  <span className="font-display text-lg leading-none font-extrabold">
                    ×{Number.isFinite(watchedQuantity) ? watchedQuantity : 1}
                  </span>
                  <span className="text-[10px] font-bold tracking-wider uppercase">
                    {watchedSize}
                  </span>
                </motion.div>
              </div>

              {/* Active Selection Readout */}
              <div className="relative z-10 mt-5 w-full rounded-2xl bg-cream p-4 text-center">
                <p className="font-accent text-xs font-semibold italic text-teal">
                  Ready for WhatsApp
                </p>
                <p className="mt-1 font-display text-xl font-extrabold tracking-[-0.025em] text-forest uppercase">
                  {activeProduct.name}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-forest/70">
                  <MapPin className="h-3.5 w-3.5 text-coral" />
                  {BRAND.location} · Price confirmed on WhatsApp
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Interactive Vibrant Rounded Order Form Panel (Reference B) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-[2.5rem] bg-[#B93E33] p-6 text-white shadow-[0_28px_60px_rgba(185,62,51,0.3)] sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Customer Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="customerName"
                    className="mb-1.5 block text-xs font-bold tracking-[0.1em] text-white uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    placeholder="e.g. Chidi Okafor"
                    autoComplete="name"
                    {...register("customerName")}
                    className="min-h-[50px] w-full rounded-2xl border-2 border-transparent bg-cream px-4 py-3 text-sm font-semibold text-forest placeholder:text-forest/50 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                  />
                  {errors.customerName && (
                    <p
                      role="alert"
                      className="mt-2 inline-flex rounded-lg bg-forest px-2.5 py-1 text-xs font-bold text-gold shadow-xs"
                    >
                      {errors.customerName.message}
                    </p>
                  )}
                </div>

                {/* Product Select */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="productId"
                    className="mb-1.5 block text-xs font-bold tracking-[0.1em] text-white uppercase"
                  >
                    Choose Your Drink *
                  </label>
                  <select
                    id="productId"
                    {...register("productId")}
                    className="min-h-[50px] w-full rounded-2xl border-2 border-transparent bg-cream px-4 py-3 text-sm font-bold text-forest focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  {errors.productId && (
                    <p
                      role="alert"
                      className="mt-2 inline-flex rounded-lg bg-forest px-2.5 py-1 text-xs font-bold text-gold shadow-xs"
                    >
                      {errors.productId.message}
                    </p>
                  )}
                </div>

                {/* Animated Bottle Size Selector */}
                <div>
                  <span className="mb-1.5 block text-xs font-bold tracking-[0.1em] text-white uppercase">
                    Bottle Size *
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-forest/30 p-1.5">
                    {(["35cl", "50cl"] as BottleSizeId[]).map((size) => {
                      const active = watchedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setValue("size", size, { shouldValidate: true })
                          }
                          className={`relative min-h-[42px] rounded-xl text-xs font-extrabold tracking-[0.08em] uppercase transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                            active
                              ? "text-forest"
                              : "text-white/90 hover:text-white"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="order-size-pill"
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 30,
                              }}
                              className="absolute inset-0 rounded-xl bg-gold shadow-sm"
                            />
                          )}
                          <span className="relative z-10">
                            {size}{" "}
                            <span className="hidden opacity-75 sm:inline">
                              · {size === "35cl" ? "Blue" : "Black"}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div>
                  <label
                    htmlFor="quantity"
                    className="mb-1.5 block text-xs font-bold tracking-[0.1em] text-white uppercase"
                  >
                    Quantity *
                  </label>
                  <div className="flex min-h-[54px] items-center justify-between rounded-2xl bg-cream px-2 py-1 text-forest">
                    <button
                      type="button"
                      onClick={() => adjustQuantity(-1)}
                      aria-label="Decrease bottle quantity"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream-deep text-forest transition-colors hover:bg-gold focus-visible:ring-2 focus-visible:ring-teal focus-visible:outline-none"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      min={1}
                      max={100}
                      {...register("quantity", { valueAsNumber: true })}
                      className="w-16 [appearance:textfield] rounded-lg bg-transparent text-center font-display text-lg font-extrabold text-forest focus-visible:ring-2 focus-visible:ring-teal focus-visible:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                    <button
                      type="button"
                      onClick={() => adjustQuantity(1)}
                      aria-label="Increase bottle quantity"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream-deep text-forest transition-colors hover:bg-gold focus-visible:ring-2 focus-visible:ring-teal focus-visible:outline-none"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  {errors.quantity && (
                    <p
                      role="alert"
                      className="mt-2 inline-flex rounded-lg bg-forest px-2.5 py-1 text-xs font-bold text-gold shadow-xs"
                    >
                      {errors.quantity.message}
                    </p>
                  )}
                </div>

                {/* Optional Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-bold tracking-[0.1em] text-white uppercase"
                  >
                    Optional Note (Hostel / Pickup Time / Mixed Flavours)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="e.g. Deliver to School Gate around 4pm, extra chilled please!"
                    {...register("message")}
                    className="w-full rounded-2xl border-2 border-transparent bg-cream px-4 py-3 text-sm font-medium text-forest placeholder:text-forest/50 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                  />
                  {errors.message && (
                    <p
                      role="alert"
                      className="mt-2 inline-flex rounded-lg bg-forest px-2.5 py-1 text-xs font-bold text-gold shadow-xs"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Compact Message Preview */}
              <div className="mt-5 rounded-2xl border border-white/20 bg-forest/35 p-4">
                <p className="font-accent text-xs font-semibold italic text-gold">
                  WhatsApp message preview
                </p>
                <pre className="mt-1.5 max-h-28 overflow-y-auto font-sans text-xs leading-relaxed whitespace-pre-wrap text-white">
                  {previewText}
                </pre>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-teal px-6 py-3.5 text-sm font-extrabold tracking-[0.12em] text-cream uppercase shadow-[0_14px_28px_rgba(12,56,46,0.34)] transition-colors hover:bg-forest"
              >
                <MessageCircle className="h-5 w-5 text-gold" />
                Continue Order on WhatsApp
              </motion.button>

              <p className="mt-3 text-center text-xs text-cream/85">
                This opens WhatsApp with your pre-filled order details so you
                can send and confirm directly with Cia Natural.
              </p>

              {/* Post-Submit Handoff Banner (Never claims order is confirmed!) */}
              <AnimatePresence>
                {lastWhatsAppUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 flex flex-col gap-2 rounded-2xl bg-cream p-4 text-forest sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                      <div className="text-xs leading-relaxed">
                        <p className="font-extrabold text-forest">
                          WhatsApp chat prepared!
                        </p>
                        <p className="text-forest/75">
                          Send the pre-filled message in WhatsApp to complete
                          your order.
                        </p>
                      </div>
                    </div>
                    <a
                      href={lastWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-teal px-4 py-2 text-[11px] font-extrabold tracking-[0.1em] text-cream uppercase hover:bg-coral"
                    >
                      Open Again
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
