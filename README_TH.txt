BEIJING JOURNEY — VISUAL REFRESH V1.1 (FIXED INSTALL)
=====================================================

WHY THE FIRST ZIP DID NOT CHANGE THE SCREEN
The new CSS and JavaScript were not referenced from index.html. This package includes
an updated index.html that loads both files in the correct order.

FILES
-----
index.html                       Replace the existing repository-root index.html.
travel-memory-ui.css             Add to repository root.
travel-memory-enhancements.js    Add to repository root.

INSTALL ON GITHUB
-----------------
1. Extract this ZIP.
2. In your repository root (same level as app.js and social-auth.js), upload all 3 files.
3. Replace the existing index.html when GitHub asks.
4. Commit to main.
5. Open the published app and hard-refresh (Ctrl+Shift+R). On iPhone, close the installed
   PWA/browser tab completely and reopen it. If it still shows the old version, clear
   the website data/cache for the GitHub Pages site.

ORDER IS IMPORTANT
------------------
index.html loads travel-memory-ui.css after more-dashboard.css.
index.html loads travel-memory-enhancements.js after social-auth.js.

SAFETY
------
- This does not replace social-auth.js or social-auth.css.
- This does not change Supabase schema or policies.
- GPS requires HTTPS and user permission.
- Reverse geocoding requires internet access; the location field remains editable.
- Test with a non-sensitive test post before normal use.
