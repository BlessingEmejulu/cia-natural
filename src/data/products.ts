export type BottleSizeId = "35cl" | "50cl";

export interface BottleSizeSpec {
  id: BottleSizeId;
  label: string;
  volumeTitle: string;
  subtitle: string;
  capColor: string;
  capHex: string;
  bottleStyle: string;
  bestFor: string;
  imageCutout: string;
  imageStudio: string;
  pricePlaceholder: string;
  highlights: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  shortName: string;
  bracketLabel: string;
  category: "Tigernut Blend" | "Hibiscus Infusion";
  tagline: string;
  description: string;
  flavourNotes: string[];
  accentBg: string;
  accentRing: string;
  accentText: string;
  badgeLabel?: string;
  isConceptPhoto?: boolean;
  /** Real bottle images mapped per bottle size */
  images: {
    "35cl": string;
    "50cl": string;
  };
  /** Visual accent ingredient thumbnail shown alongside the bottle */
  ingredientAccentImage: string;
  ingredientAccentAlt: string;
  /** Price placeholders — update centrally when prices are finalized */
  pricePlaceholders: Record<BottleSizeId, string>;
}

export interface IngredientStory {
  id: string;
  name: string;
  localNote: string;
  role: string;
  sensoryNote: string;
  image: string;
  accentColor: string;
  tagColor: string;
  usedIn: string[];
}

export const BOTTLE_SIZES: Record<BottleSizeId, BottleSizeSpec> = {
  "35cl": {
    id: "35cl",
    label: "35cl",
    volumeTitle: "35cl Grab & Sip",
    subtitle: "Slim Ribbed Bottle · Blue Cap",
    capColor: "Blue Cap",
    capHex: "#1E40AF",
    bottleStyle: "Slim ribbed grip bottle",
    bestFor: "Between lectures, quick campus strolls, and chilled solo refreshment.",
    imageCutout: "/images/products/bottle-35cl-cutout.webp",
    imageStudio: "/images/products/bottle-35cl-studio.webp",
    pricePlaceholder: "Ask price on WhatsApp",
    highlights: [
      "Signature blue screw cap",
      "Easy-hold slim ribbed silhouette",
      "Fits effortlessly in lecture bags",
    ],
  },
  "50cl": {
    id: "50cl",
    label: "50cl",
    volumeTitle: "50cl Full Pour",
    subtitle: "Rounded Classic Bottle · Black Cap",
    capColor: "Black Cap",
    capHex: "#18181B",
    bottleStyle: "Generous rounded classic bottle",
    bestFor: "Long study sessions, sharing with friends, and stocking the hostel freezer.",
    imageCutout: "/images/products/bottle-50cl-cutout.webp",
    imageStudio: "/images/products/bottle-50cl-studio.webp",
    pricePlaceholder: "Ask price on WhatsApp",
    highlights: [
      "Signature matte black screw cap",
      "Classic rounded wide-label bottle",
      "More creamy sips per chill",
    ],
  },
};

export const PRODUCTS: ProductItem[] = [
  {
    id: "plain-tigernut",
    name: "Plain Tigernut Drink",
    shortName: "Plain Tigernut",
    bracketLabel: "PLAIN TIGERNUT",
    category: "Tigernut Blend",
    tagline: "Silky, nutty, and purely classic.",
    description:
      "Our signature chilled tigernut blend — rich, naturally smooth, and pressed for a clean, creamy finish from first shake to last drop.",
    flavourNotes: ["Creamy", "Toasted Nut", "Clean Finish"],
    accentBg: "#EFE6D5",
    accentRing: "#D6CBB6",
    accentText: "#263B31",
    badgeLabel: "Campus Classic",
    images: {
      "35cl": "/images/products/bottle-35cl-cutout.webp",
      "50cl": "/images/products/bottle-50cl-cutout.webp",
    },
    ingredientAccentImage: "/images/ingredients/tigernuts.webp",
    ingredientAccentAlt: "Fresh golden tigernuts with creamy milk splash",
    pricePlaceholders: {
      "35cl": "Price on request",
      "50cl": "Price on request",
    },
  },
  {
    id: "banana-blend",
    name: "Banana Blend Tigernut Drink",
    shortName: "Banana Blend",
    bracketLabel: "BANANA BLEND",
    category: "Tigernut Blend",
    tagline: "Velvety ripe banana meets creamy tigernut.",
    description:
      "Blended with sun-ripened bananas for an extra-luscious, mellow sweetness and a thick, smooth texture that tastes like pure sunshine chilled.",
    flavourNotes: ["Ripe Banana", "Velvety", "Mellow Sweet"],
    accentBg: "#EAE5D5",
    accentRing: "#D2CCB8",
    accentText: "#263B31",
    badgeLabel: "Creamy Favourite",
    images: {
      "35cl": "/images/products/bottle-35cl-cutout.webp",
      "50cl": "/images/products/bottle-50cl-cutout.webp",
    },
    ingredientAccentImage: "/images/ingredients/bananas.webp",
    ingredientAccentAlt: "Fresh ripe yellow bananas with creamy swirl",
    pricePlaceholders: {
      "35cl": "Price on request",
      "50cl": "Price on request",
    },
  },
  {
    id: "spicy-tigernut",
    name: "Spicy Tigernut Drink",
    shortName: "Spicy Tigernut",
    bracketLabel: "SPICY TIGERNUT",
    category: "Tigernut Blend",
    tagline: "Creamy chill with a lively ginger kick.",
    description:
      "Everything you love about our cold-pressed tigernut drink elevated with fresh zesty ginger for a crisp, warming finish that wakes up every sip.",
    flavourNotes: ["Fresh Ginger", "Zesty Kick", "Smooth Cream"],
    accentBg: "#F0E2D4",
    accentRing: "#D8C5B4",
    accentText: "#263B31",
    badgeLabel: "Bold Zing",
    images: {
      "35cl": "/images/products/bottle-35cl-cutout.webp",
      "50cl": "/images/products/bottle-50cl-cutout.webp",
    },
    ingredientAccentImage: "/images/ingredients/ginger.webp",
    ingredientAccentAlt: "Fresh sliced golden ginger root with water droplets",
    pricePlaceholders: {
      "35cl": "Price on request",
      "50cl": "Price on request",
    },
  },
  {
    id: "spicy-zobo",
    name: "Spicy Zobo Drink",
    shortName: "Spicy Zobo",
    bracketLabel: "SPICY ZOBO",
    category: "Hibiscus Infusion",
    tagline: "Ruby-bold hibiscus brewed with warm spice.",
    description:
      "Deep crimson hibiscus petals steeped slow with lively ginger notes for a tart, aromatic, icy-cold refresher with unmistakable personality.",
    flavourNotes: ["Ruby Hibiscus", "Tart & Bright", "Spiced Finish"],
    accentBg: "#F3DDD9",
    accentRing: "#DFBBB4",
    accentText: "#263B31",
    badgeLabel: "Ruby Refresher",
    isConceptPhoto: true,
    images: {
      "35cl": "/images/products/zobo-concept-cutout.webp",
      "50cl": "/images/products/zobo-concept-cutout.webp",
    },
    ingredientAccentImage: "/images/ingredients/hibiscus.webp",
    ingredientAccentAlt: "Deep ruby dried and fresh hibiscus flowers",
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
    localNote: "Aya · Golden Harvest",
    role: "The Creamy Heart",
    sensoryNote:
      "Carefully washed, soaked, and blended fresh to deliver our unmistakable smooth, nutty richness in every bottle.",
    image: "/images/ingredients/tigernuts.webp",
    accentColor: "#F0C46A",
    tagColor: "#263B31",
    usedIn: ["Plain Tigernut", "Banana Blend", "Spicy Tigernut"],
  },
  {
    id: "bananas",
    name: "Ripe Bananas",
    localNote: "Sun-Sweetened Fruit",
    role: "Velvety Natural Sweetness",
    sensoryNote:
      "Picked sweet and blended smooth for a lush, tropical creaminess that elevates our Banana Blend without heaviness.",
    image: "/images/ingredients/bananas.webp",
    accentColor: "#B9C96A",
    tagColor: "#263B31",
    usedIn: ["Banana Blend"],
  },
  {
    id: "ginger",
    name: "Fresh Ginger",
    localNote: "Zesty Aromatic Root",
    role: "The Signature Kick",
    sensoryNote:
      "Bright, peppery, and aromatic — layered in fresh to give both Spicy Tigernut and Spicy Zobo their crisp, lively finish.",
    image: "/images/ingredients/ginger.webp",
    accentColor: "#F0C46A",
    tagColor: "#263B31",
    usedIn: ["Spicy Tigernut", "Spicy Zobo"],
  },
  {
    id: "hibiscus",
    name: "Hibiscus Flowers",
    localNote: "Deep Ruby Zobo Petals",
    role: "Bold Colour & Tang",
    sensoryNote:
      "Rich crimson calyces steeped slowly for an intensely floral aroma, jewel-toned colour, and crisp tartness best served ice-cold.",
    image: "/images/ingredients/hibiscus.webp",
    accentColor: "#D95B50",
    tagColor: "#F8F3E9",
    usedIn: ["Spicy Zobo"],
  },
];
