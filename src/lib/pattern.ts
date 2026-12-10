import { siteConfig, colorById, type ColorId, type Product } from "./content";
export type Piece = "Necklace" | "Waist Bead Strand" | "Bracelet";
export type Design = { piece: Piece; beads: ColorId[] };
export const MIN_BEADS = 4,
  MAX_BEADS = 72;
export const initialDesign: Design = {
  piece: "Necklace",
  beads: Array.from(
    { length: 32 },
    (_, i) => ["emerald", "emerald", "pearl", "clay"][i % 4] as ColorId,
  ),
};
export function preset(
  count: number,
  colors: ColorId[],
  mode: "alternating" | "blocks" | "repeat",
): ColorId[] {
  const safe = colors.length ? colors : (["emerald"] as ColorId[]);
  return Array.from(
    { length: Math.max(MIN_BEADS, Math.min(MAX_BEADS, count)) },
    (_, i) =>
      safe[
        (mode === "blocks"
          ? Math.floor(i / 4)
          : mode === "repeat"
            ? Math.floor(i / 2)
            : i) % safe.length
      ],
  );
}
export function addBead(design: Design, color: ColorId): Design {
  return design.beads.length >= MAX_BEADS
    ? design
    : { ...design, beads: [...design.beads, color] };
}
export function removeBead(design: Design, index: number): Design {
  return design.beads.length <= MIN_BEADS
    ? design
    : { ...design, beads: design.beads.filter((_, i) => i !== index) };
}
export function recolor(design: Design, index: number, color: ColorId): Design {
  return {
    ...design,
    beads: design.beads.map((c, i) => (i === index ? color : c)),
  };
}
export function moveBead(
  design: Design,
  index: number,
  direction: -1 | 1,
): Design {
  const other = index + direction;
  if (other < 0 || other >= design.beads.length) return design;
  const beads = [...design.beads];
  [beads[index], beads[other]] = [beads[other], beads[index]];
  return { ...design, beads };
}
export function shuffle(
  beads: ColorId[],
  random: () => number = Math.random,
): ColorId[] {
  const result = [...beads];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function positions(
  piece: Piece,
  count: number,
): { x: number; y: number }[] {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    if (piece === "Waist Bead Strand")
      return {
        x: Number((65 + t * 570).toFixed(3)),
        y: Number((210 + Math.sin(t * Math.PI * 2) * 38).toFixed(3)),
      };
    const angle =
      piece === "Bracelet"
        ? -Math.PI / 2 + (i / count) * Math.PI * 2
        : -Math.PI * 0.12 + t * Math.PI * 1.24;
    return {
      x: Number(
        (350 + Math.cos(angle) * (piece === "Bracelet" ? 135 : 220)).toFixed(3),
      ),
      y: Number(
        (175 + Math.sin(angle) * (piece === "Bracelet" ? 135 : 150)).toFixed(3),
      ),
    };
  });
}
export function designSummary(
  design: Design,
  length: string,
  notes: string,
): string {
  const unique = [...new Set(design.beads)]
    .map((c) => colorById(c).name)
    .join(", ");
  return `Hello Beadivine, I would like to discuss a custom design.\nPiece: ${design.piece}\nPreview beads: ${design.beads.length} (illustrative, not a manufacturing count)\nColours: ${unique}\nOrdered pattern: ${design.beads.map((c) => colorById(c).name).join(" / ")}\nPreferred size: ${length.trim() || "Please advise"}\nNotes: ${notes.trim() || "None"}\nThis is a concept proposal. Please confirm materials, sizing, feasibility, price and timing.`;
}
export function productSummary(
  product: Product,
  quantity: number,
  color: string,
  notes: string,
): string {
  return `Hello Beadivine, I would like to discuss this piece.\nPiece: ${product.name}\nReference: ${product.id}\nCategory: ${product.category}\nGallery page: ${siteConfig.url}/products/${product.slug}/\nPhoto: ${siteConfig.url}${product.image}\nQuantity requested: ${Math.min(99, Math.max(1, Math.floor(quantity) || 1))}\nPreferred colour: ${color.trim() || "As shown, if possible"}\nNotes: ${notes.trim() || "None"}\nPlease confirm availability or making options for this design, along with materials, sizing, price and timing. This is an inquiry, not a confirmed order.`;
}
export function whatsappLink(number: string, message: string): string | null {
  return /^[1-9]\d{7,14}$/.test(number)
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : null;
}
