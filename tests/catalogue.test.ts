import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import {
  products,
  photoCount,
  collections,
  legacyProductSlugs,
  productForSlug,
} from "../src/lib/content";
import manifest from "../src/lib/photo-manifest.json";
import { filterCatalogue } from "../src/lib/catalogue";
describe("owner gallery integrity", () => {
  it("accounts for every supplied photo and every grouped view exactly once", () => {
    assert.equal(photoCount, 237);
    assert.equal(products.length, 235);
    const sources = products.flatMap((p) => p.sourceFiles);
    assert.equal(sources.length, 237);
    assert.equal(new Set(sources).size, 237);
    assert.deepEqual(
      [...sources].sort(),
      manifest.map((a) => a.sourceFile).sort(),
    );
    for (const asset of manifest) {
      const product = products.find((p) => p.id === asset.productId);
      assert.ok(product);
      assert.ok(product.images.includes(asset.image));
      assert.equal(asset.category, product.category);
    }
  });
  it("ships every gallery image, thumbnail and detail view", () => {
    for (const p of products) {
      assert.ok(
        collections.some((c) => c.slug === p.category),
        p.id,
      );
      assert.ok(p.images.length === p.sourceFiles.length, p.id);
      for (const image of [p.thumbnail, ...p.images])
        assert.ok(existsSync(`public${image}`), image);
    }
    assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  });
  it("keeps old shared product links connected to the replacement photos", () => {
    for (const slug of Object.keys(legacyProductSlugs))
      assert.ok(productForSlug(slug)?.image.startsWith("/images/portfolio/"));
  });
});
describe("photo catalogue discovery", () => {
  it("finds men’s neck beads without mixing in the general necklace collection", () => {
    const results = filterCatalogue(
      products,
      "mens-neck-beads",
      "men's neck beads",
    );
    assert.equal(results.length, 9);
    assert.ok(results.every((p) => p.category === "mens-neck-beads"));
  });
  it("combines category and colour search, including tags and reference codes", () => {
    const green = filterCatalogue(products, "bags", "emerald");
    assert.ok(green.length > 0);
    assert.ok(green.every((p) => p.category === "bags"));
    assert.equal(filterCatalogue(products, "all", "BD-0198")[0].id, "BD-0198");
    assert.equal(
      filterCatalogue(products, "waist-beads", "no matching design").length,
      0,
    );
  });
  it("sorts without mutating the source order and supports the old statement edit", () => {
    const before = products.map((p) => p.id);
    const sorted = filterCatalogue(products, "all", "", "az");
    assert.equal(
      sorted[0].name,
      [...products].sort((a, b) => a.name.localeCompare(b.name))[0].name,
    );
    assert.deepEqual(
      products.map((p) => p.id),
      before,
    );
    const statements = filterCatalogue(products, "statement", "");
    assert.ok(statements.length > 0);
    assert.ok(
      statements.every((p) =>
        ["ties", "bangles", "belts", "bows", "accessories"].includes(
          p.category,
        ),
      ),
    );
  });
});
