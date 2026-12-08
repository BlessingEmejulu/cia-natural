import type { Metadata } from "next";
import { Bricolage_Grotesque, Fraunces, Outfit, Poppins } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { BRAND } from "@/data/brand";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  weight: ["700", "800"],
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const fraunces = Fraunces({
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const outfit = Outfit({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Cia Natural — Goodness in Every Sip | Tigernut & Spicy Zobo Drinks",
  description:
    "Discover Cia Natural's creamy tigernut blends and bold, refreshing spicy zobo drinks crafted in Uli Campus, Nigeria. Available chilled in 35cl and 50cl bottles.",
  keywords: [
    "Cia Natural",
    "Tigernut Drink",
    "Spicy Zobo",
    "Uli Campus Nigeria",
    "Natural Nigerian Drinks",
    "Banana Tigernut",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: BRAND.name,
    title: "Cia Natural — Goodness in Every Sip",
    description:
      "Creamy tigernut blends and bold spicy zobo drinks in 35cl & 50cl bottles. Crafted in Uli Campus, Nigeria.",
    images: [
      {
        url: "/images/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Cia Natural 35cl and 50cl chilled Tigernut and Spicy Zobo bottles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cia Natural — Goodness in Every Sip",
    description:
      "Creamy tigernut blends and bold spicy zobo drinks in 35cl & 50cl bottles. Order directly on WhatsApp.",
    images: ["/images/og-share.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: BRAND.name,
  description:
    "Creamy tigernut blends (Plain, Banana Blend, Spicy) and bold Spicy Zobo drinks available in 35cl and 50cl bottles.",
  telephone: BRAND.displayPhone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Uli Campus",
    addressCountry: "NG",
  },
  servesCuisine: "Natural Beverages",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${fraunces.variable} ${outfit.variable} ${poppins.variable}`}
    >
      <body className="bg-cream font-sans text-forest antialiased selection:bg-coral selection:text-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
