import Link from "next/link";

// Liens vers les pages produits
const liensPierres = [
  { label: "Travertin", href: "/produits/travertin" },
  { label: "Marbre", href: "/produits/marbre" },
  { label: "Grès", href: "/produits/gres" },
];

// Liens informationnels
const liensInformations = [
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
  { label: "Échantillons gratuits", href: "/echantillons" },
  { label: "Demander un devis", href: "/devis" },
];

// Liens vers les articles du guide
const liensGuide = [
  { label: "Choisir sa pierre naturelle", href: "/guide-pierre-naturelle/choisir-sa-pierre" },
  { label: "Entretien et nettoyage", href: "/guide-pierre-naturelle/entretien-nettoyage" },
  { label: "Pose et installation", href: "/guide-pierre-naturelle/pose-installation" },
];

// Numéro WhatsApp (placeholder)
const numeroWhatsApp = "+216XXXXXXXX";

export default function Footer() {
  const anneeEnCours = new Date().getFullYear();

  return (
    <footer className="bg-stone-mid border-t border-border">
      {/* Grille principale à 4 colonnes */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Colonne 1 : Logo, description, WhatsApp */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-display italic text-travertin text-xl tracking-tight">
                Pierre Naturelle Tunisienne
              </span>
            </Link>
            <p className="font-body text-sm text-marble-grey leading-relaxed mb-4">
              Spécialiste de la pierre naturelle tunisienne depuis plus de 20 ans.
              Travertin, marbre et grès pour vos projets de revêtement de sol et de façade.
            </p>
            <div className="flex items-center gap-2 text-marble-light">
              {/* Icône WhatsApp */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-[#25D366]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <a
                href={`https://wa.me/${numeroWhatsApp.replace(/\+/g, "")}`}
                className="font-mono text-sm text-marble-light hover:text-travertin transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                {numeroWhatsApp}
              </a>
            </div>
          </div>

          {/* Colonne 2 : Nos Pierres */}
          <div>
            <h3 className="font-display text-travertin text-lg mb-4">Nos Pierres</h3>
            <ul className="flex flex-col gap-2.5">
              {liensPierres.map((lien) => (
                <li key={lien.href}>
                  <Link
                    href={lien.href}
                    className="font-body text-sm text-marble-grey hover:text-travertin transition-colors duration-200"
                  >
                    {lien.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Informations */}
          <div>
            <h3 className="font-display text-travertin text-lg mb-4">Informations</h3>
            <ul className="flex flex-col gap-2.5">
              {liensInformations.map((lien) => (
                <li key={lien.href}>
                  <Link
                    href={lien.href}
                    className="font-body text-sm text-marble-grey hover:text-travertin transition-colors duration-200"
                  >
                    {lien.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Guide */}
          <div>
            <h3 className="font-display text-travertin text-lg mb-4">Guide</h3>
            <ul className="flex flex-col gap-2.5">
              {liensGuide.map((lien) => (
                <li key={lien.href}>
                  <Link
                    href={lien.href}
                    className="font-body text-sm text-marble-grey hover:text-travertin transition-colors duration-200"
                  >
                    {lien.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Barre inférieure : copyright et mentions légales */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs text-marble-grey">
              &copy; {anneeEnCours} Pierre Naturelle Tunisienne. Tous droits réservés.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/mentions-legales"
                className="font-body text-xs text-marble-grey hover:text-travertin transition-colors duration-200"
              >
                Mentions légales
              </Link>
              <Link
                href="/politique-de-confidentialite"
                className="font-body text-xs text-marble-grey hover:text-travertin transition-colors duration-200"
              >
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
