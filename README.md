# Jisu An — Portfolio

A minimal, responsive portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and reusable React components. Exactly three projects are included: **Clucid, Plort, and Planty**.

## Local development

Requires Node.js 20.9 or newer (Node 24 was used for the first version).

```sh
npm ci
npm run dev
```

Open the Local URL printed in the terminal, normally [http://127.0.0.1:3000](http://127.0.0.1:3000).

```sh
npm run typecheck
npm run build
npm start
```

The development and build scripts explicitly use Next.js’s supported Webpack bundler because Turbopack’s PostCSS subprocess could not bind its internal port in this desktop environment. The framework remains Next.js App Router. The lockfile pins the installed dependencies.

## Pages and interactions

- `/` — three-column desktop project index, two columns on tablet, one column on mobile.
- `/?category=strategy`, `/?category=product`, `/?category=brand` — shareable category filters; browser history works normally.
- `/about` — verified biography, portrait, email, and social links.
- `/projects/clucid`, `/projects/plort`, `/projects/planty` — individual case studies with verified metadata and original artwork.
- The header email button copies the email and opens About’s contact section. If clipboard access is unavailable, a selectable email remains available there.
- Project previews use a subtle glass effect on hover and keyboard focus. Touch layouts show short descriptions without requiring hover.
- The optional small desktop cursor inverts against the background. Keyboard navigation, touch, reduced motion, forced colors, and the footer’s Standard cursor toggle provide native-cursor fallbacks.

## Structure

```text
app/                  Routes, metadata, global tokens and responsive styles
components/           Shared navigation, project cards, images, contact, footer
content/              Typed project/profile data and image provenance manifest
public/projects/      Published WebP derivatives for the three projects
public/about/         Published portrait
docs/references/      Original design guides, provenance, verification notes
source/               Original portfolio PDF (ignored by Git), source README
scripts/              Reproducible asset extraction
```

## Content and design updates

Edit `content/projects.ts` and `content/profile.ts` for copy and metadata. The three discipline categories are editorial groupings of verified work. Planty is explicitly identified as a fictional brand. The original portfolio’s “present” date for Clucid is retained as supplied; no current project status was independently inferred.

Design tokens live at the top of `app/globals.css`, and all pages share the same grid. The wordmark, line graphics, and reusable components can be updated independently of content for future Figma-driven work. Figma is not connected.

The first version uses system fonts (Arial/Helvetica and Korean system fallbacks). No Freesentation font files with a redistribution license were supplied. Add a verified licensed local font and its license before changing the font stack; the guide requests `letter-spacing: -0.03em` for Freesentation.

The supplied Markdown embeds reference screenshot filenames that were not separate files in the repository. Their visual content was reviewed in the complete guide PDF. Reference-site branding and imagery are not served by this site.

## Source artwork

Design guides are in `docs/references/`. Keep `source/Jisu An_Portfolio.pdf` locally; `.gitignore` excludes source PDFs. Only published derivatives are served. See `docs/references/content-provenance.md` and `content/assets.json` for page-level mappings and crop coordinates.

To regenerate artwork (optional; not required to run or build):

```sh
python3 -m venv /tmp/portfolio-assets-venv
/tmp/portfolio-assets-venv/bin/pip install pypdfium2 Pillow pypdf
/tmp/portfolio-assets-venv/bin/python scripts/extract_assets.py
```

Production deployment uses Vercel. Private source PDFs and local deployment state are excluded from Git; source and reference documents are also excluded from Vercel uploads.
