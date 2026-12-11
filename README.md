<div align="center">
  <a href="https://beadivine.vercel.app/"><img src="public/social-preview.jpg" alt="Beadivine project preview" width="900"></a>

# Beadivine

**Handmade beadwork, from the first bead to the finished piece.**

[![Open live site](https://img.shields.io/badge/Open%20live%20site-CADAAD?style=for-the-badge&logo=vercel&logoColor=121212)](https://beadivine.vercel.app/)

</div>

Inquiry-first showroom for Beadivine’s handmade bags, necklaces, waist beads, ties, bangles and accessories.

## At a glance

| Explore | What it does |
| --- | --- |
| **Showroom** | Browse handmade collections by category and color. |
| **Product pages** | See real catalogue photos and the details for each creation. |
| **Inquiries** | Share a selected creation with the business through WhatsApp. |

An inquiry-first beadcraft showroom built around one idea: **a single bead becomes something extraordinary.**

[Open Beadivine](https://beadivine.vercel.app) · GitHub-connected Vercel hosting.

The official name, tagline, WhatsApp contact, nationwide delivery and product range are confirmed by the owner-supplied flyer and subsequent clarifications. See [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md).

## Run it

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. Node.js 24 is used in CI. For a production build and local Next.js server:

```sh
npm run check
npm start
```

`npm run check` runs TypeScript, ESLint, functional tests, and the production build. Vercel serves the Next.js app and the inquiry API; no database is required.

## The experience

- Animated emerald bag hero with a bead-and-thread entrance and scroll continuity.
- Progressive story thread, a six-piece desktop scroll rail and native mobile gallery with explicit controls.
- Interactive Design Studio: six piece types, four colour stories, actual gallery inspiration, occasion choices and personal notes. A moving photo moodboard turns selections into a useful maker brief.
- Studio requests preserve piece type, colour direction, occasion, exact photo reference and personal notes. The complete brief transfers to the email form or a prepared WhatsApp message. Copy supports a selectable fallback.
- Four-chapter materials → rows → panels → creation illustration, scrubbed on suitable desktop screens; readable illustrated mobile chapters and manual desktop controls otherwise.
- Editorial collection compositions and craft imagery, with wide or square rail photographs and compact spacing.
- Catalogue filters, search, sorting, empty states, nine product categories, all 235 gallery entries without a reveal button, 235 detail pages and eight preserved legacy links, direct inquiry dialogs, dedicated studio, craft and contact pages.
- Keyboard navigation, native modal focus management, mobile menu focus containment, skip link, visible focus styles and OS reduced-motion support. The footer's Reduce motion control tears down pinning and restores native browsing. Laptop scenes are sized to the available height and enable pinning from 1000 × 520 CSS pixels. Narrower or very short views retain native browsing.

## Make the showroom your business

Edit `src/lib/content.ts` for the official brand, contact channels, products, collections, material/size options, palette and catalogue notice. Keep unavailable details empty rather than inventing them.

`siteConfig.whatsapp` accepts a verified international number as digits only, including the country code. The flyer’s number is configured as `2347069382798`, so inquiry summaries now open a prefilled WhatsApp message for review and sending. The custom-order form sends requests to the owner’s business email independently of WhatsApp. It is not a checkout or confirmed order.

To enable direct delivery, configure `RESEND_API_KEY` (a sending-only key restricted to the verified domain) and `BEADIVINE_MAIL_FROM` (an address on that verified domain) in the Vercel project’s Production environment, then redeploy. Keep the key out of source and chat. The fixed recipient is `siteConfig.email`; the customer email is used only for replies. Without both settings customers can still contact the owner directly. Verify inbox receipt with an approved test request before advertising form delivery.

The `Product` model includes verified material/size/colour arrays, optional confirmed price and availability. Current entries intentionally leave those business fields unconfirmed. If adding priced or available stock, update the presentation to show only owner-verified data and replace the reference notice accordingly.

`NEXT_PUBLIC_SITE_URL` can override the review origin used for social metadata. Search indexing is intentionally disabled in `src/app/layout.tsx` while this is a concept showroom. Review official branding, photography rights and real catalogue data before making it indexable.

Studio choices live in React state until copied or transferred into the email form. Colour stories rank gallery photographs by descriptive colour tags and names; a clear fallback explains when a photo is shape inspiration for another colour direction. Photos are never recoloured and custom availability is confirmed by the maker. The original `/playground/` URL is preserved.

## Content that still needs the owner

A direct Facebook profile URL and optional physical address; actual materials, sizes, options, prices and availability; making/shipping policies, delivery pricing and timing; approved public business copy. No invented reviews, business history or sales claims are included.

Read [ASSET_SOURCES.md](ASSET_SOURCES.md) for the supplied gallery provenance and font licences. All 237 supplied photos are placed in nine appropriate categories, with original credits retained. One explicit tutorial reference remains labeled accordingly. Availability and manufacturing details are confirmed by inquiry.

## Project structure

| Location                   | Purpose                                                       |
| -------------------------- | ------------------------------------------------------------- |
| `src/app/`                 | App Router pages, metadata and shared styling                 |
| `src/components/`          | Hero, rail, craft story, design studio, catalogue and inquiry UI |
| `src/lib/content.ts`       | Business configuration, catalogue and palette                 |
| `src/lib/pattern.ts`       | Immutable editing, preview geometry and inquiry logic         |
| `src/lib/motion.ts`        | Motion setup/cleanup and visitor preference handling          |
| `tests/pattern.test.ts`    | Design and inquiry integrity tests                            |
| `.github/workflows/ci.yml` | Typecheck, lint, tests and build on pushes/PRs                |

See [QA_REPORT.md](QA_REPORT.md) for observed tests and verification limits, [CREATIVE_DIRECTION.md](CREATIVE_DIRECTION.md) for the art direction and [MILESTONES.md](MILESTONES.md) for progress.

## Supplied photo catalogue

`src/lib/catalogue.json` contains 235 curated photo entries; `src/lib/photo-manifest.json` accounts for all 237 archive files. The two repeat-view pairs are 0006/0017 and 0025/0028. Every full-resolution WebP has a smaller browsing version. The catalogue starts with 24 entries, supports category/keyword/reference search, and reveals more on request. Product detail pages support alternate views and a full-photo dialog. Inquiry summaries include the reference number, product page and photograph links.

To reproduce the optimized photos from the original archive, install Python Pillow and run `python3 scripts/import-portfolio.py --archive /path/to/divine.zip`. The script verifies source hashes before writing derivatives. The curated category and display-name decisions are retained in the JSON data, rather than guessed again on each build.

The hero adapts typography and the transparent bag to both viewport width and height. Landing-page photo placements are centrally coordinated in `src/lib/home.ts`: six rail pieces, six different collection cards and three different editorial photographs. Homepage studio suggestions exclude those placements. The collection renders every matching card; native lazy images and deferred inquiry forms keep the complete gallery practical to browse.
