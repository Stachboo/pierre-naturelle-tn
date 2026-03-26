/* ============================================
   API Route — Demande d'échantillons gratuits
   Envoi d'email via Resend avec fallback console
   ============================================ */

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    /* Validation minimale côté serveur */
    const { nom, email, telephone, adresse, pierres } = body;
    if (!nom || !email || !telephone || !adresse) {
      return NextResponse.json(
        { success: false, message: "Champs obligatoires manquants." },
        { status: 400 }
      );
    }

    if (!pierres || pierres.length === 0) {
      return NextResponse.json(
        { success: false, message: "Veuillez sélectionner au moins une pierre." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Format d'email invalide." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      const { Resend } = await import("resend");
      const resend = new Resend(apiKey);

      await resend.emails.send({
        from: "Échantillons <noreply@pierre-naturelle-tn.com>",
        to: "contact@pierre-naturelle-tn.com",
        subject: `Demande d'échantillons — ${nom}`,
        html: `
          <h2>Demande d'échantillons gratuits</h2>
          <p><strong>Nom :</strong> ${body.nom}</p>
          <p><strong>Email :</strong> ${body.email}</p>
          <p><strong>Téléphone :</strong> ${body.telephone}</p>
          <p><strong>Adresse :</strong> ${body.adresse}</p>
          <hr />
          <p><strong>Pierres demandées :</strong> ${body.pierres?.join(", ")}</p>
          <p><strong>Finition préférée :</strong> ${body.finition || "—"}</p>
        `,
      });
    } else {
      console.log("📋 [DEV] Demande d'échantillons reçue :", JSON.stringify(body, null, 2));
    }

    return NextResponse.json({
      success: true,
      message: "Votre demande d'échantillons a été envoyée. Expédition sous 48h.",
    });
  } catch (error) {
    console.error("Erreur lors de l'envoi de la demande d'échantillons :", error);
    return NextResponse.json(
      { success: false, message: "Erreur serveur. Veuillez réessayer plus tard." },
      { status: 500 }
    );
  }
}
