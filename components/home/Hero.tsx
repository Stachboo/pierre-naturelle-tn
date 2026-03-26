/* ===========================================
   Hero — Section plein écran page d'accueil
   Fond dégradé radial, pas d'image
   =========================================== */

import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-stone-dark px-[5%] text-center"
      aria-label="Section héro"
    >
      {/* Dégradés radiaux d'arrière-plan */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: [
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201,169,110,0.12) 0%, transparent 60%)",
            "radial-gradient(ellipse 60% 40% at 80% 60%, rgba(201,169,110,0.06) 0%, transparent 50%)",
            "radial-gradient(ellipse 50% 50% at 20% 80%, rgba(138,134,128,0.05) 0%, transparent 50%)",
          ].join(", "),
        }}
      />

      {/* Contenu centré */}
      <div className="relative z-10 flex max-w-4xl flex-col items-center gap-8">
        {/* Label monospace */}
        <span className="label-mono">Fournisseur Direct de Pierre Naturelle</span>

        {/* Titre principal */}
        <h1 className="font-display text-display-xl font-light">
          Pierre
          <br />
          <em className="text-travertin-light italic">Naturelle</em>
          <br />
          Tunisienne
        </h1>

        {/* Sous-titre */}
        <p className="font-display text-display-sm italic text-[var(--text-muted)]">
          Travertin Kadhel&nbsp;&middot;&nbsp;Marbre de Thala&nbsp;&middot;&nbsp;Gris Foussana
        </p>

        {/* Boutons CTA */}
        <div className="mt-4 flex flex-col gap-4 sm:flex-row">
          <Link href="/devis" className="btn-primary">
            Demander un Devis
          </Link>
          <Link href="/produits" className="btn-secondary">
            Voir nos Pierres
          </Link>
        </div>
      </div>

      {/* Indicateur de défilement animé */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--text-muted)]">
            Défiler
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="animate-bounce text-travertin"
          >
            <path
              d="M4 7l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
