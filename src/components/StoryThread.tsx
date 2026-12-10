"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motionMedia } from "@/lib/motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bead, BeadDefs } from "./BeadArt";
export default function StoryThread() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = motionMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".story-path", {
          strokeDashoffset: 1600,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 1,
          },
        });
        gsap.utils
          .toArray<HTMLElement>(".thread-statement")
          .forEach((el, i) => {
            gsap.from(el.querySelector(".statement-text"), {
              clipPath: "inset(0 0 100% 0)",
              y: 25,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 80%" },
            });
            gsap.from(el.querySelector(".story-bead"), {
              x: i % 2 ? -80 : 80,
              rotate: 80,
              opacity: 0,
              duration: 0.9,
              scrollTrigger: { trigger: el, start: "top 80%" },
            });
          });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} className="story-thread section-space" id="the-thread">
      <div className="section-caption">
        <span className="eyebrow">FROM A SINGLE BEAD</span>
        <span>There’s a little wonder in the making.</span>
      </div>
      <svg
        className="story-thread-line"
        viewBox="0 0 1200 750"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="story-path"
          d="M590 -10C570 140 120 10 240 230S1100 150 960 440S420 470 610 760"
          fill="none"
          stroke="#91a58b"
          strokeWidth="1"
          strokeDasharray="1600"
        />
      </svg>
      <div className="thread-statements">
        {[
          ["One bead.", "A beginning."],
          ["One pattern.", "A possibility."],
          ["One creation.", "Entirely yours."],
        ].map(([title, desc], i) => (
          <div className="thread-statement" key={title}>
            <svg className="story-bead" viewBox="0 0 80 80" aria-hidden="true">
              <BeadDefs id={`story-${i}`} />
              <Bead
                x={40}
                y={40}
                r={27}
                color={i === 0 ? "clay" : i === 1 ? "emerald" : "pearl"}
                id={`story-${i}`}
              />
            </svg>
            <div className="statement-text">
              <h2>{title}</h2>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
