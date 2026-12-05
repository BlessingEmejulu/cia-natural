import type { Metadata } from "next";
import { Bricolage_Grotesque, Fraunces, Outfit, Poppins } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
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

export const metadata: Metadata = {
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
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
