"use client";
import { filterCatalogue } from "@/lib/catalogue";
import { useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X, ArrowUpRight } from "lucide-react";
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
    [sort, setSort] = useState("curated");
  const visible = filterCatalogue(products, filter, search, sort);
  const shortLabels: Partial<Record<Category,string>> = {bags:"Bags",necklaces:"Necklaces","mens-neck-beads":"Men’s neck beads","waist-beads":"Waist beads",ties:"Ties",bangles:"Bangles & bracelets",belts:"Belts",bows:"Bows",accessories:"Accessories",statement:"Statement pieces"};
  const filters = [{slug:"all",label:"All creations",count:products.length}, ...collections.filter(c=>!c.hidden || category===c.slug).map(c=>({slug:c.slug,label:shortLabels[c.slug]??c.short,count:filterCatalogue(products,c.slug,"").length}))];
  return (
    <div className="catalogue">
      <div className="catalogue-tools">
        <div
          className="category-filters"
          aria-label="Filter creations by collection"
        >
          {filters.map(({slug,label,count}) => (
            <button key={slug} aria-pressed={filter===slug} className={filter===slug?"active":""} onClick={()=>setFilter(slug as Category | "all")}>
              {label}<span>{count}</span>
            </button>
          ))}
        </div>
        <div className="catalogue-search">
          <label className="search-field">
            <Search size={17} />
            <span className="sr-only">Search creations</span>
            <input
              id="catalogue-search" type="search"
              placeholder="Search name, colour or ID"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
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
          {visible.length} {visible.length===1?"piece":"pieces"} found
        </p>

        {(search || filter !== (category ?? "all")) && <button className="catalogue-clear" onClick={()=>{setSearch("");setFilter(category??"all")}}><X size={14}/> Clear filters</button>}
      </div>
      {visible.length ? (
        <div className="product-grid">
          {visible.map((p) => (
            <article className="product-card" key={p.id}>
              <Link
                href={`/products/${p.slug}/`}
                aria-label={`Explore ${p.name}`}
              >
                <ProductVisual product={p} className="catalogue-image" />
              </Link>
              <div className="product-card-heading">
                <div>
                  <p className="eyebrow">{p.id} · {" "}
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
                  <ArrowUpRight size={18}/>
                </Link>
              </div>

              <div className="product-card-actions">
                <InquiryButton
                  product={p}
                  className="text-button request-link"
                />
                
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-strand" />
          <h2>No matching pieces.</h2>
          <p>Try another search or clear your filters.</p>
          <button
            className="button outline"
            onClick={() => {
              setSearch("");
              setFilter(category ?? "all");
            }}
          >
            <X size={16} /> Clear filters
          </button>
        </div>
      )}
      <p className="catalogue-notice">{siteConfig.catalogueNotice}</p>
    </div>
  );
}
