import { productById } from "./content";

// Each landing-page placement has its own photo. The studio also excludes these
// IDs so a visitor discovers more of the owner's work as they scroll.
export const homeEditorial = {
  craft: productById("BD-0213"),
  intention: productById("BD-0160"),
  invitation: productById("BD-0233"),
};
export const atelierHero = ["BD-0198","BD-0225","BD-0142"].map(productById);
export const atelierGallery = [
  { id: "BD-0173", title: "Bags", slug: "bags" },
  { id: "BD-0069", title: "Necklaces", slug: "necklaces" },
  { id: "BD-0135", title: "Men’s neck beads", slug: "mens-neck-beads" },
  { id: "BD-0045", title: "Waist beads", slug: "waist-beads" },
  { id: "BD-0043", title: "Ties", slug: "ties" },
  { id: "BD-0018", title: "Bangles & bracelets", slug: "bangles" },
  { id: "BD-0053", title: "Belts", slug: "belts" },
  { id: "BD-0040", title: "Bows", slug: "bows" },
  { id: "BD-0075", title: "Accessories", slug: "accessories" },
].map(entry => ({...entry, item:productById(entry.id)}));
export const atelierDetail = productById("BD-0216");
export const atelierFinal = productById("BD-0233");
export const homePhotoIds = [...atelierHero.map(p=>p.id),...atelierGallery.map(p=>p.id),atelierDetail.id,atelierFinal.id];
