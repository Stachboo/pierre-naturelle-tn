"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Liens de navigation principaux
const navigationLinks = [
  { label: "Nos Pierres", href: "/produits" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Guide", href: "/guide-pierre-naturelle" },
  { label: "À Propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Détection du défilement pour ajouter une ombre au header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Empêcher le défilement du body quand le menu mobile est ouvert
  useEffect(() => {
    if (menuOuvert) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOuvert]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-stone-dark border-b border-border transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-black/30" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="font-display italic text-travertin text-xl lg:text-2xl tracking-tight">
              Pierre Naturelle Tunisienne
            </span>
          </Link>

          {/* Navigation desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigationLinks.map((lien) => (
              <Link
                key={lien.href}
                href={lien.href}
                className="font-body text-sm text-marble-light hover:text-travertin transition-colors duration-200 tracking-wide"
              >
                {lien.label}
              </Link>
            ))}
          </nav>

          {/* Bouton CTA desktop */}
          <div className="hidden lg:block">
            <Link
              href="/devis"
              className="inline-flex items-center px-5 py-2.5 bg-travertin text-stone-dark font-body font-medium text-sm rounded hover:bg-travertin-light transition-colors duration-200 tracking-wide"
            >
              Demander un Devis
            </Link>
          </div>

          {/* Bouton hamburger mobile */}
          <button
            onClick={() => setMenuOuvert(!menuOuvert)}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center text-travertin"
            aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOuvert}
          >
            <div className="flex flex-col justify-center items-center gap-1.5">
              <span
                className={`block w-6 h-0.5 bg-travertin transition-all duration-300 ${
                  menuOuvert ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-travertin transition-all duration-300 ${
                  menuOuvert ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-travertin transition-all duration-300 ${
                  menuOuvert ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Overlay sombre derrière le panneau mobile */}
      {menuOuvert && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setMenuOuvert(false)}
          aria-hidden="true"
        />
      )}

      {/* Panneau de navigation mobile (slide-out depuis la droite) */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-stone-dark border-l border-border z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
          menuOuvert ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Bouton fermer dans le panneau */}
        <div className="flex justify-end p-4">
          <button
            onClick={() => setMenuOuvert(false)}
            className="w-10 h-10 flex items-center justify-center text-travertin"
            aria-label="Fermer le menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Liens de navigation mobile */}
        <nav className="flex flex-col px-6 gap-1">
          {navigationLinks.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              onClick={() => setMenuOuvert(false)}
              className="font-body text-base text-marble-light hover:text-travertin py-3 border-b border-border transition-colors duration-200"
            >
              {lien.label}
            </Link>
          ))}

          {/* Bouton CTA mobile */}
          <Link
            href="/devis"
            onClick={() => setMenuOuvert(false)}
            className="mt-6 inline-flex items-center justify-center px-5 py-3 bg-travertin text-stone-dark font-body font-medium text-sm rounded hover:bg-travertin-light transition-colors duration-200 tracking-wide"
          >
            Demander un Devis
          </Link>
        </nav>
      </div>
    </header>
  );
}
