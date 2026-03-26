/* ============================================
   API Route — Formulaire de contact
   Envoi d'email via Resend avec fallback console
   ============================================ */

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    /* Validation minimale côté serveur */
    const { nom, email, sujet, message } = body;
    if (!nom || !email || !sujet || !message) {
      return NextResponse.json(
        { success: false, message: "Champs obligatoires manquants." },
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
        from: "Contact <noreply@pierre-naturelle-tn.com>",
        to: "contact@pierre-naturelle-tn.com",
        subject: `Contact — ${sujet}`,
        replyTo: email,
        html: `
          <h2>Nouveau message de contact</h2>
          <p><strong>Nom :</strong> ${body.nom}</p>
          <p><strong>Email :</strong> ${body.email}</p>
          <p><strong>Sujet :</strong> ${body.sujet}</p>
          <hr />
          <p>${body.message}</p>
        `,
      });
    } else {
      console.log("📋 [DEV] Message de contact reçu :", JSON.stringify(body, null, 2));
    }

    return NextResponse.json({
      success: true,
      message: "Votre message a été envoyé. Nous vous répondrons dans les meilleurs délais.",
    });
  } catch (error) {
    console.error("Erreur lors de l'envoi du message de contact :", error);
    return NextResponse.json(
      { success: false, message: "Erreur serveur. Veuillez réessayer plus tard." },
      { status: 500 }
    );
  }
}
