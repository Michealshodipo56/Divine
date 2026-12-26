"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  colourStories,
  studioBrief,
  studioContactLink,
  studioOccasions,
  studioPieces,
  studioSuggestions,
} from "@/lib/studio";
import { siteConfig } from "@/lib/content";
import { homePhotoIds } from "@/lib/home";
import { whatsappLink } from "@/lib/pattern";
import styles from "./Playground.module.css";

export default function Playground({ compact = false }: { compact?: boolean }) {
  const [category, setCategory] = useState<string>(studioPieces[0].category);
  const [storyId, setStoryId] = useState<string>(colourStories[0].id);
  const [reference, setReference] = useState(0);
  const [occasion, setOccasion] = useState("");
  const [notes, setNotes] = useState("");
  const piece = studioPieces.find((item) => item.category === category) ?? studioPieces[0];
  const story = colourStories.find((item) => item.id === storyId) ?? colourStories[0];
  const suggestions = studioSuggestions(piece.category, story, compact ? homePhotoIds : []);
  const { product } = suggestions[reference] ?? suggestions[0];
  const summary = studioBrief(product, story, occasion || "Not specified", notes);
  const whatsapp = whatsappLink(siteConfig.whatsapp, summary);
  const headingId = compact ? "home-studio-title" : "studio-title";

  return (
    <section id="bead-table" aria-labelledby={headingId} className={styles.studio}>
      <header className={styles.intro}>
        <div>
          <p className="eyebrow">{compact ? "YOUR DESIGN BRIEF" : "THE DESIGN STUDIO"}</p>
          <h2 id={headingId}>{compact ? <>Choose a <em>direction.</em></> : <>Your design <em>brief.</em></>}</h2>
        </div>
        <p>Start with a piece you love, then tell the maker what you have in mind.</p>
      </header>

      <div className={styles.desk}>
        <div className={styles.options}>
          <div className={styles.pair}>
            <label className={styles.field}>
              Piece
              <select aria-label="Piece" value={category} onChange={(event) => {
                setCategory(event.target.value);
                setReference(0);
              }}>
                {studioPieces.map((item) => (
                  <option key={item.category} value={item.category}>{item.label}</option>
                ))}
              </select>
            </label>
            <div className={styles.paletteHeading}>
              <span>Colour study</span>
              <strong>{story.name}</strong>
            </div>
          </div>
          <div className={styles.colourWall} role="group" aria-label="Colour palette">
            {colourStories.map(item=><button type="button" key={item.id} aria-pressed={item.id===storyId}
                aria-label={item.name} onClick={()=>{setStoryId(item.id);setReference(0);}}>
                <span className={styles.beadStack} aria-hidden="true">
                  {item.colours.map(colour=><i key={colour} style={{background:colour}}/>)}
                </span>
                <span>{item.name}</span>
              </button>)}
          </div>
          <p className={styles.palette}>
            <span aria-hidden="true" className={styles.beads}>
              {story.colours.map((colour) => <i key={colour} style={{ backgroundColor: colour }} />)}
            </span>
            {story.note}
          </p>
        </div>

        <figure className={styles.reference}>
          <div className={styles.photo}>
            <Image key={product.id} src={product.image} alt={product.imageAlt} fill
              sizes="(max-width: 720px) 92vw, (max-width: 1200px) 45vw, 520px" />
          </div>
          <figcaption className={styles.caption}>
            <div>
              <p className="eyebrow">GALLERY INSPIRATION</p>
              <Link className={styles.photoLink} href={`/products/${product.slug}/`}>
                {product.name} <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            {suggestions.length > 1 && (
              <div className={styles.thumbs} role="group" aria-label="Gallery references">
                {suggestions.map(({ product: option }, index) => (
                  <button key={option.id} type="button" aria-pressed={reference === index}
                    aria-label={`Use ${option.name} as reference`} onClick={() => setReference(index)}>
                    <Image src={option.thumbnail} alt="" width={44} height={44} />
                  </button>
                ))}
              </div>
            )}
          </figcaption>
        </figure>

        <div className={styles.details}>
          <label className={styles.field}>
            <span>Occasion <small>(optional)</small></span>
            <select value={occasion} onChange={(event) => setOccasion(event.target.value)}>
              <option value="">Choose an occasion</option>
              {studioOccasions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className={styles.field}>
            <span>Anything else? <small>(optional)</small></span>
            <textarea rows={3} maxLength={500} value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Outfit colours, a size, or when you need it…" />
          </label>
          <div className={styles.actions}>
            <Link className="button primary" href={studioContactLink(product, summary)}>
              Continue by email <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            {whatsapp && (
              <a className={styles.whatsapp} href={whatsapp} target="_blank" rel="noreferrer">
                Ask on WhatsApp
              </a>
            )}
          </div>
          <p className={styles.help}>Your photo reference and notes are included. Review the message before sending.</p>
        </div>
      </div>
    </section>
  );
}
