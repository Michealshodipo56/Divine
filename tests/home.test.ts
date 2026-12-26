import assert from "node:assert/strict";
import { test } from "node:test";
import photoManifest from "../src/lib/photo-manifest.json";
import { homePhotoIds, atelierGallery } from "../src/lib/home";
import { homeCollections, products, railProducts } from "../src/lib/content";
import {
  colourStories,
  studioPieces,
  studioSuggestions,
} from "../src/lib/studio";

test("landing-page photo placements are distinct and cover the owner's range", () => {
  assert.equal(railProducts.length, 6);
  for (const product of railProducts) {
    const photo = photoManifest.find((p) => p.productId === product.id);
    assert.ok(photo);
    assert.ok(
      photo.width >= photo.height,
      `${product.id} must use a wide or square photograph`,
    );
  }
  assert.equal(homePhotoIds.length, 14);
  assert.equal(new Set(atelierGallery.map(p=>p.slug)).size,9);
  assert.ok(atelierGallery.every(p=>p.item.category===p.slug));
  assert.equal(new Set(homePhotoIds).size, homePhotoIds.length);
  assert.equal(new Set(railProducts.map((p) => p.category)).size, 6);
  for (const collection of homeCollections) {
    assert.equal(
      products.find((p) => p.id === collection.featuredId)?.category,
      collection.slug,
    );
  }
  assert.ok(
    homePhotoIds.every((id) =>
      products.some((p) => p.id === id && p.source === "portfolio"),
    ),
  );
});

test("every homepage studio choice discovers work outside the other landing sections", () => {
  for (const piece of studioPieces)
    for (const story of colourStories) {
      const suggestions = studioSuggestions(
        piece.category,
        story,
        homePhotoIds,
      );
      assert.equal(suggestions.length, 3);
      assert.ok(
        suggestions.every(({ product }) => !homePhotoIds.includes(product.id)),
      );
      assert.ok(
        suggestions.every(({ product }) => product.category === piece.category),
      );
    }
});
