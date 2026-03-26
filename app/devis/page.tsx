/* ============================================
   Page Devis — Formulaire multi-étapes
   Wizard 4 étapes avec barre de progression
   ============================================ */

"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";

/* ---------- Types ---------- */

interface DevisFormData {
  /* Étape 1 — Projet */
  typeProjet: string;
  /* Étape 2 — Produits */
  produits: string[];
  finition: string;
  surface: string;
  /* Étape 3 — Livraison */
  pays: string;
  dateLivraison: string;
  message: string;
  /* Étape 4 — Coordonnées */
  nom: string;
  email: string;
  telephone: string;
  entreprise: string;
  whatsapp: boolean;
}

/* ---------- Constantes ---------- */

const ETAPES = [
  { numero: 1, label: "Votre Projet" },
  { numero: 2, label: "Vos Produits" },
  { numero: 3, label: "Livraison" },
  { numero: 4, label: "Vos Coordonnées" },
];

const TYPES_PROJET = [
  "Villa privée",
  "Hôtel / Resort",
  "Espace commercial",
  "Autre",
];

const PRODUITS_DISPONIBLES = [
  "Travertin Kadhel",
  "Marbre de Thala",
  "Gris Foussana",
];

const FINITIONS = [
  { value: "", label: "— Choisir une finition —" },
  { value: "poli", label: "Poli" },
  { value: "adouci", label: "Adouci" },
  { value: "brosse", label: "Brossé" },
  { value: "flamme", label: "Flammé" },
  { value: "sable", label: "Sablé" },
  { value: "vieilli", label: "Vieilli" },
];

const PAYS = [
  { value: "", label: "— Choisir un pays —" },
  { value: "tunisie", label: "Tunisie" },
  { value: "france", label: "France" },
  { value: "allemagne", label: "Allemagne" },
  { value: "italie", label: "Italie" },
  { value: "belgique", label: "Belgique" },
  { value: "suisse", label: "Suisse" },
  { value: "arabie-saoudite", label: "Arabie Saoudite" },
  { value: "eau", label: "Émirats Arabes Unis" },
  { value: "qatar", label: "Qatar" },
  { value: "autre", label: "Autre" },
];

/* ---------- État initial ---------- */

const INITIAL_DATA: DevisFormData = {
  typeProjet: "",
  produits: [],
  finition: "",
  surface: "",
  pays: "",
  dateLivraison: "",
  message: "",
  nom: "",
  email: "",
  telephone: "",
  entreprise: "",
  whatsapp: false,
};

/* ---------- Composant principal ---------- */

export default function DevisPage() {
  const [etape, setEtape] = useState(1);
  const [formData, setFormData] = useState<DevisFormData>(INITIAL_DATA);
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [succes, setSucces] = useState(false);

  /* ---- Mise à jour des champs ---- */

  function updateField(champ: keyof DevisFormData, valeur: string | boolean) {
    setFormData((prev) => ({ ...prev, [champ]: valeur }));
    /* Effacer l'erreur du champ modifié */
    if (erreurs[champ]) {
      setErreurs((prev) => {
        const copie = { ...prev };
        delete copie[champ];
        return copie;
      });
    }
  }

  function toggleProduit(produit: string) {
    setFormData((prev) => ({
      ...prev,
      produits: prev.produits.includes(produit)
        ? prev.produits.filter((p) => p !== produit)
        : [...prev.produits, produit],
    }));
    if (erreurs.produits) {
      setErreurs((prev) => {
        const copie = { ...prev };
        delete copie.produits;
        return copie;
      });
    }
  }

  /* ---- Validation par étape ---- */

  function validerEtape(): boolean {
    const nouvellesErreurs: Record<string, string> = {};

    if (etape === 1) {
      if (!formData.typeProjet) {
        nouvellesErreurs.typeProjet = "Veuillez sélectionner un type de projet.";
      }
    }

    if (etape === 2) {
      if (formData.produits.length === 0) {
        nouvellesErreurs.produits = "Veuillez sélectionner au moins un produit.";
      }
    }

    if (etape === 3) {
      if (!formData.pays) {
        nouvellesErreurs.pays = "Veuillez sélectionner un pays.";
      }
    }

    if (etape === 4) {
      if (!formData.nom.trim()) {
        nouvellesErreurs.nom = "Le nom est obligatoire.";
      }
      if (!formData.email.trim()) {
        nouvellesErreurs.email = "L'email est obligatoire.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        nouvellesErreurs.email = "Format d'email invalide.";
      }
      if (!formData.telephone.trim()) {
        nouvellesErreurs.telephone = "Le téléphone est obligatoire.";
      }
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  /* ---- Navigation ---- */

  function etapeSuivante() {
    if (validerEtape()) {
      setEtape((prev) => Math.min(prev + 1, 4));
    }
  }

  function etapePrecedente() {
    setEtape((prev) => Math.max(prev - 1, 1));
  }

  /* ---- Soumission ---- */

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validerEtape()) return;

    setEnvoiEnCours(true);
    try {
      const response = await fetch("/api/devis", {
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

  /* ---- Styles réutilisables ---- */

  const inputClass =
    "w-full rounded-sm border border-[var(--border)] bg-[var(--stone-mid)] px-4 py-3 font-body text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] outline-none transition-colors focus:border-travertin/60";

  const labelClass = "block mb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]";

  const erreurClass = "mt-1 text-xs text-red-400";

  /* ---- Rendu état de succès ---- */

  if (succes) {
    return (
      <>
        <div className="container-page">
          <Breadcrumb
            items={[
              { label: "Accueil", href: "/" },
              { label: "Demander un Devis" },
            ]}
          />
        </div>
        <section className="py-section-mobile lg:py-section">
          <div className="container-page">
            <div className="card-base mx-auto max-w-xl p-8 text-center lg:p-12">
              {/* Icône de confirmation */}
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-travertin/30 bg-travertin/10">
                <svg
                  className="h-8 w-8 text-travertin"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="font-display text-display-md font-light text-travertin-light">
                Demande envoyée
              </h1>
              <p className="mt-4 text-sm text-[var(--text-muted)]">
                Merci pour votre demande de devis. Notre équipe vous contactera
                dans les 24 heures avec une proposition détaillée.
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
            { label: "Demander un Devis" },
          ]}
        />
      </div>

      <section className="section-border py-section-mobile lg:py-section">
        <div className="container-page">
          <span className="label-mono">Devis gratuit</span>
          <h1 className="mt-4 font-display text-display-lg font-light">
            Demander un Devis
          </h1>
          <p className="mt-4 max-w-xl text-base text-[var(--text-muted)]">
            Remplissez ce formulaire en quelques étapes. Notre équipe vous
            répondra sous 24 heures.
          </p>
        </div>
      </section>

      <section className="py-section-mobile lg:py-section">
        <div className="container-page mx-auto max-w-3xl">
          {/* ===== Barre de progression ===== */}
          <div className="mb-12">
            <div className="flex items-center justify-between">
              {ETAPES.map((step) => (
                <div key={step.numero} className="flex flex-1 flex-col items-center">
                  {/* Cercle numéroté */}
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-medium transition-all ${
                      etape === step.numero
                        ? "border-travertin bg-travertin text-stone-dark"
                        : etape > step.numero
                          ? "border-travertin bg-travertin/20 text-travertin"
                          : "border-[var(--border)] text-[var(--text-muted)]"
                    }`}
                  >
                    {etape > step.numero ? (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step.numero
                    )}
                  </div>
                  {/* Label */}
                  <span
                    className={`mt-2 text-center font-mono text-[10px] uppercase tracking-[0.12em] ${
                      etape >= step.numero ? "text-travertin-light" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Ligne de progression */}
            <div className="relative mt-[-29px] flex px-[5%]">
              <div className="mx-auto flex w-[75%]">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-[2px] flex-1">
                    <div
                      className={`h-full transition-all duration-500 ${
                        etape > i ? "bg-travertin" : "bg-[var(--border)]"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== Formulaire ===== */}
          <form onSubmit={handleSubmit}>
            <div className="card-base p-6 lg:p-10">
              {/* Erreur globale */}
              {erreurs.global && (
                <div className="mb-6 rounded-sm border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-400">
                  {erreurs.global}
                </div>
              )}

              {/* ===== Étape 1 : Votre Projet ===== */}
              {etape === 1 && (
                <div>
                  <h2 className="mb-6 font-display text-display-sm font-light text-travertin-light">
                    Quel est votre projet ?
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {TYPES_PROJET.map((type) => (
                      <label
                        key={type}
                        className={`flex cursor-pointer items-center gap-3 rounded-sm border p-4 transition-all ${
                          formData.typeProjet === type
                            ? "border-travertin bg-travertin/10"
                            : "border-[var(--border)] hover:border-travertin/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="typeProjet"
                          value={type}
                          checked={formData.typeProjet === type}
                          onChange={() => updateField("typeProjet", type)}
                          className="sr-only"
                        />
                        {/* Indicateur radio personnalisé */}
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                            formData.typeProjet === type
                              ? "border-travertin"
                              : "border-[var(--text-muted)]"
                          }`}
                        >
                          {formData.typeProjet === type && (
                            <span className="h-2.5 w-2.5 rounded-full bg-travertin" />
                          )}
                        </span>
                        <span className="text-sm text-[var(--text-main)]">{type}</span>
                      </label>
                    ))}
                  </div>
                  {erreurs.typeProjet && <p className={erreurClass}>{erreurs.typeProjet}</p>}
                </div>
              )}

              {/* ===== Étape 2 : Vos Produits ===== */}
              {etape === 2 && (
                <div>
                  <h2 className="mb-6 font-display text-display-sm font-light text-travertin-light">
                    Quels produits vous intéressent ?
                  </h2>

                  {/* Sélection des pierres */}
                  <div className="mb-6 grid gap-3 sm:grid-cols-3">
                    {PRODUITS_DISPONIBLES.map((produit) => (
                      <label
                        key={produit}
                        className={`flex cursor-pointer items-center gap-3 rounded-sm border p-4 transition-all ${
                          formData.produits.includes(produit)
                            ? "border-travertin bg-travertin/10"
                            : "border-[var(--border)] hover:border-travertin/40"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={formData.produits.includes(produit)}
                          onChange={() => toggleProduit(produit)}
                          className="sr-only"
                        />
                        {/* Indicateur checkbox personnalisé */}
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border-2 transition-all ${
                            formData.produits.includes(produit)
                              ? "border-travertin bg-travertin"
                              : "border-[var(--text-muted)]"
                          }`}
                        >
                          {formData.produits.includes(produit) && (
                            <svg className="h-3 w-3 text-stone-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </span>
                        <span className="text-sm text-[var(--text-main)]">{produit}</span>
                      </label>
                    ))}
                  </div>
                  {erreurs.produits && <p className={erreurClass}>{erreurs.produits}</p>}

                  {/* Finition */}
                  <div className="mb-6">
                    <label className={labelClass}>Finition souhaitée</label>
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

                  {/* Surface */}
                  <div>
                    <label className={labelClass}>Surface estimée (m²)</label>
                    <input
                      type="number"
                      min="1"
                      placeholder="Ex : 120"
                      value={formData.surface}
                      onChange={(e) => updateField("surface", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {/* ===== Étape 3 : Livraison ===== */}
              {etape === 3 && (
                <div>
                  <h2 className="mb-6 font-display text-display-sm font-light text-travertin-light">
                    Détails de livraison
                  </h2>

                  {/* Pays */}
                  <div className="mb-6">
                    <label className={labelClass}>Pays de livraison *</label>
                    <select
                      value={formData.pays}
                      onChange={(e) => updateField("pays", e.target.value)}
                      className={inputClass}
                    >
                      {PAYS.map((p) => (
                        <option key={p.value} value={p.value}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                    {erreurs.pays && <p className={erreurClass}>{erreurs.pays}</p>}
                  </div>

                  {/* Date souhaitée */}
                  <div className="mb-6">
                    <label className={labelClass}>Date de livraison souhaitée</label>
                    <input
                      type="date"
                      value={formData.dateLivraison}
                      onChange={(e) => updateField("dateLivraison", e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className={labelClass}>Message complémentaire (optionnel)</label>
                    <textarea
                      rows={4}
                      placeholder="Précisions sur votre projet, contraintes techniques, etc."
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      className={inputClass + " resize-y"}
                    />
                  </div>
                </div>
              )}

              {/* ===== Étape 4 : Coordonnées ===== */}
              {etape === 4 && (
                <div>
                  <h2 className="mb-6 font-display text-display-sm font-light text-travertin-light">
                    Vos coordonnées
                  </h2>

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

                    {/* Téléphone */}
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

                    {/* Entreprise */}
                    <div>
                      <label className={labelClass}>Entreprise (optionnel)</label>
                      <input
                        type="text"
                        placeholder="Nom de votre entreprise"
                        value={formData.entreprise}
                        onChange={(e) => updateField("entreprise", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <label className="mt-6 flex cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={formData.whatsapp}
                      onChange={(e) => updateField("whatsapp", e.target.checked)}
                      className="sr-only"
                    />
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border-2 transition-all ${
                        formData.whatsapp
                          ? "border-travertin bg-travertin"
                          : "border-[var(--text-muted)]"
                      }`}
                    >
                      {formData.whatsapp && (
                        <svg className="h-3 w-3 text-stone-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </span>
                    <span className="text-sm text-[var(--text-main)]">
                      Je préfère être contacté par WhatsApp
                    </span>
                  </label>
                </div>
              )}

              {/* ===== Boutons de navigation ===== */}
              <div className="mt-8 flex items-center justify-between border-t border-[var(--border)] pt-6">
                {etape > 1 ? (
                  <button
                    type="button"
                    onClick={etapePrecedente}
                    className="btn-secondary"
                  >
                    Précédent
                  </button>
                ) : (
                  <div />
                )}

                {etape < 4 ? (
                  <button
                    type="button"
                    onClick={etapeSuivante}
                    className="btn-primary"
                  >
                    Suivant
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={envoiEnCours}
                    className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {envoiEnCours ? "Envoi en cours..." : "Envoyer ma demande"}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
