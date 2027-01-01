import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUILDS } from "@/lib/builds";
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
    description: b.summary,
    alternates: { canonical: `/builds/${slug}` },
    openGraph: { title, description: b.summary, url: `/builds/${slug}`, images: ["/og.jpg"] },
  };
}

export default async function BuildPage({ params }: Props) {
  const { slug } = await params;
  const b = BUILDS.find((x) => x.slug === slug);
  if (!b) notFound();
  return (
    <main className="builds">
      <Link href="/builds">All builds</Link>
      <h1>{b.name}</h1>
      <p className="lede">{b.summary}</p>
      <p className="num">Build {b.number}. {b.tags.join(", ")}</p>
      {b.body.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          <p>{s.text}</p>
        </section>
      ))}
      {b.link && <p><a href={b.link.url}>{b.link.label}</a></p>}
    </main>
  );
}
