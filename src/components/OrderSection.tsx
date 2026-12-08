"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ExternalLink, Minus, Plus } from "lucide-react";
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
  message: z
    .string()
    .max(260, "Keep your note under 260 characters.")
    .optional(),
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

  const activeProduct =
    PRODUCTS.find((p) => p.id === watchedProductId) ?? PRODUCTS[0];

  const safeQty =
    Number.isFinite(watchedQuantity) && watchedQuantity > 0
      ? watchedQuantity
      : 1;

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
      className="scroll-mt-16 bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column: Warm Human Invitation & Live Selected Bottle */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-forest uppercase sm:text-5xl">
              Ready for a{" "}
              <span className="font-accent font-semibold normal-case italic text-coral">
                cold one?
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-forest/78">
              Pick your drink, bottle size, and quantity here. We&apos;ll open a
              pre-filled WhatsApp chat so our {BRAND.location} team can share
              current prices and arrange pickup or delivery.
            </p>

            {/* Clean Visual Selection Preview */}
            <div
              className="mt-8 flex items-center gap-5 rounded-2xl p-5 transition-colors duration-300"
              style={{ backgroundColor: activeProduct.surfaceBg }}
            >
              <img
                src={activeProduct.images[watchedSize]}
                alt={`${activeProduct.name} ${watchedSize}`}
                width={120}
                height={250}
                loading="lazy"
                className="h-32 w-auto shrink-0 object-contain drop-shadow-[0_12px_16px_rgba(30,50,41,0.2)]"
              />
              <div>
                <p className="font-display text-xl font-extrabold tracking-[-0.025em] text-forest uppercase">
                  {activeProduct.shortName}
                </p>
                <p className="mt-1 text-sm font-semibold text-forest/80">
                  {safeQty} {safeQty === 1 ? "bottle" : "bottles"} ·{" "}
                  {watchedSize} (
                  {watchedSize === "35cl" ? "Blue cap" : "Black cap"})
                </p>
                <p className="font-accent mt-1.5 text-xs italic text-teal">
                  Price confirmed on WhatsApp
                </p>
              </div>
            </div>

            <div className="mt-6 text-sm text-forest/75">
              <p className="font-semibold text-forest">{BRAND.location}</p>
              <p className="mt-0.5">
                WhatsApp &amp; calls: {BRAND.displayPhone} ·{" "}
                {BRAND.secondaryPhone}
              </p>
            </div>
          </div>

          {/* Right Column: Clean, Airy Order Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(30,50,41,0.06)] sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Customer Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="customerName"
                    className="mb-1.5 block text-xs font-bold tracking-[0.06em] text-forest uppercase"
                  >
                    Your name
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    placeholder="e.g. Chidi Okafor"
                    autoComplete="name"
                    {...register("customerName")}
                    className="min-h-[50px] w-full rounded-lg border border-forest/18 bg-cream/45 px-4 py-3 text-sm font-medium text-forest placeholder:text-forest/45 focus-visible:border-coral focus-visible:ring-2 focus-visible:ring-coral/25 focus-visible:outline-none"
                  />
                  {errors.customerName && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-bold text-coral-deep"
                    >
                      {errors.customerName.message}
                    </p>
                  )}
                </div>

                {/* Product Select */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="productId"
                    className="mb-1.5 block text-xs font-bold tracking-[0.06em] text-forest uppercase"
                  >
                    Drink
                  </label>
                  <select
                    id="productId"
                    {...register("productId")}
                    className="min-h-[50px] w-full rounded-lg border border-forest/18 bg-cream/45 px-4 py-3 text-sm font-semibold text-forest focus-visible:border-coral focus-visible:ring-2 focus-visible:ring-coral/25 focus-visible:outline-none"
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
                      className="mt-1.5 text-xs font-bold text-coral-deep"
                    >
                      {errors.productId.message}
                    </p>
                  )}
                </div>

                {/* Bottle Size */}
                <div>
                  <span className="mb-1.5 block text-xs font-bold tracking-[0.06em] text-forest uppercase">
                    Bottle size
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-cream p-1">
                    {(["35cl", "50cl"] as BottleSizeId[]).map((size) => {
                      const active = watchedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setValue("size", size, { shouldValidate: true })
                          }
                          className={`min-h-[42px] rounded-md text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none ${
                            active
                              ? "bg-forest text-cream"
                              : "text-forest/75 hover:text-forest"
                          }`}
                        >
                          {size} · {size === "35cl" ? "Blue" : "Black"}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div>
                  <label
                    htmlFor="quantity"
                    className="mb-1.5 block text-xs font-bold tracking-[0.06em] text-forest uppercase"
                  >
                    Quantity
                  </label>
                  <div className="flex min-h-[50px] items-center justify-between rounded-lg border border-forest/18 bg-cream/45 px-1.5">
                    <button
                      type="button"
                      onClick={() => adjustQuantity(-1)}
                      aria-label="Decrease bottle quantity"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-forest transition-colors hover:bg-cream-deep focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      min={1}
                      max={100}
                      {...register("quantity", { valueAsNumber: true })}
                      className="w-16 [appearance:textfield] bg-transparent text-center font-display text-lg font-extrabold text-forest focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                    <button
                      type="button"
                      onClick={() => adjustQuantity(1)}
                      aria-label="Increase bottle quantity"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-forest transition-colors hover:bg-cream-deep focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  {errors.quantity && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-bold text-coral-deep"
                    >
                      {errors.quantity.message}
                    </p>
                  )}
                </div>

                {/* Optional Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-bold tracking-[0.06em] text-forest uppercase"
                  >
                    Note (optional)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="Hostel, pickup time, or mixing flavours..."
                    {...register("message")}
                    className="w-full rounded-lg border border-forest/18 bg-cream/45 px-4 py-3 text-sm text-forest placeholder:text-forest/45 focus-visible:border-coral focus-visible:ring-2 focus-visible:ring-coral/25 focus-visible:outline-none"
                  />
                  {errors.message && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-bold text-coral-deep"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-coral px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-forest focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Send order on WhatsApp
              </button>

              <p className="mt-3 text-center text-xs text-forest/65">
                Opens WhatsApp with {safeQty} × {activeProduct.name} (
                {watchedSize}) pre-filled so you can confirm directly with us.
              </p>

              <AnimatePresence>
                {lastWhatsAppUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mt-5 flex flex-col gap-3 rounded-xl bg-cream p-4 text-forest sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                      <div className="text-xs leading-relaxed">
                        <p className="font-bold text-forest">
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
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-bold text-cream hover:bg-coral"
                    >
                      Open again
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
