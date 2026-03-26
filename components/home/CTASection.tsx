/* ===========================================
   CTASection — Appel à l'action final
   =========================================== */

import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-section-mobile lg:py-section" aria-label="Appel à l'action">
      <div className="container-page">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-display-lg font-light">
            Votre projet mérite la pierre naturelle
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
            Recevez un devis personnalisé ou commandez vos échantillons gratuits.
          </p>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <Link href="/devis" className="btn-primary">
              Demander un Devis
            </Link>
            <Link href="/echantillons" className="btn-secondary">
              Échantillons Gratuits
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
