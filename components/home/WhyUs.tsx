/* ===========================================
   WhyUs — Pourquoi la Pierre Tunisienne
   4 raisons avec icônes SVG géométriques
   =========================================== */

import { whyUsReasons } from "@/data/products";

/* Icônes SVG géométriques associées à chaque raison */
function ReasonIcon({ icon }: { icon: string }) {
  const size = 40;
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 40 40",
    fill: "none",
    className: "text-travertin",
  } as const;

  switch (icon) {
    /* Carrière — forme de montagne/extraction */
    case "quarry":
      return (
        <svg {...commonProps}>
          <path
            d="M4 32L14 12l6 10 4-6 12 16H4z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="30" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    /* Expertise — équerre technique */
    case "expertise":
      return (
        <svg {...commonProps}>
          <path
            d="M8 36V8h12v12H8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M14 14l18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="14" cy="14" r="2" fill="currentColor" />
        </svg>
      );

    /* Qualité — bouclier avec coche */
    case "quality":
      return (
        <svg {...commonProps}>
          <path
            d="M20 4L6 10v10c0 8.4 5.6 16 14 18 8.4-2 14-9.6 14-18V10L20 4z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M14 20l4 4 8-8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    /* Export — globe avec flèche */
    case "export":
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="20" cy="20" rx="8" ry="14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 20h28" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 6v28" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    default:
      return null;
  }
}

export default function WhyUs() {
  return (
    <section
      className="bg-stone-mid py-section-mobile lg:py-section"
      aria-label="Pourquoi la pierre tunisienne"
    >
      <div className="container-page">
        {/* Titre de section */}
        <div className="mb-12 text-center lg:mb-16">
          <span className="label-mono">Nos Engagements</span>
          <h2 className="mt-4 font-display text-display-lg font-light">
            Pourquoi la Pierre Tunisienne
          </h2>
        </div>

        {/* Grille des 4 raisons */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUsReasons.map((reason) => (
            <div
              key={reason.title}
              className="card-base flex flex-col gap-4 p-6 transition-colors duration-300 hover:border-travertin/40"
            >
              <ReasonIcon icon={reason.icon} />

              <h3 className="font-display text-display-sm font-light text-travertin-light">
                {reason.title}
              </h3>

              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
