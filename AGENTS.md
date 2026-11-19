# Portfolio working agreement — Revision 02

- Update the existing Next.js App Router / TypeScript / Tailwind site; preserve Git history.
- Revision 02 (`docs/references/revision-02.md`) supersedes the initial guide where they differ. Do not invent visible text, slogans, categories, descriptions, counters, or achievements.
- Exactly four navigation items: Home / Work / Articles / About. No filters or language switcher.
- Exactly three projects: Clucid, Plort, Planty. Detail pages retain a custom editorial introduction above complete original PDF pages 19–24, 25–31, and 32–37, respectively. Titles align to the first shared grid column; original descriptions and verified metadata start at the second. Include a minimal return link to /work. Never crop, collage, rearrange, or replace pages silently. Preserve their aspect ratio and sequence.
- Keep source PDFs private and ignored in `source/`. Only published image exports go in `public/projects/` for Projects and `public/work/` for Work. Preserve original covers and private source images. The approved profile image is source/profile_image.jpg; use its separate optimized WebP on Home and About.
- Keep profile sections and articles in structured content files. Use the resume only for verified organization, role/degree, and dates. Never publish the private resume; publicResume stays null until a separate public-safe file is approved.
- Typography uses the shared 0.8 scale with a 12px minimum; profile-list spacing uses the 0.6 scale. Preserve icon/button/image dimensions. Cursor diameter is 14px, centered at -7px offsets; do not change tracking or inversion.
- Use public/fonts/FreesentationVF.ttf through next/font/local with its verified 100–800 weight range. Shared weight tokens: headings 600, navigation and project/article titles 550, body/secondary text 400; preserve the OFL notice and -0.03em tracking.
- Use shared components and design tokens for future updates. Do not connect Figma or implement translations/dashboards now.
- Preserve keyboard focus, touch, native-cursor fallbacks, reduced motion, and email-copy behavior.
- Run npm run typecheck and npm run build; review changed views on desktop and mobile.
- Do not commit, push, or deploy Revision 02 until the user approves it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
