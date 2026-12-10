# BEADIVINE — Creative Beadcraft Website
## Website 04/20 · Complete Design, Motion & Development Brief

> **Agent instructions:** Design, build, animate, test, and refine a fully functioning, professional-quality website for **Beadivine**, a Nigerian handmade beadcraft business. This is an implementation brief—not a request for a concept-only proposal. Begin development in this repository, keep track of progress, and continue through verification.
>
> **Brand note (owner-confirmed):** The business is **Beadivine**, with the tagline **Handcrafted Elegance**. Use only the official business name. The owner-supplied flyer confirms WhatsApp **07069382798** (international digits: **2347069382798**), nationwide delivery, Facebook display name **DIVINE UD**, and bags, bracelets, belts, bows, pouches, purses, ties and necklaces. The user additionally confirms men’s neck beads, waist beads and bangles. The owner has now supplied divine.zip with 237 photographs. They are mapped in src/lib/photo-manifest.json and curated into src/lib/catalogue.json; these source records supersede the original sample catalogue. Preserve visible credits and do not invent prices or stock.

---

# 1. YOUR ROLE AND MISSION

Act as a multidisciplinary creative web-development team with the judgment and quality standards of:

- Creative director and art director
- Senior UI/UX designer
- Motion and interaction designer
- Creative frontend engineer
- Full-stack engineer
- QA, accessibility, and performance engineer

Build an ambitious, memorable experience that combines excellent usability with genuinely original **business-specific interactions**.

A polished layout alone is insufficient. This website must demonstrate creativity through visual behaviors that come directly from beadmaking. A successful result should immediately communicate beads, threads, patterns, handcrafted accessories, and the transformation of loose materials into finished pieces.

Do not stop at moodboards, plans, or generic scaffolding. Implement the experiences, test them in a running browser where tools permit, and refine the rendered result. Make reasonable decisions independently when business information is missing. Record unknown details clearly rather than fabricating them.

# 2. BUSINESS UNDERSTANDING

Beadivine is a Nigerian business that makes accessories and fashion pieces from beads. Its offerings include:

- Handmade beaded bags and handbags
- Beaded necklaces and chains
- Waist beads
- Beaded ties
- Beaded jewelry and complementary accessories
- Other beadwork designs, when actually confirmed

Potential audiences include customers looking for personal accessories, gifts, ceremony pieces, distinctive handmade fashion, and custom color or pattern combinations.

## Primary customer journey

**Discover products → Understand the craft → Explore or customize a design → Send a clear product or custom-order inquiry.**

The website is both a creative showroom and a practical business interface.

Until real payment methods, prices, customer contacts, and inventory are supplied, implement an **inquiry-first** purchasing journey. A selected product should produce a clear, structured order inquiry with its name, category, and relevant customizations. A configured WhatsApp number can open a prefilled message. Without a verified number, provide a copyable inquiry summary and a clear configuration notice—never a fake working checkout.

Do not invent:
- Product prices, discounts, stock or sales numbers
- Business location, phone, email or social media accounts
- Founder biographies, company history, reviews or endorsements
- Claims that stock/editorial images are Beadivine's finished work
- Guaranteed manufacturing options or turnaround times

Put all such values into one clearly editable configuration/content layer.

# 3. THE CENTRAL CREATIVE RULE: MAKE THE CRAFT THE INTERFACE

The distinctive digital interactions must originate in the physical craft of beadmaking, not in a generic animation playbook.

Study these real ideas:
- Individual beads rolling, sliding, aligning and threading
- Threads, strings, wires, curved paths and knots
- Bead sizes, shapes, finishes, textures and colors
- Repeating patterns and geometric arrangements
- Jewelry strands and hanging accessories
- Hands selecting, threading and assembling pieces
- The journey from loose beads to bags, necklaces, ties and waist beads

Translate these into UI concepts. Examples:

1. A thread that visibly guides visitors from one narrative chapter to the next.
2. Product pieces suspended from a horizontal beaded display rail.
3. A working pattern-building tool in which beads slide into place.
4. A construction story that transforms loose beads into a recognizable handbag.
5. A pattern wall that morphs to show different color families and matching product inspiration.

A fashion site might use hangers. A nail studio might use nail-shaped photography or virtual nail previews. **This beadcraft site needs its own equivalent visual intelligence.**

Do not treat random circles as sufficient bead-related creativity. Each signature effect must be readable, beautiful, usable, and specific to this business.

# 4. OVERALL CREATIVE DIRECTION — FROM A SINGLE BEAD

The site tells one continuous story:

> **A single bead becomes a strand. A strand becomes a pattern. A pattern becomes something beautiful.**

The homepage should gradually develop from materials to craft to completed products and personalized creations.

Emotional direction:
- Artistic, tactile and expressive
- Sophisticated but playful
- Contemporary and culturally relevant
- Handcrafted, precise and personal
- Colorful without being childish
- Premium without relying on predictable black-and-gold styling

The page should feel like a contemporary artisan design studio, not a general-purpose e-commerce template.

# 5. DESIGN SYSTEM

## Art direction

Balance spacious editorial composition with tactile, detail-rich imagery. Reference glass beads, lustrous pearls, translucent acrylic, ceramic, stone, metal accents, fine threads, and handmade patterns.

Suggested working colors:
- Warm Porcelain: `#F5F0E8`
- Deep Aubergine: `#332536`
- Terracotta: `#C47759`
- Emerald: `#327C68`
- Soft Lilac: `#C9B6D7`
- Champagne: `#D9BC8D`
- Warm Ink: `#251F22`

Use neutrals as the visual foundation and allow bead colors/product photography to provide expressive accents. Do not display every accent color at once.

Choose one exceptional editorial display font and one highly readable sans-serif. Build strong typographic hierarchy, beautiful spacing, responsive fluid type, and carefully controlled asymmetry.

Avoid a page that repeats the same card grid everywhere. Mix:
- Full-bleed product imagery
- Asymmetric product compositions
- Curved visual paths and suspended objects
- Large editorial typography
- Material close-ups
- Horizontal storytelling sequences
- Spatially arranged collections
- Consistent alignment and negative space

Design a shared set of tokens and reusable components, without losing each section's individuality.

# 6. SCROLL MOTION IS A MAJOR PRODUCT FEATURE

**Scrolling is not merely navigation; it should trigger the craft story and reveal content through meaningful motion.**

Implement a coordinated animation architecture.

## Required scroll behaviors

### Story-driven transforms
- A bead rolls into position as a chapter appears.
- A thread extends as visitors progress.
- Individual beads assemble into recognizable patterns.
- A selected product becomes the focus of a larger editorial composition.
- A bead strand leaving one section visually leads into the next.

### More interesting reveals
Do not apply the same fade-up to every heading and photograph. Choose masks, directional reveals, line-by-line typography, gentle scale, depth shifts, path drawing, and staggered motion based on the content.

### Scroll-scrubbed storytelling
At least one section should scrub through a coherent visual transformation in response to scroll position. It must have a logical beginning, middle and end.

### Horizontal exploration
Create a meaningful horizontal collection sequence driven by vertical scroll on desktop. It should read as a luxury display rail, not a plain carousel.

### Carefully chosen pinning
Use pinning for a limited number of signature sections only. Do not trap visitors in lengthy sticky scenes.

### Motion continuity
Consider how the visual motif of beads and threads carries across sections. The experiences should feel choreographed, not like unrelated animations.

## Motion personality

Smooth, fluid, tactile, controlled and physically believable. Avoid constant bounce, unnecessary spinning, dramatic zooms, infinite entrance sequences or transitions that delay customer actions.

Use Lenis only if it substantially improves the actual experience; preserve keyboard, anchor, accessibility and native scrolling.

The site must remain fast and responsive on mid-range mobile devices. Reduced-motion users must receive a comfortable, complete, usable experience.

# 7. HOMEPAGE EXPERIENCE

## Scene 01 — THE ORIGIN: Bead Assembly Hero

Create an exceptionally polished full-viewport hero that immediately communicates handmade beadcraft.

Hero centerpiece: a well-photographed beaded handbag or another confirmed handmade beaded accessory, with visible bead texture and careful studio lighting.

Suggested copy:
- Eyebrow: **HANDCRAFTED BEAD ARTISTRY**
- Heading: **Little pieces. Extraordinary creations.**
- Supporting line: **Every bead has a place. Every creation has a story.**
- CTA 1: **Explore the Creations**
- CTA 2: **Discover the Craft**

### Signature animation

At load, a restrained number of bead elements roll or slide along an elegant curved thread. They find their positions around the hero product. Use precise easing and tactile visual treatment.

A subtle pointer response can create depth for capable desktop devices. Avoid distorting the product or blocking navigation.

When the visitor scrolls, a thread element appears to continue into the following scene. Do not produce an expensive simulated pile of thousands of photorealistic 3D beads; use optimized SVG, CSS, image layers or canvas as appropriate.

Build a thoughtful mobile version rather than merely scaling down the desktop stage.

## Scene 02 — THE BEAD LANGUAGE: The Story Thread

An expressive introductory section built around a curved thread and progressive bead placement.

As the user scrolls, the thread draws through the section and reveals these short statements:
- **One bead.** A beginning.
- **One pattern.** A possibility.
- **One creation.** Entirely yours.

Synchronize path drawing, carefully timed typography and beads settling into place. Aim for a bespoke narrative transition rather than a plain scrolling marquee.

Maintain readable content if animation is disabled.

## Scene 03 — THE CREATION RAIL: Threaded Product Gallery

Build a distinctive horizontally progressing showcase based on a bead-string or hanging accessories display.

Feature category examples:
- Beaded Bags
- Necklaces & Chains
- Waist Beads
- Beaded Ties
- Other Accessories

Products should be arranged with intentional spatial hierarchy—not identical white rectangles.

### Desktop behavior
- Vertical scroll progress controls the horizontal movement of the rail.
- Each creation enters, becomes visually prominent, and yields to the next.
- The active product title, category and short descriptive text reveal.
- A small bead-string element may sway subtly or respond to motion.
- The section must be finite and naturally release scrolling.

### Mobile behavior
Use a practical touch-driven or explicitly controlled horizontal explorer rather than long scroll-jacking. Maintain sharp product images and obvious controls.

### Functional requirements
Every entry supports product details and a **Request This Piece** inquiry. Prices and availability remain unconfirmed unless real data exists. The CTA must identify the selected product.

## Scene 04 — THE BEAD PLAYGROUND: Build Your Own Pattern

**This is a core feature and must be a genuinely functional interactive tool.**

Create a tactile digital beading table that visitors can use to form an accessory design proposal.

### Step 1: Choose a supported piece
Implement realistic 2D preview geometry for at least:
- Necklace
- Waist Bead Strand
- Bracelet

The shop also makes bags and ties, but only offer them in the customizer if you implement distinct, believable geometry. Do not disguise a necklace as a bag.

### Step 2: Choose bead colors
Present a beautiful palette of color/material choices. Every choice must update real preview state.

### Step 3: Build a pattern
Provide usable controls for:
- Add bead
- Remove bead
- Change selected bead color
- Alternating colors
- Color blocks
- Repeating patterns
- Shuffle colors
- Undo last change
- Reset design

If arranging beads individually, offer explicit controls as an alternative to drag-and-drop.

### Step 4: Live preview
Render the actual arrangement using SVG or canvas, with subtle bead shading, highlights, and a visible strand shape. State changes must appear immediately and with controlled transitions.

### Step 5: Share the design
Generate a clear summary containing piece type, selected colors, ordered pattern, quantity or size where available, and any notes. Provide a copy action and a WhatsApp inquiry when a verified number exists. Never claim the maker has accepted the order automatically.

Treat all resulting designs as **concept proposals**, pending confirmation that Beadivine can produce the requested combination.

### Motion
When adding beads, animate them sliding onto the thread. When changing colors, use a smooth local transition. When randomizing, show an orderly pattern transformation rather than flashing shapes.

The playground must work with touch, mouse and keyboard, and should also be offered on a dedicated page.

## Scene 05 — BEAD BY BEAD: Making a Handbag

Create a signature scroll-controlled craftsmanship story that transforms materials into a completed beaded piece.

Four visual chapters:

1. **The Materials** — loose beads, color choices, thread and tools.
2. **The Pattern** — beads organized into rows and repeating structures.
3. **The Assembly** — the bead rows connect into recognizable bag panels.
4. **The Creation** — reveal the finished handcrafted beaded handbag.

Implement one tightly choreographed scroll-pinned sequence on desktop, with scrubbed animations, mask reveals, SVG paths, layer motion and controlled camera-like framing.

This should feel like a designed transformation, not a set of unrelated slides.

If real construction photos are unavailable, create an accurate, clearly labeled illustrative demonstration. Never falsely represent a generated construction sequence as authentic documentation of Beadivine's work.

On mobile, adapt to simpler scroll-triggered chapters with images that communicate each stage.

## Scene 06 — THE LIVING PATTERN WALL

Create an elegant interactive pattern/mosaic section based on arrangements of small bead-like elements.

Allow visitors to choose color families such as:
- Earth & Clay
- Ocean Glass
- Pearl & Champagne
- Sunset Beads
- Emerald Garden

The arrangement should visibly change in response to the palette. Where genuine matching product references exist, reveal them. If no real matching catalogue exists, keep the interaction an illustrative palette explorer and label it accordingly.

Avoid turning this into a generic child's game or unrelated random-dot visual.

## Scene 07 — THE COLLECTIONS

Create a practical but visually special browsing experience for:
- **The Bag Edit**
- **Necklaces & Chains**
- **Waist Beads**
- **The Statement Edit** (ties and unique accessories)

Each category has editorial imagery, clear product details, filtering, and inquiry actions. Use varied, intentionally designed image compositions rather than repetitive rectangular cards.

## Scene 08 — MADE WITH INTENTION

Explain the handmade process using close-up images of beads, threads, hands threading and assembling accessories, bead trays, and finished material details.

Heading: **Beautiful things take a little time.**

As the user scrolls, a subtle thread path can highlight material selection, pattern planning and careful construction. Keep all business facts authentic.

## Scene 09 — YOUR NEXT CREATION

Conclude with a strong editorial product photograph and a small final bead arrangement motion.

Heading: **Something beautiful starts here.**

Supporting copy: **Find a piece you love, or imagine one of your own.**

CTAs:
- Explore Creations
- Create Your Design
- Contact the Maker

Connect the final scene visually back to the hero motif.

# 8. REQUIRED PAGES

Build complete, distinctive pages that share the brand system:

1. **Home** — creative scroll narrative and signature interactions.
2. **Collections / Shop** — accessible category navigation and practical catalogue.
3. **Collection Details** — category-specific items and filtering.
4. **Product Details** — high-quality imagery, accurate details, and an order inquiry.
5. **Bead Playground** — dedicated interactive custom-design experience.
6. **Our Craft** — construction story, tools, materials and authentic studio narrative.
7. **Contact** — configured WhatsApp/email information, contact choices and clear instructions.

Do not create a fake payment flow, checkout or order confirmation.

Secondary pages must receive deliberate art direction and motion; they should not revert to generic templates.

# 9. PRODUCT DISCOVERY AND INQUIRY

Build a real structured product model supporting:
- ID and slug
- Product name and category
- Description and photos
- Materials and size options, when verified
- Color options, when verified
- Price, when confirmed
- Availability/customizable status, when confirmed
- Order or inquiry data

Product actions should be direct: a visitor can order/inquire without unnecessary extra clicks. The inquiry message should include the product name and relevant choices. A product can also have a detail view for people who want more information.

Use clear labels; opening WhatsApp is not the same thing as placing or confirming an order.

# 10. MOTION ENGINEERING

Preferred technologies:
- Next.js App Router
- TypeScript
- Tailwind CSS
- GSAP and ScrollTrigger for custom scroll timelines
- Motion for React when useful for isolated component transitions
- Lightweight SVG for bead strands, paths and patterns
- Canvas only where genuinely useful for efficient bead rendering
- Lenis only if it provides a tested improvement
- Accessible UI components and well-structured state

Choose one animation owner per property:
- GSAP for timeline-driven and scrubbed scroll interactions
- Motion for contained React transitions where appropriate
- CSS for inexpensive hover/focus effects

Do not have competing libraries animate the same transform simultaneously.

### Motion implementation checklist

- Cinematic and responsive hero reveal
- Scroll-animated bead-and-thread narrative
- Horizontal product rail
- Scroll-scrubbed construction scene
- Line-by-line or clipped typography reveals
- Product image transitions
- Interactive pattern transformations
- Meaningful hover and tap feedback
- Controlled page or view transitions
- Reduced-motion equivalents
- Correct animation cleanup on unmount

Use transform/opacity as preferred animatable properties. Avoid expensive persistent blur and large repaint regions. Pause offscreen animations; control resource usage on mobile.

# 11. PHOTO AND ASSET STRATEGY

Image choice must explicitly communicate beadcraft. Prioritize:
- Handmade beaded bags shown in full
- Beaded necklaces and chains
- Waist bead strands
- Beaded neckties
- Finished beadwork jewelry
- Close-up bead patterns and reflective textures
- Loose glass/acrylic beads
- Hands threading, tying and assembling beads
- Bead trays and actual tools

Avoid generic fashion models, unrelated jewelry, decorative stock scenes, or images that do not accurately depict the item described.

If real studio photos are unavailable, use licensed editorial reference photography with source credit and clear disclosure. Do not claim stock imagery is verified Beadivine work or stock that is available to purchase.

Generate or design specialized visual assets only as needed for clearly planned motion experiences. Document asset sources and licensing in `ASSET_SOURCES.md`.

Use realistic image cropping, responsive image sizes, optimization and appropriate loading priorities.

# 12. NAVIGATION AND UX

Suggested primary navigation:
- Home
- Collections
- Bead Playground
- Our Craft
- Contact

Visible primary action: **Explore Creations**.

Create a memorable but legible desktop navigation and polished mobile menu. Every link and button must work. Avoid animation that delays access to the next page.

Include useful product search/filtering if the catalogue warrants it. Empty states must be clear.

# 13. RESPONSIVE REQUIREMENTS

Desktop should take advantage of expansive composition, spatial depth and scroll storytelling.

Tablet should adapt layouts, composition and controls deliberately.

Mobile must be its own carefully art-directed version:
- Touch-friendly bead interaction
- Simplified horizontal/gallery motion
- No unavoidable long scroll pinning
- No tiny product cards
- No overflow
- Clear readable type
- Accessible inquiry actions
- Optimized animations for modest devices

Test widths at **360, 390, 768, 1024, 1280, 1440 and 1920 px** and relevant portrait/landscape cases.

# 14. ACCESSIBILITY AND PERFORMANCE

Accessibility requirements:
- Semantic HTML and proper heading hierarchy
- Keyboard navigable gallery and configurator
- Visible focus states
- Adequate contrast
- Screen-reader-friendly product text
- Labeled controls and dialog behavior
- Alternatives to drag gestures and scroll choreography
- Reduced-motion support
- Correct image descriptions
- Touch targets sized appropriately

Performance requirements:
- Fast initial rendering
- Optimized hero asset loading
- Lazy load nonessential media
- No significant layout shifts
- No scroll stutter
- Efficient animation cleanup
- Minimal third-party scripts
- Graceful fallback on low-powered devices

A complex animation that runs poorly is not a successful creative feature.

# 15. CONTENT AND CONFIGURATION

Centralize business data so the site can become real without rewriting the application:
- `siteConfig`: brand, email, WhatsApp, location, socials, SEO
- Products and collections
- Optional validated prices
- Material and color options
- Images/source metadata
- Customization constraints
- Site copy

Unconfirmed values should have honest placeholders, not fabricated real-world assertions.

Build safe fallback states for missing WhatsApp or email details. Do not embed secrets in client code.

# 16. IMPLEMENTATION PHASES

## Phase 1 — Inspect and define the architecture

Inspect this repository. Initialize a clean application if needed. Write a concise `CREATIVE_DIRECTION.md` and a `MILESTONES.md` tracking plan. Record assumptions and unavailable business inputs.

**Do not wait for a separate design approval. Proceed directly to implementation.**

## Phase 2 — Design system and foundations

Implement typography, colors, layout, navigation, content model, reusable components, motion utilities and responsive structure.

## Phase 3 — Hero prototype

Build the actual animated bead-thread hero and inspect rendered desktop/mobile results. Correct the composition and motion before scaling out.

## Phase 4 — Three signature features

Prioritize:
1. Threaded horizontal product gallery
2. Functional Bead Playground
3. Bead-by-bead scroll construction story

Deliver real interactive behavior and polished art direction. If an approach is too heavy, simplify the technique—not the idea.

## Phase 5 — Complete homepage

Implement every narrative scene and choreograph the transitions across sections. Verify scroll flow and responsiveness.

## Phase 6 — Supporting pages

Build the catalogue, collection, product, playground, craft and contact pages with equal care.

## Phase 7 — Functional integration

Complete filters, detail views, customization state, pattern presets, inquiry summaries, contact actions, loading and error states. Verify every control.

## Phase 8 — Browser and visual QA

Run the application. Inspect actual rendered desktop, tablet and mobile views. Capture screenshots where supported. Evaluate image cropping, typography, scroll timing, motion smoothness and consistency. Refine weak layouts.

## Phase 9 — Technical QA

Run typecheck, lint, build and relevant tests. Test the bead customization logic and customer inquiry flow. Check keyboard and touch behavior and reduced-motion handling.

## Phase 10 — Polish and handover

Dedicate a final pass to timing, easing, responsive motion and visual quality. Document completed features, remaining limitations, real business information still needed and deployment status.

Commit coherent, meaningful changes as the implementation progresses. Do not manufacture artificial commits solely to increase commit counts.

# 17. ANTI-PATTERNS — DO NOT DO THESE

- Generic centered hero and side-by-side text/image layout
- Endless ordinary product cards with basic fade-up
- Random floating circles labeled as beads
- Fake bead customizer whose buttons do not alter state
- Copy-paste marquee with no craft relevance
- Unrelated stock photography
- Excessive glassmorphism or gradients
- Heavy unnecessary real-time 3D
- Long sections that hijack scrolling
- Repetitive motion effects on every section
- Incorrect claims about the business or products
- Functional-looking but dead buttons
- Fake payments or order confirmations
- Desktop-only visual ideas that break on mobile
- A polished hero with unfinished inner pages
- Claiming tests or browser verification ran when they did not

# 18. DEFINITION OF DONE

Do not mark the project complete until:

- [ ] The business is recognizable from its interface and imagery.
- [ ] The hero includes a meaningful, polished bead-thread animation.
- [ ] The scroll narrative uses distinctive and cohesive transitions.
- [ ] The horizontal product rail functions.
- [ ] The Bead Playground has real state, controls, preview and copy/share.
- [ ] The four-chapter crafting story is visually compelling.
- [ ] Every required page is implemented.
- [ ] Product browsing, filters and inquiries work.
- [ ] Desktop, tablet and mobile layouts are polished.
- [ ] Reduced motion, keyboard and touch controls work.
- [ ] Typecheck, lint, build and available tests pass.
- [ ] Images are relevant and sources documented.
- [ ] Missing business information is not misrepresented.
- [ ] Visual QA of running pages was attempted with available tools.
- [ ] Known gaps and operational requirements are documented.

# 19. FINAL EXPECTATION

Visiting Beadivine should instantly feel like entering a distinctive handmade beadcraft studio—not a standard product catalogue with attractive animations.

The user should experience beads connecting, threads moving, patterns assembling, products transitioning into focus and materials gradually becoming finished creations.

The scrolling should feel alive, beautiful and intentional. Every signature interaction should be inspired by the actual business.

The Bead Playground should be a delightful tool that helps visitors communicate real custom-design ideas.

The final website must combine visual originality, function, polish, speed, accessibility and maintainable code.

> **The guiding principle:** Animation alone is not creativity. Creativity is an interaction that could only belong to this business.

---

# START IMPLEMENTATION NOW

Inspect this repository, set up the project, implement the creative direction, build all pages and signature experiences, test the running website, refine the UI and motion, and document the final status. Make sensible choices independently. Do not halt at a planning stage or wait for routine approval.
