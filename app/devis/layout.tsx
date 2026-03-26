/* ============================================
   Layout Devis — Métadonnées SEO
   Page de demande de devis gratuit
   ============================================ */

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Demander un Devis — Pierre Naturelle Tunisienne",
  description:
    "Demandez un devis gratuit pour votre projet en pierre naturelle tunisienne. Travertin Kadhel, Marbre de Thala, Gris Foussana. Réponse sous 24h.",
};

export default function DevisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
