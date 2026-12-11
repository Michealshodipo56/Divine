"use client";
import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, Mail, X } from "lucide-react";
import {
  colourStories,
  studioBrief,
  studioContactLink,
  studioOccasions,
  studioPieces,
  studioSuggestions,
  type ColourStory,
} from "@/lib/studio";
import { homePhotoIds } from "@/lib/home";
import { ShareSummary } from "./Inquiry";

export default function Playground({ compact = false }: { compact?: boolean }) {
  const [piece, setPiece] = useState<(typeof studioPieces)[number]>(
    studioPieces[0],
  );
  const [story, setStory] = useState<ColourStory>(colourStories[0]);
  const [reference, setReference] = useState(0);
  const [occasion, setOccasion] = useState<string>(studioOccasions[0]);
  const [notes, setNotes] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const suggestions = studioSuggestions(
    piece.category,
    story,
    compact ? homePhotoIds : [],
  );
  const selected = suggestions[reference] ?? suggestions[0];
  const product = selected.product;
  const summary = studioBrief(product, story, occasion, notes);
  const mood = {
    "--studio-paper": story.background,
    "--studio-ink": story.ink,
    "--studio-accent": story.colours[0],
  } as CSSProperties;

  return (
    <div className="style-studio" id="bead-table" style={mood}>
      <div className="studio-intro">
        <div>
          <p className="eyebrow">THE DESIGN STUDIO</p>
          <h2>
            Your occasion.
            <br />
            <em>Your kind of beautiful.</em>
          </h2>
        </div>
        <div className="studio-intro-copy">
          <p>
            A bag for a big day. A gift that feels personal.
            <br />
            Let’s find the little details that make it yours.
          </p>
          {compact && (
            <Link className="text-link" href="/playground/">
              Spend a moment in the studio
            </Link>
          )}
        </div>
      </div>
      <div className="studio-desk">
        <div className="studio-board">
          <div className="studio-board-heading">
            <span className="eyebrow">YOUR INSPIRATION BOARD</span>
            <span className="studio-board-label">
              Photo + palette + your idea
            </span>
          </div>
          <div className="studio-composition">
            <div className="studio-orbit" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <span className="studio-board-word" aria-hidden="true">
              {story.id === "garden"
                ? "bloom."
                : story.id === "pearl"
                  ? "glow."
                  : story.id === "berry"
                    ? "blush."
                    : "bold."}
            </span>
            <div className="studio-photo-paper" key={product.id}>
              <div className="studio-photo">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 767px) 70vw, 34vw"
                />
              </div>
              <div className="studio-photo-caption">
                <span>FROM THE BEADIVINE GALLERY</span>
                <strong>{product.name}</strong>
                <Link
                  href={`/products/${product.slug}/`}
                  aria-label={`See details of ${product.name}`}
                >
                  <span>View</span>
                </Link>
              </div>
            </div>
            <div className="studio-palette-card" key={story.id}>
              <span className="eyebrow">THE COLOUR STORY</span>
              <div className="studio-palette-strips" aria-hidden="true">
                {story.colours.map((colour) => (
                  <span key={colour} style={{ background: colour }} />
                ))}
              </div>
              <span>{story.name}</span>
              <small>{story.note}</small>
            </div>
          </div>
          <div className="studio-reference-tray">
            <div>
              <span className="eyebrow">FIND YOUR STARTING POINT</span>
              <p>Choose a photo to guide the maker.</p>
            </div>
            <div
              className="studio-reference-photos"
              role="group"
              aria-label="Choose a gallery inspiration"
            >
              {suggestions.map(({ product: p }, index) => (
                <button
                  key={p.id}
                  className={reference === index ? "active" : ""}
                  onClick={() => setReference(index)}
                  aria-label={`Use ${p.name} as inspiration`}
                  aria-pressed={reference === index}
                >
                  <Image src={p.thumbnail} alt="" width={64} height={74} />
                  {reference === index && (
                    <span>
                      <Check size={11} />
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="studio-reference-arrows">
              <button
                className="icon-button"
                aria-label="Previous inspiration"
                onClick={() =>
                  setReference(
                    (reference + suggestions.length - 1) % suggestions.length,
                  )
                }
              >
                <ChevronLeft size={17} />
              </button>
              <button
                className="icon-button"
                aria-label="Next inspiration"
                onClick={() =>
                  setReference((reference + 1) % suggestions.length)
                }
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
          <p className="studio-photo-note" role="status">
            {selected.colourMatch
              ? "A gallery piece with colours in this story."
              : "A shape to start with. Ask the maker about your chosen colours."}{" "}
            Photos show existing designs; your colour story is a direction to
            discuss.
          </p>
        </div>
        <div className="studio-choices">
          <fieldset>
            <legend>
              <span>01</span> What are you dreaming of?
            </legend>
            <div className="studio-piece-options">
              {studioPieces.map((p) => (
                <button
                  key={p.category}
                  aria-pressed={piece.category === p.category}
                  className={piece.category === p.category ? "active" : ""}
                  onClick={() => {
                    setPiece(p);
                    setReference(0);
                  }}
                >
                  {p.name}
                  {piece.category === p.category ? (
                    <Check size={14} />
                  ) : (
                    <span className="studio-choice-dot" />
                  )}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>
              <span>02</span> Set the feeling.
            </legend>
            <div className="studio-story-options">
              {colourStories.map((s) => (
                <button
                  key={s.id}
                  aria-pressed={story.id === s.id}
                  className={story.id === s.id ? "active" : ""}
                  onClick={() => {
                    setStory(s);
                    setReference(0);
                  }}
                >
                  <span className="studio-story-dots" aria-hidden="true">
                    {s.colours.map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                  </span>
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="studio-occasion">
            <legend>
              <span>03</span> Make it personal.
            </legend>
            <label
              htmlFor={
                compact ? "home-studio-occasion" : "full-studio-occasion"
              }
            >
              What’s the occasion?
            </label>
            <select
              id={compact ? "home-studio-occasion" : "full-studio-occasion"}
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
            >
              {studioOccasions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </fieldset>
          <div className="studio-next">
            <button
              className="button primary"
              onClick={() => dialog.current?.showModal()}
            >
              Build my request
              <span className="tiny-bead" />
            </button>
            <p>Inspiration → your brief → the maker’s advice.</p>
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="studio-request-dialog"
        aria-label="Your design request"
      >
        <button
          className="dialog-close icon-button"
          aria-label="Close design request"
          onClick={() => dialog.current?.close()}
        >
          <X size={20} />
        </button>
        <p className="eyebrow">LET’S MAKE IT PERSONAL</p>
        <h3>
          A little idea.
          <br />
          <em>A beautiful beginning.</em>
        </h3>
        <div className="studio-request-reference">
          <Image src={product.thumbnail} alt="" width={65} height={75} />
          <div>
            <strong>
              {piece.label} · {story.name}
            </strong>
            <p>
              {occasion} · {product.id}
            </p>
          </div>
        </div>
        <label className="studio-notes">
          What would make this yours? <span>(optional)</span>
          <textarea
            rows={3}
            maxLength={500}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Your outfit colours, preferred size, date needed, or a detail you love…"
          />
        </label>
        <ShareSummary
          summary={summary}
          id={compact ? "home-studio-summary" : "full-studio-summary"}
        />
        <Link
          className="button studio-email"
          href={studioContactLink(product, summary)}
        >
          <Mail size={16} /> Continue by email
        </Link>
        <p className="fineprint">
          Your choices and photo reference will be added to the email form. You
          can review everything before sending.
        </p>
      </dialog>
    </div>
  );
}
