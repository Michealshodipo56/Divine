import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, collections } from "@/lib/content";
import { ProductVisual } from "@/components/ProductVisual";
import { InquiryButton, InquiryComposer } from "@/components/Inquiry";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  return { title: p?.name ?? "Creation", description: p?.description };
}
export default async function Product({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  const collection = collections.find((c) => c.slug === product.category)!;
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 2);
  return (
    <main id="main" className="product-page inner-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/collections/">Collections</Link>
        <span>/</span>
        <Link href={`/collections/${collection.slug}/`}>{collection.name}</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>
      <div className="product-detail">
        <ProductVisual product={product} priority className="detail-image" />
        <div className="product-detail-copy">
          <p className="eyebrow">
            {collection.short} · {product.id}
          </p>
          <h1>{product.name}</h1>
          <p className="lead">{product.description}</p>
          <div className="product-truth">
            <span className="tiny-bead" />
            <p>
              {product.source === "concept"
                ? "An editorial design concept."
                : "An inspiration reference, not verified Beadivine stock."}
              <br />
              Let’s ask what is possible.
            </p>
          </div>
          <a className="button primary" href="#request-piece">
            Request This Piece <span className="tiny-bead" />
          </a>
          <div className="product-accordions">
            <details open>
              <summary>The little details</summary>
              <p>
                {product.materials.length
                  ? product.materials.join(", ")
                  : "Materials, bead finish and construction are to be confirmed with the maker."}
              </p>
              <p>
                {product.sizes.length
                  ? product.sizes.join(", ")
                  : "Sizing and colour possibilities will be discussed with your inquiry."}
              </p>
            </details>
            <details>
              <summary>How an inquiry works</summary>
              <p>
                Prepare your inquiry below, then open the WhatsApp message to
                review and send it to Beadivine. You can also copy the summary.
                Discuss feasibility, pricing and timing with the maker before
                ordering. No payment or order is taken here.
              </p>
            </details>
            <details>
              <summary>Care starts with the material</summary>
              <p>
                Ask the maker for care advice for the specific beads, thread and
                hardware used in your finished piece. Keep your proposal handy
                so these details can be confirmed together.
              </p>
            </details>
          </div>
        </div>
      </div>
      <section className="product-inquiry" id="request-piece">
        <div>
          <p className="eyebrow">FROM INSPIRATION TO POSSIBILITY</p>
          <h2>
            See something
            <br />
            <em>that feels like you?</em>
          </h2>
          <p>
            Tell us the details you’re drawn to.
            <br />A colour, a shape, an occasion.
          </p>
          <Link className="text-link" href="/playground/">
            Or start with your own pattern <span className="tiny-bead" />
          </Link>
        </div>
        <InquiryComposer product={product} />
      </section>
      {related.length > 0 && (
        <section className="related-products section-space">
          <p className="eyebrow">ON THE SAME THREAD</p>
          <h2>A little more to love.</h2>
          <div className="related-grid">
            {related.map((p) => (
              <article key={p.id}>
                <Link href={`/products/${p.slug}/`}>
                  <ProductVisual product={p} className="related-image" />
                  <h3>{p.name}</h3>
                </Link>
                <InquiryButton
                  product={p}
                  className="text-button request-link"
                />
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
