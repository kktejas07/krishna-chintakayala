import { BUILDS } from "@/lib/builds";

export const dynamic = "force-static";
const SITE = "https://krishnachintakayala.com";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = BUILDS.map((b) => `<item><title>${esc(`Build ${b.number}: ${b.name}`)}</title><link>${SITE}/builds/${b.slug}</link><guid>${SITE}/builds/${b.slug}</guid><pubDate>${new Date(b.date + "T00:00:00Z").toUTCString()}</pubDate><description>${esc(`${b.title}. ${b.intro}`)}</description></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Daily Build by Krishna Chintakayala</title><link>${SITE}/builds</link><description>One build every day: architecture, flows, stack and code.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
