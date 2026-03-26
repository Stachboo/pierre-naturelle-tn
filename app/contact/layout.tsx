/* ============================================
   Layout Contact — Métadonnées SEO
   Page de contact et formulaire
   ============================================ */

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contactez-nous",
  description:
    "Contactez Pierre Naturelle Tunisienne pour vos projets en travertin, marbre et pierre naturelle. Devis gratuit, accompagnement personnalisé.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
