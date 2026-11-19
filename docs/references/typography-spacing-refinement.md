# Typography and spacing refinement

Implemented locally on November 17, 2026. No commit, push, or deployment.

## Changes

- All CSS font sizes now reference reusable root tokens. `--font-scale: 0.8` scales the existing static and fluid sizes; `--font-size-min: 12px` enforces readability. Font family, weights, letter-spacing rules, and proportional line heights are unchanged.
- Profile row padding and heading-to-list gap use `--profile-space-scale: 0.6`. Adjacent Education / Work Experience / Leadership section gaps also use 60% of the existing section spacing. The existing horizontal grid widths and divider rules are preserved.
- The approved image `source/profile_image.jpg` was found (4366×4366). A separate 1200×1200 WebP at quality 88 is published as `public/about/profile-image.webp` (32,694 bytes). No crop, stretching, effects, or original-file changes. Home and About share `components/profile-image.tsx`. Home adds only the photo and “Jisu An” near the unchanged hero statement. The original JPG is ignored by Git and source/ remains excluded from Vercel uploads.
- Custom cursor diameter is exactly 7→14px. Pseudo-element offsets are -3.5→-7px to preserve centering. Its tracking component, color, inversion, shape, transitions, and device restrictions are unchanged.
- Navigation, page structure, project content, all covers, and all 19 full portfolio page images are preserved.

## Measured desktop comparison (1440px viewport)

| Selector | Before | After | Relative size |
| --- | --- | --- | --- |
| `.entry-dates` | 15px | 12px | 80.0% |
| `.home-intro h1` | 64.8px | 51.84px | 80.0% |
| `.main-nav` | 16px | 12.8px | 80.0% |
| `.profile-row` | 17px | 13.6px | 80.0% |
| `.project-caption h3` | 24px | 19.2px | 80.0% |
| `.project-caption span` | 14px | 12px | 85.7% |
| `.site-footer` | 15px | 12px | 80.0% |
| `.wordmark` | 24px | 19.2px | 80.0% |
| `h2` | 20px | 16px | 80.0% |

Row padding: 23→13.8px (60%). Adjacent profile-section margin: 96→57.6px (60%). Mobile row padding: 20→12px; row gap: 7→4.2px. Email button: unchanged at 42px. Cursor: 7→14px (200%).

### Minimum-size exceptions

Original 14px text scales to 11.2px, so it is held at 12px (85.7%): project years, metadata labels, copy/status text, and any 14px responsive labels. Original 13px mobile article category/year labels likewise stay at 12px rather than 10.4px. Original 15px text scales exactly to 12px. This minimum takes precedence over literal 80% scaling. Text embedded in project PDF images is unchanged.

## Verification and screenshots

- `npm run typecheck` and `npm run build` passed.
- Desktop Home and About before/after screenshots are in ignored `tmp/ui-refinement/`, alongside measured JSON and a Home comparison image.
- Reviewed desktop Home, About, Articles and project-header typography, and mobile Home/About at 320px. Checked views have no horizontal overflow. Portrait keeps a 1:1 ratio.
- Hash checks confirm all project image files, the original profile JPG, and cursor tracking code are unchanged. CSS checks confirm button, icon, cover, PDF-image and cursor container properties are unchanged; the cursor pseudo-element changes only its four size/offset values.

Local preview: `npm run dev`, normally http://127.0.0.1:3000. No release action is authorized for this refinement.
