import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Truck, Facebook, ArrowRight } from "lucide-react";
import { siteConfig, products } from "@/lib/content";
import { whatsappLink } from "@/lib/pattern";
import { readStudioBrief } from "@/lib/studio";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact Us" };

export default async function Contact({searchParams}:{searchParams:Promise<{piece?:string|string[];brief?:string|string[]}>}) {
  const {piece,brief}=await searchParams;
  const reference=typeof piece==="string"&&/^BD-\d{4}$/.test(piece)?products.find(p=>p.id===piece):undefined;
  const initialMessage=readStudioBrief(brief)||(reference?`I’d like to ask about ${reference.name} (${reference.id}).\n\n`:"");
  const whatsapp=whatsappLink(siteConfig.whatsapp,"Hello Beadivine, I would love to ask about a piece.");
  return <main id="main" className="inner-page contact-page">
    <header className="page-intro contact-intro"><div><p className="eyebrow">Contact Beadivine</p><h1>Let’s <em>talk.</em></h1></div><p>Have a piece in mind? Ask about availability, pricing, colours or delivery. We’d love to hear from you.</p></header>
    <section className="contact-layout">
      <div className="contact-choices">
        <div className="contact-lead"><p className="eyebrow">Get in touch</p><h2>We’re here to help.</h2><p>Choose the channel that works for you.</p></div>
        <div className="contact-methods">
          {whatsapp && <a className="contact-method" href={whatsapp} target="_blank" rel="noreferrer"><span className="contact-symbol"><MessageCircle size={23}/></span><span><strong>WhatsApp</strong><small>{siteConfig.phoneDisplay}</small></span><ArrowUpRight size={19}/></a>}
          {siteConfig.email && <a className="contact-method" href={`mailto:${siteConfig.email}`}><span className="contact-symbol"><Mail size={23}/></span><span><strong>Email</strong><small>{siteConfig.email}</small></span><ArrowUpRight size={19}/></a>}
          <div className="contact-method"><span className="contact-symbol"><Truck size={23}/></span><span><strong>Delivery</strong><small>{siteConfig.delivery}. Confirm fees and timing with us.</small></span></div>
          <div className="contact-method"><span className="contact-symbol"><Facebook size={22}/></span><span><strong>Find us on Facebook</strong><small>{siteConfig.facebookName}</small></span></div>
        </div>
        {siteConfig.location&&<p>{siteConfig.location}</p>}
        <div className="contact-help"><h3>Not sure which piece?</h3><p>Browse the collection and use the reference number on any product to make your inquiry easier.</p><Link href="/collections/" className="gold-action">Browse collections <ArrowRight size={16}/></Link></div>
      </div>
      <ContactForm available={Boolean(process.env.RESEND_API_KEY&&process.env.BEADIVINE_MAIL_FROM)} initialMessage={initialMessage} fromShowroom={Boolean(reference)}/>
    </section>
    <section className="showroom-note" id="about-this-showroom"><p className="eyebrow">About Beadivine</p><h2>Handcrafted elegance.</h2><p>Beadivine creates handmade beaded bags, necklaces, waist beads, ties, bangles and other accessories. We deliver nationwide.</p><p>Explore the gallery, then talk to the maker about a piece you love. Materials, sizes, availability, prices and timing are confirmed before ordering.</p></section>
  </main>;
}
