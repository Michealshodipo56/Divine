"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { motionMedia } from "@/lib/motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { railProducts, collections } from "@/lib/content";
import { ProductVisual } from "./ProductVisual";
import { InquiryButton } from "./Inquiry";
const display = railProducts;
export default function CreationRail() {
  const root = useRef<HTMLElement>(null),
    viewport = useRef<HTMLDivElement>(null),
    track = useRef<HTMLDivElement>(null),
    trigger = useRef<ScrollTrigger | null>(null),
    [active, setActive] = useState(0);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = motionMedia();
    mm.add(
      "(min-width: 1000px) and (min-height: 520px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const distance = () =>
            Math.max(
              0,
              (track.current?.scrollWidth ?? 0) -
                (viewport.current?.clientWidth ?? 0),
            );
          if (viewport.current) viewport.current.scrollLeft = 0;
          root.current?.classList.add("rail-pinned");
          const tween = gsap.to(track.current, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: () =>
                `top ${(document.querySelector(".header")?.getBoundingClientRect().height ?? 80) + 8}px`,
              end: () =>
                `+=${Math.max(window.innerHeight * 2, distance() * 0.85)}`,
              pin: true,
              scrub: 0.7,
              invalidateOnRefresh: true,
              onUpdate: (self) =>
                setActive(Math.round(self.progress * (display.length - 1))),
            },
          });
          trigger.current = tween.scrollTrigger ?? null;
        }, root);
        return () => {
          ctx.revert();
          root.current?.classList.remove("rail-pinned");
          trigger.current = null;
        };
      },
    );
    return () => mm.revert();
  }, []);
  const go = (index: number) => {
    const next = Math.max(0, Math.min(display.length - 1, index));
    const st = trigger.current;
    if (st)
      window.scrollTo({
        top: st.start + ((st.end - st.start) * next) / (display.length - 1),
        behavior: "smooth",
      });
    else {
      const card = track.current?.children[next] as HTMLElement;
      viewport.current?.scrollTo({
        left: card?.offsetLeft ?? 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
    setActive(next);
  };
  return (
    <section ref={root} className="creation-rail" id="creation-rail">
      <div className="rail-heading">
        <div>
          <p className="eyebrow">THE CREATION RAIL</p>
          <h2>
            Find your <em>kind of lovely.</em>
          </h2>
        </div>
        <div className="rail-controls">
          <span className="small-text">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(display.length).padStart(2, "0")}
          </span>
          <button
            className="icon-button"
            aria-label="Previous creation"
            disabled={active === 0}
            onClick={() => go(active - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            className="icon-button"
            aria-label="Next creation"
            disabled={active === display.length - 1}
            onClick={() => go(active + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div
        ref={viewport}
        className="rail-viewport"
        onScroll={() => {
          if (!trigger.current && viewport.current && track.current) {
            const children = [...track.current.children] as HTMLElement[];
            const i = children.reduce(
              (best, el, index) =>
                Math.abs(el.offsetLeft - viewport.current!.scrollLeft) <
                Math.abs(
                  children[best].offsetLeft - viewport.current!.scrollLeft,
                )
                  ? index
                  : best,
              0,
            );
            setActive(i);
          }
        }}
      >
        <div ref={track} className="rail-track">
          {display.map((p, i) => (
            <article
              className={`rail-piece rail-piece-${i}`}
              key={p.id}
              onFocusCapture={() => {
                if (active !== i) go(i);
              }}
            >
              <div className="suspension">
                <span />
                <span />
              </div>
              <Link
                className="rail-visual-link"
                href={`/products/${p.slug}/`}
                aria-label={`Explore ${p.name}`}
              >
                <ProductVisual product={p} className="rail-photo" />
              </Link>
              <div className="rail-details">
                <div>
                  <p className="eyebrow">
                    {collections.find((c) => c.slug === p.category)?.short}
                  </p>
                  <Link href={`/products/${p.slug}/`}>
                    <h3>{p.name}</h3>
                  </Link>
                </div>
                <InquiryButton
                  product={p}
                  className="text-button request-link"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="rail-bottom">
        <span className="rail-progress">
          <span
            style={{ width: `${((active + 1) / display.length) * 100}%` }}
          />
        </span>
        <Link className="text-link" href="/collections/">
          Explore all creations <span className="tiny-bead" />
        </Link>
      </div>
    </section>
  );
}
