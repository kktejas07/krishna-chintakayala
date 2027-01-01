import { NextRequest, NextResponse } from "next/server";
import { CHITTI_FACTS } from "@/lib/chitti-facts";
import { CHITTI_RULES } from "@/lib/chitti-rules";

export const runtime = "nodejs";

// Chitti's brain. BROCODE_API_KEY sends requests through BroCode (brocode.live), otherwise
// ANTHROPIC_API_KEY goes to Anthropic. Each key only ever goes to its own service.
// Without either, this returns 503 and the page uses its set answers.
const SEARCH = process.env.CHITTI_SEARCH !== "off"; // web search is billed per search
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
  const brocode = process.env.BROCODE_API_KEY;
  const key = brocode || process.env.ANTHROPIC_API_KEY;
  const api = brocode ? "https://api.brocode.live" : "https://api.anthropic.com";
  if (!key) return NextResponse.json({ error: "Not configured." }, { status: 503 });

  let body: { messages?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const messages = Array.isArray(body?.messages) ? body.messages.slice(-9) : [];
  const valid = messages.length > 0 && messages.every(
    (m, i) => m && m.role === (i % 2 ? "assistant" : "user") && typeof m.content === "string" && m.content.length > 0 && m.content.length <= (m.role === "user" ? 4000 : 20000)
  ) && messages.length % 2 === 1;
  if (!valid) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many questions. Try again later." }, { status: 429 });

  try {
    type Block = { type: string; text?: string; name?: string; input?: unknown; citations?: { url?: string; title?: string }[] };
    const history: { role: string; content: unknown }[] = messages.map((m) => ({ role: m.role, content: m.content }));
    const system = `${CHITTI_FACTS}\n\n${CHITTI_RULES}\n\nToday is ${new Date().toISOString().slice(0, 10)}. Your reply may be read aloud. Always include an answer in words, even when you also use a tool.`;
    let search = SEARCH;
    let blocks: Block[] = [];
    let note = "";
    const asked = history.length;
    const answered = () => blocks.some((b) => (b.type === "text" && b.text?.trim()) || (b.type === "tool_use" && TOOLS.some((t) => t.name === b.name)));
    // A long web search can pause the turn; resume it, at most twice.
    for (let turn = 0; turn < 4; turn++) {
      const res = await fetch(`${api}/v1/messages`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 4000,
          output_config: { effort: "low" },
          system: system + note,
          tools: search ? [...TOOLS, { type: "web_search_20250305", name: "web_search", max_uses: 2 }] : TOOLS,
          messages: history,
        }),
        signal: AbortSignal.timeout(45_000),
      });
      if (res.status === 400 && search) { console.warn("Chitti: search refused:", await res.text()); search = false; continue; }
      // The plan's usage window is used up. It refills by itself.
      if (res.status === 429) return NextResponse.json({ error: "I have answered a lot just now and need a break. Please try again a little later." }, { status: 429 });
      if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
      const data: { content: Block[]; stop_reason: string } = await res.json();
      blocks = blocks.concat(data.content);
      if (data.stop_reason === "pause_turn") { history.push({ role: "assistant", content: data.content }); continue; }
      if (answered() || !search) break;
      // Nothing usable came back with search on, so ask again without it.
      console.warn("Chitti: empty answer with search:", data.stop_reason, blocks.map((b) => b.name || b.type).join(","));
      search = false;
      blocks = [];
      history.length = asked;
      note = "\n\nWeb search is not working right now. If the question needs current information, say you cannot look it up at the moment.";
    }
    // Cited answers arrive split into several text blocks, so join them without adding spaces.
    const text = blocks.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    const sources = new Map<string, string>();
    for (const c of blocks.flatMap((b) => b.citations ?? [])) if (c.url?.startsWith("https://")) sources.set(c.url, c.title || new URL(c.url).hostname);
    return NextResponse.json({
      text: answered() ? text : "I could not get an answer for that just now. Please try asking another way.",
      sources: [...sources].slice(0, 4).map(([url, title]) => ({ url, title })),
      actions: blocks.filter((b) => b.type === "tool_use").map((b) => ({ name: b.name, input: b.input })),
    });
  } catch (err) {
    console.error("Chitti failed:", err);
    return NextResponse.json({ error: "Chitti is unavailable right now." }, { status: 502 });
  }
}
