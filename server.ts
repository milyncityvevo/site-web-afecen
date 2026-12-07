import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DESTINATION_EMAIL = 'contact@afecen.com';

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

async function sendConsultationEmail(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
  sourcePage: string;
}): Promise<{ delivered: boolean; provider: string }> {
  const safeName = sanitizeHeader(payload.name);
  const safeEmail = sanitizeHeader(payload.email);
  const safeSubject = sanitizeHeader(payload.subject);
  const safeSource = sanitizeHeader(payload.sourcePage);
  const mailSubject = `[AFECEN Consultation] ${safeSubject} - ${safeName}`;

  const textBody = [
    'Nouvelle demande de consultation reçue depuis le site AFECEN',
    '-------------------------------------------------------------',
    `Nom complet : ${safeName}`,
    `Email professionnel : ${safeEmail}`,
    `Objet / Antenne : ${safeSubject}`,
    `Page source : ${safeSource}`,
    '',
    'Détails du projet / besoin :',
    payload.message.trim(),
    '',
    `Date : ${new Date().toISOString()}`,
  ].join('\n');

  // 1. Try Resend API if configured
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromAddress = process.env.SMTP_FROM?.trim() || 'AFECEN Site Web <onboarding@resend.dev>';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [DESTINATION_EMAIL],
        reply_to: safeEmail,
        subject: mailSubject,
        text: textBody,
      }),
    });

    if (!response.ok) {
      throw new Error('Email provider delivery failed');
    }

    return { delivered: true, provider: 'resend' };
  }

  // 2. Try SMTP via Nodemailer if configured
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    const smtpPort = Number(process.env.SMTP_PORT || '587');
    const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(smtpPort) ? smtpPort : 587,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM?.trim() || `"AFECEN Contact" <${smtpUser}>`,
      to: DESTINATION_EMAIL,
      replyTo: safeEmail,
      subject: mailSubject,
      text: textBody,
    });

    return { delivered: true, provider: 'smtp' };
  }

  return { delivered: false, provider: 'none' };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  // Consultation request notification endpoint
  app.post('/api/consultation', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ ok: false, error: 'Invalid request payload.' });
        return;
      }

      const name = typeof body.name === 'string' ? body.name.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
      const message = typeof body.message === 'string' ? body.message.trim() : '';
      const sourcePage = typeof body.sourcePage === 'string' ? body.sourcePage.trim() : '/';

      if (name.length < 2 || name.length > 150) {
        res.status(400).json({ ok: false, error: 'INVALID_NAME' });
        return;
      }

      if (!isValidEmail(email)) {
        res.status(400).json({ ok: false, error: 'INVALID_EMAIL' });
        return;
      }

      if (subject.length < 2 || subject.length > 120) {
        res.status(400).json({ ok: false, error: 'INVALID_SUBJECT' });
        return;
      }

      if (message.length < 10 || message.length > 4000) {
        res.status(400).json({ ok: false, error: 'INVALID_MESSAGE' });
        return;
      }

      const delivery = await sendConsultationEmail({
        name,
        email,
        subject,
        message,
        sourcePage,
      });

      res.status(200).json({
        ok: true,
        recipient: DESTINATION_EMAIL,
        delivered: delivery.delivered,
      });
    } catch {
      res.status(500).json({ ok: false, error: 'DELIVERY_ERROR' });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'mpa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AFECEN server listening on port ${PORT}`);
  });
}

startServer();
