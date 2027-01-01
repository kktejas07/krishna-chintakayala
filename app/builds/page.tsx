import type { Metadata } from "next";
import { BUILDS, tally, tools } from "@/lib/builds";
import { Browse } from "./browse";
import { Footer, Nav } from "./chrome";
import "./builds.css";

const title = "Daily Build by Krishna Chintakayala";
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
      <Nav />
      <section className="poster lead-poster home-hero">
        <header><span>Build archive</span><span>{BUILDS.length} builds</span></header>
        <span className="star" aria-hidden="true">*</span>
        <h1 className="caps">One build every day.</h1>
        <p className="what">Apps, agents and platforms built by Krishna Chintakayala, with the engineering shown: architecture, flows, stack and code.</p>
        <p className="actions"><a className="btn" href="#archive">Browse builds</a><a className="btn line" href="/builds/rss.xml">Follow by RSS</a></p>
      </section>
      <div id="archive">
        <Browse
          rows={BUILDS.map((b) => ({ slug: b.slug, number: b.number, name: b.name, title: b.title, color: b.color, color2: b.color2, topics: b.topics, tools: tools(b), skills: b.skills.map((k) => k[0]), repo: b.repo, text: [b.name, b.title, b.intro, ...b.topics, ...tools(b), ...b.skills.map((k) => k[0])].join(" ").toLowerCase() }))}
          topics={tally((b) => b.topics)}
          stacks={tally(tools).map(([t]) => t).sort((x, y) => x.localeCompare(y))}
        />
      </div>
      <Footer />
    </main>
  );
}
