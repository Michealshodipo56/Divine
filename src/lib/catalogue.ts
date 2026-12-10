import type { Category, Product } from "./content";
const normalise = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[’']/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const statement: Category[] = [
  "ties",
  "bangles",
  "belts",
  "bows",
  "accessories",
];
export function filterCatalogue(
  all: Product[],
  category: Category | "all",
  query: string,
  sort: string = "curated",
) {
  const words = normalise(query).split(" ").filter(Boolean);
  return all
    .filter((p) => {
      const correctCategory =
        category === "all" ||
        p.category === category ||
        (category === "statement" && statement.includes(p.category));
      if (!correctCategory) return false;
      const haystack = normalise(
        [
          p.name,
          p.description,
          p.category,
          p.id,
          ...p.tags,
          ...p.sourceFiles,
        ].join(" "),
      );
      return words.every((word) => haystack.includes(word));
    })
    .sort((a, b) => (sort === "az" ? a.name.localeCompare(b.name) : 0));
}
