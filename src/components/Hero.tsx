"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motionMedia } from "@/lib/motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bead, BeadDefs } from "./BeadArt";
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = motionMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-line span", {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.13,
          ease: "power3.out",
        });
        gsap.from(".hero-product", {
          y: 65,
          rotate: 8,
          opacity: 0,
          duration: 1.5,
          ease: "power3.out",
          delay: 0.2,
        });
        gsap.from(".hero-thread path", {
          strokeDashoffset: 1800,
          duration: 1.8,
          ease: "power2.inOut",
          delay: 0.1,
        });
        gsap.from(".hero-beads > g", {
          x: (_, el) => Number(el.dataset.offsetX),
          y: (_, el) => Number(el.dataset.offsetY),
          opacity: 0,
          rotate: -90,
          duration: 1.4,
          stagger: 0.09,
          ease: "power3.out",
          delay: 0.4,
        });
        gsap.to(".hero-product-wrap", {
          yPercent: 12,
          rotate: 3,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.to(".hero-thread", {
          y: 85,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);
  const points = [
    { x: 100, y: 410, color: "clay" as const },
    { x: 220, y: 470, color: "pearl" as const },
    { x: 750, y: 60, color: "emerald" as const },
    { x: 1010, y: 620, color: "clay" as const },
    { x: 1190, y: 295, color: "pearl" as const },
    { x: 480, y: 690, color: "emerald" as const },
  ];
  return (
    <section ref={root} className="hero">
      <div className="hero-kicker">
        <span className="eyebrow">HANDCRAFTED BEAD ARTISTRY</span>
        <span className="hero-edition">A world of little possibilities.</span>
      </div>
      <div className="hero-title">
        <h1>
          <span className="hero-line">
            <span>Little pieces.</span>
          </span>
          <span className="hero-line">
            <span>
              <em>Extraordinary</em>
            </span>
          </span>
          <span className="hero-line">
            <span>creations.</span>
          </span>
        </h1>
      </div>
      <svg aria-hidden="true" width="0" height="0" className="hero-bag-filter">
        <defs>
          <filter id="hero-bag-sapphire" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 0.15 0.85 0 0  0 1 0 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
      <div className="hero-product-wrap">
        <div className="hero-product">
          <Image
            src="/images/emerald-bag.webp"
            alt="Editorial concept: a handbag woven from sapphire-blue faceted beads"
            width={1000}
            height={917}
            priority
            sizes="(max-width: 700px) 95vw, 56vw"
          />
          <span className="product-whisper">
            A SINGLE BEAD.
            <br />
            ENDLESS POSSIBILITIES.
          </span>
        </div>
      </div>
      <svg
        className="hero-thread"
        viewBox="0 0 1280 780"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-60 370C80 250 150 580 390 450S615 -25 850 66S1110 180 1080 360S995 611 870 653S484 620 472 780"
          stroke="#718fbc"
          strokeWidth="1.2"
          strokeDasharray="1800"
        />
        <BeadDefs id="hero-glass" />
        <g className="hero-beads">
          {points.map((p, i) => (
            <g
              key={i}
              data-offset-x={i % 2 ? -110 : 90}
              data-offset-y={i % 2 ? 50 : -65}
            >
              <Bead {...p} r={i % 2 ? 13 : 18} id="hero-glass" />
            </g>
          ))}
        </g>
      </svg>
      <div className="hero-bottom">
        <div className="hero-copy">
          <p>
            Every bead has a place.
            <br />
            Every creation has a story.
          </p>
          <div className="button-row">
            <Link className="button primary" href="/collections/">
              Explore the Creations <span className="tiny-bead" />
            </Link>
            <Link className="text-link" href="#the-thread">
              Discover the Craft
            </Link>
          </div>
        </div>
        <div className="hero-footnote">
          <span className="vertical-line" />
          <p>
            SCROLL TO FOLLOW
            <br />
            THE THREAD
          </p>
        </div>
        <span className="hero-disclosure">
          The Sapphire Loop · Editorial concept
        </span>
      </div>
    </section>
  );
}
