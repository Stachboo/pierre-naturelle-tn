/* ===========================================
   ProductsShowcase — Grille des 3 pierres
   =========================================== */

import Link from "next/link";
import { products } from "@/data/products";

export default function ProductsShowcase() {
  return (
    <section className="section-border py-section-mobile lg:py-section" aria-label="Notre collection">
      <div className="container-page">
        {/* En-tête de section */}
        <div className="mb-12 lg:mb-16">
          <span className="label-mono">Notre Collection</span>
          <h2 className="mt-4 font-display text-display-lg font-light">
            Trois pierres d&apos;exception
          </h2>
        </div>

        {/* Grille produits */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/produits/${product.slug}`}
              className="card-base group flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-travertin/40"
            >
              {/* Image placeholder — dégradé CSS */}
              <div
                className="aspect-[4/3] w-full"
                style={{ background: product.placeholderGradient }}
                aria-hidden="true"
              />

              {/* Contenu de la carte */}
              <div className="flex flex-1 flex-col gap-3 p-6">
                <span className="label-mono">{product.origin}</span>

                <h3 className="font-display text-display-sm font-light text-travertin-light">
                  {product.name}
                </h3>

                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {product.description}
                </p>

                {/* Lien "Découvrir" */}
                <span className="mt-auto inline-flex items-center gap-2 pt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-travertin transition-colors group-hover:text-travertin-light">
                  Découvrir
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    <path
                      d="M1 7h12M8 2l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
