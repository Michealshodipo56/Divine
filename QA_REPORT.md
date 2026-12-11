# Beadivine implementation verification

Verified 10 December 2026.

## Technical checks

- `npm run typecheck` — passed, strict TypeScript.
- `npm run lint` — passed, Next.js Core Web Vitals and TypeScript rules.
- `npm test` — all 10 tests passed: immutable edits, min/max bead counts, recolouring/reordering, three pattern presets, shuffle colour preservation, three bounded geometries, design summaries, product choices, safe WhatsApp destination construction and catalogue integrity.
- `npm run build` — passed; 20 exported HTML pages including system error pages. `scripts/check-export.mjs` checks internal links, scripts and image references against exported files.
- GitHub Actions `Verify Beadivine` on implementation commit `4bd80a0` — success. Code release `1289971` also passed GitHub Actions (run 2).

## Running browser checks

The running Next.js preview was inspected in the cloud Chrome browser. Desktop hero, story, rail, assembly stage and reduced-motion frame were inspected visually. Screenshots were used for internal QA.

| CSS viewport width | Homepage document overflow | Missing loaded images |
| ------------------ | -------------------------- | --------------------- |
| 360                | None                       | 0                     |
| 390                | None                       | 0                     |
| 768                | None                       | 0                     |
| 1024               | None                       | 0                     |
| 1280               | None                       | 0                     |
| 1440               | None                       | 0                     |
| 1920               | None                       | 0                     |

The width matrix used a temporary same-origin iframe test harness, with each frame's real CSS viewport width set to the requested width. It was removed before the release build. This is responsive browser validation, not testing on physical phones. All six supporting page types were additionally checked at 360 px without document overflow. Large scenes now pin only when the viewport is at least 800 px tall, so short landscape screens use the native/manual alternative.

Observed functional journeys:

- Playground: add bead; recolour; switch to bracelet; apply colour blocks; open proposal; enter 18 cm and notes; copy. Browser clipboard contained the complete exact proposal. ArrowRight moved selection to the next bead. Explicit numbered selection and left/right controls provide alternatives to precision pointing.
- Catalogue: filter bags; search Onyx; one matching item; request the piece; set quantity 2 and deep green preference; copy. Clipboard contained Onyx Arc, its reference, category, quantity and colour. Escape closed the native dialog.
- Empty state: unmatched search displayed the clear empty state; Clear filters restored all eight creations.
- Contact: prepare a custom-creation note and copy; clipboard contained the entered name and message. No external message was sent.
- Mobile menu: open; inspect navigation; Escape restored the closed menu.
- Rail: Next creation changed the visible horizontal position and progress indicator; finite scroll released into following content.
- Craft: selecting assembly/creation chapters changed chapter text and the bead arrangement/finished concept reveal.
- Pattern wall: Ocean Glass changed the palette and accompanying text.
- Reduce motion: footer toggle removed both pinning classes and reverted hero inline transforms; manual craft chapter controls still worked. OS reduced motion is handled by the same media-query cleanup architecture; the operating system preference itself was not changed in QA.

## Fixes from inspection

Rounded SVG coordinates to prevent cross-engine floating-point hydration differences. Optimized and self-hosted WebP/WOFF assets. Enlarged touch controls and added numbered bead selection. Added a Next CLI adapter for the preview launcher's flags. Added a selectable clipboard fallback and clear status feedback. Short-height layouts avoid scene pinning.

The cloud browser's extension adds an attribute to the HTML element before hydration, producing a development-only warning unrelated to application content. It was distinguished from the application SVG mismatch, which was fixed. No attempt was made to hide that extension warning using broad hydration suppression.

## Practical limits

No physical device benchmark, automated Lighthouse score or formal assistive-technology audit is claimed. No real WhatsApp inquiry was sent because no verified destination exists. The catalogue and digital previews remain reference/concept material until owner verification; no commerce processing is connected. Image ownership, contact configuration and real product data are business launch inputs, not simulated working integrations.

## Deployment verification

Native hosting returned `succeeded` for the private review deployment of code release `12899712651ba4f8c439480215b916338d97fdaf` at https://beadivine.bjmicheal30.chatgpt.site. The deployed URL was opened in the browser and correctly displayed the ChatGPT sign-in gate for owner-only access. Post-sign-in production UI testing was not performed; the functional and visual checks above were performed against the running local preview.

## Owner-confirmed Beadivine update

The official name and supplied tagline were applied to the wordmark, page titles, accessibility labels, social metadata, inquiries and project documentation. The flyer’s domestic WhatsApp number 07069382798 is normalized to 2347069382798. Nationwide delivery and all eight confirmed product types are visible; the Facebook display name is shown without fabricating a profile URL.

Browser checks repeated at 360, 390, 768, 1024, 1280, 1440 and 1920 px found no document overflow or wordmark/navigation overlap. Contact, product and custom-design WhatsApp links all point to the confirmed number and contain the Beadivine greeting and relevant inquiry data. No external message was sent. The earlier no-contact limitation is superseded by the confirmed flyer.

The existing creative design remains in place. The supplied photo integration below supersedes the earlier pending-photo status.

## Complete supplied gallery — 10 December 2026

The owner supplied 237 JPEG photographs. All are represented exactly once in the source manifest, across 235 gallery entries: two pairs are alternate views of the same piece. The gallery has nine categories: bags, necklaces, men’s neck beads, waist beads, ties, bangles/bracelets, belts, bows and other accessories. Original visible credits are retained; the explicit tutorial photograph is labeled a reference study.

- All 16 tests pass, including complete manifest coverage, source-to-category mapping, optimized asset existence, old shared links, search normalization and immutable filtering/sorting. TypeScript, ESLint and the production export pass. The export contains 261 HTML pages and no missing internal route or asset references.
- Browser: category selection showed all nine men’s neck bead entries. Catalogue pagination changed the rendered count from 24 to 48; filters reset the count appropriately.
- Browser: selecting the second Rose floral bracelet photograph changed the active image to `bd-0017.webp`; the full-photo dialog displayed that view. Escape closed the dialog.
- Browser: the product inquiry contains the exact piece reference, gallery URL and photo URL, with the confirmed WhatsApp destination. No message was sent.
- Browser: the supplied bag photo and original thread/bead hero were inspected on desktop and at 390 px. A 360 px catalogue displayed usable filters and complete product photographs. Homepage document width matched client width at 360, 390, 768, 1024, 1280, 1440 and 1920 px, using the temporary iframe harness (removed before release).
- Optimized full photos and browsing thumbnails total about 19.5 MB for the complete library; the catalogue initially renders only 24 entries and loads further entries on demand.

The supplied photos now replace sample product imagery throughout the homepage, collection pages and product details. Earlier eight-item catalogue observations describe the initial release. Prices, availability, materials and ownership beyond the supplied photo provenance remain unverified; inquiries ask the maker to confirm them.

## Design Studio replacement — 11 December 2026

Replaced individual-bead editing on the homepage and retained `/playground/` route with a photo moodboard and personal design brief. Six piece types and four palette directions select actual supplied gallery photos. A no-colour-match state explicitly offers shape inspiration, without recolouring photos or promising stock.

Browser validation confirmed:
- Tie + Berry in bloom + thoughtful gift + the second reference + personal notes all survive copying and transfer into the contact email form. The form opens at the prepared request; no email or WhatsApp message was sent.
- Mobile piece and palette choices, request modal, notes, readable summary and Escape dismissal work.
- Studio document width equals client width at 360, 390, 768, 1024 and 1440 px using a temporary iframe harness, removed before release. Desktop and 390 px layouts were inspected visually.
- The Reduce motion toggle stops the studio orbit animation (`animation-name: none`).
- The original transparent green bag remains in the homepage hero.

All 24 tests pass, including 24 piece/palette combinations, category isolation, honest unmatched-colour handling, exact brief preservation and email API compatibility. TypeScript, ESLint and the production build pass. Existing mail delivery configuration is unchanged; this work verifies prepared requests, not inbox receipt.

During studio integration, BD-0044 was inspected and moved from necklaces to bags: the photograph shows a pearl-white bag with a matching tie. Its existing URL and all 237 source-photo records are preserved.

## Laptop composition, motion and full gallery — 11 December 2026

The supplied laptop screenshot has a 1366 × 641 browser content viewport. The previous hero enforced a 780 px minimum and the rail/craft scenes required 800 px viewport height. The new desktop composition uses both viewport dimensions; scenes enable from 1000 × 520 px and fit below the measured masthead.

| Browser viewport | Hero and actions within first view | Rail + craft initialized | Document width overflow |
| --- | --- | --- | --- |
| 1280 × 552 | Yes | Yes | None |
| 1366 × 641 | Yes | Yes | None |
| 1440 × 900 | Yes | Yes | None |
| 1536 × 730 | Yes | Yes | None |
| 1920 × 1080 | Yes | Yes | None |
| 1024 × 600 | Yes | Yes | None |

Browser checks used real-size same-origin iframes, with a visual scale only on frames wider than the outer browser. CSS viewport dimensions remained unchanged. The temporary harness was removed before release. These checks are browser simulations, not physical laptop or phone testing.

At 1366 × 641, wheel scrolling changed the rail translation from about -442 px to -1159 px while its pinned top remained about 84 px. On 1280 × 552 the rail fit between 84 and 524 px; scrolling through all twelve pieces reached 12/12 and released the pin into ordinary vertical content. The craft creation chapter fit between about 84 and 488 px. Reduce motion removed both scene classes; re-enabling restored them.

The collection renders all 235 gallery cards without a reveal button. It was checked at 360, 390, 768, 1024 and 1366 px without horizontal document overflow. The first photograph starts around 413–452 px from the viewport top, replacing the oversized intro and repeated business banner. Search for BD-0236 finds the piece immediately. Filtering ties shows all 11 results. Opening a request mounts one inquiry composer and Escape removes it; the initial 235-card page mounts none. Offscreen cards use block-only size containment and images use native lazy loading.

There are 21 distinct fixed photo placements on the landing page: 12 rail items spanning all nine categories, six separate collection cards and three separate editorial photos. Homepage studio suggestions exclude those photo IDs, including all 24 piece/palette combinations. The transparent emerald hero remains. Mobile homepage at 390 px has no document overflow.

All 26 tests pass. TypeScript, ESLint, production build and whitespace checks pass. No external inquiry was sent. Earlier observations of an 800 px animation threshold, six-item rail or paginated gallery describe previous releases.

## Photo-count correction — 11 December 2026

The owner clarified that repeated images should be replaced without adding placements. The creation rail returns to its original six pieces, with one each for bags, necklaces, men’s neck beads, waist beads, ties and bracelets. The replacements remain distinct from the six collection-card photographs and three editorial photographs; homepage studio suggestions continue to exclude those 15 fixed placements. This supersedes the previous twelve-piece rail count. Laptop layout, scroll-scene sizing and the complete collection are unchanged. The existing photo-allocation tests now enforce the original six-piece count and photo uniqueness.

## Wider rail photographs and shorter contact intro — 11 December 2026

The six rail slots now use wide or square supplied photos: BD-0173, BD-0070, BD-0135, BD-0045, BD-0025 and BD-0012. The photo-allocation test also checks that each source photograph is at least as wide as it is tall. Cards and gaps are narrower: browser measurements were about 396 px cards / 27 px gap at 1366 × 641, and 297 px / 26 px at 1280 × 552. The latter rail fit between about 84 and 544 px and still responds to scrolling. The six-piece count and distinct photos across landing sections are retained.

The finished-bag reveal now uses BD-0213, the black-and-white floral bag. Its complete photograph is displayed with `object-fit: contain`, verified loaded in the creation chapter. The entire “A colour story, waiting to happen” pattern-wall section is removed from the homepage.

The contact introduction now measures about 149 px tall at 1366 × 641 and 184 px on 390 px mobile. Both layouts were inspected visually. The 390 px homepage and contact page have no horizontal document overflow. No external inquiry was sent.

All 26 tests, TypeScript, ESLint, production build and whitespace checks pass.
