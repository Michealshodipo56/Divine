import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/content";
import { whatsappLink } from "@/lib/pattern";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact the Maker" };
export default function Contact() {
  const whatsapp = whatsappLink(
    siteConfig.whatsapp,
    "Hello Divine, I would love to discuss a creation.",
  );
  return (
    <main id="main" className="inner-page contact-page">
      <header className="page-intro">
        <p className="eyebrow">LET’S CONNECT THE LITTLE THINGS</p>
        <h1>
          Good things start
          <br />
          <em>with a conversation.</em>
        </h1>
        <p>
          A piece you love. A colour you can’t stop thinking about.
          <br />
          An idea that is entirely your own.
        </p>
      </header>
      <section className="contact-layout">
        <div className="contact-choices">
          <p className="eyebrow">CONTACT THE MAKER</p>
          <h2>
            Find your
            <br />
            next <em>possibility.</em>
          </h2>
          {whatsapp && (
            <a
              className="contact-channel"
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              Talk on WhatsApp
            </a>
          )}
          {siteConfig.email && (
            <a className="contact-channel" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          )}
          {!whatsapp && !siteConfig.email && (
            <div className="contact-pending">
              <span className="tiny-bead" />
              <p>
                The maker’s contact details are being confirmed. Prepare and
                copy your inquiry here so it’s ready when they’re available.
              </p>
            </div>
          )}
          {siteConfig.location && <p>{siteConfig.location}</p>}
          <div className="contact-explore">
            <Link className="text-link" href="/collections/">
              Explore a reference piece <span className="tiny-bead" />
            </Link>
            <Link className="text-link" href="/playground/">
              Play with a custom pattern <span className="tiny-bead" />
            </Link>
          </div>
          <p className="fineprint">
            No contact details or inquiry text are stored or submitted by this
            site.
          </p>
        </div>
        <ContactForm />
      </section>
      <section className="showroom-note" id="about-this-showroom">
        <p className="eyebrow">ABOUT THIS SHOWROOM</p>
        <h2>A thoughtful beginning.</h2>
        <p>
          Divine is the working name of this Nigerian beadcraft showroom.
          Reference photographs are inspiration supplied for the design
          discussion; ownership and permission for public commercial use still
          need confirmation. The emerald bag and close-up craft table are
          AI-generated editorial concepts. The strand, tie, pattern wall and
          assembly sequence are illustrations.
        </p>
        <p>
          No piece is presented as confirmed stock. Prices, contact channels,
          materials, sizing, production time and the official brand styling
          require the owner’s confirmation before a public business launch.
        </p>
      </section>
    </main>
  );
}
