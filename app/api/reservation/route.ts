import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, phone, date, time, guests, message } = body;

  if (!name || !email || !date || !time || !guests) {
    return NextResponse.json(
      { error: "Champs obligatoires manquants." },
      { status: 400 }
    );
  }

  try {
    await resend.emails.send({
      from: "Brûlerie Noire <onboarding@resend.dev>",
      to: process.env.RESERVATION_EMAIL!,
      replyTo: email,
      subject: `Nouvelle réservation — ${name} le ${date} à ${time}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #0a0705; color: #f5f0e8; padding: 40px; border-radius: 8px;">
          <h1 style="color: #c8922a; font-size: 24px; margin-bottom: 8px;">Brûlerie Noire</h1>
          <p style="color: #9e8e7a; margin-top: 0; margin-bottom: 32px; font-size: 14px;">Nouvelle demande de réservation</p>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #9e8e7a; width: 40%; font-size: 14px;">Nom</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #f5f0e8; font-size: 14px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #9e8e7a; font-size: 14px;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #f5f0e8; font-size: 14px;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #9e8e7a; font-size: 14px;">Téléphone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #f5f0e8; font-size: 14px;">${phone || "—"}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #9e8e7a; font-size: 14px;">Date</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #c8922a; font-size: 14px; font-weight: bold;">${date}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #9e8e7a; font-size: 14px;">Heure</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #c8922a; font-size: 14px; font-weight: bold;">${time}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #9e8e7a; font-size: 14px;">Nombre de personnes</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a1f14; color: #f5f0e8; font-size: 14px;">${guests}</td>
            </tr>
            ${message ? `
            <tr>
              <td style="padding: 10px 0; color: #9e8e7a; font-size: 14px; vertical-align: top;">Message</td>
              <td style="padding: 10px 0; color: #f5f0e8; font-size: 14px;">${message}</td>
            </tr>` : ""}
          </table>

          <p style="margin-top: 32px; color: #9e8e7a; font-size: 12px;">
            Répondre à ce mail contactera directement ${email}
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[Resend]", err);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi." },
      { status: 500 }
    );
  }
}
