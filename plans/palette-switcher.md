# Footer palette switcher

Available in both development and production. A small, monochrome **Appearance** icon sits after “Built with Astro,” separated by a dot. It is part of the footer, not a floating corner control.

Available options:

- Forest charcoal + pale lime — the default green palette.
- Graphite + copper.
- Ink + ice blue.
- Light concrete + oxide red.
- Warm charcoal + golden ochre — a dark, warm charcoal background with pale yellow accents and golden bridge paint.
- Rose charcoal + blush — a dark, rose-tinted charcoal background with soft pink accents and matching bridge paint.

The panel starts closed. Clicking the icon only opens or closes the panel; palette changes happen exclusively through its native dropdown. The popup sits above the footer so it does not cover “Back to top” or the credit text. Its horizontal position is clamped to the viewport. Escape closes it and restores launcher focus; an outside click or scrolling the launcher offscreen also closes it.

The launcher has an 18px icon inside a 44px tap target. The dropdown keeps native keyboard/touch behavior but uses a decorative SVG chevron with a 12px right inset and 44px reserved text padding.

Palettes change interface colors, bridge paint, browser theme color, and native control color scheme. They do not change SVG geometry, character size or position, content, or actual project screenshots. Green remains the fresh-page default; selection is temporary and reloading restores it. Nothing is written to storage. Without JavaScript, the control is omitted and the green site remains usable.

## Implementation

Palette definitions and SVG paint mappings are in `src/data/palettes.ts`. The control, popup positioning, and color overrides are in `src/components/platform/AppearanceControl.astro`, rendered by `PlatformFooter.astro`. The development-only import and floating preview panel have been removed.

This supersedes the earlier development-only palette preview. Making the switcher public was explicitly approved; alternative palette data and scripts are now intentionally included in production builds.

## Verification

- Production build passes; Astro diagnostics report 0 errors and 0 warnings across 37 files.
- Verified the control in both the development server and production preview. It starts closed; opening or closing it does not change the selected palette.
- Layout checks at 320, 375, 390, 414, 640, 768, 1024, 1440, and 1920px find no horizontal overflow, launcher/link overlap, or open-panel overlap with “Back to top.” Opening the panel does not shift the footer.
- Measured the chevron's 12px right inset, the field's 44px reserved right padding, and the launcher's 44px touch target.
- All six palettes pass automated desktop and mobile axe scans with 0 violations. Automated checks are not a complete accessibility certification.
- Verified keyboard opening, Tab to the native dropdown, type-ahead selection, Escape focus restoration, outside-click closing, scroll-away closing, and green defaults after reload.
- Bridge geometry, character dimensions, and real project screenshots remain unchanged. Without JavaScript, the appearance control is hidden and the green site remains usable.
