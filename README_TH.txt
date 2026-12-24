BEIJING JOURNEY — APP ICON UPDATE V1
====================================

This update fixes both icon locations:
- iPhone Home Screen app icon: apple-touch-icon.png (180x180 PNG)
- PWA browser/install icons: icon-192.png and icon-512.png
- Memories bottom navigation icon: modern photo-frame SVG
- manifest.webmanifest and sw.js updated to reference/cache the new icons

UPLOAD THESE FILES TO THE REPOSITORY ROOT
1. index.html                 REPLACE existing
2. manifest.webmanifest       REPLACE existing
3. sw.js                      REPLACE existing
4. app-icon-theme.css         ADD new
5. icon-192.png               ADD new
6. icon-512.png               ADD new
7. apple-touch-icon.png       ADD new

Keep all other existing files. Do not delete logo.svg or icon.svg; other code may still refer to them.

AFTER COMMIT
1. Wait for GitHub Pages to finish publishing.
2. On iPhone, remove the old Beijing Journey shortcut from the Home Screen.
3. Open the site in Safari (not an embedded browser).
4. Tap Share -> Add to Home Screen -> Add.
5. Launch the newly added icon.

iOS caches Home Screen icons. Simply refreshing the website often does not change an already-installed icon.
This update does not change login, posts, Supabase data, or account settings.
