import type { Metadata } from "next";
import { BUILDS, tally, tools } from "@/lib/builds";
import { Footer, Nav } from "../chrome";
import "../builds.css";

export const metadata: Metadata = { title: "Build statistics | Krishna Chintakayala", description: "What the builds are made of: topics, tools and skills.", alternates: { canonical: "/builds/stats" } };

function Bars({ title, note, rows }: { title: string; note: string; rows: [string, number][] }) {
  return (
    <section className="sheet">
      <h2 className="caps">{title}</h2>
      <p>{note}</p>
      <ul className="bars">
        {rows.map(([k, n]) => (
          <li key={k}><span>{k}</span><span>{n} · {Math.round((n / BUILDS.length) * 100)}%</span><i style={{ width: `${(n / BUILDS.length) * 100}%` }} /></li>
        ))}
      </ul>
    </section>
  );
}

export default function Stats() {
  return (
    <main className="builds">
      <Nav />
      <header className="intro-head"><h1 className="caps">Build statistics</h1><p className="lead">Based on {BUILDS.length} builds. A build can count in more than one row.</p></header>
      <div className="pages">
        <Bars title="Topics" note="What each build is about." rows={tally((b) => b.topics)} />
        <Bars title="Top tools" note="Languages, frameworks and services in each stack." rows={tally(tools).slice(0, 12)} />
        <Bars title="Skills" note="The engineering skills each build shows." rows={tally((b) => b.skills.map((s) => s[0])).slice(0, 12)} />
      </div>
      <Footer />
    </main>
  );
}
