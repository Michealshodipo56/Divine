"use client";
import { filterCatalogue } from "@/lib/catalogue";
import { useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  products,
  collections,
  siteConfig,
  type Category,
} from "@/lib/content";
import { ProductVisual } from "./ProductVisual";
import { InquiryButton } from "./Inquiry";
export default function Catalogue({ category }: { category?: Category }) {
  const [search, setSearch] = useState(""),
    [filter, setFilter] = useState<Category | "all">(category ?? "all"),
    [sort, setSort] = useState("curated"),
    [limit, setLimit] = useState(24);
  const visible = filterCatalogue(products, filter, search, sort);
  return (
    <div className="catalogue">
      <div className="catalogue-tools">
        <div
          className="category-filters"
          aria-label="Filter creations by collection"
        >
          {[
            ["all", "All creations"],
            ...collections
              .filter((c) => !c.hidden || category === c.slug)
              .map((c) => [c.slug, c.name]),
          ].map(([slug, name]) => (
            <button
              key={slug}
              aria-pressed={filter === slug}
              className={filter === slug ? "active" : ""}
              onClick={() => {
                setFilter(slug as Category | "all");
                setLimit(24);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="catalogue-search">
          <label className="search-field">
            <Search size={17} />
            <span className="sr-only">Search creations</span>
            <input
              type="search"
              placeholder="Find your lovely…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setLimit(24);
              }}
            />
          </label>
          <label className="sort-field">
            <SlidersHorizontal size={16} />
            <span className="sr-only">Sort creations</span>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setLimit(24);
              }}
            >
              <option value="curated">Curated order</option>
              <option value="az">Name: A–Z</option>
            </select>
          </label>
        </div>
      </div>
      <div className="catalogue-meta">
        <p className="small-text" role="status">
          Showing {Math.min(limit, visible.length)} of {visible.length} gallery{" "}
          {visible.length === 1 ? "entry" : "entries"}
        </p>
        <p className="small-text">Made to inspire a conversation.</p>
      </div>
      {visible.length ? (
        <div className="product-grid">
          {visible.slice(0, limit).map((p) => (
            <article className="product-card" key={p.id}>
              <Link
                href={`/products/${p.slug}/`}
                aria-label={`Explore ${p.name}`}
              >
                <ProductVisual product={p} className="catalogue-image" />
              </Link>
              <div className="product-card-heading">
                <div>
                  <p className="eyebrow">
                    {collections.find((c) => c.slug === p.category)?.short}
                  </p>
                  <h2>
                    <Link href={`/products/${p.slug}/`}>{p.name}</Link>
                  </h2>
                </div>
                <Link
                  href={`/products/${p.slug}/`}
                  className="circle-link"
                  aria-label={`View details of ${p.name}`}
                >
                  +
                </Link>
              </div>
              <p>{p.description}</p>
              <div className="product-card-actions">
                <InquiryButton
                  product={p}
                  className="text-button request-link"
                />
                <span className="small-text">Details on inquiry</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-strand" />
          <h2>No beads on this thread yet.</h2>
          <p>Try another word or explore a different collection.</p>
          <button
            className="button outline"
            onClick={() => {
              setSearch("");
              setFilter(category ?? "all");
              setLimit(24);
            }}
          >
            <X size={16} /> Clear filters
          </button>
        </div>
      )}
      {limit < visible.length && (
        <div className="load-more-gallery">
          <p className="small-text">There’s a little more on this thread.</p>
          <button
            className="button outline"
            onClick={() => setLimit((current) => current + 24)}
          >
            Show more creations <span className="tiny-bead" />
          </button>
        </div>
      )}
      <p className="catalogue-notice">{siteConfig.catalogueNotice}</p>
    </div>
  );
}
