import type { Metadata } from "next";
import { Footer, Nav } from "../chrome";
import "../builds.css";

export const metadata: Metadata = { title: "How I build | Krishna Chintakayala", description: "The rules behind the build archive.", alternates: { canonical: "/builds/about" } };

const RULES: [string, string][] = [
  ["One build a day", "Each day adds one build to the archive, prepared with my agent Chitti and checked by me before it goes out."],
  ["Show the engineering", "Every page has the architecture, the flow step by step, the stack and a code sample. No sales pitch."],
  ["Only what the code does", "A claim goes on a page only if the code backs it."],
  ["Keep private things private", "Client data, keys and internal details stay out. Samples are simplified."],
  ["Publish in public", "Each build is posted so feedback can shape the next one."],
];

export default function About() {
  return (
    <main className="builds">
      <Nav />
      <header className="intro-head"><h1 className="caps">How I build</h1><p className="lead">The rules behind this archive.</p></header>
      <section className="sheet wide">
        <ol className="rows">{RULES.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ol>
      </section>
      <Footer />
    </main>
  );
}
