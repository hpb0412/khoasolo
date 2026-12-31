# Palette-independent favicon

The new mark is a custom geometric **K**: a vertical support with angled, platform-ended spans. It uses only neutral black and white, with a light keyline around a dark rounded tile so it remains visible on both light and dark browser chrome. It does not follow the site's palette selector.

The canonical artwork is `public/favicon.svg`. Matching assets include 16px/32px PNGs, a 16/32/48px ICO, an Apple touch icon, Android icons at 192/256/512px, a Windows tile, and a silhouette-only Safari pinned-tab mask. `Document.astro` references these public assets. The manifest uses real public URLs rather than source aliases; browser tile metadata is neutral rather than blue.

## Preserved originals

Every old favicon-related file was renamed by appending the literal suffix `.old`, not deleted or overwritten:

- `public/favicon.svg.old`
- All ten former files under `src/assets/favicon/`, including `favicon.ico.old`, `favicon-16x16.png.old`, `favicon-32x32.png.old`, and the old manifest/configuration files.

All eleven backups were checked against their pre-rename byte counts and SHA-256 digests. No active favicon link references an archived file.

## Verification

- Visually inspected at native 16px, 32px, and larger sizes, against light/dark browser backgrounds and all six site palettes.
- SVG checker found no flagged problems; full-size and 16px renders were inspected.
- PNG dimensions and neutral RGB channels verified; ICO directory and embedded 16/32/48px images decoded and verified.
- All seven favicon/manifest links and the browser tile assets return HTTP 200 from the production build. Manifest icon URLs and dimensions match the generated files.
- Verified that favicon links and bytes remain unchanged across all six site palettes and both browser color preferences.
- Production build and Astro diagnostics pass with 0 errors and 0 warnings; no browser exceptions during the checks.
