# Content & page update handoff

This request supersedes Revision 02's four navigation items and three-project limit. Navigation is now Home / Projects / Work / Articles / About. No release action has been taken.

## Sources and physical page mappings

All page numbers below are physical PDF pages, counted from 1. Private originals remain unchanged in source/ and are ignored by Git. Published exports are separate WebP files under public/projects/ for Projects and public/work/ for Work. Source filenames, SHA-256 hashes, intrinsic export sizes, sequences and preview page numbers are recorded in content/additional-pages.json. Regenerate only these new exports with scripts/extract_content_update.py using pypdfium2 and Pillow.

| Entry | Source | Complete detail sequence | Metadata | Provisional preview images |
| --- | --- | --- | --- | --- |
| Custom;Code | Original portfolio | 38–41 | Category p.3; description, role, duration, contribution p.38 | Cover: complete p.38 |
| LOAD | Kia PBV | **2, 4, 5, 6, 7, 8, 9, 11** | User-approved display title; original Korean headline p.1 | Cover: complete p.2 |
| the.WATERMELON | Original portfolio | 5–11 | Category/description/role/period p.5; organization p.3 | Complete pp.6, 9 |
| JJeomNet | Original portfolio | 12–14 | Category/description/role/period p.12 | Complete pp.13, 14 |
| 9oormthonUNIV | Original portfolio | 15–17 | Category/description/role/period p.15; display spelling matches user request | Complete pp.16, 17 |

Existing project page sequences (19–24, 25–31, 32–37) and image assets are untouched. All new detail pages and previews preserve complete original pages, their proportions and order. No new collages were created. Preview choices are provisional for user review; full-page previews avoid cropping original materials.

## Missing information and review items

- LOAD: no verified project category, date/period, role or contribution was found. Empty fields are omitted rather than rendered as invented metadata. The year is also omitted on its card.
- Work contributions are not stated in the source; omitted.
- Work preview choices need editorial review: pp.6/9, 13/14, 16/17. These are complete pages rather than newly cropped artwork.
- The Home selected-project section retains its original three projects. All five are available at /projects.
- /work intentionally changes from the former project index into the requested Work index. Existing project detail URLs remain valid; internal project-index and return links now point to /projects. Redirecting /work would conflict with the explicitly requested new route, so no redirect is installed.

## Changed files in this update

Routes: app/page.tsx, app/projects/page.tsx, app/projects/[slug]/page.tsx, app/work/page.tsx, app/work/[slug]/page.tsx.

Components: components/header.tsx, components/disciplines.tsx, components/project-card.tsx, components/project-introduction.tsx, components/index-introduction.tsx, components/portfolio-detail.tsx (shared detail shell), components/work-row.tsx.

Content/assets: content/site.ts, content/projects.ts, content/work.ts, content/additional-pages.json, public/projects/{custom-code,load}/ and public/work/{the-watermelon,jjeomnet,9oormthon-univ}/. Other changes: app/globals.css (scoped Work/slogan rules and intrinsic page ratio), scripts/extract_content_update.py, this handoff.

No changes to global typography/spacing tokens, cursor, icons, fonts, existing artwork, About content, or Articles content. Articles and About use the approved new shared navigation.

## Validation

- npm run typecheck: passed.
- npm run build: passed; five project and three Work detail routes generated.
- Browser: five Projects cards in specified order; three Work rows in specified order, exactly two images each, vertically stacked Category/Role/Period, no nested interactive elements; Work row click opens shared detail template.
- LOAD DOM: exactly 8 images with physical source-page sequence 2,4,5,6,7,8,9,11; all eight successfully loaded.
- Active navigation checked on Home, Projects, Work, new detail routes, Articles and About.
- Desktop 1440px and mobile 390px reviewed; Work navigation also checked at 320px. No horizontal overflow on inspected routes.
- SHA-256 checks confirm app/about/page.tsx, app/articles/page.tsx and content/articles.ts unchanged by this update.
- New extraction script verifies original PDF hashes before/after rendering.
- Screenshots: tmp/content-update-screenshots/{home,projects,work,load}-desktop.png and corresponding mobile screenshots. These local review artifacts are ignored by Git.
- Local production-build preview: http://127.0.0.1:3003.
