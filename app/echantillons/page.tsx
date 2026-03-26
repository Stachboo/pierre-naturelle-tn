/* ============================================
   Page Échantillons — Commande gratuite
   Formulaire simple pour demander des échantillons
   ============================================ */

"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";

/* ---------- Constantes ---------- */

const PIERRES = [
  { id: "travertin-kadhel", label: "Travertin Kadhel" },
  { id: "marbre-thala", label: "Marbre de Thala" },
  { id: "gris-foussana", label: "Gris Foussana" },
];

const FINITIONS = [
  { value: "", label: "— Finition préférée —" },
  { value: "poli", label: "Poli" },
  { value: "adouci", label: "Adouci" },
  { value: "brosse", label: "Brossé" },
  { value: "flamme", label: "Flammé" },
  { value: "sable", label: "Sablé" },
  { value: "vieilli", label: "Vieilli" },
];

/* ---------- Composant principal ---------- */

export default function EchantillonsPage() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    adresse: "",
    pierres: [] as string[],
    finition: "",
  });
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [succes, setSucces] = useState(false);

  /* Mise à jour d'un champ */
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

  /* Toggle d'une pierre */
  function togglePierre(pierreId: string) {
    setFormData((prev) => ({
      ...prev,
      pierres: prev.pierres.includes(pierreId)
        ? prev.pierres.filter((p) => p !== pierreId)
        : [...prev.pierres, pierreId],
    }));
    if (erreurs.pierres) {
      setErreurs((prev) => {
        const copie = { ...prev };
        delete copie.pierres;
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
    if (!formData.telephone.trim()) e.telephone = "Le téléphone est obligatoire.";
    if (!formData.adresse.trim()) e.adresse = "L'adresse est obligatoire.";
    if (formData.pierres.length === 0) e.pierres = "Sélectionnez au moins une pierre.";
    setErreurs(e);
    return Object.keys(e).length === 0;
  }

  /* Soumission */
  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!valider()) return;

    setEnvoiEnCours(true);
    try {
      const response = await fetch("/api/echantillons", {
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

  /* Styles réutilisables */
  const inputClass =
    "w-full rounded-sm border border-[var(--border)] bg-[var(--stone-mid)] px-4 py-3 font-body text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] outline-none transition-colors focus:border-travertin/60";
  const labelClass =
    "block mb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]";
  const erreurClass = "mt-1 text-xs text-red-400";

  /* ---- État de succès ---- */

  if (succes) {
    return (
      <>
        <div className="container-page">
          <Breadcrumb
            items={[
              { label: "Accueil", href: "/" },
              { label: "Échantillons" },
            ]}
          />
        </div>
        <section className="py-section-mobile lg:py-section">
          <div className="container-page">
            <div className="card-base mx-auto max-w-xl p-8 text-center lg:p-12">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-travertin/30 bg-travertin/10">
                <svg className="h-8 w-8 text-travertin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="font-display text-display-md font-light text-travertin-light">
                Demande envoyée
              </h1>
              <p className="mt-4 text-sm text-[var(--text-muted)]">
                Vos échantillons gratuits seront expédiés sous 48 heures.
                Vous recevrez un email de confirmation avec le suivi de livraison.
              </p>
              <div className="mt-8">
                <Link href="/" className="btn-primary">
                  Retour à l&apos;accueil
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  /* ---- Rendu principal ---- */

  return (
    <>
      {/* Fil d'Ariane */}
      <div className="container-page">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Échantillons" },
          ]}
        />
      </div>

      {/* En-tête */}
      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Gratuit &amp; sans engagement</span>
          <h1 className="mt-4 font-display text-display-lg font-light">
            Échantillons Gratuits
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-muted)]">
            Recevez gratuitement des échantillons de nos pierres naturelles
            directement chez vous. Touchez la matière, comparez les finitions
            et choisissez en toute confiance pour votre projet.
          </p>
        </div>
      </section>

      {/* Formulaire */}
      <section className="py-section-mobile lg:py-section">
        <div className="container-page mx-auto max-w-2xl">
          <form onSubmit={handleSubmit}>
            <div className="card-base p-6 lg:p-10">
              {/* Erreur globale */}
              {erreurs.global && (
                <div className="mb-6 rounded-sm border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-400">
                  {erreurs.global}
                </div>
              )}

              {/* Sélection des pierres */}
              <div className="mb-8">
                <h2 className="mb-4 font-display text-display-sm font-light text-travertin-light">
                  Choisissez vos pierres
                </h2>
                <div className="grid gap-3 sm:grid-cols-3">
                  {PIERRES.map((pierre) => (
                    <label
                      key={pierre.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-sm border p-4 transition-all ${
                        formData.pierres.includes(pierre.id)
                          ? "border-travertin bg-travertin/10"
                          : "border-[var(--border)] hover:border-travertin/40"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.pierres.includes(pierre.id)}
                        onChange={() => togglePierre(pierre.id)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border-2 transition-all ${
                          formData.pierres.includes(pierre.id)
                            ? "border-travertin bg-travertin"
                            : "border-[var(--text-muted)]"
                        }`}
                      >
                        {formData.pierres.includes(pierre.id) && (
                          <svg className="h-3 w-3 text-stone-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </span>
                      <span className="text-sm text-[var(--text-main)]">{pierre.label}</span>
                    </label>
                  ))}
                </div>
                {erreurs.pierres && <p className={erreurClass}>{erreurs.pierres}</p>}
              </div>

              {/* Finition préférée */}
              <div className="mb-8">
                <label className={labelClass}>Finition préférée</label>
                <select
                  value={formData.finition}
                  onChange={(e) => updateField("finition", e.target.value)}
                  className={inputClass}
                >
                  {FINITIONS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Séparateur */}
              <div className="my-8 border-t border-[var(--border)]" />

              {/* Coordonnées */}
              <h2 className="mb-6 font-display text-display-sm font-light text-travertin-light">
                Vos coordonnées
              </h2>

              <div className="grid gap-6 sm:grid-cols-2">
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

                <div>
                  <label className={labelClass}>Téléphone *</label>
                  <input
                    type="tel"
                    placeholder="+216 XX XXX XXX"
                    value={formData.telephone}
                    onChange={(e) => updateField("telephone", e.target.value)}
                    className={inputClass}
                  />
                  {erreurs.telephone && <p className={erreurClass}>{erreurs.telephone}</p>}
                </div>
              </div>

              {/* Adresse complète */}
              <div className="mt-6">
                <label className={labelClass}>Adresse de livraison *</label>
                <textarea
                  rows={3}
                  placeholder="Adresse complète pour la livraison des échantillons"
                  value={formData.adresse}
                  onChange={(e) => updateField("adresse", e.target.value)}
                  className={inputClass + " resize-y"}
                />
                {erreurs.adresse && <p className={erreurClass}>{erreurs.adresse}</p>}
              </div>

              {/* Bouton de soumission */}
              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <button
                  type="submit"
                  disabled={envoiEnCours}
                  className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {envoiEnCours ? "Envoi en cours..." : "Commander mes échantillons gratuits"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
