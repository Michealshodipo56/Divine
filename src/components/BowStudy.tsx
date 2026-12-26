"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionMedia } from "@/lib/motion";

const details = [
  { label: "Centre knot", x: 50, y: 54 },
  { label: "Right wing", x: 69, y: 58 },
  { label: "Outer edge", x: 85, y: 56 },
];

export default function BowStudy({ image, name, slug }: { image: string; name: string; slug: string }) {
  const [stop, setStop] = useState(1);
  const panel = useRef<HTMLDivElement>(null);
  const detail = details[stop];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = motionMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const entry = gsap.fromTo(".study-lens", { scale: 1.06 }, {
        scale: 1, duration: 1.5, ease: "power2.out", paused: true,
        scrollTrigger: { trigger: panel.current, toggleActions: "play pause resume pause" },
      });
      const sequence = gsap.fromTo(".study-companion", { y: 18 }, {
        y: -12, ease: "none", scrollTrigger: { trigger: ".study-pair", start: "top bottom", end: "bottom top", scrub: true },
      });
      return () => { entry.revert(); sequence.revert(); };
    });
    return () => media.revert();
  }, []);

  return <div className="study-pair" ref={panel}>
    <figure className="study-object">
      <div className="study-overview">
        <Image src={image} alt={name} width={736} height={736} preload />
        <span aria-hidden="true" className="study-locator" style={{ left: detail.x + "%", top: (50 + (detail.y - 50) * 1.09) + "%" }} />
      </div>
      <figcaption><Link href={`/products/${slug}/`}>{name} ↗</Link></figcaption>
    </figure>
    <section className="study-panel" aria-label="Inspect the beadwork">
      <div className="study-window">
        <div className="study-lens" style={{ backgroundImage: `url("${image}")`, backgroundPosition: `${(detail.x - 16) / .68}% ${(detail.y - 10) / .8}%` }} />
      </div>
      <div className="study-controls">
        <p className="plate-label" aria-live="polite">Detail {stop+1} / 3 · {detail.label}</p>
        <h2>Follow the lattice</h2>
        <div className="study-track">
          <motion.button whileTap={{ opacity: .65 }} onClick={() => setStop((stop+2)%3)} aria-label="Previous bead detail"><ArrowLeft size={18}/></motion.button>
          <input type="range" aria-label="Beadwork detail" aria-valuetext={detail.label} min="0" max="2" step="1" value={stop} onChange={e => setStop(Number(e.target.value))}/>
          <motion.button whileTap={{ opacity: .65 }} onClick={() => setStop((stop+1)%3)} aria-label="Next bead detail"><ArrowRight size={18}/></motion.button>
        </div>
      </div>
    </section>
  </div>;
}
