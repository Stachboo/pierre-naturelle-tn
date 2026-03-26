/* ============================================
   ProductPage — Composant partagé pour les pages produit
   Utilisé par les 3 pages : travertin-kadhel,
   marbre-thala et gris-foussana
   ============================================ */

import Link from "next/link";
import { products, getProductBySlug } from "@/data/products";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import SpecsTable from "@/components/ui/SpecsTable";
import ProductGallery from "@/components/product/ProductGallery";
import FinishSelector from "@/components/product/FinishSelector";

interface ProductPageProps {
  slug: string;
}

export default function ProductPage({ slug }: ProductPageProps) {
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="container-page py-section">
        <p className="text-[var(--text-muted)]">Produit introuvable.</p>
      </div>
    );
  }

  const otherProducts = products.filter((p) => p.slug !== slug);
  const productUrl = "https://pierre-naturelle-tn.com/produits/" + product.slug;
  const materialType = product.specs.find((s) => s.label === "Type")?.value ?? "Pierre naturelle";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.seo.description,
    brand: { "@type": "Brand", name: "Pierre Naturelle Tunisienne" },
    material: materialType,
    offers: { "@type": "Offer", availability: "https://schema.org/InStock", priceCurrency: "EUR", url: productUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Fil d’Ariane */}
      <div className="container-page">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Nos Pierres", href: "/produits" },
            { label: product.name },
          ]}
        />
      </div>

      {/* ===== Section Héro ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Colonne gauche : infos */}
            <div className="flex flex-col justify-center">
              <span className="label-mono">{product.origin}</span>
              <h1 className="mt-4 font-display text-display-lg font-light text-travertin-light">
                {product.name}
              </h1>
              <p className="mt-4 font-display text-xl italic text-[var(--text-muted)]">
                {product.tagline}
              </p>
            </div>

            {/* Colonne droite : galerie */}
            <div>
              <ProductGallery finishes={product.finishes} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Description longue ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page max-w-3xl">
          <p className="text-base leading-[1.9] text-[var(--text-muted)]">
            {product.longDescription}
          </p>
        </div>
      </section>

      {/* ===== Caractéristiques techniques ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Fiche Technique</span>
          <h2 className="mt-4 mb-8 font-display text-display-md font-light">
            Caractéristiques
          </h2>
          <div className="max-w-2xl">
            <SpecsTable specs={product.specs} />
          </div>
        </div>
      </section>

      {/* ===== Formats disponibles ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Dimensions</span>
          <h2 className="mt-4 mb-8 font-display text-display-md font-light">
            Formats disponibles
          </h2>
          <div className="flex flex-wrap gap-3">
            {product.formats.map((format) => (
              <span
                key={format}
                className="rounded-sm border border-[var(--border)] bg-stone-mid px-4 py-2 font-mono text-[12px] tracking-wide text-[var(--text-main)]"
              >
                {format}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Usages recommandés ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Applications</span>
          <h2 className="mt-4 mb-8 font-display text-display-md font-light">
            Usages recommandés
          </h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Liste des usages */}
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {product.usages.map((usage) => (
                <li
                  key={usage}
                  className="flex items-center gap-3 text-sm text-[var(--text-main)]"
                >
                  <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-travertin" aria-hidden="true" />
                  {usage}
                </li>
              ))}
            </ul>
            {/* Description des usages */}
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {product.usageDescription}
            </p>
          </div>
        </div>
      </section>

      {/* ===== Finitions ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Finitions</span>
          <h2 className="mt-4 mb-8 font-display text-display-md font-light">
            Finitions disponibles
          </h2>
          <div className="max-w-2xl">
            <FinishSelector finishes={product.finishes} />
          </div>
        </div>
      </section>

      {/* ===== CTA — Devis & Échantillon ===== */}
      <section className="section-border py-section-mobile lg:py-section bg-stone-mid/30">
        <div className="container-page text-center">
          <h2 className="font-display text-display-md font-light">
            {"Intéressé par le " + product.shortName + " ?"}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-[var(--text-muted)]">
            Recevez un devis personnalisé ou commandez un échantillon gratuit
            pour découvrir la pierre en main.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/devis" variant="primary">
              Demander un Devis
            </Button>
            <Button href="/echantillons" variant="secondary">
              Échantillon Gratuit
            </Button>
          </div>
        </div>
      </section>

      {/* ===== Découvrir aussi ===== */}
      <section className="py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Notre Collection</span>
          <h2 className="mt-4 mb-10 font-display text-display-md font-light">
            Découvrir aussi
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {otherProducts.map((other) => (
              <Link
                key={other.id}
                href={"/produits/" + other.slug}
                className="card-base group flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-travertin/40"
              >
                {/* Image placeholder */}
                <div
                  className="h-[200px] w-full"
                  style={{ background: other.placeholderGradient }}
                  aria-hidden="true"
                />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="label-mono">{other.origin}</span>
                  <h3 className="font-display text-display-sm font-light text-travertin-light">
                    {other.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {other.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-travertin transition-colors group-hover:text-travertin-light">
                    Découvrir
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-1">
                      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
