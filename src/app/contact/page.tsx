import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, photoCount, products } from "@/lib/content";
import { whatsappLink } from "@/lib/pattern";
import { readStudioBrief } from "@/lib/studio";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact the Maker" };
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{
    piece?: string | string[];
    brief?: string | string[];
  }>;
}) {
  const { piece, brief } = await searchParams;
  const reference =
    typeof piece === "string" && /^BD-\d{4}$/.test(piece)
      ? products.find((product) => product.id === piece)
      : undefined;
  const initialMessage =
    readStudioBrief(brief) ||
    (reference
      ? `I’d like to ask about ${reference.name} (${reference.id}).\n\n`
      : "");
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
              Explore the photo gallery <span className="tiny-bead" />
            </Link>
            <Link className="text-link" href="/playground/">
              Find your custom colour story <span className="tiny-bead" />
            </Link>
          </div>
          <p className="fineprint">
            WhatsApp opens a direct chat with the maker. Use the form to send a
            written request by email.
          </p>
        </div>
        <ContactForm
          available={Boolean(
            process.env.RESEND_API_KEY && process.env.BEADIVINE_MAIL_FROM,
          )}
          initialMessage={initialMessage}
          fromShowroom={Boolean(reference)}
        />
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
          Explore {photoCount} photographs supplied for Beadivine’s business
          gallery. Every gallery entry has a reference number to help you
          discuss the piece with the maker. Original image credits are retained
          where present, including one supplied tutorial reference. The design
          studio helps you prepare a personal brief; the assembly sequence is
          illustrative.
        </p>
        <p>
          Ask Beadivine to confirm materials, sizing, availability, prices and
          timing before ordering.
        </p>
      </section>
    </main>
  );
}
