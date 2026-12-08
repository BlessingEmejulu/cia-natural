export const BRAND = {
  name: "Cia Natural",
  shortName: "Cia",
  tagline: "Goodness in Every Sip.",
  location: "Uli Campus, Nigeria",
  whatsappNumber: "2348138091981",
  displayPhone: "+234 813 809 1981",
  secondaryPhone: "07033054197",
  storageNote: "Keep frozen · Shake and take",
  navLinks: [
    { label: "Drinks", href: "#drinks" },
    { label: "Our Craft", href: "#craft" },
    { label: "Sizes", href: "#sizes" },
    { label: "Ingredients", href: "#ingredients" },
    { label: "Order", href: "#order" },
  ],
  shelfFacts: [
    "100% Natural",
    "No Sugar & Preservatives",
    "Keep Frozen",
    "Shake & Take",
  ],
} as const;

export interface WhatsAppOrderInput {
  customerName: string;
  productName: string;
  size: "35cl" | "50cl";
  quantity: number;
  message?: string;
}

export function buildWhatsAppOrderMessage(input: WhatsAppOrderInput): string {
  const lines = [
    "Hello Cia Natural! I would like to place an order:",
    "",
    `Name: ${input.customerName.trim()}`,
    `Drink: ${input.productName}`,
    `Bottle Size: ${input.size}`,
    `Quantity: ${input.quantity} ${input.quantity === 1 ? "bottle" : "bottles"}`,
  ];

  if (input.message && input.message.trim().length > 0) {
    lines.push(`Note: ${input.message.trim()}`);
  }

  lines.push(
    "",
    "Please let me know the current price and delivery/pickup details around Uli Campus."
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildQuickWhatsAppUrl(
  productName?: string,
  size?: "35cl" | "50cl"
): string {
  if (!productName) {
    return buildWhatsAppUrl(
      "Hello Cia Natural! I would like to enquire about your chilled Tigernut and Spicy Zobo drinks."
    );
  }
  const sizePart = size ? ` (${size})` : "";
  return buildWhatsAppUrl(
    `Hello Cia Natural! I'm interested in ordering ${productName}${sizePart}. Please share current pricing and availability.`
  );
}
