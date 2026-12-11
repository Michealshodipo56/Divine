import { test } from "node:test";
import assert from "node:assert/strict";
import {
  colourStories,
  readStudioBrief,
  studioBrief,
  studioContactLink,
  studioPieces,
  studioSuggestions,
} from "../src/lib/studio";
import { parseInquiry } from "../src/lib/contact";

test("every studio direction offers three real, distinct photographs of the chosen piece", () => {
  for (const piece of studioPieces)
    for (const story of colourStories) {
      const photos = studioSuggestions(piece.category, story);
      assert.equal(photos.length, 3);
      assert.equal(new Set(photos.map((p) => p.product.id)).size, 3);
      assert.ok(
        photos.every(
          (p) =>
            p.product.category === piece.category &&
            p.product.source === "portfolio",
        ),
      );
      const firstNonMatch = photos.findIndex((p) => !p.colourMatch);
      if (firstNonMatch !== -1)
        assert.ok(photos.slice(firstNonMatch).every((p) => !p.colourMatch));
    }
});

test("an unavailable palette offers honest shape references without claiming a colour match", () => {
  const suggestions = studioSuggestions("mens-neck-beads", colourStories[0]);
  assert.ok(suggestions.every((p) => !p.colourMatch));
  assert.ok(studioSuggestions("bags", colourStories[0])[0].colourMatch);
});

test("the complete personal brief survives the email handoff and meets the mail API contract", () => {
  const story = colourStories[2];
  const product = studioSuggestions("ties", story)[1].product;
  const brief = studioBrief(
    product,
    story,
    "A thoughtful gift",
    "For my brother. Burgundy, please. Needed before 20 December.",
  );
  const url = new URL(
    studioContactLink(product, brief),
    "https://beadivine.vercel.app",
  );
  assert.equal(url.pathname, "/contact/");
  assert.equal(url.hash, "#custom-request");
  assert.equal(url.searchParams.get("piece"), product.id);
  assert.equal(readStudioBrief(url.searchParams.get("brief")!), brief);
  for (const text of [
    product.id,
    product.name,
    product.image,
    story.name,
    "A thoughtful gift",
    "Burgundy, please.",
  ])
    assert.ok(brief.includes(text));
  assert.ok(
    parseInquiry({
      name: "Ada",
      email: "ada@example.com",
      topic: "A piece in the showroom",
      message: brief,
    }),
  );
  assert.ok(
    studioBrief(product, story, "Everyday moments", "x".repeat(500)).length <=
      1500,
  );
});

test("studio prefill rejects ambiguous, empty and oversized query inputs", () => {
  for (const input of [undefined, ["one", "two"], "   ", "x".repeat(1501)])
    assert.equal(readStudioBrief(input), "");
  assert.equal(readStudioBrief("  My design brief  "), "My design brief");
});
