BEIJING JOURNEY V6 QA PATCH
Replace: index.html, sw.js
Add: v6.js, v6.css
Keep: app.js, styles.css, v2.js/v2.css, v3.js/v3.css, v4.js/v4.css,
manifest.webmanifest, logo.svg, icon.svg and all trip data.
V6 deliberately stops loading v5.js/v5.css because the V5 translator keeps a stale
original-text snapshot and can overwrite V4's latest translation when switching languages.
V6 adds alias-based translation that can switch from Thai/English/Chinese without
restoring stale text, preserves traveller-entered itinerary/journal content, keeps
photo object URLs alive when the viewer closes, and rebuilds the URL list only when
the gallery is reloaded.
