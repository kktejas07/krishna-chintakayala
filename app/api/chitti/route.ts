import { NextRequest, NextResponse } from "next/server";
import { CHITTI_FACTS } from "@/lib/chitti-facts";

export const runtime = "nodejs";

// Chitti's brain. Without ANTHROPIC_API_KEY this returns 503 and the page uses its set answers.
const MODEL = process.env.CHITTI_MODEL || "claude-haiku-5-5";
const DAILY_CAP = Number(process.env.CHITTI_DAILY_CAP || 300); // protects the bill
const hits = new Map<string, number[]>();
let day = "";
let used = 0;

function limited(ip: string) {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) { day = today; used = 0; hits.clear(); }
  const recent = (hits.get(ip) ?? []).filter((t) => Date.now() - t < 3600_000);
  if (recent.length >= 20 || used >= DAILY_CAP) return true;
  hits.set(ip, [...recent, Date.now()]);
  used++;
  return false;
}

const obj = (properties: object, required: string[]) => ({ type: "object", properties, required });
const TOOLS = [
  { name: "show_section", description: "Scroll the page to a section.", input_schema: obj({ section: { type: "string", enum: ["story","america","boston","canada","gitex","map","pictures","achievements","linkedin","posts","companies","contact"] } }, ["section"]) },
  { name: "open_post", description: "Open one of the posts, by its number in the list.", input_schema: obj({ number: { type: "integer" } }, ["number"]) },
  { name: "highlight_companies", description: "Highlight one or more products by exact name.", input_schema: obj({ names: { type: "array", items: { type: "string" } } }, ["names"]) },
  { name: "draft_message", description: "Put a draft message to Krishna, in the visitor's voice, in the contact form. Only when the visitor wants to contact him.", input_schema: obj({ message: { type: "string" } }, ["message"]) },
];

export async function POST(request: NextRequest) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ error: "Not configured." }, { status: 503 });

  let body: { messages?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const messages = Array.isArray(body?.messages) ? body.messages.slice(-9) : [];
  const valid = messages.length > 0 && messages.every(
    (m, i) => m && m.role === (i % 2 ? "assistant" : "user") && typeof m.content === "string" && m.content.length > 0 && m.content.length <= 1500
  ) && messages.length % 2 === 1;
  if (!valid) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many questions. Try again later." }, { status: 429 });

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 2000,
        output_config: { effort: "low" },
        system: CHITTI_FACTS + "\n\nYour reply may be read aloud. Always include a short spoken answer, even when you also use a tool.",
        tools: TOOLS,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
    const data: { content: { type: string; text?: string; name?: string; input?: unknown }[] } = await res.json();
    return NextResponse.json({
      text: data.content.filter((b) => b.type === "text").map((b) => b.text).join(" ").trim(),
      actions: data.content.filter((b) => b.type === "tool_use").map((b) => ({ name: b.name, input: b.input })),
    });
  } catch (err) {
    console.error("Chitti failed:", err);
    return NextResponse.json({ error: "Chitti is unavailable right now." }, { status: 502 });
  }
}
