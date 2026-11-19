# Freesentation VF update

- Actual supplied file: `public/fonts/FreesentationVF.ttf`.
- Embedded SFNT `fvar` table: one `wght` axis, minimum 100, default 100, maximum 800. Configured `next/font/local` as weight `100 800`, normal style, existing `--font-freesentation` variable and swap display.
- Embedded name table confirms FreesentationVF and SIL Open Font License 1.1. Existing `public/fonts/Freesentation-OFL.txt` retained byte-for-byte.
- Shared root tokens: heading 600; navigation 550; project card and article title 550; body/secondary metadata 400. Wordmark remains 700. Default tracking remains -0.03em through its token.
- Existing sizes, line heights, padding, margins, grids, responsive rules, and cursor properties are untouched. Automated comparison of non-weight CSS declarations confirms this. All project/profile assets and the license match their pre-change checksums.
- TypeScript and production build passed. Generated @font-face has `font-weight:100 800`.
- Home, Work, Articles, and About inspected in the browser. Computed weights match the requested values; no horizontal overflow reported at the checked desktop viewport. Home hero remains 51.84px and profile row padding remains 13.8px at 1440px.
- Screenshots saved in ignored `tmp/font-vf/`. Local preview remains http://127.0.0.1:3000/.
- No content changes, commit, push, or deployment.
