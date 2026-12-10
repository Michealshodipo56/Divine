"use client";
import { useId, useState } from "react";
import Link from "next/link";
import {
  Minus,
  Plus,
  RotateCcw,
  Undo2,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import { palette, colorById, type ColorId } from "@/lib/content";
import {
  addBead,
  designSummary,
  initialDesign,
  MAX_BEADS,
  MIN_BEADS,
  moveBead,
  positions,
  preset,
  recolor,
  removeBead,
  shuffle,
  type Design,
  type Piece,
} from "@/lib/pattern";
import { Bead, BeadDefs } from "./BeadArt";
import { ShareSummary } from "./Inquiry";
const pieces: Piece[] = ["Necklace", "Waist Bead Strand", "Bracelet"];
export default function Playground({ compact = false }: { compact?: boolean }) {
  const uid = useId().replace(/:/g, ""),
    [design, setDesign] = useState<Design>(initialDesign),
    [history, setHistory] = useState<Design[]>([]),
    [selected, setSelected] = useState<number | null>(null),
    [activeColor, setActiveColor] = useState<ColorId>("emerald"),
    [patternColors, setPatternColors] = useState<ColorId[]>([
      "emerald",
      "pearl",
      "clay",
    ]),
    [length, setLength] = useState(""),
    [notes, setNotes] = useState(""),
    [share, setShare] = useState(false),
    [announcement, setAnnouncement] = useState("");
  const commit = (next: Design, message: string) => {
    if (next === design) return;
    setHistory((h) => [...h.slice(-39), design]);
    setDesign(next);
    setAnnouncement(message);
  };
  const apply = (mode: "alternating" | "blocks" | "repeat") => {
    commit(
      { ...design, beads: preset(design.beads.length, patternColors, mode) },
      `${mode} pattern applied.`,
    );
  };
  const pts = positions(design.piece, design.beads.length);
  const path =
    pts.map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`).join(" ") +
    (design.piece === "Bracelet" ? "Z" : "");
  const changeColor = (color: ColorId) => {
    setActiveColor(color);
    if (selected !== null)
      commit(
        recolor(design, selected, color),
        `Bead ${selected + 1} changed to ${colorById(color).name}.`,
      );
  };
  const togglePattern = (color: ColorId) =>
    setPatternColors((p) =>
      p.includes(color)
        ? p.length === 1
          ? p
          : p.filter((c) => c !== color)
        : [...p, color],
    );
  return (
    <div className={`playground ${compact ? "compact" : ""}`} id="bead-table">
      <div className="playground-intro">
        <div>
          <p className="eyebrow">THE BEAD PLAYGROUND</p>
          <h2>
            A little play.
            <br />
            <em>A piece of you.</em>
          </h2>
        </div>
        <p>
          Pick a colour. Find your rhythm.
          <br />
          String together something that feels like you.
        </p>
        {compact && (
          <Link className="text-link" href="/playground/">
            Enter the full playground <span className="tiny-bead" />
          </Link>
        )}
      </div>
      <div className="beading-table">
        <div className="design-stage">
          <div className="stage-heading">
            <span className="eyebrow">YOUR DESIGN TABLE</span>
            <span className="small-text" aria-live="polite">
              {design.beads.length} beads · {design.piece}
            </span>
          </div>
          <svg
            className={`design-preview piece-${design.piece.split(" ")[0].toLowerCase()}`}
            viewBox="0 0 700 400"
            aria-label={`${design.piece} preview. Select a bead to edit its colour or position.`}
            role="group"
          >
            <BeadDefs id={`gradient-${uid}`} />
            <path d={path} fill="none" stroke="#bca17a" strokeWidth="1.5" />
            {pts.map((p, i) => (
              <g
                key={i}
                className={`interactive-bead ${selected === i ? "selected" : ""}`}
                role="button"
                tabIndex={
                  selected === i || (selected === null && i === 0) ? 0 : -1
                }
                aria-label={`Bead ${i + 1}, ${colorById(design.beads[i]).name}`}
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(i);
                  }
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const next =
                      (i +
                        (e.key === "ArrowRight" ? 1 : -1) +
                        design.beads.length) %
                      design.beads.length;
                    setSelected(next);
                    const target =
                      e.currentTarget.parentElement?.querySelectorAll<SVGGElement>(
                        ".interactive-bead",
                      )[next];
                    target?.focus();
                  }
                }}
              >
                <circle cx={p.x} cy={p.y} r="19" fill="transparent" />
                <circle
                  className="selection-ring"
                  cx={p.x}
                  cy={p.y}
                  r="17"
                  fill="none"
                  stroke="#332536"
                  strokeDasharray="2 3"
                />
                <g className="preview-bead">
                  <Bead
                    {...p}
                    r={design.piece === "Bracelet" ? 10 : 9.5}
                    color={design.beads[i]}
                    id={`gradient-${uid}`}
                  />
                </g>
              </g>
            ))}
          </svg>
          <div className="stage-caption">
            <span>
              {selected === null
                ? "Touch a bead to make it yours."
                : `Bead ${selected + 1} selected · ${colorById(design.beads[selected] ?? activeColor).name}`}
            </span>
            <span>CONCEPT PREVIEW</span>
          </div>
          <div className="bead-edit-tools">
            <label className="bead-number">
              Edit bead
              <input
                aria-label="Select bead number"
                type="number"
                min="1"
                max={design.beads.length}
                value={selected === null ? "" : selected + 1}
                placeholder="—"
                onChange={(e) => {
                  const i = Number(e.target.value) - 1;
                  setSelected(
                    e.target.value && i >= 0 && i < design.beads.length
                      ? i
                      : null,
                  );
                }}
              />
            </label>
            <button
              className="button small"
              disabled={design.beads.length >= MAX_BEADS}
              onClick={() => {
                commit(
                  addBead(design, activeColor),
                  "A bead slides onto your strand.",
                );
                setSelected(design.beads.length);
              }}
            >
              <Plus size={16} /> Add bead
            </button>
            <button
              className="button small"
              disabled={design.beads.length <= MIN_BEADS}
              onClick={() => {
                commit(
                  removeBead(design, selected ?? design.beads.length - 1),
                  "Bead removed.",
                );
                setSelected(null);
              }}
            >
              <Minus size={16} /> Remove
            </button>
            <button
              className="icon-button"
              disabled={selected === null || selected === 0}
              aria-label="Move selected bead left"
              onClick={() => {
                if (selected !== null) {
                  commit(moveBead(design, selected, -1), "Bead moved left.");
                  setSelected(selected - 1);
                }
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="icon-button"
              disabled={
                selected === null || selected === design.beads.length - 1
              }
              aria-label="Move selected bead right"
              onClick={() => {
                if (selected !== null) {
                  commit(moveBead(design, selected, 1), "Bead moved right.");
                  setSelected(selected + 1);
                }
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="table-foot">
            <p>
              Digital colours and bead counts are illustrative.
              <br />
              The maker confirms materials, fit and feasibility.
            </p>
            <div>
              <button
                className="text-button"
                disabled={!history.length}
                onClick={() => {
                  const prev = history.at(-1);
                  if (prev) {
                    setDesign(prev);
                    setHistory((h) => h.slice(0, -1));
                    setSelected(null);
                    setAnnouncement("Last change undone.");
                  }
                }}
              >
                <Undo2 size={15} /> Undo
              </button>
              <button
                className="text-button"
                onClick={() => {
                  commit(initialDesign, "Design reset.");
                  setSelected(null);
                }}
              >
                <RotateCcw size={15} /> Reset
              </button>
            </div>
          </div>
        </div>
        <div className="design-controls">
          <fieldset>
            <legend>Choose your piece</legend>
            <div className="piece-options">
              {pieces.map((p) => (
                <button
                  key={p}
                  className={design.piece === p ? "active" : ""}
                  aria-pressed={design.piece === p}
                  onClick={() => {
                    commit({ ...design, piece: p }, `${p} selected.`);
                    setSelected(null);
                  }}
                >
                  {p === "Waist Bead Strand" ? "Waist beads" : p}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>
              {selected === null
                ? "Choose a bead colour"
                : `Colour bead ${selected + 1}`}
            </legend>
            <div className="colour-palette">
              {palette.map((c) => (
                <button
                  key={c.id}
                  style={{ "--swatch": c.hex } as React.CSSProperties}
                  aria-label={`${c.name} bead colour`}
                  title={c.name}
                  aria-pressed={activeColor === c.id}
                  className={activeColor === c.id ? "active" : ""}
                  onClick={() => changeColor(c.id)}
                >
                  <span />
                  {activeColor === c.id && <Check size={14} />}
                </button>
              ))}
            </div>
            <p className="small-text">
              {colorById(activeColor).name} ·{" "}
              {selected === null
                ? "used for new beads"
                : "applied to selected bead"}
            </p>
          </fieldset>
          <fieldset>
            <legend>Find your rhythm</legend>
            <p className="control-hint">
              Choose colours for the pattern, in this order.
            </p>
            <div className="pattern-colours">
              {palette.map((c) => (
                <label key={c.id} title={c.name}>
                  <input
                    type="checkbox"
                    checked={patternColors.includes(c.id)}
                    onChange={() => togglePattern(c.id)}
                  />
                  <span style={{ backgroundColor: c.hex }}>
                    {patternColors.includes(c.id)
                      ? patternColors.indexOf(c.id) + 1
                      : ""}
                  </span>
                  <span className="sr-only">{c.name} in pattern</span>
                </label>
              ))}
            </div>
            <div className="pattern-actions">
              <button onClick={() => apply("alternating")}>Alternate</button>
              <button onClick={() => apply("blocks")}>Colour blocks</button>
              <button onClick={() => apply("repeat")}>Repeat pairs</button>
              <button
                onClick={() =>
                  commit(
                    { ...design, beads: shuffle(design.beads) },
                    "Colours shuffled.",
                  )
                }
              >
                <Shuffle size={14} /> Shuffle
              </button>
            </div>
          </fieldset>
          <button
            className="button primary share-design"
            aria-expanded={share}
            aria-controls={`design-summary-${uid}`}
            onClick={() => setShare(!share)}
          >
            {share ? "Close design summary" : "Share your design"}
            <span className="tiny-bead" />
          </button>
          <p className="fineprint">
            An idea to discuss. Entirely yours to imagine.
          </p>
        </div>
      </div>
      <p className="sr-only" role="status">
        {announcement}
      </p>
      {share && (
        <section
          className="design-share"
          id={`design-summary-${uid}`}
          aria-label="Your custom design inquiry"
        >
          <div>
            <p className="eyebrow">READY TO TALK COLOUR?</p>
            <h3>Keep the idea going.</h3>
            <label>
              Preferred length / size (optional)
              <input
                maxLength={100}
                value={length}
                onChange={(e) => setLength(e.target.value)}
                placeholder="e.g. 45 cm, or ask for sizing advice"
              />
            </label>
            <label>
              Your notes (optional)
              <textarea
                maxLength={1000}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about your idea…"
                rows={3}
              />
            </label>
          </div>
          <ShareSummary
            summary={designSummary(design, length, notes)}
            id={`custom-summary-${uid}`}
          />
        </section>
      )}
    </div>
  );
}
