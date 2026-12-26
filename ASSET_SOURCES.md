# Photograph sources and attribution

## Supplied business gallery

The user provided `divine.zip` on 10 December 2026 as the photo collection for Beadivine. It contains **237 valid JPEG photos**; all 237 are represented in the website. Two confidently matched repeat views are retained on the same detail entries, giving **235 gallery entries**.

| Collection               | Gallery entries | Source-photo placement                               |
| ------------------------ | --------------: | ---------------------------------------------------- |
| Bags, purses and pouches |             110 | Bag collection, design studio and editorial sections |
| Necklaces                |              57 | Necklace collection and editorial rail               |
| Men's neck beads         |               9 | Dedicated men's neck bead collection                 |
| Waist beads              |               6 | Waist bead collection and editorial rail             |
| Ties                     |              11 | Dedicated tie collection                             |
| Bangles and bracelets    |              24 | Wristwear collection                                 |
| Belts                    |               9 | Dedicated belt collection                            |
| Bows                     |               6 | Bow ties and hair-bow collection                     |
| Matching accessories     |               3 | Earrings and matching-set collection                 |

`src/lib/photo-manifest.json` records each original filename, source SHA-256, assigned category, linked gallery ID, optimized paths and dimensions. `src/lib/catalogue.json` stores the editable names, category tags and grouped detail views. Names are descriptive display labels, not claims about the maker's official product names or materials.

All visible credits, tutorial labels, watermarks and original photo content are retained. The explicitly credited YouTube tutorial image (`IMG-20261210-WA0096.jpg`) is marked **Reference Study**, rather than presented as documentary photography of a Beadivine item. Other photos are described as supplied gallery photos; no stock, manufacturing availability or material composition is inferred from an image.

## Optimization

The source archive is unchanged. EXIF orientation is applied, then full photos are resized to fit 1000 × 1200 and browsing thumbnails to fit 480 × 600, without enlarging smaller originals. WebP encoding uses quality 81 and 75 respectively. The gallery uses the smaller files for browsing, with full-photo images loaded on detail views. Display compositions can crop with CSS; full-photo dialogs preserve the complete photograph.

Run `scripts/import-portfolio.py --archive <original-zip>` with Python Pillow to reproduce the derivatives. The script verifies original source hashes against the manifest.

## Earlier samples

The original transparent emerald bag asset remains in the animated hero as an editorial concept, as requested by the owner of the website. Earlier sample assets remain in the repository but are not listed as gallery products. The SVG assembly sequence remains illustrative. The Design Studio uses the actual supplied gallery photographs as inspiration, paired with separate colour swatches.

## Fonts and icons

- Italiana by Santiago Orozco; SIL Open Font License. [Source and licence](https://github.com/google/fonts/tree/main/ofl/italiana).
- DM Sans by Colophon Foundry and contributors; SIL Open Font License. [Source and licence](https://github.com/google/fonts/tree/main/ofl/dmsans).
- Lucide icons; ISC license. [Source and licence](https://github.com/lucide-icons/lucide).

Font licences are included in `public/fonts/`. Photos, fonts and scripts are self-hosted; the browsing experience does not rely on external image CDNs.

## Artistry campaign assets (December 26, 2026)

The Artistry homepage has independent generated photographic concept assets (stage, transparent product cutouts, craft macro and sketchbook still life). These are editorial design studies, not photographs of the actual maker's stock or work process. The reference screenshot is not used as a source image. The catalogue (including its 237 supplied files and existing credits) is unchanged. The collection selectors also expose three original portfolio photographs per collection, linking to their existing product pages. The craft interaction is labeled as an illustrated demonstration, not a recorded film.
