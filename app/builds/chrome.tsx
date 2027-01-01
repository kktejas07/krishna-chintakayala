import Link from "next/link";
import { BUILDS, tally, tools } from "@/lib/builds";

export function Nav() {
  return (
    <nav className="top site-nav">
      <Link className="brand" href="/builds">Daily Build<span>by Krishna</span></Link>
      <span className="links"><Link href="/builds">Builds</Link><Link href="/builds/stats">Stats</Link><Link href="/builds/about">About</Link><a href="/">Home</a></span>
    </nav>
  );
}

export function Footer() {
  const all = tally(tools);
  return (
    <footer className="foot">
      <section>
        <h2 className="caps">Tools behind the builds</h2>
        <p>{all.length} tools across {BUILDS.length} builds</p>
        <ul className="tags">{all.slice(0, 24).map(([t]) => <li key={t}>{t}</li>)}</ul>
      </section>
      <div className="cols">
        <p><strong>Daily Build</strong><br />By Krishna Chintakayala</p>
        <ul><li><a href="https://linkedin.com/in/krishna-chintakayala-9412181a3">LinkedIn</a></li><li><a href="https://github.com/kktejas07">GitHub</a></li></ul>
        <ul><li><Link href="/builds/stats">Statistics</Link></li><li><Link href="/builds/about">How I build</Link></li><li><a href="/builds/rss.xml">RSS feed</a></li></ul>
      </div>
    </footer>
  );
}
