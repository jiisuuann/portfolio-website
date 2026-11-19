# Targeted UI refinement — cursor, hero, and introductions

Local implementation only. No commit, push, or deployment.

## Files changed

| File | Change |
| --- | --- |
| `components/custom-cursor.tsx` | Mounted body portal enclosing the existing tracking element; movement/event logic retained. |
| `app/globals.css` | Topmost fixed cursor layer with pointer-events none; inversion moved to the outer layer. Hero composition and shared index-introduction spacing only. Existing typography tokens remain identical. |
| `app/page.tsx` | Existing photo beside name and existing headline in one editorial hero. Other sections preserved. |
| `components/profile-image.tsx` | Reusable responsive sizes prop; About's default dimensions and behavior unchanged. |
| `components/index-introduction.tsx` | Shared heading and introduction component. |
| `content/site.ts` | Exact user-approved Work and Articles introduction sentences, alongside existing site content. |
| `app/work/page.tsx` | Shared introduction above the unchanged project grid. |
| `app/articles/page.tsx` | Shared introduction above the unchanged article list. |

## Behavior and dimensions

- Cursor portal is a direct child of document.body. Its fixed viewport layer uses z-index 2147483647 and pointer-events none. Blend difference is applied once at the outer layer, keeping it above stacking contexts such as the email control and project previews. Body has no transform and isolation is auto in the inspected view.
- The cursor remains 14px, with -7px centered offsets. Its existing movement, keyboard fallback, mouse-only query, reduced-motion handling, and touch-device fallback are preserved. The email button and its handler were not edited.
- Hero image width increases from 88 to 220px on desktop (2.5×), 176px on mobile (2×). The original 1:1 source image is preserved with height auto. Hero padding is reduced to bring image, name, and unchanged headline together; outer page gutters are unchanged.
- Introductions are the exact approved sentences in content/site.ts. Both pages share heading typography and a restrained 65ch paragraph using the existing 13.6px desktop body token, 400 weight, muted color, and consistent spacing.

## Verification

- npm run typecheck and npm run build passed; git diff --check passed.
- Desktop screenshots captured at 1440px for Home, Work, and Articles in ignored tmp/editorial-refinement/.
- Cursor visually verified centered over the email button at translate3d(935px,48px,0). Layer z-index is 2147483647; pointer-events is none. Clicking through the cursor still copied the email and opened About's contact section.
- Mobile Home, Work, and Articles checked at 320px with no horizontal overflow. Hero photo is 176px with its original aspect ratio. Work retains a single-column mobile grid.
- Hash checks confirm all project and profile image assets, About route, global layout/font configuration, header, and email handler are unchanged. CSS checks confirm root typography tokens, email control, project grid/covers, article row, profile rows, PDF image rules, and cursor diameter/shape are unchanged.
- No new dependencies, content changes to projects/resume sections, or font-size/weight changes.

Local preview: http://127.0.0.1:3000/. Run npm run dev to restart if needed.
