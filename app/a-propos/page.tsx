/* ============================================
   Page À Propos — Notre Histoire
   Timeline, carrières, processus et CTA
   ============================================ */

import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";

/* Métadonnées SEO */
export const metadata: Metadata = {
  title: "Notre Histoire — Pierre Naturelle Tunisienne",
  description:
    "Depuis 1998, Pierre Naturelle Tunisienne extrait et exporte les plus belles pierres de Tunisie. Découvrez notre parcours, nos carrières et notre savoir-faire.",
};

/* ---------- Données de la timeline ---------- */

const TIMELINE = [
  {
    annee: "1998",
    titre: "Début de l'exploitation des carrières",
    description:
      "Ouverture de notre première carrière dans la région de Kadhel. Les premiers blocs de travertin sont extraits selon des méthodes respectueuses du gisement.",
  },
  {
    annee: "2005",
    titre: "Première exportation vers l'Europe",
    description:
      "Nos pierres naturelles franchissent la Méditerranée. La France, l'Italie et l'Allemagne deviennent nos premiers marchés européens.",
  },
  {
    annee: "2010",
    titre: "Certification DIN obtenue",
    description:
      "Nos produits obtiennent la certification conforme aux normes DIN allemandes, gage de qualité reconnu internationalement.",
  },
  {
    annee: "2015",
    titre: "Expansion vers le Moyen-Orient",
    description:
      "L'Arabie Saoudite, les Émirats Arabes Unis et le Qatar intègrent notre réseau d'export. De grands projets hôteliers font confiance à nos pierres.",
  },
  {
    annee: "2020",
    titre: "Lancement du service premium",
    description:
      "Mise en place d'un accompagnement personnalisé : échantillons gratuits, conseils techniques sur site et logistique clé en main.",
  },
  {
    annee: "2024",
    titre: "Plateforme digitale",
    description:
      "Lancement de notre plateforme en ligne pour faciliter les demandes de devis, la commande d'échantillons et le suivi des projets à l'international.",
  },
];

/* ---------- Données des carrières ---------- */

const CARRIERES = [
  {
    nom: "Carrière de Kadhel",
    region: "Kadhel — Kasserine",
    description:
      "Source du Travertin Kadhel, notre carrière historique produit des blocs aux cavités naturelles caractéristiques, prisés pour les terrasses et plages de piscine.",
    gradient: "linear-gradient(135deg, #c4a472 0%, #a8835a 50%, #d4b48a 100%)",
  },
  {
    nom: "Carrière de Thala",
    region: "Thala — Tunisie Centrale",
    description:
      "Le Marbre de Thala y est extrait depuis des décennies. Pierre compacte et peu poreuse, elle est le choix privilégié pour les sols intérieurs et les escaliers.",
    gradient: "linear-gradient(135deg, #d4c4a0 0%, #b8a882 50%, #c8b890 100%)",
  },
  {
    nom: "Carrière de Foussana",
    region: "Foussana — Kasserine",
    description:
      "Le Gris Foussana, marbre gris homogène d'une résistance exceptionnelle, est extrait de cette carrière pour les façades et les applications extérieures exigeantes.",
    gradient: "linear-gradient(135deg, #8a8680 0%, #6a6660 50%, #9a9690 100%)",
  },
];

/* ---------- Données du processus ---------- */

const PROCESSUS = [
  {
    numero: "01",
    titre: "Extraction",
    description:
      "Les blocs sont extraits de nos carrières tunisiennes à l'aide de fil diamanté, préservant l'intégrité de la pierre et minimisant les pertes.",
  },
  {
    numero: "02",
    titre: "Découpe",
    description:
      "Les blocs bruts sont découpés en dalles et carreaux aux dimensions souhaitées grâce à des machines de précision à commande numérique.",
  },
  {
    numero: "03",
    titre: "Finition",
    description:
      "Polissage, brossage, flammage ou sablage : chaque dalle reçoit la finition choisie par le client, révélant le caractère unique de la pierre.",
  },
  {
    numero: "04",
    titre: "Livraison",
    description:
      "Emballage soigné, palettisation conforme aux normes d'export et logistique maritime ou terrestre optimisée vers plus de 15 pays.",
  },
];

/* ---------- Composant principal ---------- */

export default function AProposPage() {
  return (
    <>
      {/* Fil d'Ariane */}
      <div className="container-page">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "À Propos" },
          ]}
        />
      </div>

      {/* ===== Section Héro ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Depuis 1998</span>
          <h1 className="mt-4 font-display text-display-xl font-light">
            Notre Histoire
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            Depuis plus de 25 ans, nous extrayons et transformons les plus
            belles pierres naturelles de Tunisie. De nos carrières de Kadhel,
            Thala et Foussana, nous fournissons architectes, promoteurs et
            particuliers dans le monde entier.
          </p>
        </div>
      </section>

      {/* ===== Timeline ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Notre parcours</span>
          <h2 className="mt-4 font-display text-display-lg font-light">
            Les étapes clés
          </h2>

          <div className="mt-12">
            {/* Ligne verticale de la timeline */}
            <div className="relative">
              {TIMELINE.map((item, index) => (
                <div
                  key={item.annee}
                  className="relative flex gap-6 pb-12 last:pb-0 lg:gap-10"
                >
                  {/* Ligne + point */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-travertin bg-travertin/10 font-mono text-xs font-medium text-travertin">
                      {item.annee.slice(-2)}
                    </div>
                    {index < TIMELINE.length - 1 && (
                      <div className="w-[2px] flex-1 bg-[var(--border)]" />
                    )}
                  </div>

                  {/* Contenu */}
                  <div className="pb-4 pt-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-travertin">
                      {item.annee}
                    </span>
                    <h3 className="mt-1 font-display text-display-sm font-light text-travertin-light">
                      {item.titre}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Nos Carrières ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Nos sites d&apos;extraction</span>
          <h2 className="mt-4 font-display text-display-lg font-light">
            Nos Carrières
          </h2>
          <p className="mt-4 max-w-xl text-base text-[var(--text-muted)]">
            Trois sites d&apos;extraction en Tunisie, chacun offrant une pierre
            aux caractéristiques uniques.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CARRIERES.map((carriere) => (
              <div
                key={carriere.nom}
                className="card-base flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-travertin/40"
              >
                {/* Image placeholder — gradient */}
                <div
                  className="h-[200px] w-full"
                  style={{ background: carriere.gradient }}
                  aria-hidden="true"
                />
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <span className="label-mono">{carriere.region}</span>
                  <h3 className="font-display text-display-sm font-light text-travertin-light">
                    {carriere.nom}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {carriere.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Notre Processus ===== */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">De la carrière à votre projet</span>
          <h2 className="mt-4 font-display text-display-lg font-light">
            Notre Processus
          </h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESSUS.map((etape) => (
              <div key={etape.numero} className="card-base p-6">
                {/* Numéro en grand */}
                <span className="font-display text-[48px] font-light leading-none text-travertin/30">
                  {etape.numero}
                </span>
                <h3 className="mt-4 font-display text-display-sm font-light text-travertin-light">
                  {etape.titre}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {etape.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-section-mobile lg:py-section">
        <div className="container-page text-center">
          <span className="label-mono">Prêt à démarrer ?</span>
          <h2 className="mt-4 font-display text-display-md font-light">
            Concrétisez votre projet
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-[var(--text-muted)]">
            Que vous soyez architecte, promoteur ou particulier, notre
            équipe vous accompagne de la sélection de la pierre à la
            livraison sur chantier.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/devis" variant="primary">
              Demander un Devis
            </Button>
            <Button href="/echantillons" variant="secondary">
              Échantillons Gratuits
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
