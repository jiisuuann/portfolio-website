# Content provenance — Revision 02

Revision 02 supersedes the first MVP's cropped case studies and editorial section copy.

## Sources

- Original portfolio: `source/Jisu An_Portfolio.pdf`, 42 pages, SHA-256 `cc68f01df47f4fde6ff299ea2b41f4e4126e13d7931f44969f606350f7624def`.
- Resume: `source/Jisu An_Resume.pdf`, one page, SHA-256 `9fabe13e8bf8f81f14fa069dc5e9431d195836c6bb51630c7f804c3ff3cb6d8c`.
- Original guide Markdown and five-page PDF in this directory; Revision 02 takes precedence where instructions differ.
- `articles-reference.png`, supplied by the user: aligned text columns and fine horizontal rules. No reference copy, branding, or imagery is published.

## Projects

Physical, one-based PDF numbering was checked before implementation, including first/last pages of all requested ranges. Clucid is pages 19–24 (six), Plort 25–31 (seven), and Planty 32–37 (six). All pages retain their original composition, sequence, and 1920×1080 ratio; images are exported at 2880×1620 as WebP quality 90. No crops, collage, rearrangement, reconstructed diagrams, new captions, or new visible text within the PDF page stack. Even source artifacts remain unchanged.

`content/project-pages.json` is the page-level manifest; `content/assets.json` includes published full-page assets and preserved covers/portrait. `scripts/extract_assets.py` checks the exact original checksum and page count before exporting. Case-study crop assets and AI-written section prose have been removed. Home and Work covers and the existing portrait are unchanged byte-for-byte.

Project overview descriptions are the original text from pages 19, 25, and 32, used only for card previews and metadata. The projects retain their names; the resume's separate FindIT entry was not substituted for Clucid. Tags are structurally supported but empty and not displayed.

## Profile

Home's introductory sentence and About's existing introduction/biography come from portfolio page 2. Email and social links remain from the portfolio contact pages. Education, Work Experience, and Leadership are transcribed from resume page 1 and limited to organization, role/degree, and dates. No achievements, statistics, locations, coursework, grades, certifications, or project additions are displayed. The private resume is not published.

## Articles and disciplines

The single article's English title, original Korean title, Brand category, 2023 year, and bemyb URL come directly from the Revision 02 request. No translation page or additional description is created. Creative, Analytics, and Strategy are exactly the approved discipline headings, with reusable original line graphics and no supporting text.

## Font

No local font was initially present. Freesentation Regular and Bold WOFF2 files were retrieved unchanged from the official `Freesentation/freesentation` GitHub repository's `main/woff2/` directory. License retrieved from `OFL license.txt` in the same distribution and preserved in `public/fonts/Freesentation-OFL.txt`. License: SIL Open Font License 1.1, copyright 2024 The Freesentation Authors. Next.js loads the files locally; no alternate display font family was introduced.

### Verified project introduction metadata

The corrected editorial headers use the original overview text plus the following source values. Category wording comes from the project index on physical PDF page 3.

| Project | Category (p.3) | Duration | Role | Contribution | Metadata page |
| --- | --- | --- | --- | --- | --- |
| Clucid | Product Management & Strategy | Aug 2025 – Sep 2025 / Feb 2026 – Present | Team Lead & PM | 60% | 19 |
| Plort | Product Strategy & Design | Mar 2024 – Dec 2024 | PM & Designer | 100% | 25 |
| Planty | Brand Strategy & Design | Mar 2024 – Jun 2024 | PM & Designer | 80% | 32 |

No dates or current status were independently inferred. The custom introduction sits above all full PDF pages; it does not replace or modify them.

### Approved profile-image replacement

The subsequent typography/spacing refinement explicitly authorizes `source/profile_image.jpg` for Home and About. It supersedes the original embedded portrait on those pages. The source remains unchanged and private; the published derivative is a proportional 1200×1200 WebP with no crop or effects. See `typography-spacing-refinement.md`.
