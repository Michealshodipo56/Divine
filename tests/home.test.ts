import assert from "node:assert/strict";
import { test } from "node:test";
import { homePhotoIds } from "../src/lib/home";
import { homeCollections, products, railProducts } from "../src/lib/content";
import {
  colourStories,
  studioPieces,
  studioSuggestions,
} from "../src/lib/studio";

test("landing-page photo placements are distinct and cover the owner's range", () => {
  assert.equal(railProducts.length, 12);
  assert.equal(homePhotoIds.length, 21);
  assert.equal(new Set(homePhotoIds).size, homePhotoIds.length);
  assert.equal(new Set(railProducts.map((p) => p.category)).size, 9);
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
