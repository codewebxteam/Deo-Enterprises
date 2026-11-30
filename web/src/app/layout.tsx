import type { Metadata } from "next";
import { Syne, Outfit } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["500", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ONE FLAME | Sustainable Biomass Energy & Automated Pellet Burners",
  description: "One Flame - Premium Manufacturer of Commercial Biomass Pellets and Intelligent Automated Pellet Burner Stoves (20,000 to 2,00,000 Kcal). Based in Gorakhpur, UP.",
  keywords: "One Flame, Biomass Pellets, Biomass Burner, Bhatti, Parali, Agricultural Waste Energy, Gorakhpur, Uttar Pradesh, Commercial Cooking",
  authors: [{ name: "ONE FLAME" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${outfit.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#060b17] text-slate-100 antialiased selection:bg-[#ff5500] selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}
