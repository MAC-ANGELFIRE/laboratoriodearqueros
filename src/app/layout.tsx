import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-barlow",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "ARK//PY · Colonia de Arqueros de Futsal",
    template: "%s · ARK//PY",
  },
  description:
    "Colonia de vacaciones para arqueros de futsal de 6 a 17 años en Paraguay. Técnica, reacción, coordinación y toma de decisiones con un arquero profesional de la Selección Paraguaya.",
  keywords: ["arqueros", "futsal", "Paraguay", "colonia de vacaciones", "entrenamiento de arqueros"],
  openGraph: {
    title: "ARK//PY · Dominá el arco",
    description: "Entrenamiento especializado para arqueros de futsal · 6 a 17 años · Universidad Americana.",
    locale: "es_PY",
    type: "website",
    images: ["/images/keeper-hero.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#070a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${barlow.variable} ${jetbrains.variable}`}>
      <body className="bg-ink text-[#f1f5ef] antialiased">{children}</body>
    </html>
  );
}
