/* ============================================
   Page Guide Pierre Naturelle — Index du blog
   Liste des articles avec cards et liens
   ============================================ */

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { blogArticles } from "@/data/blog";

/* Métadonnées SEO */
export const metadata: Metadata = {
  title: "Guide de la Pierre Naturelle — Articles & Conseils",
  description:
    "Découvrez nos guides et conseils sur la pierre naturelle tunisienne : travertin, marbre de Thala, finitions, entretien et calcul de quantité pour vos projets.",
  keywords: [
    "guide pierre naturelle",
    "conseil travertin",
    "entretien marbre",
    "finition pierre naturelle",
    "blog pierre naturelle",
  ],
};

/* ---------- Formater la date en français ---------- */
function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/* ---------- Composant principal ---------- */
export default function GuidePierreNaturellePage() {
  return (
    <section className="min-h-screen bg-stone-dark">
      {/* Conteneur principal */}
      <div className="mx-auto max-w-6xl px-6 pb-section pt-8 md:px-12">
        {/* Fil d'Ariane */}
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Guide Pierre Naturelle" },
          ]}
        />

        {/* En-tête de la page */}
        <header className="mb-16 mt-8 text-center">
          <h1 className="font-display text-display-lg font-light text-travertin-light">
            Guide de la Pierre Naturelle
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            Articles, conseils et guides pratiques pour vous accompagner dans le
            choix, la pose et l&apos;entretien de votre pierre naturelle
            tunisienne.
          </p>
          {/* Ligne décorative */}
          <div className="mx-auto mt-8 h-px w-24 bg-travertin/40" />
        </header>

        {/* Grille d'articles */}
        <div className="grid gap-8 md:grid-cols-2">
          {blogArticles.map((article) => (
            <article
              key={article.slug}
              className="group rounded-lg border border-[var(--border)] bg-stone-mid/50 p-8 transition-all duration-300 hover:border-travertin/40 hover:bg-stone-mid"
            >
              {/* Métadonnées */}
              <div className="mb-4 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                <time dateTime={article.publishedAt}>
                  {formatDate(article.publishedAt)}
                </time>
                <span className="text-travertin/40">|</span>
                <span>{article.readingTime} min de lecture</span>
              </div>

              {/* Titre */}
              <h2 className="font-display text-display-sm font-light leading-snug text-travertin-light transition-colors duration-300 group-hover:text-travertin">
                {article.title}
              </h2>

              {/* Extrait */}
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                {article.excerpt}
              </p>

              {/* Mots-clés */}
              <div className="mt-4 flex flex-wrap gap-2">
                {article.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full border border-travertin/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-travertin/60"
                  >
                    {keyword}
                  </span>
                ))}
              </div>

              {/* Lien vers l'article */}
              <Link
                href={`/guide-pierre-naturelle/${article.slug}`}
                className="mt-6 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.15em] text-travertin transition-colors duration-300 hover:text-travertin-light"
              >
                Lire l&apos;article
                <span
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
              </Link>
            </article>
          ))}
        </div>

        {/* CTA bas de page */}
        <div className="mt-20 rounded-lg border border-travertin/20 bg-stone-mid/30 p-10 text-center">
          <h2 className="font-display text-display-sm font-light text-travertin-light">
            Besoin de conseils personnalisés ?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
            Notre équipe technique est à votre disposition pour vous guider dans
            le choix de la pierre, de la finition et du format adaptés à votre
            projet.
          </p>
          <Link
            href="/contact"
            className="btn-primary mt-6 inline-block"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}
