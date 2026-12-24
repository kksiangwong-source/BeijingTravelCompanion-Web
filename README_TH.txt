BEIJING JOURNEY — THEME COLOR FIX

This package fixes legacy navy/blue styling visible in the supplied screen recording:
- Ticket Wallet / Travel Insurance / Packing List shortcut cards
- Flight detail accents
- Itinerary time/status chips
- Day tabs and focus accents

Upload to the repository root:
1) Replace index.html with the included version.
2) Add visual-theme-fix.css beside index.html.

Keep existing files:
- travel-memory-ui.css
- travel-memory-enhancements.js
- social-auth.js / social-auth.css
- all other app files

The included index.html preserves the previously added Visual Refresh CSS and JS and loads
visual-theme-fix.css last so the burgundy theme overrides legacy navy rules.

Commit to main. Then close the PWA/browser tab completely and reopen the site.
If it still shows old colors, clear site data/cache for the GitHub Pages website.
