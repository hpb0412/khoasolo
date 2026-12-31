# Résumé alignment

Source: `~/zgentic/khoa-cv/Khoa_Do_Senior_Frontend_Engineer.md`. The source résumé was read, not modified.

## Applied scope

- Primary positioning is Senior Frontend Engineer, with React/TypeScript architecture and Node.js full-stack delivery. Homepage title, description, identity, introduction, and the existing About page now agree.
- Profile facts live in `src/data/platformPortfolio.ts`. The experience figure is the résumé’s stated **13+ years**, rather than an automatically increasing tenure estimate.
- Tamara Pay is **Jul 2021 — May 2026**. The career strip reads dates and roles from the same experience records as the professional-impact section. No current employer or availability is inferred.
- Professional impact appears before personal projects. The existing `ExperienceCheckpoint` component is now rendered, with open rows matching the current design. Additional architecture and delivery details use native disclosures that work without JavaScript.
- Tamara achievements cover three rebrands, the independent four-month Vue migration, six micro-frontend prototypes and adoption across three products, two-week campaign delivery with the collaborating team, and mentorship. Additional detail preserves the separate Admin architecture contribution and shared libraries across 4+ applications.
- Zalora achievements cover leadership of seven engineers across six Asian markets, catalog reductions, compile/deployment/rollback improvements, infrastructure use, and checkout. The revenue claim retains **“contributing to”**; infrastructure improvement retains **“up to.”** The React Native result remains in the additional detail.
- A concise LogiGear entry completes the career history.
- The toolkit now prioritizes the résumé’s frontend, Node.js/data, testing/delivery, and cloud technologies. Odin and AI workflow tools sit with personal experiments. Existing project stacks remain intact.
- The Work navigation and hero action lead to professional experience. Work stays active through the personal-project section as well.

The visual direction, main headline, bridge artwork, personal-project data, experiment data, and contacts are preserved. Education, a résumé download, and a public phone number were not included in this approval.

## Verification

- Production build passes; Astro diagnostics report 0 errors and 0 warnings across 35 files.
- Browser checks at 320, 375, 390, 414, 640, 768, 1024, 1440, and 1920px find no horizontal overflow, including expanded experience details.
- Automated axe checks report 0 violations on desktop with experience details expanded and with the mobile menu open. This is not a complete accessibility certification.
- Verified résumé facts and technology list, section ordering, excluded optional information, updated About content, Work navigation across both sections, native disclosure keyboard interaction, no-JavaScript behavior, reduced motion, and existing routes.
- No browser exceptions or failed local assets. No production dependency or lockfile changes.
