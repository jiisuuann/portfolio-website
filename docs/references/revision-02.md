# Revision 02 — local change record

Date: November 17, 2026. No commit, push, or deployment is authorized or performed for this revision.

## Changes

- Updated the existing app, retaining Git history and App Router architecture.
- Navigation is exactly Home / Work / Articles / About, with left wordmark and circular light-gray icon-only email action.
- Removed category filters, counters, invented subtitles, editorial case-study copy, decorative labels, footer slogans, and visible cursor-control text.
- Home follows Introduction, Education, Work Experience, Selected Work, Across Disciplines, Footer. Data tables contain only verified organization, role/degree, and dates.
- Across Disciplines contains exactly Creative, Analytics, Strategy with balanced, replaceable line graphics.
- Added Work index with the three original covers and project links. Existing covers and portrait remain byte-identical.
- Replaced detail bodies with all 19 full original pages, in exact sequence. Removed superseded crop assets. The page manifest is separate from layout code.
- Added one external Genesis article row matching the supplied reference's column/divider approach; English and Korean title fields are separate.
- About retains the existing introduction and portrait, adds verified resume rows and all four requested leadership entries, then Resume and Contact.
- Added official Freesentation Regular/Bold and its SIL OFL license, loaded with next/font/local at a default -0.03em tracking.
- Prepared locale types and article translation-link fields only. No language toggle, translation pages, analytics dashboard, or Figma connection.

## Source verification and missing asset

All required source documents and the Articles reference were found. See `content-provenance.md` for checksums and exact mappings. The original portfolio and resume remain unchanged, private, ignored by Git, and outside public assets.

A separately approved **public-safe resume PDF is unavailable**. The Resume section layout is present; `content/site.ts` sets `publicResume` to null so no broken or private download link is exposed. A public-safe PDF can be connected later.

## Verification

- TypeScript and production build pass.
- Visually reviewed all 19 exported full pages in contact sheets against the source; correct page counts and 16:9 proportions.
- Browser review: desktop Home section order, four navigation items, local Freesentation, -0.03em tracking; Articles row columns/link; mobile About and complete Plort page stack.
- No horizontal overflow in inspected responsive views; full-page images retain their aspect ratio.
- Email icon successfully copies the verified address and navigates to About's contact section.
- Resume section contains no download link while the public-safe asset is absent.
- Published project images total approximately 4.5 MB; first page eager, subsequent pages lazy-loaded.

## Local preview

Run `npm run dev`, then open the Local URL (normally http://127.0.0.1:3000). Review `/`, `/work`, `/articles`, `/about`, and the three `/projects/` pages. Screenshots and export contact sheets are in ignored `tmp/revision-02/`.

## Project header correction

The user clarified that full PDF pages supplement, rather than replace, the website introduction. Restored a reusable editorial header for all three projects, with title in column one and original overview plus category, duration, role, and contribution starting in column two. Category labels are verbatim from portfolio page 3; other metadata comes from pages 19, 25, and 32. No invented subtitles or extra summaries. Original full-page image collections are unchanged, within the existing 1600px site shell. Added a simple Work link below the page stack. Home, Work index, Articles, About, global navigation, and footer were not changed by this correction.
