/* ============================================
   Page Article — Affichage individuel d'un article
   Rendu HTML, JSON-LD, articles connexes et CTA
   ============================================ */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { blogArticles, getArticleBySlug, getAllSlugs } from "@/data/blog";

/* ---------- Génération statique des slugs ---------- */
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

/* ---------- Métadonnées dynamiques SEO ---------- */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article introuvable" };

  return {
    title: article.seo.title,
    description: article.seo.description,
    keywords: article.keywords,
    openGraph: {
      title: article.seo.title,
      description: article.seo.description,
      type: "article",
      publishedTime: article.publishedAt,
      locale: "fr_FR",
    },
  };
}

/* ---------- Formater la date en français ---------- */
function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/* ---------- Composant principal ---------- */
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  /* Articles connexes (tous sauf l'article courant) */
  const articlesConnexes = blogArticles.filter((a) => a.slug !== slug);

  /* Données structurées JSON-LD */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seo.description,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: "Pierre Naturelle Tunisienne",
      url: "https://pierre-naturelle-tn.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Pierre Naturelle Tunisienne",
      url: "https://pierre-naturelle-tn.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://pierre-naturelle-tn.com/guide-pierre-naturelle/${slug}`,
    },
    keywords: article.keywords.join(", "),
    wordCount: article.content.replace(/<[^>]+>/g, "").split(/\s+/).length,
    timeRequired: `PT${article.readingTime}M`,
  };

  return (
    <>
      {/* Données structurées */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="min-h-screen bg-stone-dark">
        <div className="mx-auto max-w-4xl px-6 pb-section pt-8 md:px-12">
          {/* Fil d'Ariane */}
          <Breadcrumb
            items={[
              { label: "Accueil", href: "/" },
              { label: "Guide", href: "/guide-pierre-naturelle" },
              { label: article.title },
            ]}
          />

          {/* En-tête de l'article */}
          <header className="mb-12 mt-8">
            {/* Métadonnées */}
            <div className="mb-6 flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
              <span className="text-travertin/40">|</span>
              <span>{article.readingTime} min de lecture</span>
            </div>

            {/* Titre */}
            <h1 className="font-display text-display-lg font-light leading-tight text-travertin-light">
              {article.title}
            </h1>

            {/* Extrait */}
            <p className="mt-6 text-base leading-relaxed text-[var(--text-muted)]">
              {article.excerpt}
            </p>

            {/* Ligne décorative */}
            <div className="mt-8 h-px w-full bg-travertin/20" />
          </header>

          {/* Corps de l'article — rendu HTML avec styles prose */}
          <div
            className="prose-pierre"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Séparateur */}
          <div className="my-16 h-px w-full bg-travertin/20" />

          {/* CTA Contact */}
          <div className="rounded-lg border border-travertin/20 bg-stone-mid/30 p-10 text-center">
            <h2 className="font-display text-display-sm font-light text-travertin-light">
              Besoin de conseils personnalisés ?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
              Notre équipe technique vous accompagne dans le choix de la pierre,
              de la finition et du format adaptés à votre projet. Échantillons
              gratuits sur demande.
            </p>
            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/contact" className="btn-primary">
                Nous contacter
              </Link>
              <Link href="/devis" className="btn-secondary">
                Demander un devis
              </Link>
            </div>
          </div>

          {/* Articles connexes */}
          <div className="mt-16">
            <h2 className="mb-8 font-display text-display-sm font-light text-travertin-light">
              À lire également
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {articlesConnexes.map((connexe) => (
                <Link
                  key={connexe.slug}
                  href={`/guide-pierre-naturelle/${connexe.slug}`}
                  className="group rounded-lg border border-[var(--border)] bg-stone-mid/30 p-6 transition-all duration-300 hover:border-travertin/40 hover:bg-stone-mid/60"
                >
                  {/* Date et temps de lecture */}
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                    {connexe.readingTime} min de lecture
                  </div>

                  {/* Titre */}
                  <h3 className="font-display text-[17px] font-light leading-snug text-travertin-light transition-colors duration-300 group-hover:text-travertin">
                    {connexe.title}
                  </h3>

                  {/* Lien */}
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.15em] text-travertin/70 transition-colors group-hover:text-travertin">
                    Lire
                    <span
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
