import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import { logger } from "../lib/logger";

const router: IRouter = Router();

let transporter: Transporter | null = null;

async function getTransporter(): Promise<Transporter> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpHost && smtpPort && smtpUser && smtpPass) {
    return nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort, 10),
      secure: parseInt(smtpPort, 10) === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });
  }

  const testAccount = await nodemailer.createTestAccount();
  logger.info(
    { previewUrl: "https://ethereal.email" },
    "Using Ethereal test account for email"
  );
  return nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: { user: testAccount.user, pass: testAccount.pass },
  });
}

router.post("/contact", async (req, res): Promise<void> => {
  const { name, email, phone, diplomaTarget, message } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    res.status(400).json({ error: "Le nom est obligatoire" });
    return;
  }

  if (!email || typeof email !== "string" || !email.trim()) {
    res.status(400).json({ error: "L'email est obligatoire" });
    return;
  }

  if (!message || typeof message !== "string" || !message.trim()) {
    res.status(400).json({ error: "Le message est obligatoire" });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({ error: "L'email n'est pas valide" });
    return;
  }

  try {
    if (!transporter) {
      transporter = await getTransporter();
    }

    const info = await transporter.sendMail({
      from: `"RédactionVAE Contact" <contact@redactionvae.fr>`,
      to: "redaction@redacteurmemoire.com",
      replyTo: email,
      subject: `Nouvelle demande de devis - ${name}`,
      html: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'DM Sans', sans-serif; color: #1D1E20; }
    .container { max-width: 600px; margin: 0 auto; padding: 24px; }
    h2 { color: #673DE6; font-size: 24px; margin-bottom: 20px; }
    .field { margin-bottom: 16px; }
    .label { font-weight: 600; color: #6D7081; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
    .value { font-size: 16px; margin-top: 4px; }
    .message-box { background: #FAFBFF; border-left: 3px solid #673DE6; padding: 16px; border-radius: 0 8px 8px 0; }
    .footer { margin-top: 24px; padding-top: 16px; border-top: 1px solid #eee; font-size: 12px; color: #6D7081; }
  </style>
</head>
<body>
  <div class="container">
    <h2>Nouvelle demande de devis VAE</h2>
    <div class="field">
      <div class="label">Nom</div>
      <div class="value">${name}</div>
    </div>
    <div class="field">
      <div class="label">Email</div>
      <div class="value">${email}</div>
    </div>
    <div class="field">
      <div class="label">Téléphone</div>
      <div class="value">${phone || "Non renseigné"}</div>
    </div>
    <div class="field">
      <div class="label">Diplôme visé</div>
      <div class="value">${diplomaTarget || "Non renseigné"}</div>
    </div>
    <div class="field">
      <div class="label">Message</div>
      <div class="message-box">${message.replace(/\n/g, "<br>")}</div>
    </div>
    <div class="footer">
      <p>Envoyé depuis <strong>RédactionVAE</strong> &mdash; ${new Date().toLocaleString("fr-FR")}</p>
    </div>
  </div>
</body>
</html>`,
      text: `Nouvelle demande de devis VAE\n\nNom: ${name}\nEmail: ${email}\nTéléphone: ${phone || "Non renseigné"}\nDiplôme visé: ${diplomaTarget || "Non renseigné"}\n\nMessage:\n${message}\n\nEnvoyé depuis RédactionVAE`,
    });

    req.log.info(
      { messageId: info.messageId, etherealUrl: nodemailer.getTestMessageUrl?.(info) },
      "Contact email sent"
    );

    res.status(200).json({
      success: true,
      message: "Votre demande a bien été envoyée. Nous vous recontacterons sous 24h.",
    });
  } catch (err) {
    req.log.error({ err }, "Failed to send contact email");
    res.status(500).json({
      error: "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement.",
    });
  }
});

export default router;
