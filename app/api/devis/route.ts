/* ============================================
   API Route — Demande de devis
   Envoi d'email via Resend avec fallback console
   ============================================ */

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    /* Validation minimale côté serveur */
    const { nom, email, telephone } = body;
    if (!nom || !email || !telephone) {
      return NextResponse.json(
        { success: false, message: "Champs obligatoires manquants." },
        { status: 400 }
      );
    }

    /* Vérification basique du format email */
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Format d'email invalide." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      /* Envoi via Resend en production */
      const { Resend } = await import("resend");
      const resend = new Resend(apiKey);

      await resend.emails.send({
        from: "Devis <noreply@pierre-naturelle-tn.com>",
        to: "contact@pierre-naturelle-tn.com",
        subject: `Nouvelle demande de devis — ${nom}`,
        html: `
          <h2>Nouvelle demande de devis</h2>
          <p><strong>Nom :</strong> ${body.nom}</p>
          <p><strong>Email :</strong> ${body.email}</p>
          <p><strong>Téléphone :</strong> ${body.telephone}</p>
          <p><strong>Entreprise :</strong> ${body.entreprise || "—"}</p>
          <p><strong>WhatsApp :</strong> ${body.whatsapp ? "Oui" : "Non"}</p>
          <hr />
          <p><strong>Type de projet :</strong> ${body.typeProjet}</p>
          <p><strong>Produits :</strong> ${body.produits?.join(", ") || "—"}</p>
          <p><strong>Finition :</strong> ${body.finition || "—"}</p>
          <p><strong>Surface :</strong> ${body.surface ? body.surface + " m²" : "—"}</p>
          <hr />
          <p><strong>Pays de livraison :</strong> ${body.pays || "—"}</p>
          <p><strong>Date souhaitée :</strong> ${body.dateLivraison || "—"}</p>
          <p><strong>Message :</strong> ${body.message || "—"}</p>
        `,
      });
    } else {
      /* Fallback développement — log en console */
      console.log("📋 [DEV] Demande de devis reçue :", JSON.stringify(body, null, 2));
    }

    return NextResponse.json({
      success: true,
      message: "Votre demande a été envoyée avec succès. Nous vous répondrons sous 24h.",
    });
  } catch (error) {
    console.error("Erreur lors de l'envoi du devis :", error);
    return NextResponse.json(
      { success: false, message: "Erreur serveur. Veuillez réessayer plus tard." },
      { status: 500 }
    );
  }
}
