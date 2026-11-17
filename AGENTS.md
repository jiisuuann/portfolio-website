# Portfolio working agreement

- Use Next.js App Router, TypeScript, Tailwind CSS, and reusable React components.
- Read `docs/references/가이드.md` and visually review `docs/references/가이드.pdf` before changing the design.
- Publish exactly three projects: Clucid (source pages 19–24), Plort (25–31), Planty (32–37). Do not invent facts, outcomes, dates, links, or clients. Planty is a fictional brand.
- Keep project data in `content/projects.ts`, profile data in `content/profile.ts`, and design tokens in `app/globals.css`. Keep route components small so future Figma updates can change presentation independently.
- Preserve original project artwork and identity. `docs/references/content-provenance.md` documents source pages and editorial decisions.
- Keep original portfolio PDFs in ignored `source/`; never put source PDFs or design-reference imagery in `public/`. Published crops belong in `public/projects/`.
- Use a font only with a verified redistribution license. The initial version uses system font fallbacks and has no remote font dependency.
- Preserve keyboard navigation, visible focus, reduced motion, touch access, and native-cursor fallback.
- After changes, run `npm run typecheck` and `npm run build`; verify affected routes at desktop and mobile widths.
- Do not commit, push, or deploy without the user's approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
