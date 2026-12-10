export const siteConfig = {
  name: "Beadivine",
  descriptor: "HANDCRAFTED ELEGANCE",
  wordmark: "beadivine",
  url: "https://beadivine.vercel.app",
  phoneDisplay: "07069382798",
  delivery: "We deliver nationwide",
  facebookName: "DIVINE UD",
  productTypes: [
    "Bags",
    "Bracelets",
    "Belts",
    "Bows",
    "Pouches",
    "Purses",
    "Ties",
    "Necklaces",
  ],
  description:
    "Beadivine makes handmade beaded bags, bracelets, belts, bows, pouches, purses, ties and necklaces. Handcrafted elegance, delivered nationwide.",
  // Verified international digits only (e.g. country code + number), without + or spaces.
  whatsapp: "2347069382798",
  email: "",
  location: "",
  socials: [] as { label: string; url: string }[],
  catalogueNotice:
    "A study in beadcraft. These are reference pieces and design concepts, not confirmed stock. Ask the maker about materials, pricing and what is possible.",
};
export const collections = [
  {
    slug: "bags",
    name: "The Bag Edit",
    short: "Beaded bags",
    description:
      "Small sculptures. Everyday companions. A little something to carry your whole mood.",
    tone: "sage",
    image: "/images/emerald-bag.webp",
  },
  {
    slug: "necklaces",
    name: "Necklaces & Chains",
    short: "Necklaces & chains",
    description:
      "Colour, rhythm and a strand of personality. Pieces that make an entrance.",
    tone: "rose",
    image: "/images/berry-jewels.webp",
  },
  {
    slug: "waist-beads",
    name: "Waist Beads",
    short: "Waist beads",
    description:
      "A quiet expression of you. Explore colour stories in a personal strand.",
    tone: "sand",
    image: undefined,
  },
  {
    slug: "statement",
    name: "The Statement Edit",
    short: "Ties & accessories",
    description:
      "Unexpected details, expressive patterns and a different kind of finishing touch.",
    tone: "lilac",
    image: "/images/bead-bracelets.webp",
  },
] as const;
export type Category = (typeof collections)[number]["slug"];
export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  description: string;
  image?: string;
  imageAlt: string;
  visual?: "waist" | "tie";
  tone: string;
  source: "concept" | "reference";
  colors: string[];
  materials: string[];
  sizes: string[];
  price: number | null;
  availability: string | null;
};
export const products: Product[] = [
  {
    id: "d01",
    slug: "emerald-loop",
    name: "The Emerald Loop",
    category: "bags",
    description:
      "A sculptural loop handle and a body of light-catching green beads. An imagined everyday statement, from the first row to the final thread.",
    image: "/images/emerald-bag.webp",
    imageAlt:
      "Editorial concept of an emerald green faceted bead handbag with a loop handle",
    tone: "sage",
    source: "concept",
    colors: [],
    materials: [],
    sizes: [],
    price: null,
    availability: null,
  },
  {
    id: "d02",
    slug: "berry-bloom",
    name: "Berry Bloom",
    category: "bags",
    description:
      "A rounded silhouette, vivid berry colour and a playful contrast of bead sizes. A reference for a conversation about colour and form.",
    image: "/images/berry-bag.webp",
    imageAlt:
      "Reference photograph of a pink beaded handbag with rounded handles",
    tone: "rose",
    source: "reference",
    colors: [],
    materials: [],
    sizes: [],
    price: null,
    availability: null,
  },
  {
    id: "d03",
    slug: "citrus-garden",
    name: "Citrus Garden",
    category: "bags",
    description:
      "Sunny shades and little floral patterns. This reference explores the possibilities of a woven bead surface.",
    image: "/images/citrus-bags.webp",
    imageAlt:
      "Reference photograph of yellow, purple and orange beaded bags with flower motifs",
    tone: "sand",
    source: "reference",
    colors: [],
    materials: [],
    sizes: [],
    price: null,
    availability: null,
  },
  {
    id: "d04",
    slug: "onyx-arc",
    name: "Onyx Arc",
    category: "bags",
    description:
      "Deep black facets, a curved handle and a strong little silhouette. A study in texture with a quieter palette.",
    image: "/images/onyx-bag.webp",
    imageAlt:
      "Reference photograph of a black faceted bead handbag on pink fabric",
    tone: "rose",
    source: "reference",
    colors: [],
    materials: [],
    sizes: [],
    price: null,
    availability: null,
  },
  {
    id: "d05",
    slug: "berry-strand",
    name: "The Berry Strand",
    category: "necklaces",
    description:
      "A patterned necklace and earrings reference. Berry-coloured beads meet dark accents and a pale centre.",
    image: "/images/berry-jewels.webp",
    imageAlt:
      "Reference photograph of pink and black beaded necklace and matching earrings",
    tone: "rose",
    source: "reference",
    colors: [],
    materials: [],
    sizes: [],
    price: null,
    availability: null,
  },
  {
    id: "d06",
    slug: "earth-rhythm",
    name: "Earth Rhythm",
    category: "waist-beads",
    description:
      "An illustrated strand concept in clay, pearl and emerald. Let the pattern designer turn your favourite colours into a proposal.",
    imageAlt: "Illustrated waist bead concept in clay, emerald and pearl",
    visual: "waist",
    tone: "sand",
    source: "concept",
    colors: [],
    materials: [],
    sizes: [],
    price: null,
    availability: null,
  },
  {
    id: "d07",
    slug: "garden-links",
    name: "Garden Links",
    category: "statement",
    description:
      "A reference for small, expressive beadwork. Explore floral links, twisting patterns and the rhythm of repeating colour.",
    image: "/images/bead-bracelets.webp",
    imageAlt:
      "Reference photograph of five beaded bracelets in different colours and patterns",
    tone: "lilac",
    source: "reference",
    colors: [],
    materials: [],
    sizes: [],
    price: null,
    availability: null,
  },
  {
    id: "d08",
    slug: "woven-tie",
    name: "The Woven Tie",
    category: "statement",
    description:
      "An illustrative proposal for a beaded necktie: geometric, graphic and quietly unexpected. Construction and wearability require the maker’s confirmation.",
    imageAlt: "Illustrated emerald and champagne beaded tie concept",
    visual: "tie",
    tone: "sage",
    source: "concept",
    colors: [],
    materials: [],
    sizes: [],
    price: null,
    availability: null,
  },
];
export const palette = [
  { id: "emerald", name: "Emerald", hex: "#327C68" },
  { id: "pearl", name: "Pearl", hex: "#EEE3CF" },
  { id: "clay", name: "Clay", hex: "#C47759" },
  { id: "lilac", name: "Lilac", hex: "#B9A1C8" },
  { id: "ocean", name: "Ocean", hex: "#47778C" },
  { id: "aubergine", name: "Aubergine", hex: "#503951" },
  { id: "amber", name: "Amber", hex: "#D6A14C" },
  { id: "berry", name: "Berry", hex: "#AF5277" },
] as const;
export type ColorId = (typeof palette)[number]["id"];
export const colorById = (id: ColorId) => palette.find((c) => c.id === id)!;
export const families: { name: string; colors: ColorId[]; text: string }[] = [
  {
    name: "Earth & Clay",
    colors: ["clay", "pearl", "aubergine"],
    text: "Warm earth. Soft light. An easy, grounded rhythm.",
  },
  {
    name: "Ocean Glass",
    colors: ["ocean", "pearl", "emerald"],
    text: "Sea glass, blue water and the light between them.",
  },
  {
    name: "Pearl & Champagne",
    colors: ["pearl", "amber", "clay"],
    text: "A little lustre. A softer kind of statement.",
  },
  {
    name: "Sunset Beads",
    colors: ["berry", "clay", "amber"],
    text: "The last light of the day, captured in colour.",
  },
  {
    name: "Emerald Garden",
    colors: ["emerald", "pearl", "aubergine"],
    text: "Deep green with a quiet, luminous contrast.",
  },
];
