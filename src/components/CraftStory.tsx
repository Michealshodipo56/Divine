"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { homeEditorial } from "@/lib/home";
import gsap from "gsap";
import { motionMedia } from "@/lib/motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bead, BeadDefs } from "./BeadArt";
const chapters = [
  {
    title: "The materials",
    short: "Choose the little things.",
    text: "A colour. A texture. A thread. The possibilities begin before the first bead finds its place.",
  },
  {
    title: "The pattern",
    short: "Give colour a rhythm.",
    text: "Beads settle into rows. A repeating idea starts to become a surface, one small connection at a time.",
  },
  {
    title: "The assembly",
    short: "Let the pattern take shape.",
    text: "Rows connect into panels. A handle curves into place. The flat pattern finds a new dimension.",
  },
  {
    title: "The creation",
    short: "Something extraordinary.",
    text: "All those little decisions, held together in a piece with a personality of its own.",
  },
];
const beads = Array.from({ length: 140 }, (_, i) => {
  const body = i < 105;
  const col = i % 15,
    row = Math.floor(i / 15),
    t = ((i - 105) / 34) * Math.PI;
  return {
    startX: 65 + ((i * 113) % 570),
    startY: 60 + ((i * 71) % 300),
    rowX: 132 + col * 30,
    rowY: 95 + row * 31,
    bagX: body ? 154 + col * 28 : 350 + Math.cos(t) * 109,
    bagY: body ? 215 + row * 24 : 215 - Math.sin(t) * 119,
  };
});
function CraftFrame({
  stage,
  id,
  animated = false,
}: {
  stage: number;
  id: string;
  animated?: boolean;
}) {
  return (
    <div className={`craft-frame craft-frame-${stage}`}>
      <svg
        viewBox="0 0 700 440"
        aria-label={`Illustrative bead construction: ${chapters[stage].title}`}
        role="img"
      >
        <BeadDefs id={id} />
        <path
          className="assembly-thread"
          d="M80 60C70 220 570 80 575 235S175 350 150 405"
          fill="none"
          stroke="#b99f77"
          strokeWidth="1.2"
          opacity={stage === 0 ? 0.8 : 0.15}
        />
        {beads.map((b, i) => {
          const x = stage === 0 ? b.startX : stage === 1 ? b.rowX : b.bagX,
            y = stage === 0 ? b.startY : stage === 1 ? b.rowY : b.bagY;
          return (
            <g
              key={i}
              className={animated ? "construction-bead" : undefined}
              data-index={i}
            >
              <Bead
                x={x}
                y={y}
                r={stage === 1 ? 10 : 11}
                color={i % 15 === 7 ? "pearl" : "emerald"}
                id={id}
              />
            </g>
          );
        })}
      </svg>
      {(animated || stage === 3) && (
        <div className={`finished-bag ${animated ? "animated-finish" : ""}`}>
          <Image
            src={homeEditorial.craft.image}
            alt={homeEditorial.craft.imageAlt}
            fill
            sizes="(max-width: 700px) 90vw, 50vw"
          />
        </div>
      )}
      <span className="craft-frame-label">ILLUSTRATIVE CONSTRUCTION STUDY</span>
    </div>
  );
}
export default function CraftStory() {
  const root = useRef<HTMLElement>(null),
    [active, setActive] = useState(0),
    st = useRef<ScrollTrigger | null>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = motionMedia();
    mm.add(
      "(min-width: 1000px) and (min-height: 520px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          root.current?.classList.add("craft-animated");
          const all = gsap.utils.toArray<SVGGElement>(".construction-bead");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: () =>
                `top ${(document.querySelector(".header")?.getBoundingClientRect().height ?? 80) + 8}px`,
              end: () => `+=${window.innerHeight * 2.2}`,
              invalidateOnRefresh: true,
              pin: true,
              scrub: 0.8,
              onUpdate: (self) =>
                setActive(Math.min(3, Math.floor(self.progress * 4))),
            },
          });
          tl.to(all, {
            x: (i) => beads[i].rowX - beads[i].startX,
            y: (i) => beads[i].rowY - beads[i].startY,
            stagger: { amount: 0.16, from: "start" },
            ease: "power1.inOut",
            duration: 1,
          })
            .to(
              all,
              {
                x: (i) => beads[i].bagX - beads[i].startX,
                y: (i) => beads[i].bagY - beads[i].startY,
                ease: "power1.inOut",
                duration: 1,
              },
              "+=.2",
            )
            .to(
              ".animated-finish",
              { opacity: 1, clipPath: "inset(0% 0 0 0)", duration: 0.8 },
              "+=.25",
            )
            .to(all, { opacity: 0, duration: 0.5 }, "<")
            .to({}, { duration: 0.15 });
          st.current = tl.scrollTrigger ?? null;
        }, root);
        return () => {
          ctx.revert();
          root.current?.classList.remove("craft-animated");
          st.current = null;
        };
      },
    );
    return () => mm.revert();
  }, []);
  return (
    <section className="craft-story" ref={root} id="bead-by-bead">
      <div className="craft-header">
        <p className="eyebrow">BEAD BY BEAD</p>
        <h2>
          Not made in a moment.
          <br />
          <em>Made of many.</em>
        </h2>
      </div>
      <div className="craft-desktop">
        <div className="craft-copy">
          <p className="eyebrow">{chapters[active].title}</p>
          <h3>{chapters[active].short}</h3>
          <p>{chapters[active].text}</p>
          <div className="chapter-nav" aria-label="Construction chapters">
            {chapters.map((c, i) => (
              <button
                key={c.title}
                className={active === i ? "active" : ""}
                aria-label={`Show ${c.title}`}
                aria-pressed={active === i}
                onClick={() => {
                  setActive(i);
                  if (st.current)
                    window.scrollTo({
                      top:
                        st.current.start +
                        (st.current.end - st.current.start) *
                          [0, 0.33, 0.62, 1][i],
                      behavior: "smooth",
                    });
                }}
              >
                <span />
                {c.title}
              </button>
            ))}
          </div>
          <p className="fineprint">
            A simplified digital illustration of beadwork, not documentary
            footage or instructions for constructing this bag.
          </p>
        </div>
        <div className="animated-craft-frame">
          <CraftFrame stage={0} id="craft-animated" animated />
        </div>
        <div className="static-craft-frame">
          <CraftFrame stage={active} id="craft-static" />
        </div>
      </div>
      <div className="craft-mobile">
        {chapters.map((c, i) => (
          <article key={c.title}>
            <CraftFrame stage={i} id={`craft-mobile-${i}`} />
            <p className="eyebrow">{c.title}</p>
            <h3>{c.short}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
