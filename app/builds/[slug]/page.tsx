import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUILDS } from "@/lib/builds";
import { Art, Icon } from "../art";
import "../builds.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => BUILDS.map((b) => ({ slug: b.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = BUILDS.find((x) => x.slug === slug);
  if (!b) return {};
  const title = `${b.name} | Build ${b.number} by Krishna Chintakayala`;
  return {
    title,
    description: b.title,
    alternates: { canonical: `/builds/${slug}` },
    openGraph: { title, description: b.title, url: `/builds/${slug}`, images: ["/og.jpg"] },
  };
}

export default async function BuildPage({ params }: Props) {
  const { slug } = await params;
  const b = BUILDS.find((x) => x.slug === slug);
  if (!b) notFound();
  const i = BUILDS.indexOf(b);
  const next = BUILDS[(i + 1) % BUILDS.length];
  const no = String(b.number).padStart(2, "0");
  const toc = ["Architecture", ...b.flows.map((f) => f.title), "Engineering decisions", "Sample code", "Tech stack", "Skills behind it"];
  const Head = ({ t }: { t: string }) => <header><span>{b.name}</span><span>{t}</span></header>;
  const Foot = () => <footer><span>Build {no}</span></footer>;
  let n = 0;
  const id = () => `s${++n}`;
  return (
    <main className="builds" style={{ "--c": b.color, "--c2": b.color2 } as React.CSSProperties}>
      <nav className="top"><Link href="/builds">All builds</Link><a href="/">Krishna Chintakayala</a></nav>
      <div className="pages">
        <section className="sheet cover">
          <Head t="Engineering profile" />
          <span className="star" aria-hidden="true">*</span>
          <h1 className="caps" style={{ "--len": b.name.length } as React.CSSProperties}>{b.name}</h1>
          <p className="lead">{b.title}.</p>
          <figure className="pic"><Art slug={b.slug} /></figure>
          <div className="block"><b>{no}</b><span>Build {no} of {String(BUILDS.length).padStart(2, "0")}</span></div>
          <Foot />
        </section>
        <section className="sheet">
          <Head t="Contents" />
          <h2 className="caps">Table of content</h2>
          <p>{b.intro}</p>
          <ol className="rows">{toc.map((t, k) => <li key={t}><a href={`#s${k + 1}`}>{t}</a></li>)}</ol>
          <Foot />
        </section>
        <section className="sheet dark" id={id()}>
          <Head t="Overview" />
          <h2 className="caps">Architecture</h2>
          <div>
            {b.layers.map((l) => (
              <div className="layer" key={l.label}>
                <h3><Icon label={l.label} />{l.label}</h3>
                <ul>{l.nodes.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <Foot />
        </section>
        <section className="sheet tone">
          <Head t="In numbers" />
          <span className="star" aria-hidden="true">*</span>
          <h2 className="caps">By the numbers</h2>
          <dl className="nums">{b.numbers.map(([v, l]) => <div key={l}><dt>{v}</dt><dd>{l}</dd></div>)}</dl>
          <Foot />
        </section>
        {b.flows.map((f) => (
          <section className="sheet" id={id()} key={f.title}>
            <Head t="How it works" />
            <h2 className="caps">{f.title}</h2>
            <ol className="rows">{f.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
            <Foot />
          </section>
        ))}
        <section className="sheet" id={id()}>
          <Head t="Approach" />
          <h2 className="caps">Engineering decisions</h2>
          <ol className="rows">{b.built.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ol>
          <Foot />
        </section>
        <section className="sheet code" id={id()}>
          <Head t="Simplified sample" />
          <h2 className="caps">Sample code</h2>
          <p>{b.code.title}.</p>
          <figure>
            <figcaption><i /><i /><i /><span>{b.code.file}</span></figcaption>
            <pre><code>{b.code.text.split("\n").map((line, k) => (
              <span key={k} className={/^\s*(\/\/|#)/.test(line) ? "ln cm" : "ln"}>{line || " "}{"\n"}</span>
            ))}</code></pre>
          </figure>
          <Foot />
        </section>
        <section className={b.flows.length % 2 === 0 ? "sheet dark wide" : "sheet dark"} id={id()}>
          <Head t="Technology" />
          <h2 className="caps">Tech stack</h2>
          <dl className="stack">
            {b.stack.map(([g, items]) => (
              <div key={g}><dt>{g}</dt><dd>{items.split(", ").map((x) => <span key={x}>{x}</span>)}</dd></div>
            ))}
          </dl>
          <Foot />
        </section>
        <section className="sheet wide" id={id()}>
          <Head t="Skill cards" />
          <h2 className="caps">Skills behind it</h2>
          <div className="cards three">
            {b.skills.map(([k, what, how]) => (
              <div className="card" key={k}>
                <span className="ico"><Icon label={k} /></span>
                <h3>{k}</h3>
                <p>{what}</p>
                <p className="here"><b>In this build:</b> {how}</p>
              </div>
            ))}
          </div>
          <div className="actions">
            <Link className="btn" href={`/builds/${next.slug}`}>Next build: {next.name}</Link>
            {b.link && <a className="btn line" href={b.link.url}>{b.link.label}</a>}
          </div>
          <Foot />
        </section>
      </div>
    </main>
  );
}
