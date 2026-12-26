"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { families, colorById } from "@/lib/content";
import { BeadDefs } from "./BeadArt";
export default function PatternWall() {
  const [active, setActive] = useState(0),
    id = useId().replace(/:/g, "");
  const family = families[active];
  return (
    <section className="pattern-wall section-space">
      <div className="pattern-art">
        <svg
          viewBox="0 0 660 460"
          role="img"
          aria-label={`Illustrative ${family.name} woven bead palette`}
        >
          <BeadDefs id={`wall-${id}`} />
          {Array.from({ length: 209 }, (_, i) => {
            const x = i % 19,
              y = Math.floor(i / 19);
            const index =
              (Math.abs(x - 9) + Math.abs(y - 5)) % 6 < 2
                ? 1
                : (x + y) % 4 === 0
                  ? 2
                  : 0;
            return (
              <g key={i}>
                <circle
                  cx={34 + x * 33}
                  cy={55 + y * 34}
                  r="13"
                  fill={colorById(family.colors[index]).hex}
                />
                <circle
                  cx={34 + x * 33}
                  cy={55 + y * 34}
                  r="13"
                  fill={`url(#wall-${id})`}
                />
                <circle
                  cx={31 + x * 33}
                  cy={51 + y * 34}
                  r="2"
                  fill="white"
                  opacity=".65"
                />
              </g>
            );
          })}
        </svg>
        <span className="asset-label">ILLUSTRATIVE PALETTE EXPLORER</span>
      </div>
      <div className="pattern-copy">
        <p className="eyebrow">THE LIVING PATTERN WALL</p>
        <h2>
          A colour story,
          <br />
          <em>waiting to happen.</em>
        </h2>
        <p>
          Some colours just belong together. Find the ones that speak your
          language.
        </p>
        <div className="family-options" aria-label="Colour families">
          {families.map((f, i) => (
            <button
              key={f.name}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={active === i ? "active" : ""}
            >
              <span className="family-swatches">
                {f.colors.map((c) => (
                  <span key={c} style={{ background: colorById(c).hex }} />
                ))}
              </span>
              {f.name}
            </button>
          ))}
        </div>
        <p className="palette-description" aria-live="polite">
          {family.text}
        </p>
        <Link className="text-link" href="/collections/">
          Explore the collections <span className="tiny-bead" />
        </Link>
      </div>
    </section>
  );
}
