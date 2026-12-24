BEIJING JOURNEY — VISUAL REFRESH V1
====================================

Included:
1) travel-memory-enhancements.js
   - Converts the existing New Post modal into a friendlier Travel Memories composer.
   - Adds a media preview for selected photos/video.
   - Adds "Use my current location" GPS check-in.
   - Uses browser Geolocation permission and BigDataCloud reverse-geocoding endpoint.
   - Keeps the existing social-auth.js form names and submit flow unchanged.

2) travel-memory-ui.css
   - Applies a consistent porcelain-white / wine-red / champagne visual system.
   - Adds editorial image treatments to Home, Plan, Explore and Memories page headings.
   - Uses existing More dashboard artwork (more-header-art.webp / more-footer-art.webp).
   - Sets responsive image aspect ratios and improves card, map and modal presentation.

INSTALLATION
------------
A. Upload both new files to the repository root (same level as index.html).
B. In index.html, add this stylesheet after more-dashboard.css:
   <link rel="stylesheet" href="travel-memory-ui.css">

C. Add this script after social-auth.js and before more-dashboard.js:
   <script src="travel-memory-enhancements.js"></script>

D. Commit changes to main, then refresh the site with Ctrl+Shift+R.

IMPORTANT
---------
- Do not replace social-auth.js, social-auth.css, app.js, or existing database policies with these files.
- GPS requires HTTPS (GitHub Pages is HTTPS) and explicit permission from the user.
- Reverse geocoding needs internet access. If place lookup fails, the location field remains editable.
- Location is only written to the existing location text field after the user taps the GPS button.
- The app currently stores a readable place/address, not precise latitude/longitude. This package does not add a database column for coordinates.
- This is a visual/UX enhancement package, not a full redesign of every individual screen. It applies a shared visual system to main screens while preserving existing app behavior.
- Please test on a copy/test account before relying on it.
