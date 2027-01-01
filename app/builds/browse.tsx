"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Art } from "./art";

export type Row = { slug: string; number: number; name: string; title: string; color: string; color2: string; topics: string[]; tools: string[]; skills: string[]; repo?: string; text: string };

export function Browse({ rows, topics, stacks }: { rows: Row[]; topics: [string, number][]; stacks: string[] }) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("");
  const [stack, setStack] = useState("");
  const [sort, setSort] = useState("new");
  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const out = rows.filter((r) => (!topic || r.topics.includes(topic)) && (!stack || r.tools.includes(stack)) && words.every((w) => r.text.includes(w)));
    return out.sort((a, b) => (sort === "az" ? a.name.localeCompare(b.name) : sort === "old" ? a.number - b.number : b.number - a.number));
  }, [rows, q, topic, stack, sort]);
  const surprise = () => { const r = rows[Math.floor(Math.random() * rows.length)]; window.location.href = `/builds/${r.slug}`; };
  return (
    <section className="browse">
      <label className="ask">
        <span>Search the archive</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try payments, RAG or FastAPI" />
      </label>
      <div className="chips">
        {["agents", "payments", "search", "sandbox"].map((s) => <button key={s} type="button" onClick={() => setQ(s)}>{s}</button>)}
        <button type="button" className="plain" onClick={surprise}>Surprise me</button>
      </div>
      <div className="chips" role="group" aria-label="Filter by topic">
        <button type="button" aria-pressed={!topic} onClick={() => setTopic("")}>All topics</button>
        {topics.map(([t, n]) => <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>{t} <small>{n}</small></button>)}
      </div>
      <div className="tools">
        <p aria-live="polite">{shown.length} {shown.length === 1 ? "build" : "builds"}</p>
        <select aria-label="Filter by stack" value={stack} onChange={(e) => setStack(e.target.value)}>
          <option value="">All stacks</option>
          {stacks.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select aria-label="Sort builds" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="new">Newest first</option><option value="old">Oldest first</option><option value="az">Name A to Z</option>
        </select>
      </div>
      <ul className="rows-list">
        {shown.map((r) => (
          <li key={r.slug} style={{ "--c": r.color, "--c2": r.color2 } as React.CSSProperties}>
            <Link href={`/builds/${r.slug}`}>
              <span className="dayno">Build {String(r.number).padStart(2, "0")}</span>
              <span className="thumb"><Art slug={r.slug} /></span>
              <span className="what"><strong>{r.name}</strong>{r.title}. <em>{r.skills.slice(0, 3).join(", ")}</em></span>
              <span className="has">{r.repo ? "Code, write-up" : "Write-up"}</span>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="none">No build matches that yet. Clear the search or pick another topic.</p>}
    </section>
  );
}
