import nodemailer from "nodemailer";
import type { Registration } from "@/db/schema";
import { SITE } from "@/lib/config";
import { getSession } from "@/lib/sessions";

export type NotificationResult = {
  emailStatus: "sent" | "error" | "not_configured";
  whatsappStatus: "sent" | "error" | "not_configured";
};

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };
    return entities[character];
  });
}

function notificationMessage(registration: Registration) {
  const session = getSession(registration.sessionId);
  return [
    `Nueva inscripción ARK//PY · ${registration.code}`,
    `Deportista: ${registration.fullName}`,
    `Edad: ${registration.age} años`,
    `Jornada: ${session.name} (${session.dateLabel})`,
    `Horario: ${SITE.schedule}`,
    `Tutor: ${registration.guardianName} · ${registration.guardianPhone}`,
    `Contacto: ${registration.phone}`,
  ].join("\n");
}

async function sendEmail(registration: Registration) {
  const host = process.env.SMTP_HOST;
  const recipient = process.env.COACH_NOTIFICATION_EMAIL;
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  if (!host || !recipient || !from) return "not_configured" as const;

  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: user && pass ? { user, pass } : undefined,
  });
  const session = getSession(registration.sessionId);

  await transporter.sendMail({
    from,
    to: recipient,
    subject: `Nueva inscripción ${registration.code} · ${registration.fullName}`,
    text: notificationMessage(registration),
    html: `
      <div style="font-family:Arial,sans-serif;background:#080b0c;padding:32px;color:#eef2ed">
        <div style="max-width:560px;margin:auto;border:1px solid #263032;padding:28px">
          <p style="color:#c8ff38;font-size:12px;letter-spacing:2px">ARK//PY · NUEVA INSCRIPCIÓN</p>
          <h1 style="font-size:26px;margin:12px 0">${escapeHtml(registration.fullName)}</h1>
          <p style="color:#a7b2b2">Código: <strong style="color:#fff">${registration.code}</strong></p>
          <table style="width:100%;border-collapse:collapse;margin-top:24px;font-size:14px">
            <tr><td style="padding:10px 0;color:#8e9b9b">Edad</td><td style="padding:10px 0;text-align:right">${registration.age} años</td></tr>
            <tr><td style="padding:10px 0;color:#8e9b9b">Jornada</td><td style="padding:10px 0;text-align:right">${escapeHtml(session.name)} · ${escapeHtml(session.dateLabel)}</td></tr>
            <tr><td style="padding:10px 0;color:#8e9b9b">Horario</td><td style="padding:10px 0;text-align:right">${SITE.schedule}</td></tr>
            <tr><td style="padding:10px 0;color:#8e9b9b">Tutor</td><td style="padding:10px 0;text-align:right">${escapeHtml(registration.guardianName)}</td></tr>
            <tr><td style="padding:10px 0;color:#8e9b9b">Teléfono del tutor</td><td style="padding:10px 0;text-align:right">${escapeHtml(registration.guardianPhone)}</td></tr>
          </table>
          <p style="margin-top:24px;color:#c8ff38;font-size:12px">Ingresá al panel privado para ver la agenda y confirmar el cupo.</p>
        </div>
      </div>`,
  });
  return "sent" as const;
}

async function sendWhatsApp(registration: Registration) {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!accessToken || !phoneNumberId) return "not_configured" as const;

  const recipient = (process.env.COACH_PHONE || SITE.phone).replace(/\D/g, "");
  const version = process.env.WHATSAPP_API_VERSION || "v21.0";
  const response = await fetch(`https://graph.facebook.com/${version}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: recipient,
      type: "text",
      text: { body: notificationMessage(registration) },
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    console.error("WhatsApp notification failed", response.status, await response.text());
    throw new Error("WhatsApp notification failed");
  }
  return "sent" as const;
}

export async function sendCoachNotifications(registration: Registration): Promise<NotificationResult> {
  const [email, whatsapp] = await Promise.allSettled([
    sendEmail(registration),
    sendWhatsApp(registration),
  ]);

  if (email.status === "rejected") console.error("Email notification failed", email.reason);
  if (whatsapp.status === "rejected") console.error("WhatsApp notification failed", whatsapp.reason);

  return {
    emailStatus: email.status === "fulfilled" ? email.value : "error",
    whatsappStatus: whatsapp.status === "fulfilled" ? whatsapp.value : "error",
  };
}

export function notificationConfiguration() {
  return {
    email: Boolean(
      process.env.SMTP_HOST &&
        process.env.COACH_NOTIFICATION_EMAIL &&
        (process.env.SMTP_FROM || process.env.SMTP_USER),
    ),
    whatsapp: Boolean(process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID),
  };
}
