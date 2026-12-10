import { siteConfig } from "@/lib/content";
export default function BusinessIntro() {
  return (
    <section className="business-intro" aria-label="About Beadivine">
      <div>
        <p className="eyebrow">{siteConfig.descriptor}</p>
        <p className="business-delivery">
          <span className="tiny-bead" />
          {siteConfig.delivery}
        </p>
      </div>
      <div>
        <p className="business-intro-copy">A little elegance, made by hand.</p>
        <ul aria-label="Beadivine products">
          {siteConfig.productTypes.map((type) => (
            <li key={type}>{type}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
