import { homeCollections, productById, railProducts } from "./content";

// Each landing-page placement has its own photo. The studio also excludes these
// IDs so a visitor discovers more of the owner's work as they scroll.
export const homeEditorial = {
  craft: productById("BD-0190"),
  intention: productById("BD-0160"),
  invitation: productById("BD-0233"),
};
export const homePhotoIds = [
  ...railProducts.map((p) => p.id),
  ...homeCollections.map((c) => c.featuredId),
  ...Object.values(homeEditorial).map((p) => p.id),
];
