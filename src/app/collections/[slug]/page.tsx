import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collections } from "@/lib/content";
import Catalogue from "@/components/Catalogue";
export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: collections.find((c) => c.slug === slug)?.name ?? "Collection",
  };
}
export default async function Collection({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) notFound();
  return (
    <main id="main" className="inner-page">
      <header className={`page-intro category-intro ${collection.tone}`}>
        <Link className="breadcrumb" href="/collections/">
          Collections /
        </Link>
        <h1>{collection.name}</h1>
        <p>{collection.description}</p>
        <span className="category-thread" />
      </header>
      <Catalogue category={collection.slug} />
    </main>
  );
}
