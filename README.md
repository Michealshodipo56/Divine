<div align="center">
  <a href="https://beadivine.vercel.app/"><img src="public/social-preview.jpg" alt="Beadivine editorial campaign preview featuring handmade beadwork" width="900"></a>

# Beadivine

**Handmade beadwork, from the first bead to the finished piece.**

[![Open live site](https://img.shields.io/badge/Open%20live%20site-CADAAD?style=for-the-badge&logo=vercel&logoColor=121212)](https://beadivine.vercel.app/)

</div>

An inquiry-first showroom for Beadivine’s handmade bags, necklaces, waist beads, ties, bangles and accessories. The responsive experience combines an editorial landing page, authentic supplied catalogue photography, product detail pages and direct contact with the maker.

**Live website:** [beadivine.vercel.app](https://beadivine.vercel.app/) · **Hosted on:** Vercel

## Experience

- Discover the collections with category filters, keyword/reference search and sorting; all 235 entries are available without a load-more button.
- Browse individual creations with alternate photographs, full-photo dialogs and stable reference numbers.
- Explore an illustrated craft guide covering pattern, structure, finishing details and general beadwork care.
- Contact Beadivine directly on WhatsApp or email about a selected piece, or use the contact form when email delivery is configured. Inquiries are not payments or confirmed orders.
- Editorial imagery, animated emerald-bag hero, native mobile gallery and responsive layouts, with keyboard navigation, accessible dialogs and a reduced-motion preference.

[Collections](https://beadivine.vercel.app/collections/) · [Our craft](https://beadivine.vercel.app/craft/) · [Contact](https://beadivine.vercel.app/contact/)

The former custom-order studio has been retired; its legacy `/playground/` URL redirects to Contact.

## Technology

Next.js 16 App Router, React 19, TypeScript, GSAP, Framer Motion, Lucide icons and responsive CSS. The app has no required database; catalogue data is stored in the repository.

## Development

Use Node.js 24 (the current CI and Vercel runtime):

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. To check and serve a production build:

```sh
npm run check
npm start
```

`npm run check` runs TypeScript, ESLint, functional tests and the production build; individual commands are `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`.

## Configuration

- **Content and contacts:** `src/lib/content.ts` defines verified brand/contact details, catalogue categories and the product model. WhatsApp uses international digits only, including the country code. See [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md) for the confirmed profile.
- **Catalogue:** `src/lib/catalogue.json` contains curated entries; `src/lib/photo-manifest.json` accounts for all supplied photos. Leave unknown price, stock, materials and sizing empty. The maker confirms those details and delivery terms via inquiry.
- **Contact form:** Configure `RESEND_API_KEY` (restricted sending key) and `BEADIVINE_MAIL_FROM` (verified sender address) server-side in Vercel Production, then redeploy. Direct WhatsApp and email remain available without these variables. Inbox delivery needs a separate approved test; no email was sent as part of this documentation update.
- **Metadata:** `NEXT_PUBLIC_SITE_URL` may override the public origin. `src/app/layout.tsx` uses the dedicated social campaign artwork at `public/social-preview.jpg` for Open Graph and Twitter. Search indexing remains intentionally disabled pending owner approval of the concept showroom.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | App Router pages, metadata, shared styling and inquiry API |
| `src/components/` | Hero, gallery, catalogue, craft guide, contact and inquiry UI |
| `src/lib/content.ts` | Business configuration and product types |
| `src/lib/catalogue.json` | Curated catalogue |
| `src/lib/pattern.ts` | Immutable editing, preview geometry and inquiry logic |
| `src/lib/motion.ts` | Motion setup and cleanup, visitor preference handling |
| `tests/` | Functional integrity tests |
| `.github/workflows/ci.yml` | Typecheck, lint, tests and build |

## Photography and provenance

All 237 supplied photos are represented in 235 curated catalogue entries. Two repeat-view pairs are 0006/0017 and 0025/0028. Full-resolution WebP files and smaller browsing versions support performant galleries. One explicit tutorial reference remains labeled accordingly. Original credits are retained.

To reproduce the optimized photos from the original archive, install Python Pillow and run `python3 scripts/import-portfolio.py --archive /path/to/divine.zip`. The script verifies source hashes before writing derivatives. Curated category and display-name decisions remain in the JSON data.

See [ASSET_SOURCES.md](ASSET_SOURCES.md) for image provenance and font licences, [QA_REPORT.md](QA_REPORT.md) for earlier verification limits, [CREATIVE_DIRECTION.md](CREATIVE_DIRECTION.md) for the art direction and [MILESTONES.md](MILESTONES.md) for project history.

## Remaining owner confirmations

Official Facebook URL and optional physical address; materials, sizing, stock, prices and business delivery policies. No invented reviews, sales claims or business history are included.
