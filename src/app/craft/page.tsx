import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Gem, Hand, ShieldCheck } from "lucide-react";
import PhotoPlate from "@/components/PhotoPlate";
export const metadata: Metadata = { title: "Our Craft", description:"Discover Beadivine’s beadwork, learn how to choose and care for your accessories, and explore the actual collection." };

const studies=[
  {id:"BD-0042",name:"Pattern & colour",title:"A pattern that makes the piece",copy:"The contrasting rows of beads on this tie create its graphic pattern. For an outfit, choose a colour combination that complements the fabric and occasion."},
  {id:"BD-0052",name:"Shape & structure",title:"Every detail has a purpose",copy:"The open shapes in this beaded belt give it rhythm, while the solid borders frame the design. Ask about length, fit and the way the piece fastens before ordering."},
  {id:"BD-0076",name:"Finishing details",title:"A silhouette worth noticing",copy:"The scalloped edge of this collar creates a distinctive shape around the neckline. Consider how its shape and length sit against your clothing."},
];

export default function Craft(){
 return <main id="main" className="craft-notebook craft-guide page-width">
   <div className="craft-cover"><div className="craft-cover-copy"><p className="eyebrow">Our Craft</p><h1>Beauty in the <em>details.</em></h1><p>Every bead contributes to the texture, pattern and character of a finished piece. Discover the details to look for when choosing a Beadivine accessory, and how to care for a piece you love.</p><Link className="gold-action" href="/collections/">Explore the collection <ArrowRight/></Link></div><div className="craft-cover-photo"><Image src="/images/portfolio/bd-0070.webp" alt="Pearl-drop necklace with delicate scalloped beadwork from the Beadivine collection" fill sizes="(max-width:760px) 94vw, 46vw" priority/></div></div>
   <div className="craft-study-header"><p className="eyebrow">Look closer</p><h2>What makes a piece special?</h2><p>Three examples from the gallery. Select a photograph to see its product details and reference.</p></div>
   <div className="craft-study-list">{studies.map(study=><article key={study.id} className="craft-study"><PhotoPlate id={study.id}/><div><p className="eyebrow">{study.name}</p><h3>{study.title}</h3><p>{study.copy}</p></div></article>)}</div>
   <div className="craft-care"><div><p className="eyebrow">Keep it beautiful</p><h2>Caring for your beadwork.</h2><p>These are general care tips. Ask Beadivine about the specific materials of your piece.</p></div><div className="care-tips"><article><Gem/><h3>Store separately</h3><p>Use a soft pouch to prevent scratches and tangling.</p></article><article><Hand/><h3>Handle gently</h3><p>Avoid pulling on bead strands or placing heavy items on a bag.</p></article><article><ShieldCheck/><h3>Protect the finish</h3><p>Keep away from perfume, harsh chemicals and prolonged moisture. Use a soft dry cloth, unless the maker recommends otherwise.</p></article></div></div>
   <aside className="craft-invite"><div><h2>Found a piece you love?</h2><p>Ask about availability, colours, fit, pricing or care before ordering.</p></div><div><Link className="gold-action" href="/collections/">Browse collections <ArrowRight/></Link> <Link className="plain-craft-action" href="/contact/">Contact us <ArrowRight size={16}/></Link></div></aside>
 </main>;
}
