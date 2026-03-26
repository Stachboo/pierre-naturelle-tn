/* ============================================
   Page Catalogue — Nos Pierres Naturelles
   Liste des 3 produits avec filtres décoratifs
   ============================================ */

import type { Metadata } from "next";
import { products } from "@/data/products";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";

/* Métadonnées SEO */
export const metadata: Metadata = {
  title: "Nos Pierres Naturelles",
  description:
    "Découvrez nos trois pierres naturelles tunisiennes d'exception : Travertin Kadhel, Marbre de Thala et Gris Foussana. Qualité directe carrière, export international.",
};

/* Catégories de filtrage (décoratives pour le moment) */
const filters = ["Toutes", "Intérieur", "Extérieur", "Piscine"];

export default function ProduitsPage() {
  return (
    <>
      {/* Fil d'Ariane */}
      <div className="container-page">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Nos Pierres" },
          ]}
        />
      </div>

      {/* ===== En-tête de page ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Notre Collection</span>
          <h1 className="mt-4 font-display text-display-lg font-light">
            Nos Pierres
          </h1>
          <p className="mt-4 max-w-xl text-base text-[var(--text-muted)]">
            Trois pierres d&apos;exception, extraites des carrières tunisiennes
          </p>

          {/* Filtres décoratifs */}
          <div className="mt-8 flex flex-wrap gap-3">
            {filters.map((filter, index) => (
              <button
                key={filter}
                className={
                  index === 0
                    ? "rounded-full border border-travertin bg-travertin/15 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-travertin-light transition-all"
                    : "rounded-full border border-[var(--border)] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)] transition-all hover:border-travertin/40 hover:text-[var(--text-main)]"
                }
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Grille des produits ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="card-base group flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-travertin/40"
              >
                {/* Image placeholder — gradient CSS */}
                <div
                  className="h-[280px] w-full"
                  style={{ background: product.placeholderGradient }}
                  aria-hidden="true"
                />

                {/* Contenu de la carte */}
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="label-mono">{product.origin}</span>

                  <h2 className="font-display text-display-sm font-light text-travertin-light">
                    {product.name}
                  </h2>

                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {product.description}
                  </p>

                  {/* Badges de formats */}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.formats.map((format) => (
                      <span
                        key={format}
                        className="rounded-sm border border-[var(--border)] px-2 py-1 font-mono text-[10px] tracking-wide text-[var(--text-muted)]"
                      >
                        {format}
                      </span>
                    ))}
                  </div>

                  {/* Bouton Découvrir */}
                  <div className="mt-auto pt-4">
                    <Button href={"/produits/" + product.slug} variant="secondary">
                      Découvrir
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA Contact ===== */}
      <section className="py-section-mobile lg:py-section">
        <div className="container-page text-center">
          <h2 className="font-display text-display-md font-light">
            Besoin de conseils ?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-[var(--text-muted)]">
            Notre équipe vous accompagne dans le choix de la pierre idéale
            pour votre projet.
          </p>
          <div className="mt-8">
            <Button href="/contact" variant="primary">
              Nous Contacter
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
