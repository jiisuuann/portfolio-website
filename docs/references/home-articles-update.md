# Home & Articles update

Local preview: http://127.0.0.1:3003. No commit, push or deployment performed.

## Changes

- `components/profile-introduction.tsx`: extracts the existing About introduction verbatim, using the existing profile content and ProfileImage. Both pages render this same server component, without page-specific variants.
- `app/page.tsx`: replaces only the previous Hero; all subsequent section markup is retained.
- `app/about/page.tsx`: replaces the inline introduction with the shared component. Remaining content is retained.
- `content/articles.ts`: ten approved records in exact requested order, including English/Korean titles, category, year, approved English abstract and unchanged original URL query parameters. Genesis keeps stable ID `genesis-2023`; no duplicate.
- `components/article-accordion.tsx`: single-open state; native keyboard-accessible row buttons; linked, labelled summary regions; collapsed content is inert and hidden from assistive technology. The external link is a sibling of the toggle, so clicking it does not change accordion state.
- `app/articles/page.tsx`: keeps existing heading/introduction and renders the data-driven accordion.
- `app/globals.css`: adds scoped article disclosure styles, matching existing grid breakpoints, typography and divider tokens. Restrained 200ms grid animation with an explicit reduced-motion override. No global token values changed.
- This handoff document.

## Verification

- `npm run typecheck`: passed.
- `npm run build`: passed.
- About intro before/after: all 11 descendant elements match text/image source, bounds, computed font family/size/weight and line height at 1440px.
- Home and About introductions: same measured values at 1440px; identical introduction markup at 390px.
- All 10 rendered English titles, categories, years, summaries and URLs match the approved attachment, normalizing source line wraps only. IDs and original URLs are unique.
- Default collapsed state; click expansion; same-row collapse via Space; Enter activation; opening a second row closes the first; Tab reaches the original link with visible focus. Closed panels have inert and aria-hidden attributes, visibility:hidden, and zero height.
- All ten original links tested opening separately with query parameters preserved. All ten destination pages loaded their original article headings successfully. Resulting URLs and page headings are saved in the local screenshots directory as original-link-verification.json.
- Source Articles page retains its expanded state after link clicks; links have target=_blank and rel="noopener noreferrer".
- Desktop 1440px and mobile 390px reviewed; Articles also checked at 320px with no horizontal overflow. Reduced-motion behavior is explicitly covered by CSS.
- SHA-256 checks verify 58 protected Project/Work assets, routes and content files, profile content, header and cursor files are unchanged by this update.
- No original portfolio PDFs were accessed or modified during this update.

## Screenshots

Local, Git-ignored directory: `tmp/home-articles-screenshots/`.

- home-desktop.png / home-mobile.png
- about-before.png / about-desktop.png / about-mobile.png
- articles-collapsed-desktop.png / articles-collapsed-mobile.png
- articles-expanded-desktop.png / articles-expanded-mobile.png

No unresolved implementation issues identified.
