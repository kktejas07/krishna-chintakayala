import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUILDS, fmtDate, tools } from "@/lib/builds";
import { Footer, Nav } from "../chrome";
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
  const prev = BUILDS[i + 1]; // the list is newest first
  const newer = BUILDS[i - 1];
  const url = `https://krishnachintakayala.com/builds/${b.slug}`;
  const shared = (x: typeof b) => x.topics.filter((t) => b.topics.includes(t)).length + tools(x).filter((t) => tools(b).includes(t)).length;
  const related = BUILDS.filter((x) => x !== b).sort((x, y) => shared(y) - shared(x)).slice(0, 2);
  const no = String(b.number).padStart(2, "0");
  const toc = ["Architecture", ...b.flows.map((f) => f.title), "Engineering decisions", "Sample code", "Tech stack", "Skills behind it"];
  const Head = ({ t }: { t: string }) => <header><span>{b.name}</span><span>{t}</span></header>;
  const Foot = () => <footer><span>Build {no}</span></footer>;
  let n = 0;
  const id = () => `s${++n}`;
  return (
    <main className="builds" style={{ "--c": b.color, "--c2": b.color2 } as React.CSSProperties}>
      <Nav />
      <div className="pages">
        <section className="sheet cover">
          <Head t={`Build ${no} · ${fmtDate(b.date)}`} />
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
            {b.repo && <a className="btn" href={b.repo}>View code</a>}
            {b.link && <a className="btn line" href={b.link.url}>{b.link.label}</a>}
            <a className="btn line" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>Share on LinkedIn</a>
            <a className="btn line" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Build ${no}: ${b.name}`)}&url=${encodeURIComponent(url)}`}>Share on X</a>
          </div>
          <Foot />
        </section>
        <section className="sheet wide">
          <Head t="Project details" />
          <dl className="stack">
            <div><dt>Author</dt><dd>Krishna Chintakayala</dd></div>
            <div><dt>Published</dt><dd>{fmtDate(b.date)}</dd></div>
            <div><dt>Topics</dt><dd>{b.topics.map((x) => <span key={x}>{x}</span>)}</dd></div>
            <div><dt>Tools</dt><dd>{tools(b).map((x) => <span key={x}>{x}</span>)}</dd></div>
          </dl>
          <h3>What to explore next</h3>
          <div className="cards two">
            {related.map((r) => (
              <Link className="card" key={r.slug} href={`/builds/${r.slug}`} style={{ "--c": r.color, "--c2": r.color2 } as React.CSSProperties}>
                <h3>Build {String(r.number).padStart(2, "0")}: {r.name}</h3>
                <p>{r.title}.</p>
              </Link>
            ))}
          </div>
          <div className="actions">
            {prev && <Link className="btn line" href={`/builds/${prev.slug}`}>Previous: {prev.name}</Link>}
            {newer && <Link className="btn line" href={`/builds/${newer.slug}`}>Next: {newer.name}</Link>}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
