import nodemailer from "nodemailer";

/**
 * Sends a notification email if SMTP is configured.
 * If SMTP_* / CONTACT_TO_EMAIL are not set, this is a no-op — the message is
 * already stored in the database, so nothing is lost.
 */
export async function notifyNewMessage(input: {
  name: string;
  email: string;
  subject: string | null;
  message: string;
}): Promise<void> {
  const { SMTP_HOST, CONTACT_TO_EMAIL } = process.env;
  if (!SMTP_HOST || !CONTACT_TO_EMAIL) return;

  const port = Number(process.env.SMTP_PORT ?? 587);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
  });

  await transport.sendMail({
    from: process.env.SMTP_FROM ?? CONTACT_TO_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: input.email,
    subject: `Portfolio contact: ${input.subject || "New message"} — from ${input.name}`,
    text: [
      `Name:    ${input.name}`,
      `Email:   ${input.email}`,
      `Subject: ${input.subject ?? "-"}`,
      "",
      input.message,
    ].join("\n"),
  });
}
