import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CraftStory from "@/components/CraftStory";
import { Intention } from "@/components/HomeSections";
export const metadata: Metadata = { title: "Our Craft" };
export default function Craft() {
  return (
    <main id="main" className="craft-page inner-page">
      <header className="page-intro craft-intro">
        <div>
          <p className="eyebrow">THE BEAUTY IS IN THE MAKING</p>
          <h1>
            Little by little.
            <br />
            <em>Bead by bead.</em>
          </h1>
          <p>
            A thread becomes a connection.
            <br />A pattern becomes a possibility.
            <br />
            That is the quiet magic of beadcraft.
          </p>
        </div>
        <div className="craft-intro-photo">
          <Image
            src="/images/citrus-bags.webp"
            alt="Reference beadwork showing repeated yellow beads and small black floral details"
            fill
            priority
            sizes="(max-width: 700px) 100vw, 40vw"
          />
          <span className="asset-label">
            REFERENCE · MATERIAL & PATTERN STUDY
          </span>
        </div>
      </header>
      <CraftStory />
      <Intention />
      <section className="materials-note">
        <div>
          <p className="eyebrow">AN OPEN STUDIO NOTE</p>
          <h2>
            Every material
            <br />
            has <em>its own voice.</em>
          </h2>
        </div>
        <div>
          <p>
            Glass can catch the light. Acrylic can open up colour. Pearl-like
            finishes add softness. The material changes how a piece looks, moves
            and feels.
          </p>
          <p>
            This showroom explores those possibilities through reference
            photographs and digital illustrations. Beadivine’s actual materials
            and making process will be added when verified by the maker.
          </p>
          <Link className="button primary" href="/playground/">
            Try your own colour story <span className="tiny-bead" />
          </Link>
        </div>
      </section>
    </main>
  );
}
