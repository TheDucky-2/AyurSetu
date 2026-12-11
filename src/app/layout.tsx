import type { Metadata } from "next";
import { Inter, Playfair_Display, Figtree } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const figtree = Figtree({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: "AyurSetu — Discover. Compare. Connect.",
  description: "Discover Ayurveda clinics, Panchakarma centres, therapies and wellness retreats across India."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html 
  data-scroll-behavior="smooth"
  lang="en" className={cn("font-sans", figtree.variable)}><body className={`${inter.variable} ${playfair.variable}`}>

    {children}

  </body></html>;
}
