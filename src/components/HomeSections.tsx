import Image from "next/image";
import Link from "next/link";
import { homeCollections, productById } from "@/lib/content";
import { ProductVisual } from "./ProductVisual";
export function CollectionsEdit() {
  return (
    <section className="collections-edit section-space">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE COLLECTIONS</p>
          <h2>
            Many forms.
            <br />
            <em>One beautiful craft.</em>
          </h2>
        </div>
        <Link className="text-link" href="/collections/">
          View the whole collection <span className="tiny-bead" />
        </Link>
      </div>
      <div className="collection-compositions">
        {homeCollections.map((c, i) => (
          <Link
            key={c.slug}
            className={`collection-composition collection-${i}`}
            href={`/collections/${c.slug}/`}
          >
            <ProductVisual
              product={productById(c.featuredId)}
              className={`edit-${i}`}
            />
            <div>
              <span className="eyebrow">
                {i === 0
                  ? "CARRY A LITTLE COLOUR"
                  : i === 1
                    ? "FIND YOUR EVERYDAY RHYTHM"
                    : i === 2
                      ? "A PERSONAL KIND OF PATTERN"
                      : "MAKE AN UNEXPECTED STATEMENT"}
              </span>
              <h3>{c.name}</h3>
              <span className="circle-link" aria-hidden="true">
                +
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Intention() {
  return (
    <section className="intention section-space">
      <div className="intention-image">
        <Image
          src="/images/portfolio/bd-0160.webp"
          alt="Close-up of a hand-held champagne-coloured beaded bag with small flower details"
          fill
          sizes="(max-width: 700px) 100vw, 45vw"
        />
        <span className="asset-label">A CLOSER LOOK · BEADIVINE GALLERY</span>
      </div>
      <div className="intention-copy">
        <p className="eyebrow">MADE WITH INTENTION</p>
        <h2>
          Beautiful things
          <br />
          take <em>a little time.</em>
        </h2>
        <p>
          There is a quiet kind of joy in turning tiny pieces into something you
          can carry, wear and make your own.
        </p>
        <ol className="craft-steps">
          <li>
            <span className="tiny-bead" />
            <div>
              <h3>Begin with the material.</h3>
              <p>Colour, shape and finish set the feeling.</p>
            </div>
          </li>
          <li>
            <span className="tiny-bead" />
            <div>
              <h3>Find the pattern.</h3>
              <p>A little repetition. A lot of possibility.</p>
            </div>
          </li>
          <li>
            <span className="tiny-bead" />
            <div>
              <h3>Bring it together.</h3>
              <p>Patient connections give a piece its character.</p>
            </div>
          </li>
        </ol>
        <Link className="text-link" href="/craft/">
          Spend a moment with the craft <span className="tiny-bead" />
        </Link>
      </div>
    </section>
  );
}
export function FinalInvitation() {
  return (
    <section className="final-invitation">
      <div className="invitation-title">
        <p className="eyebrow">YOUR NEXT CREATION</p>
        <h2>
          Something beautiful
          <br />
          <em>starts here.</em>
        </h2>
        <p>Find a piece you love, or imagine one of your own.</p>
        <div className="button-row">
          <Link className="button primary" href="/collections/">
            Explore Creations <span className="tiny-bead" />
          </Link>
          <Link className="button outline" href="/playground/">
            Create Your Design
          </Link>
        </div>
        <Link className="text-link" href="/contact/">
          Contact the Maker
        </Link>
      </div>
      <div className="invitation-photo">
        <Image
          src="/images/portfolio/bd-0233.webp"
          alt="Pink round beaded handbag from the supplied Beadivine gallery"
          fill
          sizes="(max-width: 700px) 60vw, 32vw"
        />
        <span className="asset-label">FROM THE GALLERY</span>
      </div>
      <svg
        className="invitation-thread"
        viewBox="0 0 1200 500"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-50 320C100 100 300 550 500 380S600 -40 900 80S1100 450 1250 250"
          stroke="#82a28d"
        />
        <circle cx="510" cy="370" r="11" fill="#327c68" />
        <circle cx="100" cy="264" r="8" fill="#c47759" />
      </svg>
    </section>
  );
}
