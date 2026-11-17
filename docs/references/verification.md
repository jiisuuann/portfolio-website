# MVP verification — November 17, 2026

## Completed checks

- `npm run typecheck` — passed.
- `npm run build` — passed with Next.js 16.4.6, React 19.3.1, Tailwind CSS 4.3.5. All three case-study routes are statically generated; About is prerendered; Home supports request-based category filtering.
- Production preview served with `npm start` at `http://127.0.0.1:3000`.
- HTTP 200 for Home, About, Clucid, Plort, Planty, Product filtering, Brand filtering, and an unrecognized category falling back to All work.
- HTTP 404 for an unknown project and a direct request for the private source PDF. Source material is outside `public/`.
- Home HTML contains exactly Clucid, Plort, and Planty, in that order.
- All 23 published image paths exist. Home covers loaded successfully in the browser; no broken images were reported during inspected case-study views.
- Desktop review at 1440px: three equal project columns. Clucid overview and section copy share the second-column start (approximately 505.7px), with title aligned to the first column.
- Responsive checks at 320px, 390px, 768px, and 1440px: document width matches viewport width; no horizontal overflow. Home uses one, two, and three columns at the intended sizes. About and project metadata remain readable on small screens.
- Product filter shows Clucid and Plort. Brand filter shows Plort and Planty.
- Header email button opened `/about#contact`, displayed the success status, and placed the exact verified email in the browser clipboard.
- Keyboard focus reveals the project preview; the native cursor returns for keyboard use. The Standard cursor preference toggled on and off successfully.
- Visually reviewed desktop Home and About, Clucid’s desktop detail alignment, and mobile Home, About, Plort, and Planty views.
- `git diff --check` — passed. The original Git commit and origin remain unchanged. No commit, push, or deployment was performed.

## Implementation notes and limits

- Turbopack’s PostCSS subprocess failed to bind its internal port in this environment. Both scripts use Next.js’s supported Webpack option; the final production build passes.
- System fonts are used because the supplied files did not include Freesentation with a verified redistribution license.
- Keyboard, touch, reduced-motion, and forced-color fallbacks are implemented. Reduced-motion and forced-color OS settings were not changed during testing.
- Clipboard-denied fallback is implemented with a selectable address; the successful clipboard path was tested in the browser.
- External social URLs come from the portfolio; no account activity or availability was inferred.
- Browser screenshots are saved in ignored `tmp/qa/` for local review. Detailed source diagrams are image-based; accessible alt text and HTML section summaries accompany them.

## Continuing work

Use `npm run dev` for live editing after stopping the local production server. Update typed content and shared components without changing source facts. A licensed font, replacement wordmark, and future Figma design refinements can be added independently. Figma has not been configured.
