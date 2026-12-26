import Link from "next/link";
import BowStudy from "@/components/BowStudy";
import PhotoPlate from "@/components/PhotoPlate";
import { collections, productById } from "@/lib/content";

export default function Home() {
  const bow = productById("BD-0038");
  return <main id="main" className="openwork">
    <section className="study page-width">
      <header className="study-heading"><h1>A study in <em>openwork.</em></h1><Link className="plate-label" href="/collections/bows/">Bows / {bow.id}</Link></header>
      <BowStudy image={bow.image} name={bow.name} slug={bow.slug} />
    </section>
    <section className="page-width collection-study">
      <div className="index-title"><h2>More ways to wear a line</h2><Link className="text-action" href="/collections/">All collections ↗</Link></div>
      <div className="index-layout">
        <div className="paired-plates"><PhotoPlate id="BD-0052"/><PhotoPlate id="BD-0076" className="study-companion"/></div>
        <nav className="collection-lines" aria-label="Browse collections">{collections.filter(c=>!c.hidden).map(c=><Link key={c.slug} href={`/collections/${c.slug}/`}><span>{c.slug === "bags" ? "Bags, purses & pouches" : c.name}</span><span aria-hidden="true">↗</span></Link>)}</nav>
      </div>
    </section>
    <section className="craft-band"><div className="page-width craft-band-inner"><div><p className="plate-label">Craft notes</p><h2><em>When a row turns</em></h2><p>Look along the diagonal of a beaded tie.</p><Link className="text-action" href="/craft/">Explore the craft ↗</Link></div><PhotoPlate id="BD-0042"/></div></section>
    <section className="page-width studio-invite"><h2>Which detail would you keep?</h2><Link className="text-action" href="/playground/">Bring a shape, a colour or a favourite piece to the design studio ↗</Link></section>
  </main>;
}
