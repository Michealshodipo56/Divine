import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/content";
import { whatsappLink } from "@/lib/pattern";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact the Maker" };
export default function Contact() {
  const whatsapp = whatsappLink(
    siteConfig.whatsapp,
    "Hello Beadivine, I would love to discuss a creation.",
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
              WhatsApp · {siteConfig.phoneDisplay}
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
          <div className="contact-business-details">
            <p className="delivery-note">
              <span className="tiny-bead" />
              {siteConfig.delivery}
            </p>
            <p>Facebook · {siteConfig.facebookName}</p>
          </div>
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
            Your inquiry is prepared on your device. WhatsApp opens your message
            for you to review and send.
          </p>
        </div>
        <ContactForm />
      </section>
      <section className="showroom-note" id="about-this-showroom">
        <p className="eyebrow">ABOUT THIS SHOWROOM</p>
        <h2>Handcrafted elegance.</h2>
        <p>
          Beadivine creates handmade beaded accessories:{" "}
          {siteConfig.productTypes.join(", ").toLowerCase()}.{" "}
          {siteConfig.delivery}. Talk to the maker about a piece you love or an
          idea of your own.
        </p>
        <p>
          The full portfolio is being prepared. The current reference
          photographs are inspiration supplied for the design discussion; they
          are not yet verified Beadivine work or confirmed stock. The emerald
          bag and close-up craft table are labeled digital concepts. The strand,
          tie, pattern wall and assembly sequence are illustrations.
        </p>
        <p>
          Ask Beadivine to confirm materials, sizing, availability, prices and
          timing before ordering.
        </p>
      </section>
    </main>
  );
}
