import type { Metadata } from "next";
import Catalogue from "@/components/Catalogue";
export const metadata: Metadata = { title: "The Collections" };
export default function Collections() {
  return (
    <main id="main" className="inner-page">
      <header className="page-intro collection-intro">
        <p className="eyebrow">THE DIVINE SHOWROOM</p>
        <h1>
          Find a little
          <br />
          <em>extraordinary.</em>
        </h1>
        <div className="page-intro-aside">
          <span className="intro-strand" />
          <p>
            From the bag that makes an entrance
            <br />
            to the strand that feels like you.
            <br />
            Follow your own thread.
          </p>
        </div>
      </header>
      <Catalogue />
    </main>
  );
}
