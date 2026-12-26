import { products, siteConfig, type Category, type Product } from "./content";

export const studioPieces = [
  { category: "bags", name: "A bag", label: "Beaded bag" },
  { category: "necklaces", name: "A necklace", label: "Necklace" },
  {
    category: "mens-neck-beads",
    name: "Men’s neck beads",
    label: "Men’s neck beads",
  },
  { category: "waist-beads", name: "Waist beads", label: "Waist beads" },
  { category: "ties", name: "A beaded tie", label: "Beaded tie" },
  {
    category: "bangles",
    name: "Bangles & bracelets",
    label: "Bangle or bracelet",
  },
] as const;

export const colourStories = [
  {
    id: "garden",
    name: "Sapphire tide",
    note: "Deep blues. A little gold.",
    colours: ["#224a80", "#80a3d1", "#dbc595"],
    background: "#dce6f4",
    ink: "#294670",
    words: ["sapphire", "blue", "navy", "cobalt"],
  },
  {
    id: "pearl",
    name: "Pearl & champagne",
    note: "Soft light. Quiet elegance.",
    colours: ["#ece5d6", "#cfb57e", "#ae9677"],
    background: "#e9dfce",
    ink: "#685339",
    words: ["pearl", "white", "champagne", "ivory", "gold"],
  },
  {
    id: "berry",
    name: "Berry in bloom",
    note: "A softer kind of statement.",
    colours: ["#8d3e59", "#d69ba8", "#ccb8d3"],
    background: "#e9dce2",
    ink: "#763f59",
    words: ["berry", "rose", "pink", "plum", "ruby", "crimson"],
  },
  {
    id: "midnight",
    name: "After hours",
    note: "Dark tones. Strong presence.",
    colours: ["#28282c", "#76747a", "#c5ab7b"],
    background: "#deddd9",
    ink: "#3c3a41",
    words: ["onyx", "black", "midnight", "monochrome"],
  },
  {
    id: "emerald",
    name: "Emerald garden",
    note: "Lush greens. A little pearl.",
    colours: ["#285338", "#8aae68", "#e4dfbb"],
    background: "#e1e8cf",
    ink: "#315e43",
    words: ["emerald", "green", "lime", "olive", "sage"],
  },
] as const;
export type ColourStory = (typeof colourStories)[number];
export const studioOccasions = [
  "Everyday moments",
  "A celebration",
  "A thoughtful gift",
  "Just because",
] as const;

// Rank real photos by colour without recolouring them or promising custom stock.
export function studioSuggestions(
  category: Category,
  story: ColourStory,
  excludedIds: readonly string[] = [],
) {
  return products
    .filter(
      (p) =>
        p.category === category &&
        p.source === "portfolio" &&
        !excludedIds.includes(p.id),
    )
    .map((product, order) => {
      const words = `${product.name} ${product.tags.join(" ")}`
        .toLowerCase()
        .split(/[^a-z]+/);
      return {
        product,
        order,
        colourMatch: story.words.some((word) => words.includes(word)),
      };
    })
    .sort(
      (a, b) =>
        Number(b.colourMatch) - Number(a.colourMatch) || a.order - b.order,
    )
    .slice(0, 3);
}

export function studioBrief(
  product: Product,
  story: ColourStory,
  occasion: string,
  notes: string,
) {
  const piece =
    studioPieces.find((p) => p.category === product.category)?.label ??
    product.category;
  return [
    "Hello Beadivine, I would love to discuss a custom piece.",
    `Piece: ${piece}`,
    `Colour direction: ${story.name} — ${story.note}`,
    `Occasion: ${occasion}`,
    `Gallery inspiration: ${product.name} (${product.id})`,
    `Reference page: ${siteConfig.url}/products/${product.slug}/`,
    `Reference photo: ${siteConfig.url}${product.image}`,
    `My notes: ${notes.trim().slice(0, 500) || "I’d appreciate your advice on the details."}`,
    "Please advise on colours, materials, sizing, price and making time. The photo is a starting point for my idea, not a request for confirmed stock.",
  ].join("\n");
}

export function studioContactLink(product: Product, brief: string) {
  return `/contact/?${new URLSearchParams({ piece: product.id, brief }).toString()}#custom-request`;
}

export function readStudioBrief(value: string | string[] | undefined) {
  return typeof value === "string" &&
    value.trim().length >= 5 &&
    value.length <= 1500
    ? value.trim()
    : "";
}
