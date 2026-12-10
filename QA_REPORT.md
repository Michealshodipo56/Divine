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

The existing creative design remains in place. Receiving and organizing the approximately 200 owner photographs is pending upload; existing concept/reference images have not been relabeled as actual work.
