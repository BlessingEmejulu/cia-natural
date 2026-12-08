export type BottleSizeId = "35cl" | "50cl";

export interface BottleSizeSpec {
  id: BottleSizeId;
  label: string;
  title: string;
  capNote: string;
  capHex: string;
  description: string;
  imageCutout: string;
  imageStudio: string;
  pricePlaceholder: string;
}

export interface ProductItem {
  id: string;
  name: string;
  shortName: string;
  category: "Tigernut Blend" | "Hibiscus Drink";
  description: string;
  flavourSummary: string;
  surfaceBg: string;
  accentHex: string;
  isConceptPhoto?: boolean;
  images: {
    "35cl": string;
    "50cl": string;
  };
  pricePlaceholders: Record<BottleSizeId, string>;
}

export interface IngredientStory {
  id: string;
  name: string;
  subtitle: string;
  note: string;
  image: string;
}

export const BOTTLE_SIZES: Record<BottleSizeId, BottleSizeSpec> = {
  "35cl": {
    id: "35cl",
    label: "35cl",
    title: "35cl · Blue Cap",
    capNote: "Slim ribbed bottle",
    capHex: "#1E40AF",
    description:
      "Light, easy to grip when icy cold, and built to slip into your bag between classes.",
    imageCutout: "/images/products/bottle-35cl-cutout.webp",
    imageStudio: "/images/products/bottle-35cl-studio.webp",
    pricePlaceholder: "Ask on WhatsApp",
  },
  "50cl": {
    id: "50cl",
    label: "50cl",
    title: "50cl · Black Cap",
    capNote: "Classic rounded bottle",
    capHex: "#18181B",
    description:
      "A fuller pour for long study sessions, sharing with friends, or keeping stocked in the freezer.",
    imageCutout: "/images/products/bottle-50cl-cutout.webp",
    imageStudio: "/images/products/bottle-50cl-studio.webp",
    pricePlaceholder: "Ask on WhatsApp",
  },
};

export const PRODUCTS: ProductItem[] = [
  {
    id: "plain-tigernut",
    name: "Plain Tigernut Drink",
    shortName: "Plain Tigernut",
    category: "Tigernut Blend",
    description:
      "Just soaked tigernuts, pressed thick and smooth with natural nutty sweetness and no added sugar.",
    flavourSummary: "Creamy, toasted nut, clean finish",
    surfaceBg: "#EFE3C8",
    accentHex: "#C98D2B",
    images: {
      "35cl": "/images/products/bottle-35cl-cutout.webp",
      "50cl": "/images/products/bottle-50cl-cutout.webp",
    },
    pricePlaceholders: {
      "35cl": "Price on request",
      "50cl": "Price on request",
    },
  },
  {
    id: "banana-blend",
    name: "Banana Blend Tigernut Drink",
    shortName: "Banana Blend",
    category: "Tigernut Blend",
    description:
      "Sun-ripened banana blended straight into our classic tigernut milk for a thicker, softer sweetness.",
    flavourSummary: "Ripe banana, velvety texture",
    surfaceBg: "#E4E9CE",
    accentHex: "#6D8328",
    images: {
      "35cl": "/images/products/bottle-35cl-cutout.webp",
      "50cl": "/images/products/bottle-50cl-cutout.webp",
    },
    pricePlaceholders: {
      "35cl": "Price on request",
      "50cl": "Price on request",
    },
  },
  {
    id: "spicy-tigernut",
    name: "Spicy Tigernut Drink",
    shortName: "Spicy Tigernut",
    category: "Tigernut Blend",
    description:
      "Cold, creamy tigernut balanced with freshly pressed ginger root for a clean, warming finish.",
    flavourSummary: "Smooth cream, fresh ginger kick",
    surfaceBg: "#F2DCCE",
    accentHex: "#B84733",
    images: {
      "35cl": "/images/products/bottle-35cl-cutout.webp",
      "50cl": "/images/products/bottle-50cl-cutout.webp",
    },
    pricePlaceholders: {
      "35cl": "Price on request",
      "50cl": "Price on request",
    },
  },
  {
    id: "spicy-zobo",
    name: "Spicy Zobo Drink",
    shortName: "Spicy Zobo",
    category: "Hibiscus Drink",
    description:
      "Deep ruby hibiscus petals steeped slowly with warm ginger spice. Tart, aromatic, and best poured over ice.",
    flavourSummary: "Ruby hibiscus, bright tang, spiced finish",
    surfaceBg: "#F0D5DA",
    accentHex: "#841F2B",
    isConceptPhoto: true,
    images: {
      "35cl": "/images/products/zobo-concept-cutout.webp",
      "50cl": "/images/products/zobo-concept-cutout.webp",
    },
    pricePlaceholders: {
      "35cl": "Price on request",
      "50cl": "Price on request",
    },
  },
];

export const INGREDIENTS: IngredientStory[] = [
  {
    id: "tigernuts",
    name: "Tigernuts",
    subtitle: "Aya",
    note: "Soaked and pressed fresh for a rich, naturally sweet creamy base.",
    image: "/images/ingredients/tigernuts.webp",
  },
  {
    id: "bananas",
    name: "Ripe Bananas",
    subtitle: "Whole fruit",
    note: "Blended ripe to give our Banana Blend its thick, mellow body.",
    image: "/images/ingredients/bananas.webp",
  },
  {
    id: "ginger",
    name: "Fresh Ginger",
    subtitle: "Pressed root",
    note: "Peppery and aromatic, giving Spicy Tigernut and Spicy Zobo their bite.",
    image: "/images/ingredients/ginger.webp",
  },
  {
    id: "hibiscus",
    name: "Hibiscus Flowers",
    subtitle: "Zobo calyces",
    note: "Steeped slow for deep crimson colour, floral aroma, and crisp tartness.",
    image: "/images/ingredients/hibiscus.webp",
  },
];
