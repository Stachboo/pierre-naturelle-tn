/* ============================================
   Layout Échantillons — Métadonnées SEO
   Page de commande d'échantillons gratuits
   ============================================ */

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commander des Échantillons Gratuits",
  description:
    "Recevez gratuitement des échantillons de pierre naturelle tunisienne : Travertin Kadhel, Marbre de Thala, Gris Foussana. Livraison offerte.",
};

export default function EchantillonsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
