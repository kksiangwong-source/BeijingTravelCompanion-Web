# Beijing Journey V2.0 — Upgrade package

## Included files
- `index.html` — updated app shell, navigation labels, brand header and V2 asset loading.
- `v2.css` — Modern Imperial Luxury design layer; it overrides the existing styles without removing the original stylesheet.
- `v2.js` — V2 dashboard enhancements, day-filtered destination map, and full IndexedDB media/ticket backup & restore.
- `sw.js` — corrected PWA cache paths and includes V2 assets.
- `manifest.webmanifest` — updated theme and background colors for the V2 brand.
- `icon.svg` / `logo.svg` — retained brand marks (copy the current repository versions if unchanged).

## Apply to the existing GitHub repository
1. Download or clone the current `main` branch and make a separate backup copy first.
2. Copy the updated files (`index.html`, `sw.js`, `manifest.webmanifest`) and add the two new files (`v2.css`, `v2.js`) to the repository root. Do not replace `app.js`, `styles.css`, `manifest.webmanifest`, or the existing user data.
3. Confirm `logo.svg` and `icon.svg` exist in the repository root. If not, restore them from the original version.
4. Commit to a new branch such as `beijing-journey-v2`, not directly to `main`.
5. Test the branch with a temporary preview or GitHub Pages staging site before merging.
6. After verification, merge to `main`. The existing GitHub Pages URL remains unchanged because the repository and Pages source remain the same.

## Data safety
The V2 code deliberately preserves the existing `tripConfig` LocalStorage key and the existing IndexedDB database name and stores (`beijing-companion-db`, `media`, `files`). The V2 JSON backup includes photo and ticket file contents as Base64 data URLs. Large photo libraries can create large JSON files; export while on Wi-Fi and keep the file somewhere safe.

## Important test checklist
- Existing trip, itinerary, destinations, expenses and packing items still appear.
- Existing Journal photos and Tickets still open.
- Export V2 JSON; clear test-browser data only in a disposable test profile; import the backup; verify records and files.
- Check install prompt and offline shell after one successful online load.
- Verify map day filters and Amap / Google Maps links.
- Test Safari on iPhone in both browser and Add to Home Screen mode.

## Deployment status
This is a source upgrade package, not a live deployment. The connected GitHub integration allowed source inspection but rejected branch creation with HTTP 403 (write access unavailable). No changes have been pushed to GitHub Pages, and the production URL has not been altered.
