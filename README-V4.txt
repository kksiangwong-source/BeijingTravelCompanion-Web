BEIJING JOURNEY V4 PATCH

Upload/replace these four files in the repository root:
- index.html (replace)
- sw.js (replace)
- v4.css (new)
- v4.js (new)

Keep all existing files, especially app.js, styles.css, v2.js, v2.css, v3.js, v3.css, logo.svg, icon.svg, and manifest.webmanifest.

Features:
- Four selectable palettes: Imperial Night, Jade Dynasty, Vermilion Palace, Midnight Dynasty.
- Thai / English / Chinese language selector in the top bar and in Settings.
- Memories viewer rewritten to create its full-screen elements before loading the selected image; supports swipe, previous/next, double-tap zoom, zoom button, and Escape.
- Theme and language preferences are saved separately from trip data in localStorage key beijingJourneyPrefs.

After upload, refresh the app. If an installed PWA still shows the old version, close it and reopen after the service worker update; if needed remove the Home Screen app and add it again.

Important: Language translation currently covers the app navigation and common interface labels; user-entered trip content is intentionally not translated. Verify all screens on iPhone Safari after deployment.
