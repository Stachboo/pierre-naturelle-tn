/* ============================================
   Page Contact — Formulaire & informations
   Disposition deux colonnes avec carte placeholder
   ============================================ */

"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";

/* ---------- Informations de contact ---------- */

const INFOS_CONTACT = [
  {
    label: "Adresse",
    valeur: "Zone Industrielle, Kadhel\nGouvernorat de Kasserine\nTunisie",
    icone: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    label: "Téléphone",
    valeur: "+216 XX XXX XXX",
    href: "tel:+216XXXXXXXX",
    icone: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    label: "Email",
    valeur: "contact@pierre-naturelle-tn.com",
    href: "mailto:contact@pierre-naturelle-tn.com",
    icone: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    valeur: "+216 XX XXX XXX",
    href: "https://wa.me/216XXXXXXXX",
    icone: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

/* ---------- Composant principal ---------- */

export default function ContactPage() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [succes, setSucces] = useState(false);

  /* Mise à jour */
  function updateField(champ: string, valeur: string) {
    setFormData((prev) => ({ ...prev, [champ]: valeur }));
    if (erreurs[champ]) {
      setErreurs((prev) => {
        const copie = { ...prev };
        delete copie[champ];
        return copie;
      });
    }
  }

  /* Validation */
  function valider(): boolean {
    const e: Record<string, string> = {};
    if (!formData.nom.trim()) e.nom = "Le nom est obligatoire.";
    if (!formData.email.trim()) {
      e.email = "L'email est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      e.email = "Format d'email invalide.";
    }
    if (!formData.sujet.trim()) e.sujet = "Le sujet est obligatoire.";
    if (!formData.message.trim()) e.message = "Le message est obligatoire.";
    setErreurs(e);
    return Object.keys(e).length === 0;
  }

  /* Soumission */
  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!valider()) return;

    setEnvoiEnCours(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setSucces(true);
      } else {
        setErreurs({ global: data.message || "Une erreur est survenue." });
      }
    } catch {
      setErreurs({ global: "Erreur réseau. Veuillez réessayer." });
    } finally {
      setEnvoiEnCours(false);
    }
  }

  /* Styles */
  const inputClass =
    "w-full rounded-sm border border-[var(--border)] bg-[var(--stone-mid)] px-4 py-3 font-body text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] outline-none transition-colors focus:border-travertin/60";
  const labelClass =
    "block mb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]";
  const erreurClass = "mt-1 text-xs text-red-400";

  return (
    <>
      {/* Fil d'Ariane */}
      <div className="container-page">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Contact" },
          ]}
        />
      </div>

      {/* En-tête */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Nous contacter</span>
          <h1 className="mt-4 font-display text-display-lg font-light">
            Contactez-nous
          </h1>
          <p className="mt-4 max-w-xl text-base text-[var(--text-muted)]">
            Une question, un projet, un besoin particulier ? Notre équipe est
            à votre disposition pour vous accompagner.
          </p>
        </div>
      </section>

      {/* Contenu principal — 2 colonnes */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* ===== Colonne gauche — Infos de contact ===== */}
            <div className="lg:col-span-2">
              <h2 className="mb-8 font-display text-display-sm font-light text-travertin-light">
                Nos coordonnées
              </h2>

              <div className="space-y-6">
                {INFOS_CONTACT.map((info) => (
                  <div key={info.label} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--stone-mid)] text-travertin">
                      {info.icone}
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        {info.label}
                      </span>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="mt-1 block whitespace-pre-line text-sm text-[var(--text-main)] transition-colors hover:text-travertin"
                        >
                          {info.valeur}
                        </a>
                      ) : (
                        <p className="mt-1 whitespace-pre-line text-sm text-[var(--text-main)]">
                          {info.valeur}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Horaires */}
              <div className="mt-10 rounded-sm border border-[var(--border)] bg-[var(--stone-mid)] p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-travertin">
                  Horaires d&apos;ouverture
                </span>
                <div className="mt-3 space-y-1 text-sm text-[var(--text-muted)]">
                  <p>Lundi — Vendredi : 08h00 — 17h00</p>
                  <p>Samedi : 08h00 — 12h00</p>
                  <p>Dimanche : Fermé</p>
                </div>
              </div>
            </div>

            {/* ===== Colonne droite — Formulaire ===== */}
            <div className="lg:col-span-3">
              {succes ? (
                <div className="card-base p-8 text-center lg:p-12">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-travertin/30 bg-travertin/10">
                    <svg className="h-8 w-8 text-travertin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="font-display text-display-md font-light text-travertin-light">
                    Message envoyé
                  </h2>
                  <p className="mt-4 text-sm text-[var(--text-muted)]">
                    Merci pour votre message. Nous vous répondrons dans les
                    meilleurs délais.
                  </p>
                  <div className="mt-8">
                    <Link href="/" className="btn-primary">
                      Retour à l&apos;accueil
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="card-base p-6 lg:p-10">
                    {erreurs.global && (
                      <div className="mb-6 rounded-sm border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-400">
                        {erreurs.global}
                      </div>
                    )}

                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Nom */}
                      <div>
                        <label className={labelClass}>Nom complet *</label>
                        <input
                          type="text"
                          placeholder="Jean Dupont"
                          value={formData.nom}
                          onChange={(e) => updateField("nom", e.target.value)}
                          className={inputClass}
                        />
                        {erreurs.nom && <p className={erreurClass}>{erreurs.nom}</p>}
                      </div>

                      {/* Email */}
                      <div>
                        <label className={labelClass}>Email *</label>
                        <input
                          type="email"
                          placeholder="jean@exemple.com"
                          value={formData.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          className={inputClass}
                        />
                        {erreurs.email && <p className={erreurClass}>{erreurs.email}</p>}
                      </div>
                    </div>

                    {/* Sujet */}
                    <div className="mt-6">
                      <label className={labelClass}>Sujet *</label>
                      <input
                        type="text"
                        placeholder="Objet de votre message"
                        value={formData.sujet}
                        onChange={(e) => updateField("sujet", e.target.value)}
                        className={inputClass}
                      />
                      {erreurs.sujet && <p className={erreurClass}>{erreurs.sujet}</p>}
                    </div>

                    {/* Message */}
                    <div className="mt-6">
                      <label className={labelClass}>Message *</label>
                      <textarea
                        rows={6}
                        placeholder="Décrivez votre demande ou votre projet..."
                        value={formData.message}
                        onChange={(e) => updateField("message", e.target.value)}
                        className={inputClass + " resize-y"}
                      />
                      {erreurs.message && <p className={erreurClass}>{erreurs.message}</p>}
                    </div>

                    {/* Bouton */}
                    <div className="mt-8 border-t border-[var(--border)] pt-6">
                      <button
                        type="submit"
                        disabled={envoiEnCours}
                        className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {envoiEnCours ? "Envoi en cours..." : "Envoyer le message"}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Carte placeholder ===== */}
      <section className="py-section-mobile lg:py-section">
        <div className="container-page">
          <div
            className="flex h-[300px] items-center justify-center rounded-sm border border-[var(--border)] lg:h-[400px]"
            style={{
              background:
                "linear-gradient(135deg, var(--stone-mid) 0%, var(--stone-warm) 100%)",
            }}
          >
            <div className="text-center">
              <svg className="mx-auto mb-3 h-8 w-8 text-travertin/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                Carte — Tunisie
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
