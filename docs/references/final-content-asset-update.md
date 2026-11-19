# Final content & asset update

Local production-build preview: http://127.0.0.1:3003. No commit, push or deployment performed.

## Changes

- `content/work-thumbnails.ts`: six user-supplied PNG records with verified 1728 × 972 dimensions, descriptive alt labels and actual existing paths.
- `content/work.ts`: index previews now use those records; detail pages continue to use the untouched original page manifest.
- `components/work-row.tsx`: renders custom preview records through the shared protected image component.
- `content/projects.ts`: LOAD year 2026, category Product Management & Strategy, role PM, duration Sep 2026 – Oct 2026, and the exact user-approved English overview. Contribution remains empty; there was no existing percentage to preserve or flag.
- `app/globals.css`: one semantic `--background: #f0f0f0` token, consumed by body and header. No background token previously existed. All other token values and artwork backgrounds are unchanged.
- `components/protected-image.tsx`: Next Image wrapper with draggable=false and image-only drag/context-menu cancellation. No document/global context-menu handlers or text-selection restrictions.
- `components/project-card.tsx` and `components/portfolio-pages.tsx`: reuse the same protected image wrapper, preserving existing image props and markup. Shared cards also protect the selected project artwork on Home; the synchronized profile introduction is untouched.
- `.vercelignore`: explicitly excludes Finder .DS_Store metadata from future CLI uploads, without deleting files.
- This handoff document.

Articles content and accordion already satisfy this request and remain unchanged. All ten records, their English summaries and exact query strings were compared with the latest approved attachment. Korean titles and the existing Genesis ID are retained.

## Path discrepancy

Four PNGs exist in the requested thumbnail/ directories. JJeomNet's two PNGs actually exist at:

- `/work/jjeomnet/web-jjeomnet-thumbnail-1.png`
- `/work/jjeomnet/web-jjeomnet-thumbnail-2.png`

Those actual paths are used. No files were moved, renamed, regenerated or substituted. All six original PNGs remain unchanged. There is no need to relocate JJeomNet's files for the current implementation.

## Validation

- npm run typecheck and npm run build passed.
- All six PNGs loaded in the browser; each retains the measured desktop size 428.6484375 × 241.109375 CSS px at 1440px width, object-fit:contain, the existing gap and vertical alignment.
- Work page manifests and all existing assets/PDFs have unchanged SHA-256 hashes. Detail sequences remain 5–11, 12–14, 15–17. LOAD cover and selected physical pages 2,4,5,6,7,8,9,11 are untouched.
- Home/About introduction component, page source and profile content have unchanged hashes.
- LOAD metadata/overview and all eight image source-page attributes verified in rendered output; Projects card data includes year 2026.
- Body and header compute to rgb(240,240,240) across Home, Projects, LOAD, Work/detail routes, Articles and About.
- Exactly 10 articles, all initially collapsed. Click, Space, Enter, single-open state and collapsed-panel inert attributes verified. Existing reduced-motion CSS is preserved.
- All ten original beMyB URLs loaded their article headings successfully; exact query strings and target=_blank/rel=noopener noreferrer verified.
- Every artwork image has draggable=false. Direct handler checks confirm dragstart and contextmenu cancellation while image props are preserved. Native right-click on a Work image showed no image menu. Text selection remains auto, rows remain links, and keyboard navigation is retained.
- Desktop 1440px and mobile 390px reviewed. No horizontal overflow on Work, Projects, LOAD or Articles.
- Screenshots are local, Git-ignored artifacts in tmp/final-content-screenshots/.

## Source-file exposure audit

This audit covers the current local production build and deployment inputs; the already-deployed remote production site was not independently audited or changed.

- No PDF, environment or private-key files, or symlinks were found in public/. No PDFs/environment/private-key files were found in .next/static/.
- Source PDFs, the original profile photograph and .env.local remain Git-ignored; git ls-files shows no tracked PDFs or secrets.
- .vercelignore excludes source/, environment files, PDFs, Git/editor state and secret-key extensions. Finder metadata is additionally excluded from future uploads. Existing metadata files were not deleted.
- Local requests for the original portfolio PDF, Kia PBV PDF, private resume, original profile image, .env.local and .git/config returned 404. No private source download routes are implemented.
- Published PNG/WebP artwork is intentionally public and remains downloadable through its asset URL or browser tools. The image handlers are only a convenience deterrent, not complete download prevention.
- Keep original PDFs and other private material outside public/ and preserve the deployment ignores. If an original must later be shared privately, serve it through authenticated storage or a permission-checked endpoint; do not place it in public/.

No remaining implementation blockers. The JJeomNet location discrepancy is documented above; remote production exposure verification remains outside this local update.
