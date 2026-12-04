import type { Metadata } from "next";
import { Archivo_Black, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo-black",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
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
      className={`${archivoBlack.variable} ${plusJakartaSans.variable} ${spaceMono.variable}`}
    >
      <body className="bg-cream text-forest antialiased selection:bg-coral selection:text-cream">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
