// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brulerie Noire | Torrefaction Artisanale - Paris 11e",
  description:
    "Brulerie Noire, torrefaction artisanale depuis 2018. Cafes d'exception selectionnes aux quatre coins du monde, torrefies chaque matin au coeur du Paris 11e.",
  keywords: [
    "cafe",
    "torrefaction",
    "artisanal",
    "Paris",
    "specialite",
    "espresso",
    "latte",
    "cold brew",
    "barista",
    "Paris 11e",
    "Bastille",
  ],
  openGraph: {
    title: "Brulerie Noire | Le cafe, autrement.",
    description:
      "Torrefaction artisanale depuis 2018. Cafes d'exception, Paris 11e.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
