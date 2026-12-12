import nodemailer from "nodemailer";
import { CONTACT_EMAIL } from "../../lib/site";

/**
 * MesaLibre pilot interest form → email to contacto@munop.cl.
 * Transport: SMTP if SMTP_HOST is set, else Resend if RESEND_API_KEY is set,
 * else (dev only) the email is printed to the terminal.
 * Setup and Vercel steps: docs/mesalibre-interest-form.md
 */

const LIMITS = { restaurant: 120, name: 120, phone: 40, email: 160, message: 2000 } as const;
type Field = keyof typeof LIMITS;
const MIN_FILL_MS = 3000;

type Mail = { from: string; to: string; replyTo: string; subject: string; text: string };

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

/** Sends the mail. Returns false when no transport is configured. */
async function sendMail(mail: Mail): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, RESEND_API_KEY } = process.env;

  if (SMTP_HOST) {
    const port = Number(SMTP_PORT ?? 465);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465, // 465 = TLS; 587 = STARTTLS
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail(mail);
    return true;
  }

  if (RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: mail.from,
        to: [mail.to],
        reply_to: mail.replyTo,
        subject: mail.subject,
        text: mail.text,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return true;
  }

  return false;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Bots: honeypot filled in, or form sent too fast. Pretend success.
  const startedAt = Number(body.startedAt);
  if (body.website || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return Response.json({ ok: true });
  }

  const data = Object.fromEntries(
    (Object.keys(LIMITS) as Field[]).map((k) => [k, clean(body[k], LIMITS[k])]),
  ) as Record<Field, string>;

  if (!data.restaurant || !data.name || !data.phone || !/^\S+@\S+\.\S+$/.test(data.email)) {
    return Response.json({ ok: false, error: "missing" }, { status: 400 });
  }

  const text = [
    "Nuevo interés en el piloto MesaLibre",
    "",
    `Restaurante: ${data.restaurant}`,
    `Contacto:    ${data.name}`,
    `Teléfono:    ${data.phone}`,
    `Email:       ${data.email}`,
    "",
    "Comentarios:",
    data.message || "(sin comentarios)",
  ].join("\n");

  const mail: Mail = {
    // contacto@ is an alias: with SMTP the login mailbox must be allowed to "send as" it.
    from: process.env.MAIL_FROM ?? `MesaLibre <${CONTACT_EMAIL}>`,
    to: process.env.MAIL_TO ?? CONTACT_EMAIL,
    replyTo: data.email,
    subject: `MesaLibre - Interés en piloto: ${data.restaurant}`,
    text, // plain text only: nothing the user types is rendered as HTML
  };

  try {
    if (await sendMail(mail)) return Response.json({ ok: true });
  } catch (err) {
    console.error("[mesalibre-interest] send failed", err);
    return Response.json({ ok: false, error: "send" }, { status: 502 });
  }

  if (process.env.NODE_ENV !== "production") {
    console.log("[mesalibre-interest] (dev, no mail transport)\n" + text);
    return Response.json({ ok: true });
  }
  console.error("[mesalibre-interest] no mail transport configured");
  return Response.json({ ok: false, error: "unavailable" }, { status: 503 });
}
