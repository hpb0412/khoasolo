# Portfolio redesign

## Direction

- **Product:** Khoa Do’s portfolio for people evaluating his full-stack and platform-modernization work.
- **Character:** Grounded, technical, quietly playful.
- **World:** A platform under construction, with existing foundations worth preserving.
- **Moments:** A custom isometric bridge in the hero, followed by real project interfaces.
- **Signature:** The small square checkpoint, repeated in section introductions.

The original platform-world brief is retained. It is a normal website, not a game, and does not require a canvas, 3D engine, or generated artwork.

## What was getting in the way

The hero repeated the introduction inside a large character-status card. Cyan and lime borders, offset shadows, pill labels, and heavyweight uppercase text competed across every section. Projects looked like the same cards as skills and values; none showed the products. Game vocabulary made navigation less obvious. Scroll animations hid content until JavaScript and intersection callbacks revealed it, and background movement continued indefinitely.

## What changed

1. **Spacing:** A consistent layout rhythm, 1280px content cap, and responsive section spacing. Skills, principles, and project details now have different layouts instead of repeating a card grid.
2. **Color:** Replaced blue washes and colored borders with a dark green-charcoal foundation. The bridge carries the richer greens; pale lime identifies the primary action and headline emphasis.
3. **Icons:** Removed decorative portal symbols and status ornaments. Simple directional arrows explain navigation; checkpoint squares carry the platform reference.
4. **Copy:** The headline now connects directly to the modernization story. Conventional navigation labels and “View project” replace “Spawn,” “Loadout,” and “Enter portal.” Existing project facts, skills, contact details, and section order remain.
5. **Type:** Kept the existing type families, reduced display weights, and established a clearer headline/body/metadata hierarchy. Interface metadata is at least 12px, apart from decorative browser-window chrome.
6. **Layout:** A large asymmetric hero pairs positioning with a meaningful scene. Principles use open columns, skills use grouped rows, EPD Comparison is featured, and experiments use a compact link list. Mobile has a native expandable navigation menu.
7. **Details:** Added active-section navigation and mobile-menu focus handling, Escape dismissal, outside-click dismissal, and resize cleanup. Corrected the experience calculation to start in 2013. Fixed duplicate document titles and malformed Twitter image metadata. Browser theme and overscroll colors match the homepage.
8. **Visuals:** Built an original, lightweight SVG bridge between old and new platforms. Captured the three linked public project sites and stored optimized WebP previews locally. Cost Ctl’s public screen requires authentication, so its image is explicitly labeled “Authentication screen”; no fictional dashboard is presented.
9. **Motion:** Replaced the landing page’s GSAP dependency with a short native Web Animations entrance. No looping decorations, scroll-hidden content, or permanent `will-change` layers. Content remains visible without JavaScript. The production landing module measured 2,122 bytes uncompressed / 969 bytes gzip.

Project preview source files are in `src/assets/projects/`. They are snapshots, not live embeds; replace them when the products change. No production dependencies were added or upgraded.

## Verification

- Production build: passes; all existing generated pages remain.
- Astro diagnostics: 0 errors, 0 warnings across 35 files.
- Browser layout checks: 320, 375, 390, 414, 640, 768, 1024, 1440, and 1920px; no horizontal overflow or offscreen text/link blocks.
- Automated axe checks, WCAG 2 A/AA and 2.1 AA: 0 violations on desktop and with the mobile menu expanded. Automated checks are not a complete accessibility certification.
- Tested skip link, active navigation, mobile keyboard interaction, Escape, link-target focus, outside click, and desktop/mobile resizing.
- Verified project images load, no browser exceptions, and no failed local asset requests.
- Verified visible content and native menu with JavaScript disabled; no animations with reduced motion enabled.
- Existing about, blog, post, RSS, sitemap, and robots routes return HTTP 200.
- SVG text check: no flagged problems; inspected full-size and icon-size renders.

Design craft audit informed by **unslop**, Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.

## Separate maintenance finding

Installing the existing lockfile reported 22 dependency advisories (6 moderate, 14 high, 2 critical). Package versions and the lockfile were deliberately left unchanged rather than applying unrelated or potentially breaking upgrades during a visual redesign.

## Project presentation follow-up

Cost Ctl and Party Scout are now compact, text-only archived entries. Their screenshots, preview frames, launch links, and unused image assets were removed; no unverified source-code links were added. EPD Comparison retains its actual product screenshot and launch link. All three project dates were removed from both presentation and project data.

Cost Ctl is described as **small-business finance tracking**, with expense management, dashboards, authentication, and RPC APIs—not personal finance. The identity line remains **Senior Frontend Engineer**; Node.js full-stack delivery stays in the introduction and metadata.

Production build and Astro diagnostics pass (0 errors, 0 warnings). Browser assertions verify the single remaining preview, text-only archived entries, absence of project dates and retired launch links, correct finance positioning, and unchanged identity. Responsive checks from 320–1920px and desktop/mobile automated accessibility checks also pass.

## Bridge geometry follow-up

Rebuilt the span as an open-ended U-shaped channel with two continuous parapets, including visible end faces and top caps. The deck, walls, and character now share one slope calculation; the landings meet the actual island edges at heights 0 and 36. Removed the central support pier: its late SVG draw order made it paint over the walkway and read as an obstacle. Painter order is now far wall, deck, engineer, near wall.

The engineer is a three-quarter back view, stepping up/right toward the next release, without the old front-facing facial silhouette. The accessible scene description reflects that direction. Geometry assertions verify wall/deck joins, equal wall heights, connected caps, flush landings, and deck-aligned feet. Production build, typechecks, 320–1920px browser checks, desktop/mobile axe scans, and SVG text checks pass; full-size and small renders were visually inspected.
