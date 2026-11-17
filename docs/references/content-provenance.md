# Content and artwork provenance

## Sources inspected

- `가이드.md` and all five pages of `가이드.pdf`: typography, white/gray palette, header arrangement, three-column grid, glass previews, line graphics, and detail alignment. The PDF supplies the reference screenshots missing from the Markdown’s embeds.
- `source/Jisu An_Portfolio.pdf`: 42 pages. Visual review of pages 1–2 and every page of the selected projects (19–37), together with extracted text. Other projects were not included in the website.

## Verified metadata

| Project | Pages | Duration as supplied | Role | Contribution |
| --- | --- | --- | --- | --- |
| Clucid | 19–24 | Aug 2025–Sep 2025 / Feb 2026–Present | Team Lead & PM | 60% |
| Plort | 25–31 | Mar 2024–Dec 2024 | PM & Designer | 100% |
| Planty | 32–37 | Mar 2024–Jun 2024 | PM & Designer | 80% |

Date labels are shortened for the website without changing their meaning. “Present” is retained from the source, not a new assertion about current activity. Project cards use the source’s date ranges (Clucid 2025–26; Plort and Planty 2024).

## Copy and editorial decisions

- Project overviews reproduce the factual descriptions on pages 19, 25, and 32. Planty retains the explicit **fictional brand** designation.
- Section prose is edited for web reading from the source descriptions and process labels. Section headings and short preview subtitles are editorial summaries, not additional project claims.
- Clucid: research, scenarios, product architecture, MVP planning, UX collaboration (20); search principles (21–22); planned requests, bookmarks, badges, content, and community (23–24). No engagement results or production performance claims were added.
- Plort: market and consumer research and emotional-connection concept (26); interaction scenarios (27); Stage, Transfer, and Node (28); companion app (29–30); original branding system and commercialization considerations (31). No launch, sale, or implementation outcomes were added.
- Planty: positioning, personas, naming, identity, and BX process (33); collateral (34), packaging (35), website (36), signage (37). No real client or business results were implied.
- Categories Strategy, Product, and Brand group the documented activities. These are navigation labels, not exact source taxonomy. The line illustrations are newly authored SVGs, not reference-site assets.
- Biography, research interests, and portrait come from page 2. Email and social URLs are from pages 1 and 42. No location, degree, availability, employment status, or awards were inferred. The source phone number is not displayed.

## Published assets

Every project image derives only from pages 19–37. `content/assets.json` records source page, top-left crop coordinates, and published dimensions. `scripts/extract_assets.py` reproduces all 23 WebP files, including three 4:3 covers and the page-2 portrait.

| Directory | Pages | Content |
| --- | --- | --- |
| `public/projects/clucid/` | 19–24 | Laptop, research, search, growth, content/community |
| `public/projects/plort/` | 25–31 | Product renders, research, interactions, app, identity |
| `public/projects/planty/` | 32–37 | Posters, strategy, collateral, packaging, web, signage |
| `public/about/` | 2 | Original embedded portrait |

Crops remove slide-level metadata where possible because the website presents accessible HTML metadata separately. They retain the original project compositions, colors, and identity. Page 28 contains an unrelated Clucid header above the Plort artwork; that header is excluded from the published crop. Some detailed diagrams contain rasterized source labels, so HTML descriptions accompany them.

No reference-site images, AI-generated project visuals, remote stock photos, or font binaries were used. Source PDFs are not served from `public/`.

## Design implementation

The header places JIISUUANN left, categories center, and email right. Home uses a shared three-column grid at desktop sizes. Case-study title/labels align to column one; overview and section copy start at column two. Images span the grid. Responsive layouts collapse at tablet and mobile widths. The fallback font avoids unverified font redistribution; a licensed Freesentation asset can be added later.
