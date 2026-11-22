# Unique / Personal Portfolio — Approved Baseline (23 Nov 2026)

This folder is a complete GitHub Pages source. It contains the eight-section website, the published/research popups, and the separate eight-page print renderer.

## Structure
- `index.html`: entry point and script order.
- `data.js`: all personal/research/writing/contact data (edit here for future updates).
- `app.js`: interactive website and scientific publication dialogs.
- `styles.css`: website styling, including approved Contact Organic Note and Publications layout.
- `portfolio-print.js` and `portfolio-print.css`: separate **eight-page PDF view**, synchronized with the website data.
- `assets/`: pictures, icons, CV, and print-optimized photos.
- `.github/workflows/publish.yml` and `scripts/build-social-image.mjs`: GitHub Pages publication pipeline.

## Edit / verify / publish
1. Save a backup of the current Git working tree and verify all sections in Live Server.
2. Test Publications, Published Research, Current Writing, and Contact > Research in Progress (same popup).
3. Test browser print (A4 landscape, Background graphics enabled), check all 8 pages and Teaching captions.
4. Run `git status`, inspect `git diff --stat` and `git diff` before staging. Do **not** commit screenshots/backup archives.
5. Commit the approved files and push to `main` only after visual review.

The visual Contact reference is the user-approved `preview_contact_organik_final_kiri_panel_kanan_tetap(1).html` (standalone preview, not an extra runtime dependency). Contact right-side icons and ordering were preserved.
