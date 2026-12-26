import type { Metadata } from "next";
import Catalogue from "@/components/Catalogue";
import { photoCount, siteConfig } from "@/lib/content";
export const metadata: Metadata = { title: "The Collections" };
export default function Collections() {
  return (
    <main id="main" className="inner-page collection-page">
      <header className="catalogue-header">
        <div>
          <p className="eyebrow">THE BEADIVINE SHOWROOM</p>
          <h1>
            The collection <em>index.</em>
          </h1>
        </div>
        <p>
          {photoCount} photographs. Explore by piece, colour or reference.
          <br />
          {siteConfig.delivery}.
        </p>
      </header>
      <Catalogue />
    </main>
  );
}
