/* ===========================================
   Page d'accueil — Pierre Naturelle Tunisienne
   Assemblage des sections héro, produits,
   pourquoi nous, statistiques et CTA
   =========================================== */

import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ProductsShowcase from "@/components/home/ProductsShowcase";
import WhyUs from "@/components/home/WhyUs";
import Stats from "@/components/home/Stats";
import CTASection from "@/components/home/CTASection";

/* Metadata SEO de la page d'accueil */
export const metadata: Metadata = {
  title: "Pierre Naturelle Tunisienne — Travertin Kadhel, Marbre Thala & Gris Foussana",
  description:
    "Fournisseur direct de pierre naturelle tunisienne : Travertin Kadhel, Marbre de Thala et Gris Foussana. Devis gratuit, échantillons offerts, export international.",
};

/* Schéma JSON-LD LocalBusiness pour le SEO structuré */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Pierre Naturelle Tunisienne",
  description:
    "Fournisseur direct de pierre naturelle tunisienne : Travertin Kadhel, Marbre de Thala et Gris Foussana. Export international.",
  url: "https://pierre-naturelle-tn.com",
  telephone: "+216-XX-XXX-XXX",
  address: {
    "@type": "PostalAddress",
    addressCountry: "TN",
    addressLocality: "Tunis",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.8065,
    longitude: 10.1815,
  },
  areaServed: "Worldwide",
  priceRange: "$$",
  image: "https://pierre-naturelle-tn.com/og-image.jpg",
  sameAs: [],
};

export default function HomePage() {
  return (
    <>
      {/* Données structurées JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero />
      <ProductsShowcase />
      <WhyUs />
      <Stats />
      <CTASection />
    </>
  );
}
