import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  addBead,
  designSummary,
  initialDesign,
  MAX_BEADS,
  MIN_BEADS,
  moveBead,
  positions,
  preset,
  productSummary,
  recolor,
  removeBead,
  shuffle,
  whatsappLink,
  type Design,
} from "../src/lib/pattern";
import { products, collections } from "../src/lib/content";
describe("pattern editing and geometry", () => {
  it("adds with a hard limit without changing the previous draft", () => {
    const d = addBead(initialDesign, "berry");
    assert.equal(d.beads.length, 33);
    assert.equal(d.beads.at(-1), "berry");
    assert.equal(initialDesign.beads.length, 32);
    const max = { ...d, beads: preset(MAX_BEADS, ["emerald"], "alternating") };
    assert.equal(addBead(max, "pearl"), max);
  });
  it("removes the chosen bead and preserves the minimum", () => {
    const d: Design = {
      piece: "Bracelet",
      beads: ["pearl", "clay", "emerald", "berry", "ocean"],
    };
    assert.deepEqual(removeBead(d, 2).beads, [
      "pearl",
      "clay",
      "berry",
      "ocean",
    ]);
    assert.equal(
      removeBead({ ...d, beads: d.beads.slice(0, MIN_BEADS) }, 0).beads.length,
      MIN_BEADS,
    );
  });
  it("changes and reorders only the selected bead", () => {
    const d = recolor(initialDesign, 1, "berry");
    assert.equal(d.beads[1], "berry");
    assert.equal(initialDesign.beads[1], "emerald");
    assert.equal(moveBead(d, 1, 1).beads[2], "berry");
    assert.equal(moveBead(d, 0, -1), d);
  });
  it("makes distinct alternating, block and repeating-pair patterns", () => {
    assert.deepEqual(preset(4, ["clay", "pearl"], "alternating"), [
      "clay",
      "pearl",
      "clay",
      "pearl",
    ]);
    assert.deepEqual(preset(6, ["clay", "pearl"], "blocks"), [
      "clay",
      "clay",
      "clay",
      "clay",
      "pearl",
      "pearl",
    ]);
    assert.deepEqual(preset(6, ["clay", "pearl"], "repeat"), [
      "clay",
      "clay",
      "pearl",
      "pearl",
      "clay",
      "clay",
    ]);
    assert.equal(preset(0, [], "repeat").length, MIN_BEADS);
  });
  it("shuffles without losing or changing the colour quantities", () => {
    const original = [...initialDesign.beads];
    const next = shuffle(original, () => 0.21);
    assert.deepEqual([...next].sort(), [...original].sort());
    assert.notDeepEqual(next, original);
    assert.deepEqual(original, initialDesign.beads);
  });
  it("gives each piece distinct finite geometry within the preview", () => {
    for (const piece of [
      "Necklace",
      "Waist Bead Strand",
      "Bracelet",
    ] as const) {
      for (const count of [MIN_BEADS, 32, MAX_BEADS]) {
        const pts = positions(piece, count);
        assert.equal(pts.length, count);
        assert.ok(
          pts.every(
            (p) =>
              Number.isFinite(p.x) &&
              Number.isFinite(p.y) &&
              p.x > 20 &&
              p.x < 680 &&
              p.y > 10 &&
              p.y < 390,
          ),
        );
      }
    }
    assert.notDeepEqual(positions("Necklace", 32), positions("Bracelet", 32));
  });
});
describe("inquiry integrity", () => {
  it("preserves colour order, size, notes and the concept qualification", () => {
    const text = designSummary(
      { piece: "Bracelet", beads: ["berry", "pearl", "clay", "berry"] },
      "18 cm",
      "soft fit",
    );
    assert.match(text, /Ordered pattern: Berry \/ Pearl \/ Clay \/ Berry/);
    assert.match(text, /18 cm/);
    assert.match(text, /soft fit/);
    assert.match(text, /concept proposal/);
  });
  it("includes product identity, choices and bounded quantities", () => {
    const text = productSummary(products[0], 2, "Ocean", "A gift");
    assert.ok(text.includes(`Piece: ${products[0].name}`));
    assert.ok(text.includes(`Reference: ${products[0].id}`));
    assert.match(text, /Quantity requested: 2/);
    assert.ok(text.includes(products[0].image));
    assert.ok(text.includes(`/products/${products[0].slug}/`));
    assert.match(text, /Ocean/);
    assert.match(text, /A gift/);
    assert.match(
      productSummary(products[0], -8, "", ""),
      /Quantity requested: 1/,
    );
    assert.match(
      productSummary(products[0], 1000, "", ""),
      /Quantity requested: 99/,
    );
  });
  it("never constructs an unconfigured or invalid WhatsApp destination", () => {
    for (const n of [
      "",
      "00000000",
      "+234 000 00",
      "https://example.com",
      "123",
    ])
      assert.equal(whatsappLink(n, "hello"), null);
    assert.equal(
      whatsappLink("2341234567890", "a & b\nnotes"),
      "https://wa.me/2341234567890?text=a%20%26%20b%0Anotes",
    );
  });
  it("keeps catalogue links unique and assigned to real collections", () => {
    assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
    assert.ok(
      products.every((p) => collections.some((c) => c.slug === p.category)),
    );
    assert.ok(
      products.every((p) => p.price === null && p.availability === null),
    );
  });
});
