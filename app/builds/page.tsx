import type { Metadata } from "next";
import Link from "next/link";
import { BUILDS } from "@/lib/builds";
import "./builds.css";

const title = "Builds by Krishna Chintakayala";
const description = "Products and AI agents Krishna Chintakayala is building.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/builds" },
  openGraph: { title, description, url: "/builds", images: ["/og.jpg"] },
};

export default function Builds() {
  return (
    <main className="builds">
      <a href="/">Krishna Chintakayala</a>
      <h1>What I am building</h1>
      <p className="lede">Products and agents, one page each.</p>
      <ol reversed>
        {BUILDS.map((b) => (
          <li key={b.slug}>
            <Link href={`/builds/${b.slug}`}>
              <span className="num">Build {b.number}</span>
              <strong>{b.name}</strong>
              {b.summary}
              <span className="tags" style={{ display: "block" }}>{b.tags.join(", ")}</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
