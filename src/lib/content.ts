import catalogue from "./catalogue.json";
import photoManifest from "./photo-manifest.json";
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
    "Necklaces",
    "Men’s neck beads",
    "Waist beads",
    "Ties",
    "Bangles",
    "Bracelets",
    "Belts",
    "Bows",
    "Pouches",
    "Purses",
  ],
  description:
    "Handmade beaded bags, necklaces, men’s neck beads, waist beads, ties, bangles and more. Beadivine — handcrafted elegance, delivered nationwide.",
  // Verified international digits only (e.g. country code + number), without + or spaces.
  whatsapp: "2347069382798",
  email: "divinejames798@gmail.com",
  location: "",
  socials: [] as { label: string; url: string }[],
  catalogueNotice:
    "Photos supplied by Beadivine. Ask about the piece or colour you love; materials, sizing, availability and prices are confirmed with the maker. Original reference credits are retained where present.",
};
export type Category =
  | "bags"
  | "necklaces"
  | "mens-neck-beads"
  | "waist-beads"
  | "ties"
  | "bangles"
  | "belts"
  | "bows"
  | "accessories"
  | "statement";
export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  description: string;
  image: string;
  thumbnail: string;
  images: string[];
  sourceFiles: string[];
  imageAlt: string;
  tone: string;
  source: "portfolio" | "reference";
  tags: string[];
  materials: string[];
  sizes: string[];
  colors: string[];
  price: number | null;
  availability: string | null;
};
export const products: Product[] = catalogue.map((p) => ({
  ...p,
  category: p.category as Category,
  source: p.source as Product["source"],
  materials: [],
  sizes: [],
  colors: [],
  price: null,
  availability: null,
}));
export const photoCount = photoManifest.length;
export const productById = (id: string) => products.find((p) => p.id === id)!;
export const heroProduct = productById("BD-0198");
export const collectionDefinitions = [
  {
    slug: "bags",
    name: "The Bag Edit",
    short: "Beaded bags",
    description:
      "From sculptural handles to little evening pieces. Explore the beaded bag gallery, including purses and pouches.",
    tone: "sage",
    featuredId: "BD-0122",
    home: true,
  },
  {
    slug: "necklaces",
    name: "Necklaces",
    short: "Beaded necklaces",
    description:
      "Delicate strands, layered necklaces and expressive collars. Find a rhythm that feels like you.",
    tone: "rose",
    featuredId: "BD-0062",
    home: true,
  },
  {
    slug: "mens-neck-beads",
    name: "Men’s Neck Beads",
    short: "Men’s neck beads",
    description:
      "Layered strands, geometric links and pendant details. Beadwork with its own presence.",
    tone: "sage",
    featuredId: "BD-0136",
    home: true,
  },
  {
    slug: "waist-beads",
    name: "Waist Beads",
    short: "Waist beads",
    description:
      "Personal strands and colour stories, from floral accents to layered waist beads.",
    tone: "sand",
    featuredId: "BD-0057",
    home: true,
  },
  {
    slug: "ties",
    name: "Beaded Ties",
    short: "Beaded ties",
    description:
      "An unexpected finishing touch. Explore beaded ties in graphic patterns and expressive colours.",
    tone: "lilac",
    featuredId: "BD-0032",
    home: true,
  },
  {
    slug: "bangles",
    name: "Bangles & Bracelets",
    short: "Bangles & bracelets",
    description:
      "Little details for your wrist. Explore floral links, repeating patterns, bangles and beaded bracelets.",
    tone: "lilac",
    featuredId: "BD-0015",
    home: true,
  },
  {
    slug: "belts",
    name: "Beaded Belts",
    short: "Beaded belts",
    description:
      "A beaded finish at the waist: woven shapes, layered strands and statement belt designs.",
    tone: "sand",
    featuredId: "BD-0056",
    home: false,
  },
  {
    slug: "bows",
    name: "Beaded Bows",
    short: "Beaded bows",
    description:
      "Bow ties, hair bows and expressive beaded accents. Small pieces, plenty of personality.",
    tone: "rose",
    featuredId: "BD-0038",
    home: false,
  },
  {
    slug: "accessories",
    name: "Matching Accessories",
    short: "Beaded accessories",
    description:
      "Earrings and finishing details from the supplied beadwork gallery.",
    tone: "sand",
    featuredId: "BD-0075",
    home: false,
  },
  {
    slug: "statement",
    name: "The Statement Edit",
    short: "Statement accessories",
    description:
      "Beaded ties, bangles, bows, belts and finishing details, together in one expressive edit.",
    tone: "lilac",
    featuredId: "BD-0043",
    home: false,
    hidden: true,
  },
] as const;
export const collections = collectionDefinitions.map((c) => ({
  ...c,
  slug: c.slug as Category,
  image: productById(c.featuredId).image,
  hidden: "hidden" in c && c.hidden,
}));
export const homeCollections = collections.filter((c) => c.home);
export const railProducts = [
  "BD-0177",
  "BD-0094",
  "BD-0138",
  "BD-0046",
  "BD-0029",
  "BD-0014",
  "BD-0052",
  "BD-0040",
  "BD-0097",
  "BD-0128",
  "BD-0076",
  "BD-0013",
].map(productById);
export const legacyProductSlugs: Record<string, string> = {
  "emerald-loop": "BD-0198",
  "berry-bloom": "BD-0233",
  "citrus-garden": "BD-0229",
  "onyx-arc": "BD-0237",
  "berry-strand": "BD-0117",
  "earth-rhythm": "BD-0045",
  "garden-links": "BD-0020",
  "woven-tie": "BD-0041",
};
export function productForSlug(slug: string) {
  return (
    products.find((p) => p.slug === slug) ||
    products.find((p) => p.id === legacyProductSlugs[slug])
  );
}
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
