import type { Metadata } from "next";
import Catalogue from "@/components/Catalogue";
import { photoCount, siteConfig } from "@/lib/content";
export const metadata: Metadata = { title: "The Collections" };
export default function Collections() {
  return (
    <main id="main" className="inner-page collection-page">
      <header className="catalogue-header">
        <div>
          <p className="eyebrow">Explore the showroom</p>
          <h1>
            The <em>Collections.</em>
          </h1>
        </div>
        <p>
          Discover {photoCount} gallery photographs. Browse by category, colour or piece reference.
          <br />
          {siteConfig.delivery}.
        </p>
      </header>
      <Catalogue />
    </main>
  );
}
