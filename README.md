# Jisu An — Portfolio

A responsive personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS and reusable React components.

**Live website:** [jiisuuann-portfolio.vercel.app](https://jiisuuann-portfolio.vercel.app/)

## Run locally

Node.js 20.9 or newer is required. Install dependencies and start the development server:

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js (normally `http://127.0.0.1:3000`). Validate or run the production build:

```sh
npm run typecheck
npm run build
npm start
```

## Portfolio pages

| Route | Contents |
| --- | --- |
| `/` | Introduction, education, work experience, selected projects and disciplines |
| `/projects` | Clucid, Plort, Planty, Custom;Code and LOAD |
| `/projects/[slug]` | Five case studies with editorial metadata and original portfolio page exports |
| `/work` | the.WATERMELON, JJeomNet and 9oormthonUNIV |
| `/work/[slug]` | Three work case studies with individual roles and original work samples |
| `/articles` | Ten English abstracts, expandable in place, with original Korean publication links |
| `/about` | Shared introduction, education, experience, leadership and contact |

## Architecture and content

- `app/`: routes, layout, metadata and global styles.
- `components/`: shared introduction, navigation, cards, work rows, detail layout, article accordion and contact controls.
- `content/`: typed project, work, article and profile data. Page manifests record source page numbers and asset dimensions.
- `public/projects/`, `public/work/`, `public/about/`: published image derivatives. Work previews are separate user-supplied PNGs.
- `public/fonts/`: Freesentation VF, loaded with `next/font/local`, and the accompanying SIL Open Font License.
- `docs/references/`: design decisions, provenance and iteration notes.
- `scripts/`: optional asset extraction from private local originals. These are unnecessary for building the site.

The design uses a responsive shared grid, scaled typography, restrained transitions, accessible navigation and a custom cursor with native fallbacks. The header email button copies the contact address and opens the contact section. Project and work page imagery retains its original composition and order.

## Deployment and analytics

The site is hosted on Vercel. Google Analytics 4 uses `NEXT_PUBLIC_GA_MEASUREMENT_ID` (see `.env.example`). The local regional-consent revision includes Privacy & Cookie Settings, event tracking and opt-in gating. Deployment of that revision is pending approval. See [analytics configuration and testing](docs/ANALYTICS.md) for details.

## Source materials and development process

The original portfolio and resume, Kia PBV PDF, guide PDF, original portrait and local credentials are private and excluded from the repository/deployment. Published work images remain accessible to website visitors. Third-party artwork, metrics and internal screenshots require appropriate publication clearance before expanding repository access. Source page provenance is documented in [content provenance](docs/references/content-provenance.md) and [content update notes](docs/references/content-page-update.md).

The [AI usage log](docs/AI_USAGE.md) records the verified AI-assisted development and review process. Git retains the original development commits.
