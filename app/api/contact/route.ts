import { NextRequest, NextResponse } from "next/server";
import { saveMessage } from "@/lib/db";
import { notifyNewMessage } from "@/lib/mail";

export const runtime = "nodejs";

// Tiny in-memory rate limiter (single-instance app): 5 submissions / hour / IP.
const hits = new Map<string, number[]>();
function rateLimited(request: NextRequest): boolean {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field. Pretend success, store nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100)
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(email) || email.length > 254)
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (subject.length > 150)
    return NextResponse.json({ error: "Subject is too long." }, { status: 400 });
  if (message.length < 10 || message.length > 5000)
    return NextResponse.json(
      { error: "Please write a message of at least 10 characters." },
      { status: 400 }
    );

  if (rateLimited(request))
    return NextResponse.json(
      { error: "Too many messages — please try again later." },
      { status: 429 }
    );

  const input = { name, email, subject: subject || null, message };

  try {
    await saveMessage(input);
  } catch (err) {
    console.error("Failed to store contact message:", err);
    return NextResponse.json(
      { error: "Could not send your message right now. Please try again later." },
      { status: 500 }
    );
  }

  // Email is best-effort: the message is already saved in the database.
  try {
    await notifyNewMessage(input);
  } catch (err) {
    console.error("Failed to send notification email:", err);
  }

  return NextResponse.json({ ok: true });
}
