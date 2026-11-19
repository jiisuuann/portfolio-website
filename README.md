# Jisu An — Portfolio, Revision 02

Existing Next.js App Router site, updated locally. Uses TypeScript, Tailwind CSS, reusable components, and licensed local Freesentation fonts. No new deployment is authorized for this revision.

## Preview

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000), or the Local URL printed by Next.js if that port is occupied.

```sh
npm run typecheck
npm run build
npm start
```

The scripts retain Webpack because Turbopack's PostCSS subprocess could not bind its internal port in this desktop environment. Node 24 is used locally and in the existing Vercel project.

## Routes

- `/`: original introductory message, Education, Work Experience, Selected Work, Across Disciplines.
- `/work`: exactly Clucid, Plort, Planty. No category filters or visible tags.
- `/articles`: exactly the user-approved Genesis article, with a clickable external row.
- `/about`: original introduction and portrait, Education, Work Experience, Leadership, Resume, Contact.
- `/projects/clucid`: full original PDF pages 19–24.
- `/projects/plort`: full original PDF pages 25–31.
- `/projects/planty`: full original PDF pages 32–37.

The shared email icon copies the verified address and opens About. Keyboard focus exposes project previews. The small desktop cursor has native fallback for keyboard, touch, reduced motion, forced colors, and Escape. The footer contains only the email address.

## Content and maintenance

- `content/profile.ts`: existing portfolio biography and contact.
- `content/education.ts`, `experience.ts`, `leadership.ts`: only resume-backed organization, role/degree, and dates.
- `content/projects.ts`: project metadata, original overview text, multiple-tag data field (currently empty), and page collections.
- `content/project-pages.json`: full-page source mapping, order, dimensions, and asset paths. Replace these data entries to use future project imagery without changing layout.
- `content/articles.ts`: English title, original Korean title, category, year, original link, and reserved translation-link fields.
- `content/site.ts`, `types.ts`: navigation, default locale, locale types, and nullable public-resume link. No language switcher or translations are implemented.
- `components/profile-table.tsx`: reusable aligned profile rows.
- `components/portfolio-pages.tsx`: full-width, uncropped page rendering with lazy loading after the first page.
- `components/icons.tsx`: replaceable line graphics.
- `app/globals.css`: shared typography, spacing, grid, and responsive tokens.

Freesentation VF (`public/fonts/FreesentationVF.ttf`, verified weight range 100–800) is loaded with `next/font/local`; default letter spacing is `-0.03em`. The original SIL OFL license is preserved in `public/fonts/Freesentation-OFL.txt`. No visitor requests to a remote font service are needed.

## Private documents

The original portfolio and resume remain unchanged in ignored `source/`. Design guides and the Articles reference are in `docs/references/`. No source PDF is served or committed. The resume available locally is private, not approved for public download: the Resume section has no link until `publicResume` is set to a separately approved public-safe PDF.

To reproduce all 19 full-page WebP images, install `pypdfium2` and `Pillow` in a Python environment and run `python scripts/extract_assets.py`. It validates the source checksum and 42-page count before rendering complete pages. Existing covers and portrait are preserved.

See `docs/references/revision-02.md` for source verification, changes, limitations, and local checks. Figma remains unconfigured. Do not commit, push, or deploy without fresh approval for this revision.

## Typography and spacing refinement

Current font sizes use a shared 80% scale and 12px minimum. Profile lists use 60% vertical spacing. The approved profile JPG is preserved privately and published as a separate optimized WebP shared by Home and About. The custom cursor is 14px in diameter, with its existing behavior preserved. See `docs/references/typography-spacing-refinement.md` for before/after measurements and screenshots.

## Variable typography

Shared weight tokens in `app/globals.css` set headings to 600, navigation and project/article titles to 550, and body/secondary text to 400. The existing wordmark stays at 700. Font sizes, line heights, spacing, grids, and images are unchanged. See `docs/references/freesentation-vf.md`.
