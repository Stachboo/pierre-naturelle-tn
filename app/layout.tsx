import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

/* Polices Google — chargement optimisé Next.js */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

/* Metadata globale — SEO */
export const metadata: Metadata = {
  title: {
    default: "Pierre Naturelle Tunisienne — Travertin Kadhel, Marbre Thala & Gris Foussana",
    template: "%s | Pierre Naturelle Tunisienne",
  },
  description:
    "Fournisseur direct de pierre naturelle tunisienne. Travertin Kadhel, Marbre de Thala et Gris Foussana extraits en carrière. Devis et échantillons gratuits.",
  keywords: [
    "pierre naturelle tunisie",
    "travertin kadhel",
    "marbre thala",
    "gris foussana",
    "marbre tunisien",
    "travertin tunisie",
    "revêtement sol pierre naturelle",
    "fournisseur marbre tunisie",
  ],
  authors: [{ name: "Pierre Naturelle Tunisienne" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Pierre Naturelle Tunisienne",
    title: "Pierre Naturelle Tunisienne — Travertin, Marbre & Gris Foussana",
    description:
      "Fournisseur direct de pierre naturelle tunisienne. Devis et échantillons gratuits.",
  },
  twitter: {
    card: "summary_large_image",
  },
  metadataBase: new URL("https://pierre-naturelle-tn.com"),
};

/* Layout racine */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="font-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
