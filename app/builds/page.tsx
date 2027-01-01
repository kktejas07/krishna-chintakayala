import type { Metadata } from "next";
import Link from "next/link";
import { BUILDS } from "@/lib/builds";
import { Art } from "./art";
import "./builds.css";

const title = "Builds by Krishna Chintakayala";
const description = "Architecture and engineering skills behind Krishna Chintakayala's builds.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/builds" },
  openGraph: { title, description, url: "/builds", images: ["/og.jpg"] },
};

export default function Builds() {
  return (
    <main className="builds">
      <nav className="top"><a href="/">Krishna Chintakayala</a><span>{BUILDS.length} builds</span></nav>
      <div className="wall">
        <section className="poster big lead-poster">
          <header><span>Engineering profile</span><span>2027</span></header>
          <span className="star" aria-hidden="true">*</span>
          <h1 className="caps" style={{ marginTop: "auto" }}>Builds</h1>
          <p className="what">What is inside each one: the architecture, how it works step by step, and the skills it took.</p>
        </section>
        {BUILDS.map((b) => (
          <Link className="poster" key={b.slug} href={`/builds/${b.slug}`} style={{ "--c": b.color, "--c2": b.color2 } as React.CSSProperties}>
            <header><span>Build</span><span>{b.skills.length} skills</span></header>
            <span className="no caps">{String(b.number).padStart(2, "0")}</span>
            <span className="pic"><Art slug={b.slug} /></span>
            <span className="name caps">{b.name}</span>
            <span className="what">{b.title}</span>
            <ul className="tags">{b.skills.slice(0, 3).map((k) => <li key={k[0]}>{k[0]}</li>)}</ul>
          </Link>
        ))}
      </div>
    </main>
  );
}
